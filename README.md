# 🚀 Gaddamadugu Sujith - Modern Developer Portfolio

An industry-grade, responsive, and interactive personal developer portfolio engineered for **Gaddamadugu Sujith**, highlighting his Computer Science Engineering specialization in **Cyber Security & Blockchain** at K L University, along with verified industry credentials (MongoDB, Azure) and featured production-grade projects.

---

## ✨ Features & Architecture

- **Cyber Modern Aesthetic**: Deep space slate palette (`#080c14`, `#0f172a`) with ambient glowing gradients, subtle grid patterns, glassmorphism cards, and interactive hover states.
- **Dynamic Role Rotator**: Typewriter hero header highlighting full-stack engineering, cybersecurity, game engine programming, and cloud architecture.
- **Interactive Tech Stack Matrix**: Categorized filter tabs (*Languages, Backend & APIs, Frontend, Databases, Cloud & DevOps, Core CS*) with skill level indicators.
- **Deep-Dive Featured Project Showcases**:
  - **Online Auction System**: Full-stack real-time bidding platform with Socket.io concurrency, JWT authentication, animated walkthrough demo, and a 6-screenshot high-res interactive lightbox gallery.
  - **OpenClaw 2D Platform Game**: Retro action platformer engine engineered in C++17 & SDL2 with custom physics (Coyote Time, Jump Buffering, AABB collisions), 60 FPS fixed timestep loop, and an **embedded in-browser playable arcade modal**!
- **Interactive Recruiter CLI Terminal ("Dev Mode")**: Recruiter-friendly interactive shell supporting commands: `help`, `about`, `skills`, `projects`, `certs`, `education`, `contact`, `hire`, `cat resume`, and `clear`.
- **Verified Credentials**: MongoDB Associate Developer and Microsoft Azure Fundamentals (AZ-900) showcase.
- **Direct Connect Hub**: 1-click clipboard copy for email and phone number with animated toast notifications, plus a direct contact form.
- **Resume Hub**: Built-in modal resume overview with 1-click browser printing/PDF export.

---

## 📁 Directory Structure

```
sujith-portfolio/
├── index.html                     # Semantic, SEO-optimized, accessible single page structure
├── README.md                      # Documentation & deployment guide
└── assets/
    ├── css/
    │   └── style.css              # Custom styling, animations, responsive breakpoints
    ├── js/
    │   └── main.js                # Typewriter, modals, recruiter terminal, clipboard copy
    ├── games/
    │   └── openclaw_demo.html     # Embedded playable Captain Claw 2D engine
    └── images/
        ├── auction/               # Online auction screenshots & walkthrough gif
        │   ├── auction_demo.gif
        │   ├── landingpage.png
        │   ├── auctionpage.png
        │   ├── dashboard.png
        │   ├── auctionwinner.png
        │   ├── mybids.png
        │   └── admindashboard.png
        └── openclaw/              # OpenClaw gameplay gif & preview
            ├── gameplay.gif
            └── gameplay_screenshot.png
```

---

## 💻 How to Run Locally

### Option 1: Direct In-Browser (Zero Dependencies)
Simply double-click `index.html` or open it in Google Chrome, Microsoft Edge, or Firefox!

### Option 2: Local HTTP Server (Recommended for Arcade Iframe)
Using Node.js:
```bash
# Inside the sujith-portfolio directory:
npx serve .
# or
npx http-server . -p 8080
```

Or using Python:
```bash
python -m http.server 8080
```
Then navigate to `http://localhost:8080` in your browser.

---

## 🌐 How to Deploy for Free

### 1. GitHub Pages (Recommended)
You can deploy your portfolio directly as your personal GitHub site at `https://KLUsujith.github.io`:

1. Create a new public repository on GitHub named:
   `KLUsujith.github.io`
2. In your terminal inside `sujith-portfolio`:
   ```bash
   git init
   git add .
   git commit -m "Initial commit of Gaddamadugu Sujith portfolio"
   git branch -M main
   git remote add origin https://github.com/KLUsujith/KLUsujith.github.io.git
   git push -u origin main
   ```
3. Go to **Repository Settings** -> **Pages**, set branch to **main**, and click **Save**.
4. Your website will be live at `file:///C:/Users/sujit/Downloads/index.html` within 60 seconds!

### 2. Vercel / Netlify (1-Click Drag & Drop)
- **Vercel**: Install the Vercel CLI (`npm i -g vercel`) and run `vercel`, or link your GitHub repository on [vercel.com](https://vercel.com).
- **Netlify**: Go to [app.netlify.com/drop](https://app.netlify.com/drop) and drag the `sujith-portfolio` folder into the browser.

---

## 👤 Author Contact

- **Name**: Gaddamadugu Sujith
- **Email**: [gaddamadugusujith@gmail.com](mailto:gaddamadugusujith@gmail.com)
- **Phone**: +91 8639871729
- **GitHub**: [github.com/KLUsujith](https://github.com/KLUsujith)
- **Location**: Vijayawada, Andhra Pradesh, India
