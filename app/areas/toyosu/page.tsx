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
  ...pageUrlMeta('/areas/toyosu/'),
  title: '豊洲の女性向けパーソナルジムおすすめ3選｜料金比較',
  description: '豊洲の女性向けパーソナルジム3選を比較しています。ELEMENT（マシンピラティス）・PALES・WELL-FIT の料金・体験・住所・営業時間を2026年12月22日に各公式サイトで確認して掲載しています。',
  keywords: '女性専用パーソナルジム,豊洲,東京,おすすめ,料金,比較,ダイエット,ボディメイク',
}

const gyms = [
  {
    name: 'ELEMENT（エレメント）豊洲店',
    officialUrl: 'https://element-gym.com/element-top/all/toyosu/',
    price: '月8回 31,200円／平日通い放題 38,280円／全日通い放題 43,780円（月額・税込・1回30分）',
    trial: 'カウンセリング無料／カウンセリング＋体験トレーニング 3,300円（体験当日の入会で無料）',
    features: ['マシンピラティス', '1回30分', '通い放題プランあり', '手ぶらOK'],
    description: '公式サイトで「パーソナルマシンピラティススタジオ」と案内されている店舗です。1回30分のマンツーマン指導で、月8回・平日通い放題・全日通い放題の月額プランがあります。ウェア・シューズ・タオル・ドリンク・プロテインは無料で利用できます。女性専用ではなく、公式FAQでは男性の利用実績も多数と案内しています。',
    access: '豊洲駅から徒歩1分（公式ページ上部の表記。店舗紹介文では徒歩3分）',
    address: '東京都江東区豊洲4-1-2 豊洲TOSKビル304号室',
    options: ['ハイブリッド月8回プラン 43,100円（税込・30分/60分を日により選択）', '食事指導オプション 月11,000円（税込）', '入会金33,000円（公式の比較表）', 'お子様連れの来館可（公式FAQ）'],
    userProfile: { ageRange: '公式サイトでご確認ください', genderRatio: '男女共用（公式FAQ：男性の利用実績も多数）', purpose: ['ピラティス', '姿勢改善', '運動習慣'] },
    basicInfo: { hours: '10:00〜22:00（月〜日・祝。平日通い放題プランは平日10:00〜18:00）', closed: '記載なし（月〜日・祝に営業の表記）', facilities: ['ウェア・シューズ・タオル無料', 'ドリンク・プロテイン無料'] },
  },
  {
    name: 'PALES（パレス）豊洲店',
    officialUrl: 'https://www.palesgym.jp/toyosu-shop/',
    price: 'パーソナルトレーニング 月5回 30分29,800円／60分37,000円（月額・税込）',
    trial: '初回カウンセリング無料／体験トレーニング4,000円（税込）',
    features: ['ピラティスコースあり', '姿勢改善', 'キックボクシング'],
    description: 'トレーニングに加えて、姿勢改善・キックボクシング・ピラティスに対応するパーソナルジムです。ピラティスコースは月5回 30分19,800円から、トレーニング＆ピラティスコースは月5回 60分44,000円からです（税込）。',
    access: '豊洲駅徒歩1分（ゆりかもめ・有楽町線）',
    address: '東京都江東区豊洲4-1-2 豊洲TOSKビル504',
    options: ['入会金30,000円（税込）', 'ピラティスコース月5回 30分19,800円／60分38,720円／90分54,200円（税込）', 'ストレッチ＆姿勢改善の追加 月4,400円', '駐車場あり（有料）・駐輪場なし'],
    userProfile: { ageRange: '公式サイトでご確認ください', genderRatio: '公式サイトに記載なし', purpose: ['姿勢改善', 'ピラティス', 'ボディメイク'] },
    basicInfo: { hours: '月〜土 8:00〜22:00／日 9:00〜20:00', closed: '記載なし（月〜日の営業時間を掲載）', facilities: ['駐車場あり（有料）'] },
  },
  {
    name: 'パーソナルジム WELL-FIT 豊洲店',
    officialUrl: 'https://well-fit-gym.com/toyosu/',
    price: '月額会員制 月4回22,000円〜（30分＋ボディケア10分・税込）',
    trial: '無料カウンセリングあり／体験トレーニング3,300円（税込・体験当日の入会で0円）',
    features: ['完全個室', '全コース食事指導付き', '子連れOK', 'ベビーサークルあり'],
    description: '完全予約制・完全個室のパーソナルジムです。全コースに食事指導が付き、月額会員制（30分・50分・70分）と短期集中コースがあります。公式FAQではベビーサークルを用意しており、小さなお子様連れでも利用できると案内しています。',
    access: '豊洲駅から徒歩1分',
    address: '東京都江東区豊洲四丁目（公式の記載は丁目まで）',
    options: ['入会金55,000円（税込）→体験当日の入会で0円', 'ベーシックコース（50分）月4回30,800円（税込）', '短期集中コース（70分×16回＋食事指導・有効期限4か月）176,000円（税込）'],
    userProfile: { ageRange: '公式サイトでご確認ください', genderRatio: '公式サイトに記載なし', purpose: ['産後ダイエット', 'ダイエット', 'ボディメイク'] },
    basicInfo: { hours: '8:30〜23:00', closed: 'なし', facilities: ['完全個室', 'ベビーサークル'] },
  },
]

const faqs = [
  { question: '豊洲に女性専用のパーソナルジムはありますか？', answer: '本ページの掲載3店は、公式サイトで女性専用とは案内されていません（2026年12月22日 各公式サイトで確認）。ELEMENT（エレメント）豊洲店は、公式FAQで男性の利用実績も多数と案内しています。2026年6月の調査時点では、豊洲駅徒歩圏で「完全女性専用」を公式に掲げるジムは確認できませんでした。' },
  { question: '豊洲のパーソナルジムの料金の目安はいくらですか？', answer: '公式サイト掲載の料金では、ELEMENT（エレメント）豊洲店は月8回 31,200円・全日通い放題 43,780円です（月額・税込・1回30分）。PALES（パレス）豊洲店はパーソナルトレーニング月5回 30分29,800円・60分37,000円です（税込・入会金30,000円）。パーソナルジム WELL-FIT 豊洲店は月額会員制 月4回22,000円から、短期集中コース16回176,000円です（税込）。キャンペーン等で変動するため最新は各公式サイトでご確認ください。' },
  { question: '豊洲駅から近いジムはどこですか？', answer: '公式サイトの表記では、3店とも豊洲駅から徒歩1分です。ELEMENT（エレメント）豊洲店は店舗紹介文では徒歩3分と案内しています。ELEMENT と PALES は同じ豊洲TOSKビル（3階・5階）にあります。' },
  { question: '体験やカウンセリングは無料で受けられますか？', answer: 'カウンセリングは3店とも無料です。体験トレーニングは、ELEMENT（エレメント）豊洲店とパーソナルジム WELL-FIT 豊洲店が3,300円（いずれも体験当日の入会で無料）、PALES（パレス）豊洲店が4,000円です（税込・2026年12月22日 各公式サイトで確認）。' },
  { question: '子連れで通えるジムはありますか？', answer: 'パーソナルジム WELL-FIT 豊洲店は、ベビーサークルを用意しており小さなお子様連れでも利用できると公式FAQで案内しています。ELEMENT（エレメント）豊洲店も公式FAQでお子様連れの来館を可としています（産後の方は体調・主治医の許可を確認のうえ相談）。条件は各公式サイトでご確認ください。' },
  { question: '営業時間は何時から何時までですか？', answer: 'ELEMENT（エレメント）豊洲店は10:00〜22:00（月〜日・祝）、PALES（パレス）豊洲店は月〜土 8:00〜22:00・日 9:00〜20:00、パーソナルジム WELL-FIT 豊洲店は8:30〜23:00（定休日なし）です（2026年12月22日 各公式サイトで確認）。' },
  { question: '初心者でも大丈夫ですか？', answer: 'はい。パーソナルジムはマンツーマン指導が基本のため、運動経験がなくても一人ひとりのレベルに合わせてメニューを組んでもらえます。不安な場合は体験時に運動歴を伝えてご相談ください。' },
]

export default function ToyosuPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <main data-reveal className="pt-16 bg-white">
        <section className="bg-gradient-to-br from-ivory via-ivory to-sand py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-accent text-xs mb-2">更新日 2026年12月22日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-brand-text mb-4">
              豊洲の女性向けパーソナルジム<br className="hidden md:block" />おすすめ{gyms.length}選・料金比較
            </h1>
          </div>
        </section>

        <section className="bg-white py-3 border-b border-line">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <nav className="text-sm text-brand-light">
              <Link href="/" className="hover:text-accent transition">ホーム</Link>{' > '}
              <span className="text-brand-muted">豊洲</span>
            </nav>
          </div>
        </section>

        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-brand-muted leading-relaxed mb-6">本ページはG-PersonalGym編集部が作成しています。</p>
            <p className="text-brand-muted leading-relaxed mb-6">「豊洲で女性が通いやすいパーソナルジムを探している」「駅近で通いやすいジムが知りたい」という方のために、豊洲エリアの女性向けパーソナルジム{gyms.length}選をまとめました。掲載情報はすべて各ジムの公式サイトで確認したものです（2026年12月22日時点）。</p>
            <div className="bg-accent-tint border border-line rounded-xl p-5 mb-8">
              <p className="text-brand-muted text-sm leading-relaxed">※2026年6月の調査時点で、豊洲駅徒歩圏に「完全女性専用」を公式に掲げるパーソナルジムは確認できませんでした。本ページの掲載3店も女性専用ではありません（2026年12月22日 各公式サイトで確認）。マシンピラティスやピラティスコースがあるジム、お子様連れで利用できるジムなど、女性が通いやすい条件のあるジムを掲載しています。</p>
            </div>
            <div className="bg-ivory border-l-4 border-accent p-6 mb-8">
              <h2 className="text-lg font-bold text-brand-text mb-4">こんな人におすすめ</h2>
              <ul className="space-y-2 text-brand-muted">
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>豊洲で女性向けのパーソナルジムを探している</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>駅近で通いやすいジムが良い</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>料金を比較して選びたい</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>体験を受けてから決めたい</span></li>
              </ul>
            </div>
          </div>
        </section>

        <AreaContext slug="toyosu" />

        <WhyWomenOnly area="豊洲" />

        <PriceComparisonTable gyms={gyms} areaName="豊洲" />

        <section className="py-16 bg-ivory" id="gyms">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">豊洲のおすすめ女性向けパーソナルジム{gyms.length}選</h2>
            <div className="space-y-8">{gyms.map((gym, index) => (<GymCard key={index} gym={gym} index={index} />))}</div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">目的別の選び方</h2>
            <div className="grid grid-cols-1 md:grid-cols-1 gap-8">
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">月額制で始めやすい</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・ELEMENT（エレメント）豊洲店</li><li className="text-brand-muted">・PALES（パレス）豊洲店</li><li className="text-brand-muted">・パーソナルジム WELL-FIT 豊洲店</li></ul>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-ivory">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-4 text-center">豊洲の料金一覧【2026年12月22日・公式サイト調べ】</h2>
            <p className="text-brand-light text-xs text-center mb-8">キャンペーン等により変動します。最新の料金は必ず各公式サイトでご確認ください。</p>
            <ul className="bg-white rounded-xl p-6 md:p-8 border border-line space-y-3">
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">ELEMENT（エレメント）豊洲店</span><span className="text-brand-muted text-sm">月8回 31,200円／平日通い放題 38,280円／全日通い放題 43,780円（月額・税込・1回30分、入会金33,000円）</span></li>
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">PALES（パレス）豊洲店</span><span className="text-brand-muted text-sm">パーソナルトレーニング月5回 30分29,800円／60分37,000円（税込・入会金30,000円）</span></li>
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">パーソナルジム WELL-FIT 豊洲店</span><span className="text-brand-muted text-sm">月額会員制 月4回22,000円〜／短期集中コース（70分×16回＋食事指導）176,000円（税込・入会金55,000円→体験当日の入会で0円）</span></li>
            </ul>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">豊洲で選ぶ際の注意点</h2>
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
            <p className="text-brand-muted leading-relaxed mb-4">豊洲エリアの女性向けパーソナルジム{gyms.length}選をご紹介しました。掲載内容はすべて各ジムの公式サイトで確認した情報です（2026年12月22日時点）。</p>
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
      <RelatedAreas currentSlug="toyosu" />
      <SiteFooter />
    </>
  )
}
