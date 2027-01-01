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
  ...pageUrlMeta('/areas/roppongi/'),
  title: '六本木の女性向けパーソナルジム2選｜女性トレーナーの有無・料金比較',
  description: '六本木の女性向けパーソナルジム2選を2026年11月15日に公式で確認。女性トレーナーはBEYONDに所属なし・eviGymは記載なし。料金はeviGym月2回20,000円、BEYOND10回券102,300円（税込・入会金0円）。',
  keywords: '女性専用パーソナルジム,六本木,おすすめ,料金,比較,ダイエット,ボディメイク',
}

const gyms = [
  {
    name: 'BEYOND 六本木店',
    officialUrl: 'https://beyond-gym.com/gym/gym-roppongi/',
    price: '回数券10回 102,300円〜（税込）／ライフプランニング16回 290,400円（税込）',
    trial: '初回限定無料体験＋無料カウンセリング',
    features: ['女性会員6〜7割を公式明記', '食事管理コースあり'],
    description: '会員の6〜7割が女性と公式に明記するボディメイクジムです（男女共用）。食事管理付きコース（ライフプランニング）があります（トレーナーは2025年11月時点で男性1名と公式に記載）。',
    access: '都営大江戸線「六本木駅」6番出口 徒歩3分',
    address: '東京都港区六本木4丁目1-25 R4ビル1F',
    popularPlan: { name: 'ライフプランニング16', description: '16回/2ヶ月・パーソナル食事管理2ヶ月付きのコースです。', price: '290,400円（税込）' },
    options: ['20回187,000円', '30回264,000円', 'ライフプランニング24回435,600円'],
    userProfile: { ageRange: '公式サイトでご確認ください', genderRatio: '男女共用（女性6〜7割と公式明記）', purpose: ['ボディメイク', 'ダイエット'] },
    basicInfo: { hours: '10:00〜22:00', closed: '年中無休', facilities: ['公式サイトでご確認ください'] },
  },
  {
    name: 'eviGym 六本木店',
    officialUrl: 'https://evigym.com/stores/roppongi/',
    price: '月2回 20,000円／月4回 38,000円（税込・入会金0円）',
    trial: '初回体験60分 0円（2027年1月31日までのキャンペーン）',
    features: ['入会金0円', '8:00から営業', '余った回数は繰り越し可'],
    description: '30代女性の仕事帰り・仕事前の利用が多いと公式に案内している店舗です（女性専用の記載はありません）。8:00から22:00まで営業し、シャワー設備はありません。',
    access: '六本木駅8番出口 徒歩4分／乃木坂駅 徒歩7分',
    address: '東京都港区赤坂9丁目6-19 A-Ninth BUILDING 1F',
    popularPlan: { name: '月4回プラン', description: '週1回ペースの定番プランです。余った回数は在籍中なら繰り越せます。', price: '月額38,000円（税込）' },
    options: ['ウェアは初回体験のみ無料レンタル（通常有料）', 'シューズ置き場', '無料ウォーターサーバー'],
    userProfile: { ageRange: '20代〜50代（公式記載）', genderRatio: '公式に女性専用の記載なし', purpose: ['ダイエット', 'ボディメイク', '姿勢改善'] },
    basicInfo: { hours: '8:00〜22:00', closed: '年中無休（年末年始を除く）', facilities: ['更衣室（ウェットシートあり）', 'シャワーなし（公式）'] },
  }
]

const faqs = [
  { question: '六本木で女性専用のパーソナルジムはどこがおすすめですか？', answer: '掲載しているBEYOND 六本木店・eviGym 六本木店は、どちらも公式に女性専用の記載はありません（BEYONDは会員の6〜7割が女性、eviGym 六本木店は会員の女性66%と公式に記載）。女性専用・女性トレーナーにこだわる場合は、銀座エリアの掲載店（UNDEUX 銀座スタジオ＝女性トレーナー在籍、リボーンマイセルフ 東京店＝女性トレーナーのみ）もご覧ください（各公式サイト・2026年11月15日確認）。' },
  { question: '六本木のパーソナルジムの料金相場はいくらですか？', answer: '掲載2店の公式料金（税込）では、eviGym 六本木店が月1回11,000円・月2回20,000円・月4回38,000円、BEYOND 六本木店が回数券10回102,300円・2ヶ月16回の食事管理付きコース290,400円です。どちらも入会金は0円です（各公式サイト・2027年1月1日確認）。' },
  { question: '初心者でも大丈夫ですか？', answer: 'はい、全ジムで初心者歓迎です。パーソナルジムはマンツーマン指導なので、運動経験がなくても安心して始められます。' },
  { question: '体験レッスンは無料で受けられますか？', answer: 'ジムによって異なります。無料カウンセリングや無料体験を実施しているジムも多いので、まずはお気軽にお問い合わせください。' },
  { question: '食事指導はありますか？', answer: 'ほとんどのパーソナルジムで食事指導が含まれています。LINEでの日々のサポートが一般的です。' },
  { question: 'ウェアは必要ですか？', answer: 'ほとんどのジムでウェア・タオルの無料レンタルがあります。手ぶらで通えるジムが大半を占めます。' },
  { question: '六本木駅から近いジムはどこですか？', answer: 'BEYOND 六本木店（六本木駅 徒歩3分）、eviGym 六本木店（六本木駅 徒歩4分）が駅から近いジムです。' },
  { question: '六本木で女性トレーナーがいるジムはありますか？', answer: 'BEYOND 六本木店は公式FAQで女性トレーナーは所属していないと案内しています（男性トレーナー1名・2025年11月20日現在の公式記載。会員の6〜7割は女性）。eviGym 六本木店の店舗ページにはトレーナーの性別の記載がありません。女性トレーナーを希望する場合は予約前に各店へご確認ください（2026年11月15日確認）。' },
]

export default function RoppongiPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <main data-reveal className="pt-16 bg-white">
        <section className="bg-gradient-to-br from-ivory via-ivory to-sand py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-accent text-xs mb-2">更新日 2027年1月1日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-brand-text mb-4">
              六本木の女性向けパーソナルジム<br className="hidden md:block" />おすすめ{gyms.length}選・料金比較
            </h1>
          </div>
        </section>
        <section className="bg-white py-3 border-b border-line">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <nav className="text-sm text-brand-light"><Link href="/" className="hover:text-accent transition">ホーム</Link>{' > '}<span className="text-brand-muted">六本木</span></nav>
          </div>
        </section>
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-brand-muted leading-relaxed mb-6">本ページはG-PersonalGym編集部が作成しています。</p>
            <p className="text-brand-muted leading-relaxed mb-6">「六本木で女性専用のパーソナルジムを探している」という方のために、六本木エリアでおすすめの女性向けパーソナルジム{gyms.length}選をまとめました。</p>
            <p className="text-brand-muted leading-relaxed mb-6">女性トレーナーを希望する方へ：掲載2店は、どちらも女性トレーナーの在籍を公式で確認できません（BEYOND 六本木店は公式FAQで「所属しておりません」、eviGym 六本木店は店舗ページにトレーナーの性別の記載なし・2026年11月15日確認）。女性トレーナーが在籍する店舗は<Link href="/areas/ginza/" className="text-accent underline">銀座エリアの掲載店</Link>（UNDEUX 銀座スタジオ・リボーンマイセルフ 東京店）をご覧ください。料金はすぐ下の早見表で比べられます。</p>
            <div className="bg-ivory border-l-4 border-accent p-6 mb-8">
              <h2 className="text-lg font-bold text-brand-text mb-4">こんな人におすすめ</h2>
              <ul className="space-y-2 text-brand-muted">
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>六本木で女性専用パーソナルジムを探している</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>駅近で通いやすいジムが良い</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>料金を比較して選びたい</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>食事指導も受けたい</span></li>
              </ul>
            </div>
          </div>
        </section>
        <AreaContext slug="roppongi" />

        <WhyWomenOnly area="六本木" />

        <PriceComparisonTable gyms={gyms} areaName="六本木" />
        <section className="py-16 bg-ivory" id="gyms">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">六本木のおすすめ女性向けパーソナルジム{gyms.length}選</h2>
            <div className="space-y-8">{gyms.map((gym, index) => (<GymCard key={index} gym={gym} index={index} />))}</div>
          </div>
        </section>
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">六本木の料金相場</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 border border-line">
                <h3 className="font-bold text-brand-text mb-3">2ヶ月集中コース</h3>
                <p className="text-3xl font-bold text-accent mb-2">290,400円</p>
                <p className="text-sm text-brand-muted">BEYOND 六本木店の16回コース（ライフプランニング16・食事管理付き）です。入会金は掲載2店とも0円です（税込・2027年1月1日確認）。当サイトが公式料金を確認した女性専用{MARKET.womenCount}社の2ヶ月コースは{yen(MARKET.womenMin)}〜{yen(MARKET.womenMax)}です（{COST_MARKET_CHECKED}確認）。内訳は<Link href="/cost/" className="text-accent underline underline-offset-2">料金相場ガイド</Link>に掲載しています。</p>
              </div>
              <div className="bg-white rounded-xl p-6 border border-line">
                <h3 className="font-bold text-brand-text mb-3">月額制</h3>
                <p className="text-3xl font-bold text-accent mb-2">月4回 38,000円</p>
                <p className="text-sm text-brand-muted">eviGym 六本木店（1回60分）の料金です。月2回は20,000円、月8回は66,000円です（税込・2027年1月1日確認）。</p>
              </div>
            </div>
          </div>
        </section>
        <section className="py-16 bg-ivory">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">六本木で選ぶ際の注意点</h2>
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
            <p className="text-brand-muted leading-relaxed mb-4">六本木エリアの女性向けパーソナルジム{gyms.length}選をご紹介しました。</p>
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
      <RelatedAreas currentSlug="roppongi" />
      <SiteFooter />
    </>
  )
}
