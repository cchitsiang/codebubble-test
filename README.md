# CodeBubble Test Repo

A small test repo for exercising every CodeBubble UI state with Claude Code.

## Test Scenarios

Run each prompt in Claude Code to trigger the corresponding UI state in CodeBubble.

### 1. Thinking (user message sent, Claude generating)
Just send any message — Claude will think before responding.

### 2. Tool Execution — Read (auto-approved, shows Working)
```
read the contents of README.md
```

### 3. Tool Execution — Bash (needs approval, shows ApprovalBar)
```
run ls -la in this directory
```

### 4. Tool Execution — Write (needs approval)
```
create a file called hello.txt with the content "Hello from CodeBubble test"
```

### 5. Tool Execution — Edit (needs approval)
```
add a new line "## License" at the end of README.md
```

### 6. Tool Execution — Grep (auto-approved)
```
search for the word "test" in all files
```

### 7. AskUserQuestion (shows QuestionBar)
```
I want to set up a new project. Ask me what programming language I want to use, with options: Python, TypeScript, Go, Rust
```

### 8. Long-running Bash (shows Working for extended time)
```
run sleep 30 && echo done
```

### 9. Multiple tool calls in sequence (rapid status changes)
```
read README.md, then create a file called test.txt with today's date, then list all files
```

### 10. Completion (Working → Idle, shows completion card with last message)
```
what is 2 + 2?
```

### 11. Bypass Permission Mode
Start Claude with: `claude --dangerously-skip-permissions`
Then run any Bash command — should show Working, not Waiting.

### 12. Session with git branch info
```
what branch am I on?
```
