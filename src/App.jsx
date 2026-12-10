import { useContext, useEffect, Suspense, lazy } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider, ThemeContext } from './context/ThemeContext';
import Header from './components/Header';
import Home from './pages/Home';
import Projects from './pages/Projects';
import Gallery from './pages/Gallery';
import Guestbook from './pages/Guestbook';
import Resources from './pages/Resources';
import './styles/global.css';
import './styles/variables.scss';

const ContactForm = lazy(() => import('./components/ContactForm'));

const PortfolioContent = () => {
  const { state } = useContext(ThemeContext);

  useEffect(() => {
    document.title = `APC Portfolio (${state.darkMode ? 'Dark' : 'Light'})`;
  }, [state.darkMode]);

  return (
    <div className={state.darkMode ? 'app dark' : 'app'}>
      <Header />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/guestbook" element={<Guestbook />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/contact" element={
            <Suspense fallback={<p>Loading contact form...</p>}>
              <ContactForm />
            </Suspense>
          } />
        </Routes>
      </main>
    </div>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <HashRouter>
        <PortfolioContent />
      </HashRouter>
    </ThemeProvider>
  );
}
