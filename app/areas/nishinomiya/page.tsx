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
  ...pageUrlMeta('/areas/nishinomiya/'),
  title: '西宮北口の女性向けパーソナルジムおすすめ3選｜料金比較',
  description: '西宮北口のおすすめ女性向けパーソナルジム3選を比較しています。Little・パーソナルジムBREEZE 西宮店・パーソナルジムRatの料金・体験・住所・営業時間を2026年12月14日に各公式サイトで確認して掲載しています。',
  keywords: '女性専用パーソナルジム,西宮北口,兵庫,おすすめ,料金,比較,ダイエット,ボディメイク',
}

const gyms = [
  {
    name: 'Little（リトル）～personal＆kutsurogi gym～',
    officialUrl: 'https://little-gym.com/',
    price: '月額制 30分 月2回 9,800円〜／60分 月2回 16,200円〜（税込・入会金15,000円）',
    trial: '初回体験トレーニング 3,000円（税込・入会の方は無料）。体験当日の入会で入会金15,000円→10,000円',
    features: ['女性専用', '完全個室', '1枠1名様限定', '子連れ可'],
    description: '女性専用・完全個室のジムです。1枠1名様限定で予約ごとに入れ替えるため、他のお客様と顔を合わせずに通えます。お子様連れで通え、授乳・おむつ替えができ、バウンサー・おもちゃを用意しています。',
    access: '阪急西宮北口駅 徒歩5分',
    address: '兵庫県西宮市田代町19-12 beehive西宮105号',
    options: ['月額制 30分 月4回18,800円・月8回32,800円（税込）', '月額制 60分 月4回31,200円・月8回54,000円（税込）', 'ダイエットサポートプラン（食事・栄養指導つき）月6回 69,600円（税込）'],
    userProfile: { ageRange: '公式サイトでご確認ください', genderRatio: '女性100%（女性専用）', purpose: ['ダイエット', 'ボディメイク', '産後ダイエット'] },
    basicInfo: { hours: '9:00〜21:00（最終受付20:00）', closed: '不定休', facilities: ['完全個室', 'パウダールーム', 'バウンサー・おもちゃ・フリーWi-Fi', '駐車場なし（近隣パーキング）'] },
  },
  {
    name: 'パーソナルジムBREEZE 西宮店',
    officialUrl: 'https://breeze-gyms.com/nishinomiya/',
    price: '30分通い放題（平日10:00〜17:00）月額32,780円〜（税込・初期費用10,000円）',
    trial: 'カウンセリング・体験トレーニング 無料（0円・カウンセリング含め60分）',
    features: ['女性専用', 'マンツーマン指導', '食事サポート込み', '子連れ可'],
    description: '女性専用のパーソナルジムです。30分通い放題と60分の回数制から選べ、食事サポートはプラン料金に含まれます。ウェア・タオルは無料で、赤ちゃん用のバウンサーを用意しています。',
    access: '阪急西宮北口駅 徒歩9分',
    address: '兵庫県西宮市両度町6-31 201',
    options: ['30分通い放題（店舗営業時間内）月額38,280円（税込）', '60分 回数制 月2回16,500円・月4回32,780円・月8回52,800円（税込）', '通い放題は1日1回まで'],
    userProfile: { ageRange: '公式サイトでご確認ください', genderRatio: '女性100%（女性専用）', purpose: ['ダイエット', '産後の運動再開', '姿勢改善'] },
    basicInfo: { hours: '平日 10:00〜22:00／土日祝 10:00〜19:00', closed: '木曜日', facilities: ['ウェア・タオル無料', 'バウンサー', '駐輪スペース（専用駐車場なし）'] },
  },
  {
    name: 'パーソナルジムRat 西宮北口店',
    officialUrl: 'https://ratgym.jp/shop/hyogo/nishinomiyakitaguchi/',
    price: 'シェイプアップコース8回 131,150円（税込）',
    trial: 'カウンセリング・体験無料・30日間全額返金保証あり',
    features: ['完全個室', '女性トレーナー在籍', 'ウェア・タオル・プロテイン無料', '子連れは事前相談'],
    description: '完全個室のパーソナルジムです。女性専用ではありませんが女性トレーナーが在籍し、「筋肉はつけたくないけど綺麗に見せたい」方向けの美ボディメイクコースがあります。ウェア・タオルのレンタルとプロテインは無料です。',
    access: '西宮北口駅 徒歩5分',
    address: '兵庫県西宮市田代町15-4',
    options: ['美ボディメイクコース8回131,150円（税込）', '短期ダイエット集中コース8回147,780円（税込）', '分割払い 最大24回'],
    userProfile: { ageRange: '公式サイトでご確認ください', genderRatio: '男女共用（女性トレーナー在籍）', purpose: ['ダイエット', 'ボディメイク'] },
    basicInfo: { hours: '09:00〜22:00', closed: '年中無休', facilities: ['完全個室', 'ウェア・シューズ・タオルのレンタル', 'ミネラルウォーター'] },
  },
]

const faqs = [
  { question: '西宮北口で女性専用のパーソナルジムはどこですか？', answer: '公式サイトで女性専用と確認できたのは、Little（リトル）～personal＆kutsurogi gym～、パーソナルジムBREEZE 西宮店です（2026年12月14日 公式サイトで確認）。' },
  { question: '西宮北口のパーソナルジムの料金の目安はいくらですか？', answer: '公式サイト掲載の料金では、Little（リトル）～personal＆kutsurogi gym～は月額制 30分 月2回9,800円〜、60分 月2回16,200円〜です（税込・入会金15,000円）。パーソナルジムBREEZE 西宮店は30分通い放題（平日10:00〜17:00）が月額32,780円、60分 回数制が月2回16,500円〜です（税込・初期費用10,000円）。パーソナルジムRat 西宮北口店はシェイプアップコース8回 131,150円です（税込）。キャンペーン等で変動するため、最新の料金は各公式サイトでご確認ください。' },
  { question: '体験やカウンセリングは無料で受けられますか？', answer: 'パーソナルジムBREEZE 西宮店はカウンセリング・体験トレーニングが無料（0円）です。パーソナルジムRat 西宮北口店もカウンセリング・体験が無料です。Little（リトル）～personal＆kutsurogi gym～の初回体験トレーニングは3,000円で、入会した方は無料になります（いずれも2026年12月14日 公式サイトで確認）。' },
  { question: '子連れで通えるジムはありますか？', answer: 'Little（リトル）～personal＆kutsurogi gym～はお子様連れで通え、授乳・おむつ替えができ、バウンサー・おもちゃを用意しています。パーソナルジムBREEZE 西宮店もお子様連れで利用でき、バウンサーを用意しています（お子様の年齢やベビーカーでの来店は予約時に連絡）。パーソナルジムRat 西宮北口店は原則としてお子様連れを断っており、希望する場合はメールか電話での相談を案内しています。条件は各公式サイトでご確認ください。' },
  { question: '初心者でも大丈夫ですか？', answer: 'はい。パーソナルジムはマンツーマン指導が基本のため、運動経験がなくても一人ひとりのレベルに合わせてメニューを組んでもらえます。不安な場合は体験時に運動歴を伝えてご相談ください。' },
]

export default function NishinomiyaPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <main data-reveal className="pt-16 bg-white">
        <section className="bg-gradient-to-br from-ivory via-ivory to-sand py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-accent text-xs mb-2">更新日 2026年12月14日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-brand-text mb-4">
              西宮北口の女性向けパーソナルジム<br className="hidden md:block" />おすすめ{gyms.length}選・料金比較
            </h1>
          </div>
        </section>

        <section className="bg-white py-3 border-b border-line">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <nav className="text-sm text-brand-light">
              <Link href="/" className="hover:text-accent transition">ホーム</Link>{' > '}
              <span className="text-brand-muted">西宮北口</span>
            </nav>
          </div>
        </section>

        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-brand-muted leading-relaxed mb-6">本ページはG-PersonalGym編集部が作成しています。</p>
            <p className="text-brand-muted leading-relaxed mb-6">「西宮北口で女性が通いやすいパーソナルジムを探している」「駅近で通いやすいジムが知りたい」という方のために、西宮北口エリアの女性向けパーソナルジム{gyms.length}選をまとめました。掲載情報はすべて各ジムの公式サイトで確認したものです（2026年12月14日時点）。</p>
            <div className="bg-ivory border-l-4 border-accent p-6 mb-8">
              <h2 className="text-lg font-bold text-brand-text mb-4">こんな人におすすめ</h2>
              <ul className="space-y-2 text-brand-muted">
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>西宮北口で女性向けのパーソナルジムを探している</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>駅近で通いやすいジムが良い</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>料金を比較して選びたい</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>体験を受けてから決めたい</span></li>
              </ul>
            </div>
          </div>
        </section>

        <AreaContext slug="nishinomiya" />

        <WhyWomenOnly area="西宮北口" />

        <PriceComparisonTable gyms={gyms} areaName="西宮北口" />

        <section className="py-16 bg-ivory" id="gyms">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">西宮北口のおすすめ女性向けパーソナルジム{gyms.length}選</h2>
            <div className="space-y-8">{gyms.map((gym, index) => (<GymCard key={index} gym={gym} index={index} />))}</div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">目的別の選び方</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">女性専用にこだわる</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・Little（リトル）～personal＆kutsurogi gym～</li><li className="text-brand-muted">・パーソナルジムBREEZE 西宮店</li></ul>
              </div>
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">月額制で始めやすい</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・Little（リトル）～personal＆kutsurogi gym～</li><li className="text-brand-muted">・パーソナルジムBREEZE 西宮店</li></ul>
              </div>
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">完全個室でマンツーマン</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・Little（リトル）～personal＆kutsurogi gym～</li><li className="text-brand-muted">・パーソナルジムRat 西宮北口店</li></ul>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-ivory">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-4 text-center">西宮北口の料金一覧【2026年12月・公式サイト調べ】</h2>
            <p className="text-brand-light text-xs text-center mb-8">キャンペーン等により変動します。最新の料金は必ず各公式サイトでご確認ください。</p>
            <ul className="bg-white rounded-xl p-6 md:p-8 border border-line space-y-3">
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">Little（リトル）～personal＆kutsurogi gym～</span><span className="text-brand-muted text-sm">月額制 30分 月2回 9,800円〜／60分 月2回 16,200円〜（税込・入会金15,000円）</span></li>
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">パーソナルジムBREEZE 西宮店</span><span className="text-brand-muted text-sm">30分通い放題 月額32,780円〜／60分 月2回 16,500円〜（税込・初期費用10,000円）</span></li>
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">パーソナルジムRat 西宮北口店</span><span className="text-brand-muted text-sm">シェイプアップコース・美ボディメイクコース 8回 131,150円／短期ダイエット集中コース 8回 147,780円（税込）</span></li>
            </ul>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">西宮北口で選ぶ際の注意点</h2>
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
            <p className="text-brand-muted leading-relaxed mb-4">西宮北口エリアの女性向けパーソナルジム{gyms.length}選をご紹介しました。掲載内容はすべて各ジムの公式サイトで確認した情報です（2026年12月14日時点）。</p>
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
      <RelatedAreas currentSlug="nishinomiya" />
      <SiteFooter />
    </>
  )
}
