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
  ...pageUrlMeta('/areas/akabane/'),
  title: '赤羽の女性向けパーソナルジムおすすめ2選｜料金比較',
  description: '赤羽の女性向けパーソナルジム2選を比較しています。かたぎり塾 赤羽女性専門店・リボーンマイセルフ 赤羽店の料金・体験・住所・営業時間を2026年12月19日に各公式サイトで確認して掲載しています。',
  keywords: '女性専用パーソナルジム,赤羽,東京,おすすめ,料金,比較,ダイエット,ボディメイク',
}

const gyms = [
  {
    name: 'かたぎり塾 赤羽女性専門店',
    officialUrl: 'https://katagirijuku.jp/gyms/akabane-woman',
    price: '月4回 33,000円（税込）',
    trial: '無料体験トレーニング（60分）',
    features: ['女性専門店', '完全個室', '女性トレーナー', '手ぶらOK', '乳幼児連れOK'],
    description: 'かたぎり塾の女性専門店で、完全個室・マンツーマン指導のパーソナルジムです。医師監修の「綺麗なダイエット」と理学療法士監修のトレーニングを掲げ、食事のアドバイスも受けられます。ウェア・シューズのレンタルと飲み水・プロテインは無料です（プロテインはシェイカーの持参が必要）。',
    access: 'JR京浜東北線 赤羽駅 徒歩5分',
    address: '東京都北区赤羽1-42-14 メゾン・コデラ101',
    popularPlan: { name: '月4プラン', description: '月額制のマンツーマントレーニングです（1回60分）。', price: '月4回 33,000円（税込）' },
    options: ['月8回 59,400円（税込）', '無期限チケット 1回8,800円（税込）', 'LINE食事サポート（2週間）11,000円（税込）', '入会金55,000円（税込・体験後の当日入会で33,000円）', 'ペアプラン 月4回49,500円・月8回79,200円（2人・税込）', '乳幼児連れ可（お子様用のスペースあり）'],
    userProfile: { ageRange: '公式サイトでご確認ください', genderRatio: '女性100%（女性専門店）', purpose: ['ダイエット', 'ボディメイク'] },
    basicInfo: { hours: '火〜木 10:00〜22:00／土日 9:00〜20:00', closed: '月曜日・金曜日', facilities: ['完全個室', 'ウェア・シューズ無料レンタル'] },
  },
  {
    name: 'リボーンマイセルフ 赤羽店',
    officialUrl: 'https://www.shapes-international.co.jp/store/akabane/',
    price: 'ショートコース（2ヶ月16回）220,000円（税込・別途入会金22,000円）',
    trial: '無料体験（カウンセリング＋体験トレーニング・約90分）',
    features: ['女性専用', 'トレーナー全員女性', '食事指導付き', '専属トレーナー制'],
    description: '会員もトレーナーも全員女性の女性専用パーソナルジムです。専属の女性トレーナーが最後まで担当し、ダイエットプランには来店ごとの食事指導とLINE相談が含まれます。ウェア・タオルの無料貸出、シャワー・個室パウダールームがあります。',
    access: 'JR赤羽駅 徒歩7分・東京メトロ南北線 赤羽岩淵駅 徒歩9分',
    address: '東京都北区赤羽2-7-1 DEAR赤羽 4階',
    options: ['ベーシックコース（3ヶ月24回）303,600円（税込）', '筋肉食堂DELIの宅食付き ショートコース248,620円・ベーシックコース332,220円（税込）', 'チケットプラン 8回101,200円〜（税込・平日12〜16時のデイタイムは8回92,400円〜）', '入会金22,000円（初回限定キャンペーンで0円・2026年12月30日確認）'],
    userProfile: { ageRange: '公式サイトでご確認ください', genderRatio: '女性100%（女性専用）', purpose: ['ダイエット', 'ボディメイク'] },
    basicInfo: { hours: '平日 10:00〜22:00（最終受付21:00）／土日祝 9:00〜18:00（最終受付17:00）', closed: '月曜日', facilities: ['シャワー', '個室パウダールーム', 'ウェア・タオル無料貸出'] },
  },
]

const faqs = [
  { question: '赤羽で女性専用のパーソナルジムはどこですか？', answer: '公式サイトで女性専用と確認できたのは、リボーンマイセルフ 赤羽店です。かたぎり塾 赤羽女性専門店は、公式サイトで「女性専門店」と案内されています（2026年12月19日 公式サイトで確認）。' },
  { question: '赤羽のパーソナルジムの料金の目安はいくらですか？', answer: '公式サイト掲載の料金では、かたぎり塾 赤羽女性専門店は月4回 33,000円です（税込・1回60分）。リボーンマイセルフ 赤羽店はショートコース（2ヶ月16回）220,000円です（税込・別途入会金22,000円）。キャンペーン等で変動するため最新は各公式サイトでご確認ください。' },
  { question: '赤羽駅から近いジムはどこですか？', answer: '公式サイトの表記では、かたぎり塾 赤羽女性専門店はJR京浜東北線 赤羽駅から徒歩5分、リボーンマイセルフ 赤羽店はJR赤羽駅から徒歩7分・東京メトロ南北線 赤羽岩淵駅から徒歩9分です。' },
  { question: '体験やカウンセリングは無料で受けられますか？', answer: 'かたぎり塾 赤羽女性専門店は無料体験トレーニング（60分）を実施しています。リボーンマイセルフ 赤羽店はカウンセリングと体験トレーニングを含む無料体験（約90分）を実施しています（2026年12月19日 各公式サイトで確認）。' },
  { question: '土日や夜に通えるジムはありますか？', answer: 'かたぎり塾 赤羽女性専門店は火〜木 10:00〜22:00、土日 9:00〜20:00で、月曜日・金曜日が定休日です。リボーンマイセルフ 赤羽店は平日 10:00〜22:00（最終受付21:00）、土日祝 9:00〜18:00（最終受付17:00）で、月曜日が定休日です。' },
  { question: '子連れで通えるジムはありますか？', answer: 'かたぎり塾 赤羽女性専門店は、公式サイトのよくある質問で乳幼児を連れての来店に対応し、お子様用のスペースを用意すると案内しています。リボーンマイセルフ 赤羽店の公式店舗ページには、子連れでの利用に関する記載がありません。' },
  { question: '初心者でも大丈夫ですか？', answer: 'はい。パーソナルジムはマンツーマン指導が基本のため、運動経験がなくても一人ひとりのレベルに合わせてメニューを組んでもらえます。不安な場合は体験時に運動歴を伝えてご相談ください。' },
]

export default function AkabanePage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <main data-reveal className="pt-16 bg-white">
        <section className="bg-gradient-to-br from-ivory via-ivory to-sand py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-accent text-xs mb-2">更新日 2026年12月19日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-brand-text mb-4">
              赤羽の女性向けパーソナルジム<br className="hidden md:block" />おすすめ{gyms.length}選・料金比較
            </h1>
          </div>
        </section>

        <section className="bg-white py-3 border-b border-line">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <nav className="text-sm text-brand-light">
              <Link href="/" className="hover:text-accent transition">ホーム</Link>{' > '}
              <span className="text-brand-muted">赤羽</span>
            </nav>
          </div>
        </section>

        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-brand-muted leading-relaxed mb-6">本ページはG-PersonalGym編集部が作成しています。</p>
            <p className="text-brand-muted leading-relaxed mb-6">「赤羽で女性が通いやすいパーソナルジムを探している」「駅近で通いやすいジムが知りたい」という方のために、赤羽エリアの女性向けパーソナルジム{gyms.length}選をまとめました。掲載情報はすべて各ジムの公式サイトで確認したものです（2026年12月19日時点）。</p>
            <div className="bg-ivory border-l-4 border-accent p-6 mb-8">
              <h2 className="text-lg font-bold text-brand-text mb-4">こんな人におすすめ</h2>
              <ul className="space-y-2 text-brand-muted">
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>赤羽で女性向けのパーソナルジムを探している</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>駅近で通いやすいジムが良い</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>料金を比較して選びたい</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>体験を受けてから決めたい</span></li>
              </ul>
            </div>
          </div>
        </section>

        <AreaContext slug="akabane" />

        <WhyWomenOnly area="赤羽" />

        <PriceComparisonTable gyms={gyms} areaName="赤羽" />

        <section className="py-16 bg-ivory" id="gyms">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">赤羽のおすすめ女性向けパーソナルジム{gyms.length}選</h2>
            <div className="space-y-8">{gyms.map((gym, index) => (<GymCard key={index} gym={gym} index={index} />))}</div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">目的別の選び方</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">女性専用にこだわる</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・リボーンマイセルフ 赤羽店</li></ul>
              </div>
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">月額制で始めやすい</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・かたぎり塾 赤羽女性専門店</li></ul>
              </div>
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">完全個室でマンツーマン</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・かたぎり塾 赤羽女性専門店</li></ul>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-ivory">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-4 text-center">赤羽の料金一覧【2026年12月19日・公式サイト調べ】</h2>
            <p className="text-brand-light text-xs text-center mb-8">キャンペーン等により変動します。最新の料金は必ず各公式サイトでご確認ください。</p>
            <ul className="bg-white rounded-xl p-6 md:p-8 border border-line space-y-3">
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">かたぎり塾 赤羽女性専門店</span><span className="text-brand-muted text-sm">月4回 33,000円（税込・1回60分）</span></li>
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">リボーンマイセルフ 赤羽店</span><span className="text-brand-muted text-sm">ショートコース（2ヶ月16回）220,000円（税込・別途入会金22,000円）</span></li>
            </ul>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">赤羽で選ぶ際の注意点</h2>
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
            <p className="text-brand-muted leading-relaxed mb-4">赤羽エリアの女性向けパーソナルジム{gyms.length}選をご紹介しました。掲載内容はすべて各ジムの公式サイトで確認した情報です（2026年12月19日時点）。</p>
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
      <RelatedAreas currentSlug="akabane" />
      <SiteFooter />
    </>
  )
}
