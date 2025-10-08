/*
Loops offer a quick and easy way to do something repeatedly
code to connect with server 
establish retry and run multiple times
for - know in advance how many times the code needs to be executed
while- doesn't know; condition is to connect until the server is connected 
- while - add default to end the code 
*/
/*
for (initialization; condition; increment){
// code to be executed in each iteration - statement
}
initialization -  declare variables; initializes one or more loop counters, but the syntax allows an expression of any degree of complexity; .
condition - evaluated ; if true executes; otherwise for loop terminates. if omitted assumed to be true. 

tell someone to take X steps in one direction, then Y steps in another. For example, the idea "Go five steps to the east" ,  could be expressed this way as a loop:
*/
for(let step=0; step<5; step++){ // step + 1 for decrement -- 
    console.log('Walking east one step')
}
console.log('Done walking east.');

// if taken 5 steps in east; take left for 10 steps until reach the destination 
let step = 0; 
while ( step <=10) {
    console.log('Walk one step left')
    step ++ // safety increment to prevent infinite loop
}
console.log('Reached destination after 10 steps left.');  

// Loop control statements 
// lets say condition is 5 but i want to break(stop) at 3 

// Break 
for (let step = 0; step <5; step++){
    if(step==4){
        console.log(step)
        break; 
    }
    console.log('Arrived')
}
// Continue 
for (let step = 0; step <=5; step++){
    if(step==2){
        console.log(step)
        continue; // skip the particular loop 
    }
}

