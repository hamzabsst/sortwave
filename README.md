# Sortwave

**[Try the live demo](https://sortwave-seven.vercel.app)**

A React playground for exploring how sorting algorithms behave on the same data. Step through a run, rewind to a swap, or compare two algorithms side by side.

## Try it

Use Node.js 24 and npm.

    npm ci
    npm run dev

Run the algorithm tests with `npm test`. Build the static site with `npm run build` and serve the resulting `dist/` folder. Asset paths are relative, so the build also works under a GitHub Pages project path.

## A useful experiment

Open Compare and choose Quick Sort and Bubble Sort. Set the array size to 12, open Custom array, choose Sorted, and apply. Jump to the end. Bubble Sort stops after 11 comparisons. Quick Sort uses the last element as its pivot and makes 66 comparisons. Try the same experiment with shuffled data.

Space toggles playback, the left and right keys step through the run, R resets it, and End jumps to the final state. Focus a slider to adjust it with the keyboard.

## Design

- `algorithms.js` contains Quick, Bubble, Selection and Insertion Sort. Each function works on a private copy. The trace records snapshots at comparisons, swaps and selected control points.
- `main.jsx` uses a single playback index. React memoizes traces until the input or algorithm changes. Each chart stops on its final snapshot while the other continues. The playback effect cancels its pending timer when paused or unmounted.
- The pink bars mark active positions, amber marks the pivot, and green marks final positions. The pseudocode highlights the current recorded operation. Self-swaps do not increase the swap counter.
- `algorithms.test.js` checks output against numeric sorting, input immutability, preservation of values, fixed positions and two-element operation counts.

## Tradeoffs

A snapshot costs O(n) memory, so a quadratic run can use O(n³) total storage. The 80-element limit keeps rewinding instant. A larger version could store reversible operations with periodic checkpoints. Complexity labels describe the underlying algorithms, excluding visualization overhead.

The comparison view synchronizes recorded steps. Use comparisons and swaps to study algorithm behavior. Playback duration includes UI work and is not a CPU benchmark.
