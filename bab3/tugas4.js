
// Matriks berukuran 4x4
let matriks = [
    [1, 2, 3, 4],
    [5, 6, 7, 8],
    [9, 10, 11, 12],
    [13, 14, 15, 16]
];

let n = matriks.length;

console.log("Matriks Awal:");
console.table(matriks);

// Menampilkan diagonal utama
console.log("Diagonal Utama:");
let diagonalUtama = [];

for (let i = 0; i < n; i++) {
    diagonalUtama.push(matriks[i][i]);
}

console.log(diagonalUtama.join(" "));

// Menampilkan diagonal sekunder
console.log("Diagonal Sekunder:");
let diagonalSekunder = [];

for (let i = 0; i < n; i++) {
    diagonalSekunder.push(matriks[i][n - 1 - i]);
}

console.log(diagonalSekunder.join(" "));
