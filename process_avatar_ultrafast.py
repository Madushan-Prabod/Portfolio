import sys
from PIL import Image, ImageDraw, ImageFilter
import numpy as np

def remove_background_ultrafast(input_path, output_path):
    print(f"Loading {input_path}...")
    img = Image.open(input_path).convert("RGBA")
    w, h = img.size

    # Downsample copy for ultra-fast mask calculation
    scale = 1000.0 / max(w, h)
    small_w, small_h = int(w * scale), int(h * scale)
    small_img = img.resize((small_w, small_h), Image.Resampling.BOX)
    
    # Calculate white distance on small image
    small_rgb = np.array(small_img.convert("RGB"), dtype=np.float32)
    dist_small = np.max(255.0 - small_rgb, axis=2)
    
    # Background seed image
    seed_small = (dist_small < 18).astype(np.uint8) * 255
    seed_mask_small = Image.fromarray(seed_small)
    
    # Floodfill background from 4 corners on small image
    corners = [(0, 0), (small_w - 1, 0), (0, small_h - 1), (small_w - 1, small_h - 1)]
    for pt in corners:
        ImageDraw.floodfill(seed_mask_small, pt, 128, thresh=0)
    
    small_bg = (np.array(seed_mask_small) == 128)
    
    # Scale background mask back up to full size with bilinear smoothing
    mask_full = Image.fromarray((~small_bg).astype(np.uint8) * 255).resize((w, h), Image.Resampling.BILINEAR)
    
    # Convert mask to numpy alpha
    alpha = np.array(mask_full, dtype=np.float32)
    
    # Soften outer edge slightly
    full_rgb = np.array(img.convert("RGB"), dtype=np.float32)
    dist_full = np.max(255.0 - full_rgb, axis=2)
    
    # For edge region where alpha > 0 and dist_full is low, adjust alpha smooth transition
    edge_zone = (alpha > 0) & (alpha < 255) | ((alpha > 0) & (dist_full < 30))
    alpha[edge_zone] = np.clip(dist_full[edge_zone] / 30.0 * 255.0, 0.0, 255.0)
    
    img_np = np.array(img, dtype=np.uint8)
    img_np[:, :, 3] = alpha.astype(np.uint8)
    
    result = Image.fromarray(img_np, mode="RGBA")
    
    # Crop transparent bounding box
    bbox = result.getbbox()
    if bbox:
        result = result.crop(bbox)
        print(f"Cropped transparent avatar to bbox: {bbox}")
        
    result.save(output_path, "PNG")
    print(f"Saved full transparent image to {output_path}")

    # Web version (800px height for optimal web performance)
    web_res = result.copy()
    web_res.thumbnail((800, 800), Image.Resampling.LANCZOS)
    web_output_path = output_path.replace(".png", "_web.png")
    web_res.save(web_output_path, "PNG")
    
    # WebP version for maximum speed
    webp_path = output_path.replace(".png", ".webp")
    web_res.save(webp_path, "WEBP", quality=95)
    print(f"Saved web versions: {web_output_path}, {webp_path}")

if __name__ == "__main__":
    remove_background_ultrafast("fun-3d-illustration-cartoon-businessman-with-vr-helmet.jpg", "avatar_transparent.png")
