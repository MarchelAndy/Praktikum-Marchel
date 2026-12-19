
# PROGRAM MENGHITUNG PEMBAYARAN RUMAH

print("================================")
print("     PROGRAM PEMBELIAN RUMAH")
print("================================")
print("1. Tipe 36")
print("2. Tipe 45")

tipe = int(input("Pilih tipe rumah (1/2): "))

# Menentukan harga rumah dan biaya administrasi
if tipe == 1:
    harga = 250000000
    admin = harga * 2 / 100
    nama_tipe = "Tipe 36"

elif tipe == 2:
    harga = 300000000
    admin = harga * 2.5 / 100
    nama_tipe = "Tipe 45"

else:
    print("Pilihan tipe rumah tidak valid!")
    exit()

print("\nJenis Pembayaran")
print("1. Tunai")
print("2. Kredit")

pembayaran = int(input("Pilih pembayaran (1/2): "))

print("\nTipe rumah:", nama_tipe)
print("Harga pokok rumah: Rp", format(harga, ","))
print("Uang administrasi: Rp", format(admin, ","))

# Pembayaran tunai
if pembayaran == 1:
    total = harga + admin

    print("\n===== PEMBAYARAN TUNAI =====")
    print("Harga rumah       : Rp", format(harga, ","))
    print("Biaya administrasi: Rp", format(admin, ","))
    print("Total pembayaran  : Rp", format(total, ","))

# Pembayaran kredit
elif pembayaran == 2:
    uang_muka = int(input("Masukkan uang muka (Rp): "))
    tahun = int(input("Masukkan jangka cicilan (tahun): "))

    if uang_muka < 0 or uang_muka >= harga or tahun <= 0:
        print("Input uang muka atau jangka cicilan tidak valid!")

    else:
        hutang = harga - uang_muka
        bulan = tahun * 12

        cicilan = hutang / bulan
        bunga = hutang * 1 / 100
        tagihan = cicilan + bunga

        total = uang_muka + admin + (tagihan * bulan)

        print("\n===== DETAIL PEMBAYARAN KREDIT =====")
        print("Harga rumah          : Rp", format(harga, ","))
        print("Uang muka            : Rp", format(uang_muka, ","))
        print("Hutang pokok         : Rp", format(hutang, ","))
        print("Jangka cicilan       :", tahun, "tahun")
        print("Jumlah bulan         :", bulan, "bulan")
        print("Uang administrasi    : Rp", format(admin, ","))
        print("Cicilan per bulan    : Rp", format(cicilan, ",.0f"))
        print("Bunga per bulan      : Rp", format(bunga, ",.0f"))
        print("Tagihan per bulan    : Rp", format(tagihan, ",.0f"))
        print("Total pembayaran     : Rp", format(total, ",.0f"))

else:
    print("Jenis pembayaran tidak valid!")
