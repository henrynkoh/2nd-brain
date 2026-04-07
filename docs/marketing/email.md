# Email — templates (1:1 and broadcast)

Use **merge tags** (`{{first_name}}`, `{{company}}`) per your ESP. Keep **CAN-SPAM** compliant: physical address, unsubscribe.

Disclaimers: [ADS-DISCLAIMERS.md](./ADS-DISCLAIMERS.md)

---

## 1. Cold outreach (accelerator / community partner)

**Subject:** 7-day “second brain” cohort for Seattle founders — syllabus?

**Body:**

Hi {{first_name}},

We run a **professional education** week for **early-stage Seattle teams**: a **Markdown vault** with **Obsidian** + **Claude** to turn scattered notes into a linked wiki—**no vector database** required on day one. Concepts align with `{{video_url}}`.

If {{org_name}} serves founders who drown in **Slack + chat threads**, happy to share a **one-page outline**. Educational only—not a consulting engagement.

Worth 15 minutes?

{{facilitator_name}}  
{{signup_url}}

---

## 2. Lead magnet delivery (“prompt pack”)

**Subject:** Your CLAUDE.md + prompt starters (educational)

Hi {{first_name}},

Here’s the link: `{{app_url}}/prompts`

**Please read:** Use **non-sensitive** sample docs only. Verify **Anthropic** and **Obsidian** terms for your organization. This is **training material**, not a security review.

Reply **COHORT** if you want the full **7-day** schedule.

{{facilitator_name}}

---

## 3. Registration / receipt

**Subject:** Confirmed — Seattle Second Brain Week

Hi {{first_name}},

You’re registered for **Seattle Second Brain Week** (educational cohort).

**Before Day 1:**  
- Install **Obsidian** and create an empty vault folder.  
- Confirm **Claude** access (account or Projects).  
- Bring **one** non-sensitive doc (article, one-pager, or outline) for ingestion practice.

**Site:** `{{app_url}}`  
**Docs:** Quickstart & Tutorial in the repository `docs/` folder.

This program is **not** affiliated with Anthropic, Obsidian, or YouTube. **Outcomes vary.**

— {{facilitator_name}}

---

## 4. Waitlist / interest

**Subject:** You’re on the list — Seattle Second Brain Week

Thanks, {{first_name}}. We’ll email when the next **greater Seattle** cohort opens.  
Curriculum preview: `{{app_url}}`  
Reference: `{{video_url}}`

Unsubscribe: {{unsubscribe_url}}

---

## 5. Post–Day 7 alumni nudge

**Subject:** Monthly lint day — 20 minutes

Hi {{first_name}},

Quick win: open **`/prompts`** → run the **weekly lint** prompt on your vault; fix **three** broken links or duplicates.

Educational reminder: verify sensitive data stays out of shared chats.

`{{app_url}}/prompts`

---

## 6. Internal team forward (for participants to CC legal)

**Subject:** FYI — external cohort uses Claude + Obsidian (non-prod samples only)

Team — I’m joining a **Markdown wiki** cohort. I will **not** paste **customer PII**, **unpublished financials**, or **credentials** into shared prompts. I’ll use **redacted** or **public** sources for exercises.
