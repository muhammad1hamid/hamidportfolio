"use client";

import { useState } from "react";
import { ResponsiveImage } from "@/components/seo/ResponsiveImage";
import styles from "./LogoStrip.module.css";

type Brand = {
  name: string;
  icon: string;
  href?: string;
  handle?: string;
};

const clients: Brand[] = [
  {
    name: "Abdullah Abbasi",
    icon: "abdullah-abbasi.jpg",
    handle: "@abdullah.sajidabbasi",
    href: "https://www.instagram.com/abdullah.sajidabbasi/",
  },
  {
    name: "Editing Julian",
    icon: "editing-julian.webp",
    handle: "editingjulian.com",
    href: "https://www.editingjulian.com/",
  },
  {
    name: "Usman Qadir",
    icon: "usman-qadir.jpg",
    handle: "@usmanlegacy_",
    href: "https://www.instagram.com/usmanlegacy_/",
  },
  {
    name: "Crea8iv Media",
    icon: "crea8iv-media.webp",
    handle: "crea8ivmedia.com",
    href: "https://crea8ivmedia.com/",
  },
  {
    name: "Junaid",
    icon: "easy-2edit.jpg",
    handle: "@easy.2edit",
    href: "https://www.instagram.com/easy.2edit/",
  },
];

// The Bubble icon comes from bubble.io, Make from Simple Icons and the
// remaining technology marks from SVGL. Keep the files local to the site.
const technologies: Brand[] = [
  { name: "Next.js", icon: "nextjs.svg" },
  { name: "TypeScript", icon: "typescript.svg" },
  { name: "n8n", icon: "n8n.svg" },
  { name: "Make.com", icon: "make.svg" },
  { name: "Bubble", icon: "bubble.webp" },
  { name: "Claude Code", icon: "claude-code.svg" },
  { name: "GitHub", icon: "github.svg" },
  { name: "Vercel", icon: "vercel.svg" },
  { name: "Codex", icon: "codex.svg" },
  { name: "ChatGPT", icon: "openai.svg" },
  { name: "Google Antigravity", icon: "antigravity.svg" },
  { name: "VS Code", icon: "vscode.svg" },
  { name: "React", icon: "react.svg" },
  { name: "Tailwind CSS", icon: "tailwindcss.svg" },
  { name: "Node.js", icon: "nodejs.svg" },
  { name: "Three.js", icon: "threejs.svg" },
];

function BrandMark({ brand }: { brand: Brand }) {
  return (
    <>
      <ResponsiveImage
        src={`/images/home-logos/${brand.icon}`}
        alt=""
        aria-hidden="true"
        width={34}
        height={34}
        className={styles.icon}
      />
      <span>
        {brand.name}
        {brand.handle && <span className="sr-only"> ({brand.handle})</span>}
      </span>
    </>
  );
}

export function LogoStrip({ kind }: { kind: "clients" | "technologies" }) {
  const [paused, setPaused] = useState(false);
  const isClients = kind === "clients";
  const brands = isClients ? clients : technologies;
  const title = `${kind}-title`;

  return (
    <section
      id={kind}
      data-reveal
      aria-labelledby={title}
      className={`wrap ${styles.strip} ${styles[kind]}`}
    >
      <div className={styles.heading}>
        <h2 id={title}>
          {isClients ? (
            <>
              Clients I’ve <em>worked with.</em>
            </>
          ) : (
            <>
              Tools &amp; <em>technologies.</em>
            </>
          )}
        </h2>
        <button
          className={styles.toggle}
          type="button"
          aria-label={`${paused ? "Play" : "Pause"} ${isClients ? "client" : "technology"} slider`}
          onClick={() => setPaused(!paused)}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 16 16"
            fill="currentColor"
            aria-hidden="true"
          >
            <path
              d={paused ? "M4 2l10 6-10 6z" : "M3 2h3.5v12H3zm6.5 0H13v12H9.5z"}
            />
          </svg>
        </button>
      </div>
      <div className={styles.frame}>
        <div
          className={styles.viewport}
          data-paused={paused}
          role="group"
          aria-labelledby={title}
          tabIndex={isClients ? -1 : 0}
        >
          <div className={styles.track}>
            {[false, true].map((copy) => (
              <ul
                key={String(copy)}
                className={styles.list}
                aria-hidden={copy || undefined}
              >
                {brands.map((brand) => (
                  <li key={brand.icon}>
                    {brand.href ? (
                      <a
                        href={brand.href}
                        title={brand.handle}
                        target="_blank"
                        rel="noopener noreferrer"
                        tabIndex={copy ? -1 : undefined}
                        onFocus={({ currentTarget }) => {
                          if (currentTarget.matches(":focus-visible")) {
                            currentTarget.scrollIntoView({
                              block: "nearest",
                              inline: "center",
                              behavior: "instant",
                            });
                          }
                        }}
                      >
                        <BrandMark brand={brand} />
                      </a>
                    ) : (
                      <BrandMark brand={brand} />
                    )}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
