# PRESENTATION PLAN

**Project Name:** GitHub Copilot + VSCode — From Prompt to MCP

**Presentation Type:** Interactive cinematic presentation website

**Duration:** 45 minutes

**Presenter:** Internal Team Sharing

**Tool Focus:** GitHub Copilot + VSCode

---

# 1. OBJECTIVES

**Prompt Engineering** is a short recap only — not a deep dive. Its purpose is to align the room on vocabulary, then immediately show why Prompt alone is not enough.

**Five practical skills** — what every person in the room can DO after this session:

1. **Prompt Files** — Create `.prompt.md` files in VSCode. Write once, share with the team, use forever.
2. **Instruction Files** — Create `.github/copilot-instructions.md`. Teach Copilot your team's coding rules, language, and output format.
3. **Custom Agent** — Configure a Copilot Agent in VSCode that can plan, read files, edit code, and run terminal commands autonomously.
4. **MCP from scratch** — Define an MCP server, register a tool, wire it to Copilot, and call it from chat.
5. **Team workflow** — Combine all four into a reusable, version-controlled VSCode/Copilot setup the entire team can adopt from a single repo.

**Outcome:** Every person leaves with a working setup they can open tomorrow morning.

---

# 2. AUDIENCE

Primary:
* Backend Developers
* Frontend Developers
* Team Leads

Expected knowledge:
* Use GitHub Copilot casually (autocomplete)
* Some people know about chat mode
* Almost nobody has used Prompt Files, Instruction Files, or MCP

---

# 3. STORY FLOW

**Thread:** From typing to commanding.

```
You type a prompt
↓
You write a reusable prompt file
↓
You teach Copilot how to behave
↓
You give Copilot tools to act
↓
You connect Copilot to the real world
```

This is a skills progression — each slide unlocks a new superpower.

---

# 4. DESIGN SYSTEM

See `.claude/design-system.md`

Theme: Black Gold Cinematic
Fonts: Orbitron (title) / Inter (body)
Colors: #030303 bg / #F7B72E primary gold / #D78D0E accent gold / #FFFFFF text

Implementation rule: all new slides must visually reference Slide 01 and use the shared theme tokens / `MirrorChromeTitle` chrome gradient rather than inventing a separate gold palette.

---

# 5. ARCHITECTURE

See `architecture.md`

All slides → `src/slides/`
All reusable components → `src/components/`
All background effects → `src/background/`
All animation helpers → `src/effects/`
All speaker notes → `src/speakerNotes/`

---

# 6. SLIDES

---

## Slide 01 — Prompt Engineering Recap

**Title:** The Language of AI

**Goal:**
Fast-track the audience through prompt basics so everyone starts at the same level. This is a recap, not a lesson.

**Main Message:**
A great prompt has four parts: Goal · Context · Constraint · Output Format.

**Hero Object:**
Four-panel golden card — each panel reveals one prompt element.

**Key Visual:**
A single chat window. One bad prompt ("Write code") transforms into a great prompt in real time. Four golden labels appear around it.

**Animation Idea:**
- Bad prompt types out character by character (typewriter)
- It blurs out slowly
- Great prompt fades in from blur, letter by letter (SplitText)
- Four labels sweep in one by one from left, gold light sweep on each

---

## Slide 02 — Why Prompt Alone Is Not Enough

**Title:** The Limit

**Goal:**
Create the "aha" moment — prompt is powerful but stateless, context-less, and not reusable. This is the emotional setup for everything that follows.

**Main Message:**
Every conversation starts from zero. Prompt has no memory. No rules. No tools.

**Hero Object:**
A glowing Copilot logo that cracks — fracture lines spreading slowly across it.

**Key Visual:**
Three dark glass cards appear sequentially:
· "No Memory" — chat resets every session
· "No Rules" — Copilot doesn't know your team's conventions
· "No Tools" — Copilot can't open files, run commands, check Jira

**Animation Idea:**
- Copilot logo pulses in
- Fracture lines animate outward (GSAP drawSVG)
- Three cards rise from below with blur reveal, staggered
- Each card title uses gold SplitText

---

## Slide 03 — Prompt Files in VSCode

**Title:** Your First Superpower

**Goal:**
Show how to create and use a `.prompt.md` file in VSCode so audience can replicate it immediately.

**Main Message:**
A Prompt File is a reusable, shareable, version-controlled prompt. Write once. Use forever.

**Hero Object:**
A VSCode-style file explorer — a `.prompt.md` file glows gold inside the tree.

**Key Visual:**
Split screen: left side is a plain chat with repeated typing. Right side is a single file reference that triggers the same result. The contrast is the story.

**Animation Idea:**
- Left panel: repeated prompt typing (loop, frustrated feel)
- Right panel: single `.prompt.md` icon glows, one keystroke (`@` trigger), result appears instantly
- Gold connection line draws from file to output
- "Write once. Use forever." fades in last — Orbitron, centered

---

## Slide 04 — Instruction Files

**Title:** Teaching Copilot Who It Is

**Goal:**
Show how `.github/copilot-instructions.md` changes Copilot's default behavior — persona, code style, language, output format.

**Main Message:**
An Instruction File is a standing order. Copilot reads it before every response.

**Hero Object:**
An abstract AI brain icon. Rules float in as golden text lines and embed into the brain.

**Key Visual:**
Before / After comparison — same question asked twice.
Before: generic answer, wrong style, wrong language.
After: opinionated, follows team standards, responds in Vietnamese (audience's native language).

**Animation Idea:**
- "Before" panel types a generic Copilot response (grey text)
- Gold divider line sweeps vertically through center
- "After" panel reveals with blur-in — same question, perfectly formatted answer
- Brain icon pulses gold once to confirm "instruction absorbed"

---

## Slide 05 — Agent From Scratch

**Title:** Copilot That Acts

**Goal:**
Introduce the Copilot Agent concept — not just answering, but planning, deciding, and executing multi-step tasks.

**Main Message:**
An Agent doesn't just answer. It reads. It thinks. It edits. It runs.

**Hero Object:**
Animated flow diagram: Copilot node at center, arrows radiating outward to Read File → Edit Code → Run Terminal → Verify Output → Done.

**Key Visual:**
A task card: "Refactor this API to use DTOs."
Copilot agent steps through each action one by one — visual checklist with gold check marks appearing.

**Animation Idea:**
- Task card drops in from above (slow, cinematic)
- Each agent step draws in as a gold line + label (staggered, 0.6s apart)
- Final step: "Done ✓" — gold flash, then calm glow
- Slow zoom throughout the entire sequence

---

## Slide 06 — Agent Tools & Workflow

**Title:** Giving the Agent Hands

**Goal:**
Show the tools Copilot Agent can use natively in VSCode and how to configure a workflow.

**Main Message:**
Tools are the Agent's hands. Define them once. Copilot decides when to use them.

**Hero Object:**
Six floating tool cards orbiting the Copilot logo: Terminal · File System · Search · Test Runner · Git · Browser.

**Key Visual:**
Each tool card is a dark glass card with gold border and icon. They orbit slowly. When the agent is given a task, the relevant tools light up in sequence.

**Animation Idea:**
- Tool cards float in one by one (bottom to top, staggered)
- Orbiting motion: subtle continuous float (no spin)
- On task trigger: connected tools pulse gold in the correct execution order
- Lines between active tools draw in as gold trails

---

## Slide 07 — MCP From Scratch

**Title:** USB-C for AI

**Goal:**
Demystify MCP. It is not magic. It is a protocol. Show exactly what it is and how to set one up.

**Main Message:**
MCP is how Copilot connects to any tool, any API, any service — through one standard protocol.

**Hero Object:**
The "USB-C for AI" visual: a central golden connector with multiple tools plugging into it from all sides.

**Key Visual:**
Two panels:
Left — "Without MCP": each tool requires custom integration, arrows going in every direction (chaotic).
Right — "With MCP": all tools connect to one hub (clean, elegant).

**Animation Idea:**
- Left panel: chaotic arrows animate first (fast, noisy)
- Left panel blurs out
- Right panel: gold hub appears, each tool connects one by one with a clean gold line
- Final state: the hub glows — all connected

---

## Slide 08 — MCP Demo Flow

**Title:** Watch It Connect

**Goal:**
Walk through a live or simulated MCP connection — from config file to working tool call.

**Main Message:**
Three steps: Define server. Register tool. Call from Copilot.

**Hero Object:**
Three-step visual: Config File → MCP Server → Tool Response. Each step is a glowing node connected by gold lines.

**Key Visual:**
A real (or simulated) terminal window alongside Copilot chat. Copilot sends a tool call. MCP server responds. Result appears in chat.

**Animation Idea:**
- Three nodes appear sequentially (blur reveal, staggered)
- Gold connection lines draw between them
- Terminal output streams in (typewriter, green monospace on dark)
- Copilot chat bubble animates in last with the final result

---

## Slide 09 — Final Workflow

**Title:** The Full Picture

**Goal:**
Show everything learned in this session as one connected workflow — the complete stack a developer now owns.

**Main Message:**
Prompt → Prompt File → Instruction File → Agent → MCP. You now own all five layers.

**Hero Object:**
A vertical golden chain: five glowing nodes, each labeled with one layer. The chain is the hero.

**Key Visual:**
The same chain from Slide 01's evolution diagram, but now each node is lit up and labeled with what the audience built today. It feels like a completion — a reward.

**Animation Idea:**
- Chain builds from top to bottom, each node lighting up in gold (staggered, 0.5s)
- When the last node (MCP) lights up: a slow full-screen gold light sweep
- Text below fades in: "You built this today."
- Slow camera pull-back to reveal the full chain

---

## Slide 10 — Q&A

**Title:** Ask Anything

**Goal:**
Open floor. Encourage hands-on questions. Presenter should demo one live Copilot interaction based on audience request.

**Main Message:**
(No message — this slide is ambient backdrop for conversation.)

**Hero Object:**
Minimal. One glowing question mark in Orbitron. Gold. Centered.

**Key Visual:**
Deep black. Single centered "?" that slowly breathes (opacity pulse). No other content.

**Animation Idea:**
- "?" fades in from center (scale 0.5 → 1, blur reveal)
- Continuous slow breathing pulse (opacity 0.6 → 1 → 0.6, repeat)
- Floating particles continue from global background
- No other motion — silence is the animation

---

# 7. WOW MOMENT SLIDES

Slide 03 — Prompt Files: the split-screen contrast hits hard for people who type the same prompt every day.

Slide 05 — Agent From Scratch: watching Copilot execute a multi-step task autonomously is the moment the room goes quiet.

Slide 08 — MCP Demo Flow: a live terminal connection from Copilot to an external tool is the technical climax.

---

# 8. TIMELINE

| Slide | Topic | Time |
|---|---|---|
| 01 | Prompt Engineering Recap | 4 min |
| 02 | Why Prompt Alone Is Not Enough | 4 min |
| 03 | Prompt Files in VSCode | 5 min |
| 04 | Instruction Files | 5 min |
| 05 | Agent From Scratch | 6 min |
| 06 | Agent Tools & Workflow | 5 min |
| 07 | MCP From Scratch | 6 min |
| 08 | MCP Demo Flow | 6 min |
| 09 | Final Workflow | 2 min |
| 10 | Q&A | 2 min |
| **Total** | | **45 min** |
