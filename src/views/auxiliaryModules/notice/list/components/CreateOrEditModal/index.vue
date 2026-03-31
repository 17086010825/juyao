<!--

 * @Author: bowen
 * @Date: 2023-04-16 09:10:34
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-20 21:04:10
 * @Description: file content
-->
<script setup lang="ts">
import { ElMessage } from 'element-plus'
import TinymceVue from '@/components/Tinymce/index.vue'
import FileUploadVue from '@/components/ReUpload/FileUpload.vue'
import * as api from '@/api/auxiliaryModules/notice'
import { useListStore } from '@/views/auxiliaryModules/notice/list/store/useListStore'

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

const listStore = useListStore()
const submitLoading = ref(false)
const modalFormRef = ref()
const form = reactive({
  type: '',
  title: '',
  annex: [], // 传url字符串
  annexs: [], // 传obj
  isPush: null,
  pushLength: null,
  isTop: null,
  topLength: null,
  content: '',
})

const submit = async () => {
  modalFormRef.value.validate(async (valid) => {
    if (valid) {
      submitLoading.value = true
      if (form.isTop === 0) {
        form.topLength = null
      }
      if (form.isPush === 0) {
        form.pushLength = null
      }
      try {
        if (props.row.type === 'edit') {
          await api.editNotice({ id: props.row.data.id, ...form })
          ElMessage.success({
            message: '编辑成功！',
          })
        } else {
          await api.createNotice(form)
          ElMessage.success({
            message: '新增成功！',
          })
        }
        emits('close')
      } catch (error) {
      } finally {
        submitLoading.value = false
      }
    }
  })
}

watch(
  () => props.visible,
  (visible) => {
    if (visible) {
      if (props.row.type === 'edit') {
        console.log(props.row.data)
        Object.assign(form, props.row.data)
      }
    }
  },
)
</script>

<template>
  <el-dialog
    :model-value="visible"
    :title="row.title"
    destroy-on-close
    fullscreen
    @close="
      () => {
        emits('close')
        emits('refresh')
      }
    "
  >
    <el-form
      ref="modalFormRef"
      :model="form"
      label-width="120px"
      label-suffix=":"
    >
      <el-form-item
        label="分类"
        prop="type"
        :rules="[
          {
            required: true,
            message: '请选择分类',
            trigger: 'blur',
          },
        ]"
      >
        <el-select v-model="form.type" placeholder="请选择分类">
          <el-option
            v-for="item in listStore.classifyList"
            :key="item.id"
            :value="item.type"
            :label="item.typeName"
          />
        </el-select>
      </el-form-item>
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
            max: 50,
            message: '不超过50个字',
            trigger: 'blur',
          },
        ]"
      >
        <el-input v-model="form.title" placeholder="请输入标题,不超过50个字" />
      </el-form-item>
      <el-form-item label="附件" prop="annex">
        <FileUploadVue
          fileType="assist"
          accept="application/msword,application/pdf,application/vnd.ms-excel,application/x-zip-compressed,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.openxmlformats-officedocument.spreadsheetml.template,application/vnd.openxmlformats-officedocument.wordprocessingml.document,"
          :limit="5"
          tip="限制不超过5个文件"
          @upload="
            (e) => {
              form.annexs = e
              form.annex = e.map((i) => i.url)
            }
          "
        />
      </el-form-item>
      <el-form-item label="是否投放" prop="isPush">
        <div class="jy-flex-row">
          <div>
            <el-radio-group v-model="form.isPush">
              <el-radio :label="1">是</el-radio>
              <el-radio :label="0">否</el-radio>
            </el-radio-group>
            <div>注:投放指用户登录成功后会以弹窗的形式收到通知公告</div>
          </div>
          <div>
            <el-form-item
              label="投放时间"
              prop="pushLength"
              :rules="[
                {
                  required: form.isPush === 1,
                  message: '请输入投放时间',
                  trigger: 'blur',
                },
              ]"
            >
              <el-input
                v-model="form.pushLength"
                placeholder="请输入投放时间"
                :disabled="form.isPush === 0"
              >
                <template #append>小时</template>
              </el-input>
            </el-form-item>
          </div>
        </div>
      </el-form-item>
      <el-form-item label="是否置顶" prop="isTop">
        <div class="jy-flex-row">
          <div>
            <el-radio-group v-model="form.isTop">
              <el-radio :label="1">是</el-radio>
              <el-radio :label="0">否</el-radio>
            </el-radio-group>
            <div>注:置顶至该通知公告会显示在列表的最上方</div>
          </div>
          <div>
            <el-form-item
              label="置顶时间"
              prop="topLength"
              :rules="[
                {
                  required: form.isTop === 1,
                  message: '请输入置顶时间',
                  trigger: 'blur',
                },
              ]"
            >
              <el-input
                v-model="form.topLength"
                placeholder="请输入置顶时间"
                :disabled="form.isTop === 0"
              >
                <template #append>小时</template>
              </el-input>
            </el-form-item>
          </div>
        </div>
      </el-form-item>
      <el-form-item label="内容" prop="content">
        <TinymceVue v-model="form.content" />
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
</template>

<style scoped></style>
