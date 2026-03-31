// import useEnum from '@/hook/useEnum'DotStatus/CheckDotSta
import CheckDotStatus from '@/components/CheckDotStatus/CheckDotStatus.vue'
import s from './index.module.scss'
// const { enumMap, initEnum } = useEnum()
const data = []
data[0] = {
  status: 'wait',
  label: '审核人',
  date: '审核时间',
  type: '待审核',
}
data[1] = {
  status: 'complete',
  label: '审核人',
  date: '审核时间',
  type: '已通过',
}
data[2] = {
  status: 'fail',
  label: '审核人',
  date: '审核时间',
  type: '已驳回',
  failReasonLabel: '失败原因',
}
data[5] = {
  status: 'fail',
  label: '审核人',
  date: '审核时间',
  type: '已撤销',
}
const options = {}
data.forEach((e, i) => {
  options[i] = e.status
})

export const statusOptions = {
  0: 'wait',
  1: 'complete',
  2: 'fail',
  5: 'info destroy',
}
export const editOptions = options
export function StatusList({ statusList }, { attrs }) {
  // ;[
  //   {
  //     checkStatus: 0,
  //     checkStatusName: '待审核',
  //     checkUserName: null,
  //     checkDeptName: null,
  //     checkDate: null,
  //     checkContent: null,
  //   },
  // ]

  return statusList.map((item, i) => (
    <div key={i} class={s.processItem}>
      <CheckDotStatus
        style="margin-right:20px"
        status={item.checkStatus}
        options={options}
      >
        {item.checkStatusName}
      </CheckDotStatus>

      {/* 操作人及部门 必有 */}
      <div class="flex">
        <div class={s.label}>{data[item.checkStatus]?.label}：</div>
        <div class={s.value}>
          {item.checkUserName} - {item.checkDeptName}
        </div>
      </div>
      {/* 操作日期 必有 */}
      <div class="flex">
        <div class={s.label}>{data[item.checkStatus]?.date}：</div>
        <div class={s.value}>{item.checkDate}</div>
      </div>
      {/* 失败/驳回原因 */}
      {data[item.checkStatus]?.failReasonLabel ? (
        <div class="flex w-full ml-101px mt-7px">
          <div class={s.label}>{data[item.checkStatus]?.failReasonLabel}：</div>
          <div class={s.value}>{item.checkContent}</div>
        </div>
      ) : null}
      {/* 银行信息 */}
    </div>
  ))
}
