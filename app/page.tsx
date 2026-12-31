import Link from 'next/link'
import Image from 'next/image'
import { Navigation } from '@/components/Navigation'
import { SiteFooter } from '@/components/SiteFooter'
import { FAQSchema } from '@/components/FAQSchema'
import ScrollReveal from '@/components/ScrollReveal'
import { pageUrlMeta } from '@/lib/seo'
import type { Metadata } from 'next'
import { AREA_COUNT, BRAND_COUNT } from '@/lib/site'
import { COST_MARKET_CHECKED, COURSE_ROWS, MONTHLY_ROWS, MARKET, median, perSession, yen } from '@/data/costMarket'

export const metadata: Metadata = {
  ...pageUrlMeta('/'),
}

const strengths = [
  {
    title: '女性専用のプライベート空間',
    desc: '完全個室や女性専用フロアで、人目を気にせずトレーニングに集中できます。清潔感のある空間で、はじめての方も安心です。',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M10 20 L24 9 L38 20 V39 H10 Z" />
        <path d="M19 39 V28 h10 v11" />
      </svg>
    ),
  },
  {
    title: '女性トレーナーが多数在籍',
    desc: '体型や産後のデリケートな悩みも、同じ目線で相談できます。マンツーマンで一人ひとりに寄り添い、丁寧に伴走します。',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="24" cy="16" r="7" />
        <path d="M11 39 c0-8 6-13 13-13 s13 5 13 13" />
      </svg>
    ),
  },
  {
    title: '目的別の専用プログラム',
    desc: '下半身痩せ・産後ダイエット・ブライダルなど、なりたい姿から逆算して設計されたプログラムです。無理のない食事サポートまで含めて取り組めます。',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="24" cy="24" r="14" />
        <circle cx="24" cy="24" r="6" />
        <path d="M24 10 V4 M24 44 V38 M10 24 H4 M44 24 H38" />
      </svg>
    ),
  },
]

const areas = [
  { name: '渋谷', slug: 'shibuya', desc: '駅近多数' },
  { name: '新宿', slug: 'shinjuku', desc: '選択肢豊富' },
  { name: '池袋', slug: 'ikebukuro', desc: 'コスパ充実' },
  { name: '銀座', slug: 'ginza', desc: '高級感あり' },
  { name: '六本木', slug: 'roppongi', desc: '駅近好立地' },
  { name: '恵比寿', slug: 'ebisu', desc: 'おしゃれ街' },
  { name: '自由が丘', slug: 'jiyugaoka', desc: '子連れ充実' },
  { name: '表参道', slug: 'omotesando', desc: '美容特化' },
  { name: '吉祥寺', slug: 'kichijoji', desc: '住みたい街' },
  { name: '二子玉川', slug: 'futakotamagawa', desc: 'ママに人気' },
  { name: '立川', slug: 'tachikawa', desc: '多摩の中心' },
  { name: '町田', slug: 'machida', desc: '相場安め' },
  { name: '横浜', slug: 'yokohama', desc: '神奈川No.1' },
  { name: '川崎', slug: 'kawasaki', desc: '通勤途中に' },
  { name: '藤沢', slug: 'fujisawa', desc: '湘南エリア' },
  { name: '大宮', slug: 'omiya', desc: '埼玉の中心' },
  { name: '大阪', slug: 'osaka', desc: '梅田・心斎橋' },
  { name: '名古屋', slug: 'nagoya', desc: '名駅・栄' },
  { name: '福岡', slug: 'fukuoka', desc: '天神・博多' },
  { name: '札幌', slug: 'sapporo', desc: '大通・すすきの' },
]

const faqs = [
  { question: '女性専用パーソナルジムとは何ですか？', answer: '女性専用パーソナルジムは、女性のみが利用できるパーソナルトレーニングジムです。女性トレーナーのみが在籍している場合も多く、女性特有の悩み（下半身太り、産後ダイエット、ブライダルダイエットなど）に特化したプログラムを提供しています。完全個室で人目を気にせずトレーニングに集中できます。' },
  { question: 'パーソナルジムの料金相場はどのくらいですか？', answer: `掲載ジムの公式料金（税込・${COST_MARKET_CHECKED}確認）では、女性専用と公式にある${MARKET.womenCount}社の2ヶ月コース（16〜18回）は${yen(MARKET.womenMin)}〜${yen(MARKET.womenMax)}、月4回の月額制は男女共用を含む${MARKET.monthlyCount}社で${yen(MARKET.monthlyMin)}〜${yen(MARKET.monthlyMax)}です。入会金は主な掲載ブランドの公式で0円〜55,000円です（OUTLINE・BEYONDは0円、リボーンマイセルフは22,000円、かたぎり塾は確認した7店とも税込55,000円で当日入会の割引あり。2026年11月7日確認）。体験トレーニングは無料〜5,500円です。` },
  { question: '初心者でも大丈夫ですか？', answer: 'はい、大丈夫です。パーソナルジムは一人ひとりのレベルに合わせてトレーニングメニューを組むため、運動が苦手な方や初心者の方こそおすすめです。トレーナーがマンツーマンで丁寧に指導してくれるので安心です。' },
  { question: '食事制限は厳しいですか？', answer: 'ジムによって異なります。ビーコンセプトは医師監修の食事指導、UNDEUX SUPERBODYは栄養士による食事管理があり、コミットプランでは初月に宅配食30食が無料です。無理な食事制限ではなく、栄養バランスの取れた食生活を指導するジムがほとんどです。' },
  { question: '子連れでも通えるジムはありますか？', answer: 'はい、あります。ビーコンセプトは託児所費用を最大1,000円/回まで補助しています。OUTLINEは公式で「お子さま連れOK」としており、よくある質問では「ベビーサークルなどを準備」と案内しています（2026年11月12日に公式で確認）。' },
  { question: 'リバウンドを防ぐにはどうすればよいですか？', answer: 'OUTLINEは卒業後の「生涯サポート」を無料で案内しており、コース修了後もLINEで相談できます（2026年11月12日に公式で確認）。多くのジムでは卒業後のリバウンド防止プログラムや、食事管理のフォローアップが含まれています。' },
  { question: '体験レッスンでは何をしますか？', answer: 'カウンセリング（目標・悩みのヒアリング）→ 体組成測定 → 実際のトレーニング体験 → 今後のプラン提案、という流れが一般的です。所要時間は60〜90分程度です。無料カウンセリングのみのジムもあります。' },
  { question: 'ウェアやシューズは必要ですか？', answer: 'ほとんどの女性専用パーソナルジムでは、ウェア・タオル・シューズなどのレンタルが無料です。手ぶらで通えるジムがほとんどなので、仕事帰りにも気軽に立ち寄れます。' },
  { question: '産後ダイエットにも対応していますか？', answer: 'はい。ビーコンセプト、UNDEUX SUPERBODYなど多くの女性専用ジムが産後ダイエットコースを用意しています。産後の体の回復に配慮したプログラムで、骨盤矯正や体型戻しをサポートします。' },
]

// TOP 冒頭の答え（2026-11-13）。料金は /cost/ と同じ data/costMarket.ts から計算（手で数字を書かない）。
// 役割分担：TOP＝入口と答え（相場・選び方の要点）、/ranking/＝比較一覧、/cost/＝相場の詳細
function TopAnswer() {
  const courseLows = COURSE_ROWS.map((r) => r.low)
  const courseAll = COURSE_ROWS.map((r) => r.high ?? r.low)
  const courseWomen = COURSE_ROWS.filter((r) => r.women)
  const monthlyLows = MONTHLY_ROWS.map((r) => r.low)
  return (
    <section className="py-14 md:py-16 bg-white border-b border-line" id="answer">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <h2 className="font-serif text-2xl md:text-[1.75rem] leading-snug text-ink mb-6">女性向けパーソナルジムの料金相場と選び方の要点</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-ivory border border-line rounded-2xl p-6">
            <p className="text-xs font-semibold tracking-widest text-accent mb-3">料金相場（公式料金から計算）</p>
            <ul className="space-y-2 text-sm text-ink leading-relaxed">
              <li>■ 2ヶ月コース：<strong>{yen(Math.min(...courseLows))}〜{yen(Math.max(...courseAll))}、中央値 {yen(median(courseLows))}</strong>（{COURSE_ROWS.length}社・入会金別）</li>
              <li>■ 女性専用と公式にある{courseWomen.length}社の2ヶ月コース：<strong>{yen(Math.min(...courseWomen.map((r) => r.low)))}〜{yen(Math.max(...courseWomen.map((r) => r.high ?? r.low)))}</strong></li>
              <li>■ 月4回の月額制：<strong>{yen(Math.min(...monthlyLows))}〜{yen(Math.max(...monthlyLows))}、中央値 {yen(median(monthlyLows))}</strong>（{MONTHLY_ROWS.length}社）</li>
            </ul>
            <p className="text-ink-faint text-xs mt-3 leading-relaxed">当サイト掲載ジムのうち、{COST_MARKET_CHECKED}に公式サイトで料金を確認できた社の下限（税込）で計算した幅と中央値です。各社の内訳は<Link href="/cost/" className="text-accent underline underline-offset-2">料金相場ガイド</Link>に掲載しています。</p>
          </div>
          <div className="bg-ivory border border-line rounded-2xl p-6">
            <p className="text-xs font-semibold tracking-widest text-accent mb-3">選び方の要点</p>
            <ol className="space-y-2 text-sm text-ink leading-relaxed list-decimal pl-5">
              <li><strong>女性専用か</strong>を公式の記載で確かめる（男女利用可のジムもあります）</li>
              <li><strong>入会金を含めた総額</strong>で比べる（2ヶ月コースか月額制か）</li>
              <li><strong>体験・カウンセリングの料金</strong>と当日入会の条件を確認する</li>
              <li><strong>駅からの距離・営業時間</strong>など、通い続けられる条件で選ぶ</li>
            </ol>
            <p className="text-ink-faint text-xs mt-3 leading-relaxed">詳しくは<Link href="/guide/" className="text-accent underline underline-offset-2">選び方ガイド</Link>をご覧ください。</p>
          </div>
        </div>
        <div className="mt-6 flex flex-col sm:flex-row gap-3 text-sm">
          <Link href="/ranking/" className="flex-1 block border border-accent/40 rounded-xl px-5 py-4 text-ink hover:border-accent transition"><strong className="text-accent">ジムを比べたい方</strong>：女性専用パーソナルジムの比較一覧（おすすめランキング）へ →</Link>
          <Link href="/areas/" className="flex-1 block border border-accent/40 rounded-xl px-5 py-4 text-ink hover:border-accent transition"><strong className="text-accent">近くで探したい方</strong>：全国{AREA_COUNT}エリアの店舗・料金へ →</Link>
        </div>
      </div>
    </section>
  )
}

// TOP の比較表（2026-12-31）。料金は data/costMarket.ts の女性専用ジムの行から組み立てる（手で数字を書かない）。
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

function WomenComparison() {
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

function SectionHeading({ en, title, lead }: { en: string; title: string; lead?: string }) {
  return (
    <div className="text-center max-w-2xl mx-auto mb-12 fade-up">
      <p className="eyebrow mb-4">{en}</p>
      <h2 className="font-serif text-2xl md:text-[2rem] leading-snug text-ink">{title}</h2>
      {lead && <p className="text-ink-soft text-sm md:text-[0.95rem] leading-relaxed mt-4">{lead}</p>}
    </div>
  )
}

export default function Home() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <main>
        {/* Hero（画像を背景に敷き、その上にテキストを重ねるフルブリード構成） */}
        <section className="relative overflow-hidden flex items-center md:min-h-[560px]">
          {/* 背景画像 */}
          <Image
            src="/images/hero-trainer.webp"
            alt="女性トレーナーが笑顔で女性トレーニーを指導している様子"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[70%_center] -z-20"
          />
          {/* 清潔感を保つ白の透明グラデーション（やや薄め・暗い被せなし・文字の可読性は確保） */}
          <div className="absolute inset-0 -z-10 bg-white/25 md:hidden" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-white via-white/35 to-white/25 md:bg-gradient-to-r md:from-white md:via-white/55 md:to-transparent" />
          <div className="relative max-w-6xl mx-auto px-6 lg:px-8 w-full pt-24 pb-10 md:py-24">
            <div className="max-w-xl fade-up">
              <p className="eyebrow mb-5">Women&rsquo;s Personal Gym Guide</p>
              <h1 className="font-serif text-[2.1rem] sm:text-4xl md:text-[3rem] leading-[1.3] sm:leading-[1.3] md:leading-[1.3] text-ink mb-6">
                女性専用パーソナルジムを<br />
                <span className="text-accent">エリアと料金</span>から探す
              </h1>
              <p className="text-ink-soft text-[0.95rem] md:text-base leading-loose mb-9 max-w-lg">
                女性専用のジムを中心に、女性が利用できるパーソナルジムを掲載する比較サイトです。<strong>全国{AREA_COUNT}エリア</strong>から通える店舗を探せるほか、主要{BRAND_COUNT}ブランドの<strong>料金・入会金・体験の有無</strong>を独自調査でまとめました。
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/ranking/" className="btn-primary text-sm md:text-base !px-9 !py-4 text-center">
                  おすすめランキングを見る
                </Link>
                <a href="#comparison" className="btn-secondary text-sm md:text-base !px-9 !py-4 text-center">
                  料金の比較表を見る
                </a>
              </div>
              <div className="flex items-center gap-7 mt-10 text-ink-soft">
                <div>
                  <span className="font-display text-3xl text-accent leading-none">{AREA_COUNT}</span>
                  <span className="text-xs ml-1.5">エリア対応</span>
                </div>
                <span className="w-px h-8 bg-line" />
                <div>
                  <span className="font-display text-3xl text-accent leading-none">546</span>
                  <span className="text-xs ml-1.5">ジムを独自調査</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <WomenComparison />

        <TopAnswer />

        {/* Strengths */}
        <section className="py-20 md:py-24 bg-ivory">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <SectionHeading
              en="Why Choose Us"
              title="女性が安心して続けられる理由"
              lead="清潔感のある環境と、女性に配慮した設計が特長です。はじめての方も安心して始められます。"
            />
            <div className="grid md:grid-cols-3 gap-8 md:gap-6">
              {strengths.map((s, i) => (
                <div key={i} className="fade-up text-center md:px-6">
                  <div className="w-14 h-14 mx-auto mb-6 text-accent">{s.icon}</div>
                  <h3 className="font-serif text-lg text-ink mb-3">{s.title}</h3>
                  <p className="text-ink-soft text-sm leading-loose">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Areas */}
        <section className="py-20 md:py-24 bg-ivory" id="areas">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <SectionHeading en="Area" title="エリアから探す" lead={`全国${AREA_COUNT}エリアの女性専用パーソナルジム情報をまとめています。主要エリアは以下のとおりです。`} />
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 md:gap-4 fade-up">
              {areas.map((area) => (
                <Link
                  key={area.slug}
                  href={`/areas/${area.slug}/`}
                  className="group block bg-white border border-line rounded-xl px-4 py-5 text-center transition card-hover hover:border-accent/50"
                >
                  <span className="text-base font-medium text-ink block mb-1 group-hover:text-accent transition-colors">{area.name}</span>
                  <span className="text-ink-faint text-xs">{area.desc}</span>
                </Link>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-2 text-sm fade-up">
              <span className="text-ink-faint text-xs self-center mr-1">注目:</span>
              <Link href="/areas/naha/" className="px-3 py-1.5 bg-white border border-accent/40 rounded-full text-ink hover:border-accent transition">那覇</Link>
              <Link href="/areas/toyama/" className="px-3 py-1.5 bg-white border border-accent/40 rounded-full text-ink hover:border-accent transition">富山</Link>
              <Link href="/areas/sangenjaya/" className="px-3 py-1.5 bg-white border border-accent/40 rounded-full text-ink hover:border-accent transition">三軒茶屋</Link>
              <Link href="/areas/wakayama/" className="px-3 py-1.5 bg-white border border-accent/40 rounded-full text-ink hover:border-accent transition">和歌山</Link>
              <Link href="/areas/nagano/" className="px-3 py-1.5 bg-white border border-accent/40 rounded-full text-ink hover:border-accent transition">長野</Link>
              <Link href="/cost/" className="px-3 py-1.5 bg-accent text-white rounded-full hover:opacity-90 transition">料金相場ガイド</Link>
            </div>
            <div className="text-center mt-6">
              <Link href="/areas/" className="btn-outline text-sm inline-block">全国{AREA_COUNT}エリアをすべて見る →</Link>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="py-20 md:py-24 bg-white">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <SectionHeading en="Contents" title="ジム選びに役立つ情報" lead="はじめてでも迷わないためのガイドをご用意しています。" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { href: '/ranking/', n: '01', title: 'ランキングTOP8', desc: '女性専用パーソナルジムの人気ランキングです。料金・口コミ・特徴を比較しています。' },
                { href: '/cost/', n: '02', title: '料金相場ガイド', desc: '2ヶ月コース・月額制・都度払いの料金を、わかりやすく解説します。' },
                { href: '/guide/', n: '03', title: '選び方ガイド', desc: '失敗しないパーソナルジムの選び方を、5つのポイントで解説します。' },
              ].map((c) => (
                <Link key={c.href} href={c.href} className="group fade-up block bg-ivory border border-line rounded-2xl p-8 transition card-hover hover:border-accent/40">
                  <span className="font-display text-4xl text-accent/70 leading-none block mb-5">{c.n}</span>
                  <h3 className="font-serif text-lg text-ink mb-2.5 group-hover:text-accent transition-colors">{c.title}</h3>
                  <p className="text-ink-soft text-sm leading-loose">{c.desc}</p>
                  <span className="inline-flex items-center gap-1.5 text-accent text-xs mt-5 tracking-wide">
                    詳しく見る
                    <svg className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" /></svg>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 目的・お悩みから探す（コラム導線） */}
        <section className="py-20 md:py-24 bg-white">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <SectionHeading en="Columns" title="目的・お悩みから探す" lead="女性トレーナー・完全個室・料金・目的別に、選び方をていねいに解説しています。" />
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 fade-up">
              {[
                { href: '/articles/josei-trainer/', label: '女性トレーナーで選ぶ' },
                { href: '/articles/private-kanshitsu/', label: '完全個室・プライベート' },
                { href: '/articles/ryokin-osaeru/', label: '料金を抑えるコツ' },
                { href: '/articles/joseisenyo-vs-kyoyo/', label: '女性専用 vs 男女共用' },
                { href: '/articles/shippai/', label: '失敗しない注意点' },
                { href: '/articles/josei-gym-data/', label: '独自調査（546ジム）' },
                { href: '/articles/diet/', label: 'ダイエット目的で選ぶ' },
                { href: '/articles/bodymake/', label: 'ボディメイクで選ぶ' },
                { href: '/brands/b-concept/', label: 'ビーコンセプトの口コミ・評判' },
                { href: '/articles/', label: '記事をすべて見る →' },
              ].map((c) => (
                <Link
                  key={c.href}
                  href={c.href}
                  className="block bg-ivory border border-line rounded-xl px-4 py-4 text-center text-sm text-ink-soft transition card-hover hover:border-accent/50 hover:text-accent"
                >
                  {c.label}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 md:py-24 bg-ivory" id="faq">
          <div className="max-w-3xl mx-auto px-6 lg:px-8">
            <SectionHeading en="FAQ" title="よくある質問" lead="パーソナルジム選びの疑問に、ていねいにお答えします。" />
            <div className="space-y-3">
              {faqs.slice(0, 5).map((faq, index) => (
                <details key={index} className="group fade-up bg-white border border-line rounded-xl overflow-hidden">
                  <summary className="flex items-center justify-between gap-4 p-5 cursor-pointer">
                    <h3 className="font-medium text-ink text-sm md:text-[0.95rem]">{faq.question}</h3>
                    <svg className="w-4 h-4 text-accent group-open:rotate-180 transition-transform flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
                  </summary>
                  <div className="px-5 pb-5 text-ink-soft leading-loose text-sm">{faq.answer}</div>
                </details>
              ))}
            </div>
            <div className="text-center mt-10 fade-up">
              <Link href="/faq/" className="inline-flex items-center gap-1.5 text-accent hover:text-accent-dark font-medium text-sm tracking-wide">
                すべての質問を見る
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" /></svg>
              </Link>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 md:py-24 bg-white">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <div className="fade-up grid md:grid-cols-2 rounded-[1.6rem] overflow-hidden border border-line shadow-[0_30px_60px_-36px_rgba(38,34,30,0.3)]">
              <div className="bg-accent-tint px-8 py-12 md:px-12 md:py-16 flex flex-col justify-center">
                <p className="eyebrow mb-4">Start Today</p>
                <h2 className="font-serif text-2xl md:text-[1.85rem] leading-snug text-ink mb-5">
                  まずは無料カウンセリングをご利用ください。
                </h2>
                <p className="text-ink-soft text-sm leading-loose mb-8">
                  まずは気になるジムの体験をご利用ください。複数のジムを比較することで、ご自身に合ったジムを選びやすくなります。
                </p>
                <div>
                  <Link href="/ranking/" className="btn-primary text-sm md:text-base !px-9 !py-4 inline-block">
                    おすすめランキングを見る
                  </Link>
                </div>
              </div>
              <div className="relative min-h-[260px] md:min-h-0">
                <Image
                  src="/images/cta-woman.webp"
                  alt="明るく清潔感のあるスタジオに立つ女性"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <ScrollReveal />
    </>
  )
}
