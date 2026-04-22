# Agents

## Runtime
- Use **Bun** (not Node.js/npm)
- Install: `bun install`
- Run: `bun run index.ts`

## Project
- TypeScript with Bun types (`@types/bun`)
- NATS messaging via `@nats-io/nats-core`, `@nats-io/jetstream`
- Source: `index.ts` (entry), `producer.ts`, `consumer.ts`
- No test framework configured
