# Program Menentukan Jumlah Hari dalam Bulan

tahun = int(input("Masukkan tahun: "))
bulan = int(input("Masukkan bulan: "))

nama_bulan = [
    "", "Januari", "Februari", "Maret", "April",
    "Mei", "Juni", "Juli", "Agustus",
    "September", "Oktober", "November", "Desember"
]

if bulan < 1 or bulan > 12:
    print("Nomor bulan tidak valid!")

elif bulan == 2:
    if tahun % 400 == 0:
        jumlah_hari = 29
    elif tahun % 100 == 0:
        jumlah_hari = 28
    elif tahun % 4 == 0:
        jumlah_hari = 29
    else:
        jumlah_hari = 28

    print("Jumlah hari di bulan", nama_bulan[bulan],
          "tahun", tahun, "adalah", jumlah_hari)

elif bulan in [4, 6, 9, 11]:
    jumlah_hari = 30
    print("Jumlah hari di bulan", nama_bulan[bulan],
          "tahun", tahun, "adalah", jumlah_hari)

else:
    jumlah_hari = 31
    print("Jumlah hari di bulan", nama_bulan[bulan],
          "tahun", tahun, "adalah", jumlah_hari)