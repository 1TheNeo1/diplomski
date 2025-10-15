import { useState, useEffect, useRef, use } from "react";
import { motion, useInView } from "framer-motion";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { timelineData } from "./lib/timelineData";

function App() {
  const [count, setCount] = useState(0);
  const [showFirstSection, setShowFirstSection] = useState(true);
  const [giftButtonClicked, setGiftButtonClicked] = useState(false);
  const [giftBackgroundLoaded, setGiftBackgroundLoaded] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [dotLottie, setDotLottie] = useState(null);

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
    }, 3000); // Wait 3 seconds before auto-scroll

    return () => clearTimeout(timer);
  }, []);

  const text = "ČESTITAM";
  const letters = text.split("");

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1, // 0.1s delay between each letter
        delayChildren: 0.2, // Start after 0.2s
      },
    },
  };

  const child = {
    hidden: {
      y: 50,
      opacity: 0,
      rotateX: -90,
    },
    visible: {
      y: 0,
      opacity: 1,
      rotateX: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 200,
      },
    },
  };

  useEffect(() => {
    if (giftBackgroundLoaded) {
      //scroll to next section after 1 second
      setTimeout(() => {
        window.scrollTo({
          top: window.innerHeight * 3,
          behavior: "smooth",
        });
      }, 1000);
    }
  }, [giftBackgroundLoaded]);
  return (
    <>
      {showFirstSection && (
        <section className="overflow-hidden relative flex flex-col items-center justify-center min-h-screen">
          <DotLottieReact src="/congratulation.lottie" loop autoplay />
          <div className="absolute animate-bounce-custom">
            <DotLottieReact src="/Graduation_Hat.lottie" loop autoplay />
          </div>
        </section>
      )}
      <section className="overflow-hidden relative flex flex-col items-center justify-center min-h-screen">
        <div className="relative z-20">
          <motion.h1
            ref={ref}
            className={`text-4xl font-bold z-20 relative text-violet-700 letters-colors  ${
              isInView ? "letter-color-change" : ""
            }`}
            variants={container}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            {letters.map((letter, index) => (
              <motion.span
                key={index}
                variants={child}
                className="inline-block"
              >
                {letter}
              </motion.span>
            ))}
          </motion.h1>
          <div
            className={`w-10 h-10 absolute cape-letter-cover z-30 ${
              isInView && "cape-appear"
            }`}
          >
            🎓
          </div>
        </div>
        <div
          className={`w-10 aspect-square absolute bg-violet-700 rounded-full z-10 ${
            isInView ? "circle-element" : ""
          }`}
        ></div>
      </section>
      <section className="overflow-hidden relative flex flex-col items-center justify-center min-h-screen">
        {giftButtonClicked && (
          <div className="w-full h-0 absolute top-0 left-0 gift-box-bg">
            {giftBackgroundLoaded && (
              <DotLottieReact src="/Gift.lottie" autoplay />
            )}
          </div>
        )}
        <button
          onClick={() => {
            setGiftButtonClicked(true);
            setTimeout(() => {
              setGiftBackgroundLoaded(true);
            }, 1000);
          }}
          className={`${giftButtonClicked ? "gift-btn-animation-start" : ""}`}
        >
          <span className="cedarville-cursive-regular klik-za-poklon">
            Klikni za poklon
          </span>
          <span>
            <DotLottieReact
              src="/Happy_Giftbox.lottie"
              dotLottieRefCallback={setDotLottie}
              onMouseEnter={() => dotLottie?.play()}
              onMouseLeave={() => dotLottie?.pause()}
            />
          </span>
        </button>
      </section>
      <section className="overflow-hidden relative flex flex-col items-center justify-center min-h-screen">
        <div className="mx-auto px-4 max-w-[960px]">
          <h1>Pre nego što ti dam poklon nekoliko reči</h1>
          <p>
            Ponosan sam na tebe! Tvoja upornost, znanje i kreativnost su se
            isplatili. Noći ne spavanja obnavljanja i sedenja u čitaonici su se
            isplatili. Sad je vreme da to proslaviš. Uživaj u svom poklonu!
          </p>
          <p>
            Često znamo da svoja dostignuća ne shvatimo kao nešto veliko. Ovo
            što si ti postigla je nešto posebno za šta je potrebno mnogo
            odricanja. Da bih ti to pokazao napravio sam vremensku liniju svega
            što ti se desilo u prethodnih 5 godina. Sve radosti, sve tuge, sve
            uspone i padove. Sve što te je oblikovalo u osobu koja si danas
          </p>
        </div>

        <div className="mx-auto px-4 max-w-[960px] pt-[300px]">
          <h1 className="cedarville-cursive-regular text-[90px]">Volim te!</h1>
        </div>
      </section>
      <section className="overflow-hidden relative flex flex-col items-center justify-center min-h-screen">
        <div className="mx-auto px-4 max-w-[960px]">
          <div className="timeline-container">
            {timelineData.map((item, index) => (
              <div key={index} className="timeline-item">
                <div className="timeline-year">
                  {new Date(item.date).toLocaleString().split(", ")[0]}
                </div>
                <div className="timeline-content">
                  <h2 className="timeline-title">{item.title}</h2>
                  <p className="timeline-description">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default App;
