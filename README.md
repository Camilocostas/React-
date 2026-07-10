<div align="center">

# React — Composición de Componentes

![React](https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)

</div>

## 📋 Descripción

Proyecto de aprendizaje con 9 ejercicios progresivos de composición de componentes en React. Cada ejercicio explora un patrón de layout de página (header/footer/sidebar/contenido) usando componentes funcionales, props y técnicas de layout con CSS (Flexbox).

## 🛠️ Stack

- **React** 19.2.4
- **Vite** 8.0
- **ESLint** con plugins de React hooks/refresh

## 🎯 Ejercicios incluidos

| Ejercicio | Patrón de layout |
|---|---|
| 1 | Layout de 3 columnas (Header, MainContent, News, Contact, Footer) |
| 2 | Header + sidebar + contenido (Cabecera, Menu, Contenidos, Lateral, PiePagina) |
| 3 | Galería (Header3, Galeria) |
| 4 | App de un solo componente (Weather) |
| 5 | Estilo blog (Navbar, Post) |
| 6 | Doble navegación + sidebar (TopNav, SubNav, LeftNav, ContentArea) |
| 7 | Interfaz tipo CRUD (Navbar, AddPost, PostTable) |
| 8 | Sidebar + contenido principal (Sidebar, MainContent) |
| 9 | Layout complejo con doble sidebar (Header9, Navbar9, SidebarIzq, ArticleList, SidebarDer, Footer9) |

## 📦 Instalación y ejecución

```bash
git clone https://github.com/Camilocostas/React-.git
cd React-
npm install
npm run dev
```

Servidor de desarrollo disponible en `http://localhost:5173`.

## 🔄 Cómo cambiar entre ejercicios

Solo un ejercicio está activo a la vez. Para ver otro:

1. Abre `src/App.jsx`
2. Comenta el ejercicio activo actual
3. Descomenta el ejercicio que quieras ver

## 🗂️ Estructura

```
src/
├── components/
│   ├── ejercicio1/ ... ejercicio9/    # Un subdirectorio por ejercicio
├── styles/
│   ├── ejercicio1.css ... ejercicio9.css
├── App.jsx        # Alterna entre los 9 ejercicios (comentar/descomentar)
├── main.jsx        # Punto de entrada (React 19 + StrictMode)
└── index.css        # Estilos globales
```
