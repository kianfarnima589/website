"use client";

import { useState } from "react";

type Tone = "caution" | "route" | "plain";

const ROLES: { name: string; tag: string; tone: Tone; desc: string; trigger: string }[] = [
  { name: "منشی پیام", tag: "خودکار", tone: "route", desc: "پیام‌های تکراری مشتریان درباره ارسال، ساعت کاری و موجودی را در چند ثانیه پاسخ می‌دهد.", trigger: "پیام جدید در بله" },
  { name: "حسابدار پیامکی", tag: "خودکار", tone: "route", desc: "پرداخت‌ها را ثبت می‌کند، فاکتور رسمی می‌فرستد و مانده حساب مشتریان را پیگیری می‌کند.", trigger: "رسید پرداخت یا فاکتور جدید" },
  { name: "پیگیر سفارش", tag: "نیازمند تأیید", tone: "caution", desc: "سفارش‌های معطل را پیدا می‌کند، به مشتری خبر می‌دهد و ارسال گروهی را برای تأیید شما پیشنهاد می‌کند.", trigger: "سفارش بیش از دو روز معطل" },
  { name: "گزارشگر شبانه", tag: "زمان‌بندی", tone: "plain", desc: "هر شب خلاصه فروش، سفارش‌ها و گفت‌وگوهای تازه را برای مدیر می‌فرستد.", trigger: "ساعت ۲۱ هر شب" },
];

const APPROVAL_TEXT = "«سفارش شما هنوز در انبار است؛ امروز برایتان ارسال می‌کنم.» پیش از ارسال، متن برای نمونه‌خوانی در دسترس شماست.";

type Decision = "pending" | "sent" | "rejected";

export const PISHKAR_SECTIONS_CSS = `
.rch .sec{position:relative;padding:112px 24px;background:var(--base)}
.rch .sec.alt{background:var(--panel);border-top:1px solid rgba(55,53,47,.06)}
.rch .wrap{max-width:1240px;margin:0 auto}
.rch .sec-head{max-width:680px;margin:0 auto 56px;text-align:center}
.rch .sec h2{margin:16px 0 0;font-size:clamp(30px,3.6vw,44px);line-height:1.35;font-weight:600;letter-spacing:0;color:var(--ink)}
.rch .sec-lead{margin:18px auto 0;max-width:620px;font-size:17px;line-height:1.7;color:var(--muted)}
.rch .roles{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}
.rch .role{height:100%;display:flex;flex-direction:column;gap:12px;padding:26px 24px;border-radius:16px;background:var(--panel);border:1px solid rgba(55,53,47,.08);box-shadow:0 1px 2px rgba(15,27,45,.04);transition:transform .35s cubic-bezier(.3,1.6,.5,1),box-shadow .3s,border-color .3s}
.rch .role:hover{transform:translateY(-3px);border-color:rgba(var(--ac),.35);box-shadow:0 18px 36px -20px rgba(15,27,45,.35)}
.rch .role h3{margin:6px 0 0;font-size:20px;line-height:1.4;font-weight:600;color:var(--ink)}
.rch .role p{margin:0;font-size:15px;line-height:1.75;color:var(--muted)}
.rch .role .trig{margin-top:auto;padding-top:16px;border-top:1px solid rgba(55,53,47,.08);font-size:13.5px;color:var(--ink2)}
.rch .role .trig b{font-weight:600;color:var(--ink)}
.rch .appr{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:64px;align-items:center}
.rch .appr .kick{margin-top:0}
.rch .appr h2{margin-top:16px}
.rch .appr .sec-lead{margin:18px 0 0;max-width:none;text-align:start}
.rch .points{list-style:none;margin:32px 0 0;padding:0;display:grid;gap:18px}
.rch .points li{display:flex;align-items:flex-start;gap:14px;font-size:16px;line-height:1.7;color:var(--ink2)}
.rch .pdot{flex:none;width:8px;height:8px;margin-top:10px;border-radius:50%;background:var(--route);box-shadow:0 0 0 4px rgba(var(--ac),.14)}
.rch .ask{padding:28px;border-radius:20px;background:var(--panel);border:1px solid rgba(55,53,47,.1);box-shadow:0 30px 60px -32px rgba(15,27,45,.38)}
.rch .ask-h{display:flex;align-items:center;justify-content:space-between;gap:12px;font-size:13px;color:var(--muted)}
.rch .ask-title{margin:18px 0 0;font-size:19px;line-height:1.6;font-weight:600;color:var(--ink)}
.rch .ask-body{margin:14px 0 0;padding:16px 18px;border-radius:12px;background:var(--base);font-size:15px;line-height:1.75;color:var(--ink2)}
.rch .ask-textarea{display:block;width:100%;min-height:112px;margin-top:14px;padding:14px 16px;border-radius:12px;border:1px solid rgba(55,53,47,.16);background:var(--base);font:inherit;font-size:15px;line-height:1.75;color:var(--ink);resize:vertical}
.rch .ask-textarea:focus-visible{outline:none;border-color:rgba(var(--ac),.6);box-shadow:0 0 0 3px rgba(var(--ac),.14)}
.rch .ask-meta{margin:14px 0 0;font-size:13px;color:var(--muted)}
.rch .ask-result{margin:16px 0 0;font-size:14px;line-height:1.7;color:var(--ink2)}
.rch .ask-result:empty{display:none}
.rch .ask-acts{display:flex;gap:8px;margin-top:22px}
.rch .ask-acts .btn{flex:1;height:44px;padding:0 12px;font-size:14.5px;font-weight:600}
.rch .ask-acts .btn:focus-visible{outline:2px solid rgba(var(--ac),.8);outline-offset:2px}
.rch .ask-acts .btn:disabled{opacity:.5;cursor:not-allowed}
@media(max-width:1000px){.rch .roles{grid-template-columns:repeat(2,minmax(0,1fr))}.rch .appr{grid-template-columns:1fr;gap:40px}}
@media(max-width:600px){.rch .sec{padding:80px 20px}.rch .roles{grid-template-columns:1fr}.rch .sec-head{margin-bottom:40px}.rch .ask{padding:22px}.rch .ask-acts{flex-direction:column}.rch .ask-acts .btn{flex:none}}
`;

export function RoleSection() {
  return (
    <section id="roles" className="sec" aria-labelledby="roles-title">
      <div className="wrap">
        <header className="sec-head">
          <span className="kick"><i />کارمندان آماده استخدام</span>
          <h2 id="roles-title">هر کارمند یک نقش مشخص دارد</h2>
          <p className="sec-lead">نقش مورد نیازتان را انتخاب کنید، گفت‌وگوی بله را به او فوروارد کنید و کار را شروع کنید. هر کارمند فقط همان کاری را انجام می‌دهد که برایش تعریف شده است.</p>
        </header>
        <ul className="roles">
          {ROLES.map((role) => (
            <li key={role.name}>
              <article className="role">
                <span className={`tg ${role.tone}`}>{role.tag}</span>
                <h3>{role.name}</h3>
                <p>{role.desc}</p>
                <p className="trig"><b>محرک: </b>{role.trigger}</p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ApprovalCard() {
  const [decision, setDecision] = useState<Decision>("pending");
  const [isEditing, setIsEditing] = useState(false);
  const [savedText, setSavedText] = useState(APPROVAL_TEXT);
  const [draftText, setDraftText] = useState(APPROVAL_TEXT);

  const startEditing = () => {
    setDraftText(savedText);
    setIsEditing(true);
  };

  const saveDraft = () => {
    setSavedText(draftText.trim());
    setIsEditing(false);
  };

  const reset = () => {
    setDecision("pending");
    setIsEditing(false);
    setSavedText(APPROVAL_TEXT);
    setDraftText(APPROVAL_TEXT);
  };

  const tag =
    decision === "sent"
      ? { label: "تأیید شد", tone: "route" as Tone }
      : decision === "rejected"
        ? { label: "رد شد", tone: "plain" as Tone }
        : { label: "منتظر تأیید", tone: "caution" as Tone };

  const resultText =
    decision === "sent"
      ? "ارسال شد. ۱۸ پیام در صف ارسال قرار گرفت و در گزارش شبانه ثبت می‌شود."
      : decision === "rejected"
        ? "پیشنهاد رد شد. هیچ پیامی ارسال نشد و این تصمیم در گزارش شبانه ثبت می‌شود."
        : "";

  return (
    <div className="ask">
      <div className="ask-h">
        <span className={`tg ${tag.tone}`}>{tag.label}</span>
        <span>پیگیر سفارش</span>
      </div>
      <p className="ask-title">ارسال گروهی ۱۸ پیام به مشتریانی که سفارششان بیش از دو روز معطل است</p>

      {isEditing ? (
        <>
          <label htmlFor="approval-draft" className="sr-only">متن پیام</label>
          <textarea
            id="approval-draft"
            className="ask-textarea"
            value={draftText}
            onChange={(event) => setDraftText(event.target.value)}
            rows={4}
          />
        </>
      ) : (
        <p className="ask-body">{savedText}</p>
      )}

      <p className="ask-meta">۱۸ گیرنده · یک بار ارسال · ثبت در گزارش شبانه</p>
      <p className="ask-result" role="status">{resultText}</p>

      <div className="ask-acts">
        {isEditing ? (
          <>
            <button type="button" className="btn pri" onClick={saveDraft} disabled={!draftText.trim()}>ذخیره متن</button>
            <button type="button" className="btn ghost" onClick={() => setIsEditing(false)}>انصراف</button>
          </>
        ) : decision === "pending" ? (
          <>
            <button type="button" className="btn pri" onClick={() => setDecision("sent")}>تأیید و ارسال</button>
            <button type="button" className="btn" onClick={startEditing}>ویرایش متن</button>
            <button type="button" className="btn ghost" onClick={() => setDecision("rejected")}>رد کردن</button>
          </>
        ) : (
          <button type="button" className="btn" onClick={reset}>بازگشت به پیشنهاد</button>
        )}
      </div>
    </div>
  );
}

export function ApprovalSection() {
  return (
    <section id="approval" className="sec alt" aria-labelledby="approval-title">
      <div className="wrap appr">
        <div>
          <span className="kick"><i />تأیید و امنیت</span>
          <h2 id="approval-title">کارهای حساس، فقط با تأیید شما</h2>
          <p className="sec-lead">کارمند هیچ کار حساسی را بی‌اجازه انجام نمی‌دهد. پیش از ارسال گروهی، بازپرداخت یا تغییر قیمت، پیشنهادش را برای شما می‌فرستد و تا تأیید نکنید اجرا نمی‌شود.</p>
          <ul className="points">
            <li><i className="pdot" aria-hidden="true" />ارسال گروهی، بازپرداخت و تغییر قیمت همیشه نیاز به تأیید دارند.</li>
            <li><i className="pdot" aria-hidden="true" />هر کارمند فقط به کارهایی دسترسی دارد که خودتان مشخص کرده‌اید.</li>
            <li><i className="pdot" aria-hidden="true" />هر اقدام ثبت می‌شود و خلاصه آن در گزارش شبانه برایتان می‌آید.</li>
          </ul>
        </div>
        <ApprovalCard />
      </div>
    </section>
  );
}
