import Link from "next/link";
import KnowArticle from "@/app/components/KnowArticle";

const CHECKED = "2026年12月16日";

const faqs = [
  {
    q: "ポリッシャーは家庭のフローリングに使えますか？",
    a: "床材メーカーの案内を先に確認してください。リンレイの業務用の剥離剤には、木質系の床材に適さないと表示された製品があります。複合フローリングは水分で傷むことがあるため、機械での水洗いは自己判断で行わないでください。",
  },
  {
    q: "初めてでも扱いやすい機種はありますか？",
    a: "リンレイは「セーフティポリッシャー」をすすめています。2つのブラシが内側に回転するため、横ぶれが起こりにくい構造です。",
  },
  {
    q: "ポリッシャーでカーペットを洗えますか？",
    a: "床用の機種は使えません。カーペットは負荷が大きく故障の原因になるため、カーペット専用のポリッシャーを使います。",
  },
  {
    q: "普通速と高速はどちらを選びますか？",
    a: "リンレイの12インチでは、普通速が毎分160〜190回転、高速が200〜240回転です。高速の方が洗浄の効率は上がります。作業の内容と操作の慣れを販売店に伝えて相談してください。",
  },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export const metadata = {
  title: "床用ポリッシャーとは｜使い方・パッドの色の違いとサイズの選び方",
  alternates: { canonical: "/know/floor-polisher/" },
  description:
    "床用ポリッシャーは、回転するブラシやパッドで床を洗浄する機械です。パッドの色と作業の対応、8〜16インチの洗浄幅・重さ・回転数の違い、洗浄と剥離の手順、感電や薬剤に関する注意を、リンレイ・川島織物セルコン・厚生労働省の公式情報で整理しました。",
};

export default function FloorPolisherPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <KnowArticle
        crumb="床用ポリッシャー"
        h1="床用ポリッシャーとは｜使い方・パッドの色・サイズの選び方"
        lead={
          <>
            <p className="mb-3">床用ポリッシャーは、<strong>回転するブラシやパッドで床を洗う機械</strong>です。ビニル系の床の定期清掃や、古いワックスを取り除く剥離洗浄で使われます。作業の内容は、取り付ける<strong>パッドの色</strong>で変わります。</p>
            <p>初めて使う場合は、2つのブラシが内側に回転して横ぶれを抑える機種をリンレイがすすめています。フローリングは水と薬剤で傷むことがあるため、機械を使う前に床材メーカーの案内を確認してください。</p>
          </>
        }
        notice="このページは、リンレイの業務用製品の情報、川島織物セルコンのビニル床タイルの資料、厚生労働省のマニュアル（いずれも2026年12月16日確認）をもとに、当サイトが整理したものです。実際の作業では、機械の取扱説明書と薬剤の表示に従ってください。"
        sections={[
          {
            heading: "パッドの色と作業の対応",
            tone: "amber",
            after: [
              "川島織物セルコンは、日常の手入れで茶色など研磨力のあるパッドを使うと、ワックス層を傷つけるおそれがあるとしています。メラミンパッドも、タイルに傷が付いたり光沢が変わったりするおそれがあるため、使わないよう案内しています。",
            ],
            table: {
              head: ["パッドの色", "作業", "組み合わせる洗剤・薬剤の例"],
              rows: [
                ["白・黄・赤", "日常の洗浄（自動床洗浄機）。洗浄力は白、黄、赤の順に強くなる", "水、中性洗剤。油汚れなどがひどい場合は、100倍以上に希釈したアルカリ性洗剤"],
                ["緑", "初期と定期の表面洗浄", "アルカリ性洗剤（初期は約30倍、定期は約50倍に希釈）"],
                ["茶", "ワックスの剥離洗浄", "剥離剤（約5倍に希釈）"],
                ["茶・黒", "ワックスの剥離洗浄（リンレイの剥離剤の手順）", "製品ごとの希釈倍率に従う"],
              ],
              caption: "白から茶までは川島織物セルコンのビニル床タイル（通常品）の手順、茶・黒はリンレイの剥離剤の使い方によります。希釈倍率は各資料で指定された製品の値です。",
            },
          },
          {
            heading: "サイズごとの洗浄幅・重さの違い",
            after: [
              "12インチと16インチを比べると、洗浄幅の差は11cmですが、重さは15kg増えます。階段を使って運ぶ建物では、洗浄幅だけでなく運搬の負担も確認します。",
              "普通速と高速の違いは回転数です。リンレイは、高速の方が効率よく洗浄できると説明しています。",
            ],
            table: {
              head: ["機種（リンレイ）", "洗浄幅", "本体質量", "消費電力", "回転数（毎分）", "メーカーが示す用途"],
              rows: [
                ["8インチ", "24cm", "17kg", "300W", "170〜200回転", "小規模の床、階段などの狭い場所"],
                ["セーフティポリッシャー", "36cm", "14kg", "270W", "450〜540回転", "小売店舗、バックヤードなど。初めて使う人向け"],
                ["12インチ（普通速）", "34cm", "27kg", "1,050W", "160〜190回転", "店舗、事務所、学校、浴場、工場"],
                ["14インチ（普通速）", "40cm", "37kg", "1,200W", "160〜190回転", "一般ビル、デパート、工場"],
                ["16インチ（普通速）", "45cm", "42kg", "1,300W", "160〜190回転", "体育館、食品スーパー、デパート、工場"],
              ],
              caption: "リンレイの製品ページの仕様を、当サイトが同じ項目で並べたものです。電圧はいずれも100V、パッドとブラシは別売です。",
            },
          },
          {
            heading: "ビニル床の表面洗浄の手順",
            tone: "green",
            after: [
              "川島織物セルコンの定期メンテナンス（1〜3ヶ月に1回）の手順です。この後に樹脂ワックスを1〜2回塗ります。施工したばかりの床は、接着剤が硬化してから洗浄します。",
            ],
            steps: [
              { title: "ごみとほこりを取り除く", body: "床面の砂やほこりをダスターなどで回収します。" },
              { title: "養生する", body: "カーペットとの境や什器に、洗浄の汚水が飛ばないよう養生します。" },
              { title: "洗剤を塗って洗う", body: "希釈した洗剤を塗り、緑のパッドを付けたポリッシャーで洗浄します。" },
              { title: "汚水を回収する", body: "吸水用の掃除機などで汚水を吸い取ります。" },
              { title: "水拭きして乾かす", body: "床が乾く前に水拭きを3回行い、送風機などで十分に乾かします。" },
            ],
            note: (<>古いワックスを取り除く手順は<Link href="/know/wax-remover/" className="underline">ワックス剥離剤の種類と使い方</Link>で説明しています。</>),
          },
          {
            heading: "ポリッシャーを使うときの注意",
            list: [
              "本体に水や洗剤を直接かけない。感電やショートのおそれがある（リンレイ）",
              "浴場やプールでは防水型を使う。防水型も完全防水ではないため、水がたまった場所では使わない（リンレイ）",
              "カーペットには専用機を使う。床用の機種は負荷が大きく、故障の原因になる（リンレイ）",
              "洗浄中は周囲の人が立ち入らないようにする。洗剤が付いた床は滑りやすい（厚生労働省）",
              "保護手袋、保護眼鏡、滑り止めの付いた防水性の靴を着用する。剥離剤やアルカリ性洗剤を使う場合は、防水性の防護服も使う（厚生労働省）",
              "パッドの交換は洗浄剤のない場所で行い、膝を床につけない（厚生労働省）",
            ],
          },
          {
            heading: "自分で使うか業者に頼むか",
            paras: [
              "ポリッシャーの作業には、本体のほかに、パッド台、パッド、洗剤、汚水を吸い取る掃除機、送風機が必要です。広い床や剥離洗浄では、汚水の回収と薬剤の扱いも加わるため、道具と人手がそろわない場合は業者への依頼を検討します。",
            ],
            note: (<>業者に頼む場合の作業内容は<Link href="/service/stripping-wash/" className="underline">剥離洗浄</Link>と<Link href="/know/store-office-floor/" className="underline">店舗・事務所の床清掃を依頼するときの確認事項</Link>をご覧ください。</>),
          },
          {
            heading: "よくある質問",
            cards: faqs.map((f) => ({ t: f.q, b: f.a })),
          },
        ]}
        primary={{ href: "/know/wax-remover/", label: "剥離剤の種類を見る" }}
        secondary={{ href: "/service/stripping-wash/", label: "剥離洗浄の内容を見る" }}
        related={[
          { href: "/know/wax-remover/", label: "ワックス剥離剤の種類と使い方" },
          { href: "/floor/chemical-floor/", label: "Pタイル・長尺シートのワックス" },
          { href: "/floor/p-tile/", label: "Pタイルとは" },
          { href: "/floor/long-vinyl-sheet/", label: "長尺シートとは" },
          { href: "/know/stripping-decision/", label: "剥離洗浄の判断" },
          { href: "/know/steam-mop-floor/", label: "床にスチームモップは使える？" },
        ]}
        sources={[
          { label: "リンレイ 業務用製品「8インチポリッシャーハイパワー仕様/階段用」", href: "https://www.rinrei.co.jp/prouse/cleaning_machine/polisher_pad/polisher.html", checked: CHECKED },
          { label: "リンレイ 業務用製品「セーフティポリッシャー」", href: "https://www.rinrei.co.jp/prouse/cleaning_machine/polisher_pad/safety_polisher.html", checked: CHECKED },
          { label: "リンレイ 業務用製品「12インチポリッシャー」", href: "https://www.rinrei.co.jp/prouse/cleaning_machine/polisher_pad/polisher_12.html", checked: CHECKED },
          { label: "リンレイ 業務用製品「14インチポリッシャー」", href: "https://www.rinrei.co.jp/prouse/cleaning_machine/polisher_pad/polisher_14.html", checked: CHECKED },
          { label: "リンレイ 業務用製品「16インチポリッシャー」", href: "https://www.rinrei.co.jp/prouse/cleaning_machine/polisher_pad/polisher_16.html", checked: CHECKED },
          { label: "リンレイ 業務用製品 よくあるご質問「ポリッシャーについて」", href: "https://www.rinrei.co.jp/prouse/faq/cleaning_machine/faq_cm_4.html", checked: CHECKED },
          { label: "リンレイ 業務用製品「NEW ギガジェット」", href: "https://www.rinrei.co.jp/prouse/pro_care/parting_agent/new_giga_jet.html", checked: CHECKED },
          { label: "川島織物セルコン「ビニル床タイルのメンテナンス」（PDF）", href: "https://www.kawashimaselkon.co.jp/assets/images/support/pdf/floor_vinyl_maintenance.pdf", checked: CHECKED },
          { label: "厚生労働省「ビルメンテナンス業におけるポリッシャーでの床洗浄作業 化学物質管理マニュアル」（PDF）", href: "https://www.mhlw.go.jp/content/11300000/01-1a-1_polisher.pdf", checked: CHECKED },
        ]}
      />
    </>
  );
}
