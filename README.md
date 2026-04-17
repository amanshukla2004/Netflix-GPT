# 🎬 Netflix-GPT - Smart Movie Discovery Platform

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-7.0-646CFF?style=for-the-badge&logo=vite)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-06B6D4?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com/)
[![Redux](https://img.shields.io/badge/Redux-Toolkit-764ABC?style=for-the-badge&logo=redux)](https://redux-toolkit.js.org/)
[![Firebase](https://img.shields.io/badge/Firebase-Auth-FFCA28?style=for-the-badge&logo=firebase)](https://firebase.google.com/)
[![OpenAI](https://img.shields.io/badge/OpenAI-GPT--4-412991?style=for-the-badge&logo=openai)](https://openai.com/)

**Netflix-GPT** is a high-performance movie recommendation and discovery platform that combines the premium user experience of Netflix with the artificial intelligence of OpenAI's GPT models. Browse the latest blockbusters or get personalized suggestions using natural language.

---

## 🔥 Key Features

### 🤖 GPT-Powered Search
Struggling to find a movie? Just describe what you're in the mood for. "Funny 90s action movies" or "Psychological thrillers with a plot twist" – our integrated AI understands your intent and suggests the best titles.

### 🔐 Secure Authentication
Robust user management powered by **Firebase Authentication**. Sign up, sign in, and manage your profile securely.

### 🎭 Beautiful UI/UX
- **Dynamic Hero Section**: Auto-playing trailers with real-time movie titles and descriptions.
- **Categorized Movie Rows**: Explore Now Playing, Popular, Top Rated, and Upcoming movies.
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop screens using **Tailwind CSS 4**.

### 🌐 Multi-Language Support
Catering to a global audience with support for:
- 🇺🇸 English
- 🇮🇳 Hindi
- 🇪🇸 Spanish

### ⚡ State Management
Powered by **Redux Toolkit** for efficient data fetching, caching, and seamless state transitions across the application.

---

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite, Tailwind CSS 4
- **State Management**: Redux Toolkit, React-Redux
- **Backend/Auth**: Firebase
- **API Integration**: TMDB API (Movies Data), OpenAI/OpenRouter (AI Recommendations)
- **Routing**: React Router DOM 7

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- TMDB API Key
- OpenAI/OpenRouter API Key

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/amanshukla2004/Netflix-GPT.git
   cd Netflix-GPT
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env` file in the root directory and add your credentials:
   ```env
   VITE_TMDB_KEY=your_tmdb_key_here
   VITE_OPENAI_KEY=your_openai_key_here
   VITE_FIREBASE_API_KEY=your_firebase_key
   # ... other firebase config vars
   ```

4. **Run development server**
   ```bash
   npm run dev
   ```

---

## 📸 Screenshots

| Login Page | Browse Movies |
| :---: | :---: |
| ![Login Screenshot](https://placehold.co/600x400?text=Login+Page) | ![Browse Screenshot](https://placehold.co/600x400?text=Browse+Movies) |

| GPT Search | Multi-Language Support |
| :---: | :---: |
| ![GPT Search](https://placehold.co/600x400?text=GPT+Search) | ![Language Support](https://placehold.co/600x400?text=Multi-Language+UI) |

---

## 🗺️ Roadmap
- [ ] Implement individual movie detail pages
- [ ] Add "My Watchlist" functionality
- [ ] Integrate trailer playback within GPT search results
- [ ] Voice-activated GPT search

---

## 📄 License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing
Contributions are welcome! Please feel free to submit a Pull Request.

---
Built with ❤️ by [Aman Shukla](https://github.com/amanshukla2004)
