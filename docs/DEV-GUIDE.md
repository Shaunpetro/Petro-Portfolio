# Developer guide: from a blank PC to continued updates
Path: docs/DEV-GUIDE.md

Windows 10 or 11, PowerShell. This file is in a public repo, so never put a password or key in it.

Live site: https://portfolio.petromalamule.workers.dev

| Part | When you need it |
|---|---|
| 1. Accounts | Once ever |
| 2. Install the tools | Once per PC |
| 3. Get the project | Once per PC |
| 4. First run and first publish | Once per PC |
| 5. Every update | Each time you change something |
| 6. Common changes | As needed |
| 7. Enquiry emails | Once ever |
| 8. Undo | When a release is wrong |
| 9. Package updates | Every few months |
| 10. Problems | When something fails |

In every command block, run one line at a time. If a line shows an error, stop and check part 10.

## 1. Accounts (once ever)
| Account | Address | Used for |
|---|---|---|
| GitHub | https://github.com | Stores the code |
| Cloudflare | https://dash.cloudflare.com/sign-up | Hosts the site |
| Google | The account that should receive enquiries | Sheet and emails |

Turn on two-step sign-in for all three and keep the recovery codes somewhere safe, not in this folder.

## 2. Install the tools (once per PC)
Press the Windows key, type `PowerShell`, press Enter.

```powershell
# Node.js, which runs the site tools
winget install --id OpenJS.NodeJS.LTS -e

# Git, which tracks changes
winget install --id Git.Git -e

# VS Code, the editor
winget install --id Microsoft.VisualStudioCode -e
```

If `winget` is not found, download the installers instead: https://nodejs.org (LTS), https://git-scm.com/download/win, https://code.visualstudio.com. Keep the default choices.

Close PowerShell, open it again, then:

```powershell
# let npm run in PowerShell (your user only; answer Y)
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned

# check: node must be 22.23.4 or higher, the others must print a number
node -v
npm -v
git --version
```

## 3. Get the project (once per PC)
In GitHub, open Settings, Emails, and copy your private noreply address for the second command.

```powershell
# tell Git who you are
git config --global user.name "Your Name"
git config --global user.email "your-noreply-address"

# download the project (the folder must not already exist)
git clone https://github.com/Shaunpetro/Petro-Portfolio.git C:\Dev\portfolio

# go into it and open it in VS Code
cd C:\Dev\portfolio
code .

# set the address visitors write to (stays on this PC, Git ignores it)
Add-Content .env "`nPUBLIC_CONTACT_EMAIL=your-address-here"
```

Already have the folder from before? Skip the clone, and run this once so it points at the current repository name:

```powershell
# point to the renamed repository
cd C:\Dev\portfolio
git remote set-url origin https://github.com/Shaunpetro/Petro-Portfolio.git
```

`docs/CONTENT.md` is private and is not on GitHub. Copy it to a new PC yourself and keep a backup.

## 4. First run and first publish (once per PC)
```powershell
# install exactly what the lockfile lists
cd C:\Dev\portfolio
npm ci

# preview: open the address shown, then press Ctrl+C to carry on
npm run dev

# make sure it builds
npm run build

# sign in to Cloudflare, then click Allow in the browser
npx wrangler login
```

Publish with `npm run deploy` only from an up to date `main` (part 5).

A brand new Cloudflare account is asked to register a `workers.dev` name on the first publish.

### Remove old projects (once, after the new address is checked)
The site is published as the project `portfolio`. Delete earlier copies only after https://portfolio.petromalamule.workers.dev shows the latest version.

```powershell
# remove the old addresses (an error saying it does not exist is fine)
npx wrangler delete --name petro
npx wrangler delete --name petro-portfolio
```

## 5. Every update
Change the two values at the top each time. Keep the same PowerShell window open to the end, or set them again.

```powershell
# go to the project
cd C:\Dev\portfolio

# name this update: branch and message
$b = "stage/05-contact-form"
$m = "feat(site): stage 05 contact form and emails"

# start from the latest main
git switch main
git pull

# make the branch (if it already exists, use: git switch $b)
git switch -c $b

# ONLY if you were sent a zip: unpack it over the project (check the file name)
Expand-Archive "$HOME\Downloads\portfolio-stage-05.zip" . -Force

# this stage only: remove files that were replaced
git rm --ignore-unmatch public/work/isentinel.webp docs/RULES.md src/components/Tabs.astro src/components/Gallery.astro

# ONLY if you are editing yourself: make the changes now, and save the files
code .

# install exactly what the lockfile lists
npm ci

# preview: check computer and narrow window, light and dark, then Ctrl+C
npm run dev

# make sure it builds
npm run build

# read the list of changed files before saving them
git status

# save and upload the branch
git add .
git commit -m $m
git push -u origin $b

# merge into main as one commit
git switch main
git merge --squash $b
git commit -m $m
git push

# publish the live site
npm run deploy

# remove the finished branch
git branch -D $b
git push origin --delete $b
```

After publishing, open the live site on your phone and press Start a project once.

To check on your phone before publishing, run `npm run dev -- --host` and open the Network address on a phone using the same Wi-Fi.

## 6. Common changes
| Change | File |
|---|---|
| Add a piece to the work wheel | Put a `.webp` image in `public/work`, add a line in `src/data/work.js` |
| Case studies, hero paths, services, skills, experience | `src/data/profile.js` |
| Automation steps | `src/components/Workflow.astro` |
| Contacts and web address | `src/config.js` |
| Email address on the site | `.env` |
| Headline and About text | `src/pages/index.astro` |
| Colours and layout | `src/styles/site.css` |

Name images in lowercase with hyphens. Get permission before publishing a client's name or photo.

To redraw the reception or the link preview image you also need Python:

```powershell
# once per PC: install Python and the image library, then reopen PowerShell
winget install --id Python.Python.3.12 -e
py -m pip install pillow

# redraw
cd C:\Dev\portfolio
py scripts/draw.py
py scripts/og.py
```

`scripts/images.py` and `scripts/logos.py` record how the first images were made and need the original files to run.

## 7. Switch on the enquiry form (once ever)
Until this is done the form sends by WhatsApp. After it, the form submits on the page, saves the lead in a Google Sheet, emails you the details and emails the prospect a reply that fits the service they chose.

In the browser:
1. Sign in to the Google account that should receive enquiries and open https://script.google.com
2. New project. Delete what is there, paste all of `apps-script/Code.gs`. Check that `OWNER` at the top is that account. Save.
3. Pick `setup` in the function list, press Run, and allow the permissions.
4. Deploy, New deployment, type Web app. Execute as: Me. Who has access: Anyone. Copy the Web app URL (it ends in /exec).

Then in PowerShell, with your URL in place of the placeholder:

```powershell
cd C:\Dev\portfolio
# add the form address to the local settings file
Add-Content .env "`nPUBLIC_FORM_URL=PASTE-THE-URL-HERE"
# publish
npm run deploy
```

Send yourself a test from the live site. When you answer someone, change Status in the sheet from New to Replied, or they get a check-in after a day.

After editing Code.gs later: Deploy, Manage deployments, edit, New version. The URL stays the same.

A free Google account can email 100 recipients a day, about 50 enquiries.

## 8. Undo
Fastest: Cloudflare dashboard, Workers and Pages, petro, Deployments, roll back. Then fix the code:

```powershell
# reverse the last commit on main and publish again
cd C:\Dev\portfolio
git switch main
git pull
git revert --no-edit HEAD
git push
npm run deploy
```

To throw away edits you have not committed (this cannot be undone):

```powershell
# look first
git status

# discard changes to tracked files
git restore .
```

## 9. Package updates
Do this as its own update (part 5, without the zip and editing lines), and only take releases at least two weeks old.

```powershell
# see what is newer
npm outdated

# update one package to an exact version (replace x.y.z)
npm install astro@x.y.z --save-exact

# if npm lists install scripts that need approval, check the names, then
npm install-scripts ls
```

A new package or service needs sign-off first (rule 19). Do not run `npm audit fix --force`.

## 10. Problems
| You see | Do |
|---|---|
| `npm.ps1 cannot be loaded` | Run the `Set-ExecutionPolicy` line in part 2 |
| `node`, `npm` or `git` not recognized | Close and reopen PowerShell; if still so, reinstall |
| Missing `package.json` | Run `cd C:\Dev\portfolio` |
| `destination path already exists` | You already have the project: skip the clone |
| `a branch named ... already exists` | `git switch $b` |
| `git pull` refuses because of local changes | `git stash`, `git pull`, `git stash pop` |
| Port already in use | Close the other window, or use the new address shown |
| Strange build errors | Delete `node_modules`, `.astro` and `dist`, then `npm ci` |
| `transport was disconnected` during `npm run dev` | Harmless if the page loads. Otherwise restart it |
| `404 /json/version` | Harmless |
| `npm audit` warnings | See backlog B12 |
| No email link on the live site | `.env` is missing on the PC that published |

## Change log
Add a line for every change of setup or direction.

| Date | Change |
|---|---|
| 2026-12-26 | Guide created. Hosting moved from Vercel to Cloudflare. Page redesigned; three removed |
| 2026-12-27 | Gallery, monogram and reception drawing added. Form URL moved to `src/config.js` |
| 2026-12-28 | Responsive fixes, new sections, rules, `.env` address, automation sequence, security headers, new web address |
| 2026-12-28 | Guide rewritten to cover blank PC to continued updates |
