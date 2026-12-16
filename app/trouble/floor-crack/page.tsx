import Link from "next/link";
import KnowArticle from "@/app/components/KnowArticle";

const CHECKED = "2026年11月29日";

const faqs = [
  {
    q: "フローリングの表面にひび割れが出るのはなぜですか？",
    a:
      "パナソニックは、ひび割れは湿度や温度変化による床材の伸縮によって起こると説明しています。" +
      "朝日ウッドテックも、表面挽き板のひび割れは湿度や温度変化によるフロアの伸縮によって起こることがあるとしています。" +
      "各社の資料では、エアコン・暖房の長時間使用による乾燥、暖房器具や冷蔵庫の熱風、床の水ぬれ、窓際の直射日光がきっかけとして挙げられています。",
  },
  {
    q: "部屋の湿度はどのくらいに保てばよいですか？",
    a:
      "パナソニックは、エアコンや強制排気型の暖房装置などを連続運転する場合は加湿器などで湿度を調整し、望ましい湿度は45〜70％としています。" +
      "ノダも、加湿器等で適度な湿気（約45〜70％）を補うよう案内しています。" +
      "ただし、加湿器の吹出口近くの床が水ぬれすると変色やひび割れのもとになるため、加湿器の位置を高くするか吹出口の向きを変えるよう、永大産業・パナソニック・ノダが案内しています。",
  },
  {
    q: "ひび割れた床は自分で直せますか？",
    a:
      "ひび割れを元に戻す方法は、今回確認した各社の資料には記載がありませんでした。" +
      "DAIKENは床材の傷について、傷がひどい場合や補修してもきれいに直らない場合は専門の補修業者に依頼するよう案内しています。" +
      "範囲が広い場合や張り替えを考える場合は、永大産業の案内のとおり、購入した施工店・マンション管理会社などに相談してください。",
  },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export const metadata = {
  title: "フローリングの表面にひび割れが出た｜乾燥・熱・水ぬれ・日光など原因と防ぎ方を床材メーカーの公式資料で確認",
  alternates: { canonical: "/trouble/floor-crack/" },
  description:
    "フローリングの表面にひび割れが出たときに、何が原因になりやすいか、どう防ぐか、どこに相談するかを、" +
    "パナソニック・永大産業（EIDAI）・ノダ・DAIKEN・朝日ウッドテック・LIXILの公式資料から整理しました。",
};

export default function FloorCrackPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <KnowArticle
        crumbParent="症状別の対処"
        crumb="フローリングの表面のひび割れ"
        h1="フローリングの表面にひび割れが出た｜乾燥・熱・水ぬれ・日光など原因と防ぎ方を床材メーカーの公式資料で確認"
        lead={
          <>
            <p className="mb-3">
              パナソニックは、フローリングの
              <strong>ひび割れは湿度や温度変化による床材の伸縮によって起こる</strong>と説明し、
              温風などを直接床に当てないこと、床に水分がかからないようにすることを案内しています。
              朝日ウッドテックも、表面挽き板のひび割れは湿度や温度変化によるフロアの伸縮によって起こることがあるとしています。
            </p>
            <p>
              各社の資料で、ひび割れのきっかけとして挙げられているのは、
              <strong>エアコン・暖房による乾燥、暖房器具や冷蔵庫の熱風、床の水ぬれ、窓際の直射日光</strong>などです。
              ひび割れを元に戻す方法は今回確認した資料には記載がなく、広がりを防ぐ対策と、施工店などへの相談が中心になります。
            </p>
          </>
        }
        notice={`このページはパナソニック「床への気配り」、永大産業（EIDAI）「木質フローリング快適生活マニュアル」、ノダ「木質床材使用上のご注意」、DAIKEN「ご使用上のご注意」・お客様サポート、朝日ウッドテック「生活される上でのご注意」、LIXILの床材取扱い説明書（いずれも${CHECKED}確認）をもとにしています。床材の品番によって注意事項は異なります。`}
        sections={[
          {
            heading: "ひび割れのきっかけとして各社が挙げているもの",
            table: {
              head: ["きっかけ", "資料の説明"],
              rows: [
                [
                  "エアコン・暖房の長時間使用による乾燥",
                  "室内が乾燥しすぎ、継ぎ目にすき間があいたり表面割れを生じたりすることがある（永大産業・ノダ）。湿度調節が行われないと、ひび割れ・目すき・浮きなどが発生する場合がある（パナソニック）",
                ],
                [
                  "暖房器具・冷蔵庫の熱風",
                  "暖房器具などの熱風や反射式ストーブの熱で床面にクラック（ひび割れ）が生じるおそれ（DAIKEN）。温風ヒーターの熱風や冷蔵庫の熱風が床表面に直接当たらないようにする（パナソニック・ノダ・永大産業）",
                ],
                [
                  "電気カーペット・床暖房の上の敷物",
                  "電気カーペットと床材との間に熱がこもり、床表面にクラックや変色が生じる（ノダ）。床暖房の上に放熱を妨げるものを置くと、熱がこもってひび割れ・変形・収縮・変色の原因になる（パナソニック・DAIKEN）",
                ],
                [
                  "水ぬれ・加湿器の吹出口",
                  "長時間ぬれたままにすると、ひび割れやシミ、変色のもとになる（永大産業・ノダ・DAIKEN）。加湿器の吹出口近くの床が水ぬれし、変色やひび割れを起こすおそれ（パナソニック・永大産業・ノダ）",
                ],
                [
                  "窓際の直射日光",
                  "直射日光が長時間当たると、日焼けによる変色やひび割れが生じやすくなる（永大産業・ノダ・パナソニック）",
                ],
              ],
              caption: "LIXILの床材取扱い説明書にも、熱や乾燥によるひび割れや、日焼けによる変色やひび割れについての注意があります。",
            },
          },
          {
            heading: "ひび割れを見つけたときの見方",
            list: [
              "暖房器具・冷蔵庫の前やホットカーペットの下など、特定の場所に出ている：その場所の熱風や、敷物との間にこもった熱がきっかけになっていないかを確かめます。暖房器具ごとの注意は暖房器具とホットカーペットのページにまとめています。",
              "加湿器のそば・窓際・キッチンなど、水がかかる場所に出ている：水ぬれがきっかけのことがあります。各社は、ぬれた場合はすぐに拭き取るよう案内しています。",
              "部屋全体の継ぎ目にすき間と一緒に出ている：パナソニック・ノダは、エアコンなどを連続運転するときは加湿器などで湿度を45〜70％に調整するよう案内しています。",
              "表面がめくれてはがれてきた：ひび割れではなく表面のはがれとして扱います（表面のはがれのページで整理しています）。",
            ],
          },
          {
            heading: "広げないための対策と相談先",
            tone: "amber",
            steps: [
              {
                title: "温風や熱風が床に直接当たらないようにする",
                body: "パナソニックは、温風ヒーターを使う場合はマットを敷くなどしてひび割れを予防し、冷蔵庫の熱風が床表面に直接当たらないようマットを敷くよう案内しています。DAIKENは、床表面に断熱性のあるシートなどを敷くことを勧めています。",
              },
              {
                title: "エアコン・暖房を連続運転するときは湿度を調整する",
                body: "パナソニックは望ましい湿度を45〜70％、ノダは約45〜70％としています。加湿器は、吹出口近くの床がぬれないよう位置や向きを変えます（永大産業・パナソニック・ノダ）。",
              },
              {
                title: "水がかかったらすぐに拭き取り、直射日光はカーテンなどで遮る",
                body: "永大産業・ノダ・DAIKENは水ぬれをすぐに拭き取るよう、永大産業・ノダ・パナソニックは直射日光をカーテンやブラインドなどで遮るよう案内しています。",
              },
              {
                title: "広い範囲のひび割れや張り替えは施工した会社に相談する",
                body: "永大産業は、使用中のフローリングについて、購入した施工店・マンション管理会社・引き渡しを受けたゼネコンに確認するよう案内しています。DAIKENは、傷がひどい場合や補修してもきれいに直らない場合は専門の補修業者に依頼するよう案内しています。",
              },
            ],
            note: (
              <>
                暖房器具ごとの注意は<Link href="/know/heater-hot-carpet-floor/" className="underline">ホットカーペット・暖房器具とフローリング</Link>、
                水ぬれの対策は<Link href="/know/floor-water-damage/" className="underline">水こぼし・結露から床を守る</Link>、
                日光による変化は<Link href="/know/floor-sunlight-fade/" className="underline">床の日焼け・色あせ</Link>にまとめています。
              </>
            ),
          },
          {
            heading: "よくある質問",
            cards: faqs.map((f) => ({ t: f.q, b: f.a })),
          },
        ]}
        primary={{ href: "/know/floor-symptoms/", label: "床の症状の切り分け方を見る" }}
        secondary={{ href: "/know/heater-hot-carpet-floor/", label: "暖房器具と床の注意を見る" }}
        related={[
          { href: "/trouble/floor-warping/", label: "フローリングの反りの原因と直し方" },
          { href: "/know/floor-symptoms/", label: "床の症状の切り分け方" },
          { href: "/know/heater-hot-carpet-floor/", label: "ホットカーペット・暖房器具とフローリング" },
          { href: "/know/floor-water-damage/", label: "水こぼし・結露から床を守る" },
          { href: "/know/floor-sunlight-fade/", label: "床の日焼け・色あせ" },
          { href: "/trouble/floor-squeak/", label: "フローリングの床鳴り・すき間" },
          { href: "/trouble/floor-surface-peeling/", label: "フローリングの表面がはがれる・めくれる" },
          { href: "/trouble/floor-scratch-repair/", label: "フローリングの傷・へこみの補修" },
        ]}
        sources={[
          { label: "パナソニック「床への気配り｜木質床材・フローリングのお手入れ」", href: "https://sumai.panasonic.jp/support/care/floor/02/", checked: CHECKED },
          { label: "永大産業（EIDAI）「木質フローリング快適生活マニュアル」（PDF）", href: "https://www.eidai.com/contact/oteire/pdf/K1892609.pdf", checked: CHECKED },
          { label: "ノダ「木質床材使用上のご注意」（PDF）", href: "https://www.noda-co.jp/pdf/support/notice/shiyoujyou_tyui.pdf", checked: CHECKED },
          { label: "DAIKEN「ご使用上のご注意｜フローリング・床材」", href: "https://www.daiken.jp/buildingmaterials/flooring/precautionsforuse/", checked: CHECKED },
          { label: "DAIKEN お客様サポート「床材の補修方法を教えてほしいのですが？」", href: "https://faq.daiken.jp/faq/show/209?site_domain=user", checked: CHECKED },
          { label: "朝日ウッドテック「生活される上でのご注意｜床のお手入れ」", href: "https://www.woodtec.co.jp/maintenance/index05/", checked: CHECKED },
          { label: "LIXIL「床材 取扱い説明書」MAP-6（PDF）", href: "https://assets.lixil.com/content/dam/lixil-assets/manual/oldmpi/2020/MDD_871180.pdf", checked: CHECKED },
        ]}
      />
    </>
  );
}
