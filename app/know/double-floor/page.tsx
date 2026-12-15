import Link from "next/link";
import KnowArticle from "@/app/components/KnowArticle";

const CHECKED = "2026年12月16日";

const faqs = [
  {
    q: "二重床と直床はどうやって見分けますか？",
    a: "確実なのは、竣工図で床の断面を確認する方法です。図面がない場合は、管理組合や管理会社に問い合わせます。歩いたときの感触だけでは、床材の種類の影響もあるため判断できません。",
  },
  {
    q: "直床を二重床に変えられますか？",
    a: "条件によります。床が高くなり天井が低くなるため、窓や建具との取り合いを確認します。マンションでは管理規約の確認と管理組合の承認も必要です。",
  },
  {
    q: "二重床のフローリングは水拭きできますか？",
    a: "手入れの方法は、二重床かどうかではなく、表面のフローリングの種類で決まります。床材の品番からメーカーの案内を確認してください。",
  },
  {
    q: "二重床とOAフロアは違うものですか？",
    a: "フクビ化学工業は、OAフロアも広い意味では二重床に含まれると説明しています。事務室などで床下に配線を通し、パネルを外せるものがOAフロアと呼ばれます。",
  },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export const metadata = {
  title: "二重床とは｜直床との違い・見分けるときの確認とリフォームの注意",
  alternates: { canonical: "/know/double-floor/" },
  description:
    "二重床は、コンクリートと床の仕上げ材の間に支持脚や緩衝材を入れる工法です。直床との違い、根太床・置き床・浮き床の3つの施工方法、防音の考え方、重い物を置くときの補強、マンションで床を変えるときの確認をDAIKEN・フクビ化学工業・業界団体の公式情報で整理しました。",
};

export default function DoubleFloorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <KnowArticle
        crumb="二重床"
        h1="二重床とは｜直床との違いとリフォームの注意"
        lead={
          <>
            <p className="mb-3">二重床は、<strong>コンクリートの床（床スラブ）と仕上げ材の間に、支持脚や緩衝材を入れる工法</strong>です。床下に配管や配線を通しやすく、仕上げの床材も選びやすくなります。</p>
            <p>直床（じかゆか）は、床スラブの上にカーペットやフローリングを直接張る工法です。天井の高さを確保しやすい一方、水まわりの位置を変えにくいという違いがあります。</p>
          </>
        }
        notice="このページは、DAIKEN・フクビ化学工業・日本複合・防音床材工業会の公式情報（いずれも2026年12月16日確認）をもとに、当サイトが整理したものです。遮音性能は建物の条件によって変わり、実際の聞こえ方を保証するものではありません。"
        sections={[
          {
            heading: "二重床と直床の違い",
            tone: "amber",
            table: {
              head: ["項目", "二重床", "直床"],
              rows: [
                ["構造", "床スラブと仕上げ材の間に、支持脚や緩衝材を入れる", "床スラブに、クッション性のあるカーペットやフローリングを直接張る"],
                ["天井の高さ", "床が高くなる分、低くなる", "床の仕上げが低く、確保しやすい"],
                ["配管・間取りの変更", "配管を通しやすく、間取りの変更やバリアフリー化に対応しやすい", "給排水管を通す部分の床上げが必要になり、水まわりの移動が難しい"],
                ["歩いた感じ", "製品の仕様による", "防音用のクッション材により、ふわふわした感じがすることがある"],
                ["床材の選び方", "合板フローリングなど、多くの仕上げ材から選べる", "防音直張りフローリングなど、直張り用の床材を使う"],
              ],
              caption: "DAIKENの2つの解説記事と、日本複合・防音床材工業会「マンションリフォームQ&A」の内容を、当サイトが同じ項目で並べたものです。",
            },
            note: (<>直床で使う床材の等級は<Link href="/know/soundproof-flooring/" className="underline">防音フローリングとは</Link>、歩いたときに沈む感じは<Link href="/trouble/soundproof-floor-soft/" className="underline">防音フローリングが沈む理由</Link>で説明しています。</>),
          },
          {
            heading: "二重床の3つの施工方法",
            after: [
              "DAIKENは、遮音性は浮き床工法が最もすぐれていると説明しています。モルタルを流し込む方式は湿式浮床工法、パーティクルボードや合板を挟む方式は乾式浮床工法と呼ばれます。",
            ],
            table: {
              head: ["施工方法", "つくり方"],
              rows: [
                ["根太床工法", "根太（ねだ）と呼ばれる木材を床スラブに固定し、その上にパーティクルボードや合板、フローリングを張る"],
                ["置き床工法", "床スラブに支柱ボルトを置き、その上にパーティクルボードとフローリングを張る。床スラブとの間に空間ができる"],
                ["浮き床工法", "床スラブの上に緩衝材を敷き、モルタルやパーティクルボードを重ね、その上にフローリングを張る"],
              ],
              caption: "DAIKEN「浮き床工法・浮き構造とは」の分類によります。",
            },
          },
          {
            heading: "二重床にすれば音が響かなくなるか",
            paras: [
              "二重床でも、性能は製品とコンクリートの厚さによって変わります。DAIKENの乾式二重床「DADスペースSP50S」の例では、次の値が示されています。",
            ],
            after: [
              "フクビ化学工業の乾式二重床でも、集合住宅の居室向けの遮音タイプと、耐荷重を重視したタイプが分かれています。耐荷重を重視した製品は遮音性能を重視したものではないため、目的を施工会社に伝えて選びます。",
            ],
            table: {
              head: ["コンクリートの厚さ", "軽い衝撃音（LL）", "重い衝撃音（LH）"],
              rows: [
                ["200mm", "LL-40", "LH-45"],
                ["150mm", "LL-45", "LH-50"],
              ],
              caption: "DAIKEN「“床の防音”対策！」に記載された値です。数字が小さいほど遮音性能が高いことを表します。現場での性能を保証する値ではありません。",
            },
          },
          {
            heading: "重い物・床暖房・床の高さの確認",
            list: [
              "重い物：ピアノなどを置く場合は、補強が必要かを施工会社に確認する。フクビ化学工業は「フリーフロアー」について、重量物を載せるときの床の仕様を別の資料で示している",
              "床暖房：パーティクルボード仕様の「フリーフロアー」に床暖房パネルを施工する場合は、12mmの合板を捨て張りする（フクビ化学工業）",
              "床の高さ：フクビ化学工業の製品で最も低いものは、床パネルの上面までが38mm。仕上げ材の厚みがこれに加わる",
              "下地：ALCパネル（軽量気泡コンクリート）の床には、強度の関係で「フリーフロアー」を施工できない（フクビ化学工業）",
            ],
            note: (<>床下に配線を通す事務室のOAフロアも、広い意味では二重床に含まれます（フクビ化学工業）。</>),
          },
          {
            heading: "マンションで床を変えるときの進め方",
            tone: "green",
            steps: [
              { title: "今の床の工法を調べる", body: "直床か二重床かで、使える床材と防音の下地が変わります。竣工図で床の断面を確認するか、管理組合に問い合わせます。" },
              { title: "管理規約を確認する", body: "カーペットや畳からフローリングへの変更が制限されている場合があります。床の遮音等級の定めも確認します。" },
              { title: "床と天井の高さを測る", body: "直床から浮き床に変えると、床と天井の高さが変わります。掃き出し窓の下端や、ほかの部屋との段差も確認します。" },
              { title: "管理組合の承認を受けてから工事をする", body: "一般的な手順は、管理規約の確認、工事の申請、理事長の承認、工事の開始の順です。" },
            ],
            note: (<>張り替えの費用の分布は<Link href="/know/flooring-replacement/" className="underline">フローリング張り替えの費用</Link>に掲載しています。</>),
          },
          {
            heading: "よくある質問",
            cards: faqs.map((f) => ({ t: f.q, b: f.a })),
          },
        ]}
        primary={{ href: "/know/soundproof-flooring/", label: "防音フローリングの等級を見る" }}
        secondary={{ href: "/know/flooring-replacement/", label: "張り替えの費用を見る" }}
        related={[
          { href: "/know/soundproof-flooring/", label: "防音フローリングとは" },
          { href: "/trouble/soundproof-floor-soft/", label: "防音フローリングが沈む感じ" },
          { href: "/know/flooring-types/", label: "フローリングの種類" },
          { href: "/know/flooring-replacement/", label: "フローリング張り替えの費用" },
          { href: "/trouble/floor-squeak/", label: "床鳴り" },
          { href: "/know/tatami-to-flooring-diy/", label: "畳をフローリングに替える前に" },
        ]}
        sources={[
          { label: "DAIKEN「マンションの床リフォームで知っておきたい 浮き床工法・浮き構造とは」", href: "https://www.daiken.jp/buildingmaterials/sound/columnrhc/021/", checked: CHECKED },
          { label: "DAIKEN「“床の防音”対策！ マンションでも子どもの足音を軽減できる効果的な方法を教えて！」", href: "https://www.daiken.jp/reform/magazine/article/20200228f.html", checked: CHECKED },
          { label: "日本複合・防音床材工業会 フローリングナビ「マンションリフォームQ&A」", href: "https://jafma.gr.jp/qa/ms/", checked: CHECKED },
          { label: "フクビ化学工業「フリーフロアーCP」（よくある質問を含む）", href: "https://www.fukuvi.co.jp/product/16/01/221", checked: CHECKED },
          { label: "フクビ化学工業「フリーフロアーCPR」（よくある質問を含む）", href: "https://www.fukuvi.co.jp/product/16/01/222", checked: CHECKED },
          { label: "フクビ化学工業「OAフロア LM2000/LM3000」（よくある質問を含む）", href: "https://www.fukuvi.co.jp/product/17/01/240", checked: CHECKED },
        ]}
      />
    </>
  );
}
