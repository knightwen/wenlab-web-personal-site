"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import {
  topics,
  projects,
  roles,
  honours,
  skills,
  email,
  github,
  type Locale,
} from "@/content/catalog";
import { InspectionSketch } from "./InspectionSketch";

import {
  detailPath,
  landingPath,
  type Presentation,
  type SectionId,
} from "@/content/types";
const navigation = [
  ["home", "首页", "Home"],
  ["work", "工程与计算", "Work"],
  ["about", "个人经历", "Experience"],
  ["publications", "学术成果", "Publications"],
  ["resume", "专业技能", "Skills"],
  ["contact", "联系我", "Contact"],
] as const;

function Header({
  en,
  profile,
  sections,
}: {
  en: boolean;
  profile?: string;
  sections: SectionId[];
}) {
  const nav = [navigation[0], ...sections.flatMap((key) =>
    navigation.filter(([id]) => id === key),
  )];
  const [active, setActive] = useState<string>("home");
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("main > section[id]"),
    );
    const update = () => {
      const bottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 3;
      const current = sections
        .filter((el) => el.getBoundingClientRect().top <= 125)
        .at(-1);
      setActive(
        bottom ? (sections.at(-1)?.id ?? "home") : (current?.id ?? "home"),
      );
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", key);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return (
    <header className="site-header">
      <div className="shell nav-row">
        <a className="brand" href="#home" onClick={() => setOpen(false)}>
          <Image
            src="/brand/wenlab-icon-small.svg"
            width={28}
            height={28}
            alt=""
          />
          {en ? "Wen Zhou" : "周文"}
        </a>
        <nav
          id="main-nav"
          className={open ? "open" : ""}
          aria-label={en ? "Main" : "主导航"}
        >
          {nav.map(([id, zh, eng]) => (
            <a
              key={id}
              href={"#" + id}
              onClick={() => setOpen(false)}
              aria-current={id === active ? "location" : undefined}
            >
              {en ? eng : zh}
            </a>
          ))}
        </nav>
        <div className="locale-switch">
          {(["zh", "en"] as const).map((locale) => (
            <a
              key={locale}
              lang={locale}
              onClick={() => {
                document.cookie =
                  "portfolio_locale=" +
                  locale +
                  "; Path=/; Max-Age=31536000; SameSite=Lax";
              }}
              aria-current={en === (locale === "en") ? "page" : undefined}
              href={
                landingPath(locale, profile) +
                (active === "home" ? "" : "#" + active)
              }
            >
              {locale === "en" ? "EN" : "中文"}
            </a>
          ))}
          <button
            className="menu"
            type="button"
            onClick={() => setOpen(!open)}
            aria-controls="main-nav"
            aria-expanded={open}
            aria-label={en ? "Menu" : "导航菜单"}
          >
            {open ? "×" : "☰"}
          </button>
        </div>
      </div>
    </header>
  );
}

function Contact({ en, home }: { en: boolean; home: Presentation["home"] }) {
  const [status, setStatus] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(
        home.contactUrl?.replace(/^mailto:/, "") || email,
      );
      setStatus(en ? "Copied" : "已复制");
    } catch {
      setStatus(email);
    }
  }
  return (
    <section
      id="contact"
      className="contact-section"
      aria-labelledby="contact-title"
    >
      <div className="shell contact-inner">
        <h2 id="contact-title">{home.contactTitle}</h2>
        <p>
          {en
            ? "I’m always happy to exchange ideas about structural engineering, scientific computing and engineering software development."
            : "如果你对结构工程、科学计算或工程软件开发感兴趣，欢迎与我交流。"}
        </p>
        <div className="mail-actions">
          <a
            className="button button-primary"
            href={home.contactUrl || "mailto:" + email}
          >
            <svg
              width="19"
              height="19"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <rect x="2" y="4" width="20" height="16" rx="3" />
              <path d="m3 6 9 7 9-7" />
            </svg>
            {en ? "Get in touch" : "发送邮件"}
          </a>
          <button
            className="button button-secondary"
            onClick={copy}
            type="button"
            aria-live="polite"
          >
            {status || (en ? "Copy email" : "复制邮箱")}
          </button>
        </div>
        <a
          className="social"
          href={github}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image src="/portfolio/Github.svg" width={18} height={18} alt="" />
          GitHub ↗
        </a>
        <small>Perth, Western Australia</small>
      </div>
    </section>
  );
}

export function Portfolio({
  locale: initialLocale,
  profile,
  data,
}: {
  locale: Locale;
  profile?: string;
  data: Presentation;
}) {
  const { home, sections } = data;
  const en = initialLocale === "en",
    l = en ? 1 : 0;
  useEffect(() => {
    document.documentElement.lang = en ? "en" : "zh-CN";
  }, [en]);
  return (
    <main id="home" lang={en ? "en" : "zh-CN"}>
      <Header en={en} profile={profile} sections={sections} />
      {sections.map((section) => {
        switch (section) {
          case "hero":
            return (
              <section key={section} className="hero shell">
                <p className="identity">
                  <strong>{en ? "Wen Zhou" : "周文"}</strong> ·{" "}
                  {sections.includes("credentials") ? (en ? "Perth, Western Australia" : "西澳大利亚 · 珀斯") : en
                    ? "PhD in Civil Engineering, Curtin University"
                    : "科廷大学土木工程博士"}
                </p>
                <h1>
                  {home.headline.split(" · ").map((topic, i) => (
                    <span key={topic}>
                      {i > 0 && <b> · </b>}
                      {topic}
                    </span>
                  ))}
                </h1>
                <p className="bio">{home.intro}</p>
                <div className="hero-actions">
                  {sections.includes("work") && (
                    <a className="button button-primary" href="#work">
                      {en ? "Explore my work" : "探索我的工作"} <span>↘</span>
                    </a>
                  )}
                  {sections.includes("about") && (
                    <a className="button button-secondary" href="#about">
                      {en ? "About me" : "了解我的经历"} <span>→</span>
                    </a>
                  )}
                </div>
              </section>
            );

          case "credentials":
            return (
              <dl key={section} className="shell credentials" aria-label={en ? "Professional background" : "专业背景"}>
                <div>
                  <dt>{en ? "Engineering" : "工程实践"}</dt>
                  <dd>{en ? "Graduate Structural Engineer" : "结构工程师"}<span>WML</span></dd>
                </div>
                <div>
                  <dt>{en ? "Research" : "科研工作"}</dt>
                  <dd>{en ? "Research Assistant" : "研究助理"}<span>{en ? "Curtin University" : "科廷大学"}</span></dd>
                </div>
                <div>
                  <dt>{en ? "Education" : "教育背景"}</dt>
                  <dd>{en ? "PhD in Civil Engineering" : "土木工程博士"}<span>{en ? "Curtin University" : "科廷大学"}</span></dd>
                </div>
              </dl>
            );

          case "work":
            return (
              <section key={section} className="section shell" id="work">
                <h2>{home.workTitle}</h2>
                <div className="project-grid">
                  {data.projects.map((item, i) => {
                    const p = {
                      slug: item.id,
                      cover: projects.find((p) => p.slug === item.id)?.cover,
                      tags: item.tags,
                    };
                    const href =
                      item.href ||
                      (item.caseText || item.models?.length
                        ? detailPath(initialLocale, item.id, profile)
                        : undefined);
                    return (
                      <article key={p.slug} className="project-card">
                        <div className={"visual " + p.cover} aria-hidden="true">
                          {item.cover ? (
                            <Image
                              src={item.cover}
                              alt=""
                              width={1100}
                              height={520}
                            />
                          ) : !p.cover ? (
                            <span>{item.type}</span>
                          ) : p.cover === "fieldnotes" ? (
                            <InspectionSketch labelled />
                          ) : (
                            <>
                              {p.cover === "ledger" && (
                                <Image
                                  src="/portfolio/finder.webp"
                                  alt=""
                                  width={1440}
                                  height={920}
                                  unoptimized
                                  loading="lazy"
                                />
                              )}
                              <Image
                                alt=""
                                width={1100}
                                height={520}
                                src={
                                  "/portfolio/" +
                                  p.cover +
                                  (p.cover === "wenlab" && en ? "-en" : "") +
                                  ".webp"
                                }
                                unoptimized
                                loading={i < 2 ? "eager" : "lazy"}
                              />
                            </>
                          )}
                          {p.cover === "fea" && (
                            <small>
                              {en ? "Concept illustration" : "仿真示意"}
                            </small>
                          )}
                        </div>
                        <div className="project-body">
                          <h3>
                            {href ? (
                              <a href={href}>{item.title}</a>
                            ) : (
                              item.title
                            )}
                          </h3>
                          <p>{item.description}</p>
                          <div className="project-footer">
                            <div className="tags">
                              {p.tags.map((t) => (
                                <span key={t}>
                                  {t === "实验中" && en ? "Experimental" : t}
                                </span>
                              ))}
                            </div>
                            <span>
                              {item.action ||
                                (p.slug === "ai"
                                  ? en
                                    ? "Explore"
                                    : "了解探索方向"
                                  : p.slug === "management"
                                    ? en
                                      ? "Browse software"
                                      : "浏览软件"
                                    : en
                                      ? "View case"
                                      : "查看案例")}{" "}
                              →
                            </span>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            );

          case "about":
            return (
              <section key={section} className="section shell" id="about">
                <h2>{home.aboutTitle}</h2>
                <p className="history-lead">
                  {en
                    ? "My field experience spans bridge construction monitoring and industrial structures. In Australia, I have worked on mining projects involving steelwork, warehouses and wash pads."
                    : "我的工程经历从桥梁施工监测延伸到工业结构。在澳大利亚，我参与了矿业项目，涉及钢结构、仓库和冲洗平台。"}
                </p>
                <div className="history">
                  <div>
                    <h3>{en ? "Engineering & research" : "工作与研究经历"}</h3>
                    <ol className="timeline">
                      {home.journey.map(([date, role, description], index) => {
                        const r =
                          roles.find((r) => date.startsWith(r.date)) ??
                          roles[index];
                        return (
                          <li key={role}>
                            <small>{date}</small>
                            <h4>{role}</h4>
                            <div className="org">
                              {roles.find((r) => date.startsWith(r.date))?.org}
                            </div>
                            {description
                              .split("\n")
                              .filter(Boolean)
                              .map((p) => (
                                <p key={p}>{p}</p>
                              ))}
                            {r && date.startsWith(r.date) && "metrics" in r && (
                              <dl>
                                {r.metrics.map((m) => (
                                  <div key={m[0]}>
                                    <dt>{m[l + 1]}</dt>
                                    <dd>{m[0]}</dd>
                                  </div>
                                ))}
                              </dl>
                            )}
                          </li>
                        );
                      })}
                    </ol>
                    <a
                      href={home.resumeUrl}
                      className="button button-secondary"
                      download
                    >
                      {en ? "Download CV" : "下载英文简历"} ↓ PDF
                    </a>
                  </div>
                  <div className="education">
                    <h3>{en ? "Education" : "教育背景"}</h3>
                    {home.education.map((e) => (
                      <div className="degree" key={e[0]}>
                        <small>{e[0]}</small>
                        <h4>{e[1]}</h4>
                        <p>{e[2]}</p>
                      </div>
                    ))}
                    <h3>{en ? "Honours & awards" : "荣誉与奖励"}</h3>
                    <ul>
                      {honours.map((h) => (
                        <li key={h[1]}>
                          <small>{h[0]}</small>
                          {h[l + 1]}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>
            );
          case "publications":
            return (
              <section
                key={section}
                className="section shell"
                id="publications"
              >
                <h2>{en ? "Publications" : "学术成果"}</h2>
                <div className="research">
                  <article>
                    <small>
                      {en
                        ? "Doctoral research · Curtin University"
                        : "博士研究 · 科廷大学"}
                    </small>
                    <h3>
                      {en
                        ? "Seismic vibration control in high-rise buildings"
                        : "高层建筑地震振动控制"}
                    </h3>
                    <p>
                      {en
                        ? "My research examines how local resonators in a building’s basement can reduce vibration during earthquakes."
                        : "研究如何利用地下结构中的局部共振装置，减小高层建筑在地震作用下的振动。"}
                    </p>
                  </article>
                  <article>
                    <small>
                      {en
                        ? "Master’s research · Southwest Jiaotong University"
                        : "硕士研究 · 西南交通大学"}
                    </small>
                    <h3>
                      {en
                        ? "Seismic performance of a steel truss arch during construction"
                        : "钢桁拱桥施工阶段抗震性能"}
                    </h3>
                    <p>
                      {en
                        ? "My thesis examined the seismic behaviour of a long-span arch bridge as its structural system changed during construction."
                        : "以大跨度钢桁拱桥为研究对象，分析施工过程中结构体系变化对桥梁抗震性能的影响。"}
                    </p>
                  </article>
                </div>
                <a
                  className="inline-link"
                  href={
                    "mailto:" +
                    email +
                    "?subject=" +
                    encodeURIComponent(
                      en ? "Research publications" : "论文交流",
                    )
                  }
                >
                  {en ? "Enquire about publications" : "邮件交流论文"} ↗
                </a>
              </section>
            );

          case "resume":
            return (
              <section key={section} className="section shell" id="resume">
                <h2>{home.resumeTitle}</h2>
                {skills.map((s, i) => (
                  <div className="skill-row" key={s.methods[0]}>
                    <h3>
                      <small>0{i + 1}</small>
                      {topics[i][l]}
                    </h3>
                    <div>
                      <p>{s.methods[l]}</p>
                      <ul>
                        {s.tools.map(([name, icon]) => (
                          <li key={name}>
                            {icon && (
                              <Image
                                src={"/portfolio/" + icon + ".svg"}
                                alt=""
                                width={19}
                                height={19}
                              />
                            )}{" "}
                            {name}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </section>
            );
          case "contact":
            return <Contact key={section} en={en} home={home} />;
          default:
            return null;
        }
      })}
      <footer className="shell">
        <span>© 2026 Wen Zhou</span>
        <a href="#home">{en ? "Back to top" : "返回顶部"} ↑</a>
      </footer>
    </main>
  );
}
