import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata = {
  title: "フローリングワックスの塗り替え時期の目安は？製品の耐久性表示（約1ヶ月〜約2年）とツヤ・はがれで判断",
  alternates: { canonical: "/know/recoat-timing/" },
  description:
    "塗り替え時期の目安は、使っているワックスの耐久性表示です（リンレイは製品により約1ヶ月〜約2年）。ツヤがなくなり汚れが目立ち始めたら汚れを落として塗り直し、膜がはがれていれば古い膜をはがしてから塗り直します。",
};

const faqs = [
  {
    q: "フローリングワックスの塗り替え時期の目安は？",
    a: "使っているワックスの容器や公式サイトに表示されている耐久性が目安です。リンレイの家庭用ワックスは、シート・スプレータイプで約1〜4ヶ月、一般的な樹脂ワックスで約6ヶ月〜約1年、ウルトラタフコートで約2年と公表されています。",
  },
  {
    q: "塗り替えるとき、古いワックスははがす必要がありますか？",
    a: "リンレイは、ツヤがなくなり塗膜の汚れが目立ち始めたら床用クリーナーで汚れを落としてからワックスを塗り、古いワックスの膜がはがれているときは古い膜をはがしてから塗り直すよう案内しています。",
  },
  {
    q: "ワックスは何回も塗り重ねてよいですか？",
    a: "リンレイは、ワックスを何層も塗り重ねると層の間に汚れが入り込んで黒く濁ることがあるとして、3回以上塗り重ねる場合は注意するよう案内しています。異なるメーカーのワックスを塗り重ねると、本来の効果が出ない場合もあります。",
  },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const visualSigns = [
  {
    t: "ツヤがなくなり、塗膜の汚れが目立つ",
    b: "床用クリーナーで汚れを落としてから、ワックスを塗ります。",
  },
  {
    t: "うろこ状にひび割れて、はがれている",
    b: "樹脂ワックスの膜の劣化や密着不良が原因です。古い膜を一度はがしてから塗り直します。",
  },
  {
    t: "黒く濁っている",
    b: "何層も塗り重ねたワックスの間に、汚れが入り込んで黒く濁ることがあります。3回以上塗り重ねる場合は注意が必要です。",
  },
  {
    t: "白く濁っている",
    b: "こぼれた水分や濡れた布、アルコールを含む液を付いたまま放置すると、ワックスが白く濁ります。古くなったサインとは限りません。",
  },
];

const touchSigns = [
  {
    t: "床が滑りやすくなった",
    b: "樹脂ワックスは、塗膜がなくなってきたり、はがれなどで劣化したりすると滑りやすくなる場合があります。化学モップの使用や、家具用ワックスなどのスプレーに含まれるシリコーンの付着が原因の場合もあります。床用クリーナーでの洗剤拭きや、ワックスの塗り足しなどで改善するとしています。",
  },
  {
    t: "床がベタつく",
    b: "洗剤の成分が床に残ったままワックスを塗ると、膜がやわらかくなってベタつきます。床用クリーナーで一度洗剤拭きを行い、改善しないときはワックスをはがしてから塗り直します。",
  },
];

const durability: [string, string][] = [
  ["つやピカワックス シート（シートタイプ）", "約1ヶ月"],
  ["つやピカワックス（スプレータイプ）", "約3ヶ月"],
  ["オールワックスシート（シートタイプ）", "約4ヶ月"],
  ["オール（ベーシックな樹脂ワックス）", "約6ヶ月"],
  ["高光沢樹脂ワックス", "約6ヶ月"],
  ["ハイテクフローリングコート", "約6ヶ月"],
  ["フローリング専用ワックス", "約1年"],
  ["ハイプロテクトワックス", "約1年"],
  ["スーパーグロス", "約1年"],
  ["防水タフコート", "約1年"],
  ["ウルトラタフコート", "約2年"],
];

const roomFactors = [
  ["床材・家族構成・ペット", "耐久期間は目安で、床材や家族構成、ペットの有無などによって変わります。"],
  ["普段の手入れ", "塗った後の手入れによっても効果に差が出ます。人がよく歩く場所は、2〜3週間に一度「つやピカ透明クリーナー」を使うとワックスが長持ちするとしています。"],
  ["化学ぞうきん・化学モップ", "種類によっては、繰り返し使うと床に汚れが付きやすくなったり、重ねたワックスの膜がはがれたりすることがあります。"],
  ["水のかかりやすさ", "UV塗装の床に一般的な樹脂ワックスを塗ると、水がかかる場所では、はがれたり白く濁ったりすることがあります。"],
];

export default function RecoatTimingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <Breadcrumb
        items={[
          { label: "床メンテナンスの基礎知識" },
          { label: "塗り替え時期の見きわめ" },
        ]}
      />

      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-[#1C1917] mb-3">
            フローリングワックスの塗り替え時期の目安は？製品の耐久性表示とツヤ・はがれで判断します
          </h1>
          <p className="text-[#57534E] leading-relaxed mb-3">
            フローリングワックスの塗り替え時期の目安は、<strong>一般的な樹脂ワックスで約6ヶ月</strong>です（リンレイ公式のよくある質問）。
            製品によって幅があり、リンレイの家庭用では、シート・スプレータイプが約1〜4ヶ月、
            フローリング専用ワックスが約1年、ウルトラタフコートが約2年と公表されています。
            <strong>実際に使ったワックスの容器や公式サイトにある「耐久性」の表示</strong>で確かめてください。
          </p>
          <p className="text-[#57534E] leading-relaxed">
            期間の途中でも、<strong>ツヤがなくなり塗膜の汚れが目立ち始めたら、床用クリーナーで汚れを落としてからワックスを塗り直します。
            古いワックスの膜がはがれているときは、古い膜をはがしてから塗り直します</strong>（リンレイ公式のよくある質問、2026年12月22日確認）。
            耐久性は目安のため、通行の多い場所や水まわりでは、このページで紹介する床の変化（ツヤ・はがれ・濁り・滑りやすさ）もあわせて確認してください。
          </p>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-lg px-4 py-3 text-sm text-amber-900 mb-8">
          膜の持ちは、使った製品・床材・普段の手入れなどによって変わります。下の耐久性はメーカーが公表している製品ごとの目安で、すべての床にあてはまる期間ではありません。業者に施工を依頼した場合は、使用したワックスと塗り替えの目安を施工者に確認してください。
        </div>

        <div className="bg-white border border-[#D6D3D1] rounded-xl p-5 mb-6">
          <h2 className="text-lg font-bold text-[#1C1917] mb-3">
            家庭用ワックスの耐久性の目安（リンレイ公表値）
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#F5F5F4] text-[#1C1917]">
                  <th className="px-3 py-2 text-left font-bold">製品（タイプ）</th>
                  <th className="px-3 py-2 text-left font-bold">耐久性</th>
                </tr>
              </thead>
              <tbody>
                {durability.map(([n, d]) => (
                  <tr key={n} className="border-t border-[#E7E5E4]">
                    <td className="px-3 py-2 text-[#57534E]">{n}</td>
                    <td className="px-3 py-2 font-bold text-[#1C1917]">{d}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-[#78716C] mt-3 leading-relaxed">
            出典：
            <a href="https://www.rinrei.co.jp/home_care/howto/" target="_blank" rel="noopener noreferrer" className="underline">
              リンレイ公式「ワックスの準備から塗り方」
            </a>
            （2026年12月22日確認）。他社の製品は、容器の表示や各メーカーの公式サイトでご確認ください。
          </p>
        </div>

        {/* H2-2 */}
        <div className="bg-white border border-[#D6D3D1] rounded-xl p-5 mb-6">
          <h2 className="text-lg font-bold text-[#1C1917] mb-3">
            見た目に出る変化と対処
          </h2>
          <p className="text-sm text-[#57534E] leading-relaxed mb-3">
            樹脂ワックスを塗った床に出る変化と、リンレイが案内している対処は次のとおりです。塗り重ねで済む場合と、古い膜をはがす必要がある場合があります。
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {visualSigns.map((x) => (
              <div key={x.t} className="bg-[#FFFBEB] rounded-lg p-4 border border-[#F0ECE8]">
                <div className="font-bold text-sm text-[#92400E] mb-1">{x.t}</div>
                <p className="text-sm text-[#57534E] leading-relaxed">{x.b}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-[#78716C] mt-3">
            出典：
            <a href="https://www.rinrei.co.jp/home_care/question/" target="_blank" rel="noopener noreferrer" className="underline">
              リンレイ公式「ワックス製品について」のよくある質問
            </a>
            （2026年12月22日確認）
          </p>
        </div>

        {/* H2-3 */}
        <div className="bg-[#FFFBEB] border border-[#D6D3D1] rounded-xl p-5 mb-6">
          <h2 className="text-lg font-bold text-[#1C1917] mb-3">
            歩いたときの感触に出る変化と対処
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {touchSigns.map((x) => (
              <div key={x.t} className="flex gap-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-[#92400E] mt-1 shrink-0" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                </svg>
                <div>
                  <div className="font-bold text-sm text-[#1C1917]">{x.t}</div>
                  <p className="text-sm text-[#57534E] mt-0.5 leading-relaxed">{x.b}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-[#78716C] mt-3">
            出典：
            <a href="https://www.rinrei.co.jp/home_care/question/" target="_blank" rel="noopener noreferrer" className="underline">
              リンレイ公式「ワックス製品について」のよくある質問
            </a>
            （2026年12月22日確認）
          </p>
        </div>

        {/* H2-4 */}
        <div className="bg-white border border-[#D6D3D1] rounded-xl p-5 mb-6">
          <h2 className="text-lg font-bold text-[#1C1917] mb-3">
            耐久期間が表示どおりにならない理由
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-[#FFFBEB] border-b border-[#D6D3D1]">
                <tr>
                  <th className="text-left px-3 py-2 font-bold text-[#1C1917] whitespace-nowrap">条件</th>
                  <th className="text-left px-3 py-2 font-bold text-[#1C1917]">リンレイの案内</th>
                </tr>
              </thead>
              <tbody>
                {roomFactors.map(([a, b], i) => (
                  <tr key={a} className={`border-b border-[#F0ECE8] ${i % 2 === 0 ? "bg-white" : "bg-[#FAFAF9]"}`}>
                    <td className="px-3 py-2 font-medium text-[#1C1917] align-top whitespace-nowrap">{a}</td>
                    <td className="px-3 py-2 text-[#57534E]">{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-[#78716C] mt-3">
            出典：
            <a href="https://www.rinrei.co.jp/home_care/question/" target="_blank" rel="noopener noreferrer" className="underline">
              リンレイ公式「ワックス製品について」のよくある質問
            </a>
            （2026年12月22日確認）
          </p>
        </div>

        {/* H2-5 */}
        <div className="bg-white border border-[#D6D3D1] rounded-xl p-5 mb-6">
          <h2 className="text-lg font-bold text-[#1C1917] mb-3">
            塗り重ねでよい場合と、いったん剥がす必要がある場合
          </h2>
          <p className="text-sm text-[#57534E] leading-relaxed mb-3">
            リンレイは、樹脂ワックスの膜は劣化するとうろこ状にひび割れてはがれることがあり、その場合は一度ワックスをはがしてから塗り直すよう案内しています。
            また、ワックスを何層も塗り重ねると層の間に汚れが入り込んで黒く濁ることがあるため、3回以上塗り重ねる場合は注意するよう記載しています。
            ロウワックス（水性・油性・乳化性）と樹脂ワックスは互いに上から塗れないため、種類を変えるときも一度はがす必要があります。
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-[#059669]/5 border border-[#059669]/20 rounded-lg p-4">
              <div className="font-bold text-sm text-[#059669] mb-2">汚れを落として塗り重ねる場合</div>
              <ul className="space-y-1.5 text-sm text-[#374151]">
                {[
                  "ツヤがなくなり、塗膜の汚れが目立ち始めた",
                  "膜のはがれがない",
                  "前に塗ったものと同じ種類（樹脂ワックス同士）を塗る",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-2">
                    <span className="text-[#059669] shrink-0">・</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
              <div className="font-bold text-sm text-amber-900 mb-2">古い膜をはがしてから塗る場合</div>
              <ul className="space-y-1.5 text-sm text-amber-900">
                {[
                  "古いワックスの膜がはがれている、うろこ状にひび割れている",
                  "洗剤拭きをしてもベタつきが改善しない",
                  "ロウワックスから樹脂ワックスへ、または樹脂ワックスからロウワックスへ変える",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-2">
                    <span className="shrink-0">・</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="text-xs text-[#78716C] mt-3">
            剥がす作業を提案されたときの確認点は「
            <Link href="/know/stripping-decision/" className="text-[#92400E] underline">
              剥離洗浄をすすめられたときの判断とリスクの確認
            </Link>
            」でまとめています。
          </p>
        </div>

        {/* H2-6 */}
        <div className="bg-[#FFFBEB] border border-[#D6D3D1] rounded-xl p-5 mb-8">
          <h2 className="text-lg font-bold text-[#1C1917] mb-3">
            判断に迷うときの現地調査の頼み方
          </h2>
          <p className="text-sm text-[#57534E] leading-relaxed mb-3">
            自分で見ても決めきれない場合は、作業を前提にせず状態を見てもらう相談から始められます。依頼時には次の情報を伝えてください。
          </p>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { t: "前回の施工時期と内容", b: "分かる範囲で、使ったワックスの製品名と、塗り重ねだったのか、はがしてから塗ったのかを伝えます。" },
              { t: "床材の種類と、分かれば品番", b: "部屋ごとに違う場合は、部屋名とあわせて伝えます。" },
              { t: "気になっている箇所の写真", b: "部屋全体と、気になる箇所に近づいたものの2枚を用意します。" },
              { t: "希望する仕上がりと予算の幅", b: "全面か部分かを含めて、優先したい点を伝えます。" },
            ].map((s, i) => (
              <div key={s.t} className="flex items-start gap-3 bg-white rounded-lg p-3 border border-[#F0ECE8]">
                <span className="w-6 h-6 bg-[#92400E] text-white text-xs font-bold rounded-full flex items-center justify-center shrink-0">
                  {i + 1}
                </span>
                <div>
                  <div className="font-bold text-sm text-[#1C1917]">{s.t}</div>
                  <p className="text-sm text-[#57534E] mt-0.5 leading-relaxed">{s.b}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white border border-[#D6D3D1] rounded-xl p-5 mb-6">
          <h2 className="text-lg font-bold text-[#1C1917] mb-3">よくある質問</h2>
          <div className="space-y-4">
            {faqs.map((f) => (
              <div key={f.q}>
                <h3 className="font-bold text-sm text-[#1C1917] mb-1">{f.q}</h3>
                <p className="text-sm text-[#57534E] leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
          <p className="text-xs text-[#78716C] mt-4 leading-relaxed">
            出典：
            <a href="https://www.rinrei.co.jp/home_care/howto/" target="_blank" rel="noopener noreferrer" className="underline">
              リンレイ公式「ワックスの準備から塗り方」
            </a>
            、
            <a href="https://www.rinrei.co.jp/home_care/question/" target="_blank" rel="noopener noreferrer" className="underline">
              リンレイ公式「ワックス製品について」のよくある質問
            </a>
            （いずれも2026年12月22日確認）
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <Link
            href="/service/wax/"
            className="flex-1 bg-[#92400E] text-white font-bold py-3 px-6 rounded-full text-center hover:bg-[#78350F] transition-colors"
          >
            ワックスがけを依頼できる業者を見る
          </Link>
          <Link
            href="/service/regular-maintenance/"
            className="flex-1 border-2 border-[#92400E] text-[#92400E] font-bold py-3 px-6 rounded-full text-center hover:bg-[#FFFBEB] transition-colors"
          >
            定期メンテナンスの内容を見る
          </Link>
        </div>

        <div>
          <h2 className="font-bold text-[#1C1917] mb-4">塗り替えの検討に役立つページ</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { href: "/know/wax-types/", label: "ワックスの種類" },
              { href: "/know/stripping-decision/", label: "剥離が必要かの判断" },
              { href: "/know/after-work-trouble/", label: "施工後のトラブル対策" },
              { href: "/cost/price/", label: "料金相場" },
              { href: "/know/skip-wax/", label: "ワックスをかけない場合" },
              { href: "/know/wax-price-official/", label: "ワックスがけ料金の比較" },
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
