import Link from "next/link";
import KnowArticle from "@/app/components/KnowArticle";

const CHECKED = "2026年12月16日";

const faqs = [
  {
    q: "一番安い床材は何ですか？",
    a: "DAIKENが示す8帖の工事費込みの目安では、クッションフロアが最も安く、上張りで5〜10万円程度、張り替えで6〜12万円程度です。次に安いのはフロアタイルで、上張り6〜10万円程度、張り替え8〜15万円程度です。",
  },
  {
    q: "フローリングの坪単価はいくらですか？",
    a: "DAIKENの8商品の1㎡あたりの希望小売価格（4,820〜14,280円、税別）を1坪（約3.31㎡）に換算すると、約1.6〜4.7万円です。材料だけの価格で、施工費は含みません。通販の無垢・複合フローリング25品番では、1㎡3,608〜5,489円（税込）なので、1坪あたり約1.2〜1.8万円です。",
  },
  {
    q: "フローリングを安くする方法はありますか？",
    a: "今の床の上に薄い床材を張る「上張り」にすると、解体の費用がかかりません。DAIKENの目安では、複合フローリングの8帖は張り替えが17〜21万円程度、上張りが12〜15万円程度です。下地が傷んでいる場合は選べません。",
  },
  {
    q: "無垢フローリングでも安いものはありますか？",
    a: "あります。無垢フローリングドットコムで1㎡5,000円未満（税別）に分類されていた通常販売の床材は、1㎡あたり3,608〜5,489円（税込）でした。パイン、アカシア、バーチなどで、節や色むらが入る等級が中心です。",
  },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export const metadata = {
  title: "フローリングの価格と安い床材の比較｜8帖の工事費・1㎡の値段・坪単価の一覧",
  alternates: { canonical: "/know/cheap-flooring/" },
  description:
    "フローリングの価格は、8帖の張り替えで複合フローリング17〜21万円程度、上張りなら12〜15万円程度が目安です（DAIKEN）。材料だけの値段は1㎡4,820〜14,280円（8商品）。最も安い床材のクッションフロアとの差、坪単価、安くする方法を一覧で比較しました。",
};

export default function CheapFlooringPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <KnowArticle
        crumb="安い床材の比較"
        h1="安い床材はどれ？｜8帖の工事費と1㎡の材料価格で比較した選び方"
        lead={
          <>
            <p className="mb-3">フローリングの価格は、8帖の張り替えで<strong>複合フローリング17〜21万円程度、無垢フローリング20〜26万円程度</strong>が目安です（DAIKEN、工事費込み）。今の床の上に張る上張りなら、複合フローリングで12〜15万円程度に下がります。材料だけの値段は、DAIKENの8商品で1㎡4,820〜14,280円（税別）、1坪あたり約1.6〜4.7万円です。</p>
            <p className="mb-3">工事費を含めて最も安い床材は<strong>クッションフロア</strong>です。DAIKENの目安では、8帖で上張り5〜10万円程度、張り替え6〜12万円程度とされています。2番目は<strong>フロアタイル</strong>で、上張り6〜10万円程度です。</p>
            <p>木の床にしたい場合は、今の床の上に張る薄いフローリングか、節や色むらのある等級の無垢材を選ぶと、材料の価格を抑えられます。</p>
          </>
        }
        notice={`工事費の目安と商品価格は、DAIKENと無垢フローリングドットコムの公式サイト（${CHECKED}確認）によるものです。実際の費用は、部屋の広さや下地の状態で変わります。リフォーム会社の見積もりで確認してください。`}
        sections={[
          {
            heading: "8帖の費用を安い順に並べると",
            tone: "amber",
            table: {
              head: ["床材", "上張り（今の床の上に張る）", "張り替え", "安さと引き換えになる点"],
              rows: [
                ["クッションフロア", "5〜10万円程度", "6〜12万円程度", "傷がつきやすく、長く使うと色あせや劣化が目立つことがある"],
                ["フロアタイル", "6〜10万円程度", "8〜15万円程度", "硬くて足音が響きやすい。床に直接座る部屋にはやや不向き"],
                ["複合フローリング", "12〜15万円程度", "17〜21万円程度", "表面が天然木のものは、選べる樹種が限られる"],
                ["無垢フローリング", "15〜20万円程度", "20〜26万円程度", "傷や水分に弱く、手入れの手間がかかる"],
              ],
              caption: "材料費と工事費を合わせたDAIKENの目安です。今の床の解体・撤去や、下地の補修の費用は別途かかる場合があります。",
            },
            note: (
              <>
                業者の表示価格の分布は<Link href="/know/flooring-replacement/" className="underline">フローリング張り替えの費用</Link>で集計しています。
              </>
            ),
          },
          {
            heading: "木質床材の材料価格（DAIKENの8商品）",
            paras: [
              "DAIKENの商品ページに載っている1㎡あたりの価格を、安い順に並べました。最も安い上張り用の「イエリアフロア3T スタンダード」と、最も高い「トリニティ」では約3倍の差があります。",
            ],
            table: {
              head: ["商品名", "表面", "1㎡の価格", "1坪の価格（計算値）", "8帖分の材料費（計算値）"],
              rows: [
                ["イエリアフロア3T スタンダード（上張り用）", "化粧シート", "4,820円", "約1.6万円", "約6.2万円"],
                ["イエリアフロア6T スタンダード（上張り兼用）", "化粧シート", "6,430円", "約2.1万円", "約8.3万円"],
                ["フォレスティアJM／JA", "天然木", "7,970円", "約2.6万円", "約10.3万円"],
                ["吸着フローリング", "化粧シート", "8,280円", "約2.7万円", "約10.7万円"],
                ["イエリアフロア スタンダード", "化粧シート", "10,190円", "約3.4万円", "約13.2万円"],
                ["フォレスナチュラルⅡ", "天然木", "10,700〜11,790円", "約3.5〜3.9万円", "約13.9〜15.3万円"],
                ["ジオラスタンダード", "天然木（樹脂を染み込ませて強化）", "12,130円", "約4.0万円", "約15.7万円"],
                ["トリニティ", "化粧シート", "14,280円", "約4.7万円", "約18.5万円"],
              ],
              caption: "価格は2026年6月現在のメーカー希望小売価格で、消費税・施工費は別です。1坪の価格は約3.31㎡、8帖分は1畳を1.62㎡として12.96㎡で計算した当サイトの参考値で、切り落としなどの余分は含みません。",
            },
            after: [
              "「イエリアフロア3T スタンダード」は、今の床が無垢材、クッションフロア、タイルの場合は上に張れません。マンションの防音床の上にも条件があります。安さだけで決めず、今の床の種類を先に確かめてください。",
            ],
          },
          {
            heading: "通販の無垢・複合フローリングの価格（25品番）",
            paras: [
              "無垢フローリングドットコムで「5,000円/㎡未満」に分類されている商品から、壁用のパネル、在庫限り・スポットの商品、予約完売のもの、5,000円を超える仕様を除くと、床材は25品番ありました。税込価格の中央値は1㎡あたり4,389円です。",
            ],
            table: {
              head: ["種類", "品番数", "1㎡の価格（税込）", "主な樹種"],
              rows: [
                ["無垢（15mm厚）", "14", "3,608〜5,489円", "パイン、アカシア、バーチ、西南サクラ"],
                ["複合（6mm・12mm厚）", "11", "4,169〜5,489円", "オーク、バーチ"],
              ],
              caption: "同じ商品でも、塗装の種類が違うものは別の品番として数えています。1ケース単位の販売で、送料・施工費は別です。",
            },
            after: [
              "最も安かったのは、長さ方向に板を継いだ無塗装のメルクシパイン（3,608円）です。オイル仕上げは4,389円です。同社は無塗装のまま使わないよう案内しているため、無塗装品を選ぶ場合は、塗料代と塗る手間もかかります。",
              "同社は、安い価格帯に多い「ワイルドグレード」について、節や色むら、割れを埋めたパテがそれなりの大きさで入ると説明しています。見た目をそろえたい場合は、無料サンプルで確かめてください。",
            ],
          },
          {
            heading: "安くするために確認したいこと",
            steps: [
              { title: "今の床を残せるか調べる", body: "床が沈む、きしむなど下地の傷みがなければ、上張りで解体費を省けます。下地が傷んでいる場合、上張りは選べません（DAIKEN）。" },
              { title: "部屋ごとに床材を分ける", body: "トイレや洗面所は水に強いクッションフロア、居間は木質の床というように分けると、全室を木質の床にするより費用を抑えられます。" },
              { title: "見積もりの項目をそろえる", body: "材料費、工事費、撤去費、下地の補修費、巾木の費用が含まれているかを確かめます。総額だけでは、どこが安いのか比べられません。" },
              { title: "補助金の対象か確かめる", body: "床の断熱改修や段差の解消は、国の制度や介護保険の住宅改修の対象になることがあります。工事の条件があるため、契約前に確認します。" },
            ],
            note: (
              <>
                制度の条件は<Link href="/know/floor-reform-subsidy/" className="underline">床リフォームの補助金</Link>、見積書の確認点は<Link href="/know/estimate-reading/" className="underline">床メンテナンスの見積書の読み方</Link>をご覧ください。
              </>
            ),
          },
          {
            heading: "よくある質問",
            cards: faqs.map((f) => ({ t: f.q, b: f.a })),
          },
        ]}
        primary={{ href: "/know/floor-material-types/", label: "床材の種類と特徴を見る" }}
        secondary={{ href: "/know/flooring-overlay/", label: "重ね張りの条件を見る" }}
        related={[
          { href: "/floor/cushion-floor/", label: "クッションフロアのガイド" },
          { href: "/know/floor-tile-overlay/", label: "フロアタイルの重ね貼り" },
          { href: "/floor/spc/", label: "SPCフローリングとは" },
          { href: "/floor/muku/", label: "無垢フローリングとは" },
          { href: "/know/flooring-replacement/", label: "フローリング張り替えの費用" },
        ]}
        sources={[
          { label: "DAIKEN「床のリノベーション方法は？おすすめの床材や費用・リフォームのポイントを解説」", href: "https://www.daiken.jp/buildingmaterials/flooring/trinity/columnipe/007/", checked: CHECKED },
          { label: "DAIKEN「イエリアフロア3T スタンダード」", href: "https://www.daiken.jp/dcata/series/M6jsTrjS94Lm9DsLZcTpfC9/Flooring/Renovation/IeriaFloor3TStandard/", checked: CHECKED },
          { label: "DAIKEN「イエリアフロア6T スタンダード」", href: "https://www.daiken.jp/dcata/series/jrfk23f20YN1DDnWyVkDMmV/Flooring/Renovation/IeriaFloor6TStandard/", checked: CHECKED },
          { label: "DAIKEN「フォレスティアJM／JA」", href: "https://www.daiken.jp/dcata/series/7Q2NwVM8kDD88Q93dDwRsR5/Flooring/NaturalWoodFlooring/ForestiaJMJA/", checked: CHECKED },
          { label: "DAIKEN「吸着フローリング」", href: "https://www.daiken.jp/dcata/series/29DXRSF5w6c1JXQt6HmNjWX/Flooring/Renovation/AdhesiveFlooring/", checked: CHECKED },
          { label: "DAIKEN「イエリアフロア スタンダード」", href: "https://www.daiken.jp/dcata/series/spHGTXy9yvd7ZN4h0W2Rf37/Flooring/DecorSheet/IeriaFloorStandard/", checked: CHECKED },
          { label: "DAIKEN「フォレスナチュラルⅡ」", href: "https://www.daiken.jp/dcata/series/JM7rw22WjrsRH4XdCPLcknG/Flooring/NaturalWoodFlooring/ForestNatural2/", checked: CHECKED },
          { label: "DAIKEN「ジオラスタンダード」", href: "https://www.daiken.jp/dcata/series/J1sM9bTm3QZLd9CdcJh36XZ/Flooring/Wpc/GeoStandard/", checked: CHECKED },
          { label: "DAIKEN「トリニティ」", href: "https://www.daiken.jp/dcata/series/MWG7w9MchRYDSmr18QL9YGc/Flooring/DecorSheet/Trinity/", checked: CHECKED },
          { label: "無垢フローリングドットコム「5,000円/㎡未満の商品一覧」", href: "https://www.muku-flooring.com/1-5000en-syouhin/", checked: CHECKED },
        ]}
      />
    </>
  );
}
