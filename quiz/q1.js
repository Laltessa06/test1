function duplicateElements(arr) {
  return arr.map(item => [item, item]).flat();
}
console.log(duplicateElements([1, 2, 3]));
