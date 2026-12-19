
function operasi(a, b) {
    let penjumlahan = a + b;
    let pengurangan = a - b;
    let perkalian = a * b;

    return {
        penjumlahan: penjumlahan,
        pengurangan: pengurangan,
        perkalian: perkalian
    };
}

// Memanggil fungsi
let hasil = operasi(10, 5);

console.log("Penjumlahan = " + hasil.penjumlahan);
console.log("Pengurangan = " + hasil.pengurangan);
console.log("Perkalian = " + hasil.perkalian);
