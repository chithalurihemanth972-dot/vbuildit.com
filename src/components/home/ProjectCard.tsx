import { Lightbulb } from 'lucide-react';
import { DOMAINS, PROJECTS } from '../../data/projects';
import { projectInterestMessage, whatsappLink } from '../../lib/whatsapp';
import { WhatsAppIcon } from '../WhatsAppIcon';

type Project = (typeof PROJECTS)[number];

export const ProjectCard = ({ project }: { project: Project }) => {
  const domain = DOMAINS.find((d) => d.id === project.domainId);
  const Icon = domain?.icon;

  return (
    <article className="flex flex-col rounded-2xl border border-line bg-white p-6 transition-shadow hover:shadow-[0_20px_40px_-28px_rgba(13,68,64,0.45)]">
      <p className="flex items-center gap-2 text-xs font-bold text-forest">
        {Icon && (
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-lime/40">
            <Icon size={14} />
          </span>
        )}
        {domain?.name}
      </p>
      <h3 className="mt-4 text-lg font-bold leading-snug">{project.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{project.description}</p>
      <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tech used">
        {project.tech.map((t) => (
          <li key={t} className="rounded-md bg-paper px-2 py-0.5 text-xs font-semibold text-muted">
            {t}
          </li>
        ))}
      </ul>
      <a
        href={whatsappLink(projectInterestMessage(project.title))}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 flex items-center justify-center gap-2 rounded-full border border-ink/15 py-2.5 text-sm font-bold transition-colors hover:border-ink hover:bg-ink hover:text-white"
      >
        <WhatsAppIcon size={16} /> Ask price on WhatsApp
      </a>
    </article>
  );
};

const IDEA_MESSAGE = 'Hi VBuildIt team, I have my own project idea. Can you build it? My idea is: ';

/** Closing card in project grids for students who already know what they want. */
export const OwnIdeaCard = () => (
  <article className="flex flex-col rounded-2xl bg-teal p-6 text-white">
    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-lime text-ink">
      <Lightbulb size={18} />
    </span>
    <h3 className="display mt-5 text-4xl">
      Have your
      <br />
      own idea?
    </h3>
    <p className="mt-3 flex-1 text-sm leading-relaxed text-white/75">
      Not in our list? Tell us your idea in two lines. If it is software, we can build it.
    </p>
    <a
      href={whatsappLink(IDEA_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      className="btn btn-lime mt-6 w-full"
    >
      <WhatsAppIcon size={16} /> Share my idea
    </a>
  </article>
);
