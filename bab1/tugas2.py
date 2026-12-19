# Menghitung Total Biaya Pupuk Kebun Jagung

Y = float(input("Masukkan luas kebun jagung (hektar): "))

# Menghitung jumlah pupuk
pupuk_kandang = 1500 * Y
pupuk_urea = 200 * Y
pupuk_tsp = 80 * Y
pupuk_kcl = 50 * Y

# Menghitung biaya pupuk
biaya_kandang = pupuk_kandang * 2000
biaya_urea = pupuk_urea * 9500
biaya_tsp = pupuk_tsp * 13000
biaya_kcl = pupuk_kcl * 14500

# Menghitung total biaya
total_biaya = biaya_kandang + biaya_urea + biaya_tsp + biaya_kcl

# Menampilkan hasil
print("\n=== HASIL PERHITUNGAN PUPUK ===")
print("Pupuk kandang:", pupuk_kandang, "kg")
print("Pupuk Urea:", pupuk_urea, "kg")
print("Pupuk TSP:", pupuk_tsp, "kg")
print("Pupuk KCL:", pupuk_kcl, "kg")

print("\n=== TOTAL BIAYA ===")
print("Biaya pupuk kandang: Rp", biaya_kandang)
print("Biaya pupuk Urea: Rp", biaya_urea)
print("Biaya pupuk TSP: Rp", biaya_tsp)
print("Biaya pupuk KCL: Rp", biaya_kcl)
print("Total biaya pupuk: Rp", total_biaya)