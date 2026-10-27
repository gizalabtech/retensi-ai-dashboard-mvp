# Strategy tab redesign: planning (draft v3)

Scope: Segment Details drawer → **Strategy** tab (`segment-drawer.tsx`, `strategy-actions.tsx`). Planning only; no code changed.

## 1. Decisions so far

- **One AI strategy per segment** (not three). The strategy list, "2 of 3 started" pill, and per-strategy states go away.
- **Goal + strategy are one thing**, top-left.
- **Customer Profiles is a separate card**, below Goal + Strategy on the left. It shows Practical Professional and Trend Seeker together.
- **Messages is one card on the right**, with a profile switch to preview one profile's message at a time. Each profile still owns its own message.
- **No tactic chips**: remove `Complementary products`, `Early access`, and `Around payday`. Keep the one-sentence strategy.
- **One campaign, all profiles**: switching the preview does not select recipients. Approval sends each message to its matching customer profile in the same campaign launch.
- User flow: review the prepared messages, optionally edit, then **Approve campaign**. No separate creation wizard in the intended flow.
- Less text: audience details live on the left; message content and approval live on the right.

## 2. What is repeated or wordy today (to remove)

| Repeated / wordy | Fix |
|---|---|
| "Mapped by AI from … all 14,000 customers" appears **twice** (profiles, strategy) | Show once, as a small `✦ AI` badge; segment size is already in the drawer header |
| Customer count per profile + % + tone + timing as 3 text lines | Keep share/count on one line in Customer Profiles; tone is a short secondary label. No per-profile timing controls in this simultaneous-launch flow |
| Goal has a 2-sentence paragraph, strategy has intro + description per row | Goal = title + **one line**. Strategy = **one sentence**, without tactic chips or extra bullets |
| Status text ("2 campaigns completed · Sep 2026", "1 running · 2,680 sent") | A single status chip; details live in the Results tab |
| WhatsApp formatting helper expanded under the message | Collapse into an `ⓘ` popover on the message |
| Full profile details repeated above each message | Details only in Customer Profiles. Repeat only the names in the message switch so users know which draft they are reviewing |

## 3. Content model (what each block shows, nothing more)

**Goal + Strategy card (top-left)**
- Goal: `Cross-sell` + one line (≤ 12 words).
- Strategy: AI headline (≤ 1 sentence), e.g. *"Lead with early access, not discounts."*
- No tactic chips, extra bullets, or campaign CTA in this card.

**Customer Profiles card (bottom-left)**
- Both profiles remain visible: Practical Professional and Trend Seeker.
- Each row: name, share + customer count on one line, and a short tone label.
- No message bubbles or approve/send buttons here. This is audience context, not a recipient selector.

**Messages card (right)**
- Header: `Messages` + draft status for the currently previewed message.
- Profile switch: `Practical Professional` / `Trend Seeker`, with one active view.
- One WhatsApp preview at a time, using the message belonging to the active profile.
- Actions: `Edit` · `Regenerate`. These affect only the active profile's draft; switching preserves edits to both drafts.
- Persistent footer: `Each profile receives its own message in the same campaign launch.`
- One primary action: `Approve campaign`, applying to **all profile messages**, not just the visible preview.
- Audience figures and message excerpts in the wireframe below are illustrative, carried over from draft v2; use actual segment data in the UI.

---

## 4. Layout options (whole tab)

### A. "Campaign brief + message review" (selected, revised)
Two columns with **three cards**: a narrower left column stacks Goal + Strategy and Customer Profiles; a wider right column holds the Messages card. Approval sits at the end of message review, not in the strategy card.

```text
┌──────────────────────────┐  ┌──────────────────────────────────────────────┐
│ Goal & Strategy          │  │ Messages                            AI draft │
│                          │  │                                              │
│ Goal                     │  │ [Practical Professional] [Trend Seeker]      │
│ Cross-sell               │  │  ━━━━━━━━━━━━━━━━━━━━━━                      │
│ Grow basket size         │  │                                              │
│                          │  │ ┌──────────────────────────────────────────┐ │
│ Strategy                 │  │ │ Halo Kak {name},                         │ │
│ Lead with early access,  │  │ │                                          │ │
│ not discounts.           │  │ │ [Message for Practical Professional]     │ │
└──────────────────────────┘  │ │                                          │ │
                              │ └──────────────────────────────────────────┘ │
┌──────────────────────────┐  │                                              │
│ Customer Profiles        │  │                       [Edit] [Regenerate]    │
│                          │  │                                              │
│ Practical Professional   │  │                                              │
│ 62% · 8,680 customers     │  │                                              │
│ Formal                   │  │                                              │
│                          │  │ ──────────────────────────────────────────── │
│ Trend Seeker             │  │ Each profile receives its own message        │
│ 38% · 5,320 customers     │  │ in the same campaign launch.                 │
│ Casual                   │  │                                              │
└──────────────────────────┘  │                         [Approve campaign]   │
                              └──────────────────────────────────────────────┘
```

**Layout rules**
- Start with roughly **35% left / 65% right** of usable column space, excluding the gap. Keep the message preview dominant and profile names readable.
- Left cards size to their content; do not stretch Goal + Strategy to match the message card. The gap makes the brief and audience two distinct blocks.
- Right card spans the combined left-side content height when space allows, but grows naturally for longer messages. No fixed-height message clipping or artificial blank space.
- Keep the approval footer outside the switchable message panel so its scope always reads as campaign-wide.
- On narrow drawers, stack **Goal + Strategy → Customer Profiles → Messages → approval**. Allow long switch labels to wrap without horizontal overflow.

**Switch behavior**
- Default preview: Practical Professional. Selecting Trend Seeker replaces only the message preview and its draft status; both audience rows remain visible on the left.
- The switch is a view control, **not** a checkbox, recipient filter, or A/B-test selector. Neither profile is excluded when it is inactive.
- Each profile keeps its own message, edits, and regeneration state. Returning to a profile restores its latest draft.
- Tone differences belong in the copy: Practical Professional uses formal wording, Trend Seeker uses casual wording. Do not duplicate audience counts above the preview.
- Both messages are part of the same campaign launch, routed to their respective profiles. This does not promise identical delivery timestamps for every recipient.

**Review → approve**
1. Read the goal, strategy, and audience context on the left.
2. Review each message using the switch; optionally edit or regenerate that profile's draft.
3. Click **Approve campaign** once to approve the complete set of messages for all profiles.

+ Keeps the chosen A narrative: context on the left, review and final action on the right.
+ Both customer profiles stay visible while the message gets more room than two stacked previews.
− Comparing message wording requires switching views; make the active profile unmistakable.

### Earlier alternatives (B–D, retained for reference only)
These wireframes predate the revised A decision. Their tactic chips and create-campaign actions are not part of the selected design.

### B. Profiles side by side (compare tone)
Narrative strip on top, profile columns below, each a phone-style bubble.

```
┌────────────────────────────────────────────────────────────┐
│ ◎ Cross-sell · Lead with early access, not discounts       │
│ [Complementary] [Early access] [Payday]  ● Running [Create]│
├──────────────────────────────┬─────────────────────────────┤
│ (👤) Practical Prof. 62%·8,680│ (👤) Trend Seeker 38%·5,320 │
│ [Formal][Weekdays]            │ [Casual][Evenings]          │
│ ┌──────────────────────────┐  │ ┌─────────────────────────┐ │
│ │ bubble                   │  │ │ bubble                  │ │
│ └──────────────────────────┘  │ └─────────────────────────┘ │
│ [Edit] [Regenerate]           │ [Edit] [Regenerate]         │
└──────────────────────────────┴─────────────────────────────┘
```
+ Best for comparing tones, very compact top strip (least text).
− Breaks your "goal/strategy top-left, review right" layout; two columns get narrow on small drawers; 3+ profiles don't fit.

### C. Segmented bar: share as a visual, one big preview
Replace the profile text with a proportion bar that doubles as the selector; one large phone preview below.

```
┌─────────────────────┬────────────────────────────────────────┐
│ ◎ Cross-sell        │ Audience                               │
│ ✦ Lead with early   │ ▓▓▓▓▓▓▓▓▓▓▓▓░░░░░░░  62% │ 38%         │
│   access, not       │ [● Practical 8,680] [○ Trend 5,320]    │
│   discounts         │                                        │
│ [chips]  ● Running  │  ┌── phone frame ──────────────┐       │
│ [ Create campaign ] │  │ bubble                      │       │
│                     │  └─────────────────────────────┘       │
│                     │  Formal · Weekdays  [Edit][Regenerate] │
└─────────────────────┴────────────────────────────────────────┘
```
+ Share shown visually (no "62%" text repeated); realistic WhatsApp feel.
− One profile at a time (needs clicks to compare); more custom UI to build.

### D. Single flow card ("recipe")
One card, three horizontal steps: Goal → Strategy → Message. Profile switch is inline.

```
┌────────────────────────────────────────────────────────────┐
│ ◎ Cross-sell  ──▶  ✦ Early access,  ──▶  ✉ Message         │
│                      not discounts        [Practical|Trend]│
│                      [chips]              ┌──────────────┐ │
│                                           │ bubble       │ │
│                                           └──────────────┘ │
│                                  ● Running  [Create campaign]│
└────────────────────────────────────────────────────────────┘
```
+ Tells the story in one glance; least chrome.
− Cramped at 960px; profile detail (size, tone) gets squeezed; the message becomes small.

## 5. Comparison

| | Matches brief | Less text | No repetition | Compare profiles | Effort |
|---|---|---|---|---|---|
| **A (revised)** | ✅ | ✅ | Details once; names repeat for navigation | Switch messages; audience always visible | Low–Medium |
| B | ⚠️ | ✅✅ | ✅ | ✅✅ | Low |
| C | ✅ | ✅✅ | ✅✅ | ❌ | Medium |
| D | ⚠️ | ✅ | ✅ | ❌ | Medium |

**Selected: revised A.** Separate audience context from message review. No tactic chips or extra proportion bar in the Messages header; keep that space for the profile switch and preview.

## 6. Campaign approval: one campaign for all profiles

- Replace `Create campaign` with **`Approve campaign`** in the Messages footer. One approval covers the segment's strategy and every profile-message pair.
- The intended flow ends in this drawer: the user reviews prepared content and approves it, rather than re-entering the same content in a creation wizard.
- Submission includes **all** profile-message pairs and their latest saved edits, regardless of the active preview. Each recipient receives the message for their assigned profile, not both variants.
- Launch both profile groups together as one campaign. Per-profile recommended send-time labels are omitted here so they do not imply separate launch schedules.
- Disable approval if any profile message is missing, failed to generate, is regenerating, or has unsaved edits. Explain what needs attention and identify the affected profile. Preserve valid drafts if another profile fails.
- During submission, disable duplicate approval and show progress. On failure, preserve drafts and allow retry; show `Running` only after launch is confirmed. Sending counts belong in Results.
- Locked states unchanged (no BSP, role, AI quota), shown as a disabled button + one-line reason.
- Existing `Running` / `Completed` states remain campaign-wide. A completed campaign can offer `Run again`, returning to review before another approval.
- Implementation prerequisite: confirm launch-required settings are already available. If anything is missing, surface only that requirement before approval; do not silently invent defaults or claim the campaign has launched.

## 7. Impact if we go ahead

- Planned `journeys.ts` change: replace `tactics[3]` with a single `strategy: { headline }`, without tactic chips; simplify campaign status to one strategy.
- Planned `strategy-actions.tsx` change: **GoalStrategyCard** contains only goal + strategy; move the campaign CTA to the Messages footer. Drop the strategy list, progress pill, and state checkboxes.
- Keep/adapt **PersonasCard** as the separate Customer Profiles card below Goal + Strategy. Show compact audience rows without message previews or per-profile timing labels.
- Add **MessageReview** with a profile switch, per-profile draft state, and one campaign-wide approval footer. Verify component locations and existing reuse before implementation.
- Approval must submit the complete profile-message mapping, not just the currently visible message. Verify launch settings and recipient-profile routing before wiring approval.
- Plan gating: profiles/messages stay Pro+ (`LockedSection`); Starter sees goal + strategy only.
- i18n: new keys in `en.json`/`id.json`; `Journeys2.messageTitle` is currently English in `id.json`.
- **PRD (follow-up, not changed here)**: bump to v1.9. Replace 8.5.1 (single strategy, no per-strategy states) and E4; document separate audience context, switchable message review, and one approval launching all profile messages.

## 8. Resolved and remaining

**Resolved by this revision**
- Layout: revised **A**, with Goal + Strategy top-left, Customer Profiles bottom-left, and switchable Messages on the right.
- Tactic chips: removed.
- Message review/edit: in the drawer, followed by one `Approve campaign` action for all profiles.
- Profile switch: preview only, never recipient selection. Both profile groups launch in the same campaign.

**Still open before implementation**
1. Is the strategy AI-generated per segment, or fixed copy per goal?
2. Confirm which launch-required settings already exist so approval can complete without a creation wizard.
3. Should approval require explicitly reviewing every profile, or simply require all drafts to be valid? Switching alone must not silently mark a message as approved.
