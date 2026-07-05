const ago = 19;
const prices = 5000;

if(ago <= 12){
    console.log('You can eat rich fro Free')
}
else if(ago>= 50){
    discount = prices * 50 /100;
    const amoutPay = prices -discount;
    console.log(amoutPay)
}
else{
    console.log(prices)
}