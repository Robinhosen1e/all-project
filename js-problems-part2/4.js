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
            return true;
        }
        else if(haCount < naCount) {
            return false;
        }
        else if (haCount === naCount) {
            return "equal";
        }

}
let result = gonoVote(["ha","na","ha","na","ha"]);
console.log(result);