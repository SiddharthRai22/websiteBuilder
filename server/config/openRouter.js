const openRouterUrl = "https://openrouter.ai/api/v1/chat/completions";
const model = "deepseek/deepseek-chat";

const escapeHtml = (str = "") =>
  String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const buildFallbackHtml = (prompt) => {
  const isUpdate = prompt.includes("UPDATE THIS HTML WEBSITE") && prompt.includes("CURRENT CODE:");
  let titleText = "Modern Digital Studio";
  let requestText = prompt;

  if (isUpdate) {
    const reqMatch = prompt.match(/USER REQUEST:\s*([\s\S]*?)\s*RETURN RAW JSON ONLY:/);
    requestText = reqMatch ? reqMatch[1].trim() : "Updated website layout";
    titleText = requestText.slice(0, 48) || "Updated Website";
  } else {
    const reqMatch = prompt.match(/USER REQUIREMENT:\s*([\s\S]*?)\s*-{5,}/);
    requestText = reqMatch ? reqMatch[1].trim() : prompt;
    titleText = requestText.slice(0, 48) || "Modern Digital Studio";
  }

  const safeTitle = escapeHtml(titleText);
  const safeDesc = escapeHtml(requestText.slice(0, 220));

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${safeTitle}</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background: #090d16; color: #f8fafc; line-height: 1.6; }
    header { position: sticky; top: 0; z-index: 20; background: rgba(9, 13, 22, 0.9); backdrop-filter: blur(12px); border-bottom: 1px solid rgba(255,255,255,0.08); }
    .nav { max-width: 1120px; margin: 0 auto; padding: 1rem 1.5rem; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1rem; }
    .brand { font-weight: 700; font-size: 1.2rem; letter-spacing: -0.02em; color: #fff; }
    .brand span { color: #818cf8; }
    .links { display: flex; gap: 1.25rem; flex-wrap: wrap; }
    .links button { background: none; border: none; color: #cbd5e1; cursor: pointer; font-size: 0.95rem; padding: 0.25rem 0; transition: color 0.2s; }
    .links button.active, .links button:hover { color: #818cf8; }
    main { max-width: 1120px; margin: 0 auto; padding: 3rem 1.5rem; }
    .page { display: none; animation: fadeIn 0.25s ease; }
    .page.active { display: block; }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
    .hero { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 2.5rem; align-items: center; padding: 2rem 0 4rem; }
    .badge { display: inline-block; padding: 0.35rem 0.85rem; border-radius: 999px; background: rgba(99, 102, 241, 0.15); color: #a5b4fc; font-size: 0.8rem; margin-bottom: 1rem; }
    h1 { font-size: clamp(2rem, 4vw, 3.2rem); line-height: 1.15; margin-bottom: 1rem; }
    p.lead { color: #94a3b8; font-size: 1.05rem; margin-bottom: 1.75rem; }
    .btn { display: inline-block; padding: 0.85rem 1.5rem; border-radius: 0.75rem; background: #6366f1; color: #fff; border: none; font-weight: 600; cursor: pointer; transition: background 0.2s, transform 0.15s; }
    .btn:hover { background: #4f46e5; transform: translateY(-1px); }
    .hero img { width: 100%; border-radius: 1rem; object-fit: cover; max-height: 360px; border: 1px solid rgba(255,255,255,0.1); }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1.5rem; margin-top: 2rem; }
    .card { background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: 1rem; padding: 1.5rem; }
    .card h3 { margin-bottom: 0.5rem; color: #e2e8f0; }
    .card p { color: #94a3b8; font-size: 0.95rem; }
    form { max-width: 520px; display: grid; gap: 1rem; margin-top: 1.5rem; }
    input, textarea { width: 100%; padding: 0.85rem 1rem; border-radius: 0.75rem; border: 1px solid rgba(255,255,255,0.12); background: rgba(255,255,255,0.05); color: #fff; font: inherit; }
    footer { text-align: center; padding: 2rem 1.5rem; border-top: 1px solid rgba(255,255,255,0.08); color: #64748b; font-size: 0.9rem; margin-top: 3rem; }
  </style>
</head>
<body>
  <header>
    <nav class="nav">
      <div class="brand">${safeTitle}<span>.</span></div>
      <div class="links">
        <button class="active" onclick="showPage('home', this)">Home</button>
        <button onclick="showPage('about', this)">About</button>
        <button onclick="showPage('services', this)">Services</button>
        <button onclick="showPage('contact', this)">Contact</button>
      </div>
    </nav>
  </header>
  <main>
    <section id="home" class="page active">
      <div class="hero">
        <div>
          <span class="badge">Responsive Preview</span>
          <h1>${safeTitle}</h1>
          <p class="lead">${safeDesc}</p>
          <button class="btn" onclick="showPage('contact', document.querySelectorAll('.links button')[3])">Get in Touch</button>
        </div>
        <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80" alt="Showcase" />
      </div>
      <div class="grid">
        <div class="card"><h3>Fast &amp; Responsive</h3><p>Designed cleanly for mobile, tablet, and desktop screens.</p></div>
        <div class="card"><h3>Modern Architecture</h3><p>Semantic HTML5, CSS Grid, and smooth SPA page switching.</p></div>
        <div class="card"><h3>Ready to Customize</h3><p>Edit directly in the code editor or refine with prompts.</p></div>
      </div>
    </section>
    <section id="about" class="page">
      <h1>About Us</h1>
      <p class="lead">Built around your prompt: ${safeDesc}</p>
      <div class="card"><p>Configure OPENROUTER_API_KEY in your environment for full custom AI generation, or edit this HTML directly in the built-in Monaco editor.</p></div>
    </section>
    <section id="services" class="page">
      <h1>Services &amp; Features</h1>
      <div class="grid">
        <div class="card"><h3>Strategy &amp; Design</h3><p>Tailored layouts crafted for clarity and conversion.</p></div>
        <div class="card"><h3>Engineering</h3><p>Accessible, responsive components that load instantaneously.</p></div>
        <div class="card"><h3>Launch Support</h3><p>One-click public deployment with shareable links.</p></div>
      </div>
    </section>
    <section id="contact" class="page">
      <h1>Contact Us</h1>
      <p class="lead">Send a message and we will respond promptly.</p>
      <form onsubmit="handleSubmit(event)">
        <input id="name" type="text" placeholder="Your name" required />
        <input id="email" type="email" placeholder="Your email" required />
        <textarea id="msg" rows="4" placeholder="How can we help?" required></textarea>
        <button class="btn" type="submit">Send Message</button>
        <p id="form-status" style="color:#34d399;font-size:0.9rem;"></p>
      </form>
    </section>
  </main>
  <footer>&copy; ${new Date().getFullYear()} ${safeTitle}. All rights reserved.</footer>
  <script>
    function showPage(id, btn) {
      document.querySelectorAll('.page').forEach(function(p) { p.classList.remove('active'); });
      document.getElementById(id).classList.add('active');
      document.querySelectorAll('.links button').forEach(function(b) { b.classList.remove('active'); });
      if (btn) btn.classList.add('active');
    }
    function handleSubmit(e) {
      e.preventDefault();
      document.getElementById('form-status').textContent = 'Thanks! Your message has been received.';
      e.target.reset();
    }
  </script>
</body>
</html>`;

  return JSON.stringify({
    message: isUpdate
      ? `Updated preview for "${titleText}" (demo mode — add OPENROUTER_API_KEY for live LLM generation).`
      : `Generated responsive starter site for "${titleText}" (demo mode — add OPENROUTER_API_KEY for live LLM generation).`,
    code: html,
  });
};

export const generateResponse = async (prompt) => {
  if (!process.env.OPENROUTER_API_KEY) {
    console.warn("[AI Studio] OPENROUTER_API_KEY not set — returning starter HTML response");
    return buildFallbackHtml(prompt);
  }

  const res = await fetch(openRouterUrl, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: model,
      messages: [
        {
          role: "system",
          content: `
Return ONLY valid JSON.

Format exactly like this:

{
 "message": "short message",
 "code": "<complete HTML here>"
}

Do NOT cut the HTML.
Do NOT add markdown.
Do NOT add explanations.
Return full HTML.
`,
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.2,
      max_tokens: 4000,
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error("OpenRouter Error: " + err);
  }

  const data = await res.json();

  return data.choices?.[0]?.message?.content || "";
};