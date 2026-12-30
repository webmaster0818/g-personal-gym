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
  ...pageUrlMeta('/areas/nagoya/'),
  title: '名古屋の女性専用パーソナルジムおすすめ5選｜料金比較',
  description: '名古屋の女性専用パーソナルジム5選の料金を2026年12月30日に公式で確認。UNDEUX 名古屋スタジオは月2回20,500円、ビーコンセプトは2ヶ月179,685円、リボーンマイセルフは2ヶ月16回220,000円（税込）。体験・アクセスも比較しています。',
  keywords: '女性専用パーソナルジム,名古屋,おすすめ,料金,比較,ダイエット,ボディメイク',
}

const gyms = [
  {
    name: 'UNDEUX SUPERBODY 名古屋スタジオ',
    officialUrl: 'https://www.diet-undeux.jp/studio/nagoya/',
    price: 'スタンダードプラン月2回 20,500円〜（税込）',
    trial: '無料体験あり',
    features: ['女性専用', '月額制', '食事相談付き'],
    description: '月額制の女性専用パーソナルジムです。名古屋駅から徒歩5分で、女性トレーナーが在籍しています。',
    access: '「名古屋駅」徒歩5分',
    address: '愛知県名古屋市中村区名駅3丁目23-6 第二千福ビル8階',
    popularPlan: { name: '人気プラン', description: '月額制の女性専用パーソナルジムです。', price: 'スタンダードプラン月2回 20,500円〜（税込）' },
    options: ['ウェアレンタル無料', 'タオル完備', '食事指導あり'],
    userProfile: { ageRange: '20代〜40代が中心', genderRatio: '女性100%', purpose: ['ダイエット', 'ボディメイク', '姿勢改善'] },
    basicInfo: { hours: '8:00〜22:00（平日を中心に9:00開店の場合あり）', closed: '不定休', facilities: ['レンタルウェア・シューズ', '手ぶらOK'] },
  },
  {
    name: 'ビーコンセプト 名古屋駅店',
    officialUrl: 'https://b-concept.tokyo/clublist/nagoya/',
    price: '2ヶ月18回 179,685円〜（税込）',
    trial: '無料カウンセリング',
    features: ['女性専用', '下半身特化', '完全個室', '医師監修'],
    description: '下半身痩せに特化した女性専用パーソナルジムです。名古屋駅の近くにあります。',
    access: 'JR「名古屋駅」徒歩3分',
    address: '愛知県名古屋市中村区椿町1-3 チサンマンション名古屋第一ビル8F',
    popularPlan: { name: '人気プラン', description: '下半身痩せに特化した女性専用パーソナルジムです。名古屋駅の近くにあります。', price: '2ヶ月18回 179,685円〜（税込）' },
    options: ['ウェアレンタル無料', 'タオル完備', '食事指導あり'],
    userProfile: { ageRange: '20代〜40代が中心', genderRatio: '女性100%', purpose: ['ダイエット', 'ボディメイク', '姿勢改善'] },
    basicInfo: { hours: '7:00〜23:00', closed: '公式サイトでご確認ください', facilities: ['完全個室', '個別シャワー室', 'アメニティ'] },
  },
  {
    name: 'リボーンマイセルフ 名古屋駅店',
    officialUrl: 'https://www.shapes-international.co.jp/store/nagoya-ekimae/',
    price: 'ショートコース（2ヶ月16回）220,000円（税込・入会金22,000円）',
    trial: '無料カウンセリング＋無料体験トレーニング',
    features: ['女性専用', '女性トレーナーのみ'],
    description: '名駅エリアの女性専用ジムです。女性トレーナーのみ在籍しています。',
    access: '名古屋駅ユニモール12・14番出口 徒歩2分',
    address: '愛知県名古屋市中村区名駅3-22-4 名駅前みどりビル8階',
    popularPlan: { name: '人気プラン', description: '名駅エリアの女性専用ジムです。女性トレーナーのみ在籍しています。', price: 'ショートコース（2ヶ月16回）220,000円（税込・入会金22,000円）' },
    options: ['ウェアレンタル無料', 'タオル完備', '食事指導あり'],
    userProfile: { ageRange: '20代〜40代が中心', genderRatio: '女性100%', purpose: ['ダイエット', 'ボディメイク', '姿勢改善'] },
    basicInfo: { hours: '平日10:00〜22:00／土日祝10:00〜19:00', closed: '公式サイトでご確認ください', facilities: ['1人1部屋のパウダールーム（シャワー完備）', 'ウェア・タオル無料貸出'] },
  },
  {
    name: 'エクササイズコーチ 名古屋栄店',
    officialUrl: 'https://exercisecoach.co.jp/store/nagoyasakae/',
    price: '月4回 17,600円（税込・スタンダード）／平日12〜17時のデイプランは14,960円',
    trial: '無料体験あり',
    features: ['AI主導', '1回20分', '低価格'],
    description: 'AI主導20分トレーニングです。名古屋栄エリアで低価格です。',
    access: '地下鉄「栄駅」16番出口 徒歩3分（名城線改札からは徒歩5分）',
    address: '愛知県名古屋市中区栄3-6-20 辰晃ビル8階',
    popularPlan: { name: '人気プラン', description: 'AI主導20分トレーニングです。名古屋栄エリアで低価格です。', price: '月4回 17,600円（税込・スタンダード）／平日12〜17時のデイプランは14,960円' },
    options: ['ウェアレンタル無料', 'タオル完備', '食事指導あり'],
    userProfile: { ageRange: '20代〜40代が中心', genderRatio: '女性約7割（公式FAQ）', purpose: ['ダイエット', 'ボディメイク', '姿勢改善'] },
    basicInfo: { hours: '平日10:00〜21:00／土日祝10:00〜19:00', closed: '年中無休', facilities: ['シャワーなし（公式FAQ）'] },
  },
  {
    name: 'ASPI 名古屋栄',
    officialUrl: 'https://aspirest.com/access/aichi/nagoya_sakae/',
    price: 'マンスリー月2回 8,840円／月8回 32,960円（税込）',
    trial: '無料体験あり',
    features: ['米国資格保持', '低価格', '食事指導あり'],
    description: '全スタッフが米国の難関資格を保持しています。リーズナブルな料金設定です。',
    access: '地下鉄 栄駅 13番出口 徒歩5分',
    address: '愛知県名古屋市中区栄4-16-24 メーゾンオザワビル302',
    popularPlan: { name: '人気プラン', description: '全スタッフが米国の難関資格を保持しています。リーズナブルな料金設定です。', price: 'マンスリー月8回 32,960円（税込）' },
    options: ['シェイプアップ30（7回＋食事アドバイス30日）109,000円（税込）', '入会金55,000円（税込）'],
    userProfile: { ageRange: '20代〜40代が中心', genderRatio: '公式に女性専用の記載なし', purpose: ['ダイエット', 'ボディメイク', '姿勢改善'] },
    basicInfo: { hours: '月〜金10:00〜22:00／土日9:00〜22:00', closed: '公式サイトでご確認ください', facilities: ['シャワーなし（公式FAQ）'] },
  }
]

const faqs = [
  { question: '名古屋で女性専用のパーソナルジムはどこがおすすめですか？', answer: 'UNDEUX SUPERBODY 名古屋スタジオ、ビーコンセプト 名古屋駅店、リボーンマイセルフ 名古屋駅店が名古屋で人気の女性向けパーソナルジムです。それぞれ特徴が異なるので、体験レッスンで比較するのがおすすめです。' },
  { question: '名古屋のパーソナルジムの料金相場はいくらですか？', answer: '名古屋エリアの女性向けパーソナルジムの2ヶ月コースは、ビーコンセプト 名古屋駅店が179,685円、リボーンマイセルフ 名古屋駅店が220,000円です。月4回の月額制は、エクササイズコーチ 名古屋栄店が17,600円（平日12〜17時のデイプランは14,960円）、ASPI 名古屋栄が17,680円、UNDEUX 名古屋スタジオが33,400円です（税込・各公式・2026年12月30日確認）。' },
  { question: '初心者でも大丈夫ですか？', answer: 'はい、全ジムで初心者歓迎です。パーソナルジムはマンツーマン指導なので、運動経験がなくても安心して始められます。' },
  { question: '体験レッスンは無料で受けられますか？', answer: 'ジムによって異なります。無料カウンセリングや無料体験を実施しているジムも多いので、まずはお気軽にお問い合わせください。' },
  { question: '食事指導はありますか？', answer: 'ほとんどのパーソナルジムで食事指導が含まれています。LINEでの日々のサポートが一般的です。' },
  { question: 'ウェアは必要ですか？', answer: 'ほとんどのジムでウェア・タオルの無料レンタルがあります。手ぶらで通えるジムが大半を占めます。' },
  { question: '名古屋駅から近いジムはどこですか？', answer: 'UNDEUX SUPERBODY 名古屋スタジオ、ビーコンセプト 名古屋駅店、リボーンマイセルフ 名古屋駅店が駅から近いジムです。' },
  { question: 'リバウンドを防ぐサポートはありますか？', answer: 'ビーコンセプトは短期集中コースの終了後に月1回のアフターフォロープランを用意しています（公式サイト）。内容や費用はジムごとに異なるため、各公式サイトでご確認ください。' },
  { question: '子連れで通えるジムはどこですか？', answer: 'ビーコンセプトは完全個室のためお子様連れで利用でき（ベビーカー入店可）、託児所費用も1セッション最大1,000円まで補助しています。エクササイズコーチは小学生未満のお子様の同伴をご遠慮いただいています（いずれも公式サイト）。' },
]

export default function NagoyaPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <main data-reveal className="pt-16 bg-white">
        <section className="bg-gradient-to-br from-ivory via-ivory to-sand py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-accent text-xs mb-2">更新日 2026年12月30日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-brand-text mb-4">
              名古屋の女性専用パーソナルジム<br className="hidden md:block" />おすすめ{gyms.length}選・料金比較
            </h1>
          </div>
        </section>
        <section className="bg-white py-3 border-b border-line">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <nav className="text-sm text-brand-light"><Link href="/" className="hover:text-accent transition">ホーム</Link>{' > '}<span className="text-brand-muted">名古屋</span></nav>
          </div>
        </section>
        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-brand-muted leading-relaxed mb-6">本ページはG-PersonalGym編集部が作成しています。</p>
            <p className="text-brand-muted leading-relaxed mb-6">「名古屋で女性専用のパーソナルジムを探している」という方のために、名古屋エリアでおすすめの女性向けパーソナルジム{gyms.length}選をまとめました。</p>
            <p className="text-brand-muted leading-relaxed mb-6">名古屋に限らず女性専用パーソナルジムを比べたい方は、<Link href="/ranking/" className="text-accent underline">全国の女性専用パーソナルジム比較（ランキング）</Link>と<Link href="/areas/" className="text-accent underline">エリア一覧</Link>をご覧ください。</p>
            <div className="bg-ivory border-l-4 border-accent p-6 mb-8">
              <h2 className="text-lg font-bold text-brand-text mb-4">こんな人におすすめ</h2>
              <ul className="space-y-2 text-brand-muted">
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>名古屋で女性専用パーソナルジムを探している</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>駅近で通いやすいジムが良い</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>料金を比較して選びたい</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>食事指導も受けたい</span></li>
              </ul>
            </div>
          </div>
        </section>
        <AreaContext slug="nagoya" />

        <WhyWomenOnly area="名古屋" />

        <PriceComparisonTable gyms={gyms} areaName="名古屋" />
        <section className="py-16 bg-ivory" id="gyms">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">名古屋のおすすめ女性向けパーソナルジム{gyms.length}選</h2>
            <div className="space-y-8">{gyms.map((gym, index) => (<GymCard key={index} gym={gym} index={index} />))}</div>
          </div>
        </section>
        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">名古屋の料金相場</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 border border-line">
                <h3 className="font-bold text-brand-text mb-3">2ヶ月集中コース</h3>
                <p className="text-3xl font-bold text-accent mb-2">179,685〜220,000円</p>
                <p className="text-sm text-brand-muted">ビーコンセプト 名古屋駅店（2ヶ月18回）とリボーンマイセルフ 名古屋駅店（2ヶ月16回）の公式料金（税込）です。入会金は掲載店の公式で0円〜55,000円です。ビーコンセプト0円（太ももダイエットプログラム）〜38,500円、エクササイズコーチ19,800円、リボーンマイセルフ22,000円（初回限定キャンペーンで0円）、ASPI 55,000円（当日入会の割引あり）（2026年12月30日確認）。</p>
              </div>
              <div className="bg-white rounded-xl p-6 border border-line">
                <h3 className="font-bold text-brand-text mb-3">月額制</h3>
                <p className="text-3xl font-bold text-accent mb-2">17,600〜33,400円/月</p>
                <p className="text-sm text-brand-muted">月4回の公式料金（税込）です。エクササイズコーチ17,600円（1回20分）、ASPI 17,680円、UNDEUX 33,400円（1回50分・平日9〜18時のDAY会員は29,100円）です。</p>
              </div>
            </div>
          </div>
        </section>
        <section className="py-16 bg-ivory">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">名古屋で選ぶ際の注意点</h2>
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
            <p className="text-brand-muted leading-relaxed mb-4">名古屋エリアの女性向けパーソナルジム{gyms.length}選をご紹介しました。</p>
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
      <RelatedAreas currentSlug="nagoya" />
      <SiteFooter />
    </>
  )
}
