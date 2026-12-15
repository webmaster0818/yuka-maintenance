import Link from "next/link";
import KnowArticle from "@/app/components/KnowArticle";

const CHECKED = "2026年12月13日";

const faqs = [
  {
    q: "リノリウムとビニル床シートは同じものですか？",
    a: "別の床材です。リノリウムは亜麻仁油を中心とした天然素材の床材で、長尺のビニル床シートは塩化ビニル樹脂の床材です。見た目が似ていても使える洗剤や剥離剤が違うため、品名を確認してから手入れをしてください。",
  },
  {
    q: "リノリウムの床にワックスは必要ですか？",
    a: "使い方によります。田島ルーフィングは、マーモリウムには表面コーティング加工がされているため、上履きの部屋や歩行量の少ない場所ではワックスを使わないメンテナンスを勧めています。表面の層が摩耗した床は、リンレイが下地剤と樹脂ワックスを使う手順を示しています。",
  },
  {
    q: "リノリウムの床の独特のにおいは異常ですか？",
    a: "田島ルーフィングは、施工後しばらくの間は原料の亜麻仁油特有のにおいがあるとして、換気を案内しています。",
  },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export const metadata = {
  title: "リノリウムの床の特徴と掃除方法｜ワックスの要否と剥離剤の注意",
  alternates: { canonical: "/floor/linoleum/" },
  description:
    "リノリウムは亜麻仁油や木粉、石灰石などの天然素材からつくる床材です。日常清掃と表面洗浄の周期、ワックスが要る場合と要らない場合、アルカリ性の剥離剤で変色することがある点を、田島ルーフィング・フォルボ・リンレイの公式情報で整理しました。",
};

export default function LinoleumPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <KnowArticle
        crumbParent="床材別ガイド"
        crumb="リノリウム"
        h1="リノリウムの床の特徴と掃除方法｜ワックスの要否と剥離剤の注意"
        lead={
          <>
            <p className="mb-3">
              リノリウムは、亜麻仁油や木粉、石灰石などの天然素材からつくる床材です。日常の掃除は<strong>土砂をモップや掃除機で取り除き、固く絞ったモップで拭く</strong>のが基本で、表面洗浄は年1〜2回が目安とされています。
            </p>
            <p>
              注意したいのは剥離剤です。リンレイは、アルカリ性の剥離剤を使うと変色することがあるとして、中性の剥離剤を指定しています。Pタイルや長尺シートと同じ手順で洗うと傷めるおそれがあるため、床材の品名を先に確認してください。
            </p>
          </>
        }
        sections={[
          {
            heading: "リノリウムの手入れの周期",
            tone: "amber",
            table: {
              head: ["作業", "田島ルーフィング（マーモリウム）", "リンレイ（ポリウレタン表面加工リノリウム）"],
              rows: [
                ["日常の清掃", "ダスターモップや掃除機で土砂を除去し、固絞りモップで拭く。出入口に防塵マットを置く", "1日1〜2回、水拭きまたは中性洗剤で清掃"],
                ["定期の洗浄", "年1〜2回、ポリッシャーで表面を洗浄", "1〜3ヶ月に1回、表面洗浄のうえワックスを塗布"],
                ["剥離して塗り直し", "—", "年1回。中性の剥離剤を使用"],
              ],
              caption: "リンレイの周期は、表面が摩耗してワックスで保護する床の手順です。ワックスを使わない床は田島ルーフィングの欄をご覧ください。",
            },
          },
          {
            heading: "リノリウムの特徴",
            paras: [
              "田島ルーフィングによると、リノリウムは約150年前にイギリスで発明された床材で、医療施設や教育施設で多く使われています。亜麻仁油などの天然素材に由来する抗菌性があります。同社はフォルボ社のリノリウム「マーモリウム」を扱う国内の販売パートナーです。",
              "製品には長尺のシートとタイルがあります。タイルは500mm角や250×1,000mmのサイズが用意されています。",
            ],
            list: [
              "施工後しばらくは亜麻仁油特有のにおいがあるため、換気する（田島ルーフィング）",
              "シートの継ぎ目（溶接部）に隙間があると、そこから液体がしみ込む原因になる（田島ルーフィング）",
              "紫外線で退色する場合がある（リンレイ）",
            ],
          },
          {
            heading: "ワックスが要る床・要らない床",
            table: {
              head: ["床の状態", "考え方"],
              rows: [
                ["表面コーティングが残っている、上履きや歩行量の少ない場所", "ワックスを使わないメンテナンスを推奨（田島ルーフィング）"],
                ["表面の層が摩耗している", "床材がワックスを吸い込みやすくなるため、下地剤を2回塗ってから仕上げのワックスを1〜2回塗る（リンレイ）"],
                ["新しく施工した床", "一般工法は14日以上、耐水工法は7日以上養生した後に、床用洗浄剤で全面を洗い、水拭きして乾燥させる（田島ルーフィング）"],
              ],
            },
            after: [
              "リンレイは、ポリウレタンで表面加工したリノリウムは従来品より摩耗に強い一方、樹脂ワックスの密着性と耐洗剤性が劣ると説明しています。家庭用の床用ワックスには、リノリウムに使えないと表示している製品もあるため、用途の表示を確認してください。",
            ],
          },
          {
            heading: "剥離洗浄を頼むときの注意",
            tone: "green",
            list: [
              "業者に「リノリウムである」ことと品名を伝える。図面や仕上表に「リノリウム」「マーモリウム」と書かれていることがあります",
              "中性の剥離剤を使うか確認する。リンレイはアルカリ性の剥離剤で変色することがあるとしています",
              "ポリッシャーのパッドの種類を確認する。リンレイの手順では緑色のパッドを使います",
              "広い面積に入る前に、目立たない場所で試してもらう",
            ],
            note: (
              <>
                作業の流れは<Link href="/service/stripping-wash/" className="underline">剥離洗浄</Link>、剥離するかどうかの考え方は<Link href="/know/stripping-decision/" className="underline">剥離洗浄の判断</Link>をご覧ください。
              </>
            ),
          },
          {
            heading: "Pタイル・長尺シートとの見分け",
            paras: [
              "リノリウムと長尺ビニル床シートは、どちらもシート状で見た目が似ています。確実なのは、建物の仕上表や施工時の書類で品名を確認する方法です。書類がない場合は、施工会社か管理会社に問い合わせてください。ビニル系の床材の周期とワックスの扱いは別のページにまとめています。",
            ],
            note: (
              <>
                <Link href="/floor/chemical-floor/" className="underline">Pタイル・長尺シート（化学床）のワックスと剥離洗浄</Link>
              </>
            ),
          },
          {
            heading: "よくある質問",
            cards: faqs.map((f) => ({ t: f.q, b: f.a })),
          },
        ]}
        primary={{ href: "/service/stripping-wash/", label: "剥離洗浄の内容を見る" }}
        secondary={{ href: "/service/regular-maintenance/", label: "定期メンテナンスを見る" }}
        related={[
          { href: "/floor/chemical-floor/", label: "Pタイル・長尺シート" },
          { href: "/floor/long-vinyl-sheet/", label: "長尺シートとは" },
          { href: "/facility/hospital-care-facility/", label: "病院・高齢者施設の床清掃" },
          { href: "/facility/school-nursery/", label: "学校・保育園の床清掃" },
          { href: "/maker/tajima/", label: "タジマの床材のお手入れ" },
          { href: "/know/wax-types/", label: "ワックスの種類と選び方" },
        ]}
        sources={[
          { label: "田島ルーフィング「マーモリウム」メンテナンス", href: "https://flooring.tajima.jp/maintenance/160", checked: CHECKED },
          { label: "田島ルーフィング「マーモリウム」タイルのメンテナンス", href: "https://flooring.tajima.jp/maintenance/161", checked: CHECKED },
          { label: "田島ルーフィング 床材サイト「よくあるご質問」", href: "https://flooring.tajima.jp/faq", checked: CHECKED },
          { label: "フォルボ「マーモリウム」", href: "https://www.forbo.com/flooring/ja-jp/marmoleum/bkjmi7", checked: CHECKED },
          { label: "リンレイ「ポリウレタン表面加工リノリウムのメンテナンス」（PDF）", href: "https://www.rinrei.co.jp/prouse/wp-content/uploads/2025/09/polyurethancoatedlinoleumRev5.pdf", checked: CHECKED },
        ]}
      />
    </>
  );
}
