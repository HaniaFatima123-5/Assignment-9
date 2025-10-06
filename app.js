// Task 1: Print all even numbers from an array
let numbers = [10, 15, 20, 25, 30, 35];
alert("Even numbers:");
for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] % 2 === 0) {
 alert(numbers[i]);
  }
}

// Task 2: Count positive, negative, and zero numbers
let nums = [1, -3, 0, 5, -2, 0, 7, -9];
let positives = 0, negatives = 0, zeros = 0;
for (let i = 0; i < nums.length; i++) {
  if (nums[i] > 0) positives++;
  else if (nums[i] < 0) negatives++;
  else zeros++;
}
alert(`Positive: ${positives}`);
  alert(`Negative: ${negatives}`);
alert(`Zero: ${zeros}`);

// Task 3: Find the largest number in an array
let arr = [2, 88, 45, 67, 100, 5];
let max = arr[0];
for (let i = 1; i < arr.length; i++) {
  if (arr[i] > max) {
    max = arr[i];
  }
}
alert(`Largest number: ${max}`);

// Task 4: Create table of any number input by user
let n = Number(prompt("Enter a number for its multiplication table:"));
console.log(`Table of ${n}:`);
for (let i = 1; i <= 10; i++) {
 alert(`${n} x ${i} = ${n * i}`);
}

// Task 5: Check if a number is prime
function isPrime(num) {
  if (num <= 1) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}
let numToTest = Number(prompt("Enter a number to check prime:"));
alert(
  isPrime(numToTest)
    ? `${numToTest} is Prime`
    : `${numToTest} is Not Prime`
);

// Task 6: Count how many names start with 'A'
let names = ["Ali", "Ahmed", "Bilal", "Areeba", "Sara"];
let countA = 0;
for (let i = 0; i < names.length; i++) {
  if (names[i].charAt(0) === "A") countA++;
}
alert(`${countA} names start with 'A'`);

// Task 7: Categorize age groups
let ages = [5, 12, 17, 25, 35, 65, 80];
for (let i = 0; i < ages.length; i++) {
  let age = ages[i];
  let category = age < 13
    ? "Child"
    : age < 20
    ? "Teen"
    : age < 60
    ? "Adult"
    : "Senior";
  alert(`${age} – ${category}`);
}

// Task 8: Find all odd numbers between 1 and 50
console.log("Odd numbers between 1 and 50:");
for (let i = 1; i <= 50; i++) {
  if (i % 2 !== 0) {
    console.log(i);
  }
}

// Task 9: Sum of all elements in array
let nums2 = [2, 4, 6, 8, 10];
let sum = 0;
for (let i = 0; i < nums2.length; i++) {
  sum += nums2[i];
}
alert(`Sum of array elements: ${sum}`);

// Task 10: Grade calculation based on marks
let marks = Number(prompt("Enter marks (0–100):"));
let grade =
  marks >= 90
    ? "A"
    : marks >= 80
    ? "B"
    : marks >= 70
    ? "C"
    : marks >= 60
    ? "D"
    : "Fail";
alert(`Grade: ${grade}`);
