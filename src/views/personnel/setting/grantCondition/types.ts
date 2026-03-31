export type DealType = 1 | 2 | 3 | 4 | 7
export interface WageConfigForm {
  id?: string
  type: number
  /** 中介类工资:一次性付款 */
  zjOnce: number
  /** 中介类工资:按揭贷款 */
  zjMortgage: number
  /** 中介类工资:公积金贷款 */
  zjFund: number
  /** 中介类工资:混合贷款 */
  zjMix: number
  /** 中介类工资:有无欠款 */
  zjDebt: number
  /** 中介类工资:交接单 */
  zjReceipt: number
  /** 金融类工资:一次性付款 */
  jrOnce: number
  /** 中介类工资:是否成销 */
  zjSales: number
  /** 中介类工资: 是否下预售证 */
  zjLicensing: number
  /** 中介类工资: 办件进度 */
  zjSchedule: number
  /** 金融类工资:按揭贷款 */
  jrMortgage: number
  /** 金融类工资:公积金贷款 */
  jrFund: number
  /** 金融类工资:混合贷款 */
  jrMix: number
  /** 金融类工资:有无欠款 */
  jrDebt: number
  /** 金融类工资:交接单 */
  jrReceipt: number
  /** 金融类工资: 办件进度 */
  jrSchedule: number
  /** 版本号 */
  version: number
}
