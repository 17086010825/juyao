export const generateDuration = (startYear = 2021, year = 5) => {
  if (typeof startYear !== 'number' && `${startYear}`.length !== 4) throw new Error('请输入正确的年份')

  if (typeof year !== 'number') throw new Error('year type is Number')

  const months = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
  const yearArr = []
  for (let i = 0; i < year; i++) {
    yearArr.push({
      value: startYear + i,
      label: startYear + i,
      children: months.map((v) => ({
        value: v,
        label: `${v}期`,
      })),
    })
  }

  return yearArr
}
