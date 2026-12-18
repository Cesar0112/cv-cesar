import Link from "next/link";
import {
  GITHUB_URL,
  getPublicRepos,
  type GitHubRepo,
} from "@/lib/github";
import { FEATURED_REPOS, PROJECT_NOTES } from "@/lib/projects";

export const revalidate = 60;

const EMAIL = "cesarfernandezgarcia349@gmail.com";

function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString("es-ES", {
    month: "short",
    year: "numeric",
  });
}

function GitHubIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.4 7.4 0 0 1 2-.27c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  );
}

export default async function HomePage() {
  const all = await getPublicRepos();
  const byName = new Map<string, GitHubRepo>(all.map((r) => [r.name, r]));

  const featured = FEATURED_REPOS.map((name) => byName.get(name)).filter(
    (r): r is GitHubRepo => Boolean(r)
  );
  const featuredNames = new Set<string>(FEATURED_REPOS);
  const others = all.filter((r) => !featuredNames.has(r.name));

  const languages = Array.from(
    new Set(featured.map((r) => r.language).filter(Boolean) as string[])
  );

  return (
    <main className="page">
      <header className="hero">
        <div className="hero-top">
          <div>
            <p className="eyebrow">CV · Desarrollador de software</p>
            <h1>César Fernández García</h1>
            <p className="subtitle">
              Desarrollo aplicaciones web y backends con TypeScript, NestJS y Next.js.
              Construyo con ayuda de IA y verifico cada entrega.
            </p>
          </div>
          <a
            className="btn btn-primary no-print"
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <GitHubIcon /> github.com/Cesar0112
          </a>
        </div>

        <ul className="contact">
          <li>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </li>
          <li>La Habana, Cuba</li>
          <li>Xetid · actualidad</li>
          <li className="no-print">
            <a href={`https://github.com/Cesar0112?tab=repositories`} target="_blank" rel="noopener noreferrer">
              {all.length} repositorios públicos en GitHub
            </a>
          </li>
        </ul>
      </header>

      <section>
        <h2>Perfil</h2>
        <p>
          Trabajo en el desarrollo de software dentro de Xetid. Me enfoco en APIs y
          servicios backend con NestJS, y en interfaces con Next.js. Uso la IA como
          acelerador: escribo la intención, reviso el código, pruebo y ajusto.
          Todos los proyectos de abajo están en GitHub; el detalle de cada uno es
          su propio README, así que se mantiene actualizado.
        </p>
      </section>

      <section>
        <h2>Cómo trabajo con IA</h2>
        <div className="grid-3">
          <div className="card">
            <h3>1. Especifico</h3>
            <p>Defino el objetivo, las reglas y la arquitectura antes de generar código.</p>
          </div>
          <div className="card">
            <h3>2. Genero por partes</h3>
            <p>Pido módulos pequeños, reviso cada cambio y valido con tipos, build y pruebas.</p>
          </div>
          <div className="card">
            <h3>3. Documento y publico</h3>
            <p>Cada repo tiene su README y su historial en GitHub. El CV lo lee en vivo.</p>
          </div>
        </div>
      </section>

      <section>
        <h2>Habilidades</h2>
        <div className="chips">
          {languages.map((l) => (
            <span className="chip" key={l}>
              {l}
            </span>
          ))}
          {[
            "NestJS",
            "Next.js",
            "Node.js",
            "Prisma",
            "PostgreSQL",
            "Redis",
            "SQLite",
            "Docker",
            "JWT",
            "Swagger",
            "Arquitectura hexagonal",
            "Microservicios",
            "Git / GitHub",
            "Desarrollo asistido por IA",
          ].map((s) => (
            <span className="chip" key={s}>
              {s}
            </span>
          ))}
        </div>
      </section>

      <section>
        <div className="section-head">
          <h2>Proyectos</h2>
          <a href={`${GITHUB_URL}?tab=repositories`} target="_blank" rel="noopener noreferrer" className="link no-print">
            Ver todos en GitHub →
          </a>
        </div>

        <div className="project-list">
          {featured.map((repo) => (
            <article className="project" key={repo.name}>
              <div className="project-head">
                <h3>
                  <Link href={`/proyectos/${repo.name}`}>{repo.name}</Link>
                </h3>
                <a
                  className="repo-link no-print"
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GitHubIcon size={15} /> Repositorio
                </a>
              </div>
              <p>{PROJECT_NOTES[repo.name] ?? repo.description ?? "Sin descripción."}</p>
              <div className="meta">
                {repo.language && <span className="chip chip-sm">{repo.language}</span>}
                {repo.stargazers_count > 0 && <span>★ {repo.stargazers_count}</span>}
                <span>Actualizado {fmtDate(repo.pushed_at)}</span>
                {repo.homepage && (
                  <a
                    href={repo.homepage}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link no-print"
                  >
                    Demo en vivo →
                  </a>
                )}
                <Link href={`/proyectos/${repo.name}`} className="link no-print">
                  Leer su README →
                </Link>
              </div>
            </article>
          ))}
        </div>

        {others.length > 0 && (
          <details className="others no-print">
            <summary>Otros repositorios públicos ({others.length})</summary>
            <ul>
              {others.map((r) => (
                <li key={r.name}>
                  <a href={r.html_url} target="_blank" rel="noopener noreferrer">
                    {r.name}
                  </a>
                  {r.description ? ` — ${r.description}` : ""}
                </li>
              ))}
            </ul>
          </details>
        )}
      </section>

      <section>
        <h2>Experiencia</h2>
        <div className="card">
          <p className="exp-title">Desarrollador de software · Xetid</p>
          <p className="exp-sub">Actualidad · La Habana, Cuba</p>
          <p>
            Desarrollo de servicios y aplicaciones con enfoque en APIs, autenticación
            y arquitecturas modulares. Colaboración con equipos usando Git y GitHub.
          </p>
        </div>
      </section>

      <footer className="footer">
        <p>
          Este CV es una app Next.js. Cada proyecto muestra su README.md leído en
          vivo desde GitHub.
        </p>
        <a className="btn no-print" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
          <GitHubIcon /> Sígueme en GitHub
        </a>
      </footer>
    </main>
  );
}
