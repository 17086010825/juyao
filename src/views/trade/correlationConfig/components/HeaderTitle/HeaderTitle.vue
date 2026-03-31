<template>
  <div class="title">
    <slot />
  </div>
</template>

<script setup lang="ts"></script>

<style scoped lang="scss">
.title {
  width: 146px;
  height: 43px;
  border-radius: 5px 5px 0px 0px;
  background-color: rgba(239, 239, 239, 1);
  color: rgba(16, 16, 16, 1);
  font-size: 18px;
  text-align: center;
  line-height: 43px;
}
</style>
