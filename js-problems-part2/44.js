function gonoVote(array) {
    //write your code here
    if (!Array.isArray(array)) {
        return 'Invalid';
    }
    for(const element of array) {
        let haCount = 0;
        let naCount = 0;
        if(element === array[0]) {
            haCount++;
        }
        else if(element === array[1]) {
            naCount++;
        }
        if(haCount > naCount) {
            return "ha" === true;
        }
        else if(naCount > haCount) {
            return "na" === false;
        }
    }
 }
let result = gonoVote(["ha","na","na"]);
console.log(result);

