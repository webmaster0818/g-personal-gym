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
  ...pageUrlMeta('/areas/nerima/'),
  title: '練馬の女性向けパーソナルジムおすすめ4選｜料金比較',
  description: '練馬の女性向けパーソナルジム4選を比較しています。かたぎり塾・ビーコンセプト・OUTLINE・UNDEUXの練馬店の料金・体験・住所・営業時間を2026年12月21日に各公式サイトで確認して掲載しています。',
  keywords: '女性専用パーソナルジム,練馬,東京,おすすめ,料金,比較,ダイエット,ボディメイク',
}

const gyms = [
  {
    name: 'かたぎり塾 練馬店',
    officialUrl: 'https://katagirijuku.jp/gyms/nerima',
    price: '月4回 33,000円（税込・1回60分）',
    trial: '体験トレーニング0円（体験当日の入会で入会金55,000円が0円）',
    features: ['月額制', '完全個室', 'AI食事指導', '手ぶらOK', '子連れOK'],
    description: '練馬駅徒歩1分の完全個室マンツーマンジムです。月額制で、医師・理学療法士が監修したプログラムと、公式アプリのAI食事指導（無料）を案内しています。男女とも利用でき、公式サイトでは男性の利用率を約4割と案内しています。',
    access: '西武池袋線「練馬駅」徒歩1分',
    address: '東京都練馬区練馬1-18-3 ソサナビル3F',
    popularPlan: { name: '月4プラン', description: '1回60分のマンツーマントレーニングです（1回あたり8,250円）。', price: '月4回 33,000円（税込）' },
    options: ['月8回 59,400円・無期限チケット 1回8,800円（税込・1回60分）', 'ペアプラン月4回 2人合計49,500円（1人あたり24,750円・税込）', '入会金55,000円→体験当日の入会で0円', 'AI食事指導（公式アプリ）無料', 'お子様連れOK（お子様用のパーソナルスペースあり）'],
    userProfile: { ageRange: '公式サイトでご確認ください', genderRatio: '男女共用（公式：男性の利用率 約4割）', purpose: ['ダイエット', 'ボディメイク'] },
    basicInfo: { hours: '平日10:00〜22:00／土日9:00〜21:00', closed: '月・木', facilities: ['完全個室', 'ウォーターサーバー', 'レンタルウェア・シューズ'] },
  },
  {
    name: 'ビーコンセプト 練馬店',
    officialUrl: 'https://b-concept.tokyo/clublist/nerima/',
    price: '太ももダイエットプログラム 2ヶ月18回 89,842円/月×2ヶ月（税込）',
    trial: '無料カウンセリング（体験トレーニングあり）',
    features: ['女性専用', '完全個室', '下半身・脚やせ特化', '託児サポート', '手ぶらOK'],
    description: '完全女性専用・完全個室のパーソナルジムです。下半身を中心にトレーニングする「太ももダイエットプログラム」があり、公式サイトでは受賞歴のあるチャンピオンが監修し、医師のアドバイスを受けてプログラム化したと案内しています。三食を食べながら取り組む食事指導が付きます。近隣の託児施設を利用した場合、1セッションにつき最大1,000円の託児費を負担する制度があります。',
    access: '都営大江戸線 練馬駅A1出口徒歩1分',
    address: '東京都練馬区豊玉北5-18-10 プリマヴェーラ602',
    popularPlan: { name: '太ももダイエットプログラム', description: '下半身を中心としたトレーニングで、体重・体脂肪も落としたい方向けのプログラムです。2ヶ月18回・入会金無料です。', price: '89,842円/月×2ヶ月（税込）' },
    options: ['託児費補助（1セッション最大1,000円）', 'トライアルプラン 4回44,000円（税込・カウンセリング当日の入会で入会金38,500円が無料）', '分割 月々4,991円〜（36回払いの例・税込）', 'シューズ・靴下・タオル・シャワールームの無料レンタル'],
    userProfile: { ageRange: '公式サイトでご確認ください', genderRatio: '女性100%（女性専用）', purpose: ['太もも痩せ', '下半身痩せ', '産後ダイエット'] },
    basicInfo: { hours: '月〜日 7:00〜23:00', closed: '公式の営業日表は月〜日（定休日の記載なし）', facilities: ['完全個室', 'シャワールーム'] },
  },
  {
    name: 'OUTLINE（アウトライン）練馬店',
    officialUrl: 'https://www.outline-gym.com/gym/nerima',
    price: 'フルサポートコース16回 184,800円〜（税込・入会金0円）',
    trial: 'カウンセリング・体験（3,300円分）が今なら無料',
    features: ['女性専用', '完全個室', '食事指導付き', '生涯リバウンドサポート', '子連れOK'],
    description: '女性専用・完全個室のマンツーマンパーソナルジムです。トレーニングと食事管理をサポートし、遺伝子検査（入会時1回）・よもぎ蒸し・ウェアとタオルのレンタル・アミノ酸ドリンクとプロテインがコースに含まれます。コース修了後もLINEで相談でき、公式サイトでは卒業後のアフターフォローを「一生」行うと案内しています。お子さま連れでも利用できます。',
    access: '練馬駅から徒歩4分',
    address: '東京都練馬区豊玉北4-25-12 Stretzia101号室',
    popularPlan: { name: 'フルサポートコース（16回）', description: '1回あたり11,550円です。終了後はクラブメンバーへ自動移行し、月2回以上・最低3ヶ月の継続が必要です。', price: '184,800円（税込）' },
    options: ['フルサポートコース 24回264,000円・32回334,400円（税込）', '通常コース 16回220,000円・24回316,800円・32回404,800円（税込）', 'ミニマムコース 30分1回5,500円（税込・遺伝子検査とよもぎ蒸しは含まれません）', '学割・モニター割・乗り換え割 15%OFF'],
    userProfile: { ageRange: '公式サイトでご確認ください', genderRatio: '女性100%（女性専用）', purpose: ['ダイエット', 'ボディメイク', 'リバウンド防止'] },
    basicInfo: { hours: '9:00〜23:00', closed: '不定休', facilities: ['完全個室', 'よもぎ蒸し', 'ウェア・タオルのレンタル'] },
  },
  {
    name: 'UNDEUX SUPERBODY 練馬スタジオ',
    officialUrl: 'https://www.diet-undeux.jp/studio/nerima/',
    price: '月2回 20,500円〜（ALL会員・税込）',
    trial: '体験トレーニング（約60分）0円・カウンセリング無料',
    features: ['女性専用', '月額制', '女性トレーナー在籍', '手ぶらOK'],
    description: '女性専用の月額制パーソナルジムで、練馬駅から徒歩2分です。月額制の「スタンダードプラン」と、宅配食・栄養士サポートが付く「コミットプラン」があります。食事相談は無料です。シューズ・ウェア・タオルの貸し出し、F Organicsの基礎化粧品、ヘアアイロン・ドライヤー、パウダールームがあり、マシンピラティスも用意しています。',
    access: '「練馬駅」より徒歩2分',
    address: '東京都練馬区豊玉北5-19-9 ラ・フロレゾン 8階',
    popularPlan: { name: 'スタンダードプラン（月4回）', description: 'DAY会員（平日9時〜18時）29,100円、ALL会員（8時〜22時）33,400円です。', price: '月4回 29,100円〜（税込）' },
    options: ['スタンダードプラン 月2回 ALL会員20,500円／月8回 DAY会員58,200円・ALL会員66,800円（税込）', 'コミットプラン 月6回79,200円（税込・栄養士サポート・宅配食30食〔送料別途〕）', '食事相談 0円', 'シューズ・ウェア・タオルのレンタル 0円'],
    userProfile: { ageRange: '公式サイトでご確認ください', genderRatio: '女性100%（女性専用）', purpose: ['ダイエット', '食事改善'] },
    basicInfo: { hours: '8:00〜22:00', closed: '不定休', facilities: ['マシンピラティス', 'パウダールーム', '更衣室'] },
  },
]

const faqs = [
  { question: '練馬で女性専用のパーソナルジムはどこですか？', answer: '公式サイトで女性専用と確認できたのは、ビーコンセプト 練馬店、OUTLINE（アウトライン）練馬店、UNDEUX SUPERBODY 練馬スタジオです。かたぎり塾 練馬店は男女とも利用でき、公式サイトでは男性の利用率を約4割と案内しています（2026年12月21日 各公式サイトで確認）。' },
  { question: '練馬のパーソナルジムの料金の目安はいくらですか？', answer: '公式サイト掲載の料金では、かたぎり塾 練馬店は月4回 33,000円です（税込・1回60分）。ビーコンセプト 練馬店は太ももダイエットプログラム 2ヶ月18回 89,842円/月×2ヶ月です（税込）。OUTLINE（アウトライン）練馬店はフルサポートコース16回 184,800円です（税込・入会金0円）。UNDEUX SUPERBODY 練馬スタジオは月2回 20,500円（ALL会員）・月4回 29,100円（DAY会員）からです（税込）。キャンペーン等で変動するため最新は各公式サイトでご確認ください。' },
  { question: '練馬駅から近いジムはどこですか？', answer: '公式サイトの表記では、かたぎり塾 練馬店は西武池袋線 練馬駅から徒歩1分、ビーコンセプト 練馬店は都営大江戸線 練馬駅A1出口から徒歩1分、UNDEUX SUPERBODY 練馬スタジオは練馬駅から徒歩2分、OUTLINE（アウトライン）練馬店は練馬駅から徒歩4分です。' },
  { question: '体験やカウンセリングは無料で受けられますか？', answer: 'かたぎり塾 練馬店は体験トレーニングが0円で、体験当日に入会すると入会金55,000円が0円になります。ビーコンセプト 練馬店は無料カウンセリングの中で体験トレーニングを実施しています。OUTLINE（アウトライン）練馬店は、カウンセリング・体験料金3,300円分が今なら無料です。UNDEUX SUPERBODY 練馬スタジオは体験トレーニング（約60分）が0円です（2026年12月21日 各公式サイトで確認）。' },
  { question: '早朝や夜に通えるジムはありますか？', answer: '公式サイトの営業時間は、ビーコンセプト 練馬店が月〜日 7:00〜23:00、OUTLINE（アウトライン）練馬店が9:00〜23:00（不定休）、UNDEUX SUPERBODY 練馬スタジオが8:00〜22:00（不定休）、かたぎり塾 練馬店が平日10:00〜22:00・土日9:00〜21:00（月・木定休）です。' },
  { question: '子連れで通えるジムはありますか？', answer: 'かたぎり塾 練馬店は、乳幼児を連れての利用ができ、お子様用のパーソナルスペースを用意すると案内しています。ビーコンセプト 練馬店は、近隣の託児施設に預けた場合に1セッション最大1,000円を負担し、完全個室のためお子様連れも可能と案内しています。OUTLINE（アウトライン）練馬店も「お子さま連れOK」と案内しています。UNDEUX SUPERBODY 練馬スタジオの公式ページには、子連れでの利用に関する記載がありません。' },
  { question: '初心者でも大丈夫ですか？', answer: 'はい。パーソナルジムはマンツーマン指導が基本のため、運動経験がなくても一人ひとりのレベルに合わせてメニューを組んでもらえます。不安な場合は体験時に運動歴を伝えてご相談ください。' },
]

export default function NerimaPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <main data-reveal className="pt-16 bg-white">
        <section className="bg-gradient-to-br from-ivory via-ivory to-sand py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-accent text-xs mb-2">更新日 2026年12月21日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-brand-text mb-4">
              練馬の女性向けパーソナルジム<br className="hidden md:block" />おすすめ{gyms.length}選・料金比較
            </h1>
          </div>
        </section>

        <section className="bg-white py-3 border-b border-line">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <nav className="text-sm text-brand-light">
              <Link href="/" className="hover:text-accent transition">ホーム</Link>{' > '}
              <span className="text-brand-muted">練馬</span>
            </nav>
          </div>
        </section>

        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-brand-muted leading-relaxed mb-6">本ページはG-PersonalGym編集部が作成しています。</p>
            <p className="text-brand-muted leading-relaxed mb-6">「練馬で女性が通いやすいパーソナルジムを探している」「駅近で通いやすいジムが知りたい」という方のために、練馬エリアの女性向けパーソナルジム{gyms.length}選をまとめました。掲載情報はすべて各ジムの公式サイトで確認したものです（2026年12月21日時点）。</p>
            <div className="bg-ivory border-l-4 border-accent p-6 mb-8">
              <h2 className="text-lg font-bold text-brand-text mb-4">こんな人におすすめ</h2>
              <ul className="space-y-2 text-brand-muted">
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>練馬で女性向けのパーソナルジムを探している</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>駅近で通いやすいジムが良い</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>料金を比較して選びたい</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>体験を受けてから決めたい</span></li>
              </ul>
            </div>
          </div>
        </section>

        <AreaContext slug="nerima" />

        <WhyWomenOnly area="練馬" />

        <PriceComparisonTable gyms={gyms} areaName="練馬" />

        <section className="py-16 bg-ivory" id="gyms">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">練馬のおすすめ女性向けパーソナルジム{gyms.length}選</h2>
            <div className="space-y-8">{gyms.map((gym, index) => (<GymCard key={index} gym={gym} index={index} />))}</div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">目的別の選び方</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">女性専用にこだわる</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・ビーコンセプト 練馬店</li><li className="text-brand-muted">・OUTLINE（アウトライン）練馬店</li><li className="text-brand-muted">・UNDEUX SUPERBODY 練馬スタジオ</li></ul>
              </div>
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">月額制で始めやすい</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・かたぎり塾 練馬店</li><li className="text-brand-muted">・ビーコンセプト 練馬店</li><li className="text-brand-muted">・UNDEUX SUPERBODY 練馬スタジオ</li></ul>
              </div>
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">完全個室でマンツーマン</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・かたぎり塾 練馬店</li><li className="text-brand-muted">・ビーコンセプト 練馬店</li><li className="text-brand-muted">・OUTLINE（アウトライン）練馬店</li></ul>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-ivory">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-4 text-center">練馬の料金一覧【2026年12月21日・公式サイト調べ】</h2>
            <p className="text-brand-light text-xs text-center mb-8">キャンペーン等により変動します。最新の料金は必ず各公式サイトでご確認ください。</p>
            <ul className="bg-white rounded-xl p-6 md:p-8 border border-line space-y-3">
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">かたぎり塾 練馬店</span><span className="text-brand-muted text-sm">月4回 33,000円（税込・1回60分）</span></li>
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">ビーコンセプト 練馬店</span><span className="text-brand-muted text-sm">太ももダイエットプログラム 2ヶ月18回 89,842円/月×2ヶ月（税込）</span></li>
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">OUTLINE（アウトライン）練馬店</span><span className="text-brand-muted text-sm">フルサポートコース16回 184,800円〜（税込・入会金0円）</span></li>
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">UNDEUX SUPERBODY 練馬スタジオ</span><span className="text-brand-muted text-sm">月2回 20,500円〜（ALL会員・税込）</span></li>
            </ul>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">練馬で選ぶ際の注意点</h2>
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
            <p className="text-brand-muted leading-relaxed mb-4">練馬エリアの女性向けパーソナルジム{gyms.length}選をご紹介しました。掲載内容はすべて各ジムの公式サイトで確認した情報です（2026年12月21日時点）。</p>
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
      <RelatedAreas currentSlug="nerima" />
      <SiteFooter />
    </>
  )
}
