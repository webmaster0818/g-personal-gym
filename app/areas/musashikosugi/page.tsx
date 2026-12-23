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
  ...pageUrlMeta('/areas/musashikosugi/'),
  title: '武蔵小杉の女性向けパーソナルジムおすすめ4選｜料金比較',
  description: '武蔵小杉の女性向けパーソナルジム4選を比較しています。UNDEUX・ファディー・かたぎり塾・BEYONDの武蔵小杉の店舗の料金・体験・住所・営業時間を2026年12月23日に各公式サイトで確認して掲載しています。',
  keywords: '女性専用パーソナルジム,武蔵小杉,神奈川,おすすめ,料金,比較,ダイエット,ボディメイク',
}

const gyms = [
  {
    name: 'UNDEUX SUPERBODY 武蔵小杉スタジオ',
    officialUrl: 'https://www.diet-undeux.jp/studio/musashikosugi/',
    price: 'スタンダードプラン（ALL会員）月2回 21,300円／月4回 34,800円／月8回 69,600円（税込）',
    trial: '無料体験あり（0円）',
    features: ['女性専用', 'マシンピラティス対応', '手ぶらOK', '食事相談無料', '子連れOK'],
    description: '女性専用のパーソナルジムです。月額制の「スタンダードプラン」と、宅配食・栄養士サポートが付く「コミットプラン」があります。パーソナルトレーニングのほか、マシンピラティスも受けられます。',
    access: '各線「武蔵小杉駅」徒歩1分',
    address: '神奈川県川崎市中原区小杉町1丁目403-60 小杉ビルディング7階',
    popularPlan: { name: 'スタンダードプラン', description: '月額制のマンツーマントレーニングです。', price: 'ALL会員（8〜22時）月2回21,300円／月4回34,800円／月8回69,600円、DAY会員（平日9〜18時）月4回30,300円／月8回60,600円（税込）' },
    options: ['コミットプラン月6回79,200円（税込・宅配食30食付き、宅配食の送料は別途）', 'シューズ・ウェア・タオル無料レンタル', '継続割あり'],
    userProfile: { ageRange: '公式サイトでご確認ください', genderRatio: '女性100%（女性専用）', purpose: ['ダイエット', 'ボディメイク', 'ピラティス'] },
    basicInfo: { hours: '8:00〜22:00（平日を中心に9:00開店の場合あり）', closed: '不定休', facilities: ['レンタルウェア・シューズ'] },
  },
  {
    name: 'ファディー（FURDI）武蔵小杉医大通り店',
    officialUrl: 'https://furdi.jp/studio/musashikosugi-idai/',
    price: 'プレミアム会員 月額8,778円／スタンダード会員 月額9,878円（税込・通い放題）',
    trial: '無料体験あり（0円）',
    features: ['女性専用', 'AIパーソナル', '通い放題', '予約不要', '1回30分'],
    description: '女性専用の低価格パーソナルジムです。1回30分・予約不要で通い放題です。プレミアム会員は1年契約が前提で、1年以内に退会すると、在籍期間分のスタンダード会員との差額が契約解除料としてかかります。',
    access: 'JR南武線 武蔵小杉駅徒歩5分（東急東横線・目黒線 新丸子駅徒歩3分）',
    address: '神奈川県川崎市中原区小杉町1-518 古林ビル1階',
    options: ['カード発行手数料3,300円＋事務手数料5,500円（税込・入会時）', 'スタンダード会員は契約解除料なし', 'プライベート会員「ファディーPlus+」あり（遺伝子検査・月2回までのマンツーマンサポート）', '有料シューズロッカーあり'],
    userProfile: { ageRange: '公式サイトでご確認ください', genderRatio: '女性100%（女性専用）', purpose: ['ダイエット', '運動習慣'] },
    basicInfo: { hours: '5:00〜23:00（スタッフ対応は水曜を除く平日・土曜の10:30〜19:00。水・日・祝は無人営業）', closed: '記載なし（水・日・祝は無人営業）', facilities: ['更衣室・ロッカー', '洗面台', 'ストレッチスペース', '駐輪スペース'] },
  },
  {
    name: 'かたぎり塾 武蔵小杉店',
    officialUrl: 'https://katagirijuku.jp/gyms/musashikosugi',
    price: '月4回 33,000円／月8回 59,400円（税込・1回60分）',
    trial: '体験トレーニング0円（体験当日の入会で入会金55,000円が0円）',
    features: ['月額制', '完全個室', 'AI食事指導', '手ぶらOK', '子連れOK'],
    description: '月額制の完全個室マンツーマンジムです。公式アプリのAI食事指導を無料で利用できます。男女とも利用でき、公式サイトでは男性の利用率を約4割と案内しています。',
    access: 'JR・東急 武蔵小杉駅徒歩5分',
    address: '神奈川県川崎市中原区小杉御殿町2-35-9 BENCH-BLD 2階',
    options: ['無期限チケット 1回8,800円（税込）', 'ペアプラン月4回 2人合計49,500円（税込）', '入会金55,000円→体験当日の入会で0円', 'お子様連れOK（お子様用のパーソナルスペースあり）'],
    userProfile: { ageRange: '公式サイトでご確認ください', genderRatio: '男女共用（公式：男性の利用率 約4割）', purpose: ['ダイエット', 'ボディメイク'] },
    basicInfo: { hours: '平日10:00〜22:00／土9:00〜21:00／日9:00〜20:00', closed: '月・金', facilities: ['完全個室', 'ウォーターサーバー', 'レンタルウェア・シューズ'] },
  },
  {
    name: 'BEYOND 武蔵小杉店',
    officialUrl: 'https://beyond-musashikosugi.com/',
    price: 'ライフプランニング16（16回・2ヶ月）290,400円（入会金無料・税区分の記載なし）',
    trial: '体験トレーニング 通常11,000円→0円（60分）',
    features: ['女性の利用者約7割', '食事管理付き', 'シャワーあり', '手ぶらOK'],
    description: '食事管理が付く「ライフプランニングコース」と回数券コースがあるパーソナルジムです。女性専用ではなく、公式サイトでは利用者の男女比を男性3：女性7、女性のパーソナルトレーナーも多数在籍と案内しています。',
    access: '武蔵小杉駅北口徒歩5分',
    address: '神奈川県川崎市中原区新丸子東1丁目835-5 KAHALA EAST2',
    options: ['ライフプランニング24（24回・3ヶ月）435,600円／32（32回・4ヶ月）545,600円', 'ライフプランニング40（40回・5ヶ月）642,000円／48（48回・6ヶ月）746,400円', '1回55分・プロテイン付き', '分割払いは最大24回（月々4,300円〜）', 'ウェア・シューズ・タオルのレンタルあり'],
    userProfile: { ageRange: '公式サイトでご確認ください', genderRatio: '男女共用（公式：男性3・女性7）', purpose: ['ボディメイク', 'ダイエット'] },
    basicInfo: { hours: '公式サイトに記載なし', closed: '公式サイトに記載なし', facilities: ['ロッカールーム', 'シャワールーム'] },
  },
]

const faqs = [
  { question: '武蔵小杉で女性専用のパーソナルジムはどこですか？', answer: '公式サイトで女性専用と確認できたのは、UNDEUX SUPERBODY 武蔵小杉スタジオとファディー（FURDI）武蔵小杉医大通り店です。かたぎり塾 武蔵小杉店とBEYOND 武蔵小杉店は男女とも利用できます。公式サイトでは、かたぎり塾が男性の利用率を約4割、BEYOND が男女比を男性3：女性7と案内しています（2026年12月23日 各公式サイトで確認）。' },
  { question: '武蔵小杉のパーソナルジムの料金の目安はいくらですか？', answer: '公式サイト掲載の料金では、ファディー（FURDI）武蔵小杉医大通り店は通い放題でプレミアム会員が月額8,778円・スタンダード会員が月額9,878円です（税込）。UNDEUX SUPERBODY 武蔵小杉スタジオは月2回 21,300円・月4回 34,800円（ALL会員・税込）、かたぎり塾 武蔵小杉店は月4回 33,000円・月8回 59,400円です（税込）。BEYOND 武蔵小杉店はライフプランニングコース16回（2ヶ月）290,400円からです（税区分の記載なし）。キャンペーン等で変動するため最新は各公式サイトでご確認ください。' },
  { question: '武蔵小杉駅から近いジムはどこですか？', answer: '公式サイトの表記では、UNDEUX SUPERBODY 武蔵小杉スタジオが武蔵小杉駅から徒歩1分です。ファディー（FURDI）武蔵小杉医大通り店、かたぎり塾 武蔵小杉店、BEYOND 武蔵小杉店はいずれも徒歩5分です。ファディーは新丸子駅からは徒歩3分です。' },
  { question: '体験やカウンセリングは無料で受けられますか？', answer: '4店とも体験は無料です。かたぎり塾 武蔵小杉店は、体験当日に入会すると入会金55,000円が0円になります。BEYOND 武蔵小杉店は、通常11,000円の体験トレーニング（60分）が0円です（2026年12月23日 各公式サイトで確認）。' },
  { question: '子連れで通えるジムはありますか？', answer: 'かたぎり塾 武蔵小杉店は、乳幼児を連れての利用ができ、お子様用のパーソナルスペースを用意すると案内しています。UNDEUX SUPERBODY 武蔵小杉スタジオも「子連れOK」と案内しており、産後2ヶ月からトレーニングを受けられます。条件は各公式サイトでご確認ください。' },
  { question: '早朝や夜に通えるジムはありますか？', answer: '公式サイトの営業時間は、ファディー（FURDI）武蔵小杉医大通り店が5:00〜23:00（スタッフ対応は水曜を除く平日・土曜の10:30〜19:00）、UNDEUX SUPERBODY 武蔵小杉スタジオが8:00〜22:00（不定休）、かたぎり塾 武蔵小杉店が平日10:00〜22:00・土曜9:00〜21:00・日曜9:00〜20:00（月・金定休）です。BEYOND 武蔵小杉店は公式サイトに営業時間の記載がありません。' },
  { question: '初心者でも大丈夫ですか？', answer: 'はい。パーソナルジムはマンツーマン指導が基本のため、運動経験がなくても一人ひとりのレベルに合わせてメニューを組んでもらえます。不安な場合は体験時に運動歴を伝えてご相談ください。' },
]

export default function MusashikosugiPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <main data-reveal className="pt-16 bg-white">
        <section className="bg-gradient-to-br from-ivory via-ivory to-sand py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-accent text-xs mb-2">更新日 2026年12月23日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-brand-text mb-4">
              武蔵小杉の女性向けパーソナルジム<br className="hidden md:block" />おすすめ{gyms.length}選・料金比較
            </h1>
          </div>
        </section>

        <section className="bg-white py-3 border-b border-line">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <nav className="text-sm text-brand-light">
              <Link href="/" className="hover:text-accent transition">ホーム</Link>{' > '}
              <span className="text-brand-muted">武蔵小杉</span>
            </nav>
          </div>
        </section>

        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-brand-muted leading-relaxed mb-6">本ページはG-PersonalGym編集部が作成しています。</p>
            <p className="text-brand-muted leading-relaxed mb-6">「武蔵小杉で女性が通いやすいパーソナルジムを探している」「駅近で通いやすいジムが知りたい」という方のために、武蔵小杉エリアの女性向けパーソナルジム{gyms.length}選をまとめました。掲載情報はすべて各ジムの公式サイトで確認したものです（2026年12月23日時点）。</p>
            <div className="bg-ivory border-l-4 border-accent p-6 mb-8">
              <h2 className="text-lg font-bold text-brand-text mb-4">こんな人におすすめ</h2>
              <ul className="space-y-2 text-brand-muted">
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>武蔵小杉で女性向けのパーソナルジムを探している</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>駅近で通いやすいジムが良い</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>料金を比較して選びたい</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>体験を受けてから決めたい</span></li>
              </ul>
            </div>
          </div>
        </section>

        <AreaContext slug="musashikosugi" />

        <WhyWomenOnly area="武蔵小杉" />

        <PriceComparisonTable gyms={gyms} areaName="武蔵小杉" />

        <section className="py-16 bg-ivory" id="gyms">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">武蔵小杉のおすすめ女性向けパーソナルジム{gyms.length}選</h2>
            <div className="space-y-8">{gyms.map((gym, index) => (<GymCard key={index} gym={gym} index={index} />))}</div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">目的別の選び方</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">女性専用にこだわる</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・UNDEUX SUPERBODY 武蔵小杉スタジオ</li><li className="text-brand-muted">・ファディー（FURDI）武蔵小杉医大通り店</li></ul>
              </div>
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">月額制で始めやすい</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・UNDEUX SUPERBODY 武蔵小杉スタジオ</li><li className="text-brand-muted">・ファディー（FURDI）武蔵小杉医大通り店</li><li className="text-brand-muted">・かたぎり塾 武蔵小杉店</li></ul>
              </div>
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">完全個室でマンツーマン</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・かたぎり塾 武蔵小杉店</li></ul>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-ivory">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-4 text-center">武蔵小杉の料金一覧【2026年12月23日・公式サイト調べ】</h2>
            <p className="text-brand-light text-xs text-center mb-8">キャンペーン等により変動します。最新の料金は必ず各公式サイトでご確認ください。</p>
            <ul className="bg-white rounded-xl p-6 md:p-8 border border-line space-y-3">
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">UNDEUX SUPERBODY 武蔵小杉スタジオ</span><span className="text-brand-muted text-sm">スタンダードプラン（ALL会員）月2回 21,300円／月4回 34,800円／月8回 69,600円（税込）</span></li>
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">ファディー（FURDI）武蔵小杉医大通り店</span><span className="text-brand-muted text-sm">プレミアム会員 月額8,778円（1年契約が前提）／スタンダード会員 月額9,878円（税込・通い放題）</span></li>
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">かたぎり塾 武蔵小杉店</span><span className="text-brand-muted text-sm">月4回 33,000円／月8回 59,400円（税込・入会金55,000円→体験当日の入会で0円）</span></li>
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">BEYOND 武蔵小杉店</span><span className="text-brand-muted text-sm">ライフプランニングコース 16回（2ヶ月）290,400円〜48回（6ヶ月）746,400円（入会金無料・税区分の記載なし）</span></li>
            </ul>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">武蔵小杉で選ぶ際の注意点</h2>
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
            <p className="text-brand-muted leading-relaxed mb-4">武蔵小杉エリアの女性向けパーソナルジム{gyms.length}選をご紹介しました。掲載内容はすべて各ジムの公式サイトで確認した情報です（2026年12月23日時点）。</p>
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
      <RelatedAreas currentSlug="musashikosugi" />
      <SiteFooter />
    </>
  )
}
