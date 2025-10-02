function cekPalindrom(kata) {
    // 1. Ubah string menjadi huruf kecil agar tidak sensitif kasus (misal: "Madam" vs "madam")
    let kataAsli = kata.toLowerCase();
    
    // 2. Balik string tersebut:
    //    a. .split('') -> Ubah string menjadi array karakter (['m', 'a', 'd', 'a', 'm'])
    //    b. .reverse() -> Balik urutan array (['m', 'a', 'd', 'a', 'm'])
    //    c. .join('')  -> Gabungkan kembali array menjadi string ("madam")
    let kataTerbalik = kataAsli.split('').reverse().join('');

    // 3. Bandingkan kata asli (setelah diubah huruf kecil) dengan kata terbalik
    if (kataAsli === kataTerbalik) {
        return `'${kata}' adalah palindrom.`;
    } else {
        return `'${kata}' BUKAN palindrom.`;
    }
}

// Contoh penggunaan:
console.log(cekPalindrom('madam')); // Output: 'madam' adalah palindrom.
console.log(cekPalindrom('hello')); // Output: 'hello' BUKAN palindrom.