
const fs = require("fs");

// Membaca file CSV
const data = fs.readFileSync("nilai.csv", "utf8");

// Memisahkan data berdasarkan baris
const baris = data.trim().split(/\r?\n/);

// Mengambil judul kolom
const header = baris[0].split(",");

console.log("Data Nilai Siswa");
console.log("----------------");

// Membaca data siswa
for (let i = 1; i < baris.length; i++) {
    const kolom = baris[i].split(",");

    const nama = kolom[0];
    const nilai = kolom[1];

    console.log(header[0] + ": " + nama);
    console.log(header[1] + ": " + nilai);
    console.log("----------------");
}
