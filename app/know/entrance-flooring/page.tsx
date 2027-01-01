import Link from "next/link";
import KnowArticle from "@/app/components/KnowArticle";

const CHECKED = "2026年12月15日";
// 国の補助の受付終了と2027年の予算案を確認した日
const STATUS_CHECKED = "2027年1月1日";

const faqs = [
  {
    q: "玄関のタイルは、はがさずに上から張り替えられますか？",
    a: "専用の接着剤で既存のタイルの上に張る「タイルオンタイル工法」があります。LIXILは、玄関の内と外を合わせた床6平米程度なら1日で施工が完了するとしていますが、現場の状況によって異なります。床の高さが変わるため、玄関ドアや上がり框との関係を施工会社に確認してください。",
  },
  {
    q: "玄関の床材には何が使われますか？",
    a: "靴で歩く土間には、コンクリート・モルタル、Pタイル、磁器タイルなどのタイル、大理石や御影石などの天然石が使われます（DAIKEN）。靴を脱いだ先の玄関ホールには、フローリングなど室内用の床材を使います。",
  },
  {
    q: "玄関の床が滑るときは、どのくらいの床材を選べばよいですか？",
    a: "国土交通省の建築設計標準の付録では、履物を履いて歩く出入口の床の推奨値（案）をC.S.R=0.4以上としています。床材のカタログで、ぬれた状態の値も確認してください。",
  },
  {
    q: "上がり框の段差を小さくする工事に補助金は出ますか？",
    a: "国のみらいエコ住宅2026事業は、上がりかまちの段差を小さくする工事を段差解消（8,400円/戸）の対象に含めていましたが、リフォームの受付は2026年12月31日で終了しました（2027年1月1日確認）。要支援・要介護の認定を受けた方は、介護保険の住宅改修で段差の解消が支給の対象になります。工事の前に市区町村への申請が必要です。",
  },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export const metadata = {
  title: "玄関の床リフォームと床材の選び方｜土間タイルの重ね張り・段差・滑りにくさ",
  alternates: { canonical: "/know/entrance-flooring/" },
  description:
    "玄関の床材は、靴で歩く土間（たたき）ではタイル・天然石・モルタル・Pタイルが使われます。既存タイルの上に張るタイルオンタイル工法、滑りにくさの目安C.S.R 0.4以上、上がり框の段差、補助金と介護保険の対象工事を、メーカー公式と国の資料で整理しました。",
};

export default function EntranceFlooringPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <KnowArticle
        crumb="玄関の床リフォームと床材"
        h1="玄関の床リフォームと床材の選び方｜土間（たたき）と上がり框の段差"
        lead={
          <>
            <p className="mb-3">玄関の床は、<strong>靴で歩く土間（たたき）</strong>と、<strong>靴を脱いで上がる玄関ホール</strong>で使う床材が異なります。土間の仕上げには、タイル・天然石・コンクリートやモルタル・Pタイルの4種類があります（DAIKEN）。</p>
            <p>タイルの土間は、はがさずに上から新しいタイルを張る工法があります。LIXILは、玄関の内と外を合わせた床6平米程度の場合、<strong>1日で施工が完了する</strong>目安を示しています。滑りにくさと段差もあわせて確認します。</p>
          </>
        }
        notice="このページは、DAIKENの建築用語集、LIXILの公式サイト、国土交通省・厚生労働省の資料（2026年12月15日確認。国の補助の受付状況は2027年1月1日確認）をもとに、当サイトが整理したものです。工法や補助の可否は住宅の条件によって異なるため、施工会社と制度の窓口にご確認ください。"
        sections={[
          {
            heading: "玄関の土間（たたき）に使われる床材",
            tone: "amber",
            table: {
              head: ["床材", "内容", "当サイトの関連ページ"],
              rows: [
                ["タイル", "粘土を板状にして焼いた磁器タイルなど。LIXILは、住宅の玄関・ポーチに使う床タイルを「外装床タイル」に分類している", "タイルのメンテナンス"],
                ["天然石", "大理石や御影石など、タイル形状の床材", "大理石のメンテナンス"],
                ["コンクリート・モルタル", "コンクリートやモルタルで床を固める仕上げ", "—"],
                ["Pタイル", "塩化ビニル樹脂など、硬質な素材を使ったプラスチック系床材", "Pタイル・長尺シート（化学床）"],
              ],
              caption: "DAIKEN 建築用語集「三和土（たたき）」、LIXIL「外装床タイル（玄関、ポーチ 等）」をもとに作成しました。",
            },
            note: (<>お手入れ方法は<Link href="/floor/tile/" className="underline">タイル</Link>、<Link href="/floor/marble/" className="underline">大理石</Link>、<Link href="/floor/chemical-floor/" className="underline">Pタイル・長尺シート</Link>の各ページで説明しています。</>),
          },
          {
            heading: "土間の床を新しくする方法",
            after: [
              "LIXILの工法は、同社のリフォーム用玄関ドアと、すすめている床タイルを組み合わせることで、段差5mm以下のバリアフリーの基準に対応するとしています。",
            ],
            table: {
              head: ["方法", "内容", "確認すること"],
              rows: [
                ["タイルの上に張る（タイルオンタイル工法）", "専用の接着剤で、既存のタイルの上に新しいタイルを張る。LIXILは、玄関の内と外の床6平米程度なら1日で完了するとしている", "「1日」は目安で、現場の状況により異なる。床が高くなるため、玄関ドアや框との段差を確かめる"],
                ["既存の床を撤去して張り替える", "今の仕上げ材をはがし、下地から整えて新しい床材を張る", "工事の音・日数・廃材の処分費を見積書で確かめる"],
              ],
              caption: "タイルオンタイル工法の内容は、LIXIL「リフォーム向けタイル：工法」の玄関床タイルリフォーム工法（同社のリフォーム用玄関ドアに合わせた工法）の説明によります。張り替えの確認事項は当サイトが整理したものです。",
            },
            note: (<>見積書で確認する項目は<Link href="/know/estimate-reading/" className="underline">床メンテナンスの見積書の読み方</Link>をご覧ください。</>),
          },
          {
            heading: "滑りにくさの目安",
            paras: [
              "国土交通省の建築設計標準の付録には、日本建築学会の推奨値（案）として、履物を履いて歩く建築物の出入口や屋内の通路の床は、滑り抵抗係数C.S.R=0.4以上と示されています。多くの人が利用する建物向けの資料ですが、住宅の玄関の床材を選ぶときの参考になります。",
            ],
            list: [
              "雨でぬれた状態や、ほこり・水分の有無など、使う条件に合った試験の値かを確かめる",
              "滑りにくくしすぎると、つまずきの原因になることがある",
              "滑りやすさは、歩行や清掃による摩耗で変わる",
            ],
            note: (<>数値の見方は<Link href="/know/slip-resistance/" className="underline">滑り抵抗係数（C.S.R）とは</Link>で説明しています。</>),
          },
          {
            heading: "上がり框と玄関ホールの床",
            paras: [
              "上がり框（かまち）は、玄関の床の段差にある横材です。靴の裏の砂や泥を室内に持ち込みにくくする役割がある一方で、段差があるためバリアフリーにはならない面があります。近年は、上がり框を設けない住宅も増えています（DAIKEN）。",
              "玄関ホールは廊下とつながる室内の床です。フローリングを選ぶ場合は、室内用（上履き用）の製品を使います。永大産業は、木質フローリングを土足で使用しないよう求めています。",
            ],
            note: (<>室内側の床材は<Link href="/know/flooring-types/" className="underline">フローリングの種類</Link>、張り替えの費用は<Link href="/know/flooring-replacement/" className="underline">フローリング張り替えの費用</Link>で確認できます。</>),
          },
          {
            heading: "玄関の床に関わる補助・給付",
            tone: "green",
            table: {
              head: ["制度", "玄関の床に関わる対象工事", "金額"],
              rows: [
                ["みらいエコ住宅2026事業（国・受付終了）", "玄関や居室などと、これらを結ぶ経路の床の段差を解消する工事。上がりかまちの段差を小さくする工事を含む。工事を伴わない踏み台・スロープなどの据え置きは対象外", "段差解消 8,400円/戸"],
                ["介護保険の住宅改修", "要支援・要介護の人の住まいの段差の解消、滑りの防止などのための床材の変更", "支給限度基準額20万円（厚生労働省の資料では9割・上限18万円の支給と説明）"],
              ],
              caption: "みらいエコ住宅2026事業「バリアフリー改修」、厚生労働省「介護保険における住宅改修」によります。みらいエコ住宅2026事業のリフォームは、2026年12月31日で交付申請の受付を終了し、追加受付は行わないとされています（2027年1月1日確認）。介護保険は、やむを得ない事情がある場合を除き、工事の前に申請します。",
            },
            note: (<>2027年の国の事業の予算案と介護保険の手続きは<Link href="/know/floor-reform-subsidy/" className="underline">床リフォームの補助金</Link>にまとめています。</>),
          },
          {
            heading: "よくある質問",
            cards: faqs.map((f) => ({ t: f.q, b: f.a })),
          },
        ]}
        primary={{ href: "/know/floor-reform-subsidy/", label: "床リフォームの補助金を見る" }}
        secondary={{ href: "/know/slip-resistance/", label: "滑りにくさの指標を見る" }}
        related={[
          { href: "/floor/terracotta/", label: "テラコッタの床とは" },
          { href: "/floor/tile/", label: "タイルのメンテナンス" },
          { href: "/know/slip-resistance/", label: "滑り抵抗係数（C.S.R）とは" },
          { href: "/know/floor-reform-subsidy/", label: "床リフォームの補助金" },
          { href: "/know/floor-material-types/", label: "床材の種類と特徴" },
          { href: "/know/kitchen-flooring/", label: "キッチンの床リフォームと床材" },
          { href: "/know/washroom-flooring/", label: "洗面所の床材の選び方" },
          { href: "/trouble/floor-tape-damage/", label: "玄関マットのテープで床が傷んだとき" },
        ]}
        sources={[
          { label: "DAIKEN 建築用語集「三和土（たたき）」", href: "https://www.daiken.jp/buildingmaterials/glossary/construction/tataki/", checked: CHECKED },
          { label: "DAIKEN 建築用語集「上がり框」", href: "https://www.daiken.jp/buildingmaterials/glossary/part/agarikamachi/", checked: CHECKED },
          { label: "LIXIL「リフォーム向けタイル：工法」", href: "https://www.lixil.co.jp/lineup/tile/reform_tile/method/", checked: CHECKED },
          { label: "LIXIL「外装床タイル（玄関、ポーチ 等）」", href: "https://www.lixil.co.jp/lineup/tile/exterior_floor/exteriorfloor/", checked: CHECKED },
          { label: "国土交通省「高齢者、障害者等の円滑な移動等に配慮した建築設計標準」付録（PDF）", href: "https://www.mlit.go.jp/jutakukentiku/content/001892120.pdf", checked: CHECKED },
          { label: "みらいエコ住宅2026事業「バリアフリー改修【リフォーム】」", href: "https://mirai-eco2026.mlit.go.jp/reform/point6.html", checked: CHECKED },
          { label: "みらいエコ住宅2026事業 公式サイト", href: "https://mirai-eco2026.mlit.go.jp/", checked: STATUS_CHECKED },
          { label: "厚生労働省「介護保険における住宅改修」（PDF）", href: "https://www.mhlw.go.jp/general/seido/toukatsu/suishin/dl/07.pdf", checked: CHECKED },
          { label: "永大産業「木質フローリング快適生活マニュアル」（PDF）", href: "https://www.eidai.com/contact/oteire/pdf/K1892609.pdf", checked: CHECKED },
        ]}
      />
    </>
  );
}
