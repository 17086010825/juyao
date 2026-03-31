<!--
 * @Author: bowen
 * @Date: 2022-09-23 15:03:14
 * @LastEditors: bowen
 * @LastEditTime: 2022-11-08 15:05:38
 * @Description: modal模板
-->
<script setup lang="ts">
import { ElMessage } from 'element-plus'
import TableVue from '../Table.vue'
import useTable from './hooks/useTable'
import { saveCompetitivePlate } from '@/api/house/newHouse/detail/competitivePlate'
const props = defineProps({
  visible: {
    type: Boolean,
    required: true,
    default() {
      return false
    },
  },
  data: {
    type: Object as PropType<any>,
    required: true,
    default() {
      return {}
    },
  },
  id: { type: String },
  selectedData: {
    type: Array as PropType<any>,
    default() {
      return []
    },
  },
})

const emits = defineEmits(['close', 'after-modal-submit', 'chose'])

const { searchParams, tableList, total, getTableList } = useTable(props.id)

const tableRef = ref(null)

const selectionRows = ref([])

// 按钮提交loading
const submitLoading = ref(false)

const submit = () => {
  saveCompetitivePlate({
    houseId: props.id,
    competitorHouseIds: selectionRows.value.map((item) => item.id),
  }).then((res) => {
    if (res.code === 200) {
      ElMessage.success({
        message: '保存成功！',
      })
      emits('after-modal-submit')
    } else {
      ElMessage.warning({
        message: res.message,
      })
    }
  })
}

const handleSelectionRows = (rows) => {
  selectionRows.value = rows
}

const handleSearch = () => {
  getTableList()
}

// modal被打开时执行
watch(
  () => props.visible,
  () => {
    if (props.visible) {
      getTableList()
    }
  }
)
</script>

<template>
  <el-dialog :model-value="visible" destroy-on-close @close="emits('close')">
    <el-form>
      <el-form-item label="搜索:">
        <el-input
          v-model="searchParams.villageName"
          style="width: 200px"
          placeholder="请输入楼盘名称搜索"
          @input="handleSearch"
        />
      </el-form-item>
    </el-form>
    <TableVue
      ref="tableRef"
      :data="tableList"
      :opt="false"
      :total="total"
      :selected="selectedData"
      @handleSelectionRows="handleSelectionRows"
    />
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="emits('close')">取 消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="submit">确 定</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped></style>
