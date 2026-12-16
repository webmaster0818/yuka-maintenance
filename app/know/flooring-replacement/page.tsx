import Link from "next/link";
import KnowArticle from "@/app/components/KnowArticle";

const CHECKED = "2026年12月13日";

const faqs = [
  {
    q: "6畳のフローリングの張り替えはいくらかかりますか？",
    a: "くらしのマーケットの「フローリング張替え」に出品されている330件の表示価格（居室10平米）は、最安50,000円、中央値150,000円、最高500,000円でした（2026年12月13日に当サイトで集計）。10平米は、1畳を1.62平米で計算すると約6畳です。下地の補修や家具の移動などで金額が変わるため、現地確認のうえで見積もりを受け取ってください。",
  },
  {
    q: "フローリングの張り替え時期の目安は何年ですか？",
    a: "朝日ウッドテックは、張り替え時期の目安を15年程度とし、表面がパリパリと剥がれてくる、歩くとギシギシ床鳴りがするといった症状が見られたら検討するよう案内しています。",
  },
  {
    q: "古い床をはがさずに済ませる方法はありますか？",
    a: "既存の床の上から薄い床材を張る「上張り（重ね張り）」があります。DAIKENは、上張りは解体費がかからず工期も短い一方、下地が劣化している場合は選べないとしています。",
  },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export const metadata = {
  title: "フローリング張り替えの費用｜10平米の出品価格330件の分布と工法の違い",
  alternates: { canonical: "/know/flooring-replacement/" },
  description:
    "フローリングの張り替え費用を、くらしのマーケットの出品330件（居室10平米）の分布と、DAIKENが示す8帖あたりの目安で整理しました。中央値は150,000円です。張り替えと上張りの違い、見積もりに別途加わる費用、マンションの確認事項も掲載しています。",
};

export default function FlooringReplacementPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <KnowArticle
        crumb="フローリング張り替えの費用"
        h1="フローリング張り替えの費用｜10平米の出品価格330件の分布と工法の違い"
        lead={
          <>
            <p className="mb-3">
              フローリングの張り替え費用は、くらしのマーケットの出品330件（居室10平米の表示価格）で見ると<strong>中央値150,000円</strong>、15万円以上20万円未満が213件と全体の約65％を占めます。DAIKENは、8帖の張り替えで複合フローリング17〜21万円程度、無垢フローリング20〜26万円程度という目安を示しています。
            </p>
            <p>
              下地の補修や既存床材の撤去が別料金になることもあるため、総額は見積もりの内訳で比べる必要があります。傷や汚れが一部だけであれば、張り替えの前に補修や研磨も選択肢になります。
            </p>
          </>
        }
        notice="くらしのマーケットの集計は、2026年12月13日に「フローリング張替え」の一覧に掲載されていた330件の表示価格（居室10平米）を当サイトで数えたものです。出品価格であり、実際に支払われた金額の統計ではありません。"
        sections={[
          {
            heading: "張り替え費用の分布（10平米・330件）",
            tone: "amber",
            table: {
              head: ["表示価格（居室10平米）", "件数", "割合"],
              rows: [
                ["10万円未満", "9件", "約3％"],
                ["10万円以上15万円未満", "51件", "約15％"],
                ["15万円以上20万円未満", "213件", "約65％"],
                ["20万円以上", "57件", "約17％"],
              ],
              caption: "最安50,000円、下から4分の1の位置が150,000円、中央値150,000円、上から4分の1の位置が175,000円、最高500,000円です。150,000円ちょうどの出品が173件ありました。",
            },
            after: [
              "同じカテゴリのページでは、共通の作業内容として、養生、既存フローリングの撤去、張り替え、廃材の回収・処分、作業後の簡易清掃などが挙げられ、フローリングの費用も含むとされています。集合住宅では、防音規定の確認と、使用する資材の性能の事前説明も共通の作業内容に入っています。",
            ],
          },
          {
            heading: "床材と工法による費用の目安（8帖・DAIKEN）",
            table: {
              head: ["床材", "張り替え工法", "上張り工法"],
              rows: [
                ["複合フローリング", "17〜21万円程度", "12〜15万円程度"],
                ["無垢フローリング", "20〜26万円程度", "15〜20万円程度"],
              ],
              caption: "DAIKENが「材料費と工事費の目安」として示している金額です。解体工事費用、既存床材の撤去費用、下地の補修・施工費用などは別途かかるとしています。",
            },
          },
          {
            heading: "張り替えと上張りの違い",
            table: {
              head: ["", "張り替え", "上張り（重ね張り）"],
              rows: [
                ["工事の内容", "既存の床を撤去してから新しい床を張る", "既存の床の上から新しい床を張る"],
                ["下地", "状態を確認して修繕できる", "劣化している場合は選べない"],
                ["費用・工期", "手間がかかり、工期が長く費用も高くなる", "解体費がかからず工期が短い。範囲によっては最短1日で完成することもある"],
                ["床の高さ", "下地の調整で高さを保ちやすい", "新しい床材の厚みの分だけ上がる"],
              ],
              caption: "DAIKEN「床のリノベーション方法」の説明をもとに整理しました（床の高さの「張り替え」の欄は当サイトの補足です）。",
            },
            note: (
              <>
                上張り用の床材の厚み・価格・条件は<Link href="/know/flooring-overlay/" className="underline">フローリングの重ね張り</Link>で比較しています。
              </>
            ),
          },
          {
            heading: "張り替えを検討する症状",
            list: [
              "表面がパリパリと剥がれてきた、歩くとギシギシ鳴る（朝日ウッドテックは、15年程度を目安に、こうした症状があれば検討するよう案内しています）",
              "床が沈む、広い範囲で変色している（下地まで傷んでいる可能性があるため、上張りの前に下地の確認が必要です）",
              "傷や日焼けが一部だけの場合は、部分補修で済むことがあります",
              "無垢フローリングの傷や汚れは、表面を削る研磨（サンディング）で直せる場合があります",
            ],
            note: (
              <>
                一部の傷は<Link href="/trouble/floor-scratch-repair/" className="underline">フローリングの傷補修</Link>、床鳴りは<Link href="/trouble/floor-squeak/" className="underline">床がきしむ・鳴るとき</Link>、無垢床の再生は<Link href="/know/floor-sanding/" className="underline">床の研磨（サンディング）</Link>をご覧ください。
              </>
            ),
          },
          {
            heading: "見積もりで確認する項目",
            tone: "green",
            list: [
              "既存の床の撤去費と廃材の処分費が含まれているか",
              "下地の補修が必要になった場合の単価と、追加の連絡を受ける時点",
              "床材の品名、厚み、1平米あたりの単価",
              "家具の移動、巾木の交換、ドア下の調整が別料金かどうか",
              "マンションの場合、管理規約で求められる遮音等級と、管理組合への申請書類の用意",
            ],
            note: (
              <>
                見積書の項目の見方は<Link href="/know/estimate-reading/" className="underline">見積書の読み方</Link>で説明しています。
              </>
            ),
          },
          {
            heading: "自分で張り替える場合",
            paras: [
              "既存の床を撤去する張り替えは、下地の確認や修繕、廃材の処分まで必要になります。DAIKENは、張り替え工法では下地の状態によって下地合板や床根太、大引、土台の補修・交換が必要になる場合があるとしています。マンションの防音床や床暖房のある床は、仕上げ材の選び方や施工条件が商品ごとに決まっているため、自分で進める前に管理規約と床材の施工説明書を確認してください。",
            ],
          },
          {
            heading: "よくある質問",
            cards: faqs.map((f) => ({ t: f.q, b: f.a })),
          },
        ]}
        primary={{ href: "/know/flooring-overlay/", label: "フローリングの重ね張りを見る" }}
        secondary={{ href: "/know/floor-sanding/", label: "床の研磨（サンディング）を見る" }}
        related={[
          { href: "/know/cheap-flooring/", label: "安い床材の比較" },
          { href: "/know/flooring-types/", label: "フローリングの種類" },
          { href: "/know/soundproof-flooring/", label: "防音フローリングとは" },
          { href: "/know/tatami-to-flooring-diy/", label: "畳をフローリングにDIYで替える前に" },
          { href: "/know/floor-reform-subsidy/", label: "床リフォームの補助金" },
          { href: "/know/floor-material-types/", label: "床材の種類と特徴" },
          { href: "/know/kitchen-flooring/", label: "キッチンの床リフォームと床材" },
          { href: "/know/floor-protection/", label: "床の養生のしかた" },
          { href: "/trouble/floor-scratch-repair/", label: "フローリングの傷補修" },
          { href: "/trouble/floor-squeak/", label: "床がきしむ・鳴るとき" },
          { href: "/trouble/floor-surface-peeling/", label: "フローリングの表面の剥がれ" },
          { href: "/know/new-home-coating/", label: "新しい床のコーティング" },
          { href: "/floor/flooring/", label: "フローリングのガイド" },
          { href: "/ranking/", label: "床メンテナンス業者ランキング" },
        ]}
        sources={[
          { label: "くらしのマーケット「フローリング張替え」（330件の表示価格を集計）", href: "https://curama.jp/wood-flooring-replacement/", checked: CHECKED },
          { label: "DAIKEN「床のリノベーション方法」", href: "https://www.daiken.jp/buildingmaterials/flooring/trinity/columnipe/007/", checked: CHECKED },
          { label: "朝日ウッドテック「床リフォーム よくあるご質問」", href: "https://www.woodtec.co.jp/products/lineup/flooring/reform/faq/", checked: CHECKED },
        ]}
      />
    </>
  );
}
