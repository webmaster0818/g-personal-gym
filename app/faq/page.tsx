import Link from 'next/link'
import { Navigation } from '@/components/Navigation'
import { SiteFooter } from '@/components/SiteFooter'
import { IntentGuideLinks } from '@/components/IntentGuideLinks'
import { FAQSchema } from '@/components/FAQSchema'
import { pageUrlMeta } from '@/lib/seo'
import { COST_MARKET_CHECKED, MARKET, yen } from '@/data/costMarket'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  ...pageUrlMeta('/faq/'),
  title: '女性専用パーソナルジムに関するよくある質問（FAQ）14問',
  description: '女性専用パーソナルジムに関する疑問を14問にまとめて回答しています。料金・効果・食事制限・子連れ対応・リバウンドなど、よくある質問に詳しくお答えします。',
}

const faqs = [
  { question: '女性専用パーソナルジムと通常のパーソナルジムの違いは何ですか？', answer: '女性専用パーソナルジムは、会員が女性のみ（男性は入店不可）で、女性特有の悩み（下半身太り、産後ダイエット、ブライダルダイエットなど）に特化したプログラムを提供しています。トレーナーも全員女性のジム（リボーンマイセルフなど）もあります。設備面でもパウダールーム・基礎化粧品完備など女性に嬉しいサービスが充実しています。' },
  { question: 'パーソナルジムの料金相場はどのくらいですか？', answer: `掲載ジムの公式料金（税込・${COST_MARKET_CHECKED}確認）では、女性専用と公式にある${MARKET.womenCount}社の2ヶ月コース（16〜18回）は${yen(MARKET.womenMin)}〜${yen(MARKET.womenMax)}、月4回の月額制は男女共用を含む${MARKET.monthlyCount}社で${yen(MARKET.monthlyMin)}〜${yen(MARKET.monthlyMax)}です。入会金は主な掲載ブランドの公式で0円〜55,000円です（OUTLINE・BEYONDは0円、リボーンマイセルフは22,000円、かたぎり塾は確認した7店とも税込55,000円で当日入会の割引あり。2026年11月7日確認）。体験トレーニングは無料〜5,500円です。ビーコンセプトは月々4,991円〜の分割払いにも対応しています。` },
  { question: '運動初心者でも大丈夫ですか？', answer: 'はい、大丈夫です。パーソナルジムはマンツーマン指導なので、一人ひとりの体力レベルに合わせてメニューを組みます。初心者の方こそパーソナルジムがおすすめです。正しいフォームを最初から学べるため、怪我のリスクも低く効率的にトレーニングできます。' },
  { question: '食事制限は厳しいですか？', answer: 'ジムによって異なります。ビーコンセプトは医師監修の食事指導、UNDEUX SUPERBODYは栄養士による食事管理があり、コミットプランでは初月に宅配食30食が無料です。最近は極端な食事制限ではなく、栄養バランスの取れた食生活を指導するジムがほとんどです。' },
  { question: '子連れでも通えるジムはありますか？', answer: 'はい、あります。ビーコンセプトは託児所費用を最大1,000円/回まで補助しています。OUTLINEは公式で「お子さま連れOK」としており、よくある質問では「ベビーサークルなどを準備」と案内しています（2026年11月12日に公式で確認）。子育て中のママでも安心して通えるジムが増えています。' },
  { question: 'リバウンドを防ぐサポートはありますか？', answer: 'OUTLINEは卒業後の「生涯サポート」を無料で案内しており、コース修了後もLINEで相談できます（2026年11月12日に公式で確認）。多くのジムでは卒業後1〜3ヶ月のリバウンド防止プログラムが含まれています。食事管理のフォローアップや、定期的なカウンセリングが受けられるジムを選ぶことをおすすめします。' },
  { question: '体験レッスンでは何をしますか？', answer: 'カウンセリング（目標・悩みのヒアリング）→ 体組成測定（体脂肪率・筋肉量など）→ 実際のトレーニング体験 → 今後のプラン提案、という流れが一般的です。所要時間は60〜90分程度です。動きやすい服装でお越しください（レンタルのあるジムも多くあります）。' },
  { question: 'ウェアやシューズは必要ですか？', answer: 'ほとんどの女性専用パーソナルジムでは、ウェア・タオル・シューズなどのレンタルが無料です。手ぶらで通えるジムがほとんどなので、仕事帰りにも気軽に立ち寄れます。シャワーを完備したジムも多くあります。' },
  { question: '産後ダイエットにも対応していますか？', answer: 'はい。ビーコンセプト、UNDEUX SUPERBODYなど多くの女性専用ジムが産後ダイエットコースを用意しています。産後の体の回復に配慮したプログラムで、骨盤矯正や体型戻しをサポートします。産後1ヶ月健診の後から通えるジムが多くなっています。' },
  { question: 'ブライダルダイエットに対応しているジムはどこですか？', answer: 'ビーコンセプトなど、ブライダルダイエット専用コースを用意しているジムがあります。結婚式の2〜3ヶ月前から始めるのが理想的です。二の腕・背中・デコルテラインなど、ドレス映えするボディラインを目指したプログラムが人気です。' },
  { question: '途中で解約はできますか？', answer: 'ジムによって異なりますが、多くのジムでは途中解約が可能です。クーリングオフ（契約後8日以内）は法律で保証されています。中途解約の場合、解約金が発生するケースもあるので、契約前に必ずご確認ください。返金保証制度があるジムを選ぶと安心です。' },
  { question: '週に何回通えばいいですか？', answer: '一般的には週2回（月8回）が推奨されています。2ヶ月コースは週2回×8週=16回が標準です。週1回でも効果はありますが、効果が出るまでの期間が長くなります。忙しい方は月4回プランから始めるのもおすすめです。' },
  { question: '筋肉がつきすぎることはありませんか？', answer: '女性はホルモンの関係でムキムキになりにくい体質です。女性専用ジムのトレーニングは「引き締め」を目的としたメニューが中心です。太い筋肉をつけるのではなく、しなやかで女性らしいボディラインを作るトレーニングを行います。' },
  { question: '生理中でもトレーニングできますか？', answer: 'はい、可能です。ただし体調が優れない場合は無理をしないでください。女性専用ジムのトレーナーは生理周期に配慮したトレーニングメニューを組んでくれます。予約のキャンセル・変更が柔軟にできるジムを選ぶと安心です。' },
]

export default function FAQPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <main data-reveal className="pt-16">
        <section className="bg-gradient-to-br from-ivory via-ivory to-sand py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <h1 className="text-2xl md:text-4xl font-bold text-brand-text mb-4">女性専用パーソナルジム<br />よくある質問（FAQ）</h1>
            <p className="text-brand-muted text-sm">パーソナルジムに関する疑問にお答えします（全{faqs.length}問）</p>
          </div>
        </section>
        <section className="py-3 bg-white border-b border-line">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <nav className="text-sm text-brand-light"><Link href="/" className="hover:text-accent transition">ホーム</Link>{' > '}<span className="text-brand-muted">FAQ</span></nav>
          </div>
        </section>

        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-white border border-line rounded-xl overflow-hidden">
                  <details className="group">
                    <summary className="flex items-center justify-between p-5 cursor-pointer hover:bg-accent-tint transition">
                      <h3 className="font-bold text-brand-text pr-4 text-sm md:text-base">
                        <span className="text-accent mr-2">Q{index + 1}.</span>
                        {faq.question}
                      </h3>
                      <svg className="w-5 h-5 text-accent group-open:rotate-180 transition-transform flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/></svg>
                    </summary>
                    <div className="px-5 pb-5 text-brand-muted leading-relaxed text-sm border-t border-line pt-4">{faq.answer}</div>
                  </details>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 bg-gradient-to-r from-accent to-accent-dark text-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
            <h2 className="text-2xl font-bold mb-4">ジム選びの参考情報</h2>
            <p className="text-white/80 mb-8">ランキングや選び方ガイドも参考にしてください。</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/ranking/" className="inline-block bg-white text-accent px-8 py-3 text-sm font-bold rounded-full hover:bg-accent-tint transition-all">ランキング</Link>
              <Link href="/guide/" className="inline-block border-2 border-white text-white px-8 py-3 text-sm font-bold rounded-full hover:bg-white/10 transition-all">選び方ガイド</Link>
            </div>
          </div>
        </section>
        <IntentGuideLinks />
      </main>
      <SiteFooter />
    </>
  )
}
