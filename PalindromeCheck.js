let str = " madam"
str = str.trim(); // to remove unwanted space before and after the word
// write a logic to check if the given string is palindrome or not
let reverseStr = "";
for (let i = str.length-1;i >=0;i--){
    reverseStr = reverseStr + str[i];
    }
    if(str === reverseStr){
        console.log(str + " is a palindrome");
    }
    else {
        console.log(str + " is not a palindrome");
    }