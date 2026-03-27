//Addition of 10 numbers
//for loop
let sum = 0;

for (let i = 1; i <= 10; i++) {
    sum += i;  
}

console.log("Sum =", sum);

//while loop
let sum1 = 0;
let i = 1;

while (i <= 10) {
    sum1 += i; 
    i++;       
}

console.log("Sum =", sum1);

//do while loop
let sum2 = 0;
let i2 = 1;

do {
    sum2 += i2;  
    i2++;       
} while (i2 <= 10);

console.log("Sum =", sum2);

