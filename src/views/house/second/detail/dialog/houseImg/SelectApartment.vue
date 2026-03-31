<!--
 * @Description: 选择户型图
 * @Date: 2023-01-17 15:34:08
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-05 09:17:07
 * @FilePath: \juyao-business\src\views\house\second\detail\dialog\houseImg\SelectApartment.vue
-->
<script lang="ts" setup>
import { ElMessage } from 'element-plus'
import { houseSecondFloorPlansDic, queryVillageFloor } from '@/api/house/second/detail'
import moreFloor from '@/assets/moreFloor.png'
import MultiImage from '@/views/house/second/detail/dialog/houseImg/MultiImage.vue'
const props = defineProps({
  id: String, //小区id
  codeVillage: String, //小区code
  code: String, //房源code
})
const emit = defineEmits(['onCancel', 'refresh'])

interface Plane {
  id: string
  imageUrl: string
  floorType: string
  coverUrl: string
  manyFloorList: object
}
const state = reactive({
  visible: true,
  loansDialog: false,
  taxDialog: false,
  activeName: 'first',
  planeData: {} as Plane, //选中户型图数据
})
const search = ref({
  room: '',
  hall: '',
  bathroom: '',
  kitchen: '',
  balcony: '',
  type: '',
  villageCode: props.codeVillage,
})
const imgList = ref([])
const mutilDialog = ref(false)
const multiList = ref([])

// 获取户型图列表
const getList = async () => {
  const res = await queryVillageFloor(search.value)
  imgList.value = res.data || []
  imgList.value.forEach((i) => {
    i.url = i.imageUrl
    i.checked = false
  })
}
// 查看多层详情
const multiDetail = (row) => {
  console.log('🚀 ~ file: SelectApartment.vue:51 ~ multiDetail ~ row', row)
  mutilDialog.value = true
  multiList.value = row.manyFloorList
  multiList.value.forEach((i) => {
    i.url = i.imageUrl
  })
}

// 查询
const onSearch = () => {
  getList()
}
// 重置
const onReaset = () => {
  const obj = {
    room: '',
    hall: '',
    bathroom: '',
    kitchen: '',
    balcony: '',
    type: '',
  }
  Object.assign(search.value, obj)
  getList()
}

// 选择户型图
const selectPlane = (row) => {
  state.planeData = row
}
const onCancel = () => {
  state.visible = false
  emit('onCancel')
}
const onSubmit = () => {
  const manyFloorList = state.planeData.manyFloorList
  console.log("🚀 ~ file: SelectApartment.vue:94 ~ onSubmit ~ manyFloorList:", state.planeData)
  if (state.planeData.floorType && !manyFloorList) {
    return ElMessage.error('请选择户型图')
  }
  manyFloorList?.forEach((i) => {
    i.roomInfo = `${i.room}室${i.hall}厅${i.kitchen}卫${i.balcony}阳台${i.bathroom}厨房`
    i.houseTotalArea = i.area
  })
  const params = {
    roomInfo: `${state.planeData.room}室${state.planeData.hall}厅${state.planeData.kitchen}卫${state.planeData.balcony}阳台${state.planeData.bathroom}厨房`,
    houseTotalArea: state.planeData.houseTotalArea,
    secondId: props.id,
    codeDeal: props.code,
    dictionaryId: state.planeData.id,
    imageUrl: state.planeData.imageUrl,
    floorType: state.planeData.floorType,
    coverUrl: state.planeData.coverUrl,
    layerVo: state.planeData.manyFloorList,
  }
  console.log('提交', params)

  houseSecondFloorPlansDic(params).then((res) => {
    ElMessage.success('新增成功')
    emit('refresh')
    emit('onCancel')
  })
}

getList()
</script>
<template>
  <div>
    <el-dialog v-model="state.visible" title="选择户型图" width="1200px" :before-close="onCancel">
      <el-form v-model="search">
        <el-row>
          <el-col :span="13">
            <el-form-item label="居室信息">
              <div class="room-box">
                <el-input v-model="search.room" v-number="1" style="width: 120px">
                  <template #append>室</template>
                </el-input>
                <el-input v-model="search.hall" v-number="1" style="width: 120px">
                  <template #append>厅</template>
                </el-input>
                <el-input v-model="search.kitchen" v-number="1" style="width: 120px">
                  <template #append>卫</template>
                </el-input>
                <el-input v-model="search.balcony" v-number="1" style="width: 120px">
                  <template #append>厨</template>
                </el-input>
                <el-input v-model="search.bathroom" v-number="1" style="width: 120px">
                  <template #append>阳台</template>
                </el-input>
              </div>
            </el-form-item>
          </el-col>
          <el-col :span="10">
            <div class="btn-box">
              <el-button type="primary" @click="onSearch">查询</el-button>
              <el-button @click="onReaset">重置</el-button>
            </div>
          </el-col>
        </el-row>
      </el-form>

      <div class="img-box">
        <ImageViewer :img-list="imgList" width="250" height="160">
          <template #bottomRight="{ row }">
            <img v-if="row.floorType" class="hiden" :src="moreFloor" alt="" />
          </template>
          <template #footer="{ row }">
            <div class="img-footer">
              <span v-if="row.id === state.planeData.id" class="selected">✓</span>
              <div>
                <span>{{ row.roomInfo }}</span>
                <span style="margin-left: 20px">建面：{{ row.houseTotalArea }}㎡</span>
              </div>
            </div>
          </template>
          <template #default="{ row }">
            <span v-if="row.floorType" @click="multiDetail(row)">详情</span>
            <span @click="selectPlane(row)">选择户型图</span>
          </template>
        </ImageViewer>
      </div>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="onCancel">取消</el-button>
          <el-button type="primary" @click="onSubmit"> 提交 </el-button>
        </span>
      </template>
    </el-dialog>
    <MultiImage v-if="mutilDialog" :img-list="multiList" @on-cancel="mutilDialog = false" />
  </div>
</template>
<style lang="scss" scoped>
.room-box {
  display: flex;
}

.btn-box {
  text-align: right;
}

.img-footer {
  position: absolute;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  color: #fff;
  padding: 15px 10px;
  font-size: 10px;
  width: 100%;
  z-index: 99;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.hiden {
  position: absolute;
  right: 0;
  top: 0;
  width: 70px;
  height: 50px;
}

.selected {
  font-size: 18px;
  font-weight: bold;
  color: red;
}
</style>
