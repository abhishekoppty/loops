//fibanocci series
//for loop
let m = 10; 

let a = 0, b = 1;

for (let i = 1; i <= m; i++) {
    console.log(a);
    let c = a + b;
    a = b;
    b = c;
}

//while loop
let n = 10; 
let a1 = 0, b1 = 1;
let i = 1;

while (i <= n) {
    console.log(a1);
    let c1 = a1 + b1;
    a1 = b1;
    b1 = c1;
    i++;
}

//do while
let q = 10; 
let a2 = 0, b2 = 1;
let i2 = 1;

do {
    console.log(a2);
    let c2 = a2 + b2;
    a2 = b2;
    b2 = c2;
    i2++;
} while (i2 <= q);

