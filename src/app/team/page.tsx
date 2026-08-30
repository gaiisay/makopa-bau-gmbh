"use client";

import { motion } from "motion/react";
import { Award, Building2, HardHat, Star, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";

/* ─── Colors ──────────────────────────────────────────────────── */
const NAVY = "#1A3A63";
const NAVY_LIGHT = "#224B7A";

/* ─── Data ────────────────────────────────────────────────────── */

const leadership = [
  {
    name: "Marc Berger",
    position: "Geschäftsführer",
  },
  {
    name: "Johannes Bruns",
    position: "Geschäftsführer",
  },
];

type TeamGroup = {
  title: string;
  description: string;
  icon: LucideIcon;
  members: Array<{ name: string; role?: string }>;
};

const teamGroups: TeamGroup[] = [
  {
    title: "Verwaltungsbetrieb",
    description: "Organisation und Unterstützung aus unserem Büro.",
    icon: Building2,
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
    icon: HardHat,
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
    icon: Users,
    title: "Teamwork",
    description:
      "Gemeinsam erreichen wir mehr — in jedem Projekt setzen wir auf starke Zusammenarbeit.",
  },
  {
    icon: Award,
    title: "Qualität",
    description:
      "Wir streben nach höchster Qualität in allem was wir tun — das ist unser Anspruch.",
  },
  {
    icon: Star,
    title: "Innovation",
    description:
      "Moderne Techniken und innovative Lösungen halten uns an der Spitze unserer Branche.",
  },
];

/* ─── Page ────────────────────────────────────────────────────── */

export default function TeamPage() {
  return (
    <main>
      {/* ── Hero ── */}
      <section
        className="relative overflow-hidden"
        style={{ backgroundColor: NAVY }}
      >
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(135deg, ${NAVY} 0%, ${NAVY_LIGHT} 50%, ${NAVY} 100%)`,
            opacity: 0.85,
          }}
        />

        <div className="relative mx-auto max-w-5xl px-6 py-20 md:py-24">
          <div className="flex flex-col items-center text-center">
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-6 text-4xl leading-[1.08] font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              Unser Team
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="text-primary mb-4 text-lg font-semibold sm:text-xl"
            >
              Die Menschen hinter Makopa Bau
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-10 max-w-2xl text-lg leading-relaxed text-slate-300"
            >
              Lernen Sie die Menschen kennen, die Makopa Bau GmbH zu dem machen,
              was wir sind — ein zuverlässiger Partner mit Leidenschaft für das
              Handwerk.
            </motion.p>
          </div>
        </div>
      </section>

      {/* ── Leadership ── */}
      <section id="geschaeftsfuehrung" className="bg-white py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16 text-center"
          >
            <h2 className="text-foreground mb-4 text-3xl font-bold tracking-tight md:text-4xl">
              Unsere Geschäftsführung
            </h2>
            <p className="text-muted-foreground mx-auto max-w-2xl">
              Mit Erfahrung, Leidenschaft und Vision führen wir das Unternehmen
              in die Zukunft.
            </p>
          </motion.div>

          <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
            {leadership.map((leader, i) => (
              <motion.div
                key={leader.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group border-border relative overflow-hidden rounded-xl border bg-white p-7 text-center transition-all hover:border-slate-300 hover:shadow-xl hover:shadow-slate-200/50"
              >
                <div className="bg-primary absolute top-0 right-0 left-0 h-1 transition-all group-hover:h-1.5" />
                <div className="bg-primary/10 mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full">
                  <Users className="text-primary h-9 w-9" />
                </div>
                <h3 className="text-foreground mb-1 text-2xl font-bold">
                  {leader.name}
                </h3>
                <p className="text-primary mb-4 text-sm font-semibold">
                  {leader.position}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Team ── */}
      <section className="border-border border-t bg-slate-50 py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16 text-center"
          >
            <h2 className="text-foreground mb-4 text-3xl font-bold tracking-tight md:text-4xl">
              Unser Team
            </h2>
            <p className="text-muted-foreground mx-auto max-w-2xl">
              Engagierte Fachkräfte, die gemeinsam jedes Projekt zum Erfolg
              führen.
            </p>
          </motion.div>

          <div className="space-y-12">
            {teamGroups.map((group, groupIndex) => {
              const Icon = group.icon;

              return (
                <motion.section
                  key={group.title}
                  aria-labelledby={`team-group-${groupIndex}`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45 }}
                  className="border-border overflow-hidden rounded-2xl border bg-white shadow-sm"
                >
                  <div className="border-border flex flex-col gap-4 border-b bg-slate-100/80 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-4">
                      <div className="bg-primary flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-white shadow-sm">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <div>
                        <h3
                          id={`team-group-${groupIndex}`}
                          className="text-foreground text-xl font-bold"
                        >
                          {group.title}
                        </h3>
                        <p className="text-muted-foreground mt-0.5 text-sm">
                          {group.description}
                        </p>
                      </div>
                    </div>
                    <span className="bg-primary/10 text-primary w-fit rounded-full px-3 py-1 text-xs font-semibold">
                      {group.members.length} Teammitglieder
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2 lg:grid-cols-4">
                    {group.members.map((member, memberIndex) => (
                      <motion.div
                        key={member.name}
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.35,
                          delay: memberIndex * 0.04,
                        }}
                        className="group border-border relative min-h-44 overflow-hidden rounded-xl border bg-white p-5 text-center transition-all hover:border-slate-300 hover:shadow-lg hover:shadow-slate-200/50"
                      >
                        <div className="bg-primary absolute top-0 right-0 left-0 h-1 transition-all group-hover:h-1.5" />
                        <div className="bg-primary/10 mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full">
                          <Users
                            className="text-primary h-7 w-7"
                            aria-hidden="true"
                          />
                        </div>
                        <h4 className="text-foreground text-sm font-bold">
                          {member.name}
                        </h4>
                        {member.role ? (
                          <p className="text-muted-foreground mt-1 text-xs font-medium">
                            {member.role}
                          </p>
                        ) : null}
                      </motion.div>
                    ))}
                  </div>
                </motion.section>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Values ── */}
      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16 text-center"
          >
            <h2 className="text-foreground mb-4 text-3xl font-bold tracking-tight md:text-4xl">
              Unsere Werte
            </h2>
            <p className="text-muted-foreground mx-auto max-w-2xl">
              Diese Prinzipien leiten uns in unserer täglichen Arbeit und im
              Umgang miteinander.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {values.map((value, i) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="text-center"
                >
                  <div className="bg-primary/10 mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl">
                    <Icon className="text-primary h-6 w-6" />
                  </div>
                  <h3 className="text-foreground mb-2 text-lg font-bold">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
