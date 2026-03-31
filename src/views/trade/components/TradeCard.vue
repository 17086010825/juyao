<!--
 * @Author: bowen
 * @Date: 2023-02-02 16:53:13
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-23 19:03:50
 * @Description: 交易详情概览卡片
-->
<script setup lang="ts">
import settingIcon from '@/assets/setting_black.png'
import addRoundIcon from '@/assets/add_round.png'
import settingNoContentIcon from '@/assets/setting_no_content.png'
import noContentIcon from '@/assets/no_content.png'
defineProps({
  title: String,
  type: String as PropType<'add' | 'setting'>,
  colorType: {
    type: String as PropType<'warning' | 'success'>,
    default: 'warning',
  },
  defaultBtnText: String,
  hasRight: Boolean,
  hasSub: { type: Boolean, default: true },
  perm: { type: String as PropType<any>, default: () => [''] },
})

const emits = defineEmits(['iconClick', 'btnClick', 'rightClick'])
const colorEnum = {
  warning: '#ffeac8',
  success: '#D5ECE0',
}

const iconEnum = {
  add: addRoundIcon,
  setting: settingIcon,
}
const noContentEnum = {
  add: noContentIcon,
  setting: settingNoContentIcon,
}
</script>

<template>
  <div class="trade_card">
    <div
      class="trade_card_header"
      :style="{ backgroundColor: colorEnum[colorType] }"
    >
      <div class="jy-align-center">
        <span class="title">{{ title }}</span>
        <div v-if="hasSub">
          <slot name="sub">
            <img
              v-auth="['noPerm']"
              :src="iconEnum[type]"
              class="icon"
              @click="emits('iconClick')"
          /></slot>
        </div>
      </div>
      <div v-if="hasRight" class="right" @click="emits('rightClick')">
        <slot name="right" /> &gt;
      </div>
    </div>
    <div class="trade_card_content">
      <slot>
        <div class="jy-flex-col jy-align-center">
          <img :src="noContentEnum[type]" class="no_content" />
          <el-button
            v-auth="['noPerm']"
            type="primary"
            plain
            round
            class="btn"
            @click="emits('btnClick')"
            >{{ defaultBtnText }}</el-button
          >
        </div>
      </slot>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.trade_card {
  min-width: 406px;
  // width: 406px;
  min-height: 179px;
  background: #ffffff;
  border-radius: 5px;
  border: 1px solid rgba(219, 222, 233, 0.56);
  margin-bottom: 24px;

  .trade_card_header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px;
    background-color: #ffeac8;
    .title {
      font-size: 14px;
      font-weight: 600;
      color: #1f2329;
    }
    .icon {
      width: 12px;
      height: 12px;
      margin-left: 10px;
      cursor: pointer;
    }
    .right {
      font-size: 12px;
      font-weight: 400;
      color: #989ea6;
      cursor: pointer;
    }
  }

  .trade_card_content {
    min-height: inherit;
  }
  .no_content {
    width: 100px;
    height: 80px;
    margin: 7px 0 6px;
  }
  .btn {
    width: 120px;
    margin-bottom: 16px;
  }
  :deep(.el-button.is-round) {
    border-radius: var(--el-border-radius-round);
  }
}
</style>
