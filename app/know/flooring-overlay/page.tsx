import Link from "next/link";
import KnowArticle from "@/app/components/KnowArticle";

const CHECKED = "2026年12月13日";

const faqs = [
  {
    q: "重ね張りをすると床はどのくらい高くなりますか？",
    a: "使う床材の厚みの分だけ高くなります。このページで比較した商品は1.5mmから6.1mmです。パナソニックは、ドアと床のすき間が3mmの場合、3mmや6mmの床材ではドアの下を切る作業が必要になるが、1.5mmの床材では不要になると説明しています。",
  },
  {
    q: "床暖房のある床にも重ね張りできますか？",
    a: "商品によります。EIDAIの「カバーリエ」は床暖房のある床に対応し、朝日ウッドテックの「スマートレイヤーE」は既存の床暖房を使う現場では施工できません。DAIKENの「イエリアフロア3T」は、床暖房のあるマンション用の直張りフロアには施工できないとしています。",
  },
  {
    q: "クッションフロアの上にフローリングを重ね張りできますか？",
    a: "DAIKENの「イエリアフロア3T」は、既存の床が無垢材・クッションフロア・タイルなどの場合は施工できません。パナソニックの「ウスイータ」は、耐熱タイプと滑り配慮の耐熱タイプがクッションフロアの上にも施工できます。",
  },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export const metadata = {
  title: "フローリングの重ね張り（上張り）の費用と条件｜4社8商品の厚みと価格",
  alternates: { canonical: "/know/flooring-overlay/" },
  description:
    "フローリングの重ね張り（上張り）に使う床材を、パナソニック・永大産業・DAIKEN・朝日ウッドテックの4社8商品で比較しました。厚みは1.5〜6.1mm、価格は1平米4,820円からです。張り替えとの費用差、床暖房やマンションの防音床の条件、向かない床も整理しています。",
};

export default function FlooringOverlayPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <KnowArticle
        crumb="フローリングの重ね張り"
        h1="フローリングの重ね張り（上張り）の費用と条件｜4社8商品の厚みと価格"
        lead={
          <>
            <p className="mb-3">
              フローリングの重ね張り（上張り）は、今の床を撤去せず、その上から薄い床材を張る工事です。DAIKENは8帖の目安を複合フローリングで12〜15万円程度とし、<strong>張り替えの17〜21万円程度より低い金額</strong>を示しています。
            </p>
            <p>
              ただし、下地が傷んでいる床には向きません。今の床が無垢材・クッションフロア・タイルの場合、床暖房がある場合、マンションの防音床の場合は、使える商品が限られます。
            </p>
          </>
        }
        sections={[
          {
            heading: "重ね張りに使う床材の厚みと価格",
            tone: "amber",
            table: {
              head: ["商品", "厚み", "価格（1平米）", "10平米の材料費", "床暖房・防音床の条件"],
              rows: [
                ["パナソニック ウスイータ", "1.5mm", "掲載なし", "—", "LL-45の防音直貼り床の上に施工可（遮音性能は保証値ではない）"],
                ["永大産業 カバーリエ", "1.8mm", "6,450円", "64,500円", "床暖房のある床に対応。LL-45の床の上で同じ遮音性能を維持"],
                ["DAIKEN イエリアフロア3T スタンダード", "3mm", "4,820円", "48,200円", "床暖房のある直張りフロアは不可。LL-45の上は可、LL-40の上は不可"],
                ["朝日ウッドテック スマートレイヤーE", "3mm", "5,430円", "54,300円", "既存の床暖房を使う現場は不可"],
                ["朝日ウッドテック スマートレイヤー", "3.6mm", "10,920円", "109,200円", "床暖房に対応"],
                ["DAIKEN イエリアフロア6T スタンダード", "5.8mm", "6,430円", "64,300円", "商品ごとの施工説明書で確認"],
                ["永大産業 アトムフラット", "6mm", "5,850円", "58,500円", "商品ごとの施工説明書で確認"],
                ["朝日ウッドテック スーパー6", "6.1mm", "7,000円", "70,000円", "既設の床暖房の床の上は不可"],
              ],
              caption: "価格は各社が公式サイトに掲載している床材の価格で、工事費は含みません。永大産業と朝日ウッドテックは税別の表示、DAIKENのページには税の表示がありませんでした。10平米の材料費は、1平米の価格を10倍した当サイトの計算で、切り落としの分や接着剤などは含みません。",
            },
          },
          {
            heading: "張り替えと比べた費用と工期",
            paras: [
              "DAIKENは、上張り工法は解体費がかからず工期が短く、範囲によっては最短1日で完成することもあるとしています。8帖の目安は、複合フローリングで上張り12〜15万円程度・張り替え17〜21万円程度、無垢フローリングで上張り15〜20万円程度・張り替え20〜26万円程度です。",
              "パナソニックは、厚さ1.5mmの「ウスイータ」を使った場合、貼り替えに比べて材料と工事の価格が約24％（17.4万円）下がり、工事日数が約4日から約2日になるという試算を示しています。2023年8月時点のリフォーム店4社の見積もり平均で、玄関・LDK・洋室にある防音の直貼り床材を貼り替える場合との比較です。",
            ],
            after: [
              "くらしのマーケットの「フローリング張替え」に掲載された330件のうち、出品名に上張り・重ね張りなどの言葉を含むものは22件で、10平米の表示価格は最安80,000円、中央値147,500円、最高330,000円でした（2026年12月13日に当サイトで集計）。張り替えと両方を受ける出品も含みます。",
            ],
            note: (
              <>
                330件全体の価格の分布は<Link href="/know/flooring-replacement/" className="underline">フローリング張り替えの費用</Link>に掲載しています。
              </>
            ),
          },
          {
            heading: "重ね張りに向かない床",
            list: [
              "歩くと沈む、下地が腐っているなど、下地が劣化している床（DAIKENは上張り工法を選べないとしています）",
              "床鳴りがある床。上から張る前に原因を確認し、必要なら下地を直します",
              "無垢材・クッションフロア・タイルの床（DAIKEN イエリアフロア3Tは施工不可。クッションフロアはウスイータの耐熱タイプなど対応する商品があります）",
              "ドアや引き戸と床のすき間が、床材の厚みより小さい部屋（ドアの下を切る作業が必要になります）",
            ],
          },
          {
            heading: "マンションで確認すること",
            tone: "green",
            steps: [
              { title: "管理規約と申請", body: "永大産業は、マンションのリフォームではまず管理規約を確認し、管理組合や管理会社に相談するよう案内しています。" },
              { title: "今の床の遮音等級", body: "DAIKENのイエリアフロア3Tは、ΔLL(I)-4（LL-45）の直張り防音床材の上には施工できますが、ΔLL(I)-5（LL-40）の上には施工できません。施工後の遮音性能も保証していません。" },
              { title: "遮音性能の資料", body: "永大産業のカバーリエはLL-45の床の上に張って測定したデータを、パナソニックのウスイータは遮音性能の試験成績書を用意しています。どちらも床材そのものに遮音性能があるわけではありません。" },
              { title: "キャスターや車いす", body: "防音の直貼り床の上に張ると、キャスターが使えない、耐キャスター性能がなくなるとしている商品があります。椅子の脚や介護用品を使う部屋では先に確認してください。" },
            ],
          },
          {
            heading: "自分で重ね張りする場合",
            paras: [
              "上張り用の床材は、商品ごとに接着剤や両面テープが指定されています。永大産業のカバーリエは、マンションの直貼り床と、木造戸建てや二重床とで、使う部材と施工手順が異なります。DAIKENは、施工の前に必ず仮並べをして色柄のバランスを確認するよう案内しています。賃貸住宅では、接着剤を使う前に貸主や管理会社の承諾を得てください。",
            ],
          },
          {
            heading: "よくある質問",
            cards: faqs.map((f) => ({ t: f.q, b: f.a })),
          },
        ]}
        primary={{ href: "/know/flooring-replacement/", label: "フローリング張り替えの費用を見る" }}
        secondary={{ href: "/know/estimate-reading/", label: "見積書の読み方を見る" }}
        related={[
          { href: "/know/cheap-flooring/", label: "安い床材の比較" },
          { href: "/know/floor-tile-overlay/", label: "フロアタイルの重ね貼り" },
          { href: "/trouble/floor-squeak/", label: "床がきしむ・鳴るとき" },
          { href: "/trouble/soundproof-floor-soft/", label: "防音フローリングがふわふわする" },
          { href: "/know/dog-floor-slip/", label: "犬の床の滑り止め" },
          { href: "/know/floor-heating-coating/", label: "床暖房のある床のコーティング" },
          { href: "/maker/daiken/", label: "DAIKENの床のお手入れ" },
          { href: "/maker/woodtec/", label: "朝日ウッドテックの床のお手入れ" },
        ]}
        sources={[
          { label: "DAIKEN「床のリノベーション方法」", href: "https://www.daiken.jp/buildingmaterials/flooring/trinity/columnipe/007/", checked: CHECKED },
          { label: "DAIKEN「リフォーム用床材」ラインアップ", href: "https://www.daiken.jp/buildingmaterials/flooring/lineup/remodelflooring.html", checked: CHECKED },
          { label: "DAIKEN「イエリアフロア3T」商品詳細", href: "https://www.daiken.jp/product/DispDetail.do?volumeName=00001&itemID=t000101184349", checked: CHECKED },
          { label: "パナソニック「ウスイータ」", href: "https://sumai.panasonic.jp/interior/floor/usui-ta-lp/", checked: CHECKED },
          { label: "永大産業（EIDAI）「カバーリエ」", href: "https://www.eidai.com/product/flooring/coverlie/", checked: CHECKED },
          { label: "永大産業（EIDAI）フローリング 商品一覧", href: "https://www.eidai.com/product/flooring/", checked: CHECKED },
          { label: "朝日ウッドテック「スマートレイヤーE」", href: "https://www.woodtec.co.jp/products/lineup/flooring/anex/st-smartlayer-e/", checked: CHECKED },
          { label: "朝日ウッドテック「スマートレイヤー」", href: "https://www.woodtec.co.jp/products/lineup/flooring/anex/st-smartlayer/", checked: CHECKED },
          { label: "朝日ウッドテック「スーパー6」", href: "https://www.woodtec.co.jp/products/lineup/flooring/anex/stsuper6/", checked: CHECKED },
          { label: "くらしのマーケット「フローリング張替え」", href: "https://curama.jp/wood-flooring-replacement/", checked: CHECKED },
        ]}
      />
    </>
  );
}
