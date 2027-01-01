import Link from 'next/link'
import { COST_MARKET_CHECKED, COURSE_ROWS, MONTHLY_ROWS, perSession, yen } from '@/data/costMarket'

// 女性専用ジムの料金比較表（TOP と /ranking/ で共用）。料金は data/costMarket.ts の女性専用ジムの行から組み立てる（手で数字を書かない）。
// joinFee・trial は公式の料金ページ／店舗ページの記載（COST_MARKET_CHECKED に確認）。
const WOMEN_GYMS = [
  { name: 'リボーンマイセルフ', href: '/brands/reborn-myself/', minutes: '30分制', joinFee: '22,000円（初回限定キャンペーンで0円）', trial: '無料体験' },
  { name: 'BARE FITNESS studio', href: '', minutes: '50分', joinFee: '不要', trial: '3,000円' },
  { name: 'UNDEUX SUPERBODY', href: '/brands/undeux/', minutes: '50分', joinFee: '料金ページに記載なし', trial: '体験0円' },
  { name: 'ビーコンセプト', href: '/brands/b-concept/', minutes: '', joinFee: '0円', trial: '無料カウンセリング' },
  { name: 'OUTLINE', href: '/brands/outline/', minutes: '', joinFee: '0円', trial: '無料体験' },
  { name: 'AGLAIA', href: '', minutes: '', joinFee: '33,000円', trial: '5,500円' },
]
const range = (low: number, high?: number) => (high ? `${low.toLocaleString('ja-JP')}〜${yen(high)}` : yen(low))
const womenRows = WOMEN_GYMS.map((g) => {
  const c = COURSE_ROWS.find((r) => r.women && r.name === g.name)
  const m = MONTHLY_ROWS.find((r) => r.women && r.name === g.name)
  const units = [
    ...(m ? [{ label: g.minutes ? `月4回・${g.minutes}` : '月4回', low: perSession(m.low, 4), high: m.high ? perSession(m.high, 4) : undefined }] : []),
    ...(c && c.sessions ? [{ label: `2ヶ月${c.sessions}回`, low: perSession(c.low, c.sessions), high: c.high ? perSession(c.high, c.sessions) : undefined }] : []),
  ]
  return { ...g, c, m, units, min: Math.min(...units.map((u) => u.low)) }
}).sort((a, b) => a.min - b.min)

export function WomenComparison() {
  return (
    <section className="py-10 md:py-14 bg-white border-b border-line" id="comparison">
      <div className="max-w-5xl mx-auto px-4 lg:px-8">
        <h2 className="font-serif text-2xl md:text-[1.75rem] leading-snug text-ink mb-3">女性専用パーソナルジム{womenRows.length}社の料金比較</h2>
        <p className="text-ink-soft text-sm leading-relaxed mb-5">公式サイトに女性専用と記載があり、料金を確認できた{womenRows.length}社です（税込・{COST_MARKET_CHECKED}確認）。1回あたりの料金が安い順に並べており、おすすめの順位ではありません。</p>
        <div className="overflow-x-auto rounded-xl border border-line">
          <table className="w-full border-collapse text-sm bg-white min-w-[680px]">
            <thead>
              <tr className="border-b-2 border-accent/30 text-left text-ink">
                <th className="px-3 py-3 font-semibold">ジム</th>
                <th className="px-3 py-3 font-semibold">1回あたり</th>
                <th className="px-3 py-3 font-semibold">月4回の月額</th>
                <th className="px-3 py-3 font-semibold">2ヶ月コース総額</th>
                <th className="px-3 py-3 font-semibold">入会金</th>
                <th className="px-3 py-3 font-semibold">体験</th>
              </tr>
            </thead>
            <tbody>
              {womenRows.map((r, i) => (
                <tr key={r.name} className={`border-b border-line last:border-0 align-top ${i % 2 === 1 ? 'bg-ivory/60' : 'bg-white'}`}>
                  <th scope="row" className="px-3 py-3 text-left font-medium text-ink min-w-[7.5rem]">{r.href ? <Link href={r.href} className="text-accent underline underline-offset-2">{r.name}</Link> : r.name}</th>
                  <td className="px-3 py-3 text-ink">{r.units.map((u) => (<span key={u.label} className="block"><strong>{range(u.low, u.high)}</strong><span className="block text-xs text-ink-faint">{u.label}</span></span>))}</td>
                  <td className="px-3 py-3 text-ink-soft">{r.m ? range(r.m.low, r.m.high) : '—'}</td>
                  <td className="px-3 py-3 text-ink-soft">{r.c ? `${range(r.c.low, r.c.high)}（${r.c.sessions}回）` : '—'}</td>
                  <td className="px-3 py-3 text-ink-soft">{r.joinFee}</td>
                  <td className="px-3 py-3 text-ink-soft">{r.trial}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-ink-faint text-xs mt-3 leading-relaxed">1回あたりは公式料金を回数で割った当サイトの計算です。店舗やプランで料金に差があるジムは幅で示しています。OUTLINEの184,800円（フルサポート）は、終了後に月2回以上・最低3ヶ月の継続が必要です。BARE FITNESS studioは2027年1月分からの料金です。「—」は当サイトの料金調査に該当プランがない項目です。各プランの内訳と出典、男女共用のジムを含む比較は<Link href="/cost/" className="text-accent underline underline-offset-2">料金相場ガイド</Link>に掲載しています。</p>
      </div>
    </section>
  )
}
