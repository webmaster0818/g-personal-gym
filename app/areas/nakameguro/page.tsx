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
  ...pageUrlMeta('/areas/nakameguro/'),
  title: '中目黒の女性専用パーソナルジムおすすめ3選｜料金比較',
  description: '中目黒のおすすめ女性専用パーソナルジム3選を比較しています。zen place・かたぎり塾・Apple GYMの料金・口コミ・特徴を掲載しています。',
  keywords: '女性専用パーソナルジム,中目黒,おすすめ,料金,比較,ダイエット,ボディメイク',
}

const gyms = [
  {
    name: 'zen place pilates 中目黒スタジオ',
    price: '月4回 14,520円〜（税込）',
    trial: '体験レッスン1,000円',
    features: ['女性専用プランあり', 'ピラティス専門', '姿勢改善', 'マシンピラティス', '中目黒駅近'],
    description: '全国100店舗以上展開のピラティス専門スタジオです。マシンピラティスを活用した姿勢改善・インナーマッスル強化が得意です。中目黒のおしゃれな空間でリラックスしながらトレーニングです。',
    access: '東急東横線「中目黒駅」徒歩3分',
    address: '東京都目黒区上目黒（中目黒駅徒歩3分）',
    popularPlan: { name: 'マシンピラティス月4回プラン', description: '専用マシンを使ったピラティスで姿勢改善・体幹強化を図ります。', price: '月4回 14,520円〜（税込）' },
    options: ['マシンピラティス', 'マットピラティス', 'プライベートレッスン対応', '男女共用（女性8割）'],
    userProfile: { ageRange: '20代〜50代', genderRatio: '女性80% / 男性20%', purpose: ['姿勢改善', 'インナーマッスル強化', 'ボディメイク', 'リラックス'] },
    basicInfo: { hours: '9:00〜21:00', closed: '不定休', facilities: ['マシンピラティス', 'マットスペース', 'ロッカー'] },
  },
  {
    name: 'かたぎり塾 中目黒店',
    officialUrl: 'https://katagirijuku.jp/gyms/nakameguro',
    price: '月4回 33,000円（税込）',
    trial: '無料体験トレーニングあり',
    features: ['月額制', 'AI食事指導', '女性トレーナー在籍', 'リーズナブル', '中目黒駅近'],
    description: '全国展開のパーソナルジムチェーンです。月額制で続けやすい料金設定が人気です。AI食事指導など最新技術も活用しています。中目黒の落ち着いた雰囲気で無理なく通えます。',
    access: '東急東横線・東京メトロ日比谷線「中目黒駅」徒歩2分',
    address: '東京都目黒区上目黒2-12-13 前田ビル301号室',
    popularPlan: { name: '月4回プラン', description: '月額制のパーソナルトレーニングです。AIによる食事指導が付いています。', price: '月4回 33,000円（税込）' },
    options: ['AI食事指導', '月額制で始めやすい', '回数変更可能'],
    userProfile: { ageRange: '20代〜40代が中心', genderRatio: '女性70% / 男性30%', purpose: ['ダイエット', '体力向上', '健康維持', 'ボディメイク'] },
    basicInfo: { hours: '月〜金10:00〜22:00／土9:00〜21:00／日9:00〜20:00', closed: '公式サイトでご確認ください', facilities: ['個室', 'ロッカー'] },
  },
  {
    // 2027-01-02 に applegym.jp の /shop/nakameguro/・/price/・/faq/ で照合（公式に「女性専用」の記載なし）。🔁2027-02-01 入会金キャンペーン（1/31 まで）を見直す
    name: 'Apple GYM 中目黒店',
    officialUrl: 'https://applegym.jp/shop/nakameguro/',
    price: '月4回 11,440円〜（税込）',
    trial: '無料体験（40分）',
    features: ['月額制', '食事指導（オプション）', '子連れOK'],
    description: '月4回から通える月額制のパーソナルジムです。公式サイトに女性専用の記載はありません（2027年1月2日確認）。',
    access: '東急東横線・東京メトロ日比谷線「中目黒駅」西口 徒歩3分',
    address: '東京都目黒区上目黒3-1-14 メイツ中目黒707',
    popularPlan: { name: '月8回プラン', description: '1か月に8回通う月額制のプランです。公式サイトのよくある質問では、週2回のプランをすすめています。', price: '月22,880円（税込・1回あたり2,860円）' },
    options: ['月12回 34,320円', 'シューズのお預かり（有料）', '2027年1月31日まで入会金のキャンペーンあり（店舗ページは入会金半額〔15,000円お得〕または最大30,000円キャッシュバックで併用不可、料金ページは体験予約で入会金無料と、表記が異なるため予約時にご確認ください）'],
    userProfile: { ageRange: '公式に年代の記載なし', genderRatio: '公式に女性専用の記載なし', purpose: ['ダイエット', '姿勢改善', 'ボディメイク'] },
    basicInfo: { hours: '7:00〜21:25', closed: '水曜日（ほかに不定休あり）', facilities: ['シャワーなし（公式FAQ）'] },
  },
]

const faqs = [
  { question: '中目黒で女性専用のパーソナルジムはありますか？', answer: '本ページではzen place、かたぎり塾、Apple GYMを掲載しています。Apple GYM 中目黒店は、公式サイトに女性専用の記載がありません（2027年1月2日確認）。女性専用かどうかは、申し込み前に各公式サイトでご確認ください。' },
  { question: '中目黒のパーソナルジムの料金相場はいくらですか？', answer: '中目黒エリアのパーソナルジムは月額14,520円〜（zen place）やApple GYMの月4回11,440円〜（月8回22,880円）など、幅広い選択肢があります。' },
  { question: '中目黒でピラティスもできるパーソナルジムはどこですか？', answer: 'zen place pilates 中目黒スタジオでは、マシンピラティスを使った本格的なピラティストレーニングが受けられます。姿勢改善やインナーマッスル強化に効果的です。' },
]

export default function NakameguroPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <main data-reveal className="pt-16 bg-white">
        <section className="bg-gradient-to-br from-ivory via-ivory to-sand py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-accent text-xs mb-2">更新日 2026年04月29日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-brand-text mb-4">
              中目黒の女性専用パーソナルジム<br className="hidden md:block" />おすすめ{gyms.length}選・料金比較
            </h1>
          </div>
        </section>

        <section className="bg-white py-3 border-b border-line">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <nav className="text-sm text-brand-light">
              <Link href="/" className="hover:text-accent transition">ホーム</Link>{' > '}
              <span className="text-brand-muted">中目黒</span>
            </nav>
          </div>
        </section>

        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-brand-muted leading-relaxed mb-6">本ページはG-PersonalGym編集部が作成しています。</p>
            <p className="text-brand-muted leading-relaxed mb-6">「中目黒で女性専用のパーソナルジムを探している」「おしゃれなエリアで通いやすいジムが知りたい」という方のために、中目黒エリアでおすすめの女性向けパーソナルジム{gyms.length}選をまとめました。</p>
            <div className="bg-ivory border-l-4 border-accent p-6 mb-8">
              <h2 className="text-lg font-bold text-brand-text mb-4">こんな人におすすめ</h2>
              <ul className="space-y-2 text-brand-muted">
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>中目黒で女性専用パーソナルジムを探している</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>おしゃれな雰囲気のジムに通いたい</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>ピラティスも検討している</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>料金を比較して選びたい</span></li>
              </ul>
            </div>
          </div>
        </section>

        <AreaContext slug="nakameguro" />

        <WhyWomenOnly area="中目黒" />

        <PriceComparisonTable gyms={gyms} areaName="中目黒" />

        <section className="py-16 bg-ivory" id="gyms">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">中目黒のおすすめ女性向けパーソナルジム{gyms.length}選</h2>
            <div className="space-y-8">{gyms.map((gym, index) => (<GymCard key={index} gym={gym} index={index} />))}</div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-brand-text mb-6 text-center">まとめ</h2>
            <p className="text-brand-muted leading-relaxed mb-4">中目黒エリアの女性向けパーソナルジム{gyms.length}選をご紹介しました。</p>
            <p className="text-brand-muted leading-relaxed mb-4">姿勢改善ならzen place、コスパ重視ならApple GYMがおすすめです。</p>
            <p className="text-brand-muted leading-relaxed">まずは気になるジムの体験レッスンをご利用ください。</p>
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

        <section className="py-16 bg-gradient-to-r from-accent to-accent-dark text-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
            <h2 className="text-2xl font-bold mb-4">まずは無料カウンセリングから</h2>
            <p className="text-white/80 mb-8">複数のジムを比較し、ご自身に合ったジムをお選びください。</p>
            <Link href="/ranking/" className="inline-block bg-white text-accent px-10 py-4 text-sm font-bold rounded-full hover:bg-accent-tint transition-all">おすすめランキングを見る</Link>
          </div>
        </section>
        <IntentGuideLinks />
      </main>
      <RelatedAreas currentSlug="nakameguro" />
      <SiteFooter />
    </>
  )
}
