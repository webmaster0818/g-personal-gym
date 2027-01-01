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
  ...pageUrlMeta('/areas/toyonaka/'),
  title: '豊中の女性向けパーソナルジムおすすめ4選｜料金比較',
  description: '豊中の女性向けパーソナルジム4選を比較しています。fis. 豊中駅前店・CALORE 豊中店・Astage・ReViNa 千里中央店の料金・体験・住所・営業時間を、2027年1月1日に各公式サイトで確認して掲載しています。',
  keywords: '女性専用パーソナルジム,豊中,大阪,おすすめ,料金,比較,ダイエット,ボディメイク',
}

// 2027-01-01 照合。fis.=freeb-fis.co.jp の /itiran/toyonaka/・/ryoukin/、CALORE=calore-gym.com の /・/price/・/women/、
// Astage=astage2019.com の /・/price/・/gym/・/about/、ReViNa=revina-personalgym.com の /senri-chuo/（構造化データの FAQ を含む）・/price/・/flow/・/counseling/
// 🔁2027-02-01: fis. の「お年玉キャンペーン」（入会金さらに1万円引き・1月末まで）と ReViNa の入会金0円（1月31日まで）を外す
const gyms = [
  {
    name: 'マシンピラティス&パーソナルジム fis. 豊中駅前店',
    officialUrl: 'https://freeb-fis.co.jp/itiran/toyonaka/',
    price: '月2回 18,900円／月4回 34,800円／月8回 62,800円、回数券8回 73,600円（1回50分・税込）',
    trial: '初回体験 3,000円（通常10,000円・体験当日の入会で0円）',
    features: ['完全個室', 'マシンピラティス×トレーニング', '栄養士監修の食事サポート', '子連れOK'],
    description: '完全個室のマンツーマンで、マシンピラティスとトレーニングを組み合わせられるジムです。男性も女性も通えます。食事のサポートは全コースに標準で付いており、ベビーベッドとバウンサーがあるほか、ベビーカーのまま入室できます。同系列に女性専用の「fis.lady\'s」があります。',
    access: '阪急豊中駅 3番出口より徒歩1分',
    address: '大阪府豊中市末広町1-1-7 クォーレ豊中201号室',
    popularPlan: { name: '月額制 月4回', description: '1回50分のマンツーマンです。トレーナーは指名制です。', price: '月34,800円（税込・1回あたり8,700円）' },
    options: ['月6回 49,800円／月10回 72,500円', '回数券16回 140,800円／24回 205,200円／32回 265,600円', '入会金 50,000円（体験当日の入会で20,000円。2027年1月中の新規入会はさらに10,000円引き）', '2人で通うペアプランあり'],
    userProfile: { ageRange: '40〜60代から始める方にも対応（公式）', genderRatio: '男女共用（会員のおよそ4割が男性・公式）', purpose: ['ダイエット', 'ピラティス', '産後ダイエット'] },
    basicInfo: { hours: '10:00〜22:00（全曜日）', closed: '公式に定休日の記載なし', facilities: ['完全個室', 'ウェア・シューズ・タオル無料', 'ベビーベッド・バウンサー', '無料駐車場・駐輪場'] },
  },
  {
    name: 'パーソナルジムCALORE（カローレ）豊中店',
    officialUrl: 'https://calore-gym.com/',
    price: '月4回 29,000円／月6回 42,000円／月8回 54,000円（1回60分・税表記なし）',
    trial: '体験トレーニング 無料（90分）',
    features: ['完全個室', '食事指導の程度を選べる', '血液検査（短期集中プラン）', '子連れOK'],
    description: '完全個室のマンツーマンのジムです。男性も女性も通えますが、お客様の約3割は50代の女性で、産後や更年期のダイエットで通う方も多いと公式サイトで案内しています。短期集中プランには血液検査とLINEの毎日サポートが付きます。',
    access: '阪急豊中駅 徒歩1分',
    address: '大阪府豊中市本町1丁目2-53 高山第3ビル 4F',
    popularPlan: { name: '月額制 月6回', description: '公式サイトで「人気プラン」と表示されているプランです。トレーニング50分とストレッチ10分で行います。', price: '月42,000円（1回あたり7,000円・税表記なし）' },
    options: ['短期集中プラン 2か月16回 167,000円／3か月24回 232,000円／6か月48回 395,000円', '入会金 30,000円（体験当日の入会で0円）', '30日間の返金保証（条件はカウンセリングで説明）'],
    userProfile: { ageRange: '約3割が50代の女性（公式）', genderRatio: '男女共用', purpose: ['ダイエット', '産後ダイエット', 'ボディメイク'] },
    basicInfo: { hours: '平日 9:00〜22:00／土日祝 11:00〜20:00', closed: '公式に定休日の記載なし', facilities: ['完全個室（3部屋）', '更衣室・シャワー', 'ウェア・シューズ・タオル無料', 'ベビーサークル'] },
  },
  {
    name: 'Astage（エーステージ）豊中',
    officialUrl: 'https://astage2019.com/',
    price: 'パーソナル10回 60,500円／20回 99,000円、24時間ジムの月会費 8,800円〜（税込）',
    trial: '体験コース 無料（施設内の見学も無料）',
    features: ['女性専用', '24時間ジム併設', 'EMS', '食事指導（ダイエットプログラム）'],
    description: '年中無休・24時間利用できる女性専用ジムです。月会員のほか、1回50分のパーソナルトレーニング、産前・産後のマタニティケアトレ、食事指導が付く3か月のダイエットプログラムがあります。',
    access: '北大阪急行 桃山台駅 徒歩15分（提携駐車場あり）',
    address: '大阪府豊中市東豊中町5丁目30-28 Crice Nikko東豊中301',
    popularPlan: { name: 'スペシャルダイエットプログラム', description: 'パーソナルトレーニング50分とEMS15分を全20回（2.5〜3か月）行い、LINEで食事・栄養指導を受けます。', price: '220,000円（税込）' },
    options: ['月会費 マシン会員 8,800円／EMS会員 11,000円／プラチナ会員 13,200円', '産前・産後マタニティケアトレ 10回 60,500円／20回 99,000円', 'プレミアムボディメイクコース 全30回 330,000円', '月会員の入会金 5,500円・登録費 3,300円'],
    userProfile: { ageRange: '中学生・高校生会員あり', genderRatio: '女性100%（女性専用）', purpose: ['ダイエット', 'ボディメイク', '産後ダイエット'] },
    basicInfo: { hours: '24時間（スタッフ対応 月〜金 9:00〜21:00／土 9:00〜18:00）', closed: '年中無休（日曜・祝日はスタッフ不在）', facilities: ['更衣室・パウダールーム', 'EMSマシン', 'レンタルウェア・タオル（有料）', '提携駐車場'] },
  },
  {
    name: 'パーソナルジムReViNa（レビナ）千里中央店',
    officialUrl: 'https://revina-personalgym.com/senri-chuo/',
    price: '月2回 16,280円／月4回 28,160円（40分）、月4回 38,280円（60分）（税込）',
    trial: 'カウンセリング・体験トレーニング 無料',
    features: ['完全個室', '専属トレーナー制', 'ベビーサークルあり', '食事指導（オプション）'],
    description: '完全個室で、1店舗1人の専属トレーナーが担当するパーソナルジムです。男性も女性も通えます。ベビーサークルがあり、産後ダイエットで利用する方も多いと公式サイトで案内しています。ダイエットプランには、条件つきの1年間の返金保証があります。',
    access: '桃山台駅 徒歩13分／大阪モノレール 千里中央駅 徒歩15分',
    address: '大阪府豊中市上新田一丁目10-10 パームハイツ101',
    popularPlan: { name: 'フルチェンジコース（ダイエットプラン）', description: '週2回・1回60分を2か月16回から続けるコースです。', price: '月70,400円（税込）' },
    options: ['月8回 48,400円（40分）／65,780円（60分）', '部分痩せコース（週1回）月39,600円', '入会金 マンスリー22,000円・ダイエット11,000円（2027年1月31日までの入会は0円）', 'オンライン食事指導 月33,000円／ウェア・タオルレンタル 1回1,100円'],
    userProfile: { ageRange: '公式に年代の記載なし', genderRatio: '男女共用', purpose: ['ダイエット', '産後ダイエット', 'ボディメイク'] },
    basicInfo: { hours: '9:00〜23:00', closed: '公式に定休日の記載なし', facilities: ['完全個室', '更衣スペース', 'ベビーサークル', '駐車場（近隣のコインパーキング）'] },
  },
]

const faqs = [
  { question: '豊中で女性専用のパーソナルジムはどこですか？', answer: '掲載している4つのジムのうち、女性専用はAstage（エーステージ）豊中です。最寄りは北大阪急行の桃山台駅で、徒歩15分です。fis. 豊中駅前店・CALORE 豊中店・ReViNa 千里中央店は男性も通えます（2027年1月1日に各公式サイトで確認）。' },
  { question: '豊中のパーソナルジムの料金の目安はいくらですか？', answer: '月4回の料金は、CALORE 豊中店が29,000円（60分・税表記なし）、fis. 豊中駅前店が34,800円（50分・税込）、ReViNa 千里中央店が40分28,160円・60分38,280円（税込）です。Astage 豊中は回数制で、パーソナルトレーニング10回が60,500円（50分・税込）です（2027年1月1日に各公式サイトで確認）。' },
  { question: '豊中駅から近いジムはどこですか？', answer: 'fis. 豊中駅前店（3番出口）とCALORE 豊中店が、どちらも阪急豊中駅から徒歩1分です。Astage 豊中は桃山台駅から徒歩15分、ReViNa 千里中央店は桃山台駅から徒歩13分・千里中央駅から徒歩15分です。' },
  { question: '体験やカウンセリングは無料で受けられますか？', answer: 'CALORE 豊中店（90分）、Astage 豊中、ReViNa 千里中央店は体験が無料です。fis. 豊中駅前店の初回体験は3,000円（税込）で、体験当日に入会すると0円になります（2027年1月1日確認）。' },
  { question: '子連れで通えるジムはありますか？', answer: 'fis. 豊中駅前店はベビーベッドとバウンサーがあり、ベビーカーのまま入室できます。CALORE 豊中店はベビーサークルとおもちゃがあり、ベビーカーのままトレーニングルームに入れます。ReViNa 千里中央店にもベビーサークルがあります。' },
  { question: '車で通えるジムはありますか？', answer: 'fis. 豊中駅前店には無料の駐車場（1階平面）と駐輪場があります。Astage 豊中には提携駐車場があります。ReViNa 千里中央店は近隣のコインパーキングの利用です。CALORE 豊中店に提携の駐車場・駐輪場はなく、近くのコインパーキングを案内しています。' },
  { question: '初心者でも大丈夫ですか？', answer: 'fis. 豊中駅前店、CALORE 豊中店、ReViNa 千里中央店は、運動が初めての方や苦手な方にも対応すると公式サイトで案内しています。Astage 豊中には初心者向けのコースがあります。不安な場合は、体験のときに運動歴をお伝えください。' },
]

export default function ToyonakaPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <main data-reveal className="pt-16 bg-white">
        <section className="bg-gradient-to-br from-ivory via-ivory to-sand py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-accent text-xs mb-2">更新日 2027年01月01日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-brand-text mb-4">
              豊中の女性向けパーソナルジム<br className="hidden md:block" />おすすめ{gyms.length}選・料金比較
            </h1>
          </div>
        </section>

        <section className="bg-white py-3 border-b border-line">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <nav className="text-sm text-brand-light">
              <Link href="/" className="hover:text-accent transition">ホーム</Link>{' > '}
              <span className="text-brand-muted">豊中</span>
            </nav>
          </div>
        </section>

        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-brand-muted leading-relaxed mb-6">本ページはG-PersonalGym編集部が作成しています。</p>
            <p className="text-brand-muted leading-relaxed mb-6">「豊中で女性が通いやすいパーソナルジムを探している」「駅近で通いやすいジムが知りたい」という方のために、豊中エリアの女性向けパーソナルジム{gyms.length}選をまとめました。掲載情報は、2027年1月1日に各ジムの公式サイトで確認したものです。</p>
            <div className="bg-ivory border-l-4 border-accent p-6 mb-8">
              <h2 className="text-lg font-bold text-brand-text mb-4">こんな人におすすめ</h2>
              <ul className="space-y-2 text-brand-muted">
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>豊中で女性向けのパーソナルジムを探している</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>駅近で通いやすいジムが良い</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>料金を比較して選びたい</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>体験を受けてから決めたい</span></li>
              </ul>
            </div>
          </div>
        </section>

        <AreaContext slug="toyonaka" />

        <WhyWomenOnly area="豊中" />

        <PriceComparisonTable gyms={gyms} areaName="豊中" />

        <section className="py-16 bg-ivory" id="gyms">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">豊中のおすすめ女性向けパーソナルジム{gyms.length}選</h2>
            <div className="space-y-8">{gyms.map((gym, index) => (<GymCard key={index} gym={gym} index={index} />))}</div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">目的別の選び方</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">女性専用にこだわる</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・Astage（エーステージ）豊中</li></ul>
              </div>
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">月額制で始めやすい</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・マシンピラティス&パーソナルジム fis. 豊中駅前店</li><li className="text-brand-muted">・パーソナルジムCALORE（カローレ）豊中店</li><li className="text-brand-muted">・パーソナルジムReViNa（レビナ）千里中央店</li></ul>
              </div>
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">完全個室でマンツーマン</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・マシンピラティス&パーソナルジム fis. 豊中駅前店</li><li className="text-brand-muted">・パーソナルジムCALORE（カローレ）豊中店</li><li className="text-brand-muted">・パーソナルジムReViNa（レビナ）千里中央店</li></ul>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-ivory">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-4 text-center">豊中の料金一覧【2027年1月・公式サイト調べ】</h2>
            <p className="text-brand-light text-xs text-center mb-8">キャンペーン等により変動します。最新の料金は必ず各公式サイトでご確認ください。</p>
            <ul className="bg-white rounded-xl p-6 md:p-8 border border-line space-y-3">
              {gyms.map((gym) => (
                <li key={gym.name} className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">{gym.name}</span><span className="text-brand-muted text-sm">{gym.price}</span></li>
              ))}
            </ul>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">豊中で選ぶ際の注意点</h2>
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
            <p className="text-brand-muted leading-relaxed mb-4">豊中エリアの女性向けパーソナルジム{gyms.length}選をご紹介しました。掲載内容は、2027年1月1日に各ジムの公式サイトで確認した情報です。</p>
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
      <RelatedAreas currentSlug="toyonaka" />
      <SiteFooter />
    </>
  )
}
