import Link from 'next/link'
import { Navigation } from '@/components/Navigation'
import { SiteFooter } from '@/components/SiteFooter'
import { IntentGuideLinks } from '@/components/IntentGuideLinks'
import { GymCard } from '@/components/GymCard'
import { PriceComparisonTable } from '@/components/PriceComparisonTable'
import { FAQSchema } from '@/components/FAQSchema'
import { RelatedAreas } from '@/components/RelatedAreas'
import { AreaContext } from '@/components/AreaContext'
import { WhyWomenOnly } from '@/components/WhyWomenOnly'
import { pageUrlMeta } from '@/lib/seo'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  ...pageUrlMeta('/areas/sakae/'),
  title: '栄の女性向けパーソナルジムおすすめ2選｜料金比較',
  description: '栄の女性向けパーソナルジム2選を比較しています。UNDEUX SUPERBODY 栄スタジオ・かたぎり塾 栄店の料金・体験・住所・営業時間を2026年12月24日に各公式サイトで確認して掲載しています。',
  keywords: '女性専用パーソナルジム,栄,愛知,おすすめ,料金,比較,ダイエット,ボディメイク',
}

const gyms = [
  {
    name: 'UNDEUX SUPERBODY 栄スタジオ',
    officialUrl: 'https://www.diet-undeux.jp/studio/sakae/',
    price: 'スタンダードプラン（ALL会員）月2回 20,500円／月4回 33,400円／月8回 66,800円（税込）',
    trial: '無料体験あり（0円・約60分）',
    features: ['女性専用', 'マシンピラティス対応', '手ぶらOK', '食事相談無料', '女性トレーナー在籍'],
    description: '女性専用のパーソナルジムです。月額制の「スタンダードプラン」と、宅配食・栄養士サポートが付く「コミットプラン」があります。パーソナルトレーニングのほか、マシンピラティスも受けられます。',
    access: '矢場町駅徒歩3分・栄駅徒歩5分',
    address: '愛知県名古屋市中区栄4丁目16-27 富士サカエビル3階',
    popularPlan: { name: 'スタンダードプラン', description: '月額制のマンツーマントレーニングです。', price: 'ALL会員（8〜22時）月2回20,500円／月4回33,400円／月8回66,800円、DAY会員（平日9〜18時）月4回29,100円／月8回58,200円（税込）' },
    options: ['コミットプラン月6回79,200円（税込・宅配食30食付き、宅配食の送料は別途）', 'シューズ・ウェア・タオル無料レンタル', '継続割あり', '駐車サービスあり（三井のリパーク第一栄）'],
    userProfile: { ageRange: '公式サイトでご確認ください', genderRatio: '女性100%（女性専用）', purpose: ['ダイエット', 'ボディメイク', 'ピラティス'] },
    basicInfo: { hours: '8:00〜22:00（平日を中心に9:00開店の場合あり）', closed: '不定休', facilities: ['パウダールーム', 'レンタルウェア・シューズ', 'ウォーターサーバー'] },
  },
  {
    name: 'かたぎり塾 栄店',
    officialUrl: 'https://katagirijuku.jp/gyms/yaba-cho/',
    price: '月4回 30,800円／月8回 59,400円（税込・1回60分）',
    trial: '体験トレーニング0円（体験当日の入会で入会金55,000円が0円）',
    features: ['月額制', '完全個室', 'AI食事指導', '手ぶらOK', '子連れOK'],
    description: '月額制の完全個室マンツーマンジムです。公式アプリのAI食事指導を無料で利用できます。女性専用ではなく、男女とも利用できます。店舗の隣にある駐車場の60分の料金は店舗が負担します。',
    access: '名古屋市営地下鉄名城線「矢場町駅」徒歩1分',
    address: '愛知県名古屋市中区栄5-14-4 吉野ビル2F',
    options: ['無期限チケット 1回8,800円（税込）', 'ペアプラン月4回 2人合計46,200円／月8回 2人合計79,200円（税込）', '入会金55,000円→体験当日の入会で0円', 'お子様連れOK（お子様用のパーソナルスペースあり）'],
    userProfile: { ageRange: '公式サイトでご確認ください', genderRatio: '男女共用', purpose: ['ダイエット', 'ボディメイク'] },
    basicInfo: { hours: '平日10:00〜22:00／土日9:00〜20:00', closed: '月・木・金', facilities: ['完全個室', 'ウォーターサーバー', 'レンタルウェア・シューズ'] },
  },
]

const faqs = [
  { question: '栄で女性専用のパーソナルジムはどこですか？', answer: '公式サイトで女性専用と確認できたのは、UNDEUX SUPERBODY 栄スタジオです。かたぎり塾 栄店は男女とも利用できる完全個室のジムです（2026年12月24日 各公式サイトで確認）。' },
  { question: '栄のパーソナルジムの料金の目安はいくらですか？', answer: '公式サイト掲載の料金では、UNDEUX SUPERBODY 栄スタジオは月2回 20,500円・月4回 33,400円・月8回 66,800円です（ALL会員・税込）。平日9〜18時のDAY会員は月4回 29,100円・月8回 58,200円です。かたぎり塾 栄店は月4回 30,800円・月8回 59,400円です（税込）。キャンペーン等で変動するため最新は各公式サイトでご確認ください。' },
  { question: '栄駅から近いジムはどこですか？', answer: '公式サイトの表記では、UNDEUX SUPERBODY 栄スタジオが栄駅から徒歩5分・矢場町駅から徒歩3分です。かたぎり塾 栄店は名城線の矢場町駅から徒歩1分です。' },
  { question: '体験やカウンセリングは無料で受けられますか？', answer: '2店とも体験は無料です。UNDEUX SUPERBODY 栄スタジオは体験トレーニング約60分が0円（初めての方に限ります）、カウンセリング約30分も無料です。かたぎり塾 栄店は体験トレーニングが0円で、体験当日に入会すると入会金55,000円が0円になります（2026年12月24日 各公式サイトで確認）。' },
  { question: '子連れで通えるジムはありますか？', answer: 'かたぎり塾 栄店は、乳幼児を連れての利用ができ、お子様用のパーソナルスペースを用意すると案内しています。条件は公式サイトでご確認ください。' },
  { question: '早朝や夜に通えるジムはありますか？', answer: '公式サイトの営業時間は、UNDEUX SUPERBODY 栄スタジオが8:00〜22:00（不定休・平日を中心に9:00開店の場合あり）、かたぎり塾 栄店が平日10:00〜22:00・土日9:00〜20:00（月・木・金定休）です。' },
  { question: '初心者でも大丈夫ですか？', answer: 'はい。パーソナルジムはマンツーマン指導が基本のため、運動経験がなくても一人ひとりのレベルに合わせてメニューを組んでもらえます。不安な場合は体験時に運動歴を伝えてご相談ください。' },
]

export default function SakaePage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <main data-reveal className="pt-16 bg-white">
        <section className="bg-gradient-to-br from-ivory via-ivory to-sand py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-accent text-xs mb-2">更新日 2026年12月24日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-brand-text mb-4">
              栄の女性向けパーソナルジム<br className="hidden md:block" />おすすめ{gyms.length}選・料金比較
            </h1>
          </div>
        </section>

        <section className="bg-white py-3 border-b border-line">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <nav className="text-sm text-brand-light">
              <Link href="/" className="hover:text-accent transition">ホーム</Link>{' > '}
              <span className="text-brand-muted">栄</span>
            </nav>
          </div>
        </section>

        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-brand-muted leading-relaxed mb-6">本ページはG-PersonalGym編集部が作成しています。</p>
            <p className="text-brand-muted leading-relaxed mb-6">「栄で女性が通いやすいパーソナルジムを探している」「駅近で通いやすいジムが知りたい」という方のために、栄エリアの女性向けパーソナルジム{gyms.length}選をまとめました。掲載情報はすべて各ジムの公式サイトで確認したものです（2026年12月24日時点）。</p>
            <div className="bg-ivory border-l-4 border-accent p-6 mb-8">
              <h2 className="text-lg font-bold text-brand-text mb-4">こんな人におすすめ</h2>
              <ul className="space-y-2 text-brand-muted">
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>栄で女性向けのパーソナルジムを探している</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>駅近で通いやすいジムが良い</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>料金を比較して選びたい</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>体験を受けてから決めたい</span></li>
              </ul>
            </div>
          </div>
        </section>

        <AreaContext slug="sakae" />

        <WhyWomenOnly area="栄" />

        <PriceComparisonTable gyms={gyms} areaName="栄" />

        <section className="py-16 bg-ivory" id="gyms">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">栄のおすすめ女性向けパーソナルジム{gyms.length}選</h2>
            <div className="space-y-8">{gyms.map((gym, index) => (<GymCard key={index} gym={gym} index={index} />))}</div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">目的別の選び方</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">女性専用にこだわる</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・UNDEUX SUPERBODY 栄スタジオ</li></ul>
              </div>
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">月額制で始めやすい</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・UNDEUX SUPERBODY 栄スタジオ</li><li className="text-brand-muted">・かたぎり塾 栄店</li></ul>
              </div>
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">完全個室でマンツーマン</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・かたぎり塾 栄店</li></ul>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-ivory">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-4 text-center">栄の料金一覧【2026年12月・公式サイト調べ】</h2>
            <p className="text-brand-light text-xs text-center mb-8">キャンペーン等により変動します。最新の料金は必ず各公式サイトでご確認ください。</p>
            <ul className="bg-white rounded-xl p-6 md:p-8 border border-line space-y-3">
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">UNDEUX SUPERBODY 栄スタジオ</span><span className="text-brand-muted text-sm">スタンダードプラン（ALL会員）月2回 20,500円／月4回 33,400円／月8回 66,800円（税込）</span></li>
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">かたぎり塾 栄店</span><span className="text-brand-muted text-sm">月4回 30,800円／月8回 59,400円（税込・1回60分）</span></li>
            </ul>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">栄で選ぶ際の注意点</h2>
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 border border-line">
                <h3 className="text-lg font-bold text-brand-text mb-3">出口・動線を事前に確認</h3>
                <p className="text-brand-muted leading-relaxed">同じ「駅徒歩◯分」でも、利用する路線や出口によって体感距離は変わります。通いたいジムがどの出口から近いかを事前にご確認ください。</p>
              </div>
              <div className="bg-white rounded-xl p-6 border border-line">
                <h3 className="text-lg font-bold text-brand-text mb-3">体験は2〜3ジムで比較</h3>
                <p className="text-brand-muted leading-relaxed">トレーナーとの相性は継続のカギです。最低2〜3ジムの体験・カウンセリングに行って、雰囲気と指導スタイルを比較してから決めるのがおすすめです。</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-ivory">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">体験時の持ち物ガイド</h2>
            <div className="bg-white rounded-xl p-8 border border-line">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-lg font-bold text-brand-text mb-4">必須の持ち物</h3>
                  <ul className="space-y-3 text-brand-muted text-sm">
                    <li>・<strong>動きやすいウェア</strong>（レンタルのあるジムも多くあります）</li>
                    <li>・<strong>室内シューズ</strong>（レンタルのあるジムもあります）</li>
                    <li>・<strong>水分（500ml以上）</strong></li>
                    <li>・<strong>フェイスタオル</strong></li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-brand-text mb-4">あると便利なもの</h3>
                  <ul className="space-y-3 text-brand-muted text-sm">
                    <li>・着替え（仕事帰りの場合）</li>
                    <li>・メイク道具（シャワー後用）</li>
                    <li>・目標の体型のイメージ写真</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">よくある質問</h2>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="border border-line rounded-xl overflow-hidden">
                  <details className="group">
                    <summary className="flex items-center justify-between p-5 cursor-pointer hover:bg-accent-tint transition">
                      <h3 className="font-bold text-brand-text pr-4 text-sm">Q{index + 1}. {faq.question}</h3>
                      <svg className="w-5 h-5 text-accent group-open:rotate-180 transition-transform flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/></svg>
                    </summary>
                    <div className="px-5 pb-5 text-brand-muted leading-relaxed text-sm">{faq.answer}</div>
                  </details>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-brand-text mb-6 text-center">まとめ</h2>
            <p className="text-brand-muted leading-relaxed mb-4">栄エリアの女性向けパーソナルジム{gyms.length}選をご紹介しました。掲載内容はすべて各ジムの公式サイトで確認した情報です（2026年12月24日時点）。</p>
            <p className="text-brand-muted leading-relaxed">料金やキャンペーンは変動するため、気になるジムが見つかったら公式サイトで最新情報を確認し、まずは体験・カウンセリングを受けてみてください。</p>
          </div>
        </section>

        <section className="py-16 bg-gradient-to-r from-accent to-accent-dark text-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
            <h2 className="text-2xl font-bold mb-4">まずは無料カウンセリングから</h2>
            <p className="text-white/80 mb-8">複数のジムを比較し、ご自身に合ったジムをお選びください。</p>
            <Link href="/ranking/" className="inline-block bg-white text-accent px-10 py-4 text-sm font-bold rounded-full hover:bg-accent-tint transition-all">おすすめランキングを見る</Link>
          </div>
        </section>
        <IntentGuideLinks />
      </main>
      <RelatedAreas currentSlug="sakae" />
      <SiteFooter />
    </>
  )
}
