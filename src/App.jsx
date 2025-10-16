import { useState, useEffect, useRef, use } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import "./App.css";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { timelineData } from "./lib/timelineData";
import { Card, Button, Badge } from "antd";

const travelDays = [
  {
    label: "Dan 0.",
    icon: "🛫",
    title: "Polazak u Rim",
    description:
      "Krećemo iz Beograda uveče, slećemo u Rim u zoru i smestamo se u hotel pre nego što krenemo u laganu šetnju gradom.",
  },
  {
    label: "Dan 1.",
    icon: "🏛️",
    title: "Rimske avanture",
    description:
      "Obilazimo Koloseum, Forum i Trevi, jurimo savršenu fotografiju i završavamo dan večerom u trattoriji.",
  },
  {
    label: "Dan 2.",
    icon: "🎨",
    title: "Firenca pri zalasku",
    description:
      "Putujemo do Firence, istražujemo galerije i završavamo dan na Piazzale Michelangelo uz zalazak sunca.",
  },
  {
    label: "Dan 3.",
    icon: "🍝",
    title: "Bolonjski ukusi",
    description:
      "Jednodnevni izlet u Bolonju, obilazak znamenitosti i degustacija autentične kuhinje pre povratka u Firencu.",
  },
  {
    label: "Dan 4.",
    icon: "🗼",
    title: "Piza i povratak",
    description:
      "Izlet u Pizu, fotkanje pored tornja i poslednja večera u Firenci pre pakovanja.",
  },
  {
    label: "Dan 5.",
    icon: "🏡",
    title: "Kući puni utisaka",
    description:
      "Povratak za Beograd uz pregršt uspomena i planiranja sledeće avanture.",
  },
];

function App() {
  const [count, setCount] = useState(0);
  const [showFirstSection, setShowFirstSection] = useState(true);
  const [giftButtonClicked, setGiftButtonClicked] = useState(false);
  const [giftBackgroundLoaded, setGiftBackgroundLoaded] = useState(false);
  const [showMap, setShowMap] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [dotLottie, setDotLottie] = useState(null);
  const [dotLottieBulb, setDotLottieBulb] = useState(null);
  const [selectedDay, setSelectedDay] = useState(travelDays[0]);
  const [lightBulbOn, setLightBulbOn] = useState(false);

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
          top: window.innerHeight * 2,
          behavior: "smooth",
        });
      }, 1000);
    }
  }, [giftBackgroundLoaded]);
  useEffect(() => {
    if (lightBulbOn) {
      //scroll to next section after 1 second
      setTimeout(() => {
        window.scrollTo({
          top: window.innerHeight * 1,
          behavior: "smooth",
        });
      }, 2000);
    }
  }, [lightBulbOn]);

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
          {isInView && (
            <div
              style={{
                top: "-108px",
                left: "89%",
                transform: "rotate(45deg)",
                position: "absolute",
                maxWidth: "200px",
              }}
            >
              <DotLottieReact
                dotLottieRefCallback={setDotLottieBulb}
                src="/Lightbulb.lottie"
                style={{
                  width: "200px",
                }}
                onClick={() => {
                  dotLottieBulb?.play();
                  setLightBulbOn(true);
                }}
              />
            </div>
          )}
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
            <div className="timeline-stack">
              {timelineData.map((item, index) => (
                <motion.article
                  key={item.id ?? index}
                  className="timeline-card"
                  initial={{ y: 80, scale: 0.95, opacity: 0 }}
                  whileInView={{ y: 0, scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 140, damping: 18 }}
                  viewport={{ amount: 0.55, once: false }}
                  style={{ zIndex: timelineData.length - index }}
                >
                  <div className="timeline-year">
                    {new Date(item.date).toLocaleDateString("sr-RS")}
                  </div>
                  <div className="timeline-content">
                    <h2 className="timeline-title">{item.title}</h2>
                    <p className="timeline-description">{item.description}</p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="relative flex flex-col items-center justify-center min-h-screen px-6 py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-slate-100">
        <div className="absolute inset-0 overflow-hidden">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.12),transparent_55%)]" />
          <div className="pointer-events-none absolute inset-0 backdrop-blur-[2px]" />
        </div>

        <div className="relative max-w-3xl text-center space-y-8">
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-5xl md:text-6xl leading-tight font-semibold tracking-tight"
          >
            “Pobede se ne mere kilometrima, već malim koracima. Napravi jedan
            danas, zadrži poziciju, i sutra napravi još jedan.”
          </motion.p>
        </div>
      </section>
      <section className="py-[100px]">
        <h1 className="cedarville-cursive-regular text-[90px] text-center">
          Hvala ti što postojiš!
        </h1>
      </section>
      <section>
        <div className="py-[100px]">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.4 }}
            className="mx-auto max-w-4xl px-6"
          >
            <Badge.Ribbon text="Specijalan poklon" color="#7c3aed">
              <Card className="bg-white/80 shadow-xl border border-violet-100 rounded-3xl backdrop-blur-sm">
                <div className="flex flex-col items-center gap-6 text-center">
                  <motion.h2
                    layout
                    className="text-4xl font-bold text-slate-900"
                  >
                    Poklon
                  </motion.h2>
                  <motion.p
                    layout
                    className="text-lg leading-relaxed text-slate-600 max-w-2xl"
                  >
                    Ovaj poklon je putovanje u Italiju, zemlju umetnosti,
                    kulture i istorije. Pripremi se za nezaboravno iskustvo!
                  </motion.p>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <button
                      className="!bg-violet-600 !border-violet-600 hover:!bg-violet-500 hover:!border-violet-500 active:!bg-violet-700 active:!border-violet-700 text-white font-semibold px-6 py-3 rounded-full shadow-lg transition-colors"
                      onClick={() => {
                        setShowMap(true);
                        setTimeout(() => {
                          document.getElementById("italy-map")?.scrollIntoView({
                            behavior: "smooth",
                          });
                        }, 100);
                      }}
                    >
                      Spremi kofere
                    </button>
                  </motion.div>
                </div>
              </Card>
            </Badge.Ribbon>
          </motion.div>
        </div>
        {showMap && (
          <iframe
            src="https://www.pictramap.com/app/view?p=4a8958&paused=0"
            style={{
              minHeight: "600px",
              minWidth: "740px",
              paddingTop: "100px",
            }}
            width="100%"
            height="100%"
            id="italy-map"
          ></iframe>
        )}
      </section>
      <section className="overflow-hidden relative flex flex-col items-center justify-center pt-[90px] pb-[200px]">
        <div className="lottie-plane">
          <DotLottieReact src="/plane.lottie" autoplay />
        </div>
        {/* Section about the gift, which is a travel to Italy */}
        <div className="w-full max-w-5xl px-6">
          <div className="rounded-3xl border border-slate-200 bg-white/80 shadow-xl backdrop-blur">
            <nav className="flex flex-wrap items-center gap-2 border-b border-slate-200 p-4">
              {travelDays.map((item) => (
                <motion.button
                  key={item.label}
                  type="button"
                  onClick={() => setSelectedDay(item)}
                  className="relative flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-slate-600 transition-colors"
                  animate={{
                    backgroundColor:
                      item === selectedDay
                        ? "rgba(15, 23, 42, 0.12)"
                        : "rgba(15, 23, 42, 0)",
                    color:
                      item === selectedDay
                        ? "rgb(15, 23, 42)"
                        : "rgb(100, 116, 139)",
                  }}
                >
                  <span className="text-lg">{item.icon}</span>
                  <span>{item.label}</span>
                  {item === selectedDay && (
                    <motion.span
                      layoutId="travel-underline"
                      className="absolute inset-0 -z-10 rounded-full border border-slate-300"
                    />
                  )}
                </motion.button>
              ))}
            </nav>
            <div className="relative min-h-[220px] overflow-hidden p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedDay.label}
                  initial={{ y: 24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -24, opacity: 0 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                  className="space-y-4"
                >
                  <div className="flex items-center gap-3 text-slate-500">
                    <span className="text-2xl">{selectedDay.icon}</span>
                    <span className="text-sm uppercase tracking-[0.3em]">
                      Naša mala Italijanska avantura
                    </span>
                  </div>
                  <h2 className="text-3xl font-bold text-slate-900">
                    {selectedDay.title}
                  </h2>
                  <p className="text-lg leading-relaxed text-slate-600">
                    {selectedDay.description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default App;
