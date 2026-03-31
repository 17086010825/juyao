<!--
 * @Description: 户型图
 * @Date: 2023-01-15 13:54:27
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-29 08:52:51
 * @FilePath: \juyao-business\src\views\house\second\detail\components\VR\ApartmentImg.vue
-->
<script lang="ts" setup>
import { ElMessage, ElMessageBox } from 'element-plus'
import { PERM } from '@/directives/permission/Perm'
import {
  houseSecondFloorPlans,
  houseSecondFloorPlansDelete,
} from '@/api/house/second/detail'
import TitleBar from '@/components/TitleBar/index.vue'
import SelectApartment from '@/views/house/second/detail/dialog/houseImg/SelectApartment.vue'
import MultiImage from '@/views/house/second/detail/dialog/houseImg/MultiImage.vue'
import PainLayoutModalVue from '@/views/house/second/detail/dialog/houseImg/PainLayoutModal.vue'
import moreFloor from '@/assets/moreFloor.png'
import hiden from '@/assets/hiden.png'
import { useVRStore } from '@/views/house/second/detail/store/useVRStore'

const { moreLoad, VRImgState } = useVRStore()
const props = defineProps({
  id: String, //房源id
  codeVillage: String, //小区code
  code: String,
})
const emit = defineEmits(['upload'])
const selectApartDialog = ref(false)
const imgList = ref([])
const loading = ref(false)
const dialogState = reactive({
  mutilDialog: false,
  multiList: [],
})
// 获取选中数据
const checkedList = computed(() => {
  return imgList.value.filter((i) => i.checked === true)
})

//获取户型图列表
const getList = async () => {
  loading.value = true
  const res: any = await houseSecondFloorPlans(props.id).catch(() => {
    loading.value = false
  })
  imgList.value = res.data || []
  imgList.value.forEach((e) => {
    e.url = e.imageUrl
  })
  loading.value = false
}
// 全选
const selectAll = () => {
  if (checkedList.value.length === imgList.value.length) {
    imgList.value.forEach((e) => {
      e.checked = false
    })
  } else {
    imgList.value.forEach((e) => {
      e.checked = true
    })
  }
}
// 选择户型图
const selectApart = () => {
  selectApartDialog.value = true
}
// 查看多层详情
const multiDetail = (row) => {
  console.log('🚀 ~ file: SelectApartment.vue:51 ~ multiDetail ~ row', row)
  dialogState.mutilDialog = true
  dialogState.multiList = row.floorLayersList
  dialogState.multiList.forEach((i) => {
    i.url = i.imageUrl
  })
}
// 删除
const deleteClick = (type, row) => {
  let ids = []
  checkedList.value.forEach((i) => {
    if (i.checked) ids.push(i.id)
  })
  ids = type === 'more' ? ids : [row.id]
  ElMessageBox.confirm('确定删除?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  }).then(() => {
    houseSecondFloorPlansDelete(props.id, { ids }).then((res) => {
      ElMessage.success('删除成功')
      getList()
      imgList.value.forEach((e) => {
        e.checked = false
      })
    })
  })
}
// 下载
const uploadImg = () => {
  moreLoad(checkedList.value, '户型图', true)
  checkedList.value.forEach((i) => {
    i.checked = false
  })
}

const PainLayoutModal = reactive({
  visible: false,
})

const handlePainLayout = () => {
  PainLayoutModal.visible = true
}

getList()
</script>
<template>
  <div v-loading="loading" class="house-img">
    <TitleBar>
      <template #title>户型图</template>
    </TitleBar>
    <div class="btn-box">
      <div class="left">
        <el-button
          type="primary"
          v-auth="[VRImgState.buttonAuth.imageFloorButton, PERM.choice_floor]"
          @click="selectApart"
          >选择户型图</el-button
        >
        <el-button type="primary" @click="handlePainLayout"
          >绘制户型图</el-button
        >
      </div>
      <div class="right">
        <el-button type="primary" @click="selectAll">{{
          imgList.length !== 0 && checkedList.length === imgList.length
            ? '取消全选'
            : '全选'
        }}</el-button>
        <el-button
          v-auth="[VRImgState.buttonAuth.imageFloorButton, PERM.download]"
          type="primary"
          :disabled="!checkedList.length"
          @click="uploadImg"
          >下载</el-button
        >
        <el-button
          v-auth="[VRImgState.buttonAuth.imageFloorButton, PERM.delete]"
          type="primary"
          :disabled="!checkedList.length"
          @click="deleteClick('more', {})"
          >删除</el-button
        >
      </div>
    </div>
    <div class="img-box">
      <ImageViewer :img-list="imgList" width="230" height="160">
        <template #rightTop="{ row }">
          <img v-if="row.floorType" class="feng" :src="moreFloor" alt="" />
        </template>
        <template #bottomRight="{ row }">
          <img v-if="!row.flagShow" class="hiden" :src="hiden" />
        </template>
        <template #default="{ row }">
          <span v-if="row.floorType" @click="multiDetail(row)">详情</span>
        </template>
        <template #hover="{ row }">
          <span
            v-auth="[row.butPcPerm, PERM.delete]"
            @click="deleteClick('single', row)"
            >删除
          </span>
        </template>
        <template #footer="{ row }">
          <div class="img-footer">
            <div class="info">
              <span class="village">{{ row.village }}</span>
              <span>{{ row.createByName }}</span>
            </div>
            <div class="checkbox">
              <div>
                <el-checkbox v-model="row.checked" />
              </div>
              <span>{{ row.createTime || '-' }}</span>
            </div>
          </div>
        </template>
      </ImageViewer>
    </div>
    <!-- 选择户型图 -->
    <SelectApartment
      v-if="selectApartDialog"
      :id="id"
      :code-village="codeVillage"
      :code="code"
      @on-cancel="selectApartDialog = false"
      @refresh="getList"
    />
    <!-- 查看多层户型图详情 -->
    <MultiImage
      v-if="dialogState.mutilDialog"
      :img-list="dialogState.multiList"
      @on-cancel="dialogState.mutilDialog = false"
    />
    <PainLayoutModalVue
      :visible="PainLayoutModal.visible"
      @close="PainLayoutModal.visible = false"
    />
  </div>
</template>
<style lang="scss" scoped>
.house-img {
  margin-top: 23px;
  .btn-box {
    display: flex;
    justify-content: space-between;
  }
  .img-box {
    margin-top: 18px;
    .img-footer {
      position: absolute;
      bottom: 0;
      background: rgba(0, 0, 0, 0.5);
      color: #fff;
      padding: 15px 10px;
      font-size: 10px;
      width: 100%;
      z-index: 99;
      .info {
        text-align: right;
        .village {
          margin-right: 10px;
        }
      }
      .checkbox {
        display: flex;
        align-items: center;
        justify-content: space-between;
        .location_icon {
          display: inline-block;
          width: 15px;
          height: 15px;
          background: url('@/assets/location_success.png');
          background-size: 100%;
          position: absolute;
          top: 18px;
          left: 9px;
        }
      }
    }
    .feng {
      position: absolute;
      right: 0;
      top: 0;
      width: 50px;
      height: 50px;
    }
    .hiden {
      position: absolute;
      left: 0;
      top: 0;
      width: 70px;
      height: 30px;
    }
  }
}
:deep(.el-button--primary) {
  background: #3370ff;
  border: none;
}
:deep(.is-plain) {
  border: 1px solid #3370ff;
  background: #fff;
  color: #3370ff;
}
:deep(.el-checkbox__input.is-checked + .el-checkbox__label) {
  color: #fff;
}
:deep(.el-checkbox__label) {
  display: none;
}
:deep(.el-checkbox) {
  height: auto;
}
:deep(.image-view-item) {
  border-radius: 5px;
}
</style>
