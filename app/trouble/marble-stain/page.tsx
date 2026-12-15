import Link from "next/link";
import KnowArticle from "@/app/components/KnowArticle";

const CHECKED = "2026年12月16日";

const faqs = [
  {
    q: "大理石のシミに重曹やクエン酸は使えますか？",
    a: "クエン酸は酸性のため使えません。大理石は酸に弱く、表面が荒れてツヤがなくなります。重曹はアルカリ性で、タイルライフは、大理石はアルカリにも侵される場合があるとしています。自己判断での使用は避けてください。",
  },
  {
    q: "家庭用の中性洗剤なら大理石の床に使えますか？",
    a: "案内が分かれています。花王は、自社の住まいの洗剤に天然大理石へすすめられる製品はないとしています。タイルライフは、汚れがついた場合に限り中性洗剤を使い、目立たない場所で試してから、洗剤を残さず拭き取るよう案内しています。",
  },
  {
    q: "人工大理石も同じ扱いですか？",
    a: "異なります。花王の「かんたんマイペット」は、人工大理石には布につけて使えますが、天然の大理石には使えません。天然大理石を混ぜた人工大理石もあるため、目立たない所で試してから使います。",
  },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export const metadata = {
  title: "大理石のシミの取り方｜床に使えない洗剤と、自分で落とせないシミの見分け方",
  alternates: { canonical: "/trouble/marble-stain/" },
  description:
    "大理石の床のシミは、酸性洗剤やカビ取り剤で落とそうとすると表面を傷めます。こぼした直後の対処、シミ・ツヤ落ち・サビ・白い粉の見分け方、家庭用洗剤の可否、業者に相談する目安を公式の案内で整理しました。",
};

export default function MarbleStainPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <KnowArticle
        crumbParent="症状別の対処"
        crumb="大理石の床のシミ"
        h1="大理石のシミの取り方｜床に使えない洗剤と、自分で落とせないシミの見分け方"
        lead={
          <>
            <p className="mb-3">大理石の床に飲み物や調味料をこぼしたら、<strong>乾いた柔らかい布ですぐに拭き取ります</strong>。時間が経ったシミに<strong>酸性洗剤・カビ取り剤を使うと、石の表面が傷む</strong>ため、落とそうとして薬剤を足すのは避けてください。</p>
            <p>花王は、自社の住まいの洗剤について「天然大理石にご使用をおすすめできる製品はありません」と案内しています。乾拭きで変わらないシミは、石材を扱う業者への相談が確実です。</p>
          </>
        }
        notice={`このページは天然の大理石の床を対象に、石材の販売会社（タイルライフ・関ヶ原石材）、花王、DAIKENの公式ページ（いずれも${CHECKED}確認）をもとにしています。`}
        sections={[
          {
            heading: "シミに見える症状の見分け方",
            tone: "amber",
            table: {
              head: ["見た目", "考えられる原因", "対処"],
              rows: [
                ["こぼした場所だけ色が残る", "飲み物・醤油・化粧品などの浸透", "汚れの成分に合わせた処理で取れる場合がある。業者に、こぼしたものと時期を伝える"],
                ["白っぽくツヤがない", "酸による表面の荒れ", "汚れではないため、拭いても戻らない。研磨などの施工を相談する"],
                ["茶色い輪や点", "鉄製品や植木鉢の下のサビなど", "酸のサビ落としは使えない。中性洗剤で表面を洗う範囲にとどめる"],
                ["目地のまわりの白い粉", "白華現象（エフロレッセンス）", "水や湿気の入り口を止めないと、再び出る。施工会社に相談する"],
                ["濡れたような色が引かない", "下地の水分や、セメントの成分の残り", "乾いても残る場合は、水の入り口を調べてもらう"],
                ["目地に沿ったにじみ", "接着剤や目地材の成分の染み出し", "取り除くのは難しい。施工会社に相談する"],
              ],
              caption: "タイルライフの「石材の不具合」の説明をもとに、見た目で探せるよう当サイトが並べ替えました。実際の原因は、現地で石を見ないと特定できません。",
            },
          },
          {
            heading: "こぼした直後の手順",
            steps: [
              { title: "乾いた柔らかい布で吸い取る", body: "汚れた水・醤油などの調味料・化粧品は、すぐに拭き取ります。" },
              { title: "残った汚れは固く絞った布で拭く", body: "大理石の水拭きは、ツヤが落ちたりシミになったりするため、極力避けるものとされています。行う場合は、その場所だけにします。" },
              { title: "水分を残さず乾拭きする", body: "表面に残った水は、速やかに拭き取ります。" },
              { title: "跡が残ったら、そこで止める", body: "こすったり、別の洗剤を試したりすると傷みが広がることがあります。写真を撮り、こぼしたものを記録して業者に相談します。" },
            ],
          },
          {
            heading: "大理石の床に使えないもの・注意するもの",
            table: {
              head: ["使うもの", "大理石への可否", "理由・出典"],
              rows: [
                ["酸性の洗剤・クエン酸・サビ落とし", "使わない", "大理石は酸に弱い（タイルライフ・関ヶ原石材・DAIKEN）"],
                ["カビ取り剤", "使わない", "施工後とメンテナンス時の使用を避けるよう案内（タイルライフ）"],
                ["マジックリン・かんたんマイペット", "使わない", "変色したり、ツヤがなくなったりする可能性がある（花王）"],
                ["中性洗剤", "汚れたときだけ", "目立たない場所で試し、成分が残らないよう拭き取る（タイルライフ）"],
                ["樹脂ワックス", "仕上げによる", "リンレイ「石床用樹脂ワックス」は、ツヤのない天然石に使えるが、鏡面仕上げの石には使えない"],
              ],
              caption: "洗剤の名称は、各社が大理石への使用について案内している製品です。",
            },
          },
          {
            heading: "大理石のシミやすさは石の種類で変わる",
            paras: [
              "大理石がシミになりやすいのは、水を吸うことに加えて、酸に弱いためです。タイルライフの物性データ表で吸水率の値がある大理石67石種を集計すると、中央値は0.19%でした。同社の表の御影石90石種の中央値は0.21%で、ほとんど変わりません。",
              "差が出るのは石の種類です。ビアンコカララは0.1%、ボテチーノは0.09%ですが、穴の多いトラバーチンは2.18%あります。吸水率の高い石ほど汚れが染み込みやすいため、石の名前が分かると、手入れや保護剤の要否を判断しやすくなります。",
            ],
            note: "中央値は、掲載されている石種の値を当サイトで集計したものです。物性値は石の産地や部位で変わるため、目安としてご覧ください。",
          },
          {
            heading: "業者に相談するときに伝えること",
            list: [
              "石の名前か品番、ツヤのある仕上げかどうか",
              "こぼしたもの、時期、これまでに使った洗剤",
              "シミの場所と大きさ（目地のまわりか、石の中央か）",
              "過去のワックスやコーティングの有無",
            ],
            after: [
              "関ヶ原石材は、大理石に近い成分の石灰石（ライムストーン）のシミについて、きれいに取れる場合と、完全には取れない場合があるとし、現地を確認してから回答すると説明しています。見積もりの際は、落ちなかった場合の扱いと料金も確認してください。",
              "シミを防ぐ方法として、タイルライフは、シミや汚れが目立ちやすい石に、石材用のコート剤による撥水処理をすすめています。",
            ],
            note: (
              <>
                石材に施工できるコーティングは<Link href="/service/stone-tile-coating/" className="underline">玄関タイル・石材のコーティング</Link>、日常の手入れは<Link href="/floor/marble/" className="underline">大理石の床のガイド</Link>をご覧ください。
              </>
            ),
          },
          {
            heading: "よくある質問",
            cards: faqs.map((f) => ({ t: f.q, b: f.a })),
          },
        ]}
        primary={{ href: "/service/stone-tile-coating/", label: "石材のコーティングを見る" }}
        secondary={{ href: "/floor/marble/", label: "大理石の床のガイドを見る" }}
        related={[
          { href: "/product/rinrei-ishiyuka-wax/", label: "リンレイ「石床用樹脂ワックス」" },
          { href: "/floor/terracotta/", label: "テラコッタの床とは" },
          { href: "/trouble/tatami-stain/", label: "畳のシミの取り方" },
          { href: "/know/estimate-reading/", label: "見積書の読み方" },
        ]}
        sources={[
          { label: "タイルライフ「石材のメンテナンス」", href: "https://www.tilelife.co.jp/topics-stone/stone_maintenance/", checked: CHECKED },
          { label: "タイルライフ「大理石の特性と注意点」", href: "https://www.tilelife.co.jp/topics-stone/marble_quality/", checked: CHECKED },
          { label: "タイルライフ「石材の物性別の解説」", href: "https://www.tilelife.co.jp/topics-stone/stone_explanation/", checked: CHECKED },
          { label: "タイルライフ「大理石の物性データ表」", href: "https://www.tilelife.co.jp/topics-stone/stone_data/marble_data.html", checked: CHECKED },
          { label: "タイルライフ「御影石の物性データ表」", href: "https://www.tilelife.co.jp/topics-stone/stone_data/granite_data.html", checked: CHECKED },
          { label: "花王 製品Q&A「かんたんマイペットは、大理石のカウンタートップや床に使ってもいいの？」", href: "https://www.kao.com/jp/qa/detail/16421/", checked: CHECKED },
          { label: "花王 製品Q&A「マジックリンで大理石や人工大理石のカウンタートップなどをふいてもいいの？」", href: "https://www.kao.com/jp/qa/detail/19474/", checked: CHECKED },
          { label: "関ヶ原石材「大理石と御影石の違いってなに？」", href: "https://www.sekistone.com/column/stonecolumn/791/", checked: CHECKED },
          { label: "関ヶ原石材「ライムストーンってどんな石？」", href: "https://www.sekistone.com/column/stonecolumn/1603/", checked: CHECKED },
          { label: "DAIKEN 建築用語集「大理石」", href: "https://www.daiken.jp/buildingmaterials/glossary/materials/marble/", checked: CHECKED },
          { label: "リンレイ「石床用樹脂ワックス」", href: "https://www.rinrei.co.jp/home_care/wax/05/ishiyuka.html", checked: CHECKED },
        ]}
      />
    </>
  );
}
