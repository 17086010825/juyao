<!--
 * @Description: 工种人工配置-人工费栏目 新增&修改
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2022-09-07 15:03:41
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-17 16:53:24
-->
<template>
  <div>
    <el-dialog v-model="visible" :title="title" :before-close="onCancel" width="1000px">
      <el-form ref="formRef" :model="form" :rules="rules" label-width="110px" inline>
        <el-form-item label="是否存在下级" prop="lastNode">
          <el-select v-model="form.lastNode" placeholder="请选择是否存在下级" style="width: 100%" clearable>
            <el-option label="否" :value="0" />
            <el-option label="是" :value="1" />
          </el-select>
        </el-form-item>
        <el-form-item label="单位" prop="unit">
          <el-input v-model.trim="form.unit" placeholder="请输入单位" clearable />
        </el-form-item>
      </el-form>
      <div ref="tableRef">
        <el-table :data="tableData" row-key="uuid">
          <el-table-column width="75" type="index" label="序号" />
          <el-table-column prop="name" label="名称" min-width="100">
            <template #default="scope">
              <el-input v-model.trim="scope.row.name" placeholder="请输入名称" clearable />
            </template>
          </el-table-column>
          <el-table-column label="参考金额" min-width="200">
            <template #default="scope">
              <div class="amount-wrap">
                <!-- v-interage="2" -->
                <el-input v-model="scope.row.minimumPrice" placeholder="下限金额" class="amount-input">
                  <template #append>元</template>
                </el-input>
                <span class="tag">-</span>
                <!-- v-interage="2" -->
                <el-input v-model="scope.row.maximumPrice" placeholder="上限金额" class="amount-input">
                  <template #append>元</template>
                </el-input>
              </div>
            </template>
          </el-table-column>
          <el-table-column prop="remark" label="备注" min-width="140" show-overflow-tooltip>
            <template #default="scope">
              <el-input v-model="scope.row.remark" placeholder="备注信息" />
            </template>
          </el-table-column>
          <el-table-column label="操作" width="100">
            <template #default="scope">
              <div class="operate">
                <i
                  v-if="scope.$index + 1 === tableData.length && form.lastNode === 1"
                  class="operate-icon el-icon-circle-plus"
                  @click="onAddLine"
                />
                <el-link
                  v-if="scope.$index !== 0 || tableData.length > 1"
                  type="primary"
                  @click="onDelete(scope.$index)"
                  >删除</el-link
                >
              </div>
            </template>
          </el-table-column>
        </el-table>
      </div>
      <template #footer>
        <el-button @click="onCancel">取消</el-button>
        <el-button type="primary" :loading="loading" @click="onSubmit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { isLoading as loading } from '@/utils/http'
import { computed, reactive, ref, toRefs } from 'vue'
import * as api from '@/api/renovation'
import { decorationWorkConfigurationGetEditDetailById, updateWorkerCost } from '@/api/renovation'
import { errorMessage, successMessage } from '@/utils/message'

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
})
const emits = defineEmits(['determine', 'cancel'])

const state = reactive({
  visible: true,
  form: {
    lastNode: 0,
    unit: '户',
  } as any,
  rules: {
    lastNode: [{ required: true, message: '请选择是否存在下级', trigger: 'blur' }],
    unit: [{ required: true, message: '请输入单位', trigger: 'blur' }],
  },
  tableData: [],
})

const { visible, form, rules, tableData } = toRefs(state)

const formRef = ref()

const title = computed(() => (props.type === 'add' ? '新增' : '修改'))

function initForm() {
  state.form.pid = props.data.pid
  state.form.tier = props.data.tier

  if (props.type === 'add') autoAdd()

  if (props.type === 'edit') {
    decorationWorkConfigurationGetEditDetailById({
      id: props.data.pid,
    }).then((res: any) => {
      if (res.code === 200) {
        state.tableData = res.data.subordinateList || []
      }
    })
  }
}
function onDelete(index) {
  state.tableData.splice(index, 1)
}
function autoAdd() {
  state.tableData.push({
    uuid: Date.now(),
    name: '',
    minimumPrice: '',
    maximumPrice: '',
    remark: '',
  })
}
function onAddLine() {
  const fullDataLen = state.tableData.filter((v) => !!v.name && +v.minimumPrice >= 0 && +v.maximumPrice > 0).length
  if (fullDataLen === state.tableData.length) {
    autoAdd()
  }
}
function onSubmit() {
  formRef.value.validate(async (valid) => {
    if (valid) {
      const validate = validateForm()
      if (!validate.pass) {
        errorMessage(validate.message)
        return
      }

      // 新增
      if (props.type === 'add') {
        const subordinateList = state.tableData.map((v) => ({
          ...v,
          pid: props.data.pid,
          tier: 4,
        }))
        const addParams = {
          pid: props.data.pid, // TODO:为啥传这个?
          tier: 3,
          lastNode: state.form.lastNode,
          unit: state.form.unit,
          subordinateList,
        }
        fetchSubmit(addParams)
      }

      // 修改
      if (props.type === 'edit') {
        const params = {
          id: props.data.pid, // TODO:为啥传这个?
          tier: 3,
          lastNode: state.form.lastNode,
          unit: state.form.unit,
          subordinateList: state.tableData,
        }
        const res: any = await updateWorkerCost(params)
        if (res.code === 200) {
          successMessage('操作成功')
          emits('determine')
        }
      }
    }
  })
}
async function fetchSubmit(params) {
  const fetchFun = props.type === 'add' ? api.saveWorkerCost : api.updateWorkerCost
  const res: any = await fetchFun(params)
  if (res.code === 200) {
    successMessage('操作成功')
    emits('determine')
  }
}
function validateForm() {
  const list = state.tableData
  const dict = {
    pass: true,
    message: '',
  }
  if (list.length === 0) {
    dict.pass = false
    dict.message = '请添加人工增费用明细'
  }

  list.forEach((v) => {
    if (!v.minimumPrice || !v.maximumPrice) {
      dict.pass = false
      dict.message = '参考金额必须大于0'
    }
    if (!v.name) {
      dict.pass = false
      dict.message = '名称不能为空'
    }
  })
  return dict
}
function onCancel() {
  state.visible = false
  emits('cancel')
}

initForm()
</script>

<style lang="scss" scoped>
.amount-wrap {
  display: flex;
  align-items: center;
  .tag {
    padding: 0 4px;
  }
  .amount-input {
    width: 140px;
  }
}
.operate {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding-top: 4px;
  .operate-icon {
    font-size: 1.3rem;
    color: #3ba776;
    padding-right: 10px;
    padding-top: 2px;
    &:hover {
      cursor: pointer;
    }
  }
}
</style>
