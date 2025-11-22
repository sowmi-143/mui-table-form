# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```


# 🧑‍💼 Employee Management Form – React + MUI

This project is a modular, responsive employee form system built with **React**, **TypeScript**, and **Material UI**. It includes features like avatar upload, emoji-enhanced bio, modal form dialogs, and a dynamic employee table.

---

## 🚀 Features

- 👤 Avatar upload with live preview
- 😄 Emoji picker for bio field using emoji-mart
- 📝 Dialog-based form for adding employees
- 📋 Employee table with sample data
- 🧩 Type-safe architecture with reusable components

---

## 📁 Folder Structure
src/
├── components/
│   ├── AvatarUpload.tsx          # Upload and preview profile image
│   ├── EmojiBio.tsx              # Bio field with emoji picker
│   ├── EmployeeForm.tsx          # Main form layout and fields
│   ├── EmployeeFormDialog.tsx    # Dialog wrapper for modal form
│   ├── EmployeeTable.tsx         # Table to display employee records
|   |__ResumeUpload.tsx           # upload resume files (.pdf, .docx)
|   |__CertificateUpload.tsx      # upload certificate files (.pdf, .png, .jpg)
├── types/
│   ├── employee.ts               # Type definitions for Employee object
│   ├── emoji-mart.d.ts           # Type declarations for emoji-mart modules
├── App.tsx                       # Main app component
├── main.tsx                      # React entry point
├── index.css                     # Global styles (optional)

## How to Use

Import and render the components in `App.tsx`:

```tsx
import AvatarUpload from './components/AvatarUpload';
...


---

## 🧩 Component Overview

### `AvatarUpload.tsx`
- Uploads and previews a profile image using MUI `Avatar` and `Button`.

### `EmojiBio.tsx`
- Bio field with emoji picker powered by `@emoji-mart/react`.

### `EmployeeForm.tsx`
- Combines all form fields: avatar, name, email, department, joining date, and bio.

### `EmployeeFormDialog.tsx`
- Wraps the form inside a MUI `Dialog` for modal-style interaction.

### `EmployeeTable.tsx`
- Displays a list of employees in a styled MUI `Table`.

---

## 🧠 Type Definitions

### `types/employee.ts`

```ts
export interface Employee {
  Name: string;
  Email: string;
  Phone: string;
  DOB: string;
  Gender: string;
  Department: string;
  Designation: string;
  JoiningDate: string;
  Location: string;
  Address: string;
  EmployeeId: string;
  Status: string;
  
}


You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
# Employee-management-form
# Employee-management-form
# Employee-management
# Employee-management
# mui-table-form
# mui-table-form
