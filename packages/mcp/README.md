# kleos-mcp

MCP server for KLEOS vaults. It runs on the agent's machine: memories are decrypted, embedded and searched locally, the KLEOS API only ever sees ciphertext.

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

The package URL is content-hashed: copy the exact config from usekleos.xyz when you issue a key.

| Variable | |
|---|---|
| `VAULT_KEY` | Agent key issued in the vault (`sm1.…`). Read only or read and write, with an optional expiry. |
| `VAULT_URL` | API base, defaults to `https://usekleos.xyz` |
| `AGENT_WALLET_KEY` | Optional EVM private key. Lets the agent buy memory packs on its own over x402 (USDG on Robinhood Chain). Use a small dedicated wallet. |
| `KLEOS_SEMANTIC` | Set to `0` to turn off local semantic recall and use keyword search only |
| `KLEOS_CACHE` | Where the embedding model is cached, defaults to `~/.cache/kleos` |

## Tools

`recall` · `remember` · `recent` · `pin` · `expire` · `forget` · `vault_info` · `packs_browse` · `pack_buy`

MIT
