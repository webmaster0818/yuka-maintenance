import Link from "next/link";
import KnowArticle from "@/app/components/KnowArticle";

const CHECKED = "2026年12月13日";

const faqs = [
  {
    q: "タイルカーペットは洗濯機で洗えますか？",
    a: "田島ルーフィングとサンゲツの業務用タイルカーペットの資料では、洗濯機で洗う方法は案内されていません。田島ルーフィングは、外して中性洗剤の入った水で洗い、平らな場所でよく乾かす方法を示しています。家庭用の商品で洗濯機に対応するものは、商品の洗濯表示で確認してください。",
  },
  {
    q: "タイルカーペットの掃除機は何日おきにかけますか？",
    a: "田島ルーフィングは毎日1回以上、サンゲツも毎日の掃除機がけを示しています。どちらも事務所などで使う製品の資料です。土足で歩かない住宅では、人の通る場所を中心に、汚れに合わせて調整してください。",
  },
  {
    q: "シミが落ちないときはどうすればよいですか？",
    a: "タイルカーペットは1枚単位で差し替えられます。田島ルーフィングは、新品の予備や、什器の下にある目立たない1枚と交換する方法を示し、予備の確保を勧めています。",
  },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export const metadata = {
  title: "タイルカーペットの洗い方と掃除の頻度｜外して水洗いする手順",
  alternates: { canonical: "/know/tile-carpet-care/" },
  description:
    "タイルカーペットは、汚れのひどい部分だけを外して中性洗剤入りの水で洗い、平らな場所で乾かして戻せます。掃除機の頻度、シミの落とし方、業者の全面クリーニングの周期を、田島ルーフィング・サンゲツ・リンレイの公式資料で整理しました。",
};

export default function TileCarpetCarePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <KnowArticle
        crumb="タイルカーペットの洗い方"
        h1="タイルカーペットの洗い方と掃除の頻度｜外して水洗いする手順"
        lead={
          <>
            <p className="mb-3">
              タイルカーペットの汚れがひどい部分は、<strong>その1枚を外し、中性洗剤の入った水で洗い、平らな場所でよく乾かしてから戻す</strong>方法で洗えます。田島ルーフィングが事務所などで使う製品の手入れとして示している手順です。
            </p>
            <p>
              普段の掃除は掃除機が中心です。汚れの多くは靴底などから入る乾いた土砂のため、奥に入り込む前に吸い取ると、洗う回数を減らせます。
            </p>
          </>
        }
        sections={[
          {
            heading: "外して水洗いする手順",
            tone: "amber",
            steps: [
              { title: "汚れた1枚を外す", body: "汚れがひどい箇所のタイルだけを持ち上げて外します。接着剤で固定されている場合は、無理に引っぱらず施工した会社に確認してください。" },
              { title: "中性洗剤の入った水で洗う", body: "漂白剤や溶剤は使いません。田島ルーフィングは、溶剤や油性のしみ取り剤で色落ちすることがあるとして、目立たない箇所での確認を求めています。" },
              { title: "洗剤を残さずすすぐ", body: "洗剤が残ると、汚れがまた付きやすくなります。泡が出なくなるまで水で流します。" },
              { title: "平らな場所で乾かす", body: "反りを防ぐため、立てかけずに平らに置き、裏面まで乾いたことを確認します。" },
              { title: "向きをそろえて戻す", body: "裏の矢印などで元の向きを確認して戻します。乾くまでの間は、予備の1枚を入れておくと段差ができません。" },
            ],
            after: [
              "「外す」「中性洗剤入りの水で洗う」「平らな場所で乾かして戻す」が田島ルーフィングの示す手順で、ほかの説明は当サイトの補足です。同社は、この部分洗いを月1〜3回の目安としています。",
            ],
          },
          {
            heading: "掃除の種類と頻度",
            table: {
              head: ["作業", "田島ルーフィング（タピス プレーヌII）", "サンゲツ（カーペットタイル）"],
              rows: [
                ["日常の掃除", "毎日1回以上、掃除機をかける", "毎日掃除機をかける。出入口付近は縦横2回"],
                ["部分・中間の清掃", "汚れた箇所を外して水洗い（月1〜3回）", "3ヶ月〜半年に1回、パウダーやボンネットなどの方式"],
                ["全面クリーニング", "年1〜2回", "半年〜1年に1回、スチームやエクストラクションなどの方式"],
                ["配置の入れ替え", "年1〜2回", "—"],
              ],
              caption: "どちらも事務所などで使う製品の資料です。田島ルーフィングは、全面クリーニングはパイルの傷みや再汚染につながることもあるため、必要最低限にとどめるよう案内しています。",
            },
          },
          {
            heading: "シミの落とし方",
            list: [
              "付いたらすぐ、乾いた布で水分を吸い取る。リンレイは、古くなったシミは変質して除去しにくくなるため早めの処置が必要とし、3日以内の処理を目安に挙げています",
              "シミの外側から内側へ向かって拭く。田島ルーフィングとリンレイに共通する方法です",
              "コーヒー・紅茶は、水で洗った後、水に酢を加えた弱酸性の液で拭く（田島ルーフィング）",
              "コーラ・ジュースは、アンモニア水かほう酸で拭き、中性洗剤入りのぬるま湯を使う（田島ルーフィング）",
              "牛乳や血液などのたんぱく質を含む汚れには熱を加えない（リンレイ）",
              "カーペット専用の洗剤を使うときは、霧吹きで付けて乾いた布に吸い取らせる（サンゲツ）",
            ],
            after: [
              "複数の洗剤を続けて使うと、色落ちや有害なガスの原因になることがあります。酢やアンモニア水と塩素系の漂白剤は、絶対に一緒に使わないでください。",
            ],
            note: (
              <>
                汚れの種類ごとの対処は<Link href="/trouble/carpet-stain/" className="underline">カーペットのシミの落とし方</Link>で詳しく説明しています。
              </>
            ),
          },
          {
            heading: "汚れの原因は乾いた土砂",
            paras: [
              "田島ルーフィングは、汚れの約90％が靴底に付いた土砂としています。サンゲツも、汚れの80％が外部から持ち込まれるとし、内訳の例に砂・粘土30〜40％、髪の毛や動物の毛10〜12％、繊維・綿ぼこり10〜12％を挙げています。",
              "出入口に防塵マットを敷き、そのマットをこまめに掃除すると、室内に入る土砂を減らせます。",
            ],
          },
          {
            heading: "業者のクリーニングを頼む場合",
            tone: "green",
            paras: [
              "部屋全体がくすんでいる、においが残る、部分洗いで洗った箇所だけ色が違って見えるといった場合は、全面クリーニングを検討します。見積もりの際は、洗浄の方式、乾くまでの時間、什器の移動の有無、色落ちの試験をするかを確認してください。",
            ],
            note: (
              <>
                料金は<Link href="/service/carpet-cleaning/" className="underline">カーペットクリーニング</Link>、事務所の床は<Link href="/facility/office/" className="underline">オフィスの床清掃</Link>をご覧ください。
              </>
            ),
          },
          {
            heading: "よくある質問",
            cards: faqs.map((f) => ({ t: f.q, b: f.a })),
          },
        ]}
        primary={{ href: "/service/carpet-cleaning/", label: "カーペットクリーニングの料金を見る" }}
        secondary={{ href: "/trouble/carpet-stain/", label: "カーペットのシミの落とし方を見る" }}
        related={[
          { href: "/floor/carpet/", label: "カーペットのガイド" },
          { href: "/facility/office/", label: "オフィスの床清掃" },
          { href: "/know/store-office-floor/", label: "店舗・事務所の床清掃" },
          { href: "/know/dog-floor-slip/", label: "犬の床の滑り止め" },
          { href: "/maker/tajima/", label: "タジマの床材のお手入れ" },
          { href: "/maker/sangetsu/", label: "サンゲツの床材のお手入れ" },
        ]}
        sources={[
          { label: "田島ルーフィング「タピス プレーヌII」メンテナンス", href: "https://flooring.tajima.jp/maintenance/67", checked: CHECKED },
          { label: "サンゲツ「カーペットタイル メンテナンスガイド」（PDF）", href: "https://contents.sangetsu.co.jp/doc/technical-data/%E3%83%A1%E3%83%B3%E3%83%86%E3%83%8A%E3%83%B3%E3%82%B9_%E3%82%AB%E3%83%BC%E3%83%9A%E3%83%83%E3%83%88%E3%82%BF%E3%82%A4%E3%83%AB.pdf", checked: CHECKED },
          { label: "サンゲツ「カーペット 部分汚れ・シミの取り方」（PDF）", href: "https://contents.sangetsu.co.jp/doc/technical-data/%E3%82%AB%E3%83%BC%E3%83%9A%E3%83%83%E3%83%88_%E6%B1%9A%E3%82%8C%E3%81%AE%E8%90%BD%E3%81%A8%E3%81%97%E6%96%B9.pdf", checked: CHECKED },
          { label: "リンレイ「RCC シミトリクリーナー（マルチタイプ）」", href: "https://www.rinrei.co.jp/prouse/pro_care/carpet_maintenance/carpet_care/rcc_stain_remover.html", checked: "2026年12月16日" },
          { label: "リンレイ「カーペットのシミ取り」（PDF）", href: "https://www.rinrei.co.jp/prouse_dl/virtual_maintenance_labo/floor_maintenance/carpet_a_2.pdf", checked: CHECKED },
        ]}
      />
    </>
  );
}
