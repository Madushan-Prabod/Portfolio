import sys
from PIL import Image, ImageDraw, ImageFilter
import numpy as np

def remove_background(input_path, output_path):
    print(f"Loading {input_path}...")
    img = Image.open(input_path).convert("RGBA")
    w, h = img.size
    
    # Create background mask using floodfill from corners
    # Mask: 255 = background, 0 = foreground
    mask_img = Image.new("L", (w, h), 0)
    draw = ImageDraw.Draw(mask_img)
    
    # We floodfill mask_img starting from all four corners on original image reference
    # First convert img to L mode or inspect pixels for floodfill
    # Create a white-detection image
    rgb_arr = np.array(img.convert("RGB"), dtype=np.uint16)
    # Background threshold: luminance or rgb close to white
    white_dist = np.sqrt((255 - rgb_arr[:,:,0])**2 + (255 - rgb_arr[:,:,1])**2 + (255 - rgb_arr[:,:,2])**2)
    
    # Create binary background seed image: 255 for near-white
    seed_img = Image.fromarray((white_dist < 40).astype(np.uint8) * 255)
    
    # Floodfill background region from 4 corners
    bg_mask = Image.new("L", (w, h), 0)
    
    # Corner coordinates
    corners = [(0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1)]
    for pt in corners:
        ImageDraw.floodfill(bg_mask, pt, 255, thresh=0)
    
    # Note: floodfill on bg_mask works if seed_img is used to bound it.
    # Let's do floodfill directly on a copy of seed_img!
    seed_copy = seed_img.copy()
    # Flood fill non-background areas with 128
    bg_filled = Image.new("L", (w, h), 0)
    
    # Better approach: Floodfill on seed_img from corners with 128
    for pt in corners:
        ImageDraw.floodfill(seed_copy, pt, 128, thresh=10)
    
    # Pixels that were filled with 128 are DEFINITELY outer background!
    outer_bg = (np.array(seed_copy) == 128)
    
    # Convert original image to numpy array
    img_np = np.array(img, dtype=np.float32)
    
    # Calculate Alpha for background removal
    # For outer background: alpha is 0
    # For anti-aliased edge: alpha is computed based on distance from white
    
    alpha = np.ones((h, w), dtype=np.float32) * 255.0
    
    # Outer background is transparent
    alpha[outer_bg] = 0.0
    
    # Smooth edges / un-matte white for edge pixels
    # For pixels adjacent to outer background that are near white, compute alpha
    # Alpha = max(255-R, 255-G, 255-B) / 255.0 * 255
    r, g, b = img_np[:,:,0], img_np[:,:,1], img_np[:,:,2]
    max_diff = np.maximum(np.maximum(255.0 - r, 255.0 - g), 255.0 - b)
    
    # Edge matting formula: for pixels near white background (white_dist < 60) that touch outer background
    # Unmatte RGB: C_fg = (C_img - (1-alpha)*255) / alpha
    
    # Dilate outer_bg slightly to get boundary zone
    outer_bg_img = Image.fromarray(outer_bg.astype(np.uint8) * 255)
    boundary_zone = np.array(outer_bg_img.filter(ImageFilter.MaxFilter(7))) > 0
    
    edge_mask = boundary_zone & (~outer_bg)
    
    for y, x in zip(*np.where(edge_mask)):
        diff = max_diff[y, x]
        if diff < 60:
            a = min(1.0, max(0.0, diff / 50.0))
            alpha[y, x] = a * 255.0
            if a > 0.05:
                # Unmatte colors
                img_np[y, x, 0] = min(255.0, max(0.0, (img_np[y, x, 0] - (1 - a) * 255.0) / a))
                img_np[y, x, 1] = min(255.0, max(0.0, (img_np[y, x, 1] - (1 - a) * 255.0) / a))
                img_np[y, x, 2] = min(255.0, max(0.0, (img_np[y, x, 2] - (1 - a) * 255.0) / a))
    
    img_np[:, :, 3] = alpha
    result = Image.fromarray(img_np.astype(np.uint8), mode="RGBA")
    
    # Save high-res PNG
    result.save(output_path, "PNG")
    print(f"Saved transparent image to {output_path}")

    # Also save an optimized web version (e.g. max dimension 1200px for web performance)
    web_res = result.copy()
    web_res.thumbnail((1200, 1200), Image.Resampling.LANCZOS)
    web_output_path = output_path.replace(".png", "_web.png")
    web_res.save(web_output_path, "PNG")
    print(f"Saved web-optimized image to {web_output_path}")

if __name__ == "__main__":
    remove_background("fun-3d-illustration-cartoon-businessman-with-vr-helmet.jpg", "avatar_transparent.png")
