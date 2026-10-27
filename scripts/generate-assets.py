import os
import shutil
import subprocess
from PIL import Image

chrome_path = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
favicon_svg_path = os.path.abspath("favicon.svg")

# 1. Copy SVG files to Next.js conventional locations
shutil.copy(favicon_svg_path, "src/app/icon.svg")
shutil.copy(favicon_svg_path, "src/app/apple-icon.svg")
shutil.copy(favicon_svg_path, "public/favicon.svg")

# 2. Render 512x512 PNG using Chrome headless
svg_url = favicon_svg_path.replace("\\", "/")
html_content = f"""<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  * {{ margin: 0; padding: 0; box-sizing: border-box; }}
  html, body {{ width: 512px; height: 512px; overflow: hidden; background: transparent; }}
  img {{ width: 512px; height: 512px; display: block; }}
</style>
</head>
<body>
  <img src="file:///{svg_url}" />
</body>
</html>"""

temp_html = os.path.abspath("temp_render_icon.html")
temp_png = os.path.abspath("temp_render_icon.png")

with open(temp_html, "w", encoding="utf-8") as f:
    f.write(html_content)

html_url = temp_html.replace("\\", "/")
cmd = [
    chrome_path,
    "--headless=new",
    "--disable-gpu",
    "--force-device-scale-factor=1",
    "--window-size=512,512",
    "--default-background-color=00000000",
    f"--screenshot={temp_png}",
    f"file:///{html_url}",
]

subprocess.run(cmd, check=True)

# 3. Create PNGs and multi-size ICO with Pillow
im = Image.open(temp_png).convert("RGBA")

# Save apple-touch-icon (180x180)
im_180 = im.resize((180, 180), Image.Resampling.LANCZOS)
im_180.save("public/apple-touch-icon.png")

# Save 192 and 512
im_192 = im.resize((192, 192), Image.Resampling.LANCZOS)
im_192.save("public/icon-192.png")
im.save("public/icon-512.png")

# Save ICO
ico_sizes = [(16, 16), (32, 32), (48, 48), (64, 64), (128, 128), (256, 256)]
im.save("src/app/favicon.ico", format="ICO", sizes=ico_sizes)
im.save("public/favicon.ico", format="ICO", sizes=ico_sizes)

# Clean up
if os.path.exists(temp_html):
    os.remove(temp_html)
if os.path.exists(temp_png):
    os.remove(temp_png)

print("Favicon and icon files generated successfully!")
