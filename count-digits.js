function countDigits(number) {
    let res = 0;
    while (number > 0) {
        number = Math.floor(number /10);
        res++;
    }
    return res

}

// Q(d)
console.log(countDigits(9986577)) // 7