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

  /* ---------- 2. FLASHCARDS DATA (27 Strict Course Cards, Ch 5–9) ---------- */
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
    { id: "fc-20", ch: 8, front: "ما الـ Namespace اللازم لاستخدام StreamReader و StreamWriter؟", back: "using System.IO; — وتُستخدم StreamWriter للكتابة في ملف و StreamReader لقراءة محتواه مع إغلاقها بـ Close()." },
    { id: "fc-21", ch: 9, front: "ما نوع خاصية Value في NumericUpDown وكيف نحفظها في عمود gpa من نوع float؟", back: "خاصية Value نوعها decimal، لذا نعمل لها Cast بـ (double)numericUpDown1.Value، ونضبط DecimalPlaces = 2 لعرض رقمين عشريين." },
    { id: "fc-22", ch: 9, front: "كيف نعرض التاريخ في DateTimePicker بصيغة dd/MM/yyyy؟", back: "نضبط خاصيتين معاً: Format = DateTimePickerFormat.Custom ثم CustomFormat = \"dd/MM/yyyy\" (حرف MM كابيتال للشهور)." },
    { id: "fc-23", ch: 9, front: "لماذا نكتب if (e.RowIndex != -1) داخل حدث dataGridView1_CellClick؟", back: "لأن الضغط على رأس العمود (Column Header) يعطي e.RowIndex = -1، والشرط يمنع حدوث Crash عند الوصول لـ Rows[e.RowIndex]." },
    { id: "fc-24", ch: 9, front: "ما الفرق بين mainen.tblStudents.Add(obj) و mainen.SaveChanges()؟", back: "Add(obj) يضيف الكائن في الذاكرة فقط بحالة Added، بينما SaveChanges() هي التي ترسل أمر SQL INSERT الفعلي لـ SQL Server وترجع عدد الصفوف المتأثرة." },
    { id: "fc-25", ch: 9, front: "لماذا لا نستدعي Add() عند تعديل طالب (Update) في Entity Framework؟", back: "لأن الكائن الذي نجلبه بـ mainen.tblStudents.Find(id) يكون متتبَّعاً (Tracked) تلقائياً من DbContext، فبمجرد تعديل خصائصه واستدعاء SaveChanges() يُرسل SQL UPDATE." },
    { id: "fc-26", ch: 9, front: "ماذا تعني علامة الاستفهام (?) في double? gpa و DateTime? date داخل كلاس tblStudent؟", back: "تعني Nullable<T> أي أن الخاصية تقبل قيمة null لتتوافق مع الأعمدة التي تسمح بـ NULL في SQL Server." },
    { id: "fc-27", ch: 9, front: "كيف نبحث عن طالب بالاسم (SQL LIKE '%...%') باستخدام Entity Framework؟", back: "عبر LINQ: mainen.tblStudents.Where(s => s.name.Contains(txtSearch.Text)).ToList() ثم نربط الناتج بـ dataGridView1.DataSource." }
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
      .replace(/\/\*[\s\S]*?\*\//g, "")
      .replace(/\/\/[^\n]*/g, "")
      .replace(/\s+/g, " ")
      .replace(/\s*;\s*/g, "; ")
      .replace(/\bthis\s*\.\s*/g, "")
      .trim();
  }

  const CODING_CHALLENGES = [
    {
      id: "cs-1",
      ch: 5,
      title: "تغيير نص ولون خلفية Label",
      prompt: "اكتب كود C# يغيّر نص الأداة lblTitle إلى \"Welcome\" ويغيّر لون خلفيتها (BackColor) إلى اللون الأزرق (Color.Blue).",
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
      hint: "حوّل النص لرقم بـ int.Parse(txtNum1.Text) (أو double.Parse / Convert.ToInt32)، ثم حوّل الناتج لنص بـ .ToString() أو Convert.ToString(...).",
      solution: "int a = int.Parse(txtNum1.Text);\nint b = int.Parse(txtNum2.Text);\nlblResult.Text = (a + b).ToString();",
      validate(raw) {
        const s = normCSharp(raw);
        if (!s) return { ok: false, msg: "اكتب الكود أولاً." };
        if (!/;\s*$/.test(s)) return { ok: false, msg: "تأكد من إنهاء جمل C# بفاصلة منقوطة (;)." };
        if (!/txtNum1\s*\.\s*Text/i.test(s) || !/txtNum2\s*\.\s*Text/i.test(s)) {
          return { ok: false, msg: "تأكد من قراءة الخاصية .Text من كل من txtNum1 و txtNum2." };
        }
        const hasParse = /\b(int|Int16|Int32|Int64|short|long|double|float|Single|decimal)\s*\.\s*(Try)?Parse\s*\(/i.test(s)
          || /\bConvert\s*\.\s*To(Int16|Int32|Int64|Double|Single|Decimal)\s*\(/i.test(s);
        if (!hasParse) {
          return { ok: false, msg: "يجب تحويل النص إلى رقم باستخدام int.Parse أو Convert.ToInt32 (أو double.Parse / float.Parse) حتى لا يتم دمج النصوص بدلاً من جمعها." };
        }
        if (!/\+/.test(s)) return { ok: false, msg: "تأكد من وجود عملية الجمع (+)." };
        if (!/lblResult\s*\.\s*Text\s*=/i.test(s)) {
          return { ok: false, msg: "تأكد من عرض النتيجة داخل lblResult.Text = ..." };
        }
        const hasToStr = /\.\s*ToString\s*\([^)]*\)/i.test(s)
          || /\bConvert\s*\.\s*ToString\s*\(/i.test(s)
          || /\$\"/.test(s)
          || /""\s*\+|\+\s*""/.test(s);
        if (!hasToStr) {
          return { ok: false, msg: "لا تنسَ تحويل الناتج الرقمي إلى نص باستخدام .ToString() أو Convert.ToString(...) قبل وضعه في lblResult.Text." };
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
        if (!/MessageBox\s*\.\s*Show\s*\(\s*"Approved"(?:\s*,[^)]*)?\s*\)\s*;/i.test(s)) {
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
    },
    {
      id: "cs-11",
      ch: 9,
      title: "عرض جميع الطلاب في DataGridView (Read)",
      prompt: "باستخدام كائن DbContext المسمى mainen وجدول tblStudents، اكتب كود C# لجلب كل الطلاب عبر ToList() وعرضهم داخل dataGridView1.DataSource.",
      starter: "",
      hint: "يمكنك كتابتها في سطرين (var list = mainen.tblStudents.ToList(); dataGridView1.DataSource = list;) أو في سطر واحد مباشرة.",
      solution: "var list = mainen.tblStudents.ToList();\ndataGridView1.DataSource = list;",
      validate(raw) {
        const s = normCSharp(raw);
        if (!s) return { ok: false, msg: "اكتب الكود أولاً." };
        if (!/;\s*$/.test(s)) return { ok: false, msg: "لا تنسَ الفاصلة المنقوطة (;) في نهاية كل سطر." };
        if (!/mainen\s*\.\s*tblStudents\s*\.\s*ToList\s*\(\s*\)/i.test(s)) {
          return { ok: false, msg: "تأكد من استخدام mainen.tblStudents.ToList() لجلب الصفوف من الجدول." };
        }
        if (!/dataGridView1\s*\.\s*DataSource\s*=/i.test(s)) {
          return { ok: false, msg: "تأكد من ربط القائمة بخاصية dataGridView1.DataSource = ..." };
        }
        return { ok: true, msg: "ممتاز! تم تنفيذ SELECT * عبر ToList() وعرض الطلاب في DataGridView." };
      }
    },
    {
      id: "cs-12",
      ch: 9,
      title: "إضافة طالب جديد وحفظه في قاعدة البيانات (Create)",
      prompt: "أنشئ كائناً جديداً من tblStudent، اضبط خاصية name بقيمة textBox1.Text، أضفه إلى mainen.tblStudents باستخدام Add(...)، ثم احفظ التغييرات باستدعاء mainen.SaveChanges().",
      starter: "",
      hint: "أنشئ كائناً (tblStudent obj = new tblStudent();)، ثم obj.name = textBox1.Text; ثم mainen.tblStudents.Add(obj); ثم mainen.SaveChanges();",
      solution: "tblStudent obj = new tblStudent();\nobj.name = textBox1.Text;\nmainen.tblStudents.Add(obj);\nmainen.SaveChanges();",
      validate(raw) {
        const s = normCSharp(raw);
        if (!s) return { ok: false, msg: "اكتب الكود أولاً." };
        if (!/;\s*$/.test(s)) return { ok: false, msg: "تأكد من إنهاء جمل C# بفاصلة منقوطة (;)." };
        const m = s.match(/(?:tblStudent|var)\s+([A-Za-z_]\w*)\s*=\s*new\s+tblStudent\s*\(\s*\)/i);
        if (!m) return { ok: false, msg: "تأكد من إنشاء كائن جديد من tblStudent مثل: tblStudent obj = new tblStudent();" };
        const v = m[1];
        const nameRe = new RegExp(`\\b${v}\\s*\\.\\s*name\\s*=\\s*textBox1\\s*\\.\\s*Text`, "i");
        if (!nameRe.test(s)) return { ok: false, msg: `تأكد من تعيين ${v}.name = textBox1.Text;` };
        const addRe = new RegExp(`mainen\\s*\\.\\s*tblStudents\\s*\\.\\s*Add\\s*\\(\\s*${v}\\s*\\)`, "i");
        if (!addRe.test(s)) return { ok: false, msg: `تأكد من استدعاء mainen.tblStudents.Add(${v});` };
        if (!/mainen\s*\.\s*SaveChanges\s*\(\s*\)/i.test(s)) {
          return { ok: false, msg: "لا تنسَ mainen.SaveChanges(); لإرسال أمر INSERT فعلياً إلى SQL Server!" };
        }
        return { ok: true, msg: "رائع! تم إنشاء الكائن وإضافته وحفظه بنجاح عبر SaveChanges()." };
      }
    },
    {
      id: "cs-13",
      ch: 9,
      title: "تعديل اسم طالب موجود عبر Find و SaveChanges (Update)",
      prompt: "اقرأ رقم الطالب من txtId.Text وحوّله إلى int (باستخدام int.Parse)، ابحث عنه بـ mainen.tblStudents.Find(id)، عدّل خاصية name بقيمة textBox1.Text، ثم استدعِ mainen.SaveChanges().",
      starter: "",
      hint: "int id = int.Parse(txtId.Text); ثم var obj = mainen.tblStudents.Find(id); ثم obj.name = textBox1.Text; ثم mainen.SaveChanges(); (بدون Add!).",
      solution: "int id = int.Parse(txtId.Text);\nvar obj = mainen.tblStudents.Find(id);\nobj.name = textBox1.Text;\nmainen.SaveChanges();",
      validate(raw) {
        const s = normCSharp(raw);
        if (!s) return { ok: false, msg: "اكتب الكود أولاً." };
        if (!/;\s*$/.test(s)) return { ok: false, msg: "تأكد من إنهاء كل جملة بفاصلة منقوطة (;)." };
        if (/mainen\s*\.\s*tblStudents\s*\.\s*Add\s*\(/i.test(s)) {
          return { ok: false, msg: "تنبيه! في عملية Update لا نستدعي Add() لأن الكائن موجود ومتتبّع تلقائياً بعد Find(id)." };
        }
        const hasParse = /(int|Int32)\s*\.\s*Parse\s*\(\s*txtId\s*\.\s*Text\s*\)|Convert\s*\.\s*ToInt32\s*\(\s*txtId\s*\.\s*Text\s*\)/i.test(s);
        if (!hasParse) return { ok: false, msg: "تأكد من تحويل txtId.Text إلى رقم صحيح باستخدام int.Parse(txtId.Text) (أو Convert.ToInt32)." };
        if (!/mainen\s*\.\s*tblStudents\s*\.\s*Find\s*\(/i.test(s)) {
          return { ok: false, msg: "تأكد من البحث عن الطالب باستخدام mainen.tblStudents.Find(id)." };
        }
        if (!/\.\s*name\s*=\s*textBox1\s*\.\s*Text/i.test(s)) {
          return { ok: false, msg: "تأكد من تعديل خاصية الاسم مثل: obj.name = textBox1.Text;" };
        }
        if (!/mainen\s*\.\s*SaveChanges\s*\(\s*\)/i.test(s)) {
          return { ok: false, msg: "لا تنسَ mainen.SaveChanges(); لتنفيذ أمر SQL UPDATE." };
        }
        return { ok: true, msg: "إجابة نموذجية! Find + تعديل الخاصية + SaveChanges بدون Add()." };
      }
    },
    {
      id: "cs-14",
      ch: 9,
      title: "حذف طالب من قاعدة البيانات عبر Find و Remove (Delete)",
      prompt: "اقرأ رقم الطالب من txtId.Text باستخدام int.Parse، ابحث عنه عبر mainen.tblStudents.Find(id)، احذفه باستخدام mainen.tblStudents.Remove(...)، ثم استدعِ mainen.SaveChanges().",
      starter: "",
      hint: "int id = int.Parse(txtId.Text); ثم var obj = mainen.tblStudents.Find(id); ثم mainen.tblStudents.Remove(obj); ثم mainen.SaveChanges();",
      solution: "int id = int.Parse(txtId.Text);\nvar obj = mainen.tblStudents.Find(id);\nmainen.tblStudents.Remove(obj);\nmainen.SaveChanges();",
      validate(raw) {
        const s = normCSharp(raw);
        if (!s) return { ok: false, msg: "اكتب الكود أولاً." };
        if (!/;\s*$/.test(s)) return { ok: false, msg: "تأكد من إنهاء كل جملة بفاصلة منقوطة (;)." };
        const hasParse = /(int|Int32)\s*\.\s*Parse\s*\(\s*txtId\s*\.\s*Text\s*\)|Convert\s*\.\s*ToInt32\s*\(\s*txtId\s*\.\s*Text\s*\)/i.test(s);
        if (!hasParse) return { ok: false, msg: "تأكد من تحويل txtId.Text إلى int باستخدام int.Parse(txtId.Text) (أو Convert.ToInt32)." };
        if (!/mainen\s*\.\s*tblStudents\s*\.\s*Find\s*\(/i.test(s)) {
          return { ok: false, msg: "تأكد من جلب الطالب أولاً عبر mainen.tblStudents.Find(id)." };
        }
        if (!/mainen\s*\.\s*tblStudents\s*\.\s*Remove\s*\(/i.test(s)) {
          return { ok: false, msg: "تأكد من استدعاء mainen.tblStudents.Remove(obj);" };
        }
        if (!/mainen\s*\.\s*SaveChanges\s*\(\s*\)/i.test(s)) {
          return { ok: false, msg: "لا تنسَ mainen.SaveChanges(); لتنفيذ أمر SQL DELETE." };
        }
        return { ok: true, msg: "ممتاز! تم إيجاد الطالب وحذفه بـ Remove و SaveChanges بنجاح." };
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

  function defaultPreviewState(id) {
    switch (id) {
      case "cs-1": return { text: "Label1", bg: "#FFFFFF", fg: "#000000" };
      case "cs-2": return { n1: "12", n2: "8", res: "0" };
      case "cs-3": return { val: "Secret123", masked: false, maskChar: "•" };
      case "cs-4": return { formName: "Form1", hidden: false };
      case "cs-5": return { checked: true, msgBox: null };
      case "cs-6": return { interval: 0, running: false, ticks: 0 };
      case "cs-7": return { items: ["C#", "SQL"], input: "WinForms" };
      case "cs-8": return { items: ["Red", "Green", "Blue"], selectedIdx: 1 };
      case "cs-9": return { value: 20, max: 100, step: 20 };
      case "cs-10": return { path: "(No file selected)" };
      case "cs-11": return { loaded: false, rows: [] };
      case "cs-12": return {
        newName: "Youssef Tarek",
        rows: [
          { id: 1, name: "Ahmed Ali", gpa: "3.65" },
          { id: 2, name: "Sara Hassan", gpa: "3.88" }
        ]
      };
      case "cs-13": return {
        targetId: "2",
        newName: "Sara Mahmoud",
        rows: [
          { id: 1, name: "Ahmed Ali", gpa: "3.65" },
          { id: 2, name: "Sara Hassan", gpa: "3.88" }
        ],
        status: "Ready to Update id = 2"
      };
      case "cs-14": return {
        targetId: "1",
        rows: [
          { id: 1, name: "Ahmed Ali", gpa: "3.65" },
          { id: 2, name: "Sara Hassan", gpa: "3.88" }
        ],
        status: "Ready to Delete id = 1"
      };
      default: return {};
    }
  }

  const codePreviewState = {};
  const codeTimerHandles = {};

  function getPreviewState(id) {
    if (!codePreviewState[id]) codePreviewState[id] = defaultPreviewState(id);
    return codePreviewState[id];
  }

  const CS_COLOR_MAP = {
    blue: "#2563EB", darkblue: "#1E3A8A", lightblue: "#93C5FD",
    red: "#DC2626", green: "#16A34A", yellow: "#FACC15",
    black: "#000000", white: "#FFFFFF", gray: "#6B7280",
    orange: "#EA580C", purple: "#7C3AED", pink: "#EC4899"
  };

  function applyCodeToPreview(id, rawCode, validOk) {
    const s = normCSharp(rawCode);
    const st = getPreviewState(id);

    if (id === "cs-1") {
      const tm = rawCode.match(/lblTitle\s*\.\s*Text\s*=\s*"([^"]*)"/i);
      if (tm) st.text = tm[1];
      const cm = rawCode.match(/lblTitle\s*\.\s*BackColor\s*=\s*Color\s*\.\s*([A-Za-z]+)/i);
      if (cm) {
        const key = cm[1].toLowerCase();
        st.bg = CS_COLOR_MAP[key] || cm[1];
        st.fg = (key === "white" || key === "yellow" || key === "lightblue") ? "#000000" : "#FFFFFF";
      }
      return;
    }

    if (id === "cs-2" && validOk) {
      const a = parseFloat(st.n1) || 0;
      const b = parseFloat(st.n2) || 0;
      st.res = String(a + b);
      return;
    }

    if (id === "cs-3") {
      if (/txtPassword\s*\.\s*UseSystemPasswordChar\s*=\s*true/i.test(s)) {
        st.masked = true;
        st.maskChar = "•";
      } else {
        const pm = rawCode.match(/txtPassword\s*\.\s*PasswordChar\s*=\s*'(.)'/i);
        if (pm) {
          st.masked = true;
          st.maskChar = pm[1];
        }
      }
      return;
    }

    if (id === "cs-4" && validOk) {
      st.formName = "Form2";
      st.hidden = true;
      return;
    }

    if (id === "cs-5" && validOk) {
      st.msgBox = st.checked ? "Approved" : null;
      return;
    }

    if (id === "cs-6") {
      const im = rawCode.match(/timer1\s*\.\s*Interval\s*=\s*(\d+)/i);
      if (im) st.interval = Number(im[1]);
      if (validOk) {
        st.running = true;
        if (codeTimerHandles[id]) clearInterval(codeTimerHandles[id]);
        codeTimerHandles[id] = setInterval(() => {
          st.ticks += 1;
          const lbl = document.getElementById("cp-cs6-ticks");
          if (lbl) lbl.textContent = `timer1 Running (Interval=${st.interval}ms) · Ticks: ${st.ticks}`;
          if (st.ticks >= 10) {
            clearInterval(codeTimerHandles[id]);
            delete codeTimerHandles[id];
          }
        }, 1000);
      }
      return;
    }

    if (id === "cs-7" && validOk) {
      const val = (st.input || "").trim();
      if (val) st.items.push(val);
      st.input = "";
      return;
    }

    if (id === "cs-8" && validOk) {
      if (st.items.length > 0 && st.selectedIdx >= 0 && st.selectedIdx < st.items.length) {
        st.items.splice(st.selectedIdx, 1);
        st.selectedIdx = Math.max(0, Math.min(st.selectedIdx, st.items.length - 1));
      }
      return;
    }

    if (id === "cs-9" && validOk) {
      st.value = Math.min(st.max, st.value + st.step);
      return;
    }

    if (id === "cs-10" && validOk) {
      st.path = "C:\\Users\\Student\\Documents\\report.pdf";
      return;
    }

    if (id === "cs-11" && validOk) {
      st.loaded = true;
      st.rows = [
        { id: 1, name: "Ahmed Ali", gpa: "3.65" },
        { id: 2, name: "Sara Hassan", gpa: "3.88" },
        { id: 3, name: "Omar Adel", gpa: "3.25" }
      ];
      return;
    }

    if (id === "cs-12" && validOk) {
      const nextId = st.rows.length ? Math.max(...st.rows.map(r => r.id)) + 1 : 1;
      const nm = (st.newName || "").trim() || "New Student";
      st.rows.push({ id: nextId, name: nm, gpa: "3.50" });
      return;
    }

    if (id === "cs-13" && validOk) {
      const target = parseInt(st.targetId, 10);
      const row = st.rows.find(r => r.id === target);
      if (row) {
        row.name = (st.newName || "").trim() || row.name;
        st.status = `Updated id=${target} via SaveChanges() ✓`;
      } else {
        st.status = `Find(${target}) returned null`;
      }
      return;
    }

    if (id === "cs-14" && validOk) {
      const target = parseInt(st.targetId, 10);
      const before = st.rows.length;
      st.rows = st.rows.filter(r => r.id !== target);
      st.status = st.rows.length < before
        ? `Deleted id=${target} via Remove + SaveChanges ✓`
        : `Find(${target}) returned null`;
    }
  }

  function renderCodingWinFormPreview(id) {
    const st = getPreviewState(id);
    let formTitle = "Form1";
    let bodyHtml = "";
    let trayHtml = "";

    if (id === "cs-1") {
      bodyHtml = `
        <span class="wf-ctrl-tag">lblTitle</span>
        <div style="padding:7px 16px;min-width:150px;text-align:center;border:1px solid #999;background:${escapeHtml(st.bg)};color:${escapeHtml(st.fg)};font-weight:600;" dir="ltr">${escapeHtml(st.text)}</div>
      `;
    } else if (id === "cs-2") {
      formTitle = "Adder (Form1)";
      bodyHtml = `
        <div style="display:flex;gap:8px;align-items:center;direction:ltr;" lang="en">
          <div style="display:flex;flex-direction:column;gap:2px;align-items:center;">
            <span class="wf-ctrl-tag">txtNum1</span>
            <input type="text" inputmode="decimal" dir="ltr" lang="en" class="wf-ctrl-input" data-cp-input="cs-2-n1" value="${escapeHtml(st.n1)}" style="width:62px;" />
          </div>
          <span style="font-weight:700;margin-top:14px;">+</span>
          <div style="display:flex;flex-direction:column;gap:2px;align-items:center;">
            <span class="wf-ctrl-tag">txtNum2</span>
            <input type="text" inputmode="decimal" dir="ltr" lang="en" class="wf-ctrl-input" data-cp-input="cs-2-n2" value="${escapeHtml(st.n2)}" style="width:62px;" />
          </div>
          <span style="font-weight:700;margin-top:14px;">=</span>
          <div style="display:flex;flex-direction:column;gap:2px;align-items:center;">
            <span class="wf-ctrl-tag">lblResult</span>
            <div style="padding:3px 10px;min-width:48px;text-align:center;background:#FFF;border:1px solid #7A7A7A;font-weight:700;">${escapeHtml(st.res)}</div>
          </div>
        </div>
      `;
    } else if (id === "cs-3") {
      formTitle = "Login (Form1)";
      const displayVal = st.masked ? st.maskChar.repeat(st.val.length) : st.val;
      bodyHtml = `
        <span class="wf-ctrl-tag">txtPassword</span>
        <input type="text" dir="ltr" class="wf-ctrl-input" data-cp-input="cs-3-pw" value="${escapeHtml(displayVal)}" style="width:180px;" ${st.masked ? "readonly" : ""} />
        <div style="font-size:0.74rem;color:#475569;" dir="ltr">${st.masked ? "UseSystemPasswordChar / PasswordChar: Active" : "Plain text (unmasked)"}</div>
      `;
    } else if (id === "cs-4") {
      formTitle = st.formName;
      bodyHtml = `
        <div style="font-weight:700;font-size:0.9rem;color:${st.formName === "Form2" ? "#047857" : "#111827"};" dir="ltr">Active Window: ${escapeHtml(st.formName)}</div>
        <div style="font-size:0.74rem;color:#475569;" dir="ltr">${st.hidden ? "Form1.Hide() -> Form2.Show()" : "Form1 is currently visible"}</div>
      `;
    } else if (id === "cs-5") {
      bodyHtml = `
        <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;font-size:0.84rem;" dir="ltr">
          <input type="checkbox" data-cp-chk="cs-5" ${st.checked ? "checked" : ""} />
          <span>I agree to terms</span>
          <span class="wf-ctrl-tag">chkAgree</span>
        </label>
        ${st.msgBox ? `
          <div class="wf-msgbox-inline">
            <div class="wf-msgbox-head">MessageBox</div>
            <div class="wf-msgbox-body">
              <span>${escapeHtml(st.msgBox)}</span>
              <button type="button" class="wf-ctrl-btn" data-cp-dismiss="cs-5">OK</button>
            </div>
          </div>
        ` : `<div style="font-size:0.74rem;color:#475569;" dir="ltr">Checked = ${st.checked}</div>`}
      `;
    } else if (id === "cs-6") {
      bodyHtml = `
        <div id="cp-cs6-ticks" style="font-size:0.84rem;font-weight:700;color:${st.running ? "#047857" : "#334155"};" dir="ltr">
          ${st.running ? `timer1 Running (Interval=${st.interval}ms) · Ticks: ${st.ticks}` : "timer1 Stopped (Enabled = False)"}
        </div>
      `;
      trayHtml = `<div style="background:#E6E7EA;border-top:1px solid #C5C8CE;padding:4px 8px;font-size:0.72rem;color:#1F2937;direction:ltr;">⏱ timer1 (Interval: ${st.interval || 100}ms)</div>`;
    } else if (id === "cs-7") {
      bodyHtml = `
        <div style="display:flex;flex-direction:column;gap:6px;width:90%;direction:ltr;">
          <div style="display:flex;align-items:center;gap:6px;">
            <span class="wf-ctrl-tag">txtItem</span>
            <input type="text" dir="ltr" class="wf-ctrl-input" data-cp-input="cs-7-in" value="${escapeHtml(st.input)}" style="flex:1;" />
          </div>
          <div style="display:flex;align-items:center;gap:6px;">
            <span class="wf-ctrl-tag">cmbItems</span>
            <select class="wf-ctrl-select" style="flex:1;">
              ${st.items.map(x => `<option>${escapeHtml(x)}</option>`).join("")}
            </select>
          </div>
          <div style="font-size:0.72rem;color:#475569;">Items.Count = ${st.items.length}</div>
        </div>
      `;
    } else if (id === "cs-8") {
      bodyHtml = `
        <div style="display:flex;flex-direction:column;gap:6px;width:88%;direction:ltr;">
          <span class="wf-ctrl-tag" style="align-self:flex-start;">cmbItems</span>
          <select class="wf-ctrl-select" data-cp-sel="cs-8" style="width:100%;">
            ${st.items.length ? st.items.map((x, idx) => `<option value="${idx}" ${idx === st.selectedIdx ? "selected" : ""}>${escapeHtml(x)}</option>`).join("") : `<option>(Empty)</option>`}
          </select>
          <div style="font-size:0.72rem;color:#475569;">SelectedIndex = ${st.items.length ? st.selectedIdx : -1} · Count = ${st.items.length}</div>
        </div>
      `;
    } else if (id === "cs-9") {
      const pct = Math.round((st.value / st.max) * 100);
      bodyHtml = `
        <span class="wf-ctrl-tag">progressBar1</span>
        <div style="width:88%;height:20px;background:#E6E6E6;border:1px solid #BCBCBC;overflow:hidden;direction:ltr;">
          <div style="width:${pct}%;height:100%;background:#06B025;transition:width 0.25s ease;"></div>
        </div>
        <div style="font-size:0.75rem;font-weight:700;color:#047857;" dir="ltr">Value: ${st.value} / ${st.max} (Step = ${st.step})</div>
      `;
    } else if (id === "cs-10") {
      bodyHtml = `
        <span class="wf-ctrl-tag">lblPath</span>
        <div style="padding:5px 8px;width:92%;background:#FFF;border:1px solid #7A7A7A;font-size:0.75rem;word-break:break-all;text-align:left;" dir="ltr">${escapeHtml(st.path)}</div>
      `;
      trayHtml = `<div style="background:#E6E7EA;border-top:1px solid #C5C8CE;padding:4px 8px;font-size:0.72rem;color:#1F2937;direction:ltr;">📂 openFileDialog1</div>`;
    } else if (id === "cs-11") {
      formTitle = "Student Manager (Show)";
      bodyHtml = `
        <span class="wf-ctrl-tag" style="align-self:flex-start;">dataGridView1</span>
        <div class="wf-dgv-wrap" style="max-height:110px;">
          <table class="wf-dgv">
            <thead><tr><th>id</th><th>name</th><th>gpa</th></tr></thead>
            <tbody>
              ${st.rows.length
                ? st.rows.map(r => `<tr><td>${r.id}</td><td>${escapeHtml(r.name)}</td><td>${r.gpa}</td></tr>`).join("")
                : `<tr><td colspan="3" style="text-align:center;color:#64748B;">(DataSource = null)</td></tr>`}
            </tbody>
          </table>
        </div>
        <div style="font-size:0.72rem;color:${st.loaded ? "#047857" : "#475569"};font-weight:700;" dir="ltr">${st.loaded ? "ToList() bound 3 rows ✓" : "Run code to bind DataSource"}</div>
      `;
    } else if (id === "cs-12") {
      formTitle = "Student Manager (Save)";
      bodyHtml = `
        <div style="display:flex;align-items:center;gap:6px;width:100%;direction:ltr;">
          <span class="wf-ctrl-tag">textBox1</span>
          <input type="text" dir="ltr" class="wf-ctrl-input" data-cp-input="cs-12-name" value="${escapeHtml(st.newName)}" style="flex:1;" />
        </div>
        <div class="wf-dgv-wrap" style="max-height:92px;">
          <table class="wf-dgv">
            <thead><tr><th>id</th><th>name</th><th>gpa</th></tr></thead>
            <tbody>
              ${st.rows.map(r => `<tr><td>${r.id}</td><td>${escapeHtml(r.name)}</td><td>${r.gpa}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      `;
    } else if (id === "cs-13") {
      formTitle = "Student Manager (Update)";
      bodyHtml = `
        <div style="display:flex;gap:5px;width:100%;direction:ltr;">
          <input type="text" dir="ltr" class="wf-ctrl-input" data-cp-input="cs-13-id" value="${escapeHtml(st.targetId)}" style="width:48px;" title="txtId" />
          <input type="text" dir="ltr" class="wf-ctrl-input" data-cp-input="cs-13-name" value="${escapeHtml(st.newName)}" style="flex:1;" title="textBox1" />
        </div>
        <div class="wf-dgv-wrap" style="max-height:86px;">
          <table class="wf-dgv">
            <thead><tr><th>id</th><th>name</th><th>gpa</th></tr></thead>
            <tbody>
              ${st.rows.map(r => `<tr><td>${r.id}</td><td>${escapeHtml(r.name)}</td><td>${r.gpa}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
        <div style="font-size:0.71rem;color:#047857;font-weight:700;" dir="ltr">${escapeHtml(st.status)}</div>
      `;
    } else if (id === "cs-14") {
      formTitle = "Student Manager (Delete)";
      bodyHtml = `
        <div style="display:flex;align-items:center;gap:6px;width:100%;direction:ltr;">
          <span class="wf-ctrl-tag">txtId</span>
          <input type="text" dir="ltr" class="wf-ctrl-input" data-cp-input="cs-14-id" value="${escapeHtml(st.targetId)}" style="width:68px;" />
        </div>
        <div class="wf-dgv-wrap" style="max-height:86px;">
          <table class="wf-dgv">
            <thead><tr><th>id</th><th>name</th><th>gpa</th></tr></thead>
            <tbody>
              ${st.rows.length
                ? st.rows.map(r => `<tr><td>${r.id}</td><td>${escapeHtml(r.name)}</td><td>${r.gpa}</td></tr>`).join("")
                : `<tr><td colspan="3" style="text-align:center;color:#64748B;">(Empty table)</td></tr>`}
            </tbody>
          </table>
        </div>
        <div style="font-size:0.71rem;color:#047857;font-weight:700;" dir="ltr">${escapeHtml(st.status)}</div>
      `;
    }

    return `
      <div class="coding-preview-pane">
        <div class="coding-preview-bar">
          <span>Form1.cs [Live Preview]</span>
          <button type="button" class="wf-ctrl-btn" style="padding:1px 8px;min-height:20px;font-size:0.7rem;" data-cp-reset="${id}">↺ Reset</button>
        </div>
        <div class="coding-preview-stage">
          <div class="winform-frame-wrap" style="max-width:340px;">
            <div class="winform-window">
              <div class="wf-win-bar">
                <div class="wf-win-title">
                  <span class="wf-app-icon"><i></i><i></i><i></i><i></i></span>
                  <span>${escapeHtml(formTitle)}</span>
                </div>
                <div class="wf-caption-btns">
                  <span class="wf-cap">—</span>
                  <span class="wf-cap">□</span>
                  <span class="wf-cap x">×</span>
                </div>
              </div>
              <div class="wf-body" style="min-height:118px;padding:12px;">
                ${bodyHtml}
              </div>
              ${trayHtml}
            </div>
          </div>
        </div>
      </div>
    `;
  }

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

          <div class="coding-split">
            <div style="display:flex;flex-direction:column;gap:10px;min-width:0;">
              <textarea dir="ltr" class="coding-editor" id="code-ed-${ch.id}" spellcheck="false" placeholder="Write your C# code here...">${escapeHtml(val)}</textarea>
              <div class="coding-actions">
                <button type="button" class="start-exam-btn" data-run-cs="${ch.id}">تشغيل وتحقق ▶</button>
                <button type="button" class="nav-btn" data-hint-cs="${ch.id}">💡 تلميح</button>
                <button type="button" class="nav-btn" data-sol-cs="${ch.id}">👁️ إظهار الحل النموذجي</button>
              </div>
            </div>
            ${renderCodingWinFormPreview(ch.id)}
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

    // Interactive preview bindings
    container.querySelectorAll("[data-cp-input]").forEach(inp => {
      inp.addEventListener("input", () => {
        const tag = inp.dataset.cpInput;
        if (tag === "cs-2-n1") getPreviewState("cs-2").n1 = inp.value;
        else if (tag === "cs-2-n2") getPreviewState("cs-2").n2 = inp.value;
        else if (tag === "cs-3-pw") getPreviewState("cs-3").val = inp.value;
        else if (tag === "cs-7-in") getPreviewState("cs-7").input = inp.value;
        else if (tag === "cs-12-name") getPreviewState("cs-12").newName = inp.value;
        else if (tag === "cs-13-id") getPreviewState("cs-13").targetId = inp.value;
        else if (tag === "cs-13-name") getPreviewState("cs-13").newName = inp.value;
        else if (tag === "cs-14-id") getPreviewState("cs-14").targetId = inp.value;
      });
    });

    container.querySelectorAll("[data-cp-chk]").forEach(chk => {
      chk.addEventListener("change", () => {
        getPreviewState("cs-5").checked = chk.checked;
        renderCodingChallenges();
      });
    });

    container.querySelectorAll("[data-cp-sel]").forEach(sel => {
      sel.addEventListener("change", () => {
        getPreviewState("cs-8").selectedIdx = Number(sel.value);
        renderCodingChallenges();
      });
    });

    container.querySelectorAll("[data-cp-dismiss]").forEach(btn => {
      btn.addEventListener("click", () => {
        getPreviewState(btn.dataset.cpDismiss).msgBox = null;
        renderCodingChallenges();
      });
    });

    container.querySelectorAll("[data-cp-reset]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.cpReset;
        if (codeTimerHandles[id]) { clearInterval(codeTimerHandles[id]); delete codeTimerHandles[id]; }
        codePreviewState[id] = defaultPreviewState(id);
        renderCodingChallenges();
      });
    });

    container.querySelectorAll("[data-run-cs]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.runCs;
        const ch = CODING_CHALLENGES.find(x => x.id === id);
        const ed = document.getElementById(`code-ed-${id}`);
        codeDrafts[id] = ed.value;
        const res = ch.validate(ed.value);
        codeFeedback[id] = res;
        applyCodeToPreview(id, ed.value, res.ok);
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
