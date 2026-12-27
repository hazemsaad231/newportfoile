import { Routes, Route } from 'react-router-dom'
import NavBar from './components/navbar/navbar'
import Home from './components/home/home'
import About from './components/about/about'
import Projects from './components/projects/projects'
import Experience from './components/experience/experience'
import Contact from './components/contact/Contact'
import Footer from './components/footer/Footer'
import ProjectDetails from './components/projects/ProjectDetails'
import ScrollToTop from './components/shared/ScrollToTop'


const HomePage = () => (
  <>
    <NavBar />
    <main>
      <Home />
      <About />
      <Experience />
      <Projects />
      <Contact />
    </main>
    <Footer />
  </>
)

function App() {
  return (
    <div className='app'>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/project/:slug" element={<ProjectDetails />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </div>
  )
}

export default App
