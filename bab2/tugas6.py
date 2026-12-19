
# Program Rotasi Array ke Kanan

array = [1, 2, 3, 4, 5, 6, 7]

k = int(input("Masukkan jumlah rotasi (k): "))

n = len(array)

# Menghitung rotasi
k = k % n

# Melakukan rotasi ke kanan
array_baru = array[-k:] + array[:-k] if k != 0 else array

print("Array awal:", array)
print("Hasil rotasi:", array_baru)
