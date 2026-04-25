
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Videos from './components/Videos';
import Apps from './components/Apps';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Videos />
        <Apps />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
