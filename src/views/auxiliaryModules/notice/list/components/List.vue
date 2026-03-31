<!--
 * @Author: bowen
 * @Date: 2023-04-16 14:37:53
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-25 09:19:31
 * @Description: file content
-->
<script setup lang="ts">
import * as api from '@/api/auxiliaryModules/notice'
import useMessage from '@/hook/useMessage'
import { PERM } from '@/directives/permission/Perm'
import SetUpModalVue from '@/views/auxiliaryModules/notice/list/components/SetUpModal/index.vue'
import useDialog from '@/hook/useDialog'

defineProps({
  data: {
    type: Object as PropType<any>,
    required: true,
  },
})

const emits = defineEmits(['refresh', 'edit'])

const { dialog, openDialog, closeDialog } = useDialog()
const { messageBox } = useMessage()

const height = ref(0)

const formatRichText = (content: string) => {
  const regex = /<img\b[^>]*>/gs
  return content.replaceAll(regex, '[图片]')
}

const handleCancelTop = async (row) => {
  messageBox(
    '取消置顶',
    () =>
      api.noticeSetUpTop({
        id: row.id,
        flag: 0,
        hour: 0,
      }),
    'warning',
  ).then(() => {
    emits('refresh')
  })
}

const handleCancelPlacement = async (row) => {
  messageBox(
    '取消投放',
    () =>
      api.noticeSetUpPlacement({
        id: row.id,
        flag: 0,
        hour: 0,
      }),
    'warning',
  ).then(() => {
    emits('refresh')
  })
}

const handleDelete = async (row) => {
  messageBox(
    '删除',
    () =>
      api.deleteNotice({
        id: row.id,
      }),
    'warning',
  ).then(() => {
    emits('refresh')
  })
}

onMounted(() => {
  const clientHeight = document.documentElement.clientHeight
  height.value = clientHeight - 48 - 38 - 24 - 96 - 16 - 44 - 24
})
</script>

<template>
  <el-scrollbar :height="height">
    <div v-for="(item, index) in data" :key="item.id" class="list_item">
      <div class="content jy-flex-row">
        <div class="header jy-flex-row" style="width: 100px">
          <div class="jy-align-center" style="height: 100%">
            {{ index + 1 }}
          </div>
          <div></div>
        </div>
        <div class="jy-flex-col jy-justify-evenly" style="width: 100%">
          <div class="jy-align-center">
            <div class="classify_tag">{{ item.typeName }}</div>
            <div class="title">{{ item.title }}</div>
            <div v-if="item.isPush === 1" class="status_tag">投放中</div>
          </div>
          <div class="jy-justify-between">
            <div
              v-ellipsis
              v-html="formatRichText(item.content)"
              class="richText"
              style="width: 400px"
            ></div>
            <div class="jy-table-operator-box">
              <el-link
                v-auth="[item.butPcPerm, PERM.cancel_put]"
                type="primary"
                @click="handleCancelPlacement(item)"
                >取消投放</el-link
              >
              <el-link
                v-auth="[item.butPcPerm, PERM.put_in]"
                type="primary"
                @click="
                  openDialog('SetUpModalVue', {
                    type: 'placement',
                    title: '投放',
                    data: item,
                  })
                "
                >投放</el-link
              >
              <el-link
                v-auth="[item.butPcPerm, PERM.cancelTop]"
                type="primary"
                @click="handleCancelTop(item)"
                >取消置顶</el-link
              >
              <el-link
                v-auth="[item.butPcPerm, PERM.top]"
                type="primary"
                @click="
                  openDialog('SetUpModalVue', {
                    type: 'top',
                    title: '置顶',
                    data: item,
                  })
                "
                >置顶</el-link
              >
              <el-link
                v-auth="[item.butPcPerm, PERM.edit]"
                type="primary"
                @click="emits('edit', item)"
                >编辑</el-link
              >
              <el-link
                v-auth="[item.butPcPerm, PERM.delete]"
                type="primary"
                @click="handleDelete(item)"
                >删除</el-link
              >
            </div>
          </div>
          <div class="jy-justify-between" style="color: var(--jy-color-grey)">
            <div>
              {{ item.noticeDeptName }}-{{ item.noticeUserName }}&nbsp;
              {{ item.noticeTime }}
            </div>
            <div class="jy-align-center">
              <IconifyIconOffline icon="view" />
              <span style="margin-left: 12px">{{ item.readNum }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </el-scrollbar>
  <SetUpModalVue
    :visible="dialog['SetUpModalVue']"
    :row="dialog.row"
    @close="closeDialog('SetUpModalVue')"
    @refresh="emits('refresh')"
  />
</template>

<style scoped lang="scss">
.list_item {
  border-bottom: 1px solid var(--el-border-color);
  padding: 12px 0;
  .content {
    height: 100px;
    padding: 0 24px;
    .richText {
      & > p {
        display: flex;
      }
    }
    .classify_tag {
      background-color: #ede;
      border-radius: 5px;
      padding: 3px 12px;
      margin-right: 12px;
      font-size: 13px;
    }
    .title {
      font-size: 14px;
      font-weight: 600;
    }
    .status_tag {
      background-color: #eee;
      font-size: 12px;
      border-radius: 5px;
      padding: 3px 12px;
      margin-left: 12px;
    }
  }
}
</style>
