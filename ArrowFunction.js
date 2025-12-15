// arrow function with no parameters
let printHello = () => { console.log("Hello World!")}

//  arrow function with one parameter
let greet = (name) => { console.log("Hello " + name)};

// arrow function with return value
let square = (num) => { return num * num}
// call arrow function
printHello()
greet ("Aswin")

let result = square (5);
console.log (result);
