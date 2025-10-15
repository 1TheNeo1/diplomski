import { useState, useEffect } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";

function App() {
  const [showFirstSection, setShowFirstSection] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      // Scroll to next section smoothly
      window.scrollTo({
        top: window.innerHeight,
        behavior: "smooth",
      });

      // Remove first section after scroll animation completes
      setTimeout(() => {
        setShowFirstSection(false);
      }, 1000); // Wait 1 second for scroll to complete
    }, 2000); // Wait 3 seconds before auto-scroll

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {showFirstSection && (
        <section className="overflow-h relative flex flex-col items-center justify-center min-h-screen">
          <DotLottieReact src="/congratulation.lottie" loop autoplay />
          <div className="absolute  animate-bounce-custom">
            <DotLottieReact src="/Graduation_Hat.lottie" loop autoplay />
          </div>
        </section>
      )}
      <section className="overflow-h relative flex flex-col items-center justify-center min-h-screen">
        <h1 className="text-4xl font-bold">CESTITAMO</h1>
      </section>
    </>
  );
}

export default App;
