import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Markdown from "@/components/Markdown";
import { getReadme, getRepo, GITHUB_URL } from "@/lib/github";

export const revalidate = 60;

type Props = { params: Promise<{ repo: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { repo: raw } = await params;
  const name = decodeURIComponent(raw);
  return { title: `${name} — César Fernández García` };
}

function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString("es-ES", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function ProjectPage({ params }: Props) {
  const { repo: raw } = await params;
  const name = decodeURIComponent(raw);

  const [repo, readme] = await Promise.all([getRepo(name), getReadme(name)]);
  if (!repo) notFound();

  return (
    <main className="page">
      <nav className="breadcrumb no-print">
        <Link href="/">← Volver al CV</Link>
      </nav>

      <header className="project-header">
        <p className="eyebrow">Proyecto · GitHub</p>
        <h1>{repo.name}</h1>
        {repo.description && <p className="subtitle">{repo.description}</p>}

        <div className="meta">
          {repo.language && <span className="chip chip-sm">{repo.language}</span>}
          {repo.stargazers_count > 0 && <span>★ {repo.stargazers_count}</span>}
          <span>Actualizado el {fmtDate(repo.pushed_at)}</span>
        </div>

        <div className="actions no-print">
          <a className="btn btn-primary" href={repo.html_url} target="_blank" rel="noopener noreferrer">
            Ver repositorio en GitHub
          </a>
          {repo.homepage && (
            <a className="btn" href={repo.homepage} target="_blank" rel="noopener noreferrer">
              Demo en vivo
            </a>
          )}
        </div>
      </header>

      <section className="readme">
        <p className="readme-note no-print">
          Este contenido es el README.md del repositorio, leído en vivo desde GitHub.
          Si el README cambia, esta página se actualiza sola.
        </p>
        {readme ? (
          <Markdown>{readme}</Markdown>
        ) : (
          <p>
            Este repositorio no tiene README todavía.{" "}
            <a href={repo.html_url} target="_blank" rel="noopener noreferrer">
              Ver el código en GitHub
            </a>
            .
          </p>
        )}
      </section>

      <footer className="footer">
        <Link href="/">← Volver al CV</Link>
        <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
          github.com/Cesar0112
        </a>
      </footer>
    </main>
  );
}
