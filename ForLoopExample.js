let num = 13;
// print multiplication table of num
for(let i=1;i<=10;i++){
console.log(num*i);
}

let arrNames = ['Mike','Ronny','Julie','Vibha','Pankaj','Preeti'];

// without using for each loop

console.log("without using for each loop");
for (let i=0;i<arrNames.length;i++){
    console.log(arrNames[i]);
}

//option1 using for each loop

console.log("with for each loop");
for (let name of arrNames){
    console.log(name);
}

// option2 using for each method of array
console.log("with for each method of array");
arrNames.forEach(name => console.log(name));