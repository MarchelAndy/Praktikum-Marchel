
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function cekPalindrom(teks) {
    let balik = teks.split("").reverse().join("");

    return teks.toLowerCase() === balik.toLowerCase();
}

rl.question("Masukkan teks pertama: ", function(teks1) {
    rl.question("Masukkan teks kedua: ", function(teks2) {

        if (cekPalindrom(teks1)) {
            console.log(teks1 + " adalah Palindrom");
        } else {
            console.log(teks1 + " bukan Palindrom");
        }

        if (cekPalindrom(teks2)) {
            console.log(teks2 + " adalah Palindrom");
        } else {
            console.log(teks2 + " bukan Palindrom");
        }

        rl.close();
    });
});
