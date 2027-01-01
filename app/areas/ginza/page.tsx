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
import { COST_MARKET_CHECKED, MARKET, yen } from '@/data/costMarket'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  ...pageUrlMeta('/areas/ginza/'),
  title: '銀座の女性専用パーソナルジムおすすめ3選｜料金比較',
  description: '銀座の女性向けパーソナルジム3選の料金を2026年11月15日に公式で確認。UNDEUX 銀座スタジオは月2回21,300円、エクササイズコーチは月4回17,600円、リボーンマイセルフ東京店は2ヶ月16回220,000円（税込）。3店とも体験無料です。',
  keywords: '女性専用パーソナルジム,銀座,おすすめ,料金,比較,ダイエット,ボディメイク',
}

const gyms = [
  {
    name: 'UNDEUX SUPERBODY 銀座スタジオ',
    officialUrl: 'https://www.diet-undeux.jp/studio/ginza/',
    price: 'スタンダードプラン月2回 21,300円〜（税込）',
    trial: '体験レッスン0円',
    features: ['女性専用', '食事管理付き', '初月宅配食30食無料（コミット）', '銀座一丁目駅徒歩1分'],
    description: '銀座一丁目駅から徒歩1分です。食事管理付きの女性専用パーソナルジムです（コミットプランは初月に宅配食30食無料）。',
    access: '有楽町線「銀座一丁目駅」徒歩1分・各線「銀座駅」徒歩3分',
    address: '東京都中央区銀座2-8-19 FPG links 3F',
    popularPlan: { name: 'コミットプラン', description: 'トレーニング月6回と栄養士による毎日の食事管理を組み合わせた月額制プランです（全店共通価格）。', price: '月額79,200円' },
    options: ['ウェアレンタル無料', 'タオル完備', '食事指導あり'],
    userProfile: { ageRange: '20代〜40代が中心', genderRatio: '女性100%', purpose: ['ダイエット', 'ボディメイク', '姿勢改善'] },
    basicInfo: { hours: '8:00〜22:00', closed: '不定休', facilities: ['シャワールーム', 'レンタルシューズ・ウェア（手ぶらOK）'] },
  },
  {
    name: 'リボーンマイセルフ 東京店',
    officialUrl: 'https://www.shapes-international.co.jp/store/tokyo/',
    price: 'ショートコース2ヶ月16回 220,000円（税込）',
    trial: '無料カウンセリング',
    features: ['女性専用', '女性トレーナーのみ', '日本橋エリア'],
    description: '銀座近くの日本橋に位置する女性専用ジムです。トレーナー全員女性です。',
    access: '「日本橋駅」A6・A7出口 徒歩1分',
    address: '東京都中央区日本橋2-1-20 ディア日本橋タワー12階',
    popularPlan: { name: '人気プラン', description: '銀座近くの日本橋に位置する女性専用ジムです。トレーナー全員女性です。', price: '2ヶ月16回 220,000円／3ヶ月24回 303,600円（税込）。入会金22,000円は初回限定キャンペーンで0円' },
    options: ['ウェアレンタル無料', 'タオル完備', '食事指導あり'],
    userProfile: { ageRange: '20代〜40代が中心', genderRatio: '女性100%', purpose: ['ダイエット', 'ボディメイク', '姿勢改善'] },
    basicInfo: { hours: '平日10:00〜22:00／土日祝9:00〜19:00', closed: '公式サイトでご確認ください', facilities: ['完全個室', 'シャワー', 'ロッカー'] },
  },
  {
    name: 'エクササイズコーチ 銀座店',
    officialUrl: 'https://exercisecoach.co.jp/store/ginza/',
    price: '月4回 17,600円（税込・スタンダード）／平日12〜17時のデイプランは14,960円',
    trial: '無料体験あり',
    features: ['AI主導', '1回20分', '低価格'],
    description: 'AI主導20分トレーニングです。銀座駅C5・C7出口直結です。',
    access: '東京メトロ「銀座駅」C5・C7出口直結（徒歩1分）',
    address: '東京都中央区銀座4-1 西銀座B2階',
    popularPlan: { name: '人気プラン', description: 'AI主導20分トレーニングです。銀座駅C5・C7出口直結です。', price: '月4回 17,600円（税込・スタンダード）／平日12〜17時のデイプランは14,960円' },
    options: ['ウェアレンタル無料', 'タオル完備', '食事指導あり'],
    userProfile: { ageRange: '20代〜40代が中心', genderRatio: '男女利用可（比率は公式サイトでご確認ください）', purpose: ['ダイエット', 'ボディメイク', '姿勢改善'] },
    basicInfo: { hours: '平日10:00〜22:00／土日祝10:00〜20:00', closed: '年中無休', facilities: ['シャワーなし（公式FAQ）', 'ウェア・タオル無料レンタル'] },
  }
]

const faqs = [
  { question: '銀座で女性専用のパーソナルジムはどこがおすすめですか？', answer: 'UNDEUX SUPERBODY 銀座スタジオ、エクササイズコーチ 銀座店が銀座で人気の女性向けパーソナルジムです。それぞれ特徴が異なるので、体験レッスンで比較するのがおすすめです。' },
  { question: '銀座のパーソナルジムの料金相場はいくらですか？', answer: `掲載店では、2ヶ月コースはリボーンマイセルフ 東京店（日本橋）が16回220,000円、月額制はエクササイズコーチ 銀座店が月4回17,600円（1回20分・平日12〜17時のデイプランは14,960円）、UNDEUX SUPERBODY 銀座スタジオが月4回34,800円（平日9〜18時のDAY会員は30,300円）です（税込・2027年1月1日に各公式サイトで確認）。当サイトが公式料金を確認した女性専用${MARKET.womenCount}社（ビーコンセプト・OUTLINE・リボーンマイセルフ）の2ヶ月コースは、店舗やプランにより${yen(MARKET.womenMin)}〜${yen(MARKET.womenMax)}です（税込・${COST_MARKET_CHECKED}確認）。` },
  { question: '初心者でも大丈夫ですか？', answer: 'はい、全ジムで初心者歓迎です。パーソナルジムはマンツーマン指導なので、運動経験がなくても安心して始められます。' },
  { question: '体験レッスンは無料で受けられますか？', answer: 'ジムによって異なります。無料カウンセリングや無料体験を実施しているジムも多いので、まずはお気軽にお問い合わせください。' },
  { question: '食事指導はありますか？', answer: 'ほとんどのパーソナルジムで食事指導が含まれています。LINEでの日々のサポートが一般的です。' },
  { question: 'ウェアは必要ですか？', answer: 'ほとんどのジムでウェア・タオルの無料レンタルがあります。手ぶらで通えるジムが大半を占めます。' },
  { question: '銀座駅から近いジムはどこですか？', answer: 'UNDEUX SUPERBODY 銀座スタジオ（銀座一丁目駅 徒歩1分）、エクササイズコーチ 銀座店（銀座駅 C5・C7出口直結）が駅から近いジムです。' },
  { question: '子連れで通えるジムはどこですか？', answer: 'UNDEUX SUPERBODYは公式FAQで「お子様の同伴可能」と案内しています（トレーニングブースは完全個室ではなく、一人ずつのスペースを確保。2026年11月5日確認）。ほかのジムは事前にお問い合わせください。' },
]

export default function GinzaPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <main data-reveal className="pt-16 bg-white">
        <section className="bg-gradient-to-br from-ivory via-ivory to-sand py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-accent text-xs mb-2">更新日 2027年1月1日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-brand-text mb-4">
              銀座の女性専用パーソナルジム<br className="hidden md:block" />おすすめ{gyms.length}選・料金比較
            </h1>
          </div>
        </section>
        <section className="bg-white py-3 border-b border-line">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <nav className="text-sm text-brand-light"><Link href="/" className="hover:text-accent transition">ホーム</Link>{' > '}<span className="text-brand-muted">銀座</span></nav>
          </div>
        </section>
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-brand-muted leading-relaxed mb-6">本ページはG-PersonalGym編集部が作成しています。</p>
            <p className="text-brand-muted leading-relaxed mb-6">「銀座で女性専用のパーソナルジムを探している」という方のために、銀座エリアでおすすめの女性向けパーソナルジム{gyms.length}選をまとめました。</p>
            <div className="bg-ivory border-l-4 border-accent p-6 mb-8">
              <h2 className="text-lg font-bold text-brand-text mb-4">こんな人におすすめ</h2>
              <ul className="space-y-2 text-brand-muted">
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>銀座で女性専用パーソナルジムを探している</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>駅近で通いやすいジムが良い</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>料金を比較して選びたい</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>食事指導も受けたい</span></li>
              </ul>
            </div>
          </div>
        </section>
        <AreaContext slug="ginza" />

        <WhyWomenOnly area="銀座" />

        <PriceComparisonTable gyms={gyms} areaName="銀座" />
        <section className="py-16 bg-ivory" id="gyms">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">銀座のおすすめ女性向けパーソナルジム{gyms.length}選</h2>
            <div className="space-y-8">{gyms.map((gym, index) => (<GymCard key={index} gym={gym} index={index} />))}</div>
          </div>
        </section>
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">銀座の料金相場</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 border border-line">
                <h3 className="font-bold text-brand-text mb-3">2ヶ月集中コース</h3>
                <p className="text-3xl font-bold text-accent mb-2">220,000円</p>
                <p className="text-sm text-brand-muted">リボーンマイセルフ 東京店（日本橋）の16回コースです（税込・2027年1月1日確認）。入会金は、エクササイズコーチ19,800円・リボーンマイセルフ22,000円は、どちらも初回限定キャンペーンで0円です。UNDEUX SUPERBODYは店舗ページに記載がありません。当サイトが公式料金を確認した女性専用{MARKET.womenCount}社の2ヶ月コースは{yen(MARKET.womenMin)}〜{yen(MARKET.womenMax)}です（{COST_MARKET_CHECKED}確認）。内訳は<Link href="/cost/" className="text-accent underline underline-offset-2">料金相場ガイド</Link>に掲載しています。</p>
              </div>
              <div className="bg-white rounded-xl p-6 border border-line">
                <h3 className="font-bold text-brand-text mb-3">月額制</h3>
                <p className="text-3xl font-bold text-accent mb-2">月4回 17,600円〜</p>
                <p className="text-sm text-brand-muted">エクササイズコーチ 銀座店（1回20分）は17,600円、平日12〜17時のデイプランは14,960円です。UNDEUX SUPERBODY（1回50分）は34,800円、平日9〜18時のDAY会員は30,300円です（税込・2027年1月1日確認）。</p>
              </div>
            </div>
          </div>
        </section>
        <section className="py-16 bg-ivory">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">銀座で選ぶ際の注意点</h2>
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 border border-line">
                <h3 className="text-lg font-bold text-brand-text mb-3">体験レッスンは2〜3ジムで比較</h3>
                <p className="text-brand-muted leading-relaxed">最低2〜3ジムの体験に行って、トレーナーとの相性や雰囲気を比較してから決めることをおすすめします。</p>
              </div>
              <div className="bg-white rounded-xl p-6 border border-line">
                <h3 className="text-lg font-bold text-brand-text mb-3">総額で比較する</h3>
                <p className="text-brand-muted leading-relaxed">コース料金だけでなく、入会金・オプション費用も含めた総額で比較することをおすすめします。キャンペーンにより入会金が無料になる場合も少なくありません。</p>
              </div>
              <div className="bg-white rounded-xl p-6 border border-line">
                <h3 className="text-lg font-bold text-brand-text mb-3">通いやすさを重視</h3>
                <p className="text-brand-muted leading-relaxed">継続が最も大切です。自宅や職場から通いやすい場所のジムを選ぶことをおすすめします。</p>
              </div>
            </div>
          </div>
        </section>
        <section className="py-16 bg-white">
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
        <section className="py-16 bg-ivory">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">よくある質問</h2>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="border border-line rounded-xl overflow-hidden bg-white">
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
            <p className="text-brand-muted leading-relaxed mb-4">銀座エリアの女性向けパーソナルジム{gyms.length}選をご紹介しました。</p>
            <p className="text-brand-muted leading-relaxed mb-4">まずは気になるジムの体験レッスンをご利用ください。複数のジムを比較し、ご自身に合ったジムをお選びください。</p>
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
      <RelatedAreas currentSlug="ginza" />
      <SiteFooter />
    </>
  )
}
