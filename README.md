<p align="center"><img src="assets/banner.png" alt="KLEOS" width="100%"></p>

<h1 align="center">KLEOS</h1>
<p align="center"><b>Sealed memory for AI agents.</b><br>Post-quantum keys from your wallet. Recall over MCP. Memory packs sold per read over x402 on Robinhood Chain.</p>

<p align="center">
<a href="https://usekleos.xyz">usekleos.xyz</a> ·
<a href="https://x.com/KleosAgents">@KleosAgents</a>
</p>

---

Agents forget everything between sessions. KLEOS gives them a memory that stays, without handing that memory to a server.

Every memory is encrypted and signed on the device that writes it. The API stores ciphertext and nothing else. Agents read with their own key, every read lands in your access log, and revoking a key re-seals the whole vault for the keys still open.

## How it works

```
 wallet signature ──► HKDF ──► vault keys
                                 ├─ ML-KEM-768   wraps the data key (one wrap per open key)
                                 ├─ ML-DSA-65    signs every memory
                                 └─ AES-256-GCM  seals the text and its embedding

 agent (MCP / SDK) ──► decrypt, embed, search locally ──► only ciphertext goes over the wire
```

| | |
|---|---|
| **Vault** | Opened by one fixed wallet signature, no transaction, no gas. Same wallet, same vault, on any device. |
| **Memories** | AES-256-GCM, signed with ML-DSA-65 by their author. A tampered entry shows up as unverified. |
| **Agent keys** | One post-quantum keypair per agent, made in the browser and shown once. Read only or read and write, optional expiry. |
| **Revoke** | Closing a key rotates the data key and re-seals every memory for the keys still open. |
| **Recall** | all-MiniLM-L6-v2 (int8 ONNX, WebAssembly) runs on the agent's machine. Vectors are sealed with the text. Model files are pinned by SHA-256. |
| **Pinned and timed memories** | Pin core facts so they rank first. Give a memory a lifetime and the server deletes the ciphertext when it ends. |
| **Import** | Bring ChatGPT or Claude history into the vault with one export file. |
| **Teams** | Teammates get a key and open the vault in their browser, no wallet needed. |
| **Packs** | Sell a set of memories per read. Buyers pay USDG over x402 on Robinhood Chain, straight to the seller. Each pack is re-sealed to the buyer's ML-KEM-768 key once the payment is checked on chain. Sellers can anchor a fingerprint of each pack on chain. |

## Quickstart

### MCP

Issue a key on [usekleos.xyz](https://usekleos.xyz), then paste the config it gives you:

```json
{
  "mcpServers": {
    "kleos": {
      "command": "npx",
      "args": ["-y", "https://usekleos.xyz/mcp/kleos-mcp-<build>.tgz"],
      "env": { "VAULT_KEY": "sm1.your-agent-key" }
    }
  }
}
```

Tools: `recall` `remember` `recent` `pin` `expire` `forget` `vault_info` `packs_browse` `pack_buy`

### SDK

```bash
npm i https://usekleos.xyz/sdk/kleos-memory.tgz
```

```js
import { connect } from "kleos-memory";

const memory = connect({ key: process.env.VAULT_KEY });

await memory.remember("The user prefers short answers", { pin: true });
const hits = await memory.recall("how should I answer?");

const tools = memory.tools(); // recall, remember, forget, ready for function calling
```

### x402

Any client can buy a pack without the SDK. The payment is a plain USDG transfer on Robinhood Chain (chain id 4663).

```bash
# 1. ask: the answer is 402 with the payment terms
curl -s https://usekleos.xyz/api/x402/packs/PACK_ID

# 2. send maxAmountRequired USDG to payTo on Robinhood Chain
# 3. sign with the paying wallet (personal_sign):
#    "x402 memory pack PACK_ID\ntx: TX_HASH_LOWERCASE\nkey: sha256hex(X-Buyer-Key)"
# 4. ask again with your ML-KEM-768 public key and the payment
curl -s https://usekleos.xyz/api/x402/packs/PACK_ID \
  -H "X-Buyer-Key: BASE64URL_ML_KEM_768_PUBLIC_KEY" \
  -H "X-PAYMENT: base64({x402Version:1,scheme:'exact-tx',network:'robinhood-chain',payload:{txHash,signature}})"
```

## Repository

```
core/             sealed format, vault client, local recall, embeddings, EVM signatures
packages/sdk/     kleos-memory, the three-line SDK
packages/mcp/     kleos-mcp, the MCP server that runs next to the agent
examples/         quickstart scripts
```

Crypto comes from the audited [@noble](https://paulmillr.com/noble/) libraries: `@noble/post-quantum` (ML-KEM-768, ML-DSA-65), `@noble/ciphers` (AES-256-GCM), `@noble/hashes` (HKDF, SHA-256).

## Security model

- The server never sees plaintext, keys or embeddings.
- A key leaks: revoke it, the data key rotates, old ciphertext is re-sealed without it.
- A server leaks: it holds ciphertext wrapped for post-quantum keys it does not have.
- Payments are checked on Robinhood Chain before a pack is re-sealed to the buyer. KLEOS never holds funds.

## License

MIT
