import Link from "next/link";
import Breadcrumb from "@/app/components/Breadcrumb";

export const metadata = {
  title: "フロアコーティングのメンテナンス方法｜施工後の日常の手入れと避けたい掃除",
  alternates: { canonical: "/know/daily-care/" },
  description:
    "フロアコーティング後の日常のメンテナンスは、から拭きでほこりを取り、汚れは固く絞ったぞうきんで水拭きし、そのあとから拭きで水分を取るのが基本です。床材メーカーはスチームモップを使わないよう案内しています。洗剤やワックスの可否は施工会社とメーカーの指定で確認します。",
};

const faqs = [
  {
    q: "フロアコーティングをした床は水拭きしてよいですか？",
    a: "床材メーカーの案内では、日常は乾いたぞうきんなどでのから拭きが基本で、水拭きをする場合は固く絞ったぞうきんで拭いたあと、必ずから拭きして水分を取ります（DAIKEN）。絞らずに水拭きすると、ひび割れ・反り・膨れなどが生じる場合があるとされています（パナソニック）。コーティングの上の手入れは、施工会社の指定を優先してください。",
  },
  {
    q: "スチームモップやロボット掃除機は使えますか？",
    a: "パナソニックは同社の木質床材にスチームモップを使わないよう案内しています。DAIKENは湿式タイプのロボット掃除機とスチームモップを、変色・捲れ・膨れのおそれがあるため使わないよう案内し、ロボット掃除機も傷や艶落ちの可能性からすすめていません。",
  },
  {
    q: "どの洗剤なら使えますか？",
    a: "パナソニックは同社の木質床材について、住居用中性洗剤以外の洗剤は使わず、使用後はぞうきんで洗剤をふき取るよう案内しています。コーティングの種類によって使える洗剤が異なる場合があるため、施工会社に製品名か表示の見方を確認しておきます。",
  },
  {
    q: "どの床でもフロアコーティングをしてよいですか？",
    a: "床材メーカーによって扱いが異なります。DAIKENは同社の床材にフロアーコーティングを行わないよう案内し、パナソニックは不具合が発生する場合があるとしてコーティング業者やメーカーへの確認を求めています。依頼前に床材の品番とメーカーの案内を確認してください。",
  },
];

const sources = [
  { label: "DAIKEN よくあるご質問「床材の日常のお手入れはどのようにすればよいですか？」", href: "https://faq.daiken.jp/faq/show/44?site_domain=user", checked: "2026年10月26日" },
  { label: "DAIKEN よくあるご質問「床材のお手入れ方法一覧」", href: "https://faq.daiken.jp/faq/show/3189?site_domain=user", checked: "2026年10月26日" },
  { label: "パナソニック「床のお掃除｜木質床材・フローリングのお手入れ」", href: "https://sumai.panasonic.jp/support/care/floor/01/", checked: "2026年10月26日" },
  { label: "国土交通省「原状回復をめぐるトラブルとガイドライン（再改訂版）」", href: "https://www.mlit.go.jp/common/001016469.pdf", checked: "2026年12月23日" },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const dryTools = [
  {
    t: "先に乾いた状態でほこりを取る",
    b: "水拭きの前に、から拭きや乾いたシートでほこりと砂を取り除きます。DAIKENも、日常の手入れは乾いたぞうきんなどでのから拭きを基本としています。",
  },
  {
    t: "掃除機をかける前にヘッドを見る",
    b: "ヘッドの裏やローラーに砂や小石が付いていないかを確かめ、床に強く押しつけずに動かします。",
  },
  {
    t: "玄関マットを使う",
    b: "外から持ち込む砂を減らすため、玄関にマットを敷きます。マットの裏の素材を床に使ってよいかは、施工会社に確認してください。",
  },
  {
    t: "ロボット掃除機は可否を先に確認する",
    b: "DAIKENは、傷や艶落ちの可能性からロボット掃除機をすすめておらず、湿式タイプは使わないよう案内しています。使う場合は施工会社にも確認します。",
  },
];

const wetMistakes = [
  {
    t: "ぞうきんを絞らずに拭く",
    b: "パナソニックは、絞らずに水拭きすると、ひび割れ・反り・膨れなどが生じる場合があるとしています。固く絞って拭き、そのあと必ずから拭きします。",
  },
  {
    t: "床用と確認できない洗剤を使う",
    b: "パナソニックは同社の木質床材について、住居用中性洗剤以外を使わないよう案内しています。洗剤を使ったあとは、ぞうきんでふき取ります。",
  },
  {
    t: "アルコールや漂白剤で部分的に拭く",
    b: "使えるかどうかはコーティングの製品によって異なります。施工会社に確認できるまでは使わないでください。",
  },
  {
    t: "スチームモップを使う",
    b: "パナソニックとDAIKENは、いずれも使わないよう案内しています。DAIKENは理由として、変色・捲れ・膨れのおそれを挙げています。",
  },
  {
    t: "研磨材入りのスポンジやメラミンスポンジでこする",
    b: "研磨して汚れを落とす道具のため、コーティングの表面に使ってよいかを施工会社に確認してから使います。",
  },
  {
    t: "こぼしたものをそのままにする",
    b: "気づいた時点で拭き取り、から拭きで水分を残さないようにします。賃貸住宅では、飲み物をこぼしたままにしてシミが生じた場合、借主の負担になると考えられています（国土交通省のガイドライン）。",
  },
];

const furnitureItems = [
  {
    t: "家具の設置によるへこみ・設置跡",
    b: "貸主の負担とされています。家具の設置は必然的なもので、置いただけで生じるへこみや跡は通常の使用による損耗ととらえるのが妥当と説明されています。",
  },
  {
    t: "日照によるフローリングの色落ち",
    b: "貸主の負担とされています。日照は通常の生活で避けられないものと説明されています。",
  },
  {
    t: "冷蔵庫下のサビ跡",
    b: "拭き掃除で取れる程度なら通常の生活の範囲とされています。サビを放置して床に汚損などの損害を与えた場合は、借主の負担になることがあります。",
  },
  {
    t: "引越作業などで生じたひっかき傷",
    b: "借主の負担になる場合が多いとされています。家具や家電を動かすときは、引きずらずに持ち上げて運びます。",
  },
  {
    t: "雨の吹き込みによる色落ち",
    b: "借主の不注意で雨が吹き込んだことによる色落ちは、借主の負担になる場合が多いとされています。窓を閉め、ぬれたらすぐに拭き取ります。",
  },
  {
    t: "結露や飲みこぼしの放置によるシミ",
    b: "放置してシミなどを発生させた場合は、借主が損害を発生させたことになると考えられています。",
  },
];

const escalation = [
  "気になる箇所の写真を撮り、いつごろから気づいたかをメモに残す",
  "から拭きと、固く絞ったぞうきんでの水拭きで落ちるかを確かめる",
  "落ちなければ、施工した会社に写真とメモを添えて相談する",
  "施工から日が浅い場合は、手直しの申し出に期限がないかを先に確認する",
  "自分で市販品を塗り足す前に、既存の施工と重ねてよいかを確認する",
];

const askItems = [
  "この床で使ってよい掃除道具と、避けたほうがよい道具はどれか",
  "水拭きをしてよいか。よい場合のしぼり方や頻度の考え方",
  "使ってよい洗剤の種類（製品名または表示の見方）",
  "汚れが落ちないときに、こすってよい範囲はどこまでか",
  "家具の保護材を貼ってよいか。避けたほうがよい粘着の種類はあるか",
  "次に相談するときに、どの状態になったら連絡すればよいか",
];

export default function DailyCarePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <Breadcrumb
        items={[
          { label: "床メンテナンスの基礎知識" },
          { label: "施工後の日常の手入れ" },
        ]}
      />

      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-[#1C1917] mb-3">
            フロアコーティングのメンテナンス方法｜施工後の日常の手入れと避けたい掃除
          </h1>
          <p className="text-[#57534E] leading-relaxed mb-3">
            フロアコーティング後の日常のメンテナンスは、<strong>から拭きでほこりを取り、汚れが残るときは固く絞ったぞうきんで水拭きしてから、から拭きで水分を取る</strong>のが基本です。床材メーカーのDAIKENは、水分が床に残ると床と床の隙間から水が入り、表面にシミやヒビ割れが生じることがあると案内しています。
          </p>
          <p className="text-[#57534E] leading-relaxed mb-3">
            避けたい道具として、パナソニックとDAIKENはいずれもスチームモップを使わないよう案内しています。洗剤についてパナソニックは、同社の木質床材では住居用中性洗剤以外を使わないとしています。コーティングの上で使える洗剤やワックスの可否は施工内容によって異なるため、施工会社の指定を優先してください。
          </p>
          <p className="text-[#57534E] leading-relaxed">
            このページでは、から拭きと水拭きの進め方、避けたい掃除、家具や日差しで床につく跡の扱い、施工会社に確認しておく項目を整理します。
          </p>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-lg px-4 py-3 text-sm text-amber-900 mb-8">
          <strong>先に前提:</strong>{" "}
          適切な手入れの方法は、床材の種類と施工した内容によって変わります。床材メーカーの案内は、各社の床材を対象にしたものです。コーティングした床では、施工した会社の指示を優先してください。
        </div>

        {/* H2-1 */}
        <div className="bg-white border border-[#D6D3D1] rounded-xl p-5 mb-6">
          <h2 className="text-lg font-bold text-[#1C1917] mb-3">
            施工後の手入れの基本の順番
          </h2>
          <p className="text-sm text-[#57534E] leading-relaxed mb-3">
            コーティングをした床では、床材ではなく表面の膜に触れて掃除をすることになります。床材メーカーの案内を基本に、次の順番で進めます。
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              {
                t: "1. から拭きをする",
                b: "乾いたぞうきんなどで、ほこりと砂を取り除きます。日常の手入れはここまでが基本です。",
              },
              {
                t: "2. 汚れが残る場合だけ水拭きをする",
                b: "固く絞ったぞうきんで拭き、そのあと必ずから拭きで水分を取ります。",
              },
              {
                t: "3. 落ちない汚れは施工会社に聞く",
                b: "こする力や洗剤を強くする前に、施工した会社に使ってよい道具と洗剤を確認します。",
              },
            ].map((x) => (
              <div key={x.t} className="bg-[#FFFBEB] rounded-lg p-4 border border-[#F0ECE8]">
                <div className="font-bold text-sm text-[#92400E] mb-1">{x.t}</div>
                <p className="text-sm text-[#57534E] leading-relaxed">{x.b}</p>
              </div>
            ))}
          </div>
        </div>

        {/* H2-2 */}
        <div className="bg-white border border-[#D6D3D1] rounded-xl p-5 mb-6">
          <h2 className="text-lg font-bold text-[#1C1917] mb-3">
            掃除機とワイパーの使い方で気をつける点
          </h2>
          <p className="text-sm text-[#57534E] leading-relaxed mb-4">
            日常の掃除は、水や洗剤を使わない方法から始めます。
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {dryTools.map((x) => (
              <div key={x.t} className="flex gap-3">
                <div className="w-2 h-2 bg-[#92400E] rounded-full mt-2 shrink-0"></div>
                <div>
                  <div className="font-bold text-sm text-[#1C1917]">{x.t}</div>
                  <p className="text-sm text-[#57534E] mt-0.5 leading-relaxed">{x.b}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* H2-3 */}
        <div className="bg-[#FFFBEB] border border-[#D6D3D1] rounded-xl p-5 mb-6">
          <h2 className="text-lg font-bold text-[#1C1917] mb-3">
            水拭きと洗剤で避けたいこと
          </h2>
          <p className="text-sm text-[#57534E] leading-relaxed mb-4">
            床材メーカーが避けるよう案内している手入れと、施工会社に確認してから使いたい道具です。
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {wetMistakes.map((x) => (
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
            そもそも水や洗剤を使ってよい床かどうかから確かめたい場合は「
            <Link href="/know/no-wax-floor/" className="text-[#92400E] underline">
              ワックスがけができない・不要な床材の見分け方
            </Link>
            」で床材の確かめ方をまとめています。
          </p>
        </div>

        {/* H2-4 */}
        <div className="bg-white border border-[#D6D3D1] rounded-xl p-5 mb-6">
          <h2 className="text-lg font-bold text-[#1C1917] mb-3">
            家具・日差し・水ぬれで床につく跡の扱い（賃貸の場合）
          </h2>
          <p className="text-sm text-[#57534E] leading-relaxed mb-4">
            賃貸住宅では、床についた跡の補修費用を貸主と借主のどちらが負担するかが、原因によって分かれます。国土交通省の「原状回復をめぐるトラブルとガイドライン」（平成23年8月・再改訂版）が示す床の例は次のとおりです。契約に特約がある場合は扱いが変わることがあるため、契約書もご確認ください。
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {furnitureItems.map((x) => (
              <div key={x.t} className="flex gap-3">
                <div className="w-2 h-2 bg-[#92400E] rounded-full mt-2 shrink-0"></div>
                <div>
                  <div className="font-bold text-sm text-[#1C1917]">{x.t}</div>
                  <p className="text-sm text-[#57534E] mt-0.5 leading-relaxed">{x.b}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* H2-5 */}
        <div className="bg-white border border-[#D6D3D1] rounded-xl p-5 mb-6">
          <h2 className="text-lg font-bold text-[#1C1917] mb-3">
            気になる箇所が出てきたときに踏む順番
          </h2>
          <p className="text-sm text-[#57534E] leading-relaxed mb-3">
            つやや色の変化に気づいたら、自分で市販品を塗る前に、次の順番で施工会社に相談します。
          </p>
          <ol className="space-y-3">
            {escalation.map((t, i) => (
              <li key={t} className="flex items-start gap-3 bg-[#FAFAF9] rounded-lg p-3 border border-[#F0ECE8]">
                <span className="w-6 h-6 bg-[#92400E] text-white text-xs font-bold rounded-full flex items-center justify-center shrink-0">
                  {i + 1}
                </span>
                <span className="text-sm text-[#57534E] leading-relaxed">{t}</span>
              </li>
            ))}
          </ol>
          <p className="text-xs text-[#78716C] mt-3">
            塗り直しの相談に進むかどうかの見きわめは「
            <Link href="/know/recoat-timing/" className="text-[#92400E] underline">
              フローリングワックスの塗り替え時期の目安
            </Link>
            」で扱っています。
          </p>
        </div>

        {/* H2-6 */}
        <div className="bg-[#059669]/5 border border-[#059669]/20 rounded-xl p-5 mb-8">
          <h2 className="text-lg font-bold text-[#059669] mb-3">
            引き渡しのときに施工会社へ聞いておく手入れの条件
          </h2>
          <p className="text-sm text-[#374151] leading-relaxed mb-3">
            使ってよい道具や洗剤は、施工した製品によって異なります。作業が終わって引き渡しを受けるときに、次の項目を口頭ではなくメモや書面で残しておくと、あとから確認できます。
          </p>
          <ul className="space-y-2 text-sm text-[#374151]">
            {askItems.map((t) => (
              <li key={t} className="flex items-start gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-[#059669] mt-0.5 shrink-0" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                {t}
              </li>
            ))}
          </ul>
          <p className="text-xs text-[#4B5563] mt-3">
            保証が付く施工では、指定外の手入れを行ったことが保証の対象外の理由になる場合があります。保証書がある場合は、手入れに関する記載も一緒に読んでおいてください。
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
            href="/service/regular-maintenance/"
            className="flex-1 bg-[#92400E] text-white font-bold py-3 px-6 rounded-full text-center hover:bg-[#78350F] transition-colors"
          >
            定期メンテナンスの内容を見る
          </Link>
          <Link
            href="/ranking/"
            className="flex-1 border-2 border-[#92400E] text-[#92400E] font-bold py-3 px-6 rounded-full text-center hover:bg-[#FFFBEB] transition-colors"
          >
            総合ランキングを見る
          </Link>
        </div>

        <div>
          <h2 className="font-bold text-[#1C1917] mb-4">日常の手入れとあわせて読むページ</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { href: "/know/floor-symptoms/", label: "症状から原因を切り分ける" },
              { href: "/know/wax-types/", label: "ワックスの種類と選び方" },
              { href: "/know/after-work-trouble/", label: "施工後のトラブル対策" },
              { href: "/floor/flooring/", label: "フローリングのガイド" },
              { href: "/know/coating-warranty/", label: "コーティングの保証と点検" },
              { href: "/know/toilet-sanitary-floor/", label: "トイレ・洗面所の床" },
              { href: "/know/steam-mop-floor/", label: "床にスチームモップは使えるか" },
              { href: "/know/robot-cleaner-floor/", label: "ロボット掃除機と床" },
              { href: "/know/floor-scratch-prevention/", label: "床の傷・へこみを防ぐ" },
              { href: "/know/floor-water-damage/", label: "水こぼし・結露から床を守る" },
              { href: "/trouble/floor-stain-removal/", label: "床のシミ・汚れの落とし方" },
              { href: "/know/tatami-care/", label: "和紙畳・樹脂畳のお手入れ" },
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
