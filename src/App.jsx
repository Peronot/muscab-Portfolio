import AppLayout from './layouts/AppLayout.jsx'
import About from './pages/About.jsx'
import Certificates from './pages/Certificates.jsx'
import Contact from './pages/Contact.jsx'
import Education from './pages/Education.jsx'
import Experience from './pages/Experience.jsx'
import Home from './pages/Home.jsx'
import Projects from './pages/Projects.jsx'
import Services from './pages/Services.jsx'
import Skills from './pages/Skills.jsx'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AppLayout>
        <Routes>
          <Route element={<Home />} path="/" />
          <Route element={<About />} path="/about" />
          <Route element={<Education />} path="/education" />
          <Route element={<Experience />} path="/experience" />
          <Route element={<Skills />} path="/skills" />
          <Route element={<Services />} path="/services" />
          <Route element={<Projects />} path="/projects" />
          <Route element={<Certificates />} path="/certificates" />
          <Route element={<Contact />} path="/contact" />
        </Routes>
      </AppLayout>
    </BrowserRouter>
  )
}

export default App
