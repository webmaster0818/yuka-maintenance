import Link from "next/link";
import KnowArticle from "@/app/components/KnowArticle";

const CHECKED = "2026年12月16日";

const faqs = [
  {
    q: "畳は水拭きしてもよいですか？",
    a: "い草の畳は水気を嫌うため、ふだんは乾拭きが基本です。汚れが気になるときは、晴れた日に窓を開け、固く絞った雑巾で畳の目に沿って拭き、よく乾かします。DAIKENは月に1回ほどの頻度を挙げています。",
  },
  {
    q: "畳の掃除に重曹は使えますか？",
    a: "DAIKENは、重曹はアルカリ性で黄ばみの原因になるため、畳の掃除には使わないよう案内しています。花王も、アルカリ性の洗剤は変色して元に戻らなくなるとしています。",
  },
  {
    q: "畳にクイックルワイパーは使えますか？",
    a: "花王は、畳の拭き掃除に使えるシートとして「クイックルワイパー 立体吸着ウエットシート」シリーズを挙げています。目立たない所で変色しないことを確かめ、畳の目に沿って拭いたあと、風通しをよくして早く乾かします。",
  },
  {
    q: "畳の部屋にロボット掃除機を使ってもよいですか？",
    a: "DAIKENは、ロボット掃除機は畳の目に沿った動きができず、い草の畳ではブラシで表面が傷ついてささくれるとしています。和紙や樹脂の畳でも、年数が経っているものは控えるのが無難としています。",
  },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export const metadata = {
  title: "畳の掃除方法｜い草の畳の掃除機・水拭き・使える洗剤とカビの取り方",
  alternates: { canonical: "/know/tatami-cleaning/" },
  description:
    "畳の掃除は、換気をして畳の目に沿って掃除機をかけ、乾いた雑巾で拭くのが基本です。い草の畳の水拭きの頻度、使える洗剤と使えない洗剤、カビの取り方を、ダスキン・花王・DAIKENの公式の案内で比べました。",
};

export default function TatamiCleaningPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <KnowArticle
        crumb="畳の掃除方法"
        h1="畳の掃除方法｜い草の畳の掃除機・水拭き・使える洗剤とカビの取り方"
        lead={
          <>
            <p className="mb-3">畳の掃除は、<strong>窓を開けて風を通し、畳の目に沿って掃除機をかけ、乾いた雑巾で拭く</strong>のが基本です。い草は水を吸いやすいため、水拭きは汚れが気になるときだけ、固く絞った雑巾で行います。</p>
            <p>洗剤を使う場合は、花王の製品では「マイペット」「かんたんマイペット」が畳に使えます。アルカリ性の洗剤と重曹は、畳が変色するため使えません。</p>
          </>
        }
        notice={`このページは、い草（イグサ）の畳を対象に、ダスキン・花王・DAIKENの公式ページ（いずれも${CHECKED}確認）をもとにしています。畳表の素材が分からない場合は、畳店や住宅会社に確認してください。`}
        sections={[
          {
            heading: "ふだんの掃除の手順",
            steps: [
              { title: "窓を開ける", body: "風通しをよくしてから始めます。水拭きをする日は、晴れた日を選びます（ダスキン）。" },
              { title: "畳の目に沿って掃除機をかける", body: "目に沿わないと、入り込んだホコリが取れず、い草の表面も傷みます（ダスキン）。DAIKENは、ブラシの回転を止め、強く押し付けずに1畳あたり1分ほどかける方法を示しています。" },
              { title: "縁のすき間はほうきでかき出す", body: "畳の縁にたまったホコリや髪の毛は、ほうきでかき出してから掃除機で吸い取ります（DAIKEN）。" },
              { title: "乾いた雑巾で拭く", body: "仕上げも畳の目に沿って拭きます。DAIKENは綿の布をすすめています。" },
            ],
          },
          {
            heading: "水拭き・洗剤・道具の可否（3社の案内）",
            tone: "amber",
            table: {
              head: ["項目", "可否の目安", "公式の案内"],
              rows: [
                ["水拭き", "必要なときだけ", "ダスキン：い草を保護する白土が取れるため本来は避ける。行う場合は固く絞り、目に沿って拭く。DAIKEN：なるべく月1回、固く絞った雑巾でやさしく拭き、乾拭きで仕上げる"],
                ["住まい用の洗剤", "製品による", "花王：「マイペット」は表示どおり薄めて布につけ、よく絞って拭く。「かんたんマイペット」は直接かけず布につけて拭き、使用後に水拭きする"],
                ["アルカリ性の洗剤", "使わない", "花王：「マジックリン」などを畳につけると変色して元に戻らなくなる"],
                ["重曹", "使わない", "DAIKEN：アルカリ性のため黄ばみの原因になる"],
                ["漂白剤・強いカビ取り剤", "使わない", "DAIKEN：い草を傷める原因になる"],
                ["粘着シートのクリーナー", "使わない", "DAIKEN：毛羽立ちやほつれの原因になる"],
                ["ロボット掃除機", "い草の畳では避ける", "DAIKEN：ブラシで畳表が傷つき、ささくれる"],
              ],
              caption: "可否の目安は、各社の案内をもとに当サイトが整理しました。洗剤は、目立たない所で変色しないことを確かめてから使います。",
            },
            after: [
              "水拭きの扱いは各社で表現が異なります。ダスキンは本来避けるもの、花王は晴れた日に時々行うもの、DAIKENは月1回ほど行うものとしています。固く絞ること、目に沿って拭くこと、早く乾かすことは3社に共通しています。",
            ],
          },
          {
            heading: "畳のカビの取り方",
            paras: [
              "緑色や白っぽいカビには、消毒用アルコール（エタノール濃度70〜80%）を使います。胞子を飛ばさないよう、マスクとゴム手袋をつけ、窓を開けて作業します（ダスキン）。",
            ],
            steps: [
              { title: "アルコールを吹きつける", body: "カビ全体に吹きつけ、15分ほど置きます。アルコールは引火しやすいため、火の気のない場所で使います。" },
              { title: "ブラシでかき出す", body: "アルコールに浸したブラシで、畳の目に沿ってカビをかき出します。ブラシは小分けしたアルコールの中で洗いながら使います。" },
              { title: "乾いた雑巾で拭く", body: "アルコールを吹きつけながら、畳の目に沿って拭き取ります。" },
              { title: "よく乾かす", body: "晴れた日に外で干すか、畳の片側を上げて缶などをはさみ、床との間に風を通します。" },
            ],
            after: [
              "掃除機でカビを吸う方法と、雑巾で水拭きする方法は、DAIKENが避ける方法として挙げています。黒いカビが広がっている場合や、取っても繰り返す場合は、畳店に相談してください。",
            ],
          },
          {
            heading: "ダニを防ぐ手入れ",
            paras: [
              "畳にたまったホコリや髪の毛は、ダニが増える原因になります。DAIKENは、こまめに掃除機をかけることに加え、天日干しか、布団乾燥機などの60℃以上の熱風を使う方法を紹介しています。布団乾燥機は畳の上に置き、掛け布団などをかぶせて使います。",
              "畳を上げたときは、床板のホコリも掃除機で吸い取ります。",
            ],
            note: (
              <>
                和紙や樹脂の畳は手入れの方法が異なります。<Link href="/know/tatami-care/" className="underline">和紙畳・樹脂畳のお手入れ</Link>をご覧ください。飲み物などをこぼした場合は<Link href="/trouble/tatami-stain/" className="underline">畳のシミの取り方</Link>で説明しています。
              </>
            ),
          },
          {
            heading: "よくある質問",
            cards: faqs.map((f) => ({ t: f.q, b: f.a })),
          },
        ]}
        primary={{ href: "/trouble/tatami-stain/", label: "畳のシミの取り方を見る" }}
        secondary={{ href: "/know/tatami-care/", label: "和紙畳・樹脂畳のお手入れを見る" }}
        related={[
          { href: "/know/tatami-to-flooring-diy/", label: "畳をフローリングにDIYで替える前に" },
          { href: "/know/flooring-cleaning/", label: "フローリングの掃除方法" },
          { href: "/know/robot-cleaner-floor/", label: "ロボット掃除機と床" },
          { href: "/trouble/floor-mold/", label: "床にカビが生えたとき" },
        ]}
        sources={[
          { label: "ダスキン おそうじ大辞典「畳：ふだんと念入りおそうじ」", href: "https://www.duskin.jp/jiten/kotu/floor/tatami_01.html", checked: CHECKED },
          { label: "ダスキン おそうじ大辞典「畳：カビの取り方」", href: "https://www.duskin.jp/jiten/kotu/floor/tatami_02.html", checked: CHECKED },
          { label: "花王 製品Q&A「畳のふきそうじに使える洗剤は？」", href: "https://www.kao.com/jp/qa/detail/16562/", checked: CHECKED },
          { label: "DAIKEN「正しい畳の掃除の仕方とは？」", href: "https://www.daiken.jp/buildingmaterials/tatami/columnipe/007/", checked: CHECKED },
          { label: "DAIKEN「畳のカビがひどい！ 原因と効果的なカビ掃除の方法、予防対策」", href: "https://www.daiken.jp/buildingmaterials/tatami/columnipe/003/", checked: CHECKED },
        ]}
      />
    </>
  );
}
