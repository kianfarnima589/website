"use client";

/* Pishkar hero: a crowd walks past, a customer signal pops over one person, the
   hired staff member drafts a message, it flies along an arc, and the reply
   returns. Open Peeps crowd with canvas beams. */
import { useEffect, useRef } from "react";
import { animate, stagger } from "motion";
import { ApprovalSection, PISHKAR_SECTIONS_CSS, RoleSection } from "./pishkar-sections";

const PEEP_COUNT = 36;
const PEEPS = Array.from({ length: PEEP_COUNT }, (_, index) => `/iranian-characters/character-${String(index + 1).padStart(2, "0")}.webp`);
const GAITS = [
  { lift: 0.55, sway: 0.3, pace: 1.35 },
  { lift: 1, sway: 0.7, pace: 1 },
  { lift: 1.5, sway: 1.3, pace: 0.8 },
  { lift: 0.8, sway: 1.5, pace: 1.1 },
];

export type Reach = { tag: string; tc: "caution" | "route" | "plain"; signal: string; lab: string; line: string; rtag: string; rc: "caution" | "route" | "plain"; reply: string };

const DEFAULT_DATA: Reach[] = [
  { tag: "منشی پیام", tc: "route", signal: "مشتری در بله پرسید ارسال به شیراز چند روز طول می‌کشد؟", lab: "منشی پیام · پاسخ خودکار", line: "سفارش شما امروز ارسال می‌شود و تا دو روز کاری به شیراز می‌رسد؛", rtag: "مشتری", rc: "plain", reply: "عالی، کد رهگیری را هم برایم بفرستید." },
  { tag: "پیگیر سفارش", tc: "caution", signal: "۱۸ سفارش بیش از دو روز در انتظار ارسال مانده‌اند", lab: "پیگیر سفارش · منتظر تأیید شما", line: "سفارش شما هنوز در انبار است؛ امروز برایتان ارسال می‌کنم،", rtag: "تأیید شد", rc: "route", reply: "ارسال گروهی تأیید شد؛ ۱۸ پیام در صف قرار گرفت." },
  { tag: "حسابدار پیامکی", tc: "route", signal: "پرداخت فاکتور ۲٫۴ میلیون تومانی در بله ثبت شد", lab: "حسابدار پیامکی · ثبت فاکتور", line: "پرداخت شما ثبت شد و فاکتور رسمی برایتان ارسال شد؛", rtag: "مشتری", rc: "plain", reply: "ممنون، دریافت شد." },
  { tag: "گزارشگر شبانه", tc: "plain", signal: "گزارش امروز آماده است: ۳۱ سفارش و ۱۲ گفت‌وگوی تازه", lab: "گزارشگر شبانه · خلاصهٔ روز", line: "امروز ۳۱ سفارش ثبت شد و فروش به ۱۸ میلیون تومان رسید؛", rtag: "مدیر", rc: "route", reply: "عالی؛ فردا همین ساعت گزارش را بفرست." },
];

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;600;700&display=swap');
.rch{--base:#f4f7fb;--c1:#c4d8f5;--c2:#bfe2f0;--c3:#dce7fb;--c4:#fbeccb;--ac:37,99,235;--route2:#1e4fbf;--tint:#e4edfc;--rline:#cdddf8;--route:rgb(var(--ac));--panel:#fff;--ink:#0f1b2d;--ink2:#26364d;--muted:#5a6a80}
.rch,.rch *{box-sizing:border-box}
.rch{position:relative;width:100%;overflow:hidden;background:var(--base);color:var(--ink);font-family:"Vazirmatn",Tahoma,Arial,sans-serif;-webkit-font-smoothing:antialiased;direction:rtl}
.rch a{color:inherit;text-decoration:none}
.rch .stage{position:relative;height:100vh;min-height:900px;overflow:hidden}
.rch .bg{position:absolute;inset:0;overflow:hidden;background:var(--base)}
.rch .bg i{position:absolute;border-radius:50%;filter:blur(80px);opacity:.18;will-change:transform}
.rch .b1{left:-14%;top:48%;width:58%;height:84%;background:var(--c1);animation:rch-d1 24s ease-in-out infinite alternate}
.rch .b2{left:24%;top:58%;width:54%;height:76%;background:var(--c2);animation:rch-d2 28s ease-in-out infinite alternate}
.rch .b3{right:-16%;top:42%;width:56%;height:88%;background:var(--c3);animation:rch-d3 26s ease-in-out infinite alternate}
.rch .b4{left:52%;top:52%;width:26%;height:36%;background:var(--c4);animation:rch-d2 20s ease-in-out infinite alternate-reverse}
.rch .dome{position:absolute;left:-28%;right:-28%;top:-52%;height:112%;border-radius:50%;background:radial-gradient(closest-side,#fff 64%,rgba(255,255,255,.86) 78%,rgba(255,255,255,0) 100%)}
.rch .grain{position:absolute;inset:0;width:100%;height:100%;opacity:.06}
@keyframes rch-d1{to{transform:translate(9%,-7%) scale(1.08)}}
@keyframes rch-d2{to{transform:translate(-8%,-5%) scale(1.1)}}
@keyframes rch-d3{to{transform:translate(-7%,6%) scale(1.06)}}
.rch .fx{position:absolute;z-index:3;left:0;top:0;width:100%;height:100%;pointer-events:none}
.rch .nav{position:absolute;z-index:10;top:0;left:0;right:0;height:72px}
.rch .nav .in{max-width:1240px;height:100%;margin:0 auto;padding:0 24px;display:flex;align-items:center;justify-content:space-between}
.rch .brand{display:inline-flex;align-items:center;gap:8px;font-size:21px;font-weight:700;letter-spacing:-.02em}
.rch .mark{width:28px;height:28px;border-radius:8px;background:var(--route);color:#fff;display:grid;place-items:center;font-size:17px;font-weight:700;line-height:1;box-shadow:inset 0 1px 0 rgba(255,255,255,.28)}
.rch .links{display:flex;gap:34px;font-size:14.5px;color:var(--ink2)}
.rch .links a{opacity:.8;transition:opacity .2s}
.rch .links a:hover{opacity:1}
.rch .acts{display:flex;align-items:center;gap:6px}
.rch .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:40px;padding:0 16px;border-radius:10px;border:1px solid rgba(55,53,47,.1);background:rgba(255,255,255,.72);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);color:var(--ink);font-size:14.5px;font-weight:500;transition:background .2s,transform .35s cubic-bezier(.3,1.6,.5,1),box-shadow .3s}
.rch .btn:hover{background:#fff}
.rch .btn.ghost{border-color:transparent;background:transparent;-webkit-backdrop-filter:none;backdrop-filter:none}
.rch .btn.pri{border-color:transparent;background:var(--route);color:#fff;box-shadow:inset 0 1px 0 rgba(255,255,255,.28),0 10px 24px -10px rgba(var(--ac),.75)}
.rch .btn.pri:hover{background:var(--route2);transform:translateY(-1px);box-shadow:inset 0 1px 0 rgba(255,255,255,.28),0 16px 30px -10px rgba(var(--ac),.8)}
.rch .hero{position:absolute;z-index:6;left:0;right:0;top:92px;text-align:center}
.rch .kick{display:inline-flex;align-items:center;gap:10px;font-size:13px;font-weight:600;letter-spacing:0;text-transform:none;color:var(--ink2)}
.rch .kick i{width:6px;height:6px;border-radius:50%;background:var(--route);box-shadow:0 0 0 4px rgba(var(--ac),.16)}
.rch h1{margin:18px 0 0;font-family:"Vazirmatn",Tahoma,Arial,sans-serif;font-size:clamp(58px,5.6vw,84px);line-height:1.28;letter-spacing:0;font-weight:600}
.rch h1 .w{display:inline-block}
.rch h1 em{font-style:italic;color:var(--route)}
.rch .ph{position:relative;white-space:nowrap}
.rch .ph::after{content:"";position:absolute;z-index:-1;left:-.04em;right:-.04em;bottom:.09em;height:.3em;border-radius:.08em;background:var(--rline);transform:scaleX(0);transform-origin:100% 50%;opacity:0}
.rch .ph.hit::after{animation:rch-mark 1.8s cubic-bezier(.5,0,.2,1)}
.rch .ph.lit::after{transform:none;opacity:1}
@keyframes rch-mark{0%{transform:scaleX(0);opacity:1}28%{transform:scaleX(1);opacity:1}76%{transform:scaleX(1);opacity:1}100%{transform:scaleX(1);opacity:0}}
.rch .lead{max-width:900px;margin:22px auto 0;font-size:18px;line-height:1.6;color:var(--muted)}
.rch .ctas{display:flex;justify-content:center;gap:10px;margin-top:26px}
.rch .ctas .btn{height:48px;padding:0 22px;border-radius:12px;font-size:15.5px;font-weight:600}
.rch .beacon{position:absolute;z-index:5;left:50%;top:414px;width:60px;height:60px;margin-left:-30px}
.rch .btile{width:100%;height:100%;border-radius:18px;background:var(--route);display:grid;place-items:center;box-shadow:inset 0 1px 0 rgba(255,255,255,.3),0 0 0 6px rgba(255,255,255,.6),0 0 0 7px rgba(var(--ac),.16),0 18px 34px -12px rgba(var(--ac),.75)}
.rch .btile .mk{font-size:30px;font-weight:700;line-height:1;color:#fff}
.rch .compose{position:absolute;z-index:5;left:50%;top:488px;pointer-events:none}
.rch .cen{position:absolute;left:0;top:0;transform:translateX(-50%);width:max-content}
.rch .cbox{display:flex;align-items:center;gap:8px;height:30px;padding:0 13px 0 5px;border-radius:999px;background:rgba(255,255,255,.92);border:1px solid rgba(55,53,47,.08);box-shadow:0 14px 30px -14px rgba(30,40,35,.4);font-size:13px;white-space:nowrap;transform:scale(0);transform-origin:50% 0}
.rch .cbox .lab{height:20px;padding:0 8px;border-radius:999px;background:var(--tint);color:var(--route2);font:500 11px/20px "Vazirmatn",Tahoma,Arial,sans-serif}
.rch .caret{width:1.5px;height:14px;margin-left:-6px;background:var(--route);animation:rch-blink 1s steps(1) infinite}
@keyframes rch-blink{50%{opacity:0}}
.rch .crowd{position:absolute;z-index:2;left:0;right:0;top:540px;height:360px;pointer-events:none}
.rch .pw{position:absolute;left:0}
.rch .pe{width:100%;height:100%;will-change:transform;transform-origin:50% 88%}
.rch .hp{position:relative;width:100%;height:100%}
.rch .pw img{display:block;width:100%;height:100%;transition:filter .45s,transform .5s cubic-bezier(.3,1.6,.5,1)}
.rch .ok{position:absolute;left:64%;top:8%;width:24px;height:24px;border-radius:50%;background:var(--route);box-shadow:0 0 0 2.5px #fff,0 6px 12px -4px rgba(var(--ac),.6);display:grid;place-items:center;transform:scale(0);transition:transform .45s cubic-bezier(.3,1.7,.5,1)}
.rch .ok svg{width:13px;height:13px}
.rch .pw.done .ok{transform:scale(1)}
.rch .alarm{position:absolute;left:56%;top:0;width:22px;height:22px;border-radius:50%;background:#fbf3db;color:#7a5a12;border:1.5px solid #7a5a12;font:700 14px/19px "Vazirmatn",Tahoma,Arial,sans-serif;font-style:normal;text-align:center;opacity:0;transform:scale(0);transition:transform .3s cubic-bezier(.3,1.7,.5,1),opacity .2s}
.rch .pw.flee .alarm{opacity:1;transform:scale(1)}
.rch .tip{position:absolute;z-index:4;left:0;top:0;pointer-events:none;will-change:transform}
.rch .tip .cen{top:auto;bottom:0}
.rch .tbox{position:relative;display:flex;align-items:center;gap:8px;height:36px;padding:0 13px 0 7px;border-radius:12px;background:var(--panel);border:1px solid rgba(55,53,47,.08);box-shadow:0 18px 40px -16px rgba(30,40,35,.42),0 2px 6px -2px rgba(30,40,35,.12);font-size:13px;font-weight:600;white-space:nowrap;transform:scale(0);transform-origin:50% 100%}
.rch .tbox::after{content:"";position:absolute;left:50%;bottom:-5px;width:9px;height:9px;margin-left:-5px;background:var(--panel);border-right:1px solid rgba(55,53,47,.08);border-bottom:1px solid rgba(55,53,47,.08);transform:rotate(45deg)}
.rch .tbox.reply{font-weight:500}
.rch .tg{display:inline-flex;align-items:center;height:22px;padding:0 7px;border-radius:6px;font-size:12px;font-weight:500}
.rch .tg.caution{color:#7a5a12;background:#fbf3db}
.rch .tg.route{color:rgb(30,79,191);background:rgb(219,231,252)}
.rch .tg.plain{color:rgb(75,74,71);background:rgb(239,239,237)}
@media(max-width:800px){.rch .stage{height:100svh;min-height:760px}.rch .nav .in{padding:0 20px}.rch .links{display:none}.rch .hero{top:104px;padding:0 20px}.rch h1{font-size:clamp(52px,9vw,72px);letter-spacing:0}.rch .lead{max-width:640px;font-size:16px}.rch .beacon{top:454px}.rch .compose{top:528px}.rch .crowd{top:570px;height:320px}.rch .ctas{flex-wrap:wrap}}
@media(max-width:480px){.rch .stage{min-height:720px}.rch .nav{height:64px}.rch .nav .in{padding:0 16px}.rch .brand{font-size:18px}.rch .acts{gap:2px}.rch .acts .btn{height:36px;padding:0 10px;font-size:13px}.rch .acts .ghost{display:none}.rch .hero{top:106px;padding:0 16px}.rch .kick{font-size:10px}.rch h1{font-size:clamp(44px,12vw,58px);letter-spacing:0}.rch .lead{margin-top:16px;font-size:14px;line-height:1.5}.rch .ctas{margin-top:20px;gap:8px}.rch .ctas .btn{height:42px;padding:0 13px;font-size:13px}.rch .beacon{top:520px;width:52px;height:52px;margin-left:-26px}.rch .btile{border-radius:16px}.rch .compose{top:584px}.rch .crowd{top:620px;height:300px}.rch .tip .tbox{max-width:calc(100vw - 24px);font-size:11px}}
@media (prefers-reduced-motion:reduce){.rch *{animation:none!important;transition:none!important}}
`;

export interface PishkarHeroProps {
  brand?: string;
  data?: Reach[];
  className?: string;
}

export function PishkarHero({ brand = "پیشکار", data = DEFAULT_DATA, className = "" }: PishkarHeroProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current!;
    const $ = (s: string) => root.querySelector(s) as HTMLElement;
    const frozen = !!navigator.webdriver || matchMedia("(prefers-reduced-motion: reduce)").matches;
    const A: typeof animate | null = frozen ? null : animate;
    let seed = frozen ? 11 : (Math.random() * 1e9) | 0;
    const rnd = () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const ease = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);

    const fx = $(".fx") as HTMLCanvasElement, g = fx.getContext("2d")!, dpr = Math.min(devicePixelRatio || 1, 2);
    let W = root.clientWidth, H = root.clientHeight;
    const size = () => { W = root.clientWidth; H = root.clientHeight; fx.width = W * dpr; fx.height = H * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0); };
    size();
    const ro = new ResizeObserver(size); ro.observe(root);

    /* the accent comes from the theme, so the beams match the background */
    const AC = getComputedStyle(root).getPropertyValue("--ac").trim() || "46,125,91", COL = `rgb(${AC})`, al = (o: number) => `rgba(${AC},${o})`;
    const BY = 444, TOP = 540, BH = 360;

    /* the crowd: people nobody has a reason to email stay faded; farther away = lighter */
    const crowd = $(".crowd"), P: any[] = [];
    crowd.innerHTML = "";
    const fade = (p: any) => `blur(${Math.max(0, (74 - p.t) * 0.045).toFixed(2)}px) contrast(${(0.36 + 0.3 * p.depth).toFixed(2)}) brightness(${(1 / (0.68 + 0.15 * p.depth)).toFixed(2)})`;
    const usage = new Array(PEEP_COUNT).fill(0);
    function pickPeep(p: any) {
      if (p.peep >= 0) usage[p.peep]--;
      const least = Math.min(...usage);
      const pool = usage.flatMap((n, i) => (n === least ? [i] : []));
      p.peep = pool[(rnd() * pool.length) | 0];
      usage[p.peep]++;
      return PEEPS[p.peep];
    }
    function place(p: any, anywhere: boolean) {
      p.t = 31 + rnd() * 54; p.depth = (p.t - 31) / 54; p.w = 146 + (p.t - 31.8) * 2.62; p.h = p.w * 1.35;
      p.dir = rnd() < 0.5 ? 1 : -1; p.speed = 108 / (12 + rnd() * 26); p.x = anywhere ? -4 + rnd() * 108 : p.dir > 0 ? -10 : 110;
      p.v = 1; p.state = "walk"; p.reached = false; p.gait = GAITS[(rnd() * GAITS.length) | 0]; p.ph = rnd() * 6.283; p.phase = 0; p.baseF = (1.5 + p.speed * 0.22) * p.gait.pace; p.bob = 0; p.run = 0; p.jolt = 0; p.fleeT = 0; p.fleeFor = 0; p.startle = 0; p.px = (p.x / 100) * W;
      p.el.className = "pw"; p.el.style.cssText = `top:${p.t.toFixed(2)}%;width:${p.w.toFixed(1)}px;height:${p.h.toFixed(1)}px;z-index:${p.t | 0}`;
      p.img.src = pickPeep(p); p.img.style.filter = fade(p); p.img.style.transform = `scaleX(${p.dir})`;
    }
    for (let i = 0; i < 42; i++) {
      const el = document.createElement("div");
      el.innerHTML = '<div class="pe"><div class="hp"><img alt="" draggable="false" decoding="async"><i class="ok"><svg viewBox="0 0 24 24"><path fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" d="M5 12.5l4.5 4.5L19 7.5"/></svg></i><i class="alarm">!</i></div></div>';
      crowd.appendChild(el);
      const p = { el, pe: el.firstChild as HTMLElement, hp: el.firstChild!.firstChild as HTMLElement, img: el.querySelector("img")! };
      place(p, true); P.push(p);
    }
    const head = (p: any) => [p.px, TOP + (BH * p.t) / 100 - p.h / 2 + p.h * 0.3 + p.bob];

    /* three reaches can be in the air at once */
    const S: any[] = [0, 1, 2].map(() => {
      const tip = document.createElement("div"); tip.className = "tip"; tip.innerHTML = '<div class="cen"><div class="tbox"></div></div>'; root.appendChild(tip);
      return { tip, box: tip.querySelector(".tbox"), p: null };
    });
    const btile = $(".btile"), cbox = $(".cbox"), clab = $(".cbox .lab"), ctxt = $(".cbox .txt");
    let comp: any = null;
    const pop = (el: HTMLElement, on: boolean) => {
      if (A) A(el, { scale: on ? [0, 1] : [1, 0], opacity: on ? [0, 1] : [1, 0] }, on ? { type: "spring", stiffness: 420, damping: 22 } : { duration: 0.2 });
      else { el.style.transform = `scale(${on ? 1 : 0})`; el.style.opacity = on ? "1" : "0"; }
    };
    const flip = (s: any) => {
      const d = s.d, set = () => { s.box.className = "tbox reply"; s.box.innerHTML = `<span class="tg ${d.rc}">${d.rtag}</span>“${d.reply}”`; };
      if (A) A(s.box, { rotateX: [0, 90] }, { duration: 0.14, ease: "easeIn" }).then(() => { set(); A(s.box, { rotateX: [-90, 0] }, { type: "spring", stiffness: 480, damping: 20 }); });
      else set();
    };
    const hop = (p: any) => { if (A) A(p.hp, { y: [0, -26, 0], scale: [1, 1.06, 1] }, { duration: 0.6, ease: [0.3, 0, 0.3, 1] }); };
    const bump = (k: number) => { if (A) A(btile, { scale: [1, k, 1] }, { duration: 0.45, ease: [0.3, 0, 0.2, 1] }); };
    const hit = (c: string) => { if (frozen) return; const e = $("." + c); e.classList.remove("hit"); void e.offsetWidth; e.classList.add("hit"); };

    let side = 1, di = 0, nextAt = 0.6;
    function pick() {
      const act = S.filter((s) => s.p).map((s) => s.p.px), cx = W / 2;
      const ok = (p: any) => {
        if (p.state !== "walk" || p.reached || p.t < 47) return false;
        const f = p.px + ((p.dir * p.speed) / 100) * W * 2.4;
        return p.px > W * 0.13 && p.px < W * 0.87 && f > W * 0.1 && f < W * 0.9 && Math.abs(p.px - cx) > 120 && act.every((a) => Math.abs(a - p.px) > 400);
      };
      let c = P.filter(ok); const pref = c.filter((p) => (p.px - cx) * side > 0); if (pref.length) c = pref;
      if (!c.length) return null; side = -side; return c[(rnd() * c.length) | 0];
    }
    function start(now: number) {
      const s = S.find((s) => !s.p); if (!s) { nextAt = now + 0.2; return; }
      const p = pick(); if (!p) { nextAt = now + 0.3; return; }
      s.p = p; s.d = data[di++ % data.length]; s.t0 = now; s.st = 0; s.ly = 0; nextAt = now + 2.4;
      p.state = "locked"; p.el.style.zIndex = 200; p.img.style.filter = "none"; p.img.style.transform = `scaleX(${p.dir}) scale(1.07)`;
    }
    const envelope = (x: number, y: number, rot: number, sc: number) => {
      g.save(); g.translate(x, y); g.rotate(rot); g.scale(sc, sc); g.globalAlpha = 1; g.setLineDash([]); g.shadowColor = al(0.55); g.shadowBlur = 16; g.fillStyle = "#fff"; g.strokeStyle = COL; g.lineWidth = 2; g.lineJoin = "round";
      g.beginPath(); g.roundRect(-15, -10.5, 30, 21, 4); g.fill(); g.shadowBlur = 0; g.stroke(); g.beginPath(); g.moveTo(-12.5, -7.5); g.lineTo(0, 2.5); g.lineTo(12.5, -7.5); g.stroke(); g.restore();
    };

    function drawReach(s: any, a: number, now: number, hx: number, hy: number) {
      const p = s.p, P0 = [W / 2, BY], P1 = [(P0[0] + hx) / 2, Math.min(BY, hy) - (26 + Math.abs(hx - P0[0]) * 0.07)];
      const B = (u: number) => { const v = 1 - u; return [v * v * P0[0] + 2 * v * u * P1[0] + u * u * hx, v * v * P0[1] + 2 * v * u * P1[1] + u * u * hy]; };
      const seg = (u0: number, u1: number, n: number) => { g.beginPath(); for (let i = 0; i <= n; i++) { const q = B(u0 + ((u1 - u0) * i) / n); i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); } g.stroke(); };
      g.strokeStyle = COL; g.lineCap = "round";
      if (a < 3.75) { /* target ring locks onto the head */
        const R = p.w * 0.27, k = Math.min(1, a / 0.5), e = 1 - Math.pow(1 - k, 3);
        g.save(); g.translate(hx, hy); g.rotate(now * 1.2); g.globalAlpha = 0.9 * k; g.lineWidth = 2; g.setLineDash([R * 0.5, R * 0.285]); g.beginPath(); g.arc(0, 0, R * (2.2 - 1.2 * e), 0, 6.2832); g.stroke(); g.restore();
      }
      if (a < 6.2) { /* the thread: dashed while aiming, solid while the reply comes back */
        g.save(); g.lineWidth = 1.2;
        if (a < 3.75) { g.globalAlpha = 0.55; g.setLineDash([3, 6]); g.lineDashOffset = -now * 24; seg(0, Math.min(1, a / 0.6), 28); }
        else { g.globalAlpha = 0.35 * Math.min(1, (6.2 - a) / 0.4); seg(0, 1, 28); }
        g.restore();
      }
      if (a >= 2.9 && a < 3.75) { /* the email is thrown along the arc */
        const u = ease((a - 2.9) / 0.85); g.save(); g.shadowColor = al(0.8); g.shadowBlur = 14;
        for (let i = 0; i < 14; i++) { const u1 = u - (0.46 * i) / 14, u0 = u - (0.46 * (i + 1)) / 14; if (u1 <= 0) break; const f = 1 - i / 14; g.globalAlpha = f * 0.22; g.lineWidth = 16 * f; seg(Math.max(0, u0), u1, 3); g.globalAlpha = f * 0.95; g.lineWidth = 6 * f + 1; seg(Math.max(0, u0), u1, 3); }
        g.restore(); const q = B(u), q2 = B(Math.min(1, u + 0.02)), dx = q2[0] - q[0];
        envelope(q[0], q[1], Math.atan2(q2[1] - q[1], Math.abs(dx) || 1e-6) * (dx >= 0 ? 1 : -1) * 0.6, Math.min(1, (a - 2.9) / 0.15));
      }
      if (a >= 3.75 && a < 4.4) { /* it lands */
        const k = (a - 3.75) / 0.65, e = 1 - Math.pow(1 - k, 3); g.save(); g.globalAlpha = 1 - k; g.lineWidth = 2.5; g.beginPath(); g.arc(hx, hy, p.w * 0.2 + e * p.w * 0.32, 0, 6.2832); g.stroke(); g.lineWidth = 2;
        for (let i = 0; i < 10; i++) { const an = (i / 10) * 6.2832 + s.t0, r0 = p.w * 0.3 + e * p.w * 0.22, r1 = r0 + 12 * (1 - k); g.beginPath(); g.moveTo(hx + Math.cos(an) * r0, hy + Math.sin(an) * r0); g.lineTo(hx + Math.cos(an) * r1, hy + Math.sin(an) * r1); g.stroke(); }
        g.restore();
      }
      if (a >= 5.3 && a < 6) { /* the reply travels back to the inbox */
        const u = 1 - ease((a - 5.3) / 0.7); g.save();
        for (let i = 0; i < 8; i++) { const u0 = u + (0.22 * i) / 8, u1 = u + (0.22 * (i + 1)) / 8; if (u0 >= 1) break; g.globalAlpha = (1 - i / 8) * 0.7; g.lineWidth = 3 * (1 - i / 10); seg(u0, Math.min(1, u1), 3); }
        const q = B(u); g.globalAlpha = 1; g.shadowColor = al(0.8); g.shadowBlur = 12; g.fillStyle = COL; g.beginPath(); g.arc(q[0], q[1], 6, 0, 6.2832); g.fill(); g.shadowBlur = 0; g.fillStyle = "#fff"; g.beginPath(); g.arc(q[0], q[1], 2.4, 0, 6.2832); g.fill(); g.restore();
      }
    }

    let mx = 0, tmx = 0;
    /* a walker that is startled freezes, turns away, then runs; it calms back into a walk instead of vanishing */
    const scare = (p: any, dir: number, strength: number) => {
      if (p.state === "flee") { p.fleeFor = Math.max(p.fleeFor, p.fleeT + 0.6 * strength); return; }
      p.state = "flee"; p.dir = dir; p.fleeT = 0; p.fleeFor = 0.9 + 1.4 * strength; p.startle = 0.08 + 0.1 * strength; p.jolt = strength;
      p.el.classList.add("flee"); p.img.style.filter = "none"; p.img.style.transform = `scaleX(${dir})`;
    };
    const calm = (p: any) => {
      p.state = "walk"; p.el.classList.remove("flee"); p.img.style.filter = fade(p); p.img.style.transform = `scaleX(${p.dir})`;
    };
    /* hit-test against the walkers' drawn bodies using the crowd box: one layout read per move, not one per walker */
    const hitWalker = (x: number, y: number, box: DOMRect) => {
      let front: any = null;
      for (const p of P) {
        if (p.state !== "walk" && p.state !== "flee") continue;
        const cy = (p.t / 100) * box.height + p.bob;
        if (Math.abs(x - p.px) > p.w * 0.32 || Math.abs(y - cy) > p.h * 0.42) continue;
        if (!front || p.t > front.t) front = p;
      }
      return front;
    };
    /* the hit walker runs away from the cursor; walkers close by startle a little, so the crowd reacts as one */
    const onPoint = (e: PointerEvent) => {
      const box = crowd.getBoundingClientRect(), x = e.clientX - box.left, y = e.clientY - box.top;
      tmx = x / W - 0.5;
      const hit = hitWalker(x, y, box);
      if (!hit) return;
      scare(hit, x < hit.px ? 1 : -1, 1);
      let near = 0;
      for (const q of P) {
        if (near >= 4) break;
        if (q === hit || q.state !== "walk" || Math.abs(q.t - hit.t) > 7 || Math.abs(q.px - hit.px) > W * 0.14) continue;
        scare(q, q.px < hit.px ? -1 : 1, 0.45); near++;
      }
    };
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) { addEventListener("pointermove", onPoint); addEventListener("pointerdown", onPoint); }
    function tick(now: number, dt: number, draw: boolean) {
      mx += (tmx - mx) * Math.min(1, dt * 4);
      for (const p of P) {
        if (p.state === "flee" && (p.fleeT += dt) >= p.fleeFor) calm(p);
        const fleeing = p.state === "flee";
        const tv = p.state === "walk" ? 1 : fleeing ? (p.fleeT < p.startle ? 0 : 3.2) : p.state === "locked" ? 0.45 : 0;
        p.v += (tv - p.v) * Math.min(1, dt * (fleeing ? 9 : 5));
        p.run += ((fleeing ? 1 : 0) - p.run) * Math.min(1, dt * 4);
        p.jolt *= Math.exp(-dt * 8);
        p.x += p.dir * p.speed * p.v * dt; if ((p.x > 111 || p.x < -11) && (p.state === "walk" || p.state === "flee")) place(p, false);
        p.phase += Math.PI * dt * p.baseF * (1 + 1.2 * p.run);
        const s = Math.sin(p.phase + p.ph), gait = Math.min(p.v, 1.5);
        p.bob = -Math.abs(s) * (1.5 + 2.5 * p.depth) * p.gait.lift * gait - p.jolt * (7 + 6 * p.depth);
        p.px = (p.x / 100) * W - mx * p.depth * W * 0.02;
        if (draw) p.pe.style.transform = `translate3d(${(p.px - p.w / 2).toFixed(1)}px,${(-p.h / 2 + p.bob).toFixed(1)}px,0) rotate(${(s * p.gait.sway * gait + p.run * 6 * p.dir).toFixed(2)}deg)`;
      }
      if (now >= nextAt) start(now);
      if (draw) g.clearRect(0, 0, W, H);
      for (const s of S) {
        if (!s.p) continue; const a = now - s.t0, p = s.p, d = s.d;
        if (s.st < 1 && a >= 0.9) { s.st = 1; s.box.className = "tbox"; s.box.innerHTML = `<span class="tg ${d.tc}">${d.tag}</span>${d.signal}`; pop(s.box, true); }
        if (s.st < 2 && a >= 1.8) { s.st = 2; comp = { d, t0: now, n: -1 }; clab.textContent = d.lab; ctxt.textContent = ""; pop(cbox, true); }
        if (s.st < 3 && a >= 2.9) { s.st = 3; if (comp && comp.d === d) { pop(cbox, false); comp = null; } bump(1.16); hit("p1"); } /* "Cold emails" lights up as one is thrown */
        if (s.st < 4 && a >= 3.75) { s.st = 4; p.state = "read"; p.reached = true; p.img.style.filter = `drop-shadow(0 0 14px ${al(0.6)})`; hop(p); }
        if (s.st < 5 && a >= 4.45) { s.st = 5; flip(s); hit("p2"); } /* "get replies." lights up as the reply arrives */
        if (s.st < 6 && a >= 6) { s.st = 6; bump(1.1); p.el.classList.add("done"); }
        if (s.st < 7 && a >= 6.7) { s.st = 7; pop(s.box, false); p.state = "walk"; p.el.style.zIndex = p.t | 0; p.img.style.transform = `scaleX(${p.dir})`; p.img.style.filter = `drop-shadow(0 0 8px ${al(0.45)})`; }
        if (a >= 7.1) { s.p = null; continue; }
        if (draw) {
          const [hx, hy] = head(p); s.hx = hx; s.ty = hy - p.h * 0.21 - 14;
          let lift = 0; for (const o of S) if (o !== s && o.p && o.t0 < s.t0 && Math.abs(o.hx - hx) < 350 && Math.abs(o.ty - s.ty) < 46) lift = -46; /* two bubbles never sit on each other */
          s.ly += (lift - s.ly) * Math.min(1, dt * 8); s.tip.style.transform = `translate(${hx.toFixed(1)}px,${(s.ty + s.ly).toFixed(1)}px)`; drawReach(s, a, now, hx, hy);
        }
      }
      if (comp) { const L = comp.d.line, n = Math.ceil(Math.min(1, (now - comp.t0) / 0.8) * L.length); if (n !== comp.n) { comp.n = n; ctxt.textContent = L.slice(0, n); } }
    }

    let raf = 0;
    if (frozen) { /* screenshots and reduced motion: run until an email is in the air, then hold that frame */
      let i = 0; for (; i < 1500; i++) { tick(i / 60, 1 / 60, false); if (i > 420 && S.filter((s) => s.p).length > 1 && S.some((s) => s.p && i / 60 - s.t0 > 3.32 && i / 60 - s.t0 < 3.4)) break; }
      tick(i / 60, 0, true); $(".p1").classList.add("lit");
    } else {
      animate(root.querySelectorAll("h1 .w"), { opacity: [0, 1], y: [28, 0], filter: ["blur(10px)", "blur(0px)"] }, { duration: 0.9, ease: [0.2, 0.7, 0.2, 1], delay: stagger(0.08) });
      animate(root.querySelectorAll(".kick,.lead,.ctas"), { opacity: [0, 1], y: [16, 0] }, { duration: 0.8, ease: [0.2, 0.7, 0.2, 1], delay: stagger(0.1, { startDelay: 0.25 }) });
      animate(btile, { scale: [0, 1] }, { type: "spring", stiffness: 300, damping: 16, delay: 0.6 });
      animate(crowd, { opacity: [0, 1] }, { duration: 0.9 });
      /* frames can come slowly in a busy tab: let the clock catch up so the loop stays in real time */
      let last = performance.now(), now = 0;
      const loop = (ms: number) => { const dt = Math.min(0.25, Math.max(0, (ms - last) / 1000)); last = ms; now += dt; tick(now, dt, true); raf = requestAnimationFrame(loop); };
      loop(last);
    }

    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); removeEventListener("pointermove", onPoint); removeEventListener("pointerdown", onPoint);
      S.forEach((s) => s.tip.remove()); crowd.innerHTML = "";
    };
  }, [data]);

  return (
    <div className={`rch ${className}`}>
      <style>{CSS + PISHKAR_SECTIONS_CSS}</style>
      <div ref={ref} className="stage">
      <div className="bg" aria-hidden="true">
        <i className="b1" /><i className="b2" /><i className="b3" /><i className="b4" />
        <div className="dome" />
        <svg className="grain"><filter id="rch-n"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves={2} stitchTiles="stitch" /><feColorMatrix type="saturate" values="0" /></filter><rect width="100%" height="100%" filter="url(#rch-n)" /></svg>
      </div>
      <header className="nav"><div className="in">
        <a className="brand" href="#"><span className="mark" aria-hidden="true">پ</span>{brand}</a>
        <nav className="links" aria-label="ناوبری اصلی"><a href="#roles">کارمندان</a><a href="#">نحوه کار</a><a href="#approval">تأیید و امنیت</a><a href="#">قیمت‌گذاری</a></nav>
        <div className="acts"><a className="btn ghost" href="#">ورود</a><a className="btn pri" href="#">استخدام کارمند</a></div>
      </div></header>
      <main className="hero">
        <span className="kick"><i />کارمند هوشمند برای ربات بله</span>
        <h1><span className="ph p1"><span className="w">کارمندان</span> <span className="w">هوشمند</span></span> <span className="w">که</span> <span className="ph p2"><em><span className="w">در</span> <span className="w">بله</span> <span className="w">کار</span> <span className="w">می‌کنند.</span></em></span></h1>
        <p className="lead"><bdi>{brand}</bdi> کارمندان هوشمندی هستند که در ربات بله (و به‌زودی روبیکا) برای کسب‌وکار آنلاین کار می‌کنند. منشی پیام، حسابدار پیامکی، پیگیر سفارش یا گزارشگر شبانه را استخدام کنید، با یک فوروارد به کار وصلشان کنید و کارهای حساس را با یک دکمه تأیید کنید.</p>
        <div className="ctas"><a className="btn pri" href="#roles">استخدام اولین کارمند</a><a className="btn" href="#">ببینید چطور کار می‌کند</a></div>
      </main>
      <div className="crowd" aria-hidden="true" />
      <canvas className="fx" aria-hidden="true" />
      <div className="beacon" aria-hidden="true"><div className="btile"><span className="mk">پ</span></div></div>
      <div className="compose" aria-hidden="true"><div className="cen"><div className="cbox"><span className="lab" /><span className="txt" /><i className="caret" /></div></div></div>
      </div>
      <RoleSection />
      <ApprovalSection />
    </div>
  );
}

export default PishkarHero;
