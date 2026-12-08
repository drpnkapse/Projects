import { useEffect, useRef } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { ChevronLeft, ChevronRight } from "lucide-react";

import { movies } from "../data/movies";
import MovieCard from "../components/MovieCard";

gsap.registerPlugin(ScrollTrigger);

const FeaturedMovies = () => {

  const sectionRef = useRef(null);
  const sliderRef = useRef(null);

  useEffect(() => {

    const ctx = gsap.context(() => {

      gsap.from(".movies-eyebrow", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse"
        }
      });

      gsap.from(".movies-heading", {
        y: 70,
        opacity: 0,
        duration: 1,
        ease: "power4.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse"
        }
      });

      gsap.from(".movies-subtitle", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%"
        }
      });

    }, sectionRef);

    return () => ctx.revert();

  }, []);

  // Slider Navigation

  const scrollMovies = (direction) => {

    if (!sliderRef.current) return;

    const distance = sliderRef.current.clientWidth * 0.75;

    sliderRef.current.scrollBy({
      left: direction * distance,
      behavior: "smooth"
    });

  };

  return (

    <section
      id="movies"
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden bg-[#07080C] px-[7%] py-[55px] max-[900px]:px-[6%] max-[900px]:py-[100px] max-[600px]:min-h-0 max-[600px]:py-[85px]"
    >

      {/* Header */}

      <div className="mb-[65px] flex items-end justify-between gap-[30px] max-[900px]:mb-[40px] max-[900px]:flex-col max-[900px]:items-start max-[600px]:mb-[25px]">

        <div>

          <span className="movies-eyebrow mb-[22px] block font-['Orbitron'] text-[10px] tracking-[4px] text-[#C6A45C] max-[600px]:text-[8px] max-[600px]:tracking-[2px]">
            01 / THE MARVEL COLLECTION
          </span>

          <h2 className="movies-heading font-['Bebas_Neue'] text-[clamp(55px,8vw,105px)] leading-[0.9] text-[#F2F2F2] max-[600px]:text-[clamp(52px,13vw,75px)]">
            THE LEGACY OF
            <span className="text-[#A71925]"> MARVEL.</span>
          </h2>

          <p className="movies-subtitle mt-[25px] max-w-[450px] text-[14px] leading-[1.8] text-[#898B93] max-[600px]:text-[12px]">
            Every hero has a beginning.
            Every universe has a story.
            Explore the movies that changed everything.
          </p>

        </div>

        {/* Slider Controls */}

        <div className="flex shrink-0 gap-3 max-[900px]:self-end">

          <button
            onClick={() => scrollMovies(-1)}
            aria-label="Previous movies"
            className="grid h-12 w-12 cursor-pointer place-items-center border border-[#30323B] bg-[#15171D] text-white transition-all duration-300 hover:border-[#A71925] hover:bg-[#A71925] max-[600px]:h-10 max-[600px]:w-10"
          >
            <ChevronLeft />
          </button>

          <button
            onClick={() => scrollMovies(1)}
            aria-label="Next movies"
            className="grid h-12 w-12 cursor-pointer place-items-center border border-[#30323B] bg-[#15171D] text-white transition-all duration-300 hover:border-[#A71925] hover:bg-[#A71925] max-[600px]:h-10 max-[600px]:w-10"
          >
            <ChevronRight />
          </button>

        </div>

      </div>

      {/* Movie Slider */}

      <div
        ref={sliderRef}
        className="flex snap-x snap-mandatory items-stretch gap-[30px] overflow-x-auto overflow-y-visible px-[5px] pb-[45px] pt-[25px] [perspective:1200px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden max-[600px]:gap-[18px] max-[600px]:px-[3px] max-[600px]:pb-[35px] max-[600px]:pt-5"
      >
        {movies.map((movie, index) => (

          <MovieCard
            key={movie.id}
            movie={movie}
            index={index}
          />

        ))}

      </div>

      {/* Footer */}

      <div className="flex justify-between gap-5 border-t border-[#272A33] pt-[30px] text-[9px] tracking-[2px] text-[#777] max-[600px]:text-[7px] max-[600px]:tracking-[1px]">

        <span>MARVEL CINEMATIC UNIVERSE</span>

        <span>DISCOVER THE STORIES →</span>

      </div>

    </section>

  );

};

export default FeaturedMovies;