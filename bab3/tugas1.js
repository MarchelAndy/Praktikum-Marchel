
// Matriks awal 4x4
let matriks = [
    [1, 2, 3, 4],
    [5, 6, 7, 8],
    [9, 10, 11, 12],
    [13, 14, 15, 16]
];

console.log("Matriks Sebelum Digeser:");
console.table(matriks);

// Menggeser baris secara sirkuler
let barisTerakhir = matriks.pop();
matriks.unshift(barisTerakhir);

console.log("Matriks Setelah Digeser:");
console.table(matriks);
