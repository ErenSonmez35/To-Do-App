# 📝 Modern To-Do List Application

A modern and user-friendly to-do list application. Built with pure HTML, CSS, and Vanilla JavaScript.

![To-Do List Demo](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

## ✨ Features

### Core Functions
- ✅ **Add Task**: Create new tasks
- 🗑️ **Delete Task**: Remove completed or unwanted tasks
- ✔️ **Mark Complete**: Mark tasks as completed
- ✏️ **Edit Task**: Double-click to edit tasks

### Advanced Features
- 🎯 **Drag & Drop**: Reorder tasks with drag and drop
- 💾 **LocalStorage**: Tasks are automatically saved in browser
- 🔍 **Filter System**: 
  - All
  - Pending
  - Done
- 🌓 **Dark/Light Theme**: Eye-friendly theme switching
- 📊 **Task Counters**: Real-time counter for each category

### UI/UX Features
- 📱 **Responsive Design**: Perfect view on all devices
- ✨ **Animations**: Smooth transitions and hover effects
- 🎨 **Modern Gradient Design**: Elegant and professional appearance
- ⌨️ **Keyboard Shortcuts**: Quick task addition with Ctrl/Cmd + K

## 🚀 Installation

1. Clone the repository:
```bash
git clone https://github.com/username/to-do-app.git
```

2. Navigate to project folder:
```bash
cd to-do-app
```

3. Open `index.html` in your browser:
```bash
# Linux/Mac
open index.html

# Windows
start index.html
```

Or use a local server:
```bash
# Python 3
python -m http.server 8000

# Node.js
npx serve
```

## 📁 Project Structure

```
to-do-app/
│
├── index.html          # Main HTML file
├── css/
│   └── style.css       # All styles and theme variables
├── js/
│   └── main.js         # Application logic and functionality
├── README.md           # Project documentation
└── LICENSE             # MIT License
```

## 🎮 Usage

### Adding a Task
1. Type your task in the input field at the top
2. Click the "Add Task" button or press Enter

### Completing a Task
- Click the checkbox next to the task

### Deleting a Task
- Click the "×" button that appears when hovering over the task

### Editing a Task
- Double-click on the task text
- Edit and press Enter or click outside

### Reordering Tasks
- Drag using the handle (⋮⋮) on the left side of the task
- Drop it in the desired position

### Filtering
- **All**: Shows all tasks
- **Pending**: Shows only incomplete tasks
- **Done**: Shows only completed tasks

### Changing Theme
- Click the sun/moon icon in the top right corner

## 🛠️ Technical Details

### Technologies Used
- **HTML5**: Semantic tags
- **CSS3**: Flexbox, Grid, CSS Variables, Animations
- **Vanilla JavaScript**: ES6+ features

### JavaScript Features
- Drag & Drop API
- LocalStorage API
- Event Delegation
- State Management
- DOM Manipulation

### CSS Features
- CSS Custom Properties (Variables)
- Responsive Design
- Flexbox Layout
- CSS Animations & Transitions
- Dark/Light Theme Support

## 🎨 Color Palette

### Light Theme
- Primary: `#667eea` → `#764ba2` (Gradient)
- Background: `#f5f7fa`
- Text: `#2d3748`

### Dark Theme
- Primary: `#667eea` → `#764ba2` (Gradient)
- Background: `#1a202c`
- Text: `#f7fafc`

## 📱 Browser Support

- ✅ Chrome (last 2 versions)
- ✅ Firefox (last 2 versions)
- ✅ Safari (last 2 versions)
- ✅ Edge (last 2 versions)

## 🔐 Security

- XSS protection (HTML escape)
- Input sanitization
- Secure localStorage usage

## 🤝 Contributing

1. Fork this repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Create a Pull Request

## 📝 License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

## 👤 Developer

**Eren**

- GitHub: [@username](https://github.com/username)

## 🙏 Acknowledgments

Thank you for checking out this project! Don't forget to give it a ⭐

---

**Note**: This project is for educational purposes and demonstrates modern web development techniques without using frameworks.
