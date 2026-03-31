<!--
 * @Description:
 * @Version: 1.0
 * @Autor: zengxianghui
 * @Date: 2021-07-30 17:36:48
 * @LastEditors: zengxianghui
 * @LastEditTime: 2021-08-09 11:15:43
-->
<template>
  <div class="hz-flex-column-center no-data-box">
    <svg-icon class-name="icon" icon-class="no-data" />
    <div class="text">暂无数据</div>
  </div>
</template>

<style lang="scss" scoped>
.no-data-box {
  width: 100%;
  .icon {
    width: 192px;
    height: 122px;
    margin-bottom: 12px;
  }
  .text {
    font-size: 12px;
    color: #a8bdfd;
  }
}
</style>
