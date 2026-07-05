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
const price = newPrice(1300, 10.45);
console.log(price);