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
  ...pageUrlMeta('/areas/kyoto/'),
  title: '京都の女性向けパーソナルジムおすすめ2選｜料金比較',
  description: '京都のおすすめ女性向けパーソナルジム2選を比較しています。UNDEUX・リボーンマイセルフなど、料金・体験・特徴を各公式サイトで確認のうえ掲載しています。',
  keywords: '女性専用パーソナルジム,京都,京都,おすすめ,料金,比較,ダイエット,ボディメイク',
}

const gyms = [
  {
    name: 'UNDEUX SUPERBODY 京都・四条・烏丸スタジオ',
    officialUrl: 'https://www.diet-undeux.jp/studio/kyoto/',
    price: 'スタンダードプラン月2回 20,500円〜（税込・ALL会員。DAY会員は月4回から）',
    trial: '体験トレーニング（約60分）0円（初めての方）・カウンセリング（約30分）無料',
    features: ['女性専用', '駅至近', '月額制', '食事相談無料'],
    description: '阪急烏丸駅徒歩1分の女性専用パーソナルジムです。月額制のスタンダードプランは食事相談が含まれ、ウェア・シューズ・タオルを無料で借りられるため手ぶらで通えます。',
    access: '阪急京都線 烏丸駅 徒歩1分・地下鉄烏丸線 四条駅 徒歩2分',
    address: '京都府京都市中京区烏丸通四条上ル笋町682 梅軒ビルB1F',
    options: ['月4回 DAY会員（平日9〜18時）29,100円・ALL会員 33,400円', '月8回 DAY会員 58,200円・ALL会員 66,800円', 'コミットプラン月6回79,200円（栄養士サポート・宅配食30食つき・宅配食送料別途）', 'ウェア・シューズ・タオル無料レンタル'],
    userProfile: { ageRange: '公式サイトでご確認ください', genderRatio: '女性100%（女性専用）', purpose: ['ダイエット', 'ボディメイク'] },
    basicInfo: { hours: '8:00〜22:00（平日を中心に9:00開店の場合あり）', closed: '不定休', facilities: ['シャワールーム', 'パウダールーム'] },
  },
  {
    name: 'リボーンマイセルフ 京都駅店',
    officialUrl: 'https://www.shapes-international.co.jp/store/kyoto-ekimae/',
    price: 'ショートコース（2ヶ月16回）202,400円（税込・入会金22,000円・無料キャンペーンの場合あり）',
    trial: '体験トレーニング・カウンセリングともに無料',
    features: ['女性専用', 'トレーナー全員女性', '食事指導付き', 'パウダールーム完備'],
    description: '女性専用・トレーナー全員女性のジムです。食事指導付きで、ウェア・タオル無料、シャワー・個室パウダールームを完備しています。四条烏丸からは地下鉄烏丸線で2駅です。',
    access: 'JR京都駅 中央口 徒歩4分・地下鉄烏丸線 京都駅 出口3 徒歩5分・近鉄京都駅 徒歩8分・京阪 七条駅 徒歩10分',
    address: '京都府京都市下京区東塩小路町547-3 明石屋ビル6階',
    options: ['ベーシックコース（3ヶ月24回）277,200円（税込）', '筋肉食堂DELIの宅食付き ショートコース231,020円・ベーシックコース305,820円（税込）', 'チケット1回7,700円〜（税込・48回・平日12〜16時のデイタイム）', '入会金無料（22,000円分）＋全コース料金10％OFFのキャンペーンあり（詳細は無料カウンセリング時に案内）'],
    userProfile: { ageRange: '公式サイトでご確認ください', genderRatio: '女性100%（女性専用）', purpose: ['ダイエット', 'ボディメイク', 'ブライダル'] },
    basicInfo: { hours: '平日 10:00〜22:00／土・祝 10:00〜19:00', closed: '日曜日', facilities: ['シャワールーム', '個室のパウダールーム'] },
  },
]

const faqs = [
  { question: '京都で女性専用のパーソナルジムはどこですか？', answer: '公式サイトで女性専用（または女性専門）と確認できたのは、UNDEUX SUPERBODY 京都・四条・烏丸スタジオ、リボーンマイセルフ 京都駅店です（2026年12月10日 公式サイトで確認）。' },
  { question: '京都のパーソナルジムの料金の目安はいくらですか？', answer: '公式サイト掲載の料金では、UNDEUX SUPERBODY 京都・四条・烏丸スタジオはスタンダードプラン月2回 20,500円〜です（税込）。月2回はALL会員（全時間帯）の料金で、平日9〜18時のDAY会員は月4回29,100円からです。リボーンマイセルフ 京都駅店はショートコース（2ヶ月16回）202,400円です（税込・入会金22,000円。2026年12月10日時点で入会金無料＋全コース料金10％OFFのキャンペーンを案内）。キャンペーン等で変動するため最新は各公式サイトでご確認ください。' },
  { question: '京都駅から近いジムはどこですか？', answer: 'JR京都駅の近くでは、リボーンマイセルフ 京都駅店（JR京都駅 中央口 徒歩4分・地下鉄京都駅 徒歩5分）があります。UNDEUX SUPERBODY 京都・四条・烏丸スタジオは四条烏丸にあり、阪急烏丸駅から徒歩1分・地下鉄四条駅から徒歩2分です。' },
  { question: '体験やカウンセリングは無料で受けられますか？', answer: 'UNDEUX SUPERBODY 京都・四条・烏丸スタジオは、初めての方の体験トレーニング（約60分）が0円で、カウンセリング（約30分）も無料です。リボーンマイセルフ 京都駅店も、カウンセリング・体験トレーニングともに0円です（いずれも公式サイト記載・2026年12月10日確認）。' },
  { question: '初心者でも大丈夫ですか？', answer: 'はい。パーソナルジムはマンツーマン指導が基本のため、運動経験がなくても一人ひとりのレベルに合わせてメニューを組んでもらえます。不安な場合は体験時に運動歴を伝えてご相談ください。' },
]

export default function KyotoPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <main data-reveal className="pt-16 bg-white">
        <section className="bg-gradient-to-br from-ivory via-ivory to-sand py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-accent text-xs mb-2">更新日 2026年12月10日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-brand-text mb-4">
              京都の女性向けパーソナルジム<br className="hidden md:block" />おすすめ{gyms.length}選・料金比較
            </h1>
          </div>
        </section>

        <section className="bg-white py-3 border-b border-line">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <nav className="text-sm text-brand-light">
              <Link href="/" className="hover:text-accent transition">ホーム</Link>{' > '}
              <span className="text-brand-muted">京都</span>
            </nav>
          </div>
        </section>

        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-brand-muted leading-relaxed mb-6">本ページはG-PersonalGym編集部が作成しています。</p>
            <p className="text-brand-muted leading-relaxed mb-6">「京都で女性が通いやすいパーソナルジムを探している」「駅近で通いやすいジムが知りたい」という方のために、京都エリアの女性向けパーソナルジム{gyms.length}選をまとめました。掲載情報はすべて各ジムの公式サイトで確認したものです（2026年12月10日時点）。</p>
            <div className="bg-accent-tint border border-line rounded-xl p-5 mb-8">
              <p className="text-brand-muted text-sm leading-relaxed">※調査時点で、四条烏丸・河原町の駅前エリアで公式サイトから「女性専用」を確認できた大手パーソナルジムは限られています。本ページでは公式確認できた2店舗を掲載しています。</p>
            </div>
            <div className="bg-ivory border-l-4 border-accent p-6 mb-8">
              <h2 className="text-lg font-bold text-brand-text mb-4">こんな人におすすめ</h2>
              <ul className="space-y-2 text-brand-muted">
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>京都で女性向けのパーソナルジムを探している</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>駅近で通いやすいジムが良い</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>料金を比較して選びたい</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>体験を受けてから決めたい</span></li>
              </ul>
            </div>
          </div>
        </section>

        <AreaContext slug="kyoto" />

        <WhyWomenOnly area="京都" />

        <PriceComparisonTable gyms={gyms} areaName="京都" />

        <section className="py-16 bg-ivory" id="gyms">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">京都のおすすめ女性向けパーソナルジム{gyms.length}選</h2>
            <div className="space-y-8">{gyms.map((gym, index) => (<GymCard key={index} gym={gym} index={index} />))}</div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">目的別の選び方</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">女性専用にこだわる</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・UNDEUX SUPERBODY 京都・四条・烏丸スタジオ</li><li className="text-brand-muted">・リボーンマイセルフ 京都駅店</li></ul>
              </div>
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">月額制で始めやすい</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・UNDEUX SUPERBODY 京都・四条・烏丸スタジオ</li></ul>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-ivory">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-4 text-center">京都の料金一覧【2026年12月・公式サイト調べ】</h2>
            <p className="text-brand-light text-xs text-center mb-8">キャンペーン等により変動します。最新の料金は必ず各公式サイトでご確認ください。</p>
            <ul className="bg-white rounded-xl p-6 md:p-8 border border-line space-y-3">
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">UNDEUX SUPERBODY 京都・四条・烏丸スタジオ</span><span className="text-brand-muted text-sm">スタンダードプラン月2回 20,500円〜（税込・ALL会員。DAY会員は月4回から）</span></li>
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">リボーンマイセルフ 京都駅店</span><span className="text-brand-muted text-sm">ショートコース（2ヶ月16回）202,400円（税込・入会金22,000円・無料キャンペーンの場合あり）</span></li>
            </ul>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">京都で選ぶ際の注意点</h2>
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
            <p className="text-brand-muted leading-relaxed mb-4">京都エリアの女性向けパーソナルジム{gyms.length}選をご紹介しました。掲載内容はすべて各ジムの公式サイトで確認した情報です（2026年12月10日時点）。</p>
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
      <RelatedAreas currentSlug="kyoto" />
      <SiteFooter />
    </>
  )
}
