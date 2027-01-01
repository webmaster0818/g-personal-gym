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
  ...pageUrlMeta('/areas/omiya/'),
  title: '大宮の女性専用パーソナルジムおすすめ2選｜料金比較',
  description: '大宮のおすすめ女性専用パーソナルジム2選を比較しています。ビーコンセプト・UNDEUX SUPERBODYの料金・口コミ・特徴を掲載しています。',
  keywords: '女性専用パーソナルジム,大宮,埼玉,おすすめ,料金,比較,ダイエット,ボディメイク',
}

const gyms = [
  {
    name: 'ビーコンセプト 大宮店',
    officialUrl: 'https://b-concept.tokyo/clublist/omiya/',
    price: '2ヶ月18回 179,685円〜（税込）',
    trial: '新規会員様募集停止中（公式の店舗一覧・店舗ページ／2027年1月1日確認）',
    features: ['女性専用', '下半身特化', '医師×トレーナー共同開発', '託児所費用補助', '完全個室'],
    description: '医師とトレーナーが共同開発した脚やせメソッドです。大宮エリアで下半身痩せに特化しています。完全個室で、1回60分のトレーニングを2ヶ月で行う集中プログラムです。託児所費用の補助があります。⚠️ 公式の店舗一覧・大宮店ページには「新規会員様募集停止中」と表示されています（2027年1月1日確認）。',
    access: 'JR「大宮駅」東口徒歩6分',
    address: '埼玉県さいたま市大宮区宮町2-141 コスモプレイス一の宮503',
    popularPlan: { name: '太ももダイエットプログラム', description: '医師×トレーナー共同開発の脚やせメソッドです。1回60分のトレーニングを2ヶ月で行う集中プログラムです。', price: '2ヶ月18回 179,685円〜（税込）' },
    options: ['託児所費用補助（最大1,000円/回）', 'ウェア・タオル無料レンタル', '食事指導付き', '分割払い対応'],
    userProfile: { ageRange: '20代〜40代が中心', genderRatio: '女性100%', purpose: ['太もも痩せ', 'ヒップアップ', '産後ダイエット', '美脚'] },
    basicInfo: { hours: '7:00〜23:00', closed: '公式サイトでご確認ください', facilities: ['完全個室', 'ロッカー', 'シャワー'] },
  },
  {
    name: 'UNDEUX SUPERBODY 大宮スタジオ',
    officialUrl: 'https://www.diet-undeux.jp/studio/omiya/',
    price: 'スタンダードプラン月2回 20,500円〜（税込）',
    trial: '体験レッスン0円',
    features: ['女性専用', '初月宅配食30食無料（コミット）', 'パウダールーム完備', '手ぶらOK', '大宮駅近'],
    description: '女性専用パーソナルジムです。コミットプランでは初月に宅配食30食を無料で提供しています。パウダールーム・基礎化粧品を完備しており、手ぶらで通えます。埼玉エリアの女性に高品質なサービスを提供しています。',
    access: '各線「大宮駅」より徒歩7分',
    address: '埼玉県さいたま市大宮区大門町3-61 第二GSビル2F',
    popularPlan: { name: 'コミットプラン', description: 'トレーニング月6回と栄養士による毎日の食事管理を組み合わせた月額制プランです（全店共通価格）。', price: '月額79,200円' },
    options: ['コミットプランは初月宅配食30食無料（スタンダードは会員優待価格のオプション）', 'ウェア・タオルレンタル無料', 'パウダールーム完備', '基礎化粧品完備'],
    userProfile: { ageRange: '20代〜40代が中心', genderRatio: '女性100%', purpose: ['ダイエット', '脚痩せ', '産後ダイエット', 'ボディメイク'] },
    basicInfo: { hours: '8:00〜22:00', closed: '不定休', facilities: ['パウダールーム'] },
  },
]

const faqs = [
  { question: '大宮で女性専用のパーソナルジムはどこがおすすめですか？', answer: 'ビーコンセプト、UNDEUX SUPERBODYが大宮で人気です。脚やせならビーコンセプト、食事管理ならUNDEUXがおすすめです。ただしビーコンセプト大宮店は公式に「新規会員様募集停止中」と表示されています（2027年1月1日確認）。' },
  { question: '大宮のパーソナルジムの料金相場はいくらですか？', answer: `大宮の掲載店では、月額制のUNDEUX SUPERBODYが月2回20,500円・月4回33,400円（平日9〜18時のDAY会員は29,100円）です。2ヶ月コースのビーコンセプト 大宮店は18回179,685円ですが、新規会員の募集を停止しています（税込・2027年1月1日に各公式サイトで確認）。当サイトが公式料金を確認した女性専用${MARKET.womenCount}社（ビーコンセプト・OUTLINE・リボーンマイセルフ）の2ヶ月コースは、店舗やプランにより${yen(MARKET.womenMin)}〜${yen(MARKET.womenMax)}です（税込・${COST_MARKET_CHECKED}確認）。` },
  { question: '大宮駅から最も近いジムはどこですか？', answer: 'ビーコンセプト大宮店が徒歩6分で最寄りです（新規会員様募集停止中）。UNDEUX SUPERBODY 大宮スタジオは徒歩7分です。' },
  { question: '子連れで通えるジムはどこですか？', answer: 'ビーコンセプトには託児所費用の補助制度があります。大宮はファミリー層も多いエリアです。' },
  { question: '体験は無料ですか？', answer: 'UNDEUX SUPERBODYは体験レッスン0円です。ビーコンセプト大宮店は公式の店舗一覧・店舗ページに「新規会員様募集停止中」と表示されています（2027年1月1日確認）。' },
  { question: '大宮と浦和、どちらがおすすめですか？', answer: '大宮のほうが女性専用パーソナルジムの選択肢が豊富です。JR各線・東武線・ニューシャトルが交差するターミナル駅でアクセスも良好です。' },
  { question: '埼玉県内から通いやすいですか？', answer: '大宮はJR宇都宮線・高崎線・京浜東北線・埼京線・東武野田線・ニューシャトルが乗り入れるターミナル駅です。埼玉県内各地からのアクセスに優れています。' },
  { question: '食事指導が充実しているジムはどこですか？', answer: 'UNDEUX SUPERBODYは栄養士による食事管理があり、コミットプランでは初月に宅配食30食が無料です。ビーコンセプトは医師監修の食事指導を行っています。' },
]

export default function OmiyaPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <main data-reveal className="pt-16 bg-white">
        <section className="bg-gradient-to-br from-ivory via-ivory to-sand py-12 md:py-16"><div className="max-w-4xl mx-auto px-6 lg:px-8"><p className="text-accent text-xs mb-2">更新日 2027年1月1日</p><h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-brand-text mb-4">大宮の女性専用パーソナルジム<br className="hidden md:block" />おすすめ{gyms.length}選・料金比較</h1></div></section>
        <section className="bg-white py-3 border-b border-line"><div className="max-w-6xl mx-auto px-6 lg:px-8"><nav className="text-sm text-brand-light"><Link href="/" className="hover:text-accent transition">ホーム</Link>{' > '}<span className="text-brand-muted">大宮</span></nav></div></section>
        <section className="py-12 bg-white"><div className="max-w-4xl mx-auto px-6 lg:px-8"><p className="text-brand-muted leading-relaxed mb-6">本ページはG-PersonalGym編集部が作成しています。</p><p className="text-brand-muted leading-relaxed mb-6">「大宮・埼玉エリアで女性専用のパーソナルジムを探している」「都心まで行かずに地元で通いたい」という方のために、大宮エリアでおすすめの女性向けパーソナルジム{gyms.length}選をまとめました。</p><div className="bg-ivory border-l-4 border-accent p-6 mb-8"><h2 className="text-lg font-bold text-brand-text mb-4">こんな人におすすめ</h2><ul className="space-y-2 text-brand-muted"><li className="flex items-start"><span className="text-accent mr-2">✓</span><span>大宮・埼玉エリアで女性専用ジムを探している</span></li><li className="flex items-start"><span className="text-accent mr-2">✓</span><span>都心まで行かずに通いたい</span></li><li className="flex items-start"><span className="text-accent mr-2">✓</span><span>料金を比較して選びたい</span></li><li className="flex items-start"><span className="text-accent mr-2">✓</span><span>下半身痩せしたい</span></li><li className="flex items-start"><span className="text-accent mr-2">✓</span><span>子連れで通いたい</span></li></ul></div></div></section>
        <AreaContext slug="omiya" />

        <WhyWomenOnly area="大宮" />

        <PriceComparisonTable gyms={gyms} areaName="大宮" />
        <section className="py-16 bg-ivory" id="gyms"><div className="max-w-6xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">大宮のおすすめ女性向けパーソナルジム{gyms.length}選</h2><div className="space-y-8">{gyms.map((gym, index) => (<GymCard key={index} gym={gym} index={index} />))}</div></div></section>
        <section className="py-16 bg-white"><div className="max-w-6xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">目的別おすすめ</h2><div className="grid grid-cols-1 md:grid-cols-3 gap-8"><div className="border border-line rounded-xl p-6 hover:shadow-lg transition"><h3 className="text-xl font-bold text-brand-text mb-4">コスパ重視</h3><ul className="space-y-2 text-sm"><li className="text-brand-muted">・UNDEUX SUPERBODY（月2回 20,500円〜）</li></ul></div><div className="border border-line rounded-xl p-6 hover:shadow-lg transition"><h3 className="text-xl font-bold text-brand-text mb-4">食事サポート重視</h3><ul className="space-y-2 text-sm"><li className="text-brand-muted">・UNDEUX SUPERBODY（コミットプランは初月宅配食30食無料）</li><li className="text-brand-muted">・ビーコンセプト（医師監修指導）</li></ul></div><div className="border border-line rounded-xl p-6 hover:shadow-lg transition"><h3 className="text-xl font-bold text-brand-text mb-4">子連れ対応</h3><ul className="space-y-2 text-sm"><li className="text-brand-muted">・ビーコンセプト（託児所費用補助）</li></ul></div></div></div></section>
        <section className="py-16 bg-ivory"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">大宮の料金相場</h2><div className="grid grid-cols-1 md:grid-cols-2 gap-6"><div className="bg-white rounded-xl p-6 border border-line"><h3 className="font-bold text-brand-text mb-3">2ヶ月集中コース</h3><p className="text-3xl font-bold text-accent mb-2">179,685円</p><p className="text-sm text-brand-muted">ビーコンセプト 大宮店（18回）の料金です。公式サイトでは新規会員の募集を停止しています（税込・2027年1月1日確認）。当サイトが公式料金を確認した女性専用{MARKET.womenCount}社の2ヶ月コースは{yen(MARKET.womenMin)}〜{yen(MARKET.womenMax)}です（{COST_MARKET_CHECKED}確認）。内訳は<Link href="/cost/" className="text-accent underline underline-offset-2">料金相場ガイド</Link>に掲載しています。</p></div><div className="bg-white rounded-xl p-6 border border-line"><h3 className="font-bold text-brand-text mb-3">月額制（月4回）</h3><p className="text-3xl font-bold text-accent mb-2">33,400円</p><p className="text-sm text-brand-muted">UNDEUX SUPERBODY 大宮スタジオの料金です。平日9〜18時のDAY会員は29,100円です（税込・2027年1月1日確認）。</p></div></div></div></section>
        <section className="py-16 bg-white"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">大宮で選ぶ際の注意点</h2><div className="space-y-6"><div className="bg-white rounded-xl p-6 border border-line"><h3 className="text-lg font-bold text-brand-text mb-3">埼玉最大のターミナル駅で県内各地からアクセス良好</h3><p className="text-brand-muted leading-relaxed">大宮はJR各線・東武線・ニューシャトルが乗り入れる埼玉最大のターミナル駅です。浦和・上尾・春日部・川越方面からも通いやすく、都心まで行かずに高品質なパーソナルジムに通えます。</p></div><div className="bg-white rounded-xl p-6 border border-line"><h3 className="text-lg font-bold text-brand-text mb-3">東口と西口でジムの場所が異なる</h3><p className="text-brand-muted leading-relaxed">大宮駅は東口がルミネ・そごう方面、西口がソニックシティ方面です。ジムがどちら側にあるか事前にご確認ください。東口周辺にジムが多い傾向があります。</p></div></div></div></section>
        <section className="py-16 bg-ivory"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">よくある質問</h2><div className="space-y-4">{faqs.map((faq, index) => (<div key={index} className="border border-line rounded-xl overflow-hidden"><details className="group"><summary className="flex items-center justify-between p-5 cursor-pointer hover:bg-accent-tint transition"><h3 className="font-bold text-brand-text pr-4 text-sm">Q{index + 1}. {faq.question}</h3><svg className="w-5 h-5 text-accent group-open:rotate-180 transition-transform flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/></svg></summary><div className="px-5 pb-5 text-brand-muted leading-relaxed text-sm">{faq.answer}</div></details></div>))}</div></div></section>
        <section className="py-16 bg-white"><div className="max-w-4xl mx-auto px-6 lg:px-8"><h2 className="text-2xl font-bold text-brand-text mb-6 text-center">まとめ</h2><p className="text-brand-muted leading-relaxed mb-4">大宮エリアの女性向けパーソナルジム{gyms.length}選をご紹介しました。</p><p className="text-brand-muted leading-relaxed mb-4">脚やせならビーコンセプト、食事管理重視ならUNDEUX SUPERBODYがおすすめです。</p><p className="text-brand-muted leading-relaxed">まずは気になるジムの体験レッスンをご利用ください。</p></div></section>
        <section className="py-16 bg-gradient-to-r from-accent to-accent-dark text-white"><div className="max-w-4xl mx-auto px-6 lg:px-8 text-center"><h2 className="text-2xl font-bold mb-4">まずは無料カウンセリングから</h2><p className="text-white/80 mb-8">複数のジムを比較し、ご自身に合ったジムをお選びください。</p><Link href="/ranking/" className="inline-block bg-white text-accent px-10 py-4 text-sm font-bold rounded-full hover:bg-accent-tint transition-all">おすすめランキングを見る</Link></div></section>
        <IntentGuideLinks />
      </main>
      <RelatedAreas currentSlug="omiya" />
      <SiteFooter />
    </>
  )
}
