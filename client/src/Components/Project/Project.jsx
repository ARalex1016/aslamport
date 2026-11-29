import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";

import projectsObj from "../../data/projects.json";

const Project = () => {
  const projectsRef = useRef(projectsObj.projects.map(() => React.createRef()));

  return (
    <section id="projects" className="w-full py-16">
      <div className="mb-10 text-center">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.32em] text-secondary">
          Selected work
        </p>
        <h2 className="text-3xl font-semibold text-white sm:text-4xl">
          Featured Projects
        </h2>
      </div>

      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {projectsObj.projects.map((project, index) => {
          const ref = projectsRef.current[index];
          const isInView = useInView(ref, { once: true, amount: 0.15 });

          return (
            <motion.article
              ref={ref}
              key={project.title}
              variants={{
                initial: { y: 50, opacity: 0 },
                animate: { y: 0, opacity: 1 },
              }}
              initial="initial"
              animate={isInView ? "animate" : "initial"}
              transition={{
                duration: 0.65,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative flex min-h-[440px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#151515]/90 shadow-[0_18px_60px_rgba(0,0,0,0.35)] transition-all duration-500 hover:-translate-y-2 hover:border-secondary/50 hover:shadow-[0_22px_70px_rgba(0,188,251,0.12)]"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-white/5">
                <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#151515] via-transparent to-transparent opacity-70" />
                <img
                  src={project.thumbnail}
                  alt={`${project.title} project preview`}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />
                <span className="absolute right-4 top-4 z-20 flex items-center gap-1 rounded-full border border-white/10 bg-black/60 px-3 py-1 text-[11px] font-medium text-white/80 backdrop-blur-md">
                  <ExternalLink size={12} aria-hidden="true" />
                  Live project
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="mb-3 text-xl font-semibold text-white transition-colors duration-300 group-hover:text-secondary">
                  {project.title}
                </h3>

                <p className="mb-5 line-clamp-3 text-sm leading-6 text-white/55">
                  {project.summary}
                </p>

                <div className="mb-6 flex flex-wrap gap-2">
                  {project.technologies.slice(0, 5).map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full border border-secondary/15 bg-secondary/10 px-3 py-1 text-[11px] font-medium text-secondary"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${project.title} live demo`}
                  className="mt-auto flex w-full items-center justify-center gap-2 rounded-xl border border-secondary/40 bg-secondary/10 px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:border-secondary hover:bg-secondary hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-[#151515]"
                >
                  View live project
                  <ArrowUpRight
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
};

export default Project;
