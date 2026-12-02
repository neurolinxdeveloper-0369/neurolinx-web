# Neurolinx Landing Page

- **Hero Section (Total Black)**:
  - Top-left original logo (`assets/logo.png`).
  - **Center Navigation**:
    - Lines replaced with **dots** `•`.
    - Text size refined (`0.875rem`) with pure white color (`#ffffff`).
    - On hover, text transitions to **brand red** (`#c8370b`).
  - Top-right "Experience View" button with red body, dark squircle arrow container, and rolling hover effect.
  - Left hero text:
    - **Headline**: **Engineering Intelligence Into** (Line 1) / **Every <span style="color:#c8370b">Connection</span>** (Line 2, Connection in red), with refined reduced font size.
    - **Subtext**: *"From smart buildings and energy management to railway safety, industrial IoT, and intelligent software"* followed by *"—we deliver innovative technology for smarter, safer, and more efficient operations."* formatted on its own single line.
  - Right hero text: `// SINCE - 2024 //`, description, and **Explore Our Capabilities** button.

- **2nd Page / Section (`#F8F8F8` with Animated Noise & 5 Vertical Lines)**:
  - **Background**: `#F8F8F8` with animated film-grain texture (`opacity: 0.14`).
  - **5 Vertical Grid Lines**: Subtle vertical dashed lines evenly spaced across the entire page behind the text.
  - **Left Column** (Starts immediately after 1st line `16.67%`):
    - **Badge**: `● Our Story` (red dot indicator `border-radius: 50%`, interactive red border hover effect).
    - **Purpose Statement in Quotations**: *“Our purpose is simple: make critical systems visible, reliable, efficient, and intelligent.”* (formatted in one single unbroken line with vertical red accent bar).
  - **Right Column** (Starts at center between 2nd & 3rd lines `41.67%`):
    - **Headline**: **Driven by technology, backed by experience, focused on <span style="color:#c8370b">manufacturing</span> excellence**.
    - **Story Content**:
      - Paragraph 1: *"We are an engineering-driven technology company specializing in **electronics, automation, communication, software, and intelligent systems**. From smart home solutions and IoT devices to industrial communication, enterprise software, and railway safety systems, we develop innovative solutions for real-world challenges."*
      - Paragraph 2: *"Today, we are advancing toward an integrated ecosystem of **hardware, cloud technology, AI, robotics, and custom silicon**, shaping the future of intelligent automation."*
    - **Actions**: **Learn More About Us [→]** & **Download Brochure ↓**.

- **3rd Page / Section (`#F8F8F8` with Animated Noise & 5 Vertical Lines)**:
  - **Background**: Identical to 2nd page (`#F8F8F8` with animated film-grain noise with increased opacity `0.22` for clear visibility and 5 vertical dashed grid lines).
  - **No extra text** added, exactly as requested.
  - **Vertical Column at First Line (`16.67%`)**:
    - **One at Top**: `■ How it works` pill button.
    - **One at Below**: `■ Who we serve` pill button.
    - Wrapped in a dedicated vertical column (`flex-direction: column; justify-content: space-between;`) along the 1st line, preventing any side-by-side wrapping on any screen size.

- **4th Page / Section (`#F8F8F8` with Animated Noise & 5 Vertical Lines)**:
  - **Background**: Identical `#F8F8F8` styling with animated noise texture overlay and 5 vertical dashed grid lines.
  - **Badge Button at First Line**:
    - `■ Why customer choose us` pill badge button positioned directly at the 1st line (`16.67%`).

- **Footer Section (Updated Text Details from Image 2 with Background Preserved)**:
  - **Dark Ambient Background (Preserved)**: Deep black `#060608` with warm amber-red radial ambient glow anchored in the bottom-right corner.
  - **Vertical Grid Lines (Preserved)**: 5 vertical dashed grid lines aligned with the page structure.
  - **Watermark (Preserved)**: Giant faint uppercase `MANUFACTURING ®` letters spanning across the footer base with red ambient glow shining through.
  - **Updated 5 Columns Content**:
    1. **Brand**: Neurolinx Global Private Limited logo, mission statement (*"Pioneering the future of electronics, automation, and AI robotics systems. Engineered for the next generation."*), and circular social buttons for LinkedIn and Twitter.
    2. **PRODUCTS**: Smart Home Automation, Non-UV Disinfection Light, Railways, FogPASS Device, Power Supply & Drivers.
    3. **SOLUTIONS**: Remote Monitoring System & Smart Metering, Internet of Things, Fab Foundry, Chip-Level Designing, Robotics & AI, POS Application.
    4. **COMPANY**: About Us, Leadership Team, Careers, Global Offices, Contact Us.
    5. **CONTACT**:
       - Phone: `+91 7013486961`, `+91 8074067851`
       - Email: `support@neurolinx.in`
       - Address: `C12/A, Industrial Area, Kushaiguda, Hyderabad, Secunderabad, Telangana 500062`
  - **Bottom Bar**:
    - Left: `© 2026 Neurolinx Global Private Limited. All rights reserved.`
    - Right: `Privacy Policy` and `Terms of Service`.

---

## 🚀 Live Preview

Install dependencies with `npm ci`, then run `npm run dev` and open [localhost:3001](http://localhost:3001).

Edit the React page components in `src/pages`. Run `npm run build` to generate the five public HTML routes in `dist`. Portainer runs the same build in Docker.
