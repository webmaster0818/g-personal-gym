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
  ...pageUrlMeta('/areas/matsudo/'),
  title: '松戸の女性向けパーソナルジムおすすめ2選｜料金比較',
  description: '松戸の女性専用パーソナルジム2選を比較しています。KIKKAパーソナルジムとこつこつカメさん。の料金・体験・住所・営業時間・お子様連れの可否を、2026年12月29日に確認して掲載しています。',
  keywords: '女性専用パーソナルジム,松戸,千葉,おすすめ,料金,比較,ダイエット,ボディメイク',
}

// 2026-12-29 照合。KIKKA は公式サイト（kikka-gym.com）が証明書エラー・404 で開けないため、店舗が掲載しているホットペッパービューティーで確認。
// こつこつカメさん。は kamesan.jp の /course/price/（料金表は画像・2026年7月改訂）・/campaign/start0/・/qa/・/about-children/・/studio_info/・/course/reserved/ で確認
const gyms = [
  {
    name: 'KIKKAパーソナルジム',
    officialUrl: 'https://beauty.hotpepper.jp/kr/slnH000539627/',
    price: '都度払い 40分 6,200円／60分 8,300円／90分 11,500円、60分5回 38,000円（税込）',
    trial: 'カウンセリング60分 2,800円／体験付き 3,800円（ネット予約のメニュー・税込）',
    features: ['女性専用', '女性トレーナー', '完全個室', '痩身マシン・カッピング', '手ぶらOK'],
    description: '女性専用・完全予約制のプライベートジムです。女性トレーナー1名が担当し、1回の時間の中でトレーニングと、痩身マシンやカッピングによるボディケアを組み合わせられます。ウェア・タオル・靴・水・プロテインは無料です。公式サイトは2026年12月29日時点で表示できなかったため、店舗が掲載しているホットペッパービューティーの内容で確認しました。',
    access: 'JR松戸駅西口 徒歩4分',
    address: '千葉県松戸市本町25-4 第二石井ビル403',
    popularPlan: { name: '60分5回', price: '38,000円（税込）', description: 'カウンセリングを受けた方が対象の5回分のクーポンです（通常41,500円）。食事管理サポート（6,000円分）が無料で付きます。' },
    options: ['40分5回 28,000円（通常31,000円）', '90分5回 48,000円（通常57,500円）', '食生活改善管理（1か月）6,000円', '定額コースあり（35日間で5回・料金の記載なし）'],
    userProfile: { ageRange: '記載なし', genderRatio: '女性100%（女性専用）', purpose: ['ダイエット', 'ボディメイク'] },
    basicInfo: { hours: '平日 11:00〜22:00（最終受付20:00）／土日祝 9:00〜18:00（最終受付16:00）', closed: '不定休（毎月3〜5日ほど休業期間あり）', facilities: ['完全個室', 'ウェア・タオル・靴 無料', '駐車場なし'] },
  },
  {
    name: 'こつこつカメさん。',
    officialUrl: 'https://kamesan.jp/',
    price: '月謝4回 37,400円／月謝8回 69,520円／1回ごと 11,550円（税込・60分）',
    trial: '初回体験 3,850円（税込・60〜90分）',
    features: ['女性専用', '完全個室', '加圧トレーニング', 'お子様と同室で受講可'],
    description: '女性専用・完全個室のスタジオで、加圧トレーニングとパーソナルトレーニングを受けられます。加圧トレーニングはKAATSU JAPANの認定施設です。お子様は1名まで同室で受講でき、託児サービスはありません。対象は18歳以上の女性で、妊娠中の方は利用できません。',
    access: '松戸駅西口 徒歩2分',
    address: '千葉県松戸市本町15-6 グランシャリオ松戸5階',
    popularPlan: { name: '月謝4回', price: '37,400円（税込）', description: '60分のトレーニングを月4回受けるコースです。通う曜日と時間を決めて、その月の予約を確保します。1回分は翌月末まで振替できます。' },
    options: ['4回チケット 41,800円（2ヶ月有効）', '8回チケット 79,200円（3ヶ月有効）', '入会金 11,000円・事務手数料 3,300円（体験当日に月謝かチケットで入会すると0円）'],
    userProfile: { ageRange: '主に20代〜60代（公式）', genderRatio: '女性専用（家族などの紹介は男性も相談可）', purpose: ['ダイエット', '産後ダイエット', 'ボディメイク'] },
    basicInfo: { hours: '9:00〜20:00（体験のWEB予約枠・月火金土日）', closed: '公式に記載なし', facilities: ['完全個室', '更衣スペース', 'シャワーなし', '駐車場なし'] },
  },
]

const faqs = [
  { question: '松戸で女性専用のパーソナルジムはどこですか？', answer: 'KIKKAパーソナルジムとこつこつカメさん。は、どちらも女性専用です（2026年12月29日確認）。こつこつカメさん。は、ご夫婦やご家族などの紹介であれば男性も受けられる場合があると案内しています。' },
  { question: '松戸駅から近いジムはどこですか？', answer: 'こつこつカメさん。が松戸駅西口から徒歩2分、KIKKAパーソナルジムが西口から徒歩4分です。' },
  { question: '料金はいくらですか？', answer: '60分1回の料金は、KIKKAパーソナルジムが8,300円、こつこつカメさん。が11,550円です。続けて通う場合は、KIKKAパーソナルジムの60分5回が38,000円、こつこつカメさん。の月謝4回が37,400円です（いずれも税込・2026年12月29日確認）。' },
  { question: '体験やカウンセリングは無料で受けられますか？', answer: '2店とも有料です。KIKKAパーソナルジムはカウンセリング60分が2,800円、カウンセリングと30分の体験が3,800円です。こつこつカメさん。の初回体験は3,850円で、体験当日に月謝かチケットで入会すると、入会金11,000円と事務手数料3,300円が0円になります（いずれも税込）。' },
  { question: '子連れで通えるジムはありますか？', answer: 'こつこつカメさん。は、お子様と同室でトレーニングを受けられます。連れて行けるお子様は1名までで、2名以上の場合は事前の相談が必要です。託児サービスはありません。' },
  { question: 'シャワーはありますか？', answer: 'こつこつカメさん。の公式サイトでは、シャワーは使えないため、汗拭きタオルと着替えを持参するよう案内しています。KIKKAパーソナルジムの掲載情報には、シャワーの記載がありません。' },
  { question: '初心者でも大丈夫ですか？', answer: 'はい。こつこつカメさん。は運動が苦手な方や初心者を歓迎すると案内しています。KIKKAパーソナルジムも、専門用語を使わず筋トレ初心者にも分かりやすく指導すると案内しています。' },
]

export default function MatsudoPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <main data-reveal className="pt-16 bg-white">
        <section className="bg-gradient-to-br from-ivory via-ivory to-sand py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-accent text-xs mb-2">更新日 2026年12月29日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-brand-text mb-4">
              松戸の女性向けパーソナルジム<br className="hidden md:block" />おすすめ{gyms.length}選・料金比較
            </h1>
          </div>
        </section>

        <section className="bg-white py-3 border-b border-line">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <nav className="text-sm text-brand-light">
              <Link href="/" className="hover:text-accent transition">ホーム</Link>{' > '}
              <span className="text-brand-muted">松戸</span>
            </nav>
          </div>
        </section>

        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-brand-muted leading-relaxed mb-6">本ページはG-PersonalGym編集部が作成しています。</p>
            <p className="text-brand-muted leading-relaxed mb-6">「松戸で女性が通いやすいパーソナルジムを探している」「駅近で通いやすいジムが知りたい」という方のために、松戸エリアの女性向けパーソナルジム{gyms.length}選をまとめました。掲載情報は2026年12月29日に確認しました。こつこつカメさん。は公式サイト、KIKKAパーソナルジムは公式サイトが表示できなかったため、店舗が掲載しているホットペッパービューティーで確認しています。</p>
            <div className="bg-ivory border-l-4 border-accent p-6 mb-8">
              <h2 className="text-lg font-bold text-brand-text mb-4">こんな人におすすめ</h2>
              <ul className="space-y-2 text-brand-muted">
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>松戸で女性向けのパーソナルジムを探している</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>駅近で通いやすいジムが良い</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>料金を比較して選びたい</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>体験を受けてから決めたい</span></li>
              </ul>
            </div>
          </div>
        </section>

        <AreaContext slug="matsudo" />

        <WhyWomenOnly area="松戸" />

        <PriceComparisonTable gyms={gyms} areaName="松戸" />

        <section className="py-16 bg-ivory" id="gyms">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">松戸のおすすめ女性向けパーソナルジム{gyms.length}選</h2>
            <div className="space-y-8">{gyms.map((gym, index) => (<GymCard key={index} gym={gym} index={index} />))}</div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">目的別の選び方</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">女性専用にこだわる</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・KIKKAパーソナルジム</li><li className="text-brand-muted">・こつこつカメさん。</li></ul>
              </div>
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">お子様と一緒に通う</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・こつこつカメさん。（お子様1名まで同室）</li></ul>
              </div>
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">完全個室でマンツーマン</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・KIKKAパーソナルジム</li><li className="text-brand-muted">・こつこつカメさん。</li></ul>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-ivory">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-4 text-center">松戸の料金一覧【2026年12月29日確認】</h2>
            <p className="text-brand-light text-xs text-center mb-8">キャンペーン等により変動します。最新の料金は必ず各店舗の案内でご確認ください。</p>
            <ul className="bg-white rounded-xl p-6 md:p-8 border border-line space-y-3">
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">KIKKAパーソナルジム</span><span className="text-brand-muted text-sm">都度払い 40分 6,200円／60分 8,300円／90分 11,500円、60分5回 38,000円（税込）</span></li>
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">こつこつカメさん。</span><span className="text-brand-muted text-sm">月謝4回 37,400円／月謝8回 69,520円／1回ごと 11,550円（税込・60分）、入会金 11,000円＋事務手数料 3,300円（体験当日の入会で0円）</span></li>
            </ul>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">松戸で選ぶ際の注意点</h2>
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 border border-line">
                <h3 className="text-lg font-bold text-brand-text mb-3">出口・動線を事前に確認</h3>
                <p className="text-brand-muted leading-relaxed">同じ「駅徒歩◯分」でも、利用する路線や出口によって体感距離は変わります。通いたいジムがどの出口から近いかを事前にご確認ください。</p>
              </div>
              <div className="bg-white rounded-xl p-6 border border-line">
                <h3 className="text-lg font-bold text-brand-text mb-3">体験の内容と料金を比較</h3>
                <p className="text-brand-muted leading-relaxed">2店とも体験は有料です。KIKKAパーソナルジムは30分、こつこつカメさん。はカウンセリングを含めて60〜90分と時間が異なります。両方の体験を受けて、指導の方法とトレーナーとの相性を比べてから決めることをおすすめします。</p>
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
            <p className="text-brand-muted leading-relaxed mb-4">松戸エリアの女性向けパーソナルジム{gyms.length}選をご紹介しました。掲載内容は2026年12月29日に確認した情報です。</p>
            <p className="text-brand-muted leading-relaxed">料金やキャンペーンは変動するため、気になるジムが見つかったら各店舗の案内で最新情報を確認し、まずは体験・カウンセリングを受けてみてください。</p>
          </div>
        </section>

        <section className="py-16 bg-gradient-to-r from-accent to-accent-dark text-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
            <h2 className="text-2xl font-bold mb-4">まずは体験から</h2>
            <p className="text-white/80 mb-8">複数のジムを比較し、ご自身に合ったジムをお選びください。</p>
            <Link href="/ranking/" className="inline-block bg-white text-accent px-10 py-4 text-sm font-bold rounded-full hover:bg-accent-tint transition-all">おすすめランキングを見る</Link>
          </div>
        </section>
        <IntentGuideLinks />
      </main>
      <RelatedAreas currentSlug="matsudo" />
      <SiteFooter />
    </>
  )
}
