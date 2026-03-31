<!--

 * @Author: bowen
 * @Date: 2023-04-16 09:10:34
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-20 21:05:22
 * @Description: file content
-->
<script setup lang="ts">
import { ElMessage } from 'element-plus'
import * as api from '@/api/auxiliaryModules/hallOfHonour'
import ImageUploadVue from '@/components/ReUpload/ImageUpload.vue'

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

const submitLoading = ref(false)
const modalFormRef = ref()
const form = reactive({
  title: '',
  statisticsTime: '',
  isThrow: null,
  throwTime: null,
  imageUrl: null,
})

const submit = async () => {
  modalFormRef.value.validate(async (valid) => {
    if (valid) {
      submitLoading.value = true
      try {
        if (props.row.type === 'edit') {
          await api.editHallOfHonour({ id: props.row.data.id, ...form })
          ElMessage.success({
            message: '编辑成功！',
          })
        } else {
          await api.createHallOfHonour(form)
          ElMessage.success({
            message: '新增成功！',
          })
        }

        emits('close')
        emits('refresh')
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
    fullscreen
    destroy-on-close
    @close="emits('close')"
  >
    <el-form ref="modalFormRef" :model="form" label-width="120px">
      <el-form-item
        label="标题"
        prop="title"
        :rules="[
          {
            required: true,
            message: '请输入标题',
            trigger: 'blur',
          },
        ]"
      >
        <el-input
          v-model="form.title"
          placeholder="请输入标题,例如:大股东积分,经纪人业绩排行"
        />
      </el-form-item>
      <el-form-item
        label="统计时间"
        prop="statisticsTime"
        :rules="[
          {
            required: true,
            message: '请输入统计时间',
            trigger: 'blur',
          },
        ]"
      >
        <el-input
          v-model="form.statisticsTime"
          placeholder="请输入统计时间,不超过10个字,例如:3月、第一季度"
        />
      </el-form-item>
      <el-form-item label="是否投放" prop="isThrow">
        <div class="jy-flex-row">
          <div>
            <el-radio-group v-model="form.isThrow">
              <el-radio :label="1">是</el-radio>
              <el-radio :label="0">否</el-radio>
            </el-radio-group>
            <div>注:投放指此排行榜显示在首页荣誉殿堂查看更多的列表页</div>
          </div>
          <div>
            <el-form-item
              label="投放时间"
              prop="throwTime"
              :rules="[
                {
                  required: form.isThrow === 1,
                  message: '请输入投放时间',
                  trigger: 'blur',
                },
              ]"
            >
              <el-input
                v-model="form.throwTime"
                placeholder="请输入投放时间"
                :disabled="form.isThrow === 0"
              >
                <template #append>小时</template>
              </el-input>
            </el-form-item>
          </div>
        </div>
      </el-form-item>
      <el-form-item
        prop="imageUrl"
        label="排行榜"
        :rules="[
          {
            required: true,
            message: '请上传图片',
            trigger: 'blur',
          },
        ]"
      >
        <ImageUploadVue
          file-type="assist"
          :img-list="form.imageUrl ? [form.imageUrl] : []"
          :max="1"
          suggestSizeLabel="支持格式:png、jpg、gif、jpeg"
          @upload="(e) => (form.imageUrl = e[0])"
        />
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
