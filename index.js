/* ============ EDIT HERE ============ */
  const CONFIG = {
    name: "JOHN DOE",
    brand: "JOHN DOE",
    initials: "JD",
    role: "Web Developer | UI/UX Designer",
    email: "john.doe@example.com",
    tag: "Open for hire, freelance, or collaboration.",
    photo: "assets/img/profile.png",
    stats: [
      ["3", "Release Project"],
      ["1 th", "Experience"],
      ["100%", "On Time"],
    ],
    focus: [
      [
        "01",
        "Production",
        "Frontend Focus",
        "React, TypeScript, smooth animations, and accessibility",
      ],
      [
        "02",
        "Execution",
        "Fast Backend",
        "APIs, databases, and payment integrations",
      ],
      [
        "03",
        "Design",
        "Visual Systems",
        "Brand identity, components, and interactive prototypes",
      ],
    ],
    kpis: [
      ["10+", "Pages"],
      ["99.9%", "Uptime"],
      ["<2 sec", "Page Load"],
    ],

    layers: [
      [
        "L1",
        "User Interface",
        "Responsive Web Application",
        "An intuitive and responsive interface for investors and administrators to access investment information and services across desktop and mobile devices.",
      ],
      [
        "L2",
        "Business Process",
        "Investment Management",
        "Streamlined workflows for investment data management, investor registration, business activity monitoring, and administrative processes.",
      ],
      [
        "L3",
        "Data Management",
        "Centralized Investment Database",
        "Structured data management for investment records, business sectors, investor profiles, and regional investment reports.",
      ],
      [
        "L4",
        "Information Services",
        "Investment Information System",
        "Providing accessible information on investment opportunities, regional potential, business sectors, regulations, and investment procedures in Deli Serdang Regency.",
      ],
      [
        "L5",
        "System Operations",
        "Security & Monitoring",
        "Role-based access control, activity logging, data protection, system monitoring, and reliable database backups.",
      ],
    ],

    projects: [
      [
        "Web",
        "Recipe Finder",
        "Searches recipes by ingredient and shows preparation steps and cooking time.",
        ["React", "API"],
        "P-01",
      ],
      [
        "Backend",
        "Library Management API",
        "Tracks books, memberships, and loans with searchable inventory records.",
        ["Node.js", "Express", "PostgreSQL"],
        "P-02",
      ],
      [
        "Design",
        "Travel App Concept",
        "A mobile interface concept for discovering destinations and planning trips.",
        ["Figma"],
        "P-03",
      ],
      [
        "Web",
        "Weather Dashboard",
        "Displays local forecasts and weekly conditions in a responsive dashboard.",
        ["HTML", "CSS", "JavaScript"],
        "P-04",
      ],
      [
        "Automation",
        "Image Organizer",
        "Sorts image files into dated folders and creates a summary of the collection.",
        ["Python", "Pillow"],
        "P-05",
      ],
    ],
  };

  /* Tour timing (ms). Lower = faster build. */
  const STAGGER = 50; // delay between agents starting in the same batch
  const HOLD = 120; // how long the selection box lingers (does NOT delay the next block)
  const HERO_PAUSE = 3000; // ms to stay on the header (after it is built) before scrolling starts
  const SCROLL_SPEED = 260; // px per second the page drifts down (lower = slower)
  const RESPECT_REDUCED_MOTION = true; // true: phones/PCs with 'reduce motion' skip the tour. Set false to always run it.
  /* ================================== */
  const $ = (s) => document.querySelector(s);
  const esc = (s) =>
    s.replace(
      /[&<>"]/g,
      (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
    );

  document
    .querySelectorAll("[data-name]")
    .forEach((e) => (e.textContent = CONFIG.name));
  document
    .querySelectorAll("[data-brand]")
    .forEach((e) => (e.textContent = CONFIG.brand));
  document
    .querySelectorAll("[data-init]")
    .forEach((e) => (e.textContent = CONFIG.initials));
  document
    .querySelectorAll("[data-role]")
    .forEach((e) => (e.textContent = CONFIG.role));
  document
    .querySelectorAll("[data-tag]")
    .forEach((e) => (e.textContent = CONFIG.tag));
  $("#email").textContent = CONFIG.email;
  $("[data-foot]").textContent = "© 2026 " + CONFIG.name.replace(/\.$/, "");

  if (CONFIG.photo) {
    $("#photo svg").remove();
    const im = new Image();
    im.src = CONFIG.photo;
    im.alt = CONFIG.name;
    $("#photo").prepend(im);
  }

  $("#stats").innerHTML = CONFIG.stats
    .map(
      ([v, l]) =>
        `<div class="stat"><b>${esc(v)}</b><span>${esc(l)}</span></div>`,
    )
    .join("");
  $("#focus").innerHTML = CONFIG.focus
    .map(
      ([n, k, t, d]) =>
        `<article><div class="row mono"><span>${n}.</span><span>${esc(k)}</span></div><h3>${esc(t)}</h3><p>${esc(d)}</p></article>`,
    )
    .join("");
  $("#kpis").innerHTML = CONFIG.kpis
    .map(([v, l]) => `<div><b>${esc(v)}</b><span>${esc(l)}</span></div>`)
    .join("");
  $("#grid").innerHTML = CONFIG.projects
    .map(
      ([cat, t, d, tech, id]) =>
        `<article class="card"><div class="top mono"><span>${esc(cat)}</span><span>${id}</span></div><h3>${esc(t)}</h3><p>${esc(d)}</p><ul>${tech.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></article>`,
    )
    .join("");

  const tabs = $("#tabs"),
    panel = $("#panel");
  tabs.innerHTML = CONFIG.layers
    .map(
      ([k, n], i) =>
        `<button class="tab" role="tab" type="button" data-i="${i}" aria-selected="${i === 0}">${k}: ${esc(n)}</button>`,
    )
    .join("");
  function showLayer(i) {
    const [k, n, t, d] = CONFIG.layers[i];
    tabs
      .querySelectorAll(".tab")
      .forEach((b, j) => b.setAttribute("aria-selected", j === i));
    panel.classList.remove("swap");
    void panel.offsetWidth;
    panel.classList.add("swap");
    panel.innerHTML = `<span class="mono">Layer ${k.slice(1).padStart(2, "0")} // ${esc(n)}</span><h4>${esc(t)}</h4><p>${esc(d)}</p>`;
  }
  tabs.addEventListener("click", (e) => {
    const b = e.target.closest(".tab");
    if (b) showLayer(+b.dataset.i);
  });
  showLayer(0);

  $("#copy").addEventListener("click", async (e) => {
    const b = e.currentTarget;
    try {
      await navigator.clipboard.writeText(CONFIG.email);
      b.textContent = "Copied ✓";
    } catch {
      const r = document.createRange();
      r.selectNodeContents($("#email"));
      const s = getSelection();
      s.removeAllRanges();
      s.addRange(r);
      b.textContent = "Text selected, press copy";
    }
    setTimeout(() => (b.textContent = "Copy Email"), 2000);
  });

  const giant = $(".giant");
  function fitGiant() {
    giant.style.fontSize = "";
    const box = giant.parentElement.clientWidth;
    let fs = parseFloat(getComputedStyle(giant).fontSize);
    giant.style.width = "max-content";
    const w = giant.scrollWidth;
    if (w > 0)
      giant.style.fontSize = Math.min(290, ((fs * box) / w) * 0.995) + "px";
  }
  fitGiant();
  addEventListener("resize", fitGiant);
  if (document.fonts && document.fonts.ready)
    document.fonts.ready.then(fitGiant);

  const bar = $("#progress");
  function onScroll() {
    const h = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleY(${h > 0 ? scrollY / h : 0})`;
  }
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  (() => {
    const c = $("#fx"),
      ctx = c.getContext("2d");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W,
      H,
      dpr,
      pts = [],
      mouse = { x: -999, y: -999 },
      running = false;
    const N = 70;
    function size() {
      dpr = Math.min(devicePixelRatio || 1, 2);
      W = c.clientWidth;
      H = c.clientHeight;
      c.width = W * dpr;
      c.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      pts = Array.from({ length: N }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.8 + 0.6,
      }));
    }
    function frame() {
      if (!running) return;
      ctx.clearRect(0, 0, W, H);
      for (const p of pts) {
        const dx = p.x - mouse.x,
          dy = p.y - mouse.y,
          d = Math.hypot(dx, dy);
        if (d < 140) {
          const f = (140 - d) / 140;
          p.vx += (dx / (d || 1)) * f * 0.35;
          p.vy += (dy / (d || 1)) * f * 0.35;
        }
        p.vx *= 0.96;
        p.vy *= 0.96;
        p.x += p.vx + (Math.random() - 0.5) * 0.1;
        p.y += p.vy + (Math.random() - 0.5) * 0.1;
        if (p.x < 0) p.x = W;
        if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H;
        if (p.y > H) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, 6.283);
        ctx.fillStyle = d < 140 ? "#ff4536" : "rgba(255,255,255,.28)";
        ctx.fill();
      }
      for (let i = 0; i < N; i++)
        for (let j = i + 1; j < N; j++) {
          const a = pts[i],
            b = pts[j],
            d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 90) {
            ctx.strokeStyle = `rgba(255,69,54,${0.16 * (1 - d / 90)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      requestAnimationFrame(frame);
    }
    const sec = $("#contact");
    sec.addEventListener("pointermove", (e) => {
      const r = c.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    });
    sec.addEventListener("pointerleave", () => {
      mouse.x = mouse.y = -999;
    });
    size();
    addEventListener("resize", size);
    if (reduce) {
      ctx.fillStyle = "rgba(255,255,255,.28)";
      pts.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, 6.283);
        ctx.fill();
      });
      return;
    }
    new IntersectionObserver(([en]) => {
      const on = en.isIntersecting;
      if (on && !running) {
        running = true;
        frame();
      } else if (!on) running = false;
    }).observe(sec);
  })();

  /* =====================================================================
   AGENT TOUR: cursors build the whole page while it scrolls by itself
   ===================================================================== */
  const COLORS = [
    "#ff4536",
    "#4aa3ff",
    "#ffd24a",
    "#3ddc84",
    "#c77dff",
    "#ff8fab",
    "#4de1d2",
    "#ffffff",
    "#ff9f43",
    "#8ab4ff",
  ];

  /* every block the agents build, in any order (sorted top to bottom later) */
  const BUILD_DEFS = [
    ["nav", "NAVIGATION", "rv"],
    [".giant", "TITLE", "glitch"],
    [".hello", "TEXT", "rv"],
    [".nameblock", "NAME", "pop"],
    [".pill", "LABEL", "rv"],
    [".lead", "CONTENT", "type"],
    [".btns", "BUTTON", "rv"],
    [".stats", "STATISTIC", "rv"],
    ["#photo", "PICTURE", "photo"],
    ["#focus", "CARD", "rv"],
    ["section .sec-label", "SECTION", "rv"],
    ["section .eyebrow", "LABEL", "rv"],
    ["section h2", "TITLE", "type"],
    ["section .sub", "TEXT", "rv"],
    ["#about .about > div:first-child > p", "TEXT", "rv"],
    ["#about blockquote", "QUOTE", "type"],
    [".princ > div", "ITEM", "rv"],
    [".flag .chip", "LABEL", "rv"],
    [".flag h3", "TITLE", "type"],
    [".flag > p", "TEXT", "rv"],
    ["#kpis", "STATISTIC", "rv"],
    [".layers-h", "LABEL", "rv"],
    ["#tabs", "TABS", "rv"],
    ["#panel", "PANEL", "rv"],
    [".card", "CARD", "rv"],
    [".mail", "CONTACT", "rv"],
    [".socials", "LINKS", "rv"],
    ["footer", "FOOTER", "rv"],
  ];
  function collect() {
    const seen = new Set(),
      out = [];
    BUILD_DEFS.forEach(([q, label, mode]) =>
      document.querySelectorAll(q).forEach((el) => {
        if (!seen.has(el)) {
          seen.add(el);
          out.push({ el, label, mode });
        }
      }),
    );
    out.forEach((b) => {
      const r = b.el.getBoundingClientRect();
      b.y = r.top + scrollY;
      b.x = r.left;
    });
    out.sort(
      (a, b) => Math.round(a.y / 24) - Math.round(b.y / 24) || a.x - b.x,
    );
    return out;
  }

  const jump = (y) => {
    try {
      window.scrollTo({ top: y, left: 0, behavior: "instant" });
    } catch (e) {
      window.scrollTo(0, y);
    }
  };
  const rand = (a, b) => a + Math.random() * (b - a);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  let busy = false,
    runId = 0,
    built = 0,
    total = 1,
    ALL = [];
  let cursors = [],
    boxes = [],
    loopOn = false,
    raf = 0,
    lastT = 0;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.documentElement;
  const layer = document.createElement("div");
  layer.id = "agents";
  layer.setAttribute("aria-hidden", "true");
  document.body.appendChild(layer);
  $("#dots").innerHTML = COLORS.slice(0, 5)
    .map((c) => `<b style="background:${c}"></b>`)
    .join("");

  /* ---- cursor: spring physics + curved path ---- */
  class Cursor {
    constructor(color, x, y) {
      this.x = x;
      this.y = y;
      this.vx = 0;
      this.vy = 0;
      this.seed = rand(0, 9);
      this.tf = () => [x, y];
      this.k = 40;
      this.bow = 0;
      this.sx = x;
      this.sy = y;
      this.d0 = 1;
      this.idle = true;
      this.next = 0;
      this.done = null;
      const el = document.createElement("div");
      el.className = "cur";
      el.innerHTML = `<svg width="17" height="17" viewBox="0 0 16 16"><path d="M1 1l5.2 13.6 2-5.4 5.4-2z" fill="${color}" stroke="#000" stroke-width=".9" stroke-linejoin="round"/></svg>`;
      layer.appendChild(el);
      this.el = el;
      this.draw();
    }
    go(target, { k = 60, bow = 0.14 } = {}) {
      this.tf = typeof target === "function" ? target : () => target;
      const [tx, ty] = this.tf();
      this.k = k;
      this.sx = this.x;
      this.sy = this.y;
      this.d0 = Math.max(24, Math.hypot(tx - this.x, ty - this.y));
      this.bow = (Math.random() < 0.5 ? -1 : 1) * bow;
      this.idle = false;
      return new Promise((res) => {
        this.done = res;
        setTimeout(() => {
          if (this.done === res) {
            this.done = null;
            res();
          }
        }, 3500);
      });
    }
    step(dt, t) {
      if (this.idle && t > this.next) {
        const p = [rand(30, innerWidth - 40), rand(70, innerHeight - 90)];
        this.tf = () => p;
        this.k = 14;
        this.bow = 0;
        this.sx = this.x;
        this.sy = this.y;
        this.d0 = 200;
        this.next = t + rand(1.4, 3);
      }
      let [tx, ty] = this.tf();
      const dist = Math.hypot(tx - this.x, ty - this.y);
      if (this.bow) {
        const prog = clamp(1 - dist / this.d0, 0, 1),
          vx = tx - this.sx,
          vy = ty - this.sy,
          L = Math.hypot(vx, vy) || 1;
        const off = Math.sin(Math.PI * prog) * this.d0 * this.bow;
        tx += (-vy / L) * off;
        ty += (vx / L) * off;
      }
      const c = 2 * Math.sqrt(this.k) * 0.82;
      this.vx += (this.k * (tx - this.x) - c * this.vx) * dt;
      this.vy += (this.k * (ty - this.y) - c * this.vy) * dt;
      this.x += this.vx * dt;
      this.y += this.vy * dt;
      if (dist < 8 && Math.hypot(this.vx, this.vy) < 140 && this.done) {
        const d = this.done;
        this.done = null;
        d();
      }
      this.draw(
        Math.sin(t * 2.3 + this.seed) * 0.5,
        Math.cos(t * 1.9 + this.seed) * 0.5,
      );
    }
    draw(jx = 0, jy = 0) {
      this.el.style.transform = `translate3d(${this.x + jx}px,${this.y + jy}px,0)`;
    }
  }
  function loop(t) {
    if (!loopOn) return;
    const dt = Math.min(0.033, (t - lastT) / 1000 || 0.016);
    lastT = t;
    cursors.forEach((c) => c.step(dt, t / 1000));
    boxes.forEach((b) => b.fn && b.fn());
    raf = requestAnimationFrame(loop);
  }

  /* ---- Figma-style selection box ---- */
  function mkBox(label) {
    const el = document.createElement("div");
    el.className = "sel";
    el.innerHTML = "<i></i><i></i><i></i><i></i><em>" + label + "</em>";
    layer.appendChild(el);
    const o = {
      el,
      fn: null,
      rect(x, y, w, h) {
        el.style.transform = `translate(${x}px,${y}px)`;
        el.style.width = Math.max(0, w) + "px";
        el.style.height = Math.max(0, h) + "px";
      },
    };
    boxes.push(o);
    return o;
  }

  function revealEl(el, mode) {
    const done = () => {
      el.classList.remove("rv-rv", "rv-type", "rv-pop", "rv-glitch");
      el.removeEventListener("animationend", done);
    };
    if (mode === "photo") {
      el.classList.add("gray");
      el.classList.remove("pre");
      el.classList.add("rv-rv");
      setTimeout(() => el.classList.remove("gray"), 450);
    } else {
      el.classList.remove("pre");
      el.classList.add("rv-" + mode);
    }
    el.addEventListener("animationend", done);
    setTimeout(done, 800);
  }

  /* one agent: fly to top-left, drag the box to bottom-right, then reveal the block */
  async function work(b, c, id) {
    const el = b.el;
    const tl = () => {
      const r = el.getBoundingClientRect();
      return [r.left, r.top];
    };
    const br = () => {
      const r = el.getBoundingClientRect();
      return [r.right, r.bottom];
    };
    await c.go(tl, { k: 190 });
    if (id !== runId) return;
    const box = mkBox(b.label);
    box.fn = () => {
      const r = el.getBoundingClientRect();
      box.rect(
        r.left,
        r.top,
        Math.min(Math.max(c.x, r.left), r.right) - r.left,
        Math.min(Math.max(c.y, r.top), r.bottom) - r.top,
      );
    };
    await c.go(br, { k: 230, bow: 0.03 });
    if (id !== runId) return;
    box.fn = () => {
      const r = el.getBoundingClientRect();
      box.rect(r.left, r.top, r.width, r.height);
    };
    revealEl(el, b.mode);
    built++;
    updBar();
    setTimeout(() => {
      box.el.style.opacity = 0;
      setTimeout(() => {
        box.fn = null;
        box.el.remove();
        const i = boxes.indexOf(box);
        if (i > -1) boxes.splice(i, 1);
      }, 300);
    }, HOLD);
    c.idle = true;
    c.next = 0;
  }

  /* ---- eased auto-scroll ---- */
  const ease = (t) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  function scrollSmooth(y, ms, id) {
    return new Promise((res) => {
      const max = root.scrollHeight - innerHeight,
        y0 = scrollY;
      y = clamp(y, 0, max);
      const d = y - y0;
      if (Math.abs(d) < 4) return res();
      const t0 = performance.now();
      (function f(now) {
        if (id !== runId) return res();
        const p = clamp((now - t0) / ms, 0, 1);
        jump(y0 + d * ease(p));
        p < 1 ? requestAnimationFrame(f) : res();
      })(t0);
    });
  }

  /* ---- the tour: page drifts down slowly while agents build whatever enters the screen ---- */
  async function tour(id, cs) {
    const pending = [...ALL],
      working = new Set(),
      free = [...cs];
    let pos = scrollY,
      vel = 0,
      last = performance.now(),
      stuck = 0;
    const t0 = last,
      heroSet = new Set(
        ALL.filter((b) => b.el.getBoundingClientRect().top < innerHeight - 100),
      );
    let heroAt = 0; /* moment the header finished building */
    await new Promise((resolve) => {
      function tick(now) {
        if (id !== runId) return resolve();
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        const max = root.scrollHeight - innerHeight,
          atEnd = pos >= max - 1;

        /* give free agents the next blocks that are on screen */
        for (const b of [...pending]) {
          const q = b.el.getBoundingClientRect();
          if (q.bottom <= 30) {
            revealEl(b.el, b.mode);
            built++;
            updBar();
            pending.splice(pending.indexOf(b), 1);
            continue;
          } /* slipped past: just show it */
          if (!free.length) continue;
          if (q.top < (atEnd ? innerHeight : innerHeight - 100)) {
            pending.splice(pending.indexOf(b), 1);
            const c = free.shift();
            working.add(b);
            work(b, c, id).then(() => {
              working.delete(b);
              free.push(c);
            });
          }
        }

        /* done? */
        if (!pending.length && !working.size) return resolve();

        /* scroll speed: hold while something near the top edge is still being built,
               hurry through empty gaps, otherwise drift at SCROLL_SPEED */
        const near = [...pending, ...working].some((b) => {
          const q = b.el.getBoundingClientRect();
          return q.top < 90 && q.bottom > 0;
        });
        const anyAhead = [...pending].some(
          (b) => b.el.getBoundingClientRect().top < innerHeight,
        );
        if (
          !heroAt &&
          ![...heroSet].some((b) => pending.includes(b) || working.has(b))
        )
          heroAt = now;
        const heroWait =
          (!heroAt || now - heroAt < HERO_PAUSE) && now - t0 < 15000;
        let target = SCROLL_SPEED;
        if (near) target = 0;
        else if (!anyAhead && !working.size) target = SCROLL_SPEED * 4;
        if (heroWait) target = 0;
        vel += (target - vel) * Math.min(1, dt * 3);
        if (!atEnd) {
          pos = Math.min(max, pos + vel * dt);
          jump(pos);
        }
        /* watchdog: if the browser refuses to scroll, don't leave the page half built */
        if (Math.abs(scrollY - pos) > 60) {
          stuck += dt;
          if (stuck > 2) {
            finish(true);
            return resolve();
          }
        } else stuck = 0;
        requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }

  /* ---- status bar ---- */
  function updBar() {
    const n = Math.round((built / total) * 252);
    $("#ly").textContent = n + " / 252 layers";
    $("#mt").style.width = (n / 252) * 100 + "%";
  }
  function setMode(t) {
    $("#md").textContent = t;
  }
  setInterval(() => {
    $("#ag").textContent = Math.round(rand(10, 30)) + " agents";
  }, 1600);

  function finish(toTop) {
    runId++;
    loopOn = false;
    cancelAnimationFrame(raf);
    (ALL.length ? ALL : collect()).forEach((b) =>
      b.el.classList.remove("pre", "gray"),
    );
    document.querySelectorAll(".pre").forEach((e) => e.classList.remove("pre"));
    $("#photo").classList.remove("gray");
    layer.innerHTML = "";
    cursors = [];
    boxes = [];
    root.style.overflow = "";
    root.style.scrollBehavior = "";
    if (toTop) jump(0);
    lenis.start();
    busy = false;
    built = total;
    setMode("Exploring");
    updBar();
  }

  async function intro() {
    const id = ++runId;
    busy = true;
    built = 0;
    layer.innerHTML = "";
    cursors = [];
    boxes = [];
    setMode("Building");
    root.style.overflow = "hidden";
    root.style.scrollBehavior = "auto";
    lenis.stop();
    jump(0);
    fitGiant();
    ALL = collect();
    total = ALL.length;
    ALL.forEach((b) => b.el.classList.add("pre"));
    updBar();

    const W = innerWidth,
      H = innerHeight;
    const core = document.createElement("div");
    core.className = "core";
    core.textContent = CONFIG.initials;
    layer.appendChild(core);
    cursors = COLORS.map(
      (col) => new Cursor(col, W / 2 + rand(-34, 34), H / 2 + rand(-30, 30)),
    );
    loopOn = true;
    lastT = performance.now();
    raf = requestAnimationFrame(loop);

    await sleep(350);
    if (id !== runId) return;
    core.style.opacity = 0;
    core.style.scale = ".4";
    for (let i = 0; i < 16; i++) {
      const sp = document.createElement("b");
      sp.className = "sp";
      sp.textContent = "+";
      sp.style.left = rand(20, W - 20) + "px";
      sp.style.top = rand(60, H - 60) + "px";
      sp.style.animationDelay = rand(0, 0.9) + "s";
      layer.appendChild(sp);
    }
    await Promise.all(
      cursors.map((c) =>
        c.go([rand(30, W - 40), rand(70, H - 90)], {
          k: rand(60, 90),
          bow: 0.2,
        }),
      ),
    );
    if (id !== runId) return;

    await tour(id, cursors);
    if (id !== runId) return;

    await sleep(120);
    cursors.forEach((c) => {
      c.idle = false;
      c.el.style.opacity = 0;
    });
    await scrollSmooth(0, clamp(scrollY * 0.25, 700, 1600), id);
    if (id !== runId) return;
    finish(false);
  }

  /* ---- smooth wheel scrolling (Lenis). Needs the Lenis <script> tag BEFORE this file ---- */
  const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
  function lenisRaf(t) {
    lenis.raf(t);
    requestAnimationFrame(lenisRaf);
  }
  requestAnimationFrame(lenisRaf);
  document.querySelectorAll('nav a[href^="#"]').forEach((a) =>
    a.addEventListener("click", (e) => {
      e.preventDefault();
      lenis.scrollTo(a.getAttribute("href"), { offset: -60, duration: 1.2 });
    }),
  );

  $("#skip").addEventListener("click", () => finish(true));
  $("#replay").addEventListener("click", () => {
    finish(true);
    setTimeout(intro, 60);
  });

  if (reduceMotion && RESPECT_REDUCED_MOTION) {
    setMode("Exploring");
    built = total = 1;
    updBar();
  } else {
    collect().forEach((b) => b.el.classList.add("pre"));
    root.style.overflow = "hidden";
    Promise.race([
      document.fonts ? document.fonts.ready : null,
      sleep(1200),
    ]).then(() => {
      if (!busy) intro();
    });
    setTimeout(() => {
      if (busy) finish(true);
    }, 120000);
  }
