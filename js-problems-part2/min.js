const prices = [20000, 16000, 50000, 110000, 12000, 30000, 35000];

function getMin(numbers) {
    let min = numbers[0];
    for (const num of numbers) {
        if (num < min) {
            min = num;
        }
    }
    return min;
}

const cheap = getMin(prices);
console.log('cheapest one is: ', cheap);




// --------------------------------------------

const pricesmobile = [22000, 6200, 50200, 122000, 12000, 33000, 35300];

function getMinNum(numbers) {
    let max = numbers[0];
    for (const num of numbers) {
        if (num > max) {
            max = num;
        }
    }
    return max;
}

const max = getMinNum(pricesmobile);
console.log('max one is: ', max);