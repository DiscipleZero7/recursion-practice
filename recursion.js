// function concatStrings(stringArray) {
//     // Base case
//     if (stringArray.length === 1) {
//         return stringArray[0];
//     }

//     const head = stringArray[0];
//     const tail = stringArray.slice(1, stringArray.length);
//     return head + ciooncatStrings(tail);
// }

// const strings = ["Hello", "World", "This", "Is", "A", "Recursive", "Function"];

// console.log(concatStrings(strings));

// function product(arrayOfNums) {
//     // Base case
//     if (arrayOfNums.length === 1) {
//         return arrayOfNums[0];
//     }

//     // Recursive Case
//     const head = arrayOfNums[0];
//     const tail = arrayOfNums.slice(1, arrayOfNums.length);

//     return head * product(tail);
// }

// const nums = [1, 3, 5, 4];

// console.log(product(nums));

// function pascal(row) {

//     const results = []

//     // Base Case
//     if (row === 1) {
//         results.push(1)
//         return results;
//     }

//     // Recursive Case
//     const prevRow = pascal(row - 1);
//     for (let i = 0; i < row; i++) {
//         if (i === 0 || i === (row - 1)) {
//             results.push(1)
//         } else {
//             results.push(prevRow[i-1] + prevRow[i]);
//         }
//     }

//     return results;
// }

// console.log(pascal(5))

// function fibsRec(num) {
//   let result = [];
  
//   // Base Case
//   if (num === 1) {
//     result.push(0);
//   } else if (num === 2) {
//     result.push(0, 1);
//   } else {
//     // Recursive Case
//     result = (fibsRec(num - 1));
//     result.push(result[result.length-2] + result[result.length-1])
//   }
//   return result;
// }

// console.log(fibsRec(5));

function mergeSort(array) {

  // Base Case
  if (array.length <= 1) {
    return array;
  }

  // Recursive Case
  const subArray1 = mergeSort(array.slice(0, array.length / 2));
  const subArray2 = mergeSort(array.slice(array.length / 2));
  const sortedArray = [];

  let i = 0;
  let j = 0;

  while (i < subArray1.length || j < subArray2.length) {
    if (i === subArray1.length) {
      while (j < subArray2.length) {
        sortedArray.push(subArray2[j])
        j++;
      }
      return sortedArray
    }

    if (j === subArray2.length) {
      while (i < subArray1.length) {
        sortedArray.push(subArray1[i])
        i++;
      }
      return sortedArray
    }

    if (subArray1[i] < subArray2[j]) {
      sortedArray.push(subArray1[i]);
      i++;
    } else {
      sortedArray.push(subArray2[j]);
      j++;
    }
  }
  
  return sortedArray;
}

console.log(mergeSort([105, 79, 100, 110]));