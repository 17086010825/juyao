/*
 * @Description: Do not edit
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-01-17 16:27:42
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-15 09:40:37
 * @FilePath: \juyao-business\src\views\backmanagement\config\base\hook\useBaseConfig.ts
 */
import type { Ref } from 'vue'
import type * as ConfigType from '@/views/backmanagement/config/base/types'
import { ElMessage } from 'element-plus'
import * as api from '@/api/backmanagement'
import useEnum from '@/hook/useEnum'

const { initEnum, enumMap } = useEnum()

const useBaseConfig = () => {
  const configMap = {
    // 管理后台-门店精耕小区
    manage_background_precision: 'BackgroundManagePrecisionDialog',
    // 合作客
    guest_partners: 'GuestPartnersDialog',
    // 客源-淘宝池
    guest_taobao_pond: 'GuestTaobaoPondDialog',
    // 客源-无效池
    guest_invalid_pond: 'GuestInvalidPondDialog',

    // 二手-资源配置
    house_second_resource: 'SecondAssetsConfigDialog',
    // 二手-审批配置
    house_second_audit: 'SecondAuditConfigDialog',
    // 二手-议价
    house_second_bargain: 'SecondBargainConfigDialog',
    // 二手-房源录入失败
    house_second_entry_failed: 'SecondHouseEntryFailedDialog',
    // 二手-待审核房源限制
    house_second_reviewed: 'SecondHouseReviewedDialog',
    // 二手-隐号通话
    house_second_tell_hidden: 'SecondHouseTellHiddenDialog',
    // 二手-跟进
    house_second_follow: 'SecondHouseFollowDialog',
    // 二手-淘宝量
    house_second_taobao: 'SecondHouseTaobaoDialog',
    //  二手-开盘量
    house_second_opening: 'SecondHouseOpeningDialog',
    // 二手-查看关键信息
    house_second_see: 'SecondHouseSeeDialog',
    // 二手-可拨打电话限制
    house_second_phone: 'SecondHousePhoneDialog',
    // 二手-封盘
    house_second_sealing: 'SecondHouseSealingDialog',
    // 二手-通知撤单
    house_second_revoke: 'SecondHouseRevokeDialog',
    // 二手-置顶
    house_second_top: 'SecondHouseTopDialog',
    // 限时/闪卖
    house_second_flash_time: 'SecondHouseFlashTimeDialog',
    // 二手-掉淘宝
    house_second_falltaobao: 'SecondHouseFalltaobaoDialog',
    // 二手-淘宝自动清理
    house_second_clean_taobao: 'SecondHousecleanTaobaoDialog',
    // 二手-主营商圈设置
    house_second_primary_area: 'SecondHousePrimaryAreaDialog',
    // 二手-房屋图片定位配置
    house_second_image_position: 'SecondHouseImagePositionDialog',
    /** 租赁 */

    // 二手-资源配置
    house_lease_resource: 'RentHouseAssetsConfigDialog',
    // 二手-审批配置
    house_lease_audit: 'RentHouseAuditConfigDialog',
    // 二手-议价
    house_lease_bargain: 'RentHouseBargainConfigDialog',
    // 二手-房源录入失败
    house_lease_entry_failed: 'RentHouseEntryFailedDialog',
    // 二手-待审核房源限制
    house_lease_reviewed: 'RentHouseReviewedDialog',
    // 二手-隐号通话
    house_lease_tell_hidden: 'RentHouseTellHiddenDialog',
    // 二手-跟进
    house_lease_follow: 'RentHouseFollowDialog',
    // 二手-淘宝量
    house_lease_taobao: 'RentHouseTaobaoDialog',
    //  二手-开盘量
    house_lease_opening: 'RentHouseOpeningDialog',
    // 二手-查看关键信息
    house_lease_see: 'RentHouseSeeDialog',
    // 二手-可拨打电话限制
    house_lease_phone: 'RentHousePhoneDialog',
    // 二手-封盘
    house_lease_sealing: 'RentHouseSealingDialog',
    // 二手-通知撤单
    house_lease_revoke: 'RentHouseRevokeDialog',
    // 二手-置顶
    house_lease_top: 'RentHouseTopDialog',
    // 限时/闪卖
    house_lease_flash_time: 'RentHouseFlashTimeDialog',
    // 二手-掉淘宝
    house_lease_fall_taobao: 'RentHouseFalltaobaoDialog',
    // 二手-淘宝自动清理
    house_lease_clean_taobao: 'RentHouseCleanTaobaoDialog',
    // 二手-主营商圈设置
    house_lease_primary_area: 'RentHousePrimaryAreaDialog',
    // 二手-房屋图片定位配置
    house_lease_image_position: 'RentHouseImagePositionDialog',
    //租赁-设置我租房源关键信息配置
    house_lease_my_rent: 'RentHouseMyRentDialog',
    // 商学院
    collage: 'SchoolCollageDialog',

    /* 交易 */
    // 二手交易-中介费最高可收入限制
    deal_high_cost: 'DealHightCostDialog',
    // 二手交易-默认分成比例
    deal_share_proportion: 'ShareProportionDialog',
    // 二手交易-抵账房
    deal_credit_room: 'RepayDebt',
    // 二手交易-分成规则说明
    deal_share_description: 'SharingRuleDialog',
    // 二手交易-合同起草方式
    deal_drafting_method: 'AgreementTypeDialog',

    //辅助模块-通知公告配置
    notice: 'NoticeDialog',
  }

  const defaultSearchParams = () => {
    return {
      current: 1,
      size: 10,
      // 模块
      module: null,
      // 关键字
      content: null,
    }
  }

  const configState = reactive({
    maxHeight: 0,
    total: 0,
    tableData: [],
    search: defaultSearchParams() as ConfigType.BaseConfigSearch,
  })

  /**
   * 设置表格高度
   * @param {(number | Ref<number>)} height
   */
  function setMaxHeight(height: number | Ref<number>) {
    configState.maxHeight = unref(height)
  }

  // 初始化下拉配置项
  async function initEnums() {
    await initEnum()
  }

  /**
   * 分页：切页
   * @param {number} current
   */
  function handleCurrentChange(current: number) {
    configState.search.current = current
    getList()
  }

  /**
   * 分页：切每页条数
   * @param {number} size
   */
  function handleSizeChange(size: number) {
    configState.search.size = size
    getList()
  }

  /**
   * 搜索
   */
  function handleSearch() {
    configState.search.current = 1
    getList()
  }

  /**
   * 重置查询条件
   */
  function handleReset() {
    configState.search = defaultSearchParams()
  }

  /**
   * 列表REQ
   */
  const getList = async () => {
    console.log('params::::>>>', configState.search)
    const res: any = await api.getBaseConfigList(configState.search)
    configState.tableData = res?.data || []
    configState.total = res?.total || 0
  }

  return {
    enumMap,
    configState,
    configMap,
    initEnums,
    setMaxHeight,
    getList,
    handleCurrentChange,
    handleSizeChange,
    handleSearch,
    handleReset,
  }
}

export default useBaseConfig
