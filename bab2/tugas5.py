
# Program Mencari Pasangan Elemen dengan Jumlah Tertentu

array = [1, 4, 6, 3, 2, 5, 8]

x = int(input("Masukkan angka target (x): "))

print("Array:", array)
print("Pasangan angka yang jumlahnya", x, "adalah:")

jumlah_pasangan = 0

for i in range(len(array)):
    for j in range(i + 1, len(array)):
        if array[i] + array[j] == x:
            print("(", array[i], ",", array[j], ")")
            jumlah_pasangan += 1

if jumlah_pasangan == 0:
    print("Tidak ada pasangan yang ditemukan.")
