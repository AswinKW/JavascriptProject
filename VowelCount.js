let str = "HEllo World";
str = str.toLowerCase();
let count = 0;
for (let i = 0; i <= str.length - 1; i++) {
        if (str[i] === "a" || str[i] === "e" || str[i] === "i" || str[i] === "o" || str[i] === "u")
        count++;
}
console.log("Count of vowels is " + count);

// using switch case

count = 0; // reset count
for (let i = 0; i < str.length; i++) {
    let char = str.charAt(i).toLowerCase();
    switch (char) {
        case 'a':
        case 'e':
        case 'i':
        case 'o':
        case 'u':
            console.log(char);
            count++;
            break;
    }


}


console.log("Total number of vowels (using switch): " + count);

