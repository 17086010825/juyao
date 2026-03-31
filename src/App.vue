<!--
 * @Description:
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-02-25 10:59:03
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-25 15:51:38
-->
<template>
  <el-config-provider :locale="currentLocale">
    <router-view />
  </el-config-provider>
</template>

<script lang="ts">
import { defineComponent } from "vue";
import { ElConfigProvider } from "element-plus";
import zhCn from "element-plus/lib/locale/lang/zh-cn";
export default defineComponent({
  name: "app",
  components: {
    [ElConfigProvider.name]: ElConfigProvider
  },
  computed: {
    currentLocale() {
      return zhCn;
    }
  }
});
</script>
