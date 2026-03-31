<!--
 * @Description: 行政经理 驳回&&反审核
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-01-22 15:32:41
 * @LastEditors: zengxianghui
 * @LastEditTime: 2022-01-22 17:10:22
-->
<template>
  <el-dialog v-model="visible" :title="title" :before-close="onCancel" width="900px">
    <el-form ref="formRef" :model="form" label-width="100px">
      <div id="xls-table" ref="tableRef">
        <el-table class="hz-house-table" :data="form.list" border :max-height="500" :loading="loading">
          <el-table-column type="index" label="序号" min-width="80" align="center" />
          <el-table-column label="工种" prop="workName" min-width="100" align="center" />
          <el-table-column label="辅料及运费审核人" prop="materialsClerkAudit" min-width="120" align="center">
            <template #default="{ row }">
              <template v-if="row.materialsClerkName">
                <div class="audit-info">
                  <span>{{ row.materialsClerkName }}</span>
                  <el-radio-group v-model="row.materialsClerkAudit">
                    <el-radio :label="2">通过</el-radio>
                    <el-radio :label="4">驳回</el-radio>
                  </el-radio-group>
                </div>
              </template>
              <template v-else>-</template>
            </template>
          </el-table-column>
          <el-table-column label="人工费审核状态" prop="manpowerClerkAudit" min-width="120" align="center">
            <template #default="{ row }">
              <div class="audit-info">
                <span>{{ row.manpowerClerkName }}</span>
                <el-radio-group v-model="row.manpowerClerkAudit">
                  <el-radio :label="2">通过</el-radio>
                  <el-radio :label="4">驳回</el-radio>
                </el-radio-group>
              </div>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </el-form>
    <template #footer>
      <el-button @click="onCancel">取消</el-button>
      <el-button type="primary" :loading="loading" @click="onSubmit">确定</el-button>
    </template>
  </el-dialog>
</template>

<script lang="ts" setup>
import * as api from '@/api/renovation'
import { successMessage } from '@/utils/message'
import { isLoading as loading } from '@/utils/http'

const props = defineProps({
  type: {
    type: String,
    required: true,
  },
  data: {
    type: Object,
    default: () => {
      return {}
    },
  },
  dealType: {
    type: Number,
    required: true,
  },
  dealId: {
    type: Number,
    required: true,
  },
  dealCode: {
    type: String,
    required: true,
  },
})

const emit = defineEmits(['determine', 'cancel'])

const formRef = ref(null)

const data = reactive({
  visible: true,
  form: {
    auditType: props.type === 'reserve' ? 3 : 2,
    type: props.dealType,
    dealCode: props.dealCode,
    dealId: props.dealId,
    list: [],
  },
})
const { visible, form } = toRefs(data)
const title = computed(() => {
  return props.type === 'reserve' ? '反审核' : '驳回'
})

function onCreated() {
  getList()
}
onCreated()

async function getList() {
  const params = {
    dealCode: props.dealCode,
    dealId: props.dealId,
    type: props.dealType,
  }
  const res = await api.lightProjectManagerRejectList(params)
  if (res.code === 200) {
    const data = res.data || {}
    data.form.list = data.list || []
  }
}

function onSubmit() {
  formRef.value.validate(async (valid) => {
    if (valid) {
      const res = await api.lightPassBudgetByProjectManager(data.form)
      if (res.code === 200) {
        successMessage('操作成功!')
        emit('determine')
      }
    }
  })
}

function onCancel() {
  data.visible = false
  emit('cancel')
}
</script>
<style lang="scss" scoped>
.audit-info {
  display: flex;
  justify-content: space-around;
  align-items: center;
}
</style>
