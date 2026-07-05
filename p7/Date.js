const today = new Date();
const date = new Date(2024, 5, 15); // Note: Months are zero-indexed (0 = January, 5 = June)
const date2 = new Date('2024-06-15');
console.log(date.toDateString());
console.log(date2.toLocaleString());