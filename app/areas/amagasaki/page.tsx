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
  ...pageUrlMeta('/areas/amagasaki/'),
  title: '尼崎の女性向けパーソナルジムおすすめ2選｜料金比較',
  description: '尼崎のおすすめ女性向けパーソナルジム2選を比較しています。Amazones・パーソナルジムLiFTなど、料金・体験・特徴を各公式サイトで確認のうえ掲載しています。',
  keywords: '女性専用パーソナルジム,尼崎,兵庫,おすすめ,料金,比較,ダイエット,ボディメイク',
}

const gyms = [
  {
    name: 'Amazones（アマゾネス）阪神尼崎店',
    officialUrl: 'https://amazones.fit/storelist/hanshinamagasaki/',
    price: 'スタンダード会員 月額9,900円／パーソナルプラン（ライト・月4回）月額22,000円',
    trial: '無料体験（AI姿勢診断）・無料見学あり（入会時にパーソナル4回無料）',
    features: ['女性専用', '24時間営業', 'トレーナー全員女性'],
    description: '女性専用の24時間ジムです（年中無休）。トレーナーは全員女性で、下半身のトレーニングマシンを多くそろえています。セルフ利用にパーソナルトレーニングを組み合わせられます（マンツーマン専門型ではなく24hジム＋パーソナル型）。',
    access: '阪神 尼崎駅 北口から徒歩6分（450m）',
    address: '兵庫県尼崎市神田中通4-116',
    options: ['パーソナルトレーニング1回（30分）4,400円', '学生会員・シニア会員（満60歳以上）月額7,700円／おさんぽ会員月額4,400円', 'ビジター利用（1回3時間まで）2,200円', '入会金・事務手数料11,000円／セキュリティ登録料5,500円（割引キャンペーンあり）'],
    userProfile: { ageRange: '公式サイトでご確認ください', genderRatio: '女性100%（女性専用）', purpose: ['運動習慣', 'ダイエット', '下半身痩せ'] },
    basicInfo: { hours: '24時間（スタッフ在籍：月・火・木・金・土 11:00〜20:00）', closed: '年中無休', facilities: ['プロテインサーバー', '水素水サーバー', 'ロッカー（無料鍵つき）', 'レンタル（ウェア・シューズ・タオル）'] },
  },
  {
    name: 'パーソナルジムLiFT 阪神尼崎店',
    officialUrl: 'https://personal-gym-lift.jp/lp02/',
    price: 'パーソナル（60分）月4回 26,000円／セミパーソナル（40分・最大6名）月4回 9,800円（税込）',
    trial: '体験 60分2,000円・90分3,000円（OPEN記念キャンペーンで無料・体験当日入会で入会金無料）',
    features: ['完全個室', '子連れOK', '食事指導あり'],
    description: '駅徒歩1分のパーソナルジムです。姿勢改善とダイエットを軸に、最初の4回のパーソナルで基礎を身につけたあと、最大6名の少人数制セミパーソナルに移る流れです（マンツーマンの継続も可）。公式FAQでは、完全個室のため子ども連れでも利用でき、ベビーカーやマット敷きのスペースがあると案内しています。',
    access: '阪神 尼崎駅 北口 徒歩1分',
    address: '兵庫県尼崎市神田中通2丁目27-47 阪神ONOビル 902',
    options: ['パーソナル（60分）月6回37,500円・月8回48,000円', 'セミパーソナル 通い放題 月14,800円', '入会金10,000円（体験当日入会で無料）'],
    userProfile: { ageRange: '20代〜60代（公式FAQ）', genderRatio: '男女共用（女性向け訴求中心）', purpose: ['ダイエット', 'ボディメイク', '姿勢改善'] },
    basicInfo: { hours: '月〜日 9:00〜22:00', closed: '不定休', facilities: ['完全個室', 'ベビーカー可・マット敷きスペース'] },
  },
]

const faqs = [
  { question: '尼崎で女性専用のパーソナルジムはどこですか？', answer: '公式サイトで女性専用（または女性専門）と確認できたのは、Amazones（アマゾネス）阪神尼崎店です（2026年12月8日 公式サイトで確認）。' },
  { question: '尼崎のパーソナルジムの料金の目安はいくらですか？', answer: '公式サイト掲載の料金では、Amazones（アマゾネス）阪神尼崎店はスタンダード会員 月額9,900円、パーソナルプラン（ライト・月4回）月額22,000円、パーソナル1回（30分）4,400円で、別途入会金・事務手数料11,000円とセキュリティ登録料5,500円がかかります（割引キャンペーンあり）。パーソナルジムLiFT 阪神尼崎店はパーソナル（60分）月4回26,000円、セミパーソナル（40分）月4回9,800円です（いずれも税込・2026年12月8日確認）。キャンペーン等で変動するため最新は各公式サイトでご確認ください。' },
  { question: '尼崎駅から近いジムはどこですか？', answer: '駅徒歩3分以内・直結では、パーソナルジムLiFT 阪神尼崎店（阪神尼崎駅北口 徒歩1分）があります。' },
  { question: '体験やカウンセリングは無料で受けられますか？', answer: 'Amazones（アマゾネス）阪神尼崎店は無料体験（AI姿勢診断）と無料見学を実施しています。パーソナルジムLiFT 阪神尼崎店の体験は60分2,000円・90分3,000円で、OPEN記念キャンペーンとして無料と案内しています（いずれも公式サイト記載・2026年12月8日確認）。' },
  { question: '子連れで通えるジムはありますか？', answer: 'パーソナルジムLiFT 阪神尼崎店が、公式FAQで「完全個室なのでお子さま連れでも安心」と案内しています（ベビーカー可・マット敷きのスペースあり）。Amazones（アマゾネス）阪神尼崎店の公式店舗ページには、子連れ利用やキッズスペースの記載はありません（2026年12月8日確認）。' },
  { question: '初心者でも大丈夫ですか？', answer: 'はい。パーソナルジムはマンツーマン指導が基本のため、運動経験がなくても一人ひとりのレベルに合わせてメニューを組んでもらえます。不安な場合は体験時に運動歴を伝えてご相談ください。' },
]

export default function AmagasakiPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <main data-reveal className="pt-16 bg-white">
        <section className="bg-gradient-to-br from-ivory via-ivory to-sand py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-accent text-xs mb-2">更新日 2027年1月2日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-brand-text mb-4">
              尼崎の女性向けパーソナルジム<br className="hidden md:block" />おすすめ{gyms.length}選・料金比較
            </h1>
          </div>
        </section>

        <section className="bg-white py-3 border-b border-line">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <nav className="text-sm text-brand-light">
              <Link href="/" className="hover:text-accent transition">ホーム</Link>{' > '}
              <span className="text-brand-muted">尼崎</span>
            </nav>
          </div>
        </section>

        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-brand-muted leading-relaxed mb-6">本ページはG-PersonalGym編集部が作成しています。</p>
            <p className="text-brand-muted leading-relaxed mb-6">「尼崎で女性が通いやすいパーソナルジムを探している」「駅近で通いやすいジムが知りたい」という方のために、尼崎エリアの女性向けパーソナルジム{gyms.length}選をまとめました。掲載情報はすべて各ジムの公式サイトで確認したものです（2026年12月8日時点）。</p>
            <p className="text-brand-muted leading-relaxed mb-6">料金の目安：女性専用はAmazones 阪神尼崎店で、月額9,900円（24時間ジム）、パーソナル月4回付きは月額22,000円です（2026年12月8日確認）。マンツーマンで通うなら、阪神尼崎駅北口から徒歩1分のパーソナルジムLiFT（男女共用）が60分・月4回26,000円、月6回37,500円、月8回48,000円です（税込・2027年1月2日 公式サイトで確認）。</p>
            <div className="bg-ivory border-l-4 border-accent p-6 mb-8">
              <h2 className="text-lg font-bold text-brand-text mb-4">こんな人におすすめ</h2>
              <ul className="space-y-2 text-brand-muted">
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>尼崎で女性向けのパーソナルジムを探している</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>駅近で通いやすいジムが良い</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>料金を比較して選びたい</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>体験を受けてから決めたい</span></li>
              </ul>
            </div>
          </div>
        </section>

        <AreaContext slug="amagasaki" />

        <WhyWomenOnly area="尼崎" />

        <PriceComparisonTable gyms={gyms} areaName="尼崎" />

        <section className="py-16 bg-ivory" id="gyms">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">尼崎のおすすめ女性向けパーソナルジム{gyms.length}選</h2>
            <div className="space-y-8">{gyms.map((gym, index) => (<GymCard key={index} gym={gym} index={index} />))}</div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">目的別の選び方</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">女性専用にこだわる</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・Amazones（アマゾネス）阪神尼崎店</li></ul>
              </div>
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">月額制で始めやすい</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・Amazones（アマゾネス）阪神尼崎店</li><li className="text-brand-muted">・パーソナルジムLiFT 阪神尼崎店</li></ul>
              </div>
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">完全個室でマンツーマン</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・パーソナルジムLiFT 阪神尼崎店</li></ul>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-ivory">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-4 text-center">尼崎の料金一覧【2026年12月・公式サイト調べ】</h2>
            <p className="text-brand-light text-xs text-center mb-8">キャンペーン等により変動します。最新の料金は必ず各公式サイトでご確認ください。</p>
            <ul className="bg-white rounded-xl p-6 md:p-8 border border-line space-y-3">
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">Amazones（アマゾネス）阪神尼崎店</span><span className="text-brand-muted text-sm">スタンダード会員 月額9,900円／パーソナルプラン（ライト・月4回）月額22,000円</span></li>
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">パーソナルジムLiFT 阪神尼崎店</span><span className="text-brand-muted text-sm">パーソナル（60分）月4回 26,000円／セミパーソナル（40分・最大6名）月4回 9,800円（税込）</span></li>
            </ul>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">尼崎で選ぶ際の注意点</h2>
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
            <p className="text-brand-muted leading-relaxed mb-4">尼崎エリアの女性向けパーソナルジム{gyms.length}選をご紹介しました。掲載内容はすべて各ジムの公式サイトで確認した情報です（2026年12月8日時点）。</p>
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
      <RelatedAreas currentSlug="amagasaki" />
      <SiteFooter />
    </>
  )
}
