# 🧠 IntelliSummarize - AI Meeting Notes Assistant

A **professional full-stack application** that transforms meeting transcripts into intelligent summaries using AI, featuring a secure backend and stunning UI that will impress any audience.

## ✨ Key Features

- **🎨 Premium UI/UX**: Glass morphism design with smooth animations
- **🔒 Secure Backend**: API keys hidden from frontend, proper server-side processing
- **🤖 AI-Powered**: Advanced summarization using Groq's LLaMA model
- **📧 Professional Email**: Automated sharing with custom templates
- **📱 Responsive Design**: Works perfectly on all devices
- **⚡ Real-time Feedback**: Toast notifications and loading states

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** (App Router) - Modern React framework
- **TypeScript** - Type safety and better development experience
- **TailwindCSS** - Utility-first styling with custom components
- **Framer Motion** - Smooth animations and transitions
- **Lucide React** - Beautiful, consistent icons
- **React Hot Toast** - Elegant notification system

### Backend
- **Next.js API Routes** - Serverless backend functions
- **Groq API** - Fast, free AI model (LLaMA 3)
- **EmailJS** - Reliable email delivery service

## 🚀 Quick Start

### 1. Installation
```bash
git clone <repository-url>
cd intellisummarize
npm install
```

### 2. Environment Setup
Create `.env.local`:
```env
GROQ_API_KEY=your_groq_api_key
EMAILJS_SERVICE_ID=your_service_id
EMAILJS_TEMPLATE_ID=your_template_id
EMAILJS_PUBLIC_KEY=your_public_key
```

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

## 🌐 Deployment Options

### Option 1: Vercel (Recommended)
1. Push to GitHub
2. Connect to [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy automatically

### Option 2: Azure App Service
1. Build the application: `npm run build`
2. Create Azure App Service
3. Configure environment variables
4. Deploy using Azure CLI or GitHub Actions

### Option 3: Netlify
1. Build: `npm run build`
2. Deploy to [Netlify](https://netlify.com)
3. Configure environment variables in Netlify dashboard

## 🔧 API Configuration

### Groq API Setup
1. Visit [console.groq.com](https://console.groq.com)
2. Create free account
3. Generate API key
4. Add to environment variables

### EmailJS Setup
1. Create account at [emailjs.com](https://www.emailjs.com)
2. Add email service (Gmail recommended)
3. Create email template with variables:
   - `{{to_email}}`
   - `{{subject}}`
   - `{{message}}`
   - `{{from_name}}`
4. Get Service ID, Template ID, and Public Key

## 📋 Usage Workflow

1. **Upload Transcript** 📄
   - Drag & drop .txt files
   - Or paste text directly
   - Real-time character count

2. **Customize AI Prompt** ✏️
   - Pre-filled executive summary prompt
   - Fully customizable for different use cases
   - Smart prompt suggestions

3. **Generate Summary** 🤖
   - One-click AI processing
   - Loading animations with progress
   - Editable output for refinement

4. **Share Professionally** 📧
   - Multiple recipient support
   - Custom subject lines
   - Email validation and preview

## 🎨 Design Philosophy

- **Glass Morphism**: Modern, professional aesthetic
- **Gradient Backgrounds**: Eye-catching visual hierarchy
- **Smooth Animations**: Framer Motion for fluid interactions
- **Responsive Layout**: Mobile-first design approach
- **Accessibility**: WCAG compliant with proper contrast ratios

## 🔒 Security Features

- **Backend API Routes**: All sensitive operations server-side
- **Environment Variables**: API keys never exposed to client
- **Input Validation**: Comprehensive data sanitization
- **Error Handling**: Graceful failure management
- **Rate Limiting**: Built-in protection against abuse

## 📊 Performance Optimizations

- **Code Splitting**: Automatic bundle optimization
- **Image Optimization**: Next.js built-in image handling
- **Caching**: Intelligent API response caching
- **Lazy Loading**: Components loaded on demand
- **Minification**: Production-ready asset compression

## 🎯 Project Highlights

### What Makes This Special:
- **Professional Grade**: Enterprise-level code quality
- **Modern Architecture**: Latest Next.js 14 features
- **Secure by Design**: No client-side API key exposure
- **Beautiful UI**: Award-worthy design aesthetics
- **Full-Stack**: Complete backend integration
- **Production Ready**: Deployment-optimized configuration

### Technical Excellence:
- TypeScript for type safety
- Proper error boundaries
- Loading states and feedback
- Form validation and sanitization
- Responsive design patterns
- SEO optimization

## 📄 License

MIT License - Perfect for academic and commercial use.

---

**Built with ❤️ to showcase modern full-stack development excellence**

*IntelliSummarize - Where AI meets beautiful design*