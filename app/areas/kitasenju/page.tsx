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
  ...pageUrlMeta('/areas/kitasenju/'),
  title: '北千住の女性専用パーソナルジムおすすめ3選｜料金比較',
  description: '北千住のおすすめ女性専用パーソナルジム3選を比較しています。OUTLINE・Apple GYMなど人気ジムの料金・口コミ・特徴を掲載しています。',
  keywords: '女性専用パーソナルジム,北千住,おすすめ,料金,比較,ダイエット,ボディメイク',
}

const gyms = [
  {
    name: 'OUTLINE 北千住店',
    officialUrl: 'https://www.outline-gym.com/gym/kitasenju',
    price: '16回 184,800円〜（税込）',
    trial: '無料カウンセリング',
    features: ['女性専用', '完全個室', '生涯サポート無料', 'ベビーサークル完備', 'お子さま連れOK'],
    description: '生涯無料アフターサポートが特徴です。北千住駅から徒歩圏内の好立地です。完全個室・ベビーサークル完備で産後ママも安心して通えます。',
    access: '北千住駅徒歩4分',
    address: '東京都足立区千住1-18-14 OM.S102',
    popularPlan: { name: '16回コース', description: '完全個室でのマンツーマントレーニングです。卒業後も生涯無料のアフターサポートを受けられます。', price: '16回 184,800円〜（税込）' },
    options: ['生涯無料アフターサポート', 'ベビーサークル完備', 'ウェアレンタル無料', 'よもぎ蒸し', '高級アミノ酸提供'],
    userProfile: { ageRange: '20代〜40代が中心', genderRatio: '女性100%', purpose: ['ダイエット', 'ボディメイク', '産後ダイエット', 'リバウンド防止'] },
    basicInfo: { hours: '9:00〜23:00', closed: '不定休', facilities: ['完全個室', 'ベビーサークル'] },
  },
  {
    // 2027-01-02 に applegym.jp の /shop/kitasenju/・/price/・/faq/ で照合（公式に「女性専用」の記載なし）。🔁2027-02-01 入会金キャンペーン（1/31 まで）を見直す
    name: 'Apple GYM 北千住店',
    officialUrl: 'https://applegym.jp/shop/kitasenju/',
    price: '月4回 11,440円〜（税込・共用設備費330円が別途）',
    trial: '無料体験（40分）',
    features: ['月額制', '完全個室', '食事指導（オプション）', '子連れOK'],
    description: '月4回から通える月額制のパーソナルジムです。最大2名までの「個別指導」と、完全マンツーマンの「プレミアム」から選べます。公式サイトに女性専用の記載はありません（2027年1月2日確認）。',
    access: 'JR・東京メトロ日比谷線「北千住駅」東口 徒歩2分／千代田線 3番出口 徒歩3分',
    address: '東京都足立区千住旭町40-23 中里ビル3階',
    popularPlan: { name: '月8回プラン', description: '1か月に8回通う月額制のプランです。公式サイトのよくある質問では、週2回のプランをすすめています。', price: '月22,880円（税込・1回あたり2,860円）' },
    options: ['月12回 34,320円', 'プレミアム（完全マンツーマン）月4回 14,850円／月8回 29,700円／月12回 44,550円', 'シューズのお預かり（有料）', '2027年1月31日まで入会金のキャンペーンあり（店舗ページは入会金半額〔15,000円お得〕または最大30,000円キャッシュバックで併用不可、料金ページは体験予約で入会金無料と、表記が異なるため予約時にご確認ください）'],
    userProfile: { ageRange: '公式に年代の記載なし', genderRatio: '公式に女性専用の記載なし', purpose: ['ダイエット', '姿勢改善', 'ボディメイク'] },
    basicInfo: { hours: '9:00〜21:25', closed: '水曜日（ほかに不定休あり）', facilities: ['完全個室', 'シャワーなし（公式FAQ）'] },
  },
  {
    name: 'かたぎり塾 北千住店',
    officialUrl: 'https://katagirijuku.jp/gyms/kita-senju',
    price: '月4回 33,000円（税込）',
    trial: '無料体験トレーニングあり',
    features: ['月額制', 'AI食事指導', '女性トレーナー在籍', 'リーズナブル', '北千住駅近'],
    description: '全国展開のパーソナルジムチェーンです。月額制で続けやすく、AI食事指導も活用しています。北千住駅近くの便利な立地です。',
    access: '千代田線「北千住駅」徒歩4分',
    address: '東京都足立区千住2-34 大久保・渡沼ビル501号室',
    popularPlan: { name: '月4回プラン', description: '月額制のパーソナルトレーニングです。AIによる食事指導が付いています。', price: '月4回 33,000円（税込）' },
    options: ['月2プラン 17,050円（税込・新規入会者限定・2026年11月4日 公式確認）', 'AI食事指導', '月額制で始めやすい', '回数変更可能'],
    userProfile: { ageRange: '20代〜40代が中心', genderRatio: '女性70% / 男性30%', purpose: ['ダイエット', '体力向上', '健康維持', 'ボディメイク'] },
    basicInfo: { hours: '平日10:00〜22:00／日9:00〜20:00', closed: '月・木・土', facilities: ['個室', 'ロッカー'] },
  },
]

const faqs = [
  { question: '北千住で女性専用のパーソナルジムはありますか？', answer: 'はい、北千住エリアにはOUTLINEなどの女性専用パーソナルジムがあります。Apple GYM 北千住店は、公式サイトに女性専用の記載がありません（2027年1月2日確認）。' },
  { question: '北千住のパーソナルジムの料金相場はいくらですか？', answer: '北千住エリアの料金はApple GYM（月4回11,440円〜・月8回22,880円）からOUTLINE（184,800円〜）まで幅広い選択肢があります。' },
  { question: '北千住で子連れで通えるジムはどこですか？', answer: 'OUTLINE北千住店はベビーサークルを完備しており、お子様連れでも利用できます。' },
]

export default function KitasenjuPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <main data-reveal className="pt-16 bg-white">
        <section className="bg-gradient-to-br from-ivory via-ivory to-sand py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-accent text-xs mb-2">更新日 2026年04月29日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-brand-text mb-4">
              北千住の女性専用パーソナルジム<br className="hidden md:block" />おすすめ{gyms.length}選・料金比較
            </h1>
          </div>
        </section>

        <section className="bg-white py-3 border-b border-line">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <nav className="text-sm text-brand-light">
              <Link href="/" className="hover:text-accent transition">ホーム</Link>{' > '}
              <span className="text-brand-muted">北千住</span>
            </nav>
          </div>
        </section>

        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-brand-muted leading-relaxed mb-6">本ページはG-PersonalGym編集部が作成しています。</p>
            <p className="text-brand-muted leading-relaxed mb-6">「北千住で女性専用のパーソナルジムを探している」「駅近で通いやすいジムが知りたい」という方のために、北千住エリアでおすすめの女性向けパーソナルジム{gyms.length}選をまとめました。</p>
            <div className="bg-ivory border-l-4 border-accent p-6 mb-8">
              <h2 className="text-lg font-bold text-brand-text mb-4">こんな人におすすめ</h2>
              <ul className="space-y-2 text-brand-muted">
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>北千住で女性専用パーソナルジムを探している</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>駅近で通いやすいジムが良い</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>下半身痩せに力を入れたい</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>料金を比較して選びたい</span></li>
              </ul>
            </div>
          </div>
        </section>

        <AreaContext slug="kitasenju" />

        <WhyWomenOnly area="北千住" />

        <PriceComparisonTable gyms={gyms} areaName="北千住" />

        <section className="py-16 bg-ivory" id="gyms">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">北千住のおすすめ女性向けパーソナルジム{gyms.length}選</h2>
            <div className="space-y-8">{gyms.map((gym, index) => (<GymCard key={index} gym={gym} index={index} />))}</div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-brand-text mb-6 text-center">まとめ</h2>
            <p className="text-brand-muted leading-relaxed mb-4">北千住エリアの女性向けパーソナルジム{gyms.length}選をご紹介しました。</p>
            <p className="text-brand-muted leading-relaxed mb-4">コスパと生涯サポートならOUTLINE、リーズナブルに始めるならApple GYMがおすすめです。</p>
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
      <RelatedAreas currentSlug="kitasenju" />
      <SiteFooter />
    </>
  )
}
