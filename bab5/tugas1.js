
function faktorial(n) {
    if (n === 0 || n === 1) {
        return 1;
    } else {
        return n * faktorial(n - 1);
    }
}

// Input
let n = 5;

// Output
console.log("Faktorial dari " + n + " adalah " + faktorial(n));
