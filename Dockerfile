# KLEOS MCP server: sealed, post-quantum memory for AI agents.
# Set VAULT_KEY (an agent key issued on https://usekleos.xyz) when you run it.
FROM node:20-slim
WORKDIR /app
COPY package.json ./
RUN npm install --omit=dev --no-audit --no-fund
COPY core ./core
COPY packages ./packages
ENV KLEOS_CACHE=/app/.cache
CMD ["node", "packages/mcp/server.mjs"]
