const mark = 32;
const GPA = 'A+';
const GPA2 = 'A'
const GPA3 = 'A-'
const GPA4 = 'B'
const GPA5 = 'C'
const GPA6 = 'D'
const GPA7 = 'F'

if (mark >= 80){
    console.log('A+')
}
else if (mark >= 79 || 70){
    console.log('A')
}
else if (mark >= 69 || 60){
    console.log('A-')
}
else if (mark >= 59 || 50){
    console.log('B')
}
else if (mark >= 49 || 40){
    console.log('C')
}
else if (mark >= 39 || 33){
    console.log('D')
}
else if (mark >= 32 || 1){
    console.log('F')
}

else{
    console.log('F')
}