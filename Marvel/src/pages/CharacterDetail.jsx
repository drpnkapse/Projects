
import { useLayoutEffect, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";


import { ArrowLeft, ArrowUpRight } from "lucide-react";

import { characters } from "../data/characters";
 
gsap.registerPlugin(ScrollTrigger);

const CharacterDetail = () => {

  const { slug } = useParams();
  const navigate = useNavigate();

  const detailRef = useRef(null);

  const character = characters.find(
    item => item.slug === slug
  );

  // SCROLL TO TOP + GSAP ANIMATION

  useLayoutEffect(() => {

    window.scrollTo(0, 0);

    if (!character) return;

    const ctx = gsap.context(() => {

      const tl = gsap.timeline({
        defaults: {
          ease: "power4.out"
        }
      });

      // 1. POSTER REVEAL

      tl.fromTo(
        ".detail-poster",
        {
          opacity: 0,
          x: 100,
          scale: 0.85,
          clipPath: "inset(0 100% 0 0)"
        },
        {
          opacity: 1,
          x: 0,
          scale: 1,
          clipPath: "inset(0 0% 0 0)",
          duration: 1.2
        }
      );

      // 2. CHARACTER NAME

      tl.fromTo(
        ".detail-name",
        {
          opacity: 0,
          y: 80
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8
        },
        "-=0.6"
      );

      // 3. CHARACTER INFORMATION

      tl.fromTo(
        ".detail-info",
        {
          opacity: 0,
          y: 30
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.12
        },
        "-=0.4"
      );

      // 4. POWERS SCROLL ANIMATION

gsap.fromTo(
  ".detail-power",
  {
    opacity: 0,
    y: 40,
    scale: 0.8
  },
  {
    opacity: 1,
    y: 0,
    scale: 1,
    duration: 0.6,
    stagger: 0.12,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".powers-section",
      start: "top 85%",
      toggleActions: "play none none reverse"
    }
  }
);

// 5. MOVIES SCROLL ANIMATION

gsap.fromTo(
  ".detail-movie",
  {
    opacity: 0,
    x: 60
  },
  {
    opacity: 1,
    x: 0,
    duration: 0.6,
    stagger: 0.15,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".movies-section",
      start: "top 85%",
      toggleActions: "play none none reverse"
    }
  }
);
    
    }, detailRef);

    return () => ctx.revert();

  }, [slug, character]);

  // CHARACTER NOT FOUND

  if (!character) {

    return (

      <div className="grid min-h-screen
      place-content-center bg-[#08090D]
      px-5 text-center text-white">

        <h1 className="font-['Bebas_Neue']
        text-5xl">

          CHARACTER NOT FOUND.

        </h1>

        <button
          onClick={() => navigate("/characters")}
          className="mt-6 bg-[#B51224]
          px-6 py-3 text-sm"
        >

          BACK TO UNIVERSE

        </button>

      </div>

    );

  }

  return (

    <main

      ref={detailRef}

      className="relative min-h-screen
      overflow-hidden bg-[#08090D]
      px-[6%] py-10 text-white md:px-[7%]"

    >

      {/* BACKGROUND IMAGE */}

      <div

        className="absolute inset-0
        bg-cover bg-center opacity-20 blur-3xl"

        style={{
          backgroundImage: `url(${character.image})`
        }}

      />

      <div className="absolute inset-0
      bg-[#08090D]/80" />

      <div className="relative z-10">

        {/* BACK BUTTON */}

        <button

          onClick={() => navigate("/characters")}

          className="flex items-center gap-3
          border border-[#333] px-5 py-4
          text-[9px] tracking-[2px]
          transition hover:border-[#B51224]"

        >

          <ArrowLeft size={17} />

          BACK TO CHARACTERS

        </button>

        <div className="mt-12 grid items-center
        gap-10 lg:grid-cols-[0.85fr_1.15fr]
        lg:gap-16">

          {/* CHARACTER POSTER */}

          <div

            className="detail-poster mx-auto
            aspect-[3/4] w-full max-w-[450px]
            overflow-hidden border border-[#393B42]"

          >

            <img

              src={character.image}

              alt={character.name}

              className="h-full w-full object-cover"

            />

          </div>

          {/* CHARACTER INFORMATION */}

          <div>

            <span className="detail-info
            block font-['Orbitron'] text-[9px]
            tracking-[3px] text-[#C6A45C]">

              {character.universe} / {character.category}

            </span>

            {/* CHARACTER NAME */}

            <h1 className="detail-name mt-5
            font-['Bebas_Neue'] text-6xl
            leading-none md:text-8xl">

              {character.name}

            </h1>

            <h2 className="detail-info mt-3
            text-lg text-[#C6A45C]">

              {character.realName}

            </h2>

            <p className="detail-info mt-5
            text-[10px] tracking-[2px]
            text-[#B51224]">

              {character.role}

            </p>

            <p className="detail-info mt-6
            max-w-xl text-sm leading-8
            text-[#A5A6AC]">

              {character.description}

            </p>

            {/* METADATA */}

            <div className="my-8 grid grid-cols-2
            gap-6 border-y border-[#30313A] py-6">

              {[
                ["PORTRAYED BY", character.actor],
                ["FIRST APPEARANCE", character.firstAppearance],
                ["TEAM", character.team]
              ].map(([label, value]) => (

                <div
                  key={label}
                  className="detail-info min-w-0"
                >

                  <span className="text-[8px]
                  tracking-[2px] text-[#777]">

                    {label}

                  </span>

                  <p className="mt-2 text-xs
                  font-semibold break-words">

                    {value || "UNKNOWN"}

                  </p>

                </div>

              ))}

            </div>

            {/* POWERS */}

            <h3 className="detail-info
            font-['Orbitron'] text-[10px]
            tracking-[2px] text-[#C6A45C]">

              ABILITIES & POWERS

            </h3>

            <div className="powers-section mt-4 flex flex-wrap gap-2">

              {character.powers.map(power => (

                <span

                  key={power}

                  className="detail-power
                  border border-[#363841]
                  px-3 py-3 text-[10px]
                  text-[#ccc]"

                >

                  {power}

                </span>

              ))}

            </div>

            {/* MOVIES */}

            <h3 className="detail-info mt-9
            font-['Orbitron'] text-[10px]
            tracking-[2px] text-[#C6A45C]">

              MOVIE APPEARANCES

            </h3>

            <div className="movies-section mt-4">

              {character.movies.map((movie, index) => (

                <div

                  key={movie}

                  className="detail-movie flex
                  items-center gap-4 border-b
                  border-[#272A33] py-4"

                >

                  <span className="text-[10px]
                  text-[#C6A45C]">

                    {String(index + 1).padStart(2, "0")}

                  </span>

                  <strong className="min-w-0
                  flex-1 text-xs font-normal">

                    {movie}

                  </strong>

                  <ArrowUpRight
                    size={16}
                    className="text-[#C6A45C]"
                  />

                </div>

              ))}

            </div>

            {/* EXPLORE BUTTON */}

            <button

              onClick={() => navigate("/characters")}

              className="detail-info mt-8
              flex items-center gap-4
              bg-[#B51224] px-6 py-4
              text-[10px] tracking-wider
              transition hover:bg-[#8D101F]"

            >

              EXPLORE OTHER CHARACTERS

              <ArrowUpRight size={18} />

            </button>

          </div>

        </div>

      </div>

    </main>

  );

};

export default CharacterDetail;
