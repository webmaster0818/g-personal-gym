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
  ...pageUrlMeta('/areas/shimokitazawa/'),
  title: '下北沢の女性向けパーソナルジムおすすめ2選｜料金比較',
  description: '下北沢のおすすめ女性向けパーソナルジム2選を比較しています。UNDEUX・lotus moon studioの料金・体験・住所・営業時間を2026年12月18日に各公式サイトで確認して掲載しています。',
  keywords: '女性専用パーソナルジム,下北沢,東京,おすすめ,料金,比較,ダイエット,ボディメイク',
}

const gyms = [
  {
    name: 'UNDEUX SUPERBODY 下北沢スタジオ',
    officialUrl: 'https://www.diet-undeux.jp/studio/shimokitazawa/',
    price: 'スタンダードプラン月2回 21,300円（税込・ALL会員）',
    trial: '体験トレーニング（約60分）0円（初めての方）・カウンセリング（約30分）無料',
    features: ['女性専用', 'マシンピラティス対応', '食事相談', '手ぶらOK'],
    description: '女性専用パーソナルジムです。月額制のスタンダードプランにはパーソナルトレーニング・マシンピラティス・食事相談が含まれ、シューズ・ウェア・タオルのレンタルがあるため手ぶらで通えます。',
    access: '下北沢駅 徒歩4分',
    address: '東京都世田谷区北沢2-1-9 KIE下北沢ビル 2階',
    options: ['月4回 DAY会員30,300円・ALL会員34,800円（税込）', '月8回 DAY会員60,600円・ALL会員69,600円（税込）', 'DAY会員は平日9〜18時・ALL会員は8〜22時（平日・土日祝）', 'コミットプラン月6回79,200円（税込・栄養士サポート・宅配食30食付き・送料別途）', '継続割（2ヶ月目から適用・最大10%割引）'],
    userProfile: { ageRange: '公式サイトでご確認ください', genderRatio: '女性100%（女性専用）', purpose: ['ダイエット', 'ボディメイク', 'ピラティス'] },
    basicInfo: { hours: '8:00〜22:00（平日を中心に9:00開店の場合あり）', closed: '不定休', facilities: ['シャワールーム', 'パウダールーム', 'シューズ・ウェア・タオルのレンタル'] },
  },
  {
    name: 'lotus moon studio 下北沢',
    officialUrl: 'https://lotusmoonstudio.stripper.jp/shimokitazawa/',
    price: '美ボディダイエット加圧コース（食事指導付き）初回16回 136,000円（税込・女性専用の初回価格）',
    trial: '加圧トレーニング・ヨガの体験5,000円（公式トップのキャンペーン表記）・体験当日の入会で入会金11,000円が無料',
    features: ['マンツーマン', '加圧トレーニング', 'ヨガ'],
    description: '加圧トレーニングとヨガのスタジオです。初回お試しコースは女性専用の価格設定です。店舗全体が女性専用かは公式に明記がなく、ヨガ・シンギングボウルは女性同伴で男性も利用できます。',
    access: '京王井の頭線 下北沢駅西口 徒歩3分・小田急線 下北沢駅東口 徒歩4分',
    address: '東京都世田谷区代田6-4-19 レーヴ下北沢101',
    options: ['美ボディダイエット加圧コース 初回24回192,000円（通常16回144,000円・24回204,000円）（税込）', 'ゆるりと加圧コース 初回10回65,000円（通常10回75,000円）（税込）', 'ヨガマンツーマン60分 初回10回65,000円（通常10回75,000円）（税込）'],
    userProfile: { ageRange: '20代〜80代（公式記載）', genderRatio: '公式サイトでご確認ください（初回コースは女性専用価格）', purpose: ['ダイエット', 'ボディメイク', 'ヨガ'] },
    basicInfo: { hours: '平日 11:00〜22:00／土日祝 9:00〜17:00', closed: '公式サイトでご確認ください', facilities: ['公式サイトでご確認ください'] },
  },
]

const faqs = [
  { question: '下北沢で女性専用のパーソナルジムはどこですか？', answer: '公式サイトで女性専用と確認できたのは、UNDEUX SUPERBODY 下北沢スタジオです（2026年12月18日 公式サイトで確認）。lotus moon studio 下北沢は初回お試しコースが女性専用の価格設定ですが、店舗全体が女性専用かは公式に明記がありません。' },
  { question: '下北沢のパーソナルジムの料金の目安はいくらですか？', answer: '公式サイト掲載の料金では、UNDEUX SUPERBODY 下北沢スタジオはスタンダードプラン月2回 21,300円です（税込・ALL会員）。lotus moon studio 下北沢は美ボディダイエット加圧コース（食事指導付き）初回16回 136,000円です（税込・女性専用の初回価格）。キャンペーン等で変動するため最新は各公式サイトでご確認ください。' },
  { question: '下北沢駅から近いジムはどこですか？', answer: '公式サイトの表記では、lotus moon studio 下北沢は京王井の頭線 下北沢駅西口から徒歩3分・小田急線 下北沢駅東口から徒歩4分、UNDEUX SUPERBODY 下北沢スタジオは下北沢駅から徒歩4分です。' },
  { question: '体験やカウンセリングは無料で受けられますか？', answer: 'UNDEUX SUPERBODY 下北沢スタジオは、初めての方は体験トレーニング（約60分）が0円で、カウンセリング（約30分）も無料です。lotus moon studio 下北沢は加圧トレーニング・ヨガの体験が5,000円で、体験当日に入会すると入会金11,000円が無料になります（2026年12月18日 各公式サイトで確認）。' },
  { question: '土日や夜に通えるジムはありますか？', answer: 'UNDEUX SUPERBODY 下北沢スタジオは8:00〜22:00・不定休です（ALL会員は土日祝も利用可）。lotus moon studio 下北沢は平日11:00〜22:00、土日祝9:00〜17:00です。' },
  { question: '初心者でも大丈夫ですか？', answer: 'はい。パーソナルジムはマンツーマン指導が基本のため、運動経験がなくても一人ひとりのレベルに合わせてメニューを組んでもらえます。不安な場合は体験時に運動歴を伝えてご相談ください。' },
]

export default function ShimokitazawaPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <main data-reveal className="pt-16 bg-white">
        <section className="bg-gradient-to-br from-ivory via-ivory to-sand py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-accent text-xs mb-2">更新日 2026年12月18日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-brand-text mb-4">
              下北沢の女性向けパーソナルジム<br className="hidden md:block" />おすすめ{gyms.length}選・料金比較
            </h1>
          </div>
        </section>

        <section className="bg-white py-3 border-b border-line">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <nav className="text-sm text-brand-light">
              <Link href="/" className="hover:text-accent transition">ホーム</Link>{' > '}
              <span className="text-brand-muted">下北沢</span>
            </nav>
          </div>
        </section>

        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-brand-muted leading-relaxed mb-6">本ページはG-PersonalGym編集部が作成しています。</p>
            <p className="text-brand-muted leading-relaxed mb-6">「下北沢で女性が通いやすいパーソナルジムを探している」「駅近で通いやすいジムが知りたい」という方のために、下北沢エリアの女性向けパーソナルジム{gyms.length}選をまとめました。掲載情報はすべて各ジムの公式サイトで確認したものです（2026年12月18日時点）。</p>
            <div className="bg-ivory border-l-4 border-accent p-6 mb-8">
              <h2 className="text-lg font-bold text-brand-text mb-4">こんな人におすすめ</h2>
              <ul className="space-y-2 text-brand-muted">
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>下北沢で女性向けのパーソナルジムを探している</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>駅近で通いやすいジムが良い</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>料金を比較して選びたい</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>体験を受けてから決めたい</span></li>
              </ul>
            </div>
          </div>
        </section>

        <AreaContext slug="shimokitazawa" />

        <WhyWomenOnly area="下北沢" />

        <PriceComparisonTable gyms={gyms} areaName="下北沢" />

        <section className="py-16 bg-ivory" id="gyms">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">下北沢のおすすめ女性向けパーソナルジム{gyms.length}選</h2>
            <div className="space-y-8">{gyms.map((gym, index) => (<GymCard key={index} gym={gym} index={index} />))}</div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">目的別の選び方</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">女性専用にこだわる</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・UNDEUX SUPERBODY 下北沢スタジオ</li></ul>
              </div>
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">月額制で始めやすい</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・UNDEUX SUPERBODY 下北沢スタジオ</li></ul>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-ivory">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-4 text-center">下北沢の料金一覧【2026年12月18日・公式サイト調べ】</h2>
            <p className="text-brand-light text-xs text-center mb-8">キャンペーン等により変動します。最新の料金は必ず各公式サイトでご確認ください。</p>
            <ul className="bg-white rounded-xl p-6 md:p-8 border border-line space-y-3">
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">UNDEUX SUPERBODY 下北沢スタジオ</span><span className="text-brand-muted text-sm">スタンダードプラン月2回 21,300円（税込・ALL会員）</span></li>
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">lotus moon studio 下北沢</span><span className="text-brand-muted text-sm">美ボディダイエット加圧コース（食事指導付き）初回16回 136,000円（税込・女性専用の初回価格）</span></li>
            </ul>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">下北沢で選ぶ際の注意点</h2>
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
            <p className="text-brand-muted leading-relaxed mb-4">下北沢エリアの女性向けパーソナルジム{gyms.length}選をご紹介しました。掲載内容はすべて各ジムの公式サイトで確認した情報です（2026年12月18日時点）。</p>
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
      <RelatedAreas currentSlug="shimokitazawa" />
      <SiteFooter />
    </>
  )
}
