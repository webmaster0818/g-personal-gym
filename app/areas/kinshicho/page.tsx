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
  ...pageUrlMeta('/areas/kinshicho/'),
  title: '錦糸町の女性専用パーソナルジムおすすめ2選｜料金比較',
  description: '錦糸町で女性が通えるパーソナルジム2選を比較しています。女性専用のビーコンセプト（2ヶ月18回 179,685円）とApple GYM（月4回 11,440円〜）の料金・体験・アクセスを、2027年1月2日に各公式サイトで確認して掲載しています。',
  keywords: '女性専用パーソナルジム,錦糸町,おすすめ,料金,比較,ダイエット,ボディメイク',
}

// 2027-01-02 照合。ビーコンセプト=b-concept.tokyo の /clublist/kinshicho/・/course/、Apple GYM=applegym.jp の /shop/kinshicho/・/price/・/faq/・/reason/
// Apple GYM は公式に「女性専用」「女性専用プラン」の記載なし。旧「8回 49,280円〜」「ウェアレンタル無料」「芸能人御用達」「徒歩4分」「7:00〜23:00」は公式の値と違うため差し替え・削除
// 🔁2027-02-01: Apple GYM の入会金キャンペーン（1月31日まで）を見直す（data/areaQuickPrices.ts の kinshicho も）
const gyms = [
  {
    name: 'ビーコンセプト 錦糸町店',
    officialUrl: 'https://b-concept.tokyo/clublist/kinshicho/',
    price: '2ヶ月18回 179,685円〜（税込）',
    trial: '無料カウンセリング',
    features: ['女性専用', '下半身特化', '医師×トレーナー共同開発', '託児所費用補助', '完全個室'],
    description: '下半身・太もも痩せに特化した女性専用のパーソナルジムです。医師とトレーナーが共同開発した脚やせメソッドで、2ヶ月の集中プログラムを行います。普段利用している託児所の費用の補助があり、ベビーカーでの入店もできます。',
    access: 'JR「錦糸町駅」徒歩6分',
    address: '東京都墨田区錦糸1-11-2 日本住宅錦糸町ビル501',
    popularPlan: { name: '太ももダイエットプログラム', description: '医師×トレーナー共同開発の脚やせメソッドです。1回60分のトレーニングを2ヶ月で行う集中プログラムです。', price: '2ヶ月18回 179,685円〜（税込・入会金0円）' },
    options: ['トライアルプラン 4回 44,000円（入会金38,500円はカウンセリング当日の入会で0円）', '託児所費用の補助（1回1,000円まで）', 'ウェア・シューズ・タオルの無料レンタル', '分割払い 月々4,991円〜（36回払いの場合）'],
    userProfile: { ageRange: '公式に年代の記載なし', genderRatio: '女性100%（女性専用）', purpose: ['太もも痩せ', 'ヒップアップ', '産後ダイエット', '美脚'] },
    basicInfo: { hours: '7:00〜23:00（月〜日）', closed: '公式に定休日の記載なし', facilities: ['完全個室', 'シャワー', 'アメニティ', 'お子様連れ可'] },
  },
  {
    name: 'Apple GYM 錦糸町店',
    officialUrl: 'https://applegym.jp/shop/kinshicho/',
    price: '月4回 11,440円〜（税込・共用設備費330円が別途）',
    trial: '無料体験（40分）',
    features: ['月額制', '海外式ボディメイク', '食事指導（オプション）', '子連れOK'],
    description: '月4回から通える月額制のパーソナルジムです。最大2名までの「個別指導」と、完全マンツーマンの「プレミアム」から選べます。公式サイトに女性専用の記載はありません。',
    access: 'JR「錦糸町駅」北口 徒歩3分／半蔵門線「錦糸町駅」3番出口 徒歩2分',
    address: '東京都墨田区錦糸4-14 本間ビル4F',
    popularPlan: { name: '個別指導 月8回', description: '最大2名までの直接指導です。公式サイトのよくある質問では、週2回のプランをすすめています。', price: '月22,880円（税込・1回あたり2,860円）' },
    options: ['個別指導 月12回 34,320円', 'プレミアム（完全マンツーマン）月4回 14,850円／月8回 29,700円／月12回 44,550円', 'シューズのお預かり（有料）', '2027年1月31日まで入会金のキャンペーンあり（店舗ページは入会金半額〔15,000円お得〕または最大30,000円キャッシュバックで併用不可、料金ページは体験予約で入会金無料と、表記が異なるため予約時にご確認ください）'],
    userProfile: { ageRange: '公式に年代の記載なし', genderRatio: '公式に女性専用の記載なし', purpose: ['ダイエット', '姿勢改善', 'ボディメイク'] },
    basicInfo: { hours: '9:00〜21:25', closed: '水曜日（ほかに不定休あり）', facilities: ['更衣室', 'ウォーターサーバー', 'シャワーなし（公式FAQ）', '近くに駐車場あり'] },
  },
]

const faqs = [
  { question: '錦糸町で女性専用のパーソナルジムはありますか？', answer: '掲載している2つのジムのうち、女性専用はビーコンセプト 錦糸町店です。JR錦糸町駅から徒歩6分で、全店舗が完全個室です。Apple GYM 錦糸町店は、公式サイトに女性専用の記載がありません（2027年1月2日に各公式サイトで確認）。' },
  { question: '錦糸町のパーソナルジムの料金相場はいくらですか？', answer: '月額制のApple GYM 錦糸町店は、最大2名の個別指導が月4回 11,440円・月8回 22,880円、完全マンツーマンのプレミアムが月4回 14,850円です（共用設備費330円が別途）。2ヶ月の集中型のビーコンセプト 錦糸町店は、18回で179,685円です（いずれも税込・2027年1月2日確認）。' },
  { question: '錦糸町で下半身痩せに特化したジムはどこですか？', answer: 'ビーコンセプト 錦糸町店です。公式サイトで「下半身・太もも痩せに特化した女性向けパーソナルトレーニングジム」と案内しており、医師とトレーナーが共同開発した脚やせメソッドで指導します。' },
  { question: '錦糸町で子連れで通えるジムはどこですか？', answer: 'どちらのジムも公式サイトで子連れに対応すると案内しています。ビーコンセプト 錦糸町店はベビーカーごと入店でき、普段利用している託児所の費用を1回1,000円まで補助します。Apple GYM 錦糸町店は店舗ページに「子連れOK」と記載しています。' },
  { question: '体験やカウンセリングは無料ですか？', answer: 'Apple GYM 錦糸町店の体験は無料で、所要時間は40分です。ビーコンセプト 錦糸町店はカウンセリングが無料で、当日に体験トレーニングも受けられます。体験トレーニングの料金は店舗ページに記載がないため、予約時にご確認ください。' },
]

export default function KinshichoPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <main data-reveal className="pt-16 bg-white">
        <section className="bg-gradient-to-br from-ivory via-ivory to-sand py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-accent text-xs mb-2">更新日 2027年01月02日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-brand-text mb-4">
              錦糸町の女性専用パーソナルジム<br className="hidden md:block" />おすすめ{gyms.length}選・料金比較
            </h1>
          </div>
        </section>

        <section className="bg-white py-3 border-b border-line">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <nav className="text-sm text-brand-light">
              <Link href="/" className="hover:text-accent transition">ホーム</Link>{' > '}
              <span className="text-brand-muted">錦糸町</span>
            </nav>
          </div>
        </section>

        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-brand-muted leading-relaxed mb-6">本ページはG-PersonalGym編集部が作成しています。</p>
            <p className="text-brand-muted leading-relaxed mb-6">「錦糸町で女性専用のパーソナルジムを探している」「駅近で通いやすいジムが知りたい」という方のために、錦糸町駅から徒歩圏内のパーソナルジム{gyms.length}選をまとめました。女性専用はビーコンセプト 錦糸町店で、Apple GYM 錦糸町店は公式サイトに女性専用の記載がありません。掲載情報は、2027年1月2日に各ジムの公式サイトで確認したものです。</p>
            <div className="bg-ivory border-l-4 border-accent p-6 mb-8">
              <h2 className="text-lg font-bold text-brand-text mb-4">こんな人におすすめ</h2>
              <ul className="space-y-2 text-brand-muted">
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>錦糸町で女性専用パーソナルジムを探している</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>駅近で通いやすいジムが良い</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>料金を比較して選びたい</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>子連れで通いたい</span></li>
              </ul>
            </div>
          </div>
        </section>

        <AreaContext slug="kinshicho" />

        <WhyWomenOnly area="錦糸町" />

        <PriceComparisonTable gyms={gyms} areaName="錦糸町" />

        <section className="py-16 bg-ivory" id="gyms">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">錦糸町のおすすめ女性向けパーソナルジム{gyms.length}選</h2>
            <div className="space-y-8">{gyms.map((gym, index) => (<GymCard key={index} gym={gym} index={index} />))}</div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-brand-text mb-6 text-center">まとめ</h2>
            <p className="text-brand-muted leading-relaxed mb-4">錦糸町エリアの女性向けパーソナルジム{gyms.length}選をご紹介しました。</p>
            <p className="text-brand-muted leading-relaxed mb-4">女性専用の完全個室で下半身を集中的に鍛えたい方にはビーコンセプト 錦糸町店、月額制で費用を抑えて続けたい方にはApple GYM 錦糸町店が候補になります。</p>
            <p className="text-brand-muted leading-relaxed">料金やキャンペーンは変わることがあるため、公式サイトで最新の情報を確認のうえ、体験やカウンセリングをご利用ください。</p>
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
      <RelatedAreas currentSlug="kinshicho" />
      <SiteFooter />
    </>
  )
}
