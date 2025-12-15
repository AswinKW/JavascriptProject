let age = 17;

// using switch case determine the person is eligble to vote

switch(true){
    case(age === 18):
    console.log("Just eligible to vote");
    break;
    case(age > 18):
    console.log("Already eligible to vote");
    break;
    case(age < 18 && age > 0):
    console.log("Not eligible to vote");
    break;
    default:
        console.log("Invalid age");
        break;
}

let day = 5;
let dayname = "";
switch (day){
    case 1 :
        dayname = "Monday";
        break;
        case 2 :
            dayname = "Tuesday";
            break;
            case 3 :
                dayname = "Wednesday";
                break;
                case 4 :
                    dayname = "Thursday";
                    break;
                    case 5 :
                        dayname = "Friday";
                        break;
                        case 6 :
                            dayname = "Saturday";
                            break;
                            case 7 :
                                dayname = "Sunday";
                                break;
                                default :
                                dayname = "Invalid day";
                                break;
                                
}
console.log("Day " + day + " is " + dayname);