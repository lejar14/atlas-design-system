---
"@asyst/atlas": minor
---

Smaller install: lucide-react is no longer a dependency (~48 MB less in node_modules) and dist ships without source maps. The icons Atlas draws itself are inlined.

Breaking: the `LucideIcon` type in prop signatures is now `AtlasIcon` (exported). Icon props still accept lucide-react icons; apps that pass them must install `lucide-react` themselves.
