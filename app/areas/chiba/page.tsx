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
  ...pageUrlMeta('/areas/chiba/'),
  title: '千葉の女性専用パーソナルジムおすすめ4選｜料金比較',
  description: '千葉駅から通えるパーソナルジム4店の料金を公式サイトで確認しました。リボーンマイセルフは月4回19,800円（30分制）、UNDEUX SUPERBODYは月4回32,000円、OUTLINEは16回184,800円〜です（税込・2026年12月31日確認）。',
  keywords: '女性専用パーソナルジム,千葉,おすすめ,料金,比較,ダイエット,ボディメイク',
}

const gyms = [
  {
    name: 'OUTLINE 千葉店',
    officialUrl: 'https://www.outline-gym.com/gym/chiba',
    price: '16回 184,800円〜（税込）',
    trial: '無料カウンセリング',
    features: ['女性専用', '完全個室', '生涯サポート無料', 'ベビーサークル完備'],
    description: '生涯無料アフターサポートが最大の特徴です。千葉駅から徒歩圏内の好立地です。完全個室・ベビーサークル完備で産後ママも安心です。千葉エリアでコスパ重視なら最有力候補です。',
    access: 'JR「千葉駅」徒歩5分',
    address: '千葉県千葉市中央区新田町4-25 パルサンライト605号室',
    popularPlan: { name: '16回コース', description: '完全個室でのマンツーマントレーニングです。卒業後も生涯無料のアフターサポートを受けられます。', price: '16回 184,800円〜（税込）' },
    options: ['生涯無料アフターサポート', 'ベビーサークル完備', 'ウェアレンタル無料', 'よもぎ蒸し', '高級アミノ酸提供'],
    userProfile: { ageRange: '20代〜40代が中心', genderRatio: '女性100%', purpose: ['ダイエット', 'ボディメイク', '産後ダイエット', 'リバウンド防止'] },
    basicInfo: { hours: '9:00〜23:00', closed: '不定休', facilities: ['完全個室', 'ベビーサークル'] },
  },
  {
    name: 'UNDEUX SUPERBODY 千葉スタジオ',
    officialUrl: 'https://www.diet-undeux.jp/studio/chiba/',
    price: 'スタンダードプラン月2回 18,900円〜（税込）',
    trial: '体験レッスン0円',
    features: ['女性専用', '食事管理付き', '初月宅配食30食無料（コミット）', 'パウダールーム完備', '千葉駅近'],
    description: '栄養士による食事管理を組み合わせた女性専用パーソナルジムです（コミットプランは初月に宅配食30食を無料提供）。トレーニングと食事の両面から総合サポートしています。千葉駅からアクセス良好です。パウダールーム・基礎化粧品を完備しています。',
    access: '各線「千葉駅」より徒歩4分',
    address: '千葉県千葉市中央区新町1-18 上野ビル6F',
    popularPlan: { name: 'コミットプラン', description: 'トレーニング月6回と栄養士による毎日の食事管理を組み合わせた月額制プランです（全店共通価格）。', price: '月額79,200円' },
    options: ['コミットプランは初月宅配食30食無料（スタンダードは会員優待価格のオプション）', 'ウェア・タオルレンタル無料', 'シャワー・パウダールーム完備', '基礎化粧品完備'],
    userProfile: { ageRange: '20代〜40代が中心', genderRatio: '女性100%', purpose: ['ダイエット', '脚痩せ', '産後ダイエット', 'ボディメイク'] },
    basicInfo: { hours: '8:00〜22:00', closed: '不定休', facilities: ['シャワー', 'パウダールーム', '基礎化粧品'] },
  },
  {
    name: 'リボーンマイセルフ 千葉店',
    officialUrl: 'https://www.shapes-international.co.jp/store/chiba-ekimae/',
    price: '30分制 月4回 19,800円・月8回 35,200円（税込）',
    trial: '無料体験（約90分）',
    features: ['女性専用', '女性トレーナーのみ', '産後ダイエット対応'],
    description: '女性専用のダイエットジムです。トレーナーも全員女性です。千葉店は30分制の月額プランで、平日12〜16時のデイタイムは月4回15,840円（税込）です。公式サイトは累計27,095名（2026年11月1日時点）と案内しています。入会金22,000円は初回限定キャンペーンで0円です。千葉エリアで女性トレーナーのみのジムを探している方に最適です。',
    access: 'JR「千葉駅」徒歩3分',
    address: '千葉県千葉市中央区富士見2-5-15 塚本千葉第三ビル3階',
    popularPlan: { name: '30分制の月額プラン', description: '月2回・4回・6回・8回から選べます。女性トレーナーがマンツーマンで指導します。', price: '30分制 月4回 19,800円・月8回 35,200円（税込）' },
    options: ['ウェア・タオル無料', '平日12〜16時のデイタイム料金あり', 'お子様連れの入店は不可'],
    userProfile: { ageRange: '20代〜50代', genderRatio: '女性100%', purpose: ['ダイエット', 'ブライダル', '産後ダイエット', '部分痩せ'] },
    basicInfo: { hours: '平日10:00〜22:00／土祝9:00〜20:00', closed: '日曜日', facilities: ['ロッカー', 'ウェアレンタル'] },
  },
  {
    name: '24/7 Workout 千葉店',
    officialUrl: 'https://247-sports.jp/workout/gym/kantou/chiba/chiba.html',
    price: '固定プラン 月額33,440円〜（月4回〜・税込）',
    trial: '無料カウンセリング',
    features: ['月額制', '完全個室', '24時まで営業', '3食食べるダイエット', '手ぶらOK'],
    description: '「3食食べて痩せる」がコンセプトの大手パーソナルジムです。曜日と時間を決めて通う固定プランと、予約を選べるフリープランがあり、入会金は不要です。営業時間は7:00〜24:00です。店舗ページに女性専用の記載はありません。',
    access: '千葉駅 東口から7分',
    address: '千葉県千葉市中央区富士見2-9-13 WTC千葉富士見ビル9F',
    popularPlan: { name: '固定プラン', description: '曜日と時間を決めて月4・8・12・16回から通う月額制です。3食食べながら理想の体型を目指します。', price: '固定プラン 月額33,440円〜（月4回〜・税込）' },
    options: ['フリープラン 月額36,784円〜', '一括プラン 1回10,450円〜', 'ウェア・シューズ・タオルのレンタル無料', '食事指導付き'],
    userProfile: { ageRange: '20代〜40代が中心', genderRatio: '公式に女性専用の記載なし', purpose: ['ダイエット', 'ボディメイク', '体力向上', '健康維持'] },
    basicInfo: { hours: '7:00〜24:00', closed: '公式サイトでご確認ください', facilities: ['完全個室', 'シャワー', 'ロッカー'] },
  },
]

const faqs = [
  { question: '千葉で女性専用のパーソナルジムはありますか？', answer: 'はい、千葉エリアには公式に女性専用と記載があるジムとして、OUTLINE（千葉駅徒歩5分）、UNDEUX SUPERBODY（徒歩4分）、リボーンマイセルフ（徒歩3分）の3店があります。24/7 Workout 千葉店は店舗ページに女性専用の記載がありません（2026年12月31日確認）。' },
  { question: '千葉のパーソナルジムの料金相場はいくらですか？', answer: '月4回の月額は、リボーンマイセルフ19,800円（1回30分）、UNDEUX SUPERBODY 32,000円（1回50分）、24/7 Workout 33,440円〜（1回50分）です。コース制のOUTLINEは16回184,800円〜です（いずれも税込・2026年12月31日に公式で確認）。' },
  { question: '千葉で女性トレーナーのみのジムはどこですか？', answer: 'リボーンマイセルフ千葉店はトレーナーも全員女性です。男性トレーナーに抵抗がある方でも安心して通えます。' },
  { question: '千葉で食事指導が充実しているジムはどこですか？', answer: 'UNDEUX SUPERBODYは栄養士による食事管理があり、コミットプランでは初月に宅配食30食が無料です。リボーンマイセルフも食事指導が付いています。24/7 Workoutは3食食べながら必要な栄養を取る食習慣のサポートを案内しています。' },
  { question: '千葉で子連れで通えるジムはどこですか？', answer: 'OUTLINE千葉店はベビーサークルを完備しており、お子様連れでも利用できます。リボーンマイセルフはお子様連れの入店ができません（公式FAQ）。' },
]

export default function ChibaPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <main data-reveal className="pt-16 bg-white">
        <section className="bg-gradient-to-br from-ivory via-ivory to-sand py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-accent text-xs mb-2">更新日 2026年12月31日</p>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-brand-text mb-4">
              千葉の女性専用パーソナルジム<br className="hidden md:block" />おすすめ{gyms.length}選・料金比較
            </h1>
          </div>
        </section>

        <section className="bg-white py-3 border-b border-line">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <nav className="text-sm text-brand-light">
              <Link href="/" className="hover:text-accent transition">ホーム</Link>{' > '}
              <span className="text-brand-muted">千葉</span>
            </nav>
          </div>
        </section>

        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-brand-muted leading-relaxed mb-6">本ページはG-PersonalGym編集部が作成しています。</p>
            <p className="text-brand-muted leading-relaxed mb-6">「千葉で女性専用のパーソナルジムを探している」「駅近で通いやすいジムが知りたい」という方のために、千葉エリアでおすすめの女性向けパーソナルジム{gyms.length}選をまとめました。料金は下の早見表で比べられます。</p>
            <div className="bg-ivory border-l-4 border-accent p-6 mb-8">
              <h2 className="text-lg font-bold text-brand-text mb-4">こんな人におすすめ</h2>
              <ul className="space-y-2 text-brand-muted">
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>千葉で女性専用パーソナルジムを探している</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>千葉駅近くで通いやすいジムが良い</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>料金を比較して選びたい</span></li>
                <li className="flex items-start"><span className="text-accent mr-2">✓</span><span>食事指導も受けたい</span></li>
              </ul>
            </div>
          </div>
        </section>

        <AreaContext slug="chiba" />

        <WhyWomenOnly area="千葉" />

        <PriceComparisonTable gyms={gyms} areaName="千葉" />

        <section className="py-16 bg-ivory" id="gyms">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-text mb-8 text-center">千葉のおすすめ女性向けパーソナルジム{gyms.length}選</h2>
            <div className="space-y-8">{gyms.map((gym, index) => (<GymCard key={index} gym={gym} index={index} />))}</div>
          </div>
        </section>

        <section className="py-16 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-brand-text mb-6 text-center">まとめ</h2>
            <p className="text-brand-muted leading-relaxed mb-4">千葉エリアの女性向けパーソナルジム{gyms.length}選をご紹介しました。</p>
            <p className="text-brand-muted leading-relaxed mb-4">コスパと生涯サポートならOUTLINE、食事管理重視ならUNDEUX SUPERBODY、女性トレーナー希望ならリボーンマイセルフがおすすめです。</p>
            <p className="text-brand-muted leading-relaxed">まずは気になるジムの体験レッスンをご利用ください。</p>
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

        <section className="py-16 bg-gradient-to-r from-accent to-accent-dark text-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
            <h2 className="text-2xl font-bold mb-4">まずは無料カウンセリングから</h2>
            <p className="text-white/80 mb-8">複数のジムを比較し、ご自身に合ったジムをお選びください。</p>
            <Link href="/ranking/" className="inline-block bg-white text-accent px-10 py-4 text-sm font-bold rounded-full hover:bg-accent-tint transition-all">おすすめランキングを見る</Link>
          </div>
        </section>
        <IntentGuideLinks />
      </main>
      <RelatedAreas currentSlug="chiba" />
      <SiteFooter />
    </>
  )
}
