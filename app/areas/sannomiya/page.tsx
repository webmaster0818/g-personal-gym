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
  ...pageUrlMeta('/areas/sannomiya/'),
  title: '神戸三宮の女性向けパーソナルジムおすすめ3選｜料金比較',
  description: '神戸三宮のおすすめ女性向けパーソナルジム3選を比較しています。UNDEUX・bloom fit17・Flexible Styleの料金・体験・住所・営業時間を2026年12月17日に各公式サイトで確認して掲載しています。',
  keywords: '女性専用パーソナルジム,神戸三宮,兵庫,おすすめ,料金,比較,ダイエット,ボディメイク',
}

const gyms = [
  {
    name: 'UNDEUX SUPERBODY 神戸・三宮スタジオ',
    officialUrl: 'https://www.diet-undeux.jp/studio/kobe/',
    price: 'スタンダードプラン月2回 20,500円（税込・ALL会員）',
    trial: '体験トレーニング（約60分）0円（初めての方）・カウンセリング（約30分）無料',
    features: ['女性専用', '手ぶらOK', 'マシンピラティス対応', '食事相談'],
    description: '女性専用パーソナルジムです。月額制のスタンダードプランにはパーソナルトレーニング・マシンピラティス・食事相談が含まれ、シューズ・ウェア・タオルのレンタルがあるため手ぶらで通えます。',
    access: '阪急神戸線 神戸三宮駅 徒歩5分',
    address: '兵庫県神戸市中央区八幡通4-2-9 フラワーロードビルB1',
    options: ['月4回 DAY会員29,100円・ALL会員33,400円（税込）', '月8回 DAY会員58,200円・ALL会員66,800円（税込）', 'DAY会員は平日9〜18時・ALL会員は8〜22時（平日・土日祝）', 'コミットプラン月6回79,200円（税込・栄養士サポート・宅配食30食付き・送料別途）'],
    userProfile: { ageRange: '公式サイトでご確認ください', genderRatio: '女性100%（女性専用）', purpose: ['ダイエット', 'ボディメイク', 'ピラティス'] },
    basicInfo: { hours: '8:00〜22:00（平日を中心に9:00開店の場合あり）', closed: '不定休', facilities: ['シャワールーム', 'パウダールーム', 'シューズ・ウェア・タオルのレンタル'] },
  },
  {
    name: 'bloom fit17（ブルームフィット17）',
    officialUrl: 'https://bloomfit17.jp/',
    price: '30分パーソナル 月4回 18,000円（税込）',
    trial: '体験レッスン3,300円（体験当日の入会で体験料・入会金11,000円が無料）',
    features: ['女性専用', '40代・50代向け', '1回30分・60分', '女性トレーナー'],
    description: '40代・50代向けの女性専用パーソナルジムです。女性トレーナーが完全個室のマンツーマンで担当し、1回30分・60分から選べます。体組成計による測定と食事アドバイスが含まれ、産後の方の利用にも対応しています。',
    access: '各線 三宮駅 徒歩3〜8分（公式表記）',
    address: '兵庫県神戸市中央区小野柄通5丁目1-10 HKビル5階',
    options: ['30分パーソナル 月8回33,000円・月12回44,000円（税込）', '60分パーソナル 月4回36,000円・月8回66,000円・月12回88,000円（税込）', 'プロテイン・お水の提供、シューズの無料貸し出し'],
    userProfile: { ageRange: '40代〜50代が中心', genderRatio: '女性100%（女性専用）', purpose: ['ダイエット', '健康維持', '姿勢改善'] },
    basicInfo: { hours: '10:00〜18:00', closed: '土曜日・日曜日', facilities: ['完全個室', '専用駐車場なし（近隣コインパーキング）'] },
  },
  {
    name: 'Flexible Style（フレキシブルスタイル）',
    officialUrl: 'https://flexible-style.com/',
    price: '月2回 17,800円（税抜・1回50分）',
    trial: '体験レッスン3,000円（税抜・通常10,000円）・カウンセリング無料',
    features: ['女性専用', '完全個室', '姿勢改善重視', '指導歴15年以上のトレーナー'],
    description: '女性専用・完全個室のパーソナルジムです。指導歴15年以上のトレーナーが姿勢・筋力バランス・柔軟性を確認したうえで指導し、40〜60代の女性が中心です。全プランに食事アドバイス（レッスン時）が含まれます。',
    access: '阪神 神戸三宮駅 徒歩4分・JR三ノ宮駅 徒歩5分',
    address: '兵庫県神戸市中央区磯上通8-1-13 建信ビル4F',
    options: ['月4回29,800円・月6回41,800円・月8回53,800円（税抜・1回50分）', '入会金20,000円（税抜・体験レッスン後1週間以内の入会で10,000円）'],
    userProfile: { ageRange: '40代〜60代が中心', genderRatio: '女性100%（女性専用）', purpose: ['姿勢改善', '健康維持', 'ボディメイク'] },
    basicInfo: { hours: '10:00〜20:00（最終受付19:00）', closed: '不定休', facilities: ['完全個室', '更衣室'] },
  },
]

const faqs = [
  { question: '神戸三宮で女性専用のパーソナルジムはどこですか？', answer: '公式サイトで女性専用（または女性専門）と確認できたのは、UNDEUX SUPERBODY 神戸・三宮スタジオ、bloom fit17（ブルームフィット17）、Flexible Style（フレキシブルスタイル）です（2026年12月17日 公式サイトで確認）。' },
  { question: '神戸三宮のパーソナルジムの料金の目安はいくらですか？', answer: '公式サイト掲載の料金では、UNDEUX SUPERBODY 神戸・三宮スタジオはスタンダードプラン月2回 20,500円です（税込・ALL会員）。bloom fit17（ブルームフィット17）は30分パーソナル 月4回 18,000円です（税込）。Flexible Style（フレキシブルスタイル）は月2回 17,800円です（税抜・1回50分）。キャンペーン等で変動するため最新は各公式サイトでご確認ください。' },
  { question: '神戸三宮駅から近いジムはどこですか？', answer: '公式サイトの表記では、UNDEUX SUPERBODY 神戸・三宮スタジオは阪急神戸線 神戸三宮駅から徒歩5分、bloom fit17（ブルームフィット17）は各線 三宮駅から徒歩3〜8分、Flexible Style（フレキシブルスタイル）は阪神 神戸三宮駅から徒歩4分・JR三ノ宮駅から徒歩5分です。' },
  { question: '体験やカウンセリングは無料で受けられますか？', answer: 'UNDEUX SUPERBODY 神戸・三宮スタジオは、初めての方は体験トレーニング（約60分）が0円で、カウンセリング（約30分）も無料です。bloom fit17（ブルームフィット17）の体験レッスンは3,300円で、体験当日に入会すると体験料と入会金11,000円が無料になります。Flexible Style（フレキシブルスタイル）はカウンセリングが無料で、体験レッスンは3,000円（税抜・通常10,000円）です（2026年12月17日 各公式サイトで確認）。' },
  { question: '土日や夜に通えるジムはありますか？', answer: 'UNDEUX SUPERBODY 神戸・三宮スタジオは8:00〜22:00・不定休（ALL会員は土日祝も利用可）、Flexible Style（フレキシブルスタイル）は10:00〜20:00（最終受付19:00）・不定休です。bloom fit17（ブルームフィット17）は10:00〜18:00で、土曜日・日曜日が定休日です。' },
  { question: '初心者でも大丈夫ですか？', answer: 'はい。パーソナルジムはマンツーマン指導が基本のため、運動経験がなくても一人ひとりのレベルに合わせてメニューを組んでもらえます。不安な場合は体験時に運動歴を伝えてご相談ください。' },
]

export default function SannomiyaPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <main data-reveal className="pt-16 bg-white">
        <section className="bg-gradient-to-br from-ivory via-ivory to-sand py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-accent text-xs mb-2">更新日 2026年12月17日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-brand-text mb-4">
              神戸三宮の女性向けパーソナルジム<br className="hidden md:block" />おすすめ{gyms.length}選・料金比較
            </h1>
          </div>
        </section>

        <section className="bg-white py-3 border-b border-line">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <nav className="text-sm text-brand-light">
              <Link href="/" className="hover:text-accent transition">ホーム</Link>{' > '}
              <span className="text-brand-muted">神戸三宮</span>
            </nav>
          </div>
        </section>

        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-brand-muted leading-relaxed mb-6">本ページはG-PersonalGym編集部が作成しています。</p>
            <p className="text-brand-muted leading-relaxed mb-6">「神戸三宮で女性が通いやすいパーソナルジムを探している」「駅近で通いやすいジムが知りたい」という方のために、神戸三宮エリアの女性向けパーソナルジム{gyms.length}選をまとめました。掲載情報はすべて各ジムの公式サイトで確認したものです（2026年12月17日時点）。</p>
            <div className="bg-ivory border-l-4 border-accent p-6 mb-8">
              <h2 className="text-lg font-bold text-brand-text mb-4">こんな人におすすめ</h2>
              <ul className="space-y-2 text-brand-muted">
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>神戸三宮で女性向けのパーソナルジムを探している</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>駅近で通いやすいジムが良い</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>料金を比較して選びたい</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>体験を受けてから決めたい</span></li>
              </ul>
            </div>
          </div>
        </section>

        <AreaContext slug="sannomiya" />

        <WhyWomenOnly area="神戸三宮" />

        <PriceComparisonTable gyms={gyms} areaName="神戸三宮" />

        <section className="py-16 bg-ivory" id="gyms">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">神戸三宮のおすすめ女性向けパーソナルジム{gyms.length}選</h2>
            <div className="space-y-8">{gyms.map((gym, index) => (<GymCard key={index} gym={gym} index={index} />))}</div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">目的別の選び方</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">女性専用にこだわる</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・UNDEUX SUPERBODY 神戸・三宮スタジオ</li><li className="text-brand-muted">・bloom fit17（ブルームフィット17）</li><li className="text-brand-muted">・Flexible Style（フレキシブルスタイル）</li></ul>
              </div>
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">月額制で始めやすい</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・UNDEUX SUPERBODY 神戸・三宮スタジオ</li><li className="text-brand-muted">・bloom fit17（ブルームフィット17）</li><li className="text-brand-muted">・Flexible Style（フレキシブルスタイル）</li></ul>
              </div>
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">完全個室でマンツーマン</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・Flexible Style（フレキシブルスタイル）</li></ul>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-ivory">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-4 text-center">神戸三宮の料金一覧【2026年12月17日・公式サイト調べ】</h2>
            <p className="text-brand-light text-xs text-center mb-8">キャンペーン等により変動します。最新の料金は必ず各公式サイトでご確認ください。</p>
            <ul className="bg-white rounded-xl p-6 md:p-8 border border-line space-y-3">
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">UNDEUX SUPERBODY 神戸・三宮スタジオ</span><span className="text-brand-muted text-sm">スタンダードプラン月2回 20,500円（税込・ALL会員）</span></li>
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">bloom fit17（ブルームフィット17）</span><span className="text-brand-muted text-sm">30分パーソナル 月4回 18,000円（税込）</span></li>
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">Flexible Style（フレキシブルスタイル）</span><span className="text-brand-muted text-sm">月2回 17,800円（税抜・1回50分）</span></li>
            </ul>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">神戸三宮で選ぶ際の注意点</h2>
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
            <p className="text-brand-muted leading-relaxed mb-4">神戸三宮エリアの女性向けパーソナルジム{gyms.length}選をご紹介しました。掲載内容はすべて各ジムの公式サイトで確認した情報です（2026年12月17日時点）。</p>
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
      <RelatedAreas currentSlug="sannomiya" />
      <SiteFooter />
    </>
  )
}
