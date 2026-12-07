# Putting this on your GitHub profile

Your profile page shows the README of the repository named exactly like your username:
`github.com/Richajha23/Richajha23`. That repository already exists, so you update it.

## 1. Upload it
This folder (`Desktop/Richajha23`) is the only copy, and it is already linked to that repository.
1. Open this folder in VS Code.
2. In the Source Control panel, click **Sync Changes**. Sign in to GitHub when VS Code asks.

Or in a terminal inside this folder:

    git push

Open github.com/Richajha23. The new profile shows after a refresh.

## 2. Turn on the live activity picture (once)
The "Activity" picture ships with a snapshot of your last 12 months (207 contributions on 7 Dec 2026).
To make it update by itself every day:
1. On github.com open the repository, then the **Actions** tab.
2. If GitHub asks, click **I understand my workflows, enable them**.
3. Choose **Update activity picture**, then **Run workflow**. After about a minute `assets/activity.svg` is refreshed.
It then runs every day at 11:00 India time. I could not run it from here, so check the Actions tab shows a green tick.

## 3. Change the words
- Skills and project cards: the DATA part of `generate.mjs`. Then run `node generate.mjs` (Node 18 or newer).
- Everything else: `README.md`.
- Colours: the `C` part at the top of `generate.mjs`.
- Your photo: replace `assets/photo.jpg` (a square photo, face near the top middle), then run `node generate.mjs`.
  It is your GitHub profile picture for now.
- Your resume: replace `resume/Richa_Kumari_Resume.pdf`. It is linked from the "View resume" button.

## Before you publish the resume
`resume/Richa_Kumari_Resume.pdf` shows your phone number and email. If the repository is public, anyone can read
them. Keep it, or delete the `resume` folder and the "View resume" button if you would rather share it only on request.

## You can delete this file
`SETUP.md` is only for you. Delete it from the repository after you finish, so visitors do not see it.

---

# More you could add (best first)

1. **Count your office work.** Profile Settings, then "Include private contributions on my profile".
   Your Influence Nexus and other private commits then count in the activity picture, with no code shown.
2. **Screenshots on the project cards**, and a link from each card to its repository. A short phone-screen GIF of
   RayMart or Influence Nexus (non-confidential screens only) says more than any text.
3. **Pin six repositories** (profile page, "Customize your pins"). Give each a one-line description,
   topics such as `flutter` and `fastapi`, and its own README with a screenshot.
4. **A portfolio website** (GitHub Pages is free) and put its address in your profile's Website field.
   The profile and the site can then link to each other.
5. **An "Open to work" line** near the top, with the roles and city you want, while you are looking.
6. **Proof for the achievements.** Link Smart India Hackathon and the Scintillations result to a certificate or post.
7. **Small open-source steps.** Fix a typo or a small issue in a Flutter package. One merged pull request on the
   profile is worth more than a long skills list.
8. **Keep the streak alive.** The graph shows long gaps. Small, regular commits (notes, DSA solutions in a
   public repo) fill it more honestly than anything we can draw.
