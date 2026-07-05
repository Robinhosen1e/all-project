function analyzeText(str) {
    // Your code here
    if (typeof str !== 'string') {
        return 'Invalid';
    }
    else if (typeof str === "") {
        return 'Invalid';
    }
    let words = str.split(' ');
    let word = '';
    for (const wordes of words) {
        if (wordes.length > word.length) {
            word = wordes;
        }
        
    }let totalnumber = str.split(" ").join("").length;    
    return {"longwords":word,"token":totalnumber};
}
let words = analyzeText("");
console.log(words);