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
  ...pageUrlMeta('/areas/esaka/'),
  title: '江坂の女性向けパーソナルジムおすすめ3選｜料金比較',
  description: '江坂のおすすめ女性向けパーソナルジム3選を比較しています。UNDEUX・fis.lady\'s・BOOTYなど、料金・体験・特徴を各公式サイトで確認のうえ掲載しています。',
  keywords: '女性専用パーソナルジム,江坂,大阪,おすすめ,料金,比較,ダイエット,ボディメイク',
}

const gyms = [
  {
    name: 'UNDEUX SUPERBODY 江坂スタジオ',
    officialUrl: 'https://www.diet-undeux.jp/studio/esaka/',
    price: 'スタンダードプラン月2回 20,500円〜（税込・ALL会員。DAY会員は月4回から）',
    trial: '体験トレーニング（約60分）0円（初めての方）・カウンセリング（約30分）無料',
    features: ['女性専用', '手ぶらOK', '食事相談無料', 'マシンピラティス対応'],
    description: '江坂駅徒歩1分の女性専用パーソナルジムです。月額制のスタンダードプランは食事相談が含まれ、ウェア・シューズ・タオルを無料で借りられるため手ぶらで通えます。予約時にパーソナルトレーニングとマシンピラティスのどちらかを選べます。',
    access: '江坂駅 徒歩1分',
    address: '大阪府吹田市江坂町1丁目23-34 第二梓ビル9階',
    options: ['月4回 DAY会員（平日9〜18時）29,100円・ALL会員 33,400円', '月8回 DAY会員 58,200円・ALL会員 66,800円', 'コミットプラン月6回79,200円（栄養士サポート・宅配食30食つき・宅配食送料別途）', '継続割（2ヶ月目から・最大10%）'],
    userProfile: { ageRange: '公式サイトでご確認ください', genderRatio: '女性100%（女性専用）', purpose: ['ダイエット', 'ボディメイク', 'ピラティス'] },
    basicInfo: { hours: '8:00〜22:00', closed: '不定休', facilities: ['シャワールーム', 'パウダールーム', 'ウォーターサーバー'] },
  },
  {
    name: 'fis.lady\'s 江坂店',
    officialUrl: 'https://fis-ladys.com/shop-list/esaka/',
    price: '月額制 月2回 18,900円〜／回数券8回 73,600円〜（税込）',
    trial: '初回体験 3,000円（税込・通常10,000円・公式店舗ページからの申込限定）。体験当日の入会で体験料0円・入会金50,000円→20,000円',
    features: ['女性専用', 'トレーナー全員女性', '完全個室', 'マシンピラティス＋パーソナル', '子連れ可'],
    description: '女性専用・トレーナーも全員女性の完全個室ジムです。マシンピラティスとパーソナルトレーニングを組み合わせ、ウェア・シューズ・タオルは無料で用意されています。ベビーカーのまま入室でき、2名で通えるペアプランもあります。',
    access: '御堂筋線・北大阪急行 江坂駅 8番出口 徒歩4分',
    address: '大阪府吹田市江の木町7-23 中路ビル3階',
    options: ['月額制 月4回34,800円・月8回62,800円（税込）', '回数券16回140,800円・32回265,600円（税込）', 'ペアプラン（月額制・回数券とも）'],
    userProfile: { ageRange: '公式サイトでご確認ください', genderRatio: '女性100%（女性専用）', purpose: ['ダイエット', 'ピラティス', 'ボディメイク'] },
    basicInfo: { hours: '10:00〜22:00（日〜土）', closed: '公式サイトでご確認ください', facilities: ['完全個室', 'ベビーベッド・バウンサー', '駐輪スペース'] },
  },
  {
    name: 'BOOTY FITNESS 江坂店',
    officialUrl: 'https://www.booty.fitness/studio/esaka/',
    price: '太もも痩せ＆美尻ダイエット 12回（60分）93,500円〜（税込）',
    trial: '体験料 通常5,500円（税込）。新春キャンペーン（2027年1月31日まで・新規入会の方）で体験料0円、体験当日の入会で入会金0円（他の特典と併用不可）',
    features: ['女性専用', '美尻・くびれ・太もも痩せ特化', '60分集中トレーニング'],
    description: '女性専用のボディメイクジムです。美尻・くびれ・太もも痩せに特化し、IFBB PRO 野田真奈氏が開発したBOOTY METHODによる60分のトレーニングを行います。',
    access: '江坂駅 徒歩2分',
    address: '大阪府吹田市江坂町1-18-18 江坂パークビル302号',
    options: ['太もも痩せ＆美尻ダイエット 16回121,000円・24回178,200円・32回232,000円（税込）', 'くびれ＆美ボディ 12回99,000円〜（税込）', '入会登録料11,000円（税込）', '新春キャンペーン：美ボディコース16回 128,700円→99,000円／リフォーマーピラティスコース14回 99,000円（先着5名）（税込・2027年1月31日まで）'],
    userProfile: { ageRange: '公式サイトでご確認ください', genderRatio: '女性100%（女性専用）', purpose: ['美尻', 'くびれづくり', '太もも痩せ'] },
    basicInfo: { hours: '平日 9:00〜22:00／土・日・祝 10:00〜19:00', closed: '第3日曜', facilities: ['公式サイトでご確認ください'] },
  },
]

const faqs = [
  { question: '江坂で女性専用のパーソナルジムはどこですか？', answer: '公式サイトで女性専用（または女性専門）と確認できたのは、UNDEUX SUPERBODY 江坂スタジオ、fis.lady\'s 江坂店、BOOTY FITNESS 江坂店です（2026年12月11日 公式サイトで確認）。' },
  { question: '江坂のパーソナルジムの料金の目安はいくらですか？', answer: '公式サイト掲載の料金では、UNDEUX SUPERBODY 江坂スタジオはスタンダードプラン月2回 20,500円〜です（税込）。月2回はALL会員（全時間帯）の料金で、平日9〜18時のDAY会員は月4回29,100円からです。fis.lady\'s 江坂店は月額制 月2回 18,900円〜／回数券8回 73,600円〜です（税込）。BOOTY FITNESS 江坂店は太もも痩せ＆美尻ダイエット 12回93,500円〜です（税込・入会登録料11,000円）。キャンペーン等で変動するため最新は各公式サイトでご確認ください。' },
  { question: '江坂駅から近いジムはどこですか？', answer: '駅徒歩3分以内では、UNDEUX SUPERBODY 江坂スタジオ（江坂駅 徒歩1分）、BOOTY FITNESS 江坂店（江坂駅 徒歩2分）があります。fis.lady\'s 江坂店は江坂駅8番出口から徒歩4分です。' },
  { question: '体験やカウンセリングは無料で受けられますか？', answer: 'UNDEUX SUPERBODY 江坂スタジオは、初めての方の体験トレーニング（約60分）が0円で、カウンセリング（約30分）も無料です。fis.lady\'s 江坂店の初回体験は3,000円（通常10,000円・公式店舗ページからの申込限定）で、体験当日に入会すると体験料が0円になります。BOOTY FITNESS 江坂店の体験料は通常5,500円で、2027年1月31日までの新春キャンペーンでは新規入会の方の体験料が0円、体験当日の入会で入会金11,000円も0円になります（いずれも公式サイト記載・UNDEUX と fis.lady\'s は2026年12月11日、BOOTY FITNESS は2027年1月1日確認）。' },
  { question: '子連れで通えるジムはありますか？', answer: 'fis.lady\'s 江坂店は完全個室で、赤ちゃんや小さなお子様と一緒に来店できると公式に案内しています（バウンサー・ベビーベッドあり、ベビーカーのまま入室可）。条件は公式サイトでご確認ください。' },
  { question: '初心者でも大丈夫ですか？', answer: 'はい。パーソナルジムはマンツーマン指導が基本のため、運動経験がなくても一人ひとりのレベルに合わせてメニューを組んでもらえます。不安な場合は体験時に運動歴を伝えてご相談ください。' },
]

export default function EsakaPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <main data-reveal className="pt-16 bg-white">
        <section className="bg-gradient-to-br from-ivory via-ivory to-sand py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-accent text-xs mb-2">更新日 2027年1月1日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-brand-text mb-4">
              江坂の女性向けパーソナルジム<br className="hidden md:block" />おすすめ{gyms.length}選・料金比較
            </h1>
          </div>
        </section>

        <section className="bg-white py-3 border-b border-line">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <nav className="text-sm text-brand-light">
              <Link href="/" className="hover:text-accent transition">ホーム</Link>{' > '}
              <span className="text-brand-muted">江坂</span>
            </nav>
          </div>
        </section>

        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-brand-muted leading-relaxed mb-6">本ページはG-PersonalGym編集部が作成しています。</p>
            <p className="text-brand-muted leading-relaxed mb-6">「江坂で女性が通いやすいパーソナルジムを探している」「駅近で通いやすいジムが知りたい」という方のために、江坂エリアの女性向けパーソナルジム{gyms.length}選をまとめました。掲載情報はすべて各ジムの公式サイトで確認したものです（2026年12月11日時点）。</p>
            <div className="bg-ivory border-l-4 border-accent p-6 mb-8">
              <h2 className="text-lg font-bold text-brand-text mb-4">こんな人におすすめ</h2>
              <ul className="space-y-2 text-brand-muted">
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>江坂で女性向けのパーソナルジムを探している</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>駅近で通いやすいジムが良い</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>料金を比較して選びたい</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>体験を受けてから決めたい</span></li>
              </ul>
            </div>
          </div>
        </section>

        <AreaContext slug="esaka" />

        <WhyWomenOnly area="江坂" />

        <PriceComparisonTable gyms={gyms} areaName="江坂" />

        <section className="py-16 bg-ivory" id="gyms">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">江坂のおすすめ女性向けパーソナルジム{gyms.length}選</h2>
            <div className="space-y-8">{gyms.map((gym, index) => (<GymCard key={index} gym={gym} index={index} />))}</div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">目的別の選び方</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">女性専用にこだわる</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・UNDEUX SUPERBODY 江坂スタジオ</li><li className="text-brand-muted">・fis.lady's 江坂店</li><li className="text-brand-muted">・BOOTY FITNESS 江坂店</li></ul>
              </div>
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">月額制で始めやすい</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・UNDEUX SUPERBODY 江坂スタジオ</li><li className="text-brand-muted">・fis.lady's 江坂店</li></ul>
              </div>
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">完全個室でマンツーマン</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・fis.lady's 江坂店</li></ul>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-ivory">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-4 text-center">江坂の料金一覧【2026年12月・公式サイト調べ】</h2>
            <p className="text-brand-light text-xs text-center mb-8">キャンペーン等により変動します。最新の料金は必ず各公式サイトでご確認ください。</p>
            <ul className="bg-white rounded-xl p-6 md:p-8 border border-line space-y-3">
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">UNDEUX SUPERBODY 江坂スタジオ</span><span className="text-brand-muted text-sm">スタンダードプラン月2回 20,500円〜（税込・ALL会員。DAY会員は月4回から）</span></li>
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">fis.lady's 江坂店</span><span className="text-brand-muted text-sm">月額制 月2回 18,900円〜／回数券8回 73,600円〜（税込）</span></li>
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">BOOTY FITNESS 江坂店</span><span className="text-brand-muted text-sm">太もも痩せ＆美尻ダイエット 12回（60分）93,500円〜（税込）</span></li>
            </ul>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">江坂で選ぶ際の注意点</h2>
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
            <p className="text-brand-muted leading-relaxed mb-4">江坂エリアの女性向けパーソナルジム{gyms.length}選をご紹介しました。掲載内容はすべて各ジムの公式サイトで確認した情報です（2026年12月11日時点）。</p>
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
      <RelatedAreas currentSlug="esaka" />
      <SiteFooter />
    </>
  )
}
