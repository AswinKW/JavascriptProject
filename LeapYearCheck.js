// create a function to check the year is leap year or not

function isLeapYear(year){
    if(year % 4 === 0 && year % 100 != 0 || year % 400 === 0)
    {
        return ("Leap year");
    } else {
return ("Not leap year");
    }
}

let result = isLeapYear(2024);
console.log(result);