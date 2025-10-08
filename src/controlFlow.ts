// CFA- control flow analysis 


//  Switch statements

let day = 3; 

if (day = 1){
    console.log('Monday')
}

console.log(day); 

// throw error (Handling Missing )

let userName = 'default'
if (!userName){
    throw new Error('Missing username variables')
}

/*
switch(expression){ unlike If where only condition
case value 1: 
code to be executed if expression === value1
}

switch (day1) {
    case value:
        
        break;
        additional cases as needed 

    default:
    // code to be executed if none of the cases match 
}
*/

let day3= 5;
let dayName; 

switch (day3) {
    case 1:
        dayName = 'Monday';
        break; // loop to come out of it after execution 
    case 2:
        dayName = 'Tuesday';
        break;
    case 3:
        dayName = 'Wednesday';
        break;
    case 4:
        dayName = 'Saturday';
        break;
    default:
        dayName = 'This is not Valid day'
}


console.log(dayName); 
