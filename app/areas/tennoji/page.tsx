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
  ...pageUrlMeta('/areas/tennoji/'),
  title: '天王寺の女性向けパーソナルジムおすすめ2選｜料金比較',
  description: '天王寺のおすすめ女性向けパーソナルジム2選を比較しています。UNDEUX・トトヤセなど、料金・体験・特徴を各公式サイトで確認のうえ掲載しています。',
  keywords: '女性専用パーソナルジム,天王寺,大阪,おすすめ,料金,比較,ダイエット,ボディメイク',
}

const gyms = [
  {
    name: 'UNDEUX SUPERBODY 天王寺スタジオ',
    officialUrl: 'https://www.diet-undeux.jp/studio/tennoji/',
    price: 'スタンダードプラン月2回 20,500円〜（税込・ALL会員）',
    trial: '体験トレーニング無料（約60分・初めての方）＋無料カウンセリング（約30分）',
    features: ['女性専用', '食事相談込み', '手ぶらOK'],
    description: '駅徒歩1分の女性専用パーソナルジムです。食事相談込みで、ウェア・シューズ・タオル無料レンタルにより手ぶらで通えます。カウンセリングでの無理な勧誘はないと公式に明記されています。シャワールーム・パウダールームがあります。',
    access: '御堂筋線・JR「天王寺駅」（松崎口・5出口）徒歩1分',
    address: '大阪府大阪市阿倍野区松崎町2-2-28 アーバンシュールビル4階',
    options: ['月2回 20,500円はALL会員（8〜22時）・DAY会員（平日9〜18時）は月4回29,100円から', '月4回 DAY 29,100円／ALL 33,400円・月8回 DAY 58,200円／ALL 66,800円（税込）', 'コミットプラン月6回79,200円（税込・栄養士サポート・宅配食30食付き・送料別途）'],
    userProfile: { ageRange: '公式サイトでご確認ください', genderRatio: '女性100%（女性専用）', purpose: ['ダイエット', 'ボディメイク'] },
    basicInfo: { hours: '8:00〜22:00（平日を中心に9:00開店の場合あり）', closed: '不定休', facilities: ['シャワールーム', 'パウダールーム'] },
  },
  {
    name: 'トトヤセ 天王寺店',
    officialUrl: 'https://www.totoyase.com/tennoji/',
    price: '月額プラン 月2回 22,000円〜月8回 69,800円（各60分・税込、入会金33,000円）',
    trial: '初回体験（骨格診断付き）10,000円→1,000円（当日入会で無料・2027年1月末まで〔公式の表示は「今月末まで」・2027年1月1日確認〕）／カウンセリング無料',
    features: ['女性専用', 'マシンピラティス×パーソナル', '整体×ピラティス×脚痩せメソッド', '完全個室・完全予約制'],
    description: '女性専用のマシンピラティス・パーソナルジムです。整体×マシンピラティス×トレーニング×食事改善で骨格から整えるダイエットを掲げています。完全個室・完全予約制で、会員数は40名までに限定。シューズ不要・ウェアレンタルありです。',
    access: 'JR天王寺駅徒歩3分／御堂筋線天王寺駅徒歩4分',
    address: '〒543-0056 大阪府大阪市堀越町9-6 レジデンスJUKO天王寺501',
    options: ['永久割引キャンペーン料金 月2回19,800円・月4回35,200円（税込・全店舗先着5名様限定）', '入会金33,000円は2027年1月中の入会で無料（公式の表示は「今月中のご入会で無料」・2027年1月1日確認）'],
    userProfile: { ageRange: '公式サイトでご確認ください', genderRatio: '女性100%（女性専用）', purpose: ['下半身痩せ', '姿勢改善', 'ピラティス'] },
    basicInfo: { hours: '月〜土 8:00〜22:00／日・祝 10:00〜20:00', closed: '不定休', facilities: ['ウェア・タオルレンタル（1回550円・持参可）', 'ベビーカー入室OK・ベビーサークル常設'] },
  },
]

const faqs = [
  { question: '天王寺で女性専用のパーソナルジムはどこですか？', answer: '公式サイトで女性専用（または女性専門）と確認できたのは、UNDEUX SUPERBODY 天王寺スタジオ、トトヤセ 天王寺店の2店です（2026年12月3日 公式確認）。' },
  { question: '天王寺のパーソナルジムの料金の目安はいくらですか？', answer: '公式サイト掲載の料金では、UNDEUX SUPERBODY 天王寺スタジオはスタンダードプラン月2回 20,500円〜です（税込・ALL会員。DAY会員は月4回29,100円から）。トトヤセ 天王寺店は月額プラン 月2回 22,000円〜月8回 69,800円です（各60分・税込、入会金33,000円）。キャンペーン等で変動するため最新は各公式サイトでご確認ください。' },
  { question: '天王寺駅から近いジムはどこですか？', answer: '駅徒歩3分以内・直結では、UNDEUX SUPERBODY 天王寺スタジオ（御堂筋線・JR「天王寺駅」松崎口・5出口から徒歩1分）、トトヤセ 天王寺店（JR天王寺駅徒歩3分）があります。' },
  { question: '体験やカウンセリングは無料で受けられますか？', answer: 'UNDEUX SUPERBODY 天王寺スタジオは体験トレーニング（約60分・初めての方）とカウンセリング（約30分）がどちらも無料です。トトヤセ 天王寺店はカウンセリングが無料で、初回体験（骨格診断付き）は1,000円（通常10,000円・当日入会で無料・2027年1月末までのキャンペーン）です（公式サイト記載・UNDEUX は2026年12月3日、トトヤセは2027年1月1日確認）。' },
  { question: '初心者でも大丈夫ですか？', answer: 'はい。パーソナルジムはマンツーマン指導が基本のため、運動経験がなくても一人ひとりのレベルに合わせてメニューを組んでもらえます。不安な場合は体験時に運動歴を伝えてご相談ください。' },
]

export default function TennojiPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <main data-reveal className="pt-16 bg-white">
        <section className="bg-gradient-to-br from-ivory via-ivory to-sand py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-accent text-xs mb-2">更新日 2027年1月1日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-brand-text mb-4">
              天王寺の女性向けパーソナルジム<br className="hidden md:block" />おすすめ{gyms.length}選・料金比較
            </h1>
          </div>
        </section>

        <section className="bg-white py-3 border-b border-line">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <nav className="text-sm text-brand-light">
              <Link href="/" className="hover:text-accent transition">ホーム</Link>{' > '}
              <span className="text-brand-muted">天王寺</span>
            </nav>
          </div>
        </section>

        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-brand-muted leading-relaxed mb-6">本ページはG-PersonalGym編集部が作成しています。</p>
            <p className="text-brand-muted leading-relaxed mb-6">「天王寺で女性が通いやすいパーソナルジムを探している」「駅近で通いやすいジムが知りたい」という方のために、天王寺エリアの女性向けパーソナルジム{gyms.length}選をまとめました。掲載情報はすべて各ジムの公式サイトで確認したものです（2026年12月3日確認）。</p>
            <div className="bg-ivory border-l-4 border-accent p-6 mb-8">
              <h2 className="text-lg font-bold text-brand-text mb-4">こんな人におすすめ</h2>
              <ul className="space-y-2 text-brand-muted">
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>天王寺で女性向けのパーソナルジムを探している</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>駅近で通いやすいジムが良い</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>料金を比較して選びたい</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>体験を受けてから決めたい</span></li>
              </ul>
            </div>
          </div>
        </section>

        <AreaContext slug="tennoji" />

        <WhyWomenOnly area="天王寺" />

        <PriceComparisonTable gyms={gyms} areaName="天王寺" />

        <section className="py-16 bg-ivory" id="gyms">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">天王寺のおすすめ女性向けパーソナルジム{gyms.length}選</h2>
            <div className="space-y-8">{gyms.map((gym, index) => (<GymCard key={index} gym={gym} index={index} />))}</div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">目的別の選び方</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">女性専用にこだわる</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・UNDEUX SUPERBODY 天王寺スタジオ</li><li className="text-brand-muted">・トトヤセ 天王寺店</li></ul>
              </div>
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">月額制で始めやすい</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・UNDEUX SUPERBODY 天王寺スタジオ</li><li className="text-brand-muted">・トトヤセ 天王寺店</li></ul>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-ivory">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-4 text-center">天王寺の料金一覧【2026年12月3日・公式サイト調べ】</h2>
            <p className="text-brand-light text-xs text-center mb-8">キャンペーン等により変動します。最新の料金は必ず各公式サイトでご確認ください。</p>
            <ul className="bg-white rounded-xl p-6 md:p-8 border border-line space-y-3">
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">UNDEUX SUPERBODY 天王寺スタジオ</span><span className="text-brand-muted text-sm">スタンダードプラン月2回 20,500円〜（税込・ALL会員）</span></li>
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">トトヤセ 天王寺店</span><span className="text-brand-muted text-sm">月額プラン 月2回 22,000円〜月8回 69,800円（各60分・税込、入会金33,000円）</span></li>
            </ul>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">天王寺で選ぶ際の注意点</h2>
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
            <p className="text-brand-muted leading-relaxed mb-4">天王寺エリアの女性向けパーソナルジム{gyms.length}選をご紹介しました。掲載内容はすべて各ジムの公式サイトで確認した情報です（2026年12月3日確認）。</p>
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
      <RelatedAreas currentSlug="tennoji" />
      <SiteFooter />
    </>
  )
}
