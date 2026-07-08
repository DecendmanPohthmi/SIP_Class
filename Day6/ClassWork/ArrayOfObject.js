let codingLang = ["js", "python", "c++", "java", "c", "ruby"];

// for(let key in codingLang){
//     console.log(codingLang[key]);
// }

// for-each
// codingLang.forEach(function(item){
//     console.log(item);
// })

//using arrow function
// codingLang.forEach((item) =>{
//     console.log(item);
// })

// let myArr = [
//     {
//         langname: "C++",
//         langext: "cpp"
//     },
//     {
//         langname: "JavaScript",
//         langext: "js"
//     },
//     {
//         langname: "Java",
//         langext: "java"
//     },
//     {
//         langname: "Python",
//         langext: "py"
//     }
// ]

// myArr.forEach((item) => {
//     console.log(item.langext);
// })

let employees = [
    {
        id: 101,
        name: "Me",
        basic: 50000,
        hra: 10000,
        da: 5000
    },
    {
        id: 102,
        name: "You",
        basic: 60000,
        hra: 12000,
        da: 6000
    },
    {
        id: 103,
        name: "She",
        basic: 45000,
        hra: 9000,
        da: 4500
    },
    {
        id: 104,
        name: "He",
        basic: 70000,
        hra: 14000,
        da: 7000
    }
];

employees.forEach((emp) => {

    let totalSalary = emp.basic + emp.hra + emp.da;

    console.log("ID:", emp.id);
    console.log("Name:", emp.name);
    console.log("Basic Salary:", emp.basic);
    console.log("HRA:", emp.hra);
    console.log("DA:", emp.da);
    console.log("Total Salary:", totalSalary);
    console.log("");

});