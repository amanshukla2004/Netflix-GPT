# HELP.md – Project Commands Cheat Sheet

## 📦 Project Setup
```bash
# Install dependencies
npm install

# Run the development server (hot‑reloading)
npm run dev
```

## 🧹 Linting & Quality
```bash
# Run ESLint
npm run lint

# Auto‑fix lint errors (if any)
npm run lint -- --fix

# Audit and fix vulnerabilities
npm audit fix
```

## 📦 Build & Preview
```bash
# Create a production build
npm run build

# Preview the production build locally
npm run preview
```

## 🗂️ Git Workflow
```bash
# Initialise a repository (if not already)
git init

# Add all changes
git add .

# Commit changes with a message
git commit -m "Your commit message"

# Push to remote (replace <branch> with your branch, e.g., main)
git push origin <branch>
```

> **Tip:** Set the upstream branch once:
```bash
git push -u origin <branch>
```

## 🔥 Firebase Hosting
```bash
# Login to Firebase (only needed once)
firebase login

# Initialise Firebase Hosting in the project (run once)
firebase init hosting
#   • Choose the existing Firebase project
#   • Set public directory to 'dist' (or 'build' if you change it)
#   • Configure as a single‑page app (yes)

# Deploy the site to Firebase Hosting
firebase deploy
```

### Useful Firebase CLI Shortcuts
```bash
# List configured projects
firebase projects:list

# Set a default project for the current directory
firebase use --add

# Deploy only hosting (skip functions, etc.)
firebase deploy --only hosting
```

## 🧹 Clean Up
```bash
# Remove node_modules and reinstall (if you hit dependency issues)
rm -rf node_modules && npm install
```

---
*Keep this file handy for quick reference while working on the Netflix‑GPT project.*

## 💼 LinkedIn Post Template

> **🚀 Introducing Netflix‑GPT – AI‑Powered Movie Discovery!**  
> 
> I’m thrilled to share my latest project, **Netflix‑GPT**, a modern web app that combines the sleek UI of Netflix with OpenAI’s GPT‑4 for intelligent movie recommendations. Built with **React 19**, **Vite**, **Tailwind CSS 4**, **Redux Toolkit**, and **Firebase Auth**, it delivers a seamless, responsive experience across desktop, tablet, and mobile.
> 
> **Key Highlights**
> - GPT‑driven natural‑language search for movies.
> - Multi‑language support (English, Hindi, Spanish).
> - Secure Firebase authentication & real‑time user profiles.
> - Dynamic hero section with auto‑playing trailers.
> - Premium responsive design and dark‑mode ready.
> 
> 🔗 **Live Demo:** https://netflixgpt-amanshukla2004.web.app  
> 📂 **Source Code:** https://github.com/amanshukla2004/Netflix-GPT  
> 
> Feel free to explore, star the repo, or reach out with feedback!

## 🔖 GitHub “About” Section (Project Description)

> **Netflix‑GPT – Smart Movie Discovery Platform**
> A React‑based web app that leverages OpenAI’s GPT‑4 to power natural‑language movie search, backed by TMDB data and secured with Firebase authentication. Features include multi‑language support, responsive design, Redux state management, and a sleek UI inspired by Netflix.
