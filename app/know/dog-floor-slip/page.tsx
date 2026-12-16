import Link from "next/link";
import KnowArticle from "@/app/components/KnowArticle";

const CHECKED = "2026年12月13日";

const faqs = [
  {
    q: "犬用のコーティング剤はどの床にも使えますか？",
    a: "使えない床があります。リンレイの「滑り止め 床コーティング剤 シートタイプ」は、油加工の床、シリコーンやロウ系のワックスを使った床、他社のコーティングをした床、無塗装（白木）の床、石床、ビニール製の床などを使えない床に挙げています。床の仕上げを確認してから選んでください。",
  },
  {
    q: "犬用のフローリングに替えれば滑らなくなりますか？",
    a: "滑りにくくする床材であり、滑らなくなるものではありません。朝日ウッドテックは「全く滑らないわけではありません」とし、走り出しや急停止、ターンのときは滑ることがあると案内しています。パナソニックも、滑り配慮の性能は表面の摩耗により低下する場合があるとしています。",
  },
  {
    q: "フローリング用のワックスを塗ると犬は滑りにくくなりますか？",
    a: "DAIKENは、ワックスの剥がれが滑る原因になることがあるとし、ワックスが必要な床材では年1回程度のかけ直しを挙げています。一方、朝日ウッドテックの犬用床材のようにワックスをかけられない床もあるため、床材の取扱説明を先に確認してください。",
  },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export const metadata = {
  title: "犬がフローリングで滑るときの滑り止め｜敷物・コーティング剤・床材の比較",
  alternates: { canonical: "/know/dog-floor-slip/" },
  description:
    "犬がフローリングで滑るときの滑り止めを、掃除、敷物、犬用の床コーティング剤、滑りに配慮した床材の4つに分けて整理しました。使えない床、塗り直しの条件、床材の1平米あたりの価格を、リンレイ・DAIKEN・朝日ウッドテック・パナソニックの公式情報で比べています。",
};

export default function DogFloorSlipPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <KnowArticle
        crumb="犬の床の滑り止め"
        h1="犬がフローリングで滑るときの滑り止め｜敷物・コーティング剤・床材の比較"
        lead={
          <>
            <p className="mb-3">
              犬がフローリングで滑るときの対策は、<strong>床の油分を拭き取る、敷物を置く、犬用のコーティング剤を塗る、滑りに配慮した床材に替える</strong>の4つに分けられます。費用と手間が小さい順に試し、足りなければ次の方法を組み合わせるのが現実的です。
            </p>
            <p>
              DAIKENは、床が滑るとペットの足腰に負担がかかるとしています。歩き方がおかしい、足を痛がるといった様子があるときは、床の対策とは別に動物病院に相談してください。
            </p>
          </>
        }
        sections={[
          {
            heading: "滑り止めの方法を比べる",
            tone: "amber",
            table: {
              head: ["方法", "向いている場合", "確認すること"],
              rows: [
                ["床の油分を拭き取る", "以前より滑るようになった、台所の近くで滑る", "化学モップや化学雑巾、ドライタイプのフローリングワイパーは、含まれる油分などで滑りやすくなる場合がある（朝日ウッドテック）"],
                ["タイルカーペット・マットを敷く", "走る場所や寝起きする場所が決まっている、賃貸", "マットの材質によってはフローリングが変色するおそれがあり、段差にも注意が必要（DAIKEN）"],
                ["犬用の床コーティング剤を塗る", "敷物を置きたくない、塗装されたフローリング", "使えない床がある。効果が落ちたら塗り直す（リンレイ）"],
                ["滑りに配慮した床材に替える・上から張る", "床の傷みも気になる、リフォームの予定がある", "小型犬を想定した商品が多く、滑らないことを保証するものではない"],
              ],
            },
          },
          {
            heading: "床が滑りやすくなる原因",
            paras: [
              "DAIKENは、フローリングが滑る原因として、湿度が高く床が結露している、油汚れがある、ワックスが剥がれている、シリコンスプレーが付着している、経年劣化している、の5つを挙げています。",
              "朝日ウッドテックは犬の側の条件にも触れています。足裏に土や砂がついている、肉球がかさついている、爪や毛が長いと滑りやすくなるため、定期的な手入れを勧めています。また、乾燥すると滑りやすくなるとして、冬場は加湿器の使用を勧めています。",
            ],
            after: [
              "皮脂などの油分は、同社の犬用床材では、住宅用の中性洗剤を含ませて固く絞った雑巾で拭き取るよう案内されています。",
            ],
            note: (
              <>
                ワックスを塗った後から滑るようになった場合は<Link href="/trouble/wax-slippery/" className="underline">ワックスを塗って滑るとき</Link>をご覧ください。
              </>
            ),
          },
          {
            heading: "犬用のコーティング剤を使う場合",
            paras: [
              "リンレイの「滑り止め 床コーティング剤」には、塗って使う液体タイプ（250mLで約15畳分、500mLで約30畳分）と、シートで拭いて塗るタイプ（4枚入りで約12畳分）があります。シートタイプの乾燥の目安は約30分で、完全に乾くまで犬を歩かせないよう案内されています。",
            ],
            list: [
              "使えない床（シートタイプ）：油加工の床、シリコーンやロウ系のワックスを使った床、他社のコーティングをした床、無塗装（白木）の床、土足で歩く床、石床、ビニール製の床",
              "塗った後は化学ぞうきんを使わない",
              "効果は床の塗装状態、犬種、爪や肉球の間の毛の状態で変わり、滑り止めの効果が落ちたら塗り直す",
            ],
            after: [
              "リンレイは2025年12月、関西学院大学、Kyoto AR動物高度医療センターとの産学連携の結果を公表しています。健常犬4頭（うち小型犬3頭）を対象にした検証で、塗っていない床ではシニア犬の姿勢の安定に関わる筋肉の活動が増えたと報告しました。頭数が少なく、同社も「可能性が示された」という表現にとどめています。",
            ],
          },
          {
            heading: "滑りに配慮した床材の価格と条件",
            table: {
              head: ["床材", "厚み", "価格（1平米）", "主な条件"],
              rows: [
                ["DAIKEN ワンラブフロアⅤ", "12mm", "12,670円", "戸建て向けとして紹介"],
                ["DAIKEN ワンラブオトユカ45Ⅳ", "12.3mm", "21,790円", "マンション向けとして紹介"],
                ["DAIKEN イエリアフロア3T セレクト（ペット対応）", "3mm", "7,970円", "今の床の上に張る。無垢材・クッションフロア・タイルの上には張れない"],
                ["DAIKEN 防音カーペット ドレミ", "6.5mm", "7,900円", "必要な場所だけ置いて使える"],
                ["朝日ウッドテック ライブナチュラル スマートレイヤー for Dog", "3.9mm", "14,680〜15,140円（税別）", "小型犬（体重約10kg未満）を想定。既存の床暖房の上に張れるが、防音直貼りフローリングの上には張れない。ワックス不可"],
                ["パナソニック ウスイータ 滑り配慮タイプ", "1.5mm", "販売店の見積もり", "今の床の上に張る。滑り配慮の性能は摩耗で低下する場合がある"],
              ],
              caption: "価格はDAIKENと朝日ウッドテックが公式サイトに掲載している床材の価格で、工事費は含みません。DAIKENのページには税の表示がありませんでした。DAIKENは、小型犬の肉球の滑り抵抗を考慮しているが、すべてのペットに最適とは限らないとしています。",
            },
            note: (
              <>
                今の床の上に張る工事の費用と条件は<Link href="/know/flooring-overlay/" className="underline">フローリングの重ね張り</Link>で説明しています。
              </>
            ),
          },
          {
            heading: "敷物を使うときのポイント",
            list: [
              "タイルカーペットは、汚れた部分だけを1枚ずつ交換できるため、DAIKENもペットのいる家庭の対策として挙げています",
              "敷物の端でつまずかないよう、走る方向を横切る段差を減らす",
              "裏面の材質による変色を避けるため、ゴムや塩化ビニルの裏打ちは床材メーカーの案内を確認する",
            ],
            note: (
              <>
                洗い方は<Link href="/know/tile-carpet-care/" className="underline">タイルカーペットの洗い方</Link>、敷物による変色は<Link href="/trouble/mat-rubber-discoloration/" className="underline">マットやゴムの跡で床が変色したとき</Link>をご覧ください。
              </>
            ),
          },
          {
            heading: "よくある質問",
            cards: faqs.map((f) => ({ t: f.q, b: f.a })),
          },
        ]}
        primary={{ href: "/know/pet-floor-care/", label: "ペットと暮らす床の手入れを見る" }}
        secondary={{ href: "/know/pet-coating/", label: "ペット向けコーティングを見る" }}
        related={[
          { href: "/floor/uzukuri/", label: "浮造り（うづくり）フローリングとは" },
          { href: "/know/slip-resistance/", label: "滑り抵抗係数（C.S.R）とは" },
          { href: "/trouble/wax-slippery/", label: "ワックスを塗って滑る" },
          { href: "/know/flooring-overlay/", label: "フローリングの重ね張り" },
          { href: "/know/tile-carpet-care/", label: "タイルカーペットの洗い方" },
          { href: "/know/floor-scratch-prevention/", label: "床の傷・へこみを防ぐ" },
          { href: "/floor/flooring/", label: "フローリングのガイド" },
        ]}
        sources={[
          { label: "DAIKEN「フローリングが滑る原因と対策」", href: "https://www.daiken.jp/reform/magazine/article/20210629a.html", checked: CHECKED },
          { label: "DAIKEN「犬と暮らす床材」", href: "https://www.daiken.jp/buildingmaterials/flooring/dog/", checked: CHECKED },
          { label: "DAIKEN「イエリアフロア3T セレクト（ペット対応）」", href: "https://www.daiken.jp/product/DispDetail.do?volumeName=00001&itemID=t000100872503", checked: CHECKED },
          { label: "朝日ウッドテック「ライブナチュラル スマートレイヤー for Dog」", href: "https://www.woodtec.co.jp/products/lineup/flooring/livenatural/smartlayer-fordog/", checked: CHECKED },
          { label: "パナソニック「床材 よくあるご質問」", href: "https://sumai.panasonic.jp/interior/floor/faq/", checked: CHECKED },
          { label: "パナソニック「ウスイータ」", href: "https://sumai.panasonic.jp/interior/floor/usui-ta-lp/", checked: CHECKED },
          { label: "リンレイ「滑り止め 床コーティング剤 シートタイプ」", href: "https://www.rinrei.co.jp/home_care/pet/01/coatingsheet.html", checked: CHECKED },
          { label: "リンレイ「滑り止め 床コーティング剤」", href: "https://www.rinrei.co.jp/home_care/pet/01/coating.html", checked: CHECKED },
          { label: "リンレイ 産学連携の検証結果（PDF・2025年12月）", href: "https://www.rinrei.co.jp/info/pdf/20251210_01.pdf", checked: CHECKED },
        ]}
      />
    </>
  );
}
