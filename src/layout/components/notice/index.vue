<!--
 * @Description:
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-03-01 16:08:59
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-16 18:54:02
-->
<script setup lang="ts">
import { ref } from 'vue'
import useJump from '@/hook/useJump'
import { useNotifyStoreHook } from '@/store/modules/notify'
import { noticesData } from './data'
import NoticeList from './noticeList.vue'
import Bell from '@iconify-icons/ep/bell'

const { jumpQuery } = useJump()
const noticesNum = ref(0)
const notices = ref(noticesData)
const activeKey = ref(noticesData[0].key)
notices.value.map((v) => (noticesNum.value += v.list.length))
</script>

<template>
  <el-badge
    :value="useNotifyStoreHook().notifyNum"
    :max="99"
    class="badge-box"
    @click="jumpQuery('notifyList', {})"
  >
    <div class="header-notice-icon">
      <IconifyIconOffline :icon="Bell" />
    </div>
  </el-badge>
</template>

<style lang="scss" scoped>
.badge-box {
  :hover {
    background: #4091f7;
    cursor: pointer;
  }
  .header-notice-icon {
    font-size: 18px;
    padding: 14px 14px;
  }
  :deep(.el-badge__content.is-fixed) {
    right: calc(16px + var(--el-badge-size) / 2);
    top: 12px;
  }
}
</style>
