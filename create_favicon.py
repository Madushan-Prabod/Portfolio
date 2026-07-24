import sys
from PIL import Image, ImageDraw, ImageFont
import numpy as np

def create_favicons():
    # 1. Create a sleek modern 3D VR / Developer Logo SVG Favicon
    svg_content = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="100%" height="100%">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#06070a"/>
      <stop offset="100%" stop-color="#0d0f17"/>
    </linearGradient>
    <linearGradient id="accentGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#6366f1"/>
      <stop offset="50%" stop-color="#38bdf8"/>
      <stop offset="100%" stop-color="#a855f7"/>
    </linearGradient>
    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="12" result="blur" />
      <feComposite in="SourceGraphic" in2="blur" operator="over"/>
    </filter>
  </defs>

  <!-- Background Shield -->
  <rect width="512" height="512" rx="128" fill="url(#bgGrad)"/>
  <rect width="496" height="496" x="8" y="8" rx="120" fill="none" stroke="url(#accentGrad)" stroke-width="8" opacity="0.6"/>

  <!-- 3D VR Goggles Silhouette -->
  <g transform="translate(0, 10)">
    <!-- Visor Glow -->
    <rect x="106" y="180" width="300" height="130" rx="40" fill="url(#accentGrad)" filter="url(#glow)"/>
    <!-- Visor Base -->
    <rect x="116" y="190" width="280" height="110" rx="35" fill="#0f172a" stroke="url(#accentGrad)" stroke-width="6"/>
    <!-- Glass Lens Reflections -->
    <rect x="136" y="210" width="105" height="70" rx="20" fill="#38bdf8" opacity="0.85"/>
    <rect x="271" y="210" width="105" height="70" rx="20" fill="#38bdf8" opacity="0.85"/>
    <path d="M 145 220 L 220 220 L 175 270 Z" fill="#ffffff" opacity="0.3"/>
    <path d="M 280 220 L 355 220 L 310 270 Z" fill="#ffffff" opacity="0.3"/>

    <!-- Developer Tech Core Ring -->
    <circle cx="256" cy="380" r="18" fill="#38bdf8"/>
    <circle cx="256" cy="380" r="32" fill="none" stroke="#6366f1" stroke-width="5" stroke-dasharray="8 6"/>
  </g>
</svg>'''

    with open("favicon.svg", "w", encoding="utf-8") as f:
        f.write(svg_content)
    print("Created favicon.svg")

    # 2. Render PNG Favicons using PIL
    # Create 512x512 PNG
    img = Image.new("RGBA", (512, 512), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    # Draw rounded dark background rectangle
    bg_color = (13, 15, 23, 255)
    draw.rounded_rectangle([16, 16, 496, 496], radius=110, fill=bg_color)

    # Outer gradient border approximation
    draw.rounded_rectangle([16, 16, 496, 496], radius=110, outline=(99, 102, 241, 200), width=10)

    # Draw VR Goggles Shape
    draw.rounded_rectangle([116, 190, 396, 300], radius=35, fill=(15, 23, 42, 255), outline=(56, 189, 248, 255), width=6)
    # Lenses
    draw.rounded_rectangle([136, 210, 241, 280], radius=18, fill=(56, 189, 248, 230))
    draw.rounded_rectangle([271, 210, 376, 280], radius=18, fill=(56, 189, 248, 230))

    # Dot accent
    draw.ellipse([238, 362, 274, 398], fill=(56, 189, 248, 255))

    # Save 512x512 apple-touch-icon
    img.save("apple-touch-icon.png", "PNG")
    print("Created apple-touch-icon.png")

    # Save 32x32 favicon
    img_32 = img.resize((32, 32), Image.Resampling.LANCZOS)
    img_32.save("favicon-32x32.png", "PNG")
    print("Created favicon-32x32.png")

    # Save 16x16 favicon
    img_16 = img.resize((16, 16), Image.Resampling.LANCZOS)
    img_16.save("favicon-16x16.png", "PNG")
    print("Created favicon-16x16.png")

    # Save multi-resolution ICO file
    img.save("favicon.ico", format="ICO", sizes=[(16, 16), (32, 32), (48, 48), (64, 64)])
    print("Created favicon.ico")

if __name__ == "__main__":
    create_favicons()
