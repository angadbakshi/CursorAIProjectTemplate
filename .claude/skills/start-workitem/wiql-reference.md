# WIQL Reference — Azure DevOps Work Item Query Language

## Basic Syntax
```sql
SELECT [Field1], [Field2]
FROM WorkItems
WHERE [System.TeamProject] = @project
  AND [System.WorkItemType] IN ('User Story', 'Bug', 'Task')
  AND [System.State] NOT IN ('Closed', 'Removed')
ORDER BY [System.ChangedDate] DESC
```

## Common Field Names
| Display Name | WIQL Field Name |
|---|---|
| ID | `[System.Id]` |
| Title | `[System.Title]` |
| Work Item Type | `[System.WorkItemType]` |
| State | `[System.State]` |
| Assigned To | `[System.AssignedTo]` |
| Area Path | `[System.AreaPath]` |
| Iteration Path | `[System.IterationPath]` |
| Description | `[System.Description]` |
| Acceptance Criteria | `[Microsoft.VSTS.Common.AcceptanceCriteria]` |
| Priority | `[Microsoft.VSTS.Common.Priority]` |
| Story Points | `[Microsoft.VSTS.Scheduling.StoryPoints]` |
| Steps to Reproduce | `[Microsoft.VSTS.TCM.ReproSteps]` |
| Tags | `[System.Tags]` |
| Parent | `[System.Parent]` |

## Common Queries

### My Active Work Items
```sql
SELECT [System.Id], [System.Title], [System.WorkItemType], [System.State]
FROM WorkItems
WHERE [System.AssignedTo] = @me
  AND [System.State] IN ('Active', 'In Progress', 'Committed')
ORDER BY [Microsoft.VSTS.Common.Priority] ASC
```

### Current Sprint Items
```sql
SELECT [System.Id], [System.Title], [System.WorkItemType], [System.State]
FROM WorkItems
WHERE [System.IterationPath] = @currentIteration('[Project]\Iteration')
  AND [System.TeamProject] = @project
ORDER BY [System.WorkItemType], [Microsoft.VSTS.Common.Priority]
```

### Bugs by Priority
```sql
SELECT [System.Id], [System.Title], [System.State], [Microsoft.VSTS.Common.Priority]
FROM WorkItems
WHERE [System.WorkItemType] = 'Bug'
  AND [System.State] NOT IN ('Closed', 'Resolved')
ORDER BY [Microsoft.VSTS.Common.Priority] ASC, [System.ChangedDate] DESC
```

### Children of a Work Item
```sql
SELECT [System.Id], [System.Title], [System.State]
FROM WorkItemLinks
WHERE ([Source].[System.Id] = {parent-id})
  AND [System.Links.LinkType] = 'System.LinkTypes.Hierarchy-Forward'
  AND [Target].[System.WorkItemType] IN ('Task', 'User Story')
MODE (Recursive)
```

## Operators
| Operator | Usage |
|---|---|
| `=` | Exact match |
| `<>` | Not equal |
| `IN (...)` | In list |
| `NOT IN (...)` | Not in list |
| `CONTAINS` | Text contains |
| `CONTAINS WORDS` | Full-text search |
| `UNDER` | Area/iteration path hierarchy |
| `@me` | Current user |
| `@project` | Current project |
| `@today` | Today's date |
| `@currentIteration` | Current sprint |

## State Transitions (typical)
```
Story:  New → Active → In Review → Closed
Bug:    New → Active → Resolved → Closed  (or → Won't Fix)
Task:   To Do → In Progress → Done
```
