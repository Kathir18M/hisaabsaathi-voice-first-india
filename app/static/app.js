const $ = (id) => document.getElementById(id);

const I18N = {
  ta: {
    subtitle: "உங்கள் வேலை • உங்கள் வருமானம் • உங்கள் குரல்",
    navVoice: "🎙️ குரல் பதிவு",
    navSummary: "📊 மாதச் சுருக்கம்",
    navEmployers: "🏠 முதலாளிகள்",
    navHistory: "🧾 வரலாறு",
    ttsOn: "குரல் பதில்: ஆம்",
    ttsOff: "குரல் பதில்: இல்லை",
    healthOnline: "தமிழ் • இணைப்பில்",
    healthOffline: "தமிழ் • ஆஃப்லைன்",
    voiceHeading: "வணக்கம்! இன்று என்ன பதிவு செய்ய வேண்டும்?",
    micStart: "பேச தொடங்குங்கள்",
    micListening: "கேட்கிறது... நிறுத்த அழுத்தவும்",
    voiceStatusDefault: "மைக்ரோஃபோனை அழுத்தி தமிழில் பேசுங்கள் அல்லது கீழே தட்டச்சு செய்யுங்கள்",
    voiceStatusListening: "கேட்கிறது... இப்போது தமிழில் பேசுங்கள்",
    voiceStatusEnded: "குரல் பதிவு முடிந்தது. தேவைப்பட்டால் உரையைத் திருத்தி பரிசீலிக்கவும்.",
    voiceStatusUnsupported: "இந்த browser-ல் குரல் பதிவு (Web Speech API) ஆதரிக்கப்படவில்லை. கீழே உள்ள பெட்டியில் தட்டச்சு செய்யவும்.",
    voiceStatusMicBusy: "மைக்ரோஃபோன் ஏற்கனவே செயல்படுகிறது.",
    voiceInputLabel: "குரல் உரை (தேவைப்பட்டால் திருத்தவும்)",
    voiceInputPlaceholder: "உதாரணம்: இன்று பிரியா வீட்டில் வேலை செய்தேன்",
    voiceInputError: "முதலில் பேசவும் அல்லது கட்டளையைத் தட்டச்சு செய்யவும்.",
    previewVoice: "கட்டளையைப் பரிசீலி",
    clearVoice: "அழி",
    previewEyebrow: "பதிவு உறுதிப்படுத்தல்",
    confirmVoiceBtn: "✓ உறுதிசெய்து சேமி",
    cancelVoiceBtn: "✕ திருத்து / ரத்து",
    examplesLabel: "மாதிரி தமிழ் கட்டளைகள் (தட்டிப் பாருங்கள்):",
    examples: [
      "இன்று பிரியா வீட்டில் வேலை செய்தேன்",
      "பிரியா 500 ரூபாய் முன்பணம் வாங்கினேன்",
      "இந்த மாதம் எவ்வளவு சம்பளம் வரும்?",
      "எனக்கு எவ்வளவு பணம் பாக்கி உள்ளது?",
    ],
    summaryHeading: "மாதச் சுருக்கம்",
    openEntryModal: "+ புதிய பதிவு",
    refresh: "புதுப்பி ↻",
    statIncome: "மாத வருமானம்",
    statDays: "மொத்த வேலை நாட்கள்",
    statAdvances: "பெற்ற முன்பணம்",
    statPending: "நிலுவை சம்பளம்",
    employersSubheading: "முதலாளிகள் மேலாண்மை",
    noEmployers: "இன்னும் முதலாளிகள் சேர்க்கப்படவில்லை. கீழே முதலாளியைச் சேர்க்கவும்.",
    monthlySalaryShort: "மாதச் சம்பளம்",
    attendanceDaysShort: "வேலை நாட்கள்",
    advancesShort: "முன்பணம்",
    receivedShort: "பெற்றது",
    pendingLabel: "நிலுவை சம்பளம்",
    quickAttendance: "✓ இன்று வேலை",
    quickAdvance: "+ முன்பணம்",
    quickPayment: "+ சம்பளம் பெற்றது",
    employerHeading: "புதிய முதலாளியைச் சேர்க்கவும்",
    employerFormIntro: "வீட்டு முதலாளியின் பெயர் மற்றும் ஒப்பந்த மாதச் சம்பளத்தைச் சேர்க்கவும்.",
    empNameLabel: "முதலாளியின் பெயர்",
    empNamePlaceholder: "எ.கா. பிரியா",
    empNameError: "முதலாளியின் பெயரை உள்ளிடவும்.",
    empSalaryLabel: "மாதச் சம்பளம் (₹)",
    empSalaryError: "0 அல்லது அதற்கு மேற்பட்ட சரியான சம்பளத் தொகையை உள்ளிடவும்.",
    addEmployerBtn: "சேர்க்கவும்",
    duplicateEmployer: "இந்த முதலாளி ஏற்கனவே உள்ளார்.",
    employerAdded: (name) => `${name} வெற்றிகரமாக சேர்க்கப்பட்டார்.`,
    historyHeading: "பரிவர்த்தனை வரலாறு",
    historySubtitle: "வருகை, முன்பணம் மற்றும் சம்பளப் பதிவுகள்",
    filterAll: "அனைத்தும்",
    filterAtt: "வருகை",
    filterAdv: "முன்பணம்",
    filterPay: "சம்பளம் பெற்றது",
    noHistory: "பரிவர்த்தனை பதிவுகள் இன்னும் இல்லை.",
    dayUnit: "1 நாள்",
    footer: "HisaabSaathi – Your Work. Your Income. Your Voice. • மாதச் சம்பளம் நிலையான ஒப்பந்தத் தொகை. நிலுவை = மாதச் சம்பளம் − முன்பணம் − பெற்றது.",
    entryDialogTitle: "புதிய பதிவு சேர்க்கவும்",
    entryEmployerLabel: "முதலாளி",
    entryEmployerError: "ஒரு முதலாளியைத் தேர்ந்தெடுக்கவும்.",
    entryTypeLegend: "பதிவு வகை",
    radioAtt: "வருகை (வேலை நாள்)",
    radioAdv: "முன்பணம் (Advance)",
    radioPay: "சம்பளம் பெற்றது (Payment)",
    entryAmountLabel: "தொகை (₹)",
    entryAmountError: "1 ரூபாய் அல்லது அதற்கு மேற்பட்ட தொகையை உள்ளிடவும்.",
    entryDateLabel: "தேதி",
    entryNoteLabel: "குறிப்பு (விருப்பம்)",
    entryNotePlaceholder: "எ.கா. மதியம் கூடுதல் வேலை",
    cancelEntryBtn: "ரத்து செய்",
    saveContinue: "தொடர்க",
    saveConfirm: "✓ உறுதிசெய்து சேமி",
    confirmPrompt: (emp, amt, type) => `உறுதிப்படுத்தவும்: ${emp} — ${amt} (${type})`,
    addEmployerFirst: "முதலில் முதலாளியைச் சேர்க்கவும்",
    quickAttendanceDone: (name) => `${name}: இன்றைய வருகை பதிவு செய்யப்பட்டது.`,
    quickAttendanceNote: "விரைவு வருகை பதிவு",
    entrySaved: "பதிவு வெற்றிகரமாக சேமிக்கப்பட்டது.",
    serverError: "சேவையகத்துடன் இணைக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்.",
    loadError: "தகவல்களை ஏற்ற முடியவில்லை.",
    locale: "ta-IN",
  },
  en: {
    subtitle: "Your Work • Your Income • Your Voice",
    navVoice: "🎙️ Voice",
    navSummary: "📊 Summary",
    navEmployers: "🏠 Employers",
    navHistory: "🧾 History",
    ttsOn: "Voice Reply: On",
    ttsOff: "Voice Reply: Off",
    healthOnline: "English • Online",
    healthOffline: "English • Offline",
    voiceHeading: "Hello! What would you like to record today?",
    micStart: "Start Speaking",
    micListening: "Listening... Tap to stop",
    voiceStatusDefault: "Tap the microphone and speak, or type your command below",
    voiceStatusListening: "Listening... Please speak now",
    voiceStatusEnded: "Recording finished. Edit the text if needed, then preview.",
    voiceStatusUnsupported: "Web Speech recognition is not supported in this browser. Please type your command below.",
    voiceStatusMicBusy: "Microphone is already active.",
    voiceInputLabel: "Voice text / Command (editable)",
    voiceInputPlaceholder: "Example: Worked at Priya house today",
    voiceInputError: "Please speak or type a command first.",
    previewVoice: "Preview Command",
    clearVoice: "Clear",
    previewEyebrow: "Confirm Entry",
    confirmVoiceBtn: "✓ Confirm & Save",
    cancelVoiceBtn: "✕ Edit / Cancel",
    examplesLabel: "Sample commands (tap to try):",
    examples: [
      "Worked at Priya house today",
      "Took 500 rupees advance from Priya",
      "How much salary this month?",
      "How much pending balance?",
    ],
    summaryHeading: "Monthly Summary",
    openEntryModal: "+ New Entry",
    refresh: "Refresh ↻",
    statIncome: "Monthly Income",
    statDays: "Total Attendance",
    statAdvances: "Advances Received",
    statPending: "Pending Salary",
    employersSubheading: "Employer Management",
    noEmployers: "No employers added yet. Add an employer below.",
    monthlySalaryShort: "Monthly Salary",
    attendanceDaysShort: "Attendance",
    advancesShort: "Advances",
    receivedShort: "Received",
    pendingLabel: "Pending Salary",
    quickAttendance: "✓ Worked Today",
    quickAdvance: "+ Advance",
    quickPayment: "+ Salary Paid",
    employerHeading: "Add New Employer",
    employerFormIntro: "Add your employer's name and agreed monthly salary.",
    empNameLabel: "Employer Name",
    empNamePlaceholder: "e.g. Priya",
    empNameError: "Please enter the employer's name.",
    empSalaryLabel: "Monthly Salary (₹)",
    empSalaryError: "Please enter a valid salary of 0 or more.",
    addEmployerBtn: "Add Employer",
    duplicateEmployer: "This employer already exists.",
    employerAdded: (name) => `${name} added successfully.`,
    historyHeading: "Transaction History",
    historySubtitle: "Attendance, advances, and salary payments",
    filterAll: "All",
    filterAtt: "Attendance",
    filterAdv: "Advance",
    filterPay: "Salary Paid",
    noHistory: "No transaction records yet.",
    dayUnit: "1 day",
    footer: "HisaabSaathi – Your Work. Your Income. Your Voice. • Fixed monthly salary. Pending = Monthly Salary − Advances − Paid.",
    entryDialogTitle: "Add New Entry",
    entryEmployerLabel: "Employer",
    entryEmployerError: "Please select an employer.",
    entryTypeLegend: "Entry Type",
    radioAtt: "Attendance (Work Day)",
    radioAdv: "Advance",
    radioPay: "Salary Paid (Payment)",
    entryAmountLabel: "Amount (₹)",
    entryAmountError: "Please enter an amount of ₹1 or more.",
    entryDateLabel: "Date",
    entryNoteLabel: "Note (optional)",
    entryNotePlaceholder: "e.g. Extra work",
    cancelEntryBtn: "Cancel",
    saveContinue: "Continue",
    saveConfirm: "✓ Confirm & Save",
    confirmPrompt: (emp, amt, type) => `Please confirm: ${emp} — ${amt} (${type})`,
    addEmployerFirst: "Please add an employer first",
    quickAttendanceDone: (name) => `${name}: Today's attendance recorded.`,
    quickAttendanceNote: "Quick attendance",
    entrySaved: "Entry saved successfully.",
    serverError: "Could not reach the server. Please try again.",
    loadError: "Could not load data.",
    locale: "en-IN",
  },
};

const state = {
  lang: localStorage.getItem("hisaabsaathi_lang") === "en" ? "en" : "ta",
  employers: [],
  summaryData: null,
  historyData: [],
  ttsEnabled: true,
  isListening: false,
  pendingVoicePreview: null,
  entryConfirmationStep: false,
  online: true,
};

const t = () => I18N[state.lang];

/* --- Accessible polite live-region announcer + ARIA :user-invalid sync --- */
const announcer = document.createElement("div");
announcer.setAttribute("aria-live", "polite");
announcer.classList.add("visually-hidden");
document.body.append(announcer);

let announceTimer;
let announcedField;

const spokenText = (node) => {
  const copy = node.cloneNode(true);
  copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
  copy.querySelectorAll('[role="img"][aria-label]').forEach((n) => {
    n.replaceWith(`${n.getAttribute("aria-label")}: `);
  });
  return copy.textContent.replace(/\s+/g, " ").trim();
};

const linkError = (el, shown) => {
  const errorId = el.dataset.error;
  if (!errorId) return;
  const ids = (el.getAttribute("aria-describedby") || "")
    .split(/\s+/)
    .filter((id) => id && id !== errorId);
  if (shown) ids.push(errorId);
  if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
  else el.removeAttribute("aria-describedby");
};

const announceError = (el) => {
  const error = document.getElementById(el.dataset.error);
  if (!error) return;
  const label = el.labels?.[0] ? `${spokenText(el.labels[0])}: ` : "";
  clearTimeout(announceTimer);
  announcer.textContent = "";
  announcedField = el;
  announceTimer = setTimeout(() => {
    announcer.textContent = label + spokenText(error);
  }, 400);
};

const flagged = new WeakSet();
const announced = new WeakSet();

const syncAria = (el, shouldAnnounce = false) => {
  if (!el.matches?.("input, select, textarea")) return;
  const invalid = CSS.supports("selector(:user-invalid)")
    ? el.matches(":user-invalid")
    : el.classList.contains("user-invalid-fallback");
  if (invalid) {
    if (shouldAnnounce && !announced.has(el)) {
      announceError(el);
      announced.add(el);
    }
    el.setAttribute("aria-invalid", "true");
    linkError(el, true);
    flagged.add(el);
  } else if (flagged.has(el) || el.getAttribute("aria-invalid") !== "true") {
    el.setAttribute("aria-invalid", "false");
    linkError(el, false);
    flagged.delete(el);
    announced.delete(el);
    if (announcedField === el) {
      clearTimeout(announceTimer);
      announcer.textContent = "";
    }
  }
};

document.querySelectorAll("input, select, textarea").forEach((el) => syncAria(el));
document.addEventListener("blur", (e) => syncAria(e.target, true), true);
document.addEventListener("input", (e) => {
  if (e.target.hasAttribute("aria-invalid")) syncAria(e.target);
});
document.addEventListener("change", (e) => syncAria(e.target, true), true);
document.addEventListener(
  "invalid",
  (e) => {
    announced.add(e.target);
    syncAria(e.target);
  },
  true
);
document.addEventListener(
  "reset",
  (e) => {
    setTimeout(() => [...e.target.elements].forEach((el) => syncAria(el)));
  },
  true
);

/* --- Helpers --- */
function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[c]));
}

function formatINR(amount) {
  return "₹" + Number(amount || 0).toLocaleString("en-IN");
}

function newRequestId() {
  if (crypto?.randomUUID) return crypto.randomUUID();
  return `req-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function todayISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function formattedMonthLabel(fallback) {
  try {
    return new Intl.DateTimeFormat(t().locale, { month: "long", year: "numeric" }).format(new Date());
  } catch {
    return fallback || "";
  }
}

let toastTimer;
function showToast(message, isError = false) {
  const toast = $("globalStatus");
  toast.textContent = message;
  toast.classList.toggle("is-error", isError);
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 4500);
}

function speakReply(text) {
  if (!state.ttsEnabled || !text || !("speechSynthesis" in window)) return;
  try {
    speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    const targetLang = t().locale;
    utter.lang = targetLang;
    const prefix = state.lang === "en" ? "en" : "ta";
    const voices = speechSynthesis.getVoices();
    const matched = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(prefix));
    if (matched) utter.voice = matched;
    speechSynthesis.speak(utter);
  } catch {
    // Ignore speech synthesis errors on unsupported platforms
  }
}

/* --- Language Switching --- */
function applyLanguage(lang) {
  state.lang = lang === "en" ? "en" : "ta";
  localStorage.setItem("hisaabsaathi_lang", state.lang);
  document.documentElement.lang = state.lang;

  $("langTa").setAttribute("aria-pressed", String(state.lang === "ta"));
  $("langEn").setAttribute("aria-pressed", String(state.lang === "en"));

  const L = t();
  $("subtitleText").textContent = L.subtitle;
  $("navVoice").textContent = L.navVoice;
  $("navSummary").textContent = L.navSummary;
  $("navEmployers").textContent = L.navEmployers;
  $("navHistory").textContent = L.navHistory;
  $("ttsLabel").textContent = state.ttsEnabled ? L.ttsOn : L.ttsOff;
  $("healthBadge").textContent = state.online ? L.healthOnline : L.healthOffline;

  $("voiceHeading").textContent = L.voiceHeading;
  $("micLabel").textContent = state.isListening ? L.micListening : L.micStart;
  $("voiceStatus").textContent = recognition ? L.voiceStatusDefault : L.voiceStatusUnsupported;
  $("voiceInputLabel").textContent = L.voiceInputLabel;
  $("voiceInput").placeholder = L.voiceInputPlaceholder;
  $("voiceInputErrorText").textContent = L.voiceInputError;
  $("previewVoice").textContent = L.previewVoice;
  $("clearVoice").textContent = L.clearVoice;
  $("previewEyebrow").textContent = L.previewEyebrow;
  $("confirmVoiceBtn").textContent = L.confirmVoiceBtn;
  $("cancelVoiceBtn").textContent = L.cancelVoiceBtn;
  $("examplesLabel").textContent = L.examplesLabel;

  $("summaryHeading").textContent = L.summaryHeading;
  $("openEntryModal").textContent = L.openEntryModal;
  $("refresh").textContent = L.refresh;
  $("statIncomeLabel").textContent = L.statIncome;
  $("statDaysLabel").textContent = L.statDays;
  $("statAdvancesLabel").textContent = L.statAdvances;
  $("statPendingLabel").textContent = L.statPending;
  $("employersSubheading").textContent = L.employersSubheading;

  $("employerHeading").textContent = L.employerHeading;
  $("employerFormIntro").textContent = L.employerFormIntro;
  $("empNameLabel").innerHTML = `${escapeHtml(L.empNameLabel)} <span aria-hidden="true">*</span>`;
  $("empName").placeholder = L.empNamePlaceholder;
  $("empNameErrorText").textContent = L.empNameError;
  $("empSalaryLabel").innerHTML = `${escapeHtml(L.empSalaryLabel)} <span aria-hidden="true">*</span>`;
  $("empSalaryErrorText").textContent = L.empSalaryError;
  $("addEmployerBtn").textContent = L.addEmployerBtn;

  $("historyHeading").textContent = L.historyHeading;
  $("historySubtitle").textContent = L.historySubtitle;
  $("filterAllOpt").textContent = L.filterAll;
  $("filterAttOpt").textContent = L.filterAtt;
  $("filterAdvOpt").textContent = L.filterAdv;
  $("filterPayOpt").textContent = L.filterPay;

  $("footerText").textContent = L.footer;

  $("entryDialogTitle").textContent = L.entryDialogTitle;
  $("entryEmployerLabel").innerHTML = `${escapeHtml(L.entryEmployerLabel)} <span aria-hidden="true">*</span>`;
  $("entryEmployerErrorText").textContent = L.entryEmployerError;
  $("entryTypeLegend").textContent = L.entryTypeLegend;
  $("radioAttLabel").textContent = L.radioAtt;
  $("radioAdvLabel").textContent = L.radioAdv;
  $("radioPayLabel").textContent = L.radioPay;
  $("entryAmountLabel").innerHTML = `${escapeHtml(L.entryAmountLabel)} <span aria-hidden="true">*</span>`;
  $("entryAmountErrorText").textContent = L.entryAmountError;
  $("entryDateLabel").textContent = L.entryDateLabel;
  $("entryNoteLabel").textContent = L.entryNoteLabel;
  $("entryNote").placeholder = L.entryNotePlaceholder;
  $("cancelEntryBtn").textContent = L.cancelEntryBtn;
  $("saveEntryBtn").textContent = state.entryConfirmationStep ? L.saveConfirm : L.saveContinue;

  if (recognition) recognition.lang = L.locale;

  renderExampleChips();
  if (state.summaryData) renderSummary(state.summaryData);
  renderHistory(state.historyData);
}

$("langTa").addEventListener("click", () => applyLanguage("ta"));
$("langEn").addEventListener("click", () => applyLanguage("en"));

/* --- TTS Toggle --- */
$("ttsToggle").addEventListener("click", () => {
  state.ttsEnabled = !state.ttsEnabled;
  $("ttsToggle").setAttribute("aria-pressed", String(state.ttsEnabled));
  $("ttsLabel").textContent = state.ttsEnabled ? t().ttsOn : t().ttsOff;
  if (!state.ttsEnabled && "speechSynthesis" in window) {
    speechSynthesis.cancel();
  }
});

/* --- Health Check --- */
async function checkHealth() {
  try {
    const r = await fetch("/api/health");
    if (r.ok) {
      const data = await r.json();
      state.online = data.status === "ok";
    } else {
      state.online = false;
    }
  } catch {
    state.online = false;
  }
  $("healthBadge").textContent = state.online ? t().healthOnline : t().healthOffline;
}

/* --- Speech Recognition --- */
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = null;

if (SpeechRecognition) {
  recognition = new SpeechRecognition();
  recognition.lang = t().locale;
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  recognition.onstart = () => {
    state.isListening = true;
    $("mic").classList.add("listening");
    $("mic").setAttribute("aria-pressed", "true");
    $("micLabel").textContent = t().micListening;
    $("voiceStatus").textContent = t().voiceStatusListening;
  };

  recognition.onend = () => {
    state.isListening = false;
    $("mic").classList.remove("listening");
    $("mic").setAttribute("aria-pressed", "false");
    $("micLabel").textContent = t().micStart;
    $("voiceStatus").textContent = t().voiceStatusEnded;
  };

  recognition.onerror = (e) => {
    state.isListening = false;
    $("mic").classList.remove("listening");
    $("mic").setAttribute("aria-pressed", "false");
    $("micLabel").textContent = t().micStart;
    $("voiceStatus").textContent = `${t().voiceStatusDefault} (${e.error})`;
  };

  recognition.onresult = (e) => {
    const spoken = e.results?.[0]?.[0]?.transcript || "";
    $("voiceInput").value = spoken;
    syncAria($("voiceInput"));
    hideVoicePreview();
  };
}

$("mic").addEventListener("click", () => {
  if (!recognition) {
    $("voiceStatus").textContent = t().voiceStatusUnsupported;
    $("voiceInput").focus();
    return;
  }
  if (state.isListening) {
    recognition.stop();
    return;
  }
  try {
    recognition.lang = t().locale;
    recognition.start();
  } catch {
    $("voiceStatus").textContent = t().voiceStatusMicBusy;
  }
});

/* --- Voice Preview & Confirmation Flow --- */
function hideVoicePreview() {
  state.pendingVoicePreview = null;
  $("voicePreviewCard").hidden = true;
  $("voicePreviewText").textContent = "";
}

$("clearVoice").addEventListener("click", () => {
  $("voiceInput").value = "";
  $("reply").textContent = "";
  $("reply").classList.remove("is-error");
  hideVoicePreview();
  $("voiceInput").focus();
});

$("voiceInput").addEventListener("input", () => {
  if (state.pendingVoicePreview) hideVoicePreview();
});

$("voiceInput").addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey && !e.isComposing) {
    e.preventDefault();
    $("voiceForm").requestSubmit();
  }
});

$("voiceForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const input = $("voiceInput");
  const text = input.value.trim();
  if (!text) {
    input.value = "";
    input.reportValidity();
    input.focus();
    return;
  }

  const btn = $("previewVoice");
  btn.disabled = true;
  hideVoicePreview();

  try {
    const r = await fetch("/api/voice/preview", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text, lang: state.lang }),
    });
    const data = await r.json();
    const replyEl = $("reply");

    if (!data.ok) {
      replyEl.textContent = data.reply || t().serverError;
      replyEl.classList.add("is-error");
      if (data.reply) speakReply(data.reply);
      if (data.needs_setup) $("empName").focus();
      return;
    }

    if (!data.requires_confirmation && data.action === "summary") {
      replyEl.textContent = data.reply;
      replyEl.classList.remove("is-error");
      speakReply(data.reply);
      return;
    }

    state.pendingVoicePreview = {
      ...data,
      request_id: newRequestId(),
    };
    replyEl.textContent = "";
    replyEl.classList.remove("is-error");
    $("voicePreviewText").textContent = data.preview_text || data.reply;
    $("voicePreviewCard").hidden = false;
    $("confirmVoiceBtn").focus();
  } catch {
    $("reply").textContent = t().serverError;
    $("reply").classList.add("is-error");
  } finally {
    btn.disabled = false;
  }
});

$("cancelVoiceBtn").addEventListener("click", () => {
  hideVoicePreview();
  $("voiceInput").focus();
});

$("confirmVoiceBtn").addEventListener("click", async () => {
  const preview = state.pendingVoicePreview;
  if (!preview) return;

  const btn = $("confirmVoiceBtn");
  btn.disabled = true;

  try {
    const r = await fetch("/api/voice/confirm", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: preview.action,
        employer_id: preview.employer_id,
        amount: preview.amount || 0,
        entry_date: preview.entry_date || todayISO(),
        note: preview.note || $("voiceInput").value.trim(),
        request_id: preview.request_id,
        lang: state.lang,
      }),
    });
    const data = await r.json();
    if (!r.ok) {
      $("reply").textContent = data.detail || t().serverError;
      $("reply").classList.add("is-error");
      hideVoicePreview();
      return;
    }

    hideVoicePreview();
    $("reply").textContent = data.reply;
    $("reply").classList.remove("is-error");
    showToast(data.reply);
    speakReply(data.reply);
    await refreshDashboard();
  } catch {
    $("reply").textContent = t().serverError;
    $("reply").classList.add("is-error");
  } finally {
    btn.disabled = false;
  }
});

function renderExampleChips() {
  const commands = t().examples;
  const container = $("exampleChips");
  container.innerHTML = commands
    .map((cmd) => `<button type="button" class="chip">${escapeHtml(cmd)}</button>`)
    .join("");
  container.querySelectorAll(".chip").forEach((chip, idx) => {
    chip.addEventListener("click", () => {
      $("voiceInput").value = commands[idx];
      hideVoicePreview();
      $("voiceInput").focus();
    });
  });
}

/* --- Dashboard Summary & Employers --- */
function renderSummary(d) {
  const L = t();
  state.summaryData = d;
  state.employers = d.employers || [];
  $("monthLabel").textContent = formattedMonthLabel(d.month);
  $("monthlyIncome").textContent = formatINR(d.monthly_income_total);
  $("days").textContent = d.attendance_total ?? 0;
  $("advancesTotal").textContent = formatINR(d.advances_total);
  $("pending").textContent = formatINR(d.pending_total);

  populateEmployerSelect();

  if (!state.employers.length) {
    $("employerRows").innerHTML = `<p class='muted'>${escapeHtml(L.noEmployers)}</p>`;
    return;
  }

  $("employerRows").innerHTML = state.employers
    .map(
      (e) => `
    <article class="employer">
      <div class="employer-top">
        <div>
          <strong class="employer-name">${escapeHtml(e.employer)}</strong>
          <span class="employer-meta">
            ${escapeHtml(L.monthlySalaryShort)}: ${formatINR(e.monthly_salary)} • ${escapeHtml(L.attendanceDaysShort)}: ${e.attendance_days} • ${escapeHtml(L.advancesShort)}: ${formatINR(e.advances)} • ${escapeHtml(L.receivedShort)}: ${formatINR(e.payments_received)}
          </span>
        </div>
        <div class="employer-pending">
          <small>${escapeHtml(L.pendingLabel)}</small>
          <strong>${formatINR(e.pending)}</strong>
        </div>
      </div>
      <div class="employer-actions">
        <button type="button" class="action-btn action-btn-primary" data-quick-attendance="${e.employer_id}" data-employer-name="${escapeHtml(e.employer)}">${escapeHtml(L.quickAttendance)}</button>
        <button type="button" class="action-btn" data-open-entry="${e.employer_id}" data-entry-type="advance">${escapeHtml(L.quickAdvance)}</button>
        <button type="button" class="action-btn" data-open-entry="${e.employer_id}" data-entry-type="payment">${escapeHtml(L.quickPayment)}</button>
      </div>
    </article>`
    )
    .join("");
}

async function loadSummary() {
  const r = await fetch("/api/summary");
  if (!r.ok) throw new Error("Summary fetch failed");
  renderSummary(await r.json());
}

/* --- Transaction History --- */
function entryTypeLabel(type) {
  const L = t();
  if (type === "advance") return L.filterAdv;
  if (type === "payment") return L.filterPay;
  return L.filterAtt;
}

function renderHistory(rows) {
  state.historyData = rows || [];
  const L = t();
  if (!state.historyData.length) {
    $("historyList").innerHTML = `<p class='muted'>${escapeHtml(L.noHistory)}</p>`;
    return;
  }

  $("historyList").innerHTML = state.historyData
    .map(
      (item) => `
    <div class="history-item">
      <div class="history-main">
        <span class="history-badge type-${escapeHtml(item.entry_type)}">${escapeHtml(entryTypeLabel(item.entry_type))}</span>
        <strong>${escapeHtml(item.employer)}</strong>
        <small>${escapeHtml(item.entry_date)}${item.note ? " • " + escapeHtml(item.note) : ""}</small>
      </div>
      <div class="history-amount">
        ${item.entry_type === "attendance" ? escapeHtml(L.dayUnit) : formatINR(item.amount)}
      </div>
    </div>`
    )
    .join("");
}

async function loadHistory() {
  const filter = $("historyFilter").value;
  const qs = filter ? `?entry_type=${encodeURIComponent(filter)}&limit=50` : "?limit=50";
  const r = await fetch(`/api/entries${qs}`);
  if (!r.ok) throw new Error("History fetch failed");
  renderHistory(await r.json());
}

async function refreshDashboard() {
  try {
    await Promise.all([loadSummary(), loadHistory()]);
  } catch {
    showToast(t().loadError, true);
  }
}

$("historyFilter").addEventListener("change", () => {
  loadHistory().catch(() => showToast(t().loadError, true));
});

$("employerRows").addEventListener("click", async (e) => {
  const quickBtn = e.target.closest("[data-quick-attendance]");
  if (quickBtn) {
    const employerId = Number(quickBtn.dataset.quickAttendance);
    const employerName = quickBtn.dataset.employerName;
    quickBtn.disabled = true;
    try {
      const r = await fetch("/api/entries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          employer_id: employerId,
          entry_type: "attendance",
          amount: 0,
          entry_date: todayISO(),
          note: t().quickAttendanceNote,
          request_id: newRequestId(),
        }),
      });
      const data = await r.json();
      if (!r.ok) throw new Error(data.detail || "Failed");
      const msg = t().quickAttendanceDone(employerName);
      showToast(msg);
      speakReply(msg);
      await refreshDashboard();
    } catch {
      showToast(t().serverError, true);
    } finally {
      quickBtn.disabled = false;
    }
    return;
  }

  const modalBtn = e.target.closest("[data-open-entry]");
  if (modalBtn) {
    openEntryModal(Number(modalBtn.dataset.openEntry), modalBtn.dataset.entryType);
  }
});

/* --- Add Employer Form --- */
$("employerForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const form = $("employerForm");
  const statusEl = $("employerFormStatus");
  statusEl.textContent = "";
  statusEl.classList.remove("is-error");

  if (!form.checkValidity()) {
    form.reportValidity();
    const firstInvalid = form.querySelector(":invalid");
    if (firstInvalid) firstInvalid.focus();
    return;
  }

  const btn = $("addEmployerBtn");
  btn.disabled = true;

  try {
    const r = await fetch("/api/employers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: $("empName").value.trim(),
        monthly_salary: Number($("empSalary").value),
      }),
    });
    const d = await r.json();
    if (!r.ok) {
      const msg = r.status === 409 ? t().duplicateEmployer : d.detail || t().serverError;
      statusEl.textContent = msg;
      statusEl.classList.add("is-error");
      return;
    }

    form.reset();
    const okMsg = t().employerAdded(d.name);
    statusEl.textContent = okMsg;
    showToast(okMsg);
    await refreshDashboard();
  } catch {
    statusEl.textContent = t().serverError;
    statusEl.classList.add("is-error");
  } finally {
    btn.disabled = false;
  }
});

/* --- Manual Entry Modal Dialog (with confirmation for financial changes) --- */
const entryDialog = $("entryDialog");

if (!("closedBy" in HTMLDialogElement.prototype)) {
  const outside = (e, dialog) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  let pressedOutside = false;
  entryDialog.addEventListener("pointerdown", (e) => {
    pressedOutside = outside(e, entryDialog);
  });
  entryDialog.addEventListener("pointerup", (e) => {
    if (pressedOutside && outside(e, entryDialog)) entryDialog.close();
  });
}

function populateEmployerSelect(selectedId) {
  const select = $("entryEmployer");
  if (!state.employers.length) {
    select.innerHTML = `<option value="">${escapeHtml(t().addEmployerFirst)}</option>`;
    return;
  }
  select.innerHTML = state.employers
    .map((e) => `<option value="${e.employer_id}">${escapeHtml(e.employer)}</option>`)
    .join("");
  if (selectedId) select.value = String(selectedId);
}

function resetEntryConfirmation() {
  state.entryConfirmationStep = false;
  $("entryConfirmBox").hidden = true;
  $("entryConfirmText").textContent = "";
  $("saveEntryBtn").textContent = t().saveContinue;
}

function updateEntryAmountVisibility() {
  const selectedType =
    $("entryForm").querySelector('input[name="entry_type"]:checked')?.value || "attendance";
  const needsAmount = selectedType === "advance" || selectedType === "payment";
  $("entryAmountField").hidden = !needsAmount;
  $("entryAmount").required = needsAmount;
  if (!needsAmount) {
    $("entryAmount").value = "";
    syncAria($("entryAmount"));
  }
  resetEntryConfirmation();
}

function openEntryModal(employerId = null, entryType = "attendance") {
  if (!state.employers.length) {
    showToast(t().addEmployerFirst, true);
    $("empName").focus();
    return;
  }
  $("entryForm").reset();
  $("entryFormStatus").textContent = "";
  $("entryFormStatus").classList.remove("is-error");
  populateEmployerSelect(employerId);
  const radio = $("entryForm").querySelector(`input[name="entry_type"][value="${entryType}"]`);
  if (radio) radio.checked = true;
  $("entryDate").value = todayISO();
  updateEntryAmountVisibility();
  entryDialog.showModal();
  if (entryType === "advance" || entryType === "payment") {
    $("entryAmount").focus();
  } else {
    $("entryEmployer").focus();
  }
}

$("openEntryModal").addEventListener("click", () => openEntryModal());
$("closeEntryDialog").addEventListener("click", () => entryDialog.close());
$("cancelEntryBtn").addEventListener("click", () => entryDialog.close());
$("entryForm").addEventListener("change", (e) => {
  if (e.target.name === "entry_type") updateEntryAmountVisibility();
  else resetEntryConfirmation();
});
$("entryForm").addEventListener("input", () => {
  if (state.entryConfirmationStep) resetEntryConfirmation();
});

$("entryForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const form = $("entryForm");
  const statusEl = $("entryFormStatus");
  statusEl.textContent = "";
  statusEl.classList.remove("is-error");

  if (!form.checkValidity()) {
    form.reportValidity();
    const firstInvalid = form.querySelector(":invalid");
    if (firstInvalid) firstInvalid.focus();
    return;
  }

  const entryType = form.querySelector('input[name="entry_type"]:checked').value;
  const amount = entryType === "attendance" ? 0 : Number($("entryAmount").value);
  const employerName = $("entryEmployer").selectedOptions[0]?.textContent || "";

  if ((entryType === "advance" || entryType === "payment") && !state.entryConfirmationStep) {
    state.entryConfirmationStep = true;
    $("entryConfirmText").textContent = t().confirmPrompt(
      employerName,
      formatINR(amount),
      entryTypeLabel(entryType)
    );
    $("entryConfirmBox").hidden = false;
    $("saveEntryBtn").textContent = t().saveConfirm;
    return;
  }

  const btn = $("saveEntryBtn");
  btn.disabled = true;

  try {
    const r = await fetch("/api/entries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        employer_id: Number($("entryEmployer").value),
        entry_type: entryType,
        amount,
        entry_date: $("entryDate").value || null,
        note: $("entryNote").value.trim(),
        request_id: newRequestId(),
      }),
    });
    const data = await r.json();
    if (!r.ok) {
      statusEl.textContent = data.detail || t().serverError;
      statusEl.classList.add("is-error");
      return;
    }

    entryDialog.close();
    const msg = state.lang === "en" ? t().entrySaved : data.message || t().entrySaved;
    showToast(msg);
    speakReply(msg);
    await refreshDashboard();
  } catch {
    statusEl.textContent = t().serverError;
    statusEl.classList.add("is-error");
  } finally {
    btn.disabled = false;
  }
});

$("refresh").addEventListener("click", refreshDashboard);

/* --- Initialize --- */
applyLanguage(state.lang);
checkHealth();
refreshDashboard();
