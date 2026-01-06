import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Contact from "./components/Contact";
import FloatingButtons from "./components/FloatingButtons";
import Areas from "./components/Areas";
import Pricing from "./components/Pricing";
import Reviews from "./components/Reviews";
import FAQ from "./components/FAQ";

export default function App() {
  return (
    <div className="min-h-screen bg-white text-black">
      <Header />
      <Hero />
      <Services />
      <Areas />
      <Pricing />
      <Reviews />
      <FAQ />
      <Contact />
      <FloatingButtons />
    </div>
  );
}
