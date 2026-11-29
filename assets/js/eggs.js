/*
  Easter eggs. Nothing here is needed to use the site.

  Type anywhere on the page:
    marathon   a runner covers 42.195 km along the bottom of the screen (mind the wall at 30 km)
    cookie     a parody cookie paywall, a nod to the thesis "Consent for sale"
    objection  the law degree speaks
  Also: the Konami code (up up down down left right left right b a) starts the marathon,
  tapping the portrait five times does the same (for phones), and the
  "no cookies" line in the footer opens the cookie wall.
*/
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Console greeting */

  console.log(
    "%cHi, fellow data person.",
    "font: 800 18px 'Proza Libre', sans-serif; color: #2347a0;"
  );
  console.log(
    [
      "SELECT * FROM visitors WHERE opened_devtools = TRUE;",
      "-- 1 row returned: you.",
      "",
      "Since you're here, try typing one of these anywhere on the page:",
      "  marathon    cookie    objection",
      "Or enter the Konami code, if you're old enough to know it.",
      "",
      "Want to talk data? hello@rogierfransen.com"
    ].join("\n")
  );

  /* Helpers */

  function make(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  var toastTimer;
  function toast(title, detail) {
    var old = document.querySelector(".egg-toast");
    if (old) old.remove();
    var box = make("div", "egg-toast");
    box.setAttribute("role", "status");
    box.append(make("strong", "", title));
    if (detail) box.append(make("span", "", detail));
    document.body.append(box);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { box.remove(); }, 6500);
  }

  /* Marathon: 42.195 km in about seven seconds */

  var running = false;
  function marathon() {
    if (running) return;
    var total = 42.195;
    var finishTitle = "🏅 Finished: 42.195 km";
    if (reduceMotion) {
      toast(finishTitle, "That's a marathon. Rogier runs them for fun; you skipped straight to the medal.");
      return;
    }
    running = true;

    var track = make("div", "egg-track");
    track.setAttribute("aria-hidden", "true");
    var runner = make("div", "egg-runner");
    var label = make("span", "km", "0.0 km");
    runner.append(label, make("span", "body", "🏃"));
    track.append(runner);
    document.body.append(track);

    var speed = total / 6; // km per second, before hitting the wall
    var km = 0;
    var last = performance.now();

    function frame(now) {
      var dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      var hitTheWall = km >= 30 && km < 33;
      km = Math.min(total, km + speed * (hitTheWall ? 0.22 : 1) * dt);

      var maxX = track.clientWidth - runner.offsetWidth;
      runner.style.transform = "translateX(" + (km / total) * maxX + "px)";
      label.textContent = (hitTheWall ? "🧱 the wall, " : "") + km.toFixed(1) + " km";

      if (km < total) {
        requestAnimationFrame(frame);
      } else {
        label.textContent = "42.195 km";
        toast(finishTitle, "That's a marathon. Rogier runs them for fun; you just watched one in seven seconds.");
        setTimeout(function () { track.remove(); running = false; }, 1500);
      }
    }
    requestAnimationFrame(frame);
  }

  /* Cookie paywall parody */

  function cookieWall() {
    var dialog = document.querySelector(".egg-dialog");
    if (!dialog) {
      dialog = make("dialog", "egg-dialog");
      dialog.setAttribute("aria-labelledby", "egg-cookie-title");
      dialog.addEventListener("click", function (e) {
        if (e.target === dialog) dialog.close();
      });
      document.body.append(dialog);
    }
    if (typeof dialog.showModal !== "function") return;

    dialog.innerHTML =
      '<h2 id="egg-cookie-title">We value your privacy*</h2>' +
      "<p>This website and our 1,337 partners would like to follow everything you do here. " +
      "Accept all cookies, or pay for a version without them.</p>" +
      '<div class="row">' +
      '<button type="button" class="primary" data-choice>Accept all cookies</button>' +
      '<button type="button" data-choice>Pay €2.99 a month</button>' +
      '<button type="button" class="tiny" data-choice>reject</button>' +
      "</div>" +
      '<p class="fine">*Terms and conditions apply.</p>';

    dialog.querySelectorAll("[data-choice]").forEach(function (button) {
      button.addEventListener("click", function () { reveal(dialog); });
    });
    if (!dialog.open) dialog.showModal();
  }

  function reveal(dialog) {
    dialog.innerHTML =
      '<h2 id="egg-cookie-title">Plot twist: there are no cookies</h2>' +
      "<p>This site sets zero cookies and runs no trackers or analytics, so whatever you clicked, nothing happened.</p>" +
      "<p>What you just saw is a cookie paywall: accept tracking or pay up. " +
      'Rogier wrote his master\'s thesis about them, <a href="/menu/projects#consent-for-sale"><em>Consent for sale</em></a>, ' +
      "and built a model that predicts what a website's privacy is worth.</p>" +
      '<div class="row"><button type="button" class="primary" data-close>Close</button></div>';
    var close = dialog.querySelector("[data-close]");
    close.addEventListener("click", function () { dialog.close(); });
    close.focus();
  }

  /* The law degree speaks */

  function objection() {
    toast(
      "⚖️ Objection sustained.",
      "Rogier also has a law degree. As chair of a tenants' association he helped secure a court ruling of almost €8 million."
    );
  }

  /* Triggers */

  var words = { marathon: marathon, cookie: cookieWall, objection: objection };
  var konami = "arrowup arrowup arrowdown arrowdown arrowleft arrowright arrowleft arrowright b a";
  var typed = "";
  var recentKeys = [];

  document.addEventListener("keydown", function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var target = e.target;
    if (target && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))) return;
    if (document.querySelector(".egg-dialog[open]")) return;

    var key = (e.key || "").toLowerCase();

    recentKeys.push(key);
    if (recentKeys.length > 10) recentKeys.shift();
    if (recentKeys.join(" ") === konami) {
      recentKeys = [];
      marathon();
      return;
    }

    if (key.length !== 1) return;
    typed = (typed + key).slice(-12);
    Object.keys(words).forEach(function (word) {
      if (typed.slice(-word.length) === word) {
        typed = "";
        words[word]();
      }
    });
  });

  document.addEventListener("click", function (e) {
    var trigger = e.target.closest && e.target.closest("[data-egg]");
    if (!trigger) return;
    if (trigger.getAttribute("data-egg") === "cookie") cookieWall();
    if (trigger.getAttribute("data-egg") === "photo") countPhotoTaps();
  });

  var taps = [];
  function countPhotoTaps() {
    var now = Date.now();
    taps = taps.filter(function (t) { return now - t < 2000; });
    taps.push(now);
    if (taps.length >= 5) {
      taps = [];
      marathon();
    }
  }
})();
