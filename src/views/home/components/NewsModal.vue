<!--
 * @Author: bowen
 * @Date: 2023-04-19 13:39:57
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-19 19:03:51
 * @Description: 新闻播报详情
-->
<script setup lang="ts">
import { useModalStore } from '@/views/home/store/useModalStore'
import * as api from '@/api/auxiliaryModules/pressReleases'

const modalStore = useModalStore()

const data = ref<any>({})

watch(
  () => modalStore.getModal('news'),
  (visible) => {
    console.log(modalStore.getData('news'))
    if (visible) {
      api
        .previewPressReleasesDetail({ id: modalStore.getData('news').id })
        .then((res: any) => {
          data.value = res.data
        })
    }
  },
)
</script>

<template>
  <el-dialog
    :model-value="modalStore.getModal('news')"
    title="新闻播报"
    @close="modalStore.closeModal('news')"
  >
    <div class="title">{{ data.title }}</div>
    <img :src="data.url" style="margin-top: 24px" />
    <div v-html="data.content" class="content" style="margin-top: 24px"></div>
    <div class="jy-justify-end" style="margin-top: 42px">
      作者:{{ data.createByName }}
    </div>
    <div class="jy-align-center jy-justify-between">
      <div class="jy-align-center">
        <div class="view_icon"></div>
        阅读人数:{{ data.readNum }}
      </div>
      <div>
        {{ data.createTime }}
      </div>
    </div>
  </el-dialog>
</template>

<style scoped>
.title {
  font-size: 22px;
  font-family: PingFangSC-Medium, PingFang SC;
  font-weight: 500;
  color: #252525;
}
.content {
  font-size: 18px;
  font-family: PingFangSC-Regular, PingFang SC;
  font-weight: 400;
  color: #252525;
}

.view_icon {
  width: 22px;
  height: 22px;
  background: url('@/assets/view.png');
}
</style>
