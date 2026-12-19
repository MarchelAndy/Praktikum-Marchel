
function info_mahasiswa(data) {
    for (let key in data) {
        console.log(key + " = " + data[key]);
    }
}

// Memanggil fungsi
info_mahasiswa({
    nama: "Marchel",
    nim: 26053004,
    prodi: "Informatika"
});
