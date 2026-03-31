/*
 * @Author: bowen
 * @Date: 2022-11-27 15:07:03
 * @LastEditors: bowen
 * @LastEditTime: 2022-11-27 15:08:10
 * @Description: 日期
 */
const useDate = () => {
  // 日期配置框
  const shortcuts = [
    {
      text: '近一周',
      value: () => {
        const end = new Date()
        const start = new Date()
        start.setTime(start.getTime() - 3600 * 1000 * 24 * 7)
        return [start, end]
      },
    },
    {
      text: '近一月',
      value: () => {
        const end = new Date()
        const start = new Date()
        start.setTime(start.getTime() - 3600 * 1000 * 24 * 30)
        return [start, end]
      },
    },
    {
      text: '近三个月',
      value: () => {
        const end = new Date()
        const start = new Date()
        start.setTime(start.getTime() - 3600 * 1000 * 24 * 90)
        return [start, end]
      },
    },
  ]
  return { shortcuts }
}

export default useDate
