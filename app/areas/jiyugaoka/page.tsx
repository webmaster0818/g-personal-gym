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
  ...pageUrlMeta('/areas/jiyugaoka/'),
  title: '自由が丘の女性専用パーソナルジムおすすめ4選｜料金比較',
  description: '自由が丘のおすすめ女性専用パーソナルジム4選を比較しています。UNDEUX SUPERBODY・リボーンマイセルフ・NICOなど人気ジムの料金・口コミ・特徴を掲載しています。',
  keywords: '女性専用パーソナルジム,自由が丘,おすすめ,料金,比較,ダイエット,ボディメイク',
}

const gyms = [
  {
    name: 'UNDEUX SUPERBODY 自由が丘スタジオ',
    officialUrl: 'https://www.diet-undeux.jp/studio/jiyugaoka/',
    price: 'スタンダードプラン月2回 21,300円〜（税込）',
    trial: '体験レッスン0円',
    features: ['女性専用', '駅徒歩1分', '初月宅配食30食無料（コミット）', '管理栄養士監修', '目標達成率96%'],
    description: '自由が丘駅徒歩1分の好立地です。集中コース終了後の目標体重達成率96%を誇る女性専用パーソナルジムです。コミットプランでは初月に宅配食30食が無料で付きます。',
    access: '各線「自由が丘駅」徒歩1分',
    address: '東京都目黒区自由が丘1-8-20 自由が丘第一ビル4F',
    popularPlan: { name: 'コミットプラン', description: 'トレーニング月6回と栄養士による毎日の食事管理を組み合わせた月額制プランです（全店共通価格）。', price: '月額79,200円' },
    options: ['コミットプランは初月宅配食30食無料（スタンダードは会員優待価格のオプション）', 'ウェア・タオルレンタル無料', 'シャワー・パウダールーム完備', '基礎化粧品完備'],
    userProfile: { ageRange: '20代〜40代が中心', genderRatio: '女性100%', purpose: ['ダイエット', '脚痩せ', '産後ダイエット', 'ボディメイク'] },
    basicInfo: { hours: '8:00〜22:00', closed: '不定休', facilities: ['シャワー', 'パウダールーム', '基礎化粧品'] },
  },
  {
    name: 'リボーンマイセルフ 自由が丘店',
    officialUrl: 'https://www.shapes-international.co.jp/store/jiyugaoka/',
    price: 'ショートコース2ヶ月16回 220,000円（税込）',
    trial: '無料カウンセリング',
    features: ['女性専用', '女性トレーナーのみ', '託児所と提携', '産後ダイエット', '自由が丘駅近'],
    description: '女性専用のダイエットジムです。トレーナーも全員女性で、公式の店舗ページに「託児所と提携」と記載があります（2026年11月20日確認）。産後ママも安心して通える環境です。自由が丘駅から徒歩4分です。',
    access: '東急「自由が丘駅」南口 徒歩4分',
    address: '東京都世田谷区奥沢6-33-14 第一大塚ビル1階',
    popularPlan: { name: 'ダイエットコース', description: '女性トレーナーによるマンツーマン指導します。', price: '2ヶ月16回 220,000円／3ヶ月24回 303,600円（税込）。入会金22,000円は初回限定キャンペーンで0円' },
    options: ['ウェアレンタル無料', '託児所と提携（公式店舗ページ）'],
    userProfile: { ageRange: '20代〜50代', genderRatio: '女性100%', purpose: ['ダイエット', '産後ダイエット', 'ブライダル', '部分痩せ'] },
    basicInfo: { hours: '平日10:00〜22:00／土日祝9:00〜20:00', closed: '公式サイトでご確認ください', facilities: ['ロッカー', 'シャワールーム・個室のパウダールーム', 'ウェアレンタル'] },
  },
  {
    name: 'パーソナルジムNICO 自由が丘',
    price: '月4回 35,200円〜（税込）',
    trial: '体験レッスンあり',
    features: ['女性専門', '加圧トレーニング', 'ピラティス', 'お子様連れOK', 'アットホーム'],
    description: '女性のボディメイクに特化した自由が丘のパーソナルジムです。加圧トレーニングやピラティスなど多彩なプログラムを提供しています。お子様連れOKでママにも人気です。',
    access: '東急「自由が丘駅」徒歩3分',
    address: '東京都目黒区自由が丘（自由が丘駅徒歩3分）',
    popularPlan: { name: '月4回プラン', description: '加圧トレーニング＋ピラティスの組み合わせ可能なプランです。', price: '月4回 35,200円〜（税込）' },
    options: ['加圧トレーニング', 'マシンピラティス', 'お子様連れOK', '食事アドバイス'],
    userProfile: { ageRange: '20代〜50代', genderRatio: '女性100%', purpose: ['ダイエット', 'ボディメイク', '姿勢改善', '産後ケア'] },
    basicInfo: { hours: '9:00〜21:00', closed: '日曜', facilities: ['トレーニングルーム', 'ロッカー'] },
  },
  {
    name: 'エクササイズコーチ 自由が丘',
    officialUrl: 'https://exercisecoach.co.jp/store/jiyugaoka/',
    price: '月4回 17,600円（1回20分・税込）／平日10〜17時のデイプランは14,960円',
    trial: '無料体験あり',
    features: ['1回約20分', '月額制', 'AIマシン活用', '女性利用者が多い', '続けやすい'],
    description: '米国発のAIパーソナルジムです。1回約20分・月額制で、AIマシンが一人ひとりに最適な負荷を算出します。短時間で続けやすく、女性の利用者も多いのが特徴です。',
    access: '東急「自由が丘駅」正面口 徒歩3分',
    address: '東京都目黒区自由が丘2-9-6 Luz自由が丘4階',
    popularPlan: { name: '月額トレーニングプラン', description: 'AIマシンを活用した1回約20分のマンツーマントレーニングです。月額制のため、無理なく続けやすい料金体系です。', price: '月4回17,600円／月6回25,080円／月8回31,680円（税込）。入会金19,800円は初回限定キャンペーンで0円' },
    options: ['ウェアレンタル', '手ぶらで通える', '女性スタッフ在籍店舗あり', '無料体験'],
    userProfile: { ageRange: '20代〜40代が中心', genderRatio: '女性が多数', purpose: ['ダイエット', 'ボディメイク', '運動習慣', '健康管理'] },
    basicInfo: { hours: '平日10:00〜21:00／土日祝10:00〜19:00', closed: '年中無休', facilities: ['AIマシン', '個別ブース', 'ロッカー'] },
  },
]

const faqs = [
  { question: '自由が丘で女性専用のパーソナルジムはどこがおすすめですか？', answer: 'UNDEUX SUPERBODY、リボーンマイセルフが自由が丘で人気の女性専用パーソナルジムです。駅近ならUNDEUX（徒歩1分）、産後ママならリボーンマイセルフ（託児所と提携・公式店舗ページ）がおすすめです。' },
  { question: '自由が丘のパーソナルジムの料金相場はいくらですか？', answer: `自由が丘の掲載店では、2ヶ月コースはリボーンマイセルフ 自由が丘店が16回220,000円、月額制はエクササイズコーチが月4回17,600円（1回20分）、UNDEUX SUPERBODYが月4回34,800円（平日9〜18時のDAY会員は30,300円）です（税込・2027年1月1日に各公式サイトで確認）。当サイトが公式料金を確認した女性専用${MARKET.womenCount}社（ビーコンセプト・OUTLINE・リボーンマイセルフ）の2ヶ月コースは、店舗やプランにより${yen(MARKET.womenMin)}〜${yen(MARKET.womenMax)}です（税込・${COST_MARKET_CHECKED}確認）。` },
  { question: '自由が丘駅から最も近いジムはどこですか？', answer: 'UNDEUX SUPERBODY自由が丘スタジオが徒歩1分で最も駅近です。エクササイズコーチは正面口から徒歩3分、NICO自由が丘は徒歩3分、リボーンマイセルフは徒歩4分です。' },
  { question: '子連れで通えるジムはどこですか？', answer: 'リボーンマイセルフ自由が丘店は託児所と提携していると公式の店舗ページに記載があります（2026年11月20日確認・店内のキッズスペースの記載はありません）。NICOもお子様連れで利用できます。自由が丘は子連れ対応のジムが充実しています。' },
  { question: '体験レッスンは無料で受けられますか？', answer: 'UNDEUX SUPERBODYは体験レッスン0円です。リボーンマイセルフはカウンセリング・体験トレーニングとも0円、エクササイズコーチは無料体験を実施しています。NICOも体験レッスンがあります。' },
  { question: '初心者でも大丈夫ですか？', answer: 'はい、全ジムで初心者歓迎です。マンツーマン指導なので、運動経験がなくても安心です。自由が丘にはアットホームな雰囲気のジムが多く、初めての方も通いやすい環境です。' },
  { question: '自由が丘はどんな雰囲気のエリアですか？', answer: '自由が丘はおしゃれなカフェやスイーツ店が並ぶ落ち着いた街です。30〜40代の女性に人気のエリアで、トレーニング前後にカフェでリフレッシュするのもおすすめです。' },
  { question: '食事指導が充実しているジムはどこですか？', answer: 'UNDEUX SUPERBODYは栄養士による食事管理があり、コミットプランでは初月に宅配食30食が無料です。エクササイズコーチは糖質制限なしの「食べて痩せる」メソッドです。リボーンマイセルフも食事指導が充実しています。' },
  { question: 'ピラティスも受けたい場合はどうすればよいですか？', answer: 'NICOは加圧トレーニングとピラティスを組み合わせたプログラムを提供しています。筋トレとピラティスの両方を受けたい方におすすめです。' },
  { question: 'リバウンド防止のサポートがあるジムはどこですか？', answer: 'エクササイズコーチは食習慣の改善を重視しておりリバウンドしにくい体質づくりをサポートします。' },
]

export default function JiyugaokaPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <main data-reveal className="pt-16 bg-white">
        <section className="bg-gradient-to-br from-ivory via-ivory to-sand py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-accent text-xs mb-2">更新日 2027年1月1日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-brand-text mb-4">
              自由が丘の女性専用パーソナルジム<br className="hidden md:block" />おすすめ{gyms.length}選・料金比較
            </h1>
          </div>
        </section>

        <section className="bg-white py-3 border-b border-line">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <nav className="text-sm text-brand-light">
              <Link href="/" className="hover:text-accent transition">ホーム</Link>{' > '}
              <span className="text-brand-muted">自由が丘</span>
            </nav>
          </div>
        </section>

        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-brand-muted leading-relaxed mb-6">本ページはG-PersonalGym編集部が作成しています。</p>
            <p className="text-brand-muted leading-relaxed mb-6">「自由が丘で女性専用のパーソナルジムを探している」「おしゃれな街で通いやすいジムが知りたい」という方のために、自由が丘エリアでおすすめの女性向けパーソナルジム{gyms.length}選をまとめました。</p>
            <div className="bg-ivory border-l-4 border-accent p-6 mb-8">
              <h2 className="text-lg font-bold text-brand-text mb-4">こんな人におすすめ</h2>
              <ul className="space-y-2 text-brand-muted">
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>自由が丘で女性専用パーソナルジムを探している</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>子連れで通えるジムを探している</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>料金を比較して選びたい</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>産後ダイエットしたい</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>食事指導も受けたい</span></li>
              </ul>
            </div>
          </div>
        </section>

        <AreaContext slug="jiyugaoka" />

        <WhyWomenOnly area="自由が丘" />

        <PriceComparisonTable gyms={gyms} areaName="自由が丘" />

        <section className="py-16 bg-ivory" id="gyms">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">自由が丘のおすすめ女性向けパーソナルジム{gyms.length}選</h2>
            <div className="space-y-8">{gyms.map((gym, index) => (<GymCard key={index} gym={gym} index={index} />))}</div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">目的別おすすめ</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">コスパ重視</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・エクササイズコーチ（1回20分・月4回 17,600円）</li></ul>
              </div>
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">子連れ対応</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・リボーンマイセルフ（託児所と提携）</li><li className="text-brand-muted">・NICO（お子様連れOK）</li></ul>
              </div>
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">食事サポート重視</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・UNDEUX SUPERBODY（コミットプランは初月宅配食30食無料）</li><li className="text-brand-muted">・エクササイズコーチ（食べて痩せるメソッド）</li><li className="text-brand-muted">・リボーンマイセルフ（食事指導充実）</li></ul>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-ivory">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">自由が丘の料金相場</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 border border-line">
                <h3 className="font-bold text-brand-text mb-3">2ヶ月集中コース</h3>
                <p className="text-3xl font-bold text-accent mb-2">220,000円</p>
                <p className="text-sm text-brand-muted">リボーンマイセルフ 自由が丘店の16回コースです（税込・2027年1月1日確認）。当サイトが公式料金を確認した女性専用{MARKET.womenCount}社の2ヶ月コースは{yen(MARKET.womenMin)}〜{yen(MARKET.womenMax)}です（{COST_MARKET_CHECKED}確認）。内訳は<Link href="/cost/" className="text-accent underline underline-offset-2">料金相場ガイド</Link>に掲載しています。</p>
              </div>
              <div className="bg-white rounded-xl p-6 border border-line">
                <h3 className="font-bold text-brand-text mb-3">月額制</h3>
                <p className="text-3xl font-bold text-accent mb-2">月4回 17,600円〜</p>
                <p className="text-sm text-brand-muted">エクササイズコーチ（1回20分）は17,600円、UNDEUX SUPERBODY（1回50分）は34,800円、平日9〜18時のDAY会員は30,300円です（税込・2027年1月1日確認）。</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">自由が丘で選ぶ際の注意点</h2>
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 border border-line">
                <h3 className="text-lg font-bold text-brand-text mb-3">正面口と南口で雰囲気が異なる</h3>
                <p className="text-brand-muted leading-relaxed">自由が丘駅は、正面口側が主な商業エリアで、南口側は住宅街寄りです。ジムの場所によって駅からのルートが異なるので、事前にご確認ください。</p>
              </div>
              <div className="bg-white rounded-xl p-6 border border-line">
                <h3 className="text-lg font-bold text-brand-text mb-3">子連れ対応のジムが多い穴場エリア</h3>
                <p className="text-brand-muted leading-relaxed">自由が丘はファミリー層も多く、キッズスペースやベビーサークルを完備したジムが充実しています。産後ダイエットを考えているママには特におすすめのエリアです。</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-ivory">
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
            <p className="text-brand-muted leading-relaxed mb-4">自由が丘エリアの女性向けパーソナルジム{gyms.length}選をご紹介しました。</p>
            <p className="text-brand-muted leading-relaxed mb-4">駅近で通いやすさ重視ならUNDEUX SUPERBODY、産後ダイエットならリボーンマイセルフがおすすめです。</p>
            <p className="text-brand-muted leading-relaxed">まずは気になるジムの体験レッスンをご利用ください。</p>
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
      <RelatedAreas currentSlug="jiyugaoka" />
      <SiteFooter />
    </>
  )
}
