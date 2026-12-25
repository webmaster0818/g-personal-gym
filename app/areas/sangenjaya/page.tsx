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
  ...pageUrlMeta('/areas/sangenjaya/'),
  title: '三軒茶屋の女性向けパーソナルジムおすすめ3選｜料金比較・無料体験',
  description: '三軒茶屋の女性向けパーソナルジム3選を比較しています。UNDEUX・YourFit（2027年1月21日に移転予定）・ELEMENT 三宿店の料金・体験・住所・営業時間を2026年12月25日に各公式サイトで確認して掲載しています。',
  keywords: '女性専用パーソナルジム,三軒茶屋,東京,おすすめ,料金,比較,ダイエット,ボディメイク',
}

const gyms = [
  {
    name: 'UNDEUX SUPERBODY 三軒茶屋スタジオ',
    officialUrl: 'https://www.diet-undeux.jp/studio/sangenjaya/',
    price: 'スタンダードプラン（ALL会員）月2回 21,300円／月4回 34,800円／月8回 69,600円（税込）',
    trial: '無料体験あり（0円・約60分）',
    features: ['女性専用', '管理栄養士監修の食事メソッド', '手ぶらOK', 'シャワールームあり', '女性トレーナー在籍'],
    description: '女性専用のパーソナルジムです。月額制の「スタンダードプラン」と、宅配食・栄養士サポートが付く「コミットプラン」があります。シューズ・ウェア・タオルのレンタルは無料で、シャワールームとパウダールームがあります。',
    access: '三軒茶屋駅 北口Bより徒歩3分',
    address: '東京都世田谷区太子堂2-12-2 T-one世田谷ビル8F',
    popularPlan: { name: 'スタンダードプラン', description: '月額制のマンツーマントレーニングです。', price: 'ALL会員（8〜22時）月2回21,300円／月4回34,800円／月8回69,600円、DAY会員（平日9〜18時）月4回30,300円／月8回60,600円（税込）' },
    options: ['コミットプラン月6回79,200円（税込・宅配食30食付き、宅配食の送料は別途）', '継続割（2ヶ月目から適用・最大10%割引）', '食事相談無料'],
    userProfile: { ageRange: '公式サイトでご確認ください', genderRatio: '女性100%（女性専用）', purpose: ['ダイエット', 'ボディメイク'] },
    basicInfo: { hours: '8:00〜22:00（平日を中心に9:00開店の場合あり）', closed: '不定休', facilities: ['シャワールーム', 'パウダールーム', 'レンタルウェア・シューズ'] },
  },
  {
    name: 'YourFit（ユアフィット）三軒茶屋',
    officialUrl: 'https://your-fit.jp/',
    price: '60日間ダイエット集中コース 112,200円／月会費制 月2回 16,390円〜（税込）',
    trial: '初回体験あり（予約制・料金は公式サイトに記載なし）',
    features: ['女性専用', '完全予約制マンツーマン', 'ストレッチも選べる', '翌月まで繰り越し可能'],
    description: '女性専用・完全予約制のマンツーマンジムです。月会費制ではパーソナルトレーニングとストレッチを組み合わせることができ、使いきれなかった回数は翌月まで繰り越せます。2027年1月21日に世田谷区野沢へ移転する予定と公式サイトで案内しています。',
    access: '三軒茶屋駅 南口B 徒歩5分（2027年1月の移転前の店舗）',
    address: '東京都世田谷区三軒茶屋1-16-8 コルティーレ世田谷102（2027年1月21日から東京都世田谷区野沢1-32-11 三軒茶屋ヒルズ201に移転予定）',
    popularPlan: { name: '月会費制コース', description: '1回50分のマンツーマンです。デイタイムは平日12〜18時に利用できます。', price: 'フルタイム 月2回18,640円／月4回36,190円／月6回52,630円／月8回65,560円、デイタイム 月2回16,390円／月4回30,690円／月6回43,890円／月8回56,760円（税込）' },
    options: ['60日間ダイエット集中コース 50分×16回 112,200円（税込・初回体験当日のみ購入可能）', '60日間機能改善コース 50分×8回 57,200円（税込・初回体験当日のみ購入可能）', 'レンタルウェア 上下各330円・タオル110円（税込）'],
    userProfile: { ageRange: '20代〜60代（公式記載）', genderRatio: '女性100%（女性専用）', purpose: ['ダイエット', '機能改善', '運動習慣'] },
    basicInfo: { hours: '平日10:00〜21:00／土日祝9:00〜21:00', closed: '水曜（年末年始は2026年12月31日〜2027年1月2日）', facilities: ['更衣室', '鍵付きロッカー'] },
  },
  {
    name: 'ELEMENT（エレメント）三宿店',
    officialUrl: 'https://element-gym.com/element-top/all/misyuku/',
    price: '全日通い放題 月額43,780円（税込・1回30分）',
    trial: '体験トレーニング3,300円（体験当日の入会で無料）・カウンセリング無料',
    features: ['通い放題プランあり', '1回30分', '完全マンツーマン', '手ぶらOK', 'お子様連れ可'],
    description: '1回30分・月額制のパーソナルジムです。通い放題プランは1日1回利用できます。以前は女性専用でしたが、2022年8月にLGBTフレンドリーのパーソナルジムとしてリニューアルしました。公式サイトのよくある質問では、男性も通えると案内しています。',
    access: '三軒茶屋駅より徒歩8分',
    address: '東京都世田谷区太子堂2-4-16 テラスコート三軒茶屋305',
    popularPlan: { name: '全日通い放題プラン', description: '1日1回、10〜22時に利用できるマンツーマントレーニングです。', price: '月額43,780円（税込）' },
    options: ['平日通い放題プラン（平日10〜18時）38,280円/月（税込）', '月8回プラン 31,200円/月（税込）', 'ハイブリッド月8回プラン 43,100円/月（税込・30分と60分を選択可能）', '食事指導オプション 16,500円/月（税込）', '入会金33,000円'],
    userProfile: { ageRange: '公式サイトでご確認ください', genderRatio: '男女共用（以前は女性専用）', purpose: ['ダイエット', '運動習慣', 'ボディメイク'] },
    basicInfo: { hours: '10:00〜22:00（月〜日・祝）', closed: '公式サイトでご確認ください', facilities: ['レンタルウェア・シューズ・タオル無料', 'プロテイン・ドリンク無料'] },
  },
]

const faqs = [
  { question: '三軒茶屋で女性専用のパーソナルジムはどこですか？', answer: '公式サイトで女性専用と確認できたのは、UNDEUX SUPERBODY 三軒茶屋スタジオと、YourFit（ユアフィット）三軒茶屋です。ELEMENT（エレメント）三宿店は、以前は女性専用でしたが、現在は男性も利用できます（2026年12月25日 各公式サイトで確認）。' },
  { question: '三軒茶屋のパーソナルジムの料金の目安はいくらですか？', answer: '公式サイト掲載の料金では、UNDEUX SUPERBODY 三軒茶屋スタジオは月2回 21,300円・月4回 34,800円・月8回 69,600円です（ALL会員・税込）。平日9〜18時のDAY会員は月4回 30,300円・月8回 60,600円です。YourFit（ユアフィット）三軒茶屋の月会費制はフルタイムで月2回 18,640円・月4回 36,190円です（税込）。ELEMENT（エレメント）三宿店は全日通い放題が月額43,780円、月8回プランが月額31,200円です（税込・1回30分）。キャンペーン等で変動するため最新は各公式サイトでご確認ください。' },
  { question: '三軒茶屋駅から近いジムはどこですか？', answer: '公式サイトの表記では、UNDEUX SUPERBODY 三軒茶屋スタジオが北口Bから徒歩3分、YourFit（ユアフィット）三軒茶屋が南口Bから徒歩5分、ELEMENT（エレメント）三宿店が徒歩8分です。YourFitは2027年1月21日に世田谷区野沢1丁目へ移転する予定です。' },
  { question: '体験やカウンセリングは無料で受けられますか？', answer: 'UNDEUX SUPERBODY 三軒茶屋スタジオは体験トレーニング約60分が0円（初めての方に限ります）、カウンセリング約30分も無料です。ELEMENT（エレメント）三宿店はカウンセリングが無料で、体験トレーニングは3,300円です。体験当日に入会すると体験の費用は無料になります。YourFit（ユアフィット）三軒茶屋の初回体験の料金は、公式サイトに記載がないため予約時にご確認ください（2026年12月25日 各公式サイトで確認）。' },
  { question: '子連れで通えるジムはありますか？', answer: 'ELEMENT（エレメント）三宿店は、お子様連れでの来館も可能と案内しています。産後の方は、事前に体調と主治医の許可を確認したうえで相談するよう案内しています。条件は公式サイトでご確認ください。' },
  { question: '早朝や夜に通えるジムはありますか？', answer: '公式サイトの営業時間は、UNDEUX SUPERBODY 三軒茶屋スタジオが8:00〜22:00（不定休・平日を中心に9:00開店の場合あり）、YourFit（ユアフィット）三軒茶屋が平日10:00〜21:00・土日祝9:00〜21:00（水曜定休）、ELEMENT（エレメント）三宿店が10:00〜22:00です。' },
  { question: '初心者でも大丈夫ですか？', answer: 'はい。パーソナルジムはマンツーマン指導が基本のため、運動経験がなくても一人ひとりのレベルに合わせてメニューを組んでもらえます。不安な場合は体験時に運動歴を伝えてご相談ください。' },
]

export default function SangenjayaPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <main data-reveal className="pt-16 bg-white">
        <section className="bg-gradient-to-br from-ivory via-ivory to-sand py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-accent text-xs mb-2">更新日 2026年12月25日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-brand-text mb-4">
              三軒茶屋の女性向けパーソナルジム<br className="hidden md:block" />おすすめ{gyms.length}選・料金比較
            </h1>
          </div>
        </section>

        <section className="bg-white py-3 border-b border-line">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <nav className="text-sm text-brand-light">
              <Link href="/" className="hover:text-accent transition">ホーム</Link>{' > '}
              <span className="text-brand-muted">三軒茶屋</span>
            </nav>
          </div>
        </section>

        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-brand-muted leading-relaxed mb-6">本ページはG-PersonalGym編集部が作成しています。</p>
            <p className="text-brand-muted leading-relaxed mb-6">「三軒茶屋で女性が通いやすいパーソナルジムを探している」「駅近で通いやすいジムが知りたい」という方のために、三軒茶屋エリアの女性向けパーソナルジム{gyms.length}選をまとめました。掲載情報はすべて各ジムの公式サイトで確認したものです（2026年12月25日時点）。</p>
            <div className="bg-ivory border-l-4 border-accent p-6 mb-8">
              <h2 className="text-lg font-bold text-brand-text mb-4">こんな人におすすめ</h2>
              <ul className="space-y-2 text-brand-muted">
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>三軒茶屋で女性向けのパーソナルジムを探している</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>駅近で通いやすいジムが良い</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>料金を比較して選びたい</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>体験を受けてから決めたい</span></li>
              </ul>
            </div>
          </div>
        </section>

        <AreaContext slug="sangenjaya" />

        <WhyWomenOnly area="三軒茶屋" />

        <PriceComparisonTable gyms={gyms} areaName="三軒茶屋" />

        <section className="py-16 bg-ivory" id="gyms">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">三軒茶屋のおすすめ女性向けパーソナルジム{gyms.length}選</h2>
            <div className="space-y-8">{gyms.map((gym, index) => (<GymCard key={index} gym={gym} index={index} />))}</div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">目的別の選び方</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">女性専用にこだわる</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・UNDEUX SUPERBODY 三軒茶屋スタジオ</li><li className="text-brand-muted">・YourFit（ユアフィット）三軒茶屋</li></ul>
              </div>
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">月額制で始めやすい</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・UNDEUX SUPERBODY 三軒茶屋スタジオ</li><li className="text-brand-muted">・YourFit（ユアフィット）三軒茶屋</li><li className="text-brand-muted">・ELEMENT（エレメント）三宿店</li></ul>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-ivory">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-4 text-center">三軒茶屋の料金一覧【2026年12月・公式サイト調べ】</h2>
            <p className="text-brand-light text-xs text-center mb-8">キャンペーン等により変動します。最新の料金は必ず各公式サイトでご確認ください。</p>
            <ul className="bg-white rounded-xl p-6 md:p-8 border border-line space-y-3">
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">UNDEUX SUPERBODY 三軒茶屋スタジオ</span><span className="text-brand-muted text-sm">スタンダードプラン（ALL会員）月2回 21,300円／月4回 34,800円／月8回 69,600円（税込）</span></li>
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">YourFit（ユアフィット）三軒茶屋</span><span className="text-brand-muted text-sm">60日間ダイエット集中コース 112,200円／月会費制 月2回 16,390円〜（税込）</span></li>
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">ELEMENT（エレメント）三宿店</span><span className="text-brand-muted text-sm">全日通い放題 月額43,780円（税込・1回30分）</span></li>
            </ul>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">三軒茶屋で選ぶ際の注意点</h2>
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
            <p className="text-brand-muted leading-relaxed mb-4">三軒茶屋エリアの女性向けパーソナルジム{gyms.length}選をご紹介しました。掲載内容はすべて各ジムの公式サイトで確認した情報です（2026年12月25日時点）。</p>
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
      <RelatedAreas currentSlug="sangenjaya" />
      <SiteFooter />
    </>
  )
}
