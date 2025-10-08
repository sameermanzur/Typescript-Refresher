/*what are functions? Piece of reusable code or component; can be called anywhere in the project. 
a method is a function that is a property of an object. 
Essentially, when a function is associated with an object and is designed to perform an action on or with that object, it is referred to as a method. 
syntax 
key word function () parenthesis {
// code logic 
}
*/
/* simple function 
function functionName (parameterName : parameterDataType){
    // code logic to use the parameter name 
    return <returnVale> 
}
*/



function greeting() {
    console.log('I am a function')
}
greeting(); // function needs to be called 

// function with parameter (adding value) and return (taking out) types 
// add parameter - name , add dynamic value 


function greetings(name: string) {
    console.log(`Hi ${name}`)
}
greetings('Sameer');
greetings('Hiba')

// 
// return <returnValue> 
// Avoid console.log in the function - only for debugging 
function add(a: number, b: number) {
    return a + b;
}
console.log(add(2, 3));

// Optional ? or default property (default value ) - if value is not passed it will skip 
// when optional pass a default value // Parameter cannot have question mark and initializer (declared value of the va) - meaning required parameter can not be optional 

function greetings2(employeeFirstName: string, employeeLastName: string, age: number, location: string, position: string = 'Trainee') {
    console.log(`Welcome to the Company ${employeeFirstName} ${employeeLastName} ${age} located in ${location} boarding today as ${position}. `)
}

greetings2('Hasina', '', 25, 'Chennai', 'Accounts Manager');
greetings2('Hiba', 'Manzur', 18, 'Chennai')
greetings2('Nasiba', '', 45, 'Chennai') //Welcome to the Company Nasiba  45 located in Chennai boarding today as Trainee.  