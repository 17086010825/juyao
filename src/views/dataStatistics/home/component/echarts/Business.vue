<!-- 新房商机转化率 -->
<script setup lang="ts">
import { Funnel, G2, P } from '@antv/g2plot'
import 'insert-css'
const formatter = (v) => `${(v * 100).toFixed(2)}%`
const data = [
  { stage: '新房客户量', count: 3511, popName: '20%' },
  { stage: '报备量', count: 1024, popName: '20%' },
  { stage: '到访量', count: 148, popName: '20%' },
  { stage: '成交量', count: 119, popName: '20%' },
  { stage: '入职数', count: 70, popName: '20%' },
].map((d) => ({ ...d, _count: 1 }))
const chartNodeRef = ref(null)
const plotRef = ref()

const renderAnntations = (plot) => {
  const { chart } = plot
  const coord = chart.getCoordinate()
  const elements = chart.geometries[0].elements
  const parsePoints = []
  elements.forEach((ele, idx) => {
    const { points, nextPoints } = ele.shape.get('origin')
    if (nextPoints) {
      let p0 = { y: (points[1].y + points[2].y) / 2 }
      if (idx > 0) {
        p0.x = parsePoints[idx - 1][1].x
      } else {
        p0.x = (points[2].x + points[1].x) / 2
      }
      let p3 = {
        x: (nextPoints[2].x + nextPoints[1].x) / 2,
        y: (nextPoints[2].y + nextPoints[1].y) / 2,
      }
      parsePoints.push([p0, p3])
    }
  })
  let container = chart.getLayer('fore').findById('annotation-group')
  if (!container) {
    container = chart.getLayer('fore').addGroup({ id: 'annotation-group' })
  } else {
    container.clear()
  }
  parsePoints.forEach((point, idx) => {
    const p0 = coord.convert(point[0])
    const p3 = coord.convert(point[1])
    const path = [
      ['M', p0.x, p0.y],
      ['L', p0.x + 15, p0.y],
      ['L', p3.x + 15, p3.y - 2],
      ['L', p3.x, p3.y - 2],
    ]
    container.addShape('path', {
      attrs: {
        path,
        stroke: '#d3d3d3',
        lineWidth: 1,
      },
    })
    const fontSize = 10
    const offset = 5
    container.addShape('text', {
      attrs: {
        x: (path[0][1] + path[1][1]) / 2 + offset,
        y: (path[1][2] + path[2][2] + fontSize) / 2,
        text: `转化率：${formatter(data[idx + 1].count / data[idx].count)}`,
        fontSize: 10,
        fill: '#333',
      },
    })
  })
  chart.render(true)
}
onMounted(() => {
  if (chartNodeRef.value) {
    const plot = new Funnel('business', {
      data: data,
      xField: 'stage',
      yField: '_count',
      legend: false,
      conversionTag: false,
      dynamicHeight: true,
      label: {
        formatter: (text, item) => {
          return `${item._origin.stage} ${item._origin.count}

客户占比量${item._origin.popName}`
        },
      },
      tooltip: {
        customItems: (items) => {
          return items.map((d) => ({ ...d, value: d.data.count }))
        },
      },
      funnelStyle: {
        stroke: '#fff',
        lineWidth: 3,
      },
    })
    // Step 3: 渲染图表
    plot.render()
    plotRef.value = plot
  }

  let a = plotRef && plotRef.value
  if (a) {
    renderAnntations(a)
    a.chart.on('afterchangesize', () => {
      renderAnntations(a)
    })
  }
})
</script>

<template>
  <div>
    <div class="title">新房商机转化率</div>
    <div class="title-2">
      <div>
        成交金额：
        <span>430.5万</span>
      </div>
      <div>
        佣金额：
        <span>430.5万</span>
      </div>
    </div>
    <section class="wrapper">
      <div
        id="business"
        ref="chartNodeRef"
        style="width: 400px; height: 100%"
      />
    </section>
  </div>
</template>
<style lang="scss" scoped>
.title {
  color: #1f2329;
  font-weight: bold;
  font-size: 16px;
}
.title-2 {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 20px;
  color: #aeaeae;
  span {
    color: #6b6b6b;
    margin-right: 20px;
  }
}
</style>
