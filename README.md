# PFM Comparison Tool

An interactive comparison tool for Personal Finance Management (PFM) applications. Built with React, TypeScript, and Tailwind CSS.

## 🚀 Live Demo

[View Live App](https://pfm-comparison-tool.vercel.app)

## 📋 Features

- **18 PFM Apps**: Compare Monarch, Copilot, YNAB, PocketMoney, and more
- **Interactive Filtering**: Filter apps by features across 5 categories (Core, Platform, Privacy, Business, Niche)
- **Multi-Select Mode**: Select multiple features to find apps that match ALL criteria
- **App Detail View**: Click any app to highlight only its features
- **Responsive Design**: Works beautifully on mobile, tablet, and desktop
- **Modern UI**: Built with Framer Motion animations and Tailwind CSS

## 🛠️ Tech Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS v4** - Styling
- **Framer Motion** - Animations
- **Lucide React** - Icons

## 🏃‍♂️ Running Locally

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📦 Deployment

This app is optimized for Vercel deployment:

```bash
# Deploy to Vercel
vercel

# Deploy to production
vercel --prod
```

Or connect your GitHub repository to Vercel for automatic deployments.

## 📚 Project Structure

```
pfm-comparison-tool/
├── src/
│   ├── App.tsx           # Main application component
│   ├── data/
│   │   └── apps.ts       # PFM app data and feature categories
│   ├── main.tsx          # Entry point
│   └── index.css         # Global styles
├── Feature Lists/        # PDF feature lists for specific apps
├── app-comparison/       # CSV research data
└── pfm-comparison-tool-prd.md  # Product requirements document
```

## 🎯 How to Use

1. **Browse Apps**: View all 18 personal finance apps at the top
2. **Select an App**: Click any app card to see only its features highlighted
3. **Filter by Features**: Click feature tags to filter apps that have ALL selected features
4. **Switch Modes**: Selecting an app clears filters, and selecting features clears app selection

## 📄 License

ISC

## 🤝 Contributing

This is a showcase project, but suggestions and improvements are welcome!
