import { Container } from "./container";

type StatsRowProps = {
  stats: { value: string; label: string }[];
};

export function StatsRow({ stats }: StatsRowProps) {
  return (
    <section
      aria-label="Kennzahlen"
      className="border-b border-line bg-white"
    >
      <Container>
        <dl className="m-0 grid sm:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col-reverse gap-2 border-line py-10 max-sm:border-b max-sm:last:border-b-0 sm:border-l sm:px-8 sm:py-14"
            >
              <dt className="text-[15px] text-ink-muted">{stat.label}</dt>
              <dd className="m-0 text-[clamp(56px,6vw,84px)] leading-[0.9] font-extrabold tracking-[-0.02em] text-teal [font-stretch:80%]">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
