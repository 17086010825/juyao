import { http } from '@/utils/http'

// 二手地图找房-行政区
export const secondHouseMapFindHouseGetRegion = (data: object): Promise<any> => {
  return http.post('/mapFindHouseSeconds/getRegion', { data })
}
// 二手地图找房-片区
export const secondHouseMapFindHouseGetArea = (data: object): Promise<any> => {
  return http.post('/mapFindHouseSeconds/getArea', { data })
}

// 二手地图找房-小区
export const secondHouseMapFindHouseGetVillage = (data: object): Promise<any> => {
  return http.post('/mapFindHouseSeconds/getVillage', { data })
}

// 二手地图找房-房源列表
export const secondHouseMapFindHouseList = (data: object): Promise<any> => {
  return http.post('/mapFindHouseSeconds/bargain', { data })
}
