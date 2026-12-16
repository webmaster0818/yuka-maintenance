import Link from "next/link";
import KnowArticle from "@/app/components/KnowArticle";

const CHECKED = "2026年12月16日";

const faqs = [
  {
    q: "挽き板フローリングのデメリットは何ですか？",
    a: "DAIKENは、価格が高くなりやすいこと、表面がやわらかく傷がつきやすいこと、使える木材の種類が限られることを挙げています。湿度や温度の変化による伸縮で、表面の挽き板にひび割れが起こることもあります（朝日ウッドテック）。",
  },
  {
    q: "挽き板と突板はどう違いますか？",
    a: "表面に張る天然木の厚さが違います。朝日ウッドテックの資料では、挽き板は2〜3mm、突き板は0.3〜0.5mmです。挽き板のほうが無垢に近い質感で、価格は高くなります。",
  },
  {
    q: "挽き板フローリングにワックスは必要ですか？",
    a: "製品によって異なります。朝日ウッドテックの「ライブナチュラルプレミアム」は、ワックスがけの必要がないフリーワックス製品です。ほかの製品は、品番ごとの取扱説明書で確認してください。",
  },
  {
    q: "挽き板フローリングは床暖房に使えますか？",
    a: "対応できる製品が多くあります。朝日ウッドテックの「ライブナチュラルプレミアム」は床暖房に対応しています。DAIKENは、木材の種類や厚さによって対応の可否が異なるため、事前の確認をすすめています。",
  },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export const metadata = {
  title: "挽き板フローリングとは｜デメリット・価格と突板・無垢との違い",
  alternates: { canonical: "/floor/hikiita/" },
  description:
    "挽き板フローリングは、厚さ2〜3mmほどに挽いた天然木を合板などに張った複合フローリングです。メリットとデメリット、朝日ウッドテックの32品番のメーカー価格、突板・無垢との違い、お手入れを公式情報で整理しました。",
};

export default function HikiitaFlooringPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <KnowArticle
        crumbParent="床材別ガイド"
        crumb="挽き板フローリング"
        h1="挽き板フローリングとは｜デメリット・価格と突板・無垢との違い"
        lead={
          <>
            <p className="mb-3">挽き板（ひきいた）フローリングは、<strong>天然木を厚さ2〜3mmほどに挽き、合板などの基材に張った床材</strong>です。表面は本物の木のため無垢に近い質感があり、床暖房に対応する製品も多くあります。</p>
            <p>デメリットは、<strong>価格が高くなりやすいこと、傷がつきやすいこと、選べる樹種が限られること</strong>です。朝日ウッドテックの挽き板32品番のメーカー価格は、1㎡あたり17,100〜32,570円（税抜・材料のみ）でした。</p>
          </>
        }
        notice={`価格は、朝日ウッドテック公式サイトの商品ページ（${CHECKED}確認）に掲載されているメーカー価格（税抜）です。施工費は含みません。実際の費用は、リフォーム会社の見積もりで確認してください。`}
        sections={[
          {
            heading: "挽き板・突板・無垢の違い",
            table: {
              head: ["比べる点", "挽き板", "突板", "無垢"],
              rows: [
                ["つくり", "2〜3mmの天然木＋基材", "0.3〜0.5mmの天然木＋基材", "一枚の天然木"],
                ["質感", "無垢に近い", "木の風合いはあるが、無垢・挽き板には及ばない", "木そのもの"],
                ["床暖房", "対応できる製品が多い", "対応できる製品が多い", "基本的に不向き"],
                ["伸縮", "基材と複合しているため比較的安定", "安定", "湿度による伸縮が大きい"],
              ],
              caption: "朝日ウッドテックのショールーム資料をもとに作成。突板の厚さは、DAIKENの解説では0.2〜0.3mm程度とされており、メーカーにより説明が異なります。",
            },
            note: (
              <>
                それぞれの特徴は<Link href="/floor/tsukiita/" className="underline">突板フローリングとは</Link>、<Link href="/floor/muku/" className="underline">無垢フローリングとは</Link>で説明しています。
              </>
            ),
          },
          {
            heading: "挽き板フローリングの価格（樹種別）",
            tone: "amber",
            paras: [
              "朝日ウッドテックの挽き板「ライブナチュラルプレミアム」のうち、STANDARDシリーズの価格を樹種ごとに並べました。同じシリーズでも、樹種と2P・3Pのタイプによって1㎡あたり約1.8倍の差があります。",
            ],
            table: {
              head: ["樹種", "2Pタイプ（1㎡）", "3Pタイプ（1㎡）"],
              rows: [
                ["ハードメイプル", "20,070円", "17,100円"],
                ["ヒノキ", "—", "19,220円"],
                ["アッシュ", "24,580円", "20,130円"],
                ["ブラックチェリー", "25,910円", "21,160円"],
                ["オーク", "26,970円", "22,520円"],
                ["サペリ", "28,340円", "23,550円"],
                ["ブラックウォルナット", "31,220円", "24,310円"],
              ],
              caption: "税抜・材料のみ。厚さ12mm×幅303mm×長さ1,818mm、6枚入り（3.3㎡）の1㎡換算。表面をブラシで加工したBRUSHの4品番は、20,880〜27,730円です。",
            },
            after: [
              "節などの表情を生かしたRUSTICシリーズ（6品番）は19,280〜26,040円、マンションの直張り用のRUSTIC L-45（4品番）は25,260〜32,570円、MOMENTシリーズ（5品番）は31,820円です。",
              "同じ寸法の突板製品「ライブナチュラルMSX」は12,310〜13,370円でした。材料だけで比べると、挽き板のSTANDARDシリーズは突板のおよそ1.3〜2.5倍になります。",
            ],
            note: "品番数と価格の幅は、各商品ページの掲載価格を当サイトで集計したものです。在庫や価格改定により変わることがあります。",
          },
          {
            heading: "選ぶ前に確認すること",
            list: [
              "傷への備え：椅子やテーブルの脚にカバーをつけ、ペットの爪を手入れする（DAIKEN）。ヒノキは特に柔らかく、朝日ウッドテックはキャスター付きの椅子や家具を避けるよう案内している。",
              "床暖房：使う予定があれば、品番ごとに対応を確認する。工事が進んでから使えないと分かると、工期が延びることがある（DAIKEN）。",
              "マンション：管理規約の遮音等級を先に調べる。挽き板にも、L-45の等級を示した直張り用の製品がある。",
              "色の変化：天然木は年月とともに色が変わる。サンプルに加え、使い込んだ後の見え方もショールームで確かめる。",
            ],
            note: (
              <>
                遮音等級の見方は<Link href="/know/soundproof-flooring/" className="underline">防音フローリングとは</Link>をご覧ください。
              </>
            ),
          },
          {
            heading: "お手入れと補修",
            paras: [
              "ウレタン塗装の挽き板は、水拭きや専用クリーナーで手入れできます（朝日ウッドテック）。ふだんは乾拭きを中心にし、水拭きの後は水分を残さないようにします。",
              "挽き板は表面の木に厚みがあるため、DAIKENは、塗装の種類や製品の仕様によっては、研磨や再塗装で質感を再生できるとしています。できるかどうかは、床材の品番と塗装を確認したうえで業者に相談してください。",
              "朝日ウッドテックは、ロボット掃除機について、使用状況によって表面に傷がついたり、艶が落ちたりするおそれがあると注意を促しています。",
            ],
            note: (
              <>
                削って直せる床の条件は<Link href="/know/floor-sanding/" className="underline">フローリングの研磨</Link>、表面のひび割れは<Link href="/trouble/floor-crack/" className="underline">フローリングのひび割れ</Link>で説明しています。
              </>
            ),
          },
          {
            heading: "よくある質問",
            cards: faqs.map((f) => ({ t: f.q, b: f.a })),
          },
        ]}
        primary={{ href: "/know/flooring-types/", label: "フローリングの種類を比べる" }}
        secondary={{ href: "/know/flooring-replacement/", label: "張り替えの費用を見る" }}
        related={[
          { href: "/know/flooring-wood-species/", label: "フローリングの樹種12種の比較" },
          { href: "/floor/tsukiita/", label: "突板フローリングとは" },
          { href: "/floor/muku/", label: "無垢フローリングとは" },
          { href: "/maker/woodtec/", label: "朝日ウッドテックの床のお手入れ" },
          { href: "/know/floor-scratch-prevention/", label: "フローリングの傷を防ぐ" },
        ]}
        sources={[
          { label: "朝日ウッドテック「ライブナチュラルプレミアム」", href: "https://www.woodtec.co.jp/products/lineup/flooring/livenaturalpremium/", checked: CHECKED },
          { label: "朝日ウッドテック「ライブナチュラルプレミアム STANDARD」", href: "https://www.woodtec.co.jp/products/lineup/flooring/livenaturalpremium/standard/", checked: CHECKED },
          { label: "朝日ウッドテック「ライブナチュラルプレミアム RUSTIC」", href: "https://www.woodtec.co.jp/products/lineup/flooring/livenaturalpremium/rustic/", checked: CHECKED },
          { label: "朝日ウッドテック「ライブナチュラルプレミアム RUSTIC L-45」", href: "https://www.woodtec.co.jp/products/lineup/flooring/livenaturalpremium/rustic-l-45/", checked: CHECKED },
          { label: "朝日ウッドテック「ライブナチュラルプレミアム MOMENT」", href: "https://www.woodtec.co.jp/products/lineup/flooring/livenaturalpremium/moment/", checked: CHECKED },
          { label: "朝日ウッドテック「ライブナチュラルMSX」", href: "https://www.woodtec.co.jp/products/lineup/flooring/livenatural/livenatural-msx/", checked: CHECKED },
          { label: "朝日ウッドテック「大阪ショールーム フロアマップ」（PDF）", href: "https://www.woodtec.co.jp/images/pdf/sr/osaka_map.pdf", checked: CHECKED },
          { label: "DAIKEN「挽き板フローリングで後悔しないためには？」", href: "https://www.daiken.jp/buildingmaterials/flooring/trinity/columnipe/003/", checked: CHECKED },
          { label: "DAIKEN「複合フローリングとはどんなもの？」（突板と挽き板の違い）", href: "https://www.daiken.jp/reform/magazine/article/20210511b.html", checked: CHECKED },
          { label: "朝日ウッドテック 床のお手入れ（表面のひび割れ）", href: "https://www.woodtec.co.jp/maintenance/index05/", checked: CHECKED },
        ]}
      />
    </>
  );
}
