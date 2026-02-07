/*
I have been given a list of numbers
```
    const numbers = [1,2,3,4,5,6,7,8,9]
```

I have to create a new list of that are divisible by 3
*/

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];

// Approach 1 - Filter Method

// Explanation -> Filter Method takes a condition and returns only true values, it will loop through all the values and check if the condition is true and return that value

let sum = 0;

const filteredNumbers = numbers.filter((num) => {
  if (num % 3 == 0) {
    sum += num;
    return num;
  }
});

console.log(filteredNumbers);
console.log("The sum of the numbers is: ", sum);

// Approch 2 - Map Method

// Explanation -> Map method loops through all the values in the array and then we check for the condition, but it returns the true value with undefined

let sumWithMap = 0;
const filteredNumbersUsingMap = numbers.map((num) => {
  if (num % 3 == 0) {
    sumWithMap += num;
    return num;
  }

  return;
});

console.log(filteredNumbersUsingMap);
console.log("The sum of the numbers is: ", sumWithMap);

// Better Approach

const sumWithBetterApproach = numbers
  .filter((num) => num % 3 == 0)
  .reduce((total, num) => total + num, 0);
console.log("The sum of the numbers is: ", sumWithBetterApproach);
