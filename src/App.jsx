import ScrollTicker from './components/ScrollTicker'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Workshop from './components/Workshop'
import Certificates from './components/Certificates'
import EducationLogos from './components/EducationLogos'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <ScrollTicker />
      <Header />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Workshop />
        <Certificates />
        <EducationLogos />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
