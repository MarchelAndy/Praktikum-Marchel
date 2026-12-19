
const fs = require("fs");
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Masukkan nomor baris yang ingin dihapus: ", function(nomor) {
    try {
        // Membaca file data.txt
        let isi = fs.readFileSync("data.txt", "utf8");

        // Memisahkan isi file menjadi beberapa baris
        let baris = isi.split(/\r?\n/);

        // Menghapus baris sesuai nomor yang dimasukkan
        let nomorBaris = parseInt(nomor);

        if (isNaN(nomorBaris) || nomorBaris < 1 || nomorBaris > baris.length) {
            console.log("Nomor baris tidak valid!");
        } else {
            baris.splice(nomorBaris - 1, 1);

            // Menulis ulang file
            fs.writeFileSync("data.txt", baris.join("\n"));

            console.log("Baris ke-" + nomorBaris + " berhasil dihapus!");
            console.log("Isi file berhasil diperbarui.");
        }

    } catch (error) {
        console.log("Terjadi kesalahan: " + error.message);
    }

    rl.close();
});
