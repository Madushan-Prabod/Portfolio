import sys
from PIL import Image, ImageDraw, ImageFilter
import numpy as np

def remove_background_vectorized(input_path, output_path):
    print(f"Loading {input_path}...")
    img = Image.open(input_path).convert("RGBA")
    w, h = img.size

    # Resize reference first for ultra-fast mask calculation
    # Pure white (255, 255, 255) background check
    rgb_arr = np.array(img.convert("RGB"), dtype=np.float32)
    
    # Distance from white
    dist_from_white = np.max(255.0 - rgb_arr, axis=2)
    
    # Near-white seed (dist < 20)
    seed = (dist_from_white < 20).astype(np.uint8) * 255
    seed_img = Image.fromarray(seed, mode="L")
    
    # Floodfill background from 4 corners
    corners = [(0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1)]
    seed_copy = seed_img.copy()
    for pt in corners:
        ImageDraw.floodfill(seed_copy, pt, 128, thresh=0)
    
    outer_bg = (np.array(seed_copy) == 128)
    
    # Vectorized Alpha calculation
    alpha = np.ones((h, w), dtype=np.float32) * 255.0
    alpha[outer_bg] = 0.0
    
    # Anti-aliasing around perimeter:
    # Outer edge mask (pixels of background within 4px of foreground)
    bg_img = Image.fromarray((outer_bg).astype(np.uint8) * 255)
    bg_dilated = np.array(bg_img.filter(ImageFilter.MaxFilter(7))) > 0
    fg_img = Image.fromarray((~outer_bg).astype(np.uint8) * 255)
    fg_eroded = np.array(fg_img.filter(ImageFilter.MinFilter(7))) > 0
    
    edge_zone = bg_dilated & (~fg_eroded)
    
    # For edge zone, set alpha proportional to dist_from_white
    alpha_edge = np.clip(dist_from_white / 40.0 * 255.0, 0.0, 255.0)
    alpha[edge_zone] = alpha_edge[edge_zone]
    
    img_np = np.array(img, dtype=np.uint8)
    img_np[:, :, 3] = alpha.astype(np.uint8)
    
    result = Image.fromarray(img_np, mode="RGBA")
    
    # Crop to bounding box of content (removing excess padding)
    bbox = result.getbbox()
    if bbox:
        result = result.crop(bbox)
        print(f"Cropped transparent avatar to bbox: {bbox}")
        
    result.save(output_path, "PNG")
    print(f"Saved full transparent image to {output_path}")

    # Web optimized version (1000px height)
    web_res = result.copy()
    web_res.thumbnail((1000, 1000), Image.Resampling.LANCZOS)
    web_output_path = output_path.replace(".png", "_web.png")
    web_res.save(web_output_path, "PNG")
    print(f"Saved web version to {web_output_path}")

if __name__ == "__main__":
    remove_background_vectorized("fun-3d-illustration-cartoon-businessman-with-vr-helmet.jpg", "avatar_transparent.png")
