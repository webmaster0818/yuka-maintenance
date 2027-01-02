import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata = {
  title: "フローリングワックスの違い｜水性（樹脂系）・乳化性・油性の見分け方と選び方",
  alternates: { canonical: "/know/wax-types/" },
  description:
    "水性樹脂ワックスは、合成樹脂を主成分とし水に溶かしたり乳化させたりしたワックスで、容器の種類の欄に「水性（樹脂系）」と表示されます。水性・乳化性・油性の違いを家庭用品品質表示法の規程で確認し、使う種類は床材メーカーの指定で選びます。",
};

const waxKinds: [string, string, string][] = [
  ["塗る床", "樹脂塗装された床", "塗装のない素材（塗装された面には使えない）"],
  ["しくみ", "表面に膜を張る", "素材にロウをすり込ませる"],
  ["仕上げ", "塗って乾かす（「オール」はから拭き不要）", "乾燥後にカラ拭きし、ロウを平らに磨いてツヤを出す"],
  ["滑り", "床材によるものの、概ね塗れば滑りにくくなる", "残ったロウ分が流動して滑りやすくなる。階段には塗らない"],
];

const glossTable: [string, string, string][] = [
  [
    "ツヤを出す（オール）",
    "フローリング床（樹脂塗装された木製の床）、ビニール製の床",
    "油加工された床、ロウタイプのワックスを使用した床、塗装されていない木床、石床など",
  ],
  [
    "つやを抑える（フローリング専用ワックス つやなし）",
    "ツヤ消しタイプのフローリング床（樹脂塗装された低光沢の木製床）",
    "元々ツヤのある床、ツヤ出しを目的とした一般的なワックスが塗られた床、ビニール製の床、油加工された床など",
  ],
];

const mismatches = [
  {
    t: "油加工された床に樹脂ワックスを塗る",
    b: "油加工された床とは、オイルステインやロウ仕上げなどの床です。「オール」も「フローリング専用ワックス つやなし」も、使えない床に挙げています。",
  },
  {
    t: "ロウワックスと樹脂ワックスを重ねる",
    b: "性質が異なるため、どちらが上でも重ねて塗れません。樹脂ワックスを塗った床では、先に樹脂ワックスをはがします。",
  },
  {
    t: "UV塗装の床に一般的な樹脂ワックスを塗る",
    b: "密着しづらいことがあり、特に水がかかる場所では、はがれたり白く濁ったりすることがあります。UV塗装に対応した製品でも密着しない床材があるため、床材メーカーに確認します。",
  },
  {
    t: "塗装のない白木に樹脂ワックスを塗る",
    b: "白木は水分を吸うと表面が毛羽立つことがあります。樹脂ワックスは表面に膜を張って風合いが変わるため、白木には使えません。",
  },
  {
    t: "違うワックスを混ぜる",
    b: "成分が異なるワックスを混ぜると、白くなったりムラになったりします。",
  },
  {
    t: "別のメーカーの樹脂ワックスを重ねる",
    b: "樹脂ワックス同士でも、メーカーが違うと、ワックス本来の効果が出ない場合があります。",
  },
];

const labelChecks = [
  "適用できる床材として何が書かれているか（書かれていない床材は対象外の可能性があります）",
  "使用できない床材・場所として何が挙げられているか",
  "希釈が必要か、原液のまま使うのか",
  "重ね塗りの可否と、重ねる場合の手順",
  "はがすときに使う剥離剤の指定があるか",
  "つやの区分と、仕上がりの表記",
];

const faqs = [
  {
    q: "フローリングワックスの水性・乳化性・油性は、どう違いますか？",
    a: "消費者庁の雑貨工業品品質表示規程では、ろう・油脂・合成樹脂などを水に溶解・乳化・可溶化したものを「水性」、有機溶剤とともに水に乳化したものを「乳化性」、そのどちらにも当たらないものを「油性」と表示します。合成樹脂が主成分のものは「水性（樹脂系）」のように「樹脂系」が付きます。",
  },
  {
    q: "樹脂ワックスかどうかは、どこで見分けますか？",
    a: "容器の品質表示の「種類」の欄に「樹脂系」と書かれているかで確認できます。成分の欄にも、含有量1%以上の主要成分が「合成樹脂」「ろう」「有機溶剤」「水」などの名称で表示されます。",
  },
  {
    q: "フローリングにはどの種類のワックスを使えばよいですか？",
    a: "床材メーカーの指定に従います。パナソニックは同社の木質床材について水性樹脂タイプを用意し、ロウタイプ・油性タイプは使わないよう案内しています。ワックス不要・ワックス禁止の床材もあるため、まず品番で塗ってよい床かを確認してください。",
  },
  {
    q: "水性ワックスはすべて樹脂ワックスですか？",
    a: "水性でも、ロウワックスの場合があります。リンレイは、ロウワックスに水性・油性・乳化性があるとしています（2027年1月2日確認）。樹脂ワックスは、種類の欄に「水性（樹脂系）」のように「樹脂系」と書かれています。",
  },
  {
    q: "油加工された床とは何ですか？",
    a: "オイルステインやロウ仕上げなどの床です。リンレイは、樹脂ワックスの「オール」の使えない床に、油加工された床を挙げています（2027年1月2日確認）。",
  },
];

const sources = [
  { label: "消費者庁「雑貨工業品品質表示規程（三十 住宅用又は家具用のワックス）」", href: "https://www.caa.go.jp/policies/policy/representation/household_goods/law/law_07/item_030.html", checked: "2026年12月9日" },
  { label: "パナソニック「木質床材・フローリングのお手入れ（お掃除）」", href: "https://sumai.panasonic.jp/support/care/floor/01/", checked: "2026年12月9日" },
  { label: "東リ 床材FAQ「複層ビニル床タイルのメンテナンスでは、ワックスが必要でしょうか」", href: "https://www.toli.co.jp/faq/floor/32.html", checked: "2026年11月13日" },
  { label: "株式会社リンレイ「オール」", href: "https://www.rinrei.co.jp/home_care/wax/02/all.html", checked: "2027年1月2日" },
  { label: "株式会社リンレイ「フローリング専用ワックス つやなし」", href: "https://www.rinrei.co.jp/home_care/wax/02/flooring_wax_tsuyanashi.html", checked: "2027年1月2日" },
  { label: "株式会社リンレイ「ワックス製品について」のよくある質問", href: "https://www.rinrei.co.jp/home_care/question/", checked: "2027年1月2日" },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function WaxTypesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <Breadcrumb
        items={[
          { label: "床メンテナンスの基礎知識" },
          { label: "ワックスの種類と選び方" },
        ]}
      />

      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-[#1C1917] mb-3">
            フローリングワックスの違い｜水性（樹脂系）・乳化性・油性の見分け方と選び方
          </h1>
          <div className="bg-[#FFFBEB] border border-[#F0ECE8] rounded-lg px-4 py-3 mb-4">
            <p className="font-bold text-[#1C1917] mb-1">フローリングワックスの違い（水性・乳化性・油性と「樹脂系」）</p>
            <p className="text-sm text-[#57534E] leading-relaxed mb-2">
              容器の「種類」は、ろう・油脂・合成樹脂などの成分を何に溶かしているかで3つに分かれます。
              水に溶かしたり乳化させたりしたものが「水性」、有機溶剤とともに水に乳化したものが「乳化性」、そのどちらにも当たらないものが「油性」です（消費者庁「雑貨工業品品質表示規程」）。
            </p>
            <p className="text-sm text-[#57534E] leading-relaxed mb-3">
              「水性ワックス」と「樹脂ワックス」は、別の観点の呼び方です。「水性」は溶かし方の区分で、「樹脂系」は主成分が合成樹脂であることを示し、同規程は合成樹脂が主成分のものに、種類の後ろに括弧書きで「樹脂系」と表示するよう定めています。
              「水性（樹脂系）」と表示されたワックスは、水性で、かつ主成分が合成樹脂のワックスです。
            </p>
            <p className="font-bold text-[#1C1917] mb-1">水性樹脂ワックスとは</p>
            <p className="text-sm text-[#57534E] leading-relaxed mb-2">
              合成樹脂を主成分とし、水に溶かしたり乳化させたりしたワックスです。
              容器の品質表示では、種類の欄に「水性（樹脂系）」と書かれています。
            </p>
            <p className="text-sm text-[#57534E] leading-relaxed mb-2">
              たとえばリンレイの家庭用ワックス「オール」は、種類が「水性(樹脂系)」、成分が「合成樹脂(アクリル樹脂)、水」と表示されています。
              用途はフローリング床（樹脂塗装された木製の床）とビニール製の床で、ロウ仕上げなど油加工された床や、塗装されていない木の床には使えないとしています。
            </p>
            <p className="text-sm text-[#57534E] leading-relaxed">
              パナソニックは、同社の木質床材に使うワックスとして水性樹脂タイプを挙げ、塗りやすく乾くのも早く、塗った後のから拭きも不要と案内しています。
              ロウタイプ・油性タイプは使わないよう案内しています。
            </p>
          </div>
          <p className="text-[#57534E] leading-relaxed mb-3">
            フローリングワックスの違いは、容器の「種類」と「成分」の表示で確かめられます。家庭用品品質表示法にもとづく消費者庁の雑貨工業品品質表示規程は、住宅用のワックスの種類を「水性」「乳化性」「油性」のいずれかで表示し、合成樹脂を主成分とするものは「水性（樹脂系）」のように「樹脂系」と書き添えるよう定めています。
          </p>
          <p className="text-[#57534E] leading-relaxed mb-3">
            フローリングに使える種類は、床材メーカーの指定で決まります。たとえばパナソニックは、同社の木質床材にワックスをかける場合は水性樹脂タイプを用意し、ロウタイプ・油性タイプは使わないよう案内しています。東リは、ワックスの塗布を推奨する複層ビニル床タイルについて、メーカー推奨品以外でもビニル床材用の樹脂ワックスであれば使用できるとしています。種類を選ぶ前に、お使いの床材の取扱説明書やメーカーの案内を確認してください。
          </p>
          <p className="text-[#57534E] leading-relaxed">
            このページでは、表示の規程にもとづく3種類の違い、樹脂ワックスとロウワックスの違い、床材との組み合わせで避けること、製品表示で確認する項目を整理します。
          </p>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-lg px-4 py-3 text-sm text-amber-900 mb-8">
          <strong>先に前提:</strong>{" "}
          性能・使用方法・適合する床材は製品ごとに異なります。持ちや乾燥の目安も、製品や条件によって変わります。必ず製品の表示とメーカーの案内、施工する業者の説明で確認してください。
        </div>

        {/* H2-1 */}
        <div className="bg-white border border-[#D6D3D1] rounded-xl p-5 mb-6">
          <h2 className="text-lg font-bold text-[#1C1917] mb-3">
            水性・乳化性・油性の違い（表示の規程による区分）
          </h2>
          <p className="text-sm text-[#57534E] leading-relaxed mb-3">
            雑貨工業品品質表示規程は、住宅用・家具用のワックスについて、成分（ろう・油脂・有機溶剤・合成樹脂・シリコーン・水など、含有量1%以上の主要成分）と種類の表示を求めています。
            種類は、ろう・油脂・合成樹脂などの成分を何に溶かしたり乳化させたりしているかで、次の3つに分かれます。
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              {
                t: "水性",
                b: "ろう・油脂・合成樹脂などを水に溶解、乳化または可溶化したものです。合成樹脂が主成分のものは「水性（樹脂系）」と表示され、一般に「樹脂ワックス」「水性樹脂ワックス」と呼ばれます。",
              },
              {
                t: "乳化性",
                b: "ろう・油脂・合成樹脂などと有機溶剤を、水に乳化したものです。水と有機溶剤の両方を含む点が、水性との違いです。",
              },
              {
                t: "油性",
                b: "ろう・油脂・合成樹脂などを成分とするもので、水性・乳化性のどちらにも当たらないものです。使える床材と換気について、製品の使用上の注意を確認します。",
              },
            ].map((x) => (
              <div key={x.t} className="bg-[#FFFBEB] rounded-lg p-4 border border-[#F0ECE8]">
                <div className="font-bold text-sm text-[#92400E] mb-1">{x.t}</div>
                <p className="text-sm text-[#57534E] leading-relaxed">{x.b}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-[#78716C] mt-3">
            「樹脂ワックス」「ロウタイプ」などの呼び方は商品名やカタログの表現で、表示の規程の区分名とは一致しないことがあります。見分けるときは容器の「種類」「成分」の欄を見て、あわせて「適用できる床材」「使えない場所」の記載を確認してください。
          </p>
        </div>

        {/* H2-2a */}
        <div className="bg-white border border-[#D6D3D1] rounded-xl p-5 mb-6">
          <h2 className="text-lg font-bold text-[#1C1917] mb-3">
            樹脂ワックスとロウワックスの違い
          </h2>
          <p className="text-sm text-[#57534E] leading-relaxed mb-3">
            リンレイは、床用ワックスを樹脂ワックスとロウワックスに分けて説明しています。ロウワックスには水性・油性・乳化性があるため、「水性」と書かれているだけでは樹脂ワックスとは限りません。「樹脂系」の表示を確かめます。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-[#FFFBEB] border-b border-[#D6D3D1]">
                <tr>
                  <th className="text-left px-3 py-2 font-bold text-[#1C1917] whitespace-nowrap">項目</th>
                  <th className="text-left px-3 py-2 font-bold text-[#1C1917]">樹脂ワックス</th>
                  <th className="text-left px-3 py-2 font-bold text-[#1C1917]">ロウワックス</th>
                </tr>
              </thead>
              <tbody>
                {waxKinds.map(([a, b, c], i) => (
                  <tr key={a} className={`border-b border-[#F0ECE8] ${i % 2 === 0 ? "bg-white" : "bg-[#FAFAF9]"}`}>
                    <td className="px-3 py-2 font-medium text-[#1C1917] align-top whitespace-nowrap">{a}</td>
                    <td className="px-3 py-2 text-[#57534E] align-top">{b}</td>
                    <td className="px-3 py-2 text-[#57534E] align-top">{c}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* H2-2 */}
        <div className="bg-white border border-[#D6D3D1] rounded-xl p-5 mb-6">
          <h2 className="text-lg font-bold text-[#1C1917] mb-3">
            水性（樹脂系）の家庭用ワックスの使い方（リンレイ「オール」の例）
          </h2>
          <p className="text-sm text-[#57534E] leading-relaxed mb-3">
            種類が「水性(樹脂系)」の「オール」について、リンレイは製品ページで次のように案内しています。
          </p>
          <ul className="space-y-2 text-sm text-[#57534E]">
            {[
              "床用洗剤で汚れや油分を拭き取り、水拭きして乾かしてから、薄くムラなく塗り広げる",
              "乾燥時間は約30分で、ツヤ出しのためのから拭きは不要。初めて塗るときは合計2回塗る",
              "塗りムラやひどい汚れは、別売の「オール床クリーナー」でワックスを落としてから塗り直す",
              "換気をよくして使い、床暖房は電源を切って床面が冷めてから塗る。乾くまで床暖房は使わない",
            ].map((t) => (
              <li key={t} className="flex items-start gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-[#92400E] mt-0.5 shrink-0" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                </svg>
                {t}
              </li>
            ))}
          </ul>
          <p className="text-xs text-[#78716C] mt-3">
            床の表面処理によっては、質感が変わったり密着しなかったりするものがあります。リンレイは、目立たない所で試すか、床材メーカーに確認してから使うよう案内しています。
          </p>
        </div>

        {/* H2-4 */}
        <div className="bg-white border border-[#D6D3D1] rounded-xl p-5 mb-6">
          <h2 className="text-lg font-bold text-[#1C1917] mb-3">
            つや出しとつや消しの選び方（リンレイの製品の例）
          </h2>
          <p className="text-sm text-[#57534E] leading-relaxed mb-3">
            つやを抑えるワックスは、どの床にも使えるわけではありません。リンレイの「つやなし」はツヤ消しタイプの床のための製品で、元々ツヤのある床には使えないとしています。
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-[#FFFBEB] border-b border-[#D6D3D1]">
                <tr>
                  <th className="text-left px-3 py-2 font-bold text-[#1C1917] ">仕上がり（製品）</th>
                  <th className="text-left px-3 py-2 font-bold text-[#1C1917]">用途</th>
                  <th className="text-left px-3 py-2 font-bold text-[#1C1917]">使えない床</th>
                </tr>
              </thead>
              <tbody>
                {glossTable.map(([a, b, c], i) => (
                  <tr key={a} className={`border-b border-[#F0ECE8] ${i % 2 === 0 ? "bg-white" : "bg-[#FAFAF9]"}`}>
                    <td className="px-3 py-2 font-medium text-[#1C1917] align-top">{a}</td>
                    <td className="px-3 py-2 text-[#57534E] align-top">{b}</td>
                    <td className="px-3 py-2 text-[#57534E] align-top">{c}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-[#78716C] mt-3">
            業者に依頼するときは、希望するつやと、今の床のつや、塗ってあるワックスの製品名を伝えてください。
          </p>
        </div>

        {/* H2-5 */}
        <div className="bg-white border border-[#D6D3D1] rounded-xl p-5 mb-6">
          <h2 className="text-lg font-bold text-[#1C1917] mb-3">
            床材との組み合わせで避けること（リンレイの案内）
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {mismatches.map((x) => (
              <div key={x.t} className="flex gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-[#92400E] mt-1 shrink-0" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                <div>
                  <div className="font-bold text-sm text-[#1C1917]">{x.t}</div>
                  <p className="text-sm text-[#57534E] mt-0.5 leading-relaxed">{x.b}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-[#78716C] mt-3">
            塗ってよい床かどうかの確認方法は「
            <Link href="/know/no-wax-floor/" className="text-[#92400E] underline">
              ワックスがけができない・不要な床材の見分け方
            </Link>
            」で手順をまとめています。
          </p>
        </div>

        {/* H2-6 */}
        <div className="bg-[#059669]/5 border border-[#059669]/20 rounded-xl p-5 mb-8">
          <h2 className="text-lg font-bold text-[#059669] mb-3">
            製品表示と業者への確認でそろえておく情報
          </h2>
          <p className="text-sm text-[#374151] leading-relaxed mb-3">
            自分で製品を選ぶ場合も、業者に任せる場合も、確認する項目は共通しています。
          </p>
          <ul className="space-y-2 text-sm text-[#374151]">
            {labelChecks.map((t) => (
              <li key={t} className="flex items-start gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-[#059669] mt-0.5 shrink-0" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                {t}
              </li>
            ))}
          </ul>
          <p className="text-xs text-[#4B5563] mt-3">
            業者に依頼する場合は「どの種類のワックスを使うのか」「その床材に適合しているか」の2点を見積もり時に確認し、回答を書面やメールで残しておくと後で照合できます。
          </p>
        </div>

        <div className="bg-white border border-[#D6D3D1] rounded-xl p-5 mb-6">
          <h2 className="text-lg font-bold text-[#1C1917] mb-3">よくある質問</h2>
          <div className="space-y-4">
            {faqs.map((f) => (
              <div key={f.q}>
                <h3 className="font-bold text-sm text-[#1C1917] mb-1">Q. {f.q}</h3>
                <p className="text-sm text-[#57534E] leading-relaxed">A. {f.a}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-[#D6D3D1] rounded-xl p-5 mb-8">
          <h2 className="text-lg font-bold text-[#1C1917] mb-3">出典</h2>
          <ul className="space-y-1 text-xs text-[#57534E] list-disc pl-5">
            {sources.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-[#92400E] underline">{s.label}</a>（{s.checked}確認）
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <Link
            href="/service/wax/"
            className="flex-1 bg-[#92400E] text-white font-bold py-3 px-6 rounded-full text-center hover:bg-[#78350F] transition-colors"
          >
            ワックスがけの作業内容を見る
          </Link>
          <Link
            href="/cost/price/"
            className="flex-1 border-2 border-[#92400E] text-[#92400E] font-bold py-3 px-6 rounded-full text-center hover:bg-[#FFFBEB] transition-colors"
          >
            サービス別の料金相場を見る
          </Link>
        </div>

        <div>
          <h2 className="font-bold text-[#1C1917] mb-4">ワックス選びの次に読むページ</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { href: "/know/no-wax-floor/", label: "ワックス不可の床材" },
              { href: "/know/recoat-timing/", label: "塗り替えのサイン" },
              { href: "/know/stripping-decision/", label: "剥離が必要かの判断" },
              { href: "/floor/flooring/", label: "フローリングのガイド" },
              { href: "/know/vinyl-tile-wax/", label: "タイルの床とワックス" },
              { href: "/know/muku-floor-care/", label: "無垢フローリングの手入れ" },
              { href: "/product/rinrei-wax-compare/", label: "リンレイ家庭用ワックスの比較" },
              { href: "/know/floor-heating-wax/", label: "床暖房の床のワックスがけ" },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="border border-[#D6D3D1] rounded-lg p-3 text-center hover:border-[#F59E0B] transition-colors text-sm font-medium text-[#1C1917] hover:text-[#92400E]"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
