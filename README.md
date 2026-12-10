# Portfolio sample for AWS Amplify

This sample works with AWS Amplify.

A portfolio site built with Vite, React, and React Router, ready to deploy with AWS Amplify. Clone it, deploy it to a live URL, then make it yours by editing two JSON files and swapping in your own images.

The site has four pages: home, projects, one page for each project, and about. It has no backend and no API keys, so it fits in the free AWS Amplify Basic plan.

## What you need

- **An AWS account.** A new account on the free plan works. If you signed up with Google or GitHub, your account is a project with one AWS Region. To find it, open AWS Settings and choose **View all projects**, **Overview**, **Additional Info**.
- **Node.js 22.22 or later and npm 10 or later.** Check with `node --version` and `npm --version`. React Router 8 needs Node.js 22.22 or later. Amplify builds your site on Node.js 24, so Node.js 24 on your computer matches the build.
- **The latest AWS CLI v2.** AWS Amplify commands live in the AWS CLI as `aws amplifygen3`. If `aws amplifygen3 help` says `invalid choice`, [update the AWS CLI](https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html?trk=551ca555-cacd-46b2-b208-a024c643765c&sc_channel=el).
- **Git**, to clone this repository.
- **Optional: a coding agent** such as Kiro, Claude Code, Codex, or Cursor, with the Agent Toolkit for AWS. See [Deploy with a coding agent](#deploy-with-a-coding-agent).

## Run it on your computer

```bash
git clone https://github.com/sdahal1/portfolio-sample-aws-amplify.git
cd portfolio-sample-aws-amplify
npm install
npm run dev
```

Open the URL that Vite prints, usually `http://localhost:5173`.

## Deploy with the AWS CLI

1. Sign in to AWS. A browser window opens. Use your project's Region, and pick a profile name such as `amplify-project`.

   ```bash
   aws configure set region us-east-2 --profile amplify-project
   aws login --region us-east-2 --profile amplify-project
   export AWS_PROFILE=amplify-project
   ```

   Replace `us-east-2` with your Region. `export` points this terminal window at the profile. Run it again in each new terminal window.

2. Check that you're signed in and that the CLI can reach Amplify.

   ```bash
   aws sts get-caller-identity
   aws amplifygen3 app list
   ```

   In a new account, `app list` prints `No apps found in this account and region.` If you get `explicit deny in a service control policy`, your CLI is using a Region your project doesn't allow. Check the Region in step 1.

3. Build the site locally to catch errors before you deploy.

   ```bash
   npm run build
   ```

4. Deploy to the `preview` environment.

   ```bash
   aws amplifygen3 deploy
   ```

   The first deploy creates the app in your account from the settings in `amplify.jsonc`. When it finishes, open the URL on the `Visit:` line of the output.

5. When you're happy with the preview, deploy to `production`.

   ```bash
   aws amplifygen3 deploy --env production
   ```

## See the 404 on refresh, then fix it

Open your preview URL, go to **Projects**, and refresh the page. It works because of one line in `amplify.jsonc`:

```jsonc
"spa_fallback": "/index.html"
```

This site has only one HTML page, `index.html`. React Router decides which page to show in the browser. When you refresh `/projects`, Amplify looks for a file at that path, finds none, and serves `index.html` because of `spa_fallback`.

To see what happens without it:

1. Comment out the line: `// "spa_fallback": "/index.html"`
2. Run `aws amplifygen3 deploy`.
3. Open your new preview URL, go to **Projects**, and refresh. You get a plain `Not Found` page.
4. Remove the `//`, and deploy again. Refresh works again.

## Make it yours

The site shows a sample student, Jordan Lee. Replace the sample content with yours:

- Edit `src/data/profile.json` for your name, headline, bio, skills, timeline, email, and links.
- Edit `src/data/projects.json` for your projects. Each project's `slug` becomes its URL, such as `/projects/weather-app`. Set `"featured": true` to show a project on the home page. Add `liveUrl` and `sourceUrl` to show buttons on the project page.
- Replace the images in `public/images/`. Project images look best at 1200 by 800 pixels, and the portrait at a square size such as 480 by 480. Update `image` and `imageAlt` in `projects.json`, and `avatar` in `profile.json`, if you change the file names.
- To change the colors or font, edit the variables at the top of `src/styles.css`.
- Run `aws amplifygen3 deploy` again. Your changes go live in seconds.

## Deploy with a coding agent

1. Set up the Agent Toolkit for AWS. It gives your agent AWS skills, including the AWS Amplify skill, and connects it to the AWS MCP Server. Give your agent this prompt, with your project's Region. If you signed up with an email address instead of Google or GitHub, use `The advanced AWS experience`.

   ```text
   Set up Agent Toolkit for AWS by following instructions:

   https://raw.githubusercontent.com/aws/agent-toolkit-for-aws/refs/heads/main/setup-instructions/setup.md

   Your AWS Region is: us-east-2

   AWS experience: The new AWS experience
   ```

   The agent asks you for a profile name, opens a browser window for you to sign in, and runs a setup wizard.

2. Check that the AWS Amplify skill is installed and up to date.

   ```bash
   aws agent-toolkit update-skill --skill-name aws-amplify --region us-east-1
   ```

   You should see `aws-amplify is already up to date`. If it isn't installed, run `aws agent-toolkit add-skill --skill-name aws-amplify --region us-east-1`. The Agent Toolkit commands run only in `us-east-1`. Your app can still deploy to your own Region.

3. Restart your agent, open it in this folder, and use a prompt from [PROMPT.md](PROMPT.md).

If your agent reports `list index out of range` from `aws amplifygen3 help`, the install is fine. Some agent shells set `PAGER` to an empty value, and the help page fails on it. Use `aws amplifygen3 app list` to check the install instead.

## What it costs

AWS Amplify subscribes your account to the Basic plan, which is $0 a month. Amplify never bills you on Basic. When you use up one of its monthly allowances, that part of your app pauses until next month. Builds count against the plan's compute allowance. For the allowances, see [Pricing and spend limits](https://docs.aws.amazon.com/amplify/latest/userguide/pricing.html?trk=551ca555-cacd-46b2-b208-a024c643765c&sc_channel=el).

## Clean up

To delete the app and both of its environments, run the following command. You can't undo it.

```bash
aws amplifygen3 app delete --app amplify-portfolio-starter --yes
```

If you renamed the app in `amplify.jsonc`, use that name instead.

## Project structure

```text
amplify.jsonc          Amplify build settings and spa_fallback
index.html             The one HTML page that Vite builds
public/images/         Portrait and project images
src/main.jsx           Starts React and React Router, loads the font
src/App.jsx            The routes
src/pages/             One component for each page
src/components/        Layout, project rows, tech tags, and social links
src/data/              Your profile and projects
src/styles.css         Design tokens and styles
```

The font is [Bricolage Grotesque](https://fonts.google.com/specimen/Bricolage+Grotesque?trk=551ca555-cacd-46b2-b208-a024c643765c&sc_channel=el) (SIL Open Font License), installed with Fontsource. The icons are from [Phosphor Icons](https://phosphoricons.com/?trk=551ca555-cacd-46b2-b208-a024c643765c&sc_channel=el) (MIT License). The images are SVG illustrations made for this starter.

## Support

This is sample code, provided "as is." It is not an Amazon supported project and is not officially supported by Amazon.

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE).
