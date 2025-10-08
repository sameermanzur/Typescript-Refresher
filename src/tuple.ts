// Special cased array with known data types at specific indexes (specific way to find a position to retrieve information like indexing the book- B trees, Binary search trees)
// If the value is known - use tuple (for strict data types) and if the values are unknown use Array 
// Rest of the array Methods work the same for tuple 
let personDetail:[string, number, boolean] = ["Sameer", 30, true]; // Know it upfront the data types to use the value 
personDetail.push('Manzur'); 
console.log(personDetail[1]); 
personDetail.push('Sydney');
console.log(personDetail); 

type Data = [
    location :Location, 
    timestamp: string
]
console.log(Date); 


