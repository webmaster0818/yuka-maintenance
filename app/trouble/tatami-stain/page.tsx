import Link from "next/link";
import KnowArticle from "@/app/components/KnowArticle";

const CHECKED = "2026年12月16日";

const faqs = [
  {
    q: "畳に醤油やお茶をこぼしたら、最初に何をすればよいですか？",
    a: "乾いた白いタオルやキッチンペーパーを当て、軽く押しつけて吸い取ります。ダスキンは、こするとシミが広がり、最初から濡れたタオルを使ってもシミが広がるとしています。",
  },
  {
    q: "畳のシミに漂白剤は使えますか？",
    a: "DAIKENは、インクのシミに限り、薄めた酸素系漂白剤を雑巾につけてたたきながら拭く方法を紹介しています。一方で、ふだんの掃除に漂白剤を使うと、い草を傷める原因になるとしています。薄い濃度から、目立たない所で試してください。",
  },
  {
    q: "古くなった畳のシミは落とせますか？",
    a: "時間が経ったシミは、染み抜きをしても落としきれないことがあります。DAIKENは、その場合の方法として表替えや畳の交換を挙げています。",
  },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export const metadata = {
  title: "畳のシミの取り方｜醤油・ジュース・インク・クレヨンと古いシミの対処",
  alternates: { canonical: "/trouble/tatami-stain/" },
  description:
    "畳に液体をこぼしたら、乾いたタオルを押し当てて吸い取り、こすらないことが大切です。醤油・ジュース・尿・インク・クレヨンのシミの取り方と、落ちない古いシミの表替えの目安を公式の案内で整理しました。",
};

export default function TatamiStainPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <KnowArticle
        crumbParent="症状別の対処"
        crumb="畳のシミの取り方"
        h1="畳のシミの取り方｜醤油・ジュース・インク・クレヨンと古いシミの対処"
        lead={
          <>
            <p className="mb-3">畳に液体をこぼしたら、<strong>乾いたタオルを当てて軽く押しつけ、こすらずに吸い取ります</strong>。い草は水分を取り込みやすく、時間が経つほどシミが落ちにくくなります。</p>
            <p>色が残った場合は、醤油やジュースなら小麦粉、クレヨンなら住居用洗剤というように、こぼしたものに合わせて対処します。落ちないシミは、畳床が傷んでいなければ表替えで直せます。</p>
          </>
        }
        notice={`このページは、い草の畳を対象に、ダスキンとDAIKENの公式ページ（いずれも${CHECKED}確認）をもとにしています。洗剤や漂白剤は、目立たない所で色が変わらないことを確かめてから使ってください。`}
        sections={[
          {
            heading: "こぼした直後の対処",
            steps: [
              { title: "乾いたタオルで吸い取る", body: "白いタオルを液体の上に当て、軽く押しつけます。濡れたタオルやこする動作は、シミを広げます。" },
              { title: "少量の水をかけ、すぐ吸い取る", body: "シミの上にきれいな水を少しだけかけ、素早く乾いたタオルで汚れごと吸い取ります。水が多いと、かえってシミが広がります。" },
              { title: "色が消えるまで繰り返す", body: "タオルは乾いた面に替えながら使います。" },
              { title: "よく乾かす", body: "窓を開けて乾かします。DAIKENは、ドライヤーで乾かすのも有効としています。濡れたままにすると、カビや臭いの原因になります。" },
            ],
            after: ["手順1〜3はダスキンの案内です。DAIKENは、乾いた布で水気を拭いたあと、固く絞った濡れタオルで表面の汚れを拭き取る方法を示しています。どちらも、先に乾いた布で水分を取ります。"],
          },
          {
            heading: "シミの原因別の取り方",
            tone: "amber",
            table: {
              head: ["こぼしたもの", "使うもの", "手順"],
              rows: [
                ["醤油・お茶・ジュース", "小麦粉またはベビーパウダー、歯ブラシ、雑巾", "液体を拭き取り、粉を振りかける。畳の目に沿って歯ブラシで粉ごとかき出し、掃除機で吸う。固く絞った雑巾で水拭きし、乾かす"],
                ["ペットの尿", "上と同じ＋アルコール", "上の手順のあと、アルコールで除菌する"],
                ["インク", "ペーパータオル、薄めた酸素系漂白剤", "インクを紙に吸わせ、漂白剤をつけた雑巾でたたきながら拭き取る。濃度は薄いものから試す"],
                ["クレヨン", "住居用洗剤、歯ブラシ", "洗剤をつけた歯ブラシで畳の目に沿ってこする。薄くなったら固く絞った雑巾で水拭きし、乾かす"],
              ],
              caption: "DAIKENの「畳の染み抜き」の案内（畳表がい草の場合）をもとに作成。",
            },
            after: [
              "洗剤を使う場合、DAIKENは中性洗剤と柔らかい布をすすめています。アルカリ性の洗剤や強い薬剤は、畳が傷んだり色あせたりする可能性があります。市販の畳専用の染み抜き剤を使う方法もあります。",
            ],
            note: (
              <>
                住まい用の洗剤のうち畳に使えるものは<Link href="/know/tatami-cleaning/" className="underline">畳の掃除方法</Link>にまとめています。
              </>
            ),
          },
          {
            heading: "シミが落ちないときの選択肢",
            table: {
              head: ["状態", "方法", "内容"],
              rows: [
                ["表面の変色が残る", "表替え", "芯の畳床は残し、畳表と縁を新しくする。7年くらいを目安に何度か繰り返せる"],
                ["畳床まで傷んでいる", "畳の交換", "畳全体を新しくする。10〜20年が目安だが、畳床の傷み方で判断する"],
              ],
              caption: "目安の年数は、DAIKENの「畳の染み抜き」の案内によります。実際の時期は、使い方や日当たりで変わります。",
            },
            after: [
              "踏むと沈む、濡れた範囲が広い、臭いが取れないといった場合は、表面だけでなく畳床まで水分が届いていることがあります。表替えで足りるかどうかは、畳店に畳を上げて見てもらうと判断できます。",
              "賃貸住宅では、自分で表替えを頼む前に管理会社へ連絡してください。",
            ],
          },
          {
            heading: "シミを防ぐ工夫",
            list: [
              "飲み物を置く場所にはトレーや敷物を使い、こぼしたときに畳へ届かないようにする。",
              "水分を拭いたあとは、その日のうちに乾かしきる。",
              "張り替えの時期が近い場合は、和紙や樹脂の畳表も候補に入れる。DAIKENは、樹脂でコーティングした和紙の畳は水や汚れに強いとしている。",
            ],
            note: (
              <>
                和紙畳・樹脂畳にこぼした場合の対処は<Link href="/know/tatami-care/" className="underline">和紙畳・樹脂畳のお手入れ</Link>をご覧ください。
              </>
            ),
          },
          {
            heading: "よくある質問",
            cards: faqs.map((f) => ({ t: f.q, b: f.a })),
          },
        ]}
        primary={{ href: "/know/tatami-cleaning/", label: "畳の掃除方法を見る" }}
        secondary={{ href: "/know/tatami-care/", label: "和紙畳・樹脂畳のお手入れを見る" }}
        related={[
          { href: "/trouble/floor-stain-removal/", label: "フローリングのシミ・汚れの落とし方" },
          { href: "/trouble/carpet-stain/", label: "カーペットのシミの落とし方" },
          { href: "/trouble/marble-stain/", label: "大理石の床のシミ" },
          { href: "/know/tatami-to-flooring-diy/", label: "畳をフローリングにDIYで替える前に" },
        ]}
        sources={[
          { label: "ダスキン おそうじ大辞典「畳：こぼした液体の取り方（とっさの処理）」", href: "https://www.duskin.jp/jiten/kotu/floor/tatami_03.html", checked: CHECKED },
          { label: "DAIKEN「畳の染み抜きってどうすればいい？ 染みの原因と対策を知っておこう」", href: "https://www.daiken.jp/buildingmaterials/tatami/columnrhc/001/", checked: CHECKED },
          { label: "DAIKEN「正しい畳の掃除の仕方とは？」", href: "https://www.daiken.jp/buildingmaterials/tatami/columnipe/007/", checked: CHECKED },
        ]}
      />
    </>
  );
}
