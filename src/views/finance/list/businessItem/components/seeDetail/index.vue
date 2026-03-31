<!--
 * @Description: 业务项目单查看详情 
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-02-011 14:16:18
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-03-23 10:18:39
-->
<script setup lang="ts">
import SeeDetailNew from './SeeDetailNew.vue'
import SeeDetailSecond from './SeeDetailSecond.vue'
import SeeDetailRent from './SeeDetailRent.vue'
import SeeDetailLimit from './SeeDetailLimit.vue'
import { businessSnapshotDetail } from '@/api/finance/list'
const props = defineProps({
  row: {
    type: Object,
    required: true,
  },
})
const emits = defineEmits(['close'])
const dealType = ref(1)
~(async () => {
  // const res: any = await businessSnapshotDetail(props.row)
  // dealType.value = res.dealType
})()
</script>

<template>
  <div>
    <SeeDetailSecond
      v-if="dealType === 1"
      :row="props.row"
      @close="emits('close')"
    />
    <SeeDetailNew
      v-if="dealType === 2"
      :row="props.row"
      @close="emits('close')"
    />
    <SeeDetailRent
      v-if="dealType === 3"
      :row="props.row"
      @close="emits('close')"
    />
    <SeeDetailLimit
      v-if="dealType === 4"
      :row="props.row"
      @close="emits('close')"
    />
  </div>
</template>
