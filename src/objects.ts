/*  A fundamental unit of code that represents a specific entity, either real or abstract, with a well-defined role in the problem domain. 
Why Object exists in first place? 
 grouping related data and behaviors into objects. start by defining classes, which act as blueprints, and then create objects from them. (how to build car is class, the car we drive is an object)
 OOP simplifies modeling real-world concepts in your programs and enables you to build systems that are more reusable and scalable.
This can be done using Arrays, but the challenge is defining the variable associated with right property; object solve this issues. 
// Class - when dealing with complex information like employee details;  introduce errors if the lists don’t have the same number of elements. 
// For example, if you’re storing employee information and one employee’s age is missing, then trying to access the age by index could instead return a different piece of information.
 */
// Syntax - Key Value Pairs using curly brackets using commas to separate 
// Doesn't need to follow order; can be strict using 

let employee1: { name: string, position: string, age: number, location: string, isMarried: boolean } = {
    name: "Hiba Jasmine",
    position: "Intern",
    age: 18,
    location: 'Chennai',
    isMarried: false
}
console.log(employee1.location); // dot for the property 

let employee2 = {
    name: "Hiba Jasmine",
    position: "Intern",
    age: 18,
    location: 'Chennai',
    isMarried: false
}

// type Aliases -key remains same value changes ; with type safety added meaning the data type of property should match or throws an error 

type employeeDetails = { // Base Property 
    name: string,
    position: string,
    age: number,
    location: string,
    isMarried: boolean,
    openForRelocation?: boolean // Optional Property ? 
}

let hiba: employeeDetails = {
    name: 'Hiba Jasmine',
    position: 'Intern',
    age: 18,
    location: 'Chennai',
    isMarried: false
}

let hasina: employeeDetails = { //change the base to modified property without adding the optional things in the base 
    name: 'Hasina Manzur',
    position: 'Accounts Manager',
    age: 48,
    location: "Delhi",
    isMarried: true,
    openForRelocation: true
}
console.log(hiba.age);
console.log(hasina.location);

// I want to add a property only to the employee Hasina 

// type reLocatableEmployee = employeeDetails & { // extends the base employee details 
//     openForRelocation : boolean
// }

console.log(hasina.openForRelocation);

// Union types - same thing can be achieved for adding optional property
// openForRelocation ? : boolean 