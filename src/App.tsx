import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Listings from './components/Listings';
import Newsletter from './components/Newsletter';
import Neighborhood from './components/Neighborhood';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import LifestyleStrip from './components/LifestyleStrip';

function App() {
  return (
    <div className="font-sans antialiased">
      <Navbar />
      <main>
        <Hero />
        <Listings />
        <LifestyleStrip />
        <Newsletter />
        <Neighborhood />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}

export default App;
