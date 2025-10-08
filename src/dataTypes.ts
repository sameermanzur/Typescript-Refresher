// data types - string, numbers, boolean 
// String- collection of characters- all treated as String only 
// let firstName = "Manzur"; 
// let lastName = "Mohammed"; 
// console.log(firstName);
// console.log(lastName); 


// firstName = 20; // ts checks the data types (Type 'number' is not assignable to type 'string'.ts(2322))
// Type annotations to declare data types with variable name 
// let firstName:number = 20; //Cannot redeclare block-scoped variable 'firstName'.

let firstName:string = 'Mohammed'; 

// Number - everything is number 

let myAge:number = 30; 

let myPie = 3.14; 

let myAge1 = 12; 
// console.log(myAge); 

// Boolean 

let trueValue = true; 
// console.log(trueValue); 
// let trueValue= false; 


// Variable should accept everything; Any 

let marks:any = 30; 
marks = 'Sameer'; 
marks = true; 

console.log(marks); // it prints the recent value
console.log(typeof(marks)); 

// limit usage any for special cases; 

// Null and undefined 
let emptyVariable; 
console.log(emptyVariable);
console.log(typeof(emptyVariable)); 

//type of null - object 
let nullValue:null = null;
console.log(nullValue);
console.log(typeof(nullValue)); // parent of all variable declaration is object 

