import { describe, test, expect } from 'vitest';
import init from '../../ceps-client-wasm/pkg/ceps_client_wasm.js';

describe('browser WASM init', () => {
  test('overlapping init with a different module is rejected', async () => {
    let release;
    const firstInput = new Promise((resolve) => {
      release = resolve;
    });
    const first = init(firstInput);
    await expect(init(new Promise(() => {}))).rejects.toThrow(
      /already in progress with a different module/,
    );
    release(new Uint8Array([0, 97, 115, 109]));
    await first.catch(() => {});
  });
});
