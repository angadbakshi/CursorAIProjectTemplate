# Skill: daily-standup

## Trigger
`/daily-standup` or `morning update` or `what did I work on yesterday?`

## Purpose
Generate a structured daily standup update by combining git log history with ADO work item status. Saves 5-10 minutes of morning context-gathering.

## Workflow

### Step 1 — Git Activity (Yesterday)
```bash
git log --oneline --since="yesterday 6am" --until="today 6am" --author="$(git config user.email)"
git log --oneline --since="2 days ago" --until="yesterday 6am" --author="$(git config user.email)"
```
Extract: commits made, files changed, branches worked on.

### Step 2 — ADO Work Items (Active)
Use ADO MCP to query:
```sql
SELECT [System.Id], [System.Title], [System.State]
FROM WorkItems
WHERE [System.AssignedTo] = @me
  AND [System.State] IN ('Active', 'In Progress', 'In Review')
ORDER BY [Microsoft.VSTS.Common.Priority] ASC
```

### Step 3 — Check Work Item Folders
For each active ADO work item, check `workitems/{id}/progress.md` for recent notes.

### Step 4 — Blockers Check
Look for:
- Any failing tests in recent runs (`workitems/*/test-results.md`)
- Any gap analysis that flagged BLOCKED status
- Any open questions in `tasks/todo.md` marked as blocked

### Step 5 — Generate Standup

Output a formatted standup in team-friendly format:

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
DAILY STANDUP — {Date} {Day of Week}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

YESTERDAY:
  • ADO-{id}: {what was done} — {n commits, n files}
  • ADO-{id}: {what was done}

TODAY:
  • ADO-{id}: {what's planned} — next: {next step from plan.md}
  • ADO-{id}: {what's planned}

BLOCKERS:
  • {blocker description} — needs: {who/what}
  (or "No blockers")

NOTES:
  • PRs in review: {list if any}
  • Deploys planned: {list if any}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Copy-paste ready for Teams/Slack standup channel.
```

### Optional: Post to Teams/Slack
If messaging MCP is configured, offer to post the standup to the team channel.
Always ask for confirmation before posting. Never post automatically.
