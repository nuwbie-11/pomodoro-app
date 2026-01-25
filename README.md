# 🍅 RETRO POMO

A premium, modern retro-styled Pomodoro productivity suite built with React. This application blends a nostalgic 8-bit aesthetic with a high-performance architectural foundation to help you stay focused, manage tasks, and sequester distractions effortlessly.

## 🚀 The Core Philosophy: Focus + Distraction Management

Unlike standard timers, **RETRO POMO** is designed around the "Brain Dump" principle. When a distraction arises during your work session, don't break your flow—dump it into the **Bother List**. 

- **Todo List**: Your proactive goals for the day.
- **Bother List**: Your reactive distractions (sequestered to protect your flow).
- **Timer**: The authoritative engine for deep work and required rest.

---

## ✨ Key Features

### 🎯 Pro-Grade Pomodoro Timer
- **High-Efficiency Engine**: Refactored timing logic to prevent browser-induced drift.
- **Intelligent Cycles**: 25m / 5m default cycles with automated transitions.
- **Audio Synthesis**: Retro "Square Wave" beeps generated on-the-fly via Web Audio API.
- **Dynamic UX**: The timer changes colors based on state (Work vs. Break vs. Critical 5m).
- **Notification API**: Native browser alerts when a session completes.

### ✅ Task & Distraction Management
- **Unified List Logic**: Powered by a custom `useList` hook for consistent CRUD operations.
- **Bother List Strategy**: Priority system with 1-click "Urgent" toggle (🔥).
- **Smart Sorting**: The Bother List automatically bubbles urgent items to the top.
- **Inline Editing**: Double-click or use the pixel-icon to rename tasks instantly.
- **Visual Progress**: Real-time progress bars for every list to visualize completion.

### 🎮 Premium Retro Design
- **App-Like Experience**: A strictly controlled, non-scrollable fixed layout where only lists scroll internally.
- **Modern Design Tokens**: Centralized CSS variables for a curated, high-contrast retro palette.
- **Responsive Grid**: Fluid layout that adapts from large monitors to mobile handhelds.
- **Pixel Perfection**: Optimized font rendering (`Press Start 2P`) and pixel-perfect UI borders.

---

## 🔧 Technical Architecture

### Tech Stack
- **Frontend**: React 18 + Vite
- **Icons**: Lucide React (Pixel-optimized)
- **Styling**: Vanilla CSS (Zero dependencies, pure performance)
- **State**: React Hooks + localStorage Persistence

### Project Structure
```text
src/
├── components/
│   ├── Timer.jsx          # High-precision timer component
│   ├── TodoList.jsx       # Proactive task management
│   └── BotherList.jsx     # Reactive distraction management
├── hooks/
│   ├── usePomodoroTimer.js # Timing engine & notification logic
│   └── useList.js          # Unified CRUD & persistence logic
├── App.jsx                # Layout orchestrator
└── index.css              # Centralized design system & utilities
```

### Technical Highlights
- **Persistent State**: Automated persistence in `localStorage` for all timer states and lists.
- **Hook-Driven Logic**: Logic is completely decoupled from the UI, making the app modular and robust.
- **Zero-Scroll Layout**: Uses advanced Flexbox/Grid hierarchies to lock the screen and enable internal container scrolling.
- **Performance Optimized**: Minimized re-renders through strict effect management and memoized update patterns.

---

## 🎮 Getting Started

### Installation

1. **Clone the repo**
   ```bash
   git clone [your-repo-url]
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Launch the Engine**
   ```bash
   npm run dev
   ```

### Deployment
```bash
npm run build
```

---

## 📄 License
Open source under the MIT License.

---

**Built with ❤️ for productivity enthusiasts who demand state-of-the-art tools with old-school soul.** 🎮✨
