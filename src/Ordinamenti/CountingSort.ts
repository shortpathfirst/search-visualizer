import { Sorter } from "./Sorter";

export class CountingSort implements Sorter{
    name: string = "Counting Sort";
    arraySequence: number[][] = [];
    description: string[] = ["Complexity: O(n)"];
    order(array: number[]): number[] {
        this.arraySequence = [];
        if (array.length <= 1) {
            return array;
        }

        let min = array[0];
        let max = array[0];
        for (let i = 1; i < array.length; i++) {
            if (array[i] < min) min = array[i];
            if (array[i] > max) max = array[i];
        }

        const countArray: number[] = Array(max - min + 1).fill(0);

        for (let j = 0; j < array.length; j++) {
            countArray[array[j] - min]++;
        }

        let j = 0;
        for (let i = 0; i < countArray.length; i++) {
            const value = i + min;
            while (countArray[i] > 0) {
                if (array[j] !== value) {
                    let k = j + 1;
                    while (k < array.length && array[k] !== value) {
                        k++;
                    }
                    const temp = array[j];
                    array[j] = array[k];
                    array[k] = temp;
                    this.arraySequence.push([j, k]);
                }
                j++;
                countArray[i]--;
            }
        }

        return array;
    }
    // Complexity O(n+maxValue)
    // Space O(n+maxValue)
}