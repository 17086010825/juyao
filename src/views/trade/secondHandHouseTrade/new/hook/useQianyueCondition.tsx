/*
 * @Description:
 * @Version: 1.0
 * @Author: wudongyu
 * @Date: 2023-04-20 16:40:58
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-20 21:19:06
 */
// import useEnum from '@/hook/useEnum'DotStatus/CheckDotSta
import CheckDotStatus from '@/components/CheckDotStatus/CheckDotStatus.vue'
import s from './index.module.scss'
// const { enumMap, initEnum } = useEnum()
const data = []
data[6] = {
  status: 'wait',
  label: '签约人  ',
  date: '签约时间',
  type: '签约',
}
data[10] = {
  status: 'complete',
  label: '签约人',
  date: '签约时间',
  type: '已签约',
}
const options = {}
data.forEach((e, i) => {
  options[i] = e.status
})

export const statusOptions = {
  6: 'wait',
  10: 'complete',
}
export const editOptions = options
export function StatusList({ statusList }, { attrs }) {
  return statusList.map((item, i) => (
    <div key={i} class={s.processItem}>
      <CheckDotStatus
        style="margin-right:20px"
        status={item.signStatus}
        options={options}
      >
        {item.signStatusName}
      </CheckDotStatus>

      {/* 操作人及部门 必有 */}
      <div class="flex">
        <div class={s.label}>{data[item.checkStatus]?.label}：</div>
        <div class={s.value}>{item.name}</div>
      </div>
      {/* 操作日期 必有 */}
      <div class="flex">
        <div class={s.label}>{data[item.checkStatus]?.date}：</div>
        <div class={s.value}>{item.signTime}</div>
      </div>
      {/* 失败/驳回原因 */}
      {data[item.checkStatus]?.failReasonLabel ? (
        <div class="flex w-full ml-101px mt-7px">
          <div class={s.label}>{data[item.checkStatus]?.failReasonLabel}：</div>
          <div class={s.value}>{item.checkContent}</div>
        </div>
      ) : null}
    </div>
  ))
}
