export function showBtn(type, data) {
  const status = data.toExamine
  const payType = data.payment
  const collection = data.collection
  // 收 付款之后不可以展示操作按钮
  if (payType === 1 || collection === 1) {
    return false
  }
  // 复核
  if (type === 1) {
    return status === 0
  }
  // 反复核
  if (type === 2) {
    return status === 1
  }
  // 审核
  if (type === 3) {
    return status === 1
  }
  // 反审核
  if (type === 4) {
    return status === 2
  }
  // 付款
  if (type === 5) {
    return status === 2
  }
  // 收款
  if (type === 7) {
    return status === 2
  }
  return true
}
