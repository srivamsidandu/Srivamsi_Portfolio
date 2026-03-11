# 🚀 Stunning Portfolio Website

A modern, responsive, and visually stunning portfolio website built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion. Designed to impress with smooth animations, beautiful gradients, and a professional dark theme.

## ✨ Features

- **Modern Tech Stack**: Built with Next.js 14, TypeScript, and Tailwind CSS
- **Stunning Animations**: Smooth animations powered by Framer Motion
- **Fully Responsive**: Looks great on all devices (mobile, tablet, desktop)
- **Dark Theme**: Professional dark theme with vibrant accent colors
- **Interactive Elements**: Hover effects, scroll animations, and smooth transitions
- **Easy to Customize**: Well-organized code with clear comments
- **SEO Optimized**: Proper meta tags and semantic HTML
- **Fast Performance**: Optimized for speed and performance
- **Easy Deployment**: One-click deploy to Vercel

## 🎨 Sections

1. **Hero Section** - Eye-catching introduction with animated gradients
2. **About** - Tell your story with highlights
3. **Experience** - Timeline of your work history
4. **Projects** - Showcase your best work with tech stacks
5. **Skills** - Visual representation of your technical skills
6. **Contact** - Contact form and social links

## 🛠️ Technologies Used

- **Framework**: Next.js 14 (React)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Deployment**: Vercel

## 📦 Installation

### Prerequisites

Make sure you have Node.js (v18 or higher) installed on your machine.

### Steps

1. **Navigate to the project directory**:
   ```bash
   cd /Users/srivamsi/Desktop/PORTFOLIO
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser** and visit:
   ```
   http://localhost:3000
   ```

## 🎯 Customization Guide

### 1. Personal Information

Update your personal details in these files:

#### `app/layout.tsx`
```typescript
export const metadata: Metadata = {
  title: 'Your Name - Portfolio',
  description: 'Your professional title',
}
```

#### `components/Hero.tsx`
- Update your name (line 32)
- Update your tagline (line 42)
- Update your description (line 52)
- Update social links (lines 12-14):
  ```typescript
  const socialLinks = [
    { icon: Github, href: 'https://github.com/YOUR_USERNAME', label: 'GitHub' },
    { icon: Linkedin, href: 'https://linkedin.com/in/YOUR_PROFILE', label: 'LinkedIn' },
    { icon: Mail, href: 'mailto:YOUR_EMAIL@example.com', label: 'Email' },
  ]
  ```

### 2. About Section

Edit `components/About.tsx`:
- Update the "About Me" text (lines 50-65)
- Modify highlights to match your strengths (lines 13-30)

### 3. Experience

Edit `components/Experience.tsx`:
- Replace the experiences array (lines 13-48) with your actual work history
- Update company names, job titles, dates, and descriptions

### 4. Projects

Edit `components/Projects.tsx`:
- Replace the projects array (lines 13-70) with your actual projects
- Update project titles, descriptions, tech stacks, and links
- Change emojis to match your projects or use actual images

**To use real images**:
1. Create a `public/projects` folder
2. Add your project images
3. Replace the emoji with an `<Image>` component:
   ```tsx
   <Image src="/projects/your-image.png" alt="Project" fill />
   ```

### 5. Skills

Edit `components/Skills.tsx`:
- Update skill categories and levels (lines 13-43)
- Modify the percentage values based on your proficiency
- Add/remove technologies in the additional skills section (lines 109-122)

### 6. Contact

Edit `components/Contact.tsx`:
- Update email and location (lines 14-25)
- Update social links (lines 27-31)
- Configure form submission (currently just a static form - see below for form setup)

### 7. Colors & Theme

The portfolio uses a blue/purple gradient theme. To customize colors:

#### `tailwind.config.js`
```javascript
colors: {
  primary: {
    // Modify these color values
    400: '#38bdf8',  // Main accent color
    500: '#0ea5e9',  // Primary color
    // ... other shades
  },
}
```

#### `app/globals.css`
Update the gradient text and glow effects if needed.

## 📧 Setting Up Contact Form

The contact form is currently static. To make it functional:

### Option 1: EmailJS (Recommended for beginners)
```bash
npm install @emailjs/browser
```

Update `components/Contact.tsx` to use EmailJS:
```typescript
import emailjs from '@emailjs/browser'

const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault()
  emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', e.target, 'YOUR_PUBLIC_KEY')
    .then(() => alert('Message sent!'))
    .catch(() => alert('Failed to send'))
}
```

### Option 2: Formspree
Use Formspree by adding their endpoint to your form action.

### Option 3: Backend API
Create your own API route in `app/api/contact/route.ts`.

## 🚀 Deployment to Vercel

### Method 1: Using Vercel CLI (Recommended)

1. **Install Vercel CLI**:
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**:
   ```bash
   vercel login
   ```

3. **Deploy**:
   ```bash
   vercel
   ```

4. **For production deployment**:
   ```bash
   vercel --prod
   ```

### Method 2: Using Vercel Dashboard

1. **Push your code to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Visit [vercel.com](https://vercel.com)**

3. **Click "Import Project"**

4. **Select your GitHub repository**

5. **Click "Deploy"**

That's it! Vercel will automatically:
- Install dependencies
- Build your project
- Deploy to production
- Provide you with a live URL

### Custom Domain (Optional)

1. Go to your project settings in Vercel
2. Click "Domains"
3. Add your custom domain
4. Update your domain's DNS settings as instructed

## 📁 Project Structure

```
PORTFOLIO/
├── app/
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Main page (combines all sections)
├── components/
│   ├── Navigation.tsx       # Navigation bar
│   ├── Hero.tsx            # Hero section
│   ├── About.tsx           # About section
│   ├── Experience.tsx      # Experience timeline
│   ├── Projects.tsx        # Projects showcase
│   ├── Skills.tsx          # Skills section
│   └── Contact.tsx         # Contact form
├── public/                 # Static files (images, etc.)
├── package.json
├── tsconfig.json
├── tailwind.config.js
├── next.config.js
└── README.md
```

## 🎨 Design Features

- **Gradient Background**: Animated gradient orbs in the hero section
- **Grid Pattern**: Subtle grid background effect
- **Smooth Scrolling**: Smooth scroll behavior between sections
- **Scroll Animations**: Elements fade in as you scroll
- **Hover Effects**: Interactive hover states on all clickable elements
- **Mobile Menu**: Responsive mobile navigation
- **Loading Animations**: Staggered animations for better UX

## 🐛 Troubleshooting

### Issue: Animations not working
- Make sure Framer Motion is installed: `npm install framer-motion`

### Issue: Styles not applying
- Delete `.next` folder and restart dev server
- Run `npm run build` to check for errors

### Issue: Build fails on Vercel
- Check that all imports are correct
- Ensure all environment variables are set
- Review build logs for specific errors

## 📝 Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run ESLint
```

## 🔄 Updates & Maintenance

To keep your portfolio fresh:
1. Regularly update your projects section
2. Add new skills as you learn them
3. Update experience when you change jobs
4. Keep dependencies updated: `npm update`

## 📄 License

This project is open source and available for personal use. Feel free to customize it for your own portfolio!

## 🤝 Contributing

Found a bug or have a suggestion? Feel free to open an issue or submit a pull request!

## 💡 Tips for Success

1. **Use Real Content**: Replace all placeholder text with your actual information
2. **Add Real Projects**: Showcase your best work with live links
3. **Professional Images**: Use high-quality project screenshots
4. **Keep It Updated**: Regularly update your portfolio with new projects and skills
5. **Test Thoroughly**: Check on different devices and browsers
6. **Optimize Images**: Compress images for faster loading
7. **SEO**: Update meta tags for better search engine visibility

## 🌟 Show Your Support

If you like this portfolio template, give it a star ⭐ and share it with others!

---

**Built with ❤️ by Srivamsi Dandu**

Good luck with your portfolio! 🚀
