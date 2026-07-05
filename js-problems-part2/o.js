//Problem-01: New Price for Eid Sale
function newPrice(currentPrice, discount) {
    // Your code here
    if (typeof currentPrice !== 'number') {
        return 'Invalid';
    }
    else if (typeof discount !== 'number') {
        return 'Invalid';
    }
    if (currentPrice >= 1500) {
       let totalDiscount = currentPrice * discount;
        let total = totalDiscount / 100;
        let amount = currentPrice - total;
        let totalAmount = amount.toFixed(3);
        return totalAmount;
    }
        else if (currentPrice >= 2000) {
           let  totalDiscount = currentPrice * discount;
           let  total = totalDiscount / 100;
           let  amount = currentPrice - total;
           let totalAmount = amount.toFixed(3);
           return totalAmount;
        }
        
        else if (currentPrice >= 1200) {
            let totalDiscount = currentPrice * discount;
            let total = totalDiscount / 100;
            let amount = currentPrice - total;
            let totalAmount = amount.toFixed(3);
            return totalAmount;
        }
        else if (currentPrice >= 1000) {
            let totalDiscount = currentPrice * discount;
            let total = totalDiscount / 100;
            let amount = currentPrice - total;
            let totalAmount = amount.toFixed(3);
            return totalAmount;
        }
        else if (currentPrice >= 0) {
            return currentPrice;
        }


}


//Problem-02: OTP Validation for Zapshift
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

//Problem-03: BCS Final Score Calculator
function finalScore(omr) {
    //write your code here
    if (typeof omr.right !== 'number' || typeof omr.wrong !== 'number' || typeof omr.skip !== 'number') {
        return 'Invalid';
    }
    else if (omr.right + omr.wrong + omr.skip > 100) {
        return 'Invalid';
    }
    let right = omr.right;
    let wrong = omr.wrong;
    let skip = omr.skip;
    let total = (right) - (wrong * 0.5);
    let final = Math.round(total);
    return final;
}

//Problem-04: Upcoming Gono Vote
function gonoVote(array) {
    //write your code here
    if (!Array.isArray(array)) {
        return 'Invalid';
    }
    let haCount = 0;
    let naCount = 0;
    for (let i = 0; i < array.length; i++) {
        if (array[i] === 'ha' === true) {
            haCount++;
        }
        else if (array[i] === 'na' === false) {
            naCount++;
        }
    }return haCount > naCount ;

}function gonoVote(array) {
    //write your code here
    if (!Array.isArray(array)) {
        return 'Invalid';
    }
    let haCount = 0;
    let naCount = 0;
    for (let i = 0; i < array.length; i++) {
        if (array[i] === 'ha' === true) {
            haCount++;
        }
        else if (array[i] === 'na' === false) {
            naCount++;
        }
    }return haCount > naCount ;

}function gonoVote(array) {
    //write your code here
    if (!Array.isArray(array)) {
        return 'Invalid';
    }
    let haCount = 0;
    let naCount = 0;
    for (let i = 0; i < array.length; i++) {
        if (array[i] === 'ha') {
            haCount++;
        }
        else if (array[i] === 'na') {
            naCount++;
        }
        
    }    
        if(haCount > naCount) {
            return  true;
        }
        else if(haCount < naCount) {
            return false;
        }
        else if (haCount === naCount) {
            return "equal";
        }

}

