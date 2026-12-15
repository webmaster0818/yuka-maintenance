import Link from "next/link";
import KnowArticle from "@/app/components/KnowArticle";

const CHECKED = "2026年12月16日";

const faqs = [
  {
    q: "テラコッタの床のデメリットは何ですか？",
    a: "素焼きのテラコッタは水を吸いやすく、汚れや傷がつきやすいことです。施工の前後に、シーラーなどで汚れを防ぐ処理が必要です。冬は足元が冷たく感じられるため、寒さ対策も合わせて検討します。",
  },
  {
    q: "自宅の床が本物のテラコッタか、テラコッタ調かを見分けられますか？",
    a: "目立たない所に水滴を落とす方法が手がかりになります。すぐに吸い込めば、水を吸う素焼きのタイルの可能性があります。すでにシーラーが塗られていると吸わないこともあるため、確実に知りたい場合は施工会社に品番を確認してください。",
  },
  {
    q: "テラコッタの床にワックスを塗ってもよいですか？",
    a: "製品の表示を確認してください。リンレイの「石床用樹脂ワックス」は、石やタイル用のワックスですが、テラコッタタイルは使えない床に含まれています。",
  },
  {
    q: "テラコッタの床は床暖房にできますか？",
    a: "全国タイル業協会は、床暖房にタイルを張ることはできるとしています。使えるかどうかは製品によって異なるため、タイルメーカーや工事店に確認してください。",
  },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export const metadata = {
  title: "テラコッタの床とは｜素焼きタイルとテラコッタ調の違い・価格・お手入れ",
  alternates: { canonical: "/floor/terracotta/" },
  description:
    "テラコッタの床は、土を焼いた素焼きのタイルを張った床です。水を吸って汚れやすい本来のテラコッタと、手入れしやすいテラコッタ調タイルの違い、通販53商品の価格の分布、使えないワックスと掃除方法を整理しました。",
};

export default function TerracottaFloorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <KnowArticle
        crumbParent="床材別ガイド"
        crumb="テラコッタの床"
        h1="テラコッタの床とは｜素焼きタイルとテラコッタ調の違い・価格・お手入れ"
        lead={
          <>
            <p className="mb-3">テラコッタの床は、<strong>土を成形して焼いた素焼きのタイルを張った床</strong>です。色むらのある素朴な風合いが魅力ですが、水を吸いやすく汚れやすいため、シーラーなどの仕上げが欠かせません。</p>
            <p>住宅では、この欠点を補った<strong>「テラコッタ調」のタイル</strong>がよく使われます。見た目は似ていても手入れの方法が違うため、床がどちらなのかを先に確かめることが大切です。</p>
          </>
        }
        notice={`このページは、タイルの通販サイト「タイルライフ」、全国タイル業協会、リンレイ、LIXIL、ダスキンの公式ページ（いずれも${CHECKED}確認）をもとにしています。`}
        sections={[
          {
            heading: "素焼きのテラコッタとテラコッタ調タイルの違い",
            tone: "amber",
            table: {
              head: ["比べる点", "素焼きのテラコッタ", "テラコッタ調タイル"],
              rows: [
                ["つくり", "自然の土を焼いただけのタイル。焼き具合で色が変わる", "焼き方を変えたり、表面に釉薬をかけたりして、風合いを再現したタイル"],
                ["吸水", "吸水率が高い", "素焼きに比べて汚れにくい。吸水率は製品ごとに確認する"],
                ["施工時の処理", "汚れを防ぐ処理が必要。シーラーやワックスで仕上げることが多い", "製品の説明に従う"],
                ["使われる場所", "南欧風の住宅や店舗など", "玄関まわりが多い。キッチンの床に使われることもある"],
              ],
              caption: "タイルライフの解説をもとに作成。同社は、テラコッタ調のタイルも含めて「テラコッタタイル」と呼ぶことが多いとしています。",
            },
          },
          {
            heading: "テラコッタタイルの価格（53商品の集計）",
            paras: [
              "タイルライフの「テラコッタタイル」の一覧に載っていた53商品の税込価格を集計しました。中央値は1㎡あたり6,509円、最も安い商品は2,328円、最も高い商品は20,895円です。",
            ],
            table: {
              head: ["1㎡あたりの価格（税込）", "商品数"],
              rows: [
                ["2,000円台〜3,000円台", "10"],
                ["5,000円台〜6,000円台", "23"],
                ["8,000円台", "3"],
                ["11,000円台〜13,000円台", "15"],
                ["20,000円台", "2"],
              ],
              caption: "当サイトによる集計。テラコッタ調とアウトレット品を含み、色違いは1商品ずつ数えています。送料・接着剤・目地材・施工費は含みません。",
            },
            after: ["2,000円台の6商品は、いずれもアウトレット品です。補修用に同じタイルを残しておきたい場合は、予備も一緒に注文してください。"],
          },
          {
            heading: "タイルを選ぶときに見る表示",
            list: [
              "使える場所：玄関の外、室内の床、浴室の床など、商品ごとに決められている。",
              "吸水率の区分：JIS A 5209（2008）では、Ⅰ類が3.0%以下、Ⅱ類が10.0%以下、Ⅲ類が50.0%以下。数字が大きい区分ほど水を吸いやすい。",
              "釉薬の有無：釉薬のない、水を吸うタイルでは、下地の成分が表面で白く乾く「粉吹き」が起こることがある（全国タイル業協会）。",
              "滑りにくさ：玄関や水がかかる場所では、グリップ面などの防滑の表示を確認する。",
            ],
            note: (
              <>
                滑りにくさの指標は<Link href="/know/slip-resistance/" className="underline">滑り抵抗係数（C.S.R）とは</Link>、玄関の床材の選び方は<Link href="/know/entrance-flooring/" className="underline">玄関の床リフォーム</Link>で説明しています。
              </>
            ),
          },
          {
            heading: "掃除とお手入れ",
            steps: [
              { title: "水を吸う床かどうかを確かめる", body: "目立たない所に水滴を落とします。すっと吸い込めば、水を吸う素材です（ダスキン）。" },
              { title: "ふだんは掃き掃除をする", body: "砂やほこりをほうきや掃除機で取り除きます。砂が残ったまま歩くと、表面に傷がつきやすくなります。" },
              { title: "テラコッタ調は絞った雑巾で拭く", body: "LIXILは玄関の床タイルについて、落ちにくい汚れは薄めた中性洗剤でこすり、洗った後の汚れた水を拭き取るよう案内しています。残すと汚れが再びつく原因になります。" },
              { title: "素焼きは水と洗剤を控える", body: "ダスキンは、水を吸う素材には水や洗剤を原則として使わないよう案内しています。シーラーで仕上げた床は、使った製品の説明に従ってください。" },
            ],
            after: [
              "釉薬のないタイルに白い粉が出た場合、全国タイル業協会は、水洗いで取り除けるものの繰り返し発生し、通常2〜3年で出なくなると説明しています。",
              "市販の石材用ワックスがすべて使えるわけではありません。リンレイの「石床用樹脂ワックス」は、テラコッタタイルを使えない床に挙げています。",
            ],
            note: (
              <>
                使える床の一覧は<Link href="/product/rinrei-ishiyuka-wax/" className="underline">リンレイ「石床用樹脂ワックス」</Link>、業者の施工は<Link href="/service/stone-tile-coating/" className="underline">玄関タイル・石材のコーティング</Link>をご覧ください。
              </>
            ),
          },
          {
            heading: "よくある質問",
            cards: faqs.map((f) => ({ t: f.q, b: f.a })),
          },
        ]}
        primary={{ href: "/know/entrance-flooring/", label: "玄関の床材の選び方を見る" }}
        secondary={{ href: "/floor/tile/", label: "タイルの床のガイドを見る" }}
        related={[
          { href: "/know/floor-material-types/", label: "床材の種類と特徴" },
          { href: "/know/kitchen-flooring/", label: "キッチンの床材の選び方" },
          { href: "/maker/lixil/", label: "LIXILの床のお手入れ" },
          { href: "/floor/marble/", label: "大理石の床のガイド" },
        ]}
        sources={[
          { label: "タイルライフ「テラコッタタイルについて」", href: "https://www.tilelife.co.jp/topics/tile_type/terracotta-tile.html", checked: CHECKED },
          { label: "タイルライフ「テラコッタタイル」商品一覧", href: "https://www.tilelife.co.jp/item/yuka_tile/terracotta_seyu/", checked: CHECKED },
          { label: "全国タイル業協会 よくある質問（タイル基礎編）", href: "https://www.tile-net.com/faq/", checked: CHECKED },
          { label: "全国タイル業協会 よくある質問（お手入れ編）", href: "https://www.tile-net.com/faq/care/", checked: CHECKED },
          { label: "全国タイル業協会 よくある質問（リフォーム編）", href: "https://www.tile-net.com/faq/remodel/", checked: CHECKED },
          { label: "リンレイ「石床用樹脂ワックス」", href: "https://www.rinrei.co.jp/home_care/wax/05/ishiyuka.html", checked: CHECKED },
          { label: "LIXIL「玄関のタイルのお手入れ・お掃除方法」", href: "https://www.lixil.co.jp/support/clean/tile_06.htm", checked: CHECKED },
          { label: "ダスキン おそうじ大辞典「素材のタイプを確かめよう」", href: "https://www.duskin.jp/jiten/kiso/zaishitsu/02.html", checked: CHECKED },
        ]}
      />
    </>
  );
}
