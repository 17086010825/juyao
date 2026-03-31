<template>
  <header class="status-header" :class="options[status]">
    <slot />
  </header>
</template>

<script>
export default {
  props: {
    options: {
      type: Object,
      default() {
        return {
          0: 'primary',
          1: 'success',
          2: 'danger',
          3: 'warning',
        }
      },
    },
    status: {
      type: [Number, String],
      default: '0',
    },
  },
}
</script>

<style lang="scss" scoped>
.status-header {
  font-size: 14px;
  font-family: PingFangSC-Regular, PingFang SC;
  padding: 6px 12px;
  margin-left: 20px;
  border-radius: 2px;
  user-select: none;
  &.primary {
    color: #3370ff;
    background-color: #d1dfff;
  }
  &.success {
    background: rgba(30, 217, 114, 0.08);
    color: #1ed972;
  }
  &.danger {
    color: #f56c6c;
    background-color: rgba(253, 226, 226);
  }
  &.warning {
    color: rgba(255, 186, 0);
    background-color: rgba(250, 236, 216);
  }
}
</style>
