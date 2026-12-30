import Link from 'next/link'
import { Navigation } from '@/components/Navigation'
import { SiteFooter } from '@/components/SiteFooter'
import { IntentGuideLinks } from '@/components/IntentGuideLinks'
import { SurveyHighlight } from '@/components/SurveyHighlight'
import { CostMarketTable } from '@/components/CostMarketTable'
import { FAQSchema } from '@/components/FAQSchema'
import { pageUrlMeta } from '@/lib/seo'
import { COST_MARKET_CHECKED, MARKET, SINGLE_ROWS, yen } from '@/data/costMarket'
import type { Metadata } from 'next'

const M = MARKET
const COURSE = `${yen(M.courseMin)}〜${yen(M.courseMax)}`
const WOMEN = `${yen(M.womenMin)}〜${yen(M.womenMax)}`
const MONTHLY = `${yen(M.monthlyMin)}〜${yen(M.monthlyMax)}`
const SINGLE = `${yen(Math.min(...SINGLE_ROWS.map((x) => x.price)))}〜${yen(Math.max(...SINGLE_ROWS.map((x) => x.price)))}`

export const metadata: Metadata = {
  ...pageUrlMeta('/cost/'),
  title: '女性専用パーソナルジムの料金相場｜相場・入会金・体験無料60%を独自調査',
  description:
    `女性専用パーソナルジムの料金相場を掲載ジムの公式料金で計算。2ヶ月コースは${M.courseCount}社で${COURSE}（中央値${yen(M.courseMedian)}）、月4回の月額は${M.monthlyCount}社で${MONTHLY}（中央値${yen(M.monthlyMedian)}）。1回あたりと入会金込みの総額も比較（${COST_MARKET_CHECKED}確認）。`,
}

const faqs = [
  { question: '女性専用パーソナルジムの料金相場はいくらですか？', answer: `掲載ジムの公式料金（税込・${COST_MARKET_CHECKED}確認）では、女性専用と公式にある${M.womenCount}社の2ヶ月コース（16〜18回）は${WOMEN}です。男女共用のジムを含む${M.courseCount}社では${COURSE}（中央値${yen(M.courseMedian)}）、月4回の月額制は${M.monthlyCount}社で${MONTHLY}（中央値${yen(M.monthlyMedian)}）、都度払いは${SINGLE_ROWS.length}社で1回${SINGLE}です。入会金は0円〜55,000円で、別にかかるジムがあります。` },
  { question: '2ヶ月コースと月額制はどちらがお得ですか？', answer: '短期間で集中的に結果を出したいなら2ヶ月コース、無理なく長く続けたい・初期費用を抑えたいなら月額制が向きます。週2回を3ヶ月以上続ける想定なら、月額制のほうが総額を抑えられる場合があります。一方、食事指導や宅配食などの手厚いサポートは2ヶ月コースに含まれることが多い点も比較材料です。' },
  { question: 'コース料金以外にかかる費用はありますか？', answer: '入会金（掲載ジムの公式で0円〜55,000円）が代表的です。ウェア・タオル・シューズのレンタルは無料のジムがほとんどで、食事指導もコースに含まれているケースが一般的です。プロテインや一部のオプション（部分痩せ集中など）が別料金のことがあるため、カウンセリング時に「総額でいくらか」を必ずご確認ください。' },
  { question: '分割払いやローンは使えますか？', answer: '多くの女性専用パーソナルジムが分割払い（提携ローン・クレジットカード）に対応しています。たとえばビーコンセプトは月々4,991円〜（36回払い）と案内しています。分割は手数料が上乗せされる場合があるため、総支払額と回数を確認したうえで利用するのがおすすめです。' },
  { question: '料金を安く抑える方法はありますか？', answer: '「入会金無料キャンペーン」「モニター割引（ビフォーアフター提供）」「友達紹介割引」「年度替わり・季節のキャンペーン」を狙うのが効果的です。高額コースが不安な場合は、まず月額制や都度払いのジムで相性を確かめてから本格的なコースに移行する方法もあります。' },
  { question: '一般的なジムより高いのはなぜですか？', answer: 'トレーナーがマンツーマンで指導し、一人ひとりに合わせたトレーニング・食事プログラムを設計するためです。フォーム指導や食事サポートまで含むため、自己流になりがちな一般ジム（月数千円〜）より単価は高くなりますが、短期間で結果が出やすく挫折しにくいのが特徴です。' },
  { question: '体験・カウンセリングは有料ですか？', answer: '多くの女性専用ジムが無料カウンセリングを実施しています。掲載ジムの公式で料金を確認できた範囲では、体験トレーニングは無料〜5,500円（税込）です（2026年12月30日確認）。料金やプランの詳細、自分に合うかは、契約前に無料カウンセリングで確認するのが確実です。複数社を比較するのもおすすめです。' },
]

export default function CostPage() {
  return (
    <>
      <FAQSchema faqs={faqs} />
      <Navigation />
      <main data-reveal className="pt-16">
        <section className="bg-gradient-to-br from-ivory via-ivory to-sand py-12 md:py-16">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="eyebrow mb-3">Price Guide</p>
            <h1 className="text-2xl md:text-4xl font-bold text-ink mb-4 leading-snug">女性専用パーソナルジムの料金相場</h1>
            <p className="text-ink-soft text-sm md:text-base leading-relaxed">2ヶ月集中コース・月額制・都度払いの料金に加え、入会金や追加費用、総額の目安と費用を抑えるコツについて解説します。</p>
            <p className="text-ink-faint text-xs mt-3">更新日 {COST_MARKET_CHECKED}</p>
          </div>
        </section>

        <CostMarketTable />

        <section className="py-12 bg-ivory">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <SurveyHighlight />
          </div>
        </section>
        <section className="py-3 bg-white border-b border-line">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <nav className="text-sm text-ink-faint"><Link href="/" className="hover:text-accent transition">ホーム</Link>{' > '}<span className="text-ink-soft">料金相場ガイド</span></nav>
          </div>
        </section>

        <section className="py-12 bg-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8">
            <p className="text-ink-soft leading-relaxed mb-8">パーソナルジムの料金体系は主に「2ヶ月集中コース」「月額制」「都度払い」の3タイプです。女性専用ジムの相場を、追加費用や他の選択肢との比較まで含めて詳しく解説します。料金は{COST_MARKET_CHECKED}に各ジムの公式サイトで確認した額で、最新の金額は各ジムの無料カウンセリングでご確認ください。</p>

            <div className="bg-accent-tint border border-accent-soft rounded-xl p-6 mb-10">
              <p className="font-bold text-ink mb-2">掲載ジムの公式料金の幅（税込・{COST_MARKET_CHECKED}確認）</p>
              <ul className="text-sm text-ink-soft leading-relaxed space-y-1">
                <li>・<strong>2ヶ月コース（16〜18回）</strong>：女性専用{M.womenCount}社で{WOMEN}、全{M.courseCount}社で{COURSE}（入会金は別）</li>
                <li>・<strong>月額制（月4回）</strong>：{MONTHLY}（{M.monthlyCount}社）／初期費用を抑えやすい</li>
                <li>・<strong>都度払い</strong>：1回{SINGLE}（{SINGLE_ROWS.length}社）／自分のペースで通える</li>
              </ul>
            </div>

            <nav className="bg-ivory border border-line rounded-xl p-5 mb-12">
              <p className="font-bold text-ink text-sm mb-3">目次</p>
              <ol className="text-sm text-accent space-y-1.5 list-decimal list-inside">
                <li><a href="#types" className="hover:underline">料金タイプ別の相場</a></li>
                <li><a href="#bytimes" className="hover:underline">回数・期間別の料金目安</a></li>
                <li><a href="#factors" className="hover:underline">料金を左右する4つの要素</a></li>
                <li><a href="#nyukai" className="hover:underline">入会金の相場</a></li>
                <li><a href="#vs" className="hover:underline">他の選択肢との料金比較</a></li>
                <li><a href="#included" className="hover:underline">料金に含まれるサービス</a></li>
                <li><a href="#payment" className="hover:underline">支払い方法（分割・ローン）</a></li>
                <li><a href="#tips" className="hover:underline">お得に通うコツ</a></li>
                <li><a href="#faq" className="hover:underline">よくある質問</a></li>
              </ol>
            </nav>

            <h2 id="types" className="text-xl md:text-2xl font-bold text-ink mb-6">料金タイプ別の相場</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <div className="bg-ivory border border-line rounded-xl p-6">
                <h3 className="text-lg font-bold text-ink mb-2">2ヶ月集中コース</h3>
                <p className="text-2xl font-bold text-accent mb-2">{WOMEN}</p>
                <p className="text-ink-faint text-xs mb-4">16〜18回・女性専用{M.womenCount}社</p>
                <ul className="space-y-2 text-sm text-ink-soft">
                  <li>・ビーコンセプト: 179,685円（18回）</li>
                  <li>・OUTLINE: 184,800円〜（16回）</li>
                  <li>・リボーンマイセルフ: 184,800円〜（16回・店舗で差）</li>
                </ul>
              </div>
              <div className="bg-ivory border border-line rounded-xl p-6">
                <h3 className="text-lg font-bold text-ink mb-2">月額制</h3>
                <p className="text-2xl font-bold text-accent-dark mb-2">{MONTHLY}</p>
                <p className="text-ink-faint text-xs mb-4">月4回・{M.monthlyCount}社</p>
                <ul className="space-y-2 text-sm text-ink-soft">
                  <li>・エクササイズコーチ: 17,600円/月4回（平日日中のデイプランは14,960円）</li>
                  <li>・かたぎり塾: 30,800円〜/月4回</li>
                  <li>・UNDEUX: 18,200円〜/月2回</li>
                </ul>
              </div>
              <div className="bg-ivory border border-line rounded-xl p-6">
                <h3 className="text-lg font-bold text-ink mb-2">都度払い</h3>
                <p className="text-2xl font-bold text-accent mb-2">{SINGLE}</p>
                <p className="text-ink-faint text-xs mb-4">1回ごとの支払い・{SINGLE_ROWS.length}社</p>
                <ul className="space-y-2 text-sm text-ink-soft">
                  {SINGLE_ROWS.map((x) => (<li key={x.name}>・{x.name}: {yen(x.price)}</li>))}
                </ul>
              </div>
            </div>

            <h2 id="bytimes" className="text-xl md:text-2xl font-bold text-ink mb-6">回数・期間別の料金目安</h2>
            <p className="text-ink-soft text-sm leading-relaxed mb-4">回数・期間別の公式料金の例です（コース料金のみ・入会金別・税込）。同じジムのなかでは、回数が多いプランほど1回あたりが下がる例が多くなっています。</p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-accent text-white">
                    <th className="px-4 py-3 text-left">プラン</th>
                    <th className="px-4 py-3 text-left">回数</th>
                    <th className="px-4 py-3 text-left">総額（公式の例）</th>
                    <th className="px-4 py-3 text-left">1回あたり</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="bg-white"><td className="px-4 py-3 border-b border-line">体験</td><td className="px-4 py-3 border-b border-line">1回</td><td className="px-4 py-3 border-b border-line">無料〜5,500円</td><td className="px-4 py-3 border-b border-line">—</td></tr>
                  <tr className="bg-ivory/50"><td className="px-4 py-3 border-b border-line">8回</td><td className="px-4 py-3 border-b border-line">8回</td><td className="px-4 py-3 border-b border-line">リボーンマイセルフ チケット 92,400〜101,200円／HPER 46,200円</td><td className="px-4 py-3 border-b border-line">11,550〜12,650円／5,775円</td></tr>
                  <tr className="bg-white"><td className="px-4 py-3 border-b border-line">2ヶ月</td><td className="px-4 py-3 border-b border-line">16〜18回</td><td className="px-4 py-3 border-b border-line">{COURSE}（上の表の{M.courseCount}社）</td><td className="px-4 py-3 border-b border-line">{yen(M.courseUnitMin)}〜{yen(M.courseUnitMax)}</td></tr>
                  <tr className="bg-ivory/50"><td className="px-4 py-3 border-b border-line">3ヶ月前後</td><td className="px-4 py-3 border-b border-line">24〜26回</td><td className="px-4 py-3 border-b border-line">OUTLINE 264,000〜316,800円／リボーンマイセルフ 250,800〜303,600円／CLUB-J 286,000円／BEYOND 435,600円</td><td className="px-4 py-3 border-b border-line">11,000〜13,200円／10,450〜12,650円／11,000円／18,150円</td></tr>
                  <tr className="bg-white"><td className="px-4 py-3">月額制</td><td className="px-4 py-3">月4回</td><td className="px-4 py-3">{MONTHLY}</td><td className="px-4 py-3">{yen(M.monthlyUnitMin)}〜{yen(M.monthlyUnitMax)}</td></tr>
                </tbody>
              </table>
            </div>
            <p className="text-ink-faint text-xs mb-12">※各ジムの公式サイト（{COST_MARKET_CHECKED}確認）の税込料金です。実際の金額・回数は店舗やプランにより異なります。</p>

            <h2 id="factors" className="text-xl md:text-2xl font-bold text-ink mb-6">料金を左右する4つの要素</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-12">
              {[
                { t: 'トレーニング形態', d: '完全マンツーマンは高め、セミパーソナル（2〜3名）やグループ型は割安です。料金と指導の手厚さはトレードオフです。' },
                { t: 'コースの長さ・回数', d: '回数をまとめるほど1回あたりは下がる傾向です。短期集中は総額が高く、月額制・都度払いは初期費用を抑えられます。' },
                { t: 'サポート範囲', d: '食事指導・宅配食・アフターフォローなどが手厚いほど料金は上がります。「どこまで込みか」で総額が変わります。' },
                { t: '立地・店舗', d: '都心の駅近や高級志向の店舗は高めです。同じブランドでもエリアで差が出ることがあります。' },
              ].map((x, i) => (
                <div key={i} className="bg-white border border-line rounded-xl p-5">
                  <h3 className="font-bold text-ink mb-1.5">{x.t}</h3>
                  <p className="text-ink-soft text-sm leading-relaxed">{x.d}</p>
                </div>
              ))}
            </div>

            <h2 id="nyukai" className="text-xl md:text-2xl font-bold text-ink mb-6">入会金の相場</h2>
            <div className="bg-white border border-line rounded-xl p-6 mb-12">
              <p className="text-ink-soft leading-relaxed mb-4">掲載ジムの公式では0円〜55,000円で、OUTLINE・BEYOND・ビーコンセプトの2ヶ月コースのように0円のジムもあります（{COST_MARKET_CHECKED}確認）。同じジムでもプランや店舗で変わるので、契約前にご確認ください。</p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="bg-accent text-white">
                      <th className="px-4 py-2 text-left">ジム名</th>
                      <th className="px-4 py-2 text-left">入会金（税込）</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="bg-white"><td className="px-4 py-2 border-b border-line">OUTLINE</td><td className="px-4 py-2 border-b border-line">0円（公式の料金ページ）</td></tr>
                    <tr className="bg-ivory/50"><td className="px-4 py-2 border-b border-line">ビーコンセプト</td><td className="px-4 py-2 border-b border-line">太ももダイエット 0円／リバウンド防止付 22,000円／トライアル 38,500円（当日入会で0円）</td></tr>
                    <tr className="bg-white"><td className="px-4 py-2 border-b border-line">リボーンマイセルフ</td><td className="px-4 py-2 border-b border-line">22,000円（初回限定キャンペーンで0円・終了時期の記載なし）</td></tr>
                    <tr className="bg-ivory/50"><td className="px-4 py-2 border-b border-line">UNDEUX SUPERBODY</td><td className="px-4 py-2 border-b border-line">公式の料金ページ・FAQに記載なし</td></tr>
                    <tr className="bg-ivory/50"><td className="px-4 py-2 border-b border-line">かたぎり塾</td><td className="px-4 py-2 border-b border-line">0円〜55,000円（店舗で差）</td></tr>
                  </tbody>
                </table>
              </div>
            </div>

            <h2 id="vs" className="text-xl md:text-2xl font-bold text-ink mb-6">他の選択肢との料金比較</h2>
            <p className="text-ink-soft text-sm leading-relaxed mb-4">「パーソナルは高い」と感じる前に、他の選択肢と特徴・料金を比べてみることをおすすめします。価格だけでなく、得られるサポートや結果の出やすさも含めて検討するのがポイントです。</p>
            <div className="overflow-x-auto mb-12">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-accent text-white">
                    <th className="px-4 py-3 text-left">選択肢</th>
                    <th className="px-4 py-3 text-left">料金の目安</th>
                    <th className="px-4 py-3 text-left">特徴</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="bg-white"><td className="px-4 py-3 border-b border-line font-medium">女性専用パーソナル</td><td className="px-4 py-3 border-b border-line">2ヶ月 {WOMEN}（{M.womenCount}社）</td><td className="px-4 py-3 border-b border-line">マンツーマン指導＋食事サポートで結果が出やすい</td></tr>
                  <tr className="bg-ivory/50"><td className="px-4 py-3 border-b border-line font-medium">一般的なフィットネスジム</td><td className="px-4 py-3 border-b border-line">月数千〜1万円</td><td className="px-4 py-3 border-b border-line">安いが自己流になりやすく挫折しやすい</td></tr>
                  <tr className="bg-white"><td className="px-4 py-3 border-b border-line font-medium">暗闇・グループ系</td><td className="px-4 py-3 border-b border-line">月1万〜2万円</td><td className="px-4 py-3 border-b border-line">楽しく続けやすいが個別最適化は弱い</td></tr>
                  <tr className="bg-ivory/50"><td className="px-4 py-3">オンラインパーソナル</td><td className="px-4 py-3">月1万〜3万円</td><td className="px-4 py-3">割安で、自宅で完結します。器具や対面での指導は限られます。</td></tr>
                </tbody>
              </table>
            </div>

            <h2 id="included" className="text-xl md:text-2xl font-bold text-ink mb-6">料金に含まれるサービス</h2>
            <div className="space-y-4 mb-12">
              {[
                { name: 'ウェア・タオルレンタル', desc: 'ほとんどのジムで無料です。手ぶらで通えます。' },
                { name: '食事指導', desc: '多くのジムでコース料金に含まれています。LINEでの日々のサポートが一般的です。' },
                { name: 'プロテイン', desc: 'トレーニング後のプロテイン提供があるジムもあります。UNDEUX SUPERBODYはコミットプランの初月に宅配食30食が無料です。' },
                { name: 'アフターフォロー', desc: 'OUTLINEは生涯無料です。他ジムも1〜3ヶ月のフォローが一般的です。' },
              ].map((item, i) => (
                <div key={i} className="bg-white border border-line rounded-xl p-5">
                  <h3 className="font-bold text-ink mb-1">{item.name}</h3>
                  <p className="text-ink-soft text-sm">{item.desc}</p>
                </div>
              ))}
            </div>

            <h2 id="payment" className="text-xl md:text-2xl font-bold text-ink mb-6">支払い方法（分割・ローン）</h2>
            <div className="bg-white border border-line rounded-xl p-6 mb-12">
              <p className="text-ink-soft text-sm leading-relaxed mb-3">まとまった費用が不安な場合は、分割払いで月々の負担を抑えられます。主な支払い方法は次の通りです。</p>
              <ul className="space-y-2 text-sm text-ink-soft">
                <li>・<strong>分割払い・提携ローン</strong>：ビーコンセプトは月々4,991円〜（36回払い）です。手数料と総支払額をご確認ください。</li>
                <li>・<strong>クレジットカード</strong>：一括・分割に対応しています。ポイント還元もあります。</li>
                <li>・<strong>月額制</strong>：初期費用を抑え、毎月定額で通えます。</li>
              </ul>
              <p className="text-ink-faint text-xs mt-3">※分割は手数料が上乗せされる場合があります。総額・回数・金利をカウンセリングで必ずご確認ください。</p>
            </div>

            <h2 id="tips" className="text-xl md:text-2xl font-bold text-ink mb-6">お得に通うコツ</h2>
            <div className="bg-gradient-to-br from-ivory to-sand border border-line rounded-xl p-6 mb-12">
              <ul className="space-y-3 text-ink-soft">
                <li className="flex items-start"><span className="text-accent mr-2 font-bold">1.</span><span><strong>入会金無料キャンペーンを狙う</strong> - 多くのジムが定期的に入会金無料キャンペーンを実施しています。</span></li>
                <li className="flex items-start"><span className="text-accent mr-2 font-bold">2.</span><span><strong>モニター割引を活用</strong> - ビフォーアフター写真の提供で割引になるケースがあります。</span></li>
                <li className="flex items-start"><span className="text-accent mr-2 font-bold">3.</span><span><strong>友達紹介割引</strong> - 紹介で双方にキャッシュバックがあるジムもあります。</span></li>
                <li className="flex items-start"><span className="text-accent mr-2 font-bold">4.</span><span><strong>分割払いの活用</strong> - ビーコンセプトは月々4,991円〜の分割払いに対応しています。</span></li>
                <li className="flex items-start"><span className="text-accent mr-2 font-bold">5.</span><span><strong>月額制ジムから始める</strong> - いきなり高額コースが不安な方は月額制のジムから試すのもおすすめです。</span></li>
              </ul>
            </div>

            <h2 className="text-xl md:text-2xl font-bold text-ink mb-6">料金で後悔しないための注意点</h2>
            <div className="bg-white border border-line rounded-xl p-6 mb-12">
              <ul className="space-y-2 text-sm text-ink-soft">
                <li>・<strong>「総額」で比較する</strong>：コース料金だけでなく入会金・オプションを合算して比べます。</li>
                <li>・<strong>続けられる頻度・立地か</strong>：通いにくいと、結果的に割高になります。自宅・職場から近いかどうかを重視してください。</li>
                <li>・<strong>解約・返金の条件</strong>：中途解約時の返金規定（クーリングオフを含む）を契約前にご確認ください。</li>
                <li>・<strong>キャンペーンの条件</strong>：適用条件・期限・併用可否をご確認ください。</li>
              </ul>
            </div>

            <h2 id="faq" className="text-xl md:text-2xl font-bold text-ink mb-6">よくある質問</h2>
            <div className="space-y-3 mb-12">
              {faqs.map((faq, index) => (
                <details key={index} className="group bg-white border border-line rounded-xl overflow-hidden">
                  <summary className="flex items-center justify-between gap-4 p-5 cursor-pointer">
                    <h3 className="font-medium text-ink text-sm md:text-base">{faq.question}</h3>
                    <svg className="w-4 h-4 text-accent group-open:rotate-180 transition-transform flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
                  </summary>
                  <div className="px-5 pb-5 text-ink-soft leading-relaxed text-sm">{faq.answer}</div>
                </details>
              ))}
            </div>

            <div className="bg-ivory border border-line rounded-xl p-6">
              <p className="font-bold text-ink text-sm mb-3">あわせて読みたい</p>
              <ul className="space-y-2 text-sm">
                <li><Link href="/ranking/" className="text-accent hover:text-accent-dark hover:underline">女性専用パーソナルジムおすすめランキング</Link></li>
                <li><Link href="/guide/" className="text-accent hover:text-accent-dark hover:underline">失敗しないパーソナルジムの選び方</Link></li>
                <li><Link href="/faq/" className="text-accent hover:text-accent-dark hover:underline">よくある質問をもっと見る</Link></li>
              </ul>
            </div>
          </div>
        </section>

        <section className="py-16 bg-gradient-to-r from-accent to-accent-dark text-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
            <h2 className="text-2xl font-bold mb-4">まずは無料カウンセリングで相談</h2>
            <p className="text-white/80 mb-8">料金やプランの詳細・キャンペーンは、各ジムの無料カウンセリングで確認できます。</p>
            <Link href="/ranking/" className="inline-block bg-white text-accent px-10 py-4 text-sm font-bold rounded-full hover:bg-accent-tint transition-all">おすすめランキングを見る</Link>
          </div>
        </section>
        <IntentGuideLinks />
      </main>
      <SiteFooter />
    </>
  )
}
