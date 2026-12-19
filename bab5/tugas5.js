
function jalankan(f, x) {
    return f(x);
}

// Membuat fungsi untuk menghitung kuadrat
function kuadrat(n) {
    return n * n;
}

// Memanggil fungsi jalankan
let hasil = jalankan(kuadrat, 5);

console.log("Hasil = " + hasil);
