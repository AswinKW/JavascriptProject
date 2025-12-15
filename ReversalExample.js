let str1 = "Clean World Green World";
let rev = ""
// option 1 using for loop
console.log("Using for loop");
for(let i = str1.length - 1;i >=0;i--){
    rev = rev + str1[i];
}
console.log("Reversed string is " + rev);

// option 2 using while loop
console.log("Using while loop")
let j = str1.length - 1;
let rev1 =""
while (j>=0){
rev1 = rev1 + str1[j];
j = j-1;
}
console.log("Reversed string is " + rev1);

// option 3 using inbuilt function
console.log("using inbuilt function");
rev = "";
rev = str1.split("").reverse().join("");
console.log("Reversed string is " + rev);

