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
  ...pageUrlMeta('/areas/takadanobaba/'),
  title: '高田馬場の女性向けパーソナルジムおすすめ3選｜料金比較',
  description: '高田馬場の女性向けパーソナルジム3選を比較しています。Diet Space・パーソナルランド・Kirei by QUALITAS 早稲田店の料金・体験・住所・営業時間を、2026年12月31日に各公式サイトで確認して掲載しています。',
  keywords: '女性専用パーソナルジム,高田馬場,東京,おすすめ,料金,比較,ダイエット,ボディメイク',
}

// 2026-12-31 照合。Diet Space=tr-in.com の /takadanobaba・/fee-system・/faq、パーソナルランド=personalland.site の /・/planandplice/・/access/・/faq/・/nenmatsu-nenshi-2026-2027/、
// Kirei=kirei-qualitas.com の /price-system/・/trial-lesson/・/access/・/questions/・/service/（トップは自分自身への転送を返すため未確認）
const gyms = [
  {
    name: 'Diet Space 高田馬場',
    officialUrl: 'https://tr-in.com/takadanobaba',
    price: '1回 ショート50 11,000円／スタンダード80 16,500円、4回チケット 39,600円／59,400円（税込）',
    trial: '体験＆面談60分 5,500円（税込）／カウンセリング20分は毎月先着3名まで無料',
    features: ['40〜50代の女性から支持', '骨格タイプ別プログラム', '週1回のトレーニング', '食事のアドバイスあり'],
    description: '西武フィットネスクラブ（BIGBOX高田馬場4F）で行う、ダイエット・ボディメイク専門のマンツーマン指導です。公式サイトでは、特に40〜50代の女性から支持されていると案内しています。クラブの会員でない場合は、体験＆面談と毎回のトレーニングで、指導料金とは別に施設利用料がかかります。',
    access: '高田馬場駅 徒歩1分（BIGBOX高田馬場4F）',
    address: '東京都新宿区高田馬場1丁目35-3 BIGBOX高田馬場 4F',
    popularPlan: { name: 'ショート50／スタンダード80', description: 'ショート50は食事のアドバイスとトレーニングの50分、スタンダード80は骨格調整ストレッチが加わる80分です。', price: '4回チケット 39,600円／59,400円（税込）' },
    options: ['4回チケットの有効期限は初回利用から6か月', '会員以外は施設利用料が別途必要', 'レンタルウェア・シューズ・タオル（有料）'],
    userProfile: { ageRange: '40〜50代の女性から支持（公式）', genderRatio: '公式サイトに性別の条件の記載なし', purpose: ['ボディメイク', 'ダイエット', '姿勢改善'] },
    basicInfo: { hours: '月〜金 8:30〜23:00／土 8:30〜21:30／日・祝 10:00〜20:30', closed: '毎月15日・30日、年末年始', facilities: ['シャワー', 'お風呂', 'ロッカー', 'プール'] },
  },
  {
    name: 'パーソナルランド',
    officialUrl: 'https://www.personalland.site/',
    price: '月2回（30分）9,900円／月4回（60分）33,440円／月8回（60分）59,840円（税込）',
    trial: '初回体験60分 2,200円（通常8,800円・当日入会で無料）',
    features: ['会員は女性が多い（公式）', 'マシンピラティス×筋トレ', 'キッズスペースあり', '食事指導あり'],
    description: 'マシンピラティスと筋トレを組み合わせられる月額制のパーソナルジムです。会員は女性が多く、8割以上が運動初心者・ジム未経験と公式サイトで案内しています。トレーニング中もお子様の様子を確認できる場所にキッズスペースがあります。男性も利用できます。',
    access: '高田馬場駅・下落合駅 徒歩7分／目白駅 徒歩14分',
    address: '東京都新宿区下落合2丁目6-21 サンプロビル2階',
    popularPlan: { name: '月4回（60分）', description: '筋トレとマシンピラティスに、ストレッチを加えた60分です。平日13〜18時限定のデイタイムは32,240円です。', price: '月33,440円（税込・4か月目から31,768円）' },
    options: ['月4回（30分）19,800円', 'デイタイム（平日13〜18時）月4回60分 32,240円／月8回60分 57,840円', '4か月目からは5%引き（月2回プランは対象外）', '入会金 11,000円（体験当日の入会で無料）'],
    userProfile: { ageRange: '20代〜60代（30代が中心・公式）', genderRatio: '男女共用（会員は女性が多いと公式記載）', purpose: ['ダイエット', 'ピラティス', '姿勢改善'] },
    basicInfo: { hours: '平日 10:00〜22:00／土日祝 10:00〜19:00', closed: '2027年1月1日〜3日は休業', facilities: ['キッズスペース', 'ロッカー・更衣スペース', 'レンタルシューズ無料', 'シャワーなし'] },
  },
  {
    name: 'Kirei by QUALITAS 早稲田店',
    officialUrl: 'https://kirei-qualitas.com/',
    price: '月4回 24,200円／月6回 31,900円／月8回 38,500円（税込）',
    trial: '体験レッスン 5,500円（体験当日の入会で無料）',
    features: ['女性専用', 'セミパーソナル', '1人ずつのブース制', '手ぶらで通える'],
    description: '女性専用のセミパーソナルジムです。トレーニングブースは半個室で、ほかの会員と一緒にトレーニングを行うことはありません。ウェア・シューズ・タオル・水は無料で、レッスンのない日もセルフトレーニングを無料で利用できます。高田馬場からは東西線で1駅です。',
    access: '東西線 早稲田駅 徒歩1分（高田馬場から東西線1駅）',
    address: '東京都新宿区馬場下町61-4 長谷部第11ビル5F',
    popularPlan: { name: '月4回・6回・8回プラン', description: '通い放題プランもありますが、料金ページに金額の記載はありません（2026年12月31日時点）。', price: '月24,200円〜38,500円（税込）' },
    options: ['入会金 16,500円（体験当日の入会で無料）', '体験当日の入会で初月会費から10,000円割引', '単発チケット（会員限定）1回 5,500円', '靴下は持参'],
    userProfile: { ageRange: '18歳以上', genderRatio: '女性100%（女性専用）', purpose: ['ダイエット', '運動習慣', 'ボディメイク'] },
    basicInfo: { hours: '9:00〜23:00（最終受付22:00・公式のアクセスページ）', closed: '毎月5日・25日（土日祝を除く）、年末年始', facilities: ['更衣室', '駐輪スペース', 'シャワーなし'] },
  },
]

const faqs = [
  { question: '高田馬場で女性専用のパーソナルジムはどこですか？', answer: '掲載している3つのジムのうち、女性専用はKirei by QUALITAS 早稲田店です。最寄りは高田馬場駅から東西線で1駅の早稲田駅です。パーソナルランドは男女とも利用でき、会員は女性が多いと公式サイトで案内しています（2026年12月31日確認）。' },
  { question: '高田馬場のパーソナルジムの料金の目安はいくらですか？', answer: '月4回の料金は、Kirei by QUALITAS 早稲田店が24,200円（セミパーソナル）、パーソナルランドが30分19,800円・60分33,440円です。Diet Space 高田馬場は4回チケットが50分39,600円・80分59,400円で、クラブの会員でない場合は施設利用料が別にかかります（いずれも税込・2026年12月31日に各公式サイトで確認）。' },
  { question: '高田馬場駅から近いジムはどこですか？', answer: 'Diet Space 高田馬場は高田馬場駅から徒歩1分のBIGBOX高田馬場4Fにあります。パーソナルランドは高田馬場駅・下落合駅から徒歩7分です。Kirei by QUALITAS 早稲田店は、東西線 早稲田駅から徒歩1分です。' },
  { question: '体験やカウンセリングは無料で受けられますか？', answer: 'Diet Space 高田馬場は、20分のカウンセリングが毎月先着3名まで無料で、体験＆面談は5,500円です。パーソナルランドの初回体験は2,200円、Kirei by QUALITAS 早稲田店の体験レッスンは5,500円で、この2つは体験当日に入会すると体験料と入会金が無料になります（税込・2026年12月31日確認）。' },
  { question: '子連れで通えるジムはありますか？', answer: 'パーソナルランドは子連れで利用できます。トレーニング中もお子様の様子を確認できる場所にキッズスペースがあり、予約の際に子連れの旨を伝えるよう案内しています。' },
  { question: 'シャワーを使えるジムはありますか？', answer: 'Diet Space 高田馬場は西武フィットネスクラブの館内にあり、シャワー・お風呂・ロッカーがあります。パーソナルランドとKirei by QUALITAS 早稲田店にはシャワーがありません。' },
  { question: '初心者でも大丈夫ですか？', answer: 'パーソナルランドは会員の8割以上が運動初心者・ジム未経験、Kirei by QUALITAS 早稲田店は会員の90%以上がトレーニング未経験と公式サイトで案内しています。Diet Space 高田馬場も、運動が苦手な方に合わせて強度を調整すると案内しています。' },
]

export default function TakadanobabaPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <main data-reveal className="pt-16 bg-white">
        <section className="bg-gradient-to-br from-ivory via-ivory to-sand py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-accent text-xs mb-2">更新日 2026年12月31日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-brand-text mb-4">
              高田馬場の女性向けパーソナルジム<br className="hidden md:block" />おすすめ{gyms.length}選・料金比較
            </h1>
          </div>
        </section>

        <section className="bg-white py-3 border-b border-line">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <nav className="text-sm text-brand-light">
              <Link href="/" className="hover:text-accent transition">ホーム</Link>{' > '}
              <span className="text-brand-muted">高田馬場</span>
            </nav>
          </div>
        </section>

        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-brand-muted leading-relaxed mb-6">本ページはG-PersonalGym編集部が作成しています。</p>
            <p className="text-brand-muted leading-relaxed mb-6">「高田馬場で女性が通いやすいパーソナルジムを探している」「駅近で通いやすいジムが知りたい」という方のために、高田馬場エリアの女性向けパーソナルジム{gyms.length}選をまとめました。掲載情報は、2026年12月31日に各ジムの公式サイトで確認したものです。</p>
            <div className="bg-accent-tint border border-line rounded-xl p-5 mb-8">
              <p className="text-brand-muted text-sm leading-relaxed">※女性専用のジムは、高田馬場駅から東西線で1駅の早稲田駅にあるKirei by QUALITAS 早稲田店（セミパーソナル）です。高田馬場駅から徒歩圏内のジムは、女性の利用が多い2つのジムを掲載しています。</p>
            </div>
            <div className="bg-ivory border-l-4 border-accent p-6 mb-8">
              <h2 className="text-lg font-bold text-brand-text mb-4">こんな人におすすめ</h2>
              <ul className="space-y-2 text-brand-muted">
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>高田馬場で女性向けのパーソナルジムを探している</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>駅近で通いやすいジムが良い</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>料金を比較して選びたい</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>体験を受けてから決めたい</span></li>
              </ul>
            </div>
          </div>
        </section>

        <AreaContext slug="takadanobaba" />

        <WhyWomenOnly area="高田馬場" />

        <PriceComparisonTable gyms={gyms} areaName="高田馬場" />

        <section className="py-16 bg-ivory" id="gyms">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">高田馬場のおすすめ女性向けパーソナルジム{gyms.length}選</h2>
            <div className="space-y-8">{gyms.map((gym, index) => (<GymCard key={index} gym={gym} index={index} />))}</div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">目的別の選び方</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">女性専用にこだわる</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・Kirei by QUALITAS 早稲田店</li></ul>
              </div>
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">月額制で始めやすい</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・パーソナルランド</li><li className="text-brand-muted">・Kirei by QUALITAS 早稲田店</li></ul>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-ivory">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-4 text-center">高田馬場の料金一覧【2026年12月・公式サイト調べ】</h2>
            <p className="text-brand-light text-xs text-center mb-8">キャンペーン等により変動します。最新の料金は必ず各公式サイトでご確認ください。</p>
            <ul className="bg-white rounded-xl p-6 md:p-8 border border-line space-y-3">
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">Diet Space 高田馬場</span><span className="text-brand-muted text-sm">1回 ショート50 11,000円／スタンダード80 16,500円、4回チケット 39,600円／59,400円（税込・会員以外は施設利用料が別途必要）</span></li>
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">パーソナルランド</span><span className="text-brand-muted text-sm">月2回（30分）9,900円／月4回（60分）33,440円／月8回（60分）59,840円（税込・4か月目から5%引き。月2回は対象外）</span></li>
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">Kirei by QUALITAS 早稲田店</span><span className="text-brand-muted text-sm">月4回 24,200円／月6回 31,900円／月8回 38,500円（税込・入会金16,500円）</span></li>
            </ul>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">高田馬場で選ぶ際の注意点</h2>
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
            <p className="text-brand-muted leading-relaxed mb-4">高田馬場エリアの女性向けパーソナルジム{gyms.length}選をご紹介しました。掲載内容は、2026年12月31日に各ジムの公式サイトで確認した情報です。</p>
            <p className="text-brand-muted leading-relaxed">料金やキャンペーンは変動するため、気になるジムが見つかったら公式サイトで最新情報を確認し、まずは体験・カウンセリングを受けてみてください。</p>
          </div>
        </section>

        <section className="py-16 bg-gradient-to-r from-accent to-accent-dark text-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
            <h2 className="text-2xl font-bold mb-4">体験・カウンセリングで比較</h2>
            <p className="text-white/80 mb-8">複数のジムを比較し、ご自身に合ったジムをお選びください。</p>
            <Link href="/ranking/" className="inline-block bg-white text-accent px-10 py-4 text-sm font-bold rounded-full hover:bg-accent-tint transition-all">おすすめランキングを見る</Link>
          </div>
        </section>
        <IntentGuideLinks />
      </main>
      <RelatedAreas currentSlug="takadanobaba" />
      <SiteFooter />
    </>
  )
}
