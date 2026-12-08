import { useEffect, useRef } from "react";

import { useParams, useNavigate } from "react-router-dom";

import { ArrowLeft, Play, Calendar, Clapperboard } from "lucide-react";

import { movies } from "../data/movies";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const MovieDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const heroRef = useRef(null);
  const storyRef = useRef(null);

  const movie = movies.find((item) => item.id === Number(id));

  useEffect(() => {
    if (!movie) return;

    const ctx = gsap.context(() => {
      // Background Animation
      gsap.fromTo(
        ".movie-background",
        {
          scale: 1.2,
          opacity: 0,
        },
        {
          scale: 1,
          opacity: 0.3,
          duration: 2,
          ease: "power3.out",
        },
      );

      // Movie Information Animation
      const heroTimeline = gsap.timeline({
        defaults: {
          ease: "power4.out",
        },
      });

      heroTimeline
        .from(".movie-back", {
          y: -20,
          opacity: 0,
          duration: 0.7,
        })
        .from(
          ".movie-meta",
          {
            y: 30,
            opacity: 0,
            duration: 0.8,
          },
          "-=0.3",
        )
        .from(
          ".movie-title",
          {
            y: 100,
            opacity: 0,
            duration: 1.2,
          },
          "-=0.3",
        )
        .from(
          ".movie-description",
          {
            y: 30,
            opacity: 0,
            duration: 0.8,
          },
          "-=0.6",
        )
        .from(
          ".movie-details",
          {
            y: 25,
            opacity: 0,
            duration: 0.7,
          },
          "-=0.4",
        )
        .from(
          ".movie-button",
          {
            y: 20,
            opacity: 0,
            duration: 0.7,
          },
          "-=0.3",
        );

      // Poster Animation
      gsap.from(".movie-poster", {
        x: 100,
        rotateY: -25,
        rotateZ: 10,
        opacity: 0,
        scale: 0.8,
        duration: 1.5,
        delay: 0.5,
        ease: "power3.out",
      });

      // Story Scroll Animation
      gsap.from(".story-content", {
        y: 80,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: storyRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      });

      // Overview Cards Animation
      gsap.from(".overview-item", {
        y: 50,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".overview-item",
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });

      // Cast Animation
      gsap.from(".cast-name", {
        y: 30,
        opacity: 0,
        stagger: 0.08,
        duration: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".cast-name",
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, [movie]);

  if (!movie) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#08090D] text-white">
        <div className="text-center">
          <h1 className="font-['Bebas_Neue'] text-6xl">MOVIE NOT FOUND</h1>
          <button
            onClick={() => navigate("/")}
            className="mt-6 border border-[#D5AC63] px-6 py-3 text-sm text-[#D5AC63]"
          >
            BACK TO HOME
          </button>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#08090D] text-white">
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative flex min-h-screen items-center overflow-hidden px-[8%] py-24"
      >
        <div
          className="movie-background absolute inset-0 bg-cover bg-center opacity-50"
          style={{ backgroundImage: `url(${movie.logo})` }}
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#08090D] via-[#08090D]/90 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#08090D] via-transparent to-[#08090D]/50" />

        <div className="relative z-10 max-w-3xl">
          <button
            onClick={() => navigate(-1)}
            className="movie-back mb-16 flex items-center gap-3 text-xs tracking-[3px] text-[#D5AC63] transition hover:text-white"
          >
            <ArrowLeft size={17} />
            BACK
          </button>

          <span className="font-['Orbitron'] text-xs tracking-[5px] text-[#D5AC63]">
            {movie.universe} / {movie.phase}
          </span>

          <h1 className="movie-title mt-6 font-['Bebas_Neue'] text-[clamp(65px,11vw,140px)] leading-[0.85]">
            {movie.title}
            <span className="text-[#A71925]">.</span>
          </h1>

          <p className="movie-description mt-8 max-w-xl text-base leading-8 text-white/60">
  {movie.story}
</p>

          <div className="movie-details mt-10 flex flex-wrap items-center gap-8 text-xs tracking-[2px] text-white/70">
            <span className="flex items-center gap-2">
              <Calendar size={16} className="text-[#D5AC63]" />
              {movie.year}
            </span>

            <span className="flex items-center gap-2">
              <Clapperboard size={16} className="text-[#D5AC63]" />
              {movie.phase}
            </span>
          </div>

          <button
            onClick={() =>
              document
                .getElementById("movie-info")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="mt-12 flex items-center gap-3 bg-[#A71925] px-8 py-4 text-xs tracking-[3px] transition hover:bg-[#D5AC63] hover:text-black"
          >
            EXPLORE MOVIE
            <Play size={15} />
          </button>
        </div>

        {/* Floating Poster */}
        <div className="movie-button absolute right-[10%] top-1/2 hidden w-[270px] -translate-y-1/2 rotate-[5deg] lg:block">
          <img
            src={movie.image}
            alt={`${movie.title} poster`}
            className="w-full rounded-lg shadow-[0_30px_100px_rgba(0,0,0,0.8)]"
          />
        </div>
      </section>

      {/* MOVIE OVERVIEW SECTION */}
      <section
        ref={storyRef}
        id="movie-info"
        className="border-t border-white/10 px-[8%] py-28"
      >
        {/* Section Heading */}
        <div className="story-content mb-16">
          <span className="font-['Orbitron'] text-[10px] tracking-[4px] text-[#D5AC63]">
            MOVIE DETAILS
          </span>

          <h2 className="mt-5 font-['Bebas_Neue'] text-6xl md:text-7xl">
            THE MOVIE <span className="text-[#A71925]">OVERVIEW.</span>
          </h2>

          <p className="mt-5 max-w-3xl text-sm leading-8 text-white/50">
  {movie.story}
</p>
          
        </div>

        {/* Overview Information */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {/* Director */}
          <div className="overview-item border border-white/10 bg-white/[0.02] p-7 transition hover:border-[#D5AC63]/50">
            <span className="text-[10px] tracking-[3px] text-white/40">
              DIRECTOR
            </span>
            <h3 className="mt-4 text-lg text-white">
              {movie.overview.director}
            </h3>
          </div>

          {/* Writer */}
          <div className="overview-item border border-white/10 bg-white/[0.02] p-7 transition hover:border-[#D5AC63]/50">
            <span className="text-[10px] tracking-[3px] text-white/40">
              WRITER
            </span>
            <div className="mt-4 space-y-2">
             {movie.overview.writer?.length > 0 ? (
  movie.overview.writer.map((writer, index) => (
    <h3 key={index} className="text-sm text-white">
      {writer}
    </h3>
  ))
) : (
  <h3 className="text-sm text-white/50">Not Available</h3>
)}
            </div>
          </div>

          {/* Rating */}
          <div className="overview-item border border-white/10 bg-white/[0.02] p-7 transition hover:border-[#D5AC63]/50">
            <span className="text-[10px] tracking-[3px] text-white/40">
              IMDb RATING
            </span>
            <h3 className="mt-4 font-['Bebas_Neue'] text-4xl text-[#D5AC63]">
            {movie.overview.rating || "N/A"}
            </h3>
          </div>

          {/* Runtime */}
          <div className="overview-item border border-white/10 bg-white/[0.02] p-7 transition hover:border-[#D5AC63]/50">
            <span className="text-[10px] tracking-[3px] text-white/40">
              RUNTIME
            </span>
            <h3 className="mt-4 text-lg text-white">
              {movie.overview.runtime}
            </h3>
          </div>

          {/* Release Date */}
          <div className="overview-item border border-white/10 bg-white/[0.02] p-7 transition hover:border-[#D5AC63]/50">
            <span className="text-[10px] tracking-[3px] text-white/40">
              RELEASE DATE
            </span>
            <h3 className="mt-4 text-lg text-white">
              {movie.overview.releaseDate}
            </h3>
          </div>
        </div>

        {/* Cast Section */}
        <div className="mt-28">
          <div className="mb-12">
            <span className="font-['Orbitron'] text-[10px] tracking-[4px] text-[#D5AC63]">
              THE PEOPLE BEHIND THE STORY
            </span>

            <h2 className="mt-4 font-['Bebas_Neue'] text-6xl">
              MEET THE <span className="text-[#A71925]">CAST.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {movie.cast.map((actor, index) => (
              <div
                key={index}
              className="cast-name group relative flex items-center gap-4 overflow-hidden border
               border-white/10 bg-white/[0.02] p-5 transition-all duration-500 ease-out hover:-translate-y-2
                hover:border-[#A71925] hover:bg-[#A71925]/10 hover:shadow-[0_10px_35px_rgba(167,25,37,0.18)]"
              >
                <span className="font-['Orbitron'] text-xs text-[#D5AC63]/50 transition-all
                 duration-300 group-hover:scale-110 group-hover:text-[#D5AC63]">
                  {(index + 1).toString().padStart(2, "0")}
                </span>

         <h3 className="text-sm tracking-wide text-white/70 transition-all duration-300
          group-hover:translate-x-1 group-hover:text-white">
                  {actor}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MOVIE TRAILER SECTION */}
      <section className="border-t border-white/10 bg-[#08090D] px-[8%] py-24">
        <div className="mb-12">
          <span className="font-['Orbitron'] text-[10px] tracking-[4px] text-[#D5AC63]">
            EXCLUSIVE PREVIEW
          </span>

          <h2 className="mt-4 font-['Bebas_Neue'] text-6xl text-white">
            WATCH THE <span className="text-[#A71925]">TRAILER.</span>
          </h2>

          <p className="mt-3 text-sm text-white/50">
            Experience the story before it begins.
          </p>
        </div>

        {movie.trailerId ? (
          <div className="relative mx-auto aspect-video w-full max-w-5xl
           overflow-hidden rounded-xl border border-white/10 bg-black
            shadow-[0_20px_80px_rgba(0,0,0,0.5)]">
            <iframe
              className="absolute inset-0 h-full w-full"
              src={`https://www.youtube.com/embed/${movie.trailerId}`}
              title={`${movie.title} Official Trailer`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        ) : (
          <p className="text-sm text-white/50">Trailer coming soon.</p>
        )}
      </section>

      <footer className="border-t border-white/10 px-[8%] py-8 text-center text-[10px] tracking-[4px] text-white/30">
        MARVEL CINEMATIC UNIVERSE
      </footer>
    </main>
  );
};

export default MovieDetail;
