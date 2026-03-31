import { http } from '@/utils/http'

// 创建交易-客源
export const guestInfosPage = (data) => http.post(`/guestInfos/page`, { data })
// 创建交易-保存
export const dealSecondsSave = (data) => http.post(`/dealSeconds`, { data })
// 交易列表-办件情况枚举
export const dealConfigHandlerConditionsList = () => http.post(`/dealConfigHandlerConditions/list`)
