
# Program Menghitung Nilai Rata-Rata

N = int(input("Masukkan jumlah bilangan: "))

total = 0

for i in range(1, N + 1):
    bilangan = float(input("Masukkan bilangan ke-" + str(i) + ": "))
    total = total + bilangan

rata_rata = total / N

print("Jumlah seluruh bilangan:", total)
print("Nilai rata-rata:", rata_rata)
