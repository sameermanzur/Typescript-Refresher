// 
let a = 10;
let b =15; 

let sum = a+b;
console.log(sum);

let sum1 = a-b; 
let sum2 = a*b;
let sum3 = a/b; // only quotient 
let sum4 = a %b; // remainder 

// comparison operator (true or false) // only for numbers 
let x = 5;
let y = 5; 

let isLooseEqual = x==y; 
console.log(isLooseEqual); // true
let isStrictEqual = x===y; 
console.log(isStrictEqual); 
// = assignment
// == loose equal 
// === strict equal (check data type and value) //true 
// ! = 

let notEqual = x!= y; 
console.log(notEqual);
let greaterThan = x>y;
let greaterThanEqual = x>=y;

// Logical Operators (only for boolean)
let isTrue = true;
let isFalse = false; 

let andResult = isTrue && isFalse; //false 
console.log(andResult); 

let orResult = isTrue || isFalse; 
console.log(orResult); // is true 

// Assignment Operators 
let num = 5;
// num = num+1; 

num += 5; 
console.log(num)
num -= 5;
num *=5;
num /=3;
// num %= 12; 
console.log(num); 


// Ternary Operator (conditionals) evaluates true or false using only 3 Operands 
// keyword variableName = condition ? passValue : failValue 
// it is to assign value not for code execution (only this or that)
let age = 10; 
              //(condition) ? expression1 : expression2
let message = age >=18 ? 'Adult' : 'Minor'
console.log(message); 
