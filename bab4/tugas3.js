
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Fungsi menghitung karakter terbanyak
function karakterTerbanyak(teks) {
    let frekuensi = {};
    let karakterMax = "";
    let jumlahMax = 0;

    for (let karakter of teks) {
        if (frekuensi[karakter] === undefined) {
            frekuensi[karakter] = 1;
        } else {
            frekuensi[karakter]++;
        }

        if (frekuensi[karakter] > jumlahMax) {
            jumlahMax = frekuensi[karakter];
            karakterMax = karakter;
        }
    }

    return karakterMax;
}

// Input dari terminal
rl.question("Masukkan sebuah teks: ", function(teks) {

    let hasil = karakterTerbanyak(teks);

    console.log("Karakter paling sering muncul: " + hasil);

    rl.close();
});
