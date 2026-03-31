// import useEnum from '@/hook/useEnum'DotStatus/CheckDotSta
import CheckDotStatus from '@/components/CheckDotStatus/CheckDotStatus.vue'
import s from './index.module.scss'
import { vouchersAppendWater } from '@/api/finance/businessCheck'
import { successMessage } from '@/utils/message'
// const { enumMap, initEnum } = useEnum()
const data = []
data[0] = {
  status: 'complete',
  label: '制单人',
  date: '制单时间',
  type: '制单',
}
data[2] = {
  status: 'complete',
  label: '操作人',
  date: '审核时间',
  type: '对账成功',
  bankInfo: '银行信息',
}
data[3] = {
  status: 'fail',
  label: '操作人',
  date: '审核时间',
  type: '对账失败',
  failReasonLabel: '失败原因',
}
data[4] = {
  status: 'warning',
  label: '操作人',
  date: '操作时间',
  type: '已撤回',
}
data[5] = {
  status: 'fail',
  label: '操作人',
  date: '操作时间',
  type: '已作废',
}
data[8] = {
  status: 'complete',
  label: '审核人',
  date: '审核时间',
  type: '已通过',
}
data[9] = {
  status: 'fail',
  label: '审核人',
  date: '审核时间',
  type: '已驳回',
  failReasonLabel: '驳回原因',
}
data[11] = {
  status: 'complete',
  label: '操作人',
  date: '操作时间',
  type: '已付款',
  bankInfo: '银行信息',
  water: true,
}
data[12] = {
  status: 'fail',
  label: '操作人',
  date: '操作时间',
  type: '付款失败',
  failReasonLabel: '失败原因',
}
data[101] = {
  status: 'wait',
  label: '操作人',
  date: '操作时间',
  type: '修改',
}
const options = {}
data.forEach((e, i) => {
  options[i] = e.status
})

// ACCOUNT_STAY(1, "待对账"), 蓝
// ACCOUNT_SUCCESS(2, "对账成功"),
// ACCOUNT_FAIL(3, "对账失败"),
// RETRACT(4, "已撤回"),
// TO_VOID(5, "已作废"),
// CHECK_STAY(6, "待审核"),
// CHECK_IN(7, "审核中"),
// CHECK_SUCCESS(8, "已通过"),
// CHECK_FAIL(9, "已驳回"),
// PAY_STAY(10, "待付款"),
// PAY_SUCCESS(11, "已付款"),
// PAY_FAIL(12, "付款失败"),

export const statusOptions = {
  1: 'wait',
  2: 'complete',
  3: 'fail',
  4: 'warning',
  5: 'info destroy',
  6: 'wait',
  7: 'wait',
  8: 'complete',
  9: 'fail',
  10: 'wait',
  11: 'complete',
  12: 'fail',
}
export const editOptions = options
export function StatusList({ statusList }, { attrs }) {
  async function voucherWaterSubmit(data) {
    console.log(data, `background: #222; color: #bada55`)
    await vouchersAppendWater({
      recordId: data.recordId,
      voucherWater: data.voucherWater,
      version: data.version,
    })
    successMessage('添加成功')
    attrs?.onSearch()
  }
  return statusList.map((item) => (
    <div key={item.recordId} class={s.processItem}>
      <CheckDotStatus
        style="margin-right:20px"
        status={item.operateType}
        options={options}
      >
        {item.operateTypeName}
      </CheckDotStatus>

      {/* 操作人及部门 必有 */}
      <div class="flex">
        <div class={s.label}>{data[item.operateType]?.label}：</div>
        <div class={s.value}>
          {item.operateUserName} - {item.operateDeptName}
        </div>
      </div>
      {/* 操作日期 必有 */}
      <div class="flex">
        <div class={s.label}>{data[item.operateType]?.date}：</div>
        <div class={s.value}>{item.operateDate}</div>
      </div>
      {/* 失败/驳回原因 */}
      {data[item.operateType]?.failReasonLabel ? (
        <div class="flex w-full ml-111px mt-7px">
          <div class={s.label}>{data[item.operateType]?.failReasonLabel}：</div>
          <div class={s.value}>{item.failReason}</div>
        </div>
      ) : null}
      {/* 银行信息 */}
      {data[item.operateType]?.bankInfo ? (
        <div class="flex w-full ml-111px mt-7px">
          <div class={s.label}>{data[item.operateType]?.bankInfo}：</div>
          <div class={s.value}>{item.bankInfo}</div>
        </div>
      ) : null}
      {/* 流水号 */}
      {data[item.operateType]?.water ? (
        <div>
          {item.voucherWaters?.map((water, i) => (
            <div class="flex flex-nowrap w-full ml-111px mt-7px">
              <div class={s.label}>流水号：</div>
              <div class={s.value}>{water}</div>
              {i === item.voucherWaters?.length - 1 ? (
                <el-button
                  link
                  type="primary"
                  class={s.value}
                  onClick={() => (item.apeendWaterFlag = 1)}
                >
                  +追加流水号
                </el-button>
              ) : null}
            </div>
          ))}
          {item.apeendWaterFlag === 1 ? (
            <div class="flex  ml-111px mt-7px">
              <div class={s.label}>流水号：</div>
              <div class="flex gap-20px ">
                <el-input
                  model-value={item.voucherWater}
                  onUpdate:modelValue={(data) => (item.voucherWater = data)}
                  placeholder="请输入流水号"
                ></el-input>
                <div class="flex flex-nowrap">
                  <el-button
                    type="primary"
                    onClick={() => voucherWaterSubmit(item)}
                  >
                    确定
                  </el-button>
                  <el-button
                    onClick={() => {
                      item.voucherWater = undefined
                      item.apeendWaterFlag = undefined
                    }}
                  >
                    取消
                  </el-button>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  ))
}

// 状态列表 参考用
// ;[
//   {
//     code: 0,
//     label: '制单',
//   },
//   {
//     code: 4,
//     label: '已撤回',
//   },
//   {
//     code: 5,
//     label: '已作废',
//   },
//   {
//     code: 2,
//     label: '对账成功',
//   },
//   {
//     code: 3,
//     label: '对账失败',
//   },
//   {
//     code: 11,
//     label: '已付款',
//   },
//   {
//     code: 12,
//     label: '付款失败',
//   },
//   {
//     code: 8,
//     label: '已通过',
//   },
//   {
//     code: 9,
//     label: '已驳回',
//   },
//   {
//     code: 101,
//     label: '修改',
//   },
// ]
