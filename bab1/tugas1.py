# Menghitung Total Waktu Penyelesaian Tugas

waktu_standar = int(input("Masukkan waktu standar per soal (detik): "))
jumlah_sulit = int(input("Masukkan jumlah soal sulit: "))
jumlah_mudah = int(input("Masukkan jumlah soal mudah: "))

waktu_sulit = jumlah_sulit * 30
waktu_mudah = jumlah_mudah * 10

total_waktu = (waktu_standar * (jumlah_sulit + jumlah_mudah)) + waktu_sulit + waktu_mudah

print("Total waktu pengerjaan:", total_waktu, "detik")