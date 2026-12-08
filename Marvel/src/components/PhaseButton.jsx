import {motion} from 'motion/react'


const PhaseButton = ({ phase, active, onClick }) => {
  return (
   <motion.button
   onClick={onClick}
   whileHover={{
    y:-5
   }}
   whileTap={{
    scale : 0.96
   }}
   style={{
    "--phase-color": phase.color,
   }}
   
   className={`
        relative min-w-0 cursor-pointer border bg-[#111319]
        px-[14px] py-[22px] text-left text-white
        transition-all duration-300 ease-in-out
        hover:border-[var(--phase-color)]
        max-[600px]:px-3 max-[600px]:py-4
        ${
          active
            ? "border-[var(--phase-color)] bg-[#171A20] shadow-[inset_0_-3px_var(--phase-color)]"
            : "border-[#282B35]"
        }
      `}>

        <span className="mb-[18px] block font-['Orbitron'] text-[10px] text-[var(--phase-color)]">
        0{phase.id}
      </span>

      <span className="block font-['Bebas_Neue'] text-[clamp(17px,2vw,26px)] max-[600px]:text-[22px]">
        {phase.title}
      </span>

      <span className="mt-2 block text-[10px] text-[#777]">
        {phase.years}
      </span>

      <span
        className={`
          mt-4 block h-[2px] bg-[var(--phase-color)]
          transition-all duration-300
          ${active ? "w-full" : "w-0"}
        `}
      />

   </motion.button>
  )
}

export default PhaseButton
