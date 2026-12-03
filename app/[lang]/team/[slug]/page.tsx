import { notFound } from "next/navigation";
import Image from "next/image";
import { Award } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { Container, Badge } from "@/components/ui/primitives";
import { MemberLinks, memberInitials } from "@/components/sections/cards";
import { ConsultationCta } from "@/components/sections/detail-blocks";
import { TeamJsonLd } from "@/components/seo/json-ld";
import { getTeamMember, listTeam } from "@/services/public";
import { buildMetadata } from "@/lib/seo";
import { sanitizeRichText } from "@/lib/security/sanitize";
import { t } from "@/lib/i18n";
import { initLocale } from "@/lib/i18n/server";

export const revalidate = 300;

export async function generateStaticParams() {
  return (await listTeam("en")).map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/team/[slug]">) {
  const { lang: l, slug } = await params;
  const lang = initLocale(l);
  const m = await getTeamMember(slug);
  if (!m) return { title: t(lang, "team.notFound") };
  return buildMetadata(`/team/${slug}`, { title: `${m.name}, ${m.position}`, description: m.bio, image: m.photo?.url });
}

export default async function TeamMemberPage({ params }: PageProps<"/[lang]/team/[slug]">) {
  const { lang: l, slug } = await params;
  const lang = initLocale(l);
  const m = await getTeamMember(slug);
  if (!m) notFound();

  // Sections the admin has not filled in are left out.
  const sections = [
    { title: t(lang, "team.work"), items: m.responsibilities, grid: true },
    { title: t(lang, "team.projects"), items: m.keyProjects, grid: true },
    { title: t(lang, "team.history"), items: m.workHistory, grid: false },
    { title: t(lang, "team.education"), items: m.education, grid: false },
  ].filter((s) => s.items.length > 0);

  return (
    <>
      <TeamJsonLd members={[m]} />
      <PageHero
        eyebrow={m.position}
        title={m.name}
        description={m.bio}
        crumbs={[{ name: t(lang, "team.eyebrow"), path: "/team" }, { name: m.name, path: `/team/${m.slug}` }]}
      >
        {m.experience && <Badge tone="brand">{t(lang, "common.experience", { x: m.experience })}</Badge>}
      </PageHero>

      <section className="pb-12">
        <Container className="grid gap-10 lg:grid-cols-[320px_1fr]">
          <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
            <div className="glass overflow-hidden rounded-2xl">
              <div className="relative aspect-[4/4.2] bg-bg-3">
                {m.photo ? (
                  <Image src={m.photo.url} alt={m.photo.alt || m.name} fill priority sizes="(min-width:1024px) 320px, 100vw" className="object-cover" />
                ) : (
                  <div className="flex h-full items-center justify-center bg-grid">
                    <span className="font-display text-6xl font-bold text-brand-gradient">{memberInitials(m.name)}</span>
                  </div>
                )}
              </div>
              <MemberLinks member={m} className="p-5" />
            </div>
            {m.skills.length > 0 && (
              <div className="glass rounded-2xl p-6">
                <h2 className="text-sm font-semibold text-fg">{t(lang, "team.skills")}</h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {m.skills.map((s) => <Badge key={s} tone="muted">{s}</Badge>)}
                </div>
              </div>
            )}
          </aside>

          <div className="space-y-12">
            {m.details && <div className="prose-axs" dangerouslySetInnerHTML={{ __html: sanitizeRichText(m.details) }} />}
            {sections.map((s) => (
              <div key={s.title}>
                <h2 className="text-2xl font-bold">{s.title}</h2>
                <div className={s.grid ? "mt-6 grid gap-4 sm:grid-cols-2" : "mt-6 grid gap-4"}>
                  {s.items.map((i) => (
                    <div key={i.title} className="glass rounded-2xl p-5">
                      <h3 className="font-semibold text-fg">{i.title}</h3>
                      {i.description && <p className="mt-2 text-sm leading-relaxed text-muted">{i.description}</p>}
                    </div>
                  ))}
                </div>
              </div>
            ))}
            {m.certifications.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold">{t(lang, "team.certifications")}</h2>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {m.certifications.map((c) => (
                    <li key={c} className="flex items-start gap-2.5 text-fg">
                      <Award className="mt-0.5 h-5 w-5 shrink-0 text-brand-2" /> {c}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </Container>
      </section>
      <ConsultationCta />
    </>
  );
}
