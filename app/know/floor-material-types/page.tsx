import Link from "next/link";
import KnowArticle from "@/app/components/KnowArticle";

const CHECKED = "2026年12月15日";

const faqs = [
  {
    q: "住宅でよく使われる床材の種類は？",
    a: "木質系のフローリング（無垢材の単層タイプ・複合フローリング・化粧シートタイプ）、塩化ビニル系のクッションフロアとフロアタイル、陶磁器製のタイル、タイルカーペット、畳などがあります。DAIKENの建築用語集では、フローリングは畳やカーペットに比べて手入れがしやすく、ダニやカビなどの心配が少ないことから人気があるとされています。",
  },
  {
    q: "フローリングにはどんな種類がありますか？",
    a: "DAIKENの建築用語集では、天然木の無垢材を使用した単層タイプ、合板に薄い木材を張り合わせた複合フローリング、化粧シートで特殊加工されたタイプなどがあるとされています。ほかに、階下への遮音性を高めたタイプや防汚対策がしてあるものもあります。",
  },
  {
    q: "Pタイルとフロアタイルは同じものですか？",
    a: "DAIKENの建築用語集では、Pタイルは塩化ビニル樹脂など硬質な素材を使ったプラスチック系床材で、コンポジションタイル・ホモジニアスタイルなどの種類があり、公共施設・商業施設・学校など土足で利用する空間で使われるとされています。住宅のフロアタイルも塩化ビニル樹脂製のタイル状の床材ですが、ワックスの要否は製品ごとに異なります。",
  },
  {
    q: "マンションで床材を替えるときの注意は？",
    a: "共同住宅などでは、リフォームの際にフローリングの遮音性の等級を指定しているケースがあるため、事前に管理規約などを確認します（DAIKEN 建築用語集）。",
  },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export const metadata = {
  title: "床材の種類と特徴｜フローリング・クッションフロア・フロアタイル・タイル・カーペットの違いとお手入れ",
  alternates: { canonical: "/know/floor-material-types/" },
  description:
    "住宅や施設で使われる床材の種類（フローリング・クッションフロア・フロアタイル・Pタイル・タイル・タイルカーペット・畳）と、それぞれの特徴・向いている場所・お手入れの考え方を、DAIKEN の建築用語集と公式記事で整理しました。床材ごとのメンテナンス方法のページにも進めます。",
};

export default function FloorMaterialTypesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <KnowArticle
        crumb="床材の種類と特徴"
        h1="床材の種類と特徴｜フローリング・クッションフロア・フロアタイル・タイル・カーペットの違い"
        lead={
          <>
            <p className="mb-3">
              住宅の床材は大きく、<strong>木質系のフローリング</strong>（無垢材の単層タイプ・複合フローリング・化粧シートタイプ）、<strong>塩化ビニル系のクッションフロア・フロアタイル</strong>、<strong>陶磁器製のタイル</strong>、<strong>タイルカーペット</strong>、<strong>畳</strong>に分かれます。施設の土足の床には、硬質なプラスチック系床材のPタイルも使われます。
            </p>
            <p>
              床材によって、水への強さ・クッション性・お手入れの方法（ワックスの要否など）が変わります。張り替えやメンテナンスを考える前に、まず今の床がどの種類かを確かめます。
            </p>
          </>
        }
        notice={`このページは、DAIKEN の建築用語集と公式記事（いずれも${CHECKED}確認）をもとに、当サイトが整理したものです。同じ種類の床材でも、製品によって性能やお手入れ方法が異なります。お使いの床材の取扱説明書をご確認ください。`}
        sections={[
          {
            heading: "主な床材の種類と特徴",
            tone: "amber",
            table: {
              head: ["床材", "特徴", "主に使われる場所"],
              rows: [
                ["フローリング（無垢材の単層タイプ）", "天然木の無垢材を使用した木質系床材", "洋室など"],
                ["フローリング（複合フローリング）", "合板に薄い木材を張り合わせたもの。遮音性を高めたタイプや防汚対策をしたものもある", "洋室・LDKなど"],
                ["フローリング（化粧シートタイプ）", "化粧シートで特殊加工されたもの", "洋室・LDK・水回り向けの製品もある"],
                ["クッションフロア", "ビニール系シートの間に発泡塩化ビニールを挟んだ多層構造でクッション性がある。他の床材と比べて安価で、撥水性・耐水性にすぐれる", "トイレなどの水回り、店舗・住宅"],
                ["フロアタイル（ポリ塩化ビニル製）", "タイル状の塩化ビニル系床材。水がかりや汚れに強い床材として挙げられている", "キッチン・洗面所・トイレなど"],
                ["Pタイル", "塩化ビニル樹脂など硬質な素材を使った高強度のプラスチック系床材。コンポジションタイル・ホモジニアスタイルなどの種類がある", "公共施設・商業施設・学校など土足の空間"],
                ["タイル", "粘土や石粉等を成型して焼き固めた仕上げ材（セラミックタイル）。耐久性が高い。継ぎ目の部分を目地という", "玄関・キッチン・トイレ・外装など"],
                ["タイルカーペット", "40〜50cm角にカットされたカーペット。表面はポリプロピレンやナイロンが多い。汚れた箇所だけ交換・洗濯できる", "オフィス・一般住宅"],
              ],
              caption: "DAIKEN 建築用語集「フローリング」「クッションフロア」「Pタイル」「タイル」「タイルカーペット」と、DAIKEN「水回りとはどこのこと？」の記載を当サイトがまとめたものです。",
            },
          },
          {
            heading: "場所ごとの選び方",
            list: [
              "キッチン：水や油を使うため、水がかりや汚れに強いフローリング、陶磁器製のタイル、フロアタイルなど（DAIKEN）",
              "洗面所・脱衣室：耐水性や防汚性にすぐれたフロアタイルなど。高齢者や小さな子どもがいる家庭にはクッションフロアも（DAIKEN）",
              "トイレ：汚れの拭き取りやすさや耐薬性のあるクッションフロアやフロアタイルなど（DAIKEN）",
              "マンション：共同住宅などでは、リフォームの際に遮音性の等級を指定しているケースがあるため、管理規約などを確認する（DAIKEN）",
            ],
            note: (
              <>
                場所ごとの詳しい選び方は<Link href="/know/kitchen-flooring/" className="underline">キッチンの床リフォームと床材</Link>、<Link href="/know/washroom-flooring/" className="underline">洗面所の床材の選び方</Link>、<Link href="/know/toilet-flooring/" className="underline">トイレの床材の選び方</Link>で説明しています。
              </>
            ),
          },
          {
            heading: "床材ごとのお手入れ・メンテナンスのページ",
            table: {
              head: ["床材", "当サイトのページ"],
              rows: [
                ["フローリング全般", <Link key="f" href="/know/flooring-types/" className="underline">フローリングの種類（無垢・挽き板・突板・シート）</Link>],
                ["無垢フローリング", <Link key="m" href="/know/muku-floor-care/" className="underline">無垢フローリングの手入れとワックス</Link>],
                ["突板フローリング", <Link key="t" href="/floor/tsukiita/" className="underline">突板フローリングとは</Link>],
                ["シートフローリング", <Link key="s" href="/know/sheet-flooring-coating/" className="underline">シートフローリングとフロアコーティング</Link>],
                ["クッションフロア", <Link key="c" href="/floor/cushion-floor/" className="underline">クッションフロアのメンテナンス</Link>],
                ["フロアタイル", <Link key="v" href="/know/vinyl-tile-wax/" className="underline">フロアタイルにワックスは必要？</Link>],
                ["Pタイル", <Link key="pt" href="/floor/p-tile/" className="underline">Pタイルとは（フロアタイルとの違いと石綿の確認）</Link>],
                ["長尺シート", <Link key="ls" href="/floor/long-vinyl-sheet/" className="underline">長尺シートとは（種類と厚み）</Link>],
                ["Pタイル・長尺シート", <Link key="p" href="/floor/chemical-floor/" className="underline">Pタイル・長尺シート（化学床）のワックスと剥離洗浄</Link>],
                ["タイル", <Link key="ti" href="/floor/tile/" className="underline">タイルのメンテナンス</Link>],
                ["タイルカーペット", <Link key="tc" href="/know/tile-carpet-care/" className="underline">タイルカーペットの洗い方と掃除の頻度</Link>],
                ["コルクタイル", <Link key="co" href="/floor/cork/" className="underline">コルクタイルの床とは</Link>],
                ["リノリウム", <Link key="l" href="/floor/linoleum/" className="underline">リノリウムの床</Link>],
                ["畳（和紙畳・樹脂畳）", <Link key="ta" href="/know/tatami-care/" className="underline">和紙畳・樹脂畳のお手入れ</Link>],
              ],
            },
          },
          {
            heading: "よくある質問",
            cards: faqs.map((f) => ({ t: f.q, b: f.a })),
          },
        ]}
        primary={{ href: "/know/flooring-replacement/", label: "張り替えの費用を見る" }}
        secondary={{ href: "/know/wax-or-coating/", label: "ワックスとコーティングの違いを見る" }}
        related={[
          { href: "/know/scratch-resistant-flooring/", label: "傷に強い床材の選び方" },
          { href: "/know/cheap-flooring/", label: "安い床材の比較" },
          { href: "/floor/spc/", label: "SPCフローリングとは" },
          { href: "/floor/terracotta/", label: "テラコッタの床とは" },
          { href: "/know/kitchen-flooring/", label: "キッチンの床リフォームと床材" },
          { href: "/know/washroom-flooring/", label: "洗面所の床材の選び方" },
          { href: "/know/toilet-flooring/", label: "トイレの床材の選び方" },
          { href: "/know/flooring-replacement/", label: "フローリング張り替えの費用" },
          { href: "/know/entrance-flooring/", label: "玄関の床リフォームと床材" },
          { href: "/know/no-wax-floor/", label: "ワックスができない床材" },
          { href: "/know/floor-reform-subsidy/", label: "床リフォームの補助金" },
        ]}
        sources={[
          { label: "DAIKEN 建築用語集「フローリング」", href: "https://www.daiken.jp/buildingmaterials/glossary/construction/flooring/", checked: CHECKED },
          { label: "DAIKEN 建築用語集「クッションフロア」", href: "https://www.daiken.jp/buildingmaterials/glossary/materials/cushionfloor/", checked: CHECKED },
          { label: "DAIKEN 建築用語集「Pタイル」", href: "https://www.daiken.jp/buildingmaterials/glossary/construction/p-tile/", checked: CHECKED },
          { label: "DAIKEN 建築用語集「タイル」", href: "https://www.daiken.jp/buildingmaterials/glossary/materials/tile/", checked: CHECKED },
          { label: "DAIKEN 建築用語集「タイルカーペット」", href: "https://www.daiken.jp/buildingmaterials/glossary/construction/tilecarpet/", checked: CHECKED },
          { label: "DAIKEN「水回りとはどこのこと？ 水回りリフォームのタイミングや注意点 おしゃれな床材も！」", href: "https://www.daiken.jp/reform/magazine/article/20250707d.html", checked: CHECKED },
        ]}
      />
    </>
  );
}
