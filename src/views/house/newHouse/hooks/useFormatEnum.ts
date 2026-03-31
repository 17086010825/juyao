/*
 * @Author: bowen
 * @Date: 2022-11-11 14:49:45
 * @LastEditors: bowen
 * @LastEditTime: 2022-11-11 14:57:52
 * @Description: file content
 */
const useFormatEnum = (enumMap) => {
  /**
   * @description:格式化 枚举列表 返回label
   * @param {*} enumName
   * @param {*} key
   * @return {*}
   */
  const formatEnum2String = (enumName: string, data: string) => {
    const list = enumMap[enumName]
    const dataList = (data || '').split(',')
    const arr = []
    if (list?.length && dataList?.length) {
      list.forEach((item) => {
        dataList.forEach((element) => {
          if (String(item.code) === String(element)) {
            arr.push(item.label)
          }
        })
      })
    }
    return arr.toString()
  }

  return {
    formatEnum2String,
  }
}
export default useFormatEnum
