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
  ...pageUrlMeta('/areas/kyobashi/'),
  title: '京橋（大阪）の女性向けパーソナルジムおすすめ2選｜料金比較',
  description: '京橋（大阪）のおすすめ女性向けパーソナルジム2選を比較しています。GYMS（ジムズ）・Kanin-chenの料金・体験・特徴を各公式サイトで確認のうえ掲載しています。',
  keywords: '女性専用パーソナルジム,京橋（大阪）,大阪,おすすめ,料金,比較,ダイエット,ボディメイク',
}

const gyms = [
  {
    name: 'GYMS（ジムズ）京橋店',
    officialUrl: 'https://www.p-gyms.jp/gyms/224/',
    price: '月8回（50分）25,520円＋月会費4,180円（税込・入会金0円）',
    trial: '無料カウンセリング（店舗またはオンライン・60分）／体験コース（90分・料金は公式サイトに記載なし）',
    features: ['女性専用', 'トレーニング×痩身エステ（オプション）', '手ぶらOK', '女性トレーナー指定可'],
    description: '女性専用パーソナルジムです。50分のパーソナルトレーニングに、オプションで痩身エステ（キャビテーション・EMS・ラジオ波など）を組み込めます。ウェア・シューズ・タオルの貸出は無料で、手ぶらで通えます。入会後に担当トレーナーを女性に指定することもできます。',
    access: '京阪京橋駅 徒歩1分',
    address: '〒534-0024 大阪府大阪市都島区東野田町2丁目9-23 晃進ビル 地下1階',
    options: ['料金は公式料金ページ「60日集中プログラム参加者特別プラン」の表示（1回あたり2,900円・税抜）', '食事管理サービス 月2,900円（公式に「今なら実質無料」と記載）', '痩身エステはオプション（公式サイト内で料金の表示が2通りあるため、カウンセリングでご確認ください）'],
    userProfile: { ageRange: '公式サイトでご確認ください', genderRatio: '女性100%（女性専用）', purpose: ['ダイエット', 'ボディメイク'] },
    basicInfo: { hours: '平日・土日祝 7:00〜23:00', closed: '公式サイトでご確認ください', facilities: ['ロッカールーム', 'パウダールーム', 'ウェア・シューズ・タオル無料貸出'] },
  },
  {
    name: 'Kanin-chen（カニンヒェン）',
    officialUrl: 'https://r.goope.jp/kanin-chen/',
    price: '月4回 19,800円／月8回 35,200円（各45分・税込、都度払い45分5,500円）',
    trial: '加圧トレーニング体験 2,200円（初回限り・問診等を含め90分程度・要予約）',
    features: ['女性専用', '完全予約制', '女性トレーナー', 'お子様連れOK'],
    description: '女性専用・完全予約制の加圧プライベートサロンです。女性トレーナーによるマンツーマンの加圧トレーニングで、トレーニング後はエアロバイクを30分利用できます。管理栄養士による食事指導（別途有料）があり、お子様連れでも通えます。',
    access: 'JR／京阪／地下鉄 京橋駅・地下鉄蒲生四丁目駅から徒歩7分',
    address: '大阪府大阪市城東区蒲生1丁目12-10',
    options: ['加圧トライアルコース 3回（45分）11,000円（有効期限2ヶ月）', '回数券12回 60,500円（有効期限1年）', '加圧ショートコース（20分）2,750円', '管理栄養士による栄養カウンセリング（別途有料）'],
    userProfile: { ageRange: '公式サイトでご確認ください', genderRatio: '女性100%（女性専用）', purpose: ['ダイエット', 'ボディメイク'] },
    basicInfo: { hours: '9:00〜21:00', closed: '毎週金曜日', facilities: ['駐車場なし（近隣のパーキングを利用）'] },
  },
]

const faqs = [
  { question: '京橋（大阪）で女性専用のパーソナルジムはどこですか？', answer: '公式サイトで女性専用（または女性専門）と確認できたのは、GYMS（ジムズ）京橋店、Kanin-chen（カニンヒェン）の2店です（2026年12月6日 公式確認）。' },
  { question: '京橋（大阪）のパーソナルジムの料金の目安はいくらですか？', answer: '公式サイト掲載の料金では、GYMS（ジムズ）京橋店は月8回（50分）25,520円に月会費4,180円（税込・入会金0円）、Kanin-chen（カニンヒェン）は月4回 19,800円／月8回 35,200円（各45分・税込）です。キャンペーン等で変動するため最新は各公式サイトでご確認ください。' },
  { question: '京橋（大阪）駅から近いジムはどこですか？', answer: 'GYMS（ジムズ）京橋店が京阪京橋駅から徒歩1分です。Kanin-chen（カニンヒェン）は京橋駅・地下鉄蒲生四丁目駅から徒歩7分です。' },
  { question: '体験やカウンセリングは受けられますか？', answer: 'GYMS（ジムズ）京橋店は無料カウンセリング（店舗またはオンライン・60分）と体験コース（90分）を公式の予約ページで受け付けています（体験コースの料金は公式サイトに記載がありません）。Kanin-chen（カニンヒェン）は加圧トレーニング体験が2,200円（初回限り・90分程度）です（2026年12月6日 公式確認）。' },
  { question: '子連れで通えるジムはありますか？', answer: 'Kanin-chen（カニンヒェン）が「お子様連れOK」と公式に案内しています。条件はご予約時に公式へご確認ください。' },
  { question: '初心者でも大丈夫ですか？', answer: 'はい。パーソナルジムはマンツーマン指導が基本のため、運動経験がなくても一人ひとりのレベルに合わせてメニューを組んでもらえます。不安な場合は体験時に運動歴を伝えてご相談ください。' },
]

export default function KyobashiPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <main data-reveal className="pt-16 bg-white">
        <section className="bg-gradient-to-br from-ivory via-ivory to-sand py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-accent text-xs mb-2">更新日 2026年12月06日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-brand-text mb-4">
              京橋（大阪）の女性向けパーソナルジム<br className="hidden md:block" />おすすめ{gyms.length}選・料金比較
            </h1>
          </div>
        </section>

        <section className="bg-white py-3 border-b border-line">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <nav className="text-sm text-brand-light">
              <Link href="/" className="hover:text-accent transition">ホーム</Link>{' > '}
              <span className="text-brand-muted">京橋（大阪）</span>
            </nav>
          </div>
        </section>

        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-brand-muted leading-relaxed mb-6">本ページはG-PersonalGym編集部が作成しています。</p>
            <p className="text-brand-muted leading-relaxed mb-6">「京橋（大阪）で女性が通いやすいパーソナルジムを探している」「駅近で通いやすいジムが知りたい」という方のために、京橋（大阪）エリアの女性向けパーソナルジム{gyms.length}選をまとめました。掲載情報はすべて各ジムの公式サイトで確認したものです（2026年12月6日確認）。</p>
            <div className="bg-ivory border-l-4 border-accent p-6 mb-8">
              <h2 className="text-lg font-bold text-brand-text mb-4">こんな人におすすめ</h2>
              <ul className="space-y-2 text-brand-muted">
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>京橋（大阪）で女性向けのパーソナルジムを探している</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>駅近で通いやすいジムが良い</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>料金を比較して選びたい</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>体験を受けてから決めたい</span></li>
              </ul>
            </div>
          </div>
        </section>

        <AreaContext slug="kyobashi" />

        <WhyWomenOnly area="京橋（大阪）" />

        <PriceComparisonTable gyms={gyms} areaName="京橋（大阪）" />

        <section className="py-16 bg-ivory" id="gyms">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">京橋（大阪）のおすすめ女性向けパーソナルジム{gyms.length}選</h2>
            <div className="space-y-8">{gyms.map((gym, index) => (<GymCard key={index} gym={gym} index={index} />))}</div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">目的別の選び方</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">女性専用にこだわる</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・GYMS（ジムズ）京橋店</li><li className="text-brand-muted">・Kanin-chen（カニンヒェン）</li></ul>
              </div>
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">月額制で始めやすい</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・GYMS（ジムズ）京橋店</li><li className="text-brand-muted">・Kanin-chen（カニンヒェン）</li></ul>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-ivory">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-4 text-center">京橋（大阪）の料金一覧【2026年12月6日・公式サイト調べ】</h2>
            <p className="text-brand-light text-xs text-center mb-8">キャンペーン等により変動します。最新の料金は必ず各公式サイトでご確認ください。</p>
            <ul className="bg-white rounded-xl p-6 md:p-8 border border-line space-y-3">
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">GYMS（ジムズ）京橋店</span><span className="text-brand-muted text-sm">月8回（50分）25,520円＋月会費4,180円（税込・入会金0円）</span></li>
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">Kanin-chen（カニンヒェン）</span><span className="text-brand-muted text-sm">月4回 19,800円／月8回 35,200円（各45分・税込、都度払い45分5,500円）</span></li>
            </ul>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">京橋（大阪）で選ぶ際の注意点</h2>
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
            <p className="text-brand-muted leading-relaxed mb-4">京橋（大阪）エリアの女性向けパーソナルジム{gyms.length}選をご紹介しました。掲載内容はすべて各ジムの公式サイトで確認した情報です（2026年12月6日確認）。</p>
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
      <RelatedAreas currentSlug="kyobashi" />
      <SiteFooter />
    </>
  )
}
