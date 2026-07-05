var percess = 2500;

if (percess >= 5000) {
     
    var discount = percess * 10 / 100;
    var amoutPay = percess -discount
    console.log(amoutPay)
}
else if (percess >= 2500){
    var discount = percess * 5 / 100;
    var amoutPay = percess -discount
    console.log(amoutPay)

}
else{
    console.log(percess)
}