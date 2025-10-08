// Passing multiple variables 
// Arrays - fundamental data structure with the collection of elements (values or variables) 
// length property of an array returns the number of elements in that array and is automatically updated when elements are added or removed. 

let recruiterName = [ 'John Smith', 'Jason Wheel', 'Hiba Jasmine']; 

let recruiters = new Array ('Jay smith', 'Joyce', 'Lewis'); 

let number = [1, 2, 3]; 
console.log(number); 

console.log(recruiterName[2]); 
console.log(typeof(recruiterName)); 
// undefined if the array doesn't exist 

recruiterName[1]= 'Hasina'; // Change the value without redeclaring the variable name 
console.log(recruiterName[1]); 

// Array contains 25+ Methods - Commonly Used 

const numberArray:(number | string) []= [1, 2, 3 , 4, 5, 'Sameer']; // const numberArray : Array <number | string> = [ ]; 
console.log(numberArray); 

// find length 
console.log(numberArray.length); 
// Push - add new value at the end 
numberArray.push('Manzur'); 
// pop - remove last element
numberArray.pop();
// shift -remove first element 
numberArray.shift(); 
numberArray.unshift(0); // Insert at start of an array 

// slicing- Create new array from part of existing array 
const slicedArray = numberArray.slice(0,4) // start from 0- end at 3 ; 4 is excluded 
console.log(slicedArray); 

// filter- moving from one array to another using condition 

// const filterArray = numberArray.filter((num)=>num>2); 
// console.log(filterArray); 

// filter using string/num (accept string and number greater than 2 )
// item 
const filterArray = numberArray.filter( // AVOIDS CALL back function 
    item => typeof item === 'string' || item >2 
); 

console.log(filterArray); 

