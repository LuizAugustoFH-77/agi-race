# `.agents/` — Workspace Agent Configuration

This directory stores project-specific **rules** and **skills** checked into version control so any AI coding agent working on **AGI Race** immediately inherits the project's architecture, visual quality bar, 3D/audio asset contracts, and deployment workflows.

## Structure

```text
.agents/
├── README.md                              # This overview
├── rules/                                 # Always-applicable project guidelines & invariants
│   ├── architecture-and-code.md           # TypeScript/Three.js architecture, base URLs, build gates
│   ├── ui-and-player-copy.md              # Commercial UI polish, Portuguese copy, zero dev jargon
│   └── 3d-and-audio-pipelines.md          # Blender 5.2 GLB rig contracts & gapless Web Audio rules
└── skills/                                # On-demand procedural runbooks (progressive disclosure)
    ├── add-racer-or-landmark/SKILL.md     # End-to-end Blender GLB modeling, export & registration
    ├── deploy-github-pages/SKILL.md       # Static build, subpath checks & gh-pages deployment
    └── visual-qa-game/SKILL.md            # Live browser inspection & zero-defect verification
```

## Design Principles Used Here

1. **Progressive Disclosure**: High-signal invariants live in short, focused `.agents/rules/*.md` files (well under the 24 KB per-file cap); multi-step workflows live in `.agents/skills/<name>/SKILL.md` so they load only when relevant.
2. **Concrete Contracts Over Vague Advice**: Every rule documents real, breakable invariants of this codebase (exact bone names, winding order, road clearance formulas, `BASE_URL` resolution, audio crossfading, and prohibited UI strings).
3. **Cross-Agent Compatibility**: Paired with root `AGENTS.md`, this layout works cleanly in Antigravity, OpenCode, Codex, Claude Code, and team CI/editor setups.
4. **Verification Built-In**: Every workflow ends with an objective gate (`npm run build`, headless Blender render check, audio ear-check, or live browser console/network check).
