// passing or failing 
// if block, if-else, elif

// if (condition) {
   // statement 
// } else {
   
// }

let income = 100000; 
let debt = 0; 

// if (income >= 90000 ){
//    console.log('Loan Approved')
// }
// else {
//    console.log('Not Approved')
// }
// If else If 
if (income >= 90000 && debt >= 60000 ){
   console.log('Loan Approved'); 
}
   if (income >=80000 && debt>= 0 ){
   console.log('Instant approval'); 

}
   else if (income >= 75000 && debt <= 50000){
   console.log('Partial Approval');
}
   else  {
 console.log('Not approved'); 
}

//  Nested if Block (if block within the If block)

