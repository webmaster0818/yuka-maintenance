import Link from "next/link";
import KnowArticle from "@/app/components/KnowArticle";

const CHECKED = "2026年12月15日";

const faqs = [
  {
    q: "コルクタイルのデメリットは何ですか？",
    a: "紫外線で退色すること、キャスターや重い物で表面が傷むこと、濡れたまま放置すると変色・シミ・ひび割れが生じること、天然素材のため色ムラやコルク固有のにおいがあることです（東亜コルク）。",
  },
  {
    q: "コルクタイルにワックスは必要ですか？",
    a: "東亜コルクは、年に1〜2回程度のワックスがけをすすめています。仕上げの種類によって指定のワックス・オイルが異なり、指定外のものは表面のコーティング層を傷めることがあります。",
  },
  {
    q: "クッションフロアの上にコルクタイルを貼れますか？",
    a: "東亜コルクの施工説明書では、クッションフロアやPタイルの上からの施工はできないとしています。",
  },
  {
    q: "コルクタイルは水回りに使えますか？",
    a: "東亜コルクは、コルク床はいずれも基本的に水に強いとしたうえで、目地から床下に染み込む場合があるため、大量に水をこぼしたらすぐに拭き取るよう案内しています。長時間水や湿気に接する浴室などでは、浴室専用のコルクタイルを使います。",
  },
  {
    q: "賃貸住宅でもコルクの床にできますか？",
    a: "東亜コルクは、接着剤も釘も使わず、今の床の上に並べてはめ込むタイプのコルクフローリングを案内しています。畳や毛足の長いカーペットの上には適さず、厚みが増すためドアの開閉にも注意が必要です。賃貸では、事前に管理会社や大家さんへ確認してください。",
  },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export const metadata = {
  title: "コルクタイルの床とは｜特徴・デメリット・お手入れとワックス・施工できない下地",
  alternates: { canonical: "/floor/cork/" },
  description:
    "コルクタイルは、弾力性・保温性があり滑りにくい床材です。日焼けによる退色、キャスターや重い物による傷み、濡れたまま放置したときのシミに注意が必要です。仕上げの種類、年1〜2回のワックス、床暖房、CF・Pタイルの上に貼れないことをメーカー公式で整理しました。",
};

export default function CorkTilePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <KnowArticle
        crumbParent="床材別ガイド"
        crumb="コルクタイル"
        h1="コルクタイルの床とは｜特徴・デメリット・お手入れと施工の注意"
        lead={
          <>
            <p className="mb-3">コルクタイルは、コルクを板状に固めたタイル型の床材です。<strong>弾力性があって転倒時の衝撃を和らげ、滑りにくく、素足でもヒヤッとしにくい</strong>ことが特長とされています（東亜コルク）。</p>
            <p>一方で、<strong>直射日光による退色、キャスターや重い物による傷み、濡れたまま放置したときの変色やシミ</strong>に注意が必要です。日常の掃除は掃除機と固く絞った雑巾で行い、年に1〜2回のワックスがけがすすめられています。</p>
          </>
        }
        notice="このページは、コルク床材メーカーの東亜コルクの公式サイト・施工説明書（2026年12月15日確認）をもとに、当サイトが整理したものです。数値や性能は同社製品についての説明です。他社の製品は、そのメーカーの取扱説明書をご確認ください。"
        sections={[
          {
            heading: "コルクタイルの特徴と注意点",
            tone: "amber",
            table: {
              head: ["項目", "特徴", "注意すること"],
              rows: [
                ["歩行感・衝撃", "微細な気泡による弾力性があり、滑りにくい。同社のコルク床のG値（転倒時の硬さの指標）は74〜121G。一般の木質床材は140G程度、畳は60G程度", "ピンヒールや砂の付いた靴では、傷・へこみが付く場合がある"],
                ["温かさ", "一般の木質床材に比べて保温性が高く、足が触れたときのヒヤッとした感覚が少ない", "暖房器具の温風や電気カーペットの熱で、収縮・褪色することがある"],
                ["音", "足音や物を落とした音を吸収する", "マンションの遮音等級を満たすには、専用の下地材との組み合わせを確認する"],
                ["水", "水を通しにくい", "目地から床下に染み込む場合がある。長時間・多量の水に濡らしたまま放置しない。浴室などは専用品を使う"],
                ["見た目", "天然素材の風合いがある", "1枚ごとに色柄が異なり、施工後に色ムラが生じる。紫外線で退色する。コルク固有のにおいがある"],
              ],
              caption: "東亜コルク「建材としての特長」「よくあるご質問」「施工上の注意点」「使用上の注意」をもとに作成しました。G値は、100Gよりやわらかい床が安全性の面で望ましいとされています（同社）。",
            },
          },
          {
            heading: "表面仕上げの種類",
            table: {
              head: ["仕上げ", "特徴"],
              rows: [
                ["セラミック仕上げ", "セラミック混入塗料を塗布。同社は耐摩耗性を一般木質床材の2倍強としている。防滑タイプもある"],
                ["強化ウレタン仕上げ", "ウレタン樹脂で表面を強化。強度・耐摩耗性に優れ、掃除も簡単"],
                ["特殊樹脂ワックス仕上げ", "耐摩耗性・保温性・弾力性・肌ざわり・経済性のバランスがよい"],
                ["天然オイル仕上げ", "植物オイルで仕上げたもの"],
                ["無塗装", "天然素材そのままの状態"],
              ],
              caption: "東亜コルク「コルクタイル」の製品ラインアップによります。",
            },
          },
          {
            heading: "日常の掃除とワックス",
            steps: [
              { title: "ほうき・掃除機でほこりを取る", body: "汚れがひどいときは、固く絞った濡れ雑巾で軽く拭きます。" },
              { title: "高温スチーム洗浄機・ポリッシャーは使わない", body: "コルクタイルに変色やフクレ・伸縮が発生します。業者に清掃を頼む場合も、床がコルクであることを事前に伝えてください。" },
              { title: "こぼした水や調味料はすぐに拭き取る", body: "時間がたつとシミになることがあります。拭き取ったあとは、薄めた中性洗剤で雑巾がけをします。" },
              { title: "年に1〜2回、ワックスをかける", body: "塗布・乾燥を2〜3回くり返します。同社は、指定外のワックスを使うとコーティング層を傷めたり、ワックスをはじいたりするため、仕上げに合った指定のワックス・オイルを使うよう求めています。" },
              { title: "汚れがひどくなったらワックスを取り除く", body: "クリーナーなどでワックスを完全に取り除いて乾燥させ、再度ワックスがけをします。" },
            ],
            note: (<>床にスチームを使えるかどうかのメーカー別の案内は<Link href="/know/steam-mop-floor/" className="underline">床にスチームモップは使える？</Link>、ワックスを取り除く作業は<Link href="/know/stripping-decision/" className="underline">剥離洗浄をすすめられたときの判断</Link>で説明しています。</>),
          },
          {
            heading: "長く使うための注意",
            list: [
              "キャスター付きの椅子やテーブル：直に置くと表面を傷める。カーペットを敷き、通常の椅子の脚先にもフェルトなどを付ける",
              "ピアノ・冷蔵庫などの重い物：間に保護板を入れて重さを分散させる",
              "窓際：長期間の太陽光で白く変色し、熱で乾燥・収縮する場合がある。カーテンやブラインドで日差しを遮る",
              "電気カーペット：直に敷かず、断熱性のあるシートを間に敷く",
            ],
          },
          {
            heading: "施工できない下地と床暖房",
            tone: "green",
            list: [
              "クッションフロアやPタイルの上からは施工できない",
              "モルタルの下地は乾燥と強度を確認する。打設後3週間以上経過しているかが目安の1つ",
              "合板の継ぎ目や段差は平滑にし、ゴミを完全に取り除く。ゴミが残ると、その形が表面にあらわれる",
              "床暖房には「床暖房対応」の製品だけを使う。12mm厚の捨て貼り合板を敷いてから施工する",
              "マンション：同社は、コンクリートの厚さ150mmの場合、専用の防音床下地材の上に5mm厚のコルクタイルを貼る組み合わせでLL-45を満たすとしている",
            ],
            note: (<>マンションの遮音等級の見方は<Link href="/know/soundproof-flooring/" className="underline">防音フローリングとは</Link>、接着せずに置く床材は<Link href="/know/floor-tile-overlay/" className="underline">フロアタイルの重ね貼り・置くだけ施工</Link>をご覧ください。</>),
          },
          {
            heading: "よくある質問",
            cards: faqs.map((f) => ({ t: f.q, b: f.a })),
          },
        ]}
        primary={{ href: "/know/floor-material-types/", label: "床材の種類と特徴を見る" }}
        secondary={{ href: "/know/wax-price-official/", label: "ワックスがけの料金を見る" }}
        related={[
          { href: "/know/floor-material-types/", label: "床材の種類と特徴" },
          { href: "/floor/linoleum/", label: "リノリウムの床" },
          { href: "/floor/cushion-floor/", label: "クッションフロアのメンテナンス" },
          { href: "/know/slip-resistance/", label: "滑り抵抗係数（C.S.R）とは" },
          { href: "/know/soundproof-flooring/", label: "防音フローリングとは" },
          { href: "/know/dog-floor-slip/", label: "犬がフローリングで滑るときの対策" },
        ]}
        sources={[
          { label: "東亜コルク「建材としての特長」", href: "https://www.toa-cork.co.jp/lifestyle/feature.html", checked: CHECKED },
          { label: "東亜コルク「コルクタイル」", href: "https://www.toa-cork.co.jp/cork_commodity/cork_tile/index.html", checked: CHECKED },
          { label: "東亜コルク「お手入れのコツ」", href: "https://www.toa-cork.co.jp/about_maintenance/maintenance.html", checked: CHECKED },
          { label: "東亜コルク「使用上の注意」", href: "https://www.toa-cork.co.jp/about_maintenance/index.html", checked: CHECKED },
          { label: "東亜コルク「施工上の注意点」", href: "https://www.toa-cork.co.jp/about_construction/construction.html", checked: CHECKED },
          { label: "東亜コルク「コルクタイルの施工に関して」（PDF）", href: "https://www.toa-cork.co.jp/about_construction/pdf/cork_tile.pdf", checked: CHECKED },
          { label: "東亜コルク よくあるご質問「商品に関するご質問」", href: "https://www.toa-cork.co.jp/faq/commodity.html", checked: CHECKED },
          { label: "東亜コルク よくあるご質問「施工・メンテナンスに関するご質問」", href: "https://www.toa-cork.co.jp/faq/construction.html", checked: CHECKED },
          { label: "東亜コルク よくあるご質問「用語・その他に関するご質問」", href: "https://www.toa-cork.co.jp/faq/others.html", checked: CHECKED },
        ]}
      />
    </>
  );
}
