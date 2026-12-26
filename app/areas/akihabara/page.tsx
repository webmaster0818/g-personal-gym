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
  ...pageUrlMeta('/areas/akihabara/'),
  title: '秋葉原の女性専用パーソナルジムおすすめ2選｜料金比較',
  description: '秋葉原のおすすめ女性専用パーソナルジム2選を比較しています。24/7 Workout 秋葉原・神田店は月4回33,440円〜（税込）、7:00〜24:00に利用できます。料金と設備は2026年12月26日に公式サイトで確認しました。',
  keywords: '女性専用パーソナルジム,秋葉原,おすすめ,料金,比較,ダイエット,ボディメイク',
}

const gyms = [
  {
    name: 'Bodies 丸の内店',
    price: '月会費 5,970円〜（税込）',
    trial: '無料体験あり',
    features: ['女性専用', 'サーキットトレーニング', 'ゲルマニウム温浴', '月額制'],
    description: '女性専用のフィットネスです。1回30分のサーキットトレーニングで効率的に運動できます。2026年12月26日の時点で、公式のスタジオ一覧に丸の内・秋葉原の店舗は掲載されていません。ご利用の前に公式サイトで店舗をご確認ください。',
    access: '確認できません（公式のスタジオ一覧に丸の内・秋葉原の店舗の掲載なし・2026年12月26日確認）',
    address: '確認できません（公式のスタジオ一覧に掲載なし・2026年12月26日確認）',
    popularPlan: { name: 'レギュラー会員', description: 'サーキットトレーニング＋ゲルマニウム温浴が使い放題です。', price: '月会費 5,970円〜（税込）' },
    options: ['ゲルマニウム温浴', 'サーキットトレーニング', 'ランニング', 'ヨガプログラム'],
    userProfile: { ageRange: '20代〜50代', genderRatio: '女性100%', purpose: ['健康維持', '運動習慣', 'リラックス', 'ダイエット'] },
    basicInfo: { hours: '10:00〜21:00', closed: '施設定休日に準ずる', facilities: ['サーキットエリア', 'ゲルマニウム温浴', 'ロッカー'] },
  },
  {
    name: '24/7 Workout 秋葉原・神田店',
    officialUrl: 'https://247-sports.jp/workout/gym/kantou/tokyo/akihabarakanda.html',
    price: '固定プラン 月4回 33,440円／月8回 65,120円、フリープラン 月4回 36,784円／月8回 71,632円（税込）',
    trial: '無料カウンセリング',
    features: ['完全個室', 'マンツーマン', '入会金不要', '7:00〜24:00', '手ぶらで通える'],
    description: '完全個室でマンツーマンの指導を受けられるパーソナルジムです。1回50分で、曜日と時間を決めて通う固定プランと、日時を選べるフリープランがあります。食事は1日3食をとる方針です。公式の店舗ページに、女性専用であるという記載はありません。',
    access: '岩本町駅 徒歩3分',
    address: '東京都千代田区神田東紺屋町30 サンハイツ神田・北村ビル3F',
    popularPlan: { name: '固定プラン', description: '曜日と時間を決めて通う月額制のプランです。月4回・8回・12回・16回から選べます。', price: '月4回33,440円／月8回65,120円／月12回95,040円／月16回123,200円（税込）' },
    options: ['フリープラン 月4回36,784円／月8回71,632円／月12回104,544円／月16回135,520円（税込）', '一括プラン 1回10,450円〜（税込）', '全額返金制度（初回トレーニングから30日以内の申請など、3つの条件をすべて満たす場合）'],
    userProfile: { ageRange: '公式サイトでご確認ください', genderRatio: '公式サイトに女性専用の記載なし', purpose: ['ダイエット', 'ボディメイク'] },
    basicInfo: { hours: '7:00〜24:00（トレーナーの勤務時間によって変動する場合あり）', closed: '公式サイトでご確認ください', facilities: ['完全個室', 'シャワールーム', 'レンタルウェア・シューズ・タオル'] },
  },
]

const faqs = [
  { question: '秋葉原で女性専用のパーソナルジムはありますか？', answer: '当サイトでは、秋葉原エリアで女性専用のパーソナルジムを確認できていません。24/7 Workout 秋葉原・神田店は完全個室のマンツーマンですが、公式の店舗ページに女性専用の記載はありません。女性専用フィットネスのBodiesは、公式のスタジオ一覧に丸の内・秋葉原の店舗の掲載がありません（2026年12月26日確認）。' },
  { question: '秋葉原のパーソナルジムの料金はいくらですか？', answer: '24/7 Workout 秋葉原・神田店は、固定プランが月4回33,440円・月8回65,120円、フリープランが月4回36,784円・月8回71,632円です（いずれも税込・1回50分・入会金不要・2026年12月26日に公式サイトで確認）。' },
  { question: '秋葉原で夜遅くまで営業しているジムはどこですか？', answer: '24/7 Workout 秋葉原・神田店の対応時間は7:00〜24:00です。トレーナーの勤務時間によって変動する場合があります。' },
  { question: '手ぶらで通えますか？', answer: '24/7 Workoutでは、ウェア・靴下・シューズ・タオルなどを借りられます。シャワールームもあります（2026年12月26日に公式サイトで確認）。' },
]

export default function AkihabaraPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <main data-reveal className="pt-16 bg-white">
        <section className="bg-gradient-to-br from-ivory via-ivory to-sand py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-accent text-xs mb-2">更新日 2026年12月26日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-brand-text mb-4">
              秋葉原の女性専用パーソナルジム<br className="hidden md:block" />おすすめ{gyms.length}選・料金比較
            </h1>
          </div>
        </section>

        <section className="bg-white py-3 border-b border-line">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <nav className="text-sm text-brand-light">
              <Link href="/" className="hover:text-accent transition">ホーム</Link>{' > '}
              <span className="text-brand-muted">秋葉原</span>
            </nav>
          </div>
        </section>

        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-brand-muted leading-relaxed mb-6">本ページはG-PersonalGym編集部が作成しています。</p>
            <p className="text-brand-muted leading-relaxed mb-6">「秋葉原で女性専用のパーソナルジムを探している」「駅近で手軽に通えるジムが知りたい」という方のために、秋葉原エリアでおすすめの女性向けパーソナルジム{gyms.length}選をまとめました。</p>
            <div className="bg-ivory border-l-4 border-accent p-6 mb-8">
              <h2 className="text-lg font-bold text-brand-text mb-4">こんな人におすすめ</h2>
              <ul className="space-y-2 text-brand-muted">
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>秋葉原で女性専用パーソナルジムを探している</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>駅近で通いやすいジムが良い</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>短時間で効率的にトレーニングしたい</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>料金を比較して選びたい</span></li>
              </ul>
            </div>
          </div>
        </section>

        <AreaContext slug="akihabara" />

        <WhyWomenOnly area="秋葉原" />

        <PriceComparisonTable gyms={gyms} areaName="秋葉原" />

        <section className="py-16 bg-ivory" id="gyms">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">秋葉原のおすすめ女性向けパーソナルジム{gyms.length}選</h2>
            <div className="space-y-8">{gyms.map((gym, index) => (<GymCard key={index} gym={gym} index={index} />))}</div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-brand-text mb-6 text-center">まとめ</h2>
            <p className="text-brand-muted leading-relaxed mb-4">秋葉原エリアの女性向けパーソナルジム{gyms.length}選をご紹介しました。</p>
            <p className="text-brand-muted leading-relaxed mb-4">24/7 Workout 秋葉原・神田店は、月4回33,440円（税込）からの月額制で、7:00〜24:00に利用できます。Bodiesは、公式のスタジオ一覧に丸の内・秋葉原の店舗の掲載がないため、ご利用の前に公式サイトをご確認ください。</p>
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
      <RelatedAreas currentSlug="akihabara" />
      <SiteFooter />
    </>
  )
}
