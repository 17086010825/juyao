/*
 * @Author: bowen
 * @Date: 2022-11-18 13:33:56
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-19 18:51:38
 * @Description: 按钮权限code枚举
 */

export const PERM = {
  /**
   * 新增: 1
   */
  add: 1,
  /**
   * 编辑/: 2
   */
  edit: 2,
  /**
   * 删除
   */
  delete: 3,
  /**
   * 启用
   */
  enable: 4,
  /**
   * 禁用
   */
  disable: 5,
  /**
   * 开启座栋(楼盘字典)
   */
  open_village: 6,
  /**
   * 关闭座栋(楼盘字典)
   */
  close_village: 7,
  /**
   * 查看修改内容(楼盘字典)
   */
  select_edit_details: 8,
  /**
   * 新增底商(楼盘字典)
   */
  add_shop: 9,
  /**
   * 座栋开启同步(楼盘字典)
   */
  open_building_sync: 10,
  /**
   * 座栋关闭同步(楼盘字典)
   */
  close_building_sync: 11,
  /**
   * 设置坐标(楼盘字典)
   */
  set_coordinates: 12,
  /**
   * 通过
   */
  flow_adopt: 13,
  /**
   * 驳回
   */
  flow_reject: 14,
  /**
   * 反审核
   */
  flow_no_check: 15,
  /**
   * 撤销 / 撤回
   */
  flow_revoke: 16,
  /**
   * 新增下级
   */
  add_sub: 17,
  /**
   * 移动
   */
  move: 18,
  /**
   * 选择成员
   */
  choice_user: 19,
  /**
   * 历史
   */
  history: 20,
  /**
   * 复开
   */
  reopen: 21,
  /**
   * 闭店
   */
  close_shop: 22,
  /**
   * 精耕小区
   */
  genomics: 23,
  /**
   * 分配权限PC/分配权限APP
   */
  assign_perm: 24,
  /**
   * 置顶
   */
  top: 25,
  /**
   * 取消置顶
   */
  cancelTop: 26,
  /**
   * 申请上架
   */
  applyPutShelf: 27,
  /**
   * 申请审核
   */
  applyCheck: 28,
  /**
   * 上架
   */
  putShelf: 29,
  /**
   * 下架
   */
  downShelf: 30,
  /**
   * 设置渠道
   */
  setChannel: 31,
  /**
   * 设置隐号报备
   */
  setHiddenNumber: 32,
  /**
   * 取消
   */
  cancel: 33,
  /**
   * 查看带看
   */
  query_reservation_look: 35,
  /**
   * 写房评
   */
  write_comment: 36,
  /**
   * 填反馈
   */
  write_feedback: 37,
  /**
   * 调店
   */
  exchange_shop: 38,
  /**
   * 撤销闭店
   */
  revocation_close: 39,
  /* 查看详情 */
  see_info: 40,
  /**
   * 查看规则
   */
  see_rules: 41,
  /**
   * 列表-查看撤回
   */
  recall: 42,
  /**
   * 新房业务列表-确认到访
   */
  visit: 43,
  /**
   * 新房业务列表-放弃到访
   */
  give_up_visit: 44,
  /**
   * 新房业务列表-认购
   */
  subscription: 45,
  /**
   * 淘宝池-淘宝
   */
  taobao: 46,
  /**
   * 淘宝池-分配&无效池-分配
   */
  distribution: 47,
  /**
   * 发起合作
   */
  initiate_cooperation: 48,
  /**
   * 转移
   */
  transfer: 49,
  /**
   * 客源批量转移
   */
  transfers: 50,
  /**
   * 放入淘宝
   */
  into_pond_taobao: 53,
  /**
   * 转入金融
   */
  into_finance: 54,
  /**
   * 转入装修
   */
  into_decorate: 55,
  /**
   * 申请无效
   */
  invalid_application: 56,
  /**
   * 查看电话
   */
  see_tel: 57,
  /**
   * 查看身份证号
   */
  see_id_card: 58,
  /**
   * 查看客源日志
   */
  see_log: 59,
  /**
   * 匹配房源(匹配新楼盘)
   */
  match_house: 60,
  /**
   * 录约看
   */
  look_house: 61,
  /**
   * 录带看
   */
  take_look_house: 62,
  /**
   * 成交
   */
  deal_house: 63,
  /**
   * 约看记录(查看约看记录)
   */
  look_list: 64,
  /**
   * 查看带看记录
   */
  take_look_list: 65,
  /**
   * 写跟进
   */
  follow: 66,
  /**
   * 查看跟进记录
   */
  follow_list: 67,
  /**
   * 报备
   */
  task: 68,
  /**
   * 到访
   */
  task_visit: 69,
  /**
   * 认购
   */
  task_subscription: 70,
  /**
   * 查看业务记录
   */
  task_list: 71,
  /**
   * 移除客源
   */
  together_remove: 72,
  /**
   * 设置为处理中
   */
  set_process: 73,
  /**
   * 复核
   */
  again_check: 74,
  /**
   * 反复核
   */
  again_no_check: 75,
  /**
   * 关闭摊销
   */
  close_amortization: 76,
  /**
   * 认领
   */
  claim: 77,
  /**
   * 查看提成规则
   */
  see_details: 78,
  /**
   * 列表详情
   */
  list_detail: 79,
  /**
   * 配置
   */
  configure: 80,
  /**
   * 支付
   */
  payment: 81,
  /**
   * 收费
   */
  charge: 82,
  /**
   * 结算
   */
  settle: 83,
  /**
   * 作废
   */
  destroy: 84,
  /**
   * 付款
   */
  pay: 85,
  /**
   * 下一单
   */
  next: 86,
  /**
   * 上一单
   */
  prev: 87,
  /**
   * 下载excel模板
   */
  downExcel: 88,
  /**
   * 导出全部
   */
  exportAll: 89,
  /**
   * 保存
   */
  save: 90,
  /**
   * 终审
   */
  finalCheck: 92,
  /**
   * 冲借款
   */
  chargeAgainstLoan: 93,
  /**
   * 去受理
   */
  receive: 94,
  /**
   * 去审核
   */
  goCheckFlowAdopt: 95,
  /**
   * 收款
   */
  payBack: 96,
  /**
   * 存货出货核算
   */
  doAccounts: 97,
  /**
   * 结账
   */
  checkOut: 98,
  /**
   * 盘点
   */
  makeEnable: 99,

  /**
   * 结束盘点
   */
  endMake: 100,
  /**
   * 打印
   */
  print: 101,
  /**
   * 提交
   */
  submit: 102,
  /**
   * 处理
   */
  handler: 103,
  /**
   * 设置58
   */
  setting_58: 104,
  /**
   * 推送幸福里
   */
  push_xfl: 105,
  /**
   * 设置新装房
   */
  setting_new_room: 107,
  /**
   * 取消新装房
   */
  cancel_new_room: 108,
  /**
   * 公盘转私盘
   */
  turn_private: 109,
  /**
   * 私盘转公盘
   */
  turn_public: 110,
  /**
   * 开盘
   */
  opening: 111,
  /**
   * 翻盘
   */
  turn_disc: 112,
  /**
   * 通知撤单
   */
  notice_revoke: 113,
  /**
   * 取消通知撤单
   */
  cancel_notice_revoke: 114,
  /**
   * 变更状态
   */
  change_status: 115,
  /**
   * 举报
   */
  report: 116,
  /**
   * 收藏
   */
  collection: 117,
  /**
   * 限时
   */
  flash_limit: 118,
  /**
   * 闪卖
   */
  flash_sale: 119,
  /**
   * 修改信息
   */
  modify_info: 120,

  /**
   * 取消约看
   */
  cancel_reservation_look: 121,
  /**
   * 约看转带看
   */
  reservation_to_take_look: 122,

  /**
   * 查看驳回原因
   */
  seeRejectReason: 123,
  /**
   * 打印
   */
  see_PartyA_rule: 124,
  /**
   * 修改截止时间
   */
  edit_end_time: 125,

  /**
   * 修改封盘
   */
  edit_sealer: 126,

  /**
   * 相关经纪人变更
   */
  edit_change: 127,
  /**
   * 重置密码
   */
  rest_password: 128,
  /**
   * 解锁
   */
  UNLOCK: 129,
  /**
   * 锁定
   */
  LOCK: 130,
  /**
   * 日志
   */
  change_log: 141,
  /**
   * 变动
   */
  change: 142,
  /**
   * 授权需求类型
   */
  authorization_type: 143,
  /**
   * 客源查看交易
   */
  look_deal: 144,
  /**
   * 查看客源详情
   */
  guest_detail: 145,
  /**
   * 房主确认
   */
  landlordConfirm: 146,
  /**
   * 客户确认
   */
  guestConfirm: 147,
  /**
   * 分配权限APP
   */
  assign_perm_app: 148,
  /**
   * 分配菜单PC
   */
  assign_menu_pc: 149,
  /**
   * 分配菜单APP
   */
  assign_menu_app: 150,
  /**
   * 维护
   */
  maintenance: 151,
  /**
   * 删除预售证
   */
  delete_presale: 152,
  /**
   *  房源详情-vr及图片-上传
   */
  uploadImage: 153,

  /**
   * 房源详情-vr及图片-设置封面
   */
  set_cover: 154,
  /**
   * 房源详情-vr及图片-取消封面
   */
  cancel_cover: 155,
  /**
   * 隐藏
   */
  hide: 156,
  /**
   * 显示&取消隐藏
   */
  show: 157,
  /**
   * 房源详情-修改类型
   */
  updateType: 158,
  /**
   * 查看带看图片
   */
  take_img: 159,
  /**
   * 选择户型图
   */
  choice_floor: 160,
  /**
   * 下载
   */
  download: 161,
  /**
   * 推荐房源-查看全部
   */
  link_house_all: 165,
  /**
   * 房源详情-链接
   */
  link_house_detail: 166,
  /**
   * 商学院-课程管理-热推
   */
  hotPush: 166,
  /**
   * 商学院-课程管理-取消热推
   */
  hotDown: 167,

  /**
   * 语音转文字
   */
  speech_to_text: 167,
  /**
   * 继续邀请
   */
  continue_invite: 168,
  /**
   * 重新发起
   */
  restart: 169,
  /**
   * 播放录音
   */
  play_recording: 170,
  /* 商学院-课程管理-学习人群 */
  study_crowd: 171,
  /* 商学院-课程管理-查看详情 */
  college_see: 172,
  /**
   * 商学院-任务管理-立即发布
   */
  college_publish_now: 183,
  /**
   * 隐号通话
   */
  hidden_call: 171,

  /**
   * 预览
   */
  preview: 201,
  /** 提交审核 */
  submit_check: 202,
  /** 无章打印 */
  printing_without_stamp: 203,
  /** 有章打印 */
  printing_stamp: 204,
  /** 查看审核情况 */
  see_check: 205,
  /** 发起线上签约 */
  initiate_online_signing: 206,
  /** 线下签约 */
  offline_signing: 207,
  /** 重新发起线上签约 */
  again_initiate_online_signing: 208,
  /** 转为线上签约 */
  switch_to_online_signing: 209,
  /** 查看合同原件 */
  check_the_original_contract: 210,
  /** 上传合同扫描件 */
  upload_the_original_contract: 211,
  /** 变更 */
  alteration: 212,
  /** 解约 */
  cancellation_of_contract: 213,
  /** 查看签约情况 */
  see_signing: 214,
  /** 中止签约 */
  abort_signing: 215,
  /** 完成签约 */
  complete_signing: 216,
  /** 创建交易 */
  deal_create: 217,
  /** 编辑交易 */
  deal_edit: 218,
  /** 新增合同 */
  add_contract: 219,
  /** 新增业务项目单 */
  business_item_add: 220,
  /** 设置 */
  set: 221,
  /** 启动办件 */
  to_start: 223,
  /** 上传交接单 */
  upload_handover: 224,
  /** 重新设置 */
  reset: 225,
  /** 更换客源 */
  change_guest: 226,
  /** 更换房源 */
  change_house: 227,
  /** 贷款申请 */
  loans_apply: 228,
  /** 上传贷款资料 */
  upload_loans_files: 229,
  /** 设置备件清单 */
  set_spare_part: 230,
  /** 查看房源 */
  see_house_detail: 231,
  /** 查看客源 */
  see_guest_detail: 232,
  /** 修改成交金额 */
  update_deal_amount: 233,
  /** 修改付款方式 */
  update_pay_method: 234,
  /** 编辑备注 */
  edit_remark: 235,
  /** 编辑甲方联系人 */
  edit_a_contacts: 236,
  /** 查看甲方电话 */
  see_a_tel: 237,
  /** 隐号甲方通话 */
  hide_a_call: 238,
  /** 查看甲方身份证 */
  see_a_card: 239,
  /** 添加甲方电话 */
  add_a_tel: 240,
  /** 编辑乙方联系人 */
  edit_b_contacts: 241,
  /** 查看乙方电话 */
  see_b_tel: 242,
  /** 隐号乙方通话 */
  hide_b_call: 243,
  /** 查看乙方身份证 */
  see_b_card: 244,
  /** 添加乙方电话 */
  add_b_tel: 245,
  /** 修改月租金额 */
  update_lease_amount: 246,
  /** 修改付款周期 */
  update_pay_peroid: 247,
  /** 查看联系人 */
  view_contact: 248,
  /** 查看贷款进度 */
  view_loan_progress: 249,
  /** 增加贷款信息 */
  add_loan_info: 250,
  /** 修改贷款信息 */
  update_loan_info: 251,
  /** 设置产权专员 */
  set_property_right_user: 252,
  /** 设置贷款专员 */
  set_loans_user: 253,
  /** 无办件 */
  set_no_paper_work: 254,
  /** 编辑流程 */
  edit_flow: 255,
  /** 操作节点状态 */
  option_node_status: 256,
  /** 文件扫描件 */
  deal_files_list: 257,
  /** 设置办件情况 */
  set_handle_condition: 258,

  /*
   * 新增买入交易
   */
  add_buy_deal: 268,

  /*
   * 新增卖出交易
   */
  add_sale_deal: 269,

  /*
   * 结案
   */
  deal_settle: 270,

  /*
   * 其他经纪人可看到当前房源
   */
  flag_other_see: 271,

  /*
   * 新增跟进
   */
  add_follow: 272,

  /*
   * 跟进详情
   */
  look_follow: 273,

  /*
   * 新增投资
   */
  deal_add_invest: 274,

  /*
   * 新增返还
   */
  deal_add_return: 275,
  /**
   * 商学院-课程统计-查看详情
   */
  college_see_learn_detail: 276,
  /**
   * 投放
   */
  put_in: 288,
  /**
   * 取消投放
   */
  cancel_put: 289,
  /**
   * 一手交易门店详情
   */
  deal_news_detail_store: 300,

  /**
   * 一手交易公司详情
   */
  deal_news_detail_company: 301,

  /**
   * 确认成交
   */
  deal_check: 303,

  /**
   * 关闭交易
   */
  deal_close: 304,

  /**
   * 申请垫佣
   */
  deal_apply: 305,

  /**
   * 垫佣申请撤回
   */
  deal_apply_recall: 306,

  /**
   * 垫佣申请详情
   */
  deal_apply_detail: 307,

  /**
   * 确认成销
   */
  deal_advance_confirm: 308,

  /**
   * 确认成销图片上传
   */
  deal_advance_confirm_url: 309,

  /**
   * 成销审核详情
   */
  deal_advance_confirm_detail: 310,

  /**
   * 确认成销撤回
   */
  deal_advance_confirm_recall: 312,

  /**
   * 跟进记录新增
   */
  deal_follows_save: 396,

  /**
   * 跟进记录列表
   */
  deal_follows_list: 398,

  /**
   * 交接单查看详情
   */
  deal_handover_slip: 402,

  /**
   * 结案
   */
  deal_conclude: 403,

  /**
   * 设置分成
   */
  set_share: 404,

  /**
   * 置为可修改
   */
  shares_setUpdate: 405,

  /**
   * 结束修改
   */
  shares_setEndUpdate: 406,

  /**
   * 修改分成
   */
  update_share: 407,

  /**
   * 上传文件扫描件
   */
  deal_files_add: 408,

  /**
   * 批量下载
   */
  batch_down: 409,

  /**
   * 批量删除
   */
  batch_delete: 410,
  /**
   * 取消推荐
   */
  cancel_push: 411,
  /**
   * 首页推荐
   */
  home_push: 412,
  /** 查看详情*/
  VOUCHER_SEE: 10001,
  /** 撤回单据*/
  VOUCHER_RETRACT: 10002,
  /** 作废单据*/
  VOUCHER_TO_VOID: 10003,
  /** 修改单据*/
  VOUCHER_UPDATE: 10004,
  /** 打印单据*/
  VOUCHER_PRINT: 10005,
  /** 上传证明材料*/
  VOUCHER_UPLOAD: 10006,
  /** 新增定金保管单*/
  VOUCHER_DEPOSIT_ADD: 10007,
  /** 新增定金保管返还单*/
  VOUCHER_DEPOSIT_RETURN_ADD: 10008,
  /** 新增业务项目单*/
  VOUCHER_BUSINESS_ADD: 10009,
  /** 新增业务收款单*/
  VOUCHER_COLLECTION_ADD: 10010,
  /** 新增退款单*/
  VOUCHER_REFUND_ADD: 10011,
  /** 新增成本项目*/
  VOUCHER_COST_ADD: 10012,
  /** 新增成本付款单*/
  VOUCHER_COST_PAY_ADD: 10013,
  /** 欠款打印*/
  VOUCHER_ARREARS_PRINT: 10014,
  /** 费用预算打印*/
  VOUCHER_BUDGET_PRINT: 10015,

  /** 对账成功 667 */
  reconciliationSuccess: 667,

  /** 对账失败 668 */
  reconciliationFail: 668,

  // 简历池-查看联系方式
  pool_view_liaison: 700,
  // 简历池-回访
  pool_write_follow: 701,
  // 简历池-邀请面试
  pool_invite_interview: 702,
  // 简历池-办理入职
  pool_entry: 703,
  // 简历池-结束面试
  pool_finish_interview: 706,
  /** 交易设置分成 404 */
  setDividedInfo: 404,
  /** 置为可修改 405 */
  setCanEdit: 405,
  /** 结束修改 406 */
  endEdit: 406,

  /** 交易修改分成 407 */
  editDividedInfo: 407,
  /** 交易扫描件上传按钮 408 */
  tradeScanUploadBtn: 408,
  /** 财务管理开发票 500 */
  kaifapiao: 500,
  /** 财务管理结佣 501 */
  jieyong: 501,
  /** 对账成功  */
  VOUCHER_ACCOUNT_SUCCESS: 101001,
  /** 对账失败  */
  VOUCHER_ACCOUNT_FAIL: 101002,
  /** 查看  */
  VOUCHER_ACCOUNT_SEE: 101003,
  /** 绑定 */
  bind: 2001,
  /** 解绑 */
  unbind: 2002,
}
