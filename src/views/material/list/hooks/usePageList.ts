/**
 * @Description: 列表功能
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2022-09-08 15:07:56
 * @LastEditors: 吴东宇
 * @LastEditTime: 2022-09-08 16:47:55
 */
import {
  decorationProjectBudgetingDecorationPage,
  projectBudgetingGetUserJobRoles,
  projectBudgetingSearchCondition,
} from '@/api/renovation'
import { BasePageList } from '@/hook/useBase'

const initListQuery = {
  size: 20,
  current: 1,
  stylistName: '',
  dealCode: '',
  type: '',
  address: '',
  userIdList: [], // 制单人
}
export default class usePageList extends BasePageList {
  enums = reactive({
    decorationStyleList: [], // 装修风格
    limitFlashMajordomoList: [], // 限时闪卖总监
  })

  constructor() {
    super(initListQuery, { getApi: decorationProjectBudgetingDecorationPage })
  }

  /**
   * @desc 获取装修风格字典
   */
  getEnums = async () => {
    const res1 = projectBudgetingSearchCondition() // 风格
    const res2 = projectBudgetingGetUserJobRoles() // 总监
    const res: any = await Promise.all([res1, res2])
    if (res.every((v: any) => v.code === 200)) {
      this.enums.decorationStyleList = res[0].data.decorationStyleList || []
      this.enums.limitFlashMajordomoList = res[1].data.limitFlashMajordomoList || []
    }
  }
}
