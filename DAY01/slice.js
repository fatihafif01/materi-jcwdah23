let texty = "JavaScript";
let hasil = texty.slice(0, 4);  // ambil dari index 0 sampai sebelum index 4
console.log(hasil); // Output: "Java"

let buah = ["Apel", "Mangga", "Jeruk", "Pisang", "Anggur"];

let hasil1 = buah.slice(1, 3);  // ambil index 1 sampai sebelum index 3
console.log(hasil1); // Output: ["Mangga", "Jeruk"]

let hasil2 = buah.slice(2); // ambil dari index 2 sampai akhir
console.log(hasil2); // Output: ["Jeruk", "Pisang", "Anggur"]

let text = "JavaScript";

console.log(text.slice(-6));     
// Output: "Script"
// mulai hitung 6 huruf dari belakang

console.log(text.slice(-6, -3)); 
// Output: "Scr"
// ambil dari index ke-6 dari belakang sampai index ke-3 dari belakang
