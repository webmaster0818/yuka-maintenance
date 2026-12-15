import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import reviewsData from "@/data/reviews.json";
import Breadcrumb from "@/app/components/Breadcrumb";
import { DEFAULT_OG_IMAGE } from "../../lib/og";
import { affiliateLinks } from "@/data/affiliate";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return reviewsData.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const r = reviewsData.find((x) => x.slug === slug);
  if (!r) return {};
  const url = `https://yuka-maintenance.com/review/${r.slug}/`;
  return {
    title: r.title,
    description: r.metaDescription,
    alternates: { canonical: url },
    openGraph: { title: r.title, description: r.metaDescription, url, type: "article", images: [DEFAULT_OG_IMAGE] },
  };
}

export default async function ReviewPage({ params }: Props) {
  const { slug } = await params;
  const r = reviewsData.find((x) => x.slug === slug) as any;
  if (!r) notFound();

  const rating = r.ratingBlock; // optional (Google rating)

  const toc = [
    { id: "basic", label: `${r.companyName}とは（運営会社・基本情報）` },
    { id: "reviews", label: r.reviewsHeading },
    { id: "strengths", label: r.reviews.length > 0 ? "口コミから分かる強み・特徴" : "強み・特徴" },
    { id: "cautions", label: "利用前の注意点" },
    { id: "recommended", label: "このような方におすすめです" },
    { id: "faq", label: "よくある質問" },
    { id: "summary", label: "まとめ" },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: r.title,
        description: r.metaDescription,
        image: `https://yuka-maintenance.com${r.heroImage}`,
        dateModified: (r as any).dateModified ?? "2026-06-16",
        author: { "@type": "Organization", name: "床メンテナンス110番" },
        publisher: { "@type": "Organization", name: "床メンテナンス110番", url: "https://yuka-maintenance.com/" },
        mainEntityOfPage: `https://yuka-maintenance.com/review/${r.slug}/`,
      },
      {
        "@type": "FAQPage",
        mainEntity: r.faqs.map((f: any) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <article className="max-w-3xl mx-auto px-4 py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <Breadcrumb items={[{ label: "口コミ・評判", href: "/review/" }, { label: r.companyName }]} />

      <header className="mt-2">
        <span className="label inline-block mb-3 text-primary">業者レビュー</span>
        <h1 className="text-2xl sm:text-3xl font-bold leading-snug text-text-primary mb-4">{r.title}</h1>
        <div className="flex items-center gap-3 text-sm text-text-muted mb-6">
          <time dateTime={r.dateModified ?? "2026-06-16"}>最終更新：{r.updatedAt}</time>
          <span className="w-px h-3 bg-border" />
          <span>床メンテナンス110番編集部</span>
        </div>
        <figure className="mb-6">
          <img src={r.heroImage} alt={r.heroAlt} width={1200} height={630}
            className="w-full rounded-2xl border border-border object-cover aspect-[1200/630]" />
        </figure>
        <p className="text-[15px] leading-8 text-text-secondary">{r.lead}</p>
      </header>

      {/* Google rating callout (only when a Google rating exists) */}
      {rating && (
        <div className="my-8 rounded-2xl border border-border bg-surface p-5 sm:p-6 flex items-center gap-5 flex-wrap">
          <div className="text-center">
            <div className="text-4xl font-bold text-primary leading-none">{rating.rating}</div>
            <div className="mt-1 text-warning text-sm">★★★★★</div>
          </div>
          <div className="flex-1 min-w-[200px]">
            <p className="text-sm text-text-secondary leading-6">
              <a href={rating.mapsUri} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2">{rating.sourceLabel}</a>
              での評価です。口コミ {rating.reviewCount} 件の平均（{rating.fetchedAt}時点）。本記事の口コミはGoogleマップに実際に投稿されたレビューの抜粋です。
            </p>
          </div>
        </div>
      )}

      {/* TOC */}
      <nav className="mb-10 rounded-2xl border border-border bg-surface-alt p-5">
        <p className="font-bold text-text-primary mb-3 text-sm">目次</p>
        <ol className="space-y-2 text-sm list-decimal list-inside marker:text-text-muted">
          {toc.map((t) => (
            <li key={t.id}>
              <a href={`#${t.id}`} className="text-primary hover:underline">{t.label}</a>
            </li>
          ))}
        </ol>
      </nav>

      {/* Basic info */}
      <section id="basic" className="scroll-mt-20 mb-12">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">{r.companyName}とは（運営会社・基本情報）</h2>
        <p className="text-[15px] leading-8 text-text-secondary mb-5">{r.basicLead}</p>
        <div className="overflow-hidden rounded-2xl border border-border">
          <table className="w-full text-sm">
            <tbody>
              {r.basicInfo.map((i: any, idx: number) => (
                <tr key={i.label} className={idx % 2 ? "bg-surface-alt" : "bg-surface"}>
                  <th className="text-left align-top font-semibold text-text-primary px-4 py-3 w-32 whitespace-nowrap">{i.label}</th>
                  <td className="px-4 py-3 text-text-secondary leading-7">{i.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-text-muted">{r.infoSource}</p>
      </section>

      {/* Reviews / testimonials */}
      <section id="reviews" className="scroll-mt-20 mb-12">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">{r.reviewsHeading}</h2>
        <p className="text-[15px] leading-8 text-text-secondary mb-6">{r.reviewsIntro}</p>
        {r.reviews.length > 0 ? (
          <div className="space-y-4">
            {r.reviews.map((rv: any, i: number) => (
              <figure key={i} className="rounded-2xl border border-border bg-surface p-5">
                <div className="flex items-center justify-between mb-2 gap-3">
                  <figcaption className="text-sm font-semibold text-text-primary">{rv.author}</figcaption>
                  {rv.rating ? (
                    <span className="text-warning text-sm" aria-label={`評価${rv.rating}`}>{"★".repeat(rv.rating)}<span className="text-border">{"★".repeat(5 - rv.rating)}</span></span>
                  ) : null}
                </div>
                <blockquote className="text-[15px] leading-8 text-text-secondary">「{rv.excerpt}」</blockquote>
                {rv.sourceUrl && (
                  <a href={rv.sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-xs text-primary underline">出典（公式サイト）</a>
                )}
              </figure>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-border bg-surface-alt p-5 text-[15px] leading-8 text-text-secondary">
            {r.reviewsEmptyNote}
          </div>
        )}
        <p className="mt-4 text-xs text-text-muted">{r.reviewsSourceNote}</p>

        <figure className="mt-8">
          <img src={r.subImage} alt={r.subAlt} width={1200} height={630}
            className="w-full rounded-2xl border border-border object-cover aspect-[1200/630]" />
          <figcaption className="mt-2 text-xs text-text-muted text-center">床のメンテナンスは作業内容（ワックスがけ・フロアコーティング・剥離洗浄等）や床材によって費用が異なります。</figcaption>
        </figure>
      </section>

      {/* Strengths */}
      <section id="strengths" className="scroll-mt-20 mb-12">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">{r.reviews.length > 0 ? "口コミから分かる強み・特徴" : "強み・特徴"}</h2>
        <div className="space-y-5">
          {r.strengths.map((s: any, i: number) => (
            <div key={i}>
              <h3 className="font-bold text-text-primary mb-2 flex items-start gap-2">
                <span className="mono text-primary">{String(i + 1).padStart(2, "0")}</span>
                <span>{s.h}</span>
              </h3>
              <p className="text-[15px] leading-8 text-text-secondary pl-7">{s.b}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Cautions */}
      <section id="cautions" className="scroll-mt-20 mb-12">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">利用前の注意点</h2>
        <div className="space-y-4">
          {r.cautions.map((c: any, i: number) => (
            <div key={i} className="rounded-2xl border border-border bg-surface-alt p-5">
              <h3 className="font-bold text-text-primary mb-2">{c.h}</h3>
              <p className="text-[15px] leading-8 text-text-secondary">{c.b}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Recommended */}
      <section id="recommended" className="scroll-mt-20 mb-12">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">このような方におすすめです</h2>
        <ul className="space-y-3">
          {r.recommended.map((x: string, i: number) => (
            <li key={i} className="flex items-start gap-3 text-[15px] leading-8 text-text-secondary">
              <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
              <span>{x}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-20 mb-12">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">よくある質問</h2>
        <div className="space-y-4">
          {r.faqs.map((f: any, i: number) => (
            <div key={i} className="rounded-2xl border border-border bg-surface p-5">
              <h3 className="font-bold text-text-primary mb-2">Q. {f.q}</h3>
              <p className="text-[15px] leading-8 text-text-secondary">A. {f.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Summary */}
      <section id="summary" className="scroll-mt-20 mb-10">
        <h2 className="text-xl font-bold text-text-primary border-l-4 border-primary pl-3 mb-5">まとめ</h2>
        <p className="text-[15px] leading-8 text-text-secondary">{r.summary}</p>
        {r.relatedLinks && (
          <ul className="mt-5 space-y-2 text-sm">
            {r.relatedLinks.map((l: any) => (
              <li key={l.href}><Link href={l.href} className="text-primary underline underline-offset-2">{l.label}</Link></li>
            ))}
          </ul>
        )}
      </section>

      {/* CTA */}
      {affiliateLinks[r.slug] ? (
        <div className="rounded-2xl border border-border bg-surface-alt p-6 text-center">
          <p className="text-sm text-text-secondary mb-4">公式サイトで対応エリアや見積もりの流れを確認できます。<span className="ml-1 text-xs text-text-muted">［PR］</span></p>
          <div
            className="[&_a]:inline-flex [&_a]:items-center [&_a]:justify-center [&_a]:px-6 [&_a]:py-3 [&_a]:rounded-xl [&_a]:bg-primary [&_a]:text-white [&_a]:font-bold hover:[&_a]:opacity-90"
            dangerouslySetInnerHTML={{ __html: affiliateLinks[r.slug] }}
          />
          <p className="mt-3 text-xs text-text-muted">本ページにはPR（広告）を含みます。掲載情報は{r.updatedAt}時点のものです。</p>
        </div>
      ) : r.officialUrl ? (
        <div className="rounded-2xl border border-border bg-surface-alt p-6 text-center">
          <p className="text-sm text-text-secondary mb-4">公式サイトで対応エリアや見積もりの流れを確認できます。</p>
          <a href={r.officialUrl} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-primary text-white font-bold hover:opacity-90 transition-opacity">
            {r.companyName} 公式サイト
          </a>
          <p className="mt-3 text-xs text-text-muted">本ページにはPR（広告）を含む場合があります。掲載情報は{r.updatedAt}時点のものです。</p>
        </div>
      ) : (
        <div className="rounded-2xl border border-border bg-surface-alt p-6 text-center">
          <p className="text-sm text-text-secondary">現在、公式サイトの稼働が確認できないため、リンクは掲載していません。ご利用前に、最新の提供状況をご確認ください。</p>
          <p className="mt-3 text-xs text-text-muted">掲載情報は{r.updatedAt}時点のものです。</p>
        </div>
      )}

      <div className="mt-8 flex flex-wrap gap-4 text-sm">
        <Link href="/review/" className="text-primary hover:underline">他の業者の口コミ・評判を見る</Link>
        <Link href="/ranking/" className="text-primary hover:underline">床メンテナンス業者ランキングを見る</Link>
      </div>
    </article>
  );
}
