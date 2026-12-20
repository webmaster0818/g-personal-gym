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
  ...pageUrlMeta('/areas/nakano/'),
  title: '中野の女性向けパーソナルジムおすすめ2選｜料金比較',
  description: '中野の女性向けパーソナルジム2選を比較しています。Bouquet（ブーケ）中野店・WAPLE（ウェイプル）中野店の料金・体験・住所・営業時間を2026年12月20日に各公式サイトで確認して掲載しています。',
  keywords: '女性専用パーソナルジム,中野,東京,おすすめ,料金,比較,ダイエット,ボディメイク',
}

const gyms = [
  {
    name: 'Bouquet（ブーケ）中野店',
    officialUrl: 'https://bouquet.fitness/gym/gym-nakano',
    price: '回数券4回 48,000円（税抜・1回75分）',
    trial: '無料体験（初回限定・通常11,000円）',
    features: ['女性専用', '女性トレーナーのみ', '完全個室', '手ぶらOK'],
    description: '女性専用・女性トレーナーのみ在籍の完全個室パーソナルジムです。中野駅北口から徒歩1分です。シャワー室・パウダールームがあり、トレーニングウェア・靴・タオルは無料で貸し出しています。LINEでの24時間の食事・トレーニングサポートを案内しています。',
    access: '中野駅北口 徒歩1分',
    address: '東京都中野区中野5-32-11 シティプラザ中野403号室',
    popularPlan: { name: '回数券（4回）', description: '1回75分のパーソナルトレーニングの回数券です。', price: '4回 48,000円（税抜）' },
    options: ['回数券 1回12,000円・8回96,000円・12回144,000円・24回273,600円・48回518,400円（税抜・1回75分）', '入会金50,000円→キャンペーン中は無料（公式サイトの表記は「今だけ」）', 'LINEでの24時間 食事・トレーニングサポート'],
    userProfile: { ageRange: '公式サイトでご確認ください', genderRatio: '女性100%（女性専用）', purpose: ['ダイエット', 'ボディメイク'] },
    basicInfo: { hours: '7:00〜22:00（公式店舗ページの店舗詳細）', closed: '不定休', facilities: ['完全個室', 'シャワー室', 'パウダールーム', 'ウェア・靴・タオル無料貸出'] },
  },
  {
    name: 'WAPLE（ウェイプル）中野店',
    officialUrl: 'https://waple.jp/nakano.php',
    price: '月4回コース 39,160円（税込・1回50分）',
    trial: '体験トレーニング0円（キャンペーン期間中・通常5,500円）',
    features: ['女性比率80%', '完全個室', '完全予約制', '手ぶらOK', '子連れ歓迎'],
    description: '女性専用ではありませんが、公式サイトでは会員構成を女性80％・男性20％と案内しています。完全予約制・完全個室のパーソナルジムで、上下ウェア・シューズ・ミニタオル・ミネラルウォーターは無料です。担当トレーナーが公式LINEで毎日の食事のアドバイスを無料で行います。',
    access: 'JR中央・総武線／東京メトロ東西線 中野駅北口 徒歩9分',
    address: '東京都中野区中野5丁目24-20 ニュー中野マンション303',
    popularPlan: { name: '月4回コース', description: '1回50分のマンツーマントレーニングです。', price: '月4回 39,160円（税込）' },
    options: ['月8回コース 73,920円（税込）・キャンペーン期間中の入会で69,520円（税込・永久割引）', '月12回コース 99,000円（税込）', 'パーソナルストレッチ 1回4,980円〜（税込）', '入会金33,000円→キャンペーン期間中0円', '公式LINEでの食事指導 0円', 'お子さま連れ歓迎（手荷物の預かりあり）'],
    userProfile: { ageRange: '公式サイトでご確認ください', genderRatio: '男女共用（女性約80%）', purpose: ['ダイエット', 'ボディメイク', '運動習慣'] },
    basicInfo: { hours: '9:00〜23:00', closed: 'なし', facilities: ['完全個室', 'ウェア・シューズ・タオル・水 無料'] },
  },
]

const faqs = [
  { question: '中野で女性専用のパーソナルジムはどこですか？', answer: '公式サイトで女性専用と確認できたのは、Bouquet（ブーケ）中野店です。WAPLE（ウェイプル）中野店は男女とも利用でき、公式サイトでは会員構成を女性80％・男性20％と案内しています（2026年12月20日 各公式サイトで確認）。' },
  { question: '中野のパーソナルジムの料金の目安はいくらですか？', answer: '公式サイト掲載の料金では、Bouquet（ブーケ）中野店は回数券4回 48,000円です（税抜・1回75分）。WAPLE（ウェイプル）中野店は月4回コース 39,160円です（税込・1回50分）。キャンペーン等で変動するため最新は各公式サイトでご確認ください。' },
  { question: '中野駅から近いジムはどこですか？', answer: '公式サイトの表記では、Bouquet（ブーケ）中野店は中野駅北口から徒歩1分、WAPLE（ウェイプル）中野店は中野駅北口から徒歩9分です。' },
  { question: '体験やカウンセリングは無料で受けられますか？', answer: 'Bouquet（ブーケ）中野店は初回限定の無料体験を実施しています（通常11,000円）。WAPLE（ウェイプル）中野店はキャンペーン期間中、体験トレーニングが0円です（通常5,500円）。カウンセリングのみの予約もできます（2026年12月20日 各公式サイトで確認）。' },
  { question: '早朝や夜に通えるジムはありますか？', answer: 'Bouquet（ブーケ）中野店の営業時間は、公式店舗ページの店舗詳細で7:00〜22:00（不定休）です。WAPLE（ウェイプル）中野店は9:00〜23:00で、定休日はありません。' },
  { question: '子連れで通えるジムはありますか？', answer: 'WAPLE（ウェイプル）中野店は、公式サイトで「お子さま連れの方も大歓迎」と案内し、手荷物の預かりにも対応しています。Bouquet（ブーケ）中野店の公式店舗ページには、子連れでの利用に関する記載がありません。' },
  { question: '初心者でも大丈夫ですか？', answer: 'はい。パーソナルジムはマンツーマン指導が基本のため、運動経験がなくても一人ひとりのレベルに合わせてメニューを組んでもらえます。不安な場合は体験時に運動歴を伝えてご相談ください。' },
]

export default function NakanoPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <main data-reveal className="pt-16 bg-white">
        <section className="bg-gradient-to-br from-ivory via-ivory to-sand py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-accent text-xs mb-2">更新日 2026年12月20日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-brand-text mb-4">
              中野の女性向けパーソナルジム<br className="hidden md:block" />おすすめ{gyms.length}選・料金比較
            </h1>
          </div>
        </section>

        <section className="bg-white py-3 border-b border-line">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <nav className="text-sm text-brand-light">
              <Link href="/" className="hover:text-accent transition">ホーム</Link>{' > '}
              <span className="text-brand-muted">中野</span>
            </nav>
          </div>
        </section>

        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-brand-muted leading-relaxed mb-6">本ページはG-PersonalGym編集部が作成しています。</p>
            <p className="text-brand-muted leading-relaxed mb-6">「中野で女性が通いやすいパーソナルジムを探している」「駅近で通いやすいジムが知りたい」という方のために、中野エリアの女性向けパーソナルジム{gyms.length}選をまとめました。掲載情報はすべて各ジムの公式サイトで確認したものです（2026年12月20日時点）。</p>
            <div className="bg-ivory border-l-4 border-accent p-6 mb-8">
              <h2 className="text-lg font-bold text-brand-text mb-4">こんな人におすすめ</h2>
              <ul className="space-y-2 text-brand-muted">
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>中野で女性向けのパーソナルジムを探している</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>駅近で通いやすいジムが良い</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>料金を比較して選びたい</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>体験を受けてから決めたい</span></li>
              </ul>
            </div>
          </div>
        </section>

        <AreaContext slug="nakano" />

        <WhyWomenOnly area="中野" />

        <PriceComparisonTable gyms={gyms} areaName="中野" />

        <section className="py-16 bg-ivory" id="gyms">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">中野のおすすめ女性向けパーソナルジム{gyms.length}選</h2>
            <div className="space-y-8">{gyms.map((gym, index) => (<GymCard key={index} gym={gym} index={index} />))}</div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">目的別の選び方</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">女性専用にこだわる</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・Bouquet（ブーケ）中野店</li></ul>
              </div>
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">月額制で始めやすい</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・WAPLE（ウェイプル）中野店</li></ul>
              </div>
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">完全個室でマンツーマン</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・Bouquet（ブーケ）中野店</li><li className="text-brand-muted">・WAPLE（ウェイプル）中野店</li></ul>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-ivory">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-4 text-center">中野の料金一覧【2026年12月20日・公式サイト調べ】</h2>
            <p className="text-brand-light text-xs text-center mb-8">キャンペーン等により変動します。最新の料金は必ず各公式サイトでご確認ください。</p>
            <ul className="bg-white rounded-xl p-6 md:p-8 border border-line space-y-3">
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">Bouquet（ブーケ）中野店</span><span className="text-brand-muted text-sm">回数券4回 48,000円（税抜・1回75分）</span></li>
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">WAPLE（ウェイプル）中野店</span><span className="text-brand-muted text-sm">月4回コース 39,160円（税込・1回50分）</span></li>
            </ul>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">中野で選ぶ際の注意点</h2>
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
            <p className="text-brand-muted leading-relaxed mb-4">中野エリアの女性向けパーソナルジム{gyms.length}選をご紹介しました。掲載内容はすべて各ジムの公式サイトで確認した情報です（2026年12月20日時点）。</p>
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
      <RelatedAreas currentSlug="nakano" />
      <SiteFooter />
    </>
  )
}
