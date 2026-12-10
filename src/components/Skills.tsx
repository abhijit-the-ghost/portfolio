import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import { skills } from '@/content/skills';
import type { SkillGroup } from '@/content/types';

type Props = {
  title: string;
  items: string[];
};

const tierTitle: Record<SkillGroup['tier'], string> = {
  core: 'Core',
  working: 'Working knowledge',
};

const SkillGroup = ({ title, items }: Props) => (
  <div>
    <h3 className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-muted">{title}</h3>
    <div className="mt-4 flex flex-wrap gap-3">
      {items.map((item) => (
        <span
          key={item}
          className="rounded-xl border border-border px-4 py-1.5 text-sm text-text transition-colors hover:border-accent/60 hover:text-accent active:scale-[0.96]"
        >
          {item}
        </span>
      ))}
    </div>
  </div>
);

const Skills = () => (
  <section id="skills" className="px-6 py-16 border-t border-border">
    <div className="mx-auto max-w-5xl">
      <SectionHeading
        number="04"
        title="Skills"
        intro="Tiered by how deep I go — Core is what I ship daily, Working knowledge is what I can pick up and ship quickly."
      />
      <Reveal delay={0.06}>
        <div className="mt-8 rounded-2xl border border-border bg-surface p-6 sm:p-8">
          <div className="grid gap-8 md:grid-cols-2">
            {skills.map((group) => (
              <SkillGroup
                key={group.tier}
                title={tierTitle[group.tier]}
                items={group.items}
              />
            ))}
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);

export default Skills;
