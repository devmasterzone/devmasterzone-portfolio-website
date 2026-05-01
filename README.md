# 🚀 Personal Portfolio Website — DevMasterZone

A modern, professional, and fully responsive **Personal Portfolio Website** built with pure **HTML, CSS, and JavaScript**.

This project is created by **DevMasterZone** for students, beginners, frontend developers, freelancers, and job seekers who want to showcase their skills, projects, experience, education, and contact details in a clean and attractive way.

---

## 📌 Project Overview

This portfolio website includes all important sections required for a professional developer portfolio. It comes with a modern UI, dark/light mode, animations, project filtering, resume download option, contact form validation, and responsive design.

You can easily customize this template with your own name, skills, projects, resume, social links, and contact information.

---

## 📁 Folder Structure

```bash
portfolio/
├── index.html                  # Main portfolio page
├── 404.html                    # Custom 404 error page
├── README.md                   # Project documentation
│
├── css/
│   ├── style.css               # Main stylesheet: variables, components, layout
│   ├── animations.css          # Keyframes, scroll reveal, transitions
│   └── responsive.css          # Mobile-first responsive breakpoints
│
├── js/
│   ├── main.js                 # Navbar, theme toggle, project filter, scroll actions
│   ├── animations.js           # Typing effect, scroll reveal, counter animation
│   └── form.js                 # Contact form validation and submission handling
│
├── images/                     # Website images
│   ├── profile.jpg             # Profile image
│   ├── project-1.jpg           # Project screenshot
│   ├── project-2.jpg           # Project screenshot
│   └── project-3.jpg           # Project screenshot
│
└── assets/
    └── resume.pdf              # Add your resume PDF here
```

## ✅ Features
- 🌑 Dark / Light mode with localStorage
- ✍️ Typing animation in hero section
- 🎞️ Scroll reveal animations
- 📊 Animated skill progress bars
- 🔢 Counter animation for stats
- 🗂️ Project filter: All / Angular / React / Full Stack
- ✅ Contact form validation
- 🍞 Toast notification after form submission
- 📱 Fully responsive design
- 🔝 Back to top button
- ⏳ Loading spinner
- 🔗 Active menu highlight on scroll
- ⬇️ Resume download button
- 👁️ Resume view option
- 🔍 SEO-friendly meta tags
- 📄 Custom 404 page
- 🎨 Easy color customization using CSS variables
- 🧩 Clean and beginner-friendly code structure


## 📄 Website Sections

The portfolio website includes the following sections:

- Header / Navigation Bar
- Hero Section
- About Me
- Skills
- Services
- Featured Projects
- Work Experience
- Education
- Resume / Call To Action
- Contact
- Footer

## 🛠️ Technologies Used
- HTML5
- CSS3
- JavaScript
- Font Awesome Icons
- Google Fonts

## 🛠️ How to Use

1. **Open** `index.html` in any browser (no build tool needed)
2. **Personalize** your details in `index.html`:
   - Name, email, phone, location
   - Skills, project details, experience, education
   - Social media links
3. **Add your resume**: Place your PDF at `assets/Resume.pdf`
4. **Add your photo**: Replace the icon placeholder with an `<img>` tag pointing to `images/profile.jpg`
5. **Deploy** to GitHub Pages, Netlify, or Vercel for free hosting

## 🖼️ Adding Your Profile Photo

In `index.html`, find `.avatar-placeholder` and replace with:
```html
<img src="images/profile.jpg" alt="Rahul Sharma" class="avatar-img" />
```
Add to `css/style.css`:
```css
.avatar-img {
  width: 200px;
  height: 200px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid var(--primary);
  box-shadow: 0 0 60px var(--primary-glow);
  z-index: 2;
}
```

## 🌐 Deployment

### GitHub Pages
1. Push to GitHub repo
2. Settings → Pages → Deploy from main branch

### Netlify
1. Drag the `portfolio/` folder to netlify.com/drop

### Vercel
1. Import repo at vercel.com

## 📧 Contact Form

The form currently simulates submission with a 2-second delay. To make it functional:
- Use **EmailJS** (free): https://www.emailjs.com
- Use **Formspree** (free): https://formspree.io
- Replace the `await new Promise(...)` in `js/form.js` with your API call

## 🎨 Customization

Colors are defined as CSS variables in `css/style.css`:
```css
:root {
  --primary: #6c63ff;   /* Main purple */
  --accent: #00d4aa;    /* Teal accent */
  --bg: #0a0a0f;        /* Dark background */
}
```
Change these to match your brand!

---

© 2026 DevMasterZone. Free to use for learning and personal projects. Designed & Developed by DevMasterZone.
