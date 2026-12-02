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
  ...pageUrlMeta('/areas/umeda/'),
  title: '梅田の女性向けパーソナルジムおすすめ4選｜料金比較',
  description: '梅田のおすすめ女性向けパーソナルジム4選を比較しています。UNDEUX・リボーンマイセルフ・ビーコンセプトなど、料金・体験・特徴を各公式サイトで確認のうえ掲載しています。',
  keywords: '女性専用パーソナルジム,梅田,大阪,おすすめ,料金,比較,ダイエット,ボディメイク',
}

const gyms = [
  {
    name: 'UNDEUX SUPERBODY 梅田スタジオ',
    officialUrl: 'https://www.diet-undeux.jp/studio/umeda/',
    price: 'スタンダードプラン月4回 29,100円〜（税込）',
    trial: '体験トレーニング無料（約60分）＋無料カウンセリング',
    features: ['女性専用', '管理栄養士監修の食事メソッド', 'マシンピラティス対応', '手ぶらOK'],
    description: '女性専用パーソナルジムです。管理栄養士監修の食事メソッドで食事相談を受けられ、マシンピラティスにも対応しています（栄養士サポート・宅配食付きはコミットプラン）。ウェア・シューズ・タオル無料レンタルで手ぶらOK、シャワールーム・パウダールームがあります。',
    access: '阪急「大阪梅田駅」徒歩2分',
    address: '大阪府大阪市北区茶屋町4-4 茶屋町ガーデンビル2階',
    options: ['月4回 29,100円はDAY会員（平日9〜18時）・ALL会員は33,400円', '月2回20,500円〜月8回66,800円（税込）', 'コミットプラン月6回79,200円（税込・栄養士サポート・宅配食30食付き・送料別途）'],
    userProfile: { ageRange: '公式サイトでご確認ください', genderRatio: '女性100%（女性専用）', purpose: ['ダイエット', 'ボディメイク', 'ピラティス'] },
    basicInfo: { hours: '8:00〜22:00（平日を中心に9:00開店の場合あり）', closed: '不定休', facilities: ['シャワールーム', 'パウダールーム'] },
  },
  {
    name: 'リボーンマイセルフ 梅田店',
    officialUrl: 'https://www.shapes-international.co.jp/store/umeda/',
    price: 'ショートコース（2ヶ月16回）184,800円（税込・入会金22,000円）',
    trial: 'カウンセリング・体験トレーニングとも無料',
    features: ['女性専用', 'トレーナー全員女性', '食事指導付き', 'パウダールーム完備'],
    description: '女性専用・トレーナーも全員女性のジムです。食事指導付きで、ウェア・タオル無料貸出、個室パウダールーム・シャワー完備です。',
    access: '阪急梅田駅茶屋町口徒歩4分／JR大阪駅徒歩5分',
    address: '大阪府大阪市北区芝田1-10-8 山中ビル2階',
    options: ['ベーシックコース（3ヶ月24回）250,800円（税込）', 'チケット1回7,700円〜（税込・48回・平日12〜16時のデイタイム）（2026年11月20日 公式確認）', '入会金無料キャンペーンの時期あり'],
    userProfile: { ageRange: '公式サイトでご確認ください', genderRatio: '女性100%（女性専用）', purpose: ['ダイエット', 'ボディメイク', 'ブライダル'] },
    basicInfo: { hours: '平日10:00〜22:00（最終受付21:00）・土日祝10:00〜19:00（最終受付18:00）', closed: '公式サイトでご確認ください', facilities: ['個室のパウダールーム', 'シャワールーム'] },
  },
  {
    name: 'ビーコンセプト 北新地・堂島店',
    officialUrl: 'https://b-concept.tokyo/clublist/umeda/',
    price: '太ももダイエットプログラム 89,842円×2ヶ月（18回・税込・入会金無料）',
    trial: '無料カウンセリング＆体験トレーニングあり',
    features: ['女性専用', '完全個室', '脚やせ・下半身特化', '医師×トレーナー共同開発'],
    description: '医師×トレーナー共同開発の脚やせ・下半身痩せメソッドの女性専用ジムです。完全個室で、シューズ・靴下・タオルの無料レンタルとシャワールームがあります。',
    access: '北新地駅徒歩2分',
    address: '大阪府大阪市北区曽根崎新地2-1',
    options: ['トライアルプラン4回44,000円（税込・入会金38,500円はカウンセリング当日入会で無料）'],
    userProfile: { ageRange: '公式サイトでご確認ください', genderRatio: '女性100%（女性専用）', purpose: ['太もも痩せ', '下半身痩せ', 'ダイエット'] },
    basicInfo: { hours: '7:00〜23:00（月〜日）', closed: '公式サイトでご確認ください', facilities: ['完全個室', 'シャワールーム'] },
  },
  {
    name: 'Deat-workout（ディートワークアウト）梅田店',
    officialUrl: 'https://deatworkout.com/',
    price: 'コース料金は公式サイトに記載なし（短期・長期プランをカウンセリングで提案）',
    trial: 'パーソナルトレーニング体験1回2,980円（通常6,000円）／3回トライアル9,980円（通常36,000円）（税込）／カウンセリング無料（期間限定）',
    features: ['女性専用', '完全個室', '会員の9割が運動初心者', '手ぶらOK', 'シャワー完備'],
    description: '会員の9割が運動初心者という女性専用・完全個室のパーソナルジムです。ウェアは無料レンタル、シャワールーム・パウダールームがあります。',
    access: '梅田駅徒歩8分／中崎町駅徒歩5分',
    address: '大阪府大阪市北区堂山町15-4 梅田シティビラアクトⅢ 302号',
    options: [],
    userProfile: { ageRange: '公式サイトでご確認ください', genderRatio: '女性100%（女性専用）', purpose: ['ダイエット', '運動習慣'] },
    basicInfo: { hours: '11:00〜21:00（完全予約制）', closed: '不定休', facilities: ['完全個室', 'シャワールーム', 'パウダールーム'] },
  },
]

const faqs = [
  { question: '梅田で女性専用のパーソナルジムはどこですか？', answer: '公式サイトで女性専用（または女性専門）と確認できたのは、UNDEUX SUPERBODY 梅田スタジオ、リボーンマイセルフ 梅田店、ビーコンセプト 北新地・堂島店、Deat-workout（ディートワークアウト）梅田店の4店です（2026年12月2日 公式確認）。' },
  { question: '梅田のパーソナルジムの料金の目安はいくらですか？', answer: '公式サイト掲載の料金では、UNDEUX SUPERBODY 梅田スタジオはスタンダードプラン月4回 29,100円〜です（税込）。リボーンマイセルフ 梅田店はショートコース（2ヶ月16回）184,800円です（税込・入会金22,000円）。ビーコンセプト 北新地・堂島店は太ももダイエットプログラム 89,842円×2ヶ月です（18回・税込）。Deat-workout（ディートワークアウト）梅田店はコース料金を公式サイトに載せておらず、体験は1回2,980円です（税込）。キャンペーン等で変動するため最新は各公式サイトでご確認ください。' },
  { question: '梅田駅から近いジムはどこですか？', answer: '駅徒歩3分以内・直結では、UNDEUX SUPERBODY 梅田スタジオ（阪急「大阪梅田駅」徒歩2分）、ビーコンセプト 北新地・堂島店（北新地駅徒歩2分）があります。' },
  { question: '体験やカウンセリングは無料で受けられますか？', answer: 'UNDEUX SUPERBODY 梅田スタジオとリボーンマイセルフ 梅田店は体験トレーニングが無料、ビーコンセプト 北新地・堂島店は無料カウンセリングがあり、体験トレーニングも受けられます。Deat-workout（ディートワークアウト）梅田店はカウンセリングが無料（期間限定）で、体験トレーニングは1回2,980円（税込）です（公式サイト記載・2026年12月2日確認）。' },
  { question: '初心者でも大丈夫ですか？', answer: 'はい。パーソナルジムはマンツーマン指導が基本のため、運動経験がなくても一人ひとりのレベルに合わせてメニューを組んでもらえます。不安な場合は体験時に運動歴を伝えてご相談ください。' },
]

export default function UmedaPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <main data-reveal className="pt-16 bg-white">
        <section className="bg-gradient-to-br from-ivory via-ivory to-sand py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-accent text-xs mb-2">更新日 2026年12月02日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-brand-text mb-4">
              梅田の女性向けパーソナルジム<br className="hidden md:block" />おすすめ{gyms.length}選・料金比較
            </h1>
          </div>
        </section>

        <section className="bg-white py-3 border-b border-line">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <nav className="text-sm text-brand-light">
              <Link href="/" className="hover:text-accent transition">ホーム</Link>{' > '}
              <span className="text-brand-muted">梅田</span>
            </nav>
          </div>
        </section>

        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-brand-muted leading-relaxed mb-6">本ページはG-PersonalGym編集部が作成しています。</p>
            <p className="text-brand-muted leading-relaxed mb-6">「梅田で女性が通いやすいパーソナルジムを探している」「駅近で通いやすいジムが知りたい」という方のために、梅田エリアの女性向けパーソナルジム{gyms.length}選をまとめました。掲載情報はすべて各ジムの公式サイトで確認したものです（2026年12月2日確認）。</p>
            <div className="bg-ivory border-l-4 border-accent p-6 mb-8">
              <h2 className="text-lg font-bold text-brand-text mb-4">こんな人におすすめ</h2>
              <ul className="space-y-2 text-brand-muted">
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>梅田で女性向けのパーソナルジムを探している</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>駅近で通いやすいジムが良い</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>料金を比較して選びたい</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>体験を受けてから決めたい</span></li>
              </ul>
            </div>
          </div>
        </section>

        <AreaContext slug="umeda" />

        <WhyWomenOnly area="梅田" />

        <PriceComparisonTable gyms={gyms} areaName="梅田" />

        <section className="py-16 bg-ivory" id="gyms">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">梅田のおすすめ女性向けパーソナルジム{gyms.length}選</h2>
            <div className="space-y-8">{gyms.map((gym, index) => (<GymCard key={index} gym={gym} index={index} />))}</div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">目的別の選び方</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">女性専用にこだわる</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・UNDEUX SUPERBODY 梅田スタジオ</li><li className="text-brand-muted">・リボーンマイセルフ 梅田店</li><li className="text-brand-muted">・ビーコンセプト 北新地・堂島店</li><li className="text-brand-muted">・Deat-workout（ディートワークアウト）梅田店</li></ul>
              </div>
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">月額制で始めやすい</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・UNDEUX SUPERBODY 梅田スタジオ（月2回〜の月額プラン）</li></ul>
              </div>
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">完全個室でマンツーマン</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・ビーコンセプト 北新地・堂島店</li><li className="text-brand-muted">・Deat-workout（ディートワークアウト）梅田店</li></ul>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-ivory">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-4 text-center">梅田の料金一覧【2026年12月2日・公式サイト調べ】</h2>
            <p className="text-brand-light text-xs text-center mb-8">キャンペーン等により変動します。最新の料金は必ず各公式サイトでご確認ください。</p>
            <ul className="bg-white rounded-xl p-6 md:p-8 border border-line space-y-3">
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">UNDEUX SUPERBODY 梅田スタジオ</span><span className="text-brand-muted text-sm">スタンダードプラン月4回 29,100円〜（税込）</span></li>
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">リボーンマイセルフ 梅田店</span><span className="text-brand-muted text-sm">ショートコース（2ヶ月16回）184,800円（税込・入会金22,000円）</span></li>
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">ビーコンセプト 北新地・堂島店</span><span className="text-brand-muted text-sm">太ももダイエットプログラム 89,842円×2ヶ月（18回・税込・入会金無料）</span></li>
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">Deat-workout（ディートワークアウト）梅田店</span><span className="text-brand-muted text-sm">コース料金は公式サイトに記載なし（体験1回2,980円・税込）</span></li>
            </ul>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">梅田で選ぶ際の注意点</h2>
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
            <p className="text-brand-muted leading-relaxed mb-4">梅田エリアの女性向けパーソナルジム{gyms.length}選をご紹介しました。掲載内容はすべて各ジムの公式サイトで確認した情報です（2026年12月2日確認）。</p>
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
      <RelatedAreas currentSlug="umeda" />
      <SiteFooter />
    </>
  )
}
