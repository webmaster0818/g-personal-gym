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
  ...pageUrlMeta('/areas/sakai/'),
  title: '堺の女性向けパーソナルジムおすすめ3選｜料金比較',
  description: '堺のおすすめ女性向けパーソナルジム3選を比較しています。UNDEUX・WILLCO・エムズトレーニングジムなど、料金・体験・特徴を各公式サイトで確認のうえ掲載しています。',
  keywords: '女性専用パーソナルジム,堺,大阪,おすすめ,料金,比較,ダイエット,ボディメイク',
}

const gyms = [
  {
    name: 'UNDEUX SUPERBODY 堺スタジオ',
    officialUrl: 'https://www.diet-undeux.jp/studio/sakai/',
    price: 'スタンダードプラン月2回 18,900円〜（税込・ALL会員。DAY会員は月4回から）',
    trial: '体験トレーニング（約60分）0円（初めての方）・カウンセリング（約30分）無料',
    features: ['女性専用', '手ぶらOK', '食事相談無料'],
    description: '堺東駅徒歩2分の女性専用パーソナルジムです。月額制のスタンダードプランは食事相談が含まれ、ウェア・シューズ・タオルを無料で借りられるため手ぶらで通えます。',
    access: '南海高野線 堺東駅 徒歩2分',
    address: '大阪府堺市堺区北瓦町2-2-11 オズ堺東BLD 地下1階',
    options: ['月4回 DAY会員（平日9〜18時）27,500円・ALL会員 32,000円', '月8回 DAY会員 55,000円・ALL会員 64,000円', 'コミットプラン月6回79,200円（栄養士サポート・宅配食30食つき・宅配食送料別途）', '継続割（2ヶ月目から・最大10%）'],
    userProfile: { ageRange: '公式サイトでご確認ください', genderRatio: '女性100%（女性専用）', purpose: ['ダイエット', 'ボディメイク'] },
    basicInfo: { hours: '8:00〜22:00', closed: '不定休', facilities: ['シャワールーム', 'パウダールーム', 'ウォーターサーバー', '駐車サービス（Times堺東駅広域の駐車場）'] },
  },
  {
    name: 'WILLCO（ウィルコ）堺東',
    officialUrl: 'http://willco-bodymakeover.com/',
    price: '入会金・月会費なしの完全チケット制（金額は公式サイトでご確認ください）',
    trial: '初回限定の体験チケットあり（1回体験・3回体験。金額は公式サイトでご確認ください）',
    features: ['完全女性専用', 'トレーナー女性のみ', '子ども同伴可', '食事アドバイス'],
    description: '女性専用で、トレーナーも女性のみのプライベートジムです。入会金・月会費なしのチケット制です。ベビーベッド・ベビーサークルを用意しており、お子様と一緒に来店できます。食事は公式アプリへの投稿にトレーナーがフィードバックします。',
    access: '南海高野線 堺東駅 北西口 徒歩3分',
    address: '大阪府堺市堺区南花田口町1-3-6 2階',
    userProfile: { ageRange: '公式サイトでご確認ください', genderRatio: '女性100%（女性専用）', purpose: ['ダイエット', 'ボディメイク', '産後ダイエット'] },
    basicInfo: { hours: '平日 9:00〜21:00／土曜 9:00〜17:30', closed: '月曜・日曜', facilities: ['シャワー', 'シューズボックス', 'ベビーベッド・ベビーサークル', '駐輪場（提携駐車場なし）'] },
  },
  {
    name: 'エムズトレーニングジム 堺東店',
    officialUrl: 'https://www.mstraininggym.com/sakaihigashi/',
    price: 'コース・回数により異なり、体験・カウンセリング後に提案（公式サイトに金額の掲載なし）',
    trial: '初回体験60分 980円（トレーニング×整体、またはマシンピラティス×整体から選択）',
    features: ['女性専用', '整体・骨盤矯正', 'マシンピラティス', 'キッズスペース・ベビーカー入室可'],
    description: '女性専用のパーソナルジムです。整体・骨盤矯正とトレーニングを組み合わせ、堺東店ではマシンピラティスやキックボクシングにも対応します。キッズスペースがあり、ベビーカーのまま入室できます。',
    access: '堺東駅 徒歩圏内（徒歩分数・住所は公式サイトに掲載なし）',
    userProfile: { ageRange: '公式サイトでご確認ください', genderRatio: '女性100%（女性専用）', purpose: ['ピラティス', '骨盤ケア', 'ダイエット'] },
    basicInfo: { hours: '9:00〜21:00', closed: '日曜・祝日', facilities: ['更衣室（シャワーなし）', 'キッズスペース'] },
  },
]

const faqs = [
  { question: '堺で女性専用のパーソナルジムはどこですか？', answer: '公式サイトで女性専用と確認できたのは、UNDEUX SUPERBODY 堺スタジオ、WILLCO（ウィルコ）堺東、エムズトレーニングジム 堺東店です（2026年12月12日 公式サイトで確認）。WILLCOはトレーナーも女性のみです。' },
  { question: '堺のパーソナルジムの料金の目安はいくらですか？', answer: '公式サイト掲載の料金では、UNDEUX SUPERBODY 堺スタジオはスタンダードプラン月2回 18,900円〜です（税込）。月2回はALL会員（全時間帯）の料金で、平日9〜18時のDAY会員は月4回27,500円からです。WILLCO（ウィルコ）堺東は入会金・月会費なしのチケット制、エムズトレーニングジム 堺東店は体験・カウンセリング後にコース・回数を提案する方式です。キャンペーン等で変動するため最新は各公式サイトでご確認ください。' },
  { question: '堺東駅から近いジムはどこですか？', answer: '駅徒歩3分以内では、UNDEUX SUPERBODY 堺スタジオ（南海高野線 堺東駅 徒歩2分）、WILLCO（ウィルコ）堺東（堺東駅 北西口 徒歩3分）があります。エムズトレーニングジム 堺東店は公式サイトで「堺東駅徒歩圏内」と案内しています。' },
  { question: '体験やカウンセリングは無料で受けられますか？', answer: 'UNDEUX SUPERBODY 堺スタジオは、初めての方の体験トレーニング（約60分）が0円で、カウンセリング（約30分）も無料です。エムズトレーニングジム 堺東店の初回体験は60分980円です。WILLCO（ウィルコ）堺東は初回限定の体験チケット（1回体験・3回体験）があり、金額は公式サイトでご確認ください。' },
  { question: '子連れで通えるジムはありますか？', answer: 'WILLCO（ウィルコ）堺東はベビーベッド・ベビーサークルを用意しており、お子様と一緒の来店を受け付けています。エムズトレーニングジム 堺東店はキッズスペースがあり、ベビーカーのまま入室できると公式に案内しています。条件は各公式サイトでご確認ください。' },
  { question: '初心者でも大丈夫ですか？', answer: 'はい。パーソナルジムはマンツーマン指導が基本のため、運動経験がなくても一人ひとりのレベルに合わせてメニューを組んでもらえます。不安な場合は体験時に運動歴を伝えてご相談ください。' },
]

export default function SakaiPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <main data-reveal className="pt-16 bg-white">
        <section className="bg-gradient-to-br from-ivory via-ivory to-sand py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-accent text-xs mb-2">更新日 2026年12月12日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-brand-text mb-4">
              堺の女性向けパーソナルジム<br className="hidden md:block" />おすすめ{gyms.length}選・料金比較
            </h1>
          </div>
        </section>

        <section className="bg-white py-3 border-b border-line">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <nav className="text-sm text-brand-light">
              <Link href="/" className="hover:text-accent transition">ホーム</Link>{' > '}
              <span className="text-brand-muted">堺</span>
            </nav>
          </div>
        </section>

        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-brand-muted leading-relaxed mb-6">本ページはG-PersonalGym編集部が作成しています。</p>
            <p className="text-brand-muted leading-relaxed mb-6">「堺で女性が通いやすいパーソナルジムを探している」「駅近で通いやすいジムが知りたい」という方のために、堺エリアの女性向けパーソナルジム{gyms.length}選をまとめました。掲載情報はすべて各ジムの公式サイトで確認したものです（2026年12月12日時点）。</p>
            <div className="bg-ivory border-l-4 border-accent p-6 mb-8">
              <h2 className="text-lg font-bold text-brand-text mb-4">こんな人におすすめ</h2>
              <ul className="space-y-2 text-brand-muted">
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>堺で女性向けのパーソナルジムを探している</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>駅近で通いやすいジムが良い</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>料金を比較して選びたい</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>体験を受けてから決めたい</span></li>
              </ul>
            </div>
          </div>
        </section>

        <AreaContext slug="sakai" />

        <WhyWomenOnly area="堺" />

        <PriceComparisonTable gyms={gyms} areaName="堺" />

        <section className="py-16 bg-ivory" id="gyms">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">堺のおすすめ女性向けパーソナルジム{gyms.length}選</h2>
            <div className="space-y-8">{gyms.map((gym, index) => (<GymCard key={index} gym={gym} index={index} />))}</div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">目的別の選び方</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">女性専用にこだわる</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・UNDEUX SUPERBODY 堺スタジオ</li><li className="text-brand-muted">・WILLCO（ウィルコ）堺東</li><li className="text-brand-muted">・エムズトレーニングジム 堺東店</li></ul>
              </div>
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">月額制で始めやすい</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・UNDEUX SUPERBODY 堺スタジオ</li></ul>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-ivory">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-4 text-center">堺の料金一覧【2026年12月・公式サイト調べ】</h2>
            <p className="text-brand-light text-xs text-center mb-8">キャンペーン等により変動します。最新の料金は必ず各公式サイトでご確認ください。</p>
            <ul className="bg-white rounded-xl p-6 md:p-8 border border-line space-y-3">
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">UNDEUX SUPERBODY 堺スタジオ</span><span className="text-brand-muted text-sm">スタンダードプラン月2回 18,900円〜（税込・ALL会員。DAY会員は月4回27,500円から）</span></li>
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">WILLCO（ウィルコ）堺東</span><span className="text-brand-muted text-sm">入会金・月会費なしの完全チケット制（金額は公式サイトでご確認ください）</span></li>
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">エムズトレーニングジム 堺東店</span><span className="text-brand-muted text-sm">コース・回数により異なり、体験・カウンセリング後に提案（公式サイトに金額の掲載なし）</span></li>
            </ul>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">堺で選ぶ際の注意点</h2>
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
            <p className="text-brand-muted leading-relaxed mb-4">堺エリアの女性向けパーソナルジム{gyms.length}選をご紹介しました。掲載内容はすべて各ジムの公式サイトで確認した情報です（2026年12月12日時点）。</p>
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
      <RelatedAreas currentSlug="sakai" />
      <SiteFooter />
    </>
  )
}
