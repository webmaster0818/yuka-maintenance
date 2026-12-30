import Link from "next/link";
import KnowArticle from "@/app/components/KnowArticle";

const CHECKED = "2026年12月15日";

const faqs = [
  {
    q: "LL-45とLL-40はどちらが防音性能が高いですか？",
    a: "LL-40です。LL（推定L等級）は数字が小さいほど遮音性能が高くなります。新しい表示のΔLL等級は逆に、数字が大きいほど性能が高くなります。",
  },
  {
    q: "LL-45はΔLL等級でいうといくつですか？",
    a: "日本複合・防音床材工業会は、LL-45に対応する等級をΔLL(Ⅰ)-4としています。読み替えができるかどうかは製品によるため、メーカーに確認してください。",
  },
  {
    q: "防音フローリングにすれば、子どもの足音は階下に響かなくなりますか？",
    a: "飛び跳ねたときなどの重い音は重量床衝撃音に当たり、防音直張りフローリングでは和らげることができません（日本複合・防音床材工業会）。スプーンを落としたような軽い音は低減できますが、音が消えるわけではありません。",
  },
  {
    q: "防音フローリングでキャスター付きの椅子は使えますか？",
    a: "日本複合・防音床材工業会は、防音直張りフローリングの表面で直接使うことはできないとし、使う部分にカーペットなどを敷くよう案内しています。床暖房の部分では使用できません。",
  },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export const metadata = {
  title: "防音フローリングとは｜LL-45・ΔLL等級の見方とマンションで張り替えるときの確認",
  alternates: { canonical: "/know/soundproof-flooring/" },
  description:
    "防音フローリングは、階下へ伝わる軽い衝撃音を低減する床材です。LL-45は数字が小さいほど、ΔLL等級は数字が大きいほど高性能です。等級の読み替え、直張りと二重床の違い、防げない音、重ね張りの可否、管理組合への確認を業界団体の公式情報で整理しました。",
};

export default function SoundproofFlooringPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <KnowArticle
        crumb="防音フローリング"
        h1="防音フローリングとは｜LL-45・ΔLL等級の見方とマンションの張り替え"
        lead={
          <>
            <p className="mb-3">防音フローリングは、<strong>スプーンを落とした音のような「軽量床衝撃音」を階下へ伝わりにくくする床材</strong>です。マンションでは<strong>LL-45</strong>が目安とされ、日本複合・防音床材工業会（JAFMA）はLL-45以下をすすめています。</p>
            <p>音が消えるわけではなく、子どもが飛び降りるような重い衝撃音や、話し声などの空気を伝わる音を防ぐ床材ではありません。張り替える前に、<strong>管理規約に記載された等級</strong>を確認します。</p>
          </>
        }
        notice="このページは、日本複合・防音床材工業会（JAFMA）とDAIKENの公式情報（いずれも2026年12月15日確認）と、国の日本住宅性能表示基準（2026年12月30日確認）をもとに、当サイトが整理したものです。等級は製品や建物の条件によって結果が変わり、実際の聞こえ方を保証するものではありません。"
        sections={[
          {
            heading: "LL等級とΔLL等級の見方",
            tone: "amber",
            after: [
              "LLは数字が小さいほど、ΔLLは数字が大きいほど性能が高くなります。向きが逆のため、カタログを比べるときは表示の種類を先に確かめます。",
              "推定L等級は、厚さ150mmのコンクリートなど限られた条件の建物を想定した推定値です。JAFMAは、150mmでLL-50の床材が、120mmの建物ではLL-55になることもあると説明しています。ΔL等級は、実験室で測定した床材単体の低減性能を表します。",
            ],
            table: {
              head: ["推定L等級（従来の表示）", "ΔL等級（新しい表示）", "日本建築学会の適用等級（軽量床衝撃音）"],
              rows: [
                ["LL-40", "ΔLL(Ⅰ)-5", "特級：遮音性能上、特にすぐれている"],
                ["LL-45", "ΔLL(Ⅰ)-4", "1級：遮音性能上、すぐれている（推奨する好ましい水準）"],
                ["LL-50", "ΔLL(Ⅰ)-3", "2級：遮音性能上、標準的である"],
                ["LL-55", "—", "2級：遮音性能上、標準的である"],
                ["LL-60", "—", "3級：遮音性能上、やや劣る"],
              ],
              caption: "読み替えはJAFMA「マンションリフォームQ&A」、適用等級はJAFMA「LL-45以下をおすすめする理由」によります。読み替えができるかどうかは、製品ごとにメーカーへの確認が必要です。",
            },
          },
          {
            heading: "住宅性能表示の等級で見るL-45・L-50・L-55",
            paras: ["国の日本住宅性能表示基準には、マンションなどの共同住宅等を対象にした「軽量床衝撃音対策等級」があります。上下の住戸の間の床について、等級とL等級の対応を次のように定めています。"],
            table: {
              head: ["軽量床衝撃音対策等級", "おおむね相当する等級（JIS）", "基準での表現"],
              rows: [
                ["等級5", "Li,r,L-45相当以上", "特に優れた遮断性能"],
                ["等級4", "Li,r,L-50相当以上", "優れた遮断性能"],
                ["等級3", "Li,r,L-55相当以上", "基本的な遮断性能"],
                ["等級2", "Li,r,L-60相当以上", "やや低い遮断性能"],
                ["等級1", "その他", "—"],
              ],
              caption: "「日本住宅性能表示基準」（最終改正 令和7年9月1日）8-2 軽量床衝撃音対策をもとに、当サイトが要約・加工して作成。いずれも特定の条件下での相当値です。",
            },
            after: [
              "同じ基準には、等級の代わりに、床の仕上げ構造だけで音をどのくらい減らせるか（軽量床衝撃音レベル低減量）を示す方法もあります。区分は30dB以上、25dB以上、20dB以上、15dB以上、その他の5つで、数字が大きいほど音を減らす量が大きくなります。",
              "住宅性能評価書がある場合は、張り替える前に今の床の等級を確かめ、管理規約の等級と合わせて施工会社に伝えます。",
            ],
          },
          {
            heading: "防げる音と防げない音",
            table: {
              head: ["音の種類", "例", "防音直張りフローリングの効果"],
              rows: [
                ["軽量床衝撃音（LL）", "スプーンなどを落とした、軽くて硬い音", "低減する。ただし音が消えるわけではない"],
                ["重量床衝撃音（LH）", "子どもが机の上から飛び降りたときの、重くてにぶい音", "和らげることはできない。コンクリートの厚さや建物の剛性に左右される"],
                ["空気音", "人の声やクラクションなど、空気中を伝わる音", "対象ではない"],
              ],
              caption: "JAFMA「防音フローリングとは」「防音性能と種類」「防音フローリング（ご利用上の注意）」によります。",
            },
          },
          {
            heading: "直張りタイプと二重床タイプの違い",
            list: [
              "直張り：コンクリートの上に、裏面にクッション材を付けた床材を直接張る。歩くと柔らかく沈む感じがする。防音性能を得るための構造上の特性とされている（JAFMA）",
              "二重床：コンクリートの上に支持脚などで支えた床板を張り、床下に空間をつくる。仕上げ材の選択肢が多く、床下に配管・配線を通しやすい（DAIKEN）",
            ],
            note: (<>歩いたときに沈む感じが気になる場合は<Link href="/trouble/soundproof-floor-soft/" className="underline">防音フローリングがふわふわ沈むのは不具合？</Link>で説明しています。</>),
          },
          {
            heading: "マンションで張り替えるときの手順",
            tone: "green",
            after: [
              "カーペットから張り替える場合は注意が必要です。JAFMAは、管理規約の遮音性能がL-30・L-35の場合、防音直張りフローリングへの張り替えはできないとしています。L-40からL-55の場合は可能ですが、等級が同じでも音の聞こえ方が変わることがあります。",
            ],
            steps: [
              { title: "管理規約で床材の等級を確認する", body: "JAFMAは、張り替える床材の性能が、張り替え前と同等以上であることが必要としています。" },
              { title: "今の床の構造を確かめる", body: "直張りか二重床かによって、使える床材が異なります。" },
              { title: "管理組合に申請し、承認を受ける", body: "一般的な手順は、管理規約の確認、工事申請、理事長の承認、工事開始の順です。専有部分の工事でも事前に相談します。" },
              { title: "施工会社を決める", body: "JAFMAは、希望する工事の内容を明確にしたうえで、管理組合・管理会社に紹介してもらう方法をすすめています。" },
            ],
            note: (<>費用の分布は<Link href="/know/flooring-replacement/" className="underline">フローリング張り替えの費用</Link>、和室から替える場合は<Link href="/know/tatami-to-flooring-diy/" className="underline">畳をフローリングに替える前に</Link>をご覧ください。</>),
          },
          {
            heading: "今の防音フローリングの上に重ねて張れるか",
            paras: [
              "防音直張りフローリングの上に、さらに防音直張りフローリングを重ねると、クッション材が2倍の厚みになります。JAFMAは、歩行感を大きく損なう可能性や、防音性能が担保できない可能性があるため、専用の床材を使うよう案内しています。",
              "ほかの仕上げ材を重ねる場合も、遮音性能の低下が想定されるため、今の床をはがして張り替える方法が基本です。重ね張りに対応した製品を持つメーカーもあります。",
            ],
            note: (<>防音床の上に張れる商品の条件は<Link href="/know/flooring-overlay/" className="underline">フローリングの重ね張りの費用と条件</Link>に掲載しています。</>),
          },
          {
            heading: "張り替えずにできる音の対策",
            list: [
              "カーペットやコルクマットを敷く。軽い衝撃音を吸収するが、重い衝撃音にはあまり効果がない（DAIKEN）",
              "タイル状のマットを使う。汚れた部分だけを取り換えられる（DAIKEN）",
              "スリッパを履く習慣をつけ、歩行音を抑える（DAIKEN）",
            ],
            note: (<>マットを敷くときの床の傷みは<Link href="/know/floor-protection/" className="underline">床の養生のしかた</Link>と<Link href="/know/tile-carpet-care/" className="underline">タイルカーペットの洗い方と掃除の頻度</Link>も参考になります。</>),
          },
          {
            heading: "よくある質問",
            cards: faqs.map((f) => ({ t: f.q, b: f.a })),
          },
        ]}
        primary={{ href: "/know/flooring-replacement/", label: "張り替えの費用を見る" }}
        secondary={{ href: "/trouble/soundproof-floor-soft/", label: "沈む感じの原因を見る" }}
        related={[
          { href: "/trouble/soundproof-floor-soft/", label: "防音フローリングが沈む感じ" },
          { href: "/know/double-floor/", label: "二重床と直床の違い" },
          { href: "/know/flooring-types/", label: "フローリングの種類" },
          { href: "/know/flooring-overlay/", label: "フローリングの重ね張り" },
          { href: "/know/flooring-replacement/", label: "フローリング張り替えの費用" },
          { href: "/trouble/floor-squeak/", label: "床鳴り" },
          { href: "/floor/cork/", label: "コルクタイルの床" },
        ]}
        sources={[
          { label: "国土交通省・消費者庁「日本住宅性能表示基準」（最終改正 令和7年9月1日）8-2 軽量床衝撃音対策（PDF）", href: "https://www.mlit.go.jp/jutakukentiku/house/content/001907813.pdf", checked: "2026年12月30日" },
          { label: "日本複合・防音床材工業会 フローリングナビ「防音フローリングとは」", href: "https://jafma.gr.jp/flooring/sound/s01/", checked: CHECKED },
          { label: "日本複合・防音床材工業会 フローリングナビ「防音性能と種類」", href: "https://jafma.gr.jp/flooring/sound/s02/", checked: CHECKED },
          { label: "日本複合・防音床材工業会 フローリングナビ「L値ってなに？」", href: "https://jafma.gr.jp/flooring/sound/s03/", checked: CHECKED },
          { label: "日本複合・防音床材工業会 フローリングナビ「LL-45以下をおすすめする理由」", href: "https://jafma.gr.jp/flooring/sound/s04/", checked: CHECKED },
          { label: "日本複合・防音床材工業会 フローリングナビ「ΔL等級とは？」", href: "https://jafma.gr.jp/flooring/sound/s06/", checked: CHECKED },
          { label: "日本複合・防音床材工業会 フローリングナビ「マンションリフォームQ&A」", href: "https://jafma.gr.jp/qa/ms/", checked: CHECKED },
          { label: "日本複合・防音床材工業会 フローリングナビ「防音フローリング（ご利用上のご注意）」", href: "https://jafma.gr.jp/maintenance/m13/", checked: CHECKED },
          { label: "DAIKEN「“床の防音”対策！ マンションでも子どもの足音を軽減できる効果的な方法を教えて！」", href: "https://www.daiken.jp/reform/magazine/article/20200228f.html", checked: CHECKED },
        ]}
      />
    </>
  );
}
