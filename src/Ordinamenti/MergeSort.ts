import { Sorter} from "./Sorter";


export class MergeSort implements Sorter{
  name = "Merge sort";
  description: string[] = ["Complexity: O(n log n)"];
  arraySequence: number[][] = []; 

  order(array: number[]): number[] {
    this.arraySequence = [];
    this.mergesort(array, 0, array.length - 1);
    return array;
  }

  private mergesort(array: number[], start: number, end: number): void {
    if (start < end) {
      const mid = Math.floor((start + end) / 2);
      this.mergesort(array, start, mid);
      this.mergesort(array, mid + 1, end);
      this.merge(array, start, mid, end);
    }
  }

  private merge(array: number[], start: number, mid: number, end: number): void {
    let i = start;
    let j = mid + 1;

    while (i <= mid && j <= end) {
      if (array[i] <= array[j]) {
        i++;
      } else {
        for (let k = j; k > i; k--) {
          const temp = array[k];
          array[k] = array[k - 1];
          array[k - 1] = temp;
          this.arraySequence.push([k - 1, k]);
        }
        i++;
        mid++;
        j++;
      }
    }
  }


}