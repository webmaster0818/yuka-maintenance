import Link from "next/link";
import KnowArticle from "@/app/components/KnowArticle";

const CHECKED = "2026年12月15日";

const faqs = [
  {
    q: "キッチンの床材は何を選べばよいですか？",
    a: "DAIKENは、水や油を使用するキッチンの床材には、水がかりや汚れに強いフローリングや陶磁器製のタイル、ポリ塩化ビニル製のフロアタイルなどを選ぶようすすめています。LDKの場合は、リビングやダイニングと調和が取れる床材にすると空間全体に統一感が生まれ、より広く感じられるとしています。",
  },
  {
    q: "キッチンの床だけ別の床材にしてもよいですか？",
    a: "できますが、LDKではリビング・ダイニングと調和の取れる床材にすると統一感が出るとされています（DAIKEN）。同じシリーズで色柄を変える方法もあり、DAIKENは大理石調の床材で、キッチンには明るい色柄、洗面所にはグレー系といったように場所ごとに色柄を変える例を紹介しています。",
  },
  {
    q: "マンションのキッチンの床を張り替えるときに確認することは？",
    a: "管理規約です。国土交通省のマンション標準管理規約（単棟型）では、共用部分や他の専有部分に影響を与えるおそれのある修繕等は、あらかじめ理事長に申請して承認を受けることとし、そのコメントで具体例として「床のフローリング」を挙げています。床材の遮音性能が規定されている場合もあるため、管理組合に確認します。",
  },
  {
    q: "キッチンの床に天然の大理石は向いていますか？",
    a: "DAIKENは、天然の大理石は非常に重量があり高額なうえ、床暖房での利用も難しく、一般住宅には採用しにくい素材としています。また、多孔質で水分を吸収しやすく、酸性・アルカリ性に弱いとされています。大理石の見た目にしたい場合は、大理石調のタイルやシート床材が選択肢になります。",
  },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export const metadata = {
  title: "キッチンの床リフォームと床材の選び方｜フローリング・タイル・フロアタイル・クッションフロアの違い",
  alternates: { canonical: "/know/kitchen-flooring/" },
  description:
    "キッチンの床リフォームでは、水・油の汚れに強いフローリング、陶磁器製タイル、フロアタイル、クッションフロアが候補です。床材ごとの特徴、LDKでの統一感、床暖房との相性、マンションの管理規約の確認を、DAIKENと国土交通省の公式情報で整理しました。",
};

export default function KitchenFlooringPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <KnowArticle
        crumb="キッチンの床リフォームと床材"
        h1="キッチンの床リフォームと床材の選び方｜水・油汚れに強い床材の違い"
        lead={
          <>
            <p className="mb-3">
              水や油を使用するキッチンの床材には、<strong>水がかりや汚れに強いフローリング、陶磁器製のタイル、ポリ塩化ビニル製のフロアタイル</strong>などがすすめられています（DAIKEN）。クッション性のあるクッションフロアは、重いものを落としても床材が傷みにくく、他の床材と比べて安価です。
            </p>
            <p>
              LDKでは、リビング・ダイニングと調和が取れる床材にすると空間に統一感が生まれ、広く感じられます。マンションでは、床を張り替える前に管理規約で申請の要否と遮音性能の規定を確認します。
            </p>
          </>
        }
        notice={`このページは、DAIKEN の公式記事（リフォームマガジン）・建築用語集・製品ページと、国土交通省「マンション標準管理規約（単棟型）コメント」（いずれも${CHECKED}確認）をもとに、当サイトが整理したものです。特定の製品の推奨や順位付けは行っていません。施工方法は、使う床材の施工説明書をご確認ください。`}
        sections={[
          {
            heading: "キッチンに使われる床材の比較",
            tone: "amber",
            table: {
              head: ["床材", "キッチンでの特徴", "注意すること"],
              rows: [
                ["フローリング（水がかり・汚れに強いもの）", "LDKのリビング・ダイニングと床をそろえやすい", "水がかりに配慮した製品でも、水がかかったら直ちに拭き取る"],
                ["陶磁器製のタイル", "粘土や石粉等を成型して焼き固めた仕上げ材で、耐久性が高い", "継ぎ目（目地）がある"],
                ["フロアタイル（ポリ塩化ビニル製）", "水がかりや汚れに強い床材として挙げられている", "目地にこぼれた水分を放置すると下地に浸透し、はがれなどの不具合が起こるおそれがある（東リ・トイレでの使用についての案内）"],
                ["クッションフロア", "クッション性があり足への衝撃負担が少ない。重いものを落としても床材が傷みにくい。撥水性・耐水性にすぐれ、他の床材と比べて安価", "ゴム製品に触れると変色（ゴム汚染）することがある"],
              ],
              caption: "DAIKEN「水回りとはどこのこと？」、建築用語集「クッションフロア」「タイル」、東リ 床材FAQの記載を当サイトがまとめたものです。",
            },
          },
          {
            heading: "床材を選ぶときに確かめること",
            list: [
              "LDKの統一感：リビングやダイニングと調和が取れる床材にすると、空間全体に統一感が生まれ、より広く感じられる（DAIKEN）",
              "掃除のしやすさ：毎日使う水回りの内装材は、デザインだけでなく掃除のしやすさや使い勝手も重視する（DAIKEN）",
              "床暖房との相性：床暖房に対応する床材と、床暖房の仕上げ材に使えない床材がある。DAIKENの「イエリアフロア セレクト 石目柄（鏡面調）」は床暖房に対応し、寒い時期に暖かくしたいキッチンに適するとされる一方、「イエリアフロア セレクト スクエア」は床暖房の仕上げ材には使用しないよう案内されている",
              "実物を見る：カタログだけでは質感や色味を判断しにくいため、販売店やショールームで実物を確かめる（DAIKEN）",
            ],
          },
          {
            heading: "マンションでキッチンの床を張り替える前に",
            steps: [
              { title: "管理規約で申請の要否を確かめる", body: "国土交通省のマンション標準管理規約（単棟型）第17条は、共用部分や他の専有部分に影響を与えるおそれのある修繕等を行うときは、あらかじめ理事長に申請し承認を受けることとしています。コメントでは、その具体例に「床のフローリング」が挙げられています。" },
              { title: "遮音性能の規定を確かめる", body: "DAIKENは、マンションでは管理規約で床材の遮音性能が規定されていることが多いため、まず管理組合に確認するようすすめています。" },
              { title: "施工方法が決まっている床材は説明書に従う", body: "DAIKENの「イエリアフロア セレクト スクエア」は捨て張り工法専用で、床下地が床として充分な強度を持つよう施工されていることを確認してから施工するよう案内されています。" },
            ],
            note: (
              <>
                張り替えと重ね張りの違いや費用の分布は<Link href="/know/flooring-replacement/" className="underline">フローリング張り替えの費用</Link>と<Link href="/know/flooring-overlay/" className="underline">フローリングの重ね張り</Link>、使える補助制度は<Link href="/know/floor-reform-subsidy/" className="underline">床リフォームの補助金</Link>で説明しています。
              </>
            ),
          },
          {
            heading: "大理石調の床材をキッチンに使う場合",
            paras: [
              "DAIKENは、天然の大理石は非常に重量があり高額なうえ、床暖房での利用も難しく、一般住宅には採用しにくい素材としています。代わりに、大理石模様をプリントした磁器製の大理石調タイル（大理石より表面が硬く、水分を吸収しにくい）や、天然大理石の質感を再現したシート床材が紹介されています。",
              "DAIKENの「イエリアフロア セレクト 石目柄（鏡面調）」は、ワックスがけが不要で水濡れに配慮され、家具などによる凹みやすり傷が付きにくいとされています。ただし鏡面調塗装仕上げのため、生活上の傷が目立ちやすい製品と明記されています。",
            ],
          },
          {
            heading: "よくある質問",
            cards: faqs.map((f) => ({ t: f.q, b: f.a })),
          },
        ]}
        primary={{ href: "/know/flooring-replacement/", label: "張り替えの費用を見る" }}
        secondary={{ href: "/know/washroom-flooring/", label: "洗面所の床材の選び方を見る" }}
        related={[
          { href: "/know/kitchen-floor-cleaning/", label: "キッチンの床掃除（油汚れの落とし方）" },
          { href: "/know/entrance-flooring/", label: "玄関の床リフォームと床材" },
          { href: "/know/washroom-flooring/", label: "洗面所の床材の選び方" },
          { href: "/know/floor-material-types/", label: "床材の種類と特徴" },
          { href: "/know/toilet-flooring/", label: "トイレの床材の選び方" },
          { href: "/know/flooring-replacement/", label: "フローリング張り替えの費用" },
          { href: "/know/floor-reform-subsidy/", label: "床リフォームの補助金" },
          { href: "/floor/cushion-floor/", label: "クッションフロアのメンテナンス" },
          { href: "/floor/tile/", label: "タイルのメンテナンス" },
        ]}
        sources={[
          { label: "DAIKEN「水回りとはどこのこと？ 水回りリフォームのタイミングや注意点 おしゃれな床材も！」", href: "https://www.daiken.jp/reform/magazine/article/20250707d.html", checked: CHECKED },
          { label: "DAIKEN「“大理石調の床材”でトイレの床リフォーム！ 洗面所・トイレ・キッチンがホテルライクに」", href: "https://www.daiken.jp/reform/magazine/article/20190927a.html", checked: CHECKED },
          { label: "DAIKEN 建築用語集「クッションフロア」", href: "https://www.daiken.jp/buildingmaterials/glossary/materials/cushionfloor/", checked: CHECKED },
          { label: "DAIKEN 建築用語集「タイル」", href: "https://www.daiken.jp/buildingmaterials/glossary/materials/tile/", checked: CHECKED },
          { label: "DAIKEN 製品ページ「イエリアフロア セレクト スクエア」", href: "https://www.daiken.jp/dcata/series/3pmcbyGyJ2yx6w1C8W7ZTph/Flooring/DecorSheet/IeriaFloorSelectSquare/", checked: CHECKED },
          { label: "DAIKEN「畳をフローリングにリフォームするなら床の防音を！」", href: "https://www.daiken.jp/reform/magazine/article/20230425a.html", checked: CHECKED },
          { label: "東リ 床材FAQ「ビニル床タイルは、トイレの床材に使えますか。」", href: "https://www.toli.co.jp/faq/floor/18.html", checked: CHECKED },
          { label: "東リ 床材FAQ「クッションフロアが変色したときの対応策は？」", href: "https://www.toli.co.jp/faq/floor/13.html", checked: CHECKED },
          { label: "国土交通省「マンション標準管理規約（単棟型）コメント」（PDF）", href: "https://www.mlit.go.jp/jutakukentiku/house/content/002048162.pdf", checked: CHECKED },
        ]}
      />
    </>
  );
}
