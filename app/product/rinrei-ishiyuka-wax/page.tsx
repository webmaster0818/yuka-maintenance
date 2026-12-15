import Link from "next/link";
import KnowArticle from "@/app/components/KnowArticle";

const faqs = [
  {
    q: "石床用樹脂ワックスはどんな床に使えますか？",
    a: "リンレイは用途を、ツヤのない天然石（大理石・御影石・玄晶石等）、テラゾー、ツヤのない磁器タイル、コンクリート等の石質床としています。屋内の床専用です。",
  },
  {
    q: "ツヤのある大理石や磁器タイルに使えますか？",
    a: "使えません。リンレイは、鏡面仕上げの天然石、ツヤのある磁器タイル、テラコッタタイル、特殊な表面仕上げの石質床には使えないとしています。直接雨があたる所や水が流れ込むような所にも塗布しないよう案内しています。",
  },
  {
    q: "耐久性と使用量の目安は？",
    a: "公式の性能表では耐久性は約6ヶ月、乾燥時間は約30分です。1Lで天然石等は約30畳分、コンクリート等は約10畳分が目安で、はじめて塗るときは2回塗り、2回目以降は1回塗りとしています。",
  },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export const metadata = {
  title: "リンレイ「石床用樹脂ワックス」｜使える石床・タイルと使えない床",
  alternates: { canonical: "/product/rinrei-ishiyuka-wax/" },
  description:
    "リンレイ「石床用樹脂ワックス」は、屋内の玄関やテラスのツヤのない天然石・テラゾー・ツヤのない磁器タイル・コンクリート用の水性樹脂ワックスです（耐久性 約6ヶ月）。鏡面仕上げの石やツヤのある磁器タイルには使えません。使い方と、LIXILの床タイルのお手入れの案内もあわせて整理しました。",
};

export default function IshiyukaWaxPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <KnowArticle
        crumbParent="ワックス製品"
        crumb="リンレイ 石床用樹脂ワックス"
        h1="リンレイ「石床用樹脂ワックス」｜使える石床・タイルと使えない床"
        lead={
          <>
            <p className="mb-3">
              「石床用樹脂ワックス」は、株式会社リンレイの家庭用の<strong>水性（樹脂系）の床用ワックス</strong>で、屋内の玄関やテラスの石材質の床用です。
              使えるのは<strong>ツヤのない</strong>天然石（大理石・御影石・玄晶石等）、テラゾー、ツヤのない磁器タイル、コンクリート等で、<strong>鏡面仕上げの天然石やツヤのある磁器タイルには使えません</strong>。
            </p>
            <p>
              公式の性能表では耐久性 約6ヶ月、乾燥時間 約30分です。このページでは、リンレイ公式の製品ページをもとに、使える床・使い方を整理し、ワックスを使わないタイルのお手入れの案内（LIXIL）もあわせて紹介します。
            </p>
          </>
        }
        notice="このページはリンレイ公式の製品ページとLIXIL公式のお手入れページ（いずれも2026年11月1日確認）をもとにしています。価格は公式の製品ページに掲載がないため記載していません。"
        sections={[
          {
            heading: "製品の概要",
            tone: "amber",
            table: {
              head: ["項目", "公式の表示"],
              rows: [
                ["品名", "床用ワックス"],
                ["種類", "水性（樹脂系）"],
                ["成分", "合成樹脂（アクリル樹脂）、水"],
                ["正味量", "1L"],
                ["使用量の目安", "天然石等 約30畳分、コンクリート等 約10畳分。はじめて塗るときは2回塗り、2回目以降は1回塗り"],
                ["耐久性", "約6ヶ月"],
                ["乾燥時間", "約30分"],
                ["性能表（5段階）", "ツヤ 3／耐キズ性 3／塗りやすさ 4"],
              ],
              caption: "性能表の星の数は、リンレイ公式の製品ページの表示を数値にしたものです。",
            },
          },
          {
            heading: "使える床・使えない床",
            table: {
              head: ["区分", "リンレイの記載"],
              rows: [
                ["用途", "ツヤのない天然石（大理石・御影石・玄晶石等）、テラゾー・ツヤのない磁器タイル・コンクリート等の石質床。屋内の床専用"],
                ["特長で挙げている床材", "ツヤのない天然石（大理石・御影石・玄晶石等）、テラゾー、ツヤのない磁器タイル、コンクリート、レンガ"],
                ["使えない床", "鏡面仕上げの天然石、ツヤのある磁器タイル、テラコッタタイル、特殊な表面仕上げの石質床"],
                ["塗らない場所", "直接雨があたる所や水が流れ込むような所"],
              ],
            },
            after: [
              "床の材質により質感の変化や密着しないものがあるため、必ず目立たない所で試してから使うよう案内されています。",
            ],
          },
          {
            heading: "使い方",
            steps: [
              { title: "汚れを落とす", body: "「オール床クリーナー（別売）」等の床用洗剤でタワシ等を使い、汚れを落とします。" },
              { title: "水洗いしてよく乾かす", body: "水洗いをして床の洗剤分を取り除き、よく乾かします。コンクリート等吸い込みの多い床は2〜3時間置くよう案内されています。" },
              { title: "薄くムラなく塗る", body: "床1㎡に対して直径15cm（約30mL）、コンクリート等は直径40cm（約80mL）程まき、布で軽くなでるように薄くムラなく塗ります。厚塗りは避けます。" },
              { title: "完全に乾かす（約30分）", body: "初めて塗るときは合計2回塗ります。ツヤ出しのためのカラ拭きはいりません。" },
            ],
            after: [
              "普段のお手入れは、はき掃除で、ひどい汚れには「オール床クリーナー」を使うよう案内されています。アルコール・薬剤・食器用洗剤等でツヤが落ちる場合があるとしています。",
            ],
          },
          {
            heading: "ワックスを使わないタイルのお手入れ（LIXILの案内）",
            paras: [
              "タイルの床をワックスなしで手入れする方法として、LIXILは玄関の床タイルについて、砂やほこりはホウキで掃き、泥汚れは絞った雑巾での拭き掃除か、水をかけてたわしやデッキブラシでこすり洗いするよう案内しています。落ちにくい汚れは中性洗剤を薄めてこすり落とし、洗浄後は汚染水をきれいに拭き取るとしています（そのまま放置すると汚れが再付着する原因になる）。今回確認したLIXILの床タイルのお手入れページには、ワックスがけの手順は記載されていません。",
            ],
            note: (
              <>
                タイル床全般は<Link href="/floor/tile/" className="underline">タイル床のガイド</Link>、大理石は<Link href="/floor/marble/" className="underline">大理石の床のガイド</Link>、LIXILの案内の詳細は<Link href="/maker/lixil/" className="underline">LIXILの床のお手入れ</Link>をご覧ください。
              </>
            ),
          },
          {
            heading: "よくある質問",
            cards: faqs.map((f) => ({ t: f.q, b: f.a })),
          },
        ]}
        primary={{ href: "/floor/marble/", label: "大理石の床のガイド" }}
        secondary={{ href: "/floor/tile/", label: "タイル床のガイド" }}
        related={[
          { href: "/trouble/marble-stain/", label: "大理石の床のシミ" },
          { href: "/floor/terracotta/", label: "テラコッタの床とは" },
          { href: "/product/rinrei-all/", label: "リンレイ オール" },
          { href: "/product/rinrei-wax-hagashi-jouzu/", label: "ワックスはがし上手" },
          { href: "/maker/lixil/", label: "LIXILの床のお手入れ" },
          { href: "/know/vinyl-tile-wax/", label: "フロアタイルとワックス" },
          { href: "/know/wax-types/", label: "ワックスの種類と選び方" },
          { href: "/know/store-office-floor/", label: "店舗・事務所の床清掃" },
          { href: "/service/wax/", label: "ワックスがけの内容" },
          { href: "/cost/diy-vs-pro/", label: "自分でやるか業者か" },
        ]}
        sources={[
          { label: "リンレイ「石床用樹脂ワックス」（家庭用製品）", href: "https://www.rinrei.co.jp/home_care/wax/05/ishiyuka.html", checked: "2026年11月1日" },
          { label: "LIXIL「玄関のタイルのお手入れ・お掃除方法」", href: "https://www.lixil.co.jp/support/clean/tile_06.htm", checked: "2026年11月1日" },
        ]}
      />
    </>
  );
}
