"""Three home-page concepts (top of page only), same copy, different type/colour/layout.
Writes <preview>/site/concepts/{a,b,c}/index.html. Images come from site/images."""
import os, sys

OUT = sys.argv[1]
IMG = '../../images/'

tried = ['Another specialist.', 'Another round of tests.', '“Everything looks normal.”']
h1 = 'Still not feeling better? Let’s find out why.'
lede = ('Dr. Greg Olsen, D.C. hears your whole story, looks at how your body’s systems affect each other, '
        'and builds one plan aimed at the cause, not only the symptom. In Lake Forest, CA since 1994.')
reviews = [
    ('Dr. Olsen is the only medical professional to get a complete picture and build a proactive, individualised treatment plan.', 'O S.'),
    ('Dr. Olsen has been able to find things that were brushed off or not considered by other doctors.', 'Dejah B.'),
    ('Focusing on identifying and addressing the root causes of symptoms rather than simply managing them.', 'Anastasia N.'),
]
steps = [
    ('Tell your whole story', 'A thorough history: what you feel, what you’ve tried, and what has been ruled out. Nothing gets dismissed.'),
    ('Get a full evaluation', 'An exam that draws on functional medicine, functional neurology, chiropractic and applied kinesiology, focused on your case.'),
    ('Leave with one plan', 'Care layered in the order your body can absorb, and adjusted as you improve.'),
]
STAR = '<svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.9 6.06 6.6.8-4.86 4.56 1.25 6.58L12 17.27 6.11 20.5l1.25-6.58L2.5 9.36l6.6-.8z"/></svg>'
stars = f'<span class="stars" role="img" aria-label="5 out of 5 stars">{STAR*5}</span>'

def tried_html():
    return '<p class="tried"><span class="sr">You may have already tried: </span>' + ''.join(
        f'<s style="--i:{i}">{t}</s>' for i, t in enumerate(tried)) + '</p>'

def header(logo='ocih-logo.png'):
    return f'''<header class="top"><div class="w top-in">
  <a href="#" class="logo"><img src="{IMG}{logo}" width="525" height="149" alt="OC Integrative Health"></a>
  <nav class="nav" aria-label="Main"><a href="#">About</a><a href="#">Conditions</a><a href="#">Services</a><a href="#">Reviews</a></nav>
  <a class="tel" href="tel:9498595192">(949) 859-5192</a>
  <a class="btn btn-s" href="#">Schedule</a>
</div></header>'''

def actions():
    return f'''<div class="acts">
  <a class="btn btn-p" href="#">Schedule your $99 exam</a>
  <a class="btn btn-o" href="tel:9498595192">Call or text (949) 859-5192</a>
</div>
<p class="rating">{stars}<b>5.0</b> <a href="#">from 129 Google reviews</a></p>'''

def steps_html(cls=''):
    return f'<ol class="steps {cls}">' + ''.join(
        f'<li><span class="n" aria-hidden="true">{i+1}</span><h3>{t}</h3><p>{b}</p></li>' for i, (t, b) in enumerate(steps)) + '</ol>'

BASE_CSS = '''
*,*::before,*::after{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--bg);color:var(--ink);font:400 17px/1.6 var(--sans);-webkit-font-smoothing:antialiased}
img{display:block;max-width:100%;height:auto}
h1,h2,h3,p{margin:0}
a{color:inherit}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.w{max-width:1200px;margin-inline:auto;padding-inline:max(20px,4vw)}
.top{position:sticky;top:0;z-index:10}
.top-in{display:flex;align-items:center;gap:28px;min-height:76px}
.logo img{width:190px}
.nav{display:flex;gap:26px;margin-left:auto;font-size:16px}
.nav a{text-decoration:none}
.tel{font-weight:700;text-decoration:none;white-space:nowrap}
.btn{display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:0 26px;text-decoration:none;font-weight:700;font-size:16.5px;line-height:1.2;text-align:center}
.btn-s{min-height:44px;padding:0 20px;font-size:15px}
.btn:focus-visible,a:focus-visible{outline:3px solid var(--focus);outline-offset:3px}
.acts{display:flex;flex-wrap:wrap;gap:12px;margin:30px 0 16px}
.rating{display:flex;align-items:center;gap:8px;font-size:15.5px}
.rating .stars{display:inline-flex;gap:2px;color:var(--star)}
.rating a{text-underline-offset:3px}
.tried{display:flex;flex-wrap:wrap;gap:4px 18px;margin-bottom:18px}
.tried s{text-decoration-thickness:2px;text-decoration-color:var(--strike)}
@media (prefers-reduced-motion:no-preference){
  .tried s{text-decoration-color:transparent;animation:strike .35s ease-out forwards;animation-delay:calc(300ms + var(--i)*380ms)}
  @keyframes strike{to{text-decoration-color:var(--strike)}}
}
.steps{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:40px}
.steps h3{margin:10px 0 8px}
.sec{padding-block:clamp(64px,8vw,112px)}
@media (max-width:900px){.nav,.tel{display:none}.top-in{justify-content:space-between}.steps{grid-template-columns:1fr;gap:28px}}
@media (max-width:600px){.acts .btn{width:100%}.logo img{width:150px}}
'''

def page(title, fonts, css, body):
    return f'''<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex">
<title>{title}</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?{fonts}&display=swap">
<style>{BASE_CSS}{css}</style></head><body>
<div class="concept-bar">{title} (design concept, preview only)</div>
{body}</body></html>'''

BAR = '.concept-bar{background:#111c22;color:#fff;font:600 13px/1.4 system-ui,sans-serif;text-align:center;padding:7px 12px}'

# ---------- A: Editorial navy ----------
A_CSS = BAR + '''
:root{--bg:#fff;--ink:#22323b;--navy:#132a3a;--navy-2:#1c3a4f;--line:#dfe6ea;--green:#38a868;--strike:#4cc283;--star:#e2a52e;--focus:#7fd0ff;
--serif:"Newsreader",Georgia,serif;--sans:"Instrument Sans","Helvetica Neue",Arial,sans-serif}
.top{background:var(--navy);color:#fff}
.top .logo{background:#fff;border-radius:6px;padding:6px 10px}
.top .logo img{width:160px}
.btn-s{background:#fff;color:var(--navy);border-radius:4px}
.hero{background:var(--navy);color:#fff;padding-block:clamp(48px,6vw,96px) clamp(64px,8vw,120px)}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,.75fr);gap:clamp(32px,5vw,80px);align-items:end}
.tried{color:#9fb3c0;font-size:18px}
h1{font-family:var(--serif);font-weight:400;font-size:clamp(46px,6.6vw,92px);line-height:.98;letter-spacing:-.025em;text-wrap:balance}
.lede{margin-top:26px;max-width:32em;font-size:19px;color:#d6e0e6}
.btn-p{background:var(--green);color:#06210f;border-radius:4px}
.btn-p:hover{background:#4cc283}
.btn-o{border:1.5px solid rgba(255,255,255,.5);color:#fff;border-radius:4px}
.rating a{color:#d6e0e6}
.photo{margin:0}
.photo img{border-radius:4px;aspect-ratio:4/5;object-fit:cover;object-position:46% 50%;width:100%}
.photo figcaption{margin-top:10px;font-size:14px;color:#9fb3c0}
.feature{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,.7fr);gap:clamp(32px,5vw,80px);align-items:start}
.big-q{font-family:var(--serif);font-size:clamp(30px,3.4vw,44px);line-height:1.2;color:var(--navy);letter-spacing:-.01em}
.big-q + p{margin-top:16px;color:#5a6a73;font-size:15.5px}
.small-q{border-top:1px solid var(--line);padding:22px 0}
.small-q p{font-family:var(--serif);font-size:20px;line-height:1.45;color:var(--navy)}
.small-q span{display:block;margin-top:8px;font-size:14.5px;color:#5a6a73}
.stars{color:var(--star);display:inline-flex;gap:2px;margin-bottom:14px}
.how{background:#f4f7f9}
.how h2{font-family:var(--serif);font-weight:400;font-size:clamp(34px,4vw,54px);line-height:1.05;color:var(--navy);max-width:14em;margin-bottom:48px}
.steps .n{font-family:var(--serif);font-size:64px;line-height:1;color:var(--green)}
.steps h3{font-family:var(--serif);font-weight:500;font-size:26px;color:var(--navy)}
.steps p{color:#4a5a63}
@media (max-width:900px){.hero-grid,.feature{grid-template-columns:1fr}.photo img{aspect-ratio:3/2}}
'''
A_BODY = header() + f'''
<main>
<section class="hero"><div class="w hero-grid">
  <div>{tried_html()}<h1>{h1}</h1><p class="lede">{lede}</p>{actions()}</div>
  <figure class="photo"><img src="{IMG}dr-olsen-and-team-front-door.webp" width="989" height="633" alt="Dr. Greg Olsen, D.C. with two team members at the office door"><figcaption>Dr. Olsen and the team in Lake Forest.</figcaption></figure>
</div></section>
<section class="sec"><div class="w feature">
  <div>{stars}<p class="big-q">“{reviews[0][0]}”</p><p>{reviews[0][1]}, Google review</p></div>
  <div>{''.join(f'<div class="small-q"><p>“{q}”</p><span>{n}, Google review</span></div>' for q, n in reviews[1:])}</div>
</div></section>
<section class="sec how"><div class="w"><h2>Your first visit is about answers</h2>{steps_html()}</div></section>
</main>'''

# ---------- B: Clinical modern teal ----------
B_CSS = BAR + '''
:root{--bg:#fff;--ink:#17262b;--teal:#0b5d6b;--teal-2:#094c58;--mint:#e7f4f1;--line:#e3ebec;--strike:#38a868;--star:#d1960f;--focus:#0b5d6b;
--sans:"Schibsted Grotesk","Helvetica Neue",Arial,sans-serif}
.top{background:#fff;border-bottom:1px solid var(--line)}
.btn{border-radius:12px}
.btn-s{background:var(--teal);color:#fff}
.hero{padding-block:clamp(40px,5vw,80px)}
.hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(32px,5vw,72px);align-items:center}
.tried{color:#6b7a80;font-size:18px}
h1{font-weight:800;font-size:clamp(42px,5.4vw,76px);line-height:1;letter-spacing:-.035em;color:var(--teal-2);text-wrap:balance}
.lede{margin-top:24px;max-width:31em;font-size:19px;color:#3f5055;font-weight:400}
.btn-p{background:var(--teal);color:#fff}
.btn-p:hover{background:var(--teal-2)}
.btn-o{background:var(--mint);color:var(--teal-2)}
.rating a{color:#3f5055}
.panel{position:relative;border-radius:28px;overflow:hidden;aspect-ratio:4/5;background:var(--mint)}
.panel img{width:100%;height:100%;object-fit:cover;object-position:52% 50%}
.chip{position:absolute;left:18px;bottom:18px;right:18px;background:#fff;border-radius:16px;padding:14px 18px;display:flex;gap:14px;align-items:center;font-size:15px;box-shadow:0 10px 30px rgba(10,40,48,.18)}
.chip b{font-size:28px;font-weight:800;color:var(--teal-2);letter-spacing:-.02em}
.band{background:var(--teal);color:#fff}
.band h2{font-weight:800;font-size:clamp(30px,3.6vw,48px);letter-spacing:-.03em;line-height:1.05;max-width:16em;margin-bottom:40px}
.qs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0}
.qs figure{margin:0;padding:0 28px;border-left:1px solid rgba(255,255,255,.25)}
.qs figure:first-child{padding-left:0;border-left:0}
.qs blockquote{margin:0;font-size:19px;line-height:1.5;font-weight:500}
.qs figcaption{margin-top:14px;font-size:14.5px;color:#bfe3df}
.qs .stars{display:inline-flex;gap:2px;color:#ffd166;margin-bottom:12px}
.how h2{font-weight:800;font-size:clamp(30px,3.6vw,48px);letter-spacing:-.03em;line-height:1.05;color:var(--teal-2);margin-bottom:44px}
.steps li{border-top:3px solid var(--teal);padding-top:18px}
.steps .n{font-weight:800;font-size:15px;color:var(--teal)}
.steps h3{font-weight:800;font-size:22px;letter-spacing:-.015em;color:var(--teal-2)}
.steps p{color:#4a5b60}
@media (max-width:900px){.hero-grid{grid-template-columns:1fr}.panel{aspect-ratio:4/3}.qs{grid-template-columns:1fr;gap:28px}.qs figure{padding:0;border:0}}
'''
B_BODY = header() + f'''
<main>
<section class="hero"><div class="w hero-grid">
  <div>{tried_html()}<h1>{h1}</h1><p class="lede">{lede}</p>{actions()}</div>
  <div class="panel"><img src="{IMG}office-waiting-room-panorama.webp" width="1600" height="671" alt="The OC Integrative Health waiting room in Lake Forest">
    <div class="chip"><b>1994</b><span>Treating patients in Lake Forest for over 30 years</span></div></div>
</div></section>
<section class="sec band"><div class="w"><h2>When someone finally looks at the whole picture</h2>
  <div class="qs">{''.join(f'<figure>{stars}<blockquote>“{q}”</blockquote><figcaption>{n}, Google review</figcaption></figure>' for q, n in reviews)}</div>
</div></section>
<section class="sec how"><div class="w"><h2>Your first visit is about answers</h2>{steps_html()}</div></section>
</main>'''

# ---------- C: Calm grounded (from the logo emblem: seafoam + plum) ----------
C_CSS = BAR + '''
:root{--bg:#f3f7f9;--ink:#24313d;--deep:#133055;--sea:#e3eef3;--sea-2:#d3e5ee;--plum:#133055;--blue:#007498;--green:#009344;--line:#dde6eb;--strike:#009344;--star:#b7790b;--focus:#007498;
--serif:"Fraunces",Georgia,serif;--sans:"Figtree","Helvetica Neue",Arial,sans-serif}
.top{background:var(--bg)}
.logo img{mix-blend-mode:multiply}
.btn{border-radius:999px}
.btn-s{background:var(--deep);color:#fff}
.hero{padding-block:clamp(32px,5vw,72px) clamp(56px,7vw,104px);overflow-x:clip}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:clamp(32px,6vw,96px);align-items:center}
.tried{color:#6f7d79;font-size:18px}
h1{font-family:var(--serif);font-weight:400;font-variation-settings:"SOFT" 100,"WONK" 0;font-size:clamp(44px,5.8vw,80px);line-height:1.02;letter-spacing:-.02em;color:var(--deep);text-wrap:balance}
.lede{margin-top:24px;max-width:31em;font-size:19px;color:#45524f}
.btn-p{background:var(--plum);color:#fff}
.btn-p:hover{background:#0b2140}
.btn-o{border:1.5px solid var(--deep);color:var(--deep)}
.rating a{color:#45524f}
.arch{position:relative;margin:0}
.arch img{width:100%;height:auto;border-radius:6px;box-shadow:0 18px 44px rgba(19,48,85,.14)}
.arch figcaption{margin-top:12px;font-size:14.5px;color:#5c6b78}
.white{background:#fff}
.white h2,.how h2{font-family:var(--serif);font-weight:400;font-variation-settings:"SOFT" 100;font-size:clamp(32px,3.8vw,50px);line-height:1.08;color:var(--deep);max-width:15em;margin-bottom:40px}
.qs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:40px}
.qs figure{margin:0}
.qs blockquote{margin:0;font-family:var(--serif);font-variation-settings:"SOFT" 100;font-size:21px;line-height:1.45;color:var(--deep)}
.qs blockquote::before{content:"“";display:block;font-size:64px;line-height:.6;color:var(--green);margin-bottom:10px}
.qs figcaption{margin-top:14px;font-size:14.5px;color:#6f7d79}
.qs .stars{display:inline-flex;gap:2px;color:var(--star);margin-left:8px;vertical-align:-3px}
.steps .n{display:inline-flex;width:48px;height:48px;border-radius:50%;align-items:center;justify-content:center;background:var(--sea-2);color:var(--deep);font-family:var(--serif);font-size:22px}
.steps h3{font-family:var(--serif);font-weight:500;font-variation-settings:"SOFT" 100;font-size:24px;color:var(--deep)}
.steps p{color:#4d5a57}
@media (max-width:900px){.hero-grid{grid-template-columns:1fr}.arch{max-width:560px}.qs{grid-template-columns:1fr;gap:28px}}
'''
C_BODY = header() + f'''
<main>
<section class="hero"><div class="w hero-grid">
  <div>{tried_html()}<h1>{h1}</h1><p class="lede">{lede}</p>{actions()}</div>
  <figure class="arch"><img src="{IMG}dr-olsen-and-team-front-door.webp" width="989" height="633" alt="Dr. Greg Olsen, D.C. with two team members at the office door"><figcaption>Dr. Olsen and the team at the office in Lake Forest.</figcaption></figure>
</div></section>
<section class="sec white"><div class="w"><h2>When someone finally looks at the whole picture</h2>
  <div class="qs">{''.join(f'<figure><blockquote>{q}</blockquote><figcaption>{n}, Google review {stars}</figcaption></figure>' for q, n in reviews)}</div>
</div></section>
<section class="sec how"><div class="w"><h2>Your first visit is about answers</h2>{steps_html()}</div></section>
</main>'''

# ---------- B2: B refined toward sleek, modern, medical ----------
B2_CSS = BAR + '''
:root{--bg:#fff;--ink:#14232a;--ink-2:#4b5b62;--muted:#6c7b82;--teal:#0a5f70;--teal-d:#084b59;--teal-50:#eef6f7;--surface:#f6f9fa;--line:#e2e9eb;
--strike:#38a868;--star:#d1960f;--focus:#0a5f70;--sans:"Hanken Grotesk","Helvetica Neue",Arial,sans-serif}
body{font-size:17px;letter-spacing:-.003em}
.top{background:rgba(255,255,255,.92);backdrop-filter:saturate(1.4) blur(10px);border-bottom:1px solid var(--line)}
.nav{font-size:15.5px;color:var(--ink-2);font-weight:500}
.nav a:hover{color:var(--teal)}
.tel{font-weight:600;font-size:15.5px}
.btn{border-radius:10px;font-weight:600;font-size:16px;min-height:50px;padding:0 22px}
.btn-s{background:var(--teal);color:#fff;min-height:42px;font-size:15px}
.btn-p{background:var(--teal);color:#fff}
.btn-p:hover,.btn-s:hover{background:var(--teal-d)}
.btn-o{border:1px solid var(--line);color:var(--ink);background:#fff}
.btn-o:hover{border-color:var(--teal);color:var(--teal)}

.hero{padding-block:clamp(48px,6vw,96px) clamp(56px,6vw,96px)}
.hero-grid{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);gap:clamp(36px,5vw,80px);align-items:center}
.tried{color:var(--muted);font-size:17px;gap:2px 16px}
h1{font-weight:600;font-size:clamp(42px,5.2vw,72px);line-height:1.02;letter-spacing:-.04em;color:var(--ink);text-wrap:balance}
.lede{margin-top:22px;max-width:30em;font-size:19px;line-height:1.6;color:var(--ink-2)}
.acts{margin:32px 0 18px}
.rating{color:var(--ink-2);font-size:15px}
.rating b{color:var(--ink)}
.rating a{color:var(--ink-2)}

.panel{position:relative;border-radius:20px;overflow:hidden;aspect-ratio:5/6;background:var(--teal-50)}
.panel img{width:100%;height:100%;object-fit:cover;object-position:52% 50%}
.chip{position:absolute;left:16px;bottom:16px;background:rgba(255,255,255,.94);backdrop-filter:blur(8px);border-radius:12px;padding:12px 16px;display:flex;gap:12px;align-items:center;font-size:14.5px;line-height:1.35;color:var(--ink-2);max-width:calc(100% - 32px)}
.chip b{font-size:26px;font-weight:600;color:var(--teal);letter-spacing:-.03em}

.disc{border-block:1px solid var(--line)}
.disc ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr))}
.disc li{padding:22px 20px;border-left:1px solid var(--line);font-size:15.5px;color:var(--ink-2)}
.disc li:first-child{border-left:0;padding-left:0}
.disc strong{display:block;color:var(--ink);font-weight:600;font-size:16.5px;margin-bottom:2px}

.revs{background:var(--surface)}
.sec h2{font-weight:600;font-size:clamp(30px,3.4vw,46px);letter-spacing:-.035em;line-height:1.08;color:var(--ink);max-width:16em;margin-bottom:44px}
.qs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}
.qs figure{margin:0;background:#fff;border:1px solid var(--line);border-radius:16px;padding:26px 26px 22px;display:flex;flex-direction:column}
.qs blockquote{margin:0 0 18px;font-size:18px;line-height:1.55;color:var(--ink)}
.qs figcaption{margin-top:auto;padding-top:16px;border-top:1px solid var(--line);font-size:14.5px;color:var(--muted)}
.qs .stars{display:inline-flex;gap:2px;color:var(--star);margin-bottom:14px}

.steps{gap:0}
.steps li{padding:26px 28px 0 0;border-top:1px solid var(--line);position:relative}
.steps li::before{content:"";position:absolute;top:-1px;left:0;width:48px;height:2px;background:var(--teal)}
.steps .n{font-weight:600;font-size:14.5px;color:var(--teal);font-variant-numeric:tabular-nums}
.steps h3{font-weight:600;font-size:21px;letter-spacing:-.02em;color:var(--ink)}
.steps p{color:var(--ink-2);font-size:16.5px}

.offer{background:var(--teal);color:#fff}
.offer .w{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:24px;padding-block:44px}
.offer h2{font-weight:600;font-size:clamp(24px,2.6vw,34px);letter-spacing:-.03em;line-height:1.15}
.offer p{color:#cfe6ea;margin-top:6px}
.offer .btn{background:#fff;color:var(--teal-d)}
.offer .btn:hover{background:var(--teal-50)}

@media (max-width:900px){.hero-grid{grid-template-columns:1fr}.panel{aspect-ratio:4/3}.qs{grid-template-columns:1fr}
  .disc ul{grid-template-columns:1fr 1fr}.disc li:nth-child(3){border-left:0;padding-left:0}.disc li{border-top:1px solid var(--line)}.disc li:nth-child(-n+2){border-top:0}
  .steps{gap:0}.steps li{padding:22px 0 24px}}
@media (max-width:600px){.disc li{padding:16px 12px}}
'''
disciplines = [('Functional medicine', 'Why the body is out of balance'), ('Functional neurology', 'How brain and body communicate'),
               ('Chiropractic', 'How structure affects function'), ('Applied kinesiology', 'How the body responds in real time')]
B2_BODY = header() + f'''
<main>
<section class="hero"><div class="w hero-grid">
  <div>{tried_html()}<h1>{h1}</h1><p class="lede">{lede}</p>{actions()}</div>
  <div class="panel"><img src="{IMG}office-waiting-room-panorama.webp" width="1600" height="671" alt="The OC Integrative Health waiting room in Lake Forest">
    <div class="chip"><b>1994</b><span>Caring for patients in Lake Forest for over 30 years</span></div></div>
</div></section>
<section class="disc" aria-label="Four specialties, one doctor"><div class="w"><ul>
  {''.join(f'<li><strong>{t}</strong>{d}</li>' for t, d in disciplines)}
</ul></div></section>
<section class="sec revs"><div class="w"><h2>When someone finally looks at the whole picture</h2>
  <div class="qs">{''.join(f'<figure>{stars}<blockquote>“{q}”</blockquote><figcaption>{n}, Google review</figcaption></figure>' for q, n in reviews)}</div>
</div></section>
<section class="sec"><div class="w"><h2>Your first visit is about answers</h2>{steps_html()}</div></section>
<section class="offer"><div class="w"><div><h2>$99 New Patient Consultation &amp; Exam</h2><p>A comprehensive evaluation with Dr. Olsen. Now accepting new patients.</p></div>
  <a class="btn" href="#">Schedule your $99 exam</a></div></section>
</main>'''

concepts = {
    'b2': ('Concept B2: Sleek medical', 'family=Hanken+Grotesk:wght@400;500;600;700', B2_CSS, B2_BODY),
    'a': ('Concept A: Editorial navy', 'family=Newsreader:opsz,wght@6..72,400;6..72,500&family=Instrument+Sans:wght@400;500;700', A_CSS, A_BODY),
    'b': ('Concept B: Clinical modern', 'family=Schibsted+Grotesk:wght@400;500;700;800', B_CSS, B_BODY),
    'c': ('Concept C: Calm and grounded, brand colors', 'family=Fraunces:opsz,SOFT,WONK,wght@9..144,0..100,0..1,400;9..144,0..100,0..1,500&family=Figtree:wght@400;500;700', C_CSS, C_BODY),
}
for k, (t, f, css, body) in concepts.items():
    d = os.path.join(OUT, k); os.makedirs(d, exist_ok=True)
    open(os.path.join(d, 'index.html'), 'w').write(page(t, f, css, body))
print('ok')
