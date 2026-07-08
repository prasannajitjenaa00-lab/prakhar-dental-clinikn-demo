import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AppointmentWidget from "./components/AppointmentWidget";
import AboutDoctor from "./components/AboutDoctor";
import Treatments from "./components/Treatments";
import Gallery from "./components/Gallery";
import Reviews from "./components/Reviews";
import Stats from "./components/Stats";
import Facilities from "./components/Facilities";
import PatientJourney from "./components/PatientJourney";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import FloatingButtons from "./components/FloatingButtons";

export default function App() {
  return (
    <div className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <AppointmentWidget />
      <AboutDoctor />
      <Treatments />
      <Gallery />
      <Reviews />
      <Stats />
      <Facilities />
      <PatientJourney />
      <FAQ />
      <Contact />
      <Footer />
      <FloatingButtons />
    </div>
  );
}
