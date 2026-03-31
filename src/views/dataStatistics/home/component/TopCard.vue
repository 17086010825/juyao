<script setup lang="ts">
defineProps({
  info: {
    type: Object,
    default: {},
  },
  text: String,
})
</script>

<template>
  <div class="card">
    <div class="card-left">
      <div class="number">
        {{
          text === '本月总业绩' || text === '店均业绩'
            ? info.amount || 0 + '万'
            : info.num || 0
        }}
      </div>
      <div class="text">{{ text }}</div>
    </div>
    <div class="card-right">
      <!-- 0上升1持平2下降 枚举 TrendEnum -->
      <i
        :class="
          info.trend == 0 ? 'icon-up' : info.trend == 2 ? 'icon-down' : ''
        "
      ></i>
      <span class="scale">{{ info.range ? info.range * 100 + '%' : '' }}</span>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.card {
  width: 24%;
  display: flex;
  justify-content: space-around;
  align-items: center;
  border: 1px solid #ebedef;
  padding: 15px;
  .icon-up {
    background: url('@/assets/up.png');
    background-size: 100% 100%;
    display: inline-block;
    width: 20px;
    height: 20px;
  }
  .card-right {
    display: flex;
    align-items: center;
  }
  .icon-down {
    background: url('@/assets/descend.png');
    background-size: 100% 100%;
    display: inline-block;
    width: 20px;
    height: 20px;
  }
  .number {
    font-size: 22px;
    font-weight: 600;
  }
  .text {
    color: #85888c;
  }
  .scale {
    font-size: 16px;
  }
}
</style>
