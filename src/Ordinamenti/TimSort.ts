import { Sorter} from "./Sorter";


export class TimSort implements Sorter{
name = "Tim sort me!";
description: string[] = ["Complexity: O(n log n)"];
arraySequence: number[][] = [];

  order(array: number[]): number[] {
    this.arraySequence = [];
    this.timSort(array, array.length);
    return array;
  }

  insertionSort(arr: number[], left: number, right: number) {
    for (let i = left + 1; i <= right; i++) {
      let temp = arr[i];
      let j = i - 1;
      while (j >= left && arr[j] > temp) {
        this.arraySequence.push([j, j + 1]);
        arr[j + 1] = arr[j];
        j--;
      }
      arr[j + 1] = temp;
    }
  }

  merge(arr: number[], l: number, m: number, r: number) {
    let i = l;
    let j = m + 1;

    while (i <= m && j <= r) {
      if (arr[i] <= arr[j]) {
        i++;
      } else {
        for (let k = j; k > i; k--) {
          const temp = arr[k];
          arr[k] = arr[k - 1];
          arr[k - 1] = temp;
          this.arraySequence.push([k - 1, k]);
        }
        i++;
        m++;
        j++;
      }
    }
  }

  RUN = 32;

  timSort(arr: number[], n: number) {
    for (let i = 0; i < n; i += this.RUN) {
      this.insertionSort(arr, i, Math.min(i + this.RUN - 1, n - 1));
    }

    for (let size = this.RUN; size < n; size = 2 * size) {
      for (let left = 0; left < n; left += 2 * size) {
        let mid = left + size - 1;
        let right = Math.min(left + 2 * size - 1, n - 1);
        if (mid < right) {
          this.merge(arr, left, mid, right);
        }
      }
    }
  }
  
}