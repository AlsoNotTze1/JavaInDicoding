function factorial(n) {
  if (n === 0 || n === 1) {
    return 1; // basis rekursi
  }
  return n * factorial(n - 1); // langkah rekursif
}

// Jangan hapus kode di bawah ini!
export default factorial;
