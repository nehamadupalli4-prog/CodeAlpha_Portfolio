import { ThemeProvider } from './context/ThemeContext';
import { ResumeModalProvider } from './context/ResumeModalContext';
import LoadingScreen from './components/LoadingScreen';
import CustomCursor from './components/CustomCursor';
import ScrollProgress from './components/ScrollProgress';
import ScrollToTop from './components/ScrollToTop';
import Navbar from './components/Navbar';
import ResumeModal from './components/ResumeModal';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Projects from './sections/Projects';
import Education from './sections/Education';
import Experience from './sections/Experience';
import Certifications from './sections/Certifications';
import Extras from './sections/Extras';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

export default function App() {
  return (
    <ThemeProvider>
      <ResumeModalProvider>
        <LoadingScreen />
        <CustomCursor />
        <ScrollProgress />
        <Navbar />

        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Education />
          <Experience />
          <Certifications />
          <Extras />
          <Contact />
        </main>

        <Footer />
        <ScrollToTop />
        <ResumeModal />
      </ResumeModalProvider>
    </ThemeProvider>
  );
}
