/* @ts-self-types="./ceps_client_wasm.d.ts" */

/**
 * WASM wrapper for [`CEP18Client`].
 */
export class CEP18Client {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        CEP18ClientFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_cep18client_free(ptr, 0);
    }
    /**
     * SSE URL when set.
     * @returns {string | undefined}
     */
    SSEUrl() {
        const ret = wasm.cep18client_SSEUrl(this.__wbg_ptr);
        let v1;
        if (ret[0] !== 0) {
            v1 = getStringFromWasm0(ret[0], ret[1]);
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v1;
    }
    /**
     * Balance of `account` (`account-hash-…` or prefixed).
     * @param {string} account
     * @returns {Promise<string>}
     */
    balanceOf(account) {
        const ptr0 = passStringToWasm0(account, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.cep18client_balanceOf(this.__wbg_ptr, ptr0, len0);
        return ret;
    }
    /**
     * Chain name.
     * @returns {string}
     */
    chainName() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.cep18client_chainName(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * Collect SSE processed frames and decode CES for the bound contract.
     * @param {string[]} event_names
     * @param {number | null} [max_transactions]
     * @param {bigint | null} [timeout_ms]
     * @returns {Promise<string>}
     */
    collectCESEvents(event_names, max_transactions, timeout_ms) {
        const val2 = +(isLikeNone(max_transactions) ? Number.MAX_SAFE_INTEGER : (max_transactions) >>> 0);
        const val3 = BigInt.asIntN(64, (isLikeNone(timeout_ms) ? BigInt(0) : timeout_ms));
        const ptr0 = passArrayJsValueToWasm0(event_names, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.cep18client_collectCESEvents(this.__wbg_ptr, ptr0, len0, val2, !isLikeNone(timeout_ms), val3);
        return ret;
    }
    /**
     * Install with required fields (+ optional CES events when `events_mode` is set).
     * @param {string} name
     * @param {string} symbol
     * @param {number} decimals
     * @param {string} total_supply
     * @param {number | null | undefined} events_mode
     * @param {Uint8Array} wasm2
     * @param {string | null | undefined} secret_key_pem
     * @param {string} payment_amount
     * @param {boolean | null} [wait]
     * @param {boolean | null} [make_only]
     * @param {string | null} [initiator_addr]
     * @returns {Promise<string>}
     */
    install(name, symbol, decimals, total_supply, events_mode, wasm2, secret_key_pem, payment_amount, wait, make_only, initiator_addr) {
        const val7 = +decimals;
        const val8 = +(isLikeNone(events_mode) ? 0xFFFFFF : events_mode);
        let ptr0, len0, ptr1, len1, ptr2, len2, ptr3, len3, ptr4, len4, ptr5, len5;
        try {
            ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passStringToWasm0(symbol, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len1 = WASM_VECTOR_LEN;
            ptr2 = passStringToWasm0(total_supply, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len2 = WASM_VECTOR_LEN;
            ptr3 = isLikeNone(secret_key_pem) ? 0 : passStringToWasm0(secret_key_pem, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len3 = WASM_VECTOR_LEN;
            ptr4 = passStringToWasm0(payment_amount, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len4 = WASM_VECTOR_LEN;
            ptr5 = isLikeNone(initiator_addr) ? 0 : passStringToWasm0(initiator_addr, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len5 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr5) { wasm.__wbindgen_free(ptr5, len5 * 1, 1); }
            if (ptr4) { wasm.__wbindgen_free(ptr4, len4 * 1, 1); }
            if (ptr3) { wasm.__wbindgen_free(ptr3, len3 * 1, 1); }
            if (ptr2) { wasm.__wbindgen_free(ptr2, len2 * 1, 1); }
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
            throw e;
        }
        const ret = wasm.cep18client_install(this.__wbg_ptr, ptr0, len0, ptr1, len1, val7, ptr2, len2, val8, wasm2, ptr3, len3, ptr4, len4, isLikeNone(wait) ? 0xFFFFFF : wait ? 1 : 0, isLikeNone(make_only) ? 0xFFFFFF : make_only ? 1 : 0, ptr5, len5);
        return ret;
    }
    /**
     * Token name.
     * @returns {Promise<string>}
     */
    name() {
        const ret = wasm.cep18client_name(this.__wbg_ptr);
        return ret;
    }
    /**
     * Create a CEP-18 client.
     * @param {string} rpc_url
     * @param {string | null} [sse_url]
     * @param {string | null} [chain_name]
     * @param {number | null} [verbosity]
     */
    constructor(rpc_url, sse_url, chain_name, verbosity) {
        const val4 = +(isLikeNone(verbosity) ? 0xFFFFFF : verbosity);
        let ptr0, len0, ptr1, len1, ptr2, len2;
        try {
            ptr0 = passStringToWasm0(rpc_url, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = isLikeNone(sse_url) ? 0 : passStringToWasm0(sse_url, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len1 = WASM_VECTOR_LEN;
            ptr2 = isLikeNone(chain_name) ? 0 : passStringToWasm0(chain_name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len2 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr2) { wasm.__wbindgen_free(ptr2, len2 * 1, 1); }
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
            throw e;
        }
        const ret = wasm.cep18client_new(ptr0, len0, ptr1, len1, ptr2, len2, val4);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        this.__wbg_ptr = ret[0];
        CEP18ClientFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * Parse CES events for a transaction against the bound contract.
     * @param {string} transaction_hash
     * @returns {Promise<string>}
     */
    parseCES(transaction_hash) {
        const ptr0 = passStringToWasm0(transaction_hash, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.cep18client_parseCES(this.__wbg_ptr, ptr0, len0);
        return ret;
    }
    /**
     * Put signed Transaction JSON (`CEPClient::put_transaction`).
     * @param {string} transaction_json
     * @param {boolean | null} [wait]
     * @param {bigint | null} [wait_timeout_ms]
     * @returns {Promise<string>}
     */
    putTransaction(transaction_json, wait, wait_timeout_ms) {
        const val2 = BigInt.asIntN(64, (isLikeNone(wait_timeout_ms) ? BigInt(0) : wait_timeout_ms));
        const ptr0 = passStringToWasm0(transaction_json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.cep18client_putTransaction(this.__wbg_ptr, ptr0, len0, isLikeNone(wait) ? 0xFFFFFF : wait ? 1 : 0, !isLikeNone(wait_timeout_ms), val2);
        return ret;
    }
    /**
     * RPC URL.
     * @returns {string}
     */
    rpcUrl() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.cep18client_rpcUrl(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * Security badge name for `account`, or `undefined` when unset.
     * @param {string} account
     * @returns {Promise<string | undefined>}
     */
    securityBadge(account) {
        const ptr0 = passStringToWasm0(account, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.cep18client_securityBadge(this.__wbg_ptr, ptr0, len0);
        return ret;
    }
    /**
     * Bind contract hashes (hex or prefixed).
     * @param {string} contract_hash
     * @param {string | null} [package_hash]
     */
    setContractHash(contract_hash, package_hash) {
        let ptr0, len0, ptr1, len1;
        try {
            ptr0 = passStringToWasm0(contract_hash, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = isLikeNone(package_hash) ? 0 : passStringToWasm0(package_hash, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len1 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
            throw e;
        }
        const ret = wasm.cep18client_setContractHash(this.__wbg_ptr, ptr0, len0, ptr1, len1);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * Token symbol.
     * @returns {Promise<string>}
     */
    symbol() {
        const ret = wasm.cep18client_symbol(this.__wbg_ptr);
        return ret;
    }
    /**
     * Wait for a transaction hash on SSE.
     * @param {string} transaction_hash
     * @param {bigint | null} [timeout_ms]
     * @returns {Promise<string>}
     */
    waitTransaction(transaction_hash, timeout_ms) {
        const val2 = BigInt.asIntN(64, (isLikeNone(timeout_ms) ? BigInt(0) : timeout_ms));
        const ptr0 = passStringToWasm0(transaction_hash, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.cep18client_waitTransaction(this.__wbg_ptr, ptr0, len0, !isLikeNone(timeout_ms), val2);
        return ret;
    }
}
if (Symbol.dispose) CEP18Client.prototype[Symbol.dispose] = CEP18Client.prototype.free;

/**
 * WASM wrapper for [`CEP78Client`].
 */
export class CEP78Client {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        CEP78ClientFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_cep78client_free(ptr, 0);
    }
    /**
     * SSE URL when set.
     * @returns {string | undefined}
     */
    SSEUrl() {
        const ret = wasm.cep78client_SSEUrl(this.__wbg_ptr);
        let v1;
        if (ret[0] !== 0) {
            v1 = getStringFromWasm0(ret[0], ret[1]);
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v1;
    }
    /**
     * Balance of owner.
     * @param {string} owner
     * @returns {Promise<string>}
     */
    balanceOf(owner) {
        const ptr0 = passStringToWasm0(owner, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.cep78client_balanceOf(this.__wbg_ptr, ptr0, len0);
        return ret;
    }
    /**
     * Collect SSE processed frames and decode CES for the bound contract.
     * @param {string[]} event_names
     * @param {number | null} [max_transactions]
     * @param {bigint | null} [timeout_ms]
     * @returns {Promise<string>}
     */
    collectCESEvents(event_names, max_transactions, timeout_ms) {
        const val2 = +(isLikeNone(max_transactions) ? Number.MAX_SAFE_INTEGER : (max_transactions) >>> 0);
        const val3 = BigInt.asIntN(64, (isLikeNone(timeout_ms) ? BigInt(0) : timeout_ms));
        const ptr0 = passArrayJsValueToWasm0(event_names, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.cep78client_collectCESEvents(this.__wbg_ptr, ptr0, len0, val2, !isLikeNone(timeout_ms), val3);
        return ret;
    }
    /**
     * Collection name.
     * @returns {Promise<string>}
     */
    collectionName() {
        const ret = wasm.cep78client_collectionName(this.__wbg_ptr);
        return ret;
    }
    /**
     * Install with defaults (Transferable / Raw / Ordinal) and optional events mode.
     * @param {string} collection_name
     * @param {string} collection_symbol
     * @param {bigint} total_token_supply
     * @param {number | null | undefined} events_mode
     * @param {Uint8Array} wasm2
     * @param {string | null | undefined} secret_key_pem
     * @param {string} payment_amount
     * @param {boolean | null} [wait]
     * @param {boolean | null} [make_only]
     * @param {string | null} [initiator_addr]
     * @returns {Promise<string>}
     */
    install(collection_name, collection_symbol, total_token_supply, events_mode, wasm2, secret_key_pem, payment_amount, wait, make_only, initiator_addr) {
        const val6 = BigInt.asIntN(64, total_token_supply);
        const val7 = +(isLikeNone(events_mode) ? 0xFFFFFF : events_mode);
        let ptr0, len0, ptr1, len1, ptr2, len2, ptr3, len3, ptr4, len4;
        try {
            ptr0 = passStringToWasm0(collection_name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passStringToWasm0(collection_symbol, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len1 = WASM_VECTOR_LEN;
            ptr2 = isLikeNone(secret_key_pem) ? 0 : passStringToWasm0(secret_key_pem, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len2 = WASM_VECTOR_LEN;
            ptr3 = passStringToWasm0(payment_amount, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len3 = WASM_VECTOR_LEN;
            ptr4 = isLikeNone(initiator_addr) ? 0 : passStringToWasm0(initiator_addr, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len4 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr4) { wasm.__wbindgen_free(ptr4, len4 * 1, 1); }
            if (ptr3) { wasm.__wbindgen_free(ptr3, len3 * 1, 1); }
            if (ptr2) { wasm.__wbindgen_free(ptr2, len2 * 1, 1); }
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
            throw e;
        }
        const ret = wasm.cep78client_install(this.__wbg_ptr, ptr0, len0, ptr1, len1, val6, val7, wasm2, ptr2, len2, ptr3, len3, isLikeNone(wait) ? 0xFFFFFF : wait ? 1 : 0, isLikeNone(make_only) ? 0xFFFFFF : make_only ? 1 : 0, ptr4, len4);
        return ret;
    }
    /**
     * Create a CEP-78 client.
     * @param {string} rpc_url
     * @param {string | null} [sse_url]
     * @param {string | null} [chain_name]
     * @param {number | null} [verbosity]
     */
    constructor(rpc_url, sse_url, chain_name, verbosity) {
        const val4 = +(isLikeNone(verbosity) ? 0xFFFFFF : verbosity);
        let ptr0, len0, ptr1, len1, ptr2, len2;
        try {
            ptr0 = passStringToWasm0(rpc_url, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = isLikeNone(sse_url) ? 0 : passStringToWasm0(sse_url, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len1 = WASM_VECTOR_LEN;
            ptr2 = isLikeNone(chain_name) ? 0 : passStringToWasm0(chain_name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len2 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr2) { wasm.__wbindgen_free(ptr2, len2 * 1, 1); }
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
            throw e;
        }
        const ret = wasm.cep78client_new(ptr0, len0, ptr1, len1, ptr2, len2, val4);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        this.__wbg_ptr = ret[0];
        CEP78ClientFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * Ownership mode (`u8`).
     * @returns {Promise<number>}
     */
    ownershipMode() {
        const ret = wasm.cep78client_ownershipMode(this.__wbg_ptr);
        return ret;
    }
    /**
     * Parse CES events for a transaction against the bound contract.
     * @param {string} transaction_hash
     * @returns {Promise<string>}
     */
    parseCES(transaction_hash) {
        const ptr0 = passStringToWasm0(transaction_hash, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.cep78client_parseCES(this.__wbg_ptr, ptr0, len0);
        return ret;
    }
    /**
     * Put signed Transaction JSON (`CEPClient::put_transaction`).
     * @param {string} transaction_json
     * @param {boolean | null} [wait]
     * @param {bigint | null} [wait_timeout_ms]
     * @returns {Promise<string>}
     */
    putTransaction(transaction_json, wait, wait_timeout_ms) {
        const val2 = BigInt.asIntN(64, (isLikeNone(wait_timeout_ms) ? BigInt(0) : wait_timeout_ms));
        const ptr0 = passStringToWasm0(transaction_json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.cep78client_putTransaction(this.__wbg_ptr, ptr0, len0, isLikeNone(wait) ? 0xFFFFFF : wait ? 1 : 0, !isLikeNone(wait_timeout_ms), val2);
        return ret;
    }
    /**
     * RPC URL.
     * @returns {string}
     */
    rpcUrl() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.cep78client_rpcUrl(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * Bind contract hashes.
     * @param {string} contract_hash
     * @param {string | null} [package_hash]
     */
    setContractHash(contract_hash, package_hash) {
        let ptr0, len0, ptr1, len1;
        try {
            ptr0 = passStringToWasm0(contract_hash, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = isLikeNone(package_hash) ? 0 : passStringToWasm0(package_hash, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len1 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
            throw e;
        }
        const ret = wasm.cep78client_setContractHash(this.__wbg_ptr, ptr0, len0, ptr1, len1);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * Wait for a transaction hash on SSE.
     * @param {string} transaction_hash
     * @param {bigint | null} [timeout_ms]
     * @returns {Promise<string>}
     */
    waitTransaction(transaction_hash, timeout_ms) {
        const val2 = BigInt.asIntN(64, (isLikeNone(timeout_ms) ? BigInt(0) : timeout_ms));
        const ptr0 = passStringToWasm0(transaction_hash, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.cep78client_waitTransaction(this.__wbg_ptr, ptr0, len0, !isLikeNone(timeout_ms), val2);
        return ret;
    }
}
if (Symbol.dispose) CEP78Client.prototype[Symbol.dispose] = CEP78Client.prototype.free;

/**
 * WASM wrapper for [`CEP85Client`].
 */
export class CEP85Client {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        CEP85ClientFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_cep85client_free(ptr, 0);
    }
    /**
     * SSE URL when set.
     * @returns {string | undefined}
     */
    SSEUrl() {
        const ret = wasm.cep85client_SSEUrl(this.__wbg_ptr);
        let v1;
        if (ret[0] !== 0) {
            v1 = getStringFromWasm0(ret[0], ret[1]);
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v1;
    }
    /**
     * Batch balances as JSON string array.
     * @param {string[]} accounts
     * @param {string[]} ids
     * @returns {Promise<string>}
     */
    balanceOfBatch(accounts, ids) {
        let ptr0, len0, ptr1, len1;
        try {
            ptr0 = passArrayJsValueToWasm0(accounts, wasm.__wbindgen_malloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passArrayJsValueToWasm0(ids, wasm.__wbindgen_malloc);
            len1 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr1) { wasm.__externref_drop_slice(ptr1, len1); wasm.__wbindgen_free(ptr1, len1 * 4, 4); }
            if (ptr0) { wasm.__externref_drop_slice(ptr0, len0); wasm.__wbindgen_free(ptr0, len0 * 4, 4); }
            throw e;
        }
        const ret = wasm.cep85client_balanceOfBatch(this.__wbg_ptr, ptr0, len0, ptr1, len1);
        return ret;
    }
    /**
     * Balance for account + token id.
     * @param {string} account
     * @param {string} id
     * @returns {Promise<string>}
     */
    balanceOf(account, id) {
        let ptr0, len0, ptr1, len1;
        try {
            ptr0 = passStringToWasm0(account, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passStringToWasm0(id, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len1 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
            throw e;
        }
        const ret = wasm.cep85client_balanceOf(this.__wbg_ptr, ptr0, len0, ptr1, len1);
        return ret;
    }
    /**
     * Collect SSE processed frames and decode CES for the bound contract.
     * @param {string[]} event_names
     * @param {number | null} [max_transactions]
     * @param {bigint | null} [timeout_ms]
     * @returns {Promise<string>}
     */
    collectCESEvents(event_names, max_transactions, timeout_ms) {
        const val2 = +(isLikeNone(max_transactions) ? Number.MAX_SAFE_INTEGER : (max_transactions) >>> 0);
        const val3 = BigInt.asIntN(64, (isLikeNone(timeout_ms) ? BigInt(0) : timeout_ms));
        const ptr0 = passArrayJsValueToWasm0(event_names, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.cep85client_collectCESEvents(this.__wbg_ptr, ptr0, len0, val2, !isLikeNone(timeout_ms), val3);
        return ret;
    }
    /**
     * Collection name.
     * @returns {Promise<string>}
     */
    collectionName() {
        const ret = wasm.cep85client_collectionName(this.__wbg_ptr);
        return ret;
    }
    /**
     * Whether burn is enabled.
     * @returns {Promise<boolean>}
     */
    enableBurn() {
        const ret = wasm.cep85client_enableBurn(this.__wbg_ptr);
        return ret;
    }
    /**
     * Events mode as `u8`.
     * @returns {Promise<number>}
     */
    eventsMode() {
        const ret = wasm.cep85client_eventsMode(this.__wbg_ptr);
        return ret;
    }
    /**
     * Install from a JSON object (`name`, `uri`, `payment_amount`, optional events/burn/filter
     * and tx fields) plus contract WASM bytes.
     * @param {any} args
     * @param {Uint8Array} wasm2
     * @returns {Promise<string>}
     */
    install(args, wasm2) {
        const ret = wasm.cep85client_install(this.__wbg_ptr, args, wasm2);
        return ret;
    }
    /**
     * Create a CEP-85 client.
     * @param {string} rpc_url
     * @param {string | null} [sse_url]
     * @param {string | null} [chain_name]
     * @param {number | null} [verbosity]
     */
    constructor(rpc_url, sse_url, chain_name, verbosity) {
        const val4 = +(isLikeNone(verbosity) ? 0xFFFFFF : verbosity);
        let ptr0, len0, ptr1, len1, ptr2, len2;
        try {
            ptr0 = passStringToWasm0(rpc_url, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = isLikeNone(sse_url) ? 0 : passStringToWasm0(sse_url, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len1 = WASM_VECTOR_LEN;
            ptr2 = isLikeNone(chain_name) ? 0 : passStringToWasm0(chain_name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len2 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr2) { wasm.__wbindgen_free(ptr2, len2 * 1, 1); }
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
            throw e;
        }
        const ret = wasm.cep85client_new(ptr0, len0, ptr1, len1, ptr2, len2, val4);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        this.__wbg_ptr = ret[0];
        CEP85ClientFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * Number of minted token ids.
     * @returns {Promise<bigint>}
     */
    numberOfMintedTokens() {
        const ret = wasm.cep85client_numberOfMintedTokens(this.__wbg_ptr);
        return ret;
    }
    /**
     * Parse CES events for a transaction against the bound contract.
     * @param {string} transaction_hash
     * @returns {Promise<string>}
     */
    parseCES(transaction_hash) {
        const ptr0 = passStringToWasm0(transaction_hash, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.cep85client_parseCES(this.__wbg_ptr, ptr0, len0);
        return ret;
    }
    /**
     * Put signed Transaction JSON (`CEPClient::put_transaction`).
     * @param {string} transaction_json
     * @param {boolean | null} [wait]
     * @param {bigint | null} [wait_timeout_ms]
     * @returns {Promise<string>}
     */
    putTransaction(transaction_json, wait, wait_timeout_ms) {
        const val2 = BigInt.asIntN(64, (isLikeNone(wait_timeout_ms) ? BigInt(0) : wait_timeout_ms));
        const ptr0 = passStringToWasm0(transaction_json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.cep85client_putTransaction(this.__wbg_ptr, ptr0, len0, isLikeNone(wait) ? 0xFFFFFF : wait ? 1 : 0, !isLikeNone(wait_timeout_ms), val2);
        return ret;
    }
    /**
     * RPC URL.
     * @returns {string}
     */
    rpcUrl() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.cep85client_rpcUrl(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * Security badge name for `entity`, or `undefined` when unset.
     * @param {string} entity
     * @returns {Promise<string | undefined>}
     */
    securityBadge(entity) {
        const ptr0 = passStringToWasm0(entity, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.cep85client_securityBadge(this.__wbg_ptr, ptr0, len0);
        return ret;
    }
    /**
     * Bind contract hashes.
     * @param {string} contract_hash
     * @param {string | null} [package_hash]
     */
    setContractHash(contract_hash, package_hash) {
        let ptr0, len0, ptr1, len1;
        try {
            ptr0 = passStringToWasm0(contract_hash, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = isLikeNone(package_hash) ? 0 : passStringToWasm0(package_hash, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len1 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
            throw e;
        }
        const ret = wasm.cep85client_setContractHash(this.__wbg_ptr, ptr0, len0, ptr1, len1);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * Batch circulating supplies as JSON string array.
     * @param {string[]} ids
     * @returns {Promise<string>}
     */
    supplyOfBatch(ids) {
        const ptr0 = passArrayJsValueToWasm0(ids, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.cep85client_supplyOfBatch(this.__wbg_ptr, ptr0, len0);
        return ret;
    }
    /**
     * Remaining fungible mintable amount, or `undefined` when cap unset/zero.
     * @param {string} id
     * @returns {Promise<string | undefined>}
     */
    totalFungibleSupply(id) {
        const ptr0 = passStringToWasm0(id, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.cep85client_totalFungibleSupply(this.__wbg_ptr, ptr0, len0);
        return ret;
    }
    /**
     * Batch total supply caps as JSON string array.
     * @param {string[]} ids
     * @returns {Promise<string>}
     */
    totalSupplyOfBatch(ids) {
        const ptr0 = passArrayJsValueToWasm0(ids, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.cep85client_totalSupplyOfBatch(this.__wbg_ptr, ptr0, len0);
        return ret;
    }
    /**
     * Transfer-filter contract key when set.
     * @returns {Promise<string | undefined>}
     */
    transferFilterContract() {
        const ret = wasm.cep85client_transferFilterContract(this.__wbg_ptr);
        return ret;
    }
    /**
     * Transfer-filter method when set.
     * @returns {Promise<string | undefined>}
     */
    transferFilterMethod() {
        const ret = wasm.cep85client_transferFilterMethod(this.__wbg_ptr);
        return ret;
    }
    /**
     * Wait for a transaction hash on SSE.
     * @param {string} transaction_hash
     * @param {bigint | null} [timeout_ms]
     * @returns {Promise<string>}
     */
    waitTransaction(transaction_hash, timeout_ms) {
        const val2 = BigInt.asIntN(64, (isLikeNone(timeout_ms) ? BigInt(0) : timeout_ms));
        const ptr0 = passStringToWasm0(transaction_hash, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.cep85client_waitTransaction(this.__wbg_ptr, ptr0, len0, !isLikeNone(timeout_ms), val2);
        return ret;
    }
}
if (Symbol.dispose) CEP85Client.prototype[Symbol.dispose] = CEP85Client.prototype.free;

/**
 * WASM wrapper for [`CEP95Client`].
 */
export class CEP95Client {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        CEP95ClientFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_cep95client_free(ptr, 0);
    }
    /**
     * SSE URL when set.
     * @returns {string | undefined}
     */
    SSEUrl() {
        const ret = wasm.cep95client_SSEUrl(this.__wbg_ptr);
        let v1;
        if (ret[0] !== 0) {
            v1 = getStringFromWasm0(ret[0], ret[1]);
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v1;
    }
    /**
     * Balance of owner.
     * @param {string} owner
     * @returns {Promise<string>}
     */
    balanceOf(owner) {
        const ptr0 = passStringToWasm0(owner, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.cep95client_balanceOf(this.__wbg_ptr, ptr0, len0);
        return ret;
    }
    /**
     * Collect SSE processed frames and decode CES for the bound contract.
     * @param {string[]} event_names
     * @param {number | null} [max_transactions]
     * @param {bigint | null} [timeout_ms]
     * @returns {Promise<string>}
     */
    collectCESEvents(event_names, max_transactions, timeout_ms) {
        const val2 = +(isLikeNone(max_transactions) ? Number.MAX_SAFE_INTEGER : (max_transactions) >>> 0);
        const val3 = BigInt.asIntN(64, (isLikeNone(timeout_ms) ? BigInt(0) : timeout_ms));
        const ptr0 = passArrayJsValueToWasm0(event_names, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.cep95client_collectCESEvents(this.__wbg_ptr, ptr0, len0, val2, !isLikeNone(timeout_ms), val3);
        return ret;
    }
    /**
     * Ownable contract owner.
     * @returns {Promise<string>}
     */
    getOwner() {
        const ret = wasm.cep95client_getOwner(this.__wbg_ptr);
        return ret;
    }
    /**
     * Install Odra OwnedCEP95 (or compatible) with package named-key name.
     * @param {string} name
     * @param {string} symbol
     * @param {string} package_hash_key_name
     * @param {Uint8Array} wasm2
     * @param {string | null | undefined} secret_key_pem
     * @param {string} payment_amount
     * @param {boolean | null} [wait]
     * @param {boolean | null} [make_only]
     * @param {string | null} [initiator_addr]
     * @returns {Promise<string>}
     */
    install(name, symbol, package_hash_key_name, wasm2, secret_key_pem, payment_amount, wait, make_only, initiator_addr) {
        let ptr0, len0, ptr1, len1, ptr2, len2, ptr3, len3, ptr4, len4, ptr5, len5;
        try {
            ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = passStringToWasm0(symbol, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len1 = WASM_VECTOR_LEN;
            ptr2 = passStringToWasm0(package_hash_key_name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len2 = WASM_VECTOR_LEN;
            ptr3 = isLikeNone(secret_key_pem) ? 0 : passStringToWasm0(secret_key_pem, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len3 = WASM_VECTOR_LEN;
            ptr4 = passStringToWasm0(payment_amount, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len4 = WASM_VECTOR_LEN;
            ptr5 = isLikeNone(initiator_addr) ? 0 : passStringToWasm0(initiator_addr, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len5 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr5) { wasm.__wbindgen_free(ptr5, len5 * 1, 1); }
            if (ptr4) { wasm.__wbindgen_free(ptr4, len4 * 1, 1); }
            if (ptr3) { wasm.__wbindgen_free(ptr3, len3 * 1, 1); }
            if (ptr2) { wasm.__wbindgen_free(ptr2, len2 * 1, 1); }
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
            throw e;
        }
        const ret = wasm.cep95client_install(this.__wbg_ptr, ptr0, len0, ptr1, len1, ptr2, len2, wasm2, ptr3, len3, ptr4, len4, isLikeNone(wait) ? 0xFFFFFF : wait ? 1 : 0, isLikeNone(make_only) ? 0xFFFFFF : make_only ? 1 : 0, ptr5, len5);
        return ret;
    }
    /**
     * Collection name.
     * @returns {Promise<string>}
     */
    name() {
        const ret = wasm.cep95client_name(this.__wbg_ptr);
        return ret;
    }
    /**
     * Create a CEP-95 client.
     * @param {string} rpc_url
     * @param {string | null} [sse_url]
     * @param {string | null} [chain_name]
     * @param {number | null} [verbosity]
     */
    constructor(rpc_url, sse_url, chain_name, verbosity) {
        const val4 = +(isLikeNone(verbosity) ? 0xFFFFFF : verbosity);
        let ptr0, len0, ptr1, len1, ptr2, len2;
        try {
            ptr0 = passStringToWasm0(rpc_url, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = isLikeNone(sse_url) ? 0 : passStringToWasm0(sse_url, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len1 = WASM_VECTOR_LEN;
            ptr2 = isLikeNone(chain_name) ? 0 : passStringToWasm0(chain_name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len2 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr2) { wasm.__wbindgen_free(ptr2, len2 * 1, 1); }
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
            throw e;
        }
        const ret = wasm.cep95client_new(ptr0, len0, ptr1, len1, ptr2, len2, val4);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        this.__wbg_ptr = ret[0];
        CEP95ClientFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * Owner of token id.
     * @param {string} token_id
     * @returns {Promise<string>}
     */
    ownerOf(token_id) {
        const ptr0 = passStringToWasm0(token_id, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.cep95client_ownerOf(this.__wbg_ptr, ptr0, len0);
        return ret;
    }
    /**
     * Parse CES events for a transaction against the bound contract.
     * @param {string} transaction_hash
     * @returns {Promise<string>}
     */
    parseCES(transaction_hash) {
        const ptr0 = passStringToWasm0(transaction_hash, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.cep95client_parseCES(this.__wbg_ptr, ptr0, len0);
        return ret;
    }
    /**
     * Put signed Transaction JSON (`CEPClient::put_transaction`).
     * @param {string} transaction_json
     * @param {boolean | null} [wait]
     * @param {bigint | null} [wait_timeout_ms]
     * @returns {Promise<string>}
     */
    putTransaction(transaction_json, wait, wait_timeout_ms) {
        const val2 = BigInt.asIntN(64, (isLikeNone(wait_timeout_ms) ? BigInt(0) : wait_timeout_ms));
        const ptr0 = passStringToWasm0(transaction_json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.cep95client_putTransaction(this.__wbg_ptr, ptr0, len0, isLikeNone(wait) ? 0xFFFFFF : wait ? 1 : 0, !isLikeNone(wait_timeout_ms), val2);
        return ret;
    }
    /**
     * RPC URL.
     * @returns {string}
     */
    rpcUrl() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.cep95client_rpcUrl(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * Bind contract hashes.
     * @param {string} contract_hash
     * @param {string | null} [package_hash]
     */
    setContractHash(contract_hash, package_hash) {
        let ptr0, len0, ptr1, len1;
        try {
            ptr0 = passStringToWasm0(contract_hash, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = isLikeNone(package_hash) ? 0 : passStringToWasm0(package_hash, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len1 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
            throw e;
        }
        const ret = wasm.cep95client_setContractHash(this.__wbg_ptr, ptr0, len0, ptr1, len1);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * Collection symbol.
     * @returns {Promise<string>}
     */
    symbol() {
        const ret = wasm.cep95client_symbol(this.__wbg_ptr);
        return ret;
    }
    /**
     * Transfer Ownable ownership.
     * @param {string} new_owner
     * @param {string | null | undefined} secret_key_pem
     * @param {string} payment_amount
     * @param {boolean | null} [wait]
     * @param {boolean | null} [make_only]
     * @param {string | null} [initiator_addr]
     * @returns {Promise<string>}
     */
    transferOwnership(new_owner, secret_key_pem, payment_amount, wait, make_only, initiator_addr) {
        let ptr0, len0, ptr1, len1, ptr2, len2, ptr3, len3;
        try {
            ptr0 = passStringToWasm0(new_owner, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len0 = WASM_VECTOR_LEN;
            ptr1 = isLikeNone(secret_key_pem) ? 0 : passStringToWasm0(secret_key_pem, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len1 = WASM_VECTOR_LEN;
            ptr2 = passStringToWasm0(payment_amount, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len2 = WASM_VECTOR_LEN;
            ptr3 = isLikeNone(initiator_addr) ? 0 : passStringToWasm0(initiator_addr, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            len3 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr3) { wasm.__wbindgen_free(ptr3, len3 * 1, 1); }
            if (ptr2) { wasm.__wbindgen_free(ptr2, len2 * 1, 1); }
            if (ptr1) { wasm.__wbindgen_free(ptr1, len1 * 1, 1); }
            if (ptr0) { wasm.__wbindgen_free(ptr0, len0 * 1, 1); }
            throw e;
        }
        const ret = wasm.cep95client_transferOwnership(this.__wbg_ptr, ptr0, len0, ptr1, len1, ptr2, len2, isLikeNone(wait) ? 0xFFFFFF : wait ? 1 : 0, isLikeNone(make_only) ? 0xFFFFFF : make_only ? 1 : 0, ptr3, len3);
        return ret;
    }
    /**
     * Wait for a transaction hash on SSE.
     * @param {string} transaction_hash
     * @param {bigint | null} [timeout_ms]
     * @returns {Promise<string>}
     */
    waitTransaction(transaction_hash, timeout_ms) {
        const val2 = BigInt.asIntN(64, (isLikeNone(timeout_ms) ? BigInt(0) : timeout_ms));
        const ptr0 = passStringToWasm0(transaction_hash, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.cep95client_waitTransaction(this.__wbg_ptr, ptr0, len0, !isLikeNone(timeout_ms), val2);
        return ret;
    }
}
if (Symbol.dispose) CEP95Client.prototype[Symbol.dispose] = CEP95Client.prototype.free;

export class IntoUnderlyingByteSource {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        IntoUnderlyingByteSourceFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_intounderlyingbytesource_free(ptr, 0);
    }
    /**
     * @returns {number}
     */
    get autoAllocateChunkSize() {
        const ret = wasm.intounderlyingbytesource_autoAllocateChunkSize(this.__wbg_ptr);
        return ret >>> 0;
    }
    cancel() {
        const ptr = this.__destroy_into_raw();
        wasm.intounderlyingbytesource_cancel(ptr);
    }
    /**
     * @param {ReadableByteStreamController} controller
     * @returns {Promise<any>}
     */
    pull(controller) {
        const ret = wasm.intounderlyingbytesource_pull(this.__wbg_ptr, controller);
        return ret;
    }
    /**
     * @param {ReadableByteStreamController} controller
     */
    start(controller) {
        wasm.intounderlyingbytesource_start(this.__wbg_ptr, controller);
    }
    /**
     * @returns {ReadableStreamType}
     */
    get type() {
        const ret = wasm.intounderlyingbytesource_type(this.__wbg_ptr);
        return __wbindgen_enum_ReadableStreamType[ret];
    }
}
if (Symbol.dispose) IntoUnderlyingByteSource.prototype[Symbol.dispose] = IntoUnderlyingByteSource.prototype.free;

export class IntoUnderlyingSink {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        IntoUnderlyingSinkFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_intounderlyingsink_free(ptr, 0);
    }
    /**
     * @param {any} reason
     * @returns {Promise<any>}
     */
    abort(reason) {
        const ptr = this.__destroy_into_raw();
        const ret = wasm.intounderlyingsink_abort(ptr, reason);
        return ret;
    }
    /**
     * @returns {Promise<any>}
     */
    close() {
        const ptr = this.__destroy_into_raw();
        const ret = wasm.intounderlyingsink_close(ptr);
        return ret;
    }
    /**
     * @param {any} chunk
     * @returns {Promise<any>}
     */
    write(chunk) {
        const ret = wasm.intounderlyingsink_write(this.__wbg_ptr, chunk);
        return ret;
    }
}
if (Symbol.dispose) IntoUnderlyingSink.prototype[Symbol.dispose] = IntoUnderlyingSink.prototype.free;

export class IntoUnderlyingSource {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        IntoUnderlyingSourceFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_intounderlyingsource_free(ptr, 0);
    }
    cancel() {
        const ptr = this.__destroy_into_raw();
        wasm.intounderlyingsource_cancel(ptr);
    }
    /**
     * @param {ReadableStreamDefaultController} controller
     * @returns {Promise<any>}
     */
    pull(controller) {
        const ret = wasm.intounderlyingsource_pull(this.__wbg_ptr, controller);
        return ret;
    }
}
if (Symbol.dispose) IntoUnderlyingSource.prototype[Symbol.dispose] = IntoUnderlyingSource.prototype.free;

/**
 * CEP-18 schema JSON.
 * @returns {string}
 */
export function cep18SchemaJson() {
    let deferred1_0;
    let deferred1_1;
    try {
        const ret = wasm.cep18SchemaJson();
        deferred1_0 = ret[0];
        deferred1_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
    }
}

/**
 * CEP-78 schema JSON.
 * @returns {string}
 */
export function cep78SchemaJson() {
    let deferred1_0;
    let deferred1_1;
    try {
        const ret = wasm.cep78SchemaJson();
        deferred1_0 = ret[0];
        deferred1_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
    }
}

/**
 * CEP-85 schema JSON.
 * @returns {string}
 */
export function cep85SchemaJson() {
    let deferred1_0;
    let deferred1_1;
    try {
        const ret = wasm.cep85SchemaJson();
        deferred1_0 = ret[0];
        deferred1_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
    }
}

/**
 * CEP-95 schema JSON.
 * @returns {string}
 */
export function cep95SchemaJson() {
    let deferred1_0;
    let deferred1_1;
    try {
        const ret = wasm.cep95SchemaJson();
        deferred1_0 = ret[0];
        deferred1_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
    }
}

/**
 * JSON schema for a CEP id (`cep18`, `cep78`, `cep85`, `cep95`).
 * @param {string} cep
 * @returns {string}
 */
export function schemaJson(cep) {
    let deferred3_0;
    let deferred3_1;
    try {
        const ptr0 = passStringToWasm0(cep, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.schemaJson(ptr0, len0);
        var ptr2 = ret[0];
        var len2 = ret[1];
        if (ret[3]) {
            ptr2 = 0; len2 = 0;
            throw takeFromExternrefTable0(ret[2]);
        }
        deferred3_0 = ptr2;
        deferred3_1 = len2;
        return getStringFromWasm0(ptr2, len2);
    } finally {
        wasm.__wbindgen_free(deferred3_0, deferred3_1, 1);
    }
}

/**
 * Supported CEP id strings.
 * @returns {any}
 */
export function supportedCeps() {
    const ret = wasm.supportedCeps();
    if (ret[2]) {
        throw takeFromExternrefTable0(ret[1]);
    }
    return takeFromExternrefTable0(ret[0]);
}
function __wbg_get_imports() {
    const import0 = {
        __proto__: null,
        __wbg_Error_208446807d0d1e30: function(arg0, arg1) {
            const ret = Error(getStringFromWasm0(arg0, arg1));
            return ret;
        },
        __wbg___wbindgen_debug_string_f249a2a76caa9a55: function(arg0, arg1) {
            const ret = debugString(arg1);
            const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            const len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 1, len1, true);
            getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 0, ptr1, true);
        },
        __wbg___wbindgen_is_function_741ff2bb612836f5: function(arg0) {
            const ret = typeof(arg0) === 'function';
            return ret;
        },
        __wbg___wbindgen_is_object_8b968c3ab8e96595: function(arg0) {
            const val = arg0;
            const ret = typeof(val) === 'object' && val !== null;
            return ret;
        },
        __wbg___wbindgen_is_string_fc456fee5d3317de: function(arg0) {
            const ret = typeof(arg0) === 'string';
            return ret;
        },
        __wbg___wbindgen_is_undefined_be5b34249ff1fc15: function(arg0) {
            const ret = arg0 === undefined;
            return ret;
        },
        __wbg___wbindgen_string_get_7ce8eee7fd327545: function(arg0, arg1) {
            const obj = arg1;
            const ret = typeof(obj) === 'string' ? obj : undefined;
            var ptr1 = isLikeNone(ret) ? 0 : passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            var len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 1, len1, true);
            getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 0, ptr1, true);
        },
        __wbg___wbindgen_throw_4c88d8bf264fd984: function(arg0, arg1) {
            throw new Error(getStringFromWasm0(arg0, arg1));
        },
        __wbg__wbg_cb_unref_09736879a3f67559: function(arg0) {
            arg0._wbg_cb_unref();
        },
        __wbg_abort_d3b62653236ec492: function(arg0, arg1) {
            arg0.abort(arg1);
        },
        __wbg_abort_f8d1589eb0c65ee2: function(arg0) {
            arg0.abort();
        },
        __wbg_append_ba9a4dc30a0323fd: function() { return handleError(function (arg0, arg1, arg2, arg3, arg4) {
            arg0.append(getStringFromWasm0(arg1, arg2), getStringFromWasm0(arg3, arg4));
        }, arguments); },
        __wbg_arrayBuffer_2c99a9ba14ba536c: function() { return handleError(function (arg0) {
            const ret = arg0.arrayBuffer();
            return ret;
        }, arguments); },
        __wbg_body_0da01a9a056907d8: function(arg0) {
            const ret = arg0.body;
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_buffer_aca05a93c046db1a: function(arg0) {
            const ret = arg0.buffer;
            return ret;
        },
        __wbg_byobRequest_18280c78e462544c: function(arg0) {
            const ret = arg0.byobRequest;
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_byteLength_c5f3c188d5252e5b: function(arg0) {
            const ret = arg0.byteLength;
            return ret;
        },
        __wbg_byteOffset_63cdc7b38f33a45e: function(arg0) {
            const ret = arg0.byteOffset;
            return ret;
        },
        __wbg_call_a410eb4b59ed5965: function() { return handleError(function (arg0, arg1, arg2) {
            const ret = arg0.call(arg1, arg2);
            return ret;
        }, arguments); },
        __wbg_cancel_b195250778e9d8e7: function(arg0) {
            const ret = arg0.cancel();
            return ret;
        },
        __wbg_catch_fd4c7ea14fde9d83: function(arg0, arg1) {
            const ret = arg0.catch(arg1);
            return ret;
        },
        __wbg_clearTimeout_1daad5c6ee4fcd3b: function(arg0) {
            const ret = clearTimeout(arg0);
            return ret;
        },
        __wbg_close_294d3f727cb7a844: function() { return handleError(function (arg0) {
            arg0.close();
        }, arguments); },
        __wbg_close_bf94aa7e38b9a94b: function() { return handleError(function (arg0) {
            arg0.close();
        }, arguments); },
        __wbg_crypto_23f565a907d30078: function(arg0) {
            const ret = arg0.crypto;
            return ret;
        },
        __wbg_done_57e08d0be6e30c02: function(arg0) {
            const ret = arg0.done;
            return ret;
        },
        __wbg_enqueue_c11626eae1c54509: function() { return handleError(function (arg0, arg1) {
            arg0.enqueue(arg1);
        }, arguments); },
        __wbg_entries_fb0b3ba27a6e0bf7: function(arg0) {
            const ret = arg0.entries();
            return ret;
        },
        __wbg_fetch_41d29a2b2428e0c7: function(arg0, arg1) {
            const ret = arg0.fetch(arg1);
            return ret;
        },
        __wbg_fetch_7a37768ab67c5bd8: function(arg0) {
            const ret = fetch(arg0);
            return ret;
        },
        __wbg_getRandomValues_2dd18d196cda08aa: function() { return handleError(function (arg0, arg1) {
            globalThis.crypto.getRandomValues(getArrayU8FromWasm0(arg0, arg1));
        }, arguments); },
        __wbg_getRandomValues_d2908e0b99612b91: function() { return handleError(function (arg0, arg1) {
            arg0.getRandomValues(arg1);
        }, arguments); },
        __wbg_getReader_6912875434814e8c: function() { return handleError(function (arg0) {
            const ret = arg0.getReader();
            return ret;
        }, arguments); },
        __wbg_getTime_edc91481cbc4cd78: function(arg0) {
            const ret = arg0.getTime();
            return ret;
        },
        __wbg_get_d7176cfb76d71114: function(arg0, arg1) {
            const ret = arg0[arg1 >>> 0];
            return ret;
        },
        __wbg_get_done_3bf2b4a34e149301: function(arg0) {
            const ret = arg0.done;
            return isLikeNone(ret) ? 0xFFFFFF : ret ? 1 : 0;
        },
        __wbg_get_value_9454480da7066d61: function(arg0) {
            const ret = arg0.value;
            return ret;
        },
        __wbg_has_2c4d5cf25ec8c1cf: function() { return handleError(function (arg0, arg1) {
            const ret = Reflect.has(arg0, arg1);
            return ret;
        }, arguments); },
        __wbg_headers_5fc0106c076eb731: function(arg0) {
            const ret = arg0.headers;
            return ret;
        },
        __wbg_instanceof_Response_5b0b4f7f1daeae51: function(arg0) {
            let result;
            try {
                result = arg0 instanceof Response;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        },
        __wbg_isArray_bcf1376d0d732d08: function(arg0) {
            const ret = Array.isArray(arg0);
            return ret;
        },
        __wbg_length_186163212ffe79c3: function(arg0) {
            const ret = arg0.length;
            return ret;
        },
        __wbg_msCrypto_d5f06fad6bf1409b: function(arg0) {
            const ret = arg0.msCrypto;
            return ret;
        },
        __wbg_new_0_36d738a0c8cfac43: function() {
            const ret = new Date();
            return ret;
        },
        __wbg_new_13de428334042d26: function(arg0) {
            const ret = new Uint8Array(arg0);
            return ret;
        },
        __wbg_new_277c27c26f94cbc2: function() { return handleError(function () {
            const ret = new Headers();
            return ret;
        }, arguments); },
        __wbg_new_5f28518387ad0e34: function() { return handleError(function () {
            const ret = new AbortController();
            return ret;
        }, arguments); },
        __wbg_new_787b9fb330d55d78: function(arg0, arg1) {
            const ret = new Error(getStringFromWasm0(arg0, arg1));
            return ret;
        },
        __wbg_new_cd4348290afae586: function() {
            const ret = new Object();
            return ret;
        },
        __wbg_new_from_slice_b8daf545a41c6aa0: function(arg0, arg1) {
            const ret = new Uint8Array(getArrayU8FromWasm0(arg0, arg1));
            return ret;
        },
        __wbg_new_typed_e09da9dae6ee5935: function(arg0, arg1) {
            try {
                var state0 = {a: arg0, b: arg1};
                var cb0 = (arg0, arg1) => {
                    const a = state0.a;
                    state0.a = 0;
                    try {
                        return wasm_bindgen_70807bbc44e221b___convert__closures_____invoke___js_sys_b58d963eaa9ea4be___Function_fn_wasm_bindgen_70807bbc44e221b___JsValue_____wasm_bindgen_70807bbc44e221b___sys__Undefined___js_sys_b58d963eaa9ea4be___Function_fn_wasm_bindgen_70807bbc44e221b___JsValue_____wasm_bindgen_70807bbc44e221b___sys__Undefined_______true_(a, state0.b, arg0, arg1);
                    } finally {
                        state0.a = a;
                    }
                };
                const ret = new Promise(cb0);
                return ret;
            } finally {
                state0.a = 0;
            }
        },
        __wbg_new_with_byte_offset_and_length_3cd32055a417f095: function(arg0, arg1, arg2) {
            const ret = new Uint8Array(arg0, arg1 >>> 0, arg2 >>> 0);
            return ret;
        },
        __wbg_new_with_length_01b143a7e5dd5a3e: function(arg0) {
            const ret = new Uint8Array(arg0 >>> 0);
            return ret;
        },
        __wbg_new_with_str_and_init_d9f6b5611184e16b: function() { return handleError(function (arg0, arg1, arg2) {
            const ret = new Request(getStringFromWasm0(arg0, arg1), arg2);
            return ret;
        }, arguments); },
        __wbg_next_af5ac6a08bb0a717: function() { return handleError(function (arg0) {
            const ret = arg0.next();
            return ret;
        }, arguments); },
        __wbg_node_86166ff8ce1f2002: function(arg0) {
            const ret = arg0.node;
            return ret;
        },
        __wbg_parse_c3f72b5a24f83c01: function() { return handleError(function (arg0, arg1) {
            const ret = JSON.parse(getStringFromWasm0(arg0, arg1));
            return ret;
        }, arguments); },
        __wbg_process_91f425a63f58e399: function(arg0) {
            const ret = arg0.process;
            return ret;
        },
        __wbg_prototypesetcall_13162965d1fe7aa3: function(arg0, arg1, arg2) {
            Uint8Array.prototype.set.call(getArrayU8FromWasm0(arg0, arg1), arg2);
        },
        __wbg_queueMicrotask_1e8503a8a690f0a3: function(arg0) {
            const ret = arg0.queueMicrotask;
            return ret;
        },
        __wbg_queueMicrotask_4a1a4d8dd332373b: function(arg0) {
            queueMicrotask(arg0);
        },
        __wbg_randomFillSync_34b023059e3363de: function() { return handleError(function (arg0, arg1) {
            arg0.randomFillSync(arg1);
        }, arguments); },
        __wbg_read_e3bea75dace70752: function(arg0) {
            const ret = arg0.read();
            return ret;
        },
        __wbg_releaseLock_eddf1401c763f0b9: function(arg0) {
            arg0.releaseLock();
        },
        __wbg_require_9a7d8cc2e1d275c0: function() { return handleError(function () {
            const ret = module.require;
            return ret;
        }, arguments); },
        __wbg_resolve_dbf78ab4942478b0: function(arg0) {
            const ret = Promise.resolve(arg0);
            return ret;
        },
        __wbg_respond_d97c023ee981d1f5: function() { return handleError(function (arg0, arg1) {
            arg0.respond(arg1 >>> 0);
        }, arguments); },
        __wbg_setTimeout_b4a9096784635514: function(arg0, arg1) {
            const ret = setTimeout(arg0, arg1);
            return ret;
        },
        __wbg_set_body_877d5251e78ca815: function(arg0, arg1) {
            arg0.body = arg1;
        },
        __wbg_set_cache_7a23201e29cbd632: function(arg0, arg1) {
            arg0.cache = __wbindgen_enum_RequestCache[arg1];
        },
        __wbg_set_credentials_bb5277b4006149d4: function(arg0, arg1) {
            arg0.credentials = __wbindgen_enum_RequestCredentials[arg1];
        },
        __wbg_set_feb3714f475485ba: function(arg0, arg1, arg2) {
            arg0.set(getArrayU8FromWasm0(arg1, arg2));
        },
        __wbg_set_headers_6d75a7df4eb22716: function(arg0, arg1) {
            arg0.headers = arg1;
        },
        __wbg_set_method_639e69af35614d36: function(arg0, arg1, arg2) {
            arg0.method = getStringFromWasm0(arg1, arg2);
        },
        __wbg_set_mode_07e051ad8b4e2126: function(arg0, arg1) {
            arg0.mode = __wbindgen_enum_RequestMode[arg1];
        },
        __wbg_set_referrer_413a47ffe5e2e157: function(arg0, arg1, arg2) {
            arg0.referrer = getStringFromWasm0(arg1, arg2);
        },
        __wbg_set_referrer_policy_f3e837a21403cf06: function(arg0, arg1) {
            arg0.referrerPolicy = __wbindgen_enum_ReferrerPolicy[arg1];
        },
        __wbg_set_signal_0b2eee78907e5ba7: function(arg0, arg1) {
            arg0.signal = arg1;
        },
        __wbg_signal_fac908876f45725d: function(arg0) {
            const ret = arg0.signal;
            return ret;
        },
        __wbg_static_accessor_GLOBAL_THIS_003ee833af9699fc: function() {
            const ret = typeof globalThis === 'undefined' ? undefined : globalThis;
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_static_accessor_GLOBAL_e4293fb22cbe77da: function() {
            const ret = typeof global === 'undefined' ? undefined : global;
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_static_accessor_SELF_53bb20457401453d: function() {
            const ret = typeof self === 'undefined' ? undefined : self;
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_static_accessor_WINDOW_b5e0810bfecb7feb: function() {
            const ret = typeof window === 'undefined' ? undefined : window;
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_status_cb85b6c8d1769fa1: function(arg0) {
            const ret = arg0.status;
            return ret;
        },
        __wbg_stringify_0a0fbf2ef722380a: function() { return handleError(function (arg0) {
            const ret = JSON.stringify(arg0);
            return ret;
        }, arguments); },
        __wbg_subarray_58f388a9247ac0bb: function(arg0, arg1, arg2) {
            const ret = arg0.subarray(arg1 >>> 0, arg2 >>> 0);
            return ret;
        },
        __wbg_then_656f253a5dd7d8ea: function(arg0, arg1, arg2) {
            const ret = arg0.then(arg1, arg2);
            return ret;
        },
        __wbg_then_e3f7f2d365708be8: function(arg0, arg1) {
            const ret = arg0.then(arg1);
            return ret;
        },
        __wbg_url_9fadea28ec624f1d: function(arg0, arg1) {
            const ret = arg1.url;
            const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            const len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 1, len1, true);
            getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 0, ptr1, true);
        },
        __wbg_value_e0f328965e184931: function(arg0) {
            const ret = arg0.value;
            return ret;
        },
        __wbg_versions_6e128a981b0df859: function(arg0) {
            const ret = arg0.versions;
            return ret;
        },
        __wbg_view_3b708d3bdaf3fc96: function(arg0) {
            const ret = arg0.view;
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbindgen_generic_0000000000000001: function(arg0, arg1) {
            // Cast intrinsic for `Closure(Closure { owned: true, function: Function { arguments: [Externref], shim_idx: 1205, ret: Result(Unit), inner_ret: Some(Result(Unit)) }, mutable: true }) -> Externref`.
            const ret = makeMutClosure(arg0, arg1, wasm_bindgen_70807bbc44e221b___convert__closures_____invoke___wasm_bindgen_70807bbc44e221b___JsValue__core_ce05e33763ada8c7___result__Result_____wasm_bindgen_70807bbc44e221b___JsError___true_);
            return ret;
        },
        __wbindgen_generic_0000000000000002: function(arg0, arg1) {
            // Cast intrinsic for `Closure(Closure { owned: true, function: Function { arguments: [Externref], shim_idx: 747, ret: Unit, inner_ret: Some(Unit) }, mutable: true }) -> Externref`.
            const ret = makeMutClosure(arg0, arg1, wasm_bindgen_70807bbc44e221b___convert__closures_____invoke___wasm_bindgen_70807bbc44e221b___JsValue______true_);
            return ret;
        },
        __wbindgen_generic_0000000000000003: function(arg0, arg1) {
            // Cast intrinsic for `Closure(Closure { owned: true, function: Function { arguments: [], shim_idx: 710, ret: Unit, inner_ret: Some(Unit) }, mutable: true }) -> Externref`.
            const ret = makeMutClosure(arg0, arg1, wasm_bindgen_70807bbc44e221b___convert__closures_____invoke_______true_);
            return ret;
        },
        __wbindgen_generic_0000000000000004: function(arg0) {
            // Cast intrinsic for `F64 -> Externref`.
            const ret = arg0;
            return ret;
        },
        __wbindgen_generic_0000000000000005: function(arg0, arg1) {
            // Cast intrinsic for `Ref(Slice(U8)) -> NamedExternref("Uint8Array")`.
            const ret = getArrayU8FromWasm0(arg0, arg1);
            return ret;
        },
        __wbindgen_generic_0000000000000006: function(arg0, arg1) {
            // Cast intrinsic for `Ref(String) -> Externref`.
            const ret = getStringFromWasm0(arg0, arg1);
            return ret;
        },
        __wbindgen_generic_0000000000000007: function(arg0) {
            // Cast intrinsic for `U64 -> Externref`.
            const ret = BigInt.asUintN(64, arg0);
            return ret;
        },
        __wbindgen_init_externref_table: function() {
            const table = wasm.__wbindgen_externrefs;
            table.set(0, undefined);
            table.set(1024, undefined);
            table.set(1025, null);
            table.set(1026, true);
            table.set(1027, false);
        },
    };
    return {
        __proto__: null,
        "./ceps_client_wasm_bg.js": import0,
    };
}

function wasm_bindgen_70807bbc44e221b___convert__closures_____invoke_______true_(arg0, arg1) {
    wasm.wasm_bindgen_70807bbc44e221b___convert__closures_____invoke_______true_(arg0, arg1);
}

function wasm_bindgen_70807bbc44e221b___convert__closures_____invoke___wasm_bindgen_70807bbc44e221b___JsValue______true_(arg0, arg1, arg2) {
    wasm.wasm_bindgen_70807bbc44e221b___convert__closures_____invoke___wasm_bindgen_70807bbc44e221b___JsValue______true_(arg0, arg1, arg2);
}

function wasm_bindgen_70807bbc44e221b___convert__closures_____invoke___wasm_bindgen_70807bbc44e221b___JsValue__core_ce05e33763ada8c7___result__Result_____wasm_bindgen_70807bbc44e221b___JsError___true_(arg0, arg1, arg2) {
    const ret = wasm.wasm_bindgen_70807bbc44e221b___convert__closures_____invoke___wasm_bindgen_70807bbc44e221b___JsValue__core_ce05e33763ada8c7___result__Result_____wasm_bindgen_70807bbc44e221b___JsError___true_(arg0, arg1, arg2);
    if (ret[1]) {
        throw takeFromExternrefTable0(ret[0]);
    }
}

function wasm_bindgen_70807bbc44e221b___convert__closures_____invoke___js_sys_b58d963eaa9ea4be___Function_fn_wasm_bindgen_70807bbc44e221b___JsValue_____wasm_bindgen_70807bbc44e221b___sys__Undefined___js_sys_b58d963eaa9ea4be___Function_fn_wasm_bindgen_70807bbc44e221b___JsValue_____wasm_bindgen_70807bbc44e221b___sys__Undefined_______true_(arg0, arg1, arg2, arg3) {
    wasm.wasm_bindgen_70807bbc44e221b___convert__closures_____invoke___js_sys_b58d963eaa9ea4be___Function_fn_wasm_bindgen_70807bbc44e221b___JsValue_____wasm_bindgen_70807bbc44e221b___sys__Undefined___js_sys_b58d963eaa9ea4be___Function_fn_wasm_bindgen_70807bbc44e221b___JsValue_____wasm_bindgen_70807bbc44e221b___sys__Undefined_______true_(arg0, arg1, arg2, arg3);
}


const __wbindgen_enum_ReadableStreamType = ["bytes"];


const __wbindgen_enum_ReferrerPolicy = ["", "no-referrer", "no-referrer-when-downgrade", "origin", "origin-when-cross-origin", "unsafe-url", "same-origin", "strict-origin", "strict-origin-when-cross-origin"];


const __wbindgen_enum_RequestCache = ["default", "no-store", "reload", "no-cache", "force-cache", "only-if-cached"];


const __wbindgen_enum_RequestCredentials = ["omit", "same-origin", "include"];


const __wbindgen_enum_RequestMode = ["same-origin", "no-cors", "cors", "navigate"];
const CEP18ClientFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_cep18client_free(ptr, 1));
const CEP78ClientFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_cep78client_free(ptr, 1));
const CEP85ClientFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_cep85client_free(ptr, 1));
const CEP95ClientFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_cep95client_free(ptr, 1));
const IntoUnderlyingByteSourceFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_intounderlyingbytesource_free(ptr, 1));
const IntoUnderlyingSinkFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_intounderlyingsink_free(ptr, 1));
const IntoUnderlyingSourceFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_intounderlyingsource_free(ptr, 1));

function addToExternrefTable0(obj) {
    const idx = wasm.__externref_table_alloc();
    wasm.__wbindgen_externrefs.set(idx, obj);
    return idx;
}

const CLOSURE_DTORS = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(state => wasm.__wbindgen_destroy_closure(state.a, state.b));

function debugString(val) {
    switch (typeof val) {
        // primitive types
        case 'number':
        case 'boolean':
        case 'undefined':
        return `${val}`;
        case 'string':
        return JSON.stringify(val);
        case 'bigint':
        return `${val}n`;
        case 'symbol':
        return val.description !== undefined
            ? `Symbol(${val.description})`
            : 'Symbol';
        case 'function':
        return typeof val.name === 'string' && val.name !== ''
            ? `Function(${val.name})`
            : 'Function';
        case 'object': {
            if (val === null) {
                return 'null';
            }
            // objects
            if (Array.isArray(val)) {
                return '[' + Array.from(val, debugString).join(', ') + ']';
            }
            // errors
            if (val instanceof Error) {
                return `${val.name}: ${val.message}\n${val.stack}`;
            }

            const toStringOutput = toString.call(val);
            // Test for built-in
            const className = /\[object ([^\]]+)\]/.exec(toStringOutput)?.[1];

            // Failed to match the standard '[object ClassName]'
            if (className === undefined) {
                return toStringOutput;
            }
            if (className === 'Object') {
                // we're a user defined class or Object
                // JSON.stringify avoids problems with cycles, and is generally much
                // easier than looping through ownProperties of `val`.
                try {
                    return 'Object(' + JSON.stringify(val) + ')';
                } catch (_) {
                    return 'Object';
                }
            }
            // TODO we could test for more things here, like `Set`s and `Map`s.
            return className;
        }
        // Per MDN: 'This list of values is exhaustive.'
        // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/typeof#description
    }
}

function getArrayU8FromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return getUint8ArrayMemory0().subarray(ptr / 1, ptr / 1 + len);
}

let cachedDataViewMemory0 = null;
function getDataViewMemory0() {
    if (cachedDataViewMemory0 === null || cachedDataViewMemory0.buffer.detached === true || (cachedDataViewMemory0.buffer.detached === undefined && cachedDataViewMemory0.buffer !== wasm.memory.buffer)) {
        cachedDataViewMemory0 = new DataView(wasm.memory.buffer);
    }
    return cachedDataViewMemory0;
}

function getStringFromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return decodeText(getUint8ArrayMemory0().subarray(ptr, ptr + len));
}

let cachedUint8ArrayMemory0 = null;
function getUint8ArrayMemory0() {
    if (cachedUint8ArrayMemory0 === null || cachedUint8ArrayMemory0.byteLength === 0) {
        cachedUint8ArrayMemory0 = new Uint8Array(wasm.memory.buffer);
    }
    return cachedUint8ArrayMemory0;
}

function handleError(f, args) {
    try {
        return f.apply(this, args);
    } catch (e) {
        const idx = addToExternrefTable0(e);
        wasm.__wbindgen_exn_store(idx);
    }
}

function isLikeNone(x) {
    return x === undefined || x === null;
}

function makeMutClosure(arg0, arg1, f) {
    const state = { a: arg0, b: arg1, cnt: 1 };
    const real = (...args) => {

        // First up with a closure we increment the internal reference
        // count. This ensures that the Rust closure environment won't
        // be deallocated while we're invoking it.
        state.cnt++;
        const a = state.a;
        state.a = 0;
        try {
            return f(a, state.b, ...args);
        } finally {
            state.a = a;
            real._wbg_cb_unref();
        }
    };
    real._wbg_cb_unref = () => {
        if (--state.cnt === 0) {
            wasm.__wbindgen_destroy_closure(state.a, state.b);
            state.a = 0;
            CLOSURE_DTORS.unregister(state);
        }
    };
    CLOSURE_DTORS.register(real, state, state);
    return real;
}

function passArrayJsValueToWasm0(array, malloc) {
    const ptr = malloc(array.length * 4, 4) >>> 0;
    for (let i = 0; i < array.length; i++) {
        const add = addToExternrefTable0(array[i]);
        getDataViewMemory0().setUint32(ptr + 4 * i, add, true);
    }
    WASM_VECTOR_LEN = array.length;
    return ptr;
}

function passStringToWasm0(arg, malloc, realloc) {
    if (realloc === undefined) {
        const buf = cachedTextEncoder.encode(arg);
        const ptr = malloc(buf.length, 1) >>> 0;
        getUint8ArrayMemory0().subarray(ptr, ptr + buf.length).set(buf);
        WASM_VECTOR_LEN = buf.length;
        return ptr;
    }

    let len = arg.length;
    let ptr = malloc(len, 1) >>> 0;

    const mem = getUint8ArrayMemory0();

    let offset = 0;

    for (; offset < len; offset++) {
        const code = arg.charCodeAt(offset);
        if (code > 0x7F) break;
        mem[ptr + offset] = code;
    }
    if (offset !== len) {
        if (offset !== 0) {
            arg = arg.slice(offset);
        }
        ptr = realloc(ptr, len, len = offset + arg.length * 3, 1) >>> 0;
        const view = getUint8ArrayMemory0().subarray(ptr + offset, ptr + len);
        const ret = cachedTextEncoder.encodeInto(arg, view);

        offset += ret.written;
        ptr = realloc(ptr, len, offset, 1) >>> 0;
    }

    WASM_VECTOR_LEN = offset;
    return ptr;
}

function takeFromExternrefTable0(idx) {
    const value = wasm.__wbindgen_externrefs.get(idx);
    wasm.__externref_table_dealloc(idx);
    return value;
}

let cachedTextDecoder = new TextDecoder('utf-8', { ignoreBOM: true });
cachedTextDecoder.decode();
const MAX_SAFARI_DECODE_BYTES = 2146435072;
let numBytesDecoded = 0;
function decodeText(bytes) {
    numBytesDecoded += bytes.length;
    if (numBytesDecoded >= MAX_SAFARI_DECODE_BYTES) {
        cachedTextDecoder = new TextDecoder('utf-8', { ignoreBOM: true });
        cachedTextDecoder.decode();
        numBytesDecoded = bytes.length;
    }
    return cachedTextDecoder.decode(bytes);
}

const cachedTextEncoder = new TextEncoder();

if (!('encodeInto' in cachedTextEncoder)) {
    cachedTextEncoder.encodeInto = function (arg, view) {
        const buf = cachedTextEncoder.encode(arg);
        view.set(buf);
        return {
            read: arg.length,
            written: buf.length
        };
    };
}

let WASM_VECTOR_LEN = 0;

let wasmModule, wasmInstance, wasm;
function __wbg_finalize_init(instance, module) {
    wasmInstance = instance;
    wasm = instance.exports;
    wasmModule = module;
    cachedDataViewMemory0 = null;
    cachedUint8ArrayMemory0 = null;
    wasm.__wbindgen_start();
    return wasm;
}

async function __wbg_load(module, imports) {
    if (typeof Response === 'function' && module instanceof Response) {
        if (!module.ok) {
            throw new Error(`failed to fetch Wasm: ${module.status} ${module.statusText} fetching '${module.url}'`);
        }

        if (typeof WebAssembly.instantiateStreaming === 'function') {
            try {
                return await WebAssembly.instantiateStreaming(module, imports);
            } catch (e) {
                const validResponse = expectedResponseType(module.type);

                if (validResponse && module.headers.get('Content-Type') !== 'application/wasm') {
                    console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", e);

                } else { throw e; }
            }
        }

        const bytes = await module.arrayBuffer();
        return await WebAssembly.instantiate(bytes, imports);
    } else {
        const instance = await WebAssembly.instantiate(module, imports);

        if (instance instanceof WebAssembly.Instance) {
            return { instance, module };
        } else {
            return instance;
        }
    }

    function expectedResponseType(type) {
        switch (type) {
            case 'basic': case 'cors': case 'default': return true;
        }
        return false;
    }
}

function initSync(module) {
    if (wasm !== undefined) return wasm;


    if (module !== undefined) {
        if (Object.getPrototypeOf(module) === Object.prototype) {
            ({module} = module)
        } else {
            console.warn('using deprecated parameters for `initSync()`; pass a single object instead')
        }
    }

    const imports = __wbg_get_imports();
    if (!(module instanceof WebAssembly.Module)) {
        module = new WebAssembly.Module(module);
    }
    const instance = new WebAssembly.Instance(module, imports);
    return __wbg_finalize_init(instance, module);
}

function __wbg_init_input_key(module_or_path) {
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
}

async function __wbg_init_once(module_or_path) {

    if (module_or_path !== undefined) {
        if (Object.getPrototypeOf(module_or_path) === Object.prototype) {
            ({module_or_path} = module_or_path)
        } else {
            console.warn('using deprecated parameters for the initialization function; pass a single object instead')
        }
    }

    if (module_or_path === undefined) {
        module_or_path = new URL('ceps_client_wasm_bg.wasm', import.meta.url);
    }
    const imports = __wbg_get_imports();

    if (typeof module_or_path === 'string' || (typeof Request === 'function' && module_or_path instanceof Request) || (typeof URL === 'function' && module_or_path instanceof URL)) {
        module_or_path = fetch(module_or_path);
    }

    const { instance, module } = await __wbg_load(await module_or_path, imports);

    return __wbg_finalize_init(instance, module);
}

export { initSync, __wbg_init as default };
