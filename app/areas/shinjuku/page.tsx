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
  ...pageUrlMeta('/areas/shinjuku/'),
  title: '新宿の女性専用パーソナルジムおすすめ5選｜料金比較',
  description: '新宿の女性専用パーソナルジム5選の料金を2026年12月30日に公式で確認。月4回はかたぎり塾 西新宿女性専門店33,000円・UNDEUX 34,800円、2ヶ月コースはビーコンセプト179,685円・OUTLINE 184,800円〜（税込）。入会金・体験・アクセスも比較しています。',
  keywords: '女性専用パーソナルジム,新宿,おすすめ,料金,比較,ダイエット,ボディメイク',
}

const gyms = [
  {
    name: 'OUTLINE 新宿店',
    officialUrl: 'https://www.outline-gym.com/gym/shinjuku',
    price: '16回 184,800円〜（税込）',
    trial: '無料カウンセリング',
    features: ['女性専用', '完全個室', '生涯サポート無料', 'ベビーサークル完備'],
    description: '卒業後の「生涯サポート」（無料）付きの女性専用パーソナルジムです。完全個室でベビーサークルを完備しています。JR総武線の大久保駅から徒歩4分、新宿駅から徒歩10分です。',
    access: 'JR総武線「大久保駅」徒歩4分・新宿駅徒歩10分',
    address: '東京都新宿区西新宿7-22-31 柏木MURA206',
    popularPlan: { name: '人気プラン', description: '卒業後の「生涯サポート」（無料）付きの女性専用パーソナルジムです。完全個室でベビーサー', price: '16回 184,800円〜（税込）' },
    options: ['ウェアレンタル無料', 'タオル完備', '食事指導あり'],
    userProfile: { ageRange: '20代〜40代が中心', genderRatio: '女性100%', purpose: ['ダイエット', 'ボディメイク', '姿勢改善'] },
    basicInfo: { hours: '9:00〜23:00', closed: '不定休', facilities: ['完全個室', 'シャワー'] },
  },
  {
    name: 'UNDEUX SUPERBODY 新宿スタジオ',
    officialUrl: 'https://www.diet-undeux.jp/studio/shinjuku/',
    price: 'スタンダードプラン月2回 21,300円〜（税込）',
    trial: '体験レッスン0円',
    features: ['女性専用', '食事管理付き', '初月宅配食30食無料（コミット）', 'パウダールーム完備'],
    description: '栄養士による食事管理を組み合わせた女性専用パーソナルジムです（コミットプランは初月に宅配食30食を無料提供）。食事とトレーニングを総合的にサポートしています。',
    access: '「新宿駅」徒歩4分',
    address: '東京都新宿区西新宿7-10-18 小滝橋パシフィカビル7F',
    popularPlan: { name: 'コミットプラン', description: 'トレーニング月6回と栄養士による毎日の食事管理を組み合わせた月額制プランです（全店共通価格）。', price: '月額79,200円' },
    options: ['ウェアレンタル無料', 'タオル完備', '食事指導あり'],
    userProfile: { ageRange: '20代〜40代が中心', genderRatio: '女性100%', purpose: ['ダイエット', 'ボディメイク', '姿勢改善'] },
    basicInfo: { hours: '8:00〜22:00', closed: '不定休', facilities: ['シャワールーム', 'パウダールーム'] },
  },
  {
    name: 'ビーコンセプト 新宿店',
    officialUrl: 'https://b-concept.tokyo/clublist/shinjyuku/',
    price: '2ヶ月18回 179,685円〜（税込）',
    trial: '無料カウンセリング',
    features: ['女性専用', '下半身特化', '医師×トレーナー共同開発', '託児所費用補助'],
    description: '医師とトレーナー共同開発の脚やせメソッドです。太もも痩せ・ヒップアップに特化しています。',
    access: 'JR「新宿駅」徒歩5分',
    address: '東京都新宿区西新宿7-7-28 第二山本ビル102',
    popularPlan: { name: '人気プラン', description: '医師とトレーナー共同開発の脚やせメソッドです。太もも痩せ・ヒップアップに特化しています。', price: '2ヶ月18回 179,685円〜（税込）' },
    options: ['ウェアレンタル無料', 'タオル完備', '食事指導あり'],
    userProfile: { ageRange: '20代〜40代が中心', genderRatio: '女性100%', purpose: ['ダイエット', 'ボディメイク', '姿勢改善'] },
    basicInfo: { hours: '7:00〜23:00', closed: '公式サイトでご確認ください', facilities: ['完全個室', '個別シャワー室', 'ベビーカー入店可'] },
  },
  {
    name: 'リボーンマイセルフ 新宿店',
    officialUrl: 'https://www.shapes-international.co.jp/store/shinjuku/',
    price: 'ショートコース（2ヶ月16回）220,000円（税込・入会金22,000円）',
    trial: '無料カウンセリング',
    features: ['女性専用', '女性トレーナーのみ', '個室パウダールーム'],
    description: 'トレーナーが全員女性の女性専用ジムです。公式サイトは、10年の歴史を持ち、2万7千人以上に選ばれてきたと案内しています。',
    access: 'JR「新宿駅」西口 徒歩5分',
    address: '東京都新宿区西新宿7-10-11 第二伊藤ビル2階',
    popularPlan: { name: '人気プラン', description: 'トレーナーが全員女性の女性専用ジムです。公式サイトは、10年の歴史を持ち、2万7千人以上に選ばれてきたと案内しています。', price: 'ショートコース（2ヶ月16回）220,000円（税込・入会金22,000円）' },
    options: ['ウェアレンタル無料', 'タオル完備', '食事指導あり'],
    userProfile: { ageRange: '20代〜40代が中心', genderRatio: '女性100%', purpose: ['ダイエット', 'ボディメイク', '姿勢改善'] },
    basicInfo: { hours: '平日10:00〜22:00／土日祝9:00〜19:00', closed: '公式サイトでご確認ください', facilities: ['個室のパウダールーム', 'シャワールーム', '個室のカウンセリングルーム'] },
  },
  {
    name: 'かたぎり塾 西新宿女性専門店',
    officialUrl: 'https://katagirijuku.jp/gyms/nishishinjuku',
    price: '月4回 33,000円（税込）',
    trial: '無料体験トレーニングあり',
    features: ['女性専用', '女性トレーナーのみ', 'AI食事指導', '月額制'],
    description: '西新宿の女性専門店です。トレーナーは全員女性で、AIによる食事指導が付いています。料金は月額制で、継続して通いやすい仕組みです。',
    access: '東京メトロ丸ノ内線「西新宿駅」徒歩1分',
    address: '東京都新宿区西新宿8-14-19 小林第二ビル5F',
    popularPlan: { name: '人気プラン', description: '西新宿の女性専門店です。トレーナーは全員女性で、AIによる食事指導が付いています。料金は月額制で、継続して通いやすい仕組みです。', price: '月4回 33,000円（税込）' },
    options: ['ウェアレンタル無料', 'タオル完備', '食事指導あり'],
    userProfile: { ageRange: '20代〜40代が中心', genderRatio: '女性100%', purpose: ['ダイエット', 'ボディメイク', '姿勢改善'] },
    basicInfo: { hours: '火〜木・日10:00〜22:00／金10:00〜20:00', closed: '月・土', facilities: ['ウェア・シューズ・飲み物の用意あり', '乳幼児連れ可（公式Q&A）'] },
  }
]

const faqs = [
  { question: '新宿で女性専用のパーソナルジムはどこがおすすめですか？', answer: 'OUTLINE 新宿店、UNDEUX SUPERBODY 新宿スタジオ、ビーコンセプト 新宿店が新宿で人気の女性向けパーソナルジムです。それぞれ特徴が異なるので、体験レッスンで比較するのがおすすめです。' },
  { question: '新宿のパーソナルジムの料金相場はいくらですか？', answer: '新宿エリアの女性向けパーソナルジムの2ヶ月コース（16〜18回）は179,685〜220,000円です（ビーコンセプト179,685円、OUTLINE 184,800円〜、リボーンマイセルフ220,000円）。月額制は、かたぎり塾 西新宿女性専門店が月4回33,000円、UNDEUX 新宿スタジオが月2回21,300円・月4回34,800円です（税込・各公式・2026年12月30日確認）。' },
  { question: '初心者でも大丈夫ですか？', answer: 'はい、全ジムで初心者歓迎です。パーソナルジムはマンツーマン指導なので、運動経験がなくても安心して始められます。' },
  { question: '体験レッスンは無料で受けられますか？', answer: 'ジムによって異なります。無料カウンセリングや無料体験を実施しているジムも多いので、まずはお気軽にお問い合わせください。' },
  { question: '食事指導はありますか？', answer: 'ほとんどのパーソナルジムで食事指導が含まれています。LINEでの日々のサポートが一般的です。' },
  { question: 'ウェアは必要ですか？', answer: 'ほとんどのジムでウェア・タオルの無料レンタルがあります。手ぶらで通えるジムが大半を占めます。' },
  { question: '新宿駅から近いジムはどこですか？', answer: 'UNDEUX SUPERBODY 新宿スタジオ、ビーコンセプト 新宿店が駅から近いジムです。OUTLINE 新宿店は大久保駅から徒歩4分、新宿駅からは徒歩10分です（公式サイト・2026年12月30日確認）。' },
  { question: 'リバウンドを防ぐサポートはありますか？', answer: 'OUTLINEは卒業後の「生涯サポート」（無料・コース修了後もLINEで相談可）を公式に案内しています。多くのジムでは卒業後のフォロープログラムが含まれています。' },
  { question: '子連れで通えるジムはどこですか？', answer: 'OUTLINEは公式で「お子さま連れOK」（ベビーサークルなどを準備）、ビーコンセプトはお子様連れ可で託児所費用補助、かたぎり塾 西新宿女性専門店は乳幼児連れ可（お子様用のスペースを用意）と案内しています。事前に各ジムにお問い合わせください。' },
]

export default function ShinjukuPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <main data-reveal className="pt-16 bg-white">
        <section className="bg-gradient-to-br from-ivory via-ivory to-sand py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-accent text-xs mb-2">更新日 2026年12月30日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-brand-text mb-4">
              新宿の女性専用パーソナルジム<br className="hidden md:block" />おすすめ{gyms.length}選・料金比較
            </h1>
          </div>
        </section>
        <section className="bg-white py-3 border-b border-line">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <nav className="text-sm text-brand-light"><Link href="/" className="hover:text-accent transition">ホーム</Link>{' > '}<span className="text-brand-muted">新宿</span></nav>
          </div>
        </section>
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-brand-muted leading-relaxed mb-6">本ページはG-PersonalGym編集部が作成しています。</p>
            <p className="text-brand-muted leading-relaxed mb-6">「新宿で女性専用のパーソナルジムを探している」という方のために、新宿エリアでおすすめの女性向けパーソナルジム{gyms.length}選をまとめました。</p>
            <div className="bg-ivory border-l-4 border-accent p-6 mb-8">
              <h2 className="text-lg font-bold text-brand-text mb-4">こんな人におすすめ</h2>
              <ul className="space-y-2 text-brand-muted">
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>新宿で女性専用パーソナルジムを探している</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>駅近で通いやすいジムが良い</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>料金を比較して選びたい</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>食事指導も受けたい</span></li>
              </ul>
            </div>
          </div>
        </section>
        <AreaContext slug="shinjuku" />

        <WhyWomenOnly area="新宿" />

        <PriceComparisonTable gyms={gyms} areaName="新宿" />
        <section className="py-16 bg-ivory" id="gyms">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">新宿のおすすめ女性向けパーソナルジム{gyms.length}選</h2>
            <div className="space-y-8">{gyms.map((gym, index) => (<GymCard key={index} gym={gym} index={index} />))}</div>
          </div>
        </section>
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">新宿の料金相場</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 border border-line">
                <h3 className="font-bold text-brand-text mb-3">2ヶ月集中コース</h3>
                <p className="text-3xl font-bold text-accent mb-2">179,685〜220,000円</p>
                <p className="text-sm text-brand-muted">ビーコンセプト（18回）・OUTLINE（16回・フルサポート184,800円／通常220,000円）・リボーンマイセルフ（16回）の公式料金（税込）です。入会金は掲載店の公式で0円〜55,000円です。OUTLINE 0円、ビーコンセプト0円（太ももダイエットプログラム）〜38,500円、リボーンマイセルフ22,000円（初回限定キャンペーンで0円）、かたぎり塾55,000円（体験後の当日入会で22,000円）（2026年12月30日確認）。</p>
              </div>
              <div className="bg-white rounded-xl p-6 border border-line">
                <h3 className="font-bold text-brand-text mb-3">月額制</h3>
                <p className="text-3xl font-bold text-accent mb-2">33,000〜34,800円/月</p>
                <p className="text-sm text-brand-muted">月4回の公式料金（税込）です。かたぎり塾33,000円（1回60分）、UNDEUX 34,800円（1回50分・平日9〜18時のDAY会員は30,300円）です。</p>
              </div>
            </div>
          </div>
        </section>
        <section className="py-16 bg-ivory">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">新宿で選ぶ際の注意点</h2>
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
            <p className="text-brand-muted leading-relaxed mb-4">新宿エリアの女性向けパーソナルジム{gyms.length}選をご紹介しました。</p>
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
      <RelatedAreas currentSlug="shinjuku" />
      <SiteFooter />
    </>
  )
}
