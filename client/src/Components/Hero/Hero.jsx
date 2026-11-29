import { motion } from "framer-motion";

// Components
import SocialMedia from "../SocialMedia";
import { ToolTip } from "../TootTip";
import AboutMe from "../AboutMe/AboutMe";
import { Bubble3D } from "../Shape3D";
import ScrollIndicator from "../ScrollIndicator";
import { SolarSystem } from "../SolarSystem";

// Store
import useAboutMeStore from "../../Store/UseAboutMeStore";

const textVariants = {
  initial: {
    x: -500,
    opacity: 0,
  },
  animate: {
    x: 0,
    opacity: 1,
    transition: {
      duration: 1,
    },
  },
};

const Hero = () => {
  const { isOpenAboutMe, openAboutMe, closeAboutMe } = useAboutMeStore();

  return (
    <section
      id="hero"
      className="w-screen h-screen bg-transparent flex flex-col sm:flex-row-reverse items-center gap-y-12 pt-menuHeight fixed top-0 z-10"
      style={{
        paddingLeft: `calc(var(--sidePadding) * 2)`,
        paddingRight: `calc(var(--sidePadding) * 2)`,
      }}
    >
      <AboutMe isOpenAboutMe={isOpenAboutMe} close={closeAboutMe} />

      {/* Image Container */}
      <motion.div
        variants={{
          initial: { opacity: 0 },
          animate: { opacity: 1 },
        }}
        initial="initial"
        animate="animate"
        transition={{
          delay: 1,
          duration: 0.5,
          ease: "easeIn",
        }}
        className="relative bg-transparent size-60 sm:size-64 md:size-80 lg:size-96 aspect-square"
      >
        <div className="absolute inset-0 -z-10 bg-transparent">
          <Bubble3D />
        </div>

        <ToolTip title={"Aslam"}>
          <img
            src="/Images/profile1.png"
            alt="Aslam — full stack web developer"
            loading="eager"
            className="size-full rounded-full object-cover"
          />
        </ToolTip>
      </motion.div>

      <div className="hidden md:block">
        <SolarSystem />
      </div>

      {/* Text */}
      <motion.div
        variants={textVariants}
        initial="initial"
        animate="animate"
        className="w-full text-white flex flex-col gap-y-2 sm:gap-y-2 md:gap-y-4"
      >
        <motion.p
          variants={textVariants}
          className="text-xl md:text-2xl lg:text-4xl xl:text-5xl font-merriweather"
        >
          Hi, I'm <span className="text-secondary">Aslam</span>
        </motion.p>

        <motion.h1
          variants={textVariants}
          className="text-2xl md:text-3xl lg:text-5xl xl:text-6xl font-merriweather font-semibold leading-tight"
        >
          Full Stack <span className="text-secondary">Developer</span>
        </motion.h1>

        <motion.p
          variants={textVariants}
          className="max-w-xl text-sm leading-6 text-white/65 sm:text-base md:text-lg md:leading-7"
        >
          I design and build fast, accessible web experiences that turn ideas into
          polished digital products.
        </motion.p>

        {/* Primary action with a quieter secondary action */}
        <motion.div
          variants={textVariants}
          className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-3"
        >
          <a
            href="#projects"
            className="hoverBtn inline-flex items-center justify-center rounded-md bg-secondary px-5 py-3 text-sm font-semibold text-primary transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:text-base"
          >
            View my work
            <span className="ml-2" aria-hidden="true">↗</span>
          </a>
          <button
            type="button"
            onClick={openAboutMe}
            className="text-sm font-medium text-white/65 transition-colors hover:text-white focus-visible:outline-none focus-visible:underline sm:text-base"
          >
            About me
          </button>
        </motion.div>

        <SocialMedia className="my-2 sm:invisible mt-10" />
      </motion.div>

      <motion.div
        variants={{
          initial: { opacity: 0, x: 100 },
          animate: { opacity: 1, x: 0 },
        }}
        initial="initial"
        animate="animate"
        transition={{
          delay: 1.5,
          type: "spring",
          stiffness: 100,
          damping: 8,
        }}
        className="invisible sm:visible sm:absolute sm:right-4 sm:top-1/2 sm:-translate-y-1/2"
      >
        <SocialMedia />
      </motion.div>

      <ScrollIndicator />
    </section>
  );
};

export default Hero;
