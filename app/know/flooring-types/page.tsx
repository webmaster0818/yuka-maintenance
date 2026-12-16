import Link from "next/link";
import KnowArticle from "@/app/components/KnowArticle";

const CHECKED = "2026年12月15日";

const faqs = [
  {
    q: "複合フローリングにはどんな種類がありますか？",
    a: "表面の仕上げによって、厚さ2〜3mmほどの天然木を貼った挽き板、薄くスライスした天然木を貼った突板、木目柄などを印刷したシートの3種類に分かれます。用途では、室内用・土足用・床暖房用・防音用があります（日本複合・防音床材工業会、DAIKEN）。",
  },
  {
    q: "突板と挽き板はどちらが安いですか？",
    a: "DAIKENは、挽き板は複合フローリングの中でも比較的価格が高く、突板は品質の均一なものを多く生産できるため、価格も安価な傾向にあるとしています。",
  },
  {
    q: "無垢と複合はどちらがよいですか？",
    a: "木の質感や経年変化を重視する場合は無垢、手入れのしやすさ・床暖房への対応・防音性能を重視する場合は複合が候補です。DAIKENは、マンションでは防音性能の高い複合フローリングをすすめています。",
  },
  {
    q: "水回りにもフローリングは使えますか？",
    a: "日本複合・防音床材工業会は、木材はもともと水分や湿気を嫌うものの、水や汚れに強いフローリングもあるため、各社の公式サイトで用途を確認するよう案内しています。",
  },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export const metadata = {
  title: "フローリングの種類｜無垢・挽き板・突板・シートの違いと用途別の選び方",
  alternates: { canonical: "/know/flooring-types/" },
  description:
    "フローリングは無垢（単層）と複合の2種類に大別され、複合は表面材によって挽き板・突板・シートに分かれます。表面の厚さ・質感・手入れ・床暖房の違い、防音用・土足用など用途の違い、下地による選び方を、業界団体・メーカー公式とJASの規格で整理しました。",
};

export default function FlooringTypesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <KnowArticle
        crumb="フローリングの種類"
        h1="フローリングの種類｜無垢・挽き板・突板・シートの違いと選び方"
        lead={
          <>
            <p className="mb-3">フローリングは、<strong>一枚の木材でつくる無垢（単層）フローリング</strong>と、<strong>合板などの基材に化粧材を貼った複合フローリング</strong>の2種類に分かれます。複合フローリングは、表面の仕上げによって<strong>挽き板・突板・シート</strong>の3つに分かれます（日本複合・防音床材工業会）。</p>
            <p>木の質感を重視する場合は無垢や挽き板、費用と手入れのしやすさを重視する場合は突板やシートが候補です。床暖房の有無、マンションの遮音等級、今の床の下地によって選べる製品が絞られます。</p>
          </>
        }
        notice="このページは、日本複合・防音床材工業会（JAFMA）、DAIKEN、朝日ウッドテックの公式情報と、農林水産省の日本農林規格（いずれも2026年12月15日確認）をもとに、当サイトが整理したものです。同じ種類でも、製品によって性能やお手入れ方法が異なります。"
        sections={[
          {
            heading: "4種類のフローリングの違い",
            tone: "amber",
            table: {
              head: ["種類", "表面の材料と厚さ", "質感", "お手入れ", "床暖房"],
              rows: [
                ["無垢（単層）", "木そのもの", "木の風合いやぬくもり、経年変化を楽しめる", "オイル仕上げは定期的な塗り直しが必要。水ジミに注意", "基本的に不向き"],
                ["挽き板（複合）", "厚さ2〜3mmの天然木", "無垢に近い", "ウレタン塗装は水拭きや専用クリーナーで手入れできる", "対応できるものが多い"],
                ["突板（複合）", "薄くスライスした天然木。朝日ウッドテックは0.3〜0.5mm、JAFMAは0.2〜0.6mm、DAIKENは0.2〜1mmほどと説明", "無垢・挽き板には及ばないが、木の経年変化を楽しめる", "基本的にウレタン塗装で、水拭きや専用クリーナーで手入れできる", "対応できるものが多い"],
                ["シート（複合）", "木目柄などを印刷したシート。0.1〜0.2mm（朝日ウッドテック）", "木目は精巧だが、天然木の経年変化はない", "水拭きで手入れできる。表面がはがれると補修は困難", "対応できるものが多い"],
              ],
              caption: "朝日ウッドテックのショールーム資料、JAFMA「複合フローリングの種類」、DAIKENの公式記事をもとに作成しました。突板の厚さは会社によって説明が異なるため、併記しています。",
            },
          },
          {
            heading: "用途による違い",
            table: {
              head: ["用途", "特徴"],
              rows: [
                ["室内用（上履き用）", "裸足・靴下・スリッパなどでの歩行を前提とした、一般住宅の床に適したもの"],
                ["店舗・施設用（土足用）", "お店や事務所など、土足で多くの人が歩く床に適したもの"],
                ["床暖房用", "床暖房の温度変化による膨張・収縮を軽減したもの"],
                ["防音用", "床衝撃音を軽減し、階下への音漏れに配慮したもの"],
              ],
              caption: "日本複合・防音床材工業会「複合フローリングの種類」によります。",
            },
            note: (<>防音用の等級（LL-45・ΔLL）の見方は<Link href="/know/soundproof-flooring/" className="underline">防音フローリングとは</Link>で説明しています。</>),
          },
          {
            heading: "下地による違い",
            after: [
              "JAS（日本農林規格）では、フローリングの用途を「根太張用」と「直張用」に分けています。複合フローリングの厚さは、根太張用が12mm以上、直張用が3mm以上と定められています。下地に合わない用途の製品は使えないため、張り替える前に今の床の構造を施工会社に確認します。",
            ],
            steps: [
              { title: "戸建て（在来木造）", body: "1階の床は、大引きの上に根太という角材を約30cm間隔で渡して床材を張る方式と、根太を使わず厚さ24mm以上の合板を張り、その上に仕上げの床材を張る方式があります（JAFMA）。" },
              { title: "マンションの直張り", body: "鉄筋コンクリートの上に直接、床材を張る方法です。防音直張りフローリングの施工法として普及しています。下地が平面で強度があることが必要です（JAFMA）。" },
              { title: "マンションの二重床", body: "コンクリートとの間に緩衝材を入れ、床板を二重にしたものです（JAFMA）。" },
            ],
          },
          {
            heading: "選び方の順番",
            steps: [
              { title: "使えない種類を外す", body: "床暖房がある部屋、遮音等級の決まりがあるマンション、水がかかる部屋では、対応する製品から選びます。" },
              { title: "質感と手入れの手間を比べる", body: "木の質感を優先するか、手入れのしやすさを優先するかを決めます。DAIKENは、挽き板は複合フローリングの中では比較的価格が高く、突板は安価な傾向にあるとしています。" },
              { title: "将来の手入れを考える", body: "DAIKENは、挽き板は塗装の種類や製品仕様によっては、将来の研磨や再塗装で質感を再生できるとしています。突板は、深い傷がつくと下の合板が見えることがあります。" },
              { title: "サンプルで色と木目を確かめる", body: "JAFMAは、木の種類が同じでも塗装によって色合いが変わると説明しています。床材メーカーのショールームやリフォーム会社で、実物のサンプルを確認できる場合があります。" },
            ],
            note: (<>張り替えの費用は<Link href="/know/flooring-replacement/" className="underline">フローリング張り替えの費用</Link>、今の床の上に張る方法は<Link href="/know/flooring-overlay/" className="underline">フローリングの重ね張り</Link>をご覧ください。</>),
          },
          {
            heading: "今の床がどの種類か確かめる方法",
            paras: [
              "新築・リフォーム時の仕様書や取扱説明書に記載された品番から、メーカーの公式サイトで種類を調べるのが確実です。JASの表示がある製品では、複合フローリングの表面に天然木を使ったものは「天然木化粧」、それ以外は「特殊加工化粧」と記載されます。ひき板を使ったものは「天然木化粧（ひき板）」と記載されます。",
            ],
            note: (<>種類が分かったら、<Link href="/know/muku-floor-care/" className="underline">無垢フローリングの手入れ</Link>、<Link href="/floor/tsukiita/" className="underline">突板フローリング</Link>、<Link href="/know/sheet-flooring-coating/" className="underline">シートフローリングとコーティング</Link>、<Link href="/know/no-wax-floor/" className="underline">ワックスができない床材の見分け方</Link>で手入れの方法を確認できます。</>),
          },
          {
            heading: "よくある質問",
            cards: faqs.map((f) => ({ t: f.q, b: f.a })),
          },
        ]}
        primary={{ href: "/know/flooring-replacement/", label: "張り替えの費用を見る" }}
        secondary={{ href: "/know/floor-material-types/", label: "フローリング以外の床材も見る" }}
        related={[
          { href: "/know/flooring-wood-species/", label: "フローリングの樹種12種の比較" },
          { href: "/floor/hikiita/", label: "挽き板フローリングとは" },
          { href: "/floor/muku/", label: "無垢フローリングとは" },
          { href: "/floor/tsukiita/", label: "突板フローリングとは" },
          { href: "/know/soundproof-flooring/", label: "防音フローリングとは" },
          { href: "/know/floor-material-types/", label: "床材の種類と特徴" },
          { href: "/know/flooring-overlay/", label: "フローリングの重ね張り" },
          { href: "/know/no-wax-floor/", label: "ワックスができない床材" },
        ]}
        sources={[
          { label: "日本複合・防音床材工業会 フローリングナビ「複合フローリングの種類」", href: "https://jafma.gr.jp/flooring/type/", checked: CHECKED },
          { label: "日本複合・防音床材工業会 フローリングナビ「戸建てリフォームQ&A」", href: "https://jafma.gr.jp/qa/house/", checked: CHECKED },
          { label: "DAIKEN「複合フローリングとはどんなもの？ フローリングの種類とリフォームで人気の突板フローリングを紹介」", href: "https://www.daiken.jp/reform/magazine/article/20210511b.html", checked: CHECKED },
          { label: "DAIKEN「マンションリフォームやリノベーションにおすすめのフローリングの種類は？」", href: "https://www.daiken.jp/reform/magazine/article/20230502a.html", checked: CHECKED },
          { label: "朝日ウッドテック「大阪ショールーム フロアマップ」（PDF）", href: "https://www.woodtec.co.jp/images/pdf/sr/osaka_map.pdf", checked: CHECKED },
          { label: "農林水産省「フローリングの日本農林規格（JAS 1073:2026）」（PDF）", href: "https://www.maff.go.jp/j/jas/jas_standard/attach/pdf/index-514.pdf", checked: CHECKED },
        ]}
      />
    </>
  );
}
