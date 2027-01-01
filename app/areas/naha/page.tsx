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
  ...pageUrlMeta('/areas/naha/'),
  title: '那覇の女性向けパーソナルジムおすすめ4選｜料金比較・無料体験',
  description: '那覇の女性専用パーソナルジム4選を公式料金で比較。プリッツジムは月4回14,300円、フレイムは月2回16,500円・入会金なし、REMは通い放題月29,800円・初回体験500円（税込）。ShapesGirlを含む4店の入会金・体験・駐車場も掲載（2027年1月確認）。',
  keywords: '女性専用パーソナルジム,那覇,沖縄,おすすめ,料金,比較,ダイエット,ボディメイク',
}

const gyms = [
  {
    name: 'REMパーソナルトレーニングジム（那覇美栄橋店）',
    officialUrl: 'https://rem-personalgym.jp/',
    price: '通い放題 月19,800円〜（25分スタンダード29,800円＝月10回で1回2,980円）／回数券 25分4回19,800円〜（税込・入会金20,000円は体験当日の入会で0円）',
    trial: '初回ワンコイン体験500円',
    features: ['女性専用', 'トレーニング×ピラティス×整体', '医療系国家資格保有トレーナー', '無料駐車場'],
    description: '女性専用のパーソナルジムです。トレーニング・ピラティス・整体を組み合わせ、医療系国家資格を持つトレーナーが指導します。食事改善プログラム付きで手ぶらOK・無料駐車場ありです。',
    access: 'ゆいレール美栄橋駅 徒歩5分（若狭スタジオは県庁前駅徒歩11分）',
    userProfile: { ageRange: '公式サイトでご確認ください', genderRatio: '女性100%（女性専用）', purpose: ['ダイエット', 'ピラティス', '姿勢改善'] },
    basicInfo: { hours: '9:00〜21:00', closed: '不定休', facilities: ['無料駐車場'] },
  },
  {
    name: 'パーソナルジム フレイム 那覇店',
    officialUrl: 'https://flame.okinawa/naha/',
    price: '月額制（食事管理込み）月2回16,500円／週1回33,000円／週2回52,800円（税込・入会金なし）',
    trial: '無料体験レッスンあり（カウンセリング＋トレーニング体験）',
    features: ['女性専用', '女性トレーナー', '完全個室', '毎日の食事指導'],
    description: '女性専用・完全個室のパーソナルジムです。女性トレーナーが指導し、毎日のLINEお食事サポート付きの月額制で、期間の縛りはありません（公式）。',
    access: 'ゆいレールおもろまち駅 徒歩7分（専用無料駐車場3台）',
    userProfile: { ageRange: '公式サイトでご確認ください', genderRatio: '女性100%（女性専用）', purpose: ['ダイエット', 'ボディメイク'] },
    basicInfo: { hours: '10:00〜24:00', closed: '無休', facilities: ['完全個室', '専用無料駐車場3台'] },
  },
  {
    name: 'プリッツジム 那覇店',
    officialUrl: 'https://plizgym.co.jp/okinawa/naha/',
    price: '月4回 14,300円／月8回 24,000円（税込・入会金は通常22,000円）',
    trial: '無料カウンセリング・初回体験 通常5,500円（2027年1月31日の入会分まで2,750円）',
    features: ['女性専用', 'セミパーソナル（最大3名）', 'マシンピラティス', '縛り・解約金なし'],
    description: '女性専用のセミパーソナルジムです（最大3名・1回50分・完全予約制）。マシンピラティス導入で、契約の縛りや解約金がありません。',
    access: 'ゆいレール安里駅 徒歩22分・壺川駅 徒歩20分（那覇市樋川・専有無料駐車場3台）',
    options: ['月6回18,900円', '食事指導オプション11,000円'],
    userProfile: { ageRange: '公式サイトでご確認ください', genderRatio: '女性100%（女性専用）', purpose: ['ダイエット', 'ピラティス', '運動習慣'] },
    basicInfo: { hours: '11:00〜21:00', closed: '公式サイトでご確認ください', facilities: ['公式サイトでご確認ください'] },
  },
  {
    name: 'ShapesGirl 那覇店',
    officialUrl: 'https://www.shapesgirl.com/naha.html',
    price: '那覇店の料金は公式サイトに記載なし（店舗に直接確認）',
    trial: '無料プチ体験＆ジム見学あり',
    features: ['女性専用', '女性トレーナー', '完全個室', '食事指導'],
    description: '女性専用・完全個室のボディメイクジムです。女性トレーナーによる指導と食事指導付きです。',
    access: 'ゆいレール県庁前駅 徒歩5分',
    userProfile: { ageRange: '公式サイトでご確認ください', genderRatio: '女性100%（女性専用）', purpose: ['ボディメイク', 'ダイエット'] },
    basicInfo: { hours: '公式サイトでご確認ください', closed: '公式サイトでご確認ください', facilities: ['完全個室'] },
  },
]

const faqs = [
  { question: '那覇で女性専用のパーソナルジムはどこですか？', answer: '公式サイトで女性専用（または女性専門）と確認できたのは、REMパーソナルトレーニングジム（那覇美栄橋店）、パーソナルジム フレイム 那覇店、プリッツジム 那覇店、ShapesGirl 那覇店です（2027年1月1日に公式サイトで再確認）。' },
  { question: '那覇のパーソナルジムの料金の目安はいくらですか？', answer: '2027年1月1日に公式サイトで確認した料金では、プリッツジム 那覇店は月4回 14,300円（入会金は通常22,000円）、フレイム 那覇店は月2回 16,500円・週1回 33,000円（入会金なし）、REMは25分の通い放題が月29,800円です（すべて税込）。ShapesGirlの料金ページは渋谷本店・浦添店の料金のみを掲載しており、那覇店は店舗への直接確認を案内しています。キャンペーン等で変動するため最新は各公式サイトでご確認ください。' },
  { question: '体験やカウンセリングは無料で受けられますか？', answer: 'パーソナルジム フレイム 那覇店は無料体験レッスン、ShapesGirl 那覇店は無料プチ体験を案内しています。プリッツジム 那覇店はカウンセリングが無料、初回体験は通常5,500円で、2027年1月31日の入会分までは2,750円です。REMパーソナルトレーニングジムの初回体験は500円で、体験当日に入会すると入会金20,000円が0円になります（2027年1月1日に各公式サイトで確認）。' },
  { question: '初心者でも大丈夫ですか？', answer: 'はい。パーソナルジムはマンツーマン指導が基本のため、運動経験がなくても一人ひとりのレベルに合わせてメニューを組んでもらえます。不安な場合は体験時に運動歴を伝えてご相談ください。' },
]

export default function NahaPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <main data-reveal className="pt-16 bg-white">
        <section className="bg-gradient-to-br from-ivory via-ivory to-sand py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-accent text-xs mb-2">更新日 2027年1月1日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-brand-text mb-4">
              那覇の女性向けパーソナルジム<br className="hidden md:block" />おすすめ{gyms.length}選・料金比較
            </h1>
          </div>
        </section>

        <section className="bg-white py-3 border-b border-line">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <nav className="text-sm text-brand-light">
              <Link href="/" className="hover:text-accent transition">ホーム</Link>{' > '}
              <span className="text-brand-muted">那覇</span>
            </nav>
          </div>
        </section>

        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-brand-muted leading-relaxed mb-6">本ページはG-PersonalGym編集部が作成しています。</p>
            <p className="text-brand-muted leading-relaxed mb-6">「那覇で女性が通いやすいパーソナルジムを探している」「駅近で通いやすいジムが知りたい」という方のために、那覇エリアの女性向けパーソナルジム{gyms.length}選をまとめました。掲載情報はすべて各ジムの公式サイトで確認したものです（2027年1月1日に再確認）。</p>
            <div className="bg-ivory border-l-4 border-accent p-6 mb-8">
              <h2 className="text-lg font-bold text-brand-text mb-4">こんな人におすすめ</h2>
              <ul className="space-y-2 text-brand-muted">
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>那覇で女性向けのパーソナルジムを探している</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>駅近で通いやすいジムが良い</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>料金を比較して選びたい</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>体験を受けてから決めたい</span></li>
              </ul>
            </div>
          </div>
        </section>

        <AreaContext slug="naha" />

        <WhyWomenOnly area="那覇" />

        <PriceComparisonTable gyms={gyms} areaName="那覇" />

        <section className="py-16 bg-ivory" id="gyms">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">那覇のおすすめ女性向けパーソナルジム{gyms.length}選</h2>
            <div className="space-y-8">{gyms.map((gym, index) => (<GymCard key={index} gym={gym} index={index} />))}</div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">目的別の選び方</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">女性専用にこだわる</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・REMパーソナルトレーニングジム（那覇美栄橋店）</li><li className="text-brand-muted">・パーソナルジム フレイム 那覇店</li><li className="text-brand-muted">・プリッツジム 那覇店</li></ul>
              </div>
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">月額制で始めやすい</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・プリッツジム 那覇店</li><li className="text-brand-muted">・パーソナルジム フレイム 那覇店</li><li className="text-brand-muted">・REMパーソナルトレーニングジム（那覇美栄橋店）</li></ul>
              </div>
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">完全個室でマンツーマン</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・パーソナルジム フレイム 那覇店</li><li className="text-brand-muted">・ShapesGirl 那覇店</li></ul>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-ivory">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-4 text-center">那覇の料金一覧【2027年1月・公式サイト調べ】</h2>
            <p className="text-brand-light text-xs text-center mb-8">キャンペーン等により変動します。最新の料金は必ず各公式サイトでご確認ください。</p>
            <ul className="bg-white rounded-xl p-6 md:p-8 border border-line space-y-3">
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">REMパーソナルトレーニングジム（那覇美栄橋店）</span><span className="text-brand-muted text-sm">通い放題 月19,800円〜（25分スタンダード29,800円）／回数券 25分4回19,800円〜（税込）</span></li>
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">パーソナルジム フレイム 那覇店</span><span className="text-brand-muted text-sm">月2回16,500円／週1回33,000円／週2回52,800円（税込・食事管理込み・入会金なし）</span></li>
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">プリッツジム 那覇店</span><span className="text-brand-muted text-sm">月4回 14,300円／月8回 24,000円（税込・入会金は通常22,000円）</span></li>
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">ShapesGirl 那覇店</span><span className="text-brand-muted text-sm">那覇店の料金は公式サイトに記載なし（店舗に直接確認）</span></li>
            </ul>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">那覇で選ぶ際の注意点</h2>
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
            <p className="text-brand-muted leading-relaxed mb-4">那覇エリアの女性向けパーソナルジム{gyms.length}選をご紹介しました。掲載内容はすべて各ジムの公式サイトで確認した情報です（2027年1月1日に再確認）。</p>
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
      <RelatedAreas currentSlug="naha" />
      <SiteFooter />
    </>
  )
}
