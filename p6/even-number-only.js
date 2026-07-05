function evenNumberOnly(number) {
    let inEven = [];
    let sum = 0;
    for(const numbers of number) {
       if(numbers % 2 === 0){
         console.log(numbers);
         inEven.push(numbers);
        sum = sum + numbers;
       }
           
        
    }
    
    return inEven, sum;
}

// const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// let inEven = evenNumberOnly(numbers);
// let sum = evenNumberOnly(numbers);
// console.log(inEven);
// console.log(sum);


function evenNumberOnly(number) {
    let sum = 0;
    for(const numbers of number) {
       if(numbers % 2 === 0){
         console.log(numbers);
         sum = sum + numbers;
       }
           
        
    }
    
    return sum;
}

// const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// let sum = evenNumberOnly(numbers);
// console.log('sum:', sum);


function ftAndInch(inch){
  let feet = inch / 12;
  feetNumber = parseInt(feet)
  let inche = inch % 12;
  let result = feetNumber + " feet " + inche + " inch";
  return result;
}
const inch = 100;
const feetInch = ftAndInch(inch);
console.log(feetInch);