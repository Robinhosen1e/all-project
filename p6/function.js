/*
function robinHosen() {
    console.log('hi');
    console.log('tomar nam ki');
    console.log('tomi ki koro');
    console.log('tomar bari kotai');
    console.log('acha by poray deka hove');
}
robinHosen()

*/ 

/*
let num =[64 , 46, 1 ,5,45 ,54,6 ,4]

 num.reverse().sort()
 console.log(num);
 */

 let ntme = ['hasib', 'youni', 'lisan', 'biraj', 'robin']

//  console.log(ntme);


// function tomar(params) {
//     console.log('the number',params);
//    let total = params * params;
//    console.log('the total numbe', total);
// }
// tomar(5);
// tomar(49);



// function omg(num1, num2,) {
//     let sum = num1 + num2;
//     console.log(sum);
// }
// omg(5 ,4)

// function uon(opnig) {
//    let total = opnig * 2;
//    console.log(opnig, total);
// }
// console.log('tomi ki amar');
// uon(90)



/*
function uon(opnig, joiny) {
//    let total = opnig * 2;
   const lg = opnig - joiny;
   console.log(opnig, joiny, 'defareness', lg);
//    console.log(opnig, total);
}
// console.log('tomi ki amar');
// uon(90)

const x = 9;
const y = 4;
uon(x , y)
*/


// function namey(params) {
//     const result = params * 10;
//     return result;
// }
// namey(5)
// const output = namey(5);
// console.log(output);





function namet(params, multiplier) {
    const resulT = params - multiplier;
    const result = multiplier + params;
    const final = resulT * result;
    const another = final / 2;
    return another;
}
// const final = namet(43, 5);
// console.log(final);

function inEven(num) {
    if (num % 2 === 0) {
        return true;
    } else {
        console.log('dur mia misa kota kou');
        return false;
    }
}
// console.log(inEven(47));
// console.log(inEven(2));


function factorial(number) {
    let result = 1;
    for(num of number){
        console.log(num);
        result = result + num;
    }
    return result;
}
const number = [13,234,34,4];
const fact = factorial(number);
console.log('factorial', fact);