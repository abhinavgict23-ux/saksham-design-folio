import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

import heroImage from "@/assets/hero-interior.jpg";
import portrait from "@/assets/saksham-portrait.jpg.asset.json";
import { Modal } from "@/components/Modal";
import { ProjectCard } from "@/components/ProjectCard";
import {
  certificates,
  education,
  experience,
  profile,
  projects,
  skills,
  softwareProficiency,
  type Certificate,
  type Project,
} from "@/data/portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Saksham Gupta — Interior Design Portfolio" },
      {
        name: "description",
        content:
          "Interior design portfolio of Saksham Gupta, featuring residential interiors, 3D visualization, space planning, project experience and certificates.",
      },
      { property: "og:title", content: "Saksham Gupta — Interior Design Portfolio" },
      {
        property: "og:description",
        content:
          "Selected interior design and 3D rendering projects, experience, certificates and contact details of Saksham Gupta.",
      },
    ],
  }),
  component: Index,
});

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Certificates", href: "#certificates" },
  { label: "Contact", href: "#contact" },
];

function Index() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [activeCertificate, setActiveCertificate] = useState<Certificate | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);
  const walkthroughVideoRef = useRef<HTMLVideoElement | null>(null);
  const imageCount = activeProject?.images.length ?? 0;
  const selectedImage =
    activeImageIndex === null ? undefined : activeProject?.images[activeImageIndex];

  useEffect(() => {
    if (activeImageIndex === null) return;

    const handleImageKeys = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        setActiveImageIndex(null);
      } else if (event.key === "ArrowRight" && imageCount > 0) {
        event.preventDefault();
        setActiveImageIndex((current) =>
          current === null ? null : (current + 1) % imageCount,
        );
      } else if (event.key === "ArrowLeft" && imageCount > 0) {
        event.preventDefault();
        setActiveImageIndex((current) =>
          current === null ? null : (current - 1 + imageCount) % imageCount,
        );
      }
    };

    document.addEventListener("keydown", handleImageKeys, true);
    return () => document.removeEventListener("keydown", handleImageKeys, true);
  }, [activeImageIndex, imageCount]);

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-4">
          <a href="#top" className="order-1 text-sm tracking-[0.28em] uppercase">
            Saksham Gupta
          </a>
          <nav className="order-3 flex w-full flex-wrap justify-center gap-x-5 gap-y-2 py-2 sm:gap-x-7 md:order-2 md:w-auto md:py-0">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-xs uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-foreground"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <a href={profile.cvUrl} download className="btn-solid order-2 !px-4 !py-2 md:order-3">
            Download CV
          </a>
        </div>
      </header>

      <main id="top">
        {/* HERO */}
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 lg:grid-cols-2 lg:gap-16 lg:py-24">
          <div>
            <p className="eyebrow">{profile.tagline}</p>
            <div className="mt-5 flex items-center gap-6">
              <img
                src={portrait.url}
                alt="Portrait of Saksham Gupta"
                width={480}
                height={480}
                className="h-24 w-24 shrink-0 rounded-full border border-border object-cover object-[50%_18%] sm:h-32 sm:w-32"
              />
              <h1 className="text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">
                SAKSHAM
                <br />
                GUPTA
              </h1>
            </div>

            <p className="mt-6 max-w-lg text-sm leading-relaxed text-muted-foreground">
              {profile.intro}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#projects" className="btn-solid">
                View Projects
              </a>
              <a href={profile.cvUrl} download className="btn-outline">
                Download CV
              </a>
            </div>
          </div>
          <img
            src={heroImage}
            alt="Warm minimal residential interior with oak furniture and natural light"
            width={1600}
            height={1104}
            fetchPriority="high"
            className="aspect-[4/3] w-full object-cover"
          />
        </section>

        {/* ABOUT */}
        <section id="about" className="border-t border-border">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-12 lg:py-28">
            <div className="lg:col-span-4">
              <p className="eyebrow">01 — Profile</p>
              <h2 className="mt-3 text-4xl">About Me</h2>
            </div>
            <div className="lg:col-span-8">
              <p className="max-w-2xl text-base leading-relaxed">
                Currently pursuing a Professional Diploma in Interior Designing at IVS School of
                Art and Design, Noida. A BBA background paired with practical, studio-based
                exposure to residential interiors and site coordination.
              </p>

              <h3 className="mt-8 text-xl">Skills</h3>
              <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {skills.map((s) => (
                  <li
                    key={s}
                    className="border-b border-border pb-3 text-sm text-muted-foreground"
                  >
                    {s}
                  </li>
                ))}
              </ul>

              <h3 className="mt-12 text-xl">Software Proficiency</h3>
              <ul className="mt-5 flex flex-wrap gap-3">
                {softwareProficiency.map((software) => (
                  <li
                    key={software}
                    className="border border-border bg-card px-4 py-2 text-sm"
                  >
                    {software}
                  </li>
                ))}
              </ul>

              <h3 className="mt-12 text-xl">Education</h3>
              <div className="mt-5 space-y-6">
                {education.map((e) => (
                  <div key={e.degree}>
                    <p className="text-base">{e.degree}</p>
                    <p className="text-sm text-muted-foreground">{e.school}</p>
                    <p className="eyebrow mt-1">{e.period}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* PAST EXPERIENCE */}
        <section id="experience" className="border-t border-border bg-secondary/40">
          <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 lg:grid-cols-12 lg:gap-16 lg:py-28">
            <div className="lg:col-span-4">
              <p className="eyebrow">02 — Experience</p>
              <h2 className="mt-3 text-4xl">Past Experience</h2>
            </div>
            <div className="border-t border-border pt-6 lg:col-span-8 lg:pt-0">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-6">
                <div>
                  <h3 className="text-2xl">{experience.role}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {experience.organization}
                  </p>
                </div>
                <p className="eyebrow">{experience.type}</p>
              </div>
              <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                {experience.description}
              </p>
              <h4 className="mt-8 text-lg">Key Areas of Exposure</h4>
              <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {experience.areas.map((area) => (
                  <li key={area} className="border-b border-border pb-3 text-sm text-muted-foreground">
                    {area}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="border-t border-border bg-secondary/40">
          <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
            <p className="eyebrow">03 — Work</p>
            <h2 className="mt-3 text-4xl sm:text-5xl">Selected Projects</h2>
            <div className="mt-14 space-y-20 lg:space-y-28">
              {projects.map((project, i) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={i}
                  onView={() => {
                    setActiveImageIndex(null);
                    setActiveProject(project);
                  }}
                />
              ))}
            </div>
          </div>
        </section>

        {/* CERTIFICATES */}
        <section id="certificates" className="border-t border-border">
          <div className="mx-auto max-w-6xl px-6 py-20 lg:py-28">
            <p className="eyebrow">04 — Credentials</p>
            <h2 className="mt-3 text-4xl">Certificates</h2>
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {certificates.map((c) => (
                <article key={c.id} className="border border-border bg-card">
                  <img
                    src={c.image}
                    alt={c.name}
                    loading="lazy"
                    width={1200}
                    height={900}
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <div className="p-6">
                    <h3 className="text-lg leading-snug">{c.name}</h3>
                    <p className="mt-1 text-xs text-muted-foreground">{c.issuer}</p>
                    <button
                      onClick={() => setActiveCertificate(c)}
                      className="btn-outline mt-5 w-full"
                    >
                      View Certificate
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="border-t border-border bg-secondary/40">
          <div className="mx-auto max-w-6xl px-6 py-20 text-center lg:py-28">
            <p className="eyebrow">05 — Contact</p>
            <h2 className="mt-3 text-4xl sm:text-5xl">Let's Connect</h2>
            <div className="mt-8 space-y-1 text-sm">
              <p>
                <span className="text-muted-foreground">Email: </span>
                <a href={`mailto:${profile.email}`} className="underline underline-offset-4">
                  {profile.email}
                </a>
              </p>
              <p>
                <span className="text-muted-foreground">Phone: </span>
                <a href={`tel:${profile.phone}`} className="underline underline-offset-4">
                  {profile.phone}
                </a>
              </p>
            </div>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <a href={`mailto:${profile.email}`} className="btn-solid">
                Email Me
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="btn-outline"
              >
                LinkedIn
              </a>
              <a href={profile.cvUrl} download className="btn-outline">
                Download CV
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-8 text-center text-xs text-muted-foreground">
          © 2026 Saksham Gupta — Interior Design Portfolio
        </div>
      </footer>

      {/* Project detail */}
      <Modal
        open={!!activeProject}
        onClose={() => {
          walkthroughVideoRef.current?.pause();
          setActiveImageIndex(null);
          setActiveProject(null);
        }}
        label={activeProject?.title ?? "Project"}
      >
        {activeProject && (
          <div>
            {activeProject.category && <p className="eyebrow">{activeProject.category}</p>}
            <h2 className="text-3xl">{activeProject.title}</h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              {activeProject.description}
            </p>
            {activeProject.links && (
              <div className="mt-6 flex flex-wrap gap-3">
                {activeProject.links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-outline"
                  >
                    {l.label}
                  </a>
                ))}
              </div>
            )}

            {activeProject.video && (
              <section className="mt-10">
                <h3 className="text-xl">3D Walkthrough</h3>
                <video
                  ref={walkthroughVideoRef}
                  src={activeProject.video.src}
                  poster={activeProject.video.poster}
                  controls
                  playsInline
                  preload="none"
                  aria-label="3D Walkthrough"
                  className="mt-4 w-full bg-secondary"
                />
              </section>
            )}

            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {activeProject.images.map((img, index) => (
                <figure key={img.caption}>
                  <button
                    type="button"
                    onClick={() => setActiveImageIndex(index)}
                    aria-label={`Enlarge image: ${img.caption}`}
                    className="block w-full overflow-hidden bg-secondary text-left"
                  >
                    <span className="block aspect-[16/10] w-full">
                      <img
                        src={img.src}
                        alt={img.caption}
                        loading="lazy"
                        width={1400}
                        height={875}
                        className="h-full w-full object-contain"
                      />
                    </span>
                  </button>
                  <figcaption className="eyebrow mt-3">{img.caption}</figcaption>
                </figure>
              ))}
            </div>

            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              {activeProject.highlights && (
                <div>
                  <h3 className="text-lg">Design Highlights</h3>
                  <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
                    {activeProject.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </div>
              )}
              {activeProject.materials && (
                <div>
                  <h3 className="text-lg">Materials &amp; Finishes</h3>
                  <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
                    {activeProject.materials.map((material) => (
                      <li key={material}>{material}</li>
                    ))}
                  </ul>
                </div>
              )}
              <div>
                <h3 className="text-lg">Software Used</h3>
                <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
                  {activeProject.software.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </Modal>

      {activeProject && selectedImage && activeImageIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Project image preview"
          className="fixed inset-0 z-[60] flex flex-col bg-foreground px-4 py-5 text-background sm:px-8 sm:py-7"
          onClick={(event) => event.stopPropagation()}
        >
          <div className="flex items-center justify-between gap-4">
            <p className="eyebrow text-background/70">
              {String(activeImageIndex + 1).padStart(2, "0")} / {String(imageCount).padStart(2, "0")}
            </p>
            <button
              type="button"
              onClick={() => setActiveImageIndex(null)}
              className="border border-background/50 px-4 py-2 text-xs uppercase tracking-[0.16em]"
            >
              Close preview
            </button>
          </div>
          <div className="flex min-h-0 flex-1 items-center justify-center gap-3 py-5 sm:gap-8">
            <button
              type="button"
              aria-label="Previous image"
              onClick={() =>
                setActiveImageIndex((current) =>
                  current === null || imageCount === 0
                    ? current
                    : (current - 1 + imageCount) % imageCount,
                )
              }
              className="shrink-0 px-2 py-4 text-3xl text-background/80 hover:text-background"
            >
              ‹
            </button>
            <img
              src={selectedImage.src}
              alt={selectedImage.caption}
              width={1920}
              height={1080}
              className="max-h-full min-w-0 flex-1 object-contain"
            />
            <button
              type="button"
              aria-label="Next image"
              onClick={() =>
                setActiveImageIndex((current) =>
                  current === null || imageCount === 0 ? current : (current + 1) % imageCount,
                )
              }
              className="shrink-0 px-2 py-4 text-3xl text-background/80 hover:text-background"
            >
              ›
            </button>
          </div>
          <p aria-live="polite" className="text-center text-sm text-background/80">
            {selectedImage.caption}
          </p>
        </div>
      )}

      {/* Certificate viewer */}
      <Modal
        open={!!activeCertificate}
        onClose={() => setActiveCertificate(null)}
        label={activeCertificate?.name ?? "Certificate"}
      >
        {activeCertificate && (
          <div>
            <img
              src={activeCertificate.image}
              alt={activeCertificate.name}
              loading="lazy"
              width={1200}
              height={900}
              className="w-full object-contain"
            />
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-xl">{activeCertificate.name}</h2>
                <p className="text-xs text-muted-foreground">{activeCertificate.issuer}</p>
              </div>
              <a
                href={activeCertificate.file}
                target="_blank"
                rel="noreferrer"
                className="btn-outline"
              >
                Open Full Size
              </a>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
