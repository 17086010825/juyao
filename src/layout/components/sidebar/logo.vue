<!--
 * @Description:
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-02-25 10:59:03
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-27 11:24:04
-->
<script setup lang="ts">
import { useNav } from '@/layout/hooks/useNav'
import logo from '@/assets/logo.png'
import logoMini from '@/assets/logo-mini.png'

const props = defineProps({
  collapse: Boolean,
})

const { title } = useNav()
</script>

<template>
  <div class="sidebar-logo-container" :class="{ collapses: props.collapse }">
    <transition name="sidebarLogoFade">
      <router-link v-if="props.collapse" key="props.collapse" :title="title" class="sidebar-logo-link" to="/">
        <!-- <FontIcon icon="team-iconlogo" svg style="width: 35px; height: 35px" /> -->
        <img :src="logoMini" class="logo-mini" style="width: 35px; height: 35px" />
        <!-- <span class="sidebar-title">{{ title }}</span> -->
      </router-link>
      <router-link v-else key="expand" :title="title" class="sidebar-logo-link" to="/">
        <!-- <FontIcon icon="team-iconlogo" svg style="width: 35px; height: 35px" /> -->
        <img :src="logo" style="width: 210px; height: 35x" />
        <!-- <span class="sidebar-title">{{ title }}</span> -->
      </router-link>
    </transition>
  </div>
</template>

<style lang="scss" scoped>
.sidebar-logo-container {
  position: relative;
  width: 100%;
  height: 48px;
  text-align: center;
  overflow: hidden;
  // .collapses {
  //   .sidebar-logo-link {
  //     padding-left: 10px;
  //   }
  // }

  .sidebar-logo-link {
    height: 100%;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    // margin-top: 5px;
    padding-left: 0px;

    .sidebar-title {
      display: block;
      width: 160px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      text-align: left;
      color: #1890ff;
      font-weight: 600;
      font-size: 20px;
      margin-top: 10px;
      font-family: Avenir, Helvetica Neue, Arial, Helvetica, sans-serif;
    }
  }

  .collapses {
    .sidebar-logo {
      margin-right: 0;
    }
  }
}
.collapses .sidebar-logo-link {
  padding-left: 10px;
  align-items: center;
}
</style>
