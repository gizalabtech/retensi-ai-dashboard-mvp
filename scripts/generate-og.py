import os
import subprocess

chrome_path = r"C:\Program Files\Google\Chrome\Application\chrome.exe"

html_content = """<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<style>
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500&display=swap');

  * { margin: 0; padding: 0; box-sizing: border-box; }
  body {
    width: 1200px;
    height: 630px;
    overflow: hidden;
    background: #031e1c;
    font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
    color: #ffffff;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 64px 72px;
    position: relative;
  }

  /* Background glow effects */
  .glow-1 {
    position: absolute;
    top: -120px;
    right: -100px;
    width: 650px;
    height: 650px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(1, 101, 96, 0.45) 0%, rgba(1, 101, 96, 0) 70%);
    filter: blur(40px);
    pointer-events: none;
  }
  .glow-2 {
    position: absolute;
    bottom: -150px;
    left: 20%;
    width: 550px;
    height: 550px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(232, 255, 118, 0.12) 0%, rgba(232, 255, 118, 0) 70%);
    filter: blur(50px);
    pointer-events: none;
  }
  .grid-pattern {
    position: absolute;
    inset: 0;
    background-image: 
      linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
    background-size: 40px 40px;
    pointer-events: none;
  }

  /* Header */
  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    z-index: 2;
  }
  .logo-wrap {
    display: flex;
    align-items: center;
    gap: 16px;
  }
  .logo-icon {
    width: 48px;
    height: 48px;
    border-radius: 12px;
    background: #ffffff;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.25);
  }
  .brand-text {
    font-size: 26px;
    font-weight: 800;
    letter-spacing: -0.5px;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .ai-badge {
    background: #e8ff76;
    color: #016560;
    font-size: 13px;
    font-weight: 800;
    padding: 3px 8px;
    border-radius: 6px;
    letter-spacing: 0.5px;
  }
  .category-pill {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 16px;
    border-radius: 9999px;
    background: rgba(1, 101, 96, 0.3);
    border: 1px solid rgba(1, 101, 96, 0.6);
    font-size: 13px;
    font-weight: 600;
    color: #92e0d3;
    letter-spacing: 0.3px;
  }
  .status-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #e8ff76;
    box-shadow: 0 0 10px #e8ff76;
  }

  /* Main Body */
  .main-content {
    display: flex;
    flex-direction: column;
    gap: 20px;
    max-width: 860px;
    z-index: 2;
  }
  .hero-title {
    font-size: 54px;
    line-height: 1.12;
    font-weight: 800;
    letter-spacing: -1.5px;
    color: #ffffff;
  }
  .hero-highlight {
    background: linear-gradient(135deg, #ffffff 40%, #e8ff76 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  .hero-desc {
    font-size: 21px;
    line-height: 1.5;
    color: #b2cfcb;
    font-weight: 400;
    max-width: 760px;
  }

  /* Feature tags row */
  .features-row {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-top: 6px;
  }
  .feature-chip {
    padding: 10px 18px;
    border-radius: 12px;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.1);
    font-size: 14px;
    font-weight: 600;
    color: #e5f5f3;
    display: flex;
    align-items: center;
    gap: 8px;
    backdrop-filter: blur(10px);
  }
  .chip-icon {
    color: #e8ff76;
  }

  /* Footer */
  .footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 24px;
    border-top: 1px solid rgba(255, 255, 255, 0.1);
    z-index: 2;
  }
  .url-text {
    font-family: 'JetBrains Mono', monospace;
    font-size: 15px;
    font-weight: 500;
    color: #92e0d3;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .by-gizalab {
    font-size: 14px;
    color: #7b9c97;
    font-weight: 500;
  }
  .by-gizalab strong {
    color: #ffffff;
    font-weight: 600;
  }
</style>
</head>
<body>
  <div class="grid-pattern"></div>
  <div class="glow-1"></div>
  <div class="glow-2"></div>

  <!-- Header -->
  <div class="header">
    <div class="logo-wrap">
      <div class="logo-icon">
        <svg width="32" height="32" viewBox="0 0 192 192" fill="none">
          <path d="M55.5279 120.2C53.1641 119.301 50.4916 118.658 47.9924 118.621C44.1232 118.516 39.6663 120.107 38.3132 123.388C37.8903 124.581 37.903 125.526 38.6091 126.844C38.6557 126.924 38.698 127.008 38.7403 127.092C38.7403 127.096 38.7572 127.126 38.7487 127.113L38.7318 127.084C38.7064 127.033 38.6514 126.966 38.6218 126.933C40.4275 128.587 43.4763 129.726 46.06 130.011C54.3989 130.969 59.4225 124.711 62.8773 117.982C76.8106 90.4924 87.0946 50.4065 123.571 46.2568C150.934 43.1781 172.576 68.2864 169.752 94.5665C168.377 106.974 161.912 117.02 151.873 124.337C131.542 139.436 103.337 139.407 80.591 130.028L86.6168 115.151C92.5284 117.424 98.7615 118.986 105.049 119.679C117.858 121.149 131.495 118.831 141.944 111.077C143.361 109.998 144.79 108.834 146.059 107.587C149.137 104.559 151.429 100.795 152.583 96.6498C155.159 87.4221 152.296 77.0184 145.868 69.9832C138.566 61.9064 128.066 59.9114 118.057 63.5655C105.971 67.795 98.2287 80.5885 92.4777 91.7146C86.9551 102.48 82.6376 114.395 76.9628 125.349C75.0684 128.919 72.8103 132.708 69.9771 135.749C61.6551 145.06 49.1722 148.416 37.3109 144.208C32.7567 142.565 28.0588 139.894 25.2383 135.69C20.0497 127.701 21.2295 117.419 27.8219 110.624C34.723 103.332 45.5526 101.324 55.0289 103.387C56.3314 103.66 57.7945 104.059 59.0461 104.441C59.5028 104.588 60.8771 105.084 61.355 105.252L55.5279 120.204V120.2Z" fill="#016560"/>
        </svg>
      </div>
      <div class="brand-text">
        RETENSI <span class="ai-badge">AI</span>
      </div>
    </div>
    <div class="category-pill">
      <div class="status-dot"></div>
      Autonomous Retention CRM
    </div>
  </div>

  <!-- Main Content -->
  <div class="main-content">
    <h1 class="hero-title">
      One Dashboard, <br>
      <span class="hero-highlight">One Autonomous Button.</span>
    </h1>
    <p class="hero-desc">
      AI-driven RFM customer segmentation and automated WhatsApp campaigns that turn one-time buyers into loyal repeat customers.
    </p>

    <div class="features-row">
      <div class="feature-chip">
        <span class="chip-icon">⚡</span> 9 Dynamic RFM Segments
      </div>
      <div class="feature-chip">
        <span class="chip-icon">🎯</span> Next Best Action AI
      </div>
      <div class="feature-chip">
        <span class="chip-icon">💬</span> WhatsApp Campaign Automation
      </div>
      <div class="feature-chip">
        <span class="chip-icon">📈</span> Predictive Revenue & ROI
      </div>
    </div>
  </div>

  <!-- Footer -->
  <div class="footer">
    <div class="url-text">
      <span>https://dashboard.retensi.id</span>
    </div>
    <div class="by-gizalab">
      Engineered by <strong>Gizalab</strong>
    </div>
  </div>
</body>
</html>
"""

temp_html = os.path.abspath("temp_og.html")
out_png = os.path.abspath("public/og-image.png")

with open(temp_html, "w", encoding="utf-8") as f:
    f.write(html_content)

html_url = temp_html.replace("\\", "/")
cmd = [
    chrome_path,
    "--headless=new",
    "--disable-gpu",
    "--force-device-scale-factor=1",
    "--window-size=1200,630",
    "--default-background-color=031e1c",
    f"--screenshot={out_png}",
    f"file:///{html_url}",
]

subprocess.run(cmd, check=True)

if os.path.exists(temp_html):
    os.remove(temp_html)

print("OG image rendered successfully at public/og-image.png!")
