import Link from "next/link";
import KnowArticle from "@/app/components/KnowArticle";

const CHECKED = "2026年12月16日";

const faqs = [
  {
    q: "剥離剤と床用洗剤は何が違いますか？",
    a: "目的と成分が異なります。リンレイは、洗剤は界面活性剤が主成分で、剥離剤は樹脂ワックスを取り除くためのアルカリ剤と溶剤が主成分と説明しています。",
  },
  {
    q: "フローリングのワックスに業務用の剥離剤を使えますか？",
    a: "リンレイの「クリアー Z」「NEW ギガジェット」「がってん！2」「ドラゴンリムーバー 2」は、木質系の床材に適さないと表示されています。床材メーカーの案内を確認してください。",
  },
  {
    q: "「リンスフリー」の剥離剤は水拭きが不要ですか？",
    a: "リンスフリーは、すすぎを行わなくてもその後のワックスの仕上がりに影響しにくいという特長です。「NEW ギガジェット」の手順には水拭きが含まれているため、製品の手順に従ってください。",
  },
  {
    q: "どのくらいの頻度で剥離しますか？",
    a: "床材と使い方によります。川島織物セルコンは、ビニル床タイルの通常品で1〜2年に1回を目安としています。",
  },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export const metadata = {
  title: "ワックス剥離剤の種類と使い方｜希釈倍率・使えない床をリンレイ7製品で比較",
  alternates: { canonical: "/know/wax-remover/" },
  description:
    "床のワックス剥離剤は、樹脂ワックスを取り除く専用の薬剤です。リンレイの業務用6製品と家庭用1製品について、希釈倍率、1㎡当たりの原液の量、使えない床材を比べました。剥離の手順、濃くしすぎたときの問題、保護具もメーカーと厚生労働省の公式情報で説明します。",
};

export default function WaxRemoverPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <KnowArticle
        crumb="ワックス剥離剤"
        h1="ワックス剥離剤の種類と使い方｜希釈倍率と使えない床の比較"
        lead={
          <>
            <p className="mb-3">ワックス剥離剤は、<strong>床の樹脂ワックスを取り除くための専用の薬剤</strong>です。アルカリ剤と溶剤を主成分とするものが多く、床用洗剤とは成分も目的も異なります。</p>
            <p>選ぶときは、はがす力よりも先に<strong>床材に使えるか</strong>を確認します。リンレイの業務用の剥離剤には、フローリングやリノリウムに適さないと表示された製品が複数あります。</p>
          </>
        }
        notice="このページは、リンレイの製品情報、川島織物セルコンの資料、厚生労働省のマニュアル（いずれも2026年12月16日確認）をもとに、当サイトが整理したものです。製品の表示とSDS（安全データシート）を確認してから使用してください。"
        sections={[
          {
            heading: "剥離剤7製品の希釈倍率と使えない床",
            tone: "amber",
            after: [
              "同じ5倍希釈でも、中性の製品とアルカリ性の製品では使える床が異なります。希釈倍率だけで選ばず、床材の品名から候補を絞ります。",
            ],
            table: {
              head: ["製品（リンレイ）", "特徴", "希釈倍率", "1㎡当たりの原液の目安", "使えない床・注意する床"],
              rows: [
                ["クリアー Z", "汎用の樹脂ワックス向け", "5〜10倍", "約20〜40mL（5倍希釈）", "木質系、リノリウム系、ゴム系"],
                ["NEW ギガジェット", "浸透が速い。すすぎの手間を減らすタイプ", "5倍（10倍まで）", "約40mL（5倍希釈）", "木質系、リノリウム系、ゴム系"],
                ["がってん！2", "汚水がさらさらで回収しやすい", "10倍（厚塗りは5〜10倍）", "約20mL（10倍希釈）", "木質系、リノリウム系、ゴム系"],
                ["ドラゴンリムーバー 2", "高濃縮。厚く重なったワックス向け", "20倍（厚塗りは10〜15倍）", "約10mL（20倍希釈）", "木質系、リノリウム系、ゴム系"],
                ["ステックリン", "ゼリー状。階段の蹴込みや什器の周り向け", "2〜3倍", "約100mL（3倍希釈）", "畳、カーペット、塗装面、無垢の木質面"],
                ["ECO-500", "中性タイプ。リノリウムやゴム床にも使える", "5倍", "約40mL（5倍希釈）", "床材により変色することがある"],
                ["ワックスはがし上手（家庭用）", "原液のまま専用スポンジで使う", "希釈しない", "約50mL", "製品ページの表示を確認"],
              ],
              caption: "希釈倍率と使えない床は製品ページの記載によります。業務用の原液の量は、メーカーが示す標準使用量と施工面積（1缶18L・1本4L）から当サイトが計算した目安です。「クリアー Z」は製品ページに2通りの使用量の記載があるため、幅で示しています。",
            },
            note: (<>家庭用の「ワックスはがし上手」の使い方と床材メーカーの注意は<Link href="/product/rinrei-wax-hagashi-jouzu/" className="underline">ワックスはがし上手で自分で剥離する前に</Link>に掲載しています。</>),
          },
          {
            heading: "剥離剤を使う手順",
            tone: "green",
            after: [
              "リンレイ「NEW ギガジェット」の手順です。水拭きの回数は製品によって異なり、「クリアー Z」は3回以上とされています。川島織物セルコンは自社のビニル床タイルについて、剥離剤を塗ってから約30分以内に汚水を回収するよう案内しています。",
            ],
            steps: [
              { title: "希釈する", body: "水または40℃以下の湯で希釈します。薬剤を後から入れると十分に混ざらないことがあるため、混ぜ方にも注意します。" },
              { title: "ごみを取り除く", body: "自在ぼうきやダスタークロスで床のごみを取り除きます。" },
              { title: "床にたっぷり塗る", body: "洗剤専用のモップで塗り残しのないように塗ります。塗り残した部分のワックスは取れません。" },
              { title: "浸透させる", body: "床の滑りがおさまるまで置きます。途中で乾いた部分には塗り足します。" },
              { title: "洗浄する", body: "茶または黒のパッドを付けたポリッシャーなどで洗います。" },
              { title: "汚水を回収する", body: "乾かないうちに、床用の水切りや吸水用の掃除機で回収します。" },
              { title: "水拭きして乾かす", body: "清潔なモップで水拭きし、送風機などで乾かしてからワックスを塗ります。" },
            ],
            note: (<>パッドの色と機械の選び方は<Link href="/know/floor-polisher/" className="underline">床用ポリッシャーの使い方</Link>をご覧ください。</>),
          },
          {
            heading: "濃くしても、はがれやすくなるとは限らない",
            paras: [
              "リンレイは、濃い剥離剤はワックスの膜をよく溶かす一方で、薬剤がはじかれやすくなる、汚水がどろどろになる、乾くのが速く床で固まりやすくなるなど、作業がしにくくなると説明しています。反対に、薄すぎるとワックスが残ります。",
              "標準の希釈倍率を基準にし、製品の裏面に記載された範囲で調整します。洗剤と剥離剤を混ぜることも、床に予期しない影響が出る可能性があるため避けます。",
            ],
          },
          {
            heading: "剥離剤を使えない床",
            table: {
              head: ["床", "理由・確認すること"],
              rows: [
                ["フローリングなどの木質系", "リンレイの業務用4製品が「適しません」と表示。床材メーカーによって剥離剤の可否が異なる"],
                ["リノリウム", "アルカリで変色しやすい。中性タイプの剥離剤を使う"],
                ["置敷きのビニル床タイル", "住宅向けの一部の製品では剥離作業をしないよう案内。目地から床下に液が入る危険がある（川島織物セルコン）"],
                ["ワックスを塗っていないワックスフリーの床", "床材の表面のコーティングが侵される場合がある（川島織物セルコン）"],
              ],
              caption: "リンレイの製品ページと、川島織物セルコン「ビニル床タイルのメンテナンス」によります。",
            },
            note: (<>フローリングの判断は<Link href="/know/stripping-decision/" className="underline">剥離洗浄をすすめられたときの判断</Link>、リノリウムは<Link href="/floor/linoleum/" className="underline">リノリウムの床の特徴と掃除方法</Link>で説明しています。</>),
          },
          {
            heading: "保護具と応急の対応",
            list: [
              "保護手袋、サイドシールドの付いた保護眼鏡、滑り止めの付いた防水性の靴を着用する（厚生労働省）",
              "希釈するときは顔を覆うフェイスシールドを着け、水面の近くでゆっくり注ぐ（厚生労働省）",
              "皮膚に付いたらすぐに拭き取り、石けん水と水で洗い流す。炎症が出た場合は医師の診断を受ける（厚生労働省）",
              "目に入ったら流水で数分間洗い、医師の処置を受ける。強いアルカリ性の場合は少なくとも15分間洗う（厚生労働省）",
              "飲料用のペットボトルやアルミ缶に移し替えない。誤飲や破裂のおそれがある（リンレイ）",
            ],
          },
          {
            heading: "よくある質問",
            cards: faqs.map((f) => ({ t: f.q, b: f.a })),
          },
        ]}
        primary={{ href: "/service/stripping-wash/", label: "剥離洗浄の内容を見る" }}
        secondary={{ href: "/know/stripping-decision/", label: "剥離するかどうかの判断を見る" }}
        related={[
          { href: "/know/floor-polisher/", label: "床用ポリッシャーの使い方" },
          { href: "/product/rinrei-wax-hagashi-jouzu/", label: "ワックスはがし上手" },
          { href: "/know/stripping-decision/", label: "剥離洗浄の判断" },
          { href: "/floor/chemical-floor/", label: "Pタイル・長尺シートのワックス" },
          { href: "/know/wax-types/", label: "ワックスの種類" },
          { href: "/trouble/wax-darkening/", label: "ワックスの黒ずみ" },
        ]}
        sources={[
          { label: "リンレイ 業務用製品「クリアー Z」", href: "https://www.rinrei.co.jp/prouse/pro_care/parting_agent/clear_z.html", checked: CHECKED },
          { label: "リンレイ 業務用製品「NEW ギガジェット」", href: "https://www.rinrei.co.jp/prouse/pro_care/parting_agent/new_giga_jet.html", checked: CHECKED },
          { label: "リンレイ 業務用製品「がってん！2」", href: "https://www.rinrei.co.jp/prouse/pro_care/parting_agent/gatten_2.html", checked: CHECKED },
          { label: "リンレイ 業務用製品「ドラゴンリムーバー 2」", href: "https://www.rinrei.co.jp/prouse/pro_care/parting_agent/dragon_remover_2.html", checked: CHECKED },
          { label: "リンレイ 業務用製品「ステックリン」", href: "https://www.rinrei.co.jp/prouse/pro_care/parting_agent/stick_clean.html", checked: CHECKED },
          { label: "リンレイ 業務用製品「ECO-500」", href: "https://www.rinrei.co.jp/prouse/pro_care/environment_chemical/eco_500.html", checked: CHECKED },
          { label: "リンレイ 家庭用製品「ワックスはがし上手」", href: "https://www.rinrei.co.jp/home_care/wax/06/hagashi_jouzu.html", checked: CHECKED },
          { label: "リンレイ 業務用製品 よくあるご質問「洗剤・ハクリ剤製品について」", href: "https://www.rinrei.co.jp/prouse/faq/pro_care/faq_pc_2.html", checked: CHECKED },
          { label: "川島織物セルコン「ビニル床タイルのメンテナンス」（PDF）", href: "https://www.kawashimaselkon.co.jp/assets/images/support/pdf/floor_vinyl_maintenance.pdf", checked: CHECKED },
          { label: "厚生労働省「ビルメンテナンス業におけるポリッシャーでの床洗浄作業 化学物質管理マニュアル」（PDF）", href: "https://www.mhlw.go.jp/content/11300000/01-1a-1_polisher.pdf", checked: CHECKED },
        ]}
      />
    </>
  );
}
