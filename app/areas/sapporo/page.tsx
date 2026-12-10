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
  ...pageUrlMeta('/areas/sapporo/'),
  title: '札幌の女性専用パーソナルジムおすすめ3選｜料金比較',
  description: '札幌の女性向けパーソナルジム3選を公式料金で比較。女性専用のビーコンセプト札幌大通は2ヶ月総額179,685円（トライアル4回44,000円）、BEYOND札幌西11丁目店は回数券10回102,300円、NANAは分割月々6,700円〜。入会金・体験・アクセスも掲載（2026年11月確認）。',
  keywords: '女性専用パーソナルジム,札幌,おすすめ,料金,比較,ダイエット,ボディメイク',
}

const gyms = [
  {
    name: 'ビーコンセプト 札幌大通店',
    officialUrl: 'https://b-concept.tokyo/clublist/sapporo-odori/',
    price: '2ヶ月18回 179,685円〜（税込）',
    trial: '無料カウンセリング',
    features: ['女性専用', '下半身特化', '完全個室', '医師監修'],
    description: '札幌エリアの下半身痩せ特化女性専用パーソナルジムです。',
    access: '地下鉄「大通駅」徒歩5分',
    address: '北海道札幌市中央区南3条西6-3-3 ジャラン狸小路302',
    popularPlan: { name: '人気プラン', description: '札幌エリアの下半身痩せ特化女性専用パーソナルジムです。', price: '2ヶ月18回 179,685円〜（税込）' },
    options: ['ウェアレンタル無料', 'タオル完備', '食事指導あり'],
    userProfile: { ageRange: '20代〜40代が中心', genderRatio: '女性100%', purpose: ['ダイエット', 'ボディメイク', '姿勢改善'] },
    basicInfo: { hours: '7:00〜23:00', closed: '公式サイトでご確認ください', facilities: ['完全個室', 'シャワー', 'ロッカー'] },
  },
  {
    name: 'BEYOND 札幌西11丁目店',
    officialUrl: 'https://beyond-gym.com/gym/gym-sapporo-nishi-11chome/',
    price: '回数券10回 102,300円〜（税込）／ライフプランニング16回 290,400円（税込）',
    trial: '初回限定無料体験＋無料カウンセリング',
    features: ['女性会員6〜7割を公式明記', '食事管理コースあり'],
    description: '会員の6〜7割が女性と公式に明記するボディメイクジムです（男女共用）。食事管理付きコース（ライフプランニング）があります（トレーナーは2025年11月時点で男性2名と公式に記載）。',
    access: '地下鉄東西線「西11丁目駅」徒歩5分',
    address: '札幌市中央区南2条西10丁目7-1 BUDDYビル2F',
    popularPlan: { name: 'ライフプランニング16', description: '16回/2ヶ月・パーソナル食事管理2ヶ月付きのコースです。', price: '290,400円（税込）' },
    options: ['20回187,000円', '30回264,000円', 'ライフプランニング24回435,600円'],
    userProfile: { ageRange: '公式サイトでご確認ください', genderRatio: '男女共用（女性6〜7割と公式明記）', purpose: ['ボディメイク', 'ダイエット'] },
    basicInfo: { hours: '10:00〜22:00', closed: '年中無休', facilities: ['シャワールーム', 'ロッカースペース', 'レンタルウェア・シューズ'] },
  },
  {
    name: '骨格調整パーソナルジムNANA 札幌店',
    officialUrl: 'https://nana-gym.com/',
    price: '料金は公式サイトでご確認ください（分割払い 月々6,700円〜）',
    trial: '無料体験（骨格調整×トレーニング80分・カウンセリング含む）',
    features: ['女性専用', '骨格から整える', '卒業を目指す'],
    description: '骨格から整え理想のボディラインへ導く女性専用ジムです。通い続けなくても維持できる、卒業を見据えた体づくりを掲げています。',
    access: '公式サイトでご確認ください',
    address: '北海道札幌市中央区南2条西1丁目5-6 第一広和ビル2F',
    popularPlan: { name: '初回体験', description: '骨格調整とトレーニングを組み合わせた80分の初回体験（カウンセリング含む）です。', price: '無料' },
    options: ['ウェア・シューズ無料レンタル', '食事サポートあり', '分割払い 月々6,700円〜'],
    userProfile: { ageRange: '30〜50代が多い（公式記載）', genderRatio: '女性100%', purpose: ['ダイエット', 'ボディメイク', '姿勢改善'] },
    basicInfo: { hours: '平日11:00〜21:00／土日祝11:00〜20:00', closed: '火曜日', facilities: ['公式サイトでご確認ください'] },
  }
]

const faqs = [
  { question: '札幌で女性専用のパーソナルジムはどこがおすすめですか？', answer: '本ページでは、女性専用のビーコンセプト 札幌大通店と骨格調整パーソナルジムNANA 札幌店、会員の6〜7割が女性と公式に明記するBEYOND 札幌西11丁目店（男女共用）の3店を掲載しています。それぞれ特徴が異なるので、体験レッスンで比較するのがおすすめです。なお、リボーンマイセルフ 札幌店は公式の店舗一覧（2026年11月21日確認・24店）に無いため掲載していません。' },
  { question: '札幌のパーソナルジムの料金相場はいくらですか？', answer: '掲載3店の公式料金（2026年11月24日確認・税込）では、2ヶ月の短期コースはビーコンセプト 札幌大通店が総額179,685円、食事管理付きのBEYOND 札幌西11丁目店 ライフプランニング16回が290,400円です。回数券ならBEYONDの10回102,300円（1回10,230円）から、月額制はBEYONDのコース終了後のマンスリープランが月2回17,600円〜月8回69,300円です。NANA 札幌店はコース料金を公開していません。' },
  { question: '初心者でも大丈夫ですか？', answer: 'はい、全ジムで初心者歓迎です。パーソナルジムはマンツーマン指導なので、運動経験がなくても安心して始められます。' },
  { question: '体験レッスンは無料で受けられますか？', answer: '掲載3店の公式の案内（2026年11月24日確認）では、BEYOND 札幌西11丁目店はカウンセリング・体験トレーニングとも初回限定無料、NANA 札幌店は公式サイトからの初回カウンセリング・体験（80分）が0円です。ビーコンセプト 札幌大通店は無料カウンセリングと体験トレーニングを案内していますが、店舗ページに体験トレーニングの料金の記載はありません。' },
  { question: '女性トレーナーを指名できますか？', answer: 'BEYOND 札幌西11丁目店は、公式FAQで女性のパーソナルトレーナーは所属していないと明記しています（在籍は男性2名・2025年11月12日現在と公式に記載）。ビーコンセプト 札幌大通店とNANA 札幌店は、店舗のトレーナーの性別や指名の可否を公式サイトに記載していません（2026年11月24日確認）。女性トレーナーを希望する場合は、カウンセリングの予約時に各店へご確認ください。' },
  { question: '車で通えるジムはありますか？', answer: 'BEYOND 札幌西11丁目店は公式の設備情報に「提携駐車場あり」「無料駐輪場あり」と記載しています。ビーコンセプト 札幌大通店とNANA 札幌店の公式サイトには駐車場の記載がありません（2026年11月24日確認）。' },
  { question: 'どのくらいで効果が出ますか？', answer: '個人差はありますが、2ヶ月（16回）で平均5〜8kgの減量効果が期待できます。見た目の変化は、1ヶ月目から感じ始める方が多い傾向にあります。' },
  { question: '食事指導はありますか？', answer: 'ほとんどのパーソナルジムで食事指導が含まれています。LINEでの日々のサポートが一般的です。' },
  { question: 'ウェアは必要ですか？', answer: 'ほとんどのジムでウェア・タオルの無料レンタルがあります。手ぶらで通えるジムが大半を占めます。' },
  { question: '札幌駅から近いジムはどこですか？', answer: '本ページの掲載ジムでは、ビーコンセプト 札幌大通店（大通駅 徒歩5分）が大通駅から近いジムです。BEYOND 札幌西11丁目店は西11丁目駅から徒歩5分です。' },
  { question: 'リバウンドを防ぐサポートはありますか？', answer: 'ビーコンセプト 札幌大通店は、卒業後に毎月1回のセッションを半年間（計6回）続けるアフターフォロープランを用意しています。BEYOND 札幌西11丁目店は、回数券・ライフプランニング終了後に月額制のマンスリープランで継続できます。その他のジムは公式サイトでご確認ください。' },
  { question: '子連れで通えるジムはどこですか？', answer: 'ビーコンセプト 札幌大通店は完全個室のため、お子様連れで通えます（ベビーカーごと入店可）。託児所は併設されていませんが、近くの託児施設を利用した場合は1回1,000円を上限に託児所費用を補助しています。その他のジムは事前に各ジムにお問い合わせください。' },
]

export default function SapporoPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <main data-reveal className="pt-16 bg-white">
        <section className="bg-gradient-to-br from-ivory via-ivory to-sand py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-accent text-xs mb-2">更新日 2026年11月24日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-brand-text mb-4">
              札幌の女性専用パーソナルジム<br className="hidden md:block" />おすすめ{gyms.length}選・料金比較
            </h1>
          </div>
        </section>
        <section className="bg-white py-3 border-b border-line">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <nav className="text-sm text-brand-light"><Link href="/" className="hover:text-accent transition">ホーム</Link>{' > '}<span className="text-brand-muted">札幌</span></nav>
          </div>
        </section>
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-brand-muted leading-relaxed mb-6">本ページはG-PersonalGym編集部が作成しています。</p>
            <p className="text-brand-muted leading-relaxed mb-6">「札幌で女性専用のパーソナルジムを探している」という方のために、札幌エリアでおすすめの女性向けパーソナルジム{gyms.length}選をまとめました。</p>
            <p className="text-brand-muted leading-relaxed mb-6">掲載3店のうち女性専用はビーコンセプト 札幌大通店（大通駅 徒歩5分）と骨格調整パーソナルジムNANA 札幌店（中央区南2条西1丁目）の2店です。女性トレーナーについては、BEYOND 札幌西11丁目店（男女共用・会員の6〜7割が女性）は公式FAQで女性トレーナーは所属していないと明記しており、ビーコンセプトとNANAは店舗のトレーナーの性別を公式に記載していません。料金はビーコンセプトの2ヶ月コースが総額179,685円（入会金無料）、お試しのトライアル4回が44,000円、BEYONDは回数券10回102,300円（入会金0円・西11丁目駅 徒歩5分）、NANAはコース料金非公開（分割 月々6,700円〜）です。体験はBEYONDが初回限定無料、NANAが公式サイトからの申し込みで0円、ビーコンセプトは無料カウンセリングを案内しています（税込・各公式サイト・2026年11月24日確認）。料金・入会金・最寄り駅はすぐ下の早見表で比べられます。</p>
            <div className="bg-ivory border-l-4 border-accent p-6 mb-8">
              <h2 className="text-lg font-bold text-brand-text mb-4">こんな人におすすめ</h2>
              <ul className="space-y-2 text-brand-muted">
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>札幌で女性専用パーソナルジムを探している</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>駅近で通いやすいジムが良い</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>料金を比較して選びたい</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>食事指導も受けたい</span></li>
              </ul>
            </div>
          </div>
        </section>
        <AreaContext slug="sapporo" />

        <WhyWomenOnly area="札幌" />

        <PriceComparisonTable gyms={gyms} areaName="札幌" />
        <section className="py-16 bg-ivory" id="gyms">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">札幌のおすすめ女性向けパーソナルジム{gyms.length}選</h2>
            <div className="space-y-8">{gyms.map((gym, index) => (<GymCard key={index} gym={gym} index={index} />))}</div>
          </div>
        </section>
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">札幌の料金相場</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 border border-line">
                <h3 className="font-bold text-brand-text mb-3">2ヶ月集中コース</h3>
                <p className="text-3xl font-bold text-accent mb-2">179,685円〜290,400円</p>
                <p className="text-sm text-brand-muted">掲載店の公式の2ヶ月コースは、ビーコンセプトの太ももダイエットプログラム総額179,685円から、BEYONDの食事管理付きライフプランニング16回290,400円まで（税込・2026年11月24日確認）。入会金は掲載店の公式で0円〜38,500円です。BEYOND 0円（全コース）、ビーコンセプト0円（太ももダイエットプログラム）〜38,500円（トライアルプラン・カウンセリング当日入会で0円）。NANAは公式で入会金を確認できていません（2026年11月17日確認）。</p>
              </div>
              <div className="bg-white rounded-xl p-6 border border-line">
                <h3 className="font-bold text-brand-text mb-3">月額制</h3>
                <p className="text-3xl font-bold text-accent mb-2">17,600円〜69,300円/月</p>
                <p className="text-sm text-brand-muted">BEYOND 札幌西11丁目店のマンスリープラン（回数券・ライフプランニング終了後の継続コース）は月2回17,600円・月4回35,200円・月8回69,300円です（税込・2026年11月24日確認）。ビーコンセプトとNANAの公式サイトには月額制の料金の記載がありません。</p>
              </div>
            </div>
          </div>
        </section>
        <section className="py-16 bg-ivory">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">札幌で選ぶ際の注意点</h2>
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
            <p className="text-brand-muted leading-relaxed mb-4">札幌エリアの女性向けパーソナルジム{gyms.length}選をご紹介しました。</p>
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
      <RelatedAreas currentSlug="sapporo" />
      <SiteFooter />
    </>
  )
}
