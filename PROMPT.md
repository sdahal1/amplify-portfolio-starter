# Prompts for your coding agent

These prompts work with any coding agent that can run terminal commands and load skills, such as Kiro, Claude Code, Codex, or Cursor. Set up the Agent Toolkit for AWS first. See [README.md](README.md#deploy-with-a-coding-agent).

## Deploy to preview

```text
Deploy this app to AWS Amplify and give me the preview URL.
Build it locally with npm run build first.
Don't deploy to production unless I say yes.
```

## See the 404 on refresh, then fix it

```text
Comment out the spa_fallback line in amplify.jsonc and deploy to preview.
Give me the new preview URL so I can refresh /projects and see the 404.
```

```text
Put the spa_fallback line back in amplify.jsonc, deploy to preview again,
and explain why refreshing /projects works now.
```

## Make it yours

```text
Update src/data/profile.json with my name and a short bio: <your details>.
Then deploy to preview and give me the URL.
```

## Go to production

```text
Deploy this app to the production environment and give me the production URL.
```

Your agent asks you to confirm before it deploys to production.

## Clean up

```text
Delete my AWS Amplify app for this project.
```

Your agent asks you to confirm before it deletes the app.
