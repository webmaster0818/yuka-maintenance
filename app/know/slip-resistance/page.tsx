import Link from "next/link";
import KnowArticle from "@/app/components/KnowArticle";

const CHECKED = "2026年12月15日";

const faqs = [
  {
    q: "滑り抵抗係数（C.S.R）は、大きいほど滑りにくいのですか？",
    a: "はい。鳥取県の資料「滑りにくい床材」は、滑り抵抗係数が大きいほど滑りにくく、小さいほど滑りやすいと説明しています。ただし、同じ床材でも水や砂の付着、履物の底の材質によって値は変わります。",
  },
  {
    q: "廊下やトイレの床は、どのくらいの値が目安ですか？",
    a: "国土交通省の建築設計標準（付録）は、日本建築学会の推奨値（案）として、履物を履いて歩く屋内の通路・階段の踏面・便所・洗面所の床は C.S.R=0.4以上、客室の床は C.S.R=0.3以上を示しています。",
  },
  {
    q: "浴室のように素足で歩く床はどう考えますか？",
    a: "素足の場合は、JIS A 1509-12 で測る滑り抵抗値（C.S.R・B）を使います。大量の水や石けん水がかかる大浴場・プールサイド・更衣室の床は C.S.R・B=0.7以上、客室の浴室・シャワー室の床は C.S.R・B=0.6以上が推奨値（案）です。",
  },
  {
    q: "完成後に床が滑りやすくなることはありますか？",
    a: "あります。建築設計標準は、床の滑りは歩行や清掃に伴う摩耗によって竣工時から変化するため、そのことに留意してメンテナンスを行うことが望ましいとしています。",
  },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export const metadata = {
  title: "滑り抵抗係数（C.S.R）とは｜床の滑りにくさの指標と推奨値を国土交通省の資料で確認",
  alternates: { canonical: "/know/slip-resistance/" },
  description:
    "滑り抵抗係数（C.S.R）は、JIS A 1454 の滑り性試験で測る床の滑りにくさの指標で、値が大きいほど滑りにくくなります。通路・トイレは0.4以上、客室は0.3以上などの推奨値（案）と、素足の床の C.S.R・B、摩耗や清掃による変化を、国土交通省の建築設計標準と鳥取県の資料で整理しました。",
};

export default function SlipResistancePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <KnowArticle
        crumb="滑り抵抗係数（C.S.R）"
        h1="滑り抵抗係数（C.S.R）とは｜床の滑りにくさの指標と推奨値"
        lead={
          <>
            <p className="mb-3">
              滑り抵抗係数（C.S.R）は、<strong>JIS A 1454（高分子系張り床材試験方法）の滑り性試験で測る、床の滑りにくさの指標</strong>です。<strong>値が大きいほど滑りにくく、小さいほど滑りやすい</strong>床になります。
            </p>
            <p>
              国土交通省の建築設計標準（付録）は、日本建築学会の推奨値（案）として、<strong>屋内の通路・階段・トイレ・洗面所の床は C.S.R=0.4以上、客室の床は0.3以上</strong>を示しています。素足で歩く浴室などは、別の指標（C.S.R・B）で考えます。
            </p>
          </>
        }
        notice={`このページは、国土交通省「高齢者、障害者等の円滑な移動等に配慮した建築設計標準」の付録と、鳥取県の資料「滑りにくい床材」（いずれも${CHECKED}確認）をもとに、当サイトが整理したものです。床材ごとの値は、床材メーカーのカタログや試験成績書でご確認ください。`}
        sections={[
          {
            heading: "履物を履いて歩く床の推奨値（案）",
            tone: "amber",
            table: {
              head: ["場所", "推奨値（案）"],
              rows: [
                ["敷地内の通路、建築物の出入口、屋内の通路、階段の踏面・踊場、便所・洗面所の床", "C.S.R=0.4以上"],
                ["傾斜路（傾斜角：θ）", "C.S.R－sinθ=0.4以上"],
                ["客室の床", "C.S.R=0.3以上"],
              ],
              caption: "国土交通省の建築設計標準（付録 4.1.2 表－1）に掲載された、日本建築学会 材料施工委員会 内外装工事運営委員会 床工事WG『床の性能評価方法の概要と性能の推奨値（案）』（2008年6月）の値です。",
            },
          },
          {
            heading: "素足で歩く床の推奨値（案）",
            paras: [
              "大量の水や石けん水がかかる床で素足で歩く場合は、JIS A 1509-12（陶磁器質タイル試験方法－第12部：耐滑り性試験方法）で測る滑り抵抗値（C.S.R・B）を指標にします。",
            ],
            table: {
              head: ["場所", "推奨値（案）"],
              rows: [
                ["浴室（大浴場）、プールサイド、シャワー室・更衣室の床", "C.S.R・B=0.7以上"],
                ["客室の浴室・シャワー室の床", "C.S.R・B=0.6以上"],
              ],
              caption: "国土交通省の建築設計標準（付録 4.2.2 表－2）。出典は表－1と同じ日本建築学会の推奨値（案）です。",
            },
            after: [
              "建築設計標準は、素足で歩く可能性はあっても大量の水や石けん水がかからない床では、素足より靴下のほうが滑りやすい場合が多いため、滑り片を靴下とした C.S.R 値で安全側に評価できる可能性が高いとしています。",
            ],
          },
          {
            heading: "値が同じでも滑りやすさが変わる条件",
            list: [
              "滑り抵抗係数は素材固有のものですが、水や砂などが付着するといった表面の状態や、履物の底の材質によって変化します（鳥取県）",
              "転倒事故は、水や砂が付いたときや履物が変わったときに、通常時との値の差が大きい床材で多く起きています。乾いていても湿っていても値の差が小さい床材ほど、転倒の可能性が低くなります（鳥取県）",
              "カタログの値を見るときは、下足（靴・サンダル）・上足（靴下・スリッパ）・素足のどれを想定した試験か、雨掛かりやほこり・水分・油の有無を確認します（建築設計標準）",
              "同じ床の中で滑り抵抗に大きな差がある材料を組み合わせると、滑りやつまずきの危険が大きくなります（建築設計標準）",
              "高齢者などにとっては、床を滑りにくくしすぎると、つまずきの原因になることがあります（建築設計標準）",
            ],
          },
          {
            heading: "使っているうちの変化とメンテナンス",
            paras: [
              "建築設計標準は、床の滑りは歩行や清掃に伴う摩耗によって竣工時の状況から変化するため、そのことに留意してメンテナンスを行うことが望ましいとしています。床を改修する場合も、推奨値（案）を満たす材料・仕上げを採用することが望ましいとされています。",
              "あわせて、水たまりができないよう水勾配の確保や床下地の不陸調整にも留意すること、階段では踏面だけでなく段鼻の滑りも大きく影響するため滑りにくい段鼻材を選ぶことが示されています。",
            ],
            note: (
              <>
                ワックスの選び方は<Link href="/know/wax-types/" className="underline">フローリングワックスの違い</Link>、ペットの滑り対策は<Link href="/know/dog-floor-slip/" className="underline">犬がフローリングで滑るときの滑り止め</Link>、飲食店の床は<Link href="/facility/restaurant/" className="underline">飲食店の床</Link>のページで説明しています。
              </>
            ),
          },
          {
            heading: "よくある質問",
            cards: faqs.map((f) => ({ t: f.q, b: f.a })),
          },
        ]}
        primary={{ href: "/know/dog-floor-slip/", label: "床の滑り止めを比べる" }}
        secondary={{ href: "/know/wax-types/", label: "ワックスの種類を見る" }}
        related={[
          { href: "/know/entrance-flooring/", label: "玄関の床リフォームと床材" },
          { href: "/know/dog-floor-slip/", label: "犬がフローリングで滑るときの滑り止め" },
          { href: "/know/coating-merit/", label: "フロアコーティングのメリット" },
          { href: "/facility/restaurant/", label: "飲食店の床" },
          { href: "/facility/gym/", label: "体育館の床" },
          { href: "/know/toilet-sanitary-floor/", label: "トイレ・洗面所の床" },
        ]}
        sources={[
          { label: "国土交通省「高齢者、障害者等の円滑な移動等に配慮した建築設計標準」付録（PDF）", href: "https://www.mlit.go.jp/jutakukentiku/content/001892120.pdf", checked: CHECKED },
          { label: "国土交通省「建築物におけるバリアフリーについて」", href: "https://www.mlit.go.jp/jutakukentiku/jutakukentiku_house_fr_000049.html", checked: CHECKED },
          { label: "鳥取県「滑りにくい床材」（PDF）", href: "https://www.pref.tottori.lg.jp/secure/1397632/24_suberinikuiyukazai.pdf", checked: CHECKED },
        ]}
      />
    </>
  );
}
