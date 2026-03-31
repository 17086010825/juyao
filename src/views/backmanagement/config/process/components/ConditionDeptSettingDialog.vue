<!--
 * @Description 申请人部门设置
 * @verson: 1.0
 * @Author: 吴东宇
 * @Date: 2022-10-10 07:53:10
 * @LastEditors: 吴东宇
  * @Date: 2022-10-10 07:53:10
-->
<script lang="ts" setup>
import { useDialogStore } from '@/views/backmanagement/config/process/store/dialogStore'

const props = defineProps<{
  data: any
  treeData: any
}>()

const treeRef = ref()
const { getDialogData } = useDialogStore()
const { typeName, visible } = toRefs(getDialogData(5))

const data = ref(props.treeData)
const value = ref([])

const emits = defineEmits(['onComplete'])

const onClose = () => {
  visible.value = false
}
const onComplete = () => {
  emits('onComplete', unref(value))
}

const onCreated = async () => {
  nextTick(() => {
    if (props.data?.contentIds?.length) {
      treeRef.value.setCheckedNodes(props.data.contentIds)
    }
  })
}

const onChange = (a, d) => {
  value.value = d.checkedNodes
}

onCreated()
</script>

<template>
  <div>
    <el-dialog v-model="visible" width="700px" :before-close="onClose" :title="typeName">
      <el-tree
        ref="treeRef"
        :data="data"
        node-key="id"
        :props="{
          children: 'children',
          label: 'deptName',
        }"
        show-checkbox
        @check="onChange"
      />

      <footer class="flex justify-end mt-20px">
        <el-button @click="onClose">取 消</el-button>
        <el-button type="primary" @click="onComplete">确 定</el-button>
      </footer>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped></style>
