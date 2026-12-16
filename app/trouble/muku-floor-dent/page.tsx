import Link from "next/link";
import KnowArticle from "@/app/components/KnowArticle";

const CHECKED = "2026年12月16日";

const faqs = [
  {
    q: "ウレタン塗装の無垢フローリングも、アイロンでへこみを戻せますか？",
    a: "使えません。無垢フローリングドットコムは、ウレタン塗装やUV塗装の床では塗装が剥げることがあるため、自分で行わず補修業者に頼むよう案内しています。",
  },
  {
    q: "アイロンはどのくらい当てますか？",
    a: "水を染み込ませた布の上から5〜10秒ほど押し当てて離し、これを2〜3回繰り返します。当てたままにせず、床の状態を見ながら進めます（無垢フローリングドットコム）。",
  },
  {
    q: "複合フローリングのへこみにも同じ方法が使えますか？",
    a: "ここで紹介したのは、無塗装かオイル塗装の無垢床の方法です。合板などを使った複合フローリングは、補修用のパテで埋める方法を朝日ウッドテックが案内しています。",
  },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export const metadata = {
  title: "無垢フローリングのへこみの直し方｜水とアイロンで戻す手順と使えない塗装",
  alternates: { canonical: "/trouble/muku-floor-dent/" },
  description:
    "無垢フローリングの小さなへこみは、無塗装かオイル塗装の床なら、水を染み込ませてアイロンを当てると改善できる場合があります。手順、大きなへこみの埋め方、ウレタン塗装の床で避けることを説明します。",
};

export default function MukuFloorDentPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <KnowArticle
        crumbParent="症状別の対処"
        crumb="無垢フローリングのへこみ"
        h1="無垢フローリングのへこみの直し方｜水とアイロンで戻す手順と使えない塗装"
        lead={
          <>
            <p className="mb-3">無塗装かオイル塗装の無垢床なら、小さなへこみは<strong>水を染み込ませ、布の上からアイロンを5〜10秒ずつ、2〜3回当てる</strong>方法で改善できる場合があります。</p>
            <p><strong>ウレタン塗装・UV塗装の床には使えません。</strong>塗装が剥げるおそれがあるため、始める前に床の仕上げを確かめてください。</p>
          </>
        }
        notice={`このページは、無垢フローリングドットコムの取り扱い説明書とお手入れの案内、DAIKENと朝日ウッドテックの公式の解説（いずれも${CHECKED}確認）をもとにしています。必ず元に戻ることを保証する方法ではありません。`}
        sections={[
          {
            heading: "へこみの大きさと塗装で方法を選ぶ",
            tone: "amber",
            table: {
              head: ["床の仕上げ", "小さなへこみ", "大きなへこみ"],
              rows: [
                ["無塗装", "水とアイロン。残る場合は180〜240番のサンドペーパーで削る", "木の粉を詰めて瞬間接着剤で固め、削って平らにする"],
                ["オイル塗装", "水とアイロン。削った場合は、同じ塗料を塗ってなじませる", "木の粉と瞬間接着剤で埋めて削り、同じ塗料を塗る"],
                ["ウレタン・UV塗装", "水とアイロン、サンドペーパーは使わない", "補修業者に依頼する"],
              ],
              caption: "無垢フローリングドットコムの取り扱い説明書をもとに作成。同社は、小さい・大きいの寸法は示していません。",
            },
            after: [
              "寸法の目安としては、朝日ウッドテックが、自分で補修できるのは直径5〜10mm以下程度の傷やへこみとしています。同社のフローリングを補修用パテなどで直す場合の案内ですが、業者に頼むかどうかの参考になります。",
            ],
          },
          {
            heading: "水とアイロンで戻す手順",
            steps: [
              { title: "塗装を確かめる", body: "仕様書や施工店への問い合わせで、無塗装かオイル塗装であることを確認します。分からない場合は行いません。" },
              { title: "へこんだ場所に水を含ませる", body: "少量の水を垂らすか、水を染み込ませた手ぬぐいなどを当てて、しばらく待ちます。木に十分なじませるのがポイントです。" },
              { title: "布の上からアイロンを当てる", body: "5〜10秒ほど押し当てて離します。様子を見ながら、2〜3回繰り返します。" },
              { title: "残った部分を整える", body: "改善しない場合は、180番か240番のサンドペーパーで削り、目立たなくします。オイル塗装の床は、同じ塗料を塗ってなじませます。" },
            ],
            note: "無垢材は、大量の水を吸うと反ることがあります。水はへこんだ場所だけに使い、作業が終わったら周りに残った水分を拭き取ってください。アイロンを当てたまま離れないでください。",
          },
          {
            heading: "大きなへこみ・えぐれを埋める方法",
            paras: [
              "木が潰れただけでなく、欠けたり、えぐれたりしている場合は、水とアイロンでは戻りません。無垢フローリングドットコムは、同じ木を削った粉をへこみに詰め、瞬間接着剤を流し込んで固め、180番か240番のサンドペーパーで表面を整えたうえで、自然塗料を塗る方法を案内しています。",
              "DAIKENは、無垢床の深い傷やへこみには木材用のパテを使い、乾いてからサンドペーパーで磨いて、床と同じ色の塗料かオイルを塗る方法を紹介しています。目立つ傷の場合は、専門業者への依頼を勧めています。",
            ],
          },
          {
            heading: "へこみやすい木・へこみにくい木",
            table: {
              head: ["分類", "樹種の例", "DAIKENの説明"],
              rows: [
                ["針葉樹", "スギ、パイン", "やわらかく、肌触りがよい。傷がつきやすいため、日常の扱いに注意が必要"],
                ["広葉樹", "オーク、メープル", "硬く、耐久性が高い"],
              ],
              caption: "DAIKEN「無垢材の種類10選」「無垢フローリングの手入れ方法は？」をもとに作成。",
            },
            after: [
              "DAIKENは、床の傷を避けたい場合の無垢材として、硬めのオークやチークを挙げています。無垢フローリングドットコムは、机や椅子の脚にゴムキャップをかぶせ、キャスターを使う場所にはカーペットを部分敷きするよう案内しています。",
            ],
            note: (
              <>
                家具やキャスターの対策は<Link href="/know/floor-scratch-prevention/" className="underline">フローリングの傷・へこみを防ぐには</Link>で説明しています。
              </>
            ),
          },
          {
            heading: "よくある質問",
            cards: faqs.map((f) => ({ t: f.q, b: f.a })),
            note: (
              <>
                複合フローリングの補修は<Link href="/trouble/floor-scratch-repair/" className="underline">フローリングの傷・へこみの補修</Link>をご覧ください。
              </>
            ),
          },
        ]}
        primary={{ href: "/service/scratch-repair/", label: "傷補修の内容を見る" }}
        secondary={{ href: "/know/muku-floor-care/", label: "無垢床の手入れを見る" }}
        related={[
          { href: "/know/sugi-flooring-scratch/", label: "杉のフローリングと傷" },
          { href: "/know/scratch-resistant-flooring/", label: "傷に強い床材の選び方" },
          { href: "/floor/muku/", label: "無垢フローリングとは" },
          { href: "/trouble/floor-splinter/", label: "フローリングのささくれの補修" },
          { href: "/know/floor-sanding/", label: "フローリングの研磨" },
          { href: "/trouble/floor-scratch-repair/", label: "フローリングの傷・へこみの補修" },
        ]}
        sources={[
          { label: "無垢フローリングドットコム「無垢フローリングの取り扱い説明書」（PDF）", href: "https://www.muku-flooring.com/docs/muku-flooring-torisetsu.pdf", checked: CHECKED },
          { label: "無垢フローリングドットコム「無垢フローリングのお手入れ方法」", href: "https://www.muku-flooring.com/oteirepage/", checked: CHECKED },
          { label: "DAIKEN「無垢フローリングの手入れ方法は？塗装・木の種類・ケース別でご紹介」", href: "https://www.daiken.jp/buildingmaterials/flooring/trinity/columnipe/004/", checked: CHECKED },
          { label: "DAIKEN「無垢材の種類10選！」", href: "https://www.daiken.jp/buildingmaterials/flooring/trinity/columnipe/001/", checked: CHECKED },
          { label: "DAIKEN「フローリングのえぐれ、引きずり傷 3つの補修方法」", href: "https://www.daiken.jp/buildingmaterials/flooring/columnipe/015/", checked: CHECKED },
          { label: "朝日ウッドテック「フローリング・床 傷や凹みの補修方法とアイテム」", href: "https://www.woodtec.co.jp/maintenance/index03/", checked: CHECKED },
        ]}
      />
    </>
  );
}
