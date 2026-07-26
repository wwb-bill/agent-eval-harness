# agent-eval-harness

Dedicated agent behavior testing harness. Tool correctness, safety, CI-ready.

```typescript
import { AgentHarness } from "agent-eval-harness";
const h = new AgentHarness();
await h.run([
  { name: "search", input: { q: "AI" }, expectedTools: ["search"], forbiddenTools: ["delete"] },
], myAgent);
```

MIT
