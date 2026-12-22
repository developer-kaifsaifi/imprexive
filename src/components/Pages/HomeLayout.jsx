import Contact from "../layout/Contact.jsx";
import Experience from "../layout/Experience.jsx";
import Hero from "../layout/Hero.jsx";
import ProcessSection from "../layout/ProcessSection.jsx";
import Testimonials from "../layout/Testimonials.jsx";
import TrustedBy from "../layout/TrustedBy.jsx";
import Whatwedo from "../layout/Whatwedo.jsx";
import FAQ from "../layout/FAQ.jsx";


export default function HomeLayout() {
  return (
    <>
     <Hero/>
      <Whatwedo />
      <TrustedBy />
      <Testimonials/>
      <FAQ />
      <Experience/>
      <ProcessSection />
      <Contact/>
    </>
  );
}