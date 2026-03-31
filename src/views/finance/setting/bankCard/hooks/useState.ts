/*
 * @Author: bowen
 * @Date: 2022-09-13 08:35:05
 * @LastEditors: bowen
 * @LastEditTime: 2022-09-27 15:42:23
 * @Description: file content
 */

const useState = () => {
  const defaultParams = () => ({
    // 搜索参数
    bankInfo: '',
    cardCode: '',
    fnumber: '',
    cardNum: '',
    createBy: '',
    creatorIdList: [],
    clearCreatorId: false,
    userId: '',
    userIdList: [],
    clearUserId: false,
    flagValid: '',
    createDate: [],
    licenseFullName: '',
  })
  const searchParams = reactive(defaultParams())
  const setDate = () => {
    // 获取单据起止日期初始值 月初 到 当天
    const time = new Date()
    const year = time.getFullYear()
    let month = `${time.getMonth() + 1}`
    if (month.length < 2) {
      month = `0${month}`
    }
    let date = `${time.getDate()}`
    if (date.length < 2) {
      date = `0${date}`
    }

    searchParams.createDate = [`${year}-${month}-01`, `${year}-${month}-${date}`]
  }
  //默认查当x月月初到当天的银行卡
  setDate()
  return {
    defaultParams,
    searchParams,
  }
}

export default useState
