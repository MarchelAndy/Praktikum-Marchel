
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Fungsi menghitung jumlah kata
function hitungKata(teks) {
    teks = teks.trim();

    if (teks === "") {
        return 0;
    }

    let kata = teks.split(/\s+/);
    return kata.length;
}

// Input teks dari terminal
rl.question("Masukkan sebuah kalimat: ", function(teks) {

    let jumlah = hitungKata(teks);

    console.log("Jumlah kata: " + jumlah);

    rl.close();
});
