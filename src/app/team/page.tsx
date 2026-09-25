import { ButtonLink } from "@/components/site/button-link";
import { ContactBand } from "@/components/site/contact-band";
import { Container } from "@/components/site/container";
import { PageHero } from "@/components/site/page-hero";
import { SectionHeader } from "@/components/site/section-header";
import { SiteImage } from "@/components/site/site-image";

/* ─── Data ────────────────────────────────────────────────────── */

const leadership = [
  { name: "Marc Berger", position: "Geschäftsführer" },
  { name: "Johannes Bruns", position: "Geschäftsführer" },
];

type TeamGroup = {
  title: string;
  description: string;
  members: Array<{ name: string; role?: string }>;
};

const teamGroups: TeamGroup[] = [
  {
    title: "Verwaltungsbetrieb",
    description: "Organisation und Unterstützung aus unserem Büro.",
    members: [
      { name: "Gerhild Tofaute", role: "Bürokraft" },
      { name: "Patrick Jahn", role: "Assistenz der Geschäftsleitung" },
      { name: "Daniela Ronken" },
      { name: "Finn Schüller" },
    ],
  },
  {
    title: "Baustellenbetrieb",
    description: "Unser eingespieltes Team für die Arbeit auf der Baustelle.",
    members: [
      { name: "Sviatoslav Kovaliuk" },
      { name: "Anatolii Petrashchuk" },
      { name: "Angelo Profeta" },
      { name: "Artem Mishchenko" },
      { name: "Claus Wilczek" },
      { name: "Fabian Djied" },
      { name: "Peter Berger", role: "Baustellenleitung" },
    ],
  },
];

const values = [
  {
    title: "Teamwork",
    description:
      "Gemeinsam erreichen wir mehr — in jedem Projekt setzen wir auf starke Zusammenarbeit.",
  },
  {
    title: "Qualität",
    description:
      "Wir streben nach höchster Qualität in allem was wir tun — das ist unser Anspruch.",
  },
  {
    title: "Innovation",
    description:
      "Moderne Techniken und innovative Lösungen halten uns an der Spitze unserer Branche.",
  },
];

/* ─── Page ────────────────────────────────────────────────────── */

export default function TeamPage() {
  return (
    <main>
      <PageHero
        eyebrow="Über uns"
        title="Unser Team"
        subtitle="Die Menschen hinter Makopa Bau"
        intro="Lernen Sie die Menschen kennen, die Makopa Bau GmbH zu dem machen, was wir sind — ein zuverlässiger Partner mit Leidenschaft für das Handwerk."
        image={{
          src: "/images/maschinenpark.jpg",
          alt: "Radlader und Minibagger von Makopa Bau auf einer Baustelle",
          position: "center 40%",
        }}
        actions={
          <ButtonLink href="#geschaeftsfuehrung" variant="outlineDark">
            Geschäftsführung &amp; Team
          </ButtonLink>
        }
      />

      <section
        id="geschaeftsfuehrung"
        aria-labelledby="geschaeftsfuehrung-heading"
        className="bg-white py-20 md:py-28"
      >
        <Container>
          <SectionHeader
            id="geschaeftsfuehrung-heading"
            eyebrow="Geschäftsführung"
            title="Unsere Geschäftsführung"
            intro="Mit Erfahrung, Leidenschaft und Vision führen wir das Unternehmen in die Zukunft."
          />
          <ul className="m-0 grid list-none gap-5 p-0 sm:grid-cols-2 lg:max-w-[860px]">
            {leadership.map((leader) => (
              <li key={leader.name} className="bg-paper">
                <SiteImage
                  alt=""
                  placeholder="Portrait folgt"
                  sizes="(min-width: 640px) 420px, 100vw"
                  className="aspect-[4/3]"
                />
                <div className="border-b-[3px] border-teal px-6 py-6">
                  <h3 className="heading-card m-0 mb-1.5 text-[22px]">
                    {leader.name}
                  </h3>
                  <p className="label-mono m-0 text-[12px] text-teal-dark">
                    {leader.position}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section
        aria-labelledby="team-heading"
        className="bg-paper py-20 md:py-28"
      >
        <Container>
          <SectionHeader
            id="team-heading"
            eyebrow="Team"
            title="Unser Team"
            intro="Engagierte Fachkräfte, die gemeinsam jedes Projekt zum Erfolg führen."
          />
          <SiteImage
            alt=""
            placeholder="Teamfoto folgt"
            sizes="(min-width: 1320px) 1256px, 100vw"
            className="mb-14 aspect-[2/1] md:aspect-[3/1]"
          />
          <div className="grid gap-14 lg:grid-cols-2 lg:gap-16">
            {teamGroups.map((group, groupIndex) => (
              <section
                key={group.title}
                aria-labelledby={`team-group-${groupIndex}`}
              >
                <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <h3
                      id={`team-group-${groupIndex}`}
                      className="heading-card m-0 mb-1.5 text-2xl"
                    >
                      {group.title}
                    </h3>
                    <p className="m-0 text-ink-muted">{group.description}</p>
                  </div>
                  <span className="label-mono text-[12px] text-teal-dark">
                    {group.members.length} Teammitglieder
                  </span>
                </div>
                <ul className="m-0 list-none border-b border-line-strong p-0">
                  {group.members.map((member) => (
                    <li
                      key={member.name}
                      className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-line-strong py-4"
                    >
                      <span className="text-[17px] font-semibold">
                        {member.name}
                      </span>
                      {member.role ? (
                        <span className="text-[15px] text-ink-muted">
                          {member.role}
                        </span>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </Container>
      </section>

      <section
        data-surface="dark"
        aria-labelledby="werte-heading"
        className="bg-graphite py-20 text-white md:py-28"
      >
        <Container>
          <SectionHeader
            id="werte-heading"
            tone="dark"
            eyebrow="Werte"
            title="Unsere Werte"
            intro="Diese Prinzipien leiten uns in unserer täglichen Arbeit und im Umgang miteinander."
          />
          <ol className="m-0 grid list-none gap-x-8 p-0 md:grid-cols-3">
            {values.map((value, index) => (
              <li
                key={value.title}
                className="flex flex-col gap-3 border-t border-white/15 py-8"
              >
                <span className="font-mono text-sm text-teal-light">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="heading-card m-0 text-2xl">{value.title}</h3>
                <p className="m-0 leading-relaxed text-pretty text-on-dark">
                  {value.description}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <ContactBand placement="team_consultation" />
    </main>
  );
}
