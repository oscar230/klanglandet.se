import './App.css';
import { BrowserRouter as Router, Routes, Route, useParams } from 'react-router-dom';
import Landing from './routes/Landing';
import About from './routes/About';
import NoMatch from './routes/NoMatch';
import TheFestival from './routes/TheFestival';
import Volunteer from './routes/Volunteer';
import { useEffect } from 'react';
import Footer from './components/Footer';
import Contact from './routes/Contact';
import Lineup from './routes/Lineup';

function App() {
  const params = useParams();

  // Scroll to top when page mount and when path params changes
  useEffect(() => {
    window.scrollTo(0,0)
  }, [params]);

  return (
    <Router>
      <header id='main-date'>19-21 JULI 2024</header>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/om-oss" element={<About />} />
        <Route path="/kontakt" element={<Contact />} />
        <Route path="/lineup" element={<Lineup />} />
        <Route path="/festivalen" element={<TheFestival />} />
        <Route path="/funktionar" element={<Volunteer />} />
        <Route path="*" element={<NoMatch />} />
      </Routes>
      <Footer />
    </Router>
  )
}

export default App
