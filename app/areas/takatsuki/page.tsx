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
  ...pageUrlMeta('/areas/takatsuki/'),
  title: '高槻の女性向けパーソナルジムおすすめ3選｜料金比較',
  description: '高槻のおすすめ女性向けパーソナルジム3選を比較しています。パーソナルジムBREEZE・fis.lady\'s・パーソナルトレーニングジムWILLの料金・体験・住所・営業時間を2026年12月13日に各公式サイトで確認して掲載しています。',
  keywords: '女性専用パーソナルジム,高槻,大阪,おすすめ,料金,比較,ダイエット,ボディメイク',
}

const gyms = [
  {
    name: 'パーソナルジムBREEZE 高槻店',
    officialUrl: 'https://www.breeze-takatuki.com/',
    price: '30分通い放題 月額32,780円〜（税込）',
    trial: '無料カウンセリング・体験トレーニング0円（初めての方）',
    features: ['女性専用', '全プラン食事管理つき', 'ストレッチ・整体対応', 'ウェア・タオル無料'],
    description: '女性専用・完全予約制のマンツーマンジムです。30分通い放題・60分スタンダード・90分トータルケア（トレーニング60分＋ストレッチ・整体30分）の3プランすべてに食事管理が含まれ、ウェア・タオルは無料で借りられます。',
    access: 'JR高槻駅 徒歩3分／阪急高槻市駅 徒歩3分',
    address: '大阪府高槻市高槻町9-22 第2吉廣ビル4階',
    options: ['60分スタンダード 月4回27,000円〜・月6回39,600円〜・月8回48,000円〜・月12回58,800円〜（税込）', '90分トータルケア 4回39,600円（税込）', '入会金 通常33,000円（当日入会などの条件により0円の場合あり）', '各プランは基本2か月から'],
    userProfile: { ageRange: '公式サイトでご確認ください', genderRatio: '女性100%（女性専用）', purpose: ['ダイエット', '姿勢改善', 'ボディメイク'] },
    basicInfo: { hours: '月〜金・祝 10:00〜22:00／土・日 10:00〜19:00', closed: 'なし', facilities: ['ウェア・タオル無料レンタル', '子連れ可（事前に相談）', '専用駐車場なし'] },
  },
  {
    name: 'fis.lady\'s 高槻店',
    officialUrl: 'https://fis-ladys.com/shop-list/takatsuki/',
    price: '月額制 月2回 18,900円〜／回数券8回 73,600円〜（税込）',
    trial: '初回体験 3,000円（税込・通常10,000円・公式店舗ページからの申込限定）。体験当日の入会で体験料0円・入会金50,000円→20,000円',
    features: ['女性専用', 'トレーナー全員女性', '完全個室', 'マシンピラティス＋パーソナル', '子連れ可'],
    description: '女性専用・トレーナーも全員女性の完全個室ジムです。マシンピラティスとパーソナルトレーニングを組み合わせ、毎回同じトレーナーを指名できます。ウェア・シューズは無料で借りられます。ベビーベッド・バウンサーがあり、ベビーカーのまま入室できます。',
    access: 'JR高槻駅南口 徒歩3分／阪急高槻市駅8番出口 徒歩3分',
    address: '大阪府高槻市高槻町10-15 エクセレント富士ビル202号',
    options: ['月額制 月4回34,800円・月6回49,800円・月8回62,800円・月10回72,500円（税込）', '回数券16回140,800円・24回205,200円・32回265,600円（税込）', '指名制あり', 'ペアプラン（月額制・回数券とも）'],
    userProfile: { ageRange: '公式サイトでご確認ください', genderRatio: '女性100%（女性専用）', purpose: ['ダイエット', 'ピラティス', '産後ダイエット'] },
    basicInfo: { hours: '10:00〜22:00', closed: '公式サイトでご確認ください', facilities: ['完全個室', 'ベビーベッド・バウンサー', '駐輪スペース'] },
  },
  {
    name: 'パーソナルトレーニングジムWILL 阪急高槻店',
    officialUrl: 'https://personalgymwill.com/hankyutakatsuki/',
    price: '初回6週間コース（12回）30分 78,000円・45分 96,000円（税込）',
    trial: 'お試しトレーニング（60分・初回限定）2,750円（税込）・無料カウンセリング（Web/LINE予約）',
    features: ['完全個室', '食事指導あり（45分コース）', '子連れ可', '医療系国家資格保持者が在籍'],
    description: '完全個室のパーソナルジムです。女性専用ではありませんが、公式サイトで「女性のお客様多数」と案内しています。医療系国家資格保持者やベテラントレーナーが在籍し、個室のためお子様連れで通えます。',
    access: '阪急高槻市駅 1番出口 徒歩2分',
    address: '大阪府高槻市城北町2-7-16 モジュール高槻202',
    options: ['初回6週間コースの45分は食事指導・結果保証つき（有効期限2ヶ月）', '通常コース 8回 30分57,200円・45分70,400円／24回 30分156,000円・45分192,000円（税込）', '1回きりトレーニング 11,000円・入会金 11,000円（税込）', 'JR高槻店（JR高槻駅北口 徒歩4分・天神町1丁目9-17 ハイムーン天神205）もあり'],
    userProfile: { ageRange: '公式サイトでご確認ください', genderRatio: '男女共用（女性客多数）', purpose: ['ダイエット', 'ボディメイク', '姿勢改善'] },
    basicInfo: { hours: '9:00〜22:00', closed: '不定休', facilities: ['完全個室', '更衣室（シャワールームなし）', 'シューズお預かり'] },
  },
]

const faqs = [
  { question: '高槻で女性専用のパーソナルジムはどこですか？', answer: '公式サイトで女性専用と確認できたのは、パーソナルジムBREEZE 高槻店、fis.lady\'s 高槻店です（2026年12月13日 公式サイトで確認）。fis.lady\'s 高槻店はトレーナーも全員女性です。' },
  { question: '高槻のパーソナルジムの料金の目安はいくらですか？', answer: '公式サイト掲載の料金では、パーソナルジムBREEZE 高槻店は30分通い放題が月額32,780円〜、60分スタンダードが月4回27,000円〜です（税込）。fis.lady\'s 高槻店は月額制 月2回18,900円〜、回数券8回73,600円〜です（税込）。パーソナルトレーニングジムWILL 阪急高槻店は初回6週間コース（12回）が30分78,000円・45分96,000円です（税込）。キャンペーン等で変動するため、最新の料金は各公式サイトでご確認ください。' },
  { question: '高槻駅から近いジムはどこですか？', answer: 'パーソナルジムBREEZE 高槻店（JR高槻駅・阪急高槻市駅 徒歩3分）、fis.lady\'s 高槻店（JR高槻駅南口 徒歩3分／阪急高槻市駅8番出口 徒歩3分）、パーソナルトレーニングジムWILL 阪急高槻店（阪急高槻市駅 1番出口 徒歩2分）があります。WILLはJR高槻駅北口 徒歩4分にJR高槻店もあります。' },
  { question: '体験やカウンセリングは無料で受けられますか？', answer: 'パーソナルジムBREEZE 高槻店は、無料カウンセリングに加えて初めての方の体験トレーニングが0円です。fis.lady\'s 高槻店の初回体験は3,000円（公式店舗ページからの申込限定・通常10,000円）で、体験当日に入会すると体験料が0円になります。パーソナルトレーニングジムWILLはカウンセリングが無料で、初回限定のお試しトレーニング（60分）は2,750円です（いずれも2026年12月13日 公式サイトで確認）。' },
  { question: '子連れで通えるジムはありますか？', answer: 'fis.lady\'s 高槻店はベビーベッド・バウンサーを用意しており、ベビーカーのまま入室できます。パーソナルトレーニングジムWILLは完全個室のためお子様連れで通えると案内しています。パーソナルジムBREEZE 高槻店も子連れで利用でき、事前にLINEやカウンセリングでの相談を求めています。条件は各公式サイトでご確認ください。' },
  { question: '初心者でも大丈夫ですか？', answer: 'はい。パーソナルジムはマンツーマン指導が基本のため、運動経験がなくても一人ひとりのレベルに合わせてメニューを組んでもらえます。不安な場合は体験時に運動歴を伝えてご相談ください。' },
]

export default function TakatsukiPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <main data-reveal className="pt-16 bg-white">
        <section className="bg-gradient-to-br from-ivory via-ivory to-sand py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-accent text-xs mb-2">更新日 2026年12月13日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-brand-text mb-4">
              高槻の女性向けパーソナルジム<br className="hidden md:block" />おすすめ{gyms.length}選・料金比較
            </h1>
          </div>
        </section>

        <section className="bg-white py-3 border-b border-line">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <nav className="text-sm text-brand-light">
              <Link href="/" className="hover:text-accent transition">ホーム</Link>{' > '}
              <span className="text-brand-muted">高槻</span>
            </nav>
          </div>
        </section>

        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-brand-muted leading-relaxed mb-6">本ページはG-PersonalGym編集部が作成しています。</p>
            <p className="text-brand-muted leading-relaxed mb-6">「高槻で女性が通いやすいパーソナルジムを探している」「駅近で通いやすいジムが知りたい」という方のために、高槻エリアの女性向けパーソナルジム{gyms.length}選をまとめました。掲載情報はすべて各ジムの公式サイトで確認したものです（2026年12月13日時点）。</p>
            <div className="bg-ivory border-l-4 border-accent p-6 mb-8">
              <h2 className="text-lg font-bold text-brand-text mb-4">こんな人におすすめ</h2>
              <ul className="space-y-2 text-brand-muted">
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>高槻で女性向けのパーソナルジムを探している</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>駅近で通いやすいジムが良い</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>料金を比較して選びたい</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>体験を受けてから決めたい</span></li>
              </ul>
            </div>
          </div>
        </section>

        <AreaContext slug="takatsuki" />

        <WhyWomenOnly area="高槻" />

        <PriceComparisonTable gyms={gyms} areaName="高槻" />

        <section className="py-16 bg-ivory" id="gyms">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">高槻のおすすめ女性向けパーソナルジム{gyms.length}選</h2>
            <div className="space-y-8">{gyms.map((gym, index) => (<GymCard key={index} gym={gym} index={index} />))}</div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">目的別の選び方</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">女性専用にこだわる</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・パーソナルジムBREEZE 高槻店</li><li className="text-brand-muted">・fis.lady's 高槻店</li></ul>
              </div>
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">月額制で始めやすい</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・パーソナルジムBREEZE 高槻店</li><li className="text-brand-muted">・fis.lady's 高槻店</li></ul>
              </div>
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">完全個室でマンツーマン</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・fis.lady's 高槻店</li><li className="text-brand-muted">・パーソナルトレーニングジムWILL 阪急高槻店</li></ul>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-ivory">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-4 text-center">高槻の料金一覧【2026年12月・公式サイト調べ】</h2>
            <p className="text-brand-light text-xs text-center mb-8">キャンペーン等により変動します。最新の料金は必ず各公式サイトでご確認ください。</p>
            <ul className="bg-white rounded-xl p-6 md:p-8 border border-line space-y-3">
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">パーソナルジムBREEZE 高槻店</span><span className="text-brand-muted text-sm">30分通い放題 月額32,780円〜／60分 月4回27,000円〜（税込）</span></li>
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">fis.lady's 高槻店</span><span className="text-brand-muted text-sm">月額制 月2回 18,900円〜／回数券8回 73,600円〜（税込）</span></li>
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">パーソナルトレーニングジムWILL 阪急高槻店</span><span className="text-brand-muted text-sm">初回6週間コース（12回）30分 78,000円・45分 96,000円／お試しトレーニング（60分）2,750円（税込）</span></li>
            </ul>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">高槻で選ぶ際の注意点</h2>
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
            <p className="text-brand-muted leading-relaxed mb-4">高槻エリアの女性向けパーソナルジム{gyms.length}選をご紹介しました。掲載内容はすべて各ジムの公式サイトで確認した情報です（2026年12月13日時点）。</p>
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
      <RelatedAreas currentSlug="takatsuki" />
      <SiteFooter />
    </>
  )
}
