const student = {
    name:'rofik',
    isStudent:true,
    age:25
}
// Object.freeze(student);
Object.seal(student)
// get (not effected)
    // let studentName = student.name;
    
// effected
// modifiy 
    student.name = "sofik"
// set/add 
    student.mark = 90;
// delete
    delete student.age;
console.log(student);
