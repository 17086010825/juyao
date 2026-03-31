<!--
 * @Description: 展开收起组件
 * @Date: 2023-02-22 14:30:37
 * @LastEditors: sunye
 * @LastEditTime: 2023-02-22 14:49:24
 * @FilePath: \juyao-platform\src\views\house\rent\detail\components\houseDetail\showMore.vue
-->
<script lang="ts" setup>
const props = defineProps({
  label: String,
  content: String,
})
const showBtn = ref(false)
const openHide = ref('hide')
// 展开收起
const lookMore = (type) => {
  // 1,展开 2，收起
  if (type === 1) {
    openHide.value = 'open'
  } else {
    openHide.value = 'hide'
  }
}
onMounted(() => {
  showBtn.value = props.content?.length > 50
})
</script>
<template>
  <div ref="overflowBox" class="overflow-box">
    <div class="label">{{ label }}:</div>
    <div ref="overflowContent" :class="['content', openHide === 'hide' ? 'hide-text' : 'show-text']">
      {{ content }}
    </div>
    <div v-if="showBtn && openHide === 'hide'" class="show-all" @click="lookMore(1)">
      查看全部
      <div class="icon">></div>
    </div>
    <div v-if="showBtn && openHide === 'open'" class="pack-up" @click="lookMore(2)">
      收起
      <div class="icon">></div>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.overflow-box {
  display: flex;

  .label {
    margin-right: 12px;
    color: #989ea6;
  }

  .content {
    flex: 1;
    max-width: calc(100vh - 160px);
  }

  .show-text {
    overflow: visible;
    text-overflow: clip;
    white-space: wrap;
  }

  .hide-text {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .show-all,
  .pack-up {
    color: rgba(22, 132, 252, 1);
    cursor: pointer;
  }

  .pack-up .icon {
    display: inline-block;
    transform: rotate(-90deg);
    margin-right: 10px;
  }

  .show-all .icon {
    display: inline-block;
    transform: rotate(90deg);
    margin-right: 10px;
  }
}
</style>
