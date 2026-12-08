import { Routes, Route } from "react-router-dom";

import SmoothScroll from "./components/SmoothScroll";
import Navbar from "./components/Navbar";

import Hero from "./sections/Hero";
import FeaturedMovies from "./sections/FeaturedMovies";
import PhaseExplorer from "./sections/PhaseExplorer";
import CharacterUniverse from "./sections/CharacterUniverse";

import CharacterDetail from "./pages/CharacterDetail";
import MovieDetail from "./pages/MovieDetail";

// HOME PAGE

function HomePage() {
  return (
    <>
      <SmoothScroll />

      <main>
        <Navbar />

        {/* HERO SECTION */}
        <Hero />

        {/* FEATURED MOVIES */}
        <FeaturedMovies />

        {/* MARVEL TIMELINE */}
        <PhaseExplorer />

        {/* CHARACTER UNIVERSE */}
        <CharacterUniverse preview />

        {/* MULTIVERSE SECTION */}
        <section
          id="multiverse"
          className="flex min-h-screen items-center justify-center
          border-t border-[#242630] bg-[#08090D]
          px-[7%] py-32 text-white"
        >
          <div className="text-center">
            <span
              className="font-['Orbitron'] text-[10px]
            tracking-[4px] text-[#C6A45C]"
            >
              BEYOND REALITY
            </span>

            <h2
              className="mt-5 font-['Bebas_Neue']
            text-[clamp(55px,9vw,110px)]"
            >
              EXPLORE THE
              <span className="text-[#A71925]"> MULTIVERSE.</span>
            </h2>

            <p className="mt-5 text-sm text-[#92949C]">
              Infinite realities. Unlimited possibilities.
            </p>
          </div>
        </section>

        {/* DOOMSDAY SECTION */}
        <section
          id="doomsday"
          className="relative isolate flex min-h-screen items-center justify-center
          overflow-hidden border-t border-[#242630] bg-[#08090D]
          px-[7%] py-32 text-white"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[url('/images/hero/doctor-doom-footer.jpg')]
            bg-cover bg-center opacity-85"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,9,13,0.62)_0%,rgba(8,9,13,0.72)_55%,#08090D_100%)]"
          />
          <div className="relative z-10 text-center">
            <span
              className="font-['Orbitron'] text-[10px]
            tracking-[4px] text-[#C6A45C]"
            >
              THE FINAL BATTLE
            </span>

            <h2
              className="mt-5 font-['Bebas_Neue']
            text-[clamp(55px,9vw,110px)]
            bg-[]"
            >
              AVENGERS:
              <span className="text-[#A71925]"> DOOMSDAY.</span>
            </h2>

            <p className="mt-5 text-sm text-[#92949C]">
              A new threat is approaching.
            </p>
          </div>
        </section>
      </main>
    </>
  );
}

// MAIN APP

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />

      <Route
        path="/characters"
        element={
          <>
            <Navbar />
            <CharacterUniverse />
          </>
        }
      />

      <Route path="/characters/:slug" element={<CharacterDetail />} />

      <Route path="/movies/:id" element={<MovieDetail />} />

      <Route
        path="*"
        element={
          <div className="min-h-screen bg-[#08090D] text-white grid place-content-center">
            PAGE NOT FOUND
          </div>
        }
      />
    </Routes>
  );
}

export default App;
