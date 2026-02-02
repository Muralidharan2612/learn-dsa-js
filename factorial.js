// iterative method

function factorial(n) {
    let res = 1;

    for (let index = 2; index <= n; index++) {
         res = res * index;
    }

    return res;
};

console.log(factorial(4)); // 24
console.log(factorial(10)); // 3628800


// Recursion Method

function recFactorial(n) {
    if(n === 0) {
        return 1;
    }
    return n * recFactorial(n - 1);
};


console.log(recFactorial(4)); // 24