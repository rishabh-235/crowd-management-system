export const dashboardHourTicks = Array.from({ length: 11 }, (_, index) => `${String(index + 8).padStart(2, '0')}:00`)

const occupancyValues = [150, 155, 152, 156, 154, 158, 157, 162, 159, 164, 161, 174, 175, 177, 170, 163, 181, 195]
const maleValues = [180, 184, 181, 184, 183, 186, 184, 188, 185, 190, 188, 197, 199, 201, 196, 190, 198, 202, 205, 207, 202]
const femaleValues = [135, 137, 136, 138, 137, 139, 138, 141, 139, 143, 141, 147, 149, 148, 143, 141, 148, 151, 154, 153, 149]

export const occupancyChartData = Array.from({ length: 21 }, (_, index) => {
  const hour = 8 + Math.floor(index / 2)
  const minute = index % 2 === 0 ? '00' : '30'

  return {
    time: `${String(hour).padStart(2, '0')}:${minute}`,
    count: occupancyValues[index] ?? null,
  }
})

export const demographicsChartData = Array.from({ length: 21 }, (_, index) => {
  const hour = 8 + Math.floor(index / 2)
  const minute = index % 2 === 0 ? '00' : '30'

  return {
    time: `${String(hour).padStart(2, '0')}:${minute}`,
    male: maleValues[index],
    female: femaleValues[index],
  }
})

export const demographicsBreakdown = [
  { name: 'Male', value: 55, color: '#86b3b5' },
  { name: 'Female', value: 45, color: '#b9dfe0' },
]
