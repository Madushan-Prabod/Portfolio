import numpy as np
from PIL import Image, ImageFilter

def generate_maps(input_path, output_depth, output_normal):
    print(f"Generating 3D maps for {input_path}...")
    img = Image.open(input_path).convert("RGBA")
    w, h = img.size
    
    # Extract alpha and grayscale luminance
    alpha = np.array(img.split()[3], dtype=np.float32) / 255.0
    gray = np.array(img.convert("L"), dtype=np.float32) / 255.0
    
    # Synthesize smooth 3D depth from distance transform of mask + luminance variations
    # High luminance / central body = closer (higher depth)
    # Mask edge = zero depth
    
    # Distance transform approximation using repeated blur steps
    mask_img = Image.fromarray((alpha > 0.1).astype(np.uint8) * 255)
    
    # Multi-scale blur for smooth volumetric depth shape
    blur1 = np.array(mask_img.filter(ImageFilter.GaussianBlur(15)), dtype=np.float32) / 255.0
    blur2 = np.array(mask_img.filter(ImageFilter.GaussianBlur(40)), dtype=np.float32) / 255.0
    blur3 = np.array(mask_img.filter(ImageFilter.GaussianBlur(80)), dtype=np.float32) / 255.0
    
    volumetric_depth = (blur1 * 0.4 + blur2 * 0.4 + blur3 * 0.2)
    
    # Combine volumetric shape with detail luminance
    depth_map = (volumetric_depth * 0.7 + gray * 0.3) * alpha
    depth_map_scaled = np.clip(depth_map * 255.0, 0, 255).astype(np.uint8)
    
    depth_img = Image.fromarray(depth_map_scaled, mode="L")
    depth_img.save(output_depth)
    print(f"Saved depth map to {output_depth}")
    
    # Generate 3D Normal Map from depth map using Sobel gradients
    dzdx = np.zeros_like(depth_map)
    dzdy = np.zeros_like(depth_map)
    
    # Simple central difference for gradients
    dzdx[:, 1:-1] = (depth_map[:, 2:] - depth_map[:, :-2]) * 4.0
    dzdy[1:-1, :] = (depth_map[2:, :] - depth_map[:-2, :]) * 4.0
    
    # Normal vector N = (-dzdx, -dzdy, 1.0) normalized
    nx = -dzdx
    ny = -dzdy
    nz = np.ones_like(depth_map) * 1.0
    
    mag = np.sqrt(nx**2 + ny**2 + nz**2)
    nx /= mag
    ny /= mag
    nz /= mag
    
    # Map normal range [-1, 1] -> [0, 255]
    r = np.clip((nx * 0.5 + 0.5) * 255.0, 0, 255).astype(np.uint8)
    g = np.clip((ny * 0.5 + 0.5) * 255.0, 0, 255).astype(np.uint8)
    b = np.clip((nz * 0.5 + 0.5) * 255.0, 0, 255).astype(np.uint8)
    
    normal_map = np.stack([r, g, b, (alpha * 255).astype(np.uint8)], axis=-1)
    normal_img = Image.fromarray(normal_map, mode="RGBA")
    normal_img.save(output_normal)
    print(f"Saved normal map to {output_normal}")

if __name__ == "__main__":
    generate_maps("avatar_transparent_web.png", "avatar_depth.png", "avatar_normal.png")
