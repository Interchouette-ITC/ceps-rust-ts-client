#!/usr/bin/env node
// After wasm-pack, keep overlapping browser init calls tied to the same module input.

import fs from 'node:fs';

const file = process.argv[2];
if (!file) {
  console.error('usage: patch-web-init.mjs <ceps_client_wasm.js>');
  process.exit(1);
}

const src = fs.readFileSync(file, 'utf8');
if (src.includes('__wbg_init_input_key')) {
  process.exit(0);
}

const from = `let __wbg_init_promise;
async function __wbg_init(module_or_path) {
    if (wasm !== undefined) return wasm;
    if (__wbg_init_promise === undefined) {
        __wbg_init_promise = __wbg_init_once(module_or_path);
        __wbg_init_promise.catch(() => { __wbg_init_promise = undefined; });
    }
    return __wbg_init_promise;
}`;

const to = `function __wbg_init_input_key(module_or_path) {
    if (module_or_path !== undefined) {
        if (Object.getPrototypeOf(module_or_path) === Object.prototype) {
            ({module_or_path} = module_or_path)
        }
    }
    if (module_or_path === undefined) {
        return 'url:' + new URL('ceps_client_wasm_bg.wasm', import.meta.url).href;
    }
    if (typeof module_or_path === 'string') {
        return 'url:' + new URL(module_or_path, import.meta.url).href;
    }
    if (typeof URL === 'function' && module_or_path instanceof URL) {
        return 'url:' + module_or_path.href;
    }
    if (typeof Request === 'function' && module_or_path instanceof Request) {
        return 'url:' + module_or_path.url;
    }
    return module_or_path;
}

let __wbg_init_promise;
let __wbg_init_pending_key;
async function __wbg_init(module_or_path) {
    if (wasm !== undefined) return wasm;
    const key = __wbg_init_input_key(module_or_path);
    if (__wbg_init_promise !== undefined) {
        if (key !== __wbg_init_pending_key) {
            throw new Error('WASM initialization already in progress with a different module');
        }
        return __wbg_init_promise;
    }
    __wbg_init_pending_key = key;
    __wbg_init_promise = __wbg_init_once(module_or_path);
    __wbg_init_promise.catch(() => {
        __wbg_init_promise = undefined;
        __wbg_init_pending_key = undefined;
    });
    return __wbg_init_promise;
}`;

if (!src.includes(from)) {
  console.error(`patch-web-init: expected wasm-bindgen init block not found in ${file}`);
  process.exit(1);
}

fs.writeFileSync(file, src.replace(from, to));
