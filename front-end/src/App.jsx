import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Nav from './components/Nav';
import Acceuil from './components/Pages/Acceuil/Acceuil';
import Reservation from './components/Pages/Servicereservation/Reservation';
import Hébergement from './components/Pages/Acceuil/Hébergement';
import Logement from './components/Pages/Hébergement/Logement';
import Catalogue from './components/Pages/Catalogue/Catalogue';
import Guides from './components/Pages/Guides/Guide';
import Creerp from './components/Pages/Proprietaire/Creerp';
import CreerG from './components/Pages/Guides/CreerG';
import Page1reservation from './components/Pages/Servicereservation/Page1reservation';
import Page2reservation from './components/Pages/Servicereservation/Page2reservation';
import GuideInfo from './components/Pages/Guides/Serv/GuideInfo';
import GuideSignup from './components/Pages/Guides/Serv/GuideSignup';
import ContactGuide from './components/Pages/Guides/Serv/ContactGuide';

function App() {
  const [count, setCount] = useState(0);

  return (
    <Router>
      <div className="w-full h-screen">
        <Nav />
        <Routes>
          <Route path="/" element={<Acceuil />} />
          <Route path="/reservation" element={<Reservation />} />
          <Route path="/logement" element={<Logement />} />
          <Route path="/catalogues" element={<Catalogue />} />
          <Route path="/ajouterhebergements" element={<Creerp />} />
          <Route path="/creerguide" element={<CreerG />} />
          <Route path="/page1reservation" element={<Page1reservation />} />
          <Route path="/page2reservation" element={<Page2reservation />} />
          <Route path="/guide/info" element={<GuideInfo />} />
          <Route path="/guide/signup" element={<GuideSignup />} />
          <Route path="/contact-guide" element={<ContactGuide />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
