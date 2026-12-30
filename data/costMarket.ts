// /cost/ 冒頭の「公式料金から計算した相場」。
// 値はすべて checked の日に各ジムの公式サイトを開いて確認したもの（税込）。確認日を変えるときは全行を再確認する。
// 中央値・幅はこの配列から計算する（手で書かない）。low は各社の下限（同じプランで店舗・地域により差がある場合は最も安い値）。

export const COST_MARKET_CHECKED = '2026年12月30日'

export type CourseRow = {
  name: string
  sourceUrl: string
  plan: string
  sessions?: number // 公式に回数の記載がない場合は書かない
  low: number
  high?: number
  joinFee: number
  joinFeeLabel: string
  women: boolean
  womenLabel: string
  note?: string
}

export type MonthlyRow = {
  name: string
  sourceUrl: string
  plan: string
  low: number
  high?: number
  women: boolean
  womenLabel: string
}

export const COURSE_ROWS: CourseRow[] = [
  { name: 'HPER', sourceUrl: 'https://hper-gym.com/location/naganonanase/', plan: 'スタンダード 2ヶ月16回', sessions: 16, low: 85800, joinFee: 11000, joinFeeLabel: '11,000円', women: false, womenLabel: '女性専用の記載なし' },
  { name: 'E9th PRIVATE GYM', sourceUrl: 'https://e9thprivategym.work/gallery_access/naganoekimae/', plan: 'スタンダード 2ヶ月', low: 148500, joinFee: 10000, joinFeeLabel: '10,000円', women: false, womenLabel: '男女共用', note: '公式は「148,500円〜」・回数の記載なし' },
  { name: 'ビーコンセプト', sourceUrl: 'https://b-concept.tokyo/course/', plan: '太ももダイエット 2ヶ月18回', sessions: 18, low: 179685, joinFee: 0, joinFeeLabel: '0円', women: true, womenLabel: '女性専用' },
  { name: 'OUTLINE', sourceUrl: 'https://www.outline-gym.com/service', plan: 'フルサポート／通常 16回', sessions: 16, low: 184800, high: 220000, joinFee: 0, joinFeeLabel: '0円', women: true, womenLabel: '女性専用', note: 'フルサポート（184,800円）は終了後に月2回以上・最低3ヶ月の継続が必要で、公式の費用例は計247,500円' },
  { name: 'リボーンマイセルフ', sourceUrl: 'https://www.shapes-international.co.jp/store/umeda/', plan: 'ショートコース 2ヶ月16回（1回45分）', sessions: 16, low: 184800, high: 220000, joinFee: 22000, joinFeeLabel: '22,000円（初回限定キャンペーンで0円）', women: true, womenLabel: '女性専用', note: '梅田店 184,800円・横浜店 202,400円・新宿店 220,000円（店舗で差）' },
  { name: 'CLUB-J', sourceUrl: 'https://clubjfit.com/plan/', plan: 'プレミアム 2ヶ月18回', sessions: 18, low: 207000, joinFee: 33000, joinFeeLabel: '33,000円', women: false, womenLabel: '女性専用の記載なし' },
  { name: 'Lastyle', sourceUrl: 'https://www.last-style.com/ikebukuro/', plan: 'スタンダード16回', sessions: 16, low: 211200, joinFee: 27500, joinFeeLabel: '27,500円', women: false, womenLabel: '女性専用の記載なし', note: '公式の1回単価13,200円×16回で計算。入会金は公式の半額キャンペーン表記' },
  { name: 'BEYOND', sourceUrl: 'https://beyond-gym.com/price/', plan: 'ライフプランニング 16回／2ヶ月', sessions: 16, low: 290400, joinFee: 0, joinFeeLabel: '0円', women: false, womenLabel: '男女共用' },
]

export const MONTHLY_ROWS: MonthlyRow[] = [
  { name: 'エクササイズコーチ', sourceUrl: 'https://exercisecoach.co.jp/store/ginza/', plan: 'スタンダード（1回20分・銀座店。平日日中のデイプランは14,960円）', low: 17600, women: false, womenLabel: '男女利用可' },
  { name: 'リボーンマイセルフ', sourceUrl: 'https://www.shapes-international.co.jp/store/chiba-ekimae/', plan: '30分制 フルタイム（千葉駅前店）', low: 19800, women: true, womenLabel: '女性専用' },
  { name: 'BARE FITNESS studio', sourceUrl: 'https://barefitnessstudio.com/', plan: 'ベーシック 50分（30分のライトは20,300円・2027年1月分からの料金）', low: 28000, women: true, womenLabel: '女性専用' },
  { name: 'UNDEUX SUPERBODY', sourceUrl: 'https://www.diet-undeux.jp/price/', plan: 'スタンダード ALL会員（仙台 29,700円・銀座 34,800円）', low: 29700, high: 34800, women: true, womenLabel: '女性専用' },
  { name: 'かたぎり塾', sourceUrl: 'https://katagirijuku.jp/price', plan: '月4プラン 60分（静岡店 30,800円・飯田橋店 33,000円）', low: 30800, high: 33000, women: false, womenLabel: '男女利用可（女性専門店あり）' },
  { name: 'eviGym', sourceUrl: 'https://evigym.com/plan/', plan: '月4回プラン（東京・神奈川の店舗）', low: 38000, women: false, womenLabel: '女性専用の記載なし' },
  { name: 'AGLAIA', sourceUrl: 'https://aglaia-gym.com/', plan: '週1回／月4回', low: 50000, women: true, womenLabel: '女性専用' },
]

export function median(values: number[]): number {
  const s = [...values].sort((a, b) => a - b)
  const m = Math.floor(s.length / 2)
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2
}

export const yen = (n: number) => `${n.toLocaleString('ja-JP')}円`

export const perSession = (total: number, sessions: number) => Math.round(total / sessions)

// ページ内の文章・表で使う集計値（手で書かない）
const lows = COURSE_ROWS.map((r) => r.low)
const women = COURSE_ROWS.filter((r) => r.women)
const courseUnit = COURSE_ROWS.flatMap((r) => (r.sessions ? [perSession(r.low, r.sessions)] : []))
const monthlyUnit = MONTHLY_ROWS.map((r) => perSession(r.low, 4))
const monthlyLows = MONTHLY_ROWS.map((r) => r.low)
export const MARKET = {
  courseCount: COURSE_ROWS.length,
  courseMin: Math.min(...lows),
  courseMax: Math.max(...COURSE_ROWS.map((r) => r.high ?? r.low)),
  courseMedian: median(lows),
  womenCount: women.length,
  womenMin: Math.min(...women.map((r) => r.low)),
  womenMax: Math.max(...women.map((r) => r.high ?? r.low)),
  courseUnitCount: courseUnit.length,
  courseUnitMin: Math.min(...courseUnit),
  courseUnitMax: Math.max(...courseUnit),
  courseUnitMedian: median(courseUnit),
  monthlyCount: MONTHLY_ROWS.length,
  monthlyMin: Math.min(...monthlyLows),
  monthlyMax: Math.max(...monthlyLows),
  monthlyMedian: median(monthlyLows),
  monthlyUnitMin: Math.min(...monthlyUnit),
  monthlyUnitMax: Math.max(...monthlyUnit),
  monthlyUnitMedian: median(monthlyUnit),
}

// 都度払い（1回だけ）の公式料金・税込。確認日は COST_MARKET_CHECKED と同じ
export const SINGLE_ROWS = [
  { name: 'E9th PRIVATE GYM', price: 7700 },
  { name: 'かたぎり塾（無期限チケット・西新宿女性専門店）', price: 8800 },
  { name: 'BARE FITNESS studio', price: 10000 },
  { name: 'CLUB-J', price: 11000 },
  { name: 'eviGym', price: 11000 },
  { name: 'AGLAIA', price: 15000 },
]
