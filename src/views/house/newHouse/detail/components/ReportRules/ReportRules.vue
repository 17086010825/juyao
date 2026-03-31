<!--
 * @Author: bowen
 * @Date: 2022-10-12 09:12:51
 * @LastEditors: bowen
 * @LastEditTime: 2022-11-08 15:40:24
 * @Description: 报备带看规则
-->
<script setup lang="ts">
import { useInfoStore } from '../../store/useInfoStore'
import useData from './hooks/useData'

const infoStore = useInfoStore()

defineProps({
  id: { type: String, required: true },
})

const { data, get } = useData()

get(infoStore.houseId)
</script>

<template>
  <div>
    <el-form label-position="top" class="show">
      <el-form-item>
        <el-col :span="12">
          <el-form-item label="是否有人脸识别系统">
            {{ data.faceRecognition === 0 ? '否' : data.faceRecognition === 1 ? '是' : '-' }}
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="是否支持隐号报备">
            {{ data.flagHiddenSign === 0 ? '否' : data.flagHiddenSign === 1 ? '是' : '-' }}
          </el-form-item>
        </el-col>
      </el-form-item>
      <el-form-item>
        <el-col :span="12">
          <el-form-item label="报备时效"> {{ data.duration }}天 </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="案场接待时间">
            {{ data.receptionStartTime }} 至 {{ data.receptionEndTime }}
          </el-form-item>
        </el-col>
      </el-form-item>

      <el-form-item label="报备要求">
        {{ data.reportRequirement }}
      </el-form-item>
      <el-form-item label="接待流程">
        {{ data.receptionProcess }}
      </el-form-item>
      <el-form-item label="复访原则"> {{ data.revisitPrinciple }} </el-form-item>
      <el-form-item label="判客规则">
        {{ data.judgeRule }}
      </el-form-item>
    </el-form>
  </div>
</template>

<style lang="scss" scoped>
.show {
  margin-top: 24px;
}
</style>
