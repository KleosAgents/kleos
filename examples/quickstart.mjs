// VAULT_KEY=sm1.… node examples/quickstart.mjs
import { connect } from "../packages/sdk/index.mjs";

const memory = connect({ key: process.env.VAULT_KEY });

console.log(await memory.info());
await memory.remember("Deploys go out on Thursdays", { tags: ["ops"] });
for (const m of await memory.recall("when do we ship?", { limit: 3 })) console.log(m.score.toFixed(3), m.signed ? "signed" : "UNVERIFIED", m.text);
