
import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";


import LaunchIntro from "./components/ui/LaunchIntro.jsx";
import ScrollToTop from "./components/ui/ScrollToTop.jsx";
import CustomCursor from "./components/ui/CustomCursor.jsx";
import MainLayout from "./MainLayout.jsx";
import HomePageSkeleton from "./components/layout/HomePageSkeleton.jsx";
import About from "./components/Pages/About.jsx";
import ExperiencePage from "./components/Pages/ExperiencePage.jsx";
import Services from "./components/Pages/Services.jsx";
import Contact from "./components/layout/Contact.jsx";
import Privacy from "./components/Pages/Privacy.jsx";
import Terms from "./components/Pages/Terms.jsx";
import NotFound from "./components/layout/NotFound.jsx";



const HomeLayout = lazy(() => import("./components/Pages/HomeLayout.jsx"));

export default function App() {
  return (
    <>
     <LaunchIntro/>
      <ScrollToTop />
      <CustomCursor />

      <Routes>
        {/* Main Website */}
        <Route element={<MainLayout />}>
          <Route
            path="/"
            element={
              <Suspense fallback={<HomePageSkeleton />}>
                <HomeLayout />
              </Suspense>
            }
          />

          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/experience" element={<ExperiencePage />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
         

          <Route path="*" element={<NotFound />} />
        </Route>


      </Routes>
    </>
  );
}
