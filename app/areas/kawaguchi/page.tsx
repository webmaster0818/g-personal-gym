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
  ...pageUrlMeta('/areas/kawaguchi/'),
  title: '川口の女性向けパーソナルジムおすすめ2選｜料金比較',
  description: '川口の女性専用パーソナルジム2選を比較しています。リボーンマイセルフ 川口店・Brillio 川口店の月額料金・体験・住所・営業時間・子連れの可否を2026年12月28日に各公式サイトで確認して掲載しています。',
  keywords: '女性専用パーソナルジム,川口,埼玉,おすすめ,料金,比較,ダイエット,ボディメイク',
}

const gyms = [
  {
    name: 'リボーンマイセルフ 川口店',
    officialUrl: 'https://www.shapes-international.co.jp/store/kawaguchi/',
    price: '月2回 10,450円／月4回 19,800円／月8回 35,200円（税込・1回30分・入会金22,000円）',
    trial: '無料カウンセリング・体験トレーニング 0円（約90分）',
    features: ['女性専用', 'トレーナー全員女性', '専属トレーナー制', 'ウェア・タオル無料'],
    description: 'トレーナーも利用者も女性のみのパーソナルジムです。入会から同じトレーナーが担当し、ウェアとタオルは無料で借りられます。シャワーはなく、更衣室は1人ずつ分かれています。公式サイトのよくある質問では、お子様の入店は断っていると案内しています。同じ店舗に女性専用マシンピラティス「Hain pilates」が併設されています。',
    access: 'JR川口駅東口 徒歩4分',
    address: '埼玉県川口市栄町3-9-18 THE KINDAI 17 KAWAGUCHI 4階4A',
    popularPlan: { name: '月額プラン', description: '1回30分の月額制パーソナルトレーニングです。', price: '月4回 19,800円（税込）' },
    options: ['月6回 28,050円（税込）', 'デイタイム（平日12:00〜16:00）月2回 8,360円・月4回 15,840円・月6回 22,440円・月8回 28,160円（税込）', '初回限定キャンペーン 入会金22,000円→0円（期限の記載なし）', '解約は希望月の10日までに店舗で手続き'],
    userProfile: { ageRange: '公式サイトでご確認ください', genderRatio: '女性100%（女性専用）', purpose: ['ダイエット', 'ボディメイク'] },
    basicInfo: { hours: '平日 10:00〜22:00／土・祝 9:00〜20:00', closed: '日曜日', facilities: ['個別の更衣室', 'ドライヤー・ヘアアイロン', '基礎化粧品', 'ウォーターサーバー'] },
  },
  {
    name: 'Brillio（ブリリオ）川口店',
    officialUrl: 'https://brillio-gym.com/kawaguchi',
    price: '月2回 19,800円／月4回 37,400円／月8回 66,000円（税込・1回50分）',
    trial: '無料体験（カウンセリングとトレーニングで約50分・通常5,500円）',
    features: ['女性専用', '完全個室', '食事サポート', 'キッズスペースあり'],
    description: '女性専用・完全個室のマンツーマンジムです。極端な食事制限をせず、LINEで食事の相談ができます。店内にキッズスペースがあり、お子様と一緒に来店できます。ウェア・シューズ・タオルは無料で借りられます。公式サイトでは、入会金（通常33,000円）と体験（通常5,500円）を無料とするキャンペーンを期限の記載なしで案内しています。',
    access: 'JR川口駅東口 徒歩7分',
    address: '埼玉県川口市幸町2-15-2 金杉ビル201',
    popularPlan: { name: '月額コース', description: '1回50分・マンツーマンの月額コースです。回数はいつでも変更でき、余った回数は翌月に繰り越せます。', price: '月4回 37,400円（税込・1回9,350円）' },
    options: ['月6回コース 52,800円（税込・1回8,800円）', 'ウェア・シューズ・ソックス・タオル・水 無料', 'LINEでの食事相談', '支払いはクレジットカード・現金・口座振替'],
    userProfile: { ageRange: '公式サイトでご確認ください', genderRatio: '女性100%（女性専用）', purpose: ['ダイエット', 'ボディメイク', '産後ダイエット'] },
    basicInfo: { hours: '10:00〜22:00', closed: '土曜日', facilities: ['完全個室', 'キッズスペース', 'バウンサー・クッションマット'] },
  },
]

const faqs = [
  { question: '川口で女性専用のパーソナルジムはどこですか？', answer: '公式サイトで女性専用と確認できたのは、リボーンマイセルフ 川口店とBrillio（ブリリオ）川口店です（2026年12月28日確認）。' },
  { question: '川口のパーソナルジムの料金の目安はいくらですか？', answer: '月4回のプランは、リボーンマイセルフ 川口店が19,800円（1回30分）、Brillio（ブリリオ）川口店が37,400円（1回50分）です。月8回では、リボーンマイセルフが35,200円、Brillioが66,000円です（いずれも税込・2026年12月28日確認）。1回あたりの時間が異なるため、回数と時間の両方で比較してください。' },
  { question: '体験やカウンセリングは無料で受けられますか？', answer: '2店とも無料です。リボーンマイセルフ 川口店はカウンセリングと体験トレーニングで約90分、Brillio（ブリリオ）川口店は約50分です（2026年12月28日確認）。' },
  { question: '入会金はかかりますか？', answer: '通常の入会金は、リボーンマイセルフ 川口店が22,000円、Brillio（ブリリオ）川口店が33,000円です（税込）。2026年12月28日の時点では、どちらも入会金を無料とするキャンペーンを案内しています。期限の記載がないため、申込時にご確認ください。' },
  { question: '子連れで通えるジムはありますか？', answer: 'Brillio（ブリリオ）川口店は、店内にキッズスペースがあり、お子様と一緒に来店できると案内しています。リボーンマイセルフは、安全のためお子様の入店を断っていると公式サイトのよくある質問で案内しています。' },
  { question: '日曜日や土曜日も営業していますか？', answer: '定休日は、リボーンマイセルフ 川口店が日曜日、Brillio（ブリリオ）川口店が土曜日です。土曜日に通いたい方はリボーンマイセルフ、日曜日に通いたい方はBrillioが候補になります。' },
  { question: '初心者でも大丈夫ですか？', answer: 'はい。パーソナルジムはマンツーマン指導が基本のため、運動経験がなくても一人ひとりのレベルに合わせてメニューを組んでもらえます。不安な場合は体験時に運動歴を伝えてご相談ください。' },
]

export default function KawaguchiPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <main data-reveal className="pt-16 bg-white">
        <section className="bg-gradient-to-br from-ivory via-ivory to-sand py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-accent text-xs mb-2">更新日 2026年12月28日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-brand-text mb-4">
              川口の女性向けパーソナルジム<br className="hidden md:block" />おすすめ{gyms.length}選・料金比較
            </h1>
          </div>
        </section>

        <section className="bg-white py-3 border-b border-line">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <nav className="text-sm text-brand-light">
              <Link href="/" className="hover:text-accent transition">ホーム</Link>{' > '}
              <span className="text-brand-muted">川口</span>
            </nav>
          </div>
        </section>

        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-brand-muted leading-relaxed mb-6">本ページはG-PersonalGym編集部が作成しています。</p>
            <p className="text-brand-muted leading-relaxed mb-6">「川口で女性が通いやすいパーソナルジムを探している」「駅近で通いやすいジムが知りたい」という方のために、川口エリアの女性向けパーソナルジム{gyms.length}選をまとめました。料金・体験・営業時間は、2026年12月28日に各ジムの公式サイトで確認したものです。</p>
            <div className="bg-ivory border-l-4 border-accent p-6 mb-8">
              <h2 className="text-lg font-bold text-brand-text mb-4">こんな人におすすめ</h2>
              <ul className="space-y-2 text-brand-muted">
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>川口で女性向けのパーソナルジムを探している</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>駅近で通いやすいジムが良い</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>料金を比較して選びたい</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>体験を受けてから決めたい</span></li>
              </ul>
            </div>
          </div>
        </section>

        <AreaContext slug="kawaguchi" />

        <WhyWomenOnly area="川口" />

        <PriceComparisonTable gyms={gyms} areaName="川口" />

        <section className="py-16 bg-ivory" id="gyms">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">川口のおすすめ女性向けパーソナルジム{gyms.length}選</h2>
            <div className="space-y-8">{gyms.map((gym, index) => (<GymCard key={index} gym={gym} index={index} />))}</div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">目的別の選び方</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">女性専用にこだわる</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・リボーンマイセルフ 川口店</li><li className="text-brand-muted">・Brillio（ブリリオ）川口店</li></ul>
              </div>
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">月額制で始めやすい</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・リボーンマイセルフ 川口店</li><li className="text-brand-muted">・Brillio（ブリリオ）川口店</li></ul>
              </div>
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">完全個室でマンツーマン</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・Brillio（ブリリオ）川口店</li></ul>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-ivory">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-4 text-center">川口の料金一覧【2026年12月・公式サイト調べ】</h2>
            <p className="text-brand-light text-xs text-center mb-8">キャンペーン等により変動します。最新の料金は必ず各公式サイトでご確認ください。</p>
            <ul className="bg-white rounded-xl p-6 md:p-8 border border-line space-y-3">
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">リボーンマイセルフ 川口店</span><span className="text-brand-muted text-sm">月2回 10,450円／月4回 19,800円／月8回 35,200円（税込・1回30分・入会金22,000円）</span></li>
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">Brillio（ブリリオ）川口店</span><span className="text-brand-muted text-sm">月2回 19,800円／月4回 37,400円／月8回 66,000円（税込・1回50分）</span></li>
            </ul>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">川口で選ぶ際の注意点</h2>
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
            <p className="text-brand-muted leading-relaxed mb-4">川口エリアの女性向けパーソナルジム{gyms.length}選をご紹介しました。1回30分で費用を抑えて続けたい方はリボーンマイセルフ 川口店、1回50分の指導やお子様連れでの利用を希望する方はBrillio（ブリリオ）川口店が候補になります。</p>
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
      <RelatedAreas currentSlug="kawaguchi" />
      <SiteFooter />
    </>
  )
}
