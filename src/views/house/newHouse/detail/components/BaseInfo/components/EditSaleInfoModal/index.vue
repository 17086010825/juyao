<!--
 * @Author: bowen
 * @Date: 2022-09-23 15:03:14
 * @LastEditors: bowen
 * @LastEditTime: 2022-12-12 13:37:51
 * @Description: modal模板
-->
<script setup lang="ts">
import { ElMessage } from 'element-plus'
import { hiddenZFBInfo, saleAllInfo, saveSaleInfo } from '@/api/house/newHouse/detail'
import BlueTitleBar from '@/components/TitleBar/blue.vue'

import PeopleSearch from '@/components/linkage/PeopleSearch.vue'
import { useInfoStore } from '@/views/house/newHouse/detail/store/useInfoStore'

const infoStore = useInfoStore()

const props = defineProps({
  visible: {
    type: Boolean,
    required: true,
    default() {
      return false
    },
  },
  title: {
    type: String,
    required: true,
    default() {
      return ''
    },
  },
  type: {
    type: String,
    default() {
      return 'add'
    },
  },
})

const emits = defineEmits(['close', 'after-modal-submit'])

const saleInfo = ref({
  flagHidden: 0,
  zfbMarketVO: {
    flagConceal: 0,
    managerName: '',
    directorName: '',
    onSiteName: '',
  },
})

const defaultSaleItem = () => ({
  version: 0,
  houseId: infoStore.houseId,
  flagContact: 0,
  userId: null,
})

const saleList = ref([])

// 按钮提交loading
const submitLoading = ref(false)

/**
 * @description:查询销售信息
 * @return {*}
 */
const getInfo = () => {
  saleAllInfo({ houseId: infoStore.houseInfo.id }).then((res) => {
    saleInfo.value = res.data
    saleList.value = res.data.busMarketVOList
    if (!res.data.busMarketVOList) {
      saleList.value.push(defaultSaleItem())
    }
  })
}

const submit = async () => {
  await saveSaleInfo({ houseId: infoStore.houseInfo.id, marketVOList: saleList.value })
  ElMessage.success({
    message: '保存成功！',
  })
  emits('after-modal-submit')
}

/**
 * @description: 改变住房宝信息
 * @param {*} flag
 * @return {*}
 */
const handleChangeZFBInfo = async (flag) => {
  await hiddenZFBInfo({
    houseId: infoStore.houseInfo.id,
    flag,
    version: infoStore.houseInfo.version,
  })
  ElMessage.success({
    message: flag ? '隐藏成功！' : '取消隐藏成功！',
  })

  getInfo()
  infoStore.getHouseInfo()
}

/**
 * @description: 添加销售人员
 * @return {*}
 */
const handleAddPeople = () => {
  saleList.value.push(defaultSaleItem())
}

/**
 * @description:销售人员选择
 * @param {*} v
 * @param {*} index
 * @return {*}
 */
const handlePeopleChange = (v, index) => {
  saleList.value[index].userId = v[v.length - 1]
}

/**
 * @description: 设置为联系人
 * @param {*} i
 * @return {*}
 */
const handleSetContactPerson = (i) => {
  saleList.value.forEach((item, index) => {
    if (index === i) {
      item.flagContact = 1
    } else {
      item.flagContact = 0
    }
  })
}

/**
 * @description: 删除index条销售人员
 * @param {*} index
 * @return {*}
 */
const handleDelete = (index) => {
  saleList.value.splice(index, 1)
}

// modal被打开时执行
watch(
  () => props.visible,
  () => {
    if (props.visible) {
      getInfo()
    }
  }
)
</script>

<template>
  <el-dialog :model-value="visible" :title="title" destroy-on-close width="700px" @close="emits('close')">
    <BlueTitleBar>
      <template #title>住房宝销售信息</template>
      <template #right>
        <el-button @click="handleChangeZFBInfo(saleInfo.zfbMarketVO.flagConceal === 0 ? 1 : 0)">{{
          saleInfo.zfbMarketVO.flagConceal ? '取消隐藏' : '一键隐藏'
        }}</el-button>
      </template>
    </BlueTitleBar>
    <el-descriptions style="padding-left: 24px">
      <el-descriptions-item label="市场经理：">{{ saleInfo.zfbMarketVO.managerName }}</el-descriptions-item>
      <el-descriptions-item label="市场主管：">{{ saleInfo.zfbMarketVO.directorName }}</el-descriptions-item>
      <el-descriptions-item label="驻场："
        >{{ saleInfo.zfbMarketVO.onSiteName }}<el-tag style="margin-left: 6px">联系人</el-tag></el-descriptions-item
      >
    </el-descriptions>
    <!-- TODO:人员列表没有接口 -->
    <BlueTitleBar>
      <template #title>我方销售信息</template>
    </BlueTitleBar>
    <div>
      <el-form>
        <el-form-item v-for="(item, index) in saleList" :key="item">
          <el-form-item label="选择人员:">
            <PeopleSearch :placeholder="item.userName" @update:modelValue="(v) => handlePeopleChange(v, index)" />
          </el-form-item>
          <div style="margin-left: 12px">
            <el-tag v-if="item.flagContact" type="primary">联系人</el-tag>
            <el-button v-else @click="handleSetContactPerson(index)"> 替换为联系人 </el-button>
          </div>

          <el-button type="danger" style="margin-left: 12px" @click="handleDelete(index)">删除</el-button>
        </el-form-item>
      </el-form>
      <el-divider />
      <div class="jy-justify-center">
        <el-button @click="handleAddPeople">添加销售人员</el-button>
      </div>
    </div>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="emits('close')">取 消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="submit">确 定</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped></style>
