<!--
 * @Author: bowen
 * @Date: 2023-02-06 20:09:06
 * @LastEditors: bowen
 * @LastEditTime: 2023-02-11 14:22:40
 * @Description: 农业银行
-->
<script setup lang="ts">
import { checkIdCard, checkTel } from '@/utils/form'
import infoIcon from '@/assets/warning.png'

const emits = defineEmits(['close'])
const form = reactive({
  // 合同编号
  code: '',
  // 证件号码
  certNo: '',
  // 是否主借款人"0-否 1-是"
  isBorrow: '',
  // 关系人类型
  relType: '',
  // 是否共同借款人"0-否 1-是"
  isCoborrow: '',
  // 客户姓名
  cliName: '',
  // 国家/地区 156-中国
  country: '',
  // 证件类型 110001-居民身份证
  certType: '110001',
  // 是否长期有效
  isLong: '',
  // 证件到日期 如果长期有效则填入：99999999
  expireDate: '',
  // 性别 "0-未知的性别 1-女 2-男 9-未说明的性别"
  gender: '',
  // 出生日期
  birthday: '',
  // 婚姻状况 "1-未婚 2-已婚 3-丧偶 4-离婚 9-其它"
  marrySta: '',
  // 文化程度  "21-大学毕业 31-专科毕业 41-中专毕业 61-高中毕业 71-初中毕业 81-小学毕业  B1-博士研究生毕业  C1-硕士研究生毕业"
  eduLevel: '',
  // 有效证件地址区划
  hujiDist: '',
  // 有效证件详细地址
  hujiAddr: '',
  // 长期居住地区划
  settleDist: '',
  // 长期居住地地址
  settleAddr: '',
  // 长期居住地城乡属性 "01-城市地区  02-农村地区"
  addAgrFlag: '',
  // 居住状况" 01-自有住房无按揭无抵押 02-自有住房有按揭或抵押 03-与父母同住 04-集体宿舍 05-租住 06-共有住宅 97-其他 99-未知"
  houseSta: '',
  // 是否本地常住人口 " 0-否 1-是"
  isLocal: '',
  // 本地居住年限
  liveYear: '',
  // 职业经营类别 1-工薪供职
  carBusType: '',
  // 人行涉农个人客户类别  "11-农户 12-非农户 99-未认定"
  perClientType: '',
  // 是否农行员工   "0-非农行员工或其家属  1-是农行员工  2-是农行员工配偶"
  abcStuffFlag: '',
  // 是否私人银行客户    "0-否   1-是"
  isPriBank: '',
  // 个人信贷对象10-公务员11-公务员20-企事业职工21-事业单位职工22-国有企业职工23-集体企业职工24-乡镇企业职工25-农场非种养业生产职工26-内资私营企业职工27-内资有限责任公司职工28-内资股份有限公司职工29外资企业职工2A-其他企业职工30-私营业主31-私营企业主32-个体工商户40-农户41-普通种植户42-农场种植户43-普通养殖户44-农场养殖户45-综合经营户46-农民工47-农村个体工商户48-农村私营企业主49-林场职工50-学生51-学生60-军人61-军人70-其他71-其他
  careerType: '',
  // 国标职业分类  "0-国家机关、党群组织、企业、事业单位负责人 1-专业技术人员 3-办事人员和有关人员 4-商业、服务业人员 5-农、林、牧、渔、水利业生产人员 6-生产、运输设备操作人员及有关人员 X-军人 Y-不便分类的其他从业人员 Z-不可获知"
  stdJobType: '',
  // 联系人
  contact: '',
  // 手机号码
  mobNo: '',
  // 电子邮箱
  email: '',
  // 固定电话
  teliPreFix: '',
  // 其他说明
  remark: '',
  // 单位全称
  corpName: '',
  // 单位电话
  entTelNo: '',
  // 职称  "1-初级职称 2-中级职称 3-高级职称 4 -其他"
  title: '',
  // 单位性质  "01-国家机关 05-经营规范、效益一般的企业 08-事业单位 09-国资委或省国资委直属企业 10-优质上市公司（不含中小板、创投版和ST股）11-小企业 12-个体商户 97-其他"
  corpVarchar2: '',
  // 职务状况 "1-国家机关、事业单位10-厅局级及以上（或相当厅局级及以上)11-处级（或副教授、副主任医师及以上，或相当于处级)12-科级（或讲师、中高级教师、主治医师、护士长等，或相当于科级)13-科员(或初级教师、助理讲师，或相当于科员)14-其他 2-公司企业（含小企业）21-总经理/总裁22-部门经理23-高级职员24-职员25-其他3-个体商户及其它31-雇主32-雇员33-其他"
  dutySta: '',
  // 单位国标行业分类
  corpStdType: '',
  // 单位注册地行政区划
  corpDist: '',
  // 单位注册地址
  corpAdd: '',
  // 本人年税后收入
  myselfIncpm: '',
  // 供养人口
  fendCent: '',
  // 本人年债务性支出
  debtExpd: '',
  // 配偶年税后收入
  parIncpm: '',
  // 家庭其他年收入
  othIncpm: '',
  // 配偶年债务性支出
  parDebtExpd: '',
  // 本人年生活保障支出
  protExpd: '',
  // 家庭对外担保额
  guarAmt: '',
  // 资产合计
  assSum: '',
  // 负债合计
  debtSum: '',
  // 操作员代码
  opr_id: '',
  // 操作员名称
  opr_name: '',
  // 操作机构代码
  opr_inst_id: '',
  // 操作机构名称
  opr_inst_name: '长春分行个贷营销中心',
  // 操作员代码
  sale_id: '',
  // 操作员名称
  sale_name: '',
  // 押品名称
  asstName: '',
  // 押品种类 "2030101-别墅2030103-商品房住宅2030104-完全产权保障住房2030105-其他居住用房2030106-不完全产权保障住房"
  asstType: '',
  // 详细地址
  address: '',
  // 建筑结构 "01-砖木 02-砖混 03-钢混 04-框架 05-钢结构 97-其他"
  archStruc: '',
  // 房屋建筑面积（单位：平方米）
  houseArea: '',
  // 房屋建筑面积（单位：平方米）
  houseArea1: '',
  // 房屋实际用途 "01-居住02-商业03-办公04-工业05-仓储97-其他"
  houseUsage: '',
  // 建筑物规划用途 "11-普通商品房12-别墅13-高档公寓14-房改房15-经适房16-限价房17-其他保障住房18-自建房19-其他类居住用房"
  archUsage: '',
  // 土地用途 "01-商业02-工业仓储03-住宅04-交通05-水域06-农用地07-办公用地08-综合用地97-其他"
  landUsage: '',
  // 土地取得方式 "01-征收02-划拨03-招标出让04-拍卖出让05-挂牌出让06-协议出让07-转让08-其他09-租赁"
  landGetMetho: '',
  // 评估价值
  evalVal: '',
  // 确认日期
  confDate: '',
  // 评估基准日
  evalDate: '',
  // 评估有效期到期日
  validDate: '',
  // 评估结果来源 "1-外部评估2-内部评估3-直接评估"
  evalMethod: '',
  // 评估方式 "1-贷前评估2-贷后重估3-贷后自动重估"
  evalWay: '',
  // 评估方法1 "01-市场法02-收益法03-成本法04-现行市价05-指数法06-基准地价法07-假设开发法08-形象进度法97-其他"
  evalMeth1: '',
  // 评估方法2 "01-市场法02-收益法03-成本法04-现行市价05-指数法06-基准地价法07-假设开发法08-形象进度法97-其他"
  evalMeth2: '',
  // 外部评估机构代码
  evalInst: '',
  // 外部评估机构名称
  evalInstName: '',
  // 评估师姓名1
  evalName1: '',
  // 评估师姓名2
  evalName2: '',
  // 确认价值
  confVal: '',
  // 产权人身份证号
  ownerCode: '',
  // 产权人名称
  ownerName: '',
  // 产权份额(%)
  ownerProp: '',
  // 确认抵质押率
  cfGuarRate: '',
  // 担保人类型 "1-个人 2-法人"
  guarType: '',
  // 担保人代码
  guarCode: '',
  // 担保人姓名
  guarName: '',
  // 是否阶段性担保 "0-否 1-是"
  isPhase: '',
  // 是否阶段性担保 "0-否 1-是"
  isPhase1: '',
  // 担保能力测算方法 "01-净收入测算法 02-净资产测算法"
  guarCalWay: '',
  // 担保额度
  guarSum: '',
  // 房屋地址及房号
  houseAddr: '',
  // 丘地号: ''
  moundNo: '',
  // 房屋交易总价（单位：元）
  price: '',
  // 本套房屋属于第几套 "1-第一套 2-第二套 3-第三套 4-第三套以上"
  houseSum: '',
  // 房贷结清情况 "4-名下无住房贷款记录 5-已结清名下住房贷款 6-有一笔住房贷款未结清 7-有两笔及以上住房贷款未结清"
  husLoclInfo: '',
  // 借款人是否本地户籍  ???
  isLocalHuji: '',
  // 借款人离婚证明登记日期
  divorceDate: '',
  // 是否普通住宅 "1-普通住宅2-非普通住宅3-其它"
  isOrdinary: '',
  // 房屋建造年份
  buildYear: '',
  // 房屋形式 "1-现房 2-期房"
  husForm: '',
  // 房屋类型 "1-房改房 2-经济适用房 3-限价房 4-商品房 5-军队经济适用房 6-军队安置房"
  husType: '',
  // 房屋是否已出租 "0-否 1-是"
  isHired: '',
  // 购房目的 "1-投资 3-自住"
  bHusAim: '',
  // 购房合同号
  buyContno: '',
  // 开发商名称
  dlpName: '',
  // 楼盘名称
  bldName: '',
  // 销(预)售许可证编号
  sellNo: '',
  // 业务品种
  optkind: '',
  // 合作项目编号
  coprjno: '',
  // 贷款金额
  loansum: '',
  // 贷款期限
  loanterm: '',
  // 特色产品
  spePdct: '',
  // 合作品种编号
  cobreNo: '',
  // 合作项目名称
  coprjName: '',
  // 首付金额
  firstPaySum: '',
  // 首付款比例
  firstPayRate: '',
  // 还款结算账号一
  account1: '',
  // 收款人户名
  payeeName: '',
  // 收款人账号
  payeeDepacc: '',
  // 收款人开户行名称名称
  payeeAccBank: '',
  // 是否公积金组合贷款"0-否 1-是"
  isFund: '',
  // 公积金贷款相关合同编号
  fundContno: '',
  // 公积金贷款金额
  fundLoanSum: '',
  // 贷款性质"11-自营常规贷款 21-公积金委托贷款"
  varchar2Kind: '',
  // 人行涉农贷款分类"00000-非涉农贷款01101-农业贷款50002-林业贷款50003-畜牧业贷款50004-渔业贷款50005-农林牧渔服务业贷款50999-农户其他生产经营贷款51101-农户助学贷款51201-农户医疗贷款51301-农户住房贷款51999-农户其他消费贷款"
  relFarmKind: '',
  // 是否信用"00000-否 10000-是"
  guarWay: '',
  // 贷款用途"01-购买住房02-购买商业用房03-购买住房和车库（位）04-购买商业用房和车库（位）05-购买车库（位）06-自建住房97-其它"
  loanUseKind: '',
  // 投向国民经济行业分类
  econindkind: '',
  // 贷款投向行业分类
  loanindkind: '',
  // 贷款用途说明
  loanuse: '',
  // 房屋套数利率类型 "1-贷款按首套利率 2-贷款按二套利率"
  houseRankRateType: '',
  // 公转商贷款利率类型 "1-商业贷款利率2-公积金贷款利率"
  atocRateType: '',
  // 利率浮动幅度
  floatRange: '',
  // 执行利率
  execRate: '',
  // 基准利率类别 "01-人民币基准利率 07-央行基础利率"
  rateKind: '',
  // 利率浮动方式 "0-浮比 1-浮点 2-不浮动"
  floatWay: '',
  // 执行利率类别 "01-固定利率/贴现率03-浮动利率04-分期特定利率"
  execRateKind: '',
  // 利率浮动周期 "01-按日02-按1个月03-按3个月04-按6个月05-按12个月06-次年1月1日07-自定义周期"
  adjRateFlag: '',
  // "还款方式 04-等额本息还款 05-等额本金递减还款"
  repayWay: '',
  // 还款类型 "0-对日还款 1-定日还款2-到期日3-周期末"
  repayKind: '',
  // 还款周期 04-月
  payCyc: '',
  // 首期还款额
  firstRepay: '',
  // 是否收取提前还款违约金 "0-否1-是"
  isGetBreaksum: '',
  // 提前还款违约金比例
  breakSumRate: '',
  // 提前还款违约金公式 "61-公式1：补偿金＝提前还款金额×补偿金比例 62-公式2：补偿金＝1个月的贷款利息 71-公式3：3年（不含3年）内提前还款计收补偿金：补偿金＝提前还款金额×补偿金比例，3年以上不收补偿金72-公式4：3年（不含3年）内提前还款计收补偿金：补偿金＝1个月的贷款利息，3年以上不收补偿金"
  bkFrmCod: '',
  // 每月房屋其他费用支出（单位：元)
  houseExp: '',
  // 收入（家庭月收入合计)
  income: '',
  // 负债支出（不含本笔贷款)（家庭月均支出)
  owes: '',
  // 本笔贷款还款额与收入之比
  loanDivIncome: '',
  // 所有负债支出(含本笔贷款)与收入之比
  deptDivIncome: '',
  // 结息周期
  intterm: '',
  //
  loanCuOvdueAmt: '',
  // 家庭年收入合计  【必录】系统自动计算
  sumincpm: '',
  // 一般个人贷款客户家庭年收入合计（毛收入）
  totalincpm: '',
  //
  loanMaxOvdueCyc: '',
  //
  loanTotalOvdueCyc: '',
  //
  lcardCuOvdueAmt: '',
  //
  lcardMaxOvdueCyc: '',
  //
  lcardTotalOvdueCyc: '',
  //
  lcardStat: '',
  // 担保额度
  guarSum1: '',
})
const rules = reactive({
  // ========================= 基本信息 =======================
  // 姓名
  cliName: [{ required: true, message: '请输入', trigger: 'blur' }],
  //  请选择出生日期
  birthday: [{ required: true, message: '请选择', trigger: 'change' }],
  // 请选择文化程度
  eduLevel: [{ required: true, message: '请选择', trigger: 'change' }],
  // 证件号码
  certNo: [
    { required: true, message: '请输入', trigger: 'blur' },
    {
      validator: checkIdCard,
      trigger: 'change',
    },
  ],
  // 联系人
  contact: [{ required: true, message: '请输入', trigger: 'blur' }],
  // 请选择 是否长期有效
  isLong: [{ required: true, message: '请选择', trigger: 'change' }],
  // 请选择 是否是主借款人
  isBorrow: [{ required: true, message: '请选择', trigger: 'change' }],
  // 请输入 有效证件地址区划
  hujiDist: [{ required: false, message: '请输入', trigger: 'blur' }],
  // 请选择长期居住地城乡属性
  addAgrFlag: [{ required: false, message: '请选择', trigger: 'change' }],
  // 请选择本地常驻人口
  isLocal: [{ required: false, message: '请选择', trigger: 'change' }],
  // 请选择性别
  gender: [{ required: true, message: '请选择', trigger: 'change' }],
  //  请选择婚姻状况
  marrySta: [{ required: true, message: '请选择', trigger: 'change' }],
  // 请选择国家和地区
  country: [{ required: true, message: '请选择', trigger: 'change' }],
  // 手机号码
  mobNo: [{ required: true, message: '请输入', trigger: 'blur' }],
  // 证件到期日期
  expireDate: [{ required: true, message: '请选择', trigger: 'change' }],
  // 共同借款人
  isCoborrow: [{ required: false, message: '请输入', trigger: 'change' }],
  // 长期居住地址
  settleAddr: [{ required: false, message: '请输入', trigger: 'blur' }],
  // 请选择居住状况
  houseSta: [{ required: false, message: '请选择', trigger: 'change' }],
  // 居住年限
  liveYear: [{ required: false, message: '请输入', trigger: 'blur' }],

  // ========================= 单位信息 =======================
  //  请选择职业经营类别
  carBusType: [{ required: true, message: '请选择', trigger: 'change' }],
  // 请选择是否是农行员工
  abcStuffFlag: [{ required: false, message: '请选择', trigger: 'change' }],
  // 请选择 个人信贷对象
  careerType: [{ required: false, message: '请选择', trigger: 'change' }],
  // 请选择 单位性质
  // corpVarchar2: [{ required: false, message: '请选择', trigger: 'change' }],
  // 请输入 单位注册地址
  corpAdd: [{ required: true, message: '请输入', trigger: 'blur' }],
  // 请选择 请选择人行涉农个人客户类别
  perClientType: [{ required: false, message: '请选择', trigger: 'change' }],
  // 请选择 私人银行客户
  isPriBank: [{ required: false, message: '请选择', trigger: 'change' }],
  // 请选择 国标职业分类
  stdJobType: [{ required: false, message: '请选择', trigger: 'change' }],
  //  请输入 单位全称
  corpName: [{ required: true, message: '请输入', trigger: 'blur' }],
  //  请输入 单位电话
  entTelNo: [
    { required: true, message: '电话号不能为空' },
    { validator: checkTel, trigger: 'blur' },
  ],
  // 请选择 职称
  title: [{ required: true, message: '请选择', trigger: 'change' }],
  // 请选择财务状况
  dutySta: [{ required: true, message: '请选择', trigger: 'change' }],

  // ========================= 收支信息 =======================
  // 本人年税后收入
  myselfIncpm: [{ required: true, message: '请输入', trigger: 'blur' }],
  // 供养人口
  fendCent: [{ required: false, message: '请输入', trigger: 'blur' }],

  // ========================= 贷款信息 =======================
  //  请选择业务品种
  optkind: [{ required: true, message: '请选择', trigger: 'change' }],
  // 贷款期限
  loanterm: [{ required: true, message: '请输入', trigger: 'blur' }],
  // 首付款比例
  firstPayRate: [{ required: true, message: '请输入', trigger: 'blur' }],
  // 还款结算账号
  account1: [{ required: false, message: '请输入', trigger: 'blur' }],
  // 收款人账号
  payeeDepacc: [{ required: false, message: '请输入', trigger: 'blur' }],
  // 请选择人行涉农贷款分类
  relFarmKind: [{ required: false, message: '请选择', trigger: 'change' }],
  // 请选择 贷款用途
  loanUseKind: [{ required: false, message: '请选择', trigger: 'change' }],
  // 请输入 贷款金额
  loansum: [{ required: true, message: '请输入', trigger: 'blur' }],
  // 请输入 首付金额
  firstPaySum: [{ required: true, message: '请输入', trigger: 'blur' }],
  // 请输入收款人 户名
  payeeName: [{ required: true, message: '请输入', trigger: 'blur' }],

  // ========================= 利率信息 =======================
  //  请选择房屋套数利率类型
  houseRankRateType: [{ required: false, message: '请选择', trigger: 'change' }],
  // 利率浮动幅度
  floatRange: [{ required: false, message: '请输入', trigger: 'blur' }],
  // 请选择执行利率类别
  execRateKind: [{ required: false, message: '请选择', trigger: 'change' }],
  // 执行利率
  execRate: [{ required: false, message: '请输入', trigger: 'blur' }],
  // 请选择利率浮动方式
  floatWay: [{ required: false, message: '请选择', trigger: 'change' }],
  // 请选择利率浮动周期
  adjRateFlag: [{ required: false, message: '请选择', trigger: 'change' }],

  // ========================= 利率信息 =======================
  //  请选择还款方式
  repayWay: [{ required: false, message: '请选择', trigger: 'change' }],
  // 请选择还款周期
  payCyc: [{ required: false, message: '请选择', trigger: 'change' }],
  // 请选择是否收取提前还款违约金
  isGetBreaksum: [{ required: false, message: '请选择', trigger: 'change' }],
  //  请选择提前还款违约金公式
  bkFrmCod: [{ required: false, message: '请选择', trigger: 'change' }],
  // 请选择 还款类型
  repayKind: [{ required: false, message: '请选择', trigger: 'change' }],
  // 首期还款额
  firstRepay: [{ required: false, message: '请输入', trigger: 'blur' }],
  // 提前还款违约金比例
  breakSumRate: [{ required: false, message: '请输入', trigger: 'blur' }],

  // ========================= 房屋信息 =======================
  //  房屋地址及房号
  houseAddr: [{ required: true, message: '请输入', trigger: 'blur' }],
  moundNo: [{ required: true, message: '请输入', trigger: 'blur' }],
  // 房屋建筑面积
  houseArea1: [{ required: true, message: '请输入', trigger: 'blur' }],
  // 请选择房贷结清情况
  husLoclInfo: [{ required: false, message: '请选择', trigger: 'change' }],
  // 房屋建造年份
  buildYear: [{ required: false, message: '请输入', trigger: 'blur' }],
  // 请选择房屋类型
  husType: [{ required: false, message: '请选择', trigger: 'change' }],
  // 房屋交易总价
  price: [{ required: true, message: '请输入', trigger: 'blur' }],
  // 请选择本套房屋属于第几套
  houseSum: [{ required: false, message: '请选择', trigger: 'change' }],
  // 请选择借款人是否本地户籍
  // isCoborrow: [{ required: true, message: '请选择', trigger: 'change' }],
  // 请选择房屋形式
  husForm: [{ required: false, message: '请选择', trigger: 'change' }],
  // 请选择房屋是否已出租
  isHired: [{ required: false, message: '请选择', trigger: 'change' }],

  // ========================= 担保物信息 =======================
  // 押品名称
  asstName: [{ required: false, message: '请选择', trigger: 'change' }],
  // 请选择建筑结构
  corpVarchar2: [{ required: false, message: '请选择', trigger: 'change' }],
  // 请选择 房屋实际用途
  houseUsage: [{ required: false, message: '请选择', trigger: 'change' }],
  // 请选择 评估结果来源
  evalMethod: [{ required: false, message: '请选择', trigger: 'change' }],
  // 确认价值
  confVal: [{ required: false, message: '请输入', trigger: 'blur' }],
  // 请选择押品种类
  // corpVarchar2: [{ required: false, message: '请选择', trigger: 'change' }],
  // 详细地址
  address: [{ required: false, message: '请输入', trigger: 'blur' }],
  // 房屋建筑面积
  houseArea: [{ required: false, message: '请输入', trigger: 'blur' }],
  // 请选择 建筑物规划用途
  archUsage: [{ required: false, message: '请选择', trigger: 'change' }],

  // ========================= 其他 =======================
  // 请选择证件类型
  certType: [{ required: true, message: '请选择', trigger: 'change' }],
})
const changeFun = (val) => {
  form.expireDate = ''
  if (val == 1) {
    form.expireDate = '99999999'
  }
}
</script>

<template>
  <!-- 大标题 -->
  <div class="tit-css jy-align-center">
    <div class="line" />
    <div>客户信息</div>
  </div>
  <!-- 小标题 -->
  <div class="small-tit">基本信息</div>
  <!-- 表单 -->
  <el-row :gutter="64" type="flex" justify="center">
    <el-col :span="12">
      <el-row type="flex" justify="end">
        <el-form ref="form" :model="form" label-width="245px" :rules="rules">
          <el-form-item label="客户姓名:" prop="cliName">
            <el-input v-model="form.cliName" placeholder="请输入姓名" />
          </el-form-item>
          <el-form-item label="出生日期:" prop="birthday">
            <el-date-picker
              v-model="form.birthday"
              value-format="yyyy-MM-dd"
              type="date"
              placeholder="请选择出生日期"
              class="date-css"
            />
          </el-form-item>
          <el-form-item label="文化程度:" prop="eduLevel">
            <el-select v-model="form.eduLevel" placeholder="请选择文化程度" clearable>
              <el-option label="大学毕业" value="21" />
              <el-option label="专科毕业" value="31" />
              <el-option label="中专毕业" value="41" />
              <el-option label="高中毕业" value="61" />
              <el-option label="初中毕业" value="71" />
              <el-option label="小学毕业" value="81" />
              <el-option label="博士研究生毕业" value="B1" />
              <el-option label="硕士研究生毕业" value="C1" />
            </el-select>
          </el-form-item>
          <el-form-item label="证件号码:" prop="certNo">
            <el-input v-model="form.certNo" placeholder="请输入证件号码" />
          </el-form-item>
          <el-form-item label="联系人:" prop="contact">
            <el-input v-model="form.contact" placeholder="请输入联系人" />
          </el-form-item>
          <el-form-item label="是否长期有效:" prop="isLong">
            <el-select v-model="form.isLong" placeholder="是/否" clearable @change="changeFun">
              <el-option label="是" value="1" />
              <el-option label="否" value="0" />
            </el-select>
          </el-form-item>
          <div v-if="form.isLong" class="small-tip" />

          <el-form-item label="是否主借款人:" prop="isBorrow">
            <el-select v-model="form.isBorrow" placeholder="请选择是否主借款人" clearable>
              <el-option label="是" value="1" />
              <el-option label="否" value="0" />
            </el-select>
          </el-form-item>
          <el-form-item label="有效证件地址区划:" prop="hujiDist">
            <el-input v-model="form.hujiDist" placeholder="请输入有效证件地址区划" />
          </el-form-item>
          <el-form-item label="长期居住地城乡属性:" prop="addAgrFlag">
            <el-select v-model="form.addAgrFlag" placeholder="请选择长期居住地城乡属性" clearable>
              <el-option label="城市地区" value="01" />
              <el-option label="农村地区" value="02" />
            </el-select>
          </el-form-item>
          <el-form-item label="是否本地常住人口:" prop="isLocal">
            <el-select v-model="form.isLocal" placeholder="请选择是否本地常住人口" clearable>
              <el-option label="是" value="1" />
              <el-option label="否" value="0" />
            </el-select>
          </el-form-item>
        </el-form>
      </el-row>
    </el-col>
    <el-col :span="12">
      <el-row type="flex" justify="start">
        <el-form ref="formone" :model="form" label-width="186px" :rules="rules">
          <el-form-item label="性别:" prop="gender">
            <el-select v-model="form.gender" placeholder="请选择性别" clearable>
              <el-option label="女" value="1" />
              <el-option label="男" value="2" />
              <el-option label="未知的性别" value="0" />
              <el-option label="未说明的性别" value="9" />
            </el-select>
          </el-form-item>

          <el-form-item label="婚姻状况:" prop="marrySta">
            <el-select v-model="form.marrySta" placeholder="请选择婚姻状况" clearable>
              <el-option label="未婚" value="1" />
              <el-option label="已婚" value="2" />
              <el-option label="丧偶" value="3" />
              <el-option label="离婚" value="4" />
              <el-option label="其它" value="9" />
            </el-select>
          </el-form-item>
          <el-form-item label="国家/地区:" prop="country">
            <el-select v-model="form.country" placeholder="请选择国家/地区" clearable>
              <el-option label="中国" value="156" />
            </el-select>
          </el-form-item>

          <el-form-item label="关系人类型:">
            <el-select v-model="form.relType" placeholder="请选择关系人类型" clearable>
              <el-option label="夫" value="0101" />
              <el-option label="妻" value="0102" />
              <el-option label="亲生子" value="0201" />
              <el-option label="女婿" value="0203" />
              <el-option label="亲生女" value="0205" />
              <el-option label="儿媳" value="0207" />
              <el-option label="孙子女" value="0301" />
              <el-option label="父亲" value="0401" />
              <el-option label="母亲" value="0402" />
              <el-option label="公婆" value="0403" />
              <el-option label="岳父母" value="0404" />
              <el-option label="祖父母" value="0501" />
              <el-option label="其他兄弟姐妹" value="0605" />
              <el-option label="其他非亲属关系" value="9701" />
              <el-option label="未婚男女朋友" value="9702" />
            </el-select>
          </el-form-item>
          <el-form-item label="手机号码:" prop="mobNo">
            <el-input v-model="form.mobNo" placeholder="请输入手机号码" />
          </el-form-item>
          <el-form-item v-if="form.isLong" label="证件到期日期:" prop="expireDate">
            <el-input
              v-if="form.isLong == '1'"
              v-model="form.expireDate"
              disabled
              placeholder="如果长期有效则填入：99999999"
            />

            <el-date-picker
              v-else
              v-model="form.expireDate"
              style="width: 100%"
              value-format="yyyy-MM-dd"
              type="date"
              placeholder="例:2050-05-05"
              class="date-css"
            />

            <div class="small-tip">(如果长期有效则填入：99999999)</div>
          </el-form-item>

          <el-form-item label="是否共同借款人:" prop="isCoborrow">
            <el-select v-model="form.isCoborrow" placeholder="请选择是否共同借款人" clearable>
              <el-option label="是" value="1" />
              <el-option label="否" value="0" />
            </el-select>
          </el-form-item>
          <el-form-item label="长期居住地地址:" prop="settleAddr">
            <el-input v-model="form.settleAddr" placeholder="请输入长期居住地地址" />
          </el-form-item>
          <el-form-item label="居住状况:" prop="houseSta">
            <el-select v-model="form.houseSta" placeholder="请选择居住状况" clearable>
              <el-option label="自有住房无按揭无抵押" value="01" />
              <el-option label="自有住房有按揭或抵押" value="02" />
              <el-option label="与父母同住" value="03" />
              <el-option label="集体宿舍" value="04" />
              <el-option label="租住" value="05" />
              <el-option label="共有住宅" value="06" />
              <el-option label="其他" value="97" />
              <el-option label="未知" value="99" />
            </el-select>
          </el-form-item>

          <el-form-item label="本地居住年限:" prop="liveYear">
            <el-input v-model="form.liveYear" placeholder="请输入本地居住年限">
              <template #append>年</template>
            </el-input>
          </el-form-item>
        </el-form></el-row
      >
    </el-col>
  </el-row>
  <!-- 小标题 -->
  <div class="small-tit mt12">单位信息</div>
  <el-row :gutter="64" type="flex" justify="center">
    <el-col :span="12">
      <el-row type="flex" justify="end">
        <el-form ref="formtwo" :model="form" label-width="245px" :rules="rules">
          <el-form-item label="职业经营类别:" prop="carBusType">
            <el-select v-model="form.carBusType" placeholder="请选择职业经营类别" clearable>
              <el-option label="工薪供职" value="1" />
            </el-select>
          </el-form-item>
          <el-form-item label="是否农行员工:" prop="abcStuffFlag">
            <el-select v-model="form.abcStuffFlag" placeholder="请选择是否农行员工" clearable>
              <el-option label="非农行员工或其家属" value="0" />
              <el-option label="是农行员工" value="1" />
              <el-option label="是农行员工配偶" value="2" />
            </el-select>
          </el-form-item>
          <el-form-item label="个人信贷对象:" prop="careerType">
            <el-select v-model="form.careerType" placeholder="请选择个人信贷对象" clearable>
              <el-option-group label="公务员">
                <el-option label="公务员" value="11" />
              </el-option-group>
              <el-option-group label="企事业职工">
                <el-option label="事业单位职工" value="21" />
                <el-option label="国有企业职工" value="22" />
                <el-option label="集体企业职工" value="23" />
                <el-option label="乡镇企业职工" value="24" />
                <el-option label="农场非种养业生产职工" value="25" />
                <el-option label="内资私营企业职工" value="26" />
                <el-option label="内资有限责任公司职工" value="27" />
                <el-option label="内资股份有限公司职工" value="28" />
                <el-option label="外资企业职工" value="29" />
                <el-option label="其他企业职工" value="2A" />
              </el-option-group>
              <el-option-group label="私营业主">
                <el-option label="私营企业主" value="31" />
                <el-option label="个体工商户" value="32" />
              </el-option-group>
              <el-option-group label="农户">
                <el-option label="普通种植户" value="41" />
                <el-option label="农场种植户" value="42" />
                <el-option label="普通养殖户" value="43" />
                <el-option label="农场养殖户" value="44" />
                <el-option label="综合经营户" value="45" />
                <el-option label="农民工" value="46" />
                <el-option label="农村个体工商户" value="47" />
                <el-option label="农村私营企业主" value="48" />
                <el-option label="林场职工" value="49" />
              </el-option-group>
              <el-option-group label="学生">
                <el-option label="学生" value="51" />
              </el-option-group>
              <el-option-group label="军人">
                <el-option label="军人" value="61" />
              </el-option-group>
              <el-option-group label="其他">
                <el-option label="其他" value="71" />
              </el-option-group>
            </el-select>
          </el-form-item>
          <el-form-item label="电子邮箱:">
            <el-input v-model="form.email" placeholder="请输入电子邮箱" />
          </el-form-item>
          <el-form-item label="其他说明:">
            <el-input v-model="form.remark" placeholder="请输入其他说明" />
          </el-form-item>
          <el-form-item label="单位电话:" prop="entTelNo">
            <el-input v-model="form.entTelNo" placeholder="请输入单位电话" />
          </el-form-item>
          <el-form-item label="单位性质:" prop="corpVarchar2">
            <el-select v-model="form.corpVarchar2" placeholder="请选择单位性质" clearable>
              <el-option label="国家机关" value="01" />
              <el-option label="经营规范、效益一般的企业" value="05" />
              <el-option label="事业单位" value="08" />
              <el-option label="国资委或省国资委直属企业" value="09" />
              <el-option label="优质上市公司（不含中小板、创投版和ST股）" value="10" />
              <el-option label="小企业" value="11" />
              <el-option label="个体商户" value="12" />
              <el-option label="其他" value="97" />
            </el-select>
          </el-form-item>
          <el-form-item label="单位国标行业分类:">
            <el-input v-model="form.corpStdType" placeholder="请输入单位国标行业分类" />
          </el-form-item>
          <el-form-item label="单位注册地址:" prop="corpAdd">
            <el-input v-model="form.corpAdd" placeholder="请输入单位注册地址" />
          </el-form-item>
        </el-form>
      </el-row>
    </el-col>
    <el-col :span="12">
      <el-row type="flex">
        <el-form ref="formthree" :model="form" label-width="186px" :rules="rules">
          <el-form-item label="人行涉农个人客户类别:" prop="perClientType">
            <el-select v-model="form.perClientType" placeholder="请选择人行涉农个人客户类别" clearable>
              <el-option label="农户" value="11" />
              <el-option label="非农户" value="12" />
              <el-option label="未认定" value="99" />
            </el-select>
          </el-form-item>
          <el-form-item label="是否私人银行客户:" prop="isPriBank">
            <el-select v-model="form.isPriBank" placeholder="请选择是否私人银行客户" clearable>
              <el-option label="是" value="1" />
              <el-option label="否" value="0" />
            </el-select>
          </el-form-item>
          <el-form-item label="国标职业分类:" prop="stdJobType">
            <el-select v-model="form.stdJobType" placeholder="请选择国标职业分类" clearable>
              <el-option label="国家机关、党群组织、企业、事业单位负责人" value="0" />
              <el-option label="专业技术人员" value="1" />
              <el-option label="办事人员和有关人员" value="3" />
              <el-option label="商业、服务业人员" value="4" />
              <el-option label="农、林、牧、渔、水利业生产人员 " value="5" />
              <el-option label="生产、运输设备操作人员及有关人员" value="6" />
              <el-option label="军人" value="X" />
              <el-option label="不便分类的其他从业人员" value="Y" />
              <el-option label="不可获知" value="Z" />
            </el-select>
          </el-form-item>
          <el-form-item label="固定电话:">
            <el-input v-model="form.teliPreFix" placeholder="请输入固定电话" />
          </el-form-item>
          <el-form-item label="单位全称:" prop="corpName">
            <el-input v-model="form.corpName" placeholder="请输入单位全称" />
          </el-form-item>
          <el-form-item label="职称:" prop="title">
            <el-select v-model="form.title" placeholder="请选择职称" clearable>
              <el-option label="初级职称" value="1" />
              <el-option label="中级职称" value="2" />
              <el-option label="高级职称" value="3" />
              <el-option label="其他" value="4" />
            </el-select>
          </el-form-item>
          <el-form-item label="职务状况:" prop="dutySta">
            <el-select v-model="form.dutySta" placeholder="请选择职务状况" clearable>
              <el-option-group label="国家机关、事业单位">
                <el-option label="厅局级及以上（或相当厅局级及以上)" value="10" />
                <el-option label="处级（或副教授、副主任医师及以上，或相当于处级)" value="11" />
                <el-option label="科级（或讲师、中高级教师、主治医师、护士长等，或相当于科级)" value="12" />
                <el-option label="科员(或初级教师、助理讲师，或相当于科员)" value="13" />
                <el-option label="其他" value="14" />
              </el-option-group>
              <el-option-group label="公司企业（含小企业）">
                <el-option label="总经理/总裁" value="21" />
                <el-option label="部门经理" value="22" />
                <el-option label="高级职员" value="23" />
                <el-option label="职员" value="24" />
                <el-option label="其他" value="25" />
              </el-option-group>
              <el-option-group label="个体商户及其它">
                <el-option label="雇主" value="31" />
                <el-option label="雇员" value="32" />
                <el-option label="其他" value="33" />
              </el-option-group>
            </el-select>
          </el-form-item>
          <el-form-item label="单位注册地行政区划:">
            <el-input v-model="form.corpDist" placeholder="请输入单位注册地行政区划" />
          </el-form-item>
        </el-form>
      </el-row>
    </el-col>
  </el-row>
  <!-- 小标题 -->
  <div class="small-tit mt12">收支信息</div>
  <el-row :gutter="64" type="flex" justify="center">
    <el-col :span="12">
      <el-row type="flex" justify="end">
        <el-form ref="formfour" :model="form" label-width="245px" :rules="rules">
          <el-form-item label="本人年税后收入:" prop="myselfIncpm">
            <el-input v-model="form.myselfIncpm" v-number="0" placeholder="请输入本人年税后收入">
              <template #append>元</template>
            </el-input>
          </el-form-item>
          <el-form-item label="本人年债务性支出:">
            <el-input v-model="form.debtExpd" v-number="0" placeholder="请输入本人年债务性支出">
              <template #append>元</template>
            </el-input>
          </el-form-item>
          <el-form-item label="家庭其他年收入:">
            <el-input v-model="form.othIncpm" v-number="0" placeholder="请输入家庭其他年收入">
              <template #append>元</template>
            </el-input>
          </el-form-item>
          <el-form-item label="本人年生活保障支出:">
            <el-input v-model="form.protExpd" v-number="0" placeholder="请输入本人年生活保障支出">
              <template #append>元</template>
            </el-input>
          </el-form-item>
          <el-form-item label="资产合计:">
            <el-input v-model="form.assSum" v-number="0" placeholder="请输入资产合计">
              <template #append>元</template>
            </el-input>
          </el-form-item>
        </el-form>
      </el-row>
    </el-col>
    <el-col :span="12">
      <el-row type="flex">
        <el-form ref="formfive" :model="form" label-width="186px" :rules="rules">
          <!-- 第二列 -->
          <el-form-item label="供养人口:" prop="fendCent">
            <el-input v-model="form.fendCent" v-number="0" placeholder="请输入供养人口" />
          </el-form-item>
          <el-form-item label="配偶年税后收入:">
            <el-input v-model="form.parIncpm" v-number="0" placeholder="请输入配偶年税后收入">
              <template #append>元</template>
            </el-input>
          </el-form-item>
          <el-form-item label="配偶年债务性支出:">
            <el-input v-model="form.parDebtExpd" v-number="0" placeholder="请输入配偶年债务性支出">
              <template #append>元</template>
            </el-input>
          </el-form-item>

          <el-form-item label="家庭对外担保额:">
            <el-input v-model="form.guarAmt" v-number="0" placeholder="请输入家庭对外担保额">
              <template #append>元</template>
            </el-input>
          </el-form-item>
          <el-form-item label="负债合计:">
            <el-input v-model="form.debtSum" v-number="0" placeholder="请输入负债合计">
              <template #append>元</template>
            </el-input>
          </el-form-item>
        </el-form>
      </el-row>
    </el-col>
  </el-row>
  <!-- 小标题 -->
  <div class="small-tit mt12">收支信息<span class="small-tit1">(商业用房&助业贷款、房抵贷-经营)</span></div>
  <el-row :gutter="64" type="flex" justify="center">
    <el-col :span="12">
      <el-row type="flex" justify="end">
        <el-form :model="form" label-width="245px">
          <el-form-item label="一般个人贷款客户家庭年收入合计:">
            <template #label>
              <div class="jy-align-center end">
                <el-tooltip effect="dark" placement="top" content="一般个人贷款客户家庭年收入合计(毛收入)">
                  <img class="icon" :src="infoIcon" />
                </el-tooltip>

                <div>一般个人贷款客户家庭年收入合计:</div>
              </div>
            </template>
            <el-input v-model="form.totalincpm" placeholder="请输入一般个人贷款客户家庭年收入合计">
              <template #append>元</template>
            </el-input>
          </el-form-item>
        </el-form>
      </el-row>
    </el-col>
    <el-col :span="12">
      <el-row type="flex">
        <el-form :model="form" label-width="186px">
          <!-- 第二列 -->
          <el-form-item label="家庭年收入合计:">
            <el-input v-model="form.sumincpm" placeholder="请输入家庭年收入合计">
              <template #append>元</template>
            </el-input>
          </el-form-item>
        </el-form>
      </el-row>
    </el-col>
  </el-row>
  <!-- 大标题 -->
  <div class="tit-css jy-align-center">
    <div class="line" />
    <div>贷款信息</div>
  </div>

  <el-row :gutter="64" type="flex" justify="center">
    <el-col :span="12">
      <el-row type="flex" justify="end">
        <el-form ref="formsix" :model="form" label-width="245px" :rules="rules">
          <!-- 第三列 -->
          <el-form-item label="业务品种:" prop="optkind">
            <el-select v-model="form.optkind" placeholder="请选择业务品种" clearable>
              <el-option label="一手房贷款" value="A5101" />
              <el-option label="二手房贷款" value="A5102" />
              <el-option label="一手房农民安家贷" value="A5103" />
              <el-option label="二手房农民安家贷" value="A5104" />
            </el-select>
          </el-form-item>
          <el-form-item label="合作品种编号:">
            <el-input v-model="form.cobreNo" placeholder="请输入合作品种编号" />
          </el-form-item>
          <el-form-item label="合作项目名称:">
            <el-input v-model="form.coprjName" placeholder="请输入合作项目名称" />
          </el-form-item>
          <el-form-item label="贷款期限:" prop="loanterm">
            <el-input v-model="form.loanterm" v-number="0" placeholder="请输入贷款期限">
              <template #append>月</template>
            </el-input>
          </el-form-item>
          <el-form-item label="首付款比例:" prop="firstPayRate">
            <el-input v-model="form.firstPayRate" placeholder="请输入首付款比例" />
          </el-form-item>
          <el-form-item label="还款结算账号:" prop="account1">
            <el-input v-model="form.account1" placeholder="请输入还款结算账号" />
          </el-form-item>
          <el-form-item label="收款人账号:" prop="payeeDepacc">
            <el-input v-model="form.payeeDepacc" placeholder="请输入收款人账号" />
          </el-form-item>

          <el-form-item label="是否公积金组合贷款:">
            <el-select v-model="form.isFund" placeholder="请选择是否公积金组合贷款" clearable>
              <el-option label="是" value="1" />
              <el-option label="否" value="0" />
            </el-select>
          </el-form-item>
          <el-form-item label="公积金贷款金额:">
            <el-input v-model="form.fundLoanSum" placeholder="请选择公积金贷款金额" />
          </el-form-item>
          <el-form-item label="人行涉农贷款分类:" prop="relFarmKind">
            <el-select v-model="form.relFarmKind" placeholder="请选择人行涉农贷款分类" clearable>
              <el-option label="非涉农贷款" value="00000" />
              <el-option label="农业贷款" value="01101" />
              <el-option label="林业贷款" value="50002" />
              <el-option label="畜牧业贷款" value="50003" />
              <el-option label="渔业贷款" value="50004" />
              <el-option label="农林牧渔服务业贷款" value="50005" />
              <el-option label="农户其他生产经营贷款" value="50999" />
              <el-option label="农户助学贷款" value="51101" />
              <el-option label="农户医疗贷款" value="51201" />
              <el-option label="农户住房贷款" value="51301" />
              <el-option label="农户其他消费贷款" value="51999" />
            </el-select>
          </el-form-item>
          <el-form-item label="贷款用途:" prop="loanUseKind">
            <el-select v-model="form.loanUseKind" placeholder="请选择贷款用途" clearable>
              <el-option label="购买住房" value="01" />
              <el-option label="购买商业用房" value="02" />
              <el-option label="购买住房和车库（位）" value="03" />
              <el-option label="购买商业用房和车库（位）" value="04" />
              <el-option label="购买车库（位）" value="05" />
              <el-option label="自建住房" value="06" />
              <el-option label="其它" value="97" />
            </el-select>
          </el-form-item>
        </el-form>
      </el-row>
    </el-col>
    <el-col :span="12">
      <el-row type="flex">
        <el-form ref="formseven" :model="form" label-width="186px" :rules="rules">
          <!-- 第四列 -->
          <el-form-item label="特色产品:">
            <el-input v-model="form.spePdct" placeholder="请输入特色产品" />
          </el-form-item>
          <el-form-item label="合作项目编号:">
            <el-input v-model="form.coprjno" placeholder="请输入合作项目编号" />
          </el-form-item>
          <el-form-item label="贷款金额:" prop="loansum">
            <el-input v-model="form.loansum" v-number="0" placeholder="请输入贷款金额">
              <template #append>元</template>
            </el-input>
          </el-form-item>

          <el-form-item label="首付金额:" prop="firstPaySum">
            <el-input v-model="form.firstPaySum" v-number="0" placeholder="请选择首付金额">
              <template #append>元</template>
            </el-input>
          </el-form-item>

          <el-form-item label="收款人户名:" prop="payeeName">
            <el-input v-model="form.payeeName" placeholder="请输入收款人户名" />
          </el-form-item>
          <el-form-item label="收款人开户行名称名称:">
            <el-input v-model="form.payeeAccBank" placeholder="请输入收款人开户行名称名称" />
          </el-form-item>

          <el-form-item label="公积金贷款相关合同编号:">
            <el-input v-model="form.fundContno" placeholder="请输入公积金贷款相关合同编号" />
          </el-form-item>

          <el-form-item label="贷款性质:">
            <el-select v-model="form.varchar2Kind" placeholder="请选择贷款性质" clearable>
              <el-option label="自营常规贷款" value="11" />
              <el-option label="公积金委托贷款" value="21" />
            </el-select>
          </el-form-item>

          <el-form-item label="是否信用:">
            <el-select v-model="form.guarWay" placeholder="请选择是否信用" clearable>
              <el-option label="是" value="10000" />
              <el-option label="否" value="00000" />
            </el-select>
          </el-form-item>
        </el-form>
      </el-row>
    </el-col>
  </el-row>
  <div class="small-tit mt12">贷款信息<span class="small-tit1">(商用房&助业贷款、房抵贷-经营)</span></div>
  <el-row :gutter="64" type="flex" justify="center">
    <el-col :span="12">
      <el-row type="flex" justify="end">
        <el-form :model="form" label-width="245px">
          <!-- 第五列 -->
          <el-form-item label="投向国民经济行业分类:">
            <el-input v-model="form.econindkind" placeholder="请输入投向国民经济行业分类" />
          </el-form-item>
          <el-form-item label="贷款投向行业分类:">
            <el-input v-model="form.loanindkind" placeholder="请输入贷款投向行业分类" />
          </el-form-item>
        </el-form>
      </el-row>
    </el-col>
    <el-col :span="12">
      <el-row type="flex">
        <el-form :model="form" label-width="186px">
          <!-- 第六列 -->
          <el-form-item label="贷款用途说明:">
            <el-input v-model="form.loanuse" placeholder="请输入贷款用途说明" />
          </el-form-item>
        </el-form>
      </el-row>
    </el-col>
  </el-row>
  <!-- 大标题 -->
  <div class="tit-css jy-align-center">
    <div class="line" />
    <div>利率信息</div>
  </div>
  <el-row :gutter="64" type="flex" justify="center">
    <el-col :span="12">
      <el-row type="flex" justify="end">
        <el-form ref="formehgit" :model="form" label-width="245px" :rules="rules">
          <el-form-item label="房屋套数利率类型:" prop="houseRankRateType">
            <el-select v-model="form.houseRankRateType" placeholder="请选择房屋套数利率类型" clearable>
              <el-option label="贷款按首套利率" value="1" />
              <el-option label="贷款按二套利率" value="2" />
            </el-select>
          </el-form-item>
          <el-form-item label="利率浮动幅度:" prop="floatRange">
            <el-input v-model="form.floatRange" placeholder="请输入利率浮动幅度">
              <template #append>%</template>
            </el-input>
          </el-form-item>
          <el-form-item label="基准利率类别:">
            <el-select v-model="form.rateKind" placeholder="请选择基准利率类别" clearable>
              <el-option label="人民币基准利率" value="01" />
              <el-option label="央行基础利率" value="7" />
            </el-select>
          </el-form-item>
          <el-form-item label="执行利率类别:" prop="execRateKind">
            <el-select v-model="form.execRateKind" placeholder="请选择执行利率类别" clearable>
              <el-option label="固定利率/贴现率" value="01" />
              <el-option label="浮动利率" value="03" />
              <el-option label="分期特定利率" value="04" />
            </el-select>
          </el-form-item>
        </el-form>
      </el-row>
    </el-col>
    <el-col :span="12">
      <el-row type="flex">
        <el-form ref="formnight" :model="form" label-width="186px" :rules="rules">
          <el-form-item label="公转商贷款利率类型:">
            <el-select v-model="form.atocRateType" placeholder="请选择公转商贷款利率类型" clearable>
              <el-option label="商业贷款利率" value="1" />
              <el-option label="公积金贷款利率" value="2" />
            </el-select>
          </el-form-item>
          <el-form-item label="执行利率:" prop="execRate">
            <el-input v-model="form.execRate" placeholder="请输入执行利率" />
          </el-form-item>
          <el-form-item label="利率浮动方式:" prop="floatWay">
            <el-select v-model="form.floatWay" placeholder="请选择利率浮动方式" clearable>
              <el-option label="浮比" value="0" />
              <el-option label="浮点" value="1" />
              <el-option label="不浮动" value="2" />
            </el-select>
          </el-form-item>
          <el-form-item label="利率浮动周期:" prop="adjRateFlag">
            <el-select v-model="form.adjRateFlag" placeholder="请选择利率浮动周期" clearable>
              <el-option label="按日" value="01" />
              <el-option label="按1个月" value="02" />
              <el-option label="按3个月" value="03" />
              <el-option label="按6个月" value="04" />
              <el-option label="按12个月" value="05" />
              <el-option label="次年1月1日" value="06" />
              <el-option label="自定义周期" value="07" />
            </el-select>
          </el-form-item>
        </el-form>
      </el-row>
    </el-col>
  </el-row>
  <!-- 大标题 -->
  <div class="tit-css jy-align-center">
    <div class="line" />
    <div>还款信息</div>
  </div>
  <el-row :gutter="64" type="flex" justify="center">
    <el-col :span="12">
      <el-row type="flex" justify="end">
        <el-form ref="formthe" :model="form" label-width="245px" :rules="rules">
          <el-form-item label="还款方式:" prop="repayWay">
            <el-select v-model="form.repayWay" placeholder="请选择还款方式" clearable>
              <el-option label="等额本息还款" value="04" />
              <el-option label="等额本金递减还款" value="05" />
            </el-select>
          </el-form-item>
          <el-form-item label="还款周期:" prop="payCyc">
            <el-select v-model="form.payCyc" placeholder="请选择还款周期" clearable>
              <el-option label="月" value="04" />
            </el-select>
          </el-form-item>
          <el-form-item label="是否收取提前还款违约金:" prop="isGetBreaksum">
            <el-select v-model="form.isGetBreaksum" placeholder="请选择是否收取提前还款违约金" clearable>
              <el-option label="是" value="1" />
              <el-option label="否" value="0" />
            </el-select>
          </el-form-item>
          <el-form-item label="提前还款违约金公式:" prop="bkFrmCod">
            <el-select v-model="form.bkFrmCod" placeholder="请选择提前还款违约金公式" clearable>
              <el-option label="公式1：补偿金＝提前还款金额×补偿金比例" value="61" />
              <el-option label="公式2：补偿金＝1个月的贷款利息" value="62" />
              <el-option
                label="3年（不含3年）内提前还款计收补偿金：补偿金＝提前还款金额×补偿金比例，3年以上不收补偿金72-公式4：3年（不含3年）内提前还款计收补偿金：补偿金＝1个月的贷款利息，3年以上不收补偿金"
                value="71"
              />
            </el-select>
          </el-form-item>
          <el-form-item label="负债支出:">
            <template #label>
              <div class="jy-align-center end">
                <el-tooltip effect="dark" content="负债支出(不含本笔贷款)(家庭月均支出)" placement="top">
                  <img class="icon" :src="infoIcon" />
                </el-tooltip>

                <div>负债支出:</div>
              </div>
            </template>
            <el-input v-model="form.owes" placeholder="请输入债支出(不含本笔贷款)(家庭月均支出)">
              <template #append>元</template>
            </el-input>
          </el-form-item>
          <el-form-item label="所有负债支出与收入之比:">
            <template #label>
              <div class="jy-align-center end">
                <el-tooltip effect="dark" content="所有负债支出(含本笔贷款)与收入之比" placement="top">
                  <img class="icon" :src="infoIcon" />
                </el-tooltip>

                <div>所有负债支出与收入之比:</div>
              </div>
            </template>
            <el-input v-model="form.deptDivIncome" placeholder="请输入所有负债支出(含本笔贷款)与收入之比" />
          </el-form-item>
        </el-form>
      </el-row>
    </el-col>
    <el-col :span="12">
      <el-row type="flex">
        <el-form ref="formeleven" :model="form" label-width="186px" :rules="rules">
          <el-form-item label="还款类型:" prop="repayKind">
            <el-select v-model="form.repayKind" placeholder="请选择还款类型" clearable>
              <el-option label="对日还款" value="0" />
              <el-option label="定日还款" value="1" />
              <el-option label="到期日" value="2" />
              <el-option label="周期末" value="3" />
            </el-select>
          </el-form-item>
          <el-form-item label="首期还款额:" prop="firstRepay">
            <el-input v-model="form.firstRepay" placeholder="请输入首期还款额" />
          </el-form-item>
          <el-form-item label="提前还款违约金比例" prop="breakSumRate">
            <el-input v-model="form.breakSumRate" placeholder="请输入提前还款违约金比例" />
          </el-form-item>
          <el-form-item label="每月房屋其他费用支出">
            <el-input v-model="form.houseExp" placeholder="请输入每月房屋其他费用支出">
              <template #append>元</template>
            </el-input>
          </el-form-item>
          <el-form-item label="收入:">
            <template #label>
              <div class="jy-align-center end">
                <el-tooltip effect="dark" content="收入(家庭月收入合计)" placement="top">
                  <img class="icon" :src="infoIcon" />
                </el-tooltip>

                <div>收入:</div>
              </div>
            </template>
            <el-input v-model="form.income" placeholder="请输入收入(家庭月收入合计)">
              <template #append>元</template>
            </el-input>
          </el-form-item>

          <el-form-item label="本笔贷款还款额与收入之比:">
            <el-input v-model="form.loanDivIncome" placeholder="请输入本笔贷款还款额与收入之比" />
          </el-form-item>
        </el-form>
      </el-row>
    </el-col>
  </el-row>
  <div class="small-tit mt12">还款信息<span class="small-tit1">(消费贷&助业贷款、房抵贷-经营)</span></div>
  <el-row :gutter="64" type="flex" justify="center">
    <el-col :span="12">
      <el-row type="flex" justify="end">
        <el-form :model="form" label-width="245px">
          <!-- 第11列 -->
          <el-form-item label="结息周期:">
            <el-input v-model="form.intterm" placeholder="请输入结息周期">
              <template #append>月</template>
            </el-input>
          </el-form-item>
        </el-form>
      </el-row>
    </el-col>
    <el-col :span="12">
      <el-row type="flex" />
    </el-col>
  </el-row>
  <!-- 大标题 -->
  <div class="tit-css jy-align-center">
    <div class="line" />
    <div>房屋信息</div>
  </div>
  <el-row :gutter="64" type="flex" justify="center">
    <el-col :span="12">
      <el-row type="flex" justify="end">
        <el-form ref="formtwelve" :model="form" label-width="245px" :rules="rules">
          <el-form-item label="房屋地址及房号:" prop="houseAddr">
            <el-input v-model="form.houseAddr" placeholder="请输入房屋地址及房号" />
          </el-form-item>
          <el-form-item label="丘地号:" prop="moundNo">
            <el-input v-model="form.moundNo" placeholder="请输入丘地号" />
          </el-form-item>
          <el-form-item label="房屋建筑面积:" prop="houseArea1">
            <el-input v-model="form.houseArea1" placeholder="请输入房屋建筑面积">
              <template #append>m²</template>
            </el-input>
          </el-form-item>
          <el-form-item label="房贷结清情况:" prop="husLoclInfo">
            <el-select v-model="form.husLoclInfo" placeholder="请选择房贷结清情况" clearable>
              <el-option label="名下无住房贷款记录" value="4" />
              <el-option label="已结清名下住房贷款" value="5" />
              <el-option label="有一笔住房贷款未结清" value="6" />
              <el-option label="有两笔及以上住房贷款未结清" value="7" />
            </el-select>
          </el-form-item>
          <el-form-item label="借款人离婚证明登记日期:">
            <el-date-picker
              v-model="form.divorceDate"
              style="width: 100%"
              value-format="yyyy-MM-dd"
              type="date"
              placeholder="请选择借款人离婚证明登记日期"
              class="date-css"
            />
          </el-form-item>
          <el-form-item label="房屋建造年份:" prop="buildYear">
            <el-input v-model="form.buildYear" placeholder="请输入房屋建造年份" />
          </el-form-item>
          <el-form-item label="房屋类型:" prop="husType">
            <el-select v-model="form.husType" placeholder="请选择房屋类型" clearable>
              <el-option label="房改房" value="1" />
              <el-option label="经济适用房" value="2" />
              <el-option label="限价房" value="3" />
              <el-option label="商品房" value="4" />
              <el-option label="军队经济适用房" value="5" />
              <el-option label="军队安置房" value="6" />
            </el-select>
          </el-form-item>
          <el-form-item label="购房目的:">
            <el-select v-model="form.bHusAim" placeholder="请选择购房目的" clearable>
              <el-option label="投资" value="1" />
              <el-option label="自住" value="3" />
            </el-select>
          </el-form-item>
          <el-form-item label="开发商名称:">
            <el-input v-model="form.dlpName" placeholder="请输入开发商名称" />
          </el-form-item>
          <el-form-item label="销(预)售许可证编号">
            <el-input v-model="form.sellNo" placeholder="请输入销(预)售许可证编号" />
          </el-form-item>
        </el-form>
      </el-row>
    </el-col>
    <el-col :span="12">
      <el-row type="flex">
        <el-form ref="formthirteen" :model="form" label-width="186px" :rules="rules">
          <el-form-item label="房屋交易总价:" prop="price">
            <el-input v-model="form.price" v-number="0" placeholder="请输入房屋交易总价">
              <template #append>元</template>
            </el-input>
          </el-form-item>
          <el-form-item label="本套房屋属于第几套" prop="houseSum">
            <el-select v-model="form.houseSum" placeholder="请选择本套房屋属于第几套" clearable>
              <el-option label="第一套" value="1" />
              <el-option label="第二套" value="2" />
              <el-option label="第三套" value="3" />
              <el-option label="第三套以上" value="4" />
            </el-select>
          </el-form-item>
          <el-form-item label="借款人是否本地户籍:" prop="isCoborrow">
            <el-select v-model="form.isCoborrow" placeholder="请选择借款人是否本地户籍" clearable>
              <el-option label="是" value="1" />
              <el-option label="否" value="0" />
            </el-select>
          </el-form-item>
          <el-form-item label="是否普通住宅:">
            <el-select v-model="form.isOrdinary" placeholder="请选择是否普通住宅" clearable>
              <el-option label="普通住宅" value="1" />
              <el-option label="非普通住宅" value="2" />
              <el-option label="其它" value="3" />
            </el-select>
          </el-form-item>

          <el-form-item label="房屋形式:" prop="husForm">
            <el-select v-model="form.husForm" placeholder="请选择房屋形式" clearable>
              <el-option label="现房" value="1" />
              <el-option label="期房" value="2" />
            </el-select>
          </el-form-item>
          <el-form-item label="房屋是否已出租:" prop="isHired">
            <el-select v-model="form.isHired" placeholder="请选择房屋是否已出租" clearable>
              <el-option label="是" value="1" />
              <el-option label="否" value="0" />
            </el-select>
          </el-form-item>

          <el-form-item label="购房合同号:">
            <el-input v-model="form.buyContno" placeholder="请输入购房合同号" />
          </el-form-item>

          <el-form-item label="楼盘名称:">
            <el-input v-model="form.bldName" placeholder="请输入楼盘名称" />
          </el-form-item>
        </el-form>
      </el-row>
    </el-col>
  </el-row>
  <!-- 大标题 -->
  <div class="tit-css jy-align-center">
    <div class="line" />
    <div>担保物信息</div>
  </div>
  <el-row :gutter="64" type="flex" justify="center">
    <el-col :span="12">
      <el-row type="flex" justify="end">
        <el-form ref="formfiveteen" :model="form" label-width="245px" :rules="rules">
          <el-form-item label="押品名称:" prop="asstName">
            <el-input v-model="form.asstName" placeholder="请输入押品名称" />
          </el-form-item>
          <el-form-item label="建筑结构:" prop="corpVarchar2">
            <el-select v-model="form.corpVarchar2" placeholder="请选择建筑结构" clearable>
              <el-option label="砖木" value="01" />
              <el-option label="砖混" value="02" />
              <el-option label="钢混" value="03" />
              <el-option label="框架" value="04" />
              <el-option label="钢结构" value="05" />
              <el-option label="其他" value="97" />
            </el-select>
          </el-form-item>
          <el-form-item label="房屋实际用途:" prop="houseUsage">
            <el-select v-model="form.houseUsage" placeholder="请选择房屋实际用途" clearable>
              <el-option label="居住" value="01" />
              <el-option label="商业" value="02" />
              <el-option label="办公" value="03" />
              <el-option label="工业" value="04" />
              <el-option label="仓储" value="05" />
              <el-option label="其他" value="97" />
            </el-select>
          </el-form-item>
          <el-form-item label="土地用途:">
            <el-select v-model="form.landUsage" placeholder="请选择土地用途" clearable>
              <el-option label="商业" value="01" />
              <el-option label="工业仓储" value="02" />
              <el-option label="住宅" value="03" />
              <el-option label="交通" value="04" />
              <el-option label="水域" value="05" />
              <el-option label="农用地" value="06" />
              <el-option label="办公用地" value="07" />
              <el-option label="综合用地" value="08" />
              <el-option label="其他" value="97" />
            </el-select>
          </el-form-item>
          <el-form-item label="评估价值:">
            <el-input v-model="form.evalVal" placeholder="请输入评估价值">
              <template #append>元</template>
            </el-input>
          </el-form-item>
          <el-form-item label="评估基准日:">
            <el-date-picker
              v-model="form.evalDate"
              style="width: 100%"
              value-format="yyyy-MM-dd"
              type="date"
              placeholder="请选择评估基准日"
              class="date-css"
            />
          </el-form-item>
          <el-form-item label="评估结果来源:" prop="evalMethod">
            <el-select v-model="form.evalMethod" placeholder="请选择评估结果来源" clearable>
              <el-option label="外部评估" value="1" />
              <el-option label="内部评估" value="2" />
              <el-option label="直接评估" value="3" />
            </el-select>
          </el-form-item>
          <el-form-item label="评估方法1:">
            <el-select v-model="form.evalMeth1" placeholder="请选择评估方法1" clearable>
              <el-option label="市场法" value="01" />
              <el-option label="收益法" value="02" />
              <el-option label="成本法" value="03" />
              <el-option label="现行市价" value="04" />
              <el-option label="指数法" value="05" />
              <el-option label="基准地价法" value="06" />
              <el-option label="假设开发法" value="07" />
              <el-option label="形象进度法" value="08" />
              <el-option label="其他" value="97" />
            </el-select>
          </el-form-item>
          <el-form-item label="外部评估机构代码:">
            <el-input v-model="form.evalInst" placeholder="请输入外部评估机构代码" />
          </el-form-item>
          <el-form-item label="评估师姓名1:">
            <el-input v-model="form.evalName1" placeholder="请输入评估师姓名1" />
          </el-form-item>
          <el-form-item label="确认价值:" prop="confVal">
            <el-input v-model="form.confVal" placeholder="请输入确认价值">
              <template #append>元</template>
            </el-input>
          </el-form-item>

          <el-form-item label="产权人名称:">
            <el-input v-model="form.ownerName" placeholder="请输入产权人名称" />
          </el-form-item>
          <el-form-item label="确认抵质押率:">
            <el-input v-model="form.cfGuarRate" placeholder="请输入确认抵质押率" />
          </el-form-item>
        </el-form>
      </el-row>
    </el-col>
    <el-col :span="12">
      <el-row type="flex">
        <el-form ref="formsixteen" :model="form" label-width="186px" :rules="rules">
          <el-form-item label="押品种类:" prop="corpVarchar2">
            <el-select v-model="form.corpVarchar2" placeholder="请选择押品种类" clearable>
              <el-option label="别墅" value="2030101" />
              <el-option label="商品房住宅" value="2030103" />
              <el-option label="完全产权保障住房" value="2030104" />
              <el-option label="其他居住用房" value="2030105" />
              <el-option label="不完全产权保障住房" value="2030106" />
            </el-select>
          </el-form-item>
          <el-form-item label="详细地址:" prop="address">
            <el-input v-model="form.address" placeholder="请输入详细地址" />
          </el-form-item>
          <el-form-item label="房屋建筑面积:" prop="houseArea">
            <el-input v-model="form.houseArea" placeholder="请输入房屋建筑面积">
              <template #append>m²</template>
            </el-input>
          </el-form-item>

          <el-form-item label="建筑物规划用途:" prop="archUsage">
            <el-select v-model="form.archUsage" placeholder="请选择建筑物规划用途" clearable>
              <el-option label="普通商品房" value="11" />
              <el-option label="别墅" value="12" />
              <el-option label="高档公寓" value="13" />
              <el-option label="房改房" value="14" />
              <el-option label="经适房" value="15" />
              <el-option label="限价房" value="16" />
              <el-option label="其他保障住房" value="17" />
              <el-option label="自建房" value="18" />
              <el-option label="其他类居住用房" value="19" />
            </el-select>
          </el-form-item>
          <el-form-item label="土地取得方式:">
            <el-select v-model="form.landGetMetho" placeholder="请选择土地取得方式" clearable>
              <el-option label="征收" value="01" />
              <el-option label="划拨" value="02" />
              <el-option label="招标出让" value="03" />
              <el-option label="拍卖出让" value="04" />
              <el-option label="挂牌出让" value="05" />
              <el-option label="协议出让" value="06" />
              <el-option label="转让" value="07" />
              <el-option label="其他" value="08" />
              <el-option label="租赁" value="09" />
            </el-select>
          </el-form-item>
          <el-form-item label="确认日期:">
            <el-date-picker
              v-model="form.confDate"
              style="width: 100%"
              value-format="yyyy-MM-dd"
              type="date"
              placeholder="请选择确认日期"
              class="date-css"
            />
          </el-form-item>
          <el-form-item label="评估有效期到期日:">
            <el-date-picker
              v-model="form.validDate"
              style="width: 100%"
              value-format="yyyy-MM-dd"
              type="date"
              placeholder="请选择评估有效期到期日"
              class="date-css"
            />
          </el-form-item>
          <el-form-item label="评估方式:">
            <el-select v-model="form.evalWay" placeholder="请选择评估方式" clearable>
              <el-option label="贷前评估" value="1" />
              <el-option label="贷后重估" value="2" />
              <el-option label="贷后自动重估" value="3" />
            </el-select>
          </el-form-item>

          <el-form-item label="评估方法2:">
            <el-select v-model="form.evalMeth2" placeholder="请选择评估方法2" clearable>
              <el-option label="市场法" value="01" />
              <el-option label="收益法" value="02" />
              <el-option label="成本法" value="03" />
              <el-option label="现行市价" value="04" />
              <el-option label="指数法" value="05" />
              <el-option label="基准地价法" value="06" />
              <el-option label="假设开发法" value="07" />
              <el-option label="形象进度法" value="08" />
              <el-option label="其他" value="97" />
            </el-select>
          </el-form-item>
          <el-form-item label="外部评估机构名称:">
            <el-input v-model="form.evalInstName" placeholder="请输入外部评估机构名称" />
          </el-form-item>
          <el-form-item label="评估师姓名2:">
            <el-input v-model="form.evalName2" placeholder="请输入评估师姓名2" />
          </el-form-item>
          <el-form-item label="产权人身份证号:">
            <el-input v-model="form.ownerCode" placeholder="请输入产权人身份证号" />
          </el-form-item>

          <el-form-item label="产权份额:">
            <el-input v-model="form.ownerProp" placeholder="请输入产权份额"> <template #append>%</template></el-input>
          </el-form-item>
          <el-form-item label="是否阶段性担保:">
            <el-select v-model="form.guarType" placeholder="请选择是否阶段性担保" clearable>
              <el-option label="是" value="1" />
              <el-option label="否" value="0" />
            </el-select>
          </el-form-item>
          <el-form-item label="担保额度:">
            <el-input v-model="form.guarSum" placeholder="请输入担保额度">
              <template #append>元</template>
            </el-input>
          </el-form-item>
        </el-form>
      </el-row>
    </el-col>
  </el-row>
  <!-- 大标题 -->
  <div class="tit-css jy-align-center">
    <div class="line" />
    <div>担保人信息</div>
  </div>
  <el-row :gutter="64" type="flex" justify="center">
    <el-col :span="12">
      <el-row type="flex" justify="end">
        <el-form :model="form" label-width="245px">
          <el-form-item label="担保人类型:">
            <el-select v-model="form.guarType" placeholder="请选择担保人类型" clearable>
              <el-option label="个人" value="1" />
              <el-option label="法人" value="2" />
            </el-select>
          </el-form-item>

          <el-form-item label="担保人名称:">
            <el-input v-model="form.guarName" placeholder="请输入担保人名称" />
          </el-form-item>
          <!-- TODO:没有这个字段 -->
          <el-form-item label="是否阶段性担保:">
            <el-select v-model="form.guarType1" placeholder="请选择是否阶段性担保" clearable>
              <el-option label="是" value="1" />
              <el-option label="否" value="0" />
            </el-select>
          </el-form-item>
          <el-form-item label="担保额度:">
            <el-input v-model="form.guarSum1" placeholder="请输入担保额度">
              <template #append>元</template>
            </el-input>
          </el-form-item>
        </el-form>
      </el-row>
    </el-col>
    <el-col :span="12">
      <el-row type="flex">
        <el-form :model="form" label-width="186px">
          <el-form-item label="担保人代码:">
            <el-input v-model="form.guarCode" placeholder="请输入担保人代码" />
          </el-form-item>
          <el-form-item label="担保能力测算方法:">
            <el-select v-model="form.guarCalWay" placeholder="请选择担保能力测算方法" clearable>
              <el-option label="净收入测算法" value="01" />
              <el-option label="净资产测算法" value="02" />
            </el-select>
          </el-form-item>
        </el-form>
      </el-row>
    </el-col>
  </el-row>
  <!-- 大标题 -->
  <!-- <div class="tit-css jy-align-center">
      <div class="line"></div>
      <div>
        循环额度信息<span class="tit-css1">(消费贷&助业贷款、房抵贷-经营)</span>
      </div>
    </div> -->

  <!-- 大标题 -->
  <div class="tit-css jy-align-center">
    <div class="line" />
    <div>其他</div>
  </div>
  <el-row :gutter="64" type="flex" justify="center">
    <el-col :span="12">
      <el-row type="flex" justify="end">
        <el-form ref="formfourteen" :model="form" label-width="245px" :rules="rules">
          <el-form-item label="长期居住地区划:">
            <el-input v-model="form.settleDist" placeholder="请输入长期居住地区划" />
          </el-form-item>
          <el-form-item label="有效证件详细地址:">
            <el-input v-model="form.hujiAddr" placeholder="请输入有效证件详细地址" />
          </el-form-item>
          <el-form-item label="证件类型:" prop="certType">
            <el-select v-model="form.certType" placeholder="请选择证件类型">
              <el-option label="居民身份证" value="110001" />
            </el-select>
          </el-form-item>
          <el-form-item label="操作员代码:">
            <el-input v-model="form.opr_id" placeholder="请输入操作员代码" />
          </el-form-item>
          <el-form-item label="操作员名称:">
            <el-input v-model="form.opr_name" placeholder="请输入操作员名称" />
          </el-form-item>
        </el-form>
      </el-row>
    </el-col>
    <el-col :span="12">
      <el-row type="flex">
        <el-form :model="form" label-width="186px">
          <el-form-item label="操作机构代码:">
            <el-input v-model="form.opr_inst_id" placeholder="请输入操作机构代码" />
          </el-form-item>
          <el-form-item label="操作机构名称:">
            <el-input v-model="form.opr_inst_name" readonly placeholder="请输入操作机构名称" />
          </el-form-item>
          <el-form-item label="操作员代码:">
            <el-input v-model="form.sale_id" placeholder="请输入操作员代码" />
          </el-form-item>
          <el-form-item label="操作员名称:">
            <el-input v-model="form.sale_name" placeholder="请输入操作员名称" />
          </el-form-item>
        </el-form>
      </el-row>
    </el-col>
  </el-row>
  <div class="jy-justify-end">
    <el-button @click="emits('close')">取 消</el-button>
    <el-button type="primary">确 定</el-button>
  </div>
</template>

<style lang="scss" scoped>
.icon {
  width: 16px;
  height: 16px;
  margin-right: 3px;
}
// 大标题
.tit-css {
  margin-top: 32px;
  margin-bottom: 40px;
  height: 48px;
  background: #f2f5f7;
  border-radius: 2px;
  font-size: 16px;
  font-weight: 600;
  color: #1f2329;
  line-height: 24px;
  padding: 0 24px;
  .line {
    width: 4px;
    height: 16px;
    background: #3370ff;
    border-radius: 1px;
    margin-right: 12px;
  }
}
.tit-css1 {
  color: #989ea6;
}
// 小标题
.small-tit {
  font-size: 14px;
  font-weight: 600;
  color: #1f2329;
  line-height: 22px;
  margin-bottom: 32px;
  padding-left: 64px;
}
.small-tit1 {
  color: #989ea6;
}
.small-tip {
  font-size: 12px;
  height: 20px;
  font-weight: 400;
  color: #989ea6;
  line-height: 20px;
  margin-top: 8px;
}
.mt12 {
  margin-top: 12px;
}
//表单样式
.el-form-item {
  margin: 0 0 28px 0;
}
.el-input {
  width: 280px;
  height: 36px;
}
.el-input__inner {
  border-radius: 2px;
  border: 1px solid #dadee9;
  padding: 0 12px;
}
.el-input__inner::placeholder {
  font-size: 14px;
  font-weight: 400;
  color: #c3ccd9;
}
.after-css {
  &:after {
    content: '年';
    height: 22px;
    font-size: 14px;
    font-weight: 400;
    color: #646a73;

    position: absolute;
    padding-left: 8px;
  }
}
.after-css1 {
  &:after {
    content: '元';
    height: 22px;
    font-size: 14px;
    font-weight: 400;
    color: #646a73;

    position: absolute;
    padding-left: 8px;
  }
}
.after-css2 {
  &:after {
    content: '月';
    height: 22px;
    font-size: 14px;
    font-weight: 400;
    color: #646a73;

    position: absolute;
    padding-left: 8px;
  }
}
.after-css3 {
  &:after {
    content: '㎡';
    height: 22px;
    font-size: 14px;
    font-weight: 400;
    color: #646a73;

    position: absolute;
    padding-left: 8px;
  }
}
.after-css4 {
  &:after {
    content: '%';
    height: 22px;
    font-size: 14px;
    font-weight: 400;
    color: #646a73;

    position: absolute;
    padding-left: 8px;
  }
}
.size-select {
  width: 280px;
  .el-input--suffix {
    height: 36px;
    font-size: 14px;
    color: #595959;
    border-radius: 2px;
    .el-input__inner {
      width: 100%;
      padding-left: 12px;
      text-align: left;
    }
    .el-select__caret {
      margin-right: 7px;
    }
    .el-icon-arrow-up:before {
      content: '';
      background: url(~@/assets/icon/select_down.svg) center center no-repeat;
      background-size: 100% 100%;
      position: absolute;
      width: 16px;
      height: 16px;
      top: 50%;
      right: 4px;
      transform: translate(0%, -50%);
    }
  }
}
.fixed-css {
  width: 100%;
  height: 68px;
  background: #ffffff;
  position: fixed;
  box-shadow: 0px -2px 6px 0px rgba(31, 35, 41, 0.08);
  bottom: 0;
  right: 0;
  text-align: right;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding-right: 40px;
}
.h68 {
  width: 100%;
  height: 68px;
}

.end {
  justify-content: flex-end;
}
</style>
