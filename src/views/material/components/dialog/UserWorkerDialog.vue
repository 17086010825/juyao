<!--
 * @Description: 用工单-弹窗
 * @Version: 1.0
 * @Author: 吴东与
 * @Date: 2021-12-29 08:48:19
 * @LastEditors: 吴东宇
 * @LastEditTime: 2022-03-02 15:41:36
-->
<template>
  <div>
    <el-dialog title="新增" :model-value="$props.data.visible && delay" :before-close="onClose" width="1200px">
      <!--      <el-select v-model="list">-->
      <!--        <el-option >-->

      <!--        </el-option>-->
      <!--      </el-select>-->
      <div v-loading="loading" class="main">
        <div class="hz-p20">工程地址: {{ list.address }}</div>
        <div class="weight-line" />
        <div class="line" />
        <div ref="tableRef" class="hz-p-col10">
          <el-table
            ref="table"
            :max-height="400"
            border
            :data="list.dwsdList || []"
            class="hz-house-table"
            @select-all="onSelect"
            @select="onSelect"
          >
            <el-table-column type="selection" width="60" />
            <el-table-column type="index" label="序号" width="70" />
            <el-table-column prop="name" label="名称" min-width="90" />
            <el-table-column prop="unit" label="单位" min-width="90" />
            <el-table-column prop="useNumber" label="用工数量" min-width="100">
              <template #default="{ row }">
                <!--                  v-interage="2"-->
                <el-input v-model="row.useNumber" placeholder="请输入" />
              </template>
            </el-table-column>
            <el-table-column prop="remark" label="备注" min-width="300">
              <template #default="{ row }">
                <el-input v-model="row.remark" placeholder="请输入" />
              </template>
            </el-table-column>
          </el-table>
        </div>
        <TitleBar :show-block="false"><template #title>用工图片</template></TitleBar>
        <div class="hz-p-row20">
          <ImageUpload
            action="http://139.215.226.91:8084/upload/uploadAbbFile?module=material"
            :img-list="form.imgList"
            @upload="($event) => (form.imgList = $event)"
          />
          <!--                    <FileUpload class="hz-w100p" :form="form" photo-name="picList" />-->
        </div>
      </div>
      <div class="line" />
      <template #footer>
        <div class="hz-pr30">
          <el-button @click="onClose">取消</el-button>
          <el-button type="primary" :loading="loading" @click="onSubmit">确定</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script lang="ts" setup>
import '@/views/material/styles/index.scss'

import {
  decorationWorkuseSingleAddOrEditByVo,
  decorationWorkuseSingleGetEditListByVo,
  decorationWorkuseSingleGetaddOrEditByVo,
} from '@/api/renovation'

import useMaterialStore from '@/views/material/store'
import { isLoading as loading } from '@/utils/http'
import { errorMessage, successMessage } from '@/utils/message'

const {
  globalData: { dealId, dealCode, type },
  state: storeState,
} = useMaterialStore()

const props = defineProps({
  data: {
    type: Object,
    required: true,
  },
  addInfo: {
    type: Object as PropType<any>,
    required: true,
  },
  dialogType: {
    type: Number,
    required: true,
  },
})

const emit = defineEmits(['close', 'complete'])

const table = ref(null)

const data = reactive({
  list: {} as any,
  delay: false,
  form: {
    picList: [],
  } as any,
  rows: [], // 已选
})
const { list, delay, form, rows } = toRefs(data)
function onCreated() {
  init()
}
onCreated()

async function init() {
  // 修改
  if (props.dialogType === 1) {
    // eslint-disable-next-line vue/no-mutating-props
    props.addInfo.auditCondition = 0
    const res = await decorationWorkuseSingleGetEditListByVo(props.addInfo)
    if (res.code === 200) {
      data.list = res.data
      nextTick(() => {
        onSelect(data.list.dwsdList.filter((e) => e.flagOpt))
        data.list.dwsdList.forEach((item) => {
          if (item.flagOpt) {
            table.value.toggleRowSelection(item)
          }
        })
      })
      data.form.picList = res.data.dwspList.map((e) => {
        return {
          ...e,
          fullUrl: e.url,
        }
      })
    }
  }
  // 新增
  if (props.dialogType === 0) {
    const res = await decorationWorkuseSingleGetaddOrEditByVo(props.addInfo)
    if (res.code === 200) {
      data.list = res.data
      data.delay = true
    } else {
      onClose()
    }
  }
}

function onSelect(rows) {
  data.rows = rows
}

function onClose() {
  emit('close')
}

function onSubmit() {
  const index = data.rows.findIndex((e) => e.userNumber)
  if (index !== -1) {
    return errorMessage(`第${index + 1}行用工量不能为空`)
  }
  const queryData = {
    ...data.list,
    dealId,
    type,
    dealCode,
    address: data.list.address,
    auditCondition: data.list.auditCondition,
    projectWorkId: data.list.projectWorkId,
    externalUserId: data.list.externalUserId,
    externalManpowerId: data.list.externalManpowerId,
    dwsdList: data.rows,
    dwspList: data.form.picList.map((e) => {
      return {
        url: e.fullUrl,
      }
    }),
    totalAmount: 0,
  }
  data.rows.forEach((ele) => {
    ele.amount = ele.price * ele.useNumber
    queryData.totalAmount += ele.price * ele.useNumber
  })
  decorationWorkuseSingleAddOrEditByVo(queryData).then((res) => {
    if (res.code === 200) {
      successMessage('新增成功')
      emit('complete')
    }
  })
}
</script>

<style scoped lang="scss">
:deep() .el-dialog__body {
  padding-left: 0 !important;
  padding-right: 0 !important;
}
</style>
