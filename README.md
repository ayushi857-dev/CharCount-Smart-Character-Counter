# ✍️ CHARCOUNT
### Smart Character Counter

**Write freely. Track precisely. Stay within limits.**

A lightweight writing utility that transforms everyday text input into a clear, real-time character tracking experience.

[![EXPLORE PROJECT](https://img.shields.io/badge/✦_EXPLORE_PROJECT-6366F1?style=for-the-badge)](https://github.com/ayushi857-dev/CharCount-Smart-Character-Counter) [![REPORT ISSUE](https://img.shields.io/badge/REPORT_ISSUE-18181B?style=for-the-badge)](https://github.com/ayushi857-dev/CharCount-Smart-Character-Counter/issues) [![DEVELOPER PROFILE](https://img.shields.io/badge/DEVELOPER_PROFILE-0F766E?style=for-the-badge)](https://github.com/ayushi857-dev)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

---

## ✦ Project Overview

CharCount is a browser-based text utility designed to help users monitor their writing through real-time character counting.

Whether preparing a social media caption, writing a short description, composing a message, or working within a text limit, knowing the length of written content can make the process easier.

The interface focuses on immediate feedback, simple interaction, and a distraction-free writing experience.

## ✨ Key Features

- **Live Character Counting** — Updates the character count as text is entered.
- **Instant Feedback** — Displays text statistics without requiring a page refresh.
- **Clean Writing Area** — Provides a focused space for entering and editing text.
- **Limit Awareness** — Can communicate progress against a configured character limit, if implemented.
- **Responsive Interface** — Designed for comfortable use across screen sizes.
- **Lightweight Implementation** — Built using HTML, CSS, and vanilla JavaScript.

## 🎯 Why CharCount?

Different platforms and writing formats often have different text-length requirements.

CharCount makes it easier to understand how much content has been written and whether it fits a desired limit.

Its simple interface keeps the focus on writing rather than navigating complicated tools.

## 🖥️ Interface Preview

![CharCount Preview](screenshot.png)

*CharCount — Real-Time Character Counter Interface*

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Text input and interface structure |
| CSS3 | Layout, styling, and visual feedback |
| JavaScript | Live character calculation and DOM updates |

### Engineering Approach

**HTML5 — Structure**

Defines the text input area, counter display, and supporting interface elements.

**CSS3 — Presentation**

Creates a readable writing environment with consistent spacing and visual hierarchy.

**JavaScript — Functionality**

Listens for text input events, calculates character statistics, and updates the displayed values dynamically.

## ⚙️ How It Works

1. The user enters or edits text in the writing area.
2. JavaScript listens for input events.
3. The current text is read from the input element.
4. Character statistics are calculated.
5. The interface updates immediately with the latest count.

This event-driven approach keeps the counter responsive and easy to maintain.

## 📊 Character Counting Logic

A basic JavaScript character count can be calculated using:

```javascript
const text = textarea.value;
const characterCount = text.length;
```

For a more complete writing utility, additional statistics can be calculated:

```javascript
const trimmedText = text.trim();

const wordCount = trimmedText
  ? trimmedText.split(/\s+/).length
  : 0;
```

## 📂 Project Structure

```text
CharCount-Smart-Character-Counter/
│
├── index.html
├── style.css
├── script.js
├── screenshot.png
└── README.md
```

| File | Responsibility |
|---|---|
| `index.html` | Main application structure |
| `style.css` | Interface styling |
| `script.js` | Character counting functionality |
| `screenshot.png` | Project preview |
| `README.md` | Project documentation |

## 🚀 Getting Started

### Prerequisites

- Modern web browser
- Git
- Visual Studio Code or another code editor

### 1. Clone the Repository

```bash
git clone https://github.com/ayushi857-dev/CharCount-Smart-Character-Counter.git
```

### 2. Navigate to the Project

```bash
cd CharCount-Smart-Character-Counter
```

### 3. Launch the Application

Open `index.html` in your browser.

You can also use the Live Server extension in Visual Studio Code.

## 🧠 Engineering Concepts

This project provides practical experience with:

- JavaScript string properties
- Input event listeners
- DOM manipulation
- Real-time UI updates
- String processing
- Conditional logic
- Form and text input handling
- Responsive frontend design

## 💡 Potential Use Cases

CharCount can be useful for:

- Social media captions
- Short-form content creation
- SMS and message composition
- Meta descriptions
- Form field limits
- Content management dashboards
- Writing and editing tools

## 🔮 Future Development Roadmap

- [ ] Live word counter
- [ ] Sentence counter
- [ ] Reading-time estimation
- [ ] Configurable character limits
- [ ] Remaining-character indicator
- [ ] Copy-to-clipboard functionality
- [ ] Clear-text control
- [ ] Improved accessibility
- [ ] Multilingual text handling

## 🤝 Contributing

Ideas and improvements are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Test the application.
5. Submit a pull request.

## 📄 License

This project is intended for learning and personal development. Add a formal license file if you plan to distribute it under specific reuse permissions.

## 👩‍💻 Developer

**Ayushi Shukla**

AI/ML Practitioner | Frontend Developer | Technology Builder

[![FOLLOW ON GITHUB](https://img.shields.io/badge/✦_FOLLOW_ON_GITHUB-18181B?style=for-the-badge&logo=github&logoColor=white)](https://github.com/ayushi857-dev)

---

### Every character counts. Every detail matters.

**Crafted with ❤️ by Ayushi Shukla**
