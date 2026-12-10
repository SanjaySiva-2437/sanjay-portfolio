"""
Makes a web-sized hero image and a depth map using Depth Anything V2.
Input:  art/city-original.png
Output: public/hero/city.jpg and public/hero/city-depth.png
"""
from pathlib import Path

import torch
from PIL import Image
from transformers import pipeline

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "art" / "city-original.png"
OUT_DIR = ROOT / "public" / "hero"
WIDTH = 2560  # width of the image used on the website

OUT_DIR.mkdir(parents=True, exist_ok=True)

# 1. Web-sized copy of the image
img = Image.open(SRC).convert("RGB")
if img.width > WIDTH:
    new_height = round(img.height * WIDTH / img.width)
    img = img.resize((WIDTH, new_height), Image.LANCZOS)
img.save(OUT_DIR / "city.jpg", quality=85, optimize=True, progressive=True)
print(f"Saved city.jpg at {img.width}x{img.height}")

# 2. Depth map
device = 0 if torch.cuda.is_available() else -1
print("Using GPU" if device == 0 else "Using CPU (slower, still fine for one image)")
print("Loading Depth Anything V2 (the first run downloads the model, about 1.3 GB)...")

depth_pipe = pipeline(
    "depth-estimation",
    model="depth-anything/Depth-Anything-V2-Large-hf",
    device=device,
)
depth = depth_pipe(img)["depth"].convert("L")

# Half resolution is plenty for the effect and keeps the file small
half = (img.width // 2, img.height // 2)
depth = depth.resize(half, Image.BICUBIC)
depth.save(OUT_DIR / "city-depth.png")
print(f"Saved city-depth.png at {half[0]}x{half[1]}")
print("Done.")