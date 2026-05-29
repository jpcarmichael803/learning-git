/*
 * Concept data for the animated Git & GitHub cheat sheet.
 * Each entry carries the copy (description, considerations, resources),
 * an inline SVG scene, and an `animate(ctx)` function that builds a GSAP
 * timeline. The ctx object is supplied by app.js:
 *   ctx.tl   -> paused gsap.timeline()
 *   ctx.q    -> scoped selector, returns an array of elements
 *   ctx.cap  -> (text) adds a caption step to the timeline
 *   ctx.draw -> (selector, vars) animates an SVG stroke being drawn
 */

window.CONCEPTS = [
  /* 1. REPOSITORY ----------------------------------------------------- */
  {
    id: "repository",
    title: "Repository",
    tagline: "The project folder, tracked by Git.",
    description:
      "A <strong>repository</strong> (\"repo\") is your project folder plus the complete history of every change ever made to it. Running <code>git init</code> creates a hidden <code>.git</code> directory that turns an ordinary folder into a versioned one. Hosts like GitHub, GitLab and Bitbucket keep a shared copy online so a team can collaborate.",
    considerations: [
      "Add a <code>.gitignore</code> so build artifacts and secrets never get committed.",
      "Keep repos focused — one project per repo beats one giant mono-folder for most teams.",
      "A great <code>README.md</code> is the front door; write it for newcomers.",
      "Never commit credentials or API keys, even to a private repo.",
    ],
    resources: [
      { label: "Pro Git: Getting Started", url: "https://git-scm.com/book/en/v2/Getting-Started-What-is-Git%3F" },
      { label: "GitHub: Create a repo", url: "https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-new-repository" },
      { label: "gitignore templates", url: "https://github.com/github/gitignore" },
    ],
    svg: `
      <svg viewBox="0 0 420 300" role="img" aria-label="A folder becoming a tracked repository">
        <g class="folder" style="transform-origin:150px 160px">
          <path class="box-fill" d="M40 95 h70 l18 22 h82 a12 12 0 0 1 12 12 v96 a12 12 0 0 1 -12 12 H40 a12 12 0 0 1 -12 -12 V107 a12 12 0 0 1 12 -12 z"/>
        </g>
        <rect class="file box-soft" x="58" y="150" width="120" height="14" rx="4"/>
        <rect class="file box-soft" x="58" y="174" width="120" height="14" rx="4"/>
        <rect class="file box-soft" x="58" y="198" width="90"  height="14" rx="4"/>
        <g class="badge" style="transform-origin:185px 92px">
          <circle cx="185" cy="92" r="26" fill="var(--accent)" stroke="#fff" stroke-width="3"/>
          <text x="185" y="97" text-anchor="middle" class="label-mono" fill="#fff" font-weight="600">.git</text>
        </g>
        <path class="graphline edge" d="M330 110 V250"/>
        <circle class="gnode node node--main" cx="330" cy="110" r="11"/>
        <circle class="gnode node node--main" cx="330" cy="180" r="11"/>
        <circle class="gnode node node--main" cx="330" cy="250" r="11"/>
        <text x="352" y="115" class="label-soft">history</text>
      </svg>`,
    animate({ tl, q, cap, draw }) {
      tl.set([q(".badge"), q(".gnode"), q(".graphline")], { autoAlpha: 0 });
      cap("A regular project folder…");
      tl.from(q(".folder"), { scale: 0.6, autoAlpha: 0, duration: 0.5, ease: "back.out(1.6)" });
      tl.from(q(".file"), { x: -30, autoAlpha: 0, stagger: 0.12, duration: 0.4 }, "-=0.1");
      cap("`git init` starts tracking it.");
      tl.to(q(".badge"), { autoAlpha: 1, duration: 0.1 });
      tl.from(q(".badge"), { scale: 0, duration: 0.5, ease: "back.out(2)" }, "<");
      cap("Now every change is saved as history.");
      tl.to(q(".graphline"), { autoAlpha: 1, duration: 0.1 });
      draw(".graphline", { duration: 0.6 });
      tl.to(q(".gnode"), { autoAlpha: 1, scale: 1, duration: 0.4, stagger: 0.18, ease: "back.out(2)", transformOrigin: "center" }, "-=0.3");
    },
  },

  /* 2. CLONE ---------------------------------------------------------- */
  {
    id: "clone",
    title: "Clone",
    tagline: "Download a full copy to your machine.",
    description:
      "<strong>Cloning</strong> copies an entire remote repository — all files <em>and</em> the full history — onto your computer with <code>git clone &lt;url&gt;</code>. It also wires up a link back to the original (called <code>origin</code>) so you can push and pull later.",
    considerations: [
      "Clone over <strong>SSH</strong> or a token; password auth is deprecated on most hosts.",
      "Huge repos? Use <code>--depth=1</code> for a shallow clone to save time and disk.",
      "Cloning gives you the whole history — different from just downloading a ZIP.",
      "The remote is named <code>origin</code> by default; you can add more remotes.",
    ],
    resources: [
      { label: "Docs: git clone", url: "https://git-scm.com/docs/git-clone" },
      { label: "GitHub: Cloning a repo", url: "https://docs.github.com/en/repositories/creating-and-managing-repositories/cloning-a-repository" },
      { label: "Connecting with SSH", url: "https://docs.github.com/en/authentication/connecting-to-github-with-ssh" },
    ],
    svg: `
      <svg viewBox="0 0 420 300" role="img" aria-label="Copying a remote repository to your local machine">
        <g class="remote">
          <rect class="box-fill" x="120" y="30" width="180" height="78" rx="12"/>
          <text x="210" y="22" text-anchor="middle" class="label-soft" font-weight="600">origin · GitHub</text>
          <rect x="140" y="50" width="90" height="10" rx="3" fill="var(--accent)"/>
          <rect x="140" y="68" width="140" height="10" rx="3" fill="var(--ink)" opacity="0.25"/>
          <rect x="140" y="86" width="110" height="10" rx="3" fill="var(--ink)" opacity="0.25"/>
        </g>
        <path class="arrow edge" d="M210 120 V178" marker-end="url(#arrowClone)"/>
        <defs>
          <marker id="arrowClone" markerWidth="12" markerHeight="12" refX="6" refY="6" orient="auto">
            <path d="M1 1 L11 6 L1 11 z" fill="var(--ink)"/>
          </marker>
        </defs>
        <g class="ghost">
          <rect x="155" y="55" width="110" height="46" rx="8" fill="var(--accent)" opacity="0.85"/>
        </g>
        <g class="local">
          <rect class="box-fill" x="120" y="192" width="180" height="86" rx="12"/>
          <text x="210" y="298" text-anchor="middle" class="label-soft" font-weight="600">your machine</text>
          <rect class="lfile" x="140" y="212" width="90"  height="10" rx="3" fill="var(--accent)"/>
          <rect class="lfile" x="140" y="230" width="140" height="10" rx="3" fill="var(--ink)" opacity="0.25"/>
          <rect class="lfile" x="140" y="248" width="110" height="10" rx="3" fill="var(--ink)" opacity="0.25"/>
        </g>
      </svg>`,
    animate({ tl, q, cap, draw }) {
      tl.set(q(".ghost"), { autoAlpha: 0 });
      tl.set(q(".arrow"), { autoAlpha: 0 });
      tl.set(q(".lfile"), { autoAlpha: 0 });
      cap("A repository lives on the host…");
      tl.from(q(".remote"), { y: -24, autoAlpha: 0, duration: 0.5, ease: "power2.out" });
      cap("`git clone <url>` copies it down.");
      tl.to(q(".arrow"), { autoAlpha: 1, duration: 0.1 });
      draw(".arrow", { duration: 0.5 });
      tl.set(q(".ghost"), { autoAlpha: 1, y: 0 });
      tl.from(q(".ghost"), { y: -10, duration: 0.1 });
      tl.to(q(".ghost"), { y: 150, duration: 0.7, ease: "power1.inOut" });
      tl.to(q(".ghost"), { autoAlpha: 0, duration: 0.2 });
      cap("Full files + history, now local.");
      tl.to(q(".lfile"), { autoAlpha: 1, stagger: 0.12, duration: 0.35, ease: "back.out(1.6)" }, "-=0.1");
    },
  },

  /* 3. BRANCH --------------------------------------------------------- */
  {
    id: "branch",
    title: "Branch",
    tagline: "A safe, parallel timeline.",
    description:
      "A <strong>branch</strong> is a movable pointer to a line of work. Creating one (<code>git switch -c feature</code>) lets you build and experiment without touching <code>main</code>. If it doesn't pan out, you just delete the branch — <code>main</code> never knew.",
    considerations: [
      "Branch per feature or fix; keep them short-lived to avoid painful merges.",
      "Use clear names like <code>feat/login</code> or <code>fix/typo</code>.",
      "Protect <code>main</code> so nobody pushes to it directly.",
      "Rebase or merge <code>main</code> in often so your branch doesn't drift.",
    ],
    resources: [
      { label: "Pro Git: Branching", url: "https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell" },
      { label: "Docs: git switch", url: "https://git-scm.com/docs/git-switch" },
      { label: "GitHub flow", url: "https://docs.github.com/en/get-started/using-github/github-flow" },
    ],
    svg: `
      <svg viewBox="0 0 420 300" role="img" aria-label="A feature branch splitting off from main">
        <path class="mainline edge" d="M40 210 H380"/>
        <path class="branchline edge edge--feature" d="M150 210 C 200 210 200 120 250 120 H360"/>
        <circle class="mnode node node--main" cx="60"  cy="210" r="12"/>
        <circle class="mnode node node--main" cx="150" cy="210" r="12"/>
        <circle class="mnode node node--main" cx="250" cy="210" r="12"/>
        <circle class="mnode node node--main" cx="350" cy="210" r="12"/>
        <circle class="fnode node node--feature" cx="290" cy="120" r="12"/>
        <circle class="fnode node node--feature" cx="360" cy="120" r="12"/>
        <text x="40" y="245" class="label-mono">main</text>
        <text x="300" y="103" class="label-mono" fill="var(--accent-deep)">feature</text>
      </svg>`,
    animate({ tl, q, cap, draw }) {
      tl.set([q(".branchline"), q(".fnode")], { autoAlpha: 0 });
      tl.set(q(".mnode"), { scale: 0, transformOrigin: "center" });
      cap("Start on `main`.");
      draw(".mainline", { duration: 0.6 });
      tl.to(q(".mnode"), { scale: 1, stagger: 0.12, duration: 0.35, ease: "back.out(2)" }, "-=0.4");
      cap("Branch off to work safely…");
      tl.to(q(".branchline"), { autoAlpha: 1, duration: 0.1 });
      draw(".branchline", { duration: 0.7 });
      cap("…build in parallel, `main` stays clean.");
      tl.to(q(".fnode"), { autoAlpha: 1, scale: 1, stagger: 0.18, duration: 0.4, ease: "back.out(2)", transformOrigin: "center", startAt: { scale: 0 } }, "-=0.2");
    },
  },

  /* 4. COMMIT --------------------------------------------------------- */
  {
    id: "commit",
    title: "Commit",
    tagline: "A snapshot plus a message.",
    description:
      "A <strong>commit</strong> records a snapshot of your staged changes along with a short message describing <em>why</em> you made them. Each commit has a unique ID and points to its parent, forming the chain that is your project history.",
    considerations: [
      "Stage intentionally with <code>git add -p</code>; commit one logical change at a time.",
      "Write messages in the imperative: \"Add login form\", not \"added stuff\".",
      "Commit early and often — small commits are easy to review and revert.",
      "A first line under ~50 chars plays nicely with tools and logs.",
    ],
    resources: [
      { label: "How to write a commit message", url: "https://cbea.ms/git-commit/" },
      { label: "Docs: git commit", url: "https://git-scm.com/docs/git-commit" },
      { label: "Conventional Commits", url: "https://www.conventionalcommits.org/" },
    ],
    svg: `
      <svg viewBox="0 0 420 300" role="img" aria-label="Staged file changes captured as a commit on a timeline">
        <g class="editor">
          <rect class="box-fill" x="30" y="60" width="170" height="160" rx="10"/>
          <rect class="ln" x="48" y="84"  width="120" height="11" rx="3" fill="var(--ink)" opacity="0.2"/>
          <rect class="ln add" x="48" y="106" width="100" height="11" rx="3" fill="var(--green)"/>
          <rect class="ln add" x="48" y="128" width="130" height="11" rx="3" fill="var(--green)"/>
          <rect class="ln" x="48" y="150" width="90"  height="11" rx="3" fill="var(--ink)" opacity="0.2"/>
          <rect class="ln del" x="48" y="172" width="110" height="11" rx="3" fill="var(--red)"/>
          <rect class="ln" x="48" y="194" width="120" height="11" rx="3" fill="var(--ink)" opacity="0.2"/>
        </g>
        <path class="cline edge" d="M250 240 H400"/>
        <circle class="cnode node node--main" cx="270" cy="240" r="12"/>
        <circle class="cnode node node--main" cx="330" cy="240" r="12"/>
        <circle class="snap node node--feature" cx="390" cy="240" r="13"/>
        <g class="msg">
          <rect x="296" y="120" width="118" height="42" rx="8" fill="var(--ink)"/>
          <text x="355" y="138" text-anchor="middle" class="label-mono" fill="#fff" font-size="11">feat: add</text>
          <text x="355" y="153" text-anchor="middle" class="label-mono" fill="#fff" font-size="11">login form</text>
        </g>
      </svg>`,
    animate({ tl, q, cap, draw }) {
      tl.set([q(".snap"), q(".msg")], { autoAlpha: 0 });
      tl.set(q(".cnode"), { scale: 0, transformOrigin: "center" });
      cap("You edit files — adds and deletes.");
      tl.from(q(".editor"), { autoAlpha: 0, x: -20, duration: 0.45 });
      tl.from(q(".ln.add"), { scaleX: 0, transformOrigin: "left", stagger: 0.12, duration: 0.3 }, "-=0.1");
      tl.from(q(".ln.del"), { scaleX: 0, transformOrigin: "left", duration: 0.3 }, "-=0.1");
      draw(".cline", { duration: 0.5 });
      tl.to(q(".cnode"), { scale: 1, stagger: 0.12, duration: 0.3, ease: "back.out(2)" }, "-=0.3");
      cap("`git commit` snapshots them…");
      tl.to(q(".snap"), { autoAlpha: 1, duration: 0.1 });
      tl.from(q(".snap"), { scale: 0, transformOrigin: "center", duration: 0.5, ease: "back.out(2)" }, "<");
      cap("…with a message saying why.");
      tl.to(q(".msg"), { autoAlpha: 1, duration: 0.1 });
      tl.from(q(".msg"), { y: 14, scale: 0.8, transformOrigin: "bottom center", duration: 0.4, ease: "back.out(1.8)" }, "<");
    },
  },

  /* 5. PUSH / PULL ---------------------------------------------------- */
  {
    id: "push-pull",
    title: "Push / Pull",
    tagline: "Sync your work with the remote.",
    description:
      "<strong>Push</strong> uploads your local commits to the remote so teammates can see them. <strong>Pull</strong> does the reverse — it fetches their commits and merges them into your branch. Together they keep everyone in sync.",
    considerations: [
      "<code>git pull</code> before you push to avoid rejected, out-of-date pushes.",
      "<code>pull</code> = <code>fetch</code> + <code>merge</code>; use <code>--rebase</code> for a linear history.",
      "Never force-push to shared branches — it can erase others' work.",
      "Push often; long-lived local-only work is risky if your laptop dies.",
    ],
    resources: [
      { label: "Docs: git push", url: "https://git-scm.com/docs/git-push" },
      { label: "Docs: git pull", url: "https://git-scm.com/docs/git-pull" },
      { label: "Atlassian: Syncing", url: "https://www.atlassian.com/git/tutorials/syncing" },
    ],
    svg: `
      <svg viewBox="0 0 420 300" role="img" aria-label="Pushing commits up to and pulling commits down from the remote">
        <g class="local">
          <rect class="box-fill" x="30" y="105" width="120" height="90" rx="12"/>
          <text x="90" y="98" text-anchor="middle" class="label-soft" font-weight="600">local</text>
          <circle cx="70"  cy="150" r="10" class="node node--main"/>
          <circle cx="110" cy="150" r="10" class="node node--main"/>
        </g>
        <g class="remote">
          <rect class="box-fill" x="270" y="105" width="120" height="90" rx="12"/>
          <text x="330" y="98" text-anchor="middle" class="label-soft" font-weight="600">remote</text>
          <circle cx="310" cy="150" r="10" class="node node--main"/>
          <circle class="rnew" cx="350" cy="150" r="10" class="node node--feature"/>
        </g>
        <path class="pusharrow edge" d="M160 130 H262" marker-end="url(#aPush)"/>
        <path class="pullarrow edge edge--feature" d="M262 175 H160" marker-end="url(#aPull)"/>
        <text x="185" y="122" class="label-mono" font-size="12">push ▲</text>
        <text x="185" y="198" class="label-mono" font-size="12" fill="var(--accent-deep)">pull ▼</text>
        <circle class="pkt" cx="160" cy="130" r="8" fill="var(--ink)"/>
        <circle class="pktp" cx="262" cy="175" r="8" fill="var(--accent)"/>
        <defs>
          <marker id="aPush" markerWidth="11" markerHeight="11" refX="6" refY="5.5" orient="auto"><path d="M1 1 L10 5.5 L1 10 z" fill="var(--ink)"/></marker>
          <marker id="aPull" markerWidth="11" markerHeight="11" refX="6" refY="5.5" orient="auto"><path d="M1 1 L10 5.5 L1 10 z" fill="var(--accent)"/></marker>
        </defs>
      </svg>`,
    animate({ tl, q, cap, draw }) {
      tl.set([q(".pkt"), q(".pktp"), q(".rnew")], { autoAlpha: 0 });
      tl.from([q(".local"), q(".remote")], { autoAlpha: 0, y: 16, duration: 0.45, stagger: 0.15 });
      cap("Push: upload your commits ▲");
      draw(".pusharrow", { duration: 0.4 });
      tl.set(q(".pkt"), { autoAlpha: 1, x: 0 });
      tl.to(q(".pkt"), { x: 100, duration: 0.7, ease: "power1.inOut" });
      tl.to(q(".pkt"), { autoAlpha: 0, duration: 0.15 });
      tl.to(q(".rnew"), { autoAlpha: 1, duration: 0.1 });
      tl.from(q(".rnew"), { scale: 0, transformOrigin: "center", duration: 0.4, ease: "back.out(2)" }, "<");
      cap("Pull: download theirs ▼");
      draw(".pullarrow", { duration: 0.4 });
      tl.set(q(".pktp"), { autoAlpha: 1, x: 0 });
      tl.to(q(".pktp"), { x: -100, duration: 0.7, ease: "power1.inOut" });
      tl.to(q(".pktp"), { autoAlpha: 0, duration: 0.15 });
      cap("Everyone stays in sync.");
    },
  },

  /* 6. DIFF ----------------------------------------------------------- */
  {
    id: "diff",
    title: "Diff",
    tagline: "See exactly what changed.",
    description:
      "A <strong>diff</strong> shows the line-by-line difference between two versions of your code — removed lines in red with a <code>-</code>, added lines in green with a <code>+</code>. It's how you review your own work and others' before anything gets merged.",
    considerations: [
      "Review your diff before every commit: <code>git diff</code> (unstaged) / <code>--staged</code>.",
      "Smaller diffs get better reviews; avoid mixing refactors with features.",
      "Whitespace-only noise? <code>git diff -w</code> ignores it.",
      "Generated files and lockfiles bloat diffs — consider hiding them in review.",
    ],
    resources: [
      { label: "Docs: git diff", url: "https://git-scm.com/docs/git-diff" },
      { label: "Atlassian: Examining diffs", url: "https://www.atlassian.com/git/tutorials/saving-changes/git-diff" },
      { label: "GitHub: About comparing", url: "https://docs.github.com/en/pull-requests/committing-changes-to-your-project/viewing-and-comparing-commits/comparing-commits" },
    ],
    svg: `
      <svg viewBox="0 0 420 300" role="img" aria-label="A unified diff with removed and added lines">
        <rect class="box-fill" x="40" y="40" width="340" height="220" rx="12"/>
        <text x="60" y="68" class="label-mono" font-size="12" opacity="0.6">@@ login.js @@</text>
        <g class="row ctx">  <rect x="60" y="82"  width="300" height="20" rx="4" fill="var(--ink)" opacity="0.06"/><text x="70" y="97" class="label-mono" font-size="12">  function login(){</text></g>
        <g class="row del">  <rect x="60" y="108" width="300" height="20" rx="4" fill="var(--red-soft)"/><text x="70" y="123" class="label-mono" font-size="12" fill="var(--red)">- var ok = false;</text></g>
        <g class="row add">  <rect x="60" y="134" width="300" height="20" rx="4" fill="var(--green-soft)"/><text x="70" y="149" class="label-mono" font-size="12" fill="var(--green)">+ const ok = check();</text></g>
        <g class="row ctx">  <rect x="60" y="160" width="300" height="20" rx="4" fill="var(--ink)" opacity="0.06"/><text x="70" y="175" class="label-mono" font-size="12">    return ok;</text></g>
        <g class="row del">  <rect x="60" y="186" width="300" height="20" rx="4" fill="var(--red-soft)"/><text x="70" y="201" class="label-mono" font-size="12" fill="var(--red)">- // todo</text></g>
        <g class="row add">  <rect x="60" y="212" width="300" height="20" rx="4" fill="var(--green-soft)"/><text x="70" y="227" class="label-mono" font-size="12" fill="var(--green)">+ logAttempt();</text></g>
        <g class="row ctx">  <rect x="60" y="238" width="300" height="20" rx="4" fill="var(--ink)" opacity="0.06"/><text x="70" y="253" class="label-mono" font-size="12">  }</text></g>
      </svg>`,
    animate({ tl, q, cap }) {
      tl.from(q(".box-fill"), { autoAlpha: 0, scale: 0.95, transformOrigin: "center", duration: 0.4 });
      cap("Compare two versions of a file…");
      tl.from(q(".row.ctx"), { autoAlpha: 0, x: -10, stagger: 0.08, duration: 0.3 });
      cap("Red lines were removed…");
      tl.from(q(".row.del"), { autoAlpha: 0, x: -24, stagger: 0.15, duration: 0.4, ease: "power2.out" });
      cap("…green lines were added.");
      tl.from(q(".row.add"), { autoAlpha: 0, x: 24, stagger: 0.15, duration: 0.4, ease: "power2.out" });
      tl.to(q(".row.add rect"), { keyframes: [{ opacity: 1 }, { opacity: 0.55 }, { opacity: 1 }], duration: 0.8 }, "-=0.2");
    },
  },

  /* 7. MERGE ---------------------------------------------------------- */
  {
    id: "merge",
    title: "Merge",
    tagline: "Combine a branch back into another.",
    description:
      "<strong>Merging</strong> brings the commits from one branch into another — typically a finished feature back into <code>main</code>. Git often creates a <em>merge commit</em> with two parents, preserving the full history of both lines of work.",
    considerations: [
      "A <strong>fast-forward</strong> merge happens when there's no divergence — no merge commit needed.",
      "Merge commits keep true history; squash-merge keeps <code>main</code> tidy. Pick a team convention.",
      "Pull the latest target branch first to minimize conflicts.",
      "Test after merging — green branches can still break once combined.",
    ],
    resources: [
      { label: "Pro Git: Basic Merging", url: "https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging" },
      { label: "Docs: git merge", url: "https://git-scm.com/docs/git-merge" },
      { label: "Merge vs. rebase", url: "https://www.atlassian.com/git/tutorials/merging-vs-rebasing" },
    ],
    svg: `
      <svg viewBox="0 0 420 300" role="img" aria-label="A feature branch merging back into main with a merge commit">
        <path class="mainline edge" d="M40 210 H300"/>
        <path class="topline edge edge--feature" d="M120 110 H260 C 300 110 320 210 360 210"/>
        <path class="splitline edge edge--feature" d="M120 210 C 80 210 80 110 120 110"/>
        <circle class="mnode node node--main" cx="60"  cy="210" r="12"/>
        <circle class="mnode node node--main" cx="180" cy="210" r="12"/>
        <circle class="fnode node node--feature" cx="160" cy="110" r="12"/>
        <circle class="fnode node node--feature" cx="240" cy="110" r="12"/>
        <circle class="merge node node--merge" cx="360" cy="210" r="14"/>
        <text x="40" y="245" class="label-mono">main</text>
        <text x="120" y="95" class="label-mono" fill="var(--accent-deep)">feature</text>
        <text x="330" y="252" class="label-mono" fill="var(--green)">merge</text>
      </svg>`,
    animate({ tl, q, cap, draw }) {
      tl.set([q(".topline"), q(".fnode"), q(".merge")], { autoAlpha: 0 });
      tl.set(q(".mnode"), { scale: 0, transformOrigin: "center" });
      cap("`main` and a feature branch diverge.");
      draw(".mainline", { duration: 0.5 });
      tl.to(q(".mnode"), { scale: 1, stagger: 0.12, duration: 0.3, ease: "back.out(2)" }, "-=0.3");
      draw(".splitline", { duration: 0.4 });
      tl.to(q(".topline"), { autoAlpha: 1, duration: 0.1 });
      draw(".topline", { duration: 0.6 });
      tl.to(q(".fnode"), { autoAlpha: 1, scale: 1, stagger: 0.15, duration: 0.35, ease: "back.out(2)", transformOrigin: "center", startAt: { scale: 0 } }, "-=0.4");
      cap("Merge ties both histories together…");
      tl.to(q(".merge"), { autoAlpha: 1, duration: 0.1 });
      tl.from(q(".merge"), { scale: 0, transformOrigin: "center", duration: 0.5, ease: "back.out(2.2)" }, "<");
      cap("…in a single merge commit.");
    },
  },

  /* 8. REBASE --------------------------------------------------------- */
  {
    id: "rebase",
    title: "Rebase",
    tagline: "Replay your commits on the latest main.",
    description:
      "<strong>Rebasing</strong> moves your branch's commits so they sit on top of the latest <code>main</code>, as if you'd started your work today. The result is a clean, linear history with no merge commits — at the cost of rewriting commit IDs.",
    considerations: [
      "<strong>Golden rule:</strong> never rebase commits you've already pushed to a shared branch.",
      "Rebasing rewrites history — IDs change, so it's local cleanup before sharing.",
      "<code>git rebase -i</code> lets you squash, reorder, and reword commits.",
      "Conflicts are resolved commit-by-commit; <code>--abort</code> backs out safely.",
    ],
    resources: [
      { label: "Pro Git: Rebasing", url: "https://git-scm.com/book/en/v2/Git-Branching-Rebasing" },
      { label: "Docs: git rebase", url: "https://git-scm.com/docs/git-rebase" },
      { label: "Atlassian: Rewriting history", url: "https://www.atlassian.com/git/tutorials/rewriting-history" },
    ],
    svg: `
      <svg viewBox="0 0 420 300" role="img" aria-label="Feature commits being replayed on top of the latest main">
        <path class="mainline edge" d="M40 210 H380"/>
        <circle class="mnode node node--main" cx="60"  cy="210" r="12"/>
        <circle class="mnode node node--main" cx="140" cy="210" r="12"/>
        <circle class="mnode node node--main" cx="220" cy="210" r="12"/>
        <circle class="mnode node node--main" cx="300" cy="210" r="12"/>
        <text x="40" y="245" class="label-mono">main</text>
        <!-- old feature position (off an old base) -->
        <g class="oldfeat">
          <path class="edge edge--feature" d="M140 210 C 130 150 150 120 190 120 H250"/>
          <circle class="node node--feature" cx="190" cy="120" r="12"/>
          <circle class="node node--feature" cx="250" cy="120" r="12"/>
        </g>
        <!-- replayed feature on top of latest tip -->
        <g class="newfeat">
          <circle class="rnode node node--feature" cx="360" cy="210" r="12"/>
          <circle class="rnode node node--feature" cx="380" cy="210" r="0"/>
        </g>
        <text x="190" y="103" class="label-mono" fill="var(--accent-deep)">feature</text>
      </svg>`,
    animate({ tl, q, cap, draw }) {
      tl.set(q(".newfeat"), { autoAlpha: 0 });
      tl.set(q(".mnode"), { scale: 0, transformOrigin: "center" });
      cap("`main` has moved ahead…");
      draw(".mainline", { duration: 0.6 });
      tl.to(q(".mnode"), { scale: 1, stagger: 0.1, duration: 0.3, ease: "back.out(2)" }, "-=0.4");
      cap("…while your feature sits on an old base.");
      tl.from(q(".oldfeat"), { autoAlpha: 0, y: -10, duration: 0.45 });
      cap("Rebase lifts the commits…");
      tl.to(q(".oldfeat"), { y: -26, autoAlpha: 0.25, duration: 0.5, ease: "power2.inOut" });
      cap("…and replays them on the latest tip.");
      tl.to(q(".newfeat"), { autoAlpha: 1, duration: 0.1 });
      tl.from(q(".newfeat .rnode"), { scale: 0, x: -40, transformOrigin: "center", stagger: 0.15, duration: 0.45, ease: "back.out(2)" }, "<");
      cap("One clean, linear history.");
    },
  },

  /* 9. MERGE CONFLICT ------------------------------------------------- */
  {
    id: "merge-conflict",
    title: "Merge conflict",
    tagline: "Two changes touched the same lines.",
    description:
      "A <strong>merge conflict</strong> happens when two branches change the <em>same lines</em> and Git can't decide which version wins. It pauses and marks the clash with <code>&lt;&lt;&lt;&lt;&lt;&lt;&lt;</code> / <code>=======</code> / <code>&gt;&gt;&gt;&gt;&gt;&gt;&gt;</code> so a human can choose.",
    considerations: [
      "Conflicts are normal — not errors. Stay calm and read both sides.",
      "Edit out the markers, keep the right code, then <code>git add</code> and continue.",
      "A merge tool (VS Code, <code>git mergetool</code>) makes resolution much easier.",
      "Small, frequent merges mean smaller, rarer conflicts.",
    ],
    resources: [
      { label: "GitHub: Resolving conflicts", url: "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/addressing-merge-conflicts/about-merge-conflicts" },
      { label: "Pro Git: Basic Merge Conflicts", url: "https://git-scm.com/book/en/v2/Git-Branching-Basic-Branching-and-Merging#_basic_merge_conflicts" },
      { label: "VS Code: 3-way merge", url: "https://code.visualstudio.com/docs/sourcecontrol/overview#_3way-merge-editor" },
    ],
    svg: `
      <svg viewBox="0 0 420 300" role="img" aria-label="A conflict on the same line, resolved by choosing">
        <rect class="box-fill" x="40" y="50" width="340" height="200" rx="12"/>
        <g class="conflict">
          <rect x="60" y="74"  width="300" height="22" rx="4" fill="var(--ink)" opacity="0.85"/>
          <text x="70" y="90" class="label-mono" font-size="12" fill="#fff">&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD</text>
          <rect x="60" y="100" width="300" height="22" rx="4" fill="var(--accent)" opacity="0.85"/>
          <text x="70" y="116" class="label-mono" font-size="12" fill="#fff">color = "gold";</text>
          <rect x="60" y="126" width="300" height="22" rx="4" fill="var(--ink)" opacity="0.85"/>
          <text x="70" y="142" class="label-mono" font-size="12" fill="#fff">=======</text>
          <rect x="60" y="152" width="300" height="22" rx="4" fill="var(--blue)" opacity="0.85"/>
          <text x="70" y="168" class="label-mono" font-size="12" fill="#fff">color = "blue";</text>
          <rect x="60" y="178" width="300" height="22" rx="4" fill="var(--ink)" opacity="0.85"/>
          <text x="70" y="194" class="label-mono" font-size="12" fill="#fff">&gt;&gt;&gt;&gt;&gt;&gt;&gt; feature</text>
        </g>
        <g class="resolved" opacity="0">
          <rect x="60" y="120" width="300" height="26" rx="6" fill="var(--green-soft)" stroke="var(--green)" stroke-width="2"/>
          <text x="70" y="138" class="label-mono" font-size="13" fill="var(--green)">color = "gold";  ✓</text>
        </g>
      </svg>`,
    animate({ tl, q, cap }) {
      tl.from(q(".box-fill"), { autoAlpha: 0, scale: 0.96, transformOrigin: "center", duration: 0.4 });
      cap("Both branches changed the same line.");
      tl.from(q(".conflict rect"), { scaleX: 0, transformOrigin: "left", stagger: 0.07, duration: 0.3 });
      cap("Git inserts conflict markers…");
      tl.from(q(".conflict text"), { autoAlpha: 0, stagger: 0.06, duration: 0.25 }, "-=0.6");
      tl.to({}, { duration: 0.4 });
      cap("You pick the version that wins.");
      tl.to(q(".conflict"), { autoAlpha: 0, duration: 0.4 });
      tl.to(q(".resolved"), { autoAlpha: 1, duration: 0.1 });
      tl.from(q(".resolved"), { scale: 0.8, transformOrigin: "center", duration: 0.5, ease: "back.out(2)" }, "<");
    },
  },

  /* 10. PULL REQUEST -------------------------------------------------- */
  {
    id: "pull-request",
    title: "Pull Request",
    tagline: "\"Please review and merge my branch.\"",
    description:
      "A <strong>pull request</strong> (PR / merge request) proposes that your branch be merged into another. It's where teammates review the diff, leave comments, run automated checks (CI), and finally approve and merge. PRs are the heart of collaboration on GitHub.",
    considerations: [
      "Keep PRs small and single-purpose so reviews are fast and thorough.",
      "Write a clear description: what changed, why, and how to test it.",
      "Let CI and required reviews gate the merge — don't bypass checks.",
      "Link the issue it closes (e.g. \"Closes #42\") to auto-close it on merge.",
    ],
    resources: [
      { label: "GitHub: About PRs", url: "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/about-pull-requests" },
      { label: "Creating a PR", url: "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/creating-a-pull-request" },
      { label: "Reviewing changes", url: "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/about-pull-request-reviews" },
    ],
    svg: `
      <svg viewBox="0 0 420 300" role="img" aria-label="A pull request being reviewed, approved and merged">
        <rect class="prcard box-fill" x="50" y="40" width="320" height="220" rx="14"/>
        <circle class="dot" cx="78" cy="72" r="9" fill="var(--green)"/>
        <text x="98" y="77" class="label-soft" font-weight="700" font-size="15">Add login form</text>
        <text x="78" y="100" class="label-mono" font-size="12" fill="var(--accent-deep)">feature → main</text>
        <g class="check c1"><circle cx="84" cy="132" r="11" fill="var(--green)"/><path d="M79 132 l4 4 l7 -8" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><text x="104" y="137" class="label-soft" font-size="13">CI checks passed</text></g>
        <g class="check c2"><circle cx="84" cy="166" r="11" fill="var(--green)"/><path d="M79 166 l4 4 l7 -8" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><text x="104" y="171" class="label-soft" font-size="13">2 approvals</text></g>
        <rect class="mergebtn" x="78" y="196" width="264" height="42" rx="10" fill="var(--purple)"/>
        <text class="mergetxt" x="210" y="222" text-anchor="middle" fill="#fff" font-weight="700" font-size="15">Merge pull request</text>
        <g class="done" opacity="0">
          <rect x="78" y="196" width="264" height="42" rx="10" fill="var(--green)"/>
          <text x="210" y="222" text-anchor="middle" fill="#fff" font-weight="700" font-size="15">Merged ✓</text>
        </g>
      </svg>`,
    animate({ tl, q, cap }) {
      tl.set([q(".check"), q(".done")], { autoAlpha: 0 });
      cap("Open a PR: \"review &amp; merge my branch\".");
      tl.from(q(".prcard"), { autoAlpha: 0, y: 20, scale: 0.96, transformOrigin: "center", duration: 0.5, ease: "power2.out" });
      cap("Automated checks run…");
      tl.to(q(".c1"), { autoAlpha: 1, duration: 0.1 });
      tl.from(q(".c1"), { x: -16, duration: 0.35, ease: "back.out(2)" }, "<");
      cap("…teammates review and approve.");
      tl.to(q(".c2"), { autoAlpha: 1, duration: 0.1 });
      tl.from(q(".c2"), { x: -16, duration: 0.35, ease: "back.out(2)" }, "<");
      cap("Then merge it in.");
      tl.to([q(".mergebtn"), q(".mergetxt")], { scale: 0.94, transformOrigin: "center", duration: 0.12, yoyo: true, repeat: 1 });
      tl.to(q(".done"), { autoAlpha: 1, duration: 0.1 });
      tl.from(q(".done"), { scale: 0.9, transformOrigin: "center", duration: 0.4, ease: "back.out(2)" }, "<");
    },
  },

  /* 11. ISSUE --------------------------------------------------------- */
  {
    id: "issue",
    title: "Issue",
    tagline: "A ticket: bug, feature, or task.",
    description:
      "An <strong>issue</strong> is a tracked unit of work — a bug report, a feature request, or a task. Issues hold the discussion, labels, assignees and status, giving the team a shared to-do list that links directly to the commits and PRs that resolve it.",
    considerations: [
      "Use <strong>labels</strong> (bug / feature / docs) and <strong>milestones</strong> to organize work.",
      "Templates keep reports consistent — steps to reproduce, expected vs. actual.",
      "Reference issues in commits/PRs (<code>#42</code>) to weave a clear trail.",
      "Triage regularly; close stale issues so the backlog stays meaningful.",
    ],
    resources: [
      { label: "GitHub: About issues", url: "https://docs.github.com/en/issues/tracking-your-work-with-issues/about-issues" },
      { label: "Issue templates", url: "https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/about-issue-and-pull-request-templates" },
      { label: "Linking PRs to issues", url: "https://docs.github.com/en/issues/tracking-your-work-with-issues/linking-a-pull-request-to-an-issue" },
    ],
    svg: `
      <svg viewBox="0 0 420 300" role="img" aria-label="An issue ticket with labels moving from open to done">
        <rect class="card box-fill" x="50" y="50" width="320" height="200" rx="14"/>
        <circle class="status statusOpen" cx="80" cy="86" r="11" fill="none" stroke="var(--green)" stroke-width="3"/>
        <path class="statusDone" d="M74 86 l5 5 l9 -11" stroke="var(--green)" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0"/>
        <text x="102" y="91" class="label-soft" font-weight="700" font-size="15">Login button misaligned</text>
        <text x="80" y="118" class="label-mono" font-size="12" opacity="0.6">#42 · opened by @dev</text>
        <g class="labels">
          <g class="lbl"><rect x="80" y="138" width="56" height="24" rx="12" fill="var(--red-soft)"/><text x="108" y="154" text-anchor="middle" class="label-mono" font-size="11" fill="var(--red)">bug</text></g>
          <g class="lbl"><rect x="146" y="138" width="84" height="24" rx="12" fill="var(--blue-soft)"/><text x="188" y="154" text-anchor="middle" class="label-mono" font-size="11" fill="var(--blue)">frontend</text></g>
          <g class="lbl"><rect x="240" y="138" width="78" height="24" rx="12" fill="var(--green-soft)"/><text x="279" y="154" text-anchor="middle" class="label-mono" font-size="11" fill="var(--green)">good first</text></g>
        </g>
        <rect x="80" y="180" width="260" height="12" rx="4" fill="var(--ink)" opacity="0.12"/>
        <rect x="80" y="200" width="200" height="12" rx="4" fill="var(--ink)" opacity="0.12"/>
        <g class="pill">
          <rect class="pillbg" x="80" y="222" width="92" height="22" rx="11" fill="var(--green)"/>
          <text class="pilltxt" x="126" y="237" text-anchor="middle" class="label-mono" font-size="11" fill="#fff">Open</text>
        </g>
      </svg>`,
    animate({ tl, q, cap }) {
      tl.set(q(".statusDone"), { autoAlpha: 0 });
      cap("An issue is a tracked piece of work.");
      tl.from(q(".card"), { autoAlpha: 0, y: 18, scale: 0.96, transformOrigin: "center", duration: 0.5, ease: "power2.out" });
      cap("Bug, feature, or task — tagged with labels.");
      tl.from(q(".lbl"), { scale: 0, transformOrigin: "center", stagger: 0.14, duration: 0.4, ease: "back.out(2.2)" });
      cap("Work it, link a PR, and close it.");
      tl.to(q(".status"), { autoAlpha: 0, duration: 0.2 });
      tl.to(q(".statusDone"), { autoAlpha: 1, duration: 0.1 });
      tl.from(q(".statusDone"), { scale: 0, transformOrigin: "center", duration: 0.3, ease: "back.out(2)" }, "<");
      tl.to(q(".pillbg"), { attr: { fill: "var(--purple)" }, duration: 0.2 });
      tl.to(q(".pilltxt"), { duration: 0.01, onComplete() { const t = q(".pilltxt")[0]; if (t) t.textContent = "Closed ✓"; } });
      tl.from(q(".pill"), { scale: 0.85, transformOrigin: "center", duration: 0.35, ease: "back.out(2)" }, "<");
    },
  },
];
