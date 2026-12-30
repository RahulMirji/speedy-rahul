// Face position from Apple Vision face landmarks. Nothing leaves this Mac.
// usage: faces <frameDir> <first> <last> [stride] > faces.jsonl   (frames named NNNNN.jpg)
// Prints one JSON line per frame with every face found: its box in pixels from the top
// left, and the x of its nose, midline, nose crest and pupil midpoint. tools/face_center.py
// turns these into one face anchor per shot.
import Foundation
import Vision
import ImageIO

let a = CommandLine.arguments
guard a.count >= 4 else { print("usage: faces <frameDir> <first> <last> [stride]"); exit(1) }
let dir = URL(fileURLWithPath: a[1])
let first = Int(a[2])!, last = Int(a[3])!, stride = a.count > 4 ? Int(a[4])! : 1

func load(_ u: URL) -> CGImage? {
  guard let s = CGImageSourceCreateWithURL(u as CFURL, nil) else { return nil }
  return CGImageSourceCreateImageAtIndex(s, 0, nil)
}
func meanX(_ r: VNFaceLandmarkRegion2D?, _ size: CGSize) -> Double? {
  guard let r = r, r.pointCount > 0 else { return nil }
  let p = r.pointsInImage(imageSize: size)
  return p.map { Double($0.x) }.reduce(0, +) / Double(p.count)
}
func meanY(_ r: VNFaceLandmarkRegion2D?, _ size: CGSize) -> Double? {
  guard let r = r, r.pointCount > 0 else { return nil }
  let p = r.pointsInImage(imageSize: size)
  return Double(size.height) - p.map { Double($0.y) }.reduce(0, +) / Double(p.count)
}

var f = first
while f <= last {
  let name = String(format: "%05d", f)
  guard let cg = load(dir.appendingPathComponent(name + ".jpg")) else { f += stride; continue }
  let size = CGSize(width: cg.width, height: cg.height)
  let req = VNDetectFaceLandmarksRequest()
  let handler = VNImageRequestHandler(cgImage: cg, options: [:])
  var faces: [[String: Any]] = []
  do {
    try handler.perform([req])
    for o in req.results ?? [] {
      let b = o.boundingBox
      var d: [String: Any] = [
        "x": Double(b.minX * size.width), "y": Double((1 - b.maxY) * size.height),
        "w": Double(b.width * size.width), "h": Double(b.height * size.height),
        "conf": Double(o.confidence)]
      if let lm = o.landmarks {
        if let v = meanX(lm.nose, size) { d["nose"] = v }
        if let v = meanX(lm.medianLine, size) { d["median"] = v }
        if let v = meanX(lm.noseCrest, size) { d["crest"] = v }
        if let l = meanX(lm.leftPupil, size), let r = meanX(lm.rightPupil, size) { d["pupils"] = (l + r) / 2 }
        if let l = meanY(lm.leftPupil, size), let r = meanY(lm.rightPupil, size) { d["eyes_y"] = (l + r) / 2 }
      }
      faces.append(d)
    }
  } catch { FileHandle.standardError.write("frame \(f): \(error)\n".data(using: .utf8)!) }
  faces.sort { ($0["w"] as! Double) > ($1["w"] as! Double) }
  let line: [String: Any] = ["f": f, "w": cg.width, "h": cg.height, "faces": faces]
  print(String(data: try! JSONSerialization.data(withJSONObject: line), encoding: .utf8)!)
  fflush(stdout)
  f += stride
}
