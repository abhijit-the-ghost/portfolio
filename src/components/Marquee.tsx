// Marquee — ported from sample.html. FxInit clones the track for the infinite
// loop, so this renders a single track.
const items = [
  'React.js',
  'Next.js',
  'TypeScript',
  'TanStack Query',
  'Zustand',
  'Tailwind CSS',
  'Framer Motion',
  'Zod',
  'React Hook Form',
  'AWS EC2',
  'Nginx',
  'Git & GitHub',
];

export default function Marquee() {
  return (
    <div className="marquee-wrap">
      <div className="marquee" id="marquee">
        <div className="marquee-track">
          {items.map((item) => (
            <span key={item} className="m-item">
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
