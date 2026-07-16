// console.log('Hello');

// const promiseOne = new Promise((res, rej) => {
//     setTimeout(() => {
//         console.log("Coding Blocks");
//         res();
//     }, 5000)
// })

// promiseOne.then(() => {
//     console.log("Completed");
// })


const promiseTwo = new Promise((res, rej) => {
    setTimeout(() => {
        let err = false;
        if(!err){
            res({name:'xyz', pass:'123'});
        } else {
            rej('ERROR');
        }
    }, 5000)
})

promiseTwo.then((user) => {
    console.log(user);
}).catch((err) => {
    console.log(err);
})