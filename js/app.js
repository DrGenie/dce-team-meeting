/* Builds the meeting paper from agenda.js, keeps each reader's comments in
   their browser, and sends them to Mesfin by email (or copy / download). */
(function () {
  "use strict";
  var M = window.MEETING, ITEMS = window.ITEMS;
  var KEY = "dce-meeting-2026-12-21";
  var AGREE = ["Agree", "Agree with changes", "I see it differently"];
  var NAMES = ["Rocco", "Meskerem", "Mesfin", "Someone else"];

  var state = load();
  function load() { try { var s = JSON.parse(localStorage.getItem(KEY)); if (s && s.items) return s; } catch (e) {} return { who: "", whoOther: "", general: "", items: {} }; }
  function save() { state.saved = new Date().toISOString(); try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
  function rec(id) { return state.items[id] || (state.items[id] = {}); }

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function filled(v) { return v != null && String(v).trim() !== ""; }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function hm(mins) { mins = ((mins % 1440) + 1440) % 1440; return pad(Math.floor(mins / 60)) + ":" + pad(mins % 60); }

  var startUTC = new Date(M.start);
  var startMin = startUTC.getUTCHours() * 60 + startUTC.getUTCMinutes();

  /* ---------- masthead ---------- */
  function mast() {
    $("#study").textContent = M.study;
    $("#mtitle").textContent = M.title;
    $("#mdate").textContent = M.dateLabel;
    $("#times").innerHTML = M.zones.map(function (z) {
      return "<div><b>" + hm(startMin + z.offset * 60) + "</b><span>" + esc(z.city) + " (" + z.abbr + ")</span></div>";
    }).join("") + "<div><b>" + M.length + " min</b><span>on " + esc(M.where) + "</span></div>";

    // 24-hour chart, aligned on London time. Shaded: 08:00 to 18:00 local.
    var pct = function (h) { return (h / 24 * 100).toFixed(3) + "%"; };
    var line = startMin / 60;
    var html = M.zones.map(function (z) {
      var a = 8 - z.offset, b = 18 - z.offset, seg = [];
      a = ((a % 24) + 24) % 24; b = ((b % 24) + 24) % 24;
      if (a < b) seg.push([a, b]); else { seg.push([a, 24]); seg.push([0, b]); }
      var local = hm(startMin + z.offset * 60);
      return "<div class=\"zrow\"><span class=\"zname\">" + esc(z.city) + "</span><div class=\"ztrack\">" +
        seg.map(function (s) { return "<span class=\"zday\" style=\"left:" + pct(s[0]) + ";width:" + pct(s[1] - s[0]) + "\"></span>"; }).join("") +
        "<span class=\"zline\" style=\"left:" + pct(line) + "\"></span>" +
        "<span class=\"zlocal\" style=\"left:" + pct(line) + "\">" + local + "</span></div></div>";
    }).join("");
    html += "<div class=\"zrow\"><span class=\"zname\"></span><div style=\"position:relative;height:16px\">" +
      [3, 6, 9, 12, 15, 18, 21].map(function (h) { return "<span class=\"ztick" + (h % 6 ? " minor" : "") + "\" style=\"top:0;left:" + pct(h) + "\">" + pad(h % 24) + ":00</span>"; }).join("") +
      "</div></div><p class=\"zkey\"><i></i>08:00 to 18:00 local time. Hours along the bottom are London time.</p>";
    $("#zones").innerHTML = html;
  }

  /* ---------- intro, stages, name ---------- */
  function intro() {
    $("#intro").innerHTML = M.intro.map(function (p) { return "<p>" + p + "</p>"; }).join("");
    $("#links").innerHTML = M.links.map(function (l) { return "<a href=\"" + l.url + "\" target=\"_blank\" rel=\"noopener\">" + esc(l.label) + "</a>"; }).join("");
    $("#stages").innerHTML = window.STAGES.map(function (s) {
      return "<li class=\"" + (s.done ? "done" : s.now ? "now" : "") + "\"><b>" + esc(s.label) + "</b><span>" + esc(s.note) + "</span></li>";
    }).join("");
    $("#whopick").innerHTML = NAMES.map(function (n, i) {
      return "<label><input type=\"radio\" name=\"who\" value=\"" + esc(n) + "\"" + (state.who === n ? " checked" : "") + ">" + esc(n) + "</label>";
    }).join("");
    $("#whoother").value = state.whoOther || "";
    $("#whoother").hidden = state.who !== "Someone else";
    var a = $("#mailto-plain"); a.textContent = M.email; a.href = "mailto:" + M.email;
    $("#general").value = state.general || "";
    $("#sources").innerHTML = window.SOURCES.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("");
  }

  /* ---------- agenda table and side nav ---------- */
  function agenda() {
    var t = startMin + 3 * 60, rows = [], nav = [];
    ITEMS.forEach(function (it, i) {
      var from = hm(t), to = hm(t + it.mins); t += it.mins;
      rows.push("<tr><td>" + (i + 1) + "</td><td><a href=\"#" + it.id + "\">" + esc(it.title) + "</a>" + (it.decision ? "<span class=\"dec\">decision needed</span>" : "") + "</td><td class=\"r\">" + from + " to " + to + "</td></tr>");
      nav.push("<li><a href=\"#" + it.id + "\" data-nav=\"" + it.id + "\"><span>" + (i + 1) + "</span><span>" + esc(it.title) + " <span class=\"dot\" data-dot=\"" + it.id + "\"></span></span></a></li>");
    });
    $("#agenda").innerHTML = rows.join("");
    $("#sidenav").innerHTML = nav.join("");
    $("#tzhead").textContent = "Addis Ababa time";
  }

  /* ---------- items ---------- */
  function inputHTML(it, f) {
    var v = rec(it.id)[f.id] || "", name = it.id + "__" + f.id;
    if (f.type === "choice") {
      return "<div class=\"field\"><span class=\"lab\">" + esc(f.label) + "</span><div class=\"opts\">" +
        f.options.map(function (o) { return "<label><input type=\"radio\" name=\"" + name + "\" data-k=\"" + f.id + "\" value=\"" + esc(o) + "\"" + (v === o ? " checked" : "") + ">" + esc(o) + "</label>"; }).join("") + "</div></div>";
    }
    if (f.type === "textarea") return "<div class=\"field\"><label for=\"" + name + "\">" + esc(f.label) + "</label><textarea id=\"" + name + "\" data-k=\"" + f.id + "\" rows=\"3\">" + esc(v) + "</textarea></div>";
    return "<div class=\"field\"><label for=\"" + name + "\">" + esc(f.label) + "</label><input id=\"" + name + "\" type=\"" + (f.type === "date" ? "date" : "text") + "\" data-k=\"" + f.id + "\" value=\"" + esc(v) + "\"></div>";
  }

  function items() {
    var t = startMin + 3 * 60;
    $("#items").innerHTML = ITEMS.map(function (it, i) {
      var from = hm(t); t += it.mins;
      var v = rec(it.id), out = [];
      out.push("<section class=\"item\" id=\"" + it.id + "\" data-id=\"" + it.id + "\">");
      out.push("<div class=\"ihead\"><span class=\"inum\">" + (i + 1) + "</span><h2>" + esc(it.title) + "</h2><p class=\"imeta\">" + from + " Addis Ababa, " + it.mins + " min" + (it.decision ? "<span class=\"dec\">decision needed</span>" : "") + "</p></div>");
      out.push("<div class=\"body\">" + it.background + "</div>");
      if (it.suggest) out.push("<div class=\"mine\"><h3>What I suggest</h3>" + it.suggest + "</div>");
      if (it.ask) out.push("<p class=\"ask\"><b>To decide:</b> " + esc(it.ask) + "</p>");
      if (!it.noView) {
        out.push("<div class=\"view\"><h3>Your view</h3>");
        if (!it.noChoice && it.suggest) {
          out.push("<div class=\"agree\" role=\"radiogroup\" aria-label=\"Your view on my suggestion\">" + AGREE.map(function (a) {
            return "<label><input type=\"radio\" name=\"" + it.id + "__view\" data-k=\"view\" value=\"" + esc(a) + "\"" + (v.view === a ? " checked" : "") + ">" + esc(a) + "</label>";
          }).join("") + "</div>");
        }
        (it.inputs || []).forEach(function (f) { out.push(inputHTML(it, f)); });
        out.push("<div class=\"field\"><label for=\"" + it.id + "__c\">Comments</label><textarea id=\"" + it.id + "__c\" data-k=\"comment\" rows=\"3\">" + esc(v.comment || "") + "</textarea></div>");
        out.push("<p class=\"saved\" data-saved></p></div>");
      }
      out.push("</section>");
      return out.join("");
    }).join("");
  }

  /* ---------- progress ---------- */
  function hasView(it) { var v = rec(it.id); return Object.keys(v).some(function (k) { return filled(v[k]); }); }
  function progress() {
    var viewable = ITEMS.filter(function (it) { return !it.noView; });
    var n = viewable.filter(hasView).length;
    $("#progress").textContent = "You have commented on " + n + " of " + viewable.length + " items.";
    $("#count").textContent = n ? "You have added your view on " + n + " of " + viewable.length + " items." : "You have not added any views yet.";
    ITEMS.forEach(function (it) { var d = $("[data-dot=\"" + it.id + "\"]"); if (d) d.textContent = hasView(it) ? "\u2713" : ""; });
  }

  /* ---------- the email text ---------- */
  function who() { return state.who === "Someone else" ? (state.whoOther || "Someone else") : (state.who || "Not given"); }
  function text() {
    var out = [];
    out.push("Comments on the team meeting paper, " + M.dateLabel);
    out.push("From: " + who());
    out.push("");
    ITEMS.forEach(function (it, i) {
      if (it.noView) return;
      var v = rec(it.id), lines = [];
      if (filled(v.view)) lines.push("View: " + v.view);
      (it.inputs || []).forEach(function (f) { if (filled(v[f.id])) lines.push(f.label + ": " + String(v[f.id]).trim()); });
      if (filled(v.comment)) lines.push("Comments: " + v.comment.trim());
      out.push((i + 1) + ". " + it.title);
      out.push(lines.length ? lines.join("\n") : "(no comment)");
      out.push("");
    });
    if (filled(state.general)) { out.push("Anything else:"); out.push(state.general.trim()); out.push(""); }
    return out.join("\n");
  }

  function flash(m) { $("#msg").textContent = m; }
  function copy(txt, done, fail) {
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, fallback); else fallback();
    function fallback() {
      var ta = document.createElement("textarea"); ta.value = txt; document.body.appendChild(ta); ta.select();
      var ok = false; try { ok = document.execCommand("copy"); } catch (e) {}
      document.body.removeChild(ta); (ok ? done : fail || function () {})();
    }
  }

  function sendMail() {
    if (!state.who) { flash("Please pick your name at the top first."); $("#whopick").scrollIntoView({ block: "center" }); return; }
    var body = text(), subject = "Team meeting comments from " + who();
    var url = "mailto:" + M.email + "?subject=" + encodeURIComponent(subject) + "&body=";
    if (encodeURIComponent(body).length < 1800) {
      location.href = url + encodeURIComponent(body);
      flash("Your email app should now be open with your comments. Press send there.");
    } else {
      copy(body, function () {
        location.href = url + encodeURIComponent("My comments are pasted below.\n\n");
        flash("Your comments are too long for the email link, so they have been copied. Paste them into the email that just opened, then press send.");
      }, function () {
        flash("Your comments are too long to put in the email directly. Use Download, then attach the file to an email to " + M.email + ".");
      });
    }
  }

  function download() {
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text()], { type: "text/plain;charset=utf-8" }));
    a.download = "meeting-comments-" + who().replace(/\W+/g, "-").toLowerCase() + ".txt";
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); document.body.removeChild(a); }, 500);
    flash("Downloaded. Attach the file to an email to " + M.email + ".");
  }

  /* ---------- events ---------- */
  function onField(e) {
    var t = e.target;
    if (t.name === "who") { state.who = t.value; $("#whoother").hidden = t.value !== "Someone else"; save(); return; }
    if (t.id === "whoother") { state.whoOther = t.value; save(); return; }
    if (t.id === "general") { state.general = t.value; save(); return; }
    var sec = t.closest(".item"); if (!sec || !t.dataset.k) return;
    rec(sec.dataset.id)[t.dataset.k] = t.value; save();
    var s = $("[data-saved]", sec); if (s) s.textContent = "Saved in this browser";
    progress();
    if (!$("#preview").hidden) $("#preview").textContent = text();
  }

  var clearArmed = false;
  function onClick(e) {
    var b = e.target.closest("button"); if (!b) return;
    switch (b.id) {
      case "b-mail": sendMail(); break;
      case "b-copy": copy(text(), function () { flash("Copied. Paste it into an email to " + M.email + "."); }, function () { flash("Copying is blocked here. Use Download instead."); }); break;
      case "b-dl": download(); break;
      case "b-view": var p = $("#preview"); p.hidden = !p.hidden; p.textContent = text(); b.textContent = p.hidden ? "Preview" : "Hide preview"; break;
      case "b-clear":
        if (!clearArmed) { clearArmed = true; b.textContent = "Press again to clear everything you wrote"; setTimeout(function () { clearArmed = false; b.textContent = "Clear my comments"; }, 5000); }
        else { state = { who: "", whoOther: "", general: "", items: {} }; save(); location.reload(); }
        break;
      case "theme":
        var r = document.documentElement, dark = r.dataset.theme ? r.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
        r.dataset.theme = dark ? "light" : "dark"; try { localStorage.setItem("dce-theme", r.dataset.theme); } catch (x) {}
        themeLabel(); break;
    }
  }
  function themeLabel() {
    var r = document.documentElement, dark = r.dataset.theme ? r.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    $("#theme").textContent = dark ? "Light" : "Dark";
  }

  function spy() {
    if (!("IntersectionObserver" in window)) return;
    var links = $$("[data-nav]");
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) links.forEach(function (l) { l.setAttribute("aria-current", l.dataset.nav === e.target.id ? "true" : "false"); }); });
    }, { rootMargin: "-20% 0px -70% 0px" });
    $$(".item").forEach(function (s) { io.observe(s); });
  }

  document.addEventListener("DOMContentLoaded", function () {
    mast(); intro(); agenda(); items(); progress(); themeLabel(); spy();
    document.addEventListener("input", onField);
    document.addEventListener("change", function (e) { if (e.target.type === "radio") onField(e); });
    document.addEventListener("click", onClick);
  });
})();
