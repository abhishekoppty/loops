//Prime numbers 
//for loop
//syntax: for(initialization; condition; increment/decrement){}
let num = 7;   
let count = 0; 

for (let i = 1; i <= num; i++) {
    if (num % i === 0) {
        count++; 
    }
}

if (count === 2) {
    console.log("Prime number");
} else {
    console.log("Not a prime number");
}

//while loop
let num1 = 11;   
let i = 1;     
let count1 = 0;

while (i <= num1) {
    if (num1 % i === 0) {
        count1++; 
    }
    i++; 
}

if (count1 === 2) {
    console.log("Prime number");
} else {
    console.log("Not a prime number");
}    

//do while
let num2 = 7;   
let j = 1;     
let count2 = 0; 

do {
    if (num2 % j === 0) {
        count2++; 
    }
    j++; 
} while (j <= num2);

if (count2 === 2) {
    console.log("Prime number");
} else {
    console.log("Not a prime number");
}

//even or odd
//for loop 

for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) {
        console.log(i + " is even");
    } else {
        console.log(i + " is odd");
    }
}

//while loop
let k = 1;  
let n = 10; 

while (k <= n) {
    if (k % 2 === 0) {
        console.log(k + " is even");
    } else {
        console.log(k + " is odd");
    }
    k++; 
}

//do while loop
let q = 1;  
let l = 10; 

do {
    if (q % 2 === 0) {
        console.log(q + " is even");
    } else {
        console.log(q + " is odd");
    }
    q++; 
} while (q <= l);

