import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './routes/Landing';
import About from './routes/About';
import NoMatch from './routes/NoMatch';
import TheFestival from './routes/TheFestival';
import Volunteer from './routes/Volunteer';

function App() {

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/om-oss" element={<About />} />
        <Route path="/festivalen" element={<TheFestival />} />
        <Route path="/funktionar" element={<Volunteer />} />
        <Route path="*" element={<NoMatch />} />
      </Routes>
    </Router>
  )
}

export default App
