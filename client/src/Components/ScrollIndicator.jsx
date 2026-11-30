import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownIcon } from "lucide-react";

export default function ScrollIndicator() {
  const prefersReducedMotion = useReducedMotion();

  const handleScrollClick = () => {
    const rootStyles = getComputedStyle(document.documentElement);
    const menuHeightStr = rootStyles.getPropertyValue("--menuHeight").trim();
    const menuHeight = parseInt(menuHeightStr.replace("px", ""), 10) || 0;

    window.scrollTo({
      top: window.innerHeight - menuHeight,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <motion.button
      type="button"
      onClick={handleScrollClick}
      initial={prefersReducedMotion ? false : { y: 24, opacity: 0 }}
      animate={
        prefersReducedMotion
          ? { y: 0, opacity: 1 }
          : {
              y: [0, 0, -7, 0],
              opacity: 1,
            }
      }
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : {
              y: {
                duration: 2.8,
                delay: 1.4,
                times: [0, 0.68, 0.84, 1],
                repeat: Infinity,
                repeatDelay: 0.8,
                ease: "easeInOut",
              },
              opacity: {
                duration: 0.8,
                delay: 0.9,
                ease: [0.22, 1, 0.36, 1],
              },
            }
      }
      className="absolute right-1/2 translate-x-1/2 flex flex-col items-center justify-center rounded-md text-white/75 transition-colors duration-300 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-4 focus-visible:ring-offset-black"
      style={{ top: `calc(100svh - 36px)` }}
      aria-label="Scroll to the next section"
    >
      <span className="text-xs">Scroll</span>
      <ArrowDownIcon size={16} aria-hidden="true" />
    </motion.button>
  );
}
