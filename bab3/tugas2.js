
const matriks = [
    [1, 2, 3, 4],
    [5, 6, 7, 8],
    [9, 10, 11, 12],
    [13, 14, 15, 16]
];

let hasil = [];

console.log("Matriks Awal:");
console.table(matriks);

// Menghitung jumlah setiap baris
for (let i = 0; i < matriks.length; i++) {
    let jumlahBaris = 0;

    for (let j = 0; j < matriks[i].length; j++) {
        jumlahBaris += matriks[i][j];
    }

    hasil.push([...matriks[i], jumlahBaris]);
}

// Menghitung jumlah setiap kolom
let jumlahKolom = [];
let totalKeseluruhan = 0;

for (let j = 0; j < matriks[0].length; j++) {
    let jumlah = 0;

    for (let i = 0; i < matriks.length; i++) {
        jumlah += matriks[i][j];
    }

    jumlahKolom.push(jumlah);
    totalKeseluruhan += jumlah;
}

// Menambahkan baris jumlah kolom
hasil.push([...jumlahKolom, totalKeseluruhan]);

console.log("Matriks Setelah Dijumlahkan:");
console.table(hasil);
