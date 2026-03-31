<!--
 * @Description: 新增 | 选择 运费项
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2021-12-28 14:46:20
 * @LastEditors: zengxianghui
 * @LastEditTime: 2022-01-26 16:21:10
-->
<template>
  <el-dialog v-model="visible" title="选择运费项" :before-close="onCancel" width="600px">
    <el-checkbox v-model="checkAll" class="check-all" :indeterminate="isIndeterminate" @change="onCheckAll"
      >全选</el-checkbox
    >
    <el-checkbox-group v-model="checkedList" @change="onChecked">
      <el-checkbox v-for="item in allList" :key="item.value" class="check-box" :label="item.value">{{
        item.label
      }}</el-checkbox>
    </el-checkbox-group>
    <template #footer>
      <div class="plr32">
        <el-button @click="onCancel">取消</el-button>
        <el-button type="primary" @click="onSubmit">确定</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
const props = defineProps({
  allList: {
    type: Array,
    required: true,
  },
  checked: {
    type: Array,
    default: () => {
      return []
    },
  },
})

const emit = defineEmits(['determine', 'cancel'])

const data = reactive({
  visible: true,
  checkAll: false,
  isIndeterminate: true,
  checkedList: [],
})
const { visible, checkAll, isIndeterminate, checkedList } = toRefs(data)

function onCreated() {
  const checked = props.checked.map((v) => v.value)
  // 反显全部样式
  if (checked.length === props.allList.length) data.checkAll = true
  data.checkedList = checked
}
onCreated()

function onCheckAll(val) {
  data.checkedList = val ? props.allList.map((v) => v.value) : []
  data.isIndeterminate = false
}

function onChecked(value) {
  const checkedCount = value.length
  data.checkAll = checkedCount === props.allList.length
  data.isIndeterminate = checkedCount > 0 && checkedCount < props.allList.length
}

function onSubmit() {
  emit('determine', data.checkedList)
}

function onCancel() {
  data.visible = false
  emit('cancel')
}
</script>
<style lang="scss" scoped>
.check-all {
  margin-bottom: 15px;
}
.check-box {
  min-width: 100px;
  margin-bottom: 10px;
}
</style>
