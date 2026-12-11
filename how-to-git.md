# GitHub Team Workflow Guide

**User:** Anonymous  
**Created:** 12/11/2026 13:13:07  
**Updated:** 12/11/2026 13:14:17  
**Exported:** 12/11/2026 13:19:41  
**Link:** [https://chatgpt.com/c/6b1ba98a-4aa4-83ec-8364-7e61d83cf7f3](https://chatgpt.com/c/6b1ba98a-4aa4-83ec-8364-7e61d83cf7f3)  

## Response:
11/12/2026, 13:13:11 · gpt-6-t-mini

> **Planning team workflow**
>
> I’m outlining a beginner-friendly GitHub workflow for four members, using a practical attendance-system structure. I’ll cover setup, branches, commits, pull requests, reviews, conflict handling, and how everyone coordinates daily.
>
> **Building GitHub teamwork**
>
> I’m explaining a simple shared-repository workflow for four contributors: one owner creates the repository, everyone uses feature branches, changes arrive through pull requests, and `main` stays stable.
>
> **Planned team workflow and built GitHub teamwork**
>
> 
>
> Worked for 14s

# GitHub Collaboration Guide for a Team of 4

Imagine four developers building one application. Each developer works on a different part of the project, but all their code eventually comes together in **one GitHub repository**\.

The goal is to let everyone work independently without accidentally overwriting someone else's work.

We'll use this workflow\:

## How the team collaborates

**One GitHub Repository**

Central place containing the entire project

Each developer clones the repository

Push code and create Pull Requests

**main branch**

Reviewed and integrated project code

We'll cover the process from repository creation to handling merge conflicts.

# 1\. Understand Git and GitHub first

They are related, but they are not the same.

| Term | Meaning |
|--------|--------|
| Git | A version-control tool that tracks changes in your code. |
| GitHub | A website that hosts Git repositories online. |
| Repository (repo) | The project folder and its tracked history. |
| Clone | Download a repository to your computer. |
| Branch | An independent line of development. |
| Commit | A saved snapshot of your changes. |
| Push | Upload your commits to GitHub. |
| Pull | Bring remote changes into your local branch. |
| Pull Request (PR) | A request to review and merge your changes. |
| Merge | Combine changes from different branches. |

**Remember this simple distinction\:**

- Git manages your code history.
- GitHub stores and shares the repository.
- Branches let people work independently.
- Pull Requests let people review code before merging it.

# 2\. Step 1 - Create a GitHub repository

One person should create the central repository. This person will initially act as the repository owner or team lead.

### Instructions

1. Open [github.com](https://github.com/?utm_source=chatgpt.com)\.
2. Sign in to your account.
3. Click the `+` icon in the top-right corner.
4. Select **New repository**\.
5. Enter the project name.

Example\:

```text
college-attendance-system
```

6\. Add a description\:

```text
Face recognition-based attendance management system.
```

7. Select **Private** for a project containing college-related or sensitive work.
8. Select **Add a README file**\.
9. Add a `.gitignore` template suitable for your programming language, or create one later.
10. Click **Create repository**\.

[![Intro to Git and GitHub](https://images.openai.com/static-rsc-4/CQ4tuFQLrImftu2g9Bzg5xaJxi-QPRtQ-BcP6Ib5_oDMtxGfFi93qvYpjuLVpM1VMC0ceDkg_0HkFiwgM7ntY-MZ8cJq97oD0HLgXgziAY1UVzuLEHnLQKuws8awT_0DaEQGsTLWl6IokaRLeqyRraG7Be7ayGBGFcWqFBamX6GzT95MvoL4PYR0H65aACDy?purpose=fullsize)](https://ga-curriculum.github.io/intro-to-git-and-github/github-fundamentals/)

Your repository URL will look something like this\:

```text
https://github.com/your-username/college-attendance-system
```

This URL is what all four team members will use to access the project.

# 3\. Step 2 - Add the other three members as collaborators

The repository owner must give the other three developers access.

### Instructions

1. Open your newly created repository.
2. Click **Settings**\.
3. Open **Collaborators** or **Collaborators and teams** under the access settings.
4. Click **Add people**\.
5. Enter the GitHub username or email of each team member.
6. Send the invitations.
7. Each member must accept their invitation.

[![Lesson 4: Collaborating with GitHub - Part 1](https://images.openai.com/static-rsc-4/eLB7FuQNytEUW0yEV5Pi3-qW1ee75DTutRgxONSJ_v8psCFctdaA43dLg4oZB-kA1gpABsqBajKFM_MRSmgnIA8y3nI34qVaDTWobPZEgTqsUMrJMWs4dobNy5dxkv0vAupZGLKxfZbkU-BvAeFu-W4QsPiEhfGL7vPUcOVwT732J2ucOeBHVKQN9ti8CFGC?purpose=fullsize)](https://nt246.github.io/NTRES-6100-data-science/lesson4-collaboration.html)

After accepting, all four people can work on the same repository.

**Important\:** Giving someone repository access does not mean they should all directly edit the `main` branch. We'll use separate branches for that.

# 4\. Step 3 - Everyone clones the repository

Each member needs a local copy of the repository on their own computer.

First, install Git\:

[git-scm.com](https://git-scm.com/downloads?utm_source=chatgpt.com)

Open the terminal, Command Prompt, or VS Code terminal.

### Configure Git identity

Each developer should run these commands once on their computer\:

```bash
git config --global user.name "Your Name"

git config --global user.email "your-email@example.com"
```

These details identify who created each commit.

Check the installation\:

```bash
git --version
```

### Clone the repository

Copy the repository URL from GitHub.

Run\:

```bash
git clone https://github.com/your-username/college-attendance-system.git
```

Move inside the project\:

```bash
cd college-attendance-system
```

Check the remote repository\:

```bash
git remote -v
```

Expected output will look like\:

```text
origin  https://github.com/your-username/college-attendance-system.git (fetch)
origin  https://github.com/your-username/college-attendance-system.git (push)
```

Here, `origin` is the default nickname for the remote GitHub repository.

**Every member does this separately.** Everyone now has the same project on their computer.

# 5\. Step 4 - Understand branches

This is one of the most important concepts in team collaboration.

Suppose all four developers work directly on `main`\.

- Developer 1 changes the frontend.
- Developer 2 changes the backend.
- Developer 3 changes computer vision.
- Developer 4 changes database code.

They might accidentally interfere with each other's work, especially when editing shared files.

Instead, each developer gets their own branch.

Think of a branch as a separate workspace inside the same Git project.

[![Git & GitHub: Workflow, Branches, Merges, & More - Kevin’s Guides](https://images.openai.com/static-rsc-4/U_sx59Ad5tG1vVT9CSiHr3ERbw2DLg7BDhb1fXSia2OsWjuUaWFvoeh2xRiQZ4rfDaW4u2Q7K6OmoSUvt1irqOD8y0M7XN4v5xkFoaR5tcq50EgoRxdKQ-mDsQo8pe9C1M1CTm5ummMoNwjFKCXapgu0i2-3Yam7wtfv4V7SwMIjlK27Cq2uyt-vKdoyJx9H?purpose=fullsize)](https://kevinsguides.com/guides/code/devops/file-mgmt/git-github-workflow-branch-merge/)

### Main branch

```text
main
```

This branch should contain reviewed, integrated, stable project code.

### Feature branches

Example branches\:

```text
feature/frontend
feature/backend
feature/computer-vision
feature/database
```

Each member develops on their assigned branch and later requests that their work be merged into `main`\.

### Create a branch

Before starting work, each member should get the latest `main` code\:

```bash
git switch main
git pull --ff-only origin main
```

Now create a new branch\:

```bash
git switch -c feature/frontend
```

This command creates a branch and switches to it.

Check your current branch\:

```bash
git branch
```

Example output\:

```text
* feature/frontend
  main
```

The `*` identifies your current branch.

### Important Git branch commands

| Command | Purpose |
|--------|--------|
| `git branch` | List local branches. |
| `git branch -a` | List local and remote branches. |
| `git switch main` | Switch to main. |
| `git switch -c feature/login` | Create and switch to a branch. |
| `git branch -d feature/login` | Delete a merged local branch. |
| `git branch -m new-name` | Rename the current branch. |

# 6\. Step 5 - Work on your branch

Now each developer can work on their assigned part of the application.

For example\:

**Developer 1 - Frontend**

```text
frontend/
    pages/
    components/
    styles/
```

**Developer 2 - Backend**

```text
backend/
    routes/
    services/
    models/
```

**Developer 3 - Computer Vision**

```text
computer_vision/
    camera/
    detection/
    recognition/
```

**Developer 4 - Database**

```text
database/
    schema/
    migrations/
    queries/
```

These developers can create, modify, and test their own code independently.

Suppose Developer 1 creates\:

```text
frontend/login.html
frontend/dashboard.html
frontend/style.css
```

Git can track these new files and all subsequent changes.

Check the changes\:

```bash
git status
```

This shows modified, deleted, and untracked files.

Check exactly what you changed\:

```bash
git diff
```

This displays your modifications before staging them.

# 7\. Step 6 - Commit your changes

A commit is a snapshot of the changes you want to save in Git's history.

For example, Developer 1 has finished the login page.

First, stage the relevant files\:

```bash
git add frontend/login.html
git add frontend/style.css
```

Or stage all changes in your current project\:

```bash
git add .
```

Before committing, check what is staged\:

```bash
git diff --cached
```

Now create the commit\:

```bash
git commit -m "feat: add login page"
```

Another example\:

```bash
git commit -m "fix: correct login form validation"
```

### What happens when you commit?

Your changes are saved in your local Git history. They are not uploaded to GitHub yet.

The following commands are useful\:

| Command | Purpose |
|--------|--------|
| `git status` | Check project changes. |
| `git add file.py` | Stage one file. |
| `git add .` | Stage all changes in the current directory and its subdirectories. |
| `git diff` | View unstaged modifications. |
| `git diff --cached` | View staged modifications. |
| `git commit -m "message"` | Create a commit. |
| `git log --oneline` | View recent commits. |
| `git show` | Inspect a commit. |

**Best practice\:** Make small, meaningful commits. Avoid one enormous commit containing hundreds of unrelated changes.

# 8\. Step 7 - Push your branch to GitHub

After committing, upload your branch to GitHub.

For the first push of your branch\:

```bash
git push -u origin feature/frontend
```

Here\:

- `git push` uploads commits.
- `origin` refers to GitHub.
- `feature/frontend` is your branch.
- `-u` sets the upstream branch so future pushes can use `git push`\.

After the first push, you can normally just run\:

```bash
git push
```

Now Developer 1's branch is available on GitHub.

The other three developers can independently push their branches as well.

For example\:

```bash
git push -u origin feature/backend
```

```bash
git push -u origin feature/computer-vision
```

```bash
git push -u origin feature/database
```

[![Seamless Migration from Bitbucket to GitHub at Scale 🚀 | by Pradhumnabanerji | Medium](https://images.openai.com/static-rsc-4/nPvB0s0yDdyoUnu1jJlihk0fP9ivT6kxL5j7KwCUro7e48HflrosdlyJHR0QMf9ueGXCW3mjoA1XIOMiNFKU41QOsdgf1Wz2LoZya-0Gq2-WkksPm0Oe520aI26R6msOLbEhnZlNMb42Ikny66pM9N3dgdC10-4WXQa4yNLsU6K-Nu-lL2APhMbmzP63Paex?purpose=fullsize)](https://medium.com/%40pradhumnabanerji/seamless-migration-from-bitbucket-to-github-at-scale-ed654346b0c1)

# 9\. Step 8 - Pull the latest code from GitHub

Imagine Developer 2 has pushed a change to the backend.

Developer 1 may need the latest version of `main` before continuing work.

First, switch to `main`\:

```bash
git switch main
```

Download and integrate the latest `main` changes\:

```bash
git pull --ff-only origin main
```

Now switch back to your feature branch\:

```bash
git switch feature/frontend
```

To incorporate the latest main-branch changes into your feature branch, run\:

```bash
git fetch origin
git merge origin/main
```

This is important because `main` may have been updated while you were working.

### Difference between fetch and pull

| Command | What it does |
|--------|--------|
| `git fetch origin` | Downloads remote updates but doesn't integrate them into your current branch. |
| `git pull origin main` | Fetches and integrates changes from remote `main` into your current branch. |
| `git pull --ff-only origin main` | Updates your current branch only when a fast-forward is possible. |
| `git merge origin/main` | Merges the fetched remote main branch into your current branch. |

For beginners, use `git pull --ff-only origin main` when updating your local `main`, then use `git fetch origin` and `git merge origin/main` to update your feature branch.

# 10\. Step 9 - Create a Pull Request

A Pull Request (PR) is a request to merge the changes in your feature branch into another branch, usually `main`\.

It allows other team members to review your code before it becomes part of the main project.

Suppose Developer 1 has finished the login page and pushed\:

```text
feature/frontend
```

Now follow these steps\:

1. Open the GitHub repository.
2. Go to the **Pull requests** tab.
3. Click **New pull request**\.
4. Select the base branch as `main`\.
5. Select the compare branch as `feature/frontend`\.
6. Review the changes shown by GitHub.
7. Click **Create pull request**\.
8. Enter a meaningful title and description.

[![Code Review Pull Request | Computer Systems Projects: Cloud Environments](https://images.openai.com/static-rsc-4/SGTyvWHFRdppgudwQ4KNjVlj-34cG6lpM-XNcXqPwzWorFzy4iuvwFN-HVLh0w-I-K4UI80fVJVB5ZJ2jPZrwJRDfuJGjAusoFfOEj86T58pc3Gp6hSU94Oc4liGudMjVzEDIJ2UTBkHUCpVppUhlRWhiqSa-VOoOrmY0lj2AKrhd3VjJVXBkrh6eMR8CbVM?purpose=fullsize)](https://seneca-ictoer.github.io/CSP451/tutorials-github/code-review-pull-request)

### Example Pull Request

**PR \#1 - Add frontend login page** (Open)

feature/frontend → main

**Description**

- Created login page.
- Added login form styling.
- Added basic form validation.
- Tested the page locally.

---

Ready for team review

### What should reviewers check?

The other team members should check\:

- Is the code working?
- Is the code readable?
- Are there unnecessary duplicate functions?
- Does the change break existing functionality?
- Are the correct files being modified?
- Have appropriate tests been performed?

A reviewer can leave comments or request changes.

After changes are made, the developer commits and pushes them to the same branch. The existing PR updates automatically.

# 11\. Step 10 - Merge the Pull Request

Once the PR is approved and checks pass, it can be merged.

On GitHub, the reviewer or authorized team member can click\:

**Merge pull request → Confirm merge**

[![Code Review Pull Request | Computer Systems Projects: Cloud Environments](https://images.openai.com/static-rsc-4/NLW57dMRLZ3zYewQq-kpRE1G2fjQoat4y6LvHd09-1H2Zc9ifbv6oA_gtlRiokJuANVCV4qoia3KyBY_kqRVKL4pwOh9yVf1lQDW1ZhNvasMVMOF8YvuUd08HIfcNYNR3K5F-hqWovJYGQVPxrc2ZMZw3UBHodAnQ-WhnAvEH_5WFyDdoUQmT2kQeOQcwN_X?purpose=fullsize)](https://seneca-ictoer.github.io/CSP451/tutorials-github/code-review-pull-request)

Now the changes from\:

```text
feature/frontend
```

are incorporated into\:

```text
main
```

This means the frontend login page is now part of the central project.

### Which merge option should you select?

GitHub generally provides three common options\:

| Merge method | Description |
|--------|--------|
| Create a merge commit | Preserves the branch's commit history and records the merge. |
| Squash and merge | Combines branch commits into one commit on the target branch. |
| Rebase and merge | Replays the branch commits onto the target branch. |

For a beginner team, **Squash and merge** is a reasonable default for small feature branches because it keeps `main` history easier to read.

The team should agree on one merge method and use it consistently.

# 12\. Step 11 - Understand and resolve merge conflicts

This is the part that confuses many beginners.

A merge conflict happens when Git cannot automatically combine two sets of changes.

### Example situation

Suppose both Developer 1 and Developer 2 edit the same line in\:

```text
config.py
```

The original code is\:

```python
APP_NAME = "Attendance System"
```

Developer 1 changes it to\:

```python
APP_NAME = "Smart Attendance System"
```

Developer 2 changes it to\:

```python
APP_NAME = "College Attendance App"
```

Git cannot automatically decide which version should be kept.

Therefore, it creates a merge conflict.

### How does a conflict look?

When you merge `origin/main` into your feature branch, you may see\:

```python
<<<<<<< HEAD
APP_NAME = "Smart Attendance System"
=======
APP_NAME = "College Attendance App"
>>>>>>> origin/main
```

These markers mean\:

| Marker | Meaning |
|--------|--------|
| `<<<<<<< HEAD` | Beginning of your current branch's version. |
| `=======` | Separates the two versions. |
| `>>>>>>> origin/main` | End of the incoming version. |

Git is asking you to decide what the final code should be.

### Step-by-step conflict resolution

**Step 1 - Check which files have conflicts**

```bash
git status
```

You might see\:

```text
both modified: config.py
```

**Step 2 - Open the conflicting file**

Open `config.py` in VS Code.

**Step 3 - Decide which code should remain**

You might choose this\:

```python
APP_NAME = "Smart College Attendance System"
```

You can also combine the two versions when that is logically correct.

**Step 4 - Remove the conflict markers**

Make sure these lines are completely removed\:

```text
<<<<<<< HEAD
=======
>>>>>>> origin/main
```

**Step 5 - Stage the resolved file**

```bash
git add config.py
```

**Step 6 - Finish the merge**

```bash
git commit -m "fix: resolve config merge conflict"
```

**Step 7 - Push the updated branch**

```bash
git push
```

Your branch now contains the resolved changes.

[![Mastering Merge Conflict Resolution in Git: A Complete Guide for Developers | by Amit Mishra | Medium](https://images.openai.com/static-rsc-4/rdOP0Sh16yNYqvdAw-bZ5IbyEsu03V_fR_aphIrIINwUCpA03Gd6nAhisIAlIpzPXRxJu966X8kL9BU1ZqRLpI0x3BWM04ErpHzQbkgh3lAJVTg3xosfbPa8Pvoso75wElbo4H4hnBCB4uvkdvFqennQE9Qe5u8vmYUfQY-mXp-R_aE62fLFclF088SlosBj?purpose=fullsize)](https://medium.com/%40amitmishraam941/mastering-merge-conflict-resolution-in-git-a-complete-guide-for-developers-5e0b3443cfd9)

### What if you want to cancel a merge?

If you started a merge and realize that you cannot safely resolve it yet\:

```bash
git merge --abort
```

This cancels the current merge operation and returns your branch to its pre-merge state.

**Important\:** Never blindly select "Accept Current" or "Accept Incoming" in VS Code. Read both versions and understand which functionality should remain.

# 13\. Recommended folder structure for your project

For a project with frontend, backend, database, and computer-vision components, this is a good starting structure\:

```text
college-attendance-system/
│
├── frontend/
│   ├── public/
│   ├── components/
│   ├── pages/
│   ├── styles/
│   └── README.md
│
├── backend/
│   ├── app/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── models/
│   │   ├── schemas/
│   │   └── core/
│   │
│   ├── tests/
│   └── requirements.txt
│
├── computer_vision/
│   ├── camera/
│   ├── detection/
│   ├── enrollment/
│   ├── recognition/
│   ├── liveness/
│   └── tests/
│
├── database/
│   ├── schema/
│   ├── migrations/
│   └── seed/
│
├── docs/
│   ├── architecture.md
│   ├── api_documentation.md
│   └── database_design.md
│
├── scripts/
│
├── .env.example
├── .gitignore
└── README.md
```

The purpose is to keep each major module separate.

For example\:

- Frontend developers mainly work inside `frontend/`\.
- Backend developers mainly work inside `backend/`\.
- Computer vision developers mainly work inside `computer_vision/`\.
- Database developers mainly work inside `database/` and related documentation.

**Note\:** This structure is a suggested starting point. The actual folder names should match the frameworks and architecture you choose.

### Important `.gitignore` file

Create a `.gitignore` file in the root directory.

For a Python and JavaScript project, you can begin with\:

```gitignore
# Python
__pycache__/
*.pyc
.venv/
venv/

# Node
node_modules/
dist/
build/

# Environment variables
.env
.env.*

# Allow example environment file
!.env.example

# IDE
.vscode/
.idea/

# Logs
*.log

# Temporary files
*.tmp

# OS files
.DS_Store
Thumbs.db
```

Add other generated files and large local data folders according to your project.

**Critical for a face-recognition attendance system\:** Never commit students' face photographs, biometric embeddings, real attendance records, credentials, or other confidential student information to GitHub. Keep real datasets outside the repository and use appropriate access controls.

# 14\. Branch naming conventions

Don't let everyone create branches with random names.

Follow a consistent naming system.

| Prefix | Used for | Example |
|--------|--------|--------|
| `feature/` | New functionality | `feature/student-dashboard` |
| `fix/` | Bug fixes | `fix/login-error` |
| `docs/` | Documentation | `docs/api-guide` |
| `refactor/` | Code restructuring | `refactor/auth-service` |
| `test/` | Test-related changes | `test/face-matching` |
| `chore/` | Configuration or maintenance | `chore/update-dependencies` |

Examples for your four developers\:

```text
feature/frontend-login
feature/backend-auth
feature/face-recognition
feature/database-schema
```

A good branch name should clearly explain what the developer is working on.

# 15\. Daily workflow for all four team members

This is the actual process your team should follow every working day.

## Morning - Before writing code

Every developer should first update their local `main` branch.

```bash
git switch main
git pull --ff-only origin main
```

Then switch to their own branch\:

```bash
git switch feature/frontend
```

Get the latest changes from `main` into the feature branch\:

```bash
git fetch origin
git merge origin/main
```

Now start development.

## During development

Check which files you have changed\:

```bash
git status
```

Review your code changes\:

```bash
git diff
```

Stage your work\:

```bash
git add .
```

Commit your changes\:

```bash
git commit -m "feat: create student dashboard"
```

Push your branch\:

```bash
git push
```

Repeat this process as you complete meaningful pieces of work.

## End of day

Before finishing\:

1. Commit any completed work.
2. Push your branch to GitHub.
3. Make sure there are no unexpected uncommitted changes.
4. Update the team on what you completed and what remains.
5. Open or update your PR when your feature is ready for review.

### Suggested responsibilities

**Member 1 - Frontend Developer**

Branch: `feature/frontend`

Develops pages, components, forms, dashboards, and frontend API integration.

---

**Member 2 - Backend Developer**

Branch: `feature/backend`

Develops APIs, authentication, application logic, and backend services.

---

**Member 3 - Computer Vision Developer**

Branch: `feature/computer-vision`

Develops camera integration, face detection, enrollment, embeddings, matching, and liveness checks.

---

**Member 4 - Database and Integration Developer**

Branch: `feature/database`

Develops database schema, migrations, queries, and coordinates integration between modules.

Each member can review someone else's PR. The repository owner or team lead should coordinate merges and make sure the main branch remains usable.

# 16\. Essential Git commands - Quick reference

Keep this table as your daily reference.

| Git command | Description |
|--------|--------|
| `git init` | Initialize a new local Git repository. |
| `git clone URL` | Download a remote repository. |
| `git remote -v` | Display remote repository URLs. |
| `git status` | Show current working-tree status. |
| `git branch` | List local branches. |
| `git branch -a` | List all branches. |
| `git switch main` | Switch to main. |
| `git switch -c feature/name` | Create and switch to a branch. |
| `git add .` | Stage changes. |
| `git commit -m "message"` | Save a commit. |
| `git log --oneline` | Show compact commit history. |
| `git diff` | Display unstaged changes. |
| `git push` | Upload commits. |
| `git push -u origin branch` | First push and configure upstream. |
| `git fetch origin` | Download remote updates. |
| `git pull` | Fetch and integrate remote changes. |
| `git merge origin/main` | Merge remote main into your current branch. |
| `git merge --abort` | Cancel an unfinished merge. |
| `git branch -d branch` | Delete a merged local branch. |
| `git restore file` | Discard unstaged changes to a file. |
| `git stash` | Temporarily save uncommitted changes. |
| `git stash pop` | Restore stashed changes. |

Be careful with `git restore`\: it can discard work you have not committed. Avoid destructive commands such as `git reset --hard` unless you fully understand their consequences.

# 17\. Rules your team should follow to avoid overwriting code

These are the most important practical rules.

**Rule 1 - Never work directly on `main`\.**

All development should happen on individual feature branches.

**Rule 2 - One task, one branch.**

For example\:

```text
feature/student-registration
feature/face-enrollment
feature/attendance-api
```

Avoid having several people edit the same feature branch.

**Rule 3 - Pull the latest main before starting work.**

This reduces the chance of integrating outdated code.

```bash
git switch main
git pull --ff-only origin main
```

**Rule 4 - Push your work regularly.**

Don't wait until the entire project is finished. Push completed, committed work frequently.

**Rule 5 - Create small Pull Requests.**

A PR containing one feature is easier to review than a PR containing dozens of unrelated changes.

**Rule 6 - Review before merging.**

At least one other team member should review a PR before it is merged. Configure repository protection to require PRs rather than allowing direct pushes to `main`\.

**Rule 7 - Communicate before editing shared files.**

Some files are likely to be shared\:

```text
config.py
requirements.txt
README.md
database/schema.sql
```

Tell the team before modifying these files. Agree on shared API contracts and database schemas before separate modules depend on them.

**Rule 8 - Do not commit secrets or generated data.**

Keep `.env`, API keys, local databases, generated model files, and private data out of Git unless there is an explicit, secure reason to version a particular asset.

**Rule 9 - Test before creating a PR.**

Run the relevant tests and ensure your branch can work with the latest main branch.

**Rule 10 - Don't force-push shared branches.**

Avoid `git push --force`\. It can overwrite commits that another developer has already pushed.

# 18\. Example: A complete day of collaboration

Imagine all four developers start working on Monday.

## Monday - Team development example

1. **10:00 AM - Everyone updates main**
   
   All four members pull the latest project code.
   
   ```bash
   git switch main
   git pull --ff-only origin main
   ```
2. **10:15 AM - Everyone creates or switches to their branch**
   
   ```bash
   git switch feature/frontend
   ```
   
   The other developers switch to their corresponding branches.
3. **11:00 AM - Development begins**
   
   Frontend developer builds the dashboard. Backend developer creates the login API. Computer vision developer works on face detection. Database developer creates the student table.
4. **1:00 PM - First commits and pushes**
   
   Each developer stages, commits, and pushes their work.
   
   ```bash
   git add .
   git commit -m "feat: implement initial module"
   git push
   ```
5. **3:00 PM - Developers update their feature branches**
   
   They fetch and merge the latest main changes if needed.
6. **4:00 PM - Pull Requests created**
   
   Developers submit completed work for review.
7. **5:00 PM - Review and merge**
   
   The team reviews the PRs, requests corrections if needed, tests the integrated code, and merges approved changes.

# 19\. The exact workflow you should memorize

This is the most useful command sequence for each developer.

## Daily Git workflow

Assuming your branch already exists on GitHub

**1\. Update local main**

```bash
git switch main
git pull --ff-only origin main
```

**2\. Switch to your branch**

```bash
git switch feature/your-name
```

**3\. Get the latest main changes**

```bash
git fetch origin
git merge origin/main
```

**4\. Work on your code**

Create and modify your files in your assigned module.

**5\. Check your changes**

```bash
git status
git diff
```

**6\. Stage and commit**

```bash
git add .
git commit -m "feat: describe your work"
```

**7\. Push to GitHub**

```bash
git push
```

**8\. Open a Pull Request**

Select your feature branch as the source and `main` as the target.

**9\. Get approval and merge**

Review, test, and merge the PR.

**10\. Update main after merging**

```bash
git switch main
git pull --ff-only origin main
```

[Copy daily workflow commands]

## My final recommendation for your team

For a four-person college project, keep the process simple\:

- One private GitHub repository.
- Four collaborators with individual accounts.
- One protected `main` branch.
- One feature branch for each developer's task.
- Regular commits and pushes.
- Pull Requests for integrating code.
- At least one reviewer before merging.
- A short daily discussion about who is modifying which files.

The biggest thing to understand is this\:

**You do not need to wait for another developer to finish their entire module before working.** All four developers can work simultaneously on separate branches. GitHub brings their work together through Pull Requests and merges.

Once your team understands this workflow, you can collaborate on one project without constantly sending ZIP files, copying code through WhatsApp, or overwriting each other's folders.



---
Powered by [ChatGPT Exporter](https://www.chatgptexporter.com)