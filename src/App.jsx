import { Route, Routes } from 'react-router-dom'
import ScrollManager from './components/ScrollManager.jsx'
import TopBar from './components/TopBar.jsx'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Floaters from './components/Floaters.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import ServicesIndex from './pages/ServicesIndex.jsx'
import ServicePage from './pages/ServicePage.jsx'
import Certification from './pages/Certification.jsx'
import Product from './pages/Product.jsx'
import Contact from './pages/Contact.jsx'

export default function App() {
  return (
    <>
      <ScrollManager />
      <TopBar />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<ServicesIndex />} />
          <Route path="/services/:slug" element={<ServicePage />} />
          <Route path="/certification" element={<Certification />} />
          <Route path="/product" element={<Product />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
      <Floaters />
    </>
  )
}
