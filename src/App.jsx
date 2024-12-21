import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './routes/Landing';
import About from './routes/About';
import NoMatch from './routes/NoMatch';
import TheFestival from './routes/TheFestival';
import TheFestival2024 from './routes/TheFestival2024';
import Volunteer from './routes/Volunteer';
import Footer from './components/Footer';
import Contact from './routes/Contact';
import Lineup from './routes/Lineup';
import Listen from './routes/Listen';
import WorkShops from './routes/WorkShops';
import ByLaws from './routes/ByLaws';
import Member from './routes/Member';
import Map from './routes/Map';


function App() {

  return (
    <Router>
      {/* 25-27 JULI 2025 */}
      <header id='main-date'></header>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/om-oss" element={<About />} />
        <Route path="/kontakt" element={<Contact />} />
        <Route path="/lineup" element={<Lineup />} />
        <Route path="/workshops" element={<WorkShops />} />
        <Route path="/festivalen" element={<TheFestival />} />
        <Route path="/festivalen2024" element={<TheFestival2024 />} />
        <Route path="/funktionar" element={<Volunteer />} />
        <Route path="/listen" element={<Listen />} />
        <Route path="/stadgar" element={<ByLaws />} />
        <Route path="/medlem" element={<Member />} />
        <Route path="/karta" element={<Map />} />
        <Route path="*" element={<NoMatch />} />
      </Routes>
      <Footer />
    </Router>
  )
}

export default App;
