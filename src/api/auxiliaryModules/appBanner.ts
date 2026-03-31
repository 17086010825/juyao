import { http } from '@/utils/http'

// 列表
export const bannerList = (data) => http.post(`/carouselManages/page`, { data })

// 启用禁用
export const bannerEnableDisable = (data) =>
  http.put(`/carouselManages/upStatus/${data.id}/${data.status}`)

// 删除
export const deleteBanner = (data) =>
  http.delete(`/carouselManages/delete/${data.id}`)

// 新增
export const createBanner = (data) =>
  http.post(`/carouselManages/save`, { data })

// 编辑
export const editBanner = (data) =>
  http.put(`/carouselManages/upCarousel/${data.id}`, { data })

// 获取轮播内容
export const getBanner = () => http.get(`/carouselManages/list`)
