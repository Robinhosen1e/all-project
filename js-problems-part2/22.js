function validOtp(otp) {
    // Your code here
    if (typeof otp !== 'string') {
        return 'Invalid';
    }
    
    if(otp.length === 8) {
        return true;
    }
    else {       
         return false;
    }
   
}
let result = validOtp("ph-109854");

console.log(result);