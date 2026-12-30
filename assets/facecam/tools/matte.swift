// Subject mattes with Apple's on-device Vision models. Nothing leaves this Mac.
// usage: matte <faceDir> <outDir> <first> <last> [stride]
// Writes, per frame, p/NNNNN.png (person segmentation, accurate) and
// f/NNNNN.png (foreground instances: person plus the mic, arm and laptop when Vision lifts them).
import Foundation
import Vision
import CoreImage
import ImageIO
import UniformTypeIdentifiers

let args = CommandLine.arguments
guard args.count >= 5 else { print("usage: matte <faceDir> <outDir> <first> <last> [stride]"); exit(1) }
let faceDir = URL(fileURLWithPath: args[1]), outDir = URL(fileURLWithPath: args[2])
let first = Int(args[3])!, last = Int(args[4])!, stride = args.count > 5 ? Int(args[5])! : 1
let fm = FileManager.default
for sub in ["p", "f"] { try? fm.createDirectory(at: outDir.appendingPathComponent(sub), withIntermediateDirectories: true) }
let ctx = CIContext(options: [.workingColorSpace: NSNull(), .outputColorSpace: NSNull()])
let gray = CGColorSpace(name: CGColorSpace.linearGray)!

func loadCG(_ url: URL) -> CGImage? {
  guard let src = CGImageSourceCreateWithURL(url as CFURL, nil) else { return nil }
  return CGImageSourceCreateImageAtIndex(src, 0, nil)
}
func writeMask(_ buf: CVPixelBuffer, size: CGSize, to url: URL) {
  var img = CIImage(cvPixelBuffer: buf)
  let sx = size.width / img.extent.width, sy = size.height / img.extent.height
  if abs(sx - 1) > 1e-3 || abs(sy - 1) > 1e-3 {
    img = img.applyingFilter("CILanczosScaleTransform", parameters: [kCIInputScaleKey: sy, kCIInputAspectRatioKey: sx / sy])
  }
  img = img.cropped(to: CGRect(origin: .zero, size: size))
  try? ctx.writePNGRepresentation(of: img, to: url, format: .L8, colorSpace: gray, options: [:])
}

let person = VNGeneratePersonSegmentationRequest()
person.qualityLevel = .accurate
person.outputPixelFormat = kCVPixelFormatType_OneComponent8
let lift = VNGenerateForegroundInstanceMaskRequest()

var f = first
while f <= last {
  let name = String(format: "%05d", f)
  let url = faceDir.appendingPathComponent(name + ".jpg")
  guard let cg = loadCG(url) else { f += stride; continue }
  let size = CGSize(width: cg.width, height: cg.height)
  let handler = VNImageRequestHandler(cgImage: cg, options: [:])
  do {
    try handler.perform([person, lift])
    if let m = person.results?.first?.pixelBuffer {
      writeMask(m, size: size, to: outDir.appendingPathComponent("p/" + name + ".png"))
    }
    if let obs = lift.results?.first {
      let m = try obs.generateScaledMaskForImage(forInstances: obs.allInstances, from: handler)
      writeMask(m, size: size, to: outDir.appendingPathComponent("f/" + name + ".png"))
    }
  } catch { FileHandle.standardError.write(("frame \(f): \(error)\n").data(using: .utf8)!) }
  if (f - first) % 200 == 0 { print("matte", f) ; fflush(stdout) }
  f += stride
}
print("done", first, last)
