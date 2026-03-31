<!--

 * @Author: bowen
 * @Date: 2023-04-16 09:10:34
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-19 19:21:39
 * @Description: file content
-->
<script setup lang="ts">
import { ElMessage } from 'element-plus'
import useDialog from '@/hook/useDialog'
import TinymceVue from '@/components/Tinymce/index.vue'
import ImageUploadVue from '@/components/ReUpload/ImageUpload.vue'
import BuildingCard from '@/views/customer/source/management/component/newDetail/BuildingCard.vue'
import CheckBuildingDialog from '@/views/customer/source/management/dialog/CheckBuildingDialog.vue'
import useEnum from '@/hook/useEnum'
import { objArrUnique } from '@/utils/utils'
import * as api from '@/api/auxiliaryModules/appBanner'
import * as newHouseApi from '@/api/house/newHouse/list'

const { dialog, openDialog, closeDialog } = useDialog()
const { enumMap, initEnum } = useEnum()
const props = defineProps({
  visible: {
    type: Boolean,
    required: true,
    default() {
      return false
    },
  },
  row: {
    type: Object as PropType<any>,
    required: false,
    default() {
      return {}
    },
  },
})

const emits = defineEmits(['close', 'refresh'])

// TODO:向UI要默认缺省图
const defaultCover =
  'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg'
const submitLoading = ref(false)
const houseList = ref([])
const form = reactive({
  title: '',
  imageUrl: '',
  status: 1,
  ord: 10,
  link: 3,
  content: '',
  houseId: '',
})

const validateUrl = (rule: any, value: any, callback: any) => {
  if (value === '') {
    callback(new Error('请输入H5链接!'))
  } else if (!value.includes('http')) {
    callback(new Error('请检查H5链接格式!'))
  } else {
    callback()
  }
}

const openReportRuleDialog = (row) => {
  openDialog('reportRuleDialog', row)
}

const handleDeleteBuilding = (row) => {
  const findIndex = houseList.value.findIndex((v) => v.id === row.id)
  if (findIndex !== -1) {
    houseList.value.splice(findIndex, 1)
  }
}

const handleCheckedBuilding = (checkedList) => {
  const convertList = checkedList.map((v) => ({
    id: v.id,
    url: v.url || defaultCover,
    title: v.villageName,
    room: v.room,
    areaMin: v.areaMin,
    areaMax: v.areaMax,
    priceMin: v.priceMin,
    priceMax: v.priceMax,
  }))
  const currentList = [...houseList.value, ...convertList]
  const uniqueList = objArrUnique(currentList)
  houseList.value = uniqueList
  closeDialog('checkBuildingDialog')
}

const submit = async () => {
  submitLoading.value = true
  if (form.link === 3) {
    form.houseId = houseList.value[0].id
  }
  console.log(form)
  if (props.row.type === 'edit') {
    await api.editBanner({ id: props.row.data.id, ...form })
    ElMessage.success({
      message: '编辑成功！',
    })
  } else {
    await api.createBanner(form)
    ElMessage.success({
      message: '新增成功！',
    })
  }
  submitLoading.value = false
  emits('close')
}

watch(
  () => props.visible,
  (visible) => {
    if (visible) {
      initEnum()
      if (props.row.type === 'edit') {
        console.log(props.row.data)
        Object.assign(form, props.row.data)
        newHouseApi
          .newHouseDetail({ id: props.row.data.houseId })
          .then((res) => {
            houseList.value = [
              {
                id: res.data.id,
                url: res.data.url || defaultCover,
                title: res.data.villageName,
                room: res.data.room,
                areaMin: res.data.areaMin,
                areaMax: res.data.areaMax,
                priceMin: res.data.priceMin,
                priceMax: res.data.priceMax,
              },
            ]
          })
      }
    }
  },
)
</script>

<template>
  <el-dialog
    :model-value="visible"
    :title="row.title"
    fullscreen
    destroy-on-close
    @close="
      () => {
        emits('close')
        emits('refresh')
      }
    "
  >
    <el-form :model="form" label-width="120px" label-suffix=":">
      <el-form-item
        label="标题"
        prop="title"
        :rules="[
          {
            required: true,
            message: '请输入标题',
            trigger: 'blur',
          },
          {
            min: 1,
            max: 100,
            message: '最多输入100个字符',
            trigger: 'blur',
          },
        ]"
      >
        <el-input
          v-model="form.title"
          placeholder="请输入标题,不超过100个字符"
        />
      </el-form-item>
      <el-form-item
        label="轮播图"
        prop="imageUrl"
        :rules="[
          {
            required: true,
            message: '请上传图片',
            trigger: 'change',
          },
        ]"
      >
        <!-- TODO: 需要图片裁剪 -->
        <div>
          <ImageUploadVue
            file-type="assist"
            :imgList="form.imageUrl ? [form.imageUrl] : []"
            :max="1"
            @upload="(e) => (form.imageUrl = e[0])"
          />
        </div>
      </el-form-item>
      <el-form-item prop="status" label="状态">
        <el-radio-group v-model="form.status">
          <el-radio :label="0">禁用</el-radio>
          <el-radio :label="1">启用</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item prop="ord" label="排序">
        <el-input
          v-model="form.ord"
          placeholder="请输入排序,数字小,排序靠前"
        ></el-input>
      </el-form-item>
      <el-form-item prop="link" label="连接方式">
        <el-select v-model="form.link" @change="form.content = ''">
          <el-option
            v-for="item in enumMap['CarouselEnum']"
            :key="item.code"
            :value="Number(item.code)"
            :label="item.label"
          />
        </el-select>
      </el-form-item>

      <el-form-item v-if="form.link === 3" label="选择楼盘">
        <BuildingCard
          :list="houseList"
          :max="1"
          @delete="handleDeleteBuilding"
          @change="openDialog('checkBuildingDialog')"
          @query="openReportRuleDialog"
        />
        <!-- <div @click="openDialog('checkBuildingDialog')">选择楼盘</div> -->
      </el-form-item>
      <el-form-item v-if="form.link === 2" label="内容">
        <TinymceVue v-model="form.content" />
      </el-form-item>
      <el-form-item
        v-if="form.link === 1"
        label="H5连接"
        prop="content"
        :rules="[
          {
            required: true,
            message: '请输入H5链接',
            trigger: 'blur',
          },
          { validator: validateUrl, trigger: 'blur' },
        ]"
      >
        <el-input v-model="form.content" placeholder="请输入H5链接"></el-input>
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="emits('close')">取 消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="submit"
          >确 定</el-button
        >
      </div>
    </template>
  </el-dialog>
  <CheckBuildingDialog
    v-if="dialog[`checkBuildingDialog`]"
    :max="1"
    @close="closeDialog('checkBuildingDialog')"
    @submit="handleCheckedBuilding"
  />
</template>

<style scoped></style>
