import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './routes/Landing';
import About from './routes/About';
import NoMatch from './routes/NoMatch';
import Festival from './routes/Festival';
import Footer from './components/Footer';
import Contact from './routes/Contact';

function App() {

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/om-oss" element={<About />} />
        <Route path="/kontakt" element={<Contact />} />
        <Route path="/festival" element={<Festival />} />
        <Route path="/info" element={<Festival />} /> {/* !!! Temporär redirect !!! */}
        <Route path="*" element={<NoMatch />} />
      </Routes>
      <Footer />
    </Router>
  )
}

export default App;
