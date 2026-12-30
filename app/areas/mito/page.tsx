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
  ...pageUrlMeta('/areas/mito/'),
  title: '水戸の女性向けパーソナルジムおすすめ3選｜料金比較',
  description: '水戸の女性向けパーソナルジム3選を比較しています。女性専用のファディーは月額7,678円、BEYONDは10回102,300円、Slimitは16回168,000円です。料金・体験・住所・営業時間を2026年12月30日に各公式サイトで確認しました。',
  keywords: '女性専用パーソナルジム,水戸,茨城,おすすめ,料金,比較,ダイエット,ボディメイク',
}

const gyms = [
  {
    name: 'ファディー（FÜRDI）水戸千波店',
    officialUrl: 'https://furdi.jp/studio/mitosenba/',
    price: '月額7,678円（税込・通い放題・1年契約が前提のプレミアム会員）',
    trial: '無料体験あり',
    features: ['女性専用', 'AIマシン', '1回30分', '予約不要・通い放題', '駐車場あり'],
    description: '女性専用のAIフィットネスジムです。AIマシンとスタジオ専属トレーナーの指導で、1回30分・予約不要で通い放題です。月額7,678円は1年契約を前提とするプレミアム会員の料金で、1年以内に退会するとスタンダード会員との差額が契約解除料としてかかります。日曜・水曜・祝日は無人営業です。',
    access: '水戸駅から車で15分／原西バス停・緑岡高校入口バス停 徒歩5分（駐車場・駐輪場あり）',
    address: '茨城県水戸市笠原町1102-5',
    popularPlan: { name: 'プレミアム会員', description: '1年契約を前提に会費が割引になるプランです。通い放題で、トレーナーによる無料カウンセリングが付きます。', price: '月額7,678円（税込）' },
    options: ['スタンダード会員 月額8,778円（税込・契約解除料なし・料金は店舗により異なる場合あり）', 'カード発行手数料 3,300円・事務手数料 5,500円（税込・入会時）'],
    userProfile: { ageRange: '15〜85歳（公式のよくある質問・全店の案内）', genderRatio: '女性100%（女性専用）', purpose: ['ダイエット', '運動習慣'] },
    basicInfo: { hours: '5:00〜23:00（スタッフ対応は平日・土曜の9:00〜18:00）', closed: '日曜・水曜・祝日は無人営業', facilities: ['更衣室・ロッカー', '有料シューズロッカー', '洗面台', '駐車場・駐輪場'] },
  },
  {
    name: 'BEYOND 水戸店',
    officialUrl: 'https://beyond-mito.com/',
    price: '回数券10回 102,300円〜／食事管理付きコース 16回・2ヶ月 290,400円〜（入会金なし）',
    trial: '体験トレーニング 0円（通常1回60分 11,000円）',
    features: ['会員の男女比 3:7', '1回55分', 'LINEの食事管理コースあり', 'シャワー・ロッカーあり'],
    description: '会員の男女比は男性3・女性7です。LINEで食事管理を受けるライフプランニングコースと、回数券コースがあります。公式のよくある質問では、トレーナーは男性が多いと案内されています。料金は公式サイトの料金画像の表示額で、税込・税抜の記載はありません。',
    access: '水戸駅 徒歩14分',
    address: '茨城県水戸市白梅2丁目2-12',
    popularPlan: { name: 'ライフプランニング16', description: '1回55分・2ヶ月16回のコースです。LINEの食事管理と毎回のプロテイン1杯が付きます。', price: '290,400円' },
    options: ['ライフプランニング 24回 435,600円／32回 545,600円／40回 642,000円／48回 746,400円', '回数券 10回 102,300円／20回 187,000円／30回 264,000円', '分割払い 24回まで（月々4,300円〜）'],
    userProfile: { ageRange: '20代後半〜30代が多い', genderRatio: '男女共用（男性3：女性7）', purpose: ['ボディメイク', 'ダイエット'] },
    basicInfo: { hours: '公式サイトに記載なし（電話 029-297-2971）', closed: '公式サイトに記載なし', facilities: ['ロッカールーム', 'シャワールーム', 'ウェア・シューズ・タオルのレンタル'] },
  },
  {
    name: 'Slimit（スリミット）水戸',
    officialUrl: 'https://slimit-bodymake.com/',
    price: '月4回 30,800円（人数限定）／16回 168,000円／24回 246,000円（税込）',
    trial: '体験トレーニング90分 3,000円（税込・通常6,000円・公式LINEからの予約は1,000円）／カウンセリングのみは無料',
    features: ['会員の男女比 2:8', '完全個室', '専用駐車場', '食事アドバイスあり'],
    description: '会員の男女比は男性2・女性8です。完全個室で、専用駐車場があります。体験はカウンセリング・トレーニング・案内が各30分です。入会金30,000円は、キャンペーンで0円と案内されています。月4回の習慣プランは人数限定で、空きが出たときの案内です。',
    access: '笠原町（専用駐車場あり・公式サイトに駅からの所要時間の記載なし）',
    address: '茨城県水戸市笠原町1527-18 ジョージアンタウン笠原G棟1-3',
    popularPlan: { name: 'しっかり変身コース（公式の表示は「人気」）', description: '全24回・週1〜2回のペースで約5ヶ月が目安のコースです。食事サポートが含まれます。', price: '246,000円（税込・1回あたり10,250円）' },
    options: ['短期集中コース 16回 168,000円（税込・約3ヶ月が目安）', '習慣プラン 月4回 30,800円（税込・人数限定）', '分割払い可'],
    userProfile: { ageRange: '10代〜70代', genderRatio: '男女共用（男性2：女性8）', purpose: ['ダイエット', 'ボディメイク'] },
    basicInfo: { hours: '平日 9:00〜21:00／土日 9:00〜18:00', closed: '火曜日', facilities: ['完全個室', '専用駐車場'] },
  },
]

const faqs = [
  { question: '水戸で女性専用のパーソナルジムはどこですか？', answer: '当サイトの掲載店のうち、公式サイトで女性専用と確認できたのはファディー（FÜRDI）水戸千波店です（2026年12月30日確認）。BEYOND 水戸店は会員の7割、Slimitは8割が女性ですが、男女共用です。' },
  { question: '水戸のパーソナルジムの料金はいくらですか？', answer: 'ファディー水戸千波店は月額7,678円（税込・通い放題・1年契約が前提）、Slimitは16回168,000円・24回246,000円（税込）、BEYOND 水戸店は回数券10回102,300円・食事管理付きコース16回290,400円（公式の料金画像の表示額）です。いずれも2026年12月30日に公式サイトで確認しました。' },
  { question: '体験は無料で受けられますか？', answer: 'ファディー水戸千波店とBEYOND 水戸店は無料で体験できます。Slimitの体験は90分3,000円（税込・公式LINEからの予約は1,000円）で、カウンセリングのみなら無料です（2026年12月30日確認）。' },
  { question: '入会金はかかりますか？', answer: 'BEYOND 水戸店は入会金無料、Slimitは入会金30,000円がキャンペーンで0円です。ファディー水戸千波店は入会金不要ですが、カード発行手数料3,300円と事務手数料5,500円（税込）がかかります（2026年12月30日確認）。' },
  { question: '車で通えるジムはありますか？', answer: 'ファディー水戸千波店には駐車場と駐輪場、Slimitには専用駐車場があります。BEYOND 水戸店は水戸駅から徒歩14分で、公式サイトに駐車場の記載はありません。' },
  { question: '夜や早朝に通えるジムはどこですか？', answer: 'ファディー水戸千波店は5:00〜23:00に利用できます（スタッフの対応は平日・土曜の9:00〜18:00）。Slimitは平日9:00〜21:00・土日9:00〜18:00で、火曜日が定休日です。' },
  { question: '初心者でも大丈夫ですか？', answer: 'Slimitは会員の9割以上がトレーニング初心者と案内しています。BEYOND 水戸店は、初心者には食事管理が付くライフプランニングコースをすすめています（いずれも公式のよくある質問）。' },
]

export default function MitoPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <main data-reveal className="pt-16 bg-white">
        <section className="bg-gradient-to-br from-ivory via-ivory to-sand py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-accent text-xs mb-2">更新日 2026年12月30日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-brand-text mb-4">
              水戸の女性向けパーソナルジム<br className="hidden md:block" />おすすめ{gyms.length}選・料金比較
            </h1>
          </div>
        </section>

        <section className="bg-white py-3 border-b border-line">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <nav className="text-sm text-brand-light">
              <Link href="/" className="hover:text-accent transition">ホーム</Link>{' > '}
              <span className="text-brand-muted">水戸</span>
            </nav>
          </div>
        </section>

        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-brand-muted leading-relaxed mb-6">本ページはG-PersonalGym編集部が作成しています。</p>
            <p className="text-brand-muted leading-relaxed mb-6">「水戸で女性が通いやすいパーソナルジムを探している」「料金や体験の内容を比べたい」という方のために、水戸エリアの女性向けパーソナルジム{gyms.length}選をまとめました。掲載情報はすべて各ジムの公式サイトで確認したものです（2026年12月30日時点）。</p>
            <div className="bg-accent-tint border border-line rounded-xl p-5 mb-8">
              <p className="text-brand-muted text-sm leading-relaxed">※水戸駅の徒歩圏では、女性専用のパーソナルジムを公式サイトで確認できていません。本ページでは、車やバスで通う女性専用ジムと、女性会員の割合が高いジムを掲載しています。</p>
            </div>
            <div className="bg-ivory border-l-4 border-accent p-6 mb-8">
              <h2 className="text-lg font-bold text-brand-text mb-4">こんな人におすすめ</h2>
              <ul className="space-y-2 text-brand-muted">
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>水戸で女性向けのパーソナルジムを探している</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>車で通えるジムを知りたい</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>料金を比較して選びたい</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>体験を受けてから決めたい</span></li>
              </ul>
            </div>
          </div>
        </section>

        <AreaContext slug="mito" />

        <WhyWomenOnly area="水戸" />

        <PriceComparisonTable gyms={gyms} areaName="水戸" />

        <section className="py-16 bg-ivory" id="gyms">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">水戸のおすすめ女性向けパーソナルジム{gyms.length}選</h2>
            <div className="space-y-8">{gyms.map((gym, index) => (<GymCard key={index} gym={gym} index={index} />))}</div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">目的別の選び方</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">女性専用にこだわる</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・ファディー（FÜRDI）水戸千波店</li></ul>
              </div>
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">月額制で通い放題</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・ファディー（FÜRDI）水戸千波店</li></ul>
              </div>
              <div className="border border-line rounded-xl p-6 hover:shadow-lg transition">
                <h3 className="text-xl font-bold text-brand-text mb-4">完全個室でマンツーマン</h3>
                <ul className="space-y-2 text-sm"><li className="text-brand-muted">・Slimit（スリミット）水戸</li></ul>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-ivory">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-4 text-center">水戸の料金一覧【2026年12月30日・公式サイト調べ】</h2>
            <p className="text-brand-light text-xs text-center mb-8">キャンペーン等により変動します。最新の料金は必ず各公式サイトでご確認ください。</p>
            <ul className="bg-white rounded-xl p-6 md:p-8 border border-line space-y-3">
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">ファディー（FÜRDI）水戸千波店</span><span className="text-brand-muted text-sm">月額7,678円（税込・通い放題・1年契約が前提のプレミアム会員）</span></li>
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">BEYOND 水戸店</span><span className="text-brand-muted text-sm">回数券10回 102,300円〜／食事管理付きコース 16回・2ヶ月 290,400円〜（入会金なし）</span></li>
              <li className="flex flex-col md:flex-row md:items-baseline md:gap-3 border-b border-line pb-3"><span className="font-bold text-brand-text text-sm">Slimit（スリミット）水戸</span><span className="text-brand-muted text-sm">月4回 30,800円（人数限定）／16回 168,000円／24回 246,000円（税込）・入会金30,000円はキャンペーンで0円</span></li>
            </ul>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">水戸で選ぶ際の注意点</h2>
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
            <p className="text-brand-muted leading-relaxed mb-4">水戸エリアの女性向けパーソナルジム{gyms.length}選をご紹介しました。掲載内容はすべて各ジムの公式サイトで確認した情報です（2026年12月30日時点）。</p>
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
      <RelatedAreas currentSlug="mito" />
      <SiteFooter />
    </>
  )
}
