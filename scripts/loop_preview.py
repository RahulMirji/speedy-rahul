#!/usr/bin/env python3
"""Join the encoded ending to the opening for human review. Keep the master intact."""
import argparse
import json
from pathlib import Path
import subprocess


def preview(movie):
    movie = movie.resolve(strict=True)
    dest = movie.parent / "proof" / "loop.mp4"
    dest.parent.mkdir(exist_ok=True)
    if dest.resolve() == movie:
        raise SystemExit("Choose the full master as input.")
    info = json.loads(subprocess.check_output([
        "ffprobe", "-v", "error", "-select_streams", "v:0",
        "-show_entries", "stream=duration", "-of", "json", str(movie)
    ], text=True))
    duration = float(info["streams"][0]["duration"])
    seconds = min(3.0, duration / 2)
    # Join video and audio separately. No crossfade or added silence to mask a bad cut.
    filters = (
        f"[0:v]trim=duration={seconds},setpts=PTS-STARTPTS[tailv];"
        f"[1:v]trim=duration={seconds},setpts=PTS-STARTPTS[headv];"
        f"[0:a]atrim=duration={seconds},asetpts=PTS-STARTPTS[taila];"
        f"[1:a]atrim=duration={seconds},asetpts=PTS-STARTPTS[heada];"
        "[tailv][headv]concat=n=2:v=1:a=0[v];"
        "[taila][heada]concat=n=2:v=0:a=1[a]"
    )
    subprocess.run([
        "ffmpeg", "-v", "error", "-nostdin", "-y",
        "-ss", str(duration - seconds), "-i", str(movie), "-i", str(movie),
        "-filter_complex", filters, "-map", "[v]", "-map", "[a]",
        "-c:v", "libx264", "-preset", "veryfast", "-crf", "16",
        "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k", str(dest)
    ], check=True)
    print(f"Review the join at {seconds:.3f}s twice, with sound and muted. {dest}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("movie", type=Path)
    preview(parser.parse_args().movie)
