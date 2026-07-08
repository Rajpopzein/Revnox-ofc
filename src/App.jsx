import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { SiteSettingsProvider } from './context/SiteSettingsContext';
import Layout from './components/Layout';
import Home from './pages/Home';
import Episodes from './pages/Episodes';
import EpisodeDetail from './pages/EpisodeDetail';
import Stats from './pages/Stats';
import Collab from './pages/Collab';
import About from './pages/About';
import Contact from './pages/Contact';

export default function App() {
  return (
    <SiteSettingsProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/episodes" element={<Episodes />} />
            <Route path="/episodes/:slug" element={<EpisodeDetail />} />
            <Route path="/stats" element={<Stats />} />
            <Route path="/collab" element={<Collab />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Home />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </SiteSettingsProvider>
  );
}
