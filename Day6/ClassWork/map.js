let myarr = [1, 2, 3, 4, 5, 6, 7, 8, 9];

// let newarr = myarr.map((item) => {
//     return item+10;
// })

// console.log(newarr);

// chaining
let newarr = myarr.map((item) => {
    return item+10;
}).map((item) => {
    return item+1;
}).filter((item) => {
    return item>15;
})

console.log(newarr);