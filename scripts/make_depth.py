"""
Makes depth maps for scene images using Depth Anything V2.

Usage:
  .venv\\Scripts\\python scripts/make_depth.py "path\\to\\image1.png" "path\\to\\image2.png" ...

For each image, saves a depth map in a "depth" folder next to the images folder:
  framer-assets\\images\\01-rooftop.png  ->  framer-assets\\depth\\01-rooftop-depth.png
Bright = close to the camera, dark = far away.
"""
import sys
from pathlib import Path

import torch
from PIL import Image
from transformers import pipeline

DEPTH_WIDTH = 2048  # plenty for the effect, keeps files small

if len(sys.argv) < 2:
    print("Give at least one image path. Example:")
    print('  .venv\\Scripts\\python scripts/make_depth.py "F:\\Cyberpunk Portfolio\\framer-assets\\images\\01-rooftop.png"')
    sys.exit(1)

device = 0 if torch.cuda.is_available() else -1
print("Using GPU" if device == 0 else "Using CPU (slower, still fine)")
print("Loading Depth Anything V2...")
depth_pipe = pipeline(
    "depth-estimation",
    model="depth-anything/Depth-Anything-V2-Large-hf",
    device=device,
)

for arg in sys.argv[1:]:
    src = Path(arg)
    if not src.exists():
        print(f"Skipping, file not found: {src}")
        continue

    img = Image.open(src).convert("RGB")
    # The model works at its own resolution, so a smaller copy is faster and just as good
    work = img.copy()
    work.thumbnail((2048, 2048), Image.LANCZOS)

    depth = depth_pipe(work)["depth"].convert("L")
    height = round(img.height * DEPTH_WIDTH / img.width)
    depth = depth.resize((DEPTH_WIDTH, height), Image.BICUBIC)

    out_dir = src.parent.parent / "depth"
    out_dir.mkdir(exist_ok=True)
    out = out_dir / f"{src.stem}-depth.png"
    depth.save(out)
    print(f"Saved {out}")

print("Done.")