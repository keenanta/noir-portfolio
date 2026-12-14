<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8">
  <title>Portfolio Noir</title>
  <meta name="claude:viewport-fit-sides" content="cover" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anton&family=Caveat:wght@700&family=JetBrains+Mono:wght@500;700&family=Manrope:wght@400;500;700;800&display=swap" />
  <link rel="stylesheet" href="style.css?version=1.0.0" />
  <div id="progress"></div>
</head>

<body>
  <nav>
    <div class="wrap">
      <a class="logo" href="#top"><i data-init>JD</i><span data-brand>NAME</span></a>
      <ul>
        <li><a href="#about">About</a></li>
        <li><a href="#flagship">Flagship</a></li>
        <li><a href="#matrix">Matrix</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
      <span class="status mono"><b></b>Available</span>
      <a class="dispatch mono" href="#contact">Hire me</a>
    </div>
  </nav>

  <main class="wrap" id="top">
    <header class="hero">
      <h1 class="giant" aria-label="Portfolio">PORTFOLIO</h1>
      <span class="hello">Hello, I'm</span>

      <div class="hero-grid">
        <div>
          <h2 class="nameblock" data-name style="margin-bottom: 22px">NAME</h2>
          <br />
          <span class="pill mono" data-role>Web Developer</span>
          <p class="lead" data-bio>
            I design and build fast, clean, easy-to-use digital products, from a
            rough idea to a site running in production.
          </p>
          <div class="btns">
            <a class="btn primary" href="#contact">Start a Project →</a>
            <a class="btn" href="#flagship">View Work</a>
          </div>
          <div class="stats" id="stats"></div>
        </div>

        <div class="photo" id="photo">
          <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <rect width="400" height="500" fill="#f4f4f4" />
            <path d="M0 500 L0 440 Q60 380 150 365 L250 365 Q340 380 400 440 L400 500Z" fill="#111" />
            <path d="M165 365 L200 470 L235 365 L215 345 L185 345Z" fill="#eee" />
            <path d="M192 380 L208 380 L214 500 L186 500Z" fill="#111" />
            <rect x="175" y="300" width="50" height="60" fill="#2a2a2a" />
            <ellipse cx="200" cy="230" rx="62" ry="78" fill="#3a3a3a" />
            <path d="M132 220 Q120 120 200 110 Q285 112 268 220 Q262 160 200 158 Q142 160 132 220Z" fill="#0a0a0a" />
            <path d="M142 150 Q130 90 200 84 Q275 88 262 150 Q240 112 200 114 Q165 112 142 150Z" fill="#0a0a0a" />
          </svg>
          <span class="tag mono" data-tag>Open for work</span>
        </div>

        <aside class="focus" id="focus" aria-label="Main focus"></aside>
      </div>
    </header>

    <section id="about">
      <div class="sec-label mono">
        <span>// 01.00 SEC_ABOUT</span><span>INDEX [01 / 04]</span>
      </div>
      <span class="eyebrow mono">Profile</span>
      <h2>Background &amp; Philosophy</h2>
      <div class="about">
        <div>
          <p>
            Replace this with a short story about how you started, what you are
            good at, and the kind of problems you enjoy most.
          </p>
          <p>
            Describe how you work in two or three sentences. Visitors want to know
            what to expect when they work with you.
          </p>
          <blockquote>
            "I build products that keep running every day, not only ones that look
            good in a demo."
          </blockquote>
        </div>
        <div class="princ">
          <div>
            <span class="mono">P1</span>
            <h4>Start with the problem</h4>
            <span class="d">Understand what users need before choosing the technology.</span>
          </div>
          <div>
            <span class="mono">P2</span>
            <h4>Simple and measurable</h4>
            <span class="d">Every feature has a reason and a result you can measure.</span>
          </div>
          <div>
            <span class="mono">P3</span>
            <h4>Ship small, ship often</h4>
            <span class="d">Short iterations keep the direction easy to correct.</span>
          </div>
        </div>
      </div>
    </section>

    <section id="flagship">
      <div class="sec-label mono">
        <span>// 02.00 SEC_FLAGSHIP</span><span>INDEX [02 / 04]</span>
      </div>
      <span class="eyebrow mono">Architectural Showcase</span>
      <h2>Flagship Project</h2>
      <p class="sub">A system that is live and used by real people.</p>

      <div class="flag">
        <span class="chip mono">● Main Project</span>
        <h3>Wayfinder Urban Mobility Platform</h3>
        <p>
          A real-time mobility dashboard that helps city riders compare buses,
          trains, bikes, and walking routes in a single, accessible interface.
          Operators use the platform to monitor disruptions and keep journeys
          moving across the network.
        </p>
        <div class="kpis" id="kpis"></div>
        <div class="layers-h mono">
          <span>System Layers</span><span>Click a layer to see details</span>
        </div>
        <div class="tabs" role="tablist" id="tabs"></div>
        <div class="panel" id="panel" role="tabpanel" aria-live="polite"></div>
      </div>
    </section>

    <section id="matrix">
      <div class="sec-label mono">
        <span>// 03.00 SEC_MATRIX</span><span>INDEX [03 / 04]</span>
      </div>
      <span class="eyebrow mono">Engineering Index</span>
      <h2>Project Matrix</h2>
      <p class="sub">More work, by field and technology.</p>
      <div class="matrix" id="grid"></div>
    </section>
  </main>

  <section class="contact" id="contact" style="padding-top: 0">
    <canvas id="fx" aria-hidden="true"></canvas>
    <div class="in" style="padding-top: clamp(70px, 11vw, 150px)">
      <span class="eyebrow mono" style="display: block; margin-bottom: 18px">Direct Connect</span>
      <h2>Let's Build Something Extraordinary.</h2>
      <p class="sub">Open for new projects, freelance work, and collaboration.</p>
      <div class="mail">
        <code id="email">john.doe@example.com</code>
        <button class="btn primary" id="copy" type="button">Copy Email</button>
      </div>
      <div class="socials mono">
        <a href="https://github.com" target="_blank" rel="noopener">github.com/johndoe</a>
        <a href="https://x.com" target="_blank" rel="noopener">x.com/johndoe</a>
        <a href="https://instagram.com" target="_blank" rel="noopener">@johndoe</a>
      </div>
    </div>
  </section>

  <div class="wrap">
    <footer class="mono">
      <span data-foot>&copy; 2026</span><span>Designed by KVLAR</span>
    </footer>
  </div>

  <div id="bar" role="status" aria-live="off">
    <span class="dots" id="dots"></span>
    <span id="ag">18 agents</span>
    <span class="lyr" id="ly">0 / 252 layers</span>
    <i class="meter"><u id="mt"></u></i>
    <span class="mode" id="md">Building</span>
    <button type="button" id="skip">Skip</button>
    <button type="button" id="replay">Replay</button>
  </div>

  <script src="https://cdn.jsdelivr.net/npm/lenis@1.1.20/dist/lenis.min.js"></script>
  <script src="index.js?version=1.1"></script>
</body>

</html>
