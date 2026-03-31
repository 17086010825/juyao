<!--
 * @Author: bowen
 * @Date: 2023-02-10 20:23:42
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-20 10:17:31
 * @Description: 文件扫描件卡片
-->
<script setup lang="ts">
import * as api from '@/api/trade/secondHand/detail/scan'
import useMessage from '@/hook/useMessage'
import { downloadImage } from '@/utils/utils'
import { useScanInfoStore } from '@/views/trade/secondHandHouseTrade/detail/store/useScanInfoStore'
import { PERM } from '@/directives/permission/Perm'
const scanInfoStore = useScanInfoStore()

const defaultImg =
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzPA5CiXXLUjhDGd_NMjNGydZwUnv80DEw0w&usqp=CAU'

const { messageBox } = useMessage()

const props = defineProps({
  data: Object as PropType<any>,
})
const emits = defineEmits(['cb'])
const cardData = computed(() => props.data)

const handleCheckBoxChange = () => {
  emits('cb', cardData.value)
}

const handleDelete = async (id) => {
  await messageBox('删除', () => api.deleteData({ fileId: id }), 'warning')
  scanInfoStore.getInfo()
}
</script>

<template>
  <div class="card">
    <div class="jy-flex-row">
      <img :src="cardData.url" class="card_img" />
      <div class="card_content jy-flex-col jy-justify-between">
        <div>
          <div class="card_content_header jy-align-baseline jy-justify-between">
            <div class="card_content_header_title">
              {{ cardData.fileTypeName }}
            </div>
            <div class="card_content_header_tag">
              {{ cardData.checkStatusName }}
            </div>
            <el-checkbox
              v-model="cardData.isCheck"
              class="card_content_header_checkbox"
              label=""
              @change="handleCheckBoxChange"
            />
            />
          </div>

          <div class="card_content_sub_title">
            {{ cardData.fileSubTypeName }}
          </div>
        </div>

        <div class="card_content_sub">
          <div>{{ cardData.makerUserName }}</div>
          <div>{{ cardData.makerDate }}</div>
        </div>
      </div>
    </div>
    <div class="jy-align-center jy-justify-end">
      <el-button
        v-auth="[cardData.butPcPerm, PERM.download]"
        link
        type="primary"
        @click="
          downloadImage(
            data.url,
            data.fileTypeName + '_' + data.fileSubTypeName,
          )
        "
      >
        下载
      </el-button>
      <el-button
        v-auth="[cardData.butPcPerm, PERM.delete]"
        link
        type="danger"
        style="margin-left: 16px"
        @click="handleDelete(data.id)"
        >删除</el-button
      >
    </div>
  </div>
</template>

<style lang="scss" scoped>
.card {
  border: 1px solid #dbdee9;
  min-width: 300px;
  width: 100%;
  padding: 12px;
  border-radius: 5px;
  margin-bottom: 12px;

  .card_img {
    width: 108px;
    height: 108px;
    min-width: 108px;
    min-height: 108px;
  }
  .card_content {
    margin-left: 12px;
    width: 100%;
    .card_content_header {
      position: relative;
      .card_content_header_title {
        width: 60%;
        font-size: 14px;
        font-family: PingFangSC-Medium, PingFang SC;
        font-weight: 500;
        color: #1f2329;
      }
      .card_content_header_tag {
        font-size: 14px;
        color: var(--jy-color-blue);
        margin-right: 20px;
      }
      .card_content_header_checkbox {
        position: absolute;
        top: -5px;
        right: 0px;
      }
    }
    .card_content_sub_title {
      width: 100%;
      font-size: 14px;
      font-family: PingFangSC-Medium, PingFang SC;
      font-weight: 500;
      color: #1f2329;
    }
    .card_content_sub {
      color: #c3ccd9;
      font-size: 14px;
      font-family: PingFangSC-Regular, PingFang SC;
    }
  }
}
</style>
