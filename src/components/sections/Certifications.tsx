import { getContent } from "@/data/content";
import { Section } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getDictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/types";

export function Certifications({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const { certifications } = getContent(locale);

  return (
    <Section id="certifications" labelledBy="certifications-heading">
      <SectionHeading
        id="certifications-heading"
        eyebrow={t.certifications.eyebrow}
        title={t.certifications.title}
        description={t.certifications.description}
        className="mb-10"
      />
      <ul className="grid gap-4 md:grid-cols-2">
        {certifications.map((item) => (
          <li key={item.id} className="border border-border bg-bg-elevated p-6 sm:p-7">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-fg-subtle">
              {item.status}
            </p>
            <h3 className="mt-3 text-base font-medium text-fg">{item.name}</h3>
            <p className="mt-1 text-sm text-fg-muted">{item.issuer}</p>
            {item.credentialUrl ? (
              <a
                href={item.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex text-sm font-medium text-accent-ink underline-offset-4 hover:underline"
              >
                {t.certifications.credential}
              </a>
            ) : null}
          </li>
        ))}
      </ul>
    </Section>
  );
}
