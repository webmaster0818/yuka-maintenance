import Link from "next/link";
import KnowArticle from "@/app/components/KnowArticle";

const CHECKED = "2026年12月16日";

const faqs = [
  {
    q: "長尺シートは住宅でも使えますか？",
    a: "使えます。田島ルーフィングは、住宅の水まわりまで用途に応じた製品を選べると説明しています。ただし、店舗や施設向けの製品が中心のため、足あたりのやわらかさを優先する場合はクッションフロアも候補になります。",
  },
  {
    q: "長尺シートの厚みはどのくらいですか？",
    a: "製品によって異なります。田島ルーフィングの例では、発泡層のない「パーマリューム」が2.0mmと2.5mm、発泡層のある「ACフロア」が2.8mm・3.5mm・6.0mmです。",
  },
  {
    q: "長尺シートにワックスは必要ですか？",
    a: "製品によります。ノーワックスタイプや防滑性シートは、ワックスを使わない管理が基本です。ワックスの要否は、製品ごとのメンテナンス資料で確認してください。",
  },
  {
    q: "リノリウムとは違いますか？",
    a: "違う床材です。長尺シートの多くは塩化ビニル系で、リノリウムは天然由来の原料からつくられます。見た目が似ていても、使える洗剤や剥離剤が異なります。",
  },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export const metadata = {
  title: "長尺シートとは｜クッションフロアとの違い・種類と厚み・使う場所の選び方",
  alternates: { canonical: "/floor/long-vinyl-sheet/" },
  description:
    "長尺シートは、ロール状で供給される塩化ビニル系の床材です。店舗・病院・学校・オフィスのほか、共用部の通路や階段にも使われます。クッションフロアとの違い、発泡層の有無や防滑性による種類、厚み、掃除方法、ワックスの要否を田島ルーフィングとサンゲツの公式情報で整理しました。",
};

export default function LongVinylSheetPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <KnowArticle
        crumbParent="床材別ガイド"
        crumb="長尺シート"
        h1="長尺シートとは｜クッションフロアとの違いと種類・厚みの選び方"
        lead={
          <>
            <p className="mb-3">長尺シートは、<strong>ロール状で供給される塩化ビニル系の床材（ビニル床シート）</strong>です。継ぎ目を少なく仕上げられるため、店舗・病院・学校・オフィスなど、人の出入りが多い場所で使われています。</p>
            <p>同じシート状のクッションフロアは、主に住宅向けの床材です。長尺シートは<strong>耐久性・防滑性・清掃性</strong>を重視した製品が中心で、屋外の通路や階段に使う製品もあります。</p>
          </>
        }
        notice="このページは、田島ルーフィングとサンゲツの公式情報（いずれも2026年12月16日確認）をもとに、当サイトが整理したものです。製品によって性能と使用できる場所が異なるため、採用の前にメーカーの製品情報をご確認ください。"
        sections={[
          {
            heading: "長尺シートとクッションフロア・Pタイルの違い",
            tone: "amber",
            table: {
              head: ["項目", "長尺シート", "クッションフロア", "Pタイル"],
              rows: [
                ["形状", "ロール状のシート", "ロール状のシート", "1枚ずつ張るタイル"],
                ["主な用途", "店舗、病院、学校、オフィス", "住宅", "公共施設、オフィス"],
                ["重視される性能", "耐久性、防滑性、清掃性", "やわらかな足あたり、扱いやすさ、水まわりとの相性", "丈夫さ。シンプルで硬質な印象"],
              ],
              caption: "田島ルーフィングのFAQ「シート」「タイル」の説明を、当サイトが同じ項目で並べたものです。",
            },
            note: (<>Pタイルの種類と石綿（アスベスト）の確認は<Link href="/floor/p-tile/" className="underline">Pタイルとは</Link>、クッションフロアの手入れは<Link href="/floor/cushion-floor/" className="underline">クッションフロアのガイド</Link>で説明しています。</>),
          },
          {
            heading: "長尺シートの種類",
            after: [
              "衝撃吸収性は、サンゲツではG値（転倒して衝突したときの衝撃加速度）で示されています。数値が小さいほど衝撃が小さいことを表します。滑りにくさの試験値は、反対に数値が大きいほど滑りにくいことを表します。",
            ],
            table: {
              head: ["種類", "特徴", "メーカーが示す用途・製品の例"],
              rows: [
                ["発泡層のないシート", "汎用タイプ。色柄が多い", "田島ルーフィング「パーマリューム」（厚さ2.0mm・2.5mm）"],
                ["発泡層のあるシート", "転倒時の衝撃を和らげる。保温性があり、歩行音を抑える", "医療・福祉施設、学校。田島ルーフィング「ACフロア」（厚さ2.8mm・3.5mm・6.0mm）"],
                ["単層シート", "耐キャスター性が高く、膨れや破れが起こりにくい", "ストレッチャーや配膳車が通る場所（サンゲツ）"],
                ["防滑性シート（屋内）", "エンボス加工や表面の特殊構造で滑りにくくしている", "飲食店舗、医療・福祉施設（サンゲツ）"],
                ["防滑性シート（屋外）", "紫外線や雨水への耐候性と防滑性を備える", "屋外通路、外部階段、プールサイド。田島ルーフィング「ビュージスタ」"],
              ],
              caption: "田島ルーフィング「ACフロア」「パーマリューム」の紹介記事とFAQ、サンゲツ「Sフロア機能性ガイド」によります。",
            },
          },
          {
            heading: "使う場所から選ぶ目安",
            list: [
              "車椅子や台車が頻繁に通る：耐キャスター性の高い単層シートを候補にする。サンゲツは、重量物を頻繁に動かす場合は下地・施工方法・使用方法にも注意するよう案内している",
              "転倒時の衝撃を抑えたい：発泡層のあるシートを候補にする。田島ルーフィングは、衝撃吸収性と車椅子などの動かしやすさの釣り合いを考えて厚みを選ぶよう説明している",
              "水や油で濡れる：防滑性シートを候補にする。乾いた状態と濡れた状態の差が小さいかどうかも確認する",
              "床暖房の上に張る：対応の可否は製品ごとに異なる。対応品でも、耐熱性のある接着剤と、平滑で乾いた下地が必要になる",
            ],
            note: (<>滑りにくさの指標は<Link href="/know/slip-resistance/" className="underline">滑り抵抗係数（C.S.R）とは</Link>、施設ごとの床の考え方は<Link href="/facility/hospital-care-facility/" className="underline">病院・高齢者施設の床清掃</Link>をご覧ください。</>),
          },
          {
            heading: "掃除の方法とワックスの要否",
            tone: "green",
            after: [
              "表面がざらざらした防滑性シートは手入れの方法が異なります。田島ルーフィングの「クリナ」は、モップ拭きではなく、掃除機とブラシ洗浄を基本とし、ワックスを使わない管理がすすめられています。",
              "サンゲツのワックスフリー単層シートは、自動床洗浄機での洗浄やバフィングで表面を整えることで、製品の寿命を通してワックスがけが不要とされています。",
            ],
            steps: [
              { title: "ほこりと砂を取り除く", body: "掃除機などで、ほこりやごみを先に取り除きます。" },
              { title: "固く絞ったモップで水拭きする", body: "日常の手入れは、固く絞った雑巾やモップでの水拭きが基本です。" },
              { title: "落ちない汚れは薄めた中性洗剤を使う", body: "洗剤を使った後は、洗剤分が残らないように拭き取ります。" },
            ],
            note: (<>ワックスを塗るタイプの洗浄と塗り直しの周期は<Link href="/floor/chemical-floor/" className="underline">Pタイル・長尺シートのワックスと剥離洗浄</Link>に掲載しています。</>),
          },
          {
            heading: "張り替えや補修を依頼するときに伝えること",
            list: [
              "製品名または品番。分からない場合は、建物の仕上表や竣工図で「ビニル床シート」の欄を確認する",
              "継ぎ目と壁際の立ち上がりの状態。水まわりでは、床材だけでなく継ぎ目や立ち上がりの納め方まで確認することが大切とされている（田島ルーフィング）",
              "建物の竣工年。古いビニル床シートや接着剤には石綿を含むものがあるため、改修の前に調査が必要になる",
            ],
            note: (<>石綿の事前調査の内容は<Link href="/floor/p-tile/" className="underline">Pタイルとは｜石綿の確認</Link>で説明しています。</>),
          },
          {
            heading: "よくある質問",
            cards: faqs.map((f) => ({ t: f.q, b: f.a })),
          },
        ]}
        primary={{ href: "/floor/chemical-floor/", label: "ワックスと剥離洗浄の周期を見る" }}
        secondary={{ href: "/service/regular-maintenance/", label: "定期メンテナンスを見る" }}
        related={[
          { href: "/floor/p-tile/", label: "Pタイルとは" },
          { href: "/floor/chemical-floor/", label: "Pタイル・長尺シートのワックス" },
          { href: "/floor/linoleum/", label: "リノリウムの床" },
          { href: "/know/floor-material-types/", label: "床材の種類と特徴" },
          { href: "/know/slip-resistance/", label: "滑り抵抗係数とは" },
          { href: "/know/floor-polisher/", label: "床用ポリッシャーの使い方" },
        ]}
        sources={[
          { label: "田島ルーフィング 床材サイト FAQ「シート」", href: "https://flooring.tajima.jp/faq/1", checked: CHECKED },
          { label: "田島ルーフィング 床材サイト FAQ「タイル」", href: "https://flooring.tajima.jp/faq/3", checked: CHECKED },
          { label: "田島ルーフィング「柔らかい発泡層つきビニル床シート」", href: "https://flooring.tajima.jp/magazine/42", checked: CHECKED },
          { label: "田島ルーフィング「TAJIMAの床材ギャラリー｜昭和編③」", href: "https://flooring.tajima.jp/magazine/5", checked: CHECKED },
          { label: "サンゲツ Sフロア機能性ガイド「滑りにくい」", href: "https://www.sangetsu.co.jp/newproduct/sfloor/nonslip/", checked: CHECKED },
          { label: "サンゲツ Sフロア機能性ガイド「衝撃を吸収する」", href: "https://www.sangetsu.co.jp/newproduct/sfloor/shockabsorption/", checked: CHECKED },
          { label: "サンゲツ Sフロア機能性ガイド「重量物の移動に強い」", href: "https://www.sangetsu.co.jp/newproduct/sfloor/heavyobject/", checked: CHECKED },
          { label: "サンゲツ Sフロア機能性ガイド「ワックスメンテナンスが不要」", href: "https://www.sangetsu.co.jp/newproduct/sfloor/waxfree/", checked: CHECKED },
        ]}
      />
    </>
  );
}
