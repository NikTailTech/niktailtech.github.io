import { describe, expect, it } from "vitest";
import * as cv from "./cv";
import { cvIt } from "./cv.it";
import { getContent } from "./content";
import { dictionaries } from "@/i18n/dictionaries";
import {
  collectStrings,
  experienceSchema,
  forbiddenCopy,
  phonePattern,
  projectSchema,
} from "@/lib/validate-content";

const publishedCopy = [
  ...collectStrings(cv),
  ...collectStrings(cvIt),
  ...collectStrings(dictionaries),
];

describe("CV consistency", () => {
  it("uses the full name everywhere and the handle only for GitHub", () => {
    expect(cv.person.name).toBe("Nicholas Codazzi");
    expect(cv.person.githubUsername).toBe("NikTailTech");
    expect(cv.seo.title.startsWith("Nicholas Codazzi")).toBe(true);
  });

  it("matches the CV employers, titles, locations and dates exactly", () => {
    expect(
      cv.experience.map(({ company, title, location, start, end }) => ({
        company,
        title,
        location,
        start,
        end,
      })),
    ).toEqual([
      {
        company: "Franklin Switzerland",
        title: "Full Stack Developer",
        location: "Sorengo, Switzerland",
        start: "2025-06",
        end: null,
      },
      {
        company: "SL Technology SRL",
        title: "Full Stack Web Developer",
        location: "Crema, Italy",
        start: "2023-02",
        end: "2025-05",
      },
      {
        company: "Zucchetti",
        title: "Full Stack Developer",
        location: "Lodi, Italy",
        start: "2022-10",
        end: "2023-02",
      },
    ]);
  });

  it("matches the CV education and languages", () => {
    expect(cv.education).toEqual([
      {
        id: "iis-galilei",
        qualification: "Diploma in Information Technology",
        institution: "IIS Galileo Galilei",
        location: "Crema, Italy",
        startYear: 2017,
        endYear: 2022,
      },
    ]);
    expect(cv.person.languages.map((l) => `${l.name} ${l.level}`)).toEqual([
      "Italian Native",
      "English C1",
    ]);
  });

  it("validates experience and project shapes", () => {
    for (const item of cv.experience) expect(() => experienceSchema.parse(item)).not.toThrow();
    for (const project of cv.projects) expect(() => projectSchema.parse(project)).not.toThrow();
  });
});

describe("positioning copy", () => {
  it("keeps At a glance to four lines", () => {
    const alsoLine = cv.glance.also ? 1 : 0;
    expect(cv.glance.areas.length + alsoLine).toBeLessThanOrEqual(4);
  });

  it("keeps About between 120 and 190 words", () => {
    const words = cv.about.paragraphs.join(" ").split(/\s+/).filter(Boolean).length;
    expect(words).toBeGreaterThanOrEqual(120);
    expect(words).toBeLessThanOrEqual(190);
  });

  it("lists every skill once, with no bare Java or C/C++", () => {
    const all = cv.skillTiers.flatMap((tier) => tier.skills);
    const normalized = all.map((s) => s.toLowerCase().replace(/\s+/g, ""));
    expect(new Set(normalized).size).toBe(normalized.length);
    expect(all.filter((s) => /\bjava\b/i.test(s))).toEqual([]);
    expect(all.some((s) => /^c(\+\+)?$/i.test(s))).toBe(false);
  });

  it("does not claim the Franklin website launched", () => {
    const franklin = cv.experience.find((item) => item.id === "franklin-switzerland");
    expect(franklin?.bullets.some((b) => /paused before launch/i.test(b))).toBe(true);
    expect(cv.about.paragraphs.join(" ")).toMatch(/paused before launch/i);
  });
});

describe("Italian translation", () => {
  const italian = getContent("it");

  it("translates every role, bullet, project and decision without changing facts", () => {
    expect(Object.keys(cvIt.experience).sort()).toEqual(cv.experience.map((e) => e.id).sort());
    expect(Object.keys(cvIt.projects).sort()).toEqual(cv.projects.map((p) => p.id).sort());
    expect(Object.keys(cvIt.education).sort()).toEqual(cv.education.map((e) => e.id).sort());
    expect(Object.keys(cvIt.certifications).sort()).toEqual(
      cv.certifications.map((c) => c.id).sort(),
    );
    expect(Object.keys(cvIt.skillTiers).sort()).toEqual(cv.skillTiers.map((t) => t.id).sort());
    for (const item of cv.experience) {
      const tr = cvIt.experience[item.id];
      expect(tr.bullets.length, item.id).toBe(item.bullets.length);
      expect(Boolean(tr.context), item.id).toBe(Boolean(item.context));
    }
    for (const project of cv.projects) {
      const tr = cvIt.projects[project.id];
      expect(tr.decisions?.length ?? 0, project.id).toBe(project.decisions?.length ?? 0);
      expect(tr.improvements?.length ?? 0, project.id).toBe(project.improvements?.length ?? 0);
      expect(Boolean(tr.architecture), project.id).toBe(Boolean(project.architecture));
      expect(Boolean(tr.dataModel), project.id).toBe(Boolean(project.dataModel));
      expect(Boolean(tr.diagram), project.id).toBe(Boolean(project.diagram));
    }
    expect(cv.projects.map((p) => p.id)).toEqual([
      "crypto-tracker",
      "arischiogatti",
      "finance-tracker",
    ]);
    expect(cvIt.glance.areas.length).toBe(cv.glance.areas.length);
    for (const label of Object.keys(cvIt.skillLabels)) {
      expect([
        ...cv.skillTiers.flatMap((t) => t.skills),
        ...cv.experience.flatMap((e) => e.technologies),
      ]).toContain(label);
    }

    expect(italian.experience.map(({ company, title, start, end }) => ({ company, title, start, end }))).toEqual(
      cv.experience.map(({ company, title, start, end }) => ({ company, title, start, end })),
    );
    expect(italian.projects.map((p) => [p.name, p.year, p.liveUrl, p.repoUrl, p.ciUrl])).toEqual(
      cv.projects.map((p) => [p.name, p.year, p.liveUrl, p.repoUrl, p.ciUrl]),
    );
    expect(italian.person.name).toBe(cv.person.name);
  });

  it("keeps Italian SEO within limits", () => {
    expect(italian.seo.title.length).toBeLessThanOrEqual(60);
    expect(italian.seo.description.length).toBeLessThanOrEqual(155);
  });
});

describe("published copy", () => {
  it("contains no placeholder or unfinished copy", () => {
    for (const text of publishedCopy) {
      for (const pattern of forbiddenCopy) expect(text).not.toMatch(pattern);
    }
  });

  it("contains no phone number", () => {
    for (const text of publishedCopy) expect(text).not.toMatch(phonePattern);
  });
});
