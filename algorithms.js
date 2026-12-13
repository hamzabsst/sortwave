// Each algorithm records the operations that change the visualization.
// The pseudocode line numbers refer to the matching entry in the catalog.
export const catalog = {
  'Quick Sort': {
    sort: quick, best: 'n log n', average: 'n log n', worst: 'n²', space: 'log n',
    description: 'Choose a pivot, move smaller values to its left and larger values to its right, then repeat on each side.',
    code: `quickSort(A, low, high)
  if low >= high: return
  pivot = A[high]
  i = low
  for j from low to high - 1
    if A[j] < pivot
      swap A[i], A[j]
      i = i + 1
  swap A[i], A[high]
  quickSort(A, low, i - 1)
  quickSort(A, i + 1, high)`
  },
  'Bubble Sort': {
    sort: bubble, best:'n', average:'n²', worst:'n²', space:'1',
    description:'Compare neighbors and swap them when they are out of order. Each pass moves the largest remaining value to the end.',
    code:`bubbleSort(A)
  for end from length(A) - 1 down to 1
    changed = false
    for j from 0 to end - 1
      if A[j] > A[j + 1]
        swap A[j], A[j + 1]
        changed = true
    if not changed: break`
  },
  'Selection Sort': {
    sort: selection, best:'n²', average:'n²', worst:'n²', space:'1',
    description:'Find the smallest remaining value and swap it into the next open position. Each pass locks one more value into place.',
    code:`selectionSort(A)
  for i from 0 to length(A) - 2
    min = i
    for j from i + 1 to length(A) - 1
      if A[j] < A[min]
        min = j
    if min != i
      swap A[i], A[min]`
  },
  'Insertion Sort': {
    sort: insertion, best:'n', average:'n²', worst:'n²', space:'1',
    description:'Grow a sorted section from the left. Move each new value backward until it fits between its neighbors.',
    code:`insertionSort(A)
  for i from 1 to length(A) - 1
    j = i
    while j > 0
      if A[j - 1] <= A[j]: break
      swap A[j - 1], A[j]
      j = j - 1`
  }
}

export function trace(name, input) {
  const a = [...input], frames = [], fixed = new Set()
  let comparisons = 0, swaps = 0
  function record(line, active = [], pivot = -1) {
    frames.push({values:[...a], active, pivot, line, comparisons, swaps, fixed:[...fixed]})
  }
  function compare(i,j,line,pivot) {
    comparisons++
    record(line,[i,j],pivot)
    return a[i] - a[j]
  }
  function swap(i,j,line,pivot) {
    if (i !== j) {
      swaps++
      ;[a[i],a[j]] = [a[j],a[i]]
    }
    record(line,[i,j],pivot)
  }
  record(1)
  catalog[name].sort({a,compare,swap,record,fixed})
  a.forEach((_,i)=>fixed.add(i))
  record(0)
  return frames
}

function quick({a,compare,swap,record,fixed}) {
  function partition(low,high) {
    if (low > high) return
    if (low === high) {
      fixed.add(low)
      return
    }
    record(3,[],high)
    let i = low
    for(let j=low;j<high;j++) {
      if(compare(j,high,6,high)<0) {
        if(i!==j) swap(i,j,7,high)
        i++
      }
    }
    swap(i,high,9,i)
    fixed.add(i)
    partition(low,i-1)
    partition(i+1,high)
  }
  partition(0,a.length-1)
}

function bubble({a,compare,swap,fixed}) {
  for(let end=a.length-1;end>0;end--) {
    let changed = false
    for(let j=0;j<end;j++) {
      if(compare(j,j+1,5)>0) {
        swap(j,j+1,6)
        changed = true
      }
    }
    fixed.add(end)
    if(!changed) break
  }
}

function selection({a,compare,swap,fixed}) {
  for(let i=0;i<a.length-1;i++) {
    let min=i
    for(let j=i+1;j<a.length;j++) {
      if(compare(j,min,5)<0) min=j
    }
    if(min!==i) swap(i,min,8)
    fixed.add(i)
  }
}

function insertion({a,compare,swap}) {
  for(let i=1;i<a.length;i++) {
    for(let j=i;j>0;j--) {
      if(compare(j-1,j,5)<=0) break
      swap(j-1,j,6)
    }
  }
}
