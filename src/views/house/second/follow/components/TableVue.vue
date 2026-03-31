<!--
 * @Description: 跟进记录table
 * @Date: 2023-02-07 19:18:52
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-13 15:14:48
 * @FilePath: \juyao-business\src\views\house\second\follow\components\TableVue.vue
-->
<script lang="ts" setup>
import { PERM } from '@/directives/permission/Perm'
import PlayAduioDialog from "@/views/house/second/follow/dialog/PlayAduio.vue"
import Audio from '@/views/house/second/detail/components/follow/Audio.vue'
import FollowDialog from '@/views/house/second/detail/dialog/FollowDialog.vue'

const props = defineProps({
  maxHeight: Number,
  tableData: Array,
  chargeTypeList: {
    type: Array,
    default: () => {
      return []
    },
  },
})
const emit = defineEmits(['refresh'])
const playDialog = ref(false)
const playUrl = ref('')
const dialogState = reactive({
  followDialog: false,
  secondId: '',
  id: '',
})


/* 播放 */
const playAudio = (row) => {
  playDialog.value = true
  playUrl.value = row.playUrl
}
/* 编辑 */
const editAudio = (row) => {
  dialogState.followDialog = true
  dialogState.secondId = row.secondId
  dialogState.id = row.id
}

</script>
<template>
  <div>
    <el-table :data="tableData" :style="{ height: maxHeight + 'px' }">
      <el-table-column prop="followTime" label="跟进时间" min-width="180" />
      <el-table-column prop="codeDeal" label="房源编号" min-width="150" />
      <el-table-column prop="followWayName" label="跟进方式" min-width="90" />
      <el-table-column prop="followUserName" label="跟进人" min-width="170" />
      <el-table-column prop="followResultName" label="跟进结果" min-width="150" />
      <el-table-column prop="describeDetails" show-overflow-tooltip label="跟进详情" min-width="160" />
      <el-table-column label="通话记录" align="right" width="110">
        <template #default="{ row }">
          <!-- 在录音点击或者操作栏点击播放 -->
          <Audio ref="audioRef" :play-url="row.playUrl" v-if="row.playUrl" :audioType="false" />
        </template>
      </el-table-column>

      <el-table-column prop="name" align="left" label="操作" min-width="150" fixed="right">
        <template #default="{ row }">
          <el-button v-auth="[row.butPcPerm, PERM.edit]" link type="primary" @click="editAudio(row)">编辑</el-button>
          <el-button v-auth="[row.butPcPerm, PERM.play_recording]" link type="primary"
            @click="playAudio(row)">播放</el-button>
        </template>
      </el-table-column>
    </el-table>
    <!-- 编辑跟进人 -->
    <FollowDialog v-if="dialogState.followDialog" :id="dialogState.secondId" :follow-id="dialogState.id"
      @on-cancel="dialogState.followDialog = false" @refresh="emit('refresh')" />
    <!-- 播放录音 -->
    <PlayAduioDialog v-if="playDialog" @on-cancel="playDialog = false" :play-url="playUrl" />
  </div>
</template>
