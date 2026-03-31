import {
  projectBudgetingGetContentByCode,
  projectBudgetingGetUserJobRoles,
  projectBudgetingSearchCondition,
} from '../../../../api/renovation'
import useMaterialStore from '../../store'

export const useMaterialWorksList = () => {
  const state = reactive({
    form: {
      address: '',
      auditCondition: 2,
      shopManagerName: '',
    },
    rules: {
      // address: [
      //   { required: true, message: '请输入工程地址', trigger: 'blur' }
      // ],
      buildArea: [{ required: true, message: '请输入建筑面积', trigger: 'blur' }],
      houseArea: [{ required: true, message: '请输入套内面积', trigger: 'blur' }],
      // setmealPrice: [
      //   { required: true, message: '请输入套餐价格', trigger: 'blur' }
      // ],
      decorationStyle: [{ required: true, message: '请选择装修风格', trigger: 'blur' }],
      elevator: [{ required: true, message: '请选择电梯', trigger: 'blur' }],
      shopManagerId: [{ required: true, message: '请选择签约店长', trigger: 'blur' }],
      stylist: [{ required: true, message: '请选择设计师', trigger: 'blur' }],
      limitFlashMajordomo: [{ required: true, message: '请选择限时闪卖总监', trigger: 'blur' }],
      floor: [{ required: true, message: '请输入楼层', trigger: 'blur' }],
      auditUserId: [{ required: true, message: '请选择审核人员', trigger: 'blur' }],
      auditCondition: [{ required: true, message: '请选择审核状态', trigger: 'blur' }],
    },
    ruleForm: {},
    paymentMoney: [{}],
    dic: {}, // 字典
    enums: {
      auditConditionList: [
        { value: 2, name: '待审核' },
        { value: 3, name: '经理审核通过' },
        { value: 4, name: '经理审核驳回' },
      ],
      statusOptions: {
        待填写: 'primary',
        已驳回待处理: 'primary',
        审核中: 'warning',
        审核通过: 'success',
        待审核: 'primary',
        已通过: 'success',
        已驳回: 'danger',
      },
    },
    showCommitDialog: false, // 提交弹窗控制
    typeName: null,
  })

  /**
   * @desc 查询工程清单
   */
  const searchData = () => {
    const { globalData } = useMaterialStore()
    const listQuery = {
      dealCode: globalData.dealCode,
      dealId: Number(globalData.dealId),
      type: Number(globalData.type),
    }
    projectBudgetingGetContentByCode(listQuery).then((res: any) => {
      if (res.code === 200) {
        state.form = { type: globalData.type, ...res.data }
        state.typeName = res.data.typeName
      }
    })
  }
  /**
   * @desc 获取字典
   */
  const getDic = () => {
    // 查询工程总监、文员、限时闪卖总监下拉list
    projectBudgetingGetUserJobRoles().then((res: any) => {
      if (res.code === 200) {
        state.dic = { ...state.dic, ...res.data }
        // Object.assign(this.dic, res.data)
      }
    })
    // 获取页面字典下拉列表数据
    projectBudgetingSearchCondition().then((res: any) => {
      if (res.code === 200) {
        state.dic = { ...state.dic, ...res.data }
      }
    })
  }
  return {
    ...toRefs(state),
    searchData,
    getDic,
  }
}
