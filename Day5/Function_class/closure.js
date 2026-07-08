function outer() {
    let a = 10, b = 20;

    function inner() {
        return a+b;
    }

    return inner;
}

const greet = outer();
console.log(greet());