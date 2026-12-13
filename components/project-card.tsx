import Image from "next/image";
import { detailPath, type Locale, type Project } from "@/content/types";

export function ProjectCard({ project, locale, profile }: { project: Project; locale: Locale; profile?: string }) {
  const visual = { field: 1, wave: 2, map: 3, wire: 4, plain: 0 }[project.visual];
  const href = project.href ?? ((project.caseText || project.models?.length)
    ? detailPath(locale, project.id, profile)
    : undefined);
  const action = project.action || (locale === "zh" ? "查看案例" : "View case study");

  return (
    <article className={`project-card ${project.kind ?? "code"}`}>
      <div className={`project-visual visual-${visual}`} aria-hidden="true">
        {project.cover ? (
          <Image className="project-cover" src={project.cover} alt="" fill sizes="(max-width: 650px) 100vw, 560px" />
        ) : (
          <>
            <div className="visual-grid" />
            {project.visual === "field" && <><div className="field field-a" /><div className="field field-b" /><div className="field field-c" /></>}
            {project.visual === "wave" && <div className="wave"><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>}
            {project.visual === "map" && <><div className="map-ring ring-a" /><div className="map-ring ring-b" /><div className="map-pin pin-a" /><div className="map-pin pin-b" /><div className="search-bar">Search project intelligence</div></>}
            {project.visual === "wire" && <div className="wire-object"><i /><i /><i /><i /><i /><i /></div>}
          </>
        )}
        {project.visualLabel && <span className="visual-label">{project.visualLabel}</span>}
      </div>
      <div className="project-body">
        <div className="project-meta"><span>{project.type}</span></div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="project-footer">
          <div className="tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
          {href ? <a href={href} target={project.href ? "_blank" : undefined}
            rel={project.href ? "noreferrer" : undefined}>{action} {project.href ? "↗" : "→"}</a>
            : project.action && <span className="project-status">{project.action}</span>}
        </div>
      </div>
    </article>
  );
}
