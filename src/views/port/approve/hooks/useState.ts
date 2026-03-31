/*
 * @Author: bowen
 * @Date: 2022-09-13 08:35:05
 * @LastEditors: sunye
 * @LastEditTime: 2023-01-14 08:35:12
 * @Description: file content
 */

const useState = () => {
  const searchParams = reactive({
    userIdList: [],
    deductionUserIdList: [],
    applyVerifyDateStart: '',
    applyVerifyDateEnd: '',
    userId: '',
    deductionUserId: '',
  })
  return {
    searchParams,
  }
}

export default useState
