
export function placement_sort(list = []) {
  let n = 0
  let highest_value
  let lowest_value

  list.forEach((value) => {
      n++
      if(n === 1) highest_value = lowest_value = value

      highest_value = highest_value > value ? highest_value : value

      lowest_value = lowest_value < value ? lowest_value : value
  })

  let spaces = Array.from({ length: (highest_value - lowest_value + 1) }, () => [])

  list.forEach((value) => {
    if (!Array.isArray(spaces[value - lowest_value])) spaces[value - lowest_value] = []
      spaces[value - lowest_value].push(value)
  })

  const grouped_list = spaces.filter(v => v.length !== 0)

  const o_list = grouped_list.flat()

  return o_list
}
