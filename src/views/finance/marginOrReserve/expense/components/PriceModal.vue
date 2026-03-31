<!--
 * @Author: bowen
 * @Date: 2022-09-23 08:19:20
 * @LastEditors: bowen
 * @LastEditTime: 2022-10-10 11:25:41
 * @Description: 选择价格modal
-->
<script setup lang="ts">
import { ElMessage } from 'element-plus'
import * as api from '@/api/bond'
const props = defineProps({
  visible: { type: Boolean, required: true },
  type: String,
  data: Object,
})
const emits = defineEmits(['close', 'afterSubmit'])
const leftTableRef = ref(null)
const search = reactive({
  current: 1,
  size: 10,
  id: '',
  userId: null,
})
const bondList = ref([])
const total = ref(0)
const submitLoading = ref(false)
const maxHeight = ref(400)
const checkedBondList = ref([])
const maxSummaryBond = ref(0) // 保证金剩余合计

const reserveDeatils = ref(false) // 储备金类型详情
const reserveFund = ref({
  editId: null,
}) // 储备金详情

const getTableList = () => {
  const hbsdList = props.data.hbsdList || []
  if (props.type === 'edit') {
    search.bondDetailedId = props.data.id
  }
  if (props.data.userId) {
    search.userId = props.data.userId
  }
  api.getDefrayDetails(search, props.type).then((res) => {
    if (res.code === 200) {
      bondList.value = res.data
      // 防止初初始化时，以hbsdList中的保证金金额为准
      res.data.forEach((v) => {
        v.disburseBond = v.maxDisburseBond
        const filterArr = hbsdList.filter((item) => item.disburseDetailedId === v.disburseDetailedId)
        if (filterArr.length > 0) {
          const match = filterArr[0] || {}
          v.disburseBond = match.disburseBond
        }
      })
      total.value = res.data.total
    }
  })
}

const onSubmit = () => {
  // 未勾选保证金
  if (checkedBondList.value.length === 0) {
    ElMessage({
      type: 'error',
      message: '请勾选保证金明细!',
    })
    return
  }

  // 保证金/储备金未填写
  if (checkedBondList.value.some((v) => !v.disburseBond && v.disburseBond !== 0)) {
    ElMessage({
      type: 'error',
      message: '请填写支出保证金金额!',
    })
    return
  }

  // 保证金金/储备金额需要大于0
  if (checkedBondList.value.some((v) => Number(v.disburseBond) === 0)) {
    ElMessage({
      type: 'error',
      message: '保证金金额不能为0!',
    })
    return
  }
  const summaryArr = checkedBondList.value.filter((v) => v.bondType === 1)
  const reserveArr = checkedBondList.value.filter((v) => v.bondType === 2)
  // 保证金合计金额不能大于最大允许金额
  const summaryAmount = summaryArr.reduce((prev, curr) => {
    if (curr.bondType === 1) {
      const amount = Number(curr.disburseBond)
      if (!Number.isNaN(amount)) {
        return prev + amount
      } else {
        return prev
      }
    }
    return prev
  }, 0)
  if (summaryAmount.toFixed(2) > maxSummaryBond) {
    ElMessage({
      type: 'error',
      message: '总合计金额不能大于最大保证金金额!',
    })
    return
  }
  // // 储备金金额不能大于本人储备金
  // const reserveAmount = reserveArr.reduce((prev, curr) => {
  //   if (curr.bondType === 2) {
  //     const amount = Number(curr.disburseBond)
  //     if (!isNaN(amount)) {
  //       return prev + Number((amount * (curr.selfRatio)).toFixed(2))
  //     } else {
  //       return prev
  //     }
  //   }
  // }, 0)
  // if (reserveAmount.toFixed(2) > this.reserveSelfTotal) {
  //   ElMessage({
  //     type: 'error',
  //     message: '储备金金额不能大于储备金本人剩余金额!'
  //   })
  //   return
  // }
  // // 储备金不能大于储备金剩余
  // const reserveAmount1 = reserveArr.reduce((prev, curr) => {
  //   if (curr.bondType === 2) {
  //     const amount = Number(curr.disburseBond)
  //     if (!isNaN(amount)) {
  //       return prev + amount
  //     } else {
  //       return prev
  //     }
  //   }
  // }, 0)
  // console.log(reserveAmount1, this.reserveTotal)
  // if (reserveAmount1.toFixed(2) > this.reserveTotal) {
  //   ElMessage({
  //     type: 'error',
  //     message: '储备金金额不能大于储备金剩余金额!'
  //   })
  //   return
  // }
  const hbsdList = []
  let obj = {}
  let subObj = {}
  submitLoading.value = true
  checkedBondList.value.forEach((i) => {
    obj = {
      bondId: props.type === 'edit' ? i.disburseDetailedId : i.bondId,
      disburseBond: i.disburseBond,
    }
    hbsdList.push(obj)
  })
  subObj = { id: props.data.id, hbsdList }
  api
    .affirmAcquireDetail(subObj)
    .then((res) => {
      emits('afterSubmit', {
        hbsdList: res.data.hbsdList,
        summary: res.data.bondDetailedBond,
      })
      submitLoading.value = false
    })
    .catch(() => {
      submitLoading.value = false
    })
}

const onSelectedBond = (val) => {
  // 勾选时checkbox时，
  checkedBondList.value = val
}

const validateMax = (row) => {
  const temp = row.disburseBond.toString()
  row.disburseBond = Number(temp.replace(/^(-)*(\d+)\.(\d\d).*$/, '$1$2.$3'))
  if (row.disburseBond > row.maxDisburseBond) {
    row.disburseBond = row.maxDisburseBond
  }
}

// 储备金详情
const reserveFundDetails = (row) => {
  reserveDeatils.value = true
  reserveFund.value = row
  reserveFund.value.editId = props.data.id
}
watchEffect(() => {
  if (props.data) {
    search.userId = props.data.userId
  }
})
watchEffect(() => {
  if (props.visible) {
    getTableList()
  }
})
</script>

<template>
  <el-dialog :model-value="visible" title="选择保证金明细" width="1400px" @close="emits('close')">
    <div class="box-content">
      <div class="left-box">
        <el-tag class="tag-padding"><i class="el-icon-s-grid" />支出保证金列表</el-tag>
        <TableBox :height="maxHeight" :toolbar="false">
          <div id="table-id" ref="leftRef">
            <el-table
              ref="leftTableRef"
              row-key="disburseDetailedId"
              :data="bondList"
              :max-height="maxHeight"
              @selection-change="onSelectedBond"
            >
              <el-table-column type="selection" width="50" reserve-selection align="center" />
              <el-table-column prop="bondCode" label="保证金编码" width="150" />
              <el-table-column prop="payTime" label="缴纳时间" width="100" />
              <el-table-column prop="typeName" label="缴纳类型" width="150" />
              <el-table-column prop="maxDisburseBond" label="保证金金额(元)" min-width="130">
                <template #default="{ row }">
                  {{ row.maxDisburseBond }}
                </template>
              </el-table-column>
            </el-table>
          </div>
        </TableBox>
      </div>
      <div class="right-box">
        <TableBox :height="maxHeight" :toolbar="false">
          <div id="table-id" ref="rightRef">
            <el-table ref="rightTableRef" row-key="disburseDetailedId" :data="checkedBondList" :max-height="maxHeight">
              <el-table-column type="index" min-width="50" label="序号" align="center" />
              <el-table-column prop="bondCode" label="保证金编码" min-width="150" />
              <el-table-column prop="typeName" label="缴纳类型" width="120" />
              <el-table-column prop="disburseBond" label="支出金额(元)" min-width="150">
                <template #default="{ row }">
                  <el-input-number v-model="row.disburseBond" placeholder="请输入支出金额" @input="validateMax(row)" />
                </template>
              </el-table-column>
              <el-table-column prop="maxDisburseBond" label="最大支出金额(元)" min-width="160">
                <template #default="{ row }">
                  <span class="max-amount">{{ row.maxDisburseBond }}</span>
                  <!-- 储备金类型展示 bondType:1保证金 2储备金 -->
                  <el-button v-if="row.bondType === 2" type="text" @click="reserveFundDetails(row)">详情</el-button>
                </template>
              </el-table-column>
            </el-table>
          </div>
        </TableBox>
      </div>
    </div>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="emits('close')">取 消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="onSubmit">确 定</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped>
.left-box {
  width: 50%;
}
.right-box {
  width: 50%;
}
.box-content {
  display: flex;
  justify-content: center;
  align-items: flex-start;
}
// .tag-padding {
//   margin: 10px 0;
// }
// .max-amount {
//   font-weight: bold;
//   color: #f56c6c;
//   display: inline-block;
//   line-height: 30px;
//   height: 30px;
// }
// :deep(.table-box) {
//   .footer {
//     padding-right: 20px;
//     justify-content: flex-end;
//   }
//   .el-input-number--medium {
//     width: 100px;
//     span {
//       display: none;
//     }
//     input {
//       padding: 0;
//     }
//   }
// }
</style>
