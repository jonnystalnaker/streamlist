# StreamList

StreamList is a React app for EZTechMovie, built for the INT499 Capstone for Information Technology at The University of Arizona Global Campus.

## Week 1 scope

- Navigation with React Router across four pages: StreamList, Movies, Cart and About
- StreamList home page with a form component that logs each entry to the browser console
- Movies, Cart and About pages left empty for later weeks
- Custom CSS with Google Fonts (Inter) and Material Symbols icons

## Run it locally

```bash
npm install
npm run dev
```

Then open the local address Vite prints, type a title into the form and check the browser console.

## Project structure

```
src/
  App.jsx               routes and layout
  App.css               styles
  main.jsx              entry point with BrowserRouter
  components/
    NavBar.jsx          NavLink navigation bar
    StreamForm.jsx      controlled form (props: onSubmit, label, placeholder, buttonText)
    Icon.jsx            Material Symbols icon helper
  pages/
    StreamList.jsx      home page, logs input to the console
    Movies.jsx          empty for now
    Cart.jsx            empty for now
    About.jsx           empty for now
    Placeholder.jsx     shared empty-page layout
    NotFound.jsx        fallback route
```
