import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState
} from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
  motion,
  AnimatePresence
} from "motion/react";

import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import { characters } from "../data/characters";

import CharacterCard from "../components/CharacterCard";

import CharacterFilters from "../components/CharacterFilters";

gsap.registerPlugin(ScrollTrigger);

const CharacterUniverse = ({ preview = false }) => {

  const sectionRef = useRef(null);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  // SEARCH AND FILTER

  const filteredCharacters = useMemo(() => {

    return characters.filter(character => {

      const matchesCategory =
        category === "all" ||
        character.category === category;

      const query = search.toLowerCase().trim();

      const matchesSearch =
        character.name.toLowerCase().includes(query) ||
        character.realName.toLowerCase().includes(query) ||
        character.role.toLowerCase().includes(query) ||
        character.team.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;

    });

  }, [search, category]);

  const visibleCharacters = preview
    ? filteredCharacters.slice(0, 8)
    : filteredCharacters;

  useLayoutEffect(() => {
    if (!preview) {
      window.scrollTo(0, 0);
    }
  }, [preview]);

  // GSAP ANIMATION

  useEffect(() => {

    const ctx = gsap.context(() => {

      gsap.from(".character-eyebrow", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%"
        }
      });

      gsap.from(".character-heading", {
        y: 80,
        opacity: 0,
        duration: 1.1,
        ease: "power4.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%"
        }
      });

      gsap.from(".character-description", {
        opacity: 0,
        y: 20,
        duration: 0.8,
        scrollTrigger: {
          trigger: ".character-description",
          start: "top 90%"
        }
      });

    }, sectionRef);

    return () => ctx.revert();

  }, []);

  return (

    <section

      ref={sectionRef}
      id="characters"

      className="relative isolate min-h-screen
      overflow-hidden bg-[#08090D] px-[6%]
      py-[24px] text-white md:px-[7%] md:py-32"

    >

      {/* Background Glow */}

      <div className="pointer-events-none absolute
      -right-64 top-24 -z-10 h-[500px] w-[500px]
      rounded-full bg-[#B51224]/15 blur-[150px]" />

      {/* Header */}

      <div className="relative mb-16">

        <span className="character-eyebrow
        font-['Orbitron'] text-[10px]
        tracking-[4px] text-[#C6A45C]">

          03 / MARVEL CHARACTER DATABASE

        </span>

        <h2 className="character-heading mt-5
        font-['Bebas_Neue'] text-7xl
        leading-[0.95] md:text-8xl lg:text-[125px]">

          MEET THE

          <span className="text-[#B51224]">
            {" "}LEGENDS.
          </span>

        </h2>

        <p className="character-description
        mt-6 max-w-[480px] text-xs
        leading-7 text-[#92949C]">

          Heroes. Villains. Legends beyond reality.
          Discover the characters who shaped the Marvel Universe.

        </p>

        <div className="mt-8 flex items-center gap-3
        text-[9px] tracking-[2px] text-[#C6A45C]">

          DISCOVER THE CHARACTERS

          <ArrowDown size={16} />

        </div>

      </div>

      {/* Filters */}

      <CharacterFilters

        search={search}
        setSearch={setSearch}

        category={category}
        setCategory={setCategory}

      />

      {/* Result Count */}

      <div className="my-8 flex flex-wrap
      justify-between gap-3 font-['Orbitron']
      text-[9px] tracking-[2px] text-[#888A92]">

        <span>

          {category === "all"
            ? "ALL CHARACTERS"
            : category.toUpperCase() + " COLLECTION"}

        </span>

        <span>

          {preview && filteredCharacters.length > visibleCharacters.length
            ? `SHOWING ${String(visibleCharacters.length).padStart(2, "0")} OF ${String(filteredCharacters.length).padStart(2, "0")}`
            : `${String(filteredCharacters.length).padStart(2, "0")} CHARACTERS FOUND`}

        </span>

      </div>

      {/* Character Grid */}


<AnimatePresence mode="wait">

        <motion.div

          key={`${category}-${search}`}

          initial={{ opacity: 0, y: 20 }}

          animate={{ opacity: 1, y: 0 }}

          exit={{ opacity: 0, y: -15 }}

          transition={{ duration: 0.3 }}

          className="grid grid-cols-2 gap-x-3
          gap-y-5 sm:grid-cols-2 sm:gap-5
          lg:grid-cols-3 xl:grid-cols-4"

        >

         {visibleCharacters.map((character, index) => {

  const total = visibleCharacters.length;

  const isSecondLast = index === total - 2;
  const isLast = index === total - 1;

  const centerLastRow = total % 4 === 2;

  return (

    <div
      key={character.id}
      className={`
        ${centerLastRow && isSecondLast ? "xl:col-start-2" : ""}
        ${centerLastRow && isLast ? "xl:col-start-3" : ""}
      `}
    >

      <CharacterCard
        character={character}
        index={index}
        revealOnView={preview}
      />

    </div>

  );

})}

        </motion.div>

      </AnimatePresence>

      {/* Empty State */}

      {filteredCharacters.length === 0 && (

        <div className="py-24 text-center">

          <h3 className="font-['Bebas_Neue']
          text-4xl text-white">

            NO CHARACTERS FOUND.

          </h3>

          <p className="mt-3 text-sm text-[#92949C]">

            Try another character name or category.

          </p>

          <button

            onClick={() => {
              setSearch("");
              setCategory("all");
            }}

            className="mt-6 bg-[#B51224]
            px-7 py-3 text-xs text-white
            transition hover:bg-[#8D101F]"

          >

            RESET FILTERS

          </button>

        </div>

      )}

      {preview && (
        <div className="mt-12 flex justify-center">
          <Link
            to="/characters"
            className="inline-flex items-center gap-3 border border-[#B51224]
            px-7 py-4 text-[10px] font-bold tracking-[2px] text-white
            transition-colors hover:bg-[#B51224]"
          >
            SEE ALL CHARACTERS
            <ArrowUpRight size={16} />
          </Link>
        </div>
      )}

      {/* Footer */}

      <div className="mt-16 flex flex-wrap
      justify-between gap-4 border-t
      border-[#292C35] pt-6 text-[8px]
      tracking-[2px] text-[#777]">

        <span>MARVEL CINEMATIC UNIVERSE</span>

        <span>EARTH-616 / BEYOND REALITY</span>

      </div>

    </section>

  );

};

export default CharacterUniverse;