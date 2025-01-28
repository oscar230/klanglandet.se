import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './routes/Landing';
import About from './routes/About';
import NoMatch from './routes/NoMatch';
import Festival from './routes/Festival';
import Festival from './routes/Festival';
import Volunteer from './routes/Volunteer';
import Footer from './components/Footer';
import Contact from './routes/Contact';


function App() {

  return (
    <Router>
      {/* 25-27 JULI 2025 */}
      <header id='main-date'></header>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/om-oss" element={<About />} />
        <Route path="/kontakt" element={<Contact />} />
        <Route path="/festival" element={<Festival />} />
        <Route path="/funktionar" element={<Volunteer />} />
        <Route path="*" element={<NoMatch />} />
      </Routes>
      <Footer />
    </Router>
  )
}

export default App;
