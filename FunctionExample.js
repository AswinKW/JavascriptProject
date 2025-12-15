// Function definition with no parameters
function helloworld(){
    console.log("HelloWorld......");
    }

// function definition with parameters
function greet(name){
    console.log("Hello " +name);
}

// function to add two numbers as parameters
function add(a,b){
    console.log(a + b);
}

// function to check the number is even or odd and return the value
 function checkEvenOdd(num){
    if(num % 2 === 0){
        return "Even";
         } else {
            return "Odd";
         }
}
    // function call
    helloworld(); // no parameters
greet("John"); // with one parameter
add (5,10); // with two parameters
 
// function call with return value
let result = checkEvenOdd(2);
console.log(result);