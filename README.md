# 🍅 Retro Pomodoro App

A minimalist, retro-styled Pomodoro timer web application built with React. Features a dark, pixelated aesthetic inspired by classic arcade games while maintaining modern usability.

## ✨ Features

### 🎯 Pomodoro Timer
- **25-minute work sessions** with 5-minute breaks
- **Visual progress bar** showing session completion
- **Session counter** to track completed Pomodoros
- **Audio notifications** using Web Audio API (retro beep sounds)
- **Browser notifications** when sessions complete
- **Skip functionality** to jump between work and break modes
- **Persistent state** - timer continues where you left off

### ✅ Todo List
- **Full CRUD operations** (Create, Read, Update, Delete)
- **Click to complete** tasks with visual feedback
- **Inline editing** - double-click or use edit icon
- **Progress tracking** with visual progress bar
- **Persistent storage** using localStorage
- **Completion statistics** showing progress

### 🔥 Bother List
- **Distraction management** - capture things that bother you during work
- **Priority system** with high-priority indicators (🔥)
- **Visual priority sorting** - urgent items appear first
- **Same CRUD functionality** as Todo list
- **Completion tracking** with progress visualization
- **Motivational messages** when all items are completed

### 🎨 Design Features
- **Retro pixel aesthetic** using Press Start 2P font
- **Dark theme** with carefully chosen colors for eye comfort
- **Responsive design** - works on desktop and mobile
- **Pixel-perfect borders** and button styling
- **Smooth animations** and hover effects
- **Custom scrollbars** matching the retro theme

## 🎨 Color Palette

- **Background**: `#2B2A2A` (Dark charcoal)
- **Text**: `#F5F2F2` (Off-white)
- **Primary**: `#FEB05D` (Warm orange)
- **Secondary**: `#5A7ACD` (Soft blue)
- **Accent**: `#FF6B6B` (Soft red for urgency)

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone or download the project**
   ```bash
   cd D:\Codes\Local\pomodoro-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## 🎮 How to Use

### Pomodoro Timer
1. Click **START** to begin a 25-minute work session
2. The timer will automatically switch to a 5-minute break when complete
3. Use **RESET** to restart the current session
4. Use **BREAK**/**WORK** buttons to skip between modes
5. Enable browser notifications for alerts when away from the tab

### Managing Tasks
1. **Add Todo**: Type in the input field and press Enter or click the + button
2. **Complete Task**: Click the circle icon next to any task
3. **Edit Task**: Click the edit icon to modify task text
4. **Delete Task**: Click the trash icon to remove a task
5. **Track Progress**: Watch the progress bar fill as you complete tasks

### Bother List
1. **Add Distractions**: Add anything that bothers or distracts you
2. **Set Priority**: Click the lightning bolt icon for urgent items
3. **Handle Items**: Mark as complete when you've addressed them
4. **Stay Focused**: High-priority items appear at the top with 🔥 indicator

## 💾 Data Persistence

All your data is automatically saved to your browser's localStorage:
- Timer state (current time, mode, session count)
- Todo list items and their completion status
- Bother list items with priority settings
- All data persists between browser sessions

## 🔧 Technical Details

### Built With
- **React 18** - Modern React with hooks
- **Vite** - Fast development and building
- **Lucide React** - Beautiful, consistent icons
- **CSS3** - Custom pixel-art styling
- **Web Audio API** - Retro sound notifications
- **Notification API** - Browser notifications

### Project Structure
```
src/
├── components/
│   ├── Timer.jsx          # Pomodoro timer component
│   ├── TodoList.jsx       # Todo list management
│   └── BotherList.jsx     # Distraction management
├── hooks/
│   └── usePomodoroTimer.js # Custom timer logic hook
├── App.jsx                # Main app component
├── App.css               # Component-specific styles
└── index.css             # Global styles and theme
```

### Key Features Implementation
- **Custom Hook**: `usePomodoroTimer` manages all timer logic
- **localStorage Integration**: Automatic persistence across sessions
- **Responsive Design**: CSS Grid and Flexbox for layout
- **Accessibility**: Keyboard navigation and screen reader support
- **Performance**: Optimized re-renders with proper React patterns

## 🎯 Usage Tips

1. **Focus Sessions**: Use the timer for dedicated work periods
2. **Capture Distractions**: Add bothers immediately when they pop up
3. **Prioritize**: Mark urgent distractions to handle them first
4. **Break Tasks**: Break large todos into smaller, manageable pieces
5. **Review Progress**: Check your session count and completion rates

## 🔮 Future Enhancements

Potential features for future versions:
- Custom session lengths (15, 30, 45 minutes)
- Statistics and analytics dashboard
- Export/import functionality
- Themes and customization options
- Team collaboration features
- Integration with productivity apps

## 🐛 Troubleshooting

### Timer Issues
- **Timer not starting**: Check if browser notifications are enabled
- **No sound**: Ensure audio is not muted and Web Audio is supported

### Storage Issues
- **Data not saving**: Check if localStorage is enabled in your browser
- **Data lost**: Avoid using incognito/private browsing mode

### Visual Issues
- **Font not loading**: Check internet connection for Google Fonts
- **Layout broken**: Try refreshing the page or clearing browser cache

## 📱 Browser Support

Tested and supported on:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📄 License

This project is open source and available under the MIT License.

---

**Made with ❤️ for productivity enthusiasts who love retro aesthetics!**

*Stay focused, get things done, and enjoy the pixel-perfect experience!* 🎮✨
