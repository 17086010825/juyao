export interface TableRow {
  id: string
  version: number
}

export interface ListSearch {
  current: number
  size: number
  /** 消息内容 */
  messageContent: string
  /** 时间选择 */
  queryData: string[]
}
