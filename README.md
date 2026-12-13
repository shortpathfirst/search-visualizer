## Search-Visualizer
React + TypeScript app to visualize sorting and search algorithms.
This project is built with [Vite](https://vite.dev/) and [React](https://react.dev/).

# Try it in StackBlitz
[![Open in StackBlitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/shortpathfirst/search-visualizer)


<img src="./doc/Bars.gif" alt="Sorting bars visualization" width="400"/>

## Available Algorithms
Algorithm | `STABLE` | `IN LOCO` | `Complexity`
--- | :---: | :---: | :---:
`BubbleSort` | &#x2713; | &#x2713; | $O(n^2)$
`HeapSort` | &cross; | &#x2713; | $O(n \log_2 n)$
`QuickSort` | &cross; | &#x2713; | $\approx O(n \log_2 n)$
`InsertionSort` | &#x2713; | &#x2713; | $O(n^2)$
`TimSort` | &#x2713; | &#x2713; | $O(n \log_2 n)$
`MergeSort` | &#x2713; | &#x2713; | $O(n \log_2 n)$
`CountingSort` | &#x2713; | &cross; | $O(n + k)$
`BinarySearch` | - | - | $O(\log_2 n)$

## Version 2
HeapSort is displayed as a binary tree:

<img src="./doc/heap.png" alt="HeapSort binary tree visualization" width="400"/>

## Available Scripts

In the project directory, you can run:

### `npm run dev`
Runs the app in development mode at [http://localhost:3000](http://localhost:3000).

### `npm run build`
Type-checks with TypeScript (`tsc -b`) and builds the app for production into `dist/`.

### `npm run lint`
Runs ESLint across the project.

### `npm run deploy`
Builds the app and deploys `dist/` to GitHub Pages (`gh-pages` branch).

## Learn More

- [Vite Documentation](https://vite.dev/)
- [React Documentation](https://react.dev/)
