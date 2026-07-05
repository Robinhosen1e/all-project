let a = 8 ;
let b= 6 ;
console.log(a, b);

const temp = a;
a = b;
b = temp;
console.log(a, b);


// ---------------------------------------

[a, b] = [b, a];
console.log(a, b);

// ----------------------------------------

for(let i = 0; i< 5; i++){
    setTimeout(function(){
        console.log(i);
    },100);
}

console.log(Math.pow(2,3));

// console.log(Math.abs(48, 4 ,33, 45,25, 51, 24,12));