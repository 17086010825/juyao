<template>
  <div>
    <el-dialog title="新增" :model-value="props.data.visible" :before-close="onClose" width="1200px">
      <main class="main">
        <div class="weight-line" />
        <div class="line" />
        <div class="hz-m-col10">
          <el-table
            :max-height="500"
            border
            :data="list.details || []"
            class="hz-house-table"
            :span-method="spanMethod"
          >
            <el-table-column prop="workName" min-width="90px" label="工种">
              <template>
                {{ list.workName || '-' }}
              </template>
            </el-table-column>
            <el-table-column prop="natureName" min-width="120px" label="性质">
              <template>
                {{ list.natureName || '-' }}
              </template>
            </el-table-column>
            <el-table-column prop="name" min-width="120px" label="名称" />
            <el-table-column prop="unit" min-width="120px" label="单位" />
            <el-table-column prop="useNumber" align="right" min-width="90px" label="用工数量">
              <template #default="{ row }">
                {{ toFixedTwo(row.useNumber) }}
              </template>
            </el-table-column>
            <el-table-column prop="useNumber" align="right" min-width="90px" label="确认用工数量">
              <template #default="{ row }">
                {{ toFixedTwo(row.useNumber) }}
              </template>
            </el-table-column>
            <el-table-column prop="remark" min-width="200px" show-overflow-tooltip label="备注" />
          </el-table>
          <div class="material-total">
            <div>合计: {{ toFixedTwo(list.totalAmount) }}</div>
          </div>
        </div>
        <div class="line" />
        <div class="material-bill-bottom hz-p-row20 hz-p-col10 hz-mt20">
          <div class="item">工人姓名：{{ list.manpowerName || '-' }}</div>
          <div class="item">联系电话：{{ list.manpowerPhone || '-' }}</div>
          <div class="item">收款账号：{{ list.manpowerCard || '-' }}</div>
          <div class="item">收款银行：{{ list.manpowerBankName || '-' }}</div>
        </div>
      </main>
      <template #footer>
        <div class="plr32">
          <el-button type="primary" plain @click="delZero">抹零金额</el-button>
          <el-button @click="onClose">取消</el-button>
          <el-button type="primary" @click="onSubmit">确定</el-button>
        </div>
      </template>
    </el-dialog>
    <el-dialog v-if="visible" v-model="visible" title="抹零金额" :before-close="closeDialog" width="500px">
      <el-alert :title="`最大抹零金额:${list.totalAmount}`" type="warning" show-icon />
      <el-form inline justify="end" class="hz-mt20 hz-pl20">
        <el-form-item label="抹零:">
          <!--          v-interage="2"-->
          <el-input v-model="zeroValue" class="hz-w360" placeholder="请输入">
            <template #append>元</template>
          </el-input>
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="plr32">
          <el-button @click="closeDialog(false)">取消</el-button>
          <el-button type="primary" @click="closeDialog">确定</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import {
  decorationOtherManpowerPaymentGetOneById,
  decorationOtherManpowerPaymentGetOneByWorkuseSingleId,
  decorationOtherManpowerPaymentSave,
  decorationOtherManpowerPaymentUpdate,
} from '@/api/renovation'

import '@/views/material/styles/index.scss'
import useMaterialStore from '@/views/material/store'
import { toFixedTwo } from '@/utils/utils'
import { errorMessage, successMessage } from '@/utils/message'

const {
  globalData: { dealId, dealCode, type },
  state: storeState,
} = useMaterialStore()

const props = defineProps({
  data: {
    type: Object,
    required: true,
  },
  dialogType: {
    type: Number,
    required: true,
  },
  id: {
    type: [Number, String],
    required: true,
  },
})

const emit = defineEmits(['close', 'complete'])

const data = reactive({
  list: {},
  visible: false,
  zeroValue: 0, // 抹零
})
const { list, visible, zeroValue } = toRefs(data)
function onCreated() {
  getList()
}
onCreated()

function getList() {
  let request
  // 修改
  if (props.dialogType === 1) {
    request = decorationOtherManpowerPaymentGetOneById
  }
  // 新增
  if (props.dialogType === 0) {
    request = decorationOtherManpowerPaymentGetOneByWorkuseSingleId
  }
  request(props.id).then((res) => {
    if (res.code === 200) {
      data.list = res.data || {}
      data.zeroValue = res.data.changeAmount
    }
  })
}

function onClose() {
  emit('close')
}

function delZero() {
  data.visible = true
}

function closeDialog(flag) {
  if (!flag) {
    data.zeroValue = 0
  } else {
    if (data.list.totalAmount <= data.zeroValue) {
      return errorMessage('抹零金额不能大于总净额')
    }
  }
  data.visible = false
}

function spanMethod({ rowIndex, column }) {
  if (['natureName', 'workName'].includes(column.property)) {
    if (rowIndex === 0) {
      return [Number.MAX_SAFE_INTEGER, 1]
    } else {
      return [0, 1]
    }
  }
}

function onSubmit() {
  let request
  // 修改
  if (props.dialogType === 1) {
    request = decorationOtherManpowerPaymentUpdate
  }
  // 新增
  if (props.dialogType === 0) {
    request = decorationOtherManpowerPaymentSave
  }
  request({ ...data.list, changeAmount: data.zeroValue }).then((res) => {
    if (res.code === 200) {
      successMessage('保存成功')
      emit('complete')
    }
  })
}
</script>
