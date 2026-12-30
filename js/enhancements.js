/* =========================================================
   IT202 Windows Forms — Theme, Bookmarks, Flashcards & C# Coding Lab
   ========================================================= */
(function () {
  const THEME_KEY = "it202_theme_v1";
  const BM_KEY = "it202_bookmarks_v1";
  const FC_KEY = "it202_fc_mastered_v1";
  const CODE_KEY = "it202_coding_solved_v1";

  function safeLoad(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }
  function safeSave(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
  }

  /* ---------- 1. THEME TOGGLE (Light Default + Crisp Dark Mode) ---------- */
  let currentTheme = safeLoad(THEME_KEY, "light");
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", currentTheme);
    const icon = document.getElementById("themeToggleIcon");
    if (icon) icon.textContent = currentTheme === "dark" ? "☀️" : "🌙";
    safeSave(THEME_KEY, currentTheme);
  }
  applyTheme();
  const themeBtn = document.getElementById("themeToggleBtn");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      currentTheme = currentTheme === "light" ? "dark" : "light";
      applyTheme();
    });
  }

  /* ---------- 2. FLASHCARDS DATA (20 Strict Course Cards, Ch 5–8) ---------- */
  const FLASHCARDS = [
    { id: "fc-1", ch: 5, front: "ما الفرق بين خاصية Name وخاصية Text في أي أداة WinForms؟", back: "Name هو الاسم البرمجي للأداة المستخدم داخل كود C# (مثل btnSave)، بينما Text هو النص الظاهر للمستخدم على الشاشة." },
    { id: "fc-2", ch: 5, front: "ما الخاصية المسؤولة عن إخفاء أزرار التصغير والتكبير والإغلاق في Form؟", back: "ControlBox = false; تخفي أزرار شريط العنوان بالكامل (Minimize, Maximize, Close)." },
    { id: "fc-3", ch: 5, front: "كيف تجعل TextBox يعمل كحقل كلمة مرور (Password)؟", back: "نضبط UseSystemPasswordChar = true; أو نحدد حرفاً في PasswordChar = '*';" },
    { id: "fc-4", ch: 5, front: "كيف نحوّل النص داخل TextBox إلى رقم صحيح أو عشري في C#؟", back: "باستخدام int.Parse(txt.Text) أو Convert.ToInt32(txt.Text) للأرقام الصحيحة، وdouble.Parse(txt.Text) للأرقام العشرية." },
    { id: "fc-5", ch: 5, front: "ما الخاصية التي تسمح بكتابة عدة أسطر داخل TextBox مع شريط تمرير؟", back: "Multiline = true; مع ضبط ScrollBars = ScrollBars.Vertical (أو Both)." },
    { id: "fc-6", ch: 6, front: "كيف ننتقل من Form1 إلى Form2 دون إغلاق البرنامج بالكامل؟", back: "Form2 f = new Form2(); f.Show(); this.Hide(); (استخدام Close() على Form1 الرئيسية يغلق البرنامج بالكامل!)." },
    { id: "fc-7", ch: 6, front: "ما وحدة قياس خاصية Interval في أداة Timer؟", back: "تُقاس بالملي ثانية (Milliseconds)، فكل 1000 تعني ثانية واحدة، والحدث الرئيسي لها هو Tick." },
    { id: "fc-8", ch: 6, front: "ما الفرق الجوهري بين CheckBox و RadioButton؟", back: "CheckBox يسمح باختيار أكثر من خيار في نفس الوقت، بينما RadioButton يسمح باختيار خيار واحد فقط داخل نفس الحاوية." },
    { id: "fc-9", ch: 6, front: "ما الخاصية المستخدمة للتحقق من تحديد CheckBox أو RadioButton؟", back: "الخاصية Checked وهي من النوع bool (ترجع true إذا كان محدداً و false إذا لم يكن)." },
    { id: "fc-10", ch: 6, front: "ما الفرق بين MenuStrip و ContextMenuStrip؟", back: "MenuStrip هو شريط القوائم الثابت أعلى الفورم، أما ContextMenuStrip فهي قائمة الكليك يمين وتُربط بالأداة عبر خاصية ContextMenuStrip." },
    { id: "fc-11", ch: 6, front: "كيف نفعّل الإكمال التلقائي (AutoComplete) في ComboBox؟", back: "نضبط AutoCompleteMode (مثل SuggestAppend) و AutoCompleteSource (مثل ListItems)." },
    { id: "fc-12", ch: 7, front: "كيف نضيف عنصراً جديداً إلى ComboBox أو ListBox برمجياً؟", back: "باستخدام comboBox1.Items.Add(value); ولحذف الكل نستخدم comboBox1.Items.Clear();" },
    { id: "fc-13", ch: 7, front: "ما الفرق بين Items.Remove و Items.RemoveAt في ComboBox؟", back: "Remove(item) تحذف بالقيمة (مثل SelectedItem)، أما RemoveAt(index) فتحذف برقم الفهرس (مثل SelectedIndex)." },
    { id: "fc-14", ch: 7, front: "ما أهمية الدالة PerformStep() في ProgressBar؟", back: "تقوم بزيادة Value بمقدار Step تلقائياً دون تجاوز Maximum." },
    { id: "fc-15", ch: 7, front: "كيف نربط تلميحاً (ToolTip) بأداة معينة برمجياً؟", back: "عبر الدالة toolTip1.SetToolTip(button1, \"نص التلميح\"); ويمكن جعله بشكل بالون بضبط IsBalloon = true;" },
    { id: "fc-16", ch: 7, front: "ما الفرق بين Panel و GroupBox؟", back: "كلاهما حاوية (Container)، لكن GroupBox له عنوان ظاهر (Text) وإطار، بينما Panel لا يملك عنواناً ويدعم AutoScroll." },
    { id: "fc-17", ch: 7, front: "كيف نعرف التبويب النشط حالياً داخل TabControl؟", back: "عبر خاصية SelectedIndex (رقم التبويب يبدأ من 0) أو SelectedTab." },
    { id: "fc-18", ch: 8, front: "ما الصيغة الصحيحة لخاصية Filter في OpenFileDialog؟", back: "تكتب كأزواج مفصولة بعلامة | مثل: \"Text Files (*.txt)|*.txt|All Files (*.*)|*.*\"" },
    { id: "fc-19", ch: 8, front: "ما الخاصية التي تتحكم في طريقة عرض الصورة داخل PictureBox؟", back: "SizeMode ومن أشهر قيمها: StretchImage (تمدد لملء الإطار) و Zoom (تحافظ على أبعاد الصورة دون تشويه)." },
    { id: "fc-20", ch: 8, front: "ما الـ Namespace اللازم لاستخدام StreamReader و StreamWriter؟", back: "using System.IO; — وتُستخدم StreamWriter للكتابة في ملف و StreamReader لقراءة محتواه مع إغلاقها بـ Close()." }
  ];

  /* ---------- 3. BOOKMARKS SYSTEM (localStorage) ---------- */
  let bookmarks = safeLoad(BM_KEY, { tools: [], flashcards: [], questions: [] });
  if (!Array.isArray(bookmarks.tools)) bookmarks.tools = [];
  if (!Array.isArray(bookmarks.flashcards)) bookmarks.flashcards = [];
  if (!Array.isArray(bookmarks.questions)) bookmarks.questions = [];

  function saveBookmarks() {
    safeSave(BM_KEY, bookmarks);
    syncStarsUI();
  }

  function isBookmarked(type, id) {
    return bookmarks[type].includes(String(id));
  }

  function toggleBookmark(type, id) {
    const sid = String(id);
    if (bookmarks[type].includes(sid)) {
      bookmarks[type] = bookmarks[type].filter(x => x !== sid);
      if (typeof showToast === "function") showToast("تمت الإزالة من المحفوظات");
    } else {
      bookmarks[type].push(sid);
      if (typeof showToast === "function") showToast("تم الحفظ في المحفوظات ⭐");
    }
    saveBookmarks();
  }

  function syncStarsUI() {
    const total = bookmarks.tools.length + bookmarks.flashcards.length + bookmarks.questions.length;
    const badge = document.getElementById("savedCountBadge");
    if (badge) {
      badge.textContent = total;
      badge.style.display = total > 0 ? "inline-flex" : "none";
    }
    const modalTotal = document.getElementById("savedModalTotal");
    if (modalTotal) modalTotal.textContent = total;

    document.querySelectorAll("[data-bm-type]").forEach(btn => {
      const starred = isBookmarked(btn.dataset.bmType, btn.dataset.bmId);
      btn.classList.toggle("starred", starred);
      btn.textContent = starred ? "★" : "☆";
    });
  }
  window.WF_SYNC_STARS = syncStarsUI;

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-bm-type]");
    if (!btn) return;
    e.stopPropagation();
    toggleBookmark(btn.dataset.bmType, btn.dataset.bmId);
    if (document.getElementById("savedModal").style.display === "flex") {
      renderSavedModal();
    }
    if (fcFilter === "saved") renderFlashcards();
  });

  /* ---------- SAVED MODAL ---------- */
  let savedTab = "all";
  function renderSavedModal() {
    const body = document.getElementById("savedModalBody");
    if (!body) return;
    const items = [];

    if (savedTab === "all" || savedTab === "tools") {
      bookmarks.tools.forEach(id => {
        const t = TOOLS.find(x => String(x.id) === id);
        if (t) {
          items.push(`
            <div class="saved-item-card">
              <div>
                <span class="chapter-tag ch-${t.ch}">Chapter ${t.ch} · أداة</span>
                <div style="font-weight:800;margin-top:6px;"><bdi dir="ltr">${escapeHtml(t.name)}</bdi> — ${escapeHtml(t.ar)}</div>
                <div style="font-size:0.86rem;color:var(--ink2);margin-top:4px;">${t.what}</div>
                <button type="button" class="filter-chip" style="margin-top:8px;" data-jump-tool="${t.id}" data-jump-ch="${t.ch}">فتح الأداة ←</button>
              </div>
              <button type="button" class="star-btn starred" data-bm-type="tools" data-bm-id="${t.id}">★</button>
            </div>
          `);
        }
      });
    }

    if (savedTab === "all" || savedTab === "flashcards") {
      bookmarks.flashcards.forEach(id => {
        const c = FLASHCARDS.find(x => x.id === id);
        if (c) {
          items.push(`
            <div class="saved-item-card">
              <div>
                <span class="chapter-tag ch-${c.ch}">Chapter ${c.ch} · بطاقة</span>
                <div style="font-weight:800;margin-top:6px;">${escapeHtml(c.front)}</div>
                <div style="font-size:0.86rem;color:var(--ink2);margin-top:4px;">${escapeHtml(c.back)}</div>
              </div>
              <button type="button" class="star-btn starred" data-bm-type="flashcards" data-bm-id="${c.id}">★</button>
            </div>
          `);
        }
      });
    }

    if (savedTab === "all" || savedTab === "questions") {
      bookmarks.questions.forEach(id => {
        const q = QUIZ_QUESTIONS.find(x => String(x.id) === id);
        if (q) {
          const ansText = q.kind === "fill" ? q.answerText[0] : q.opts[q.ans];
          items.push(`
            <div class="saved-item-card">
              <div>
                <span class="chapter-tag ch-${q.ch}">Chapter ${q.ch} · سؤال</span>
                <div style="font-weight:800;margin-top:6px;">${escapeHtml(q.q)}</div>
                <div style="font-size:0.86rem;color:var(--ch6);font-weight:800;margin-top:4px;">الإجابة: ${escapeHtml(ansText)}</div>
                <div style="font-size:0.83rem;color:var(--ink2);margin-top:2px;">${q.explain}</div>
              </div>
              <button type="button" class="star-btn starred" data-bm-type="questions" data-bm-id="${q.id}">★</button>
            </div>
          `);
        }
      });
    }

    body.innerHTML = items.length
      ? items.join("")
      : `<div style="text-align:center;padding:28px;color:var(--muted);font-weight:700;">لا توجد عناصر محفوظة في هذا القسم بعد. اضغط على أيقونة النجمة ☆ في أي أداة أو بطاقة أو سؤال لحفظه هنا.</div>`;

    body.querySelectorAll("[data-jump-tool]").forEach(btn => {
      btn.addEventListener("click", () => {
        const ch = btn.dataset.jumpCh;
        const tid = btn.dataset.jumpTool;
        document.getElementById("savedModal").style.display = "none";
        document.querySelectorAll("[data-view]").forEach(b => b.classList.toggle("active", b.dataset.view === "toolsView"));
        document.querySelectorAll(".view-panel").forEach(p => p.classList.toggle("active", p.id === "toolsView"));
        state.chFilter = ch;
        state.search = "";
        document.getElementById("toolSearch").value = "";
        document.querySelectorAll("[data-ch]").forEach(b => b.classList.toggle("active", b.dataset.ch === ch));
        renderTools();
        setTimeout(() => {
          const el = document.querySelector(`[data-tool-id="${tid}"]`);
          if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 60);
      });
    });
  }

  document.getElementById("openSavedBtn").addEventListener("click", () => {
    renderSavedModal();
    document.getElementById("savedModal").style.display = "flex";
  });
  document.getElementById("closeSavedBtn").addEventListener("click", () => {
    document.getElementById("savedModal").style.display = "none";
  });
  document.getElementById("savedModal").addEventListener("click", (e) => {
    if (e.target.id === "savedModal") e.target.style.display = "none";
  });
  document.querySelectorAll("[data-saved-tab]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-saved-tab]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      savedTab = btn.dataset.savedTab;
      renderSavedModal();
    });
  });

  /* ---------- 4. FLASHCARDS ENGINE ---------- */
  let fcFilter = "all";
  let fcIdx = 0;
  let fcFlipped = false;
  let fcDone = false;
  let fcMastered = safeLoad(FC_KEY, []);
  if (!Array.isArray(fcMastered)) fcMastered = [];

  function getFcDeck() {
    if (fcFilter === "all") return FLASHCARDS;
    if (fcFilter === "saved") return FLASHCARDS.filter(c => isBookmarked("flashcards", c.id));
    return FLASHCARDS.filter(c => c.ch === Number(fcFilter));
  }

  function renderFlashcards() {
    const container = document.getElementById("flashcardsContainer");
    if (!container) return;
    document.getElementById("fcMasteredCount").textContent = fcMastered.length;
    document.getElementById("fcTotalCount").textContent = FLASHCARDS.length;

    const deck = getFcDeck();
    if (!deck.length) {
      container.innerHTML = `<div class="coding-card" style="text-align:center;color:var(--muted);font-weight:700;">لا توجد بطاقات في هذا القسم حالياً.</div>`;
      return;
    }

    if (fcDone) {
      container.innerHTML = `
        <div class="coding-card" style="text-align:center;max-width:560px;margin:0 auto;">
          <h3 style="margin:0 0 8px;">أحسنت! أنهيت مراجعة جميع البطاقات (${deck.length}) ✓</h3>
          <p style="color:var(--ink2);margin:0 0 16px;">يمكنك إعادة المراجعة من البداية أو اختيار فصل آخر.</p>
          <button type="button" class="start-exam-btn" id="fcRestartBtn">إعادة المراجعة من البداية</button>
        </div>
      `;
      document.getElementById("fcRestartBtn").addEventListener("click", () => {
        fcIdx = 0; fcFlipped = false; fcDone = false; renderFlashcards();
      });
      return;
    }

    const safeIdx = Math.min(fcIdx, deck.length - 1);
    const card = deck[safeIdx];
    const starred = isBookmarked("flashcards", card.id);

    container.innerHTML = `
      <div class="fc-shell">
        <div class="fc-nav-row">
          <button type="button" class="nav-btn" id="fcPrevBtn" ${safeIdx === 0 ? "disabled" : ""}>→ السابق</button>
          <span class="score-pill" dir="ltr">${safeIdx + 1} / ${deck.length} · Ch ${card.ch}</span>
          <button type="button" class="nav-btn" id="fcNextBtn">التالي ←</button>
        </div>

        <div class="fc-scene" id="fcScene">
          <div class="fc-card ${fcFlipped ? "flipped" : ""}">
            <div class="fc-face">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span class="chapter-tag ch-${card.ch}">Chapter ${card.ch}</span>
                <button type="button" class="star-btn ${starred ? "starred" : ""}" data-bm-type="flashcards" data-bm-id="${card.id}">${starred ? "★" : "☆"}</button>
              </div>
              <div style="text-align:center;padding:24px 10px;">
                <h3 style="margin:0;font-size:1.25rem;line-height:1.65;">${escapeHtml(card.front)}</h3>
              </div>
              <div style="text-align:center;color:var(--ch5);font-weight:800;font-size:0.88rem;">اضغط على البطاقة لعرض الإجابة ↻</div>
            </div>

            <div class="fc-face fc-face-back">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span class="chapter-tag ch-6">الإجابة النموذجية</span>
                <button type="button" class="star-btn ${starred ? "starred" : ""}" data-bm-type="flashcards" data-bm-id="${card.id}">${starred ? "★" : "☆"}</button>
              </div>
              <div style="padding:18px 8px;font-size:1.05rem;font-weight:700;line-height:1.75;color:var(--ink);">
                ${escapeHtml(card.back)}
              </div>
              <div style="text-align:center;color:var(--muted);font-size:0.82rem;">قيّم مستواك بالأسفل للانتقال للبطاقة التالية</div>
            </div>
          </div>
        </div>

        <div class="fc-rate-grid" id="fcRateGrid" style="display:${fcFlipped ? "grid" : "none"};">
          <button type="button" class="nav-btn" id="fcReviewBtn" style="border-color:var(--amber);color:var(--amber);">تحتاج مراجعة</button>
          <button type="button" class="start-exam-btn" id="fcKnowBtn">أعرفها جيداً ✓</button>
        </div>
        <div id="fcFlipWrap" style="text-align:center;display:${fcFlipped ? "none" : "block"};">
          <button type="button" class="start-exam-btn" id="fcFlipBtn">اقلب البطاقة ↻</button>
        </div>
      </div>
    `;

    function toggleWfFlip(nextVal) {
      fcFlipped = typeof nextVal === "boolean" ? nextVal : !fcFlipped;
      const cardEl = container.querySelector(".fc-card");
      const rateGrid = document.getElementById("fcRateGrid");
      const flipWrap = document.getElementById("fcFlipWrap");
      if (cardEl) cardEl.classList.toggle("flipped", fcFlipped);
      if (rateGrid) rateGrid.style.display = fcFlipped ? "grid" : "none";
      if (flipWrap) flipWrap.style.display = fcFlipped ? "none" : "block";
    }

    document.getElementById("fcScene").addEventListener("click", (e) => {
      if (e.target.closest("[data-bm-type]")) return;
      toggleWfFlip();
    });
    const flipBtn = document.getElementById("fcFlipBtn");
    if (flipBtn) flipBtn.addEventListener("click", () => toggleWfFlip(true));

    document.getElementById("fcPrevBtn").addEventListener("click", () => {
      if (fcIdx > 0) { fcIdx--; fcFlipped = false; renderFlashcards(); }
    });
    document.getElementById("fcNextBtn").addEventListener("click", () => {
      fcFlipped = false;
      if (safeIdx + 1 >= deck.length) fcDone = true; else fcIdx++;
      renderFlashcards();
    });
    const knowBtn = document.getElementById("fcKnowBtn");
    if (knowBtn) {
      knowBtn.addEventListener("click", () => {
        if (!fcMastered.includes(card.id)) {
          fcMastered.push(card.id);
          safeSave(FC_KEY, fcMastered);
        }
        fcFlipped = false;
        if (safeIdx + 1 >= deck.length) fcDone = true; else fcIdx++;
        renderFlashcards();
      });
    }
    const revBtn = document.getElementById("fcReviewBtn");
    if (revBtn) {
      revBtn.addEventListener("click", () => {
        fcMastered = fcMastered.filter(x => x !== card.id);
        safeSave(FC_KEY, fcMastered);
        fcFlipped = false;
        if (safeIdx + 1 >= deck.length) fcDone = true; else fcIdx++;
        renderFlashcards();
      });
    }
  }

  document.querySelectorAll("[data-fc-ch]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-fc-ch]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      fcFilter = btn.dataset.fcCh;
      fcIdx = 0; fcFlipped = false; fcDone = false;
      renderFlashcards();
    });
  });

  /* ---------- 5. PRACTICAL C# CODING CHALLENGES (Smart Flexible Validator) ---------- */
  function normCSharp(code) {
    return code
      .replace(/\/\/[^\n]*/g, "")
      .replace(/\s+/g, " ")
      .replace(/\bthis\s*\.\s*/g, "")
      .trim();
  }

  const CODING_CHALLENGES = [
    {
      id: "cs-1",
      ch: 5,
      title: "تغيير نص ولون خلفية Label",
      prompt: "اكتب كود C# يغيّر نص الأداة lblTitle إلى \"Welcome\" ويغيّر لون خلفيتها (BackColor) إلى اللون الأزرق (Color.Blue).",
      placeholder: 'lblTitle.Text = "Welcome";\nlblTitle.BackColor = Color.Blue;',
      hint: "استخدم الخاصيتين lblTitle.Text و lblTitle.BackColor = Color.Blue; ولا تنسَ الفاصلة المنقوطة ;",
      solution: 'lblTitle.Text = "Welcome";\nlblTitle.BackColor = Color.Blue;',
      validate(raw) {
        const s = normCSharp(raw);
        if (!s) return { ok: false, msg: "اكتب الكود أولاً قبل التحقق." };
        if (!/;\s*$/.test(s)) return { ok: false, msg: "تأكد من إنهاء كل جملة C# بفاصلة منقوطة (;)." };
        if (!/lblTitle\s*\.\s*Text\s*=\s*"Welcome"\s*;/i.test(s)) {
          return { ok: false, msg: 'تأكد من كتابة lblTitle.Text = "Welcome"; بشكل صحيح.' };
        }
        if (!/lblTitle\s*\.\s*BackColor\s*=\s*Color\s*\.\s*Blue\s*;/i.test(s)) {
          return { ok: false, msg: "تأكد من ضبط خاصية BackColor باستخدام Color.Blue;" };
        }
        return { ok: true, msg: "ممتاز! الكود صحيح 100% — تم تعديل Text و BackColor بنجاح." };
      }
    },
    {
      id: "cs-2",
      ch: 5,
      title: "جمع رقمين من TextBox وعرض النتيجة في Label",
      prompt: "اقرأ رقمين من txtNum1 و txtNum2 (باستخدام int.Parse أو Convert.ToInt32 أو double.Parse)، واجمعهما ثم اعرض الناتج في lblResult.Text.",
      placeholder: "اقرأ txtNum1 و txtNum2 ثم اجمعهما واعرض الناتج في lblResult.Text ...",
      hint: "حوّل النص لرقم بـ int.Parse(txtNum1.Text) أو Convert.ToInt32(txtNum1.Text)، ثم حوّل الناتج لنص بـ .ToString() أو Convert.ToString(...).",
      solution: "int a = Convert.ToInt32(txtNum1.Text);\nint b = Convert.ToInt32(txtNum2.Text);\nlblResult.Text = (a + b).ToString();",
      validate(raw) {
        const s = normCSharp(raw);
        if (!s) return { ok: false, msg: "اكتب الكود أولاً." };
        if (!/txtNum1\s*\.\s*Text/i.test(s) || !/txtNum2\s*\.\s*Text/i.test(s)) {
          return { ok: false, msg: "تأكد من قراءة الخاصية .Text من كل من txtNum1 و txtNum2." };
        }
        if (!/(int\.Parse|double\.Parse|float\.Parse|decimal\.Parse|Convert\.ToInt32|Convert\.ToDouble)/i.test(s)) {
          return { ok: false, msg: "يجب تحويل النص إلى رقم باستخدام int.Parse أو Convert.ToInt32 (أو double.Parse) حتى لا يتم دمج النصوص بدلاً من جمعها." };
        }
        if (!/\+/.test(s)) return { ok: false, msg: "تأكد من وجود عملية الجمع (+)." };
        if (!/lblResult\s*\.\s*Text\s*=/i.test(s)) {
          return { ok: false, msg: "تأكد من عرض النتيجة داخل lblResult.Text = ..." };
        }
        if (!/(\.ToString\s*\(\s*\)|Convert\.ToString|\$\"|""\s*\+|\+\s*"")/i.test(s)) {
          return { ok: false, msg: "لا تنسَ تحويل الناتج الرقمي إلى نص باستخدام .ToString() قبل وضعه في lblResult.Text." };
        }
        return { ok: true, msg: "إجابة رائعة! تم التحويل والجمع والعرض في lblResult.Text بطريقة صحيحة." };
      }
    },
    {
      id: "cs-3",
      ch: 5,
      title: "تحويل TextBox إلى حقل كلمة مرور",
      prompt: "اكتب سطر C# لجعل الأداة txtPassword تخفي الحروف تلقائياً ككلمة مرور.",
      starter: "",
      hint: "يمكنك استخدام UseSystemPasswordChar = true; أو PasswordChar = '*';",
      solution: "txtPassword.UseSystemPasswordChar = true;",
      validate(raw) {
        const s = normCSharp(raw);
        if (!s) return { ok: false, msg: "اكتب الكود أولاً." };
        if (!/;\s*$/.test(s)) return { ok: false, msg: "لا تنسَ الفاصلة المنقوطة (;) في نهاية السطر." };
        if (/txtPassword\s*\.\s*UseSystemPasswordChar\s*=\s*true\s*;/i.test(s) || /txtPassword\s*\.\s*PasswordChar\s*=\s*'.'\s*;/i.test(s)) {
          return { ok: true, msg: "صحيح! كلا الطريقتين (UseSystemPasswordChar أو PasswordChar) صالحتان تماماً." };
        }
        return { ok: false, msg: "استخدم txtPassword.UseSystemPasswordChar = true; أو txtPassword.PasswordChar = '*';" };
      }
    },
    {
      id: "cs-4",
      ch: 6,
      title: "الانتقال من Form1 إلى Form2 بأمان",
      prompt: "اكتب كود C# لإنشاء نسخة من Form2 وإظهارها ثم إخفاء الفورم الحالية دون إغلاق البرنامج.",
      starter: "",
      hint: "أنشئ كائناً من Form2 بأي اسم متغير (مثل Form2 f = new Form2();) ثم استدعِ Show() ثم Hide().",
      solution: "Form2 f = new Form2();\nf.Show();\nthis.Hide();",
      validate(raw) {
        const s = normCSharp(raw);
        if (!s) return { ok: false, msg: "اكتب الكود أولاً." };
        if (/\bClose\s*\(\s*\)/.test(s)) {
          return { ok: false, msg: "تنبيه فخ امتحاني! استخدم Hide() وليس Close() لأن Close() على الفورم الرئيسية يغلق البرنامج بالكامل." };
        }
        const m = s.match(/(?:Form2|var)\s+([A-Za-z_]\w*)\s*=\s*new\s+Form2\s*\(\s*\)\s*;/);
        if (!m) {
          return { ok: false, msg: "تأكد من إنشاء نسخة من Form2 مثل: Form2 f = new Form2();" };
        }
        const v = m[1];
        const showRe = new RegExp(`\\b${v}\\s*\\.\\s*Show(Dialog)?\\s*\\(\\s*\\)\\s*;`);
        if (!showRe.test(s)) {
          return { ok: false, msg: `تأكد من استدعاء ${v}.Show(); لإظهار الفورم الجديدة.` };
        }
        if (!/\bHide\s*\(\s*\)\s*;/.test(s)) {
          return { ok: false, msg: "تأكد من إخفاء الفورم الحالية باستخدام Hide(); أو this.Hide();" };
        }
        return { ok: true, msg: "ممتاز! أنشأت Form2 وأظهرتها وأخفيت الفورم الحالية بأمان." };
      }
    },
    {
      id: "cs-5",
      ch: 6,
      title: "التحقق من CheckBox وعرض MessageBox",
      prompt: "اكتب جملة if تتحقق إذا كان chkAgree محدداً (Checked)، وإذا كان محدداً تعرض رسالة \"Approved\" باستخدام MessageBox.Show.",
      starter: "",
      hint: "تحقق من chkAgree.Checked (سواء مباشرة أو == true) ثم استدعِ MessageBox.Show(\"Approved\");",
      solution: 'if (chkAgree.Checked)\n{\n    MessageBox.Show("Approved");\n}',
      validate(raw) {
        const s = normCSharp(raw);
        if (!s) return { ok: false, msg: "اكتب الكود أولاً." };
        if (!/if\s*\(\s*chkAgree\s*\.\s*Checked(\s*==\s*true)?\s*\)/i.test(s)) {
          return { ok: false, msg: "تأكد من كتابة شرط if (chkAgree.Checked) أو if (chkAgree.Checked == true)." };
        }
        if (!/MessageBox\s*\.\s*Show\s*\(\s*"Approved"\s*\)\s*;/i.test(s)) {
          return { ok: false, msg: 'تأكد من استدعاء MessageBox.Show("Approved"); بفاصلة منقوطة.' };
        }
        return { ok: true, msg: "صحيح 100%! تم التحقق من CheckBox وعرض MessageBox بنجاح." };
      }
    },
    {
      id: "cs-6",
      ch: 6,
      title: "تشغيل Timer كل ثانية واحدة",
      prompt: "اكتب كود C# لضبط المؤقت timer1 بحيث يعمل كل ثانية واحدة (1000ms) ثم شغّله.",
      starter: "",
      hint: "اضبط timer1.Interval = 1000; ثم timer1.Start(); أو timer1.Enabled = true;",
      solution: "timer1.Interval = 1000;\ntimer1.Start();",
      validate(raw) {
        const s = normCSharp(raw);
        if (!s) return { ok: false, msg: "اكتب الكود أولاً." };
        if (!/timer1\s*\.\s*Interval\s*=\s*1000\s*;/i.test(s)) {
          return { ok: false, msg: "تأكد من ضبط timer1.Interval = 1000; (الثانية الواحدة = 1000 ملي ثانية)." };
        }
        if (!/(timer1\s*\.\s*Start\s*\(\s*\)\s*;|timer1\s*\.\s*Enabled\s*=\s*true\s*;)/i.test(s)) {
          return { ok: false, msg: "تأكد من تشغيل المؤقت باستخدام timer1.Start(); أو timer1.Enabled = true;" };
        }
        return { ok: true, msg: "ممتاز! Interval = 1000 وتشغيل المؤقت صحيحان تماماً." };
      }
    },
    {
      id: "cs-7",
      ch: 7,
      title: "إضافة عنصر إلى ComboBox ومسح TextBox",
      prompt: "اكتب كود C# يضيف النص المكتوب في txtItem إلى القائمة cmbItems ثم يمسح محتوى txtItem.",
      starter: "",
      hint: "استخدم cmbItems.Items.Add(txtItem.Text); ثم txtItem.Clear(); أو txtItem.Text = \"\";",
      solution: "cmbItems.Items.Add(txtItem.Text);\ntxtItem.Clear();",
      validate(raw) {
        const s = normCSharp(raw);
        if (!s) return { ok: false, msg: "اكتب الكود أولاً." };
        if (!/cmbItems\s*\.\s*Items\s*\.\s*Add\s*\(\s*txtItem\s*\.\s*Text\s*\)\s*;/i.test(s)) {
          return { ok: false, msg: "تأكد من إضافة النص عبر cmbItems.Items.Add(txtItem.Text);" };
        }
        if (!/(txtItem\s*\.\s*Clear\s*\(\s*\)\s*;|txtItem\s*\.\s*Text\s*=\s*(""|string\.Empty)\s*;)/i.test(s)) {
          return { ok: false, msg: 'تأكد من مسح txtItem باستخدام txtItem.Clear(); أو txtItem.Text = "";' };
        }
        return { ok: true, msg: "رائع! الإضافة والمسح مكتوبان بشكل سليم." };
      }
    },
    {
      id: "cs-8",
      ch: 7,
      title: "حذف العنصر المحدد من ComboBox",
      prompt: "اكتب سطر C# لحذف العنصر المحدد حالياً من cmbItems (سواء باستخدام RemoveAt مع SelectedIndex أو Remove مع SelectedItem).",
      starter: "",
      hint: "cmbItems.Items.RemoveAt(cmbItems.SelectedIndex); أو cmbItems.Items.Remove(cmbItems.SelectedItem);",
      solution: "cmbItems.Items.RemoveAt(cmbItems.SelectedIndex);",
      validate(raw) {
        const s = normCSharp(raw);
        if (!s) return { ok: false, msg: "اكتب الكود أولاً." };
        const okAt = /cmbItems\s*\.\s*Items\s*\.\s*RemoveAt\s*\(\s*cmbItems\s*\.\s*SelectedIndex\s*\)\s*;/i.test(s);
        const okItem = /cmbItems\s*\.\s*Items\s*\.\s*Remove\s*\(\s*cmbItems\s*\.\s*(SelectedItem|Text)\s*\)\s*;/i.test(s);
        if (okAt || okItem) {
          return { ok: true, msg: "صحيح 100%! تم حذف العنصر المحدد من القائمة بنجاح." };
        }
        return { ok: false, msg: "استخدم cmbItems.Items.RemoveAt(cmbItems.SelectedIndex); أو cmbItems.Items.Remove(cmbItems.SelectedItem);" };
      }
    },
    {
      id: "cs-9",
      ch: 7,
      title: "تحريك ProgressBar خطوة واحدة",
      prompt: "اكتب كود C# لتحريك شريط التقدم progressBar1 بمقدار خطوة واحدة للأمام.",
      starter: "",
      hint: "استخدم الدالة الجاهزة progressBar1.PerformStep(); أو زد Value بمقدار Step.",
      solution: "progressBar1.PerformStep();",
      validate(raw) {
        const s = normCSharp(raw);
        if (!s) return { ok: false, msg: "اكتب الكود أولاً." };
        const okStep = /progressBar1\s*\.\s*PerformStep\s*\(\s*\)\s*;/i.test(s);
        const okVal = /progressBar1\s*\.\s*Value\s*(\+=\s*(progressBar1\s*\.\s*Step|\d+)|\+\+|=\s*progressBar1\s*\.\s*Value\s*\+\s*(progressBar1\s*\.\s*Step|\d+))\s*;/i.test(s);
        if (okStep || okVal) {
          return { ok: true, msg: "ممتاز! تحريك الـ ProgressBar صحيح." };
        }
        return { ok: false, msg: "استخدم progressBar1.PerformStep(); أو progressBar1.Value += progressBar1.Step;" };
      }
    },
    {
      id: "cs-10",
      ch: 8,
      title: "فتح OpenFileDialog وعرض مسار الملف",
      prompt: "اكتب جملة if تفتح openFileDialog1 وتتحقق أن المستخدم ضغط OK (DialogResult.OK)، ثم تعرض مسار الملف المختار (FileName) في lblPath.Text.",
      starter: "",
      hint: "if (openFileDialog1.ShowDialog() == DialogResult.OK) { lblPath.Text = openFileDialog1.FileName; }",
      solution: "if (openFileDialog1.ShowDialog() == DialogResult.OK)\n{\n    lblPath.Text = openFileDialog1.FileName;\n}",
      validate(raw) {
        const s = normCSharp(raw);
        if (!s) return { ok: false, msg: "اكتب الكود أولاً." };
        if (!/openFileDialog1\s*\.\s*ShowDialog\s*\(\s*\)\s*==\s*DialogResult\s*\.\s*OK/i.test(s)) {
          return { ok: false, msg: "تأكد من التحقق من openFileDialog1.ShowDialog() == DialogResult.OK داخل جملة if." };
        }
        if (!/lblPath\s*\.\s*Text\s*=\s*openFileDialog1\s*\.\s*FileName\s*;/i.test(s)) {
          return { ok: false, msg: "تأكد من عرض المسار عبر lblPath.Text = openFileDialog1.FileName;" };
        }
        return { ok: true, msg: "إجابة نموذجية! تم فتح مربع الحوار والتحقق من OK وعرض FileName." };
      }
    }
  ];

  let codeFilter = "all";
  let solvedCodes = safeLoad(CODE_KEY, []);
  if (!Array.isArray(solvedCodes)) solvedCodes = [];
  const codeDrafts = {};
  const codeFeedback = {};
  const codeShowHint = {};
  const codeShowSol = {};

  function renderCodingChallenges() {
    const container = document.getElementById("codingContainer");
    if (!container) return;
    document.getElementById("codingSolvedCount").textContent = solvedCodes.length;
    document.getElementById("codingTotalCount").textContent = CODING_CHALLENGES.length;

    const list = codeFilter === "all"
      ? CODING_CHALLENGES
      : CODING_CHALLENGES.filter(c => c.ch === Number(codeFilter));

    container.innerHTML = list.map((ch, i) => {
      const solved = solvedCodes.includes(ch.id);
      const val = codeDrafts[ch.id] !== undefined ? codeDrafts[ch.id] : "";
      const ph = ch.placeholder || "Write your C# code here...";
      const fb = codeFeedback[ch.id];

      return `
        <article class="coding-card">
          <div class="coding-card-head">
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <span class="chapter-tag ch-${ch.ch}">Chapter ${ch.ch} · Task ${i + 1}</span>
              <h3 style="margin:0;font-size:1.08rem;">${escapeHtml(ch.title)}</h3>
            </div>
            ${solved ? `<span class="chapter-tag ch-6" style="background:var(--ch6-soft);color:var(--ch6);">✓ تم الحل</span>` : ""}
          </div>

          <p style="margin:0;font-size:0.94rem;color:var(--ink2);line-height:1.7;">${escapeHtml(ch.prompt)}</p>

          <textarea dir="ltr" class="coding-editor" id="code-ed-${ch.id}" spellcheck="false" placeholder="${escapeHtml(ph)}">${escapeHtml(val)}</textarea>

          <div class="coding-actions">
            <button type="button" class="start-exam-btn" data-run-cs="${ch.id}">تحقق من الكود ✓</button>
            <button type="button" class="nav-btn" data-hint-cs="${ch.id}">💡 تلميح</button>
            <button type="button" class="nav-btn" data-sol-cs="${ch.id}">👁️ إظهار الحل النموذجي</button>
          </div>

          ${fb ? `<div class="coding-feedback ${fb.ok ? "ok" : "err"}">${fb.ok ? "✓ " : "✕ "}${escapeHtml(fb.msg)}</div>` : ""}
          ${codeShowHint[ch.id] ? `<div class="coding-hint-box"><strong>💡 تلميح:</strong> ${escapeHtml(ch.hint)}</div>` : ""}
          ${codeShowSol[ch.id] ? `<div class="coding-sol-box">${escapeHtml(ch.solution)}</div>` : ""}
        </article>
      `;
    }).join("");

    list.forEach(ch => {
      const ed = document.getElementById(`code-ed-${ch.id}`);
      if (ed) {
        ed.addEventListener("input", () => { codeDrafts[ch.id] = ed.value; });
      }
    });

    container.querySelectorAll("[data-run-cs]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.runCs;
        const ch = CODING_CHALLENGES.find(x => x.id === id);
        const ed = document.getElementById(`code-ed-${id}`);
        codeDrafts[id] = ed.value;
        const res = ch.validate(ed.value);
        codeFeedback[id] = res;
        if (res.ok && !solvedCodes.includes(id)) {
          solvedCodes.push(id);
          safeSave(CODE_KEY, solvedCodes);
        }
        renderCodingChallenges();
      });
    });

    container.querySelectorAll("[data-hint-cs]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.hintCs;
        codeShowHint[id] = !codeShowHint[id];
        renderCodingChallenges();
      });
    });

    container.querySelectorAll("[data-sol-cs]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.solCs;
        codeShowSol[id] = !codeShowSol[id];
        renderCodingChallenges();
      });
    });
  }

  document.querySelectorAll("[data-code-ch]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-code-ch]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      codeFilter = btn.dataset.codeCh;
      renderCodingChallenges();
    });
  });

  // Initial render
  renderFlashcards();
  renderCodingChallenges();
  syncStarsUI();
})();
