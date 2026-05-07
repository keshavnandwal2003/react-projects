# 🎂 Birthday Reminder App

A simple React app that displays a list of people having birthdays today. Users can clear the entire list with one click.

---

## 🚀 Features

- Display birthday list dynamically
- Show total number of birthdays
- Clear all birthdays instantly
- Responsive and clean UI
- Built using React Hooks (`useState`)

---

## 🛠️ Technologies Used

- React
- JavaScript (ES6+)
- CSS

---

## 📁 Project Structure

```bash
src/
│
├── App.jsx
├── List.jsx
├── data.js
├── index.css
├── main.jsx
└── Person.jsx

```

---

## ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/your-username/birthday-reminder.git
```

Navigate to the project folder:

```bash
cd birthday-reminder
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

---

## 📌 App Logic

The app uses React's `useState` hook to manage the birthday list.

```jsx
const [people, setPeople] = useState([...data]);
```

### Clear All Button

```jsx
onClick={() => setPeople([])}
```

This removes all people from the list instantly.

---

## 🧩 Components

### `App.jsx`

Responsible for:

- managing state
- displaying birthday count
- rendering the list
- clearing all birthdays

### `List.jsx`

Responsible for:

- rendering each person's:
  - image
  - name
  - age

---

## 📸 Preview

```txt
5 Birthdays Today

[ Birthday List ]

[ Clear All Button ]
```

---

## 🔮 Future Improvements

- Add birthdays dynamically
- Restore list button
- Local storage support
- Search & filter
- Dark mode

---

## 📄 License

This project is licensed under the MIT License.

---

## ❤️ Author

Built with React.
