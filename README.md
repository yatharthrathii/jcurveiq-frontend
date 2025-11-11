# JcurveIQ Frontend Assignment – Yatharth Rathi

A responsive, accessible React application built as part of the **Frontend Intern Screening** for **JcurveIQ**.  
The app converts the given Figma design into a functional UI with full desktop and mobile responsiveness, Redux state management, and mock data loading.

---

## 🚀 Live Demo

🔗 **Deployed URL:** [link](https://jcurveiq-frontend.vercel.app)

---

## 🛠️ Tech Stack

- **React (Functional Components + Hooks)**
- **Redux Toolkit** for state and async handling
- **Tailwind CSS** for styling and responsiveness
- **Local JSON** for simulating backend states
- **Vite** for fast bundling and development
- **React Testing Library** (basic component tests)

---

## 📁 Folder Structure

```bash
src/
│
├── assets/
│   └── font
│
├── components/
│   ├── SidebarLeft.jsx
│   ├── SidebarRight.jsx
│   ├── SummaryCard.jsx
│   ├── ChatHeader.jsx
│   └── ChatInput.jsx
│
├── features/
│   ├── ui/
│   │   └── uiSlice.js
│   └── projects/
│       └── projectsSlice.js
│
├── pages/
│   └── Workspace.jsx
│
├── store/
│   └── store.js
│
├── tests/
│   ├── SidebarLeft.test.jsx
│   └── SummaryCard.test.jsx
│
├── App.jsx
├── App.css
├── main.jsx
├── index.css

```
---

## Screenshot
### Laptop Screen
<img width="1919" height="869" alt="Screenshot 2025-11-11 155046" src="https://github.com/user-attachments/assets/4a726ad0-5074-41a0-bac5-9f31bc896559" />

### Mobile Screen
<img width="430" height="793" alt="Screenshot 2025-11-11 160804" src="https://github.com/user-attachments/assets/640af77f-3483-4ba3-afd0-51e358363b40" />

---

## Tradeoffs & Decisions

- Focused on core responsiveness and clean Redux structure over pixel-perfect animation details due to time constraint.
- Used mock local JSON instead of a full backend to keep it lightweight.
- Prioritized component reusability and clear folder structure for scalability.
- Testing added minimally to demonstrate familiarity without overengineering.
