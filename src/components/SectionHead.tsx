import Reveal from "./Reveal";

export default function SectionHead({
  index,
  kicker,
  title,
}: {
  index: string;
  kicker: string;
  title: string;
}) {
  return (
    <Reveal>
      <div className="mb-10 md:mb-14">
        <div className="font-mono text-[11px] md:text-xs tracking-[0.3em] uppercase mb-3">
          <span className="text-fog">{"//"}</span>{" "}
          <span className="text-blood">{index}</span>{" "}
          <span className="text-fog">— {kicker}</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-bone">
          {title}
        </h2>
        <div className="rule mt-5" />
      </div>
    </Reveal>
  );
}
