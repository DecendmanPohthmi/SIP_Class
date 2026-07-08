// Convert cel to fahrenheit
let celsius = 30;
let fahrenheit = (celsius * 9) / 5 + 32;
console.log(fahrenheit);

// Swap two no using third variable
let a = 10;
let b = 20;
let temp = a;
a = b;
b = temp;
console.log(a, b);

// swap two no without using third no
let x = 15;
let y = 25;
x = x + y;
y = x - y;
x = x - y;
console.log(x, y);

// Calculate Simple interest
let p = 10000;
let r = 5;
let t = 2;
let si = (p * r * t) / 100;
console.log(si);

// Calculate total and average marks . you have an array of 10 size of marks
let marks = [80, 75, 90, 85, 70, 88, 95, 78, 82, 91];
let total = 0;

for (let i = 0; i < marks.length; i++) {
  total += marks[i];
}

let average = total / marks.length;
console.log(total);
console.log(average);

// find greatest among 5 no
let n1 = 10,
  n2 = 45,
  n3 = 22,
  n4 = 67,
  n5 = 31;
let greatest = n1;

if (n2 > greatest) greatest = n2;
if (n3 > greatest) greatest = n3;
if (n4 > greatest) greatest = n4;
if (n5 > greatest) greatest = n5;

console.log(greatest);

/* calculate salary
salary is divided into three parts HRA , DA , Basic so salary formula will be basic+ HRA + DA
*/
let basic = 30000;
let hra = 10000;
let da = 5000;
let salary = basic + hra + da;
console.log(salary);

// Reverse a no using while loop
// 123 -> 321
let num = 123;
let reverse = 0;

while (num > 0) {
  let digit = num % 10;
  reverse = reverse * 10 + digit;
  num = Math.floor(num / 10);
}

console.log(reverse);

// chech whether a no is pallindrome or not 121 -> true
let number = 121;
let original = number;
let rev = 0;

while (number > 0) {
  let digit = number % 10;
  rev = rev * 10 + digit;
  number = Math.floor(number / 10);
}

console.log(original === rev);

// Count digits in a NUMBER
// ex->123 output ->3
let value = 12345;
let count = 0;

while (value > 0) {
  count++;
  value = Math.floor(value / 10);
}

console.log(count);

/* design patterns
    1.  * * * *
        * * * *
        * * * *
        * * * *
*/
for (let i = 1; i <= 4; i++) {
  let row = "";
  for (let j = 1; j <= 4; j++) {
    row += "* ";
  }
  console.log(row);
}

/* design patterns
    2.  *
        * *
        * * *
        * * * *
*/
for (let i = 1; i <= 4; i++) {
  let row = "";
  for (let j = 1; j <= i; j++) {
    row += "* ";
  }
  console.log(row);
}

/* design patterns
    3.  1
        2 2
        3 3 3
        4 4 4 4
*/
for (let i = 1; i <= 4; i++) {
  let row = "";
  for (let j = 1; j <= i; j++) {
    row += i + " ";
  }
  console.log(row);
}

/* design patterns
    4.  1
        2 3
        4 5 6
        7 8 9 10
*/
let value2 = 1;

for (let i = 1; i <= 4; i++) {
  let row = "";
  for (let j = 1; j <= i; j++) {
    row += value2 + " ";
    value2++;
  }
  console.log(row);
}

// find maximum and minimum in an array
let arr = [12, 45, 7, 89, 23, 5, 67];

let max = arr[0];
let min = arr[0];

for (let i = 1; i < arr.length; i++) {
  if (arr[i] > max) {
    max = arr[i];
  }

  if (arr[i] < min) {
    min = arr[i];
  }
}

console.log(max);
console.log(min);

// Left shift and right shift of an array
let array = [10, 20, 30, 40, 50];

let left = [...array];
let first = left.shift();
left.push(first);
console.log(left);

let right = [...array];
let last = right.pop();
right.unshift(last);
console.log(right);
