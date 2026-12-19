
# Program Menampilkan Deret Bilangan Genap
# Kecuali Kelipatan 4

jumlah = 0

for i in range(10, 101, 2):
    if i % 4 != 0:
        print(i, end=" ")
        jumlah = jumlah + 1

print()
print("Jumlah bilangan genap dari 10 sampai 100 yang bukan kelipatan 4 adalah", jumlah)
