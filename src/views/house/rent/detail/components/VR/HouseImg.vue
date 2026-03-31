<!--
 * @Description: 房屋照片
 * @Date: 2023-01-15 13:54:27
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-20 16:37:45
 * @FilePath: \juyao-business\src\views\house\rent\detail\components\VR\HouseImg.vue
-->
<script lang="ts" setup>
import { ElMessage, ElMessageBox } from 'element-plus'
import { isLoading as loading } from '@/utils/http'
import { PERM } from '@/directives/permission/Perm'
import * as api from '@/api/house/rent/detail'
import TitleBar from '@/components/TitleBar/index.vue'
import feng from '@/assets/feng.png'
import hiden from '@/assets/hiden.png'
import { useVRStore } from '@/views/house/rent/detail/store/useVRStore'

const { moreLoad, VRImgState } = useVRStore()
const props = defineProps({
  imgList: {
    type: Array,
    default: () => {
      return []
    },
  },
  id: String, //房源id
})
const emit = defineEmits(['upload', 'refresh', 'changeType'])
const imgList = ref([]) //房屋图片列表
const state = reactive({
  selectAll: false,
})

watchEffect(() => {
  imgList.value = props.imgList

  imgList.value.forEach((i) => {
    i.url = i.imageUrl
    i.checked = false
  })
})
console.log('-----------2222-------', VRImgState)
// 获取选中数据
const checkedList = computed(() => {
  return imgList.value.filter((i) => i.checked === true)
})
// 获取是否有封面
const haveCover = computed(() => {
  const ids = []
  imgList.value.forEach((i) => {
    if (i.flagCover) {
      ids.push(i)
    }
  })
  return ids
}) as any
//清空选中checkBox
const imgCheckbox = () => {
  imgList.value.forEach((i) => {
    i.checked = false
  })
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
// 设置封面
const setCover = () => {
  const text = haveCover.value.length ? '取消' : '设置'
  let request
  if (haveCover.value.length) {
    request = api.houseRentImagesCancelCover(checkedList.value[0].id, props.id)
  } else {
    request = api.houseRentImagesCover(checkedList.value[0].id)
  }

  request
    .then((res) => {
      ElMessage.success(`${text}成功`)
      emit('refresh')
      imgCheckbox()
    })
    .catch(() => {
      imgCheckbox()
    })
}

// 下载
const uploadImg = () => {
  moreLoad(checkedList.value, '房屋图片', false)
}
// 显示，隐藏图片(批量)
const showHidd = (type) => {
  const idList = []
  checkedList.value.forEach((i) => {
    idList.push(i.id)
  })

  const param = {
    leaseId: props.id,
    idList,
    flagShow: type,
  }
  api
    .flagShow(param)
    .then((res) => {
      ElMessage.success('设置成功')
      emit('refresh')
      imgCheckbox()
    })
    .catch(() => {
      imgCheckbox()
    })
}
// 删除
const deleteImg = () => {
  ElMessageBox.confirm('确定删除此项?', '提示', {
    distinguishCancelAndClose: true,
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  }).then((res: any) => {
    let idList = []
    checkedList.value.forEach((i) => {
      idList.push(i.id)
    })
    api
      .rentImgDelete({ secondId: props.id, idList })
      .then((res) => {
        ElMessage.success('删除成功')
        emit('refresh')
        imgCheckbox()
      })
      .catch(() => {
        imgCheckbox()
      })
  })
}
</script>
<template>
  <div class="house-img">
    <TitleBar>
      <template #title>房屋照片</template>
    </TitleBar>
    <div class="btn-box" v-loading="loading">
      <div class="left">
        <el-button
          type="primary"
          v-auth="[VRImgState.buttonAuth.imageButton, PERM.uploadImage]"
          @click="emit('upload')"
          >上传</el-button
        >
        <el-button
          v-if="haveCover.length > 0"
          v-auth="[VRImgState.buttonAuth.imageButton, PERM.cancel_cover]"
          type="primary"
          :disabled="!checkedList.length || checkedList.length > 1"
          plain
          @click="setCover"
          >取消封面</el-button
        >
        <el-button
          v-auth="[VRImgState.buttonAuth.imageButton, PERM.set_cover]"
          v-else
          type="primary"
          :disabled="!checkedList.length || checkedList.length > 1"
          plain
          @click="setCover"
          >设置封面</el-button
        >
      </div>
      <div class="right">
        <el-button type="primary" @click="selectAll">{{
          checkedList.length === imgList.length ? '取消全选' : '全选'
        }}</el-button>
        <el-button
          v-auth="[VRImgState.buttonAuth.imageButton, PERM.down]"
          type="primary"
          :disabled="!checkedList.length"
          @click="uploadImg"
          >下载</el-button
        >
        <el-button
          type="primary"
          v-auth="[VRImgState.buttonAuth.imageButton, PERM.delete]"
          :disabled="!checkedList.length"
          @click="deleteImg()"
          >删除</el-button
        >
        <el-button
          type="primary"
          v-auth="[VRImgState.buttonAuth.imageButton, PERM.hide]"
          :disabled="!checkedList.length"
          @click="showHidd(0)"
          >隐藏</el-button
        >
        <el-button
          type="primary"
          v-auth="[VRImgState.buttonAuth.imageButton, PERM.show]"
          :disabled="!checkedList.length"
          @click="showHidd(1)"
          >显示</el-button
        >
        <el-button
          type="primary"
          v-auth="[VRImgState.buttonAuth.imageButton, PERM.updateType]"
          :disabled="!checkedList.length"
          @click="emit('changeType', checkedList)"
          >修改类型</el-button
        >
      </div>
    </div>
    <div class="img-box">
      <ImageViewer :img-list="imgList" width="270" height="230">
        <template #rightTop="{ row }">
          <img v-if="row.flagCover" class="feng" :src="feng" alt="" />
        </template>
        <template #bottomRight="{ row }">
          <img v-if="!row.flagShow" class="hiden" :src="hiden" alt="" />
        </template>
        <template #footer="{ row }">
          <div class="img-footer">
            <div class="info">
              <span class="village">{{ row.imageDeptName || '-' }}</span>
              <span>{{ row.createByName || '-' }}</span>
            </div>
            <div class="checkbox">
              <div>
                <i v-if="row.flagLocation" class="location_icon" />
                <i v-else class="location_icon" />
                <el-checkbox v-model="row.checked">
                  {{ row.imageTypeName || '-' }}
                </el-checkbox>
              </div>
              <span>{{ row.updateTime || '-' }}</span>
            </div>
          </div>
        </template>
      </ImageViewer>
    </div>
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

        .location_icon_error {
          display: inline-block;
          width: 15px;
          height: 15px;
          background: url('@/assets/location_error.png');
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
  color: #fff;
}

:deep(.el-checkbox) {
  height: auto;
}

:deep(.image-view-item) {
  border-radius: 5px;
}
</style>
