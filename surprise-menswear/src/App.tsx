import { useCallback, useEffect, useState } from 'react';
import About from './components/About';
import Collections from './components/Collections';
import Cursor from './components/Cursor';
import Floating from './components/Floating';
import Footer from './components/Footer';
import Gallery from './components/Gallery';
import Hero from './components/Hero';
import Loader from './components/Loader';
import Manifesto from './components/Manifesto';
import Nav from './components/Nav';
import Overlays from './components/Overlays';
import Products from './components/Products';
import Story from './components/Story';
import Visit from './components/Visit';
import { initSmoothScroll, ScrollTrigger } from './lib/scroll';
import { StoreProvider } from './store/Store';

export default function App() {
  const [ready, setReady] = useState(false);
  const done = useCallback(() => setReady(true), []);

  useEffect(() => {
    initSmoothScroll();
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    document.fonts?.ready.then(refresh);
    return () => window.removeEventListener('load', refresh);
  }, []);

  return (
    <StoreProvider>
      <a href="#main" className="skip-link">Skip to content</a>
      <Loader onDone={done} />
      <Nav />
      <main id="main">
        <Hero ready={ready} />
        <Manifesto />
        <Collections />
        <Story />
        <Gallery />
        <Products />
        <About />
        <Visit />
      </main>
      <Footer />
      <Floating />
      <Overlays />
      <Cursor />
    </StoreProvider>
  );
}
