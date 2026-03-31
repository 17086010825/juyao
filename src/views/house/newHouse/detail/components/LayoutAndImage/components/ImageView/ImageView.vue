<!--
 * @Author: bowen
 * @Date: 2022-10-12 14:19:16
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-27 09:03:10
 * @Description: 图片
-->
<script setup lang="ts">
defineProps({
  url: { type: String },
  width: { type: String },
  height: { type: String },
  selected: { type: Boolean },
  flagOperation: { type: Number },
  data: {
    type: Object,
    default() {
      return {}
    },
  },
  enumMap: { type: Object as PropType<any> },
})
const emits = defineEmits(['handleChecked'])
const hoverStatus = ref(false)
const status = ref(false)
const mouseEnter = (status) => {
  hoverStatus.value = status
}

const flagOperationEnum = {
  0: '',
  1: '增',
  2: '改',
  3: '删',
}
</script>

<template>
  <div
    class="img_block"
    :style="{
      height: height + 'px',
      width: width + 'px',
      minHeight: height + 'px',
      minWidth: width + 'px',
    }"
    @mouseenter="mouseEnter(true)"
    @mouseleave="mouseEnter(false)"
  >
    <el-image :src="url" class="img" fit="cover" />
    <div :class="['flagOperation', 'flagOperation' + flagOperation]">
      <div class="text">
        {{ flagOperationEnum[flagOperation] }}
      </div>
    </div>
    <div class="flagTag">
      <div
        v-if="data?.saleStatus"
        class="rightTag"
        :class="'saleStatus' + data?.saleStatus"
      >
        {{
          (enumMap['HouseNewSaleStatusEnum'] || []).find(
            (i) => i.code === data?.saleStatus,
          )?.label
        }}
      </div>
      <div v-if="data.flagMultiStorey" class="rightTag flagMultiStorey">
        多层
      </div>
      <div v-if="data.flagVr" class="rightTag flagVr">VR</div>
    </div>
    <template v-if="!selected">
      <div v-show="hoverStatus" class="hoverBlock">
        <slot />
      </div>
    </template>
    <template v-else>
      <div
        class="checkBox"
        @click="
          () => {
            status = !status
            emits('handleChecked', status)
          }
        "
      >
        <IconifyIconOffline v-if="status" icon="check" class="icon" />
      </div>
    </template>
  </div>
</template>

<style lang="scss" scoped>
.img_block {
  position: relative;
  border-radius: 2.5px;
  overflow: hidden;
  width: 100%;
  height: 120px;
  .img {
    width: 100%;
    height: 100%;
  }
  .hoverBlock {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.35);
  }
}
.checkBox {
  position: absolute;
  right: 10px;
  top: 10px;
  width: 20px;
  height: 20px;
  border: 1px solid #fff;
  background-color: #fff;
  border-radius: 4px;
  cursor: pointer;
  .icon {
    color: #67c23a;
    font-size: 18px;
    font-weight: 600;
  }
}
.flagOperation {
  position: absolute;
  left: 0;
  top: 0;
  // border-top: 60px solid #e6a23c;
  border-right: 60px solid transparent;
  .text {
    position: absolute;
    top: -51px;
    left: 9px;
    color: #fff;
    font-size: 18px;
  }
}
.flagOperation1 {
  border-top: 60px solid #67c23a;
}
.flagOperation2 {
  border-top: 60px solid #e6a23c;
}
.flagOperation3 {
  border-top: 60px solid #f56c6c;
}
.flagTag {
  position: absolute;
  right: 0;
  top: 0;
  .rightTag {
    padding: 6px 18px;
    text-align: center;
    margin-top: 6px;
    color: #fff;
  }
}
// 多层
.flagMultiStorey {
  background: #3370ff;
}
// 待售
.saleStatus1 {
  background: #f39700;
}
// 在售
.saleStatus2 {
  background: #07ba4b;
}
// 售罄
.saleStatus3 {
  background: #fc3d4b;
}
.flagVr {
  background: #fc3d6d;
}
</style>
