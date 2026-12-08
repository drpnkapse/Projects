import { useNavigate } from "react-router-dom";

import { useEffect, useRef, useState } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { motion, AnimatePresence } from "motion/react";

import { phases } from "../data/phases";
import { phaseMovies } from "../data/movies";

import PhaseButton from "../components/PhaseButton";

gsap.registerPlugin(ScrollTrigger);

const PhaseExplorer = () => {
  const sectionRef = useRef(null);
  const navigate = useNavigate();

  const [activePhase, setActivePhase] = useState(1);

  const selectedPhase = phases.find((phase) => phase.id === activePhase);

  const filteredMovies = phaseMovies.filter(
    (movie) => movie.phase === activePhase,
  );

  // GSAP Animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".phase-eyebrow", {
        y: 25,
        opacity: 0,
        duration: 0.8,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });

      gsap.from(".phase-heading", {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power4.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });

      gsap.from(".phase-selector", {
        y: 35,
        opacity: 0,
        duration: 0.8,
        scrollTrigger: {
          trigger: ".phase-selector-wrapper",
          start: "top 85%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="universe"
      ref={sectionRef}
      className="min-h-screen w-full overflow-hidden bg-[#090A0E] px-[7%] py-[30px] text-white max-[1000px]:px-[5%] max-[1000px]:py-[100px] max-[600px]:px-[6%] max-[600px]:py-[85px]"
    >
      {/* HEADER */}

      <div className="phase-header mb-[75px] max-[600px]:mb-[45px]">
        <span className="phase-eyebrow font-['Orbitron'] text-[10px] tracking-[4px] text-[#C6A45C]">
          02 / EXPLORE THE TIMELINE
        </span>

        <h2 className="phase-heading mt-5 font-['Bebas_Neue'] text-[clamp(60px,9vw,110px)] leading-[0.95] max-[600px]:text-[64px]">
          THE MARVEL
          <span className="text-[#A71925]"> TIMELINE.</span>
        </h2>

        <p className="mt-5 text-[14px] text-[#92949C] max-[600px]:text-xs max-[600px]:leading-[1.7]">
          Six phases. Two sagas. One extraordinary cinematic universe.
        </p>
      </div>

      {/* SAGA INFORMATION */}

      <div className="grid grid-cols-[1fr_100px_1fr] items-center gap-[25px] mb-[30px] max-[600px]:grid-cols-[1fr_30px_1fr] max-[600px]:gap-[10px]">
        <div>
          <span className="font-['Orbitron'] text-[11px] tracking-[2px] max-[600px]:text-[8px] max-[600px]:tracking-[1px]">
            THE INFINITY SAGA
          </span>

          <p className="mt-[9px] text-[9px] text-[#777] max-[600px]:text-[8px]">
            PHASE 01 — 03
          </p>
        </div>

        <div className="h-px bg-gradient-to-r from-[#C6A45C] to-[#A71925] " />

        <div className="text-right">
          <span className="font-['Orbitron'] text-[11px] tracking-[2px] max-[600px]:text-[8px] max-[600px]:tracking-[1px]">
            THE MULTIVERSE SAGA
          </span>

          <p className="mt-[9px] text-[9px] text-[#777] max-[600px]:text-[8px]">
            PHASE 04 — 06
          </p>
        </div>
      </div>

      {/* PHASE SELECTOR */}

      <div className="phase-selector-wrapper">
        <div className="phase-selector grid grid-cols-6 gap-3 max-[1000px]:grid-cols-3 max-[600px]:grid-cols-2 max-[600px]:gap-[10px]">
          {phases.map((phase) => (
            <PhaseButton
              key={phase.id}
              phase={phase}
              active={activePhase === phase.id}
              onClick={() => setActivePhase(phase.id)}
            />
          ))}
        </div>
      </div>

      {/* SELECTED PHASE INFORMATION */}

      <AnimatePresence mode="wait">
        <motion.div
          key={activePhase}
          className="flex items-center justify-between gap-[25px] border-b border-[#272A33] py-[65px] pb-[35px] max-[600px]:py-[45px] max-[600px]:pb-[25px]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.35 }}
        >
          <div className="min-w-0">
            <span className="text-[9px] tracking-[3px] text-[#C6A45C]">
              {selectedPhase.saga}
            </span>

            <h3 className="mt-[10px] font-['Bebas_Neue'] text-[55px] max-[600px]:text-[40px]">
              {selectedPhase.title}
            </h3>

            <p className="mt-2 text-xs text-[#858892] max-[600px]:max-w-[220px] max-[600px]:text-[10px] max-[600px]:leading-[1.6]">
              {selectedPhase.description}
            </p>
          </div>

          <div className="shrink-0 text-right">
            <strong className="block font-['Bebas_Neue'] text-[65px] text-[#C6A45C] max-[600px]:text-[45px]">
              {String(filteredMovies.length).padStart(2, "0")}
            </strong>

            <span className="text-[9px] tracking-[2px] text-[#777] max-[600px]:text-[7px]">
              FEATURE FILMS
            </span>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* MOVIE GRID */}

      <AnimatePresence mode="wait">
        <motion.div
          key={`movies-${activePhase}`}
          className="grid grid-cols-4 gap-[25px] py-[45px] max-[1000px]:grid-cols-3 max-[600px]:grid-cols-2 max-[600px]:gap-x-3 max-[600px]:gap-y-[22px] max-[600px]:py-[30px]"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
        >
          {filteredMovies.map((movie, index) => (
            <motion.article
              key={movie.id}
              onClick={() => {
                 {
                  navigate(`/movies/${movie.id}`);
                }
              }}
              className={"min-w-0 cursor-pointer"}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: index * 0.06,
                duration: 0.4,
              }}
              whileHover={{
                y: -8,
                scale: 1.02,
              }}
            >
              {/* POSTER */}

              <div className="relative aspect-[2/3] overflow-hidden border border-[#292D36] bg-[#151820]">
                {movie.image ? (
                  <img
                    src={movie.image}
                    alt={movie.title}
                    loading="lazy"
                    className="block h-full w-full object-cover transition-transform duration-[600ms] hover:scale-[1.08]"
                  />
                ) : (
                  <div className="absolute inset-0 flex flex-col justify-end bg-[radial-gradient(circle_at_50%_25%,rgba(198,164,92,0.22),transparent_50%),linear-gradient(145deg,#222832,#090A0E)] p-5">
                    <span className="text-[9px] tracking-[2px] text-[#C6A45C]">
                      MARVEL STUDIOS
                    </span>

                    <strong className="mt-3 break-words font-['Bebas_Neue'] text-[clamp(20px,3vw,35px)] leading-none">
                      {movie.title}
                    </strong>

                    <small className="mt-3 text-[#999]">{movie.year}</small>
                  </div>
                )}

                {/* OVERLAY */}

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 to-transparent from-0% via-transparent via-50%" />

                {/* MOVIE NUMBER */}

                <span className="absolute left-3 top-3 z-[2] font-['Orbitron'] text-[10px] text-[#D5AC63]">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              {/* MOVIE DETAILS */}

              <div className="pt-[15px]">
                <span className="text-[10px] text-[#C6A45C]">{movie.year}</span>

                <h4 className="mt-[7px] font-['Bebas_Neue'] text-[22px] leading-[1.1] text-[#EAEAEA] max-[600px]:text-[19px]">
                  {movie.title}
                </h4>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </AnimatePresence>

      {/* FOOTER */}

      <div className="flex justify-between gap-[15px] border-t border-[#292B33] pt-[25px] text-[9px] tracking-[2px] text-[#777] max-[600px]:text-[7px] max-[600px]:tracking-[1px]">
        <span>MARVEL CINEMATIC UNIVERSE</span>

        <span>EXPLORE EVERY STORY →</span>
      </div>
    </section>
  );
};

export default PhaseExplorer;
