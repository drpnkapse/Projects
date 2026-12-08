import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Link } from 'react-router-dom'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { motion } from 'motion/react'



gsap.registerPlugin(ScrollTrigger)

const Hero = () => {


    const heroRef = useRef(null)

    useEffect(()=>{
        const ctx = gsap.context(()=>{
            const tl =gsap.timeline()

            tl.from(".hero-tag",{
                y:30,
                opacity:0,
                duration:0.8,
            })
            .from(".hero-title",{
                y:100,
                opacity:0,
                duration:1,
                ease:"power4.out"
            },
        "-=0.3"
            )
            .from(".hero-description",{
                y:30,
                opacity:0,
                duration:0.7,
            },
        "-=0.4"
            )
            .from(".hero-buttons",{
                y:20,
                opacity:0,
                duration:0.7,
            },
        "-=0.3"
            )

            gsap.to(".hero-background", {
        scale: 1.15,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(".hero-content", {
        y: -100,
        opacity: 0.2,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, heroRef);

    return () => ctx.revert();
    },[])

  return (
    <section
    ref={heroRef}
    className='relative flex min-h-svh items-center 
    overflow-hidden px-[10%] pt-[120px] pb-[100px]
    max-md:min-h-[90svh] max-md:px-[7%]'
    >
       {/* Background Images */}
<div className="hero-background absolute inset-0 overflow-hidden will-change-transform">

  {/* First Background Image */}
  <div
    className="absolute z-[1] inset-0 scale-[1] bg-cover
    [background-image:url('/images/hero/doom-hero2.jpg')]
    max-md:[background-position:40%_center]"
  />

  {/* Second Background Image */}
  <div
    className="absolute inset-0 z-0 scale-[1.02] bg-cover bg-center opacity-50 mix-blend-screen bg-[#004028]"
  />

</div>
      {/* Overlay */}
      <div className="absolute inset-0 
      bg-[linear-gradient(90deg,rgba(7,8,12,0.95)_0%,rgba(7,8,12,0.7)_45%,rgba(7,8,12,0.1)_100%)
      ,linear-gradient(0deg,#07080C_0%,transparent_35%)] max-md:bg-[linear-gradient(90deg,rgba(7,8,12,0.88),
      rgba(7,8,12,0.35)),linear-gradient(0deg,#07080C,transparent_70%)]" />

      {/* Content */}
      <div className='hero-content relative z-[2] 
      max-w-[750px]'>
        <motion.span
        initial={{opacity:0}}
        animate={{opacity:1}}
        className="hero-tag mb-[25px] block
        font-['Orbitron'] text-[11px] tracking-[4px] text-[#D5AC63]"
        >
            THE MULTIVERSE SAGA / 2026
        </motion.span>

        <h1 className="hero-title font-['Bebas-Neue']
        text-[clamp(75px,11vw,150px)] leading-[0.85] tracking-[1px]
        max-md:text-[clamp(75px,16vw,110px)]">
            THE <br />END
            IS <span className='text-[#A71925]'>COMING.</span>
        </h1>



        <p className='hero-description mt-[30px]
        max-w-[400px] text-[15px] leading-[1.8] text-[#B8B8B8]
        max-md:text-[13px]'>
            One universe. Infinite possibilities.
            One final battle awaits.
        </p>

        <div className='hero-buttons mt-[35px] flex 
        flex-wrap gap-[15px]'>
            <Link 
             to='/universe'
             className="inline-flex items-center justify-center
             gap-[15px] bg-[#A71925] px-6 py-4 text-[11px] font-bold
             tracking-[1px] text-white transition-all duration-300
             hover:bg-[#D5AC63] hover:text-[#07080C]"
            >
              EXPLORE UNIVERSE
              <ArrowUpRight size={18}/>
            </Link>

            <Link
                to="/doomsday"
                className='inline-flex items-center justify-center
             gap-[15px] border border-[#777] px-6 py-4 text-[11px] font-bold
             tracking-[1px] transition-all duration-300
             hover:bg-[#D5AC63] hover:text-[#D5AC63]'>
                DISCOVER DOOMSDAY
             </Link>

        </div>
      </div>

      {/* Bottom */}
      <div className='absolute right-[7%] bottom-[35px] 
      left-[7%] z-[2] flex justify-between text-[10px]
      tracking-[2px] text-[#888] max-md:text-[8px]'>

        <span>EARTH-616 / BEYOND REALITY</span>

        <span className=" flex items-center gap-[10px]">
            SCROLL TO EXPLORE
            <ArrowDown size={16}/>
        </span> 
      </div>

    </section>
  )
}

export default Hero
