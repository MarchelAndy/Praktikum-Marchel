
# Program Menghitung Faktorial

n = int(input("Masukkan bilangan n = "))

faktorial = 1

for i in range(1, n + 1):
    faktorial = faktorial * i

print("Hasil dari", n, "faktorial adalah", faktorial)
