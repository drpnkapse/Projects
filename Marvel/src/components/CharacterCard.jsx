
import { useRef } from "react";

import {
  motion,
  useMotionValue,
  useSpring,
  useMotionTemplate
} from "motion/react";

import gsap from "gsap";

import { ArrowUpRight } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const CharacterCard = ({
  character,
  index,
  revealOnView = true
}) => {

  const navigate = useNavigate();

  const cardRef = useRef(null);
  const imageRef = useRef(null);
  const isTransitioning = useRef(false);

  // 3D TILT VALUES

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(mouseX, {
    stiffness: 180,
    damping: 22
  });

  const rotateY = useSpring(mouseY, {
    stiffness: 180,
    damping: 22
  });

  // LIGHT GLARE VALUES

  const lightX = useMotionValue(50);
  const lightY = useMotionValue(50);
  const opacity = useMotionValue(0);

  const smoothOpacity = useSpring(opacity, {
    stiffness: 150,
    damping: 25
  });

  const glare = useMotionTemplate`
    radial-gradient(
      circle at ${lightX}% ${lightY}%,
      rgba(255,255,255,0.3),
      rgba(198,164,92,0.16) 25%,
      transparent 65%
    )
  `;

  // MOUSE MOVE

  const handleMouseMove = (event) => {

    if (event.pointerType !== "mouse") return;

    const rect = event.currentTarget.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    mouseX.set((0.5 - y) * 18);
    mouseY.set((x - 0.5) * 22);

    lightX.set(x * 100);
    lightY.set(y * 100);

    opacity.set(1);

  };

  // MOUSE LEAVE

  const handleMouseLeave = () => {

    mouseX.set(0);
    mouseY.set(0);

    lightX.set(50);
    lightY.set(50);

    opacity.set(0);

  };

  // CINEMATIC CLICK ANIMATION

  const handleCharacterClick = (event) => {

    event.preventDefault();

    if (isTransitioning.current) return;

    isTransitioning.current = true;

    const image = imageRef.current;
    const card = cardRef.current;

    gsap.timeline({

      onComplete: () => {

        navigate(`/characters/${character.slug}`);

      }

    })

    .to(image, {

      scale: 1.25,
      filter: "brightness(1.6)",
      duration: 0.55,
      ease: "power3.in"

    })

    .to(card, {

      opacity: 0,
      duration: 0.3,
      ease: "power2.in"

    }, "-=0.2");

  };

  return (

    <Link

      to={`/characters/${character.slug}`}

      onClick={handleCharacterClick}

      aria-label={`Explore ${character.name}`}

      className="block rounded-sm focus-visible:outline
      focus-visible:outline-2 focus-visible:outline-offset-4
      focus-visible:outline-[#C6A45C]"

    >

      <motion.article

        ref={cardRef}

        initial={revealOnView ? { opacity: 0, y: 45 } : false}

        whileInView={revealOnView ? { opacity: 1, y: 0 } : undefined}

        viewport={revealOnView ? { once: true, amount: 0.15 } : undefined}

        transition={
          revealOnView
            ? {
                duration: 0.6,
                delay: Math.min(index * 0.07, 0.35)
              }
            : { duration: 0.3 }
        }

        whileHover={{ y: -12, scale: 1.025 }}

        onPointerMove={handleMouseMove}

        onPointerLeave={handleMouseLeave}

        style={{

          rotateX,
          rotateY,

          transformPerspective: 1000,
          transformStyle: "preserve-3d"

        }}

        className="group relative min-w-0 cursor-pointer
        [transform-style:preserve-3d]"

      >

        {/* IMAGE CONTAINER */}

        <div className="relative aspect-[3/4]
        overflow-hidden border border-[#292C35]
        bg-[#15171D]">

          <img

            ref={imageRef}

            src={character.image}

            alt={character.name}

            loading="lazy"

            className="h-full w-full object-cover
            transition-transform duration-700
            group-hover:scale-110"

          />

          {/* DARK OVERLAY */}

          <div className="pointer-events-none absolute
          inset-0 bg-gradient-to-t
          from-black via-black/10 to-transparent" />

          {/* DYNAMIC GLARE */}

          <motion.div

            style={{

              background: glare,
              opacity: smoothOpacity

            }}

            className="pointer-events-none absolute
            inset-0 z-20 mix-blend-screen
            [@media(hover:none)]:hidden"

          />

          {/* CATEGORY */}

          <span className="absolute left-4 top-4 z-10
          border border-[#C6A45C]/50 bg-black/70
          px-3 py-2 text-[8px] tracking-[2px]
          text-[#D5AC63]">

            {character.category.toUpperCase()}

          </span>

          {/* CHARACTER DETAILS */}

          <div className="absolute bottom-0 left-0
          z-10 w-full p-5">

            <span className="text-[8px]
            tracking-[2px] text-[#D5AC63]">

              {character.role}

            </span>

            <h3 className="mt-2 font-['Bebas_Neue']
            text-3xl leading-none text-white">

              {character.name}

            </h3>

            <div className="mt-4 flex items-center
            gap-2 text-[9px] tracking-wider
            text-[#C6A45C]">

              <span>EXPLORE CHARACTER</span>

              <ArrowUpRight size={17} />

            </div>

          </div>

        </div>

      </motion.article>

    </Link>

  );

};

export default CharacterCard;
