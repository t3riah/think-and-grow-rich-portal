/* Think and Grow Rich portal upgrades. Free layer. No accounts, no tracking, no data leaves the browser. */
(function () {
  "use strict";
  var KEY = "rich-upgrades-v1";
  var blank = { aim: "", amount: "", date: "", give: "", plan: "", log: {}, quiz: {} };
  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return JSON.parse(JSON.stringify(blank));
      var d = JSON.parse(raw);
      if (!d || typeof d !== "object") return JSON.parse(JSON.stringify(blank));
      for (var k in blank) if (!(k in d)) d[k] = blank[k];
      if (!d.log || typeof d.log !== "object" || Array.isArray(d.log)) d.log = {};
      if (!d.quiz || typeof d.quiz !== "object" || Array.isArray(d.quiz)) d.quiz = {};
      ["aim", "amount", "date", "give", "plan"].forEach(function (f) { if (typeof d[f] !== "string") d[f] = ""; });
      return d;
    } catch (e) { return JSON.parse(JSON.stringify(blank)); }
  }
  var S = load();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  function esc(t) { return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function todayKey(offset) { var d = new Date(); d.setDate(d.getDate() + (offset || 0)); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function streak() { var n = 0, off = S.log[todayKey(0)] && S.log[todayKey(0)].done ? 0 : -1; while (true) { var e = S.log[todayKey(off)]; if (e && e.done) { n++; off--; } else break; } return n; }
  function planLines() { return S.plan.split("\n").map(function (x) { return x.trim(); }).filter(Boolean); }
  function todaysAction() { var p = planLines(); if (!p.length) return ""; var day = Math.floor(Date.now() / 86400000); return p[day % p.length]; }
  function daysLeft() { if (!S.date) return null; var t = new Date(S.date + "T12:00:00"); if (isNaN(t)) return null; return Math.ceil((t - new Date()) / 86400000); }

  var QUIZ = [
    ["Introduction", [["Hill says the secret was tested on how many people before the book?", ["A few dozen", "More than 25,000", "Exactly 500"], 1], ["What does Hill say every chapter repeats in some form?", ["A stock tip", "The secret itself", "A biography"], 1], ["The book is based mainly on what?", ["Laboratory experiments", "Interviews with successful people over 25 years", "Ancient manuscripts"], 1]]],
    ["Desire", [["Hill's first step toward riches is what?", ["A burning desire for a definite amount", "Luck", "Inheritance"], 0], ["How many steps does Hill list for turning desire into money?", ["Three", "Six", "Thirteen"], 1], ["What must you give in return, per Hill?", ["Nothing", "A definite service or product", "A donation"], 1]]],
    ["Faith", [["Hill calls faith what?", ["A gift you are born with", "A state of mind induced by repeated affirmation", "Blind hope"], 1], ["What does Hill say faith does to a thought?", ["Erases it", "Gives it life, power, and action", "Makes it secret"], 1], ["Hill's self-confidence formula asks you to do what daily?", ["Demand persistent action toward your aim", "Wait for a sign", "Avoid all risk"], 0]]],
    ["Auto-Suggestion", [["Auto-suggestion works through which sense, mainly?", ["Sight", "Hearing your own spoken words", "Touch"], 1], ["When does Hill say to read your written aim?", ["Once a year", "Morning and night, aloud", "Only when discouraged"], 1], ["What must mix with the words for them to work, per Hill?", ["Emotion", "Music", "Witnesses"], 0]]],
    ["Specialized Knowledge", [["Hill distinguishes general knowledge from what?", ["Secret knowledge", "Specialized, organized knowledge applied to a definite end", "Book knowledge"], 1], ["What did Henry Ford do when questioned on facts?", ["Answered from memory", "Called in assistants who knew", "Ended the interview"], 1], ["Hill says knowledge becomes power only when what?", ["It is memorized", "It is organized and directed to a definite end", "It is expensive"], 1]]],
    ["Imagination", [["Hill names two forms of imagination. Which pair?", ["Synthetic and creative", "Active and passive", "Visual and verbal"], 0], ["Synthetic imagination does what?", ["Creates from nothing", "Rearranges old concepts into new combinations", "Predicts the future"], 1], ["Hill's example of an idea turned into an empire is what?", ["A railroad", "Coca-Cola", "A newspaper"], 1]]],
    ["Organized Planning", [["Hill says a plan should be built with whom?", ["No one, keep it secret", "A Master Mind group", "Your banker only"], 1], ["If a plan fails, Hill says to do what?", ["Quit", "Replace it with a new plan", "Wait a year"], 1], ["What does Hill call the quality leaders most need?", ["Charisma", "Unwavering courage based on self-knowledge", "Wealth"], 1]]],
    ["Decision", [["Hill found successful people decide how?", ["Slowly, change often", "Promptly, change slowly if at all", "By committee"], 1], ["Indecision is named as what?", ["A virtue", "A habit that hardens into doubt and fear", "A planning tool"], 1], ["Hill says opinions are what?", ["The cheapest commodities on earth", "Rare and valuable", "Always right"], 0]]],
    ["Persistence", [["Persistence is to character, Hill says, as what is to steel?", ["Rust", "Carbon", "Polish"], 1], ["The Darby story teaches what?", ["Quit early", "Success sat three feet beyond where they stopped digging", "Gold is luck"], 1], ["Hill lists lack of persistence as a cause of what?", ["Failure", "Fame", "Health"], 0]]],
    ["Power of the Master Mind", [["A Master Mind is coordination of knowledge and effort between how many?", ["One person", "Two or more people in harmony", "A whole company"], 1], ["Hill says no two minds come together without creating what?", ["Conflict", "A third, invisible force", "Paperwork"], 1], ["Andrew Carnegie credited his fortune mainly to what?", ["Steel prices", "His Master Mind group", "Inheritance"], 1]]],
    ["The Mystery of Sex Transmutation", [["Transmutation means what, in Hill's use?", ["Suppression", "Redirecting energy into creative effort", "Celebration"], 1], ["Hill claims most great leaders achieved mastery after what age?", ["20", "40", "70"], 1], ["What does Hill say desire alone, without transmutation, produces?", ["Nothing of lasting value", "Instant wealth", "Fame"], 0]]],
    ["The Subconscious Mind", [["Hill compares the subconscious to what?", ["A locked vault", "A fertile garden spot where seeds grow", "A mirror"], 1], ["What does the subconscious act on, per Hill?", ["Only logical plans", "Thoughts mixed with feeling, positive or negative", "Dreams only"], 1], ["Hill's seven positive emotions include which?", ["Faith, love, and hope", "Anger and fear", "Greed"], 0]]],
    ["The Brain", [["Hill calls the brain what?", ["A broadcasting and receiving station for thought", "A muscle", "A filing cabinet"], 0], ["What strengthens the receiving function, per Hill?", ["Sleep alone", "A stimulated, emotional state of mind", "Silence"], 1], ["Hill links this chapter most closely to which principle?", ["The Master Mind", "Persistence", "Decision"], 0]]],
    ["The Sixth Sense", [["The sixth sense is the point where what happens, per Hill?", ["You hear voices", "Intuition flashes ideas without conscious effort", "You stop planning"], 1], ["Hill's invisible counselors are what?", ["Real spirits he obeyed", "An imagined council used to rehearse traits", "His business partners"], 1], ["Hill says the sixth sense comes only after mastering what?", ["The other twelve principles", "Accounting", "Public speaking"], 0]]],
    ["How to Outwit the Six Ghosts of Fear", [["Which is NOT one of Hill's six basic fears?", ["Poverty", "Criticism", "Boredom"], 2], ["Indecision, doubt, and fear grow in what order?", ["Fear, doubt, indecision", "Indecision crystallizes into doubt, blends into fear", "Doubt, fear, indecision"], 1], ["The seventh evil Hill names is what?", ["Susceptibility to negative influences", "Laziness", "Pride"], 0]]]
  ];

  var css = document.createElement("style");
  css.textContent = [
    "#rich-upgrades{max-width:56rem;margin:0 auto;padding:2rem 1rem 4rem;font-family:'Public Sans',system-ui,sans-serif;color:#1c1917;overflow-wrap:anywhere}",
    "#rich-upgrades h2{font-family:Newsreader,Georgia,serif;font-size:2rem;margin:0 0 .5rem}",
    "#rich-upgrades h3{font-family:Newsreader,Georgia,serif;font-size:1.4rem;margin:0 0 .5rem}",
    "#rich-upgrades .ru-card{border:1px solid #d6d3d1;border-radius:1rem;padding:1.25rem;margin:1rem 0;background:#fff}",
    "#rich-upgrades label{display:block;font-weight:600;margin:.8rem 0 .3rem}",
    "#rich-upgrades input[type=text],#rich-upgrades input[type=date],#rich-upgrades textarea,#rich-upgrades select{width:100%;box-sizing:border-box;border:1px solid #a8a29e;border-radius:.6rem;padding:.65rem .8rem;font:inherit;background:#fff}",
    "#rich-upgrades textarea{min-height:5rem}",
    "#rich-upgrades button{border:1px solid #1c1917;background:#1c1917;color:#fff;border-radius:999px;padding:.6rem 1.1rem;font:inherit;font-weight:600;cursor:pointer;margin:.4rem .4rem .4rem 0}",
    "#rich-upgrades button.ru-ghost{background:#fff;color:#1c1917}",
    "#rich-upgrades .ru-note{color:#57534e;font-size:.92rem}",
    "#rich-upgrades .ru-stats{display:flex;gap:1rem;flex-wrap:wrap}",
    "#rich-upgrades .ru-stat{flex:1 1 7rem;border:1px solid #e7e5e4;border-radius:.8rem;padding:.8rem;text-align:center}",
    "#rich-upgrades .ru-stat b{display:block;font-size:1.6rem}",
    "#rich-upgrades .ru-q{margin:1rem 0}",
    "#rich-upgrades .ru-q label{font-weight:400;margin:.3rem 0}",
    "#rich-upgrades .ru-right{color:#166534;font-weight:600}",
    "#rich-upgrades .ru-wrong{color:#991b1b;font-weight:600}",
    "#rich-upgrades .ru-days{display:flex;gap:.35rem;flex-wrap:wrap;margin:.6rem 0}",
    "#rich-upgrades .ru-day{width:1.6rem;height:1.6rem;border-radius:.4rem;border:1px solid #d6d3d1;display:flex;align-items:center;justify-content:center;font-size:.7rem}",
    "#rich-upgrades .ru-day.on{background:#1c1917;color:#fff}",
    "#ru-workbook{display:none}",
    "@media print{body>*{display:none!important}#ru-workbook{display:block!important;font-family:Georgia,serif;color:#000;padding:1rem}#ru-workbook h1{font-size:1.6rem}#ru-workbook h2{font-size:1.2rem;margin-top:1.4rem}#ru-workbook p,#ru-workbook li{line-height:1.6}}"
  ].join("\n");
  document.head.appendChild(css);

  var root = document.createElement("section");
  root.id = "rich-upgrades";
  document.body.appendChild(root);
  var wb = document.createElement("div");
  wb.id = "ru-workbook";
  document.body.appendChild(wb);

  function aimStatement() {
    if (!S.aim.trim()) return "";
    var parts = ["I will " + S.aim.trim().replace(/\.$/, "")];
    if (S.amount.trim()) parts.push("to the amount of " + S.amount.trim());
    if (S.date) parts.push("by " + S.date);
    if (S.give.trim()) parts.push("In return I will give " + S.give.trim().replace(/\.$/, ""));
    return parts.join(". ").replace("..", ".") + ".";
  }
  function lastDays(n) { var out = []; for (var i = n - 1; i >= 0; i--) out.push(todayKey(-i)); return out; }
  function weeklySummary() {
    var days = lastDays(7), done = 0, wins = [];
    days.forEach(function (k) { var e = S.log[k]; if (e && e.done) done++; if (e && e.win) wins.push(k + ": " + e.win); });
    var lines = ["My Think and Grow Rich week, " + days[0] + " to " + days[6] + "."];
    if (S.aim.trim()) lines.push("Aim: " + aimStatement());
    lines.push("Days acted: " + done + " of 7. Current streak: " + streak() + " day" + (streak() === 1 ? "" : "s") + ".");
    if (wins.length) { lines.push("Wins:"); wins.forEach(function (w) { lines.push("- " + w); }); }
    var act = todaysAction(); if (act) lines.push("Next action: " + act);
    lines.push("Hold me to it. Ask me next week how many days I acted.");
    return lines.join("\n");
  }
  function quizScore() { var got = 0, total = 0; QUIZ.forEach(function (c, ci) { c[1].forEach(function (q, qi) { total++; if (S.quiz[ci + "-" + qi] === q[2]) got++; }); }); return { got: got, total: total }; }

  function render() {
    var t = S.log[todayKey(0)] || { done: false, win: "", read: false };
    var dl = daysLeft(), qs = quizScore();
    var days30 = lastDays(30).map(function (k) { var e = S.log[k]; return '<span class="ru-day' + (e && e.done ? " on" : "") + '" title="' + k + '">' + k.slice(8) + "</span>"; }).join("");
    var quizHtml = QUIZ.map(function (c, ci) {
      var qsHtml = c[1].map(function (q, qi) {
        var key = ci + "-" + qi, picked = S.quiz[key];
        var opts = q[1].map(function (o, oi) {
          var mark = picked === undefined ? "" : (oi === q[2] ? ' <span class="ru-right">correct</span>' : (oi === picked ? ' <span class="ru-wrong">not this one</span>' : ""));
          return '<label><input type="radio" name="ruq-' + key + '" value="' + oi + '"' + (picked === oi ? " checked" : "") + "> " + esc(o) + mark + "</label>";
        }).join("");
        return '<div class="ru-q"><p><strong>' + esc(q[0]) + "</strong></p>" + opts + "</div>";
      }).join("");
      return "<details><summary><strong>Chapter " + (ci + 1) + ": " + esc(c[0]) + "</strong></summary>" + qsHtml + "</details>";
    }).join("");

    root.innerHTML =
      "<h2>Put it to work</h2>" +
      '<p class="ru-note">Six free tools. Everything you enter saves in this browser only. No account, no email, nothing sent anywhere. Use the export code to carry your data to another device.</p>' +

      '<div class="ru-card" id="ru-aim"><h3>1. Definite Chief Aim builder</h3>' +
      "<p>Write the aim plainly. Hill's six steps: fix the amount, name what you give in return, set the date, make the plan, write the statement, read it aloud morning and night.</p>" +
      '<label for="ru-f-aim">Your aim, in one sentence</label><input type="text" id="ru-f-aim" maxlength="500" placeholder="Example: build a bookkeeping practice serving 20 small businesses" value="' + esc(S.aim) + '">' +
      '<label for="ru-f-amount">Definite amount</label><input type="text" id="ru-f-amount" maxlength="120" placeholder="Example: $60,000 a year" value="' + esc(S.amount) + '">' +
      '<label for="ru-f-date">Date</label><input type="date" id="ru-f-date" value="' + esc(S.date) + '">' +
      '<label for="ru-f-give">What you give in return</label><input type="text" id="ru-f-give" maxlength="500" placeholder="Example: accurate books, delivered on the 5th of every month" value="' + esc(S.give) + '">' +
      '<label for="ru-f-plan">Your plan, one action per line</label><textarea id="ru-f-plan" maxlength="4000" placeholder="Call three past clients&#10;Publish one helpful post&#10;Ask one owner for a referral">' + esc(S.plan) + "</textarea>" +
      '<button id="ru-save-aim">Save my aim</button>' +
      (S.aim.trim() ? '<p><strong>Your statement:</strong> ' + esc(aimStatement()) + "</p>" + (dl !== null ? '<p class="ru-note">' + (dl >= 0 ? dl + " days to your date." : "Your date has passed. Set a new one or mark the aim reached.") + "</p>" : "") + (todaysAction() ? "<p><strong>Today's action from your plan:</strong> " + esc(todaysAction()) + "</p>" : '<p class="ru-note">Add plan lines and one action will be picked for each day.</p>') : '<p class="ru-note">No aim saved yet. The statement builds itself as you fill the fields.</p>') +
      "</div>" +

      '<div class="ru-card" id="ru-tracker"><h3>2. Daily tracker</h3>' +
      '<div class="ru-stats"><div class="ru-stat"><b>' + streak() + '</b>day streak</div>' +
      '<div class="ru-stat"><b>' + lastDays(7).filter(function (k) { return S.log[k] && S.log[k].done; }).length + '/7</b>days this week</div>' +
      '<div class="ru-stat"><b>' + qs.got + "/" + qs.total + '</b>quiz answers right</div></div>' +
      '<div class="ru-days">' + days30 + "</div>" +
      '<label><input type="checkbox" id="ru-t-read"' + (t.read ? " checked" : "") + "> I read my aim aloud today</label>" +
      '<label><input type="checkbox" id="ru-t-done"' + (t.done ? " checked" : "") + "> I acted on my plan today</label>" +
      '<label for="ru-t-win">Today\'s win, one line</label><input type="text" id="ru-t-win" maxlength="300" value="' + esc(t.win || "") + '">' +
      '<button id="ru-save-day">Save today</button>' +
      "<h3 style=\"margin-top:1.4rem\">Carry this to another device</h3>" +
      '<p class="ru-note">There is no account and no sync. Your data lives in this browser. Copy this code and paste it on your other device to move everything, aim, tracker, and quiz scores.</p>' +
      '<label for="ru-export">Your export code</label><textarea id="ru-export" readonly></textarea>' +
      '<button id="ru-copy-export" class="ru-ghost">Copy code</button><button id="ru-download" class="ru-ghost">Download as file</button>' +
      '<label for="ru-import">Paste a code from another device</label><textarea id="ru-import"></textarea>' +
      '<button id="ru-do-import">Import and replace</button><p class="ru-note" id="ru-import-msg"></p></div>' +

      '<div class="ru-card" id="ru-quiz"><h3>3. Chapter mastery checks</h3>' +
      "<p>Three questions per chapter, 45 in all. Answers save as you pick. Score so far: <strong>" + qs.got + " of " + qs.total + "</strong>.</p>" + quizHtml + "</div>" +

      '<div class="ru-card" id="ru-audio"><h3>4. Listen to the book</h3>' +
      '<p class="ru-note">Narration uses your device voice, built into your browser. It is not a studio recording. Pick a chapter, press play. Pause and resume any time. Long chapters run an hour or more at normal speed.</p>' +
      '<label for="ru-chapter">Chapter</label><select id="ru-chapter"></select>' +
      '<label for="ru-rate">Speed</label><select id="ru-rate"><option value="0.85">Slow</option><option value="1" selected>Normal</option><option value="1.25">Faster</option><option value="1.5">Fast</option></select>' +
      '<div><button id="ru-play">Play</button><button id="ru-pause" class="ru-ghost">Pause</button><button id="ru-resume" class="ru-ghost">Resume</button><button id="ru-stop" class="ru-ghost">Stop</button></div>' +
      '<p class="ru-note" id="ru-audio-msg">Loading chapter text.</p></div>' +

      '<div class="ru-card" id="ru-workbook-card"><h3>5. Printable workbook</h3>' +
      "<p>One printable document built from your aim, your plan, your tracker, and your quiz score. Print it or save it as a PDF from the print dialog.</p>" +
      '<button id="ru-print">Print my workbook</button></div>' +

      '<div class="ru-card" id="ru-account"><h3>6. Weekly accountability summary</h3>' +
      "<p>Generated from your tracker. Copy it and send it to one person who will hold you to it. Nothing is sent for you.</p>" +
      '<label for="ru-summary">Your week, in plain words</label><textarea id="ru-summary" readonly>' + esc(weeklySummary()) + "</textarea>" +
      '<button id="ru-copy-summary" class="ru-ghost">Copy summary</button></div>';

    document.getElementById("ru-export").value = btoa(unescape(encodeURIComponent(JSON.stringify(S))));

    document.getElementById("ru-save-aim").onclick = function () {
      S.aim = document.getElementById("ru-f-aim").value.slice(0, 500);
      S.amount = document.getElementById("ru-f-amount").value.slice(0, 120);
      S.date = document.getElementById("ru-f-date").value;
      S.give = document.getElementById("ru-f-give").value.slice(0, 500);
      S.plan = document.getElementById("ru-f-plan").value.slice(0, 4000);
      save(); render(); document.getElementById("ru-aim").scrollIntoView();
    };
    document.getElementById("ru-save-day").onclick = function () {
      S.log[todayKey(0)] = { done: document.getElementById("ru-t-done").checked, read: document.getElementById("ru-t-read").checked, win: document.getElementById("ru-t-win").value.slice(0, 300) };
      save(); render(); document.getElementById("ru-tracker").scrollIntoView();
    };
    root.querySelectorAll('input[type=radio][name^="ruq-"]').forEach(function (r) {
      r.onchange = function () { S.quiz[r.name.slice(4)] = parseInt(r.value, 10); save(); var open = r.closest("details"); render(); var d = root.querySelectorAll("#ru-quiz details")[parseInt(r.name.slice(4).split("-")[0], 10)]; if (d) { d.open = true; d.scrollIntoView({ block: "center" }); } };
    });
    function copyText(id, btn) {
      var el = document.getElementById(id); el.select();
      var done = function () { btn.textContent = "Copied"; setTimeout(function () { btn.textContent = btn.dataset.label; }, 1600); };
      btn.dataset.label = btn.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(el.value).then(done, function () { document.execCommand("copy"); done(); });
      else { document.execCommand("copy"); done(); }
    }
    document.getElementById("ru-copy-export").onclick = function () { copyText("ru-export", this); };
    document.getElementById("ru-copy-summary").onclick = function () { copyText("ru-summary", this); };
    document.getElementById("ru-download").onclick = function () {
      var blob = new Blob([JSON.stringify(S, null, 2)], { type: "application/json" });
      var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "think-and-grow-rich-my-data.json"; a.click(); URL.revokeObjectURL(a.href);
    };
    document.getElementById("ru-do-import").onclick = function () {
      var msg = document.getElementById("ru-import-msg");
      try {
        var parsed = JSON.parse(decodeURIComponent(escape(atob(document.getElementById("ru-import").value.trim()))));
        if (!parsed || typeof parsed !== "object") throw new Error("bad");
        localStorage.setItem(KEY, JSON.stringify(parsed)); S = load(); render();
        document.getElementById("ru-import-msg").textContent = "Imported. Your aim, tracker, and quiz scores are now on this device.";
      } catch (e) { msg.textContent = "That code did not read. Check you pasted the whole code, then try again. Nothing was changed."; }
    };
    document.getElementById("ru-print").onclick = function () { buildWorkbook(); window.print(); };
    initAudio();
  }

  function buildWorkbook() {
    var qs = quizScore(), dl = daysLeft();
    var wins = Object.keys(S.log).sort().filter(function (k) { return S.log[k].win; }).map(function (k) { return "<li>" + esc(k) + ": " + esc(S.log[k].win) + "</li>"; }).join("");
    var plan = planLines().map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("");
    wb.innerHTML = "<h1>Think and Grow Rich workbook</h1><p>Printed " + esc(todayKey(0)) + ". Built from your own answers on rich.no13thfloor.org.</p>" +
      "<h2>My Definite Chief Aim</h2>" + (S.aim.trim() ? "<p>" + esc(aimStatement()) + "</p>" : "<p>Not written yet. Write it in the aim builder, then print again.</p>") +
      (dl !== null ? "<p>" + (dl >= 0 ? dl + " days to the date." : "The date has passed.") + "</p>" : "") +
      "<h2>My plan</h2>" + (plan ? "<ol>" + plan + "</ol>" : "<p>No plan lines yet.</p>") +
      "<h2>Progress</h2><p>Current streak: " + streak() + " days. Days acted in the last 7: " + lastDays(7).filter(function (k) { return S.log[k] && S.log[k].done; }).length + " of 7. Quiz score: " + qs.got + " of " + qs.total + ".</p>" +
      "<h2>Wins on record</h2>" + (wins ? "<ul>" + wins + "</ul>" : "<p>No wins logged yet.</p>") +
      "<h2>This week</h2><p>" + esc(weeklySummary()).replace(/\n/g, "<br>") + "</p>" +
      "<h2>Daily page</h2><p>Read the aim aloud morning and night. Act on one plan line. Log the win.</p><p>Today's action: " + esc(todaysAction() || "Pick one plan line and do it.") + "</p>";
  }

  var chapters = null, speaking = { idx: 0, paras: [], chapter: null };
  function audioMsg(t) { var m = document.getElementById("ru-audio-msg"); if (m) m.textContent = t; }
  function initAudio() {
    var sel = document.getElementById("ru-chapter");
    if (!sel) return;
    if (!("speechSynthesis" in window)) { audioMsg("This browser has no built-in voice, so narration cannot play here. Try Chrome, Edge, or Safari."); return; }
    function fill() {
      sel.innerHTML = chapters.map(function (c, i) { return '<option value="' + i + '">' + esc(c.label) + ": " + esc(c.title) + "</option>"; }).join("");
      audioMsg("Ready. " + chapters.length + " chapters loaded.");
    }
    if (chapters) fill();
    else fetch("chapters.json").then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (d) { chapters = d.chapters; fill(); }).catch(function () { audioMsg("Chapter text did not load. Check your connection and reload the page."); });

    function speakFrom(i) {
      if (!speaking.chapter || i >= speaking.paras.length) { audioMsg("Chapter finished."); return; }
      speaking.idx = i;
      var text = speaking.paras[i].trim();
      if (!text) { speakFrom(i + 1); return; }
      var u = new SpeechSynthesisUtterance(text);
      u.rate = parseFloat(document.getElementById("ru-rate").value) || 1;
      u.onend = function () { if (speaking.chapter) speakFrom(i + 1); };
      u.onerror = function () { audioMsg("Narration stopped. Press play to start again."); speaking.chapter = null; };
      speechSynthesis.speak(u);
      audioMsg("Reading " + speaking.chapter.label + ", part " + (i + 1) + " of " + speaking.paras.length + ".");
    }
    document.getElementById("ru-play").onclick = function () {
      if (!chapters) { audioMsg("Chapter text is still loading."); return; }
      speechSynthesis.cancel();
      speaking.chapter = chapters[parseInt(sel.value, 10)];
      speaking.paras = [speaking.chapter.label + ". " + speaking.chapter.title + "."].concat(speaking.chapter.paras);
      speakFrom(0);
    };
    document.getElementById("ru-pause").onclick = function () { speechSynthesis.pause(); audioMsg("Paused."); };
    document.getElementById("ru-resume").onclick = function () { speechSynthesis.resume(); audioMsg("Reading."); };
    document.getElementById("ru-stop").onclick = function () { speaking.chapter = null; speechSynthesis.cancel(); audioMsg("Stopped."); };
  }

  render();
})();
