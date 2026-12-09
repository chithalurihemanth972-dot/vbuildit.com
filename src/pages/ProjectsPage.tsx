import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { DOMAINS, PROJECTS } from '../data/projects';
import { OwnIdeaCard, ProjectCard } from '../components/home/ProjectCard';
import { FinalCta } from '../components/home/Sections';

const ALL = 'all';

export const ProjectsPage = () => {
  const [domain, setDomain] = useState<string>(ALL);
  const [query, setQuery] = useState('');

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter(
      (p) =>
        (domain === ALL || p.domainId === domain) &&
        (!q || [p.title, p.description, ...p.tech].some((text) => text.toLowerCase().includes(q))),
    );
  }, [domain, query]);

  const chips = [
    { id: ALL, label: 'All', count: PROJECTS.length },
    ...DOMAINS.map((d) => ({ id: d.id, label: d.short, count: PROJECTS.filter((p) => p.domainId === d.id).length })),
  ];

  return (
    <>
      <section className="px-5 py-12 md:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <h1 className="display text-6xl md:text-8xl">All projects</h1>
              <p className="mt-4 max-w-xl text-lg text-muted">
                {PROJECTS.length} software projects. Pick one and ask the price on WhatsApp — every project can be changed
                to match your college.
              </p>
            </div>
            <label className="relative w-full md:w-80">
              <span className="sr-only">Search projects</span>
              <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search: Python, chatbot, React…"
                className="field bg-white pl-11"
              />
            </label>
          </div>

          <div className="-mx-5 mt-8 overflow-x-auto px-5 pb-2" role="group" aria-label="Filter by category">
            <div className="flex w-max gap-2">
              {chips.map((c) => {
                const active = domain === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setDomain(c.id)}
                    aria-pressed={active}
                    className={`h-10 rounded-full px-4 text-sm font-bold transition-colors ${
                      active ? 'bg-ink text-white' : 'border border-line bg-white text-ink hover:border-ink/40'
                    }`}
                  >
                    {c.label} <span className={active ? 'text-lime' : 'text-muted'}>{c.count}</span>
                  </button>
                );
              })}
            </div>
          </div>


          {shown.length === 0 && (
            <p className="mt-8 rounded-2xl border border-dashed border-line p-6 text-muted">
              No project matches “{query}”. Try another word, or share your own idea — we build custom projects too.
            </p>
          )}

          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {shown.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
            <OwnIdeaCard />
          </div>

        </div>
      </section>
      <FinalCta />
    </>
  );
};
