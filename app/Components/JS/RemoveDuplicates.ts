function removeDuplicates<T>(arr: T[]){
  // your code here
    return Array.from(new Set(arr));
}
removeDuplicates([1, 2, 2, 3, 4, 4]);
