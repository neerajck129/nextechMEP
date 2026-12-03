import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { revealUp } from "../animations/revealAnimations";
import { projects as defaultProjects } from "../data/projectsData";

gsap.registerPlugin(ScrollTrigger);

const ProjectCard = ({ project }) => (
  <Link
    to={`/projects/${project.slug}`}
    data-cursor-hover
    className="project-card group relative flex shrink-0 flex-col overflow-hidden rounded-sm noise-border border bg-white/[0.02]"
  >
    <div className="relative aspect-[4/5] w-full overflow-hidden sm:aspect-[16/10] lg:aspect-[4/5]">
      <div
        className="h-full w-full bg-cover bg-center transition-transform duration-700 ease-premium group-hover:scale-110"
        style={{
          backgroundImage: `linear-gradient(180deg, rgba(24,9,13,0.05) 40%, rgba(24,9,13,0.9)), url(${project.image})`,
        }}
      />
      <span className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-cream/95 text-obsidian opacity-0 transition-all duration-[400ms] group-hover:opacity-100 group-hover:rotate-0 rotate-45">
        <ArrowUpRight size={18} />
      </span>
      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-1 p-6">
        <span className="font-body text-fluid-xs uppercase tracking-wide2 text-mist">
          {project.number} — {project.category}
        </span>
        <h3 className="font-display text-fluid-lg font-medium uppercase leading-tight tracking-tightest2 text-cream">
          {project.title}
        </h3>
        <span className="font-body text-fluid-xs text-steel">
          {project.location} · {project.year}
        </span>
      </div>
    </div>
  </Link>
);

const Projects = ({ projects = defaultProjects }) => {
  const trackRef = useRef(null);

  const scopeRef = useScrollAnimation(({ scope }) => {
    revealUp(".projects-heading > *", { trigger: scope, stagger: 0.1 });

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const track = trackRef.current;
      if (!track) return undefined;

      const getScrollDistance = () => track.scrollWidth - window.innerWidth + 112;

      const st = ScrollTrigger.create({
        trigger: scope,
        start: "top top",
        end: () => `+=${getScrollDistance()}`,
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
        animation: gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: "none",
        }),
      });

      return () => st.kill();
    });

    mm.add("(max-width: 1023px)", () => {
      revealUp(".project-card", { trigger: scope, stagger: 0.12, y: 50 });
      return undefined;
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={scopeRef}
      id="projects"
      className="relative overflow-hidden bg-obsidian py-28 sm:py-32 lg:h-screen lg:overflow-hidden lg:py-0"
    >
      <div className="projects-heading mx-auto flex max-w-[1600px] flex-col justify-between gap-6 px-6 sm:flex-row sm:items-end sm:px-10 lg:px-14 lg:pt-20">
        <h2 className="font-display text-fluid-3xl font-semibold uppercase leading-[0.95] tracking-tightest2 text-cream">
          Selected
          <br />
          projects
        </h2>
        <Link
          to="/projects"
          data-cursor-hover
          className="group inline-flex w-fit items-center gap-2 font-body text-fluid-sm uppercase tracking-wide2 text-mist"
        >
          <span className="border-b border-maroon-light pb-1 transition-colors group-hover:text-cream">
            View all projects
          </span>
          <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
        </Link>
      </div>

      {/* Mobile: vertical stack */}
      <div className="mt-12 flex flex-col gap-6 px-6 sm:mt-14 sm:grid sm:grid-cols-2 sm:gap-8 sm:px-10 lg:hidden">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      {/* Desktop: pinned horizontal track */}
      <div
        ref={trackRef}
        className="mt-14 hidden gap-8 pl-14 pr-14 lg:flex lg:w-max"
      >
        {projects.map((project) => (
          <div key={project.id} className="w-[380px] xl:w-[420px]">
            <ProjectCard project={project} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
