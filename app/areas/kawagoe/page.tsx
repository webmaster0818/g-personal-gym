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
  ...pageUrlMeta('/areas/kawagoe/'),
  title: '川越の女性向けパーソナルジムおすすめ2選｜料金比較',
  description: '川越の女性専用パーソナルジム2選を比較しています。Rprecious 川越クレアモール店・luana fitness の料金・体験・住所・営業時間を2026年12月27日に各公式サイトで確認して掲載しています。',
  keywords: '女性専用パーソナルジム,川越,埼玉,おすすめ,料金,比較,ダイエット,ボディメイク',
}

const gyms = [
  {
    name: 'Rprecious（リプレシャス）川越クレアモール店',
    officialUrl: 'https://rprecious.com/kawagoe/',
    price: 'ダイエットコース 16回（2か月）174,240円／ボディメイクコース 24回（3か月）251,240円（1回50分）',
    trial: '無料カウンセリング60分／体験トレーニング付き 5,000円（約2時間・当日入会で無料）',
    features: ['女性専用', '完全個室', '専属トレーナー制', '毎日LINE食事管理', '子連れOK'],
    description: '女性専用・完全個室のパーソナルジムです。トレーナーは専属制で、毎日の食事はLINEで報告します。16回・24回のコースには、卒業後3か月間のリバウンドサポート（月1回のトレーニングを2か月間、メールサポートを1か月間）が無料で付きます。お子様と一緒に来店できます。体験付きの料金は、公式ページの料金欄では5,000円、申込フォームでは5,500円と表記が分かれているため、申込時にご確認ください。',
    access: '本川越駅 徒歩3分／川越駅 徒歩8分',
    address: '埼玉県川越市新富町2-2-5 マルフジビル3F',
    popularPlan: { name: 'ダイエットコース', description: '1回50分・全16回（2か月）のパーソナルトレーニングと食事指導のコースです。', price: '16回 174,240円（公式ページに税込・税抜の記載なし）' },
    options: ['クイックコース 8回（1か月）87,120円＋入会金22,000円', '入会キャンペーン 入会金39,800円→0円（期限の記載なし）', 'ウェア・タオルレンタル 1回500円／月3,000円', '支払いは銀行振込・クレジットカード（VISA・Master、分割可）・ローン分割'],
    userProfile: { ageRange: '公式サイトでご確認ください', genderRatio: '女性100%（女性専用）', purpose: ['ダイエット', 'ボディメイク'] },
    basicInfo: { hours: '9:00〜23:00', closed: '公式サイトでご確認ください', facilities: ['完全個室', 'ウェア・タオルレンタル（有料）'] },
  },
  {
    name: 'luana fitness（ルアナフィットネス）',
    officialUrl: 'https://luana-fitness.com/',
    price: '2ヶ月コース16回 191,400円／3ヶ月コース24回 251,900円（税込・1回50分・入会金33,000円）',
    trial: '無料体験トレーニング（新規限定・当日入会で入会金33,000円が無料）',
    features: ['女性専用', '女性トレーナーのみ', 'LINE食事管理', '回数券あり'],
    description: 'トレーナーも女性のみのパーソナルジムです。2ヶ月以上のコースには、LINEでの食事管理とタオルの無料貸し出しが付きます（回数券は食事指導の対象外）。住所は公式の店舗ページの記載です。2023年3月のお知らせでは「川越駅東口から徒歩4分の場所に移転」と案内しており、店舗ページと食い違うため、来店前に場所をご確認ください。',
    access: '本川越駅 徒歩5分／川越市駅 徒歩10分／川越駅 徒歩15分',
    address: '埼玉県川越市新富町1-9-3 リジエールエフビル3F 2号室（公式の店舗ページの記載）',
    popularPlan: { name: '2ヶ月コース', description: '1回50分・全16回のコースです。LINEでの食事管理とタオルの無料貸し出しが付きます。', price: '16回 191,400円（税込）' },
    options: ['回数券 1回11,000円・4回43,120円・8回84,000円（税込）', '4ヶ月コース32回 313,500円・6ヶ月コース48回 431,200円（税込）', '学生コース6回 39,800円・60歳以上コース16回 170,720円（税込）', '分割払い可（手数料は公式サイト内で「2〜12回は無料」と「分割回数に応じて利息が発生」の両方の記載あり）', '問い合わせフォームの体験の選択肢は「無料カウンセリング＋体験トレーニング（6,600円）」の表記'],
    userProfile: { ageRange: '公式サイトでご確認ください', genderRatio: '女性100%（女性専用）', purpose: ['ダイエット', 'ボディメイク'] },
    basicInfo: { hours: '9:00〜23:00', closed: '公式サイトでご確認ください', facilities: ['タオル無料貸し出し（コース利用時）'] },
  },
]

const faqs = [
  { question: '川越で女性専用のパーソナルジムはどこですか？', answer: '公式サイトで女性専用と確認できたのは、Rprecious（リプレシャス）川越クレアモール店、luana fitness（ルアナフィットネス）の2店です（2026年12月27日確認）。luana fitness はトレーナーも女性のみです。' },
  { question: '川越のパーソナルジムの料金の目安はいくらですか？', answer: '1回50分・16回（2か月）のコースは、Rprecious 川越クレアモール店が174,240円、luana fitness が191,400円（税込）です。24回（3か月）は、Rprecious が251,240円、luana fitness が251,900円（税込）です。入会金は、Rprecious がキャンペーンで39,800円から0円（8回のクイックコースは22,000円）、luana fitness が33,000円（体験当日の入会で無料）です。Rprecious の公式ページには税込・税抜の記載がありません（2026年12月27日 各公式サイトで確認）。' },
  { question: '川越駅や本川越駅から近いジムはどこですか？', answer: 'Rprecious 川越クレアモール店は、本川越駅から徒歩3分、川越駅から徒歩8分です。luana fitness は、公式の店舗ページでは本川越駅から徒歩5分・川越駅から徒歩15分ですが、2023年3月のお知らせでは川越駅東口から徒歩4分の場所への移転を案内しています。来店前に公式サイトの問い合わせ先でご確認ください。' },
  { question: '体験やカウンセリングは無料で受けられますか？', answer: 'Rprecious 川越クレアモール店は、カウンセリング（約60分）が無料で、体験トレーニング付き（約2時間）は5,000円、当日入会で無料です。申込フォームでは5,500円と表記しています。luana fitness は、トップページで新規の方に限り無料体験トレーニングを案内していますが、問い合わせフォームには「体験トレーニング（6,600円）」の選択肢があるため、申込時に料金をご確認ください（2026年12月27日 各公式サイトで確認）。' },
  { question: '子連れで通えるジムはありますか？', answer: 'Rprecious 川越クレアモール店は、お子様と一緒に来店でき、トレーニング中もお子様が目に届く範囲にいられると案内しています。luana fitness の公式サイトには、子連れでの来店についての記載がありません（2026年12月27日確認）。' },
  { question: '営業時間は何時までですか？', answer: 'Rprecious 川越クレアモール店、luana fitness とも、公式サイトの営業時間は9:00〜23:00です。定休日の記載はありません（2026年12月27日確認）。' },
  { question: '初心者でも大丈夫ですか？', answer: 'はい。Rprecious は、入会者の7割がほとんど運動経験のない方だと案内しています。luana fitness も、一人ひとりに合わせたトレーニングを提供すると案内しています。不安な場合は、体験時に運動歴を伝えてご相談ください。' },
]

export default function KawagoePage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <main data-reveal className="pt-16 bg-white">
        <section className="bg-gradient-to-br from-ivory via-ivory to-sand py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-accent text-xs mb-2">更新日 2026年12月27日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-brand-text mb-4">
              川越の女性向けパーソナルジム<br className="hidden md:block" />おすすめ{gyms.length}選・料金比較
            </h1>
          </div>
        </section>

        <section className="bg-white py-3 border-b border-line">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <nav className="text-sm text-brand-light">
              <Link href="/" className="hover:text-accent transition">ホーム</Link>{' > '}
              <span className="text-brand-muted">川越</span>
            </nav>
          </div>
        </section>

        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-brand-muted leading-relaxed mb-6">本ページはG-PersonalGym編集部が作成しています。</p>
            <p className="text-brand-muted leading-relaxed mb-6">「川越で女性が通いやすいパーソナルジムを探している」「駅近で通いやすいジムが知りたい」という方のために、川越エリアの女性向けパーソナルジム{gyms.length}選をまとめました。掲載情報はすべて各ジムの公式サイトで確認したものです（2026年12月27日時点）。</p>
            <div className="bg-ivory border-l-4 border-accent p-6 mb-8">
              <h2 className="text-lg font-bold text-brand-text mb-4">こんな人におすすめ</h2>
              <ul className="space-y-2 text-brand-muted">
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>川越で女性向けのパーソナルジムを探している</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>駅近で通いやすいジムが良い</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>料金を比較して選びたい</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>体験を受けてから決めたい</span></li>
              </ul>
            </div>
          </div>
        </section>

        <AreaContext slug="kawagoe" />

        <WhyWomenOnly area="川越" />

        <PriceComparisonTable gyms={gyms} areaName="川越" />

        <section className="py-16 bg-ivory" id="gyms">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">川越のおすすめ女性向けパーソナルジム{gyms.length}選</h2>
            <div className="space-y-8">{gyms.map((gym, index) => (<GymCard key={index} gym={gym} index={index} />))}</div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">目的別の選び方</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">女性専用にこだわる</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・Rprecious（リプレシャス）川越クレアモール店</li><li className="text-brand-muted">・luana fitness（ルアナフィットネス）</li></ul>
              </div>
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">回数券で始めやすい</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・luana fitness（ルアナフィットネス）</li></ul>
              </div>
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">完全個室でマンツーマン</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・Rprecious（リプレシャス）川越クレアモール店</li></ul>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-ivory">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-4 text-center">川越の料金一覧【2026年12月・公式サイト調べ】</h2>
            <p className="text-brand-light text-xs text-center mb-8">キャンペーン等により変動します。最新の料金は必ず各公式サイトでご確認ください。</p>
            <ul className="bg-white rounded-xl p-6 md:p-8 border border-line space-y-3">
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">Rprecious（リプレシャス）川越クレアモール店</span><span className="text-brand-muted text-sm">ダイエットコース 16回（2か月）174,240円／ボディメイクコース 24回（3か月）251,240円（1回50分）</span></li>
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">luana fitness（ルアナフィットネス）</span><span className="text-brand-muted text-sm">2ヶ月コース16回 191,400円／3ヶ月コース24回 251,900円（税込・1回50分・入会金33,000円）</span></li>
            </ul>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">川越で選ぶ際の注意点</h2>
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
            <p className="text-brand-muted leading-relaxed mb-4">川越エリアの女性向けパーソナルジム{gyms.length}選をご紹介しました。掲載内容はすべて各ジムの公式サイトで確認した情報です（2026年12月27日時点）。</p>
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
      <RelatedAreas currentSlug="kawagoe" />
      <SiteFooter />
    </>
  )
}
