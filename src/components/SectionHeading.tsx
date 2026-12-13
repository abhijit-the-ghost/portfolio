import Reveal from '@/components/Reveal';

// Professional game-menu section header: numbered step + title + optional intro.
// Mono number acts as UI chrome; accent on hover states lives in the sections themselves.
type Props = {
  number: string;
  title: string;
  intro?: string;
};

export default function SectionHeading({ number, title, intro }: Props) {
  return (
    <Reveal>
      <div className="flex items-baseline gap-2">
        <span aria-hidden="true" className="font-mono text-xs font-medium text-muted">
          {number}
        </span>
        <h2 className="text-2xl font-semibold tracking-tight text-text">{title}</h2>
      </div>
      {intro && <p className="mt-2 text-base text-muted">{intro}</p>}
    </Reveal>
  );
}
