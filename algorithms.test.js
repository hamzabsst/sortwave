import test from 'node:test'
import assert from 'node:assert/strict'
import {catalog,trace} from './algorithms.js'

for (const name of Object.keys(catalog)) {
  for (const input of [[],[1],[2,1],[3,3,3],[2,8,2,1,5],[1,2,3,4],[5,4,3,2,1]]) {
    test(name + ' on [' + input + ']', () => {
      const sorted = [...input].sort((a,b)=>a-b)
      const frames = trace(name,Object.freeze(input))
      assert.deepEqual(frames[0].values,input)
      assert.deepEqual(frames.at(-1).values,sorted)
      for(const frame of frames) {
        assert.deepEqual([...frame.values].sort((a,b)=>a-b),sorted)
        for(const i of frame.fixed) assert.equal(frame.values[i],sorted[i])
      }
      if(input.length===2) {
        assert.equal(frames.at(-1).comparisons,1)
        assert.equal(frames.at(-1).swaps,1)
      }
    })
  }
}
