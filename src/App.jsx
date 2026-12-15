import { useEffect, useRef } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { metadata } from './data/pages.js';
import NavBar from './components/NavBar.jsx';
import StreamList from './pages/StreamList.jsx';
import Movies from './pages/Movies.jsx';
import Cart from './pages/Cart.jsx';
import About from './pages/About.jsx';
import NotFound from './pages/NotFound.jsx';

function App() {
  const { pathname } = useLocation();
  const content = useRef(null);
  const previous = useRef(pathname);

  useEffect(() => {
    const main = content.current;
    const { title, description } = metadata(pathname);
    document.title = title;
    document.querySelector('meta[name="description"]').content = description;

    if (previous.current !== pathname) {
      previous.current = pathname;
      window.scrollTo(0, 0);
      main.focus({ preventScroll: true });
    }
  }, [pathname]);

  return (
    <div className="app">
      <a href="#main" className="skip">Skip to content</a>
      <NavBar />
      <main className="content" id="main" tabIndex={-1} ref={content}>
        <Routes>
          <Route path="/" element={<StreamList />} />
          <Route path="/movies" element={<Movies />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className="footer">EZTechMovie</footer>
    </div>
  );
}

export default App;
