# CodeBubble Test Prompts

Test prompts to exercise every CodeBubble UI state. Run each in Claude Code from this repo.

## Setup

```bash
cd /Users/cs/Workspaces/wterm/codebubble-test
claude
```

---

## 1. Thinking → Idle (completion card)

```
what is 2 + 2?
```

**Expected**: Thinking (green mascot) → Idle + completion card showing the answer.

---

## 2. Read tool (auto-approved → Working)

```
read the contents of README.md
```

**Expected**: Working (Read is always auto-approved, no ApprovalBar).

---

## 3. Bash tool (needs approval → ApprovalBar)

```
run this command: npm init -y
```

> **Note**: Claude Code auto-approves safe read-only commands (ls, cat, git status, etc.) internally without firing PermissionRequest. Use commands that modify state to trigger the ApprovalBar.

**Expected**: ApprovalBar pops up showing `! Bash` with `$ npm init -y` command. Allow/Deny/Always buttons visible. ⌘⇧A to approve, ⌘⇧D to deny.

Other commands that trigger approval:
- `run curl -o test.html https://example.com`
- `run npm install express`
- `run touch /tmp/codebubble-test-marker`

---

## 4. Write tool (needs approval)

```
create a file called hello.txt with the content "Hello from CodeBubble test"
```

**Expected**: ApprovalBar showing `! Write` with file path.

---

## 5. Edit tool (needs approval)

```
add a new line "## License" at the end of README.md
```

**Expected**: ApprovalBar showing `! Edit` with file path.

---

## 6. Grep tool (auto-approved → Working)

```
search for the word "test" in all files
```

**Expected**: Working (Grep is always auto-approved).

---

## 7. AskUserQuestion (QuestionBar with options)

```
I want to set up a new project. Ask me what programming language I want to use, with options: Python, TypeScript, Go, Rust
```

**Expected**: QuestionBar with `?` prefix, question text, and clickable option buttons. Click an option or press Skip.

---

## 8. Long-running Bash (sustained Working state)

```
run sleep 30 && echo done
```

**Expected**: ApprovalBar for Bash → approve → Working state sustained for ~30 seconds → Idle + completion card.

---

## 9. Multiple tools in sequence (rapid transitions)

```
read README.md, then create a file called test.txt with today's date, then list all files
```

**Expected**: Working (Read) → ApprovalBar (Write) → approve → Working → ApprovalBar (Bash) → approve → Working → Idle.

---

## 10. Git branch detection

```
what branch am I on?
```

**Expected**: ApprovalBar for Bash `git branch` (or Working if Bash git is in allow list). Session card should show git branch.

---

## 11. Debug/fix flow (multiple Edit approvals)

```
fix all the bugs in src/buggy.js
```

**Expected**: Multiple ApprovalBar popups for Edit as Claude fixes each bug. Approve each one.

---

## 12. Bypass permission mode

Start a new Claude session with bypass:

```bash
claude --dangerously-skip-permissions
```

Then run:

```
run echo "hello" && ls -la && cat README.md
```

**Expected**: All tools show as Working (green), never Waiting. No ApprovalBar — bypass mode means no approval needed.

---

## 13. Free-text question (QuestionBar with text input)

```
ask me what my name is, don't provide options
```

**Expected**: QuestionBar with `?` prefix, question text, and a text input field + Submit button (no option buttons).

---

## 14. Idle session (no activity)

Just leave Claude sitting at the prompt without typing anything.

**Expected**: Session shows in Idle group with sleep mascot.

---

## 15. Session card tap (expand last message)

After any completed exchange, hover the panel and tap a session card.

**Expected**: Card expands inline showing the last assistant message (up to 8 lines). Tap again to collapse.

---

## 16. Terminal jump

Click the terminal icon (⌨) on any session card.

**Expected**: macOS switches to the terminal window/tab where that Claude session is running.

---

## 17. Completion card auto-dismiss

After a quick prompt like `what is 2 + 2?`, wait for the completion card.

**Expected**: Completion card appears showing the answer, auto-dismisses after ~5 seconds, panel collapses.

---

## 18. Multiple sessions

Open Claude in two different terminal tabs/windows in this repo.

**Expected**: Both sessions appear in the session list. STATUS tab groups them by state. NEWEST tab sorts by recency.
