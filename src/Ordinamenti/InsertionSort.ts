
import { Sorter } from "./Sorter";

export class InsertionSort implements Sorter {
//STABILE NON SCAMBIA ELEMENTI UGUALI
//IN LOCO USA STESSO ARRAY
  name = "Insertion sort me!";
  description: string[] = ["Complexity: O(n^2)"];
  arraySequence:number[][]= [];

  order(arr: number[]): number[] {
    this.arraySequence = [];
    for (let i = 1; i < arr.length; i++) {
        let temp = arr[i];
        let j = i - 1;
        while (j >= 0 && arr[j] > temp) {
          this.arraySequence.push([j,j+1]);
          arr[j+1] = arr[j];

          j--;
        }

        arr[j+1] = temp;

      }
      return arr;
  }
}
