let angka = 1000; // Angka yang ingin diformat

// Gunakan Intl.NumberFormat untuk format regional (Indonesia: 'id-ID')
const formatter = new Intl.NumberFormat('id-ID', {
    style: 'currency', // Menentukan bahwa ini adalah format mata uang
    currency: 'IDR',    // Menggunakan kode mata uang Rupiah Indonesia
    minimumFractionDigits: 2 // Memastikan ada ,00 di belakang
});

let hasilFormat = formatter.format(angka);

console.log(`${angka} -> ${hasilFormat}`);
// Output (kurang lebih): 1000 -> Rp1.000,00