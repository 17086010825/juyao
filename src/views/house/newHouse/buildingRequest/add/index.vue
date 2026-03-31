<!--
 * @Author: bowen
 * @Date: 2022-10-10 16:13:11
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-27 09:27:59
 * @Description:新增楼盘
-->
<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'
import type { FormInstance, FormRules } from 'element-plus'
import { ElMessage } from 'element-plus'
import BlueTitleBar from '@/components/TitleBar/blue.vue'
import MapModalVue from './components/MapModal/index.vue'
import { deepClone } from '@hz_org/utils'
import { checkNumberWith2Point } from '@/utils/form'
import useEnum from '@/hook/useEnum'
import { buildingRequestSave } from '@/api/house/newHouse/buildingRequest/list'
import RegionSearchVue from '@/components/linkage/RegionSearch.vue'

const router = useRouter()
const { enumMap, initEnum } = useEnum()

const formRef = ref<FormInstance>(null)

const form = ref<any>({
  // 楼盘名称
  villageName: '',
  villageCode: '',
  // 所属区域
  areaName: '',
  areaCode: '',
  regionName: '',
  regionCode: '',
  // 楼盘地址
  address: '',
  // 售楼处地址
  salesAddress: '',
  // 最小面积
  areaMin: '',
  // 最大面积
  areaMax: '',
  // 单价
  referencePrice: null,
  // 总价区间
  totalPriceMin: null,
  totalPriceMax: null,
  // 单价区间
  priceMin: null,
  priceMax: null,
  // 户型
  room: [],
  // 装修
  renovation: '',
  // 用途
  purpose: [],
  // 类型
  houseType: [],
  // 特色
  item: [],
})

const modal = reactive({
  visible: false,
  title: '地图选点',
  searchText: '',
  type: '',
})

//表单校验
const formRules = reactive<FormRules>({
  // 楼盘名称
  villageName: [
    { required: true, message: '请输入楼盘名称', trigger: 'blur' },
    { min: 1, max: 1000, message: '最多输入1000字符', trigger: 'blur' },
  ],
  // 所属区域
  area: [
    { required: true, message: '楼盘区域不能为空', trigger: 'blur' },
    { min: 1, max: 1000, message: '最多输入1000字符', trigger: 'blur' },
  ],
  // 楼盘地址
  address: [
    { required: true, message: '请输入楼盘详细地址', trigger: 'blur' },
    { min: 1, max: 1000, message: '最多输入1000字符', trigger: 'blur' },
  ],
  // 售楼处地址
  salesAddress: [
    { required: true, message: '请输入楼盘详细地址', trigger: 'blur' },
    { min: 1, max: 1000, message: '最多输入1000字符', trigger: 'blur' },
  ],
  // 面积区间
  areaMin: [
    { required: true, message: '请输入最小面积', trigger: 'blur' },
    { min: 1, max: 1000, message: '最多输入1000字符', trigger: 'blur' },
    { validator: checkNumberWith2Point, trigger: 'blur' },
  ],
  areaMax: [
    { required: true, message: '请输入最大面积', trigger: 'blur' },
    { min: 1, max: 1000, message: '最多输入1000字符', trigger: 'blur' },
    { validator: checkNumberWith2Point, trigger: 'blur' },
  ],
  // 参考单价
  referencePrice: [
    { required: true, message: '请输入单价金额', trigger: 'blur' },
    {
      type: 'number',
      message: '输入框内不能输入整数数字以外字符',
      trigger: 'blur',
    },
  ],
  // 总价区间
  totalPriceMin: [
    { required: false, message: '请输入最小总价', trigger: 'blur' },
    {
      type: 'number',
      message: '输入框内不能输入整数数字以外字符',
      trigger: 'blur',
    },
  ],
  totalPriceMax: [
    { required: false, message: '请输入最大总价', trigger: 'blur' },
    {
      type: 'number',
      message: '输入框内不能输入整数数字以外字符',
      trigger: 'blur',
    },
  ],
  // 单价区间
  priceMin: [
    { required: false, message: '请输入最小单价', trigger: 'blur' },
    {
      type: 'number',
      message: '输入框内不能输入整数数字以外字符',
      trigger: 'blur',
    },
  ],
  priceMax: [
    { required: false, message: '请输入最大单价', trigger: 'blur' },
    {
      type: 'number',
      message: '输入框内不能输入整数数字以外字符',
      trigger: 'blur',
    },
  ],
  // 户型
  room: [
    {
      type: 'array',
      required: true,
      message: '最少选择一项',
      trigger: 'change',
    },
  ],
  // 装修
  renovation: [{ required: true, message: '最少选择一项', trigger: 'change' }],
  // 用途
  purpose: [
    {
      type: 'array',
      required: true,
      message: '最少选择一项',
      trigger: 'change',
    },
  ],
  // 类型
  houseType: [
    {
      type: 'array',
      required: true,
      message: '最少选择一项',
      trigger: 'change',
    },
  ],
  // 特色
  item: [
    {
      type: 'array',
      required: true,
      message: '最少选择一项',
      trigger: 'change',
    },
  ],
})

/**
 * @description: 取消
 * @return {*}
 */
const handleCancel = () => {
  router.back()
}

/**
 * @description: 提交
 * @return {*}
 */
const handleSubmit = () => {
  formRef.value.validate((state) => {
    if (state) {
      const params: any = deepClone(form.value)
      params.room = params.room.toString()
      params.houseType = params.houseType.toString()
      params.purpose = params.purpose.toString()
      params.item = params.item.toString()

      buildingRequestSave(params).then((res) => {
        if (res.code === 200) {
          ElMessage.success({
            message: '新增楼盘成功！',
          })
          router.back()
        } else {
          ElMessage.error({
            message: res.message,
          })
        }
      })
    }
  })
}

/**
 * @description:地图选点
 * @param {*} data
 * @return {*}
 */
const handleMapSelect = (data) => {
  if (!modal.type) {
    return
  }
  form.value[modal.type] = data.address
  if (modal.type === 'address') {
    form.value.villageLongitude = data.point.lng
    form.value.villageLatitude = data.point.lat
  } else if (modal.type === 'salesAddress') {
    form.value.salesLongitude = data.point.lng
    form.value.salesLatitude = data.point.lat
  }

  modal.visible = false
}

const handleRegion = (e) => {
  form.value.regionCode = e[0]
  if (e.length === 2) {
    form.value.areaCode = e[1]
  }
}

const handleChangeWithName = (e) => {
  form.value.regionName = e[0]
  if (e.length === 2) {
    form.value.areaName = e[1]
  }
}

onMounted(async () => {
  initEnum()
})
</script>

<template>
  <div>
    <el-form
      ref="formRef"
      :model="form"
      :rules="formRules"
      label-suffix=":"
      label-width="120px"
    >
      <BlueTitleBar>
        <template #title>楼盘信息</template>
      </BlueTitleBar>
      <el-row justify="space-around">
        <el-col :span="10">
          <el-form-item prop="villageName" label="小区名称">
            <el-input
              v-model="form.villageName"
              placeholder="请输入楼盘名称"
              clearable
            />
          </el-form-item>
        </el-col>
        <el-col :span="10">
          <el-form-item prop="areaName" label="所属区域">
            <!-- <el-input v-model="form.areaName" placeholder="请输入所属区域" clearable /> -->
            <RegionSearchVue
              :model-value="form.region"
              @change="handleRegion"
              @change-with-name="handleChangeWithName"
            />
          </el-form-item>
        </el-col>
        <el-col :span="10">
          <el-form-item prop="address" label="详细地址">
            <div class="input_group">
              <el-input
                v-model="form.address"
                placeholder="请输入楼盘详细地址"
              />
              <el-button
                class="btn"
                @click="
                  () => {
                    modal.visible = true
                    modal.searchText = form.address
                    modal.type = 'address'
                  }
                "
              >
                设置坐标
              </el-button>
            </div>
          </el-form-item>
        </el-col>
        <el-col :span="10">
          <el-form-item prop="salesAddress" label="售楼处地址">
            <div class="input_group">
              <el-input
                v-model="form.salesAddress"
                placeholder="请输入楼盘详细地址"
              />
              <el-button
                class="btn"
                @click="
                  () => {
                    modal.visible = true
                    modal.searchText = form.salesAddress
                    modal.type = 'salesAddress'
                  }
                "
              >
                设置坐标
              </el-button>
            </div>
          </el-form-item>
        </el-col>
        <el-col :span="10">
          <el-form-item label="面积区间" required>
            <div class="input_group">
              <el-form-item prop="areaMin">
                <el-input v-model="form.areaMin" placeholder="请输入最小面积">
                  <template #append>m²</template>
                </el-input>
              </el-form-item>
              <div class="to">-</div>
              <el-form-item prop="areaMax">
                <el-input v-model="form.areaMax" placeholder="请输入最大面积">
                  <template #append>m²</template>
                </el-input>
              </el-form-item>
            </div>
          </el-form-item>
        </el-col>
        <el-col :span="10">
          <el-form-item prop="referencePrice" label="参考单价">
            <el-input
              v-model.number="form.referencePrice"
              placeholder="请输入单价金额"
            >
              <template #append>元/m²</template>
            </el-input>
          </el-form-item>
        </el-col>
        <el-col :span="10">
          <el-form-item label="总价区间">
            <div class="input_group">
              <el-form-item prop="totalPriceMin">
                <el-input
                  v-model.number="form.totalPriceMin"
                  placeholder="请输入最小总价"
                >
                  <template #append>万</template>
                </el-input>
              </el-form-item>
              <div class="to">-</div>
              <el-form-item prop="totalPriceMax">
                <el-input
                  v-model.number="form.totalPriceMax"
                  placeholder="请输入最大总价"
                >
                  <template #append>万</template>
                </el-input>
              </el-form-item>
            </div>
          </el-form-item>
        </el-col>
        <el-col :span="10">
          <el-form-item label="单价区间">
            <div class="input_group">
              <el-form-item prop="priceMin">
                <el-input
                  v-model.number="form.priceMin"
                  placeholder="请输入最小单价"
                >
                  <template #append>元</template>
                </el-input>
              </el-form-item>
              <div class="to">-</div>
              <el-form-item prop="priceMax">
                <el-input
                  v-model.number="form.priceMax"
                  placeholder="请输入最大单价"
                >
                  <template #append>元</template>
                </el-input>
              </el-form-item>
            </div>
          </el-form-item>
        </el-col>
        <el-col :span="22">
          <el-form-item prop="room" label="户型">
            <el-checkbox-group v-model="form.room">
              <el-checkbox
                v-for="item in enumMap['HouseNewHouseTypeEnum']"
                :key="item.code"
                :label="item.code"
                name="type"
              >
                {{ item.label }}
              </el-checkbox>
            </el-checkbox-group>
          </el-form-item>
        </el-col>
        <el-col :span="22">
          <el-form-item prop="renovation" label="装修">
            <el-radio-group v-model="form.renovation">
              <el-radio
                v-for="item in enumMap['HouseNewRenovationEnum']"
                :key="item.code"
                :label="item.code"
                >{{ item.label }}</el-radio
              >
            </el-radio-group>
          </el-form-item>
        </el-col>

        <el-col :span="22">
          <el-form-item prop="purpose" label="用途">
            <el-checkbox-group v-model="form.purpose">
              <el-checkbox
                v-for="item in enumMap['HousePurposeEnum']"
                :key="item.code"
                :label="item.code"
                name="type"
                >{{ item.label }}</el-checkbox
              >
            </el-checkbox-group>
          </el-form-item>
        </el-col>

        <el-col :span="22">
          <el-form-item prop="houseType" label="类型">
            <el-checkbox-group v-model="form.houseType">
              <el-checkbox
                v-for="item in enumMap['HouseNewApplyPurposeEnum']"
                :key="item.code"
                :label="item.code"
                name="type"
                >{{ item.label }}</el-checkbox
              >
            </el-checkbox-group>
          </el-form-item>
        </el-col>

        <el-col :span="22">
          <el-form-item prop="item" label="特色">
            <el-checkbox-group v-model="form.item">
              <el-checkbox
                v-for="item in enumMap['HouseNewFeatureEnum']"
                :key="item.code"
                :label="item.code"
                name="type"
              >
                {{ item.label }}
              </el-checkbox>
            </el-checkbox-group>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row justify="space-around">
        <el-col :span="4" :offset="18">
          <el-form-item label-width="0">
            <div class="btn_group">
              <el-button @click="handleCancel">取消</el-button>
              <el-button type="primary" @click="handleSubmit">保存</el-button>
            </div>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <MapModalVue
      :visible="modal.visible"
      :title="modal.title"
      :search-text="modal.searchText"
      @close="modal.visible = false"
      @submit="handleMapSelect"
    />
  </div>
</template>

<style lang="scss" scoped>
.input_group {
  display: flex;
  justify-content: space-between;
  width: 100%;
  .to {
    margin: 0 20px;
  }
  .btn {
    margin-left: 20px;
  }
}

.btn_group {
  display: flex;
  justify-content: flex-end;
  width: 100%;
}

:deep(.el-dialog__body) {
  padding: 12px;
}
</style>
