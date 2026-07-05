function inLeapYear(inLeapYear) {
    if(inLeapYear % 4 === 0) {
        return true;
    }
    else{
        return false;
    }
}
// const year = 2041;
// const isLeap = inLeapYear(year);
// console.log(isLeap);

function inLeapYear(year) {
    if(year % 100 !== 0 && year % 4 === 0) {
        return true;
    }
    else if(year % 100 === 0 && year % 400 === 0) {
        return true;
    }
    else {
        return false;
    }
}
// const islip = inLeapYear(2000);
// const islip2 = inLeapYear(2100);
// const islip3 = inLeapYear(2400);
// const islip4 = inLeapYear(1900);
// const islip5 = inLeapYear(2052);
// console.log(islip, islip2, islip3, islip4, islip5);



function evenNumber(evenNumber) {
    let array = [];
    for(number of evenNumber){
        if(number % 2 === 0) {
            array.push(number);
        }
    }
    let sums = 0;
    for(const num of array){
        sums = num + sums;
    }
    const count = array.length;
    console.log(sums, count);
    const avg = sums / count;
    return avg;
}
// const even = [28, 34, 67, 90, 12, 45, 22, 11];
// const avg = evenNumber(even);
// console.log('evenNumbers total :', avg);




const duplicate = [1, 2, 3, 4, 5, 2, 3, 6, 7, 8, 9, 1];

function noDuplicate(array) {
    let newArray = [];
    for(const element of array){
        if(newArray.includes(element) === false){
            newArray.push(element);
        }
    }    return newArray;   
}

// const unique = noDuplicate(duplicate);
// console.log(unique);