// SAYLANI ASSIGNMENT 5

// TASK # 1 ~ Greeting user

// let user_name = prompt("Enter your name")
// let user_age = Number(prompt("Enter your age"))

// alert(`Welcome ${user_name}`)

// console.log(`User name is ${user_name}`);
// console.log(`User age is ${user_age}`);

// TASK # 2~ Student Grade

// let grade;
// function check_grade(marks){
//     if (marks >= 80) {
//         grade = "A"
        
//     }else if (marks >= 70){
//         grade = "B"
//     }else if (marks >= 60){
//         grade = "C"
//     }else if (marks >= 50){
//         grade = "D"
//     }else{
//         grade = "Fail"
//     }
//     return grade
// }

// console.log(check_grade(86))
// console.log(check_grade(76))
// console.log(check_grade(66))
// console.log(check_grade(56))
// console.log(check_grade(46))


// Task # 3 ~ Even Numbers

// for (let i = 1 ; i <= 50 ; i++){
//     if (i % 2 == 0){
//         console.log(i);
        
//     }    
// }


// Task # 4 ~ Reverse counting

// let i = 10

// while (i >= 1){
//     console.log(i);
//     i--
// }

// Task # 5 ~ Array Operations

// let names = ["Ali" , "Ahmed" , "Sara" , "Zain"];


// let add_fatima = names.push("Fatima")


// let remove_first_element = names.shift()


// let add_usman_at_first = names.unshift("Usman")


// let remove_last_element = names.pop()

// console.log(names);


// Task # 6 ~ Slice and Splice

// let num = [10 , 20 , 30 , 40 , 50 , 60]

// let new_arr = num.slice(1 , 4)
// console.log("New Array" , new_arr);

// let remove_num = num.splice(2 , 2)
// console.log("Remove" , num);


// Task # 7 ~ Object

// let student = {
//     name : "Anas",
//     age : 16,
//     city : "Karachi",
//     course : "Full Stack Foundations for Teens with JavaScript & Python"
// }

// console.log(`Name of student is ${student.name}`);
// console.log(`Student course is ${student.course}`);


// Task # 8 ~ Array of Objects
  
let students = [
    {name : "Ali" , marks : 80},
    { name: "Sara", marks: 92 },
    { name: "Ahmed", marks: 65 },
    { name: "Zain", marks: 50 }
]

// // PART A 

let name_using_map = students.map(function (student) {
    return student.name;
})
console.log(name_using_map);

// PART B

let data = students.forEach(student => {
    console.log(`${student.name} scored ${student.marks} marks.`);
})

// BONUS CHALLENGE

function findTopper(studentsList) { 
    let topper = studentsList[0];

    for (let student of studentsList) {
        if (student.marks > topper.marks) {
            topper = student;
        }
    }

    console.log(`Topper: ${topper.name}`);
    console.log(`Marks : ${topper.marks}`);
}


findTopper(students); 