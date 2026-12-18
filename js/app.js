/* Team meeting notes: builds the agenda from items.js, saves answers in the
   browser, shows follow-up fields only when they apply, and exports minutes. */

(function () {
  "use strict";

  var CFG = window.MEETING_CONFIG || {};
  var KEY = CFG.storageKey || "dce-team-meeting-2026-12-18";
  var DECISIONS = ["Agreed as suggested", "Agreed with changes", "Not decided yet"];
  var NEEDS_TEXT = ["Agreed with changes", "Different answer agreed"];
  var PEOPLE = window.PEOPLE || [];
  var OTHER = "Other";

  var state = load();
  var all = [];               // flat list of items
  var bySection = {};
  var itemById = {};
  window.SECTIONS.forEach(function (s) { s.items.forEach(function (it) { itemById[it.id] = it; }); });
  var SECTIONS = window.AGENDA ? window.AGENDA.map(function (b) {
    return { id: b.id, title: b.title, mins: b.mins, items: b.items.map(function (id) { return itemById[id]; }).filter(Boolean) };
  }) : window.SECTIONS;
  var used = {};
  SECTIONS.forEach(function (s) { s.items.forEach(function (it) { it.section = s; it.num = all.length + 1; all.push(it); used[it.id] = 1; }); bySection[s.id] = s; });
  var LATER = [];
  window.SECTIONS.forEach(function (s) { s.items.forEach(function (it) { if (!used[it.id] && it.rec) LATER.push(it); }); });

  /* ---------- storage ---------- */
  function blank() { return { meta: { date: window.MEETING.date, attendees: "Rocco Friebel, Mesfin Genie, Meskerem Kebede" }, items: {}, updated: null }; }
  function load() {
    try { var s = JSON.parse(localStorage.getItem(KEY)); if (s && s.items) return s; } catch (e) {}
    return blank();
  }
  var saveTimer;
  function save() {
    state.updated = new Date().toISOString();
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      var el = $("#saved"); if (el) el.textContent = "Saved on this device at " + time(state.updated);
    }, 250);
  }
  function rec(id) { return state.items[id] || (state.items[id] = {}); }

  /* ---------- helpers ---------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function time(iso) { var d = new Date(iso); return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }); }
  function filled(v) { return Array.isArray(v) ? v.length > 0 : v !== undefined && v !== null && String(v).trim() !== ""; }
  function el(tag, attrs, html) {
    var e = document.createElement(tag);
    for (var k in attrs || {}) { if (attrs[k] !== undefined && attrs[k] !== null) e.setAttribute(k, attrs[k]); }
    if (html !== undefined) e.innerHTML = html;
    return e;
  }

  /* Standard fields every item gets after its own fields. */
  function standardFields(it) {
    var f = [];
    if (it.rec) {
      f.push({ id: "_decision", type: "single", label: "Decision", inline: true, options: DECISIONS, std: true });
      f.push({ id: "_changes", type: "textarea", label: "What we agreed", std: true, showIf: { f: "_decision", in: NEEDS_TEXT } });
    }
    f.push({ id: "_notes", type: "textarea", label: "Notes", std: true, rows: 2 });
    f.push({ id: "_act", type: "text", label: "Action, if any", std: true, placeholder: "Leave blank if none" });
    f.push({ id: "_owner", type: "single", label: "Who", inline: true, options: PEOPLE, std: true, showIf: { f: "_act", filled: true } });
    f.push({ id: "_due", type: "date", label: "By when", std: true, showIf: { f: "_act", filled: true } });
    return f;
  }
  function fieldsOf(it) { return (it.fields || []).concat(standardFields(it)); }

  function visible(field, v) {
    if (!field.showIf) return true;
    var cur = v[field.showIf.f], want = field.showIf.in;
    if (field.showIf.filled) return filled(cur);
    var isOther = function (x) { return x === OTHER; };
    var match = function (x) { return want.indexOf(x) >= 0 || (want.indexOf("__other") >= 0 && isOther(x)); };
    if (Array.isArray(cur)) return cur.some(match);
    return cur !== undefined && cur !== "" && match(cur);
  }

  /* ---------- rendering ---------- */
  function renderField(it, field) {
    var v = rec(it.id);
    var name = it.id + "__" + field.id;
    var wrap = el("div", { "class": "field" + (field.half ? " half" : "") + (field.std ? " std" : ""), "data-f": field.id });
    var opts = field.options ? field.options.slice() : null;
    if (opts && field.other) opts.push(OTHER);

    if (field.type === "single" || field.type === "multi") {
      var fs = el("fieldset");
      fs.appendChild(el("legend", {}, esc(field.label)));
      var box = el("div", { "class": "choices" + (field.inline ? " inline" : "") });
      opts.forEach(function (o, i) {
        var id = name + "_" + i;
        var checked = field.type === "single" ? v[field.id] === o : (v[field.id] || []).indexOf(o) >= 0;
        var lab = el("label", { "class": "opt", "for": id });
        var inp = el("input", { type: field.type === "single" ? "radio" : "checkbox", name: name, id: id, value: o });
        if (checked) inp.checked = true;
        lab.appendChild(inp); lab.appendChild(el("span", {}, esc(o)));
        box.appendChild(lab);
      });
      fs.appendChild(box);
      if (field.other) {
        var ot = el("input", { type: "text", "class": "other", "data-other": field.id, "aria-label": field.label + ": please specify", placeholder: "Please specify" });
        ot.value = v[field.id + "__other"] || "";
        fs.appendChild(ot);
      }
      if (field.type === "single" && !field.std) {
        var clr = el("button", { type: "button", "class": "linkbtn clear", "data-clear": field.id }, "Clear choice");
        fs.appendChild(clr);
      }
      wrap.appendChild(fs);
    } else if (field.type === "calc") {
      wrap.appendChild(el("p", { "class": "calc" }, esc(field.label) + ": <strong data-calc=\"" + field.id + "\"></strong>"));
    } else {
      var lid = name;
      wrap.appendChild(el("label", { "for": lid, "class": "flabel" }, esc(field.label) + (field.unit ? " <span class=\"muted\">(" + esc(field.unit) + ")</span>" : "")));
      if (field.hint) wrap.appendChild(el("p", { "class": "hint" }, esc(field.hint)));
      var input;
      if (field.type === "textarea") {
        input = el("textarea", { id: lid, rows: field.rows || 2, placeholder: field.placeholder });
      } else {
        input = el("input", { id: lid, type: field.type === "number" ? "number" : field.type === "date" ? "date" : "text",
          min: field.min, max: field.max, step: field.step || (field.type === "number" ? "any" : undefined),
          inputmode: field.type === "number" ? "decimal" : undefined, placeholder: field.placeholder });
        if (field.type === "number" && field.unit) input.classList.add("num");
      }
      input.value = v[field.id] || "";
      input.setAttribute("data-input", field.id);
      wrap.appendChild(input);
    }
    if (field.check) wrap.appendChild(el("p", { "class": "warn", "data-warn": field.id, role: "status" }));
    return wrap;
  }

  function renderTool(it) {
    if (it.tool === "design") {
      return el("div", { "class": "tool", "data-tool": "design" },
        "<h4>Design size check</h4><p class=\"muted small\">Reads the levels you type in the first box below. Two alternatives per task, eight tasks per person.</p><dl class=\"kv\"></dl>");
    }
    if (it.tool === "sample") {
      var v = rec(it.id);
      var t = el("div", { "class": "tool", "data-tool": "sample" });
      t.innerHTML = "<h4>Sample size rules of thumb</h4>" +
        "<div class=\"trio\">" +
        "<label>Tasks per person<input type=\"number\" min=\"1\" data-input=\"t\" value=\"" + esc(v.t || 8) + "\"></label>" +
        "<label>Alternatives per task<input type=\"number\" min=\"2\" data-input=\"a\" value=\"" + esc(v.a || 2) + "\"></label>" +
        "<label>Most levels in any feature<input type=\"number\" min=\"2\" data-input=\"c\" value=\"" + esc(v.c || 4) + "\"></label>" +
        "</div><dl class=\"kv\"></dl>";
      return t;
    }
    return null;
  }

  function renderItem(it, num) {
    var card = el("article", { "class": "item", id: "item-" + it.id, "data-id": it.id });
    var head = el("div", { "class": "ihead" });
    head.innerHTML = "<span class=\"inum\">" + it.num + "</span>" +
      "<div class=\"ititle\"><h3>" + esc(it.title) + "</h3>" +
      (it.urgent ? "<span class=\"tag urgent\">Priority</span>" : "") +
      "<span class=\"tag status\" data-status></span></div>";
    card.appendChild(head);
    card.appendChild(el("p", { "class": "ask" }, esc(it.ask)));
    var SH = window.SHORT || {};
    if (SH[it.id]) {
      card.appendChild(el("p", { "class": "sugg" }, "<span>Suggested</span> " + esc(SH[it.id])));
      var dw = el("details", { "class": "why" });
      dw.innerHTML = "<summary>Why we suggest this</summary><div class=\"body\">" + (it.rec || "") + (it.why || "") + "</div>";
      card.appendChild(dw);
    } else if (it.why) {
      var d1 = el("details", { "class": "why" });
      d1.innerHTML = "<summary>Background and evidence</summary><div class=\"body\">" + it.why + "</div>";
      card.appendChild(d1);
    }
    if (it.rec && !SH[it.id]) {
      var d2 = el("details", { "class": "rec", open: "" });
      d2.innerHTML = "<summary>Suggested answer</summary><div class=\"body\">" + it.rec + "</div>";
      card.appendChild(d2);
    }
    var tool = SH[it.id] ? null : renderTool(it); if (tool) card.appendChild(tool);
    var form = el("div", { "class": "record" });
    form.appendChild(el("p", { "class": "rlabel" }, "What we agree"));
    var own = el("div", { "class": "own" }), std = el("div", { "class": "stdbox" });
    (it.fields || []).forEach(function (f) { own.appendChild(renderField(it, f)); });
    standardFields(it).forEach(function (f) { std.appendChild(renderField(it, f)); });
    if ((it.fields || []).length && !SH[it.id]) form.appendChild(own);
    form.appendChild(std);
    form.appendChild(el("p", { "class": "warn itemwarn", "data-itemwarn": "", role: "status" }));
    card.appendChild(form);
    return card;
  }

  function renderMeta() {
    var m = state.meta;
    var box = $("#meta");
    box.innerHTML =
      "<div class=\"grid2\">" +
      fieldHTML("date", "Date", "date", m.date) +
      fieldHTML("time", "Time", "text", m.time, "For example 10:00 London, 13:00 Addis Ababa") +
      "</div>" +
      fieldHTML("attendees", "Present", "text", m.attendees) +
      fieldHTML("notes_by", "Notes taken by", "text", m.notes_by);
    function fieldHTML(id, label, type, val, ph) {
      var inp = type === "textarea"
        ? "<textarea id=\"m_" + id + "\" data-meta=\"" + id + "\" rows=\"3\"" + (ph ? " placeholder=\"" + esc(ph) + "\"" : "") + ">" + esc(val || "") + "</textarea>"
        : "<input id=\"m_" + id + "\" data-meta=\"" + id + "\" type=\"" + type + "\" value=\"" + esc(val || "") + "\"" + (ph ? " placeholder=\"" + esc(ph) + "\"" : "") + ">";
      return "<div class=\"field\"><label class=\"flabel\" for=\"m_" + id + "\">" + label + "</label>" + inp + "</div>";
    }
  }

  function build() {
    $("#study").textContent = window.MEETING.study;
    var md = state.meta.date || window.MEETING.date;
    $("#sitetitle").textContent = "Team meeting" + (md ? ", " + new Date(md + "T12:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : "");
    $("#purpose").textContent = window.MEETING.purpose;
    renderMeta();
    var ro = $("#runorder");
    if (ro) {
      ro.innerHTML = ""; var c = 0;
      SECTIONS.forEach(function (b, i) {
        ro.appendChild(el("li", {}, "<span class=\"t\">" + c + " to " + (c + (b.mins || 0)) + " min</span><span><a href=\"#sec-" + b.id + "\">" + (i + 1) + ". " + esc(b.title) + "</a> <span class=\"n\">" + b.items.length + " point" + (b.items.length > 1 ? "s" : "") + "</span></span>"));
        c += b.mins || 0;
      });
    }

    var nav = $("#secnav"), main = $("#agenda");
    var clock = 0;
    SECTIONS.forEach(function (s, si) {
      nav.appendChild(el("a", { href: "#sec-" + s.id }, esc(s.title)));
      var sec = el("section", { "class": "sec", id: "sec-" + s.id });
      var when = s.mins ? "<span class=\"mins\">" + clock + " to " + (clock + s.mins) + " min</span>" : "";
      clock += s.mins || 0;
      sec.appendChild(el("h2", {}, (si + 1) + ". " + esc(s.title) + " " + when + " <span class=\"count\" data-seccount=\"" + s.id + "\"></span>"));
      if (s.intro) sec.appendChild(el("p", { "class": "muted" }, esc(s.intro)));
      s.items.forEach(function (it) { sec.appendChild(renderItem(it)); });
      main.appendChild(sec);
    });
    nav.appendChild(el("a", { href: "#summary" }, "Wrap-up"));
    spy();

    var later = $("#later");
    if (later) {
      later.innerHTML = "";
      LATER.forEach(function (it) {
        var d = el("details", { "class": "lateritem" });
        d.innerHTML = "<summary>" + esc(it.title) + "</summary><div class=\"body\"><p><strong>" + esc(it.ask) + "</strong></p>" + it.rec + "</div>";
        later.appendChild(d);
      });
      $("#latercount").textContent = LATER.length;
    }

    var refs = $("#refs");
    window.REFERENCES.forEach(function (r) { refs.appendChild(el("li", {}, r)); });

    all.forEach(refresh);
    refreshSummary();
    if (state.updated) $("#saved").textContent = "Last saved on this device " + new Date(state.updated).toLocaleString();
    if (CFG.endpoint) $("#sharebox").hidden = false;
  }

  /* ---------- live updates ---------- */
  function refresh(it) {
    var card = $("#item-" + it.id); if (!card) return;
    var v = rec(it.id);
    fieldsOf(it).forEach(function (f) {
      var w = $(".field[data-f=\"" + f.id + "\"]", card); if (!w) return;
      var show = visible(f, v);
      w.hidden = !show;
      if (f.other) {
        var ot = $("[data-other=\"" + f.id + "\"]", w);
        var on = f.type === "multi" ? (v[f.id] || []).indexOf(OTHER) >= 0 : v[f.id] === OTHER;
        ot.hidden = !on;
      }
      if (f.type === "calc") $("[data-calc=\"" + f.id + "\"]", w).textContent = f.calc(v);
      if (f.check) { var m = show && filled(v[f.id]) ? f.check(v) : ""; $("[data-warn=\"" + f.id + "\"]", w).textContent = m; }
    });

    var warns = [];
    if (it.check) { var m = it.check(v, state); if (m) warns.push(m); }
    if (v._decision === "Not decided yet" && !filled(v._act)) warns.push("Add an action so this does not get lost.");
    if (NEEDS_TEXT.indexOf(v._decision) >= 0 && !filled(v._changes)) warns.push("Write down what we agreed.");
    if (filled(v._act) && !filled(v._owner)) warns.push("Pick who does the action.");
    if (filled(v._act) && v._due && state.meta.date && v._due < state.meta.date) warns.push("The date is before the meeting.");
    $("[data-itemwarn]", card).textContent = warns.join(" ");

    var st = status(it);
    var tag = $("[data-status]", card);
    tag.textContent = st.label; tag.className = "tag status " + st.cls;
    card.classList.toggle("done", st.cls === "s-done");

    var tool = $("[data-tool]", card);
    if (tool) renderToolValues(it, tool, v);
  }

  function status(it) {
    var v = rec(it.id);
    if (!it.rec) {
      var any = Object.keys(v).some(function (k) { return filled(v[k]); });
      return any ? { label: "Noted", cls: "s-done" } : { label: "Open", cls: "s-open" };
    }
    switch (v._decision) {
      case "Agreed as suggested": case "Agreed as recommended": case "Agreed with changes": case "Different answer agreed": return { label: "Decided", cls: "s-done" };
      case "Not decided yet": case "Needs more information": case "Not discussed": return { label: "Follow up", cls: "s-wait" };
      default: return { label: "Open", cls: "s-open" };
    }
  }

  var spyObs;
  function spy() {
    if (!("IntersectionObserver" in window)) return;
    if (spyObs) spyObs.disconnect();
    var links = $$("#secnav a");
    spyObs = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (l) {
          var on = l.getAttribute("href") === "#" + e.target.id;
          l.setAttribute("aria-current", on ? "true" : "false");
          if (on) { var n = l.parentNode; n.scrollTo({ left: Math.max(0, l.offsetLeft - n.offsetLeft - 20), behavior: "smooth" }); }
        });
      });
    }, { rootMargin: "-80px 0px -70% 0px" });
    $$(".sec").forEach(function (s) { spyObs.observe(s); });
  }

  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  function lcm(a, b) { return a / gcd(a, b) * b; }
  function renderToolValues(it, tool, v) {
    var dl = $("dl", tool), rows = [];
    if (it.tool === "design") {
      var lv = String(v.levels || "").split(/[,\s]+/).map(Number).filter(function (x) { return x >= 2 && x === Math.round(x); });
      if (!lv.length) { dl.innerHTML = "<dt>Waiting for levels</dt><dd>Type them below, for example 3,3,3,3,3,3,4</dd>"; return; }
      var K = lv.reduce(function (s, x) { return s + x - 1; }, 0);
      var L = lv.reduce(lcm, 1), M = lcm(L, 8);
      var N = M; while (N < K) N += M;
      rows = [["Features", lv.length], ["Parameters (dummy coded)", K], ["Fewest tasks the design can have", K],
        ["Smallest total that balances levels and splits into blocks of eight", N + " tasks, " + (N / 8) + " block" + (N / 8 > 1 ? "s" : "")]];
      if (lv.length > 7) rows.push(["Note", "More than seven features; see item A2."]);
    } else if (it.tool === "sample") {
      var t = +v.t || 8, a = +v.a || 2, c = +v.c || 4;
      var jo = Math.ceil(500 * c / (t * a));
      var lou = Math.ceil((0.5 / (t * 0.5 * 0.01)) * 1.96 * 1.96);
      rows = [["Johnson and Orme rule, 500 \u00d7 c \u00f7 (t \u00d7 a)", jo + " per group compared"],
        ["Three cadres in one country", (jo * 3) + " in total"],
        ["Louviere formula (p 0.5, accuracy 0.1, 95% confidence)", lou]];
      var tgt = +v.target;
      if (tgt) rows.push(["Your target per country", tgt + (tgt >= jo * 3 ? ", enough for three cadres of equal size" : ", below three cadres of " + jo)]);
    }
    dl.innerHTML = rows.map(function (r) { return "<dt>" + esc(r[0]) + "</dt><dd>" + esc(r[1]) + "</dd>"; }).join("");
  }

  function refreshSummary() {
    var counts = { "s-done": 0, "s-wait": 0, "s-skip": 0, "s-open": 0 };
    all.forEach(function (it) { counts[status(it).cls]++; });
    var total = all.length;
    var recorded = total - counts["s-open"];
    $("#bar").style.width = Math.round(100 * recorded / total) + "%";
    $("#steplabel").textContent = recorded + " of " + total + " done";

    SECTIONS.forEach(function (s) {
      var n = s.items.filter(function (it) { return status(it).cls !== "s-open"; }).length;
      var c = $("[data-seccount=\"" + s.id + "\"]"); if (c) c.textContent = n + " of " + s.items.length;
    });

    $("#tally").innerHTML =
      "<div><strong>" + counts["s-done"] + "</strong><span>Decided</span></div>" +
      "<div><strong>" + (counts["s-wait"] + counts["s-skip"]) + "</strong><span>Follow up</span></div>" +
      "<div><strong>" + counts["s-open"] + "</strong><span>Not reached</span></div>";

    var urgentOpen = all.filter(function (it) { return it.urgent && status(it).cls !== "s-done"; });
    $("#urgentleft").innerHTML = urgentOpen.length
      ? "Priority points still open: " + urgentOpen.map(function (it) { return "<a href=\"#item-" + it.id + "\">" + it.num + ". " + esc(it.title) + "</a>"; }).join(", ") + "."
      : "All priority points are decided.";

    var acts = actions();
    var tb = $("#actions tbody");
    tb.innerHTML = acts.length ? acts.map(function (a) {
      return "<tr><td><a href=\"#item-" + a.id + "\">" + a.num + "</a></td><td>" + esc(a.text) + "</td><td>" + esc(a.owner) + "</td><td>" + esc(a.due) + "</td></tr>";
    }).join("") : "<tr><td colspan=\"4\" class=\"muted\">No actions recorded yet.</td></tr>";
  }

  function actions() {
    return all.filter(function (it) { return filled(rec(it.id)._act); })
      .map(function (it) { var v = rec(it.id); return { id: it.id, num: it.num, title: it.title, text: v._act || "", owner: v._owner || "", due: v._due || "" }; })
      .sort(function (a, b) { return (a.due || "9999").localeCompare(b.due || "9999"); });
  }

  /* ---------- events ---------- */
  function onInput(e) {
    var t = e.target;
    if (t.hasAttribute("data-meta")) { state.meta[t.getAttribute("data-meta")] = t.value; save(); all.forEach(refresh); return; }
    var card = t.closest(".item"); if (!card) return;
    var it = itemById[card.getAttribute("data-id")], v = rec(it.id);
    if (t.hasAttribute("data-other")) { v[t.getAttribute("data-other") + "__other"] = t.value; }
    else if (t.hasAttribute("data-input")) { v[t.getAttribute("data-input")] = t.value; }
    else if (t.type === "radio" || t.type === "checkbox") {
      var fid = t.name.split("__")[1];
      if (t.type === "radio") v[fid] = t.value;
      else v[fid] = $$("input[name=\"" + t.name + "\"]:checked", card).map(function (x) { return x.value; });
    } else return;
    save(); refresh(it); refreshSummary();
  }

  function onClick(e) {
    var b = e.target.closest("button, [data-filter]"); if (!b) return;
    if (b.hasAttribute("data-clear")) {
      var card = b.closest(".item"), it = itemById[card.getAttribute("data-id")], fid = b.getAttribute("data-clear");
      delete rec(it.id)[fid];
      $$("input[name=\"" + it.id + "__" + fid + "\"]", card).forEach(function (x) { x.checked = false; });
      save(); refresh(it); refreshSummary(); return;
    }
    if (b.hasAttribute("data-filter")) { applyFilter(b.getAttribute("data-filter")); return; }
    switch (b.id) {
      case "expand": $$("details.why").forEach(function (d) { d.open = true; }); break;
      case "collapse": $$("details.why, details.rec").forEach(function (d) { d.open = false; }); break;
      case "theme": toggleTheme(); break;
      case "x-md": download("meeting-minutes-" + (state.meta.date || "") + ".md", minutes(), "text/markdown"); break;
      case "x-csv": download("meeting-decisions-" + (state.meta.date || "") + ".csv", csv(), "text/csv"); break;
      case "x-json": download("meeting-notes-" + (state.meta.date || "") + ".json", JSON.stringify(state, null, 2), "application/json"); break;
      case "x-print": window.print(); break;
      case "x-copy": copyMinutes(b); break;
      case "i-merge": pick("merge"); break;
      case "i-replace": pick("replace"); break;
      case "wipe":
        if (b.dataset.armed) { state = blank(); save(); location.reload(); }
        else {
          b.dataset.armed = "1"; b.textContent = "Click again to clear everything on this device";
          setTimeout(function () { delete b.dataset.armed; b.textContent = "Clear all notes on this device"; }, 5000);
        }
        break;
      case "s-send": sendShared(b); break;
      case "s-load": loadShared(b); break;
    }
  }

  function applyFilter(kind) {
    $$("[data-filter]").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-filter") === kind ? "true" : "false"); });
    all.forEach(function (it) {
      var c = $("#item-" + it.id), st = status(it).cls, show = true;
      if (kind === "urgent") show = !!it.urgent;
      if (kind === "open") show = st === "s-open" || st === "s-wait";
      c.hidden = !show;
    });
    $$(".sec").forEach(function (s) { s.hidden = $$(".item", s).every(function (c) { return c.hidden; }); });
  }

  /* ---------- export ---------- */
  function valueText(f, v) {
    var x = v[f.id];
    if (Array.isArray(x)) x = x.map(function (o) { return o === OTHER && v[f.id + "__other"] ? "Other: " + v[f.id + "__other"] : o; }).join("; ");
    else if (x === OTHER && v[f.id + "__other"]) x = "Other: " + v[f.id + "__other"];
    if (f.type === "calc") x = f.calc(v);
    if (f.unit && filled(x)) x = x + " " + f.unit;
    return x;
  }

  function lab(l) { return /[?:]$/.test(l) ? l + " " : l + ": "; }

  function minutes() {
    var m = state.meta, out = [];
    out.push("# " + window.MEETING.title);
    out.push("", "_" + window.MEETING.study + "_", "");
    out.push("- Date: " + (m.date || "") + (m.time ? ", " + m.time : ""));
    if (m.attendees) out.push("- Present: " + m.attendees);
    if (m.notes_by) out.push("- Notes: " + m.notes_by);
    SECTIONS.forEach(function (s) {
      out.push("", "## " + s.title);
      s.items.forEach(function (it) {
        var v = rec(it.id);
        out.push("", "### " + it.num + ". " + it.title, "");
        out.push("**Question:** " + it.ask);
        if (it.rec) out.push("", "**Decision:** " + (v._decision || "Not recorded"));
        if (NEEDS_TEXT.indexOf(v._decision) >= 0 && filled(v._changes)) out.push("", "**Agreed:** " + v._changes);
        var lines = [];
        (it.fields || []).forEach(function (f) {
          if (!visible(f, v)) return;
          var x = valueText(f, v);
          if (filled(x) && !(f.type === "calc" && !x)) lines.push("- " + lab(f.label) + String(x).replace(/\n+/g, " / "));
        });
        if (lines.length) out.push("") , out.push.apply(out, lines);
        if (filled(v._notes)) out.push("", "**Notes:** " + v._notes);
        if (filled(v._act)) out.push("", "**Action:** " + (v._act || "") + (v._owner ? " (" + v._owner + (v._due ? ", by " + v._due : "") + ")" : ""));
      });
    });
    var acts = actions();
    out.push("", "## Action list", "");
    if (!acts.length) out.push("No actions recorded.");
    else {
      out.push("| Item | Action | Owner | Due |", "|---|---|---|---|");
      acts.forEach(function (a) { out.push("| " + a.num + " | " + a.text.replace(/\|/g, "/") + " | " + a.owner.replace(/\|/g, "/") + " | " + a.due + " |"); });
    }
    return out.join("\n") + "\n";
  }

  function csv() {
    var head = ["No.", "Block", "Point", "Priority", "Decision", "What we agreed", "Answers", "Notes", "Action", "Who", "By when"];
    var rows = [head];
    all.forEach(function (it) {
      var v = rec(it.id);
      var ans = (it.fields || []).filter(function (f) { return visible(f, v) && filled(valueText(f, v)); })
        .map(function (f) { return lab(f.label) + valueText(f, v); }).join(" | ");
      rows.push([it.num, it.section.title, it.title, it.urgent ? "Yes" : "", v._decision || "", v._changes || "", ans, v._notes || "",
        v._act || "", filled(v._act) ? v._owner || "" : "", filled(v._act) ? v._due || "" : ""]);
    });
    return "\ufeff" + rows.map(function (r) { return r.map(function (c) { c = String(c); return /[",\n\r]/.test(c) ? "\"" + c.replace(/"/g, "\"\"") + "\"" : c; }).join(","); }).join("\r\n");
  }

  function download(name, text, type) {
    var a = el("a", { href: URL.createObjectURL(new Blob([text], { type: type + ";charset=utf-8" })), download: name });
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  function copyMinutes(b) {
    var txt = minutes();
    var done = function () { b.textContent = "Copied"; setTimeout(function () { b.textContent = "Copy minutes as text"; }, 1800); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, fallback); else fallback();
    function fallback() { var ta = el("textarea"); ta.value = txt; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); done(); } catch (e) {} ta.remove(); }
  }

  /* ---------- import and merge ---------- */
  function pick(mode) {
    var inp = el("input", { type: "file", accept: ".json,application/json" });
    inp.onchange = function () {
      var f = inp.files[0]; if (!f) return;
      var r = new FileReader();
      r.onload = function () {
        try { var other = JSON.parse(r.result); if (!other || !other.items) throw 0; apply(other, mode); flash("#imsg", (mode === "merge" ? "Merged " : "Loaded ") + f.name + "."); }
        catch (e) { flash("#imsg", "That file is not a notes file from this site."); }
      };
      r.readAsText(f);
    };
    inp.click();
  }
  function apply(other, mode) {
    if (mode === "replace") state = { meta: other.meta || {}, items: other.items || {}, updated: null };
    else state = merge(state, other);
    save(); rebuild();
  }
  function mergeVal(a, b) {
    if (!filled(b)) return a;
    if (!filled(a)) return b;
    if (Array.isArray(a) || Array.isArray(b)) {
      var out = [].concat(a); [].concat(b).forEach(function (x) { if (out.indexOf(x) < 0) out.push(x); }); return out;
    }
    if (String(a).trim() === String(b).trim()) return a;
    if (String(a).indexOf(String(b)) >= 0) return a;
    return a + "\n\n[From the other file] " + b;
  }
  function merge(a, b) {
    var out = { meta: {}, items: {}, updated: null };
    var mk = {}; Object.keys(a.meta || {}).concat(Object.keys(b.meta || {})).forEach(function (k) { mk[k] = 1; });
    Object.keys(mk).forEach(function (k) {
      var x = (a.meta || {})[k], y = (b.meta || {})[k];
      out.meta[k] = (k === "date") ? (x || y) : mergeVal(x, y);
    });
    var ik = {}; Object.keys(a.items || {}).concat(Object.keys(b.items || {})).forEach(function (k) { ik[k] = 1; });
    Object.keys(ik).forEach(function (id) {
      var x = (a.items || {})[id] || {}, y = (b.items || {})[id] || {}, o = {};
      var fk = {}; Object.keys(x).concat(Object.keys(y)).forEach(function (k) { fk[k] = 1; });
      Object.keys(fk).forEach(function (k) {
        var single = /^_(decision|action)$/.test(k) || (itemById[id] && (itemById[id].fields || []).some(function (f) { return f.id === k && (f.type === "single" || f.type === "number" || f.type === "date"); }));
        o[k] = single ? (filled(x[k]) ? x[k] : y[k]) : mergeVal(x[k], y[k]);
      });
      out.items[id] = o;
    });
    return out;
  }
  function rebuild() {
    $("#agenda").innerHTML = ""; $$("#secnav a").forEach(function (a) { a.parentNode.removeChild(a); }); $("#refs").innerHTML = "";
    build();
  }
  function flash(sel, msg) { var e = $(sel); e.textContent = msg; }

  /* ---------- optional shared Google Sheet ---------- */
  function sendShared(b) {
    var who = state.meta.notes_by || "";
    b.disabled = true; flash("#smsg", "Sending\u2026");
    fetch(CFG.endpoint, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ who: who, sent: new Date().toISOString(), state: state, minutes: minutes() }) })
      .then(function (r) { return r.text(); })
      .then(function () { flash("#smsg", "Sent to the team sheet at " + time(new Date().toISOString()) + "."); })
      .catch(function () { flash("#smsg", "Could not reach the team sheet. Your notes are still saved here; download the notes file instead."); })
      .then(function () { b.disabled = false; });
  }
  function loadShared(b) {
    b.disabled = true; flash("#smsg", "Loading\u2026");
    fetch(CFG.endpoint + (CFG.endpoint.indexOf("?") < 0 ? "?" : "&") + "latest=1")
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (!d || !d.state) throw 0;
        state = merge(state, d.state); save(); rebuild();
        flash("#smsg", "Merged the latest notes from the team sheet" + (d.who ? " (sent by " + d.who + ")" : "") + ".");
      })
      .catch(function () { flash("#smsg", "Could not load from the team sheet."); })
      .then(function () { b.disabled = false; });
  }

  /* ---------- theme ---------- */
  function toggleTheme() {
    var root = document.documentElement;
    var dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = dark ? "light" : "dark";
    try { localStorage.setItem("dce-theme", root.dataset.theme); } catch (e) {}
    themeLabel();
  }
  function themeLabel() {
    var root = document.documentElement;
    var dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    $("#theme").textContent = dark ? "Light mode" : "Dark mode";
  }

  document.addEventListener("DOMContentLoaded", function () {
    build(); themeLabel();
    if (window.matchMedia) { var mq = matchMedia("(prefers-color-scheme: dark)"); if (mq.addEventListener) mq.addEventListener("change", themeLabel); }
    document.addEventListener("input", function (e) { if (e.target.type !== "radio" && e.target.type !== "checkbox") onInput(e); });
    document.addEventListener("change", function (e) { if (e.target.type === "radio" || e.target.type === "checkbox") onInput(e); });
    document.addEventListener("click", onClick);
    window.addEventListener("storage", function (e) { if (e.key === KEY) { state = load(); rebuild(); } });
  });
})();
