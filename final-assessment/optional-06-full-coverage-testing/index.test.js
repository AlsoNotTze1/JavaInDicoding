import test from 'node:test';
import assert from 'node:assert';
import sum from './index.js';

// ✅ Kasus 1: Kedua nilai valid (positif)
test('sum mengembalikan hasil penjumlahan yang benar jika dua angka valid', () => {
  assert.strictEqual(sum(2, 3), 5);
  assert.strictEqual(sum(0, 10), 10);
});

// ✅ Kasus 2: Salah satu atau kedua nilai bukan number
test('sum mengembalikan 0 jika salah satu parameter bukan number', () => {
  assert.strictEqual(sum('2', 3), 0);
  assert.strictEqual(sum(2, '3'), 0);
  assert.strictEqual(sum('a', 'b'), 0);
  assert.strictEqual(sum(null, 2), 0);
  assert.strictEqual(sum(undefined, 2), 0);
});

// ✅ Kasus 3: Salah satu atau kedua nilai negatif
test('sum mengembalikan 0 jika salah satu parameter negatif', () => {
  assert.strictEqual(sum(-1, 5), 0);
  assert.strictEqual(sum(5, -1), 0);
  assert.strictEqual(sum(-5, -5), 0);
});
