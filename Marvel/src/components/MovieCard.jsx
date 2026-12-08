import { useNavigate } from "react-router-dom";

import {
  motion,
  useMotionValue,
  useSpring,
  useMotionTemplate
} from "motion/react";

import { ArrowUpRight } from "lucide-react";

const MovieCard = ({ movie, index }) => {


  const navigate = useNavigate();

  // 3D rotation
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(mouseX, {
    stiffness: 180,
    damping: 20
  });

  const rotateY = useSpring(mouseY, {
    stiffness: 180,
    damping: 20
  });

  // Dynamic light position
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);

  const glareOpacity = useMotionValue(0);

  const smoothGlareOpacity = useSpring(glareOpacity, {
    stiffness: 150,
    damping: 25
  });

  // Dynamic light gradient
  const glareBackground = useMotionTemplate`
    radial-gradient(
      circle at ${glareX}% ${glareY}%,
      rgba(255,255,255,0.30),
      rgba(213,172,99,0.16) 20%,
      transparent 60%
    )`
  ;

  // Mouse tracking
  const handleMouseMove = (event) => {

    if (event.pointerType !== "mouse") return;

    const rect = event.currentTarget.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    mouseX.set((0.5 - y) * 20);
    mouseY.set((x - 0.5) * 25);

    glareX.set(x * 100);
    glareY.set(y * 100);

    glareOpacity.set(1);
  };

  // Reset effects
  const handleMouseLeave = () => {

    mouseX.set(0);
    mouseY.set(0);

    glareX.set(50);
    glareY.set(50);

    glareOpacity.set(0);
  };

  return (

    <motion.article

      className="cursor-pointer relative min-w-0 flex-[0_0_270px] snap-start
      transform-3d max-[600px]:flex-[0_0_78vw]
      max-[600px]:max-w-[320px]"

      initial={{
        opacity: 0,
        y: 40
      }}

      whileInView={{
        opacity: 1,
        y: 0
      }}

      viewport={{
        once: true,
        amount: 0.2
      }}

      transition={{
        duration: 0.6,
        delay: index * 0.08
      }}

      whileHover={{
        y: -14,
        scale: 1.025
      }}

      onPointerMove={handleMouseMove}
      onPointerLeave={handleMouseLeave}

      onClick={() => navigate(`/movies/${movie.id}`)}

      style={{
        rotateX,
        rotateY,
        transformPerspective: 1000,
        transformStyle: "preserve-3d"
      }}
    >

      {/* Card Inner */}

      <div className="relative">

        {/* Movie Poster */}

        <div className="relative isolate h-[450px] w-full overflow-hidden rounded-xl">

          <img
            src={movie.image}
            alt={`${movie.title} poster`}
            loading="lazy"
            className="relative inset-0 z-0 h-full w-full object-cover 
            object-center transition-transform duration-700 ease-in-out"
          />

          {/* Poster Overlay */}

          <div className="absolute inset-0 z-[1] bg-gradient-to-t from-[#07080C] via-[#07080C]/30 to-transparent" />

          {/* Dynamic Light Reflection */}

          <motion.div
            className="pointer-events-none absolute inset-0 z-[2] rounded-[inherit] mix-blend-screen [@media(hover:none)]:hidden"
            style={{
              background: glareBackground,
              opacity: smoothGlareOpacity
            }}
          />

          {/* Movie Phase */}

          <span className="absolute left-5 top-5 z-[3] text-[10px] font-bold tracking-[2px] text-[#D5AC63]">
            {movie.phase}
          </span>

          {/* Movie Info */}

          <div className="absolute inset-x-0 bottom-0 z-[3] p-5">

            <span className="mb-2 block text-[10px] font-bold tracking-[2px] text-[#D5AC63]">
              {movie.universe}
            </span>

            <h3 className="font-['Bebas_Neue'] text-3xl tracking-wide text-white">
              {movie.title}
            </h3>

            <p className="mt-1 text-sm text-white/60">
              {movie.year}
            </p>

            <p className="mt-3 text-xs leading-relaxed text-white/70">
              {movie.description}
            </p>

            <span className="mt-5 inline-flex items-center gap-2 text-[11px] font-bold tracking-[2px] text-[#D5AC63] transition-colors duration-300 hover:text-white">
              EXPLORE
              <ArrowUpRight size={16} />
            </span>

          </div>

        </div>
 </div>

      {/* Card Shadow */}

      <div className="pointer-events-none absolute -bottom-3 left-[8%] -z-10 h-6 w-[84%] rounded-full bg-black/50 blur-xl" />

    </motion.article>

  );
};

export default MovieCard;