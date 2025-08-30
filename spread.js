// Array 
// const boll = [true,false,true,true]
// const boll2 = [...boll]
// console.log(boll2);

// const numbers = [1,45, 85, 53, 65,99];
// // console.log(Math.max(...numbers));
// const ages =[...numbers];
// ages.push(80)

// console.log(ages,numbers);

// marge:
    // let numbers = [5,10,75,20]
    // let age = [20,25,19,26]
    // let collection = [...numbers,...age]
    // console.log(collection);


// let max = numbers[0];
// for (const number of numbers) {
//     if(number > max){
//         max = number
//     }
    
// }
// console.log(max);



// Object
const studetn = {
    name:'rofik',
    isStudent:true,
    age:25
}
const extraInfo = {
    A:true,
    marrage:false,
    mark:90
}
// marge is not allow in object :
    const studentAllInfo = {...studetn,...extraInfo};
    console.log(studentAllInfo);


