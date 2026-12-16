// Hand KLEOS memory to any model that supports tool use.
import { connect } from "../packages/sdk/index.mjs";

const memory = connect({ key: process.env.VAULT_KEY });
const tools = memory.tools();

export const openaiTools = tools.map((t) => ({ type: "function", function: { name: t.name, description: t.description, parameters: t.parameters } }));
export const anthropicTools = tools.map((t) => ({ name: t.name, description: t.description, input_schema: t.parameters }));

// when the model asks for a tool:
export const run = (name, args) => tools.find((t) => t.name === name).execute(args);
