(function () {
  const W = window.WEDDING;
  const $ = (s, r = document) => r.querySelector(s);
  const TZ = "Asia/Ho_Chi_Minh";
  const DOW = ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Lấy ngày/giờ theo giờ Việt Nam, không phụ thuộc máy khách
  function parts(iso) {
    const d = new Date(iso);
    const p = Object.fromEntries(
      new Intl.DateTimeFormat("en-GB", {
        timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit",
        hour: "2-digit", minute: "2-digit", weekday: "short", hour12: false,
      }).formatToParts(d).map((x) => [x.type, x.value])
    );
    const wd = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.weekday);
    return { d, y: +p.year, m: +p.month, day: +p.day, hh: p.hour, mm: p.minute, wd };
  }
  const pad = (n) => String(n).padStart(2, "0");

  // ---------- Bind text ----------
  document.querySelectorAll("[data-bind]").forEach((el) => {
    const v = el.dataset.bind.split(".").reduce((o, k) => (o ? o[k] : ""), W);
    el.textContent = v || "";
  });
  document.title = `Thiệp Cưới ${W.groom.short} & ${W.bride.short}`;

  const iso = (date, time) => `${date}T${time || "00:00"}:00+07:00`;
  const hide = (sel) => { const el = $(sel); if (el) el.hidden = true; };
  const cer = parts(iso(W.ceremony.date, W.ceremony.time));
  cer.hasTime = !!W.ceremony.time;
  const hasParty = !!W.party.date;
  // Sự kiện chính: tiệc cưới nếu có, không thì lễ thành hôn
  const party = hasParty ? parts(iso(W.party.date, W.party.time)) : cer;
  party.hasTime = hasParty ? !!W.party.time : cer.hasTime;
  $("#coverDate").textContent = `${party.day} tháng ${pad(party.m)}, ${party.y}`;
  $("#heroDate").textContent = `${pad(party.day)} . ${pad(party.m)} . ${party.y}`;
  $("#footerNames").innerHTML = `<span>${esc(W.groom.short)}</span><i>&amp;</i><span>${esc(W.bride.short)}</span>`;

  function dateBox(p) {
    return `<div class="side">${DOW[p.wd]}</div>
      <div>${p.hasTime ? `<span class="hour">${p.hh}:${p.mm}</span>` : ""}<span class="day">${pad(p.day)}</span></div>
      <div class="side">Tháng ${pad(p.m)}<br/>${p.y}</div>`;
  }
  $("#ceremonyDate").innerHTML = dateBox(cer);
  if (hasParty) {
    $("#partyDate").innerHTML = dateBox(party);
    hide("#saveDateTitle");
    if (!W.party.welcome && !W.party.start) hide("#partyTimes");
  } else hide("#partyInfo");
  if (!cer.hasTime) hide("#cerAt");
  if (!W.ceremony.lunar) hide('[data-bind="ceremony.lunar"]');
  if (!W.brideFamily.address) hide('[data-bind="brideFamily.address"]');
  if (!W.groomFamily.address) hide('[data-bind="groomFamily.address"]');

  // ---------- Images ----------
  $("#coverImg").src = W.cover;
  const track = $("#albumTrack"), thumbs = $("#thumbs");
  W.album.forEach((src, i) => {
    track.insertAdjacentHTML("beforeend", `<img src="${esc(src)}" alt="Ảnh ${i + 1}" loading="lazy" data-i="${i}">`);
    thumbs.insertAdjacentHTML("beforeend", `<img src="${esc(src)}" alt="" loading="lazy" data-i="${i}">`);
  });
  let idx = 0, timer;
  function go(i) {
    idx = (i + W.album.length) % W.album.length;
    track.style.transform = `translateX(-${idx * 100}%)`;
    $("#albumCount").textContent = `${idx + 1} / ${W.album.length}`;
    thumbs.querySelectorAll("img").forEach((t, j) => t.classList.toggle("active", j === idx));
    clearInterval(timer);
    timer = setInterval(() => go(idx + 1), 4500);
  }
  $(".album .prev").onclick = () => go(idx - 1);
  $(".album .next").onclick = () => go(idx + 1);
  thumbs.onclick = (e) => e.target.dataset.i && go(+e.target.dataset.i);
  let sx = 0;
  track.addEventListener("touchstart", (e) => (sx = e.touches[0].clientX), { passive: true });
  track.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - sx;
    if (Math.abs(dx) > 40) go(idx + (dx < 0 ? 1 : -1));
  });
  track.onclick = (e) => {
    if (e.target.tagName !== "IMG") return;
    $("#lightboxImg").src = e.target.src;
    $("#lightbox").hidden = false;
  };
  go(0);

  // ---------- Calendar ----------
  (function () {
    const first = new Date(Date.UTC(party.y, party.m - 1, 1)).getUTCDay(); // 0=CN
    const days = new Date(Date.UTC(party.y, party.m, 0)).getUTCDate();
    const offset = (first + 6) % 7; // bắt đầu từ T2
    let html = `<h4>Tháng ${pad(party.m)} / ${party.y}</h4><div class="cal-grid">`;
    ["T2", "T3", "T4", "T5", "T6", "T7", "CN"].forEach((d) => (html += `<span class="dow">${d}</span>`));
    for (let i = 0; i < offset; i++) html += "<span></span>";
    for (let d = 1; d <= days; d++) html += `<span class="${d === party.day ? "hl" : ""}">${d}</span>`;
    $("#calendar").innerHTML = html + "</div>";
  })();

  // ---------- Countdown ----------
  function tick() {
    let s = Math.max(0, Math.floor((party.d - Date.now()) / 1000));
    $("#cdD").textContent = Math.floor(s / 86400); s %= 86400;
    $("#cdH").textContent = pad(Math.floor(s / 3600)); s %= 3600;
    $("#cdM").textContent = pad(Math.floor(s / 60));
    $("#cdS").textContent = pad(s % 60);
  }
  tick(); setInterval(tick, 1000);

  // ---------- Google Calendar ----------
  const gfmt = (d) => d.toISOString().replace(/[-:]|\.\d{3}/g, "");
  const ymd = (p) => `${p.y}${pad(p.m)}${pad(p.day)}`;
  let dates;
  if (party.hasTime) {
    const end = hasParty && W.party.endTime ? new Date(iso(W.party.date, W.party.endTime)) : new Date(party.d.getTime() + 3 * 36e5);
    dates = `${gfmt(party.d)}/${gfmt(end)}`;
  } else {
    const next = parts(new Date(party.d.getTime() + 864e5).toISOString());
    dates = `${ymd(party)}/${ymd(next)}`; // sự kiện cả ngày
  }
  $("#gcalBtn").href = "https://calendar.google.com/calendar/render?action=TEMPLATE" +
    `&text=${encodeURIComponent(`Đám cưới ${W.groom.short} & ${W.bride.short}`)}` +
    `&dates=${dates}` +
    `&location=${encodeURIComponent(`${W.venues[0].name}, ${W.venues[0].address}`)}`;

  // ---------- Map, dress code, timeline ----------
  // Địa điểm: mỗi bên một thẻ có bản đồ + nút chỉ đường
  const q = (a) => encodeURIComponent(a);
  $("#venues").innerHTML = W.venues.filter((v) => v.address).map((v) => `
    <div class="venue reveal">
      <p class="label">${esc(v.label)}</p>
      <p class="place">${esc(v.name)}</p>
      <p class="muted">${esc(v.address)}</p>
      <div class="map"><iframe loading="lazy" title="Bản đồ ${esc(v.label)}"
        src="${esc(v.mapEmbed || `https://maps.google.com/maps?q=${q(v.address)}&z=15&output=embed`)}"></iframe></div>
      <a class="btn" target="_blank" rel="noopener"
        href="${esc(v.mapUrl || `https://www.google.com/maps/search/?api=1&query=${q(v.address)}`)}">Chỉ đường</a>
    </div>`).join("");
  if (!W.quote || !W.quote.text) hide("#quoteSection");
  if (W.thanks && W.thanks.text) { if (W.thanks.photo) $("#thanksImg").src = W.thanks.photo; else hide(".thanks-photo"); }
  else hide("#thanksSection");
  if (!W.dressCode.note && !W.dressCode.colors.length) hide("#dressSection");
  if (!W.timeline.length) hide("#timelineSection");
  if (!W.gifts.length) hide("#giftSection");
  $("#swatches").innerHTML = W.dressCode.colors.map((c) => `<span style="background:${esc(c)}"></span>`).join("");
  $("#timeline").innerHTML = W.timeline
    .map((t) => `<li class="reveal"><span class="t">${esc(t.time)}</span><span class="dot"></span><span class="n">${esc(t.title)}</span></li>`)
    .join("");

  // ---------- Xác nhận tham dự (ghi vào Google Sheets qua Apps Script) ----------
  if (!W.rsvpEndpoint) { hide("#rsvp"); hide("#rsvpBtn"); }
  $("#rsvpForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const form = e.target, msg = $("#rsvpMsg"), btn = form.querySelector("button");
    if (form.website.value) return; // chặn bot
    const data = new URLSearchParams(new FormData(form));
    data.delete("website");
    msg.textContent = "Đang gửi..."; btn.disabled = true;
    try {
      await fetch(W.rsvpEndpoint, { method: "POST", mode: "no-cors", body: data });
      msg.textContent = "Cảm ơn bạn đã xác nhận! ♡";
      form.reset();
    } catch { msg.textContent = "Gửi thất bại, vui lòng thử lại."; }
    btn.disabled = false;
  });

  // ---------- Gifts ----------
  $("#gifts").innerHTML = W.gifts.map((g) => `
    <div class="gift">
      <p class="upper small">${esc(g.label)}</p>
      <img src="${esc(g.qr)}" alt="Mã QR ${esc(g.bank)}">
      <p><b>${esc(g.bank)}</b></p>
      ${g.account ? `<p class="acc">${esc(g.account)}</p>` : ""}
      <p class="muted">${esc(g.name)}</p>
      ${g.account ? `<button class="copy" data-acc="${esc(g.account)}">Sao chép số tài khoản</button>` : ""}
    </div>`).join("");
  $("#gifts").onclick = async (e) => {
    const b = e.target.closest(".copy"); if (!b) return;
    try { await navigator.clipboard.writeText(b.dataset.acc); b.textContent = "Đã sao chép ✓"; } catch { b.textContent = b.dataset.acc; }
  };
  $("#giftBtn").onclick = () => ($("#giftModal").hidden = false);
  document.querySelectorAll(".modal").forEach((m) =>
    m.addEventListener("click", (e) => { if (e.target === m || e.target.closest(".modal-close")) m.hidden = true; })
  );

  // ---------- Music ----------
  const bgm = $("#bgm"), mbtn = $("#musicBtn");
  let playMusic = () => {}, toggleMusic = () => {};
  const setPlaying = (on) => mbtn.classList.toggle("playing", on);
  if (W.music) {
    // Nhạc từ file mp3
    bgm.src = W.music; mbtn.hidden = false;
    // Trình duyệt chặn phát thì nút ♪ nhấp nháy mời khách bấm
    playMusic = () => bgm.play().catch(() => mbtn.classList.add("hint"));
    toggleMusic = () => (bgm.paused ? playMusic() : bgm.pause());
    bgm.onplay = () => { setPlaying(true); mbtn.classList.remove("hint"); };
    bgm.onpause = () => setPlaying(false);
  } else if (W.youtube && W.youtube.id) {
    // Nhạc từ YouTube. Trình duyệt chặn tự phát có tiếng, nên video tự chạy
    // ở chế độ tắt tiếng ngay khi vào trang; bấm "Mở thiệp" thì bật tiếng.
    // Trình phát nhỏ hiện ở góc khi đang phát có tiếng.
    const id = W.youtube.id, start = W.youtube.start || 0;
    const box = document.createElement("div");
    box.id = "ytBox";
    box.innerHTML = '<div id="ytPlayer"></div>';
    document.body.appendChild(box);
    mbtn.hidden = false;
    let yt, ready = false, want = false, started = false;
    const fail = () => { mbtn.hidden = true; box.remove(); };
    const isOn = () => ready && yt.getPlayerState() === YT.PlayerState.PLAYING && !yt.isMuted();
    const refresh = () => {
      const on = isOn();
      setPlaying(on); box.classList.toggle("show", on);
      mbtn.classList.toggle("hint", want && !on);
    };
    const sound = () => {
      yt.unMute(); yt.setVolume(70);
      if (!started) { started = true; yt.seekTo(start, true); } // phát lại từ đầu bài lần đầu
      yt.playVideo();
      setTimeout(refresh, 1500);
    };
    window.onYouTubeIframeAPIReady = () => {
      yt = new YT.Player("ytPlayer", {
        width: 200, height: 113, videoId: id,
        playerVars: { autoplay: 1, mute: 1, start, loop: 1, playlist: id, playsinline: 1, controls: 0, rel: 0 },
        events: {
          onReady: () => { ready = true; yt.mute(); yt.playVideo(); if (want) sound(); },
          onStateChange: refresh,
          onError: fail,
        },
      });
    };
    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    tag.onerror = fail;
    document.head.appendChild(tag);
    playMusic = () => { want = true; if (ready) sound(); else setTimeout(refresh, 4000); };
    toggleMusic = () => {
      want = true;
      if (!ready) return refresh();
      if (isOn()) { yt.pauseVideo(); want = false; } else sound();
      setTimeout(refresh, 300);
    };
  }
  mbtn.onclick = () => toggleMusic();

  // ---------- Petals ----------
  function petal() {
    const p = document.createElement("span");
    p.className = "petal";
    const dur = 7 + Math.random() * 6;
    p.style.left = Math.random() * 100 + "vw";
    p.style.animationDuration = dur + "s";
    p.style.setProperty("--dx", (Math.random() * 200 - 100) + "px");
    p.style.setProperty("--rot", (Math.random() * 720) + "deg");
    p.style.transform = `scale(${0.6 + Math.random() * 0.8})`;
    $("#petals").appendChild(p);
    setTimeout(() => p.remove(), dur * 1000);
  }
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setInterval(petal, 700);

  // ---------- Reveal ----------
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: 0.15 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  // ---------- Open cover ----------
  function openCard() {
    $("#cover").classList.add("hide");
    document.body.classList.remove("locked");
    playMusic();
  }
  $("#openBtn").onclick = openCard;
  if (new URLSearchParams(location.search).get("open") === "1") openCard();
})();
