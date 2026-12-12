import { Reveal } from "@/components/motion/Reveal";

export default function SectionHeading({
  marker,
  title,
  intro,
}: {
  marker: React.ReactNode;
  title: React.ReactNode;
  intro?: React.ReactNode;
}) {
  return (
    <Reveal className="mb-8">
      <p className="t-label text-sea">{marker}</p>
      <h2 className="t-h1 mt-3">{title}</h2>
      {intro && <p className="t-body mt-4 max-w-2xl text-ink-soft">{intro}</p>}
    </Reveal>
  );
}
