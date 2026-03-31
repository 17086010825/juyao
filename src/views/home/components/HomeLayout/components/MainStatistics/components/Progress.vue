<!--
 * @Author: bowen
 * @Date: 2023-04-20 10:22:24
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-20 14:58:43
 * @Description: 进度环图
-->
<script setup lang="ts">
import { RingProgress } from '@antv/g2plot'

const color = ['#51B0FE', '#25CBA4', '#FFCC41', '#FF6363', '#DA88FF']

const init = () => {
  for (let index = 0; index < 5; index++) {
    const ringProgress = new RingProgress(`progress${index + 1}`, {
      height: 90,
      width: 90,
      autoFit: false,
      percent: ((index + 1) * 11) / 100,
      color: [color[index], '#E9ECF0'],
      innerRadius: 0.85,
      radius: 0.98,
      statistic: {
        title: {
          style: { color: '#515459', fontSize: '9px' },
          formatter: () => `${index + 1}78套`,
        },
      },
    })

    ringProgress.render()
  }
}

onMounted(() => {
  init()
})
</script>

<template>
  <div id="RingProgress" style="width: 100%; height: 200px">
    <el-row justify="space-evenly">
      <el-col :span="8">
        <div class="jy-justify-center">
          <div id="progress1"></div>
        </div>
      </el-col>
      <el-col :span="8">
        <div class="jy-justify-center">
          <div id="progress2"></div>
        </div>
      </el-col>
      <el-col :span="8">
        <div class="jy-justify-center">
          <div id="progress3"></div>
        </div>
      </el-col>
    </el-row>
    <el-row justify="center">
      <el-col :span="8">
        <div class="jy-justify-center">
          <div id="progress4"></div>
        </div>
      </el-col>
      <el-col :span="8">
        <div class="jy-justify-center">
          <div id="progress5"></div>
        </div>
      </el-col>
    </el-row>
  </div>
</template>

<style scoped></style>
