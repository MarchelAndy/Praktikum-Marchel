
const n = 4;

// Membuat matriks segitiga bawah
let matriks = [];

for (let i = 0; i < n; i++) {
    let baris = [];

    for (let j = 0; j < n; j++) {
        if (i < j) {
            baris.push(0);
        } else {
            baris.push(i + 1);
        }
    }

    matriks.push(baris);
}

// Menampilkan matriks
console.log("Matriks Segitiga Bawah:");
console.table(matriks);
