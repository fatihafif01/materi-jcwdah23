let kalimat = "hello world"; // String asli

// 1. Pecah kalimat menjadi array kata berdasarkan spasi
let arrayKata = kalimat.split(' '); // Menjadi ["hello", "world"]

// 2. Proses setiap kata dalam array
let hasilKapitalisasi = arrayKata.map(kata => {
    // Ambil huruf pertama (indeks 0) dan ubah menjadi huruf besar (.toUpperCase())
    let hurufPertama = kata.charAt(0).toUpperCase(); 
    
    // Ambil sisa kata (dari indeks 1 hingga akhir)
    let sisaKata = kata.slice(1);
    
    // Gabungkan huruf pertama yang sudah kapital dengan sisa kata
    return hurufPertama + sisaKata;
});

// 3. Gabungkan kembali array kata menjadi sebuah string, dipisahkan oleh spasi
let hasilAkhir = hasilKapitalisasi.join(' ');

console.log(`"${kalimat}" -> "${hasilAkhir}"`);
// Output: "hello world" -> "Hello World"