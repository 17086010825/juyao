<!--
 * @Description 所选楼盘条件 & 申请人条件设置
 * @verson: 1.0
 * @Author: 吴东宇
 * @Date: 2022-10-10 07:53:10
 * @LastEditors: wudongyu
  * @Date: 2022-10-10 07:53:10
-->
<script lang="ts" setup>
import { useCondition } from '../hook/useCondition'
import { useSetPer } from '../hook/useSetPer'
import { useDialogStore } from '@/views/backmanagement/config/process/store/dialogStore'
import { getNewHouseListNotPage } from '@/api/customer'

const props = defineProps<{
  // 3楼盘 4申请人
  type: 3 | 4
  data: any
}>()
const loading = ref(false)
const { userList } = useSetPer()
const { getDialogData } = useDialogStore()
const { typeName, visible } = toRefs(getDialogData(props.type))

const emits = defineEmits(['onComplete'])

const data = ref([])
const leftValue = ref([])
const rightValue = ref([])

const handleChange = (
  value: number | string,
  direction: 'left' | 'right',
  movedKeys: string[] | number[],
) => {
  console.log(value, direction, movedKeys)
}
const onClose = () => {
  visible.value = false
}
const onComplete = () => {
  emits('onComplete', unref(rightValue))
}
console.log(props)
if (props.data?.contentIds?.length) {
  rightValue.value = props.data.contentIds || []
}
const generateData = () => {
  loading.value = true
  if (props.type === 3) {
    getNewHouseListNotPage({})
      .then((res: any) => {
        data.value = res.data.map((e) => ({
          code: e.id,
          label: e.areaRegionVillageName,
        }))
      })
      .finally(() => {
        loading.value = false
      })
  } else {
    loading.value = false
    data.value = userList.value
  }
}
generateData()
</script>
<template>
  <div>
    <el-dialog
      v-model="visible"
      width="700px"
      :before-close="onClose"
      :title="typeName"
    >
      <el-transfer
        v-loading="loading"
        v-model="rightValue"
        style="text-align: left; display: inline-block"
        filterable
        :left-default-checked="[]"
        :right-default-checked="[]"
        :titles="['Source', 'Target']"
        :button-texts="['', '']"
        :format="{
          noChecked: '${total}',
          hasChecked: '${checked}/${total}',
        }"
        :props="{
          key: 'code',
        }"
        :data="data"
        @change="handleChange"
      >
        <template #default="{ option }">
          <span> {{ option.label }}</span>
        </template>
      </el-transfer>

      <footer class="flex justify-end mt-20px">
        <el-button @click="onClose">取 消</el-button>
        <el-button type="primary" @click="onComplete">确 定</el-button>
      </footer>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped></style>
