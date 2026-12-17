# StreamList

StreamList is a React app for EZTechMovie, built for the INT499 Capstone for Information Technology at The University of Arizona Global Campus.

## Week 2 scope

- Navigation with React Router across four pages: StreamList, Movies, Cart and About
- Watchlist with inline editing, watched status, confirmed removal and local storage
- Movies, Cart and About pages left empty for later weeks
- Plain nested CSS, local Inter, Anton and [Special Elite](https://fonts.google.com/specimen/Special+Elite) fonts, and Material Symbols icons

## Run it locally

```bash
npm install
npm run dev
```

Open the address Vite prints and open the browser console. Try a title with spaces at both ends, click Add to list, and submit another with Enter. Both trimmed titles should appear in the console. The field clears and both titles stay on screen. Edit one, mark the other watched, then reload. Confirm both changes persist. Delete one title and reopen the page to check the other remains.

The posters are independent of the input. Six different films appear at once. A poster changes every two to four seconds. Click any poster or focus it and press Enter or Space to start the same one-second fade immediately. Two bulbs per row dim at different times, or one per row on phones. Reduced motion disables the automatic changes and fades. Manual swaps still work.

Run `npm run build` to bundle the app and render initial HTML for each route in `dist/`.

## Project structure

```
src/
  App.jsx               routes and layout
  App.css               styles
  main.jsx              entry point with BrowserRouter
  components/
    WatchItem.jsx       title, watched status and edit controls
    NavBar.jsx          NavLink navigation bar
    StreamForm.jsx      controlled form (props: onSubmit, label, placeholder, buttonText)
    Icon.jsx            Material Symbols icon helper
    TitleCard.jsx       shared opening artwork and title
    PosterShow.jsx      six posters and a random timer
  data/
    posters.js          poster credits and filenames
    pages.js            route titles and descriptions
  pages/
    StreamList.jsx      watchlist state and local storage
    Movies.jsx          empty for now
    Cart.jsx            empty for now
    About.jsx           empty for now
    Placeholder.jsx     shared empty-page layout
    NotFound.jsx        fallback route
```

## Film noir poster credits

Local WebP editions of theatrical posters from Wikimedia Commons. Each source page includes its rights information.

- [The Maltese Falcon (1941)](https://commons.wikimedia.org/wiki/File:The_Maltese_Falcon_%281941_film_poster%29.jpg)
- [Double Indemnity (1944)](https://commons.wikimedia.org/wiki/File:Double_Indemnity_%281944_poster%29.jpg)
- [The Stranger (1946)](https://commons.wikimedia.org/wiki/File:The_Stranger_%281946_film_poster%29.jpg)
- [Detour (1945)](https://commons.wikimedia.org/wiki/File:Detour_%28poster%29.jpg)
- [D.O.A. (1950)](https://commons.wikimedia.org/wiki/File:D.O.A._%281950_poster%29.jpg)
- [Out of the Past (1947)](https://commons.wikimedia.org/wiki/File:Out_of_the_Past_%281947_poster%29.jpg)
- [Gilda (1946)](https://commons.wikimedia.org/wiki/File:Gilda_%281946_one-sheet_poster_-_Style_B%29.jpg)
- [The Killers (1946)](https://commons.wikimedia.org/wiki/File:The_Killers_%281946_film_poster%29.jpg)
- [The Lady from Shanghai (1947)](https://commons.wikimedia.org/wiki/File:The_Lady_from_Shanghai_%281947_poster%29.jpg)
- [Sunset Boulevard (1950)](https://commons.wikimedia.org/wiki/File:Sunset_Boulevard_%281950_poster%29.jpg)

## Art and typography

The original illustrated theater backdrop was generated for StreamList with OpenAI image generation. The script lettering uses Alejandro Paul's Mr Dafoe. Font licenses are in `public/fonts/`. The watchlist tagline plays on the closing line of [The Maltese Falcon](https://www.afi.com/news/the-maltese-falcon-afi-movie-club/).
