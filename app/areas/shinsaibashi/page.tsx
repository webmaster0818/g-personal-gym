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
  ...pageUrlMeta('/areas/shinsaibashi/'),
  title: '心斎橋の女性向けパーソナルジムおすすめ2選｜料金比較',
  description: '心斎橋のおすすめ女性向けパーソナルジム2選を比較しています。BODY SALVATION・UNDEUXの料金・体験・特徴を各公式サイトで確認のうえ掲載しています。',
  keywords: '女性専用パーソナルジム,心斎橋,大阪,おすすめ,料金,比較,ダイエット,ボディメイク',
}

const gyms = [
  {
    name: 'BODY SALVATION（ボディサーベーション）',
    officialUrl: 'https://www.body-salvation.net/',
    price: 'スターターコース（30分）4回 18,000円（税込・新規限定・入会金無料・有効期限1ヶ月）',
    trial: '初回体験レッスン60分 3,000円（当日現金払い）',
    features: ['女性専用', '完全個室', '女性トレーナーのみ', '初心者向け30分コース'],
    description: '女性専用・完全個室で、指導は女性トレーナーのみのジムです（2021年開業）。筋トレとストレッチを組み合わせた「簡単筋トレ×痩せストレッチ」と、無理な食事制限に頼らない食事指導が特徴です。20代〜70代の女性が通っていると公式に記載されており、お子様連れも歓迎しています。',
    access: '心斎橋駅（御堂筋線・長堀鶴見緑地線）徒歩4分／四ツ橋駅徒歩3分／本町駅徒歩7分',
    address: '大阪府大阪市中央区南船場4丁目9-5 村上ビル401',
    options: ['スターター8回 34,400円（税込・有効期限2ヶ月・1回あたり4,300円）', 'マンツーマン（60分）1回券10,450円・4回36,300円・8回70,400円・16回132,000円（税込・入会金11,000円。スターター終了後に16回券を購入すると入会金無料）', 'ペア（60分・トレーナー1名とお客様2名）4回19,800円（税込・1名分・入会金11,000円）'],
    userProfile: { ageRange: '20代〜70代（公式記載）', genderRatio: '女性100%（女性専用）', purpose: ['ダイエット', 'ボディメイク', '姿勢改善'] },
    basicInfo: { hours: '9:00〜21:00', closed: '不定休', facilities: ['完全個室', 'お子様連れ歓迎'] },
  },
  {
    name: 'UNDEUX SUPERBODY 心斎橋スタジオ',
    officialUrl: 'https://www.diet-undeux.jp/studio/shinsaibashi/',
    price: 'スタンダードプラン月2回 20,500円〜（税込・ALL会員）',
    trial: '体験トレーニング無料（約60分・初めての方）＋無料カウンセリング（約30分）',
    features: ['女性専用', '月額制', '食事相談込み', '手ぶらOK'],
    description: '四ツ橋駅徒歩1分の女性専用パーソナルジムです。月額制のスタンダードプラン（月2回から）と、宅配食・栄養士サポート付きのコミットプランがあります。食事相談込みで、ウェア・シューズ・タオルの無料レンタルにより手ぶらで通えます。カウンセリングでの無理な勧誘はないと公式に明記されています。シャワールーム・パウダールームがあります。',
    access: '地下鉄四つ橋線「四ツ橋駅」徒歩1分・地下鉄御堂筋線「心斎橋駅」徒歩5分',
    address: '大阪府大阪市西区北堀江1丁目5-8 4F',
    options: ['月2回 20,500円はALL会員（8〜22時）・DAY会員（平日9〜18時）は月4回29,100円から', '月4回 DAY 29,100円／ALL 33,400円・月8回 DAY 58,200円／ALL 66,800円（税込）', 'コミットプラン月6回79,200円（税込・栄養士サポート・宅配食30食付き・送料別途）'],
    userProfile: { ageRange: '公式サイトでご確認ください', genderRatio: '女性100%（女性専用）', purpose: ['ダイエット', 'ボディメイク'] },
    basicInfo: { hours: '8:00〜22:00（平日を中心に9:00開店の場合あり）', closed: '不定休', facilities: ['シャワールーム', 'パウダールーム'] },
  },
]

const faqs = [
  { question: '心斎橋で女性専用のパーソナルジムはどこですか？', answer: '公式サイトで女性専用（または女性専門）と確認できたのは、BODY SALVATION（ボディサーベーション）、UNDEUX SUPERBODY 心斎橋スタジオの2店です（2026年12月5日 公式確認）。' },
  { question: '心斎橋のパーソナルジムの料金の目安はいくらですか？', answer: '公式サイト掲載の料金では、BODY SALVATION（ボディサーベーション）はスターターコース（30分）4回 18,000円（新規限定・入会金無料）、60分のマンツーマンは4回 36,300円（入会金11,000円）です。UNDEUX SUPERBODY 心斎橋スタジオは月額制で、ALL会員の月2回 20,500円から（DAY会員〔平日9〜18時〕は月4回 29,100円から）です（いずれも税込・2026年12月5日 公式確認）。キャンペーン等で変動するため最新は各公式サイトでご確認ください。' },
  { question: '心斎橋駅から近いジムはどこですか？', answer: '心斎橋駅からはBODY SALVATION（ボディサーベーション）が徒歩4分、UNDEUX SUPERBODY 心斎橋スタジオが徒歩5分です。四ツ橋駅からはUNDEUX SUPERBODY 心斎橋スタジオが徒歩1分、BODY SALVATIONが徒歩3分です（各公式サイト記載）。' },
  { question: '体験やカウンセリングは無料で受けられますか？', answer: 'UNDEUX SUPERBODY 心斎橋スタジオは体験トレーニング（約60分・初めての方）とカウンセリング（約30分）がどちらも無料です。BODY SALVATION（ボディサーベーション）の初回体験レッスンは60分 3,000円（当日現金払い）で、カウンセリングを含みます（公式サイト記載・2026年12月5日確認）。' },
  { question: '初心者でも大丈夫ですか？', answer: 'はい。パーソナルジムはマンツーマン指導が基本のため、運動経験がなくても一人ひとりのレベルに合わせてメニューを組んでもらえます。不安な場合は体験時に運動歴を伝えてご相談ください。' },
]

export default function ShinsaibashiPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <main data-reveal className="pt-16 bg-white">
        <section className="bg-gradient-to-br from-ivory via-ivory to-sand py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-accent text-xs mb-2">更新日 2026年12月05日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-brand-text mb-4">
              心斎橋の女性向けパーソナルジム<br className="hidden md:block" />おすすめ{gyms.length}選・料金比較
            </h1>
          </div>
        </section>

        <section className="bg-white py-3 border-b border-line">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <nav className="text-sm text-brand-light">
              <Link href="/" className="hover:text-accent transition">ホーム</Link>{' > '}
              <span className="text-brand-muted">心斎橋</span>
            </nav>
          </div>
        </section>

        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-brand-muted leading-relaxed mb-6">本ページはG-PersonalGym編集部が作成しています。</p>
            <p className="text-brand-muted leading-relaxed mb-6">「心斎橋で女性が通いやすいパーソナルジムを探している」「駅近で通いやすいジムが知りたい」という方のために、心斎橋エリアの女性向けパーソナルジム{gyms.length}選をまとめました。掲載情報はすべて各ジムの公式サイトで確認したものです（2026年12月5日確認）。</p>
            <div className="bg-ivory border-l-4 border-accent p-6 mb-8">
              <h2 className="text-lg font-bold text-brand-text mb-4">こんな人におすすめ</h2>
              <ul className="space-y-2 text-brand-muted">
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>心斎橋で女性向けのパーソナルジムを探している</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>駅近で通いやすいジムが良い</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>料金を比較して選びたい</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>体験を受けてから決めたい</span></li>
              </ul>
            </div>
          </div>
        </section>

        <AreaContext slug="shinsaibashi" />

        <WhyWomenOnly area="心斎橋" />

        <PriceComparisonTable gyms={gyms} areaName="心斎橋" />

        <section className="py-16 bg-ivory" id="gyms">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">心斎橋のおすすめ女性向けパーソナルジム{gyms.length}選</h2>
            <div className="space-y-8">{gyms.map((gym, index) => (<GymCard key={index} gym={gym} index={index} />))}</div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">目的別の選び方</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">女性専用にこだわる</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・BODY SALVATION（ボディサーベーション）</li><li className="text-brand-muted">・UNDEUX SUPERBODY 心斎橋スタジオ</li></ul>
              </div>
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">月額制で始めやすい</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・UNDEUX SUPERBODY 心斎橋スタジオ</li></ul>
              </div>
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">完全個室でマンツーマン</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・BODY SALVATION（ボディサーベーション）</li></ul>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-ivory">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-4 text-center">心斎橋の料金一覧【2026年12月5日・公式サイト調べ】</h2>
            <p className="text-brand-light text-xs text-center mb-8">キャンペーン等により変動します。最新の料金は必ず各公式サイトでご確認ください。</p>
            <ul className="bg-white rounded-xl p-6 md:p-8 border border-line space-y-3">
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">BODY SALVATION（ボディサーベーション）</span><span className="text-brand-muted text-sm">スターターコース（30分）4回 18,000円（税込・新規限定・入会金無料・有効期限1ヶ月）</span></li>
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">UNDEUX SUPERBODY 心斎橋スタジオ</span><span className="text-brand-muted text-sm">スタンダードプラン月2回 20,500円〜（税込・ALL会員）</span></li>
            </ul>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">心斎橋で選ぶ際の注意点</h2>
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
            <p className="text-brand-muted leading-relaxed mb-4">心斎橋エリアの女性向けパーソナルジム{gyms.length}選をご紹介しました。掲載内容はすべて各ジムの公式サイトで確認した情報です（2026年12月5日確認）。</p>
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
      <RelatedAreas currentSlug="shinsaibashi" />
      <SiteFooter />
    </>
  )
}
