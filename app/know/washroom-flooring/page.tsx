import Link from "next/link";
import KnowArticle from "@/app/components/KnowArticle";

const CHECKED = "2026年12月15日";

const faqs = [
  {
    q: "洗面所の床材は何がおすすめですか？",
    a: "DAIKENは、湿気がこもりやすい洗面所や脱衣室には、耐水性や防汚性にすぐれたフロアタイルなどの床材が適しているとし、高齢者や小さな子どもがいる家庭には、クッション性があり歩行しやすいクッションフロアもすすめています。",
  },
  {
    q: "洗面所に天然の大理石は使えますか？",
    a: "DAIKENは、天然の大理石は多孔質で水分を吸収しやすく、酸性・アルカリ性に弱いため、洗面所やトイレなどの床には不向きとしています。大理石の見た目にしたい場合は、水分を吸収しにくい磁器製の大理石調タイルや、大理石調のシート床材が選択肢になります。",
  },
  {
    q: "洗面所の床にフローリングを使ってもよいですか？",
    a: "水濡れに配慮した製品を選ぶ方法があります。たとえばDAIKENの「イエリアフロア セレクト スクエア」「イエリアフロア セレクト 石目柄」は水濡れに配慮した床材ですが、いずれも水がかかったときは直ちに拭き取るよう注意書きがあります。",
  },
  {
    q: "置くだけの床材なら自分で洗面所の床を替えられますか？",
    a: "DAIKENは、裏面に滑り止めが付いた置くだけの大理石調タイルや、貼って剥がせるシートなどDIYできる製品もある一方、下地の床の素材や状態によってはうまく固定できなかったりズレたりすることがあり、自分で取り付けるのは決して簡単ではないとしています。",
  },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export const metadata = {
  title: "洗面所の床材の選び方｜フロアタイル・クッションフロア・水濡れに配慮したフローリングの違い",
  alternates: { canonical: "/know/washroom-flooring/" },
  description:
    "洗面所・脱衣室の床材は、耐水性と防汚性にすぐれたフロアタイル、クッション性のあるクッションフロア、水濡れに配慮したフローリングが候補です。天然大理石が向かない理由、床暖房との相性、DIYの注意を、DAIKENの公式情報で整理しました。",
};

export default function WashroomFlooringPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <KnowArticle
        crumb="洗面所の床材の選び方"
        h1="洗面所の床材の選び方｜フロアタイル・クッションフロア・水濡れに配慮したフローリング"
        lead={
          <>
            <p className="mb-3">
              湿気がこもりやすい洗面所・脱衣室の床材は、<strong>耐水性や防汚性にすぐれたフロアタイル</strong>が適しており、高齢者や小さな子どもがいる家庭には<strong>クッション性があり歩行しやすいクッションフロア</strong>もすすめられています（DAIKEN）。木目や石目の見た目にしたい場合は、水濡れに配慮したフローリングや大理石調の床材が候補になります。
            </p>
            <p>
              天然の大理石は水分を吸収しやすく、酸性・アルカリ性に弱いため洗面所には不向きです。床暖房のある洗面所では、床暖房に対応した床材かどうかも製品ごとに確認します。
            </p>
          </>
        }
        notice={`このページは、DAIKEN の公式記事（リフォームマガジン）・建築用語集・製品ページと、東リの床材FAQ（いずれも${CHECKED}確認）をもとに、当サイトが整理したものです。特定の製品の推奨や順位付けは行っていません。施工・お手入れは、使う床材の説明書をご確認ください。`}
        sections={[
          {
            heading: "洗面所に使われる床材の比較",
            tone: "amber",
            table: {
              head: ["床材", "洗面所での特徴", "注意すること"],
              rows: [
                ["フロアタイル（ポリ塩化ビニル製）", "耐水性・防汚性にすぐれ、湿気がこもりやすい洗面所・脱衣室に適する", "目地にこぼれた水は放置せず拭き取る"],
                ["クッションフロア", "ビニール系シートの間に発泡塩化ビニールを挟んだクッション性のある床材。撥水性・耐水性にすぐれ、足への衝撃負担が少ない。他の床材と比べて安価", "滑り止めマットなどのゴム製品に触れると変色（ゴム汚染）することがあり、後から取り除けない。床材との間に紙や布を挟む（東リ）"],
                ["水濡れに配慮したフローリング", "木目や石目の見た目にでき、隣の部屋と床をそろえやすい", "水がかかったときは直ちに拭き取る"],
                ["大理石調タイル（磁器製）", "大理石より表面が硬く、傷が付きにくい。水分を吸収しにくく汚れにくい", "下地に接着して目地を充填する製品は施工の難易度が高い"],
                ["天然の大理石", "独特の光沢とマーブル模様", "多孔質で水分を吸収しやすく、酸性・アルカリ性に弱い。洗面所やトイレの床には不向き"],
              ],
              caption: "DAIKEN「水回りとはどこのこと？」「“大理石調の床材”でトイレの床リフォーム！」、建築用語集「クッションフロア」と東リ 床材FAQの記載を当サイトがまとめたものです。",
            },
          },
          {
            heading: "家族構成と使い方で選ぶ",
            list: [
              "高齢者や小さな子どもがいる：クッション性があり歩行しやすいクッションフロアが候補（DAIKEN）",
              "汚れやすさ・湿気を重視する：耐水性・防汚性にすぐれたフロアタイルが候補（DAIKEN）",
              "見た目をそろえたい：トイレや洗面所で、廊下などと同じ床材にして空間のつながりを意識したい場合はフローリングが選ばれる（DAIKEN）",
              "デザインだけで決めない：毎日使う水回りの内装材は、掃除のしやすさや使い勝手も重視する（DAIKEN）",
            ],
          },
          {
            heading: "水濡れに配慮した床材の例（DAIKEN）",
            table: {
              head: ["製品", "主な性能表示", "注意書き"],
              rows: [
                ["イエリアフロア セレクト スクエア", "水濡れに配慮・汚れを拭き取りやすい・ワックス不要・凹み傷やすり傷が付きにくい", "床暖房の仕上げ材には使用しない。捨て張り工法専用。メーカー希望小売価格 17,280円/㎡（消費税・施工費別、2026年6月現在）"],
                ["イエリアフロア セレクト 石目柄（鏡面調）", "床暖房に対応・水濡れに配慮・ワックス不要・凹み傷やすり傷が付きにくい", "鏡面調塗装仕上げのため生活上の傷が目立ちやすい"],
              ],
              caption: "DAIKEN の製品ページと記事の記載です。どちらも水がかかったときは直ちに拭き取るよう案内されています。ワックスを掛けると、ワックス膜により床材表面本来の性能や質感が損なわれるとされています。",
            },
            note: <>床暖房の洗面所では、床材ごとに床暖房への対応が分かれます。選ぶ前に製品ページの表示をご確認ください。</>,
          },
          {
            heading: "リフォームを考えるタイミング",
            paras: [
              "DAIKENは、水回りのリフォーム時期の目安を一般的に10〜15年としたうえで、排水口や排水管の詰まり・水漏れ、換気扇の機能低下、掃除をしても取れないカビや水垢などがあれば、年数だけで判断せずリフォームを検討するようすすめています。",
              "置くだけの床材や貼って剥がせるシートでDIYする方法もありますが、下地の床の素材や状態によってはうまく固定できなかったりズレたりすることがあるとされています。",
            ],
            note: (
              <>
                置くだけの床材は<Link href="/know/floor-tile-overlay/" className="underline">フロアタイルの重ね貼り・置くだけ施工</Link>、ワックスの要否と日常の手入れは<Link href="/know/toilet-sanitary-floor/" className="underline">トイレ・洗面所の床にワックスは必要か</Link>で説明しています。
              </>
            ),
          },
          {
            heading: "よくある質問",
            cards: faqs.map((f) => ({ t: f.q, b: f.a })),
          },
        ]}
        primary={{ href: "/know/toilet-sanitary-floor/", label: "洗面所の床の手入れを見る" }}
        secondary={{ href: "/know/toilet-flooring/", label: "トイレの床材の選び方を見る" }}
        related={[
          { href: "/know/toilet-sanitary-floor/", label: "トイレ・洗面所の床にワックスは必要か" },
          { href: "/know/floor-material-types/", label: "床材の種類と特徴" },
          { href: "/know/toilet-flooring/", label: "トイレの床材の選び方" },
          { href: "/know/kitchen-flooring/", label: "キッチンの床リフォームと床材" },
          { href: "/floor/cushion-floor/", label: "クッションフロアのメンテナンス" },
          { href: "/know/floor-tile-overlay/", label: "フロアタイルの重ね貼り・置くだけ施工" },
          { href: "/floor/marble/", label: "大理石のメンテナンス" },
        ]}
        sources={[
          { label: "DAIKEN「水回りとはどこのこと？ 水回りリフォームのタイミングや注意点 おしゃれな床材も！」", href: "https://www.daiken.jp/reform/magazine/article/20250707d.html", checked: CHECKED },
          { label: "DAIKEN「“大理石調の床材”でトイレの床リフォーム！ 洗面所・トイレ・キッチンがホテルライクに」", href: "https://www.daiken.jp/reform/magazine/article/20190927a.html", checked: CHECKED },
          { label: "DAIKEN 建築用語集「クッションフロア」", href: "https://www.daiken.jp/buildingmaterials/glossary/materials/cushionfloor/", checked: CHECKED },
          { label: "DAIKEN 製品ページ「イエリアフロア セレクト スクエア」", href: "https://www.daiken.jp/dcata/series/3pmcbyGyJ2yx6w1C8W7ZTph/Flooring/DecorSheet/IeriaFloorSelectSquare/", checked: CHECKED },
          { label: "DAIKEN「トイレの床の選び方　掃除が楽になるコツ、おすすめの床材」", href: "https://www.daiken.jp/buildingmaterials/flooring/columnipe/006/", checked: CHECKED },
          { label: "東リ 床材FAQ「ビニル床タイルは、トイレの床材に使えますか。」", href: "https://www.toli.co.jp/faq/floor/18.html", checked: CHECKED },
          { label: "東リ 床材FAQ「クッションフロアが変色したときの対応策は？」", href: "https://www.toli.co.jp/faq/floor/13.html", checked: CHECKED },
        ]}
      />
    </>
  );
}
