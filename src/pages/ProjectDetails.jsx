import { useEffect } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { revealImage, revealUp } from "../animations/revealAnimations";
import { revealHeadingLines, revealFadeUp } from "../animations/textAnimations";
import { getProjectBySlug, getNextProject } from "../data/projectsData";
import { siteData } from "../data/siteData";
import CTA from "../components/CTA";

const MetaItem = ({ label, value }) => (
  <div className="project-meta flex flex-col gap-1 border-t border-white/10 pt-4">
    <span className="font-body text-fluid-xs uppercase tracking-wide2 text-steel">{label}</span>
    <span className="font-body text-fluid-base text-cream">{value}</span>
  </div>
);

const ProjectDetails = () => {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);
  const nextProject = project ? getNextProject(slug) : null;

  useEffect(() => {
    if (project) {
      document.title = `${project.title} — ${siteData.companyName}`;
    }
  }, [project]);

  const scopeRef = useScrollAnimation(({ scope }) => {
    if (!project) return;
    revealImage(".project-hero-image", { trigger: scope, duration: 1.6 });
    revealHeadingLines(Array.from(scope.querySelectorAll(".project-title-line")), {
      trigger: scope,
      delay: 0.2,
    });
    revealFadeUp(".project-meta", { trigger: scope, delay: 0.1 });
    revealUp(".project-gallery-item", { trigger: ".project-gallery", stagger: 0.15, y: 60 });
  }, [slug]);

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  return (
    <article ref={scopeRef}>
      <section className="relative flex min-h-[85vh] flex-col justify-end overflow-hidden bg-obsidian px-6 pb-14 pt-32 sm:px-10 sm:pt-40 lg:px-14">
        <div
          className="project-hero-image absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(180deg, rgba(24,9,13,0.2) 30%, rgba(24,9,13,0.95)), url(${project.image})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
          role="img"
          aria-label={`${project.title} — hero image`}
        />

        <div className="relative z-2">
          <Link
            to="/projects"
            data-cursor-hover
            className="mb-8 inline-flex items-center gap-2 font-body text-fluid-xs uppercase tracking-wide2 text-mist hover:text-cream"
          >
            <ArrowLeft size={14} /> All projects
          </Link>

          <span className="mb-4 block font-body text-fluid-xs uppercase tracking-wide2 text-maroon-light">
            {project.number} — {project.category}
          </span>

          <h1 className="font-display font-semibold uppercase leading-[0.92] tracking-tightest2 text-fluid-4xl text-cream">
            {project.title.split(" ").map((word) => (
              <span key={word} className="line-mask">
                <span className="project-title-line block">{word}</span>
              </span>
            ))}
          </h1>
        </div>
      </section>

      <section className="bg-charcoal px-6 py-16 sm:px-10 sm:py-20 lg:px-14">
        <div className="mx-auto grid max-w-[1600px] gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-24">
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-2 lg:grid-cols-2">
            <MetaItem label="Location" value={project.location} />
            <MetaItem label="Year" value={project.year} />
            <MetaItem label="Area" value={project.area} />
            <MetaItem label="Status" value={project.status} />
            <MetaItem label="Client" value={project.client} />
            <MetaItem label="Architect" value={project.architect} />
          </div>

          <div>
            <p className="project-meta mb-8 font-body text-fluid-base text-mist">
              {project.description}
            </p>
            <p className="project-meta mb-4 font-body text-fluid-xs uppercase tracking-wide2 text-steel">
              MEP scope
            </p>
            <ul className="project-meta flex flex-wrap gap-3">
              {project.services.map((service) => (
                <li
                  key={service}
                  className="rounded-full border border-white/15 px-4 py-2 font-body text-fluid-xs uppercase tracking-wide2 text-mist"
                >
                  {service}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="project-gallery mx-auto mt-16 grid max-w-[1600px] gap-6 sm:grid-cols-2 lg:mt-24 lg:gap-8">
          {project.gallery.map((image, i) => (
            <div
              key={image}
              className={`project-gallery-item overflow-hidden rounded-sm ${
                i === 0 ? "sm:col-span-2 aspect-[16/9]" : "aspect-[4/3]"
              }`}
            >
              <div
                className="h-full w-full bg-cover bg-center"
                style={{
                  backgroundImage: `linear-gradient(160deg, rgba(74,16,27,0.25), rgba(21,21,21,0.55)), url(${image})`,
                }}
                role="img"
                aria-label={`${project.title} — gallery image ${i + 1}`}
              />
            </div>
          ))}
        </div>
      </section>

      {nextProject && (
        <Link
          to={`/projects/${nextProject.slug}`}
          data-cursor-hover
          className="group relative flex min-h-[45vh] flex-col items-center justify-center overflow-hidden bg-obsidian px-6 text-center"
        >
          <div
            className="absolute inset-0 opacity-30 transition-opacity duration-500 group-hover:opacity-50"
            style={{
              backgroundImage: `linear-gradient(180deg, rgba(24,9,13,0.6), rgba(24,9,13,0.95)), url(${nextProject.image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
          <div className="relative z-2">
            <p className="mb-4 font-body text-fluid-xs uppercase tracking-wide3 text-mist">
              Next project
            </p>
            <h2 className="flex items-center justify-center gap-4 font-display text-fluid-2xl font-semibold uppercase tracking-tightest2 text-cream">
              {nextProject.title}
              <ArrowUpRight
                size={32}
                className="transition-transform duration-300 group-hover:translate-x-2 group-hover:-translate-y-2"
              />
            </h2>
          </div>
        </Link>
      )}

      <CTA />
    </article>
  );
};

export default ProjectDetails;
