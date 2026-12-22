import React from "react";
import { createRoot } from "react-dom/client";
import CollegesApp from "./CollegesApp.jsx";
import LyceesApp from "./LyceesApp.jsx";
import "./index.css";

const baseUrl = import.meta.env.BASE_URL;
const pageUrl = (path = "") => `${baseUrl}${path}`;

const pages = [
  { id: "accueil", label: "Accueil", path: "" },
  { id: "colleges", label: "Collèges", path: "colleges/" },
  { id: "lycees", label: "Lycées", path: "lycees/" },
];

function Navigation({ current }) {
  return (
    <nav className="border-b border-slate-200 bg-white" aria-label="Navigation principale">
      <div className="mx-auto flex max-w-[1500px] flex-wrap items-center gap-2 px-4 py-3 sm:px-6">
        <span className="mr-3 text-sm font-bold text-slate-950">Bordeaux Métropole</span>
        {pages.map((page) => (
          <a
            key={page.id}
            href={pageUrl(page.path)}
            aria-current={current === page.id ? "page" : undefined}
            className={`rounded-lg px-3 py-1.5 text-sm font-medium ${
              current === page.id
                ? "bg-slate-900 text-white"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
            }`}
          >
            {page.label}
          </a>
        ))}
      </div>
    </nav>
  );
}

function Home() {
  return (
    <main className="bg-slate-100 px-4 py-12 text-slate-900 sm:px-6">
      <div className="mx-auto max-w-5xl">
        <header className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-700">Résultats 2025</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">Cartes éducatives de Bordeaux Métropole</h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600">
            Consultez séparément les classements indicatifs des collèges et des lycées de la voie générale et technologique dans les 28 communes de la métropole.
          </p>
        </header>

        <div className="grid gap-5 md:grid-cols-2">
          <a href={pageUrl("colleges/")} className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-blue-300 hover:shadow-md">
            <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">Brevet 2025</p>
            <h2 className="mt-2 text-2xl font-bold text-slate-950">Collèges</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">Carte des 30 collèges classés, avec note moyenne au DNB, réussite, mentions et valeurs ajoutées.</p>
            <span className="mt-5 inline-block text-sm font-semibold text-blue-700 group-hover:underline">Ouvrir la carte des collèges →</span>
          </a>

          <a href={pageUrl("lycees/")} className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-blue-300 hover:shadow-md">
            <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">Voie générale et technologique</p>
            <h2 className="mt-2 text-2xl font-bold text-slate-950">Lycées GT</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">Carte des 30 lycées classés, avec taux de mentions, réussite, accès au bac et valeurs ajoutées.</p>
            <span className="mt-5 inline-block text-sm font-semibold text-blue-700 group-hover:underline">Ouvrir la carte des lycées →</span>
          </a>
        </div>

        <p className="mt-8 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900">
          Ces classements sont indicatifs et non officiels. Les taux bruts décrivent les résultats des élèves accueillis ; les valeurs ajoutées estiment l’action propre des établissements à caractéristiques comparables.
        </p>
      </div>
    </main>
  );
}

function App() {
  const page = document.getElementById("root").dataset.page || "accueil";
  let content = <Home />;
  if (page === "colleges") content = <CollegesApp />;
  if (page === "lycees") content = <LyceesApp />;

  return (
    <div className="min-h-screen bg-slate-100">
      <Navigation current={page} />
      {content}
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
