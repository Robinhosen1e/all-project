function finalScore(omr) {
    //write your code here
    if (typeof omr.right !== 'number' || typeof omr.wrong !== 'number' || typeof omr.skip !== 'number') {
        return 'Invalid';
    }
    else if (omr.right + omr.wrong + omr.skip < 100) {
        return 'Invalid';
    }
    let right = omr.right;
    let wrong = omr.wrong;
    let skip = omr.skip;
    let total = (right) - (wrong * 0.5);
    let final = Math.round(total);
    return final;
}
let omr = finalScore({"right":37,"wrong":23,"skip":10})
console.log(omr);