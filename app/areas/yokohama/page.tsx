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
import { COST_MARKET_CHECKED, MARKET, yen } from '@/data/costMarket'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  ...pageUrlMeta('/areas/yokohama/'),
  title: '横浜の女性専用パーソナルジムおすすめ4選｜料金比較',
  description: '横浜の女性専用パーソナルジム4選の料金を2026年11月15日に公式で確認。UNDEUXは月2回21,300円、OUTLINEは16回184,800円、リボーンマイセルフは2ヶ月16回202,400円（税込）。女性トレーナー在籍・体験も比較しています。',
  keywords: '女性専用パーソナルジム,横浜,おすすめ,料金,比較,ダイエット,ボディメイク',
}

const gyms = [
  {
    name: 'OUTLINE 横浜店',
    officialUrl: 'https://www.outline-gym.com/gym/yokohama',
    price: '16回 184,800円〜（税込）',
    trial: '無料カウンセリング',
    features: ['女性専用', '完全個室', '生涯サポート無料', 'ベビーサークル完備'],
    description: '横浜駅西口側にある女性専用パーソナルジムです（公式の店舗名は「OUTLINE横浜西口新店」）。生涯無料のアフターサポートが付いています。',
    access: '「横浜駅」徒歩7分',
    address: '神奈川県横浜市西区岡野1-9-6 岡野町ビル602',
    popularPlan: { name: '人気プラン', description: '横浜駅西口側にある女性専用パーソナルジムです（公式の店舗名は「OUTLINE横浜西口新店」）。生涯無料のアフターサポートが付いています。', price: '16回 184,800円〜（税込）' },
    options: ['ウェアレンタル無料', 'タオル完備', '食事指導あり'],
    userProfile: { ageRange: '20代〜40代が中心', genderRatio: '女性100%', purpose: ['ダイエット', 'ボディメイク', '姿勢改善'] },
    basicInfo: { hours: '9:00〜23:00', closed: '不定休', facilities: ['完全個室'] },
  },
  {
    name: 'UNDEUX SUPERBODY 横浜スタジオ',
    officialUrl: 'https://www.diet-undeux.jp/studio/yokohama/',
    price: 'スタンダードプラン月2回 21,300円〜（税込）',
    trial: '体験レッスン0円',
    features: ['女性専用', '食事管理付き', '初月宅配食30食無料（コミット）', '横浜駅徒歩2分'],
    description: '横浜駅より徒歩2分です。食事管理付きの女性専用パーソナルジムです（コミットプランは初月に宅配食30食無料）。',
    access: '各線「横浜駅」徒歩2分',
    address: '神奈川県横浜市西区北幸1-5-4 四谷学院第2ビル 2F',
    popularPlan: { name: 'コミットプラン', description: 'トレーニング月6回と栄養士による毎日の食事管理を組み合わせた月額制プランです（全店共通価格）。', price: '月額79,200円' },
    options: ['ウェアレンタル無料', 'タオル完備', '食事指導あり'],
    userProfile: { ageRange: '20代〜40代が中心', genderRatio: '女性100%', purpose: ['ダイエット', 'ボディメイク', '姿勢改善'] },
    basicInfo: { hours: '8:00〜22:00', closed: '不定休', facilities: ['シャワールーム', 'レンタルシューズ・ウェア（手ぶらOK）'] },
  },
  {
    name: 'リボーンマイセルフ 横浜店',
    officialUrl: 'https://www.shapes-international.co.jp/store/yokohama/',
    price: 'ショートコース2ヶ月16回 202,400円（税込）',
    trial: '無料カウンセリング',
    features: ['女性専用', '女性トレーナーのみ', '10年以上の実績'],
    description: '女性トレーナーのみ在籍の老舗女性専用ジムです。横浜駅から好アクセスです。',
    access: 'JR「横浜駅」西口 徒歩7分',
    address: '神奈川県横浜市西区岡野1-13-5 横浜西口サンエースビル5階',
    popularPlan: { name: '人気プラン', description: '女性トレーナーのみ在籍の老舗女性専用ジムです。横浜駅から好アクセスです。', price: '2ヶ月16回 202,400円／3ヶ月24回 277,200円（税込）。入会金22,000円は初回限定キャンペーンで0円' },
    options: ['ウェアレンタル無料', 'タオル完備', '食事指導あり'],
    userProfile: { ageRange: '20代〜40代が中心', genderRatio: '女性100%', purpose: ['ダイエット', 'ボディメイク', '姿勢改善'] },
    basicInfo: { hours: '平日10:00〜22:00／土祝9:00〜20:00', closed: '日曜', facilities: ['完全個室', 'シャワー', 'ロッカー'] },
  },
  {
    name: 'エクササイズコーチ 横浜店',
    officialUrl: 'https://exercisecoach.co.jp/store/yokohama/',
    price: '月4回 17,600円（税込・スタンダード）／平日10〜17時（月曜は12時〜）のデイプランは14,960円',
    trial: '無料体験あり',
    features: ['AI主導', '1回20分', '低価格'],
    description: 'AI主導20分トレーニングです。横浜駅から徒歩6分です。',
    access: '「横浜駅」出口9 徒歩6分',
    address: '神奈川県横浜市西区北幸2-10-50 北幸山田ビル5階',
    popularPlan: { name: '人気プラン', description: 'AI主導20分トレーニングです。横浜駅から徒歩6分です。', price: '月4回 17,600円（税込・スタンダード）／平日10〜17時（月曜は12時〜）のデイプランは14,960円' },
    options: ['ウェアレンタル無料', 'タオル完備', '食事指導あり'],
    userProfile: { ageRange: '20代〜40代が中心', genderRatio: '男女利用可（比率は公式サイトでご確認ください）', purpose: ['ダイエット', 'ボディメイク', '姿勢改善'] },
    basicInfo: { hours: '平日9:40〜21:40（月曜は12:00〜）／土日祝8:40〜18:00', closed: '年中無休', facilities: ['個室更衣室', 'シャワーなし（公式FAQ）', 'ウェア・タオル無料レンタル'] },
  }
]

const faqs = [
  { question: '横浜で女性専用のパーソナルジムはどこがおすすめですか？', answer: 'OUTLINE 横浜店、UNDEUX SUPERBODY 横浜スタジオが横浜で人気の女性向けパーソナルジムです。それぞれ特徴が異なるので、体験レッスンで比較するのがおすすめです。' },
  { question: '横浜のパーソナルジムの料金相場はいくらですか？', answer: `掲載店では、2ヶ月コースはOUTLINEが16回184,800円（通常220,000円・公式の料金表）、リボーンマイセルフ 横浜店が16回202,400円です。月額制はエクササイズコーチ 横浜店が月4回17,600円（1回20分・平日日中のデイプランは14,960円）、UNDEUX SUPERBODY 横浜スタジオが月4回34,800円（平日9〜18時のDAY会員は30,300円）です（税込・2027年1月1日に各公式サイトで確認）。当サイトが公式料金を確認した女性専用${MARKET.womenCount}社（ビーコンセプト・OUTLINE・リボーンマイセルフ）の2ヶ月コースは、店舗やプランにより${yen(MARKET.womenMin)}〜${yen(MARKET.womenMax)}です（税込・${COST_MARKET_CHECKED}確認）。` },
  { question: '初心者でも大丈夫ですか？', answer: 'はい、全ジムで初心者歓迎です。パーソナルジムはマンツーマン指導なので、運動経験がなくても安心して始められます。' },
  { question: '体験レッスンは無料で受けられますか？', answer: 'ジムによって異なります。無料カウンセリングや無料体験を実施しているジムも多いので、まずはお気軽にお問い合わせください。' },
  { question: '食事指導はありますか？', answer: 'ほとんどのパーソナルジムで食事指導が含まれています。LINEでの日々のサポートが一般的です。' },
  { question: 'ウェアは必要ですか？', answer: 'ほとんどのジムでウェア・タオルの無料レンタルがあります。手ぶらで通えるジムが大半を占めます。' },
  { question: '横浜駅から近いジムはどこですか？', answer: 'UNDEUX SUPERBODY 横浜スタジオが徒歩2分、エクササイズコーチ 横浜店が徒歩6分、OUTLINE 横浜店とリボーンマイセルフ 横浜店が徒歩7分です（各公式サイト・2026年11月5日確認）。' },
  { question: 'リバウンドを防ぐサポートはありますか？', answer: 'OUTLINEは卒業後の「生涯サポート」（無料・コース修了後もLINEで相談可）を公式に案内しています。多くのジムでは卒業後のフォロープログラムが含まれています。' },
  { question: '子連れで通えるジムはどこですか？', answer: 'OUTLINEは公式で「お子さま連れOK」とし、ベビーサークルなどを準備していると案内しています。事前に各ジムにお問い合わせください。' },
]

export default function YokohamaPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <main data-reveal className="pt-16 bg-white">
        <section className="bg-gradient-to-br from-ivory via-ivory to-sand py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-accent text-xs mb-2">更新日 2027年1月1日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-brand-text mb-4">
              横浜の女性専用パーソナルジム<br className="hidden md:block" />おすすめ{gyms.length}選・料金比較
            </h1>
          </div>
        </section>
        <section className="bg-white py-3 border-b border-line">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <nav className="text-sm text-brand-light"><Link href="/" className="hover:text-accent transition">ホーム</Link>{' > '}<span className="text-brand-muted">横浜</span></nav>
          </div>
        </section>
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-brand-muted leading-relaxed mb-6">本ページはG-PersonalGym編集部が作成しています。</p>
            <p className="text-brand-muted leading-relaxed mb-6">「横浜で女性専用のパーソナルジムを探している」という方のために、横浜エリアでおすすめの女性向けパーソナルジム{gyms.length}選をまとめました。</p>
            <p className="text-brand-muted leading-relaxed mb-6">横浜駅周辺で女性専用と公式に記載があるのは UNDEUX SUPERBODY 横浜スタジオ（徒歩2分・女性トレーナー在籍）、OUTLINE 横浜店（徒歩7分・完全個室）、リボーンマイセルフ 横浜店（徒歩7分・トレーナーも全員女性）の3店です（各公式サイト・2026年11月15日確認）。料金はすぐ下の早見表で比べられます。</p>
            <div className="bg-ivory border-l-4 border-accent p-6 mb-8">
              <h2 className="text-lg font-bold text-brand-text mb-4">こんな人におすすめ</h2>
              <ul className="space-y-2 text-brand-muted">
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>横浜で女性専用パーソナルジムを探している</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>駅近で通いやすいジムが良い</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>料金を比較して選びたい</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>食事指導も受けたい</span></li>
              </ul>
            </div>
          </div>
        </section>
        <AreaContext slug="yokohama" />

        <WhyWomenOnly area="横浜" />

        <PriceComparisonTable gyms={gyms} areaName="横浜" />
        <section className="py-16 bg-ivory" id="gyms">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">横浜のおすすめ女性向けパーソナルジム{gyms.length}選</h2>
            <div className="space-y-8">{gyms.map((gym, index) => (<GymCard key={index} gym={gym} index={index} />))}</div>
          </div>
        </section>
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">横浜の料金相場</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 border border-line">
                <h3 className="font-bold text-brand-text mb-3">2ヶ月集中コース</h3>
                <p className="text-3xl font-bold text-accent mb-2">184,800円〜220,000円</p>
                <p className="text-sm text-brand-muted">OUTLINEは16回184,800円（フルサポート。終了後に月2回以上・最低3ヶ月の継続が必要）／通常220,000円、リボーンマイセルフ 横浜店は16回202,400円です（税込・2027年1月1日確認）。入会金はOUTLINEが0円、エクササイズコーチ19,800円・リボーンマイセルフ22,000円は、どちらも初回限定キャンペーンで0円です。当サイトが公式料金を確認した女性専用{MARKET.womenCount}社の2ヶ月コースは{yen(MARKET.womenMin)}〜{yen(MARKET.womenMax)}です（{COST_MARKET_CHECKED}確認）。内訳は<Link href="/cost/" className="text-accent underline underline-offset-2">料金相場ガイド</Link>に掲載しています。</p>
              </div>
              <div className="bg-white rounded-xl p-6 border border-line">
                <h3 className="font-bold text-brand-text mb-3">月額制</h3>
                <p className="text-3xl font-bold text-accent mb-2">月4回 17,600円〜</p>
                <p className="text-sm text-brand-muted">エクササイズコーチ 横浜店（1回20分）は17,600円、平日日中のデイプランは14,960円です。UNDEUX SUPERBODY（1回50分）は34,800円、平日9〜18時のDAY会員は30,300円です（税込・2027年1月1日確認）。</p>
              </div>
            </div>
          </div>
        </section>
        <section className="py-16 bg-ivory">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">横浜で選ぶ際の注意点</h2>
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 border border-line">
                <h3 className="text-lg font-bold text-brand-text mb-3">体験レッスンは2〜3ジムで比較</h3>
                <p className="text-brand-muted leading-relaxed">最低2〜3ジムの体験に行って、トレーナーとの相性や雰囲気を比較してから決めることをおすすめします。</p>
              </div>
              <div className="bg-white rounded-xl p-6 border border-line">
                <h3 className="text-lg font-bold text-brand-text mb-3">総額で比較する</h3>
                <p className="text-brand-muted leading-relaxed">コース料金だけでなく、入会金・オプション費用も含めた総額で比較することをおすすめします。キャンペーンにより入会金が無料になる場合も少なくありません。</p>
              </div>
              <div className="bg-white rounded-xl p-6 border border-line">
                <h3 className="text-lg font-bold text-brand-text mb-3">通いやすさを重視</h3>
                <p className="text-brand-muted leading-relaxed">継続が最も大切です。自宅や職場から通いやすい場所のジムを選ぶことをおすすめします。</p>
              </div>
            </div>
          </div>
        </section>
        <section className="py-16 bg-white">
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
        <section className="py-16 bg-ivory">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">よくある質問</h2>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="border border-line rounded-xl overflow-hidden bg-white">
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
            <p className="text-brand-muted leading-relaxed mb-4">横浜エリアの女性向けパーソナルジム{gyms.length}選をご紹介しました。</p>
            <p className="text-brand-muted leading-relaxed mb-4">まずは気になるジムの体験レッスンをご利用ください。複数のジムを比較し、ご自身に合ったジムをお選びください。</p>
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
      <RelatedAreas currentSlug="yokohama" />
      <SiteFooter />
    </>
  )
}
