let stringAsli = "Hello world";
let stringCari = "ell";
let stringGanti = ""; // Ganti dengan string kosong (artinya dihapus)

// Fungsi .replace() di JavaScript secara default hanya mengganti kemunculan PERTAMA.
// StringGanti adalah string kosong ("") karena kita ingin menghapusnya
let hasil = stringAsli.replace(stringCari, stringGanti);

console.log(`string = "${stringAsli}", search string = "${stringCari}" -> "${hasil}"`);
// Output: string = "Hello world", search string = "ell" -> "Ho world"