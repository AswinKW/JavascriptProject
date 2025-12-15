let num = 13;
let i = 1;

// print multiplication table of num using while loop

while (i <= 10){
    console.log(num * i);
    i = i + 1;
}

console.log("End of while loop");

// print all the even numbers between 1 to 100 using while loop

let num2 = 2;
while (num2 <= 100){
    console.log(num2);
    num2 = num2 + 2;
}

console.log("End of while loop");

let num3 = 42043; // find sum of digits of num3 using while loop

let sum = 0;
while (num3>0){
    let rem = num3%10;// rem = 3
    sum = sum + rem;// sum = 3
num3 = Math.floor(num3/10);//num3 = 4204
}
 console.log("Sum of digits is " + sum);