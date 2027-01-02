import Link from "next/link";

const CHECKED = "2027年1月2日";

const compareRows = [
  ["対象", "ワックスの膜の表面の汚れ", "塗り重ねたワックスの膜"],
  ["使う薬剤", "表面洗浄用洗剤", "ワックスの剥離剤"],
  ["床磨き機のパッド", "赤", "黒または茶"],
  ["水拭き", "2回以上", "中和のための水洗いの後、3回以上"],
  ["ワックスの塗布", "原則1回", "特記がなければ3回"],
];

const floorRows = [
  ["弾性床（ビニル床タイル・ビニル床シート・ゴム床タイル・コルク床タイルなど）", "剥離洗浄の項目がある", "3年ごと"],
  ["硬質床（陶磁器質タイル・石など）", "床保護剤が塗布されている場合に、剥離洗浄の項目がある", "特記による（契約ごとに決める）"],
  ["木製床（ウレタン樹脂ワニス塗りのフローリング）", "剥離洗浄の項目はなく、木製床専用の洗剤による表面洗浄と床保護剤の塗布だけ", "定めなし"],
];

const costRows = [
  ["玄関ホール", "0.079人", "0.160人", "0.174人"],
  ["事務室・会議室", "0.064人", "0.127人", "0.139人"],
  ["廊下・エレベーターホール", "0.069人", "0.138人", "0.150人"],
  ["階段", "0.186人", "0.373人", "0.404人"],
];

const sources = [
  { label: "国土交通省「建築保全業務共通仕様書 令和5年版」第4編 清掃（PDF）", href: "https://www.mlit.go.jp/gobuild/content/001707660.pdf" },
  { label: "国土交通省「建築保全業務積算要領 令和5年版」（PDF）", href: "https://www.mlit.go.jp/gobuild/content/001707670.pdf" },
  { label: "リンレイ「「はくり剤・洗剤」のよくある質問」", href: "https://www.rinrei.co.jp/home_care/question/page02.html" },
  { label: "リンレイ「ワックス製品について」のよくある質問", href: "https://www.rinrei.co.jp/home_care/question/" },
  { label: "厚生労働省「ビルメンテナンス業におけるポリッシャーでの床洗浄作業 化学物質管理マニュアル」（PDF）", href: "https://www.mhlw.go.jp/content/11300000/01-1a-1_polisher.pdf" },
];

function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto mb-3">
      <table className="w-full text-sm">
        <thead className="bg-[#FFFBEB] border-b border-[#D6D3D1]">
          <tr>
            {head.map((h) => (
              <th key={h} className="text-left px-3 py-2 font-bold text-[#1C1917]">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]} className="border-b border-[#F0ECE8]">
              {r.map((c, j) => (
                <td key={j} className={`px-3 py-2 align-top ${j === 0 ? "font-medium text-[#1C1917]" : "text-[#57534E]"}`}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const box = "bg-white border border-[#D6D3D1] rounded-xl p-5 mb-6";
const h2 = "text-lg font-bold text-[#1C1917] mb-3";
const p = "text-sm text-[#57534E] leading-relaxed mb-3";

export default function StrippingWashDetail() {
  return (
    <>
      <section className={box}>
        <h2 className={h2}>剥離洗浄と表面洗浄の違い</h2>
        <Table head={["項目", "表面洗浄", "剥離洗浄"]} rows={compareRows} />
        <p className="text-xs text-[#78716C]">国土交通省「建築保全業務共通仕様書 令和5年版」の弾性床の作業内容を、当サイトが表にしたものです。</p>
      </section>

      <section className={box}>
        <h2 className={h2}>床の種類ごとの剥離洗浄の扱いと周期</h2>
        <Table head={["床", "仕様書の扱い", "剥離洗浄の周期"]} rows={floorRows} />
        <p className={p}>周期は、国の施設の清掃を委託するときの標準です。同じ仕様書で、弾性床の表面洗浄は、玄関ホール・事務室・廊下などで1か月ごと、会議室で2か月ごととされています。</p>
        <p className={p}>
          リンレイは、剥離剤は化学床に使う強力なもので、木製のフローリングに使うと床の表面の塗装を傷め、変色や反り、膨れの原因になるとしています。樹脂塗装のフローリングに塗った樹脂ワックスは、「オール床クリーナー」か「ワックスはがし上手」の原液ではがすよう案内しています。フローリングの剥離を業者に頼むときは、使う薬剤の名前と、床材に使えるかどうかを契約の前に確認してください。
        </p>
        <p className="text-xs text-[#78716C]">
          薬剤ごとの使えない床は<Link href="/know/wax-remover/" className="underline">ワックス剥離剤の種類と使い方</Link>、Pタイルや長尺シートの周期は<Link href="/floor/chemical-floor/" className="underline">化学床のワックスと剥離洗浄</Link>で説明しています。
        </p>
      </section>

      <section className={box}>
        <h2 className={h2}>剥離清掃を業者に頼むときの単価</h2>
        <p className={p}>
          国土交通省の「建築保全業務積算要領」は、表面洗浄には100㎡あたりの作業の手間（歩掛り）を定めていますが、<strong>剥離洗浄の歩掛りは「見積りによる」としています</strong>。国の積算でも一律の手間は決められていないため、業者ごとの見積書で比べます。
        </p>
        <Table head={["表面洗浄（100㎡・1回）", "清掃員A", "清掃員B", "清掃員C"]} rows={costRows} />
        <p className="text-xs text-[#78716C] mb-3">弾性床の表面洗浄の歩掛りです。剥離洗浄は、どの場所も「見積りによる」とされています。</p>
        <p className={p}>見積書では、剥離する面積、水拭きの回数、ワックスを塗る回数、家具の移動の扱いを確認します。国土交通省の仕様書では、椅子などの簡単に動かせるもの以外の家具の移動は、原則として清掃とは別の扱いです。</p>
        <p className="text-xs text-[#78716C]">
          剥離の料金を公式サイトに掲載している会社の例は<Link href="/know/wax-price-official/" className="underline">床ワックスがけの料金を公式料金表で比べる</Link>に掲載しています。
        </p>
      </section>
    </>
  );
}

export function StrippingWashSources() {
  return (
    <div className="bg-white border border-[#D6D3D1] rounded-xl p-5 mt-8">
      <h2 className="font-bold text-[#1C1917] mb-3">出典・確認先</h2>
      <ul className="space-y-1.5 text-xs text-[#57534E]">
        {sources.map((s) => (
          <li key={s.href}>
            <a href={s.href} target="_blank" rel="noopener noreferrer" className="underline hover:text-[#92400E]">{s.label}</a>
            （{CHECKED}確認）
          </li>
        ))}
      </ul>
    </div>
  );
}
