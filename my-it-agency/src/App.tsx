import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import Services from './sections/Services';
import Footer from './sections/Footer'; // Import the new footer
import About from './sections/About';
import Products from './sections/Products';
import Career from './sections/Career';
import Contact from './sections/Contact';
function App() {
  return (
    <div className="bg-[#05050f] min-h-screen font-sans selection:bg-fuchsia-500/30">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Products />
        <Career />
        <Contact />
      </main>
      <Footer /> {/* Add it here! */}
    </div>
  );
}

export default App;