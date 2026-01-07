
// Unordered list
const u_list = [729, 184, 95, 342, 611, 408, 7, -993, 556, 267, 811, 453, 171, 620, 29, 480, 139, 786, 914, 358,
 691, 203, 876, 62, 450, 334, 588, 74, 906, 116, 512, 399, 853, 28, 641, 179, 775, 922, 234, 507,
 17, 869, 421, 645, 310, 781, -93, 236, 408, 967, 54, 803, -126, 357, 670, 19, 744, 88, 505, 219,
 633, 471, 802, 39, 914, 146, 576, 284, 809, 63, 328, 705, 27, 540, -192, 867, 400, -128, 751, 36,
 601, 249, 780, 59, 912, 314, 447, 835, -101, 667, 235, 98, 754, 482, 11, 591, 362, 887, 71, 413,
 526, 38, 709, 156, 828, 297, 444, -67, 973, 240, 515, 88, 690, 302, 821, -47];

let n = 0;
let highest_value;
let lowest_value;

u_list.forEach((value) => {
    n++;
    if(n === 1) highest_value = lowest_value = value;

    highest_value = highest_value > value ? highest_value : value

    lowest_value = lowest_value < value ? lowest_value : value
})

let spaces = Array.from({ length: (highest_value - lowest_value + 1) }, () => [])

u_list.forEach((value) => {
  if (!Array.isArray(spaces[value - lowest_value])) spaces[value - lowest_value] = [];
    spaces[value - lowest_value].push(value)
})

const grouped_list = spaces.filter(v => v.length !== 0)

const o_list = grouped_list.flat();

console.log(o_list)