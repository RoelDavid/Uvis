import './App.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Nav from './Components/Nav/nav';
import Home from './Pages/Home/home';
import Footer from './Components/Footer/footer';
import ContactBtn from './Components/Contact/contactbtn';
import Contact from './Pages/Contact/contact';
import { LanguageProvider } from './Data/Language/language';

function App() {
  return (
    <LanguageProvider>
      <Router>
        <Nav />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <ContactBtn />
        <Footer />
      </Router>
    </LanguageProvider>
  );
}

export default App;

