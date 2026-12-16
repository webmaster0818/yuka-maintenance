import Link from "next/link";
import KnowArticle from "@/app/components/KnowArticle";

const CHECKED = "2026年12月17日";

const faqs = [
  {
    q: "フローリングで人気のオークとナラは同じ木ですか？",
    a: "どちらもコナラ属の木で、英語ではまとめてオークと呼ばれます。林産試験場の資料では、気乾比重は北海道のミズナラが0.68、北米のホワイトオークが0.77、レッドオークが0.70です。産地で重さや色が違うため、商品の産地と樹種名を確かめてください。",
  },
  {
    q: "バーチ、カバ、カバザクラは同じ木ですか？",
    a: "バーチはカバ類の英語名です。ウダイカンバは心材がサクラに似ているため、カバザクラと呼ばれて流通することがあります（林産試験場）。サクラとは別の木です。",
  },
  {
    q: "床暖房に使うなら、どの樹種がよいですか？",
    a: "樹種だけでは決められません。床暖房に対応した製品かどうかを確かめてください。林産試験場は、複合フローリングの表面材では、ナラがカバやブナより表面割れを起こしやすいと説明しています。",
  },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export const metadata = {
  title: "フローリングの樹種12種の比較｜重さ・伸び縮み・色の違いと選び方",
  alternates: { canonical: "/know/flooring-wood-species/" },
  description:
    "フローリングに使われるナラ・カバ・メープル・ブナ・クルミ・スギなど12樹種を、比重、含水率による伸び縮み、色と木目で比べました。幅90mmの板が動く量の計算と、ウォールナットなど北米産の木の数値も掲載しています。",
};

export default function FlooringWoodSpeciesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <KnowArticle
        crumb="フローリングの樹種"
        h1="フローリングの樹種12種の比較｜重さ・伸び縮み・色の違いと選び方"
        lead={
          <>
            <p className="mb-3">フローリングの樹種は、<strong>へこみにくさを優先するならナラ・カバ・メープルなどの重い広葉樹</strong>、<strong>足ざわりの軟らかさと暖かさを優先するならスギなどの軽い針葉樹</strong>が候補です。</p>
            <p>重い木は硬い反面、湿度による伸び縮みが大きい傾向があります。色の好みに加えて、比重と収縮率の2つの数値を見ると、住み始めてからの違いを予想しやすくなります。</p>
          </>
        }
        notice={`このページは、北海道立総合研究機構 林産試験場の「道産木材データベース」と技術資料（いずれも${CHECKED}確認）をもとに、当サイトが12樹種を同じ項目で並べたものです。同じ樹種でも、産地や年輪の幅で数値は変わります。`}
        sections={[
          {
            heading: "12樹種の重さ・伸び縮み・見た目",
            tone: "amber",
            table: {
              head: ["樹種", "気乾比重", "収縮率（含水率1％当たり）", "幅90mmの板の動き", "色・木目など"],
              rows: [
                ["アサダ", "0.73", "0.33％", "約1.5mm", "心材は紅褐色。重硬で緻密。フローリングには最適との評がある"],
                ["ミズナラ（ナラ）", "0.68", "0.35％", "約1.6mm", "心材は淡褐色。年輪がはっきりし、柾目に虎斑が出る"],
                ["ウダイカンバ（カバ）", "0.67", "0.31％", "約1.4mm", "心材は淡紅褐色、辺材は白色。年輪はやや不明瞭"],
                ["イタヤカエデ（メープルの仲間）", "0.65", "0.31％", "約1.4mm", "赤みを帯びた白から淡い赤褐色。絹のような光沢がある"],
                ["ブナ", "0.65", "0.41％", "約1.8mm", "淡い灰白色から淡い赤褐色。胡麻のような模様が出る"],
                ["ハルニレ（ニレ）", "0.63", "0.42％", "約1.9mm", "心材は暗褐色。年輪がはっきりし、肌目は粗い"],
                ["ヤマザクラ（サクラ）", "0.62", "0.32％", "約1.4mm", "心材は褐色。年輪はやや不明瞭で、肌目は細かい"],
                ["ヤチダモ（タモ）", "0.55", "0.31％", "約1.4mm", "心材は淡黄褐色。木目が通り、板目に道管の模様が出る"],
                ["オニグルミ（クルミ）", "0.53", "0.31％", "約1.4mm", "くすんだ褐色で艶がある。狂いが少ない"],
                ["ハリギリ（セン）", "0.52", "0.34％", "約1.5mm", "淡い灰褐色から黄白色。柔らかく、木目が美しい"],
                ["カラマツ", "0.50", "0.28％", "約1.3mm", "心材は褐色。針葉樹では重い。ヤニが出ることがある"],
                ["スギ", "0.36", "0.26％", "約1.2mm", "淡紅色から黒褐色まで差が大きい。軽くて軟らかい"],
              ],
              caption: "気乾比重と収縮率（接線方向）は林産試験場「道産木材データベース」、スギは同「人工乾燥材生産の手引」の値です。板の動きは、幅90mmの板目板の含水率が5％変わった場合として、当サイトが計算しました。掲載は比重の大きい順です。",
            },
            after: [
              "12樹種のうち、動きが最も大きいのはハルニレの約1.9mm、最も小さいのはスギの約1.2mmです。比重が近いイタヤカエデとブナでも、0.4mm余りの差があります。重さだけでは、すき間の出やすさは決まりません。",
              "比重は資料によっても差があります。ヤチダモは、同じ林産試験場の別の資料では0.65です。数値は順位を決めるものではなく、軽い木か重い木かを知る目安として使ってください。",
            ],
          },
          {
            heading: "ウォールナットなど北米産の木の重さ",
            table: {
              head: ["樹種", "気乾比重", "心材の色"],
              rows: [
                ["ホワイトオーク", "0.77", "淡褐色から褐色。桃色を帯びるものもある"],
                ["イエローバーチ", "0.71", "淡い赤褐色から暗い赤褐色"],
                ["シュガーメイプル", "0.71", "赤みを帯びた淡黄褐色"],
                ["レッドオーク", "0.70", "桃褐色から赤褐色"],
                ["ブラックウォルナット", "0.63", "褐色からチョコレート色"],
              ],
              caption: "林産試験場「外材と道産材－材質による比較」（1992年）の環孔材編・散孔材編より抜粋。",
            },
            after: [
              "ブラックウォルナットは、濃い色の木としてはオークやメープルより軽い部類です。ホワイトオークは、北海道のミズナラより重くて硬い木とされています。",
            ],
          },
          {
            heading: "目的から樹種を選ぶ",
            cards: [
              { t: "物を落としてもへこみにくい床", b: "アサダ、ナラ、カバ、イタヤカエデ。イタヤカエデは体育館の床にも使われています。" },
              { t: "すき間や反りを抑えたい床", b: "収縮率の小さい樹種に加え、幅の狭い板、柾目の板、合板を基材にした複合フローリングを検討します。" },
              { t: "冬に足元が冷たく感じにくい床", b: "スギなどの軽い木。熱の伝わりやすさは、スギが0.087、ミズナラが0.142（W/(m・K)）です。" },
              { t: "木目を目立たせたくない床", b: "カバ、イタヤカエデ、サクラ。年輪がはっきりしない木です。" },
              { t: "木目をはっきり見せたい床", b: "ナラ、ニレ、タモ、セン。大きな道管が年輪に沿って並びます。" },
              { t: "濃い色の床", b: "クルミ、ウォールナット。淡い色の木を着色した製品もあるため、樹種名を確認します。" },
            ],
            note: (
              <>
                スギの軟らかさへの備えは<Link href="/know/sugi-flooring-scratch/" className="underline">杉のフローリングと傷</Link>、傷の種類ごとの選び方は<Link href="/know/scratch-resistant-flooring/" className="underline">傷に強い床材の選び方</Link>で説明しています。
              </>
            ),
          },
          {
            heading: "商品を見るときの確認点",
            list: [
              "表示の樹種名を見る。JASでは、天然木で仕上げた複合フローリングも樹種名を表示する",
              "「オーク柄」「ウォールナット柄」と書かれた製品は、木目を印刷したシートの場合がある",
              "複合フローリングの樹種名は表面の木を指す。伸び縮みの大きさは、下の基材の影響を強く受ける",
              "見本は小さいため、節や色の幅が分かる大きさの展示や施工例でも確かめる",
            ],
            note: (
              <>
                無垢・挽き板・突板・シートの違いは<Link href="/know/flooring-types/" className="underline">フローリングの種類</Link>をご覧ください。
              </>
            ),
          },
          {
            heading: "よくある質問",
            cards: faqs.map((f) => ({ t: f.q, b: f.a })),
          },
        ]}
        primary={{ href: "/know/flooring-types/", label: "フローリングの種類を見る" }}
        secondary={{ href: "/floor/muku/", label: "無垢フローリングとは" }}
        related={[
          { href: "/floor/hikiita/", label: "挽き板フローリングとは" },
          { href: "/floor/tsukiita/", label: "突板フローリングとは" },
          { href: "/trouble/floor-warping/", label: "フローリングの反り" },
          { href: "/trouble/floor-color-variation/", label: "板ごとの色の違い" },
        ]}
        sources={[
          { label: "北海道立総合研究機構 林産試験場「道産木材データベース アサダ」", href: "https://www.hro.or.jp/forest/research/fpri/koho/default/doumoku-index/asada.html", checked: CHECKED },
          { label: "北海道立総合研究機構 林産試験場「道産木材データベース ミズナラ」", href: "https://www.hro.or.jp/forest/research/fpri/koho/default/doumoku-index/nara.html", checked: CHECKED },
          { label: "北海道立総合研究機構 林産試験場「道産木材データベース カンバ類」", href: "https://www.hro.or.jp/forest/research/fpri/koho/default/doumoku-index/kanba.html", checked: CHECKED },
          { label: "北海道立総合研究機構 林産試験場「道産木材データベース イタヤカエデ」", href: "https://www.hro.or.jp/forest/research/fpri/koho/default/doumoku-index/itaya.html", checked: CHECKED },
          { label: "北海道立総合研究機構 林産試験場「道産木材データベース ブナ」", href: "https://www.hro.or.jp/forest/research/fpri/koho/default/doumoku-index/buna.html", checked: CHECKED },
          { label: "北海道立総合研究機構 林産試験場「道産木材データベース ハルニレ・オヒョウ」", href: "https://www.hro.or.jp/forest/research/fpri/koho/default/doumoku-index/nire.html", checked: CHECKED },
          { label: "北海道立総合研究機構 林産試験場「道産木材データベース サクラ類」", href: "https://www.hro.or.jp/forest/research/fpri/koho/default/doumoku-index/sakura.html", checked: CHECKED },
          { label: "北海道立総合研究機構 林産試験場「道産木材データベース ヤチダモ」", href: "https://www.hro.or.jp/forest/research/fpri/koho/default/doumoku-index/yatidamo.html", checked: CHECKED },
          { label: "北海道立総合研究機構 林産試験場「道産木材データベース オニグルミ」", href: "https://www.hro.or.jp/forest/research/fpri/koho/default/doumoku-index/onigurumi.html", checked: CHECKED },
          { label: "北海道立総合研究機構 林産試験場「道産木材データベース ハリギリ」", href: "https://www.hro.or.jp/forest/research/fpri/koho/default/doumoku-index/sen.html", checked: CHECKED },
          { label: "北海道立総合研究機構 林産試験場「道産木材データベース カラマツ」", href: "https://www.hro.or.jp/forest/research/fpri/koho/default/doumoku-index/karamatu.html", checked: CHECKED },
          { label: "北海道立総合研究機構 林産試験場「道産木材データベース スギ」", href: "https://www.hro.or.jp/forest/research/fpri/koho/default/doumoku-index/sugi.html", checked: CHECKED },
          { label: "北海道立総合研究機構 林産試験場「人工乾燥材生産の手引」（PDF）", href: "https://www.hro.or.jp/upload/10106/21587002001.pdf", checked: CHECKED },
          { label: "北海道立総合研究機構 林産試験場「外材と道産材－材質による比較（広葉樹・環孔材）－」（林産試だより1992年4月号・PDF）", href: "https://www.hro.or.jp/upload/9980/26153014001.pdf", checked: CHECKED },
          { label: "北海道立総合研究機構 林産試験場「外材と道産材－材質による比較（広葉樹・散孔材）－」（林産試だより1992年7月号・PDF）", href: "https://www.hro.or.jp/upload/9968/26153024001.pdf", checked: CHECKED },
          { label: "北海道立総合研究機構 林産試験場「圧密化木材を用いた針葉樹フローリングの検討」（林産試だより2003年12月号・PDF）", href: "https://www.hro.or.jp/upload/10389/10312010103.pdf", checked: CHECKED },
          { label: "北海道立総合研究機構 林産試験場「床暖房に木質フローリングを使うためには」（林産試だより1997年10月号・PDF）", href: "https://www.hro.or.jp/upload/10139/26107003001.pdf", checked: CHECKED },
          { label: "農林水産省「日本農林規格 JAS 1073 フローリング」（PDF）", href: "https://www.maff.go.jp/j/jas/jas_standard/attach/pdf/index-514.pdf", checked: CHECKED },
        ]}
      />
    </>
  );
}
