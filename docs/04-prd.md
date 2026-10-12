# Retensi AI Dashboard
## Product Requirements & Scope of Work

**Version 1.8 · 12 October 2026**

**Audience:** development team and project stakeholders

**Purpose:** This document defines **what must be built** for the Retensi AI Dashboard. It is the scope of work for development: it lists every feature with its priority, and specifies the P0 features with acceptance criteria. **Technology, architecture, and implementation choices are entirely up to the development team.**

---

# 1. Product overview

**Product.** Retensi.ai helps D2C brands raise **Customer Lifetime Value (CLV)** through RFM customer segmentation (9 segments) and AI-powered WhatsApp campaigns. This dashboard is its Core Platform.

**Problem.** Owners and marketing leads of small-to-mid brands cannot easily answer: (1) how much money have we saved from existing customers, (2) how much is at risk of being lost, and (3) what should we do right now?

**Goals.** Raise CLV · make segmentation understandable to non-technical users · let users create and measure campaigns quickly.

**Users.** Primary: owner / marketing lead of a small-to-mid D2C brand (non-technical). Secondary: solopreneurs, and enterprise teams with several businesses and members.

---

# 2. Scope of work

## 2.1 In scope
**P0 features** (section 7) across all modules: account, workspace & access, integrations, Overview, Customer Journey (Segments, Customers, Campaigns, and the locked Autonomous Journey placeholder tab), Reports, Help, and Product Lifecycle. **P1, P2, and Later features are not included** in this scope of work; they are listed in section 7 for planning only.

## 2.2 Out of scope
- All P1, P2, and Later features in section 7, including the English interface and the Language & Theme settings (A4, A5; planned for a later development cycle).
- Real integrations with BSPs/POS/CRM/ERP, and a real backend and authentication.
- Any campaign **sending-cost** estimate or tracking.
- Storing customer profile data (name, phone, email, address).
- A mobile-first layout.
- Frequency Capping, Audience Splitter / holdout groups, handover of replies to a client's customer-service tool, and a "Data & Privacy" section with hard delete. These can be proposed later as separate change requests.

## 2.3 Deliverables & acceptance
- **Deliverable:** a working application covering every P0 feature, fully in Indonesian, meeting the acceptance criteria in section 8 and the Definition of Done in 3.3.
- **Acceptance:** each milestone (section 9) is reviewed against its acceptance criteria; defects are fixed and re-reviewed until all pass. The work is complete when all milestones are accepted.
- **Changes:** anything not described here is out of scope and is handled as a written change request. Schedule, effort, and commercial terms are agreed separately.

---

# 3. Principles & standards

## 3.1 Principles (must never be violated)
1. **One active business.** Every page shows data for the single business selected in the business switcher. No cross-business views.
2. **Customer privacy.** Customers are identified by `customer_id`. Names are always **masked**. Real name, phone, email, and address are never stored, shown, or exported. Search and filters use `customer_id`.
3. **No campaign spending cost.** No send-cost estimates or tracking anywhere. ROI (Pro and above) compares only against the platform fee (plan price).
4. **Plan beats role.** A feature the plan does not include shows a *locked / upgrade* state, never "access denied".
5. **Sales-goal success is measured only by Retention Sales from campaigns.** Non-sales goals have their own metrics and are never mixed in.
6. **English in a later development cycle.** Metric terms stay in English (CLV, RFM, Churn Rate …). The interface is fully in Indonesian for now; an English interface comes in a later development cycle.
7. **Never rely on color alone.** Status and direction always come with an icon or text.
8. **Plain language.** Numbers are always tied to Rupiah and to an action.

## 3.2 Interface standards
- Neutral theme; all colors come from design tokens (no hard-coded colors) so the product can be rebranded easily.
- Base text 16px, secondary 14px; **12px is the minimum**, used only for captions and short labels. Controls large enough for tablet touch.
- Icons: outline by default, filled for active or selected items. Vendor logos: monogram or text only.
- Layouts adapt to the **available content width**, so they stay tidy when the sidebar opens or closes.

## 3.3 Definition of Done (every page and feature)
- Meets the feature's acceptance criteria; all text is in Indonesian.
- Loading, empty, and error states exist and say what happened and what to do next.
- Gating is correct for role × plan (allowed / plan-locked / role-denied).
- Fully usable by keyboard; WCAG AA contrast; no meaning carried by color alone.
- Tidy at narrow (≈800px, stacked), medium (≈1000px), and wide (≥1400px) content widths.
- No errors or warnings in the console or application logs.

---

# 4. Definitions & metrics

## 4.1 Key terms
| Term | Definition |
|---|---|
| **customer_id** | The customer's identity everywhere in the interface. Format: `CUST-` followed by 6 digits (e.g. `CUST-000123`). |
| **Masked name** | Each word becomes its first letter plus `***` (`Amel Sari` → `A*** S***`). Only a visual aid. Real names are never stored; if a source sends one, it is masked on arrival and the original is discarded. |
| **RFM** | Recency (how recently they bought), Frequency (how often), Monetary (how much). |
| **BSP / Data source** | WhatsApp provider (Qiscus, Mekari Qontak, and others) / the POS, CRM, or ERP system that sends customers and transactions. |
| **Retention Sales** | Sales from **existing customers** (repeat order, cross-sell, winback). A first purchase is not Retention Sales. |
| **Tracking period** | A purchase counts as campaign-driven if it happens **within 7 days after the campaign message was delivered**. |

## 4.2 The 9 segments
Shown in this order in a 3×3 grid. The first 6 are **Active**; the last 3 are **Churn**.

| # | Segment | Group | Strategy |
|---|---|---|---|
| 1 | Champion | Active | Buys most often and most; keep without discounts |
| 2 | Loyal Customer | Active | Buys regularly; offer complementary products |
| 3 | Potential Loyalist | Active | New buyer with good volume; push toward membership |
| 4 | New Customer | Active | Just made a first purchase; keep with a satisfaction survey |
| 5 | Promising | Active | New and promising but passive; minimum-spend voucher |
| 6 | Need Attention | Active | High-value regular who comes less often |
| 7 | About to Sleep | **Churn** | Losing interest; emotional approach |
| 8 | At Risk | **Churn** | Former big spender; aggressive time-limited coupon |
| 9 | Hibernating | **Churn** | Asleep for a long time; periodic reactivation |

## 4.3 Overview metrics
**Snapshot** = current state, unaffected by the time range. **Range** = follows the time range. The range is chosen with the time-range selector (D9) on the Overview and on Reports; it defaults to the **last 30 days** (compared with the 30 days before).

| Metric | Definition | Type | Change shown as |
|---|---|---|---|
| Total Database (labelled "Total Customers") | Number of customers | Snapshot | % |
| Active Customer | Customers in the 6 Active segments | Snapshot | % |
| Churn Customer | Customers in the 3 Churn segments | Snapshot | % (inverted colors) |
| Retention Rate | Active Customer ÷ Total Database × 100 | Snapshot | points |
| CLV | Average lifetime value per customer (Rp) | Snapshot | % |
| Retention Sales | Sales from existing customers in the range (Rp) | Range | % |
| Potential Retention Sales | Estimated total money reachable through retention (Rp). Placeholder figure; the real formula will be provided by the Retensi team | Range | % |
| Churn Risk | Value lost if at-risk customers are left alone (Rp). Placeholder figure, as above | Range | % (inverted colors) |
| Total Campaign (labelled "Campaign Sent") | Number of sales campaigns in the range | Range | % |
| Campaign Success Rate | Completed campaigns that reached their own Retention Sales target ÷ completed campaigns that have a target | Range | points |
| Repeat Order Rate | % of customers who order again | Range | points |
| Avg Repeat Order Period | Average days between repeat orders | Range | % |
| Campaign Retention Sales | Retention Sales attributed to campaigns (Rp), plus its share of total | Range | % |

## 4.4 Change versus the previous range
- The **previous range** has the same length and ends right before the active range.
- Counts and money: `(current − previous) ÷ previous × 100`, shown as `%`. Ratios: `current − previous` (percentage points), shown with a `%` sign as in the Figma design; screen readers announce them as points.
- **Up is green and down is red, except churn metrics, which are inverted:** Churn Customer, Churn Risk, and the customer count of the three Churn segments (up is red, down is green).
- Direction is never shown by color alone: the value always carries a `+` or `−` sign, plus screen-reader text ("up" / "down"). The Overview shows the change on the same line as the number, without an arrow icon (per the Figma design); other pages may add an arrow icon.

## 4.5 Campaign attribution and success metrics
**Attribution.** A purchase is credited to a campaign when the customer's message was *delivered*, they bought within 7 days, and they are an existing customer. If several campaigns reached them, the **last** one before the purchase gets the credit.

**Sales goals** (Repeat Order, Cross-sell, Upselling, Replacement, Winback, Advisory):
| Metric | Formula |
|---|---|
| Campaign Retention Sales | Sum of credited purchases |
| Conversion Rate | Recipients who bought within the tracking period ÷ recipients whose message was delivered |
| Revenue per recipient | Campaign Retention Sales ÷ delivered recipients |
| Orders, average order value | Number of orders; total value ÷ orders |
| **Campaign Success Rate** | Completed campaigns reaching their own Retention Sales target ÷ completed campaigns that have a target |

A target is optional and set when the campaign is created (the system may suggest one from past campaigns; the user can change it). Campaigns without a target are not counted in Success Rate.

**Non-sales goals** are kept separate: never counted in Campaign Retention Sales or Success Rate, each with its own target (a count or a percentage).
| Goal | Success metrics |
|---|---|
| CSAT / Survey | Response rate (responses ÷ delivered); CSAT score (% of ratings 4–5) |
| Service Appointment | Booking rate (WhatsApp replies agreeing to book ÷ delivered); show-up rate (visited ÷ booked) |
| Delightful Experience | Visit rate (visited ÷ delivered); reply rate. Sales within 30 days may be shown as information only, never credited |

"Visited" = a Rp0 transaction recorded by the store cashier in the POS (a free service), linked through `customer_id`. A booking = a WhatsApp reply received through the BSP.

## 4.6 Product Lifecycle
Each product category has a **cycle** (days until a customer typically needs it again) and a **churn tolerance** (passive days after the due date before the customer is considered lost for that product).
- `due date` = purchase date + cycle. `churn deadline` = due date + tolerance.
- **Cycle status** per customer–product pair: *Not due* → *Time to rebuy* (from 7 days before the due date until the churn deadline) → *Past tolerance*. It is a **separate dimension** from the RFM segment.
- A customer whose product is **still within its cycle** is not offered a repeat or replacement of that same product (suppression).

---

# 5. Roles, plans & access

A user can belong to several businesses. The **role** and the **plan** can differ per business: plan, quota, and data belong to the business, not the user.

## 5.1 Roles
Exactly two roles. A business always has **at least one Admin** (the last Admin cannot be demoted or removed); all Admins are equal; deleting a business requires typing its name.

| Area | Admin | Operator |
|---|---|---|
| Overview, Segments, Customers, Reports, view campaigns | ✅ | ✅ |
| Create / edit / run campaigns; export | ✅ | ✅ |
| Integrations: view status | ✅ | 👁 view only |
| Integrations: connect, credentials, setup wizard | ✅ | ⛔ |
| Product Lifecycle catalog | ✅ edit | 👁 view only |
| Team members & roles; Plan & billing; Business profile and deletion | ✅ | ⛔ |
| Own profile | ✅ | ✅ |

## 5.2 Plan gating
✅ available · 🔒 locked (preview with upgrade prompt). Starter can still create campaigns with manually written messages.

| Feature | Starter | Pro | Enterprise |
|---|---|---|---|
| Overview, KPIs, 9 segments, campaign Retention Sales, active campaign summary (D12), "For you" cards (D13) | ✅ | ✅ | ✅ |
| BSP and POS/CRM/ERP integrations (multiple sources) | ✅ | ✅ | ✅ |
| Campaign wizard, manual messages, chat preview, rule-based lifecycle recommendations | ✅ | ✅ | ✅ |
| Campaign performance and retention reports | ✅ | ✅ | ✅ |
| AI message generation and AI persona (G5, G7); persona "Optimize with AI" (F5) | 🔒 | ✅ | ✅ |
| Next best action (D5) | 🔒 | ✅ | ✅ |
| ROI / Return on platform fee (I3); dual-layer report (I4) | 🔒 | ✅ | ✅ |
| Autonomous Journey tab (H1, placeholder) | 🔒 | ✅ | ✅ |
| Custom BI (I6) | 🔒 | 🔒 | ✅ |
| CDP contact limit | 10,000 | 100,000 | custom |
| AI messages per month | 10,000 | 100,000 | uncapped |

## 5.3 How access is evaluated
- Every check results in **allowed**, **plan-locked** (locked state with upgrade prompt), or **role-denied** ("contact your Admin" or read-only).
- **The plan is checked first**: if the plan lacks the feature, the result is plan-locked whatever the role.
- Locked-state prompt: Admin sees "View plans"; Operator sees "Request upgrade from Admin".
- Access rules live in one central place. For demos, the active plan and role can be switched manually.

---

# 6. Navigation & pages

**Main menu:** Overview · Customer Journey · Reports · Help · Settings. **Top bar:** business switcher (business + plan + role) and user menu (profile, log out). **Customer Journey** has four tabs: Segments · Customers · Campaigns · Autonomous Journey (a "Coming soon" placeholder, locked on Starter; the builder itself is Later); context such as the selected segment or filters carries across tabs.

Addresses are a **suggested structure**; the team may adapt them if hierarchy and carried context stay the same. All app pages require sign-in and an active business.

| Page | Suggested address | Features | Min. role | Min. plan |
|---|---|---|---|---|
| Log in · Sign up · Forgot password | `/login` `/register` `/forgot-password` | A1, A2 | public | – |
| Overview | `/overview` | D | any | – |
| Customer Segments · Segment Details | `/customer-journey/segments` · `/…/segments/[segmentId]` | E | any | – |
| Customers · Customer Details | `/customer-journey/customers` · `/…/customers/[customerId]` | F, K3 | any | – |
| Campaigns · Create Campaign · Campaign Details | `/customer-journey/campaigns` · `/…/campaigns/new` · `/…/campaigns/[campaignId]` | G | any (creating: can create campaigns) | – |
| Autonomous Journey (placeholder) | `/customer-journey/autonomous` | H1 | any | Pro |
| Campaign Report · Retention Report | `/reports/campaigns` · `/reports/retention` | I1, I2 | any | – |
| ROI Report | `/reports/roi` | I3 | any | Pro |
| Help Center | `/help` | J3 | any | – |
| Integrations · Request Integration Setup | `/settings/integrations` · `/settings/integrations/setup` | C | view: any · change: Admin | – |
| Product Lifecycle | `/settings/product-lifecycle` | K1 | view: any · change: Admin | – |
| Team Members · Plan & Usage | `/settings/members` · `/settings/plan` | B4–B6 | Admin | – |
| My Profile | `/settings/profile` | A3 | any | – |

---

# 7. Feature list & priority mapping

**P0** = in scope of this work · **P1** and **P2** = later phases (not included) · **Later** = not planned yet. Plan columns: ✅ available · 🔒 locked · – not applicable.

## 7.1 Priority summary
| Priority | Meaning | Count | Features |
|---|---|---|---|
| **P0** | In scope of this work | 54 | A1, A2, A3, B1, B4, B5, B6, B7, C1, C2, C3, C4, C5, C8, D1, D2, D3, D4, D5, D6, D7, D8, D9, D10, D11, D12, D13, E1, E2, E4, F1, F2, G1, G2, G3, G4, G5, G6, G7, G8, G10, G11, H1, I1, I2, I3, J1, J3, J5, K1, K3, K4, K5, K6 (K4: the filter only; creating the first business is part of A2) |
| P1 | Later phase, not included | 20 | B2, B3, C6, C7, C9, E3, E5, E6, F3, F4, F5, F6, G9, G12, I4, I5, J2, J4, K2, K4 (Overview summary only) |
| P2 | Later phase, not included | 2 | A4, A5 |
| Later | Not planned yet | 5 | G13, H2, I6, J6, K7 |

K4 is split on purpose: the filter is P0, the Overview summary is P1, so it appears in both lists but counts once in the P0 total.


## 7.2 Full feature list
| Module | ID | Feature | Priority | Starter | Pro | Enterprise |
|---|---|---|---|---|---|---|
| A. Account | A1 | Log in / log out | **P0** | ✅ | ✅ | ✅ |
|  | A2 | Sign up & password reset (incl. first business) | **P0** | ✅ | ✅ | ✅ |
|  | A3 | User profile | **P0** | ✅ | ✅ | ✅ |
|  | A4 | English interface & language preference | P2 | ✅ | ✅ | ✅ |
|  | A5 | Theme preference (light / dark / system) | P2 | ✅ | ✅ | ✅ |
| B. Workspace & access | B1 | Business switcher | **P0** | ✅ | ✅ | ✅ |
|  | B2 | Add another business | P1 | ✅ | ✅ | ✅ |
|  | B3 | Business profile | P1 | ✅ | ✅ | ✅ |
|  | B4 | Team member management | **P0** | ✅ | ✅ | ✅ |
|  | B5 | Roles & permissions (Admin / Operator) | **P0** | ✅ | ✅ | ✅ |
|  | B6 | Plan & usage | **P0** | ✅ | ✅ | ✅ |
|  | B7 | Plan gating & locked states | **P0** | ✅ | ✅ | ✅ |
| C. Integrations | C1 | Integration catalog (BSP, POS/CRM/ERP) | **P0** | ✅ | ✅ | ✅ |
|  | C2 | Self-serve connection + test | **P0** | ✅ | ✅ | ✅ |
|  | C3 | Integration Setup wizard (assisted) | **P0** | ✅ | ✅ | ✅ |
|  | C4 | Multiple connections | **P0** | ✅ | ✅ | ✅ |
|  | C5 | Connection status & health | **P0** | ✅ | ✅ | ✅ |
|  | C6 | Field mapping (RFM + item level) | P1 | ✅ | ✅ | ✅ |
|  | C7 | Manual sync & sync log | P1 | ✅ | ✅ | ✅ |
|  | C8 | Integration help | **P0** | ✅ | ✅ | ✅ |
|  | C9 | Disconnect / replace connection | P1 | ✅ | ✅ | ✅ |
| D. Overview | D1 | KPI: Customer database | **P0** | ✅ | ✅ | ✅ |
|  | D2 | KPI: Money & retention | **P0** | ✅ | ✅ | ✅ |
|  | D3 | KPI: Campaign & repeat order | **P0** | ✅ | ✅ | ✅ |
|  | D4 | 9 RFM segmentation grid | **P0** | ✅ | ✅ | ✅ |
|  | D5 | Next best action | **P0** | 🔒 | ✅ | ✅ |
|  | D6 | Change vs. previous range | **P0** | ✅ | ✅ | ✅ |
|  | D7 | Plan quota (sidebar plan card) | **P0** | ✅ | ✅ | ✅ |
|  | D8 | Campaign Retention Sales | **P0** | ✅ | ✅ | ✅ |
|  | D9 | Time-range filter (Overview and Reports) | **P0** | ✅ | ✅ | ✅ |
|  | D10 | First-time Overview (empty state, section 8.4.2) | **P0** | ✅ | ✅ | ✅ |
|  | D11 | Data-freshness badge (removed from the Overview in v1.6) | **P0** | ✅ | ✅ | ✅ |
|  | D12 | Active campaign summary | **P0** | ✅ | ✅ | ✅ |
|  | D13 | "For you" recommendation cards | **P0** | ✅ | ✅ | ✅ |
| E. Segments | E1 | Segment map (9 segments) | **P0** | ✅ | ✅ | ✅ |
|  | E2 | Segment details | **P0** | ✅ | ✅ | ✅ |
|  | E3 | Segment movement diagram | P1 | ✅ | ✅ | ✅ |
|  | E4 | "Create campaign for this segment" | **P0** | ✅ | ✅ | ✅ |
|  | E5 | Export segment (CSV) | P1 | ✅ | ✅ | ✅ |
|  | E6 | Segmentation rules (read-only) | P1 | ✅ | ✅ | ✅ |
| F. Customers | F1 | Customer list | **P0** | ✅ | ✅ | ✅ |
|  | F2 | Customer details | **P0** | ✅ | ✅ | ✅ |
|  | F3 | Segment history timeline | P1 | ✅ | ✅ | ✅ |
|  | F4 | Manual persona | P1 | ✅ | ✅ | ✅ |
|  | F5 | Persona "Optimize with AI" | P1 | 🔒 | ✅ | ✅ |
|  | F6 | Export customer list (CSV) | P1 | ✅ | ✅ | ✅ |
| G. Campaigns | G1 | Campaign list | **P0** | ✅ | ✅ | ✅ |
|  | G2 | Create-campaign wizard | **P0** | ✅ | ✅ | ✅ |
|  | G3 | Campaign goals (sales & non-sales) | **P0** | ✅ | ✅ | ✅ |
|  | G4 | Choose BSP | **P0** | ✅ | ✅ | ✅ |
|  | G5 | AI message generation | **P0** | 🔒 | ✅ | ✅ |
|  | G6 | Manual editor + chat preview | **P0** | ✅ | ✅ | ✅ |
|  | G7 | Persona for AI messages | **P0** | 🔒 | ✅ | ✅ |
|  | G8 | Trigger & schedule | **P0** | ✅ | ✅ | ✅ |
|  | G9 | WhatsApp templates | P1 | ✅ | ✅ | ✅ |
|  | G10 | Pre-run summary | **P0** | ✅ | ✅ | ✅ |
|  | G11 | Campaign details | **P0** | ✅ | ✅ | ✅ |
|  | G12 | Campaign actions (pause / resume / duplicate / archive) | P1 | ✅ | ✅ | ✅ |
|  | G13 | A/B test | Later | 🔒 | ✅ | ✅ |
| H. Autonomous Journey | H1 | Autonomous Journey tab (placeholder) | **P0** | 🔒 | ✅ | ✅ |
|  | H2 | Journey builder & monitor | Later | 🔒 | ✅ | ✅ |
| I. Reports | I1 | Campaign Report | **P0** | ✅ | ✅ | ✅ |
|  | I2 | Retention Report | **P0** | ✅ | ✅ | ✅ |
|  | I3 | ROI Report (Return on platform fee) | **P0** | 🔒 | ✅ | ✅ |
|  | I4 | Dual-layer report | P1 | 🔒 | ✅ | ✅ |
|  | I5 | Export & scheduled reports | P1 | ✅ | ✅ | ✅ |
|  | I6 | Custom BI | Later | 🔒 | 🔒 | ✅ |
| J. Cross-cutting | J1 | Locked / upgrade prompt | **P0** | ✅ | ✅ | – |
|  | J2 | Notifications | P1 | ✅ | ✅ | ✅ |
|  | J3 | Help Center | **P0** | ✅ | ✅ | ✅ |
|  | J4 | Request a consulting session | P1 | ✅ | ✅ | ✅ |
|  | J5 | Loading / empty / error states | **P0** | ✅ | ✅ | ✅ |
|  | J6 | Global search | Later | ✅ | ✅ | ✅ |
| K. Product Lifecycle | K1 | Lifecycle catalog | **P0** | ✅ | ✅ | ✅ |
|  | K2 | SKU → category mapping | P1 | ✅ | ✅ | ✅ |
|  | K3 | Cycle status per customer | **P0** | ✅ | ✅ | ✅ |
|  | K4 | "Due soon" filter (P0) · Overview summary (P1) | **P0 / P1** | ✅ | ✅ | ✅ |
|  | K5 | Rule-based lifecycle recommendations | **P0** | ✅ | ✅ | ✅ |
|  | K6 | Offer suppression | **P0** | ✅ | ✅ | ✅ |
|  | K7 | AI narrative & learned cycles | Later | 🔒 | ✅ | ✅ |

---

# 8. P0 feature requirements & acceptance criteria

## 8.1 A. Account & authentication
| ID | Acceptance criteria |
|---|---|
| A1 | Email and password with validation. Wrong credentials give a generic error that does not reveal which field is wrong. Success continues to business selection (B1). Log out ends the session and returns to Log in. |
| A2 | **Sign up:** name, email, password (+ confirmation); an email already in use shows an error on that field. **From an invitation link:** email prefilled and locked; the user joins the inviting business with the invited role automatically. **Without an invitation:** the user creates their first business (name, industry, plan) and lands on the Overview empty state. **Reset:** the same message is shown whether or not the email exists; an expired link offers a new one. |
| A3 | Name, email, avatar, change password (current, new, confirm), with success feedback. All roles. |

## 8.2 B. Workspace & access
| ID | Acceptance criteria |
|---|---|
| B1 | Shows each business's name, plan, and the user's role there. Switching reloads plan, role, and data; keeps the current page if allowed, otherwise goes to Overview; remembers the last business. |
| B4, B5 | Table of name, email, role, status (Active / Pending). Invite by email + role (starts Pending); change role; revoke with confirmation. Controls for the last Admin are disabled with an explanation. Admin only; Operator sees "contact your Admin". |
| B6 | Current plan and monthly price (Starter Rp5M, Pro Rp10M, Enterprise Rp20M). CDP contacts and AI messages used vs. limit with a progress bar; at 90% or more shows "Almost full" with icon and text. Plan comparison and "Request upgrade" (no payment). Admin only. |
| B7 | Locked state = blurred preview + plan badge + upgrade prompt (5.3), driven by central access rules. A manual plan/role switcher exists for demos. |

## 8.3 C. Integrations
| ID | Acceptance criteria |
|---|---|
| C1 | Two tabs. **WhatsApp BSPs:** Qiscus, Mekari Qontak, Halo AI, Barantum, Pancake, Cekat.AI, mimin, ivosights and others. **POS/CRM/ERP:** Microsoft Dynamics CRM, Salesforce, ESB, Moka, HubSpot, Oracle Cloud CX, Odoo, Majoo, SAP CX, Zoho CRM, Pipedrive and others. Vendors shown as monogram cards. |
| C2 | Credential/API form per vendor plus "Test connection" (simulated result). Failure shows an error and a Help button; success moves Connecting → Connected. Admin only. |
| C3 | Four steps: choose system → technical info and contact person → schedule → submit. Afterwards the connection shows "Awaiting Retensi team". Admin only. |
| C4, C5 | More than one data source **and** more than one BSP per business. Statuses: Not connected, Connecting, Connected, Syncing, Error, Awaiting Retensi team, each with last sync time and record count, shown with icon and text. |
| C8 | A Help button on every card and page (contact the team or open documentation). |

Operators see status only and get a "Request access from Admin" button.

## 8.4 D. Overview
**Purpose:** answer the three owner questions with **minimal** content. Figures cover the selected time range (D9; default **last 30 days**). **Layout, top to bottom** (matches the Figma "Overview" frame), on a soft brand-color gradient at the top of the page; each section heading has a brand-colored icon: "Customers & Retention" heading with the **time-range caption and selector** on the right (D9; no last-updated text) → 4×2 grid of D1 and D2 cards → "Customer Segmentation": 9 RFM cards (D4, 3×3) beside a tall **Actions** card (D5) as wide as one KPI card → "Campaigns and Sales": a card with the four D3 metrics (left, 300px) beside Campaign Retention Sales (D8, top right) and Active Campaigns (D12, bottom right) → "For you" recommendation cards (D13). There is no visible page title (a screen-reader heading remains). A business with nothing connected yet sees the First-time Overview instead (8.4.2, D10).

| ID | Acceptance criteria |
|---|---|
| D1 | Cards: Total Customers (= Total Database), Active Customer, Churn Customer, Customer Lifetime Value. Each card: icon, label, number, change. |
| D2 | Cards: Potential Retention Sales, Retention Sales, Churn Risk, Retention Rate. Rupiah is shown **in full, never abbreviated** (`Rp 5.500.000.000`). Metrics that need explaining (CLV, Potential Retention Sales, Retention Sales, Churn Risk, Retention Rate) carry a help icon (?) whose tooltip holds one short explanation. Number size is **the same on all KPI cards** and may shrink on narrow cards; numbers never overflow or get cut off. |
| D3 | One card in the "Campaigns and Sales" section with four metrics separated by dividers: Campaign Sent, Campaign Success Rate, Repeat Order Rate, Avg Repeat Order Period (shown as "N days"). Success Rate shows "N of M campaigns"; its value is always N ÷ M. |
| D4 | Nine cards in the order of 4.2, with a faint background tint per color group: name with color marker, customer count, percent of database as a small badge, change, Average trx, Sales contribution (all nine sum to 100%). No "Risk zone" marker (removed in v1.3). |
| D5 | **Locked on Starter.** Pro and above: top 3 recommendations: winback → At Risk; repeat order → Promising; satisfaction survey → Need Attention. Each shows customer count, segment, and **segment value** (customers × Average trx, a plain fact, **not** a prediction), plus a "Create campaign" button that opens the wizard prefilled with that goal and segment. Shown as the **Actions** card ("AI suggestions for your next step") beside the segment grid; each item is stacked to fit the narrow column: segment and customer count (small line), the action as the main line, segment value, then the button. Items are separated by dividers, not boxed. |
| D6 | Every KPI and segment card shows the change vs. the previous range per 4.4, including inverted colors for churn metrics. |
| D7 | **In the sidebar plan card, not on the Overview.** Plan name; CDP contacts and AI messages used vs. plan limits with a bar each ("unlimited" when the plan has no limit); at 90% or more the bar turns red and "Almost full" appears with an icon; Upgrade button. Collapsed sidebar: two progress rings with the same figures in a tooltip. Contacts used equals Total Database. |
| D8 | Amount, change, and share of total Retention Sales (number plus bar). **No** cost and no ROI. All plans. |
| D9 | **On the Overview (back in v1.6) and on Reports.** On the Overview it sits to the right of the "Customers & Retention" heading: a caption with the active and comparison ranges ("2 Sep – 1 Oct 2026 · compared with 3 Aug – 1 Sep 2026"), then separate buttons **Today · 7 days · 30 days · Custom Date**; the active one has a muted background. Custom Date shows From and To date fields. Dates cannot be after "today" or before 1 Jan 2025; if From passes To, it is corrected automatically. The selection is kept in the page address (shareable); an invalid value falls back to 30 days. Range metrics follow the selection; Snapshot metrics do not (their change values still do). |
| D10 | **First-time Overview (changed in v1.7).** While no data source and no BSP are connected and synced, the Overview keeps its normal page frame but shows the layout in 8.4.2: "For you" moved to the top, "Customers & Retention" with empty values, and **one combined empty-state card** in place of Customer Segmentation and Campaigns and Sales. The v1.6 checklist (connect a data source → connect a BSP → first sync) is **no longer a separate component**; those setup steps are the first "For you" cards. The empty-state card has a button to Integrations. Once the condition is met, the Overview switches to the normal layout (section 8.4). |
| D11 | **Removed from the Overview in v1.6**: the "Last updated on …" text is replaced by the time-range caption (D9). The last sync time per connection stays in Integrations (C4, C5). |
| D12 | **Active campaign** card: number of campaigns currently running, plus the top 3 with name, goal badge, sent progress ("1,840 of 2,000 sent" with a bar) and interim result: Campaign Retention Sales for sales goals, the goal's own metric (e.g. response rate) for non-sales goals, never mixed. "View all" links to Campaigns. When nothing is running: a short message and a "Create campaign" button. All plans. |
| D13 | **"For you" cards:** a horizontal carousel of 3–5 product-guidance cards, separate from Actions (D5), which are based on customer data. Heading "For you" with the number of cards, and previous/next arrows. Each card: one sentence of value (what the user gains), one call-to-action button, an illustration,. There is no dismiss button (per the Figma design). **Cards are chosen per active business** from the catalog in 8.4.1, in this priority order: setup → warnings → features not yet tried → learning → upgrade. A card disappears once its condition is met (e.g. a BSP gets connected). Upgrade cards follow 5.3 (Admin: "View plans"; Operator: "Request upgrade from Admin") and never show prices or sending costs. Admin-only actions (integrations, members, lifecycle catalog) are not shown to Operators. When no card qualifies, the section is hidden. Placement: **below the bottom cards in the normal Overview; at the very top, above "Customers & Retention", in the First-time Overview (D10, 8.4.2)**, where it stays visible (v1.7; v1.6 hid it). All plans. |

**Responsive rules (by available content width):** "For you" shows 3 cards per view when wide, 2 when medium, and 1 when narrow (swipe or arrows); KPI cards 1 → 2 → 4 columns (4 from about 900px); segment cards 1 → 2 → 3; the segment grid and the Actions card sit side by side when wide (Actions as wide as one KPI card and as tall as the grid) and stack when narrow; in "Campaigns and Sales" the D3 metrics card and the right column (Campaign Retention Sales, Active Campaigns) form two columns when wide, **with both sides the same height and no conspicuous empty space**, and stack in one column when narrow. The time-range caption and buttons wrap below the "Customers & Retention" heading when space runs out.

### 8.4.1 "For you" card catalog (D13)
| Card | Shows when | Call to action | Who / plan |
|---|---|---|---|
| Connect your data source | No data source connected. Shown as the **highlighted card** (dark green, white button) | Connect data source → Integrations | Admin · all plans |
| Connect a WhatsApp BSP | No BSP connected | Choose a BSP → Integrations | Admin · all plans |
| Connect another data source | Only one data source connected | Add a data source → Integrations | Admin · all plans |
| Set up Product Lifecycle | Lifecycle catalog is empty | Set up lifecycle → Product Lifecycle | Admin · all plans |
| Invite your team | Business has only one member | Invite members → Team Members | Admin · all plans |
| Plan quota almost full | CDP contacts or AI messages ≥ 90% of the limit | View plans / Request upgrade | Admin or Operator · all plans |
| Try RFM Journey | Journeys page never opened | Open Journey | All roles · all plans |
| Launch your first campaign | No campaign created yet | Create campaign → wizard | Roles that can create campaigns · all plans |
| AI personas & messages | Plan is Starter | View plans / Request upgrade | All roles · Starter only |
| See your ROI | Plan is Pro+ and the ROI report was never opened | Open ROI report | All roles · Pro+ |
| Learn the 9 RFM segments | Account is younger than 30 days | Read the guide → Help Center | All roles · all plans |
| Book a strategy session | Plan includes consulting (Pro: 1×/month) and none booked this month | Request a session | Admin · Pro+ |

Copy is short, plain language, and tied to a benefit; no prices, sending costs, or customer data appear on these cards.

## 8.4.2 First-time Overview (D10)
Shown to a business that has not yet connected and synced a data source and a BSP (typically right after sign-up, A2). Same shell, sidebar, topbar, and brand gradient as the normal Overview (section 8.4); matches the Figma frame "Overview – First Time User". **Layout, top to bottom:**

1. **"For you"** (D13) at the top. Setup cards come first, in this order: *Connect your data source* (highlighted card), *Connect a WhatsApp BSP*, then *Try RFM Journey* and the rest of the catalog (8.4.1) in the usual priority order. Three cards per view when wide, with the count badge and previous/next arrows as usual. Cards that need Admin rights are hidden from Operators (an Operator sees the remaining cards).
2. **Customers & Retention** heading with the same icon, and the same 4×2 grid of D1 and D2 cards (same labels, icons, and help icons). Every value shows a dash (`—`); **no change figures**. The period selector (D9) is **not shown**; in its place the caption reads "Numbers will appear after your first sync".
3. **One empty-state card** in place of both Customer Segmentation (D4, D5) and Campaigns and Sales (D3, D8, D12), with no section heading above it. Content, centered: a small illustration (database icon between two smaller icons), the title "Connect your Service Provider to unlock segments and campaigns", one short paragraph explaining that after the data source and WhatsApp Service Provider are connected and synced, Retensi groups customers into 9 RFM segments, suggests AI actions, and tracks campaign sales, three chips (*9 RFM segments*, *AI action suggestions*, *Campaign sales tracking*), a primary button **Connect your Service Provider** (to Integrations), and a text link "Need help? Open Help Center" (C8).

**Rules**
- The sidebar plan card (D7) is unchanged.
- **Operators** see the same layout; the primary button and the setup cards that need Admin rights are replaced by "Request access from Admin" (as in C2, C3).
- The state ends automatically (no dismiss, no manual switch) once the condition in D10 is met, and the Overview becomes the normal layout. Cards done in the meantime disappear from "For you" (D13).
- Copy in the design is in English; the P0 interface is Indonesian (2.3), so translate it at delivery.
- Responsive: "For you" and the KPI grid follow the rules above; the empty-state card keeps its content centered, and the chips wrap when narrow.

## 8.5 E. Segments & F. Customers
| ID | Acceptance criteria |
|---|---|
| E1 | Same nine cards as D4; clicking one opens Segment Details. |
| E2 | Definition and strategy (4.2); table of the segment's customers (`customer_id`, masked name, R/F/M scores, last purchase, data source); chart of customers moving in and out. |
| E4 | **Changed in v1.8: per-strategy campaigns.** "Create campaign" is no longer one button for the whole segment; each strategy in the Strategy tab (8.5.1) has its own **Create campaign** button that opens the wizard prefilled with the segment, the segment's goal, that strategy, and its message. Shown only to roles that can create campaigns. |
| F1 | Columns: `customer_id`, masked name, segment, RFM score, data source. **Search works on `customer_id` only.** Filters: segment, data source, period, **cycle status**. Sorting, pagination, filters kept in the page address, and loading/empty/error states. |
| F2 | Header shows `customer_id` and masked name. Contents: R/F/M scores, current segment, transaction history, CLV, message history, source system, and the **Product Cycle panel (K3)**. **No** phone, email, address, or real name anywhere. |

### 8.5.1 Segment Details drawer: Strategy tab (E2, E4)
Matches the Figma frames "Customer Journey 2 / Drawer - Strategy tab" and "… (locked: no BSP)". The drawer has a header (name, "Segment n of 9", group, four figures), then tabs **Strategy** and **Results**.

- **Goal:** a short heading ("Goal · Cross-sell") and **two short sentences** describing the goal and what it means for this segment. Plain text; no metric card.
- **Strategy campaign card:** a list of the segment's strategies (three), each with a title, a one-line description, and a **state**:
  - *Not started:* empty checkbox and a **Create campaign** button that opens the wizard prefilled (E4).
  - *Running:* checked box, **Running** tag, and a line such as "1 campaign running · 2,680 sent". No button, so a strategy is not run twice in parallel.
  - *Completed:* soft checked box, **Completed** tag, "N campaigns completed", and a **Run again** link that opens the wizard prefilled.
  - The box is a status indicator, not an input. A header pill shows progress ("2 of 3 started"). The state follows the campaigns created from that strategy, so a strategy is *Completed* only when all its campaigns have ended.
  - Strategies can be run in any order and in different weeks; the user creates one campaign at a time.
- **Persona card (Pro and above, G7):** listed beside the strategies, compact. Messages and persona variants are **previewed and edited in the wizard**, not in the drawer; the drawer has no Campaign message section.
- **Locked states:** Create campaign (and Run again) are disabled with a short reason when: no BSP is connected (notice "Connect a WhatsApp BSP to create campaigns." with a link to Integrations), the role cannot create campaigns, or the AI message quota is used up (Starter writes messages manually, so it is not blocked). The Results tab and the rest of the drawer stay readable.
- The v1 Segment Detail page (`/journeys`) is **not** changed by this.

## 8.6 G. Campaigns
Status flow: `draft → scheduled → running → completed`, plus `paused` (from running).

| ID | Acceptance criteria |
|---|---|
| G1 | Columns: name, goal, audience, status, sent, read, replied, and Campaign Retention Sales (sales goals) or the goal's own metric (non-sales). Status filter, search by name, and separate "Sales" and "Engagement" views. |
| G2 | Six-step wizard (below). Can open prefilled from E4, D5, or a lifecycle recommendation (K5). Drafts can be saved at any step. Only roles that can create campaigns. |
| G3 | **Sales:** Repeat Order, Cross-sell, Upselling, Replacement, Winback, Advisory. **Non-sales:** CSAT/Survey, Service Appointment, Delightful Experience. The goal decides the success metrics (4.5) and the type of target. |
| G4 | Chosen from connected BSPs. If none is connected, a button leads to Integrations and the wizard cannot continue. |
| G5, G7 | Pro and above: choose persona/tone → generate several variants → pick and edit one; AI message quota decreases. Starter: the button is locked with an upgrade prompt; manual writing still works. |
| G6 | Variables: `{product}` and `{date}`. WhatsApp-style preview with masked or sample names. Personalising with the customer's name is done by the BSP at send time and is not part of this scope. |
| G8 | By a fixed date (e.g. payday), N days after a purchase, at a product's due date, or send now. |
| G10 | Shows the **audience size** and **number of messages** for the chosen BSP. It must **never** show a cost or rate estimate, nor a predicted outcome. |
| G11 | Funnel *sent → delivered → read → replied → ordered* (plus *failed* when present), audience, and results by goal type: sales goals show Campaign Retention Sales, Conversion Rate, Revenue per recipient, Orders, average order value; non-sales goals show the metrics in 4.5. Shows the target and how much was reached. |

| Wizard step | Content and validation |
|---|---|
| 1. Goal | Choose one goal (required). |
| 2. Audience | A **segment**, *or* **customers due** for a product category (due within N days). Shows estimated size. **Suppression:** customers whose product is still within its cycle are excluded from repeat/replacement offers of that product, and the excluded count is shown. Audience must be greater than zero. |
| 3. BSP & channel | A connected BSP and a channel. WhatsApp is available; Email appears as a disabled option labelled "Coming soon". |
| 4. Message | Pro and above: pick persona → generate. Starter: write manually. Chat preview. A message is required. |
| 5. Trigger & schedule | Per G8; the date cannot be in the past. |
| 6. Review | Summary of goal, audience, BSP, message, schedule, and number of messages, plus an optional **target** (Retention Sales for sales goals; a count or percentage for non-sales goals). Then Save draft, Run, or Schedule, each with confirmation. |

## 8.7 H. Autonomous Journey, I. Reports, J. Cross-cutting, K. Product Lifecycle
| ID | Acceptance criteria |
|---|---|
| H1 | Fourth tab in Customer Journey. Pro and above: a "Coming soon" page that says what the feature will do. Starter: the same page as a locked state with upgrade prompt (J1). No builder or journey logic is part of this scope. |
| I1 | Comparison of campaigns (delivery, read, reply, order, revenue) in two tabs: **Sales campaigns** (Campaign Retention Sales, Conversion Rate, Revenue per recipient, Campaign Success Rate) and **Engagement campaigns** (non-sales metrics). Same time-range selector as D9. |
| I2 | CLV, Repeat Order Rate, Retention Rate, Churn, and Winback over time, plus the **Retention Sales trend per pillar** (repeat order, cross-sell, winback) as a chart with an equivalent data table for screen-reader users. |
| I3 | **Return on platform fee** = Campaign Retention Sales ÷ platform fee (monthly plan price × days ÷ 30, capped at 365 days), shown as `×` with its components. **No** sending cost. Locked on Starter. |
| J1 | Blurred preview, plan badge, and upgrade prompt, shown only when something is locked. |
| J3 | Help content, a way to contact the Retensi team, and contextual help buttons. |
| J5 | Loading (skeleton), empty, and error states on every page, in one consistent pattern. |
| K1 | Table of ID, name, cycle (days), tolerance (days), and default action; each business has its own catalog. Add, edit, delete by Admin; Operator view-only. Cycle and tolerance are whole numbers above 0. Initial demo content is chosen by the team (for example contact lenses, frames, eye exam). |
| K3 | A panel in Customer Details: product, purchase date, due date, churn deadline, and status (icon and text); one row per product. |
| K4 | A filter in the customer list and in the wizard audience: category + due within N days. |
| K5 | **Rule-based** (all plans, no AI): cycle status + default action produce a suggested goal, audience, and send time that opens the wizard prefilled. |
| K6 | As in wizard step 2. |

Lifecycle messages stay **generic** and never mention health or prescription data. Services (for example an eye exam) are catalog categories, and their transactions must be recorded in the POS.

---

# 9. Delivery milestones

Delivered in this order: M1 first (it affects every page); M4 → M5 → M6 are sequential because the campaign wizard needs segments, customers, and lifecycle.

| # | Milestone | Features | Accepted when |
|---|---|---|---|
| M1 | Foundation & access | Navigation (section 6), B1, B5, B7, J1 | Every page in section 6 opens (placeholders allowed); role × plan gating works; only Admin and Operator exist |
| M2 | Overview | D1–D13 (D9 on the Overview; D11 removed) | Meets section 8.4 and 8.4.1 |
| M3 | Account | A1–A3 | A user can sign up (also via invitation), create a first business, sign in, reset a password, and reach Overview |
| M4 | Segments & Customers | E1, E2, E4, F1, F2 | A user can go from Overview to a segment, to a customer, and to a prefilled campaign; no profile data is visible |
| M5 | Product Lifecycle | K1, K3, K4, K5, K6 | Cycle status appears in Customer Details; suppression works in the wizard |
| M6 | Campaigns | G1–G8, G10, G11, H1 | A campaign can be created, saved, run, and monitored; no cost element appears anywhere; the Autonomous Journey tab shows its placeholder (locked on Starter) |
| M7 | Reports | I1–I3, D9 | Sales and Engagement tabs work; the time-range selector works; ROI is locked on Starter |
| M8 | Settings | C1–C5, C8, B4–B6 | Data can be connected both ways; members can be managed; Operator is view-only |
| M9 | Polish | J3, J5; responsive layout and accessibility | Definition of Done (3.3) is met on every page in scope |
