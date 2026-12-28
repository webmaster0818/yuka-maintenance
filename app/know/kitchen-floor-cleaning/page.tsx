import Link from "next/link";
import KnowArticle from "@/app/components/KnowArticle";

const CHECKED = "2026年12月28日";

const faqs = [
  {
    q: "キッチンのフローリングの油汚れは何で落としますか？",
    a: "樹脂塗装されたフローリングなら、床用の洗剤で拭き、水拭きで洗剤を残さないようにします。リンレイの「オール床クリーナー」は、ふだんの洗剤拭きでは水で30倍に薄め、その後の水拭きを2回くり返すよう案内しています。床材メーカーによっては中性以外の洗剤を使わないよう案内しているため、先に床材の案内を確認します。",
  },
  {
    q: "換気扇やコンロ用の強い洗剤を床に使ってもよいですか？",
    a: "床材によります。リンレイの「ウルトラハードクリーナー 油汚れ用」は、ビニール製の床や磁器タイルの油汚れには使えますが、フローリング床・木製床・白木と、ワックスが塗ってある床は使えないものに挙げられています。",
  },
  {
    q: "クッションフロアの油汚れにはどの洗剤が使えますか？",
    a: "クッションフロアはビニール床の一種です。リンレイの製品では、確認した5製品のうち白木専用洗剤を除く4製品が、ビニール製の床を用途に挙げています。ワックスを塗っている場合は、油汚れ用の強い洗剤は使えません。",
  },
  {
    q: "拭いたあとも床がベタつくのはなぜですか？",
    a: "ワックスを塗った床の場合、リンレイは、洗剤の成分が床に残ったままワックスを塗ると皮膜がやわらかくなり、ベタつきが出ると説明しています。床用クリーナーで一度洗剤拭きをし、それでも変わらないときはワックスをはがして塗り直すよう案内しています。",
  },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export const metadata = {
  title: "キッチンの床掃除｜油汚れの落とし方と、床材別に使える洗剤・使えない洗剤",
  alternates: { canonical: "/know/kitchen-floor-cleaning/" },
  description:
    "キッチンの床の油汚れは、床材に合う床用洗剤で拭き、水拭きで洗剤を残さないのが基本です。フローリング・クッションフロア・タイル・白木・ワックスを塗った床ごとに、使える洗剤と使えない洗剤をリンレイ公式の用途欄（2026年12月28日確認）で一覧にしました。",
};

export default function KitchenFloorCleaningPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <KnowArticle
        crumb="キッチンの床掃除"
        h1="キッチンの床掃除｜油汚れの落とし方と、床材別に使える洗剤"
        lead={
          <>
            <p className="mb-3">
              キッチンの床の油汚れは、<strong>床材に合う床用洗剤を薄めて拭き、水拭きで洗剤を残さない</strong>のが基本です。樹脂塗装されたフローリングやクッションフロアでは、床用洗剤で拭いたあとに水拭きを2回くり返す方法が案内されています（リンレイ「オール床クリーナー」）。
            </p>
            <p>
              換気扇やコンロに使う強い油汚れ用の洗剤は、<strong>ビニール製の床や磁器タイルに使えても、フローリングやワックスを塗った床には使えない</strong>ものがあります。洗剤を選ぶ前に、床材とワックスの有無を確かめます。
            </p>
          </>
        }
        notice={`このページの洗剤の情報は、床用ワックス・洗剤メーカーのリンレイ1社の公式ページ（${CHECKED}確認）をもとに、当サイトが整理したものです。他社の洗剤は、その製品の用途欄をご確認ください。製品の推奨や順位付けは行っていません。`}
        sections={[
          {
            heading: "床材別に見た、使える洗剤と使えない洗剤",
            tone: "amber",
            table: {
              head: ["洗剤（液性）", "フローリング（樹脂塗装）", "ビニール床・クッションフロア", "磁器タイル", "白木（無塗装の木）", "ワックスを塗った床"],
              rows: [
                ["オール床クリーナー（アルカリ性）", "使える", "使える", "記載なし", "使えない", "リンレイのワックスなら使える。他社ワックスの床は使えない"],
                ["フローリングクリーナー ハーブの香り（弱アルカリ性）", "使える", "使える", "記載なし", "使えない", "記載なし"],
                ["ウルトラオレンジクリーナー（アルカリ性）", "使える", "使える", "使える", "使えない", "使えない"],
                ["ウルトラハードクリーナー 油汚れ用（アルカリ性）", "使えない", "使える", "使える", "使えない", "使えない"],
                ["白木専用洗剤（中性）", "記載なし", "記載なし", "記載なし", "使える", "記載なし"],
              ],
              caption: "リンレイの各製品ページの用途欄・使えない床の欄と、よくある質問を当サイトがまとめたものです。「記載なし」は、確認したページにその床材の記載がなかったことを示します。",
            },
            after: [
              "「使える」とある床材でも、変色やシミが出ることがあります。目立たない場所で試してから使うよう、5製品とも案内しています。",
            ],
          },
          {
            heading: "フローリング・クッションフロアの油汚れを落とす手順",
            steps: [
              { title: "ホコリや食べかすを取る", body: "掃除機やワイパーで、床のチリやホコリを先に取り除きます。" },
              { title: "床用洗剤を薄めて拭く", body: "「オール床クリーナー」の場合、ふだんの洗剤拭きは水で30倍（水1Lに約30mL）です。換気をよくし、ゴム手袋かビニール手袋を着けて、固く絞ったぞうきんで拭きます。" },
              { title: "水拭きを2回くり返す", body: "きれいに水洗いしたぞうきんで2回水拭きし、洗剤を完全に拭き取ります。触ってヌルヌルしなければ、洗剤が取れた目安になります。" },
              { title: "乾かす", body: "水分を残さず乾かします。ワックスを塗り直す場合は、床がしっかり乾いてからにします。" },
            ],
            note: (
              <>
                床材メーカーの中には、アルカリ性の洗剤を使わないよう案内しているところがあります。DAIKEN・パナソニック・ノダの案内は<Link href="/know/flooring-cleaning/" className="underline">フローリングの掃除方法</Link>で比べています。床のメーカーが分かる場合は、その案内を優先してください。
              </>
            ),
          },
          {
            heading: "固まった油汚れが落ちないとき",
            paras: [
              "ビニール製の床や磁器タイルで、ワックスを塗っていなければ、油汚れ用の強い洗剤が選択肢になります。「ウルトラハードクリーナー 油汚れ用」は、汚れから約15cm離してスプレーし、布やキッチンペーパーで拭き取ったあと、充分に水洗いか水拭きをするよう案内しています。保護メガネと炊事用手袋を着けて使います。",
              "フローリングには、この洗剤は使えません。樹脂塗装されたフローリングでワックスを塗っていない場合は、油汚れの用途にフローリングを挙げている「ウルトラオレンジクリーナー」のような製品を選び、使ったあとは充分に水拭きします。",
            ],
            note: (
              <>
                油以外のシミの落とし方は<Link href="/trouble/floor-stain-removal/" className="underline">フローリングのシミ・汚れの落とし方</Link>で説明しています。
              </>
            ),
          },
          {
            heading: "床材とワックスの有無を確かめる",
            list: [
              "フローリング（樹脂塗装）：一般住宅のリビングや廊下などで多く使われている床材です。",
              "クッションフロア：ビニール床の一種で、表面と裏打ち材の間にクッション材をはさんだシート床材です。キッチンやトイレなどの水回りによく使われます。",
              "Pタイル：ビニール床の一種で、プラスチック系のタイルです。キッチンやトイレにも使われます。",
              "白木：無塗装の木の床のことで、色の白さを指す言葉ではありません。アルカリで変色するため、リンレイは中性の「白木専用洗剤」を案内しています。",
            ],
            note: (
              <>
                ワックスが必要な床かどうかは<Link href="/know/no-wax-floor/" className="underline">ノンワックスフローリングの見分け方</Link>、キッチンに使われる床材の違いは<Link href="/know/kitchen-flooring/" className="underline">キッチンの床リフォームと床材の選び方</Link>で確認できます。
              </>
            ),
          },
          {
            heading: "ワックスを塗ったキッチンの床の手入れ",
            paras: [
              "リンレイは、ふだんは掃除機や水拭きなどの通常の掃除でよく、汚れがひどいときに床用洗剤で落とすよう案内しています。水や液体をこぼしたときは、すぐに拭き取ります。",
              "水分を放置すると、ワックスの膜が白くなることがあります。キッチンや脱衣所の床向けには、この白化を防ぐ防水タイプのワックスもあります（リンレイ「防水タフコート」）。白木の床や鏡面仕上げの床には使えません。",
            ],
            note: (
              <>
                白くなったワックスの直し方は<Link href="/trouble/wax-whitening/" className="underline">ワックスの白化</Link>、ベタつきは<Link href="/trouble/wax-sticky/" className="underline">ワックスのベタつき</Link>にまとめています。
              </>
            ),
          },
          {
            heading: "よくある質問",
            cards: faqs.map((f) => ({ t: f.q, b: f.a })),
          },
        ]}
        primary={{ href: "/know/flooring-cleaning/", label: "フローリングの掃除方法を見る" }}
        secondary={{ href: "/know/floor-cleaning-menu/", label: "業者の床クリーニングの内容を見る" }}
        related={[
          { href: "/know/flooring-cleaning/", label: "フローリングの掃除方法" },
          { href: "/know/kitchen-flooring/", label: "キッチンの床材の選び方" },
          { href: "/trouble/floor-stain-removal/", label: "シミ・汚れの落とし方" },
          { href: "/know/no-wax-floor/", label: "ノンワックスフローリングの見分け方" },
          { href: "/trouble/wax-sticky/", label: "ワックスのベタつき" },
          { href: "/floor/cushion-floor/", label: "クッションフロアのメンテナンス" },
        ]}
        sources={[
          { label: "リンレイ「オール床クリーナー」", href: "https://www.rinrei.co.jp/home_care/wax/06/allyukacleaner.html", checked: CHECKED },
          { label: "リンレイ「フローリングクリーナーハーブの香り」", href: "https://www.rinrei.co.jp/home_care/house/01/flooring_cleaner.html", checked: CHECKED },
          { label: "リンレイ「ウルトラオレンジクリーナー」", href: "https://www.rinrei.co.jp/home_care/house/02/ultra_orange_cleaner.html", checked: CHECKED },
          { label: "リンレイ「ウルトラハードクリーナー 油汚れ用」", href: "https://www.rinrei.co.jp/home_care/house/05/ultra_hard_c_for-oil.html", checked: CHECKED },
          { label: "リンレイ「白木専用洗剤」", href: "https://www.rinrei.co.jp/home_care/house/12/shiraki_senzai.html", checked: CHECKED },
          { label: "リンレイ「防水タフコート」", href: "https://www.rinrei.co.jp/home_care/wax/02/bousui_tough.html", checked: CHECKED },
          { label: "リンレイ「床材の種類について」", href: "https://www.rinrei.co.jp/home_care/icon.html", checked: CHECKED },
          { label: "リンレイ「ワックス製品について」のよくある質問", href: "https://www.rinrei.co.jp/home_care/question/", checked: CHECKED },
          { label: "リンレイ「はくり剤・洗剤」のよくある質問", href: "https://www.rinrei.co.jp/home_care/question/page02.html", checked: CHECKED },
          { label: "リンレイ「ワックスの準備から塗り方」", href: "https://www.rinrei.co.jp/home_care/howto/", checked: CHECKED },
        ]}
      />
    </>
  );
}
