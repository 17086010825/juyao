/*
 * @Description: 路由拼接
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-10-21 12:58:04
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-20 17:39:05
 */
const Layout = () => import('@/layout/index.vue')

const staticRouter = {
  path: '/static',
  name: 'static',
  component: Layout,
  redirect: '/static/editArchives/:id',
  meta: {
    icon: 'IF-icon-zshouye',
    title: '动态页',
    showLink: false,
    rank: 99,
  },
  children: [
    {
      path: '/static/editArchives/:id',
      name: 'editArchives',
      component: () => import('@/views/personnel/management/archives/edit.vue'),
      meta: {
        title: '编辑人事档案',
        showLink: false,
      },
    },
    {
      // 新房详情
      name: 'newHouseDetail',
      path: '/static/newHouse/detail',
      component: () => import('@/views/house/newHouse/detail/index.vue'),
      meta: {
        title: '楼盘详情',
        showLink: false,
      },
    },
    {
      // 二手房详情
      name: 'secondHandDetail',
      path: '/static/secondDetail',
      component: () => import('@/views/house/second/detail/index.vue'),
      meta: {
        title: '二手房源详情',
        showLink: false,
      },
    },
    {
      // 租赁房源详情
      name: 'rentDetail',
      path: '/static/rentDetail',
      component: () => import('@/views/house/rent/detail/detail.vue'),
      meta: {
        title: '租赁房源详情',
        showLink: false,
      },
    },
    // {
    //   path: '/static/customerDetail/:id',
    //   name: 'customerDetailParams',
    //   component: () => import('@/views/customer/source/management/detail.vue'),
    //   meta: {
    //     title: '客源详情',
    //     showLink: false,
    //   },
    // },
    // 客源详情
    {
      path: '/static/customerDetail',
      name: 'customerDetail',
      component: () => import('@/views/customer/source/management/detail.vue'),
      meta: {
        title: '客源详情',
        showLink: false,
      },
    },
    // 匹配新房楼盘
    {
      path: '/static/customerDetail/new/match',
      name: 'newMatch',
      component: () =>
        import('@/views/customer/source/management/newMatch.vue'),
      meta: {
        title: '匹配新楼盘',
        showLink: false,
      },
    },
    // 匹配二手房源
    {
      path: '/static/customerDetail/second/match',
      name: 'secondMatch',
      component: () =>
        import('@/views/customer/source/management/secondMatch.vue'),
      meta: {
        title: '匹配二手房源',
        showLink: false,
      },
    },
    // 匹配租房
    {
      path: '/static/customerDetail/rent/match',
      name: 'rentMatch',
      component: () =>
        import('@/views/customer/source/management/rentMatch.vue'),
      meta: {
        title: '匹配租房',
        showLink: false,
      },
    },
    {
      // 建盘申请-新增
      path: '/static/newHouse/buildingRequest/add',
      name: 'addBuilding',
      component: () =>
        import('@/views/house/newHouse/buildingRequest/add/index.vue'),
      meta: {
        title: '新增楼盘',
        showLink: false,
      },
    },
    {
      // 建盘申请-详情
      name: 'buildingRequestDetail',
      path: '/static/newHouse/buildingRequest/detail',
      component: () =>
        import('@/views/house/newHouse/buildingRequest/detail/index.vue'),
      meta: {
        title: '新增楼盘',
        showLink: false,
      },
    },
    {
      // 门店租赁合同-详情
      path: '/static/rent/shopRent/detail',
      name: 'shopRentDetail',
      component: () => import('@/views/rent/shopRent/detail.vue'),
      meta: {
        title: '合同详情',
        showLink: false,
      },
    },
    {
      // 门店租赁-付款单详情
      path: '/static/rent/paymentOrder/detail',
      name: 'paymentOrderDetail',
      component: () => import('@/views/rent/paymentOrder/detail.vue'),
      meta: {
        title: '付款单详情',
        showLink: false,
      },
    },
    {
      // 门店分租-详情
      path: '/static/rent/subleaseOrder/detail',
      name: 'subleaseOrderDetail',
      component: () => import('@/views/rent/subleaseOrder/detail.vue'),
      meta: {
        title: '分租详情',
        showLink: false,
      },
    },
    {
      // 收款单-详情
      path: '/static/rent/receipt/detail',
      name: 'receiptDetail',
      component: () => import('@/views/rent/receipt/detail.vue'),
      meta: {
        title: '收款单详情',
        showLink: false,
      },
    },
    {
      // 房租兑费摊销-详情
      path: '/static/rent/rentExchange/detail',
      name: 'rentExchangeDetail',
      component: () => import('@/views/rent/rentExchange/detail.vue'),
      meta: {
        title: '房租兑费摊销-详情',
        showLink: false,
      },
    },
    {
      // 费用摊销-详情
      path: '/static/rent/expense/detail',
      name: 'expenseDetail',
      component: () => import('@/views/rent/expense/detail.vue'),
      meta: {
        title: '费用摊销-详情',
        showLink: false,
      },
    },
    {
      // 装修费摊销-详情
      path: '/static/rent/decorationFee/detail',
      name: 'decorationFeeDetail',
      component: () => import('@/views/rent/decorationFee/detail.vue'),
      meta: {
        title: '装修费摊销-详情',
        showLink: false,
      },
    },
    {
      // 物品摊销-详情
      path: '/static/rent/good/detail',
      name: 'goodDetail',
      component: () => import('@/views/rent/goods/detail.vue'),
      meta: {
        title: '物品摊销-详情',
        showLink: false,
      },
    },
    {
      // 进销存-盘点-物料盘点表
      path: '/static/repertory/goodsList',
      name: 'repertoryGoodsList',
      component: () => import('@/views/repertory/scheme/goodsList.vue'),
      meta: {
        title: '物料盘点表',
        showLink: false,
      },
    },
    {
      // 人事管理-提成规则配置-新增提成规则
      path: '/static/personnel/setting/commissionRule/add',
      name: 'commissionRuleAdd',
      component: () =>
        import(
          '../../views/personnel/setting/commissionRule/dialog/add copy.vue'
        ),
      meta: {
        title: '提成规则',
        showLink: false,
      },
    },
    {
      // 人事管理-提成规则配置-提成规则管理
      path: '/static/personnel/setting/commissionRule/management',
      name: 'ruleManagement',
      component: () =>
        import('@/views/personnel/setting/commissionRule/management/index.vue'),
      meta: {
        title: '提成规则管理',
        showLink: false,
      },
    },
    {
      // 查看VR
      path: '/static/VR/preview',
      name: 'preview',
      component: () =>
        import('@/views/house/second/detail/components/VR/Preview.vue'),
      meta: {
        title: '查看VR',
        showLink: false,
      },
    },
    {
      // VR审核
      path: '/static/VR/examine',
      name: 'examineVR',
      component: () => import('@/views/house/vrExmain/components/Preview.vue'),
      meta: {
        title: '查看VR',
        showLink: false,
      },
    },
    {
      // VR审核多楼层
      path: '/static/VR/moreFloor',
      name: 'moreFloor',
      component: () =>
        import('@/views/house/vrExmain/components/moreFloor.vue'),
      meta: {
        title: '多层VR',
        showLink: false,
      },
    },

    {
      // 新增二手合同
      path: '/trade/secondHandHouseContractNew',
      name: 'tradeSecondHandHouseContractNew',
      component: () =>
        import('@/views/trade/secondHandHouseTrade/new/index.vue'),
      meta: {
        title: '新增合同',
        showLink: false,
      },
    },
    {
      // 创建二手房交易
      path: '/trade/secondHandHouseTradeCreate',
      name: 'secondHandHouseTradeCreate',
      component: () =>
        import('@/views/trade/secondHandHouseTrade/tradeCreate/index.vue'),
      meta: {
        title: '创建交易',
        showLink: false,
      },
    },
    {
      // 二手交易详情
      name: 'tradeSecondHandHouseDetail',
      path: '/trade/secondHandHouse/detail',
      component: () =>
        import('@/views/trade/secondHandHouseTrade/detail/index.vue'),
      meta: {
        title: '二手交易详情',
        showLink: false,
      },
    },
    {
      // 新房交易详情(公司)
      name: 'newHouseCompanyTradeDetail',
      path: '/trade/newHouse/company/detail',
      component: () =>
        import('@/views/trade/newHouseTrade/detail/company/index.vue'),
      meta: {
        title: '新房交易详情',
        showLink: false,
      },
    },
    {
      // 新房交易详情(门店)
      name: 'newHouseShopTradeDetail',
      path: '/trade/newHouse/shop/detail',
      component: () =>
        import('@/views/trade/newHouseTrade/detail/shop/index.vue'),
      meta: {
        title: '新房交易详情',
        showLink: false,
      },
    },
    {
      // 租赁交易详情
      name: 'rentHouseTradeDetail',
      path: '/trade/rent/detail',
      component: () => import('@/views/trade/rent/detail/index.vue'),
      meta: {
        title: '租赁交易详情',
        showLink: false,
      },
    },
    {
      // 限时闪卖交易详情
      name: 'limitTimeTradeDetail',
      path: '/trade/limitTime/detail',
      component: () => import('@/views/trade/limitTime/detail/index.vue'),
      meta: {
        title: '限时闪卖交易详情',
        showLink: false,
      },
    },
    {
      // 金融交易详情
      name: 'financeTradeDetail',
      path: '/trade/financeTrade/detail',
      component: () => import('@/views/trade/financeTrade/detail/index.vue'),
      meta: {
        title: '金融交易详情',
        showLink: false,
      },
    },
    {
      // 非房产交易详情
      name: 'otherTradeDetail',
      path: '/trade/otherTrade/detail',
      component: () => import('@/views/trade/otherTrade/detail/index.vue'),
      meta: {
        title: '非房产交易详情',
        showLink: false,
      },
    },
    {
      // 商学院课程详情
      name: 'businessSchoolManagementLessonDetail',
      path: '/businessSchool/management/lessonList/detail',
      component: () =>
        import('@/views/businessSchool/management/statistics/detail/index.vue'),
      meta: {
        title: '课程详情',
        showLink: false,
      },
    },
    {
      // 创建租赁交易
      path: '/trade/rentCreate',
      name: 'RentTradeCreate',
      component: () => import('@/views/trade/rent/tradeCreate/index.vue'),
      meta: {
        title: '创建交易',
        showLink: false,
      },
    },
    {
      // 金融租赁交易
      path: '/trade/financeTradeCreate',
      name: 'FinanceTradeCreate',
      component: () =>
        import('@/views/trade/financeTrade/tradeCreate/index.vue'),
      meta: {
        title: '创建交易',
        showLink: false,
      },
    },
    {
      // 限时闪卖创建交易
      path: '/trade/limitTimeTradeCreate',
      name: 'LimitTimeTradeCreate',
      component: () =>
        import(
          '@/views/trade/limitTime/LimitTimeTradeCreate/LimitTimeTradeCreate.vue'
        ),
      meta: {
        title: '创建交易',
        showLink: false,
      },
    },
    {
      // 非房产创建交易
      path: '/trade/otherTradeCreate',
      name: 'OtherTradeCreate',
      component: () =>
        import(
          '@/views/trade/otherTrade/otherTradeCreate/OtherTradeCreate.vue'
        ),
      meta: {
        title: '创建交易',
        showLink: false,
      },
    },
    {
      // 商学院我的课程
      path: '/broker/myCourses',
      name: 'myCourses',
      component: () => import('@/views/businessSchool/broker/myCourses.vue'),
      meta: {
        title: '我的课程',
        showLink: false,
      },
    },
    {
      // 商学院-课程详情
      path: '/broker/course',
      name: 'course',
      component: () => import('@/views/businessSchool/broker/course.vue'),
      meta: {
        title: '课程',
        showLink: false,
      },
    },
    {
      // 人事-简历池-简历详情
      path: '/biographical/resumePool',
      name: 'resumePool',
      component: () =>
        import('@/views/personnel/biographical/resumePool/detail.vue'),
      meta: {
        title: '简历详情',
        showLink: false,
      },
    },
    {
      // 人事-简历池-简历详情
      path: '/hotMapDetail',
      name: 'hotMapDetail',
      component: () => import('@/views/dataStatistics/home/hotMapDetail.vue'),
      meta: {
        title: '历史统计',
        showLink: false,
      },
    },
    // 消息列表
    {
      path: '/static/notify',
      name: 'notifyList',
      component: () => import('@/views/backmanagement/notify/index.vue'),
      meta: {
        title: '消息列表',
        showLink: false,
      },
    },
    // 用户中心
    {
      path: '/static/personalCenter',
      name: 'personalCenter',
      component: () =>
        import('@/views/backmanagement/personalCenter/index.vue'),
      meta: {
        title: '用户中心',
        showLink: false,
      },
    },
    // 经纪人积分历史记录
    {
      path: '/static/scoreHistory',
      name: 'scoreHistory',
      component: () =>
        import('@/views/backmanagement/personalCenter/scoreHistory.vue'),
      meta: {
        title: '经纪人积分历史记录',
        showLink: false,
      },
    },
    // 修改密码
    {
      path: '/static/updatePassword',
      name: 'updatePassword',
      component: () =>
        import('@/views/backmanagement/updatePassword/index.vue'),
      meta: {
        title: '修改密码',
        showLink: false,
      },
    },
    // 荣誉殿堂
    {
      path: '/static/hallOfHonour',
      name: 'hallOfHonourPage',
      component: () => import('@/views/home/components/HallOfHonourPage.vue'),
      meta: {
        title: '荣誉殿堂',
        showLink: false,
      },
    },
  ],
}

export default staticRouter
