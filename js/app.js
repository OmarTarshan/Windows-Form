const CHAPTER_NAMES = {
      5: "Chapter 5 (Lecture 1) — الأساسيات وبناء الواجهة الأولى",
      6: "Chapter 6 (Lecture 3) — التنقل، المؤقت، الاختيارات، والقوائم",
      7: "Chapter 7 (Lecture 4) — الحاويات، التبويبات، ومؤشرات التقدم",
      8: "Chapter 8 (Lecture 5) — الصور، مربعات الحوار، والملفات"
    };

    const TOOLS = [
      {
        id: 1, ch: 5, name: "Form", ar: "النافذة الرئيسية للبرنامج",
        what: "هي الإطار الأساسي (Window) اللي بتحط جواه كل الأدوات التانية زي الأزرار ومربعات النص. أول ما تفتح مشروع WinForms بتلاقي Form1 جاهزة.",
        clarify: "نقطة بتلخبط: خاصية Name هي اسم الفورم جوه الكود، أما Text فهو العنوان الظاهر فوق! وفي السلايدات كان في مثال Check Your Knowledge بيخفي أزرار الإغلاق والتكبير في حدث KeyPress بـ this.ControlBox = false;.",
        props: ["Name", "BackColor", "BackgroundImage", "BackgroundImageLayout (Stretch/Zoom)", "ControlBox", "Cursor", "Enabled", "Font", "ForeColor", "FormBorderStyle", "Icon (*.ico)", "Locked", "MaximizeBox", "MinimizeBox", "Opacity", "ShowInTaskbar", "Size", "StartPosition (CenterScreen)", "Text", "TopMost", "WindowState"],
        events: ["Load", "MouseClick", "MouseHover", "MouseLeave", "KeyPress"],
        methods: ["this.Hide()", "this.Show()", "this.Close()"],
        codeLines: [
          { txt: "private void Form1_Click(object sender, EventArgs e) {" },
          { txt: '    this.Text = "Welcome to IT202";', spot: "wf1-title", tag: "شريط العنوان" },
          { txt: "    this.BackColor = Color.LightSkyBlue;", spot: "wf1-body", tag: "خلفية الفورم" },
          { txt: "    this.ControlBox = false; // in KeyPress", spot: "wf1-caps", tag: "أزرار التحكم" },
          { txt: "}" }
        ],
        codeExplain: "مرر الماوس على السطور الزرقاء عشان تشوف كل سطر بيأثر على أنهي جزء في شباك الـ Form! المثال ده من سلايد 54 و 56.",
        demoType: "form",
        tray: null,
        how: "افتح Properties (F4) للفورم واضبط StartPosition = CenterScreen، واضغط دبل كليك عليها لكتابة كود Form_Load.",
        benefit: "تتحكم في حجم النافذة ولونها ومكان ظهورها وإخفاء أو إظهار أزرار التحكم (ControlBox)."
      },
      {
        id: 2, ch: 5, name: "Button", ar: "زر تنفيذ الأوامر (مثال ألوان السلايد)",
        what: "الأداة اللي المستخدم بيضغط عليها عشان ينفذ أمر معين. في سلايد 75 كان فيه تطبيق Check Your Knowledge فيه 3 أزرار (Red, Blue, Green) يغيروا لون الفورم!",
        clarify: "خاصية FlatStyle بتغير شكل الزر (Flat مسطح، Popup، Standard العادي). وعلشان تطلع رسالة تنبيه للمستخدم بتستخدم MessageBox.Show(\"...\").",
        props: ["BackColor", "BackgroundImage", "FlatStyle (Flat/Popup/Standard/System)", "Font", "ForeColor", "Image", "ImageAlign", "Size", "Text", "TextAlign", "Visible", "Enabled"],
        events: ["Click", "MouseHover"],
        methods: ['MessageBox.Show("...")'],
        codeLines: [
          { txt: "private void btnRed_Click(object sender, EventArgs e) {" },
          { txt: "    this.BackColor = Color.IndianRed;", spot: "wf2-body", tag: "لون الفورم" },
          { txt: '    this.Text = "Red Theme";', spot: "wf2-title", tag: "عنوان الفورم" },
          { txt: "}" }
        ],
        codeExplain: "تطبيق سلايد 75: كل زرار (Red / Blue / Green) بيغير خلفية الفورم للونه. جرب تضغط على الأزرار في شباك الويندوز!",
        demoType: "button",
        tray: null,
        how: "اسحب Button على الفورم، غير Text لـ Red، واعمل Double-Click عليه لفتح حدث Click.",
        benefit: "المحرك الأساسي لتنفيذ أي أكشن من المستخدم داخل التطبيق."
      },
      {
        id: 3, ch: 5, name: "Label", ar: "عرض النصوص والعناوين (مثال Mini Word)",
        what: "أداة لعرض نص توضيحي أو عنوان للمستخدم من غير ما يقدر يكتب جواه، لكن الكود يقدر يغير نصه ولونه وخطه (زي تطبيق Mini Word في سلايد 90).",
        clarify: "لو عايز تغير حجم الخط أو تخليه Bold بالكود، بتعمل كائن Font جديد: label1.Font = new Font(\"Tahoma\", 14, FontStyle.Bold);.",
        props: ["Text", "Font", "ForeColor", "BackColor", "AutoSize", "TextAlign"],
        events: ["Click", "MouseHover"],
        methods: ["lblPreview.Text = ..."],
        codeLines: [
          { txt: 'lblPreview.Text = "Visual Programming (C#)";', spot: "wf3-lbl", tag: "نص الـ Label" },
          { txt: "lblPreview.ForeColor = Color.DarkBlue;", spot: "wf3-lbl", tag: "لون النص" },
          { txt: 'lblPreview.Font = new Font("Segoe UI", 13, FontStyle.Bold);', spot: "wf3-lbl", tag: "تنسيق الخط" }
        ],
        codeExplain: "فكرة مثال Mini Word (سلايد 90): أزرار بتتحكم في تنسيق النص جوه Label (عريض، مائل، لون أزرق، أو إعادة للوضع العادي).",
        demoType: "label",
        tray: null,
        how: "اسحب Label وحطه جنب أي TextBox أو اعرض فيه نتائج الحسابات.",
        benefit: "عرض العناوين والنتائج وتنسيق النصوص بوضوح بدون تعديل مباشر من المستخدم."
      },
      {
        id: 4, ch: 5, name: "TextBox", ar: "مربع إدخال النصوص (مثال Calculator)",
        what: "المكان اللي المستخدم بيكتب فيه بياناته. في سلايد 87–89 كان فيه تطبيق Calculator كامل بيجمع ويطرح ويضرب ويقسم رقمين مع زرار RESET!",
        clarify: "أي قيمة جوه TextBox نوعها string. لازم تحولها بـ int.Parse(txt1.Text) قبل الحساب، وترجع الناتج نص بـ .ToString(). ولو للباسورد فعّل UseSystemPasswordChar = true.",
        props: ["Text", "UseSystemPasswordChar", "Multiline", "ScrollBars", "ReadOnly"],
        events: ["TextChanged", "KeyPress"],
        methods: ["int.Parse(txt.Text)", ".ToString()", "Clear()"],
        codeLines: [
          { txt: "int n1 = int.Parse(txtNum1.Text);", spot: "wf4-n1", tag: "مربع الرقم 1" },
          { txt: "int n2 = int.Parse(txtNum2.Text);", spot: "wf4-n2", tag: "مربع الرقم 2" },
          { txt: "lblResult.Text = (n1 + n2).ToString();", spot: "wf4-res", tag: "نتيجة العملية" },
          { txt: "txtNum1.Clear(); txtNum2.Clear(); // RESET", spot: "wf4-reset", tag: "زر RESET" }
        ],
        codeExplain: "تطبيق Assignment 1 (سلايد 89): آلة حاسبة كاملة بعمليات (+ - * /) وزرار RESET يمسح المربعات والنتيجة.",
        demoType: "textbox",
        tray: null,
        how: "اسحب 2 TextBox للأرقام و Label للنتيجة وأزرار العمليات، واكتب كود التحويل والحساب في كل زرار.",
        benefit: "استقبال المدخلات النصية والرقمية وكلمات المرور من المستخدم."
      },
      {
        id: 5, ch: 6, name: "Adding New Forms & Navigation", ar: "إضافة فورم جديدة والتنقل بينها",
        what: "إضافة شاشة تانية للمشروع (Form2) والتنقل بينها وبين Form1 عبر زرار (مثال بداية Chapter 6).",
        clarify: "استخدم this.Hide() مش this.Close() لما تسيب الفورم الرئيسية، لأن إغلاق الفورم الرئيسية بيقفل البرنامج بالكامل!",
        props: ["Form2 (Class Name)"],
        events: ["Click", "Load"],
        methods: ["this.Hide()", "Form2 f2 = new Form2();", "f2.Show()"],
        codeLines: [
          { txt: "private void btnGoForm2_Click(object sender, EventArgs e) {" },
          { txt: "    this.Hide();", spot: "wf5-win", tag: "إخفاء Form1" },
          { txt: "    Form2 f2 = new Form2();", spot: "wf5-win", tag: "إنشاء Form2" },
          { txt: "    f2.Show();", spot: "wf5-btn", tag: "إظهار Form2" },
          { txt: "}" }
        ],
        codeExplain: "بيخفي Form1، ينشئ نسخة من Form2 ويعرضها. جرب تضغط Go to Form2 وبعدها Back to Form1!",
        demoType: "nav",
        tray: null,
        how: "من قائمة Project اختر Add Windows Form، واكتب سطور الإنشاء والإظهار جوه الزرار.",
        benefit: "تنظيم البرنامج في شاشات متعددة (Login، شاشة رئيسية، تقارير)."
      },
      {
        id: 6, ch: 6, name: "Timer", ar: "المؤقت الزمني (مثال الانتقال بعد 5 ثواني)",
        what: "أداة غير مرئية (بتظهر في الـ Component Tray تحت الفورم في Visual Studio) بتنفذ كود كل مدة زمنية محددة.",
        clarify: "Interval بالملي ثانية (5000 = 5 ثواني). ولازم تكتب timer1.Stop(); في آخر حدث Tick عشان ما يفضلش يفتح Form2 للأبد!",
        props: ["Enabled", "Interval (ms)"],
        events: ["Tick"],
        methods: ["timer1.Start()", "timer1.Stop()"],
        codeLines: [
          { txt: "private void Form1_Load(object sender, EventArgs e) {" },
          { txt: "    timer1.Interval = 1000; timer1.Start();", spot: "wf6-tray", tag: "أداة Timer تحت" },
          { txt: "}" },
          { txt: "private void timer1_Tick(object sender, EventArgs e) {" },
          { txt: "    timer1.Stop(); // مهم عشان ما يكررش للأبد", spot: "wf6-count", tag: "العداد التنازلي" },
          { txt: "}" }
        ],
        codeExplain: "مثال سلايد 16–23: تايمر بيعد تنازلياً لحد ما ينقلك لـ Form2 وبعدين يوقف نفسه بـ Stop().",
        demoType: "timer",
        tray: "⏱ timer1",
        how: "دبل كليك على Timer من Toolbox فينزل تحت الفورم، اضبط Interval، وشغله بـ Start().",
        benefit: "شاشات الترحيب (Splash Screen)، الساعات الرقمية، وتحريك ProgressBar."
      },
      {
        id: 7, ch: 6, name: "CheckBox", ar: "مربع الاختيار المتعدد",
        what: "أداة بتسمح للمستخدم يختار خيار أو أكتر في نفس الوقت.",
        clarify: "الفرق بين Checked (true/false فقط) و CheckState (Unchecked / Checked / Intermediate).",
        props: ["Checked (bool)", "CheckState (Unchecked/Checked/Intermediate)", "Text"],
        events: ["CheckedChanged"],
        methods: ["if (checkBox1.Checked)"],
        codeLines: [
          { txt: "private void checkBox1_CheckedChanged(object sender, EventArgs e) {" },
          { txt: "    if (chkBold.Checked) lblSample.Font = Bold;", spot: "wf7-chk1", tag: "مربع Bold" },
          { txt: "    if (chkRed.Checked) lblSample.ForeColor = Color.Red;", spot: "wf7-chk2", tag: "مربع Red" },
          { txt: "}" }
        ],
        codeExplain: "المستخدم يقدر يفعل Bold و Red مع بعض في نفس الوقت لأن كل CheckBox مستقل عن التاني.",
        demoType: "checkbox",
        tray: null,
        how: "اسحب CheckBox واكتب الكود في حدث CheckedChanged أو جوه زرار التأكيد.",
        benefit: "اختيارات متعددة غير حصرية زي التنسيقات أو اللغات أو الصلاحيات."
      },
      {
        id: 8, ch: 6, name: "RadioButton", ar: "زر الاختيار الفردي (مثال 1s / 3s في السلايد)",
        what: "أداة بتجبر المستخدم يختار خيار واحد فقط. في سلايد 31 (Check Your Knowledge): لو اختار 1 second ينقل لـ Form2 بعد ثانية، ولو 3 seconds ينقل بعد 3 ثواني!",
        clarify: "لو عايز مجموعتين منفصلتين من الـ RadioButton على نفس الفورم، لازم تحط كل مجموعة جوه GroupBox أو Panel منفصل.",
        props: ["Checked (bool)", "Text"],
        events: ["CheckedChanged"],
        methods: ["if (rb1Sec.Checked)"],
        codeLines: [
          { txt: "if (rb1Sec.Checked) timer1.Interval = 1000;", spot: "wf8-rb1", tag: "خيار 1 ثانية" },
          { txt: "else if (rb3Sec.Checked) timer1.Interval = 3000;", spot: "wf8-rb3", tag: "خيار 3 ثواني" },
          { txt: "timer1.Start();", spot: "wf8-go", tag: "تشغيل التايمر" }
        ],
        codeExplain: "نفس تمرين Check Your Knowledge في سلايد 31: اختر المدة واضغط Start عشان تنتقل لـ Form2 بعد المدة المختارة!",
        demoType: "radiobutton",
        tray: "⏱ timer1",
        how: "حط الأزرار جوه GroupBox واستخدم if / else if عشان تحدد الاختيار الواحد.",
        benefit: "ضمان اختيار قيمة واحدة فقط من عدة بدائل."
      },
      {
        id: 9, ch: 6, name: "MenuStrip", ar: "شريط القوائم العلوي",
        what: "شريط القوائم العلوي (زي File, Colors, Help) اللي بيكون ثابت في أعلى شاشة البرنامج.",
        clarify: "كل عنصر جوه القائمة اسمه ToolStripMenuItem، ودبل كليك عليه بيفتح حدث Click الخاص بيه.",
        props: ["Items", "Text", "ShortcutKeys"],
        events: ["Click (ToolStripMenuItem_Click)"],
        methods: ["Application.Exit()"],
        codeLines: [
          { txt: "private void blueToolStripMenuItem_Click(object sender, EventArgs e) {" },
          { txt: "    this.BackColor = Color.LightBlue;", spot: "wf9-body", tag: "خلفية الفورم" },
          { txt: "}", spot: "wf9-bar", tag: "شريط MenuStrip" }
        ],
        codeExplain: "مثال سلايد 43: قائمة علوية فيها Colors (Red / Blue / Green) و File (Reset / Exit) بتنفذ الأوامر مباشرة.",
        demoType: "menustrip",
        tray: "▤ menuStrip1",
        how: "اسحب MenuStrip على الفورم واكتب أسماء القوائم والاختيارات مباشرة فوق الفورم.",
        benefit: "تنظيم أوامر البرنامج الرئيسية بشكل احترافي ومألوف."
      },
      {
        id: 10, ch: 6, name: "ContextMenuStrip", ar: "قائمة الكليك يمين (مثال ألوان الزر)",
        what: "قائمة مختصرة بتظهر لما تضغط كليك يمين على عنصر معين (في سلايد 48–57: كليك يمين على الزرار يغير لونه Red / Green / Blue / Yellow).",
        clarify: "أهم خطوة: بعد ما تنشئ ContextMenuStrip1، اضغط على الزرار وروح لخاصية ContextMenuStrip واختر ContextMenuStrip1 عشان تربطهم ببعض!",
        props: ["Items", "ContextMenuStrip (على العنصر الهدف)"],
        events: ["Click (redToolStripMenuItem_Click)"],
        methods: ["button1.BackColor = Color.Red;"],
        codeLines: [
          { txt: "// الربط: button1.ContextMenuStrip = contextMenuStrip1;", spot: "wf10-btn", tag: "الزر المربوط" },
          { txt: "private void redToolStripMenuItem_Click(...) {" },
          { txt: "    button1.BackColor = Color.IndianRed;", spot: "wf10-btn", tag: "تغيير لون الزر" },
          { txt: "}" }
        ],
        codeExplain: "مثال سلايد 52–57: اضغط كليك يمين على الزرار (أو اضغط عليه مباشرة) عشان تفتح قائمة الألوان وتغير لونه.",
        demoType: "contextmenu",
        tray: "☰ contextMenuStrip1",
        how: "أضف ContextMenuStrip، اكتب الألوان، واربطها بخاصية ContextMenuStrip للزرار.",
        benefit: "توفير اختصارات سريعة بالماوس اليمين على أي عنصر."
      },
      {
        id: 11, ch: 6, name: "ComboBox", ar: "القائمة المنسدلة (مثال Choose a Color)",
        what: "قائمة منسدلة للاختيار من مجموعة عناصر (زي مثال السلايدات: \"Choose a Color ...\" فيها Red, Blue, Green تغير لون الفورم).",
        clarify: "DropDownStyle = DropDownList بتمنع الكتابة الحرة وتجبر المستخدم يختار من القائمة بس! و AutoCompleteMode = SuggestAppend بتكمل الكلمة تلقائياً.",
        props: ["Items", "Text", "AutoCompleteMode (Suggest/Append/SuggestAppend)", "AutoCompleteSource", "DropDownStyle (Simple/DropDown/DropDownList)"],
        events: ["SelectedIndexChanged"],
        methods: ['Items.Add("...")', 'Items.Remove("Blue")'],
        codeLines: [
          { txt: 'comboBox1.Text = "Choose a Color...";', spot: "wf11-cmb", tag: "القائمة المنسدلة" },
          { txt: "private void comboBox1_SelectedIndexChanged(...) {" },
          { txt: '    if (comboBox1.Text == "Blue") this.BackColor = Color.LightBlue;', spot: "wf11-body", tag: "تغيير اللون" },
          { txt: "}" }
        ],
        codeExplain: "مثال سلايد 66–70: اختر لون من القائمة المنسدلة عشان خلفية الفورم تتغير فوراً في حدث SelectedIndexChanged.",
        demoType: "combobox",
        tray: null,
        how: "أضف العناصر من Items في الـ Designer، واكتب الكود في حدث SelectedIndexChanged.",
        benefit: "توفير مساحة الشاشة مع عرض عشرات الاختيارات بشكل مرتب."
      },
      {
        id: 12, ch: 7, name: "ComboBox (Add & Remove)", ar: "إضافة وحذف عناصر القائمة برمجياً",
        what: "مراجعة الفصل السابع وتطبيق إضافة عناصر جديدة بالكود بـ Items.Add وحذف عناصر موجودة بـ Items.Remove (سلايد 18–21).",
        clarify: "اتأكد دايماً إن الـ TextBox مش فاضي قبل الإضافة، وإن فيه عنصر مختار قبل الحذف عشان ما يحصلش خطأ.",
        props: ["SelectedIndex", "SelectedItem", "Items.Count"],
        events: ["SelectedIndexChanged"],
        methods: ['comboBox1.Items.Add("...")', 'comboBox1.Items.Remove("Blue")'],
        codeLines: [
          { txt: 'comboBox1.Items.Add(txtNewColor.Text);', spot: "wf12-add", tag: "زر الإضافة" },
          { txt: 'comboBox1.Items.Remove(comboBox1.SelectedItem);', spot: "wf12-rem", tag: "زر الحذف" }
        ],
        codeExplain: "جرب تكتب أي عنصر جديد وتضغط Add، أو تختار عنصر وتضغط Remove من القائمة!",
        demoType: "combobox2",
        tray: null,
        how: "اربط زرار الإضافة بـ Items.Add وزرار الحذف بـ Items.Remove.",
        benefit: "تحديث محتوى القوائم ديناميكياً أثناء تشغيل التطبيق."
      },
      {
        id: 13, ch: 7, name: "ProgressBar", ar: "شريط التقدم (مثال أيام الأسبوع)",
        what: "شريط أخضر بيتملي تدريجياً لتوضيح تقدم العملية. في سلايد 34 (Check Your Knowledge): زرار بيضيف أيام الأسبوع للـ ComboBox ويملا الـ ProgressBar مع كل خطوة!",
        clarify: "خصائص RightToLeft و RightToLeftLayout لو خليتهم true بيتحرك من اليمين للشمال. ودالة PerformStep() بتزوده بمقدار Step تلقائياً.",
        props: ["Minimum (0)", "Maximum (100)", "Step", "Style (Blocks/Continuous/Marquee)", "RightToLeft", "RightToLeftLayout"],
        events: ["Click"],
        methods: ["progressBar1.PerformStep()"],
        codeLines: [
          { txt: "progressBar1.Minimum = 0; progressBar1.Maximum = 100;", spot: "wf13-pb", tag: "شريط التقدم" },
          { txt: "progressBar1.Step = 20;", spot: "wf13-pb", tag: "حجم الخطوة" },
          { txt: "progressBar1.PerformStep();", spot: "wf13-btn", tag: "تنفيذ الخطوة" }
        ],
        codeExplain: "نفس فكرة سلايد 25 و 34: اضغط Add Day عشان يضيف يوم جديد للـ ComboBox ويحرك شريط التقدم الأخضر!",
        demoType: "progressbar",
        tray: null,
        how: "اسحب ProgressBar واضبط Minimum/Maximum/Step، واستدعي PerformStep() في Timer أو Button.",
        benefit: "إعطاء المستخدم مؤشر بصري واضح إن البرنامج شغال."
      },
      {
        id: 14, ch: 7, name: "ToolTip", ar: "التلميح التوضيحي (Help Balloon)",
        what: "رسالة مساعدة صغيرة بتظهر لما الماوس يقف على أي عنصر (سلايد 27–33).",
        clarify: "أداة غير مرئية بتنزل في الـ Tray تحت الفورم. عشان تظهر بشكل بالونة جميلة ومعاها أيقونة وعنوان اضبط IsBalloon = true و ToolTipIcon = Info و ToolTipTitle = \"Help:\".",
        props: ["IsBalloon (True/False)", "ToolTipIcon (None/Info/Warning/Error)", "ToolTipTitle"],
        events: ["Popup"],
        methods: ['toolTip1.SetToolTip(Control, "text")'],
        codeLines: [
          { txt: "toolTip1.IsBalloon = true;", spot: "wf14-tray", tag: "أداة ToolTip" },
          { txt: 'toolTip1.ToolTipTitle = "Help:";', spot: "wf14-tip", tag: "عنوان التلميح" },
          { txt: 'toolTip1.SetToolTip(btnSave, "Click to save data");', spot: "wf14-btn", tag: "الزر المستهدف" }
        ],
        codeExplain: "قف بالماوس على زرار Save جوه نافذة الويندوز عشان تشوف بالونة الـ ToolTip بتظهر فوقه!",
        demoType: "tooltip",
        tray: "💬 toolTip1",
        how: "اسحب ToolTip على الفورم، واكتب toolTip1.SetToolTip(btn, \"...\") في Form_Load.",
        benefit: "شرح وظائف الأزرار والأدوات للمستخدم من غير زحمة في التصميم."
      },
      {
        id: 15, ch: 7, name: "Panel", ar: "إطار تجميع العناصر",
        what: "حاوية بتجمع جواها مجموعة عناصر عشان تتحكم فيهم كلهم بسطر كود واحد (زي تعطيلهم أو إخفائهم معاً).",
        clarify: "لو عملت panel1.Enabled = false; كل الأزرار والمربعات اللي جوه الـ Panel بتتقفل فوراً مرة واحدة.",
        props: ["Enabled", "Visible", "BorderStyle", "BackColor", "AutoScroll"],
        events: ["Click"],
        methods: ["panel1.Enabled = false;"],
        codeLines: [
          { txt: "panel1.Enabled = chkEnablePanel.Checked;", spot: "wf15-panel", tag: "حاوية Panel" }
        ],
        codeExplain: "جرب تشيل العلامة من Enable Panel عشان تشوف كل العناصر اللي جوه الـ Panel بتتعطل مع بعض!",
        demoType: "panel",
        tray: null,
        how: "اسحب Panel الأول على الفورم، وبعدين اسحب جواها الأدوات اللي عايز تجمعها.",
        benefit: "التحكم الجماعي في مجموعات العناصر وتنظيم الشاشة مع AutoScroll."
      },
      {
        id: 16, ch: 7, name: "GroupBox", ar: "إطار تجميع بعنوان",
        what: "حاوية بإطار وعنوان ظاهر فوقها (Text)، وأهم استخدام ليها عزل مجموعات الـ RadioButton عن بعضها.",
        clarify: "الفرق بين GroupBox و Panel: الـ GroupBox له عنوان (Text) على الإطار وما فيهوش AutoScroll، والـ Panel العكس.",
        props: ["Text", "Enabled", "Visible", "ForeColor"],
        events: ["Enter"],
        methods: ['groupBox1.Text = "Payment Method";'],
        codeLines: [
          { txt: 'grpGender.Text = "Gender";', spot: "wf16-g1", tag: "مجموعة 1" },
          { txt: 'grpPay.Text = "Payment";', spot: "wf16-g2", tag: "مجموعة 2" }
        ],
        codeExplain: "لاحظ إنك تقدر تختار RadioButton من المجموعة الأولى وواحد تاني من المجموعة التانية بحرية تامة لأنهم معزولين في GroupBox.",
        demoType: "groupbox",
        tray: null,
        how: "اسحب GroupBox، غير Text للعنوان، وحط جواها الـ RadioButtons.",
        benefit: "تنظيم الشاشة وفصل مجموعات الاختيارات الفردية عن بعضها."
      },
      {
        id: 17, ch: 7, name: "TabControl", ar: "التبويبات المتعددة",
        what: "أداة بتقسم الشاشة لعدة تبويبات (TabPages) زي المتصفح، كل تبويب شايل أدوات مختلفة.",
        clarify: "اضبط Dock = DockStyle.Fill عشان يملا الفورم كلها، واستخدم TabPages لإضافة أو حذف الصفحات وتعديل ألوانها.",
        props: ["Dock (Top/Bottom/Left/Right/Fill/None)", "TabPages (Add/Remove/Text/BackColor/ForeColor/Font)", "SelectedIndex"],
        events: ["SelectedIndexChanged"],
        methods: ['tabControl1.TabPages.Add("Reports")', "tabControl1.TabPages.Remove(...)"],
        codeLines: [
          { txt: "tabControl1.Dock = DockStyle.Fill;", spot: "wf17-tabs", tag: "أداة TabControl" },
          { txt: 'tabControl1.TabPages.Add("Reports");', spot: "wf17-tabs", tag: "إضافة تبويب" }
        ],
        codeExplain: "جرب التنقل بين تبويبات Books / Members / Reports داخل نافذة الويندوز، أو اضغط Add Tab!",
        demoType: "tabcontrol",
        tray: null,
        how: "اسحب TabControl، افتح TabPages من Properties، واضبط Dock = Fill.",
        benefit: "جمع وظائف كتير في نافذة واحدة منظمة بدل فتح نوافذ كتير."
      },
      {
        id: 18, ch: 8, name: "OpenFileDialog", ar: "مربع حوار فتح الملفات (Browse + Filter)",
        what: "نافذة الويندوز الجاهزة لاختيار ملف من الجهاز (سلايد 5–14: زرار Browse بيفتح النافذة ويعرض مسار الملف في Label، ولو ضغط Cancel يعرض \"No file selected\").",
        clarify: "صيغة الـ Filter بتفصل بين الوصف والامتدادات بـ | وبين الامتدادات بـ ; زي: \"Image Files | *.bmp; *.jpg | PDF Files | *.pdf\". ولازم تفحص DialogResult.OK!",
        props: ["Filter", "FileName", "Title", "InitialDirectory"],
        events: ["FileOk"],
        methods: ["ShowDialog() == DialogResult.OK"],
        codeLines: [
          { txt: 'openFileDialog1.Filter = "PDF Files|*.pdf|Image Files|*.bmp;*.jpg";', spot: "wf18-tray", tag: "تحديد الفلتر" },
          { txt: "if (openFileDialog1.ShowDialog() == DialogResult.OK)", spot: "wf18-btn", tag: "زر Browse" },
          { txt: "    lblPath.Text = openFileDialog1.FileName;", spot: "wf18-lbl", tag: "عرض المسار" },
          { txt: 'else lblPath.Text = "No file selected!";', spot: "wf18-lbl", tag: "حالة Cancel" }
        ],
        codeExplain: "مثال سلايد 9–13: جرب تضغط Browse واختر ملف أو اضغط Cancel عشان تشوف الفرق!",
        demoType: "openfile",
        tray: "📂 openFileDialog1",
        how: "اسحب OpenFileDialog (تنزل في الـ Tray)، اضبط Filter، واستدعي ShowDialog() جوه if.",
        benefit: "اختيار الملفات من جهاز المستخدم بأمان مع فلترة الامتدادات المطلوبة."
      },
      {
        id: 19, ch: 8, name: "SaveFileDialog", ar: "مربع حوار حفظ الملفات",
        what: "نافذة الويندوز الجاهزة لاختيار مكان واسم الملف المراد حفظه (سلايد 17–23: حفظ خلفية الفورم بـ BackgroundImage.Save).",
        clarify: "نفس فكرة OpenFileDialog في Filter و DialogResult.OK، بس FileName هنا هو مسار الحفظ الجديد.",
        props: ["Filter", "FileName", "DefaultExt"],
        events: ["FileOk"],
        methods: ["ShowDialog() == DialogResult.OK", "BackgroundImage.Save(...)"],
        codeLines: [
          { txt: 'saveFileDialog1.Filter = "JPEG Image|*.jpg|Bitmap|*.bmp";', spot: "wf19-tray", tag: "أداة SaveDialog" },
          { txt: "if (saveFileDialog1.ShowDialog() == DialogResult.OK)", spot: "wf19-btn", tag: "زر Save" },
          { txt: "    this.BackgroundImage.Save(saveFileDialog1.FileName);", spot: "wf19-out", tag: "رسالة الحفظ" }
        ],
        codeExplain: "مثال سلايد 18–23: اضغط Save Image لتجربة اختيار اسم الملف وحفظ الصورة.",
        demoType: "savefile",
        tray: "💾 saveFileDialog1",
        how: "اسحب SaveFileDialog، اضبط Filter، واحفظ الملف على المسار saveFileDialog1.FileName.",
        benefit: "السماح للمستخدم بحفظ ملفاته أو صوره في المكان اللي يختاره."
      },
      {
        id: 20, ch: 8, name: "PictureBox", ar: "عارض الصور (مثال ImageViewer)",
        what: "أداة عرض الصور داخل الفورم. في سلايد 30 (Check Your Knowledge): تطبيق ImageViewer بيعرض الصورة ويتحكم في SizeMode و BorderStyle!",
        clarify: "أهم فروق SizeMode: وضع Normal (حجمها الأصلي)، StretchImage (يمطها تملا الإطار)، AutoSize (يكبر الإطار على قدها)، CenterImage (في النص)، و Zoom (يكبرها ويصغرها بتناسب من غير ما تتمط).",
        props: ["BorderStyle (None/FixedSingle/Fixed3D)", "Image", "SizeMode (Normal/StretchImage/AutoSize/CenterImage/Zoom)"],
        events: ["Click"],
        methods: ["Image.FromFile(path)"],
        codeLines: [
          { txt: "pictureBox1.BorderStyle = BorderStyle.Fixed3D;", spot: "wf20-box", tag: "إطار الصورة" },
          { txt: "pictureBox1.SizeMode = PictureBoxSizeMode.Zoom;", spot: "wf20-modes", tag: "تغيير SizeMode" },
          { txt: "pictureBox1.Image = Image.FromFile(path);", spot: "wf20-box", tag: "تحميل الصورة" }
        ],
        codeExplain: "تطبيق ImageViewer (سلايد 30): جرب تبدل بين Normal و Stretch و Zoom وشوف شكل الصورة بيتغير إزاي جوه الإطار!",
        demoType: "picturebox",
        tray: null,
        how: "اسحب PictureBox، اضبط SizeMode = Zoom، وحمل الصورة بـ Image.FromFile().",
        benefit: "عرض الصور والرسومات بأبعاد متناسقة وإطار أنيق داخل الفورم."
      },
      {
        id: 21, ch: 8, name: "Files Read/Write (System.IO)", ar: "القراءة والكتابة في الملفات النصية",
        what: "فتح ملف نصي لقراءة محتواه في TextBox أو كتابة نص جديد وحفظه باستخدام FileStream و StreamReader و StreamWriter (سلايد 35–43).",
        clarify: "أهم تنبيه في المحاضرة (سلايد 35): Don't Forget to CLOSE! لازم تقفل sr.Close(); fs.Close(); بعد القراءة، و sw.Close(); fs.Close(); بعد الكتابة وإلا الملف هيفضل مقفول في الذاكرة.",
        props: ["FileMode (Open/Create/Append/CreateNew/OpenOrCreate/Truncate)", "FileAccess (Read/Write/ReadWrite)"],
        events: ["— (مكتبة System.IO)"],
        methods: ["FileStream", "StreamReader.ReadToEnd()", "StreamWriter.Write(...)", "Close()"],
        codeLines: [
          { txt: 'FileStream fs = new FileStream("note.txt", FileMode.Open, FileAccess.Read);', spot: "wf21-read", tag: "فتح للقراءة" },
          { txt: "StreamReader sr = new StreamReader(fs);", spot: "wf21-txt", tag: "مربع النص" },
          { txt: "txtEditor.Text = sr.ReadToEnd();", spot: "wf21-txt", tag: "قراءة النص كله" },
          { txt: "sr.Close(); fs.Close(); // Don't forget!", spot: "wf21-status", tag: "إغلاق الـ Stream" }
        ],
        codeExplain: "مثال سلايد 35–42: اكتب نص واضغط Write (StreamWriter) لحفظه، وبعدين امسحه واضغط ReadToEnd() لاسترجاعه!",
        demoType: "fileio",
        tray: null,
        how: "أضف using System.IO; في أعلى الملف، ثم افتح FileStream مع Reader أو Writer ولا تنسَ Close().",
        benefit: "تخزين وقراءة الملفات النصية الدائمة على جهاز المستخدم."
      }
    ];

    const QUIZ_QUESTIONS = [
      { id: 1, ch: 5, type: "slide", q: "Which Form property changes the title text displayed in the top bar?", code: "", opts: ["Name", "Text", "Title", "Caption"], ans: 1, explain: "خاصية Text بتغير العنوان الظاهر للمستخدم، بينما Name هو الاسم البرمجي في الكود." },
      { id: 2, ch: 5, type: "slide", q: "From Ch05 Check Your Knowledge: Which line hides the Form's minimize, maximize, and close buttons on KeyPress?", code: "private void Form1_KeyPress(object sender, KeyPressEventArgs e)\n{\n    ???\n}", opts: ["this.MaximizeBox = false;", "this.ControlBox = false;", "this.Visible = false;", "this.FormBorderStyle = None;"], ans: 1, explain: "مثال سلايد 54: خاصية this.ControlBox = false; بتخفي أزرار التحكم التلاتة في شريط النافذة." },
      { id: 3, ch: 5, type: "extra", q: "What is the valid range of Form.Opacity when written in C# code?", code: "this.Opacity = ???;", opts: ["0 to 100", "0.0 to 1.0", "1 to 10", "-1.0 to 1.0"], ans: 1, explain: "في الكود بتكون من 0.0 إلى 1.0 (مثلاً 0.5 لشفافية 50%)." },
      { id: 4, ch: 5, type: "slide", q: "In the Ch05 Calculator app, what happens if txtA has '5' and txtB has '3'?", code: "int x = int.Parse(txtA.Text);\nint y = int.Parse(txtB.Text);\nlblResult.Text = (x + y).ToString();", opts: ["Displays '53'", "Displays '8'", "Compile error", "Displays 'x + y'"], ans: 1, explain: "int.Parse بتحول النص لأرقام فبيجمعهم حسابياً (8) وبعدين ToString تحول النتيجة لنص." },
      { id: 5, ch: 6, type: "slide", q: "In Ch06 Check Your Knowledge: If '3 seconds' RadioButton is checked, what must timer1.Interval be?", code: "if (rb3Sec.Checked)\n    timer1.Interval = ???;", opts: ["3", "30", "300", "3000"], ans: 3, explain: "Interval بالملي ثانية (ms)، يعني 3 ثواني = 3000 ملي ثانية." },
      { id: 6, ch: 6, type: "slide", q: "Why must we add timer1.Stop() inside timer1_Tick when moving from Form1 to Form2?", code: "private void timer1_Tick(object sender, EventArgs e)\n{\n    timer1.Stop();\n    Form2 f2 = new Form2();\n    f2.Show();\n}", opts: ["To close Form2", "Otherwise the timer runs forever and keeps opening Form2", "Because Show() fails without Stop()", "To reset Interval to 0"], ans: 1, explain: "سلايد 21: لو ما وقفتش التايمر بـ Stop() هيفضل شغال للأبد ويفتح نسخ جديدة من Form2 كل شوية." },
      { id: 7, ch: 6, type: "extra", q: "Why do we call this.Hide() instead of this.Close() on the main startup Form1 when moving to Form2?", code: "", opts: ["Close() doesn't exist on Form", "Closing the startup Form exits the entire application", "Hide() deletes Form1", "Show() requires Hide()"], ans: 1, explain: "قفل الفورم الرئيسية اللي بدأ بيها البرنامج بـ Close() بيقفل التطبيق كله!" },
      { id: 8, ch: 6, type: "extra", q: "What is the key difference between CheckBox and RadioButton?", code: "", opts: ["CheckBox allows only one choice", "RadioButton allows multiple choices", "CheckBox allows multiple choices; RadioButton allows one per container", "Both work identically"], ans: 2, explain: "الـ CheckBox للاختيارات المتعددة، والـ RadioButton لاختيار واحد فقط داخل نفس الحاوية." },
      { id: 9, ch: 6, type: "slide", q: "From Ch06 Slide 48: How do you link contextMenuStrip1 to button1?", code: "", opts: ["Set button1.MenuStrip = contextMenuStrip1", "Set button1.ContextMenuStrip = contextMenuStrip1", "Call contextMenuStrip1.Add(button1)", "Double-click Form1"], ans: 1, explain: "من خصائص button1 بنختار خاصية ContextMenuStrip ونربطها بـ contextMenuStrip1." },
      { id: 10, ch: 6, type: "extra", q: "Which ComboBox DropDownStyle prevents typing custom text and allows picking from the list only?", code: "comboBox1.DropDownStyle = ???;", opts: ["Simple", "DropDown", "DropDownList", "SuggestAppend"], ans: 2, explain: "وضع DropDownList بيجبر المستخدم يختار من القائمة فقط ويمنع الكتابة." },
      { id: 11, ch: 7, type: "slide", q: "Which method removes the item 'Blue' from comboBox1 in C# code?", code: 'comboBox1.Items.???("Blue");', opts: ["Delete", "Remove", "Erase", "Pop"], ans: 1, explain: "سلايد 20 (Ch07): بنستخدم comboBox1.Items.Remove(\"Blue\"); لحذف عنصر معين." },
      { id: 12, ch: 7, type: "slide", q: "Which method advances a ProgressBar by its Step value?", code: "progressBar1.Step = 10;\nprogressBar1.???();", opts: ["NextStep()", "PerformStep()", "MoveStep()", "Advance()"], ans: 1, explain: "دالة PerformStep() هي اللي بتحرك الشريط بمقدار خاصية Step." },
      { id: 13, ch: 7, type: "slide", q: "What does toolTip1.SetToolTip(btnSave, \"Help text\") do?", code: "", opts: ["Changes btnSave.Text", "Displays 'Help text' popup when hovering over btnSave", "Disables btnSave", "Renames btnSave"], ans: 1, explain: "سلايد 32 (Ch07): بتربط رسالة التلميح بالعنصر عشان تظهر عند الوقوف بالماوس عليه." },
      { id: 14, ch: 7, type: "extra", q: "What happens to controls inside panel1 when you execute panel1.Enabled = false?", code: "panel1.Enabled = false;", opts: ["Only panel1 border disappears", "All controls inside panel1 become disabled together", "Inner controls stay enabled", "Inner controls are deleted"], ans: 1, explain: "تعطيل الـ Panel بيعطل تلقائياً كل الأدوات اللي جواها بسطر واحد." },
      { id: 15, ch: 7, type: "extra", q: "Which TabControl property makes it automatically fill the entire Form?", code: "tabControl1.Dock = ???;", opts: ["DockStyle.Top", "DockStyle.Center", "DockStyle.Fill", "DockStyle.Full"], ans: 2, explain: "DockStyle.Fill بتخلي الـ TabControl يملا مساحة الفورم كلها ويتمدد معها." },
      { id: 16, ch: 8, type: "slide", q: "From Ch08 Slide 9: What is the correct Filter format for BMP and JPG images in OpenFileDialog?", code: "openFileDialog1.Filter = ???;", opts: ["Image Files (*.bmp, *.jpg)", "Image Files | *.bmp; *.jpg", "*.bmp / *.jpg", "Images: bmp;jpg"], ans: 1, explain: "بنفصل بين الوصف والامتدادات بعلامة | وبين كل امتداد والتاني بفاصلة منقوطة ;." },
      { id: 17, ch: 8, type: "slide", q: "Why should we check (openFileDialog1.ShowDialog() == DialogResult.OK) before using FileName?", code: "", opts: ["To speed up loading", "To avoid errors if the user clicks Cancel without choosing a file", "To automatically save the file", "It has no effect"], ans: 1, explain: "لو المستخدم ضغط Cancel، خاصية FileName بتبقى فاضية وممكن تسبب Exception لو ما اتأكدناش من OK." },
      { id: 18, ch: 8, type: "extra", q: "Which PictureBox.SizeMode scales an image to fit the box WITHOUT stretching or distorting it?", code: "pictureBox1.SizeMode = ???;", opts: ["Normal", "StretchImage", "Zoom", "AutoSize"], ans: 2, explain: "وضع Zoom بيحافظ على نسبة الطول للعرض (Aspect Ratio) عكس StretchImage اللي بيمط الصورة." },
      { id: 19, ch: 8, type: "slide", q: "From Ch08 Slide 35: What happens if you forget sr.Close() and fs.Close() after reading a file?", code: "StreamReader sr = new StreamReader(fs);\ntxt.Text = sr.ReadToEnd();\n// Missing Close()!", opts: ["Nothing happens", "The file stays locked in memory and may cause errors on next access", "The file is deleted", "Text is reversed"], ans: 1, explain: "لازم تقفل الـ StreamReader/StreamWriter والـ FileStream وإلا الملف هيفضل محجوز." },
      { id: 20, ch: 8, type: "extra", q: "Which FileMode adds new text to the end of an existing file without deleting its old content?", code: 'new FileStream("log.txt", FileMode.???, FileAccess.Write);', opts: ["Create", "Truncate", "Append", "CreateNew"], ans: 2, explain: "FileMode.Append بيكتب في نهاية الملف مع الاحتفاظ بالمحتوى القديم." }
    ];

    const state = {
      chFilter: "all",
      search: "",
      qType: "all",
      qCh: "all",
      answered: {},
      demo: {
        timerHandle: null,
        timerSec: 5,
        rbTimerHandle: null,
        pbVal: 20,
        pbDays: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        pbDayIdx: 0,
        comboItems: ["Red", "Blue", "Green"],
        fileText: "Hello IT202!\nSaved using System.IO StreamWriter."
      }
    };

    function showToast(msg) {
      const t = document.getElementById("toast");
      t.textContent = msg;
      t.classList.add("show");
      clearTimeout(t._timer);
      t._timer = setTimeout(() => t.classList.remove("show"), 2200);
    }

    function copyCode(id) {
      const tool = TOOLS.find(x => x.id === id);
      if (!tool) return;
      const raw = tool.codeLines.map(l => l.txt).join("\n");
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(raw).then(() => showToast("تم نسخ الكود بنجاح")).catch(() => fallbackCopy(raw));
      } else {
        fallbackCopy(raw);
      }
    }

    function fallbackCopy(text) {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        showToast("تم نسخ الكود بنجاح");
      } catch (e) {
        showToast("تعذر النسخ التلقائي");
      }
      document.body.removeChild(ta);
    }

    function escapeHtml(str) {
      return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }

    function buildWinFormBody(t) {
      switch (t.demoType) {
        case "form":
          return {
            title: "Form1",
            titleId: "wf1-title",
            capsId: "wf1-caps",
            bodyId: "wf1-body",
            body: `
              <div style="font-size:0.84rem;color:#333;text-align:center;">اضغط على الزرار أو جرب إخفاء الـ ControlBox</div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;">
                <button type="button" class="wf-ctrl-btn" data-demo="f1-click">Form1_Click<span class="design-badge">this</span></button>
                <button type="button" class="wf-ctrl-btn" data-demo="f1-ctrlbox">Toggle ControlBox</button>
              </div>
            `,
            status: "مثال سلايد 54 & 56: تغيير خصائص الفورم"
          };
        case "button":
          return {
            title: "Color Changer (Slide 75)",
            titleId: "wf2-title",
            bodyId: "wf2-body",
            body: `
              <div style="font-size:0.82rem;color:#222;">اختر لون خلفية الفورم:</div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;">
                <button type="button" class="wf-ctrl-btn" data-demo="btn-col" data-col="#FCA5A5" data-name="Red Theme">Red<span class="design-badge">btnRed</span></button>
                <button type="button" class="wf-ctrl-btn" data-demo="btn-col" data-col="#93C5FD" data-name="Blue Theme">Blue<span class="design-badge">btnBlue</span></button>
                <button type="button" class="wf-ctrl-btn" data-demo="btn-col" data-col="#86EFAC" data-name="Green Theme">Green<span class="design-badge">btnGreen</span></button>
              </div>
            `,
            status: "تطبيق Check Your Knowledge (سلايد 75)"
          };
        case "label":
          return {
            title: "Mini Word (Slide 90)",
            body: `
              <div id="wf3-lbl" style="font-size:1rem;padding:8px 14px;background:#FFF;border:1px solid #CCC;">Visual Programming (C#)<span class="design-badge">lblPreview</span></div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center;">
                <button type="button" class="wf-ctrl-btn" data-demo="lbl-bold"><strong>B</strong> Bold</button>
                <button type="button" class="wf-ctrl-btn" data-demo="lbl-italic"><em>I</em> Italic</button>
                <button type="button" class="wf-ctrl-btn" data-demo="lbl-blue">Blue</button>
                <button type="button" class="wf-ctrl-btn" data-demo="lbl-reset">Reset</button>
              </div>
            `,
            status: "تطبيق Mini Word لتنسيق Label"
          };
        case "textbox":
          return {
            title: "Calculator (Slide 87–89)",
            body: `
              <div style="display:flex;gap:6px;align-items:center;direction:ltr;">
                <input type="number" id="wf4-n1" class="wf-ctrl-input" value="12" style="width:68px;" aria-label="الرقم الأول" />
                <input type="number" id="wf4-n2" class="wf-ctrl-input" value="4" style="width:68px;" aria-label="الرقم الثاني" />
                <span id="wf4-res" style="padding:4px 10px;background:#DBEAFE;border:1px solid #0078D7;font-weight:700;min-width:54px;text-align:center;">= 16</span>
              </div>
              <div style="display:flex;gap:5px;flex-wrap:wrap;justify-content:center;direction:ltr;">
                <button type="button" class="wf-ctrl-btn" data-demo="calc" data-op="+">+</button>
                <button type="button" class="wf-ctrl-btn" data-demo="calc" data-op="-">-</button>
                <button type="button" class="wf-ctrl-btn" data-demo="calc" data-op="*">×</button>
                <button type="button" class="wf-ctrl-btn" data-demo="calc" data-op="/">÷</button>
                <button type="button" id="wf4-reset" class="wf-ctrl-btn" data-demo="calc" data-op="reset">RESET</button>
              </div>
            `,
            status: "تطبيق Calculator + RESET (Assignment 1)"
          };
        case "nav":
          return {
            title: "Form1",
            titleId: "wf5-title",
            winId: "wf5-win",
            bodyId: "wf5-body",
            body: `
              <div id="wf5-lbl" style="font-weight:700;font-size:0.95rem;">الشاشة الحالية: Form1</div>
              <button type="button" id="wf5-btn" class="wf-ctrl-btn" data-demo="nav-switch">Go to Form2 (Hide &amp; Show)<span class="design-badge">btnNext</span></button>
            `,
            status: "التنقل بين Form1 و Form2"
          };
        case "timer":
          return {
            title: "Splash Screen Timer (Slide 16)",
            body: `
              <div id="wf6-count" class="ltr" style="font-size:1.35rem;font-weight:700;color:#0078D7;">Moving in: 5s</div>
              <div style="display:flex;gap:8px;">
                <button type="button" class="wf-ctrl-btn" data-demo="t-start">timer1.Start()</button>
                <button type="button" class="wf-ctrl-btn" data-demo="t-stop">timer1.Stop()</button>
              </div>
            `,
            trayId: "wf6-tray",
            status: "مثال الانتقال التلقائي بعد 5 ثواني"
          };
        case "checkbox":
          return {
            title: "CheckBox Demo",
            body: `
              <div id="wf7-preview" style="font-size:0.95rem;padding:6px 12px;background:#FFF;border:1px solid #CCC;">Sample Text</div>
              <div style="display:flex;gap:14px;direction:ltr;">
                <label id="wf7-chk1" style="cursor:pointer;"><input type="checkbox" id="wf7-c1" /> Bold<span class="design-badge">chkBold</span></label>
                <label id="wf7-chk2" style="cursor:pointer;"><input type="checkbox" id="wf7-c2" /> Red Color<span class="design-badge">chkRed</span></label>
              </div>
            `,
            status: "اختيار متعدد في نفس الوقت"
          };
        case "radiobutton":
          return {
            title: "Check Your Knowledge (Slide 31)",
            body: `
              <div style="display:flex;gap:14px;direction:ltr;">
                <label id="wf8-rb1" style="cursor:pointer;"><input type="radio" name="wf8-r" value="1" checked /> 1 second</label>
                <label id="wf8-rb3" style="cursor:pointer;"><input type="radio" name="wf8-r" value="3" /> 3 seconds</label>
              </div>
              <button type="button" id="wf8-go" class="wf-ctrl-btn" data-demo="rb-go">Start Timer → Form2</button>
              <div id="wf8-msg" style="font-size:0.8rem;color:#059669;font-weight:700;">اختر المدة واضغط Start</div>
            `,
            status: "تمرين سلايد 31: RadioButton + Timer"
          };
        case "menustrip":
          return {
            title: "MenuStrip App (Slide 43)",
            bodyId: "wf9-body",
            body: `
              <div id="wf9-bar" style="position:absolute;top:0;left:0;right:0;background:#F8F9FA;border-bottom:1px solid #CCC;display:flex;gap:2px;padding:2px 6px;direction:ltr;">
                <button type="button" class="wf-ctrl-btn" style="padding:2px 8px;border:none;background:transparent;" data-demo="ms-col" data-col="#FCA5A5">Red</button>
                <button type="button" class="wf-ctrl-btn" style="padding:2px 8px;border:none;background:transparent;" data-demo="ms-col" data-col="#93C5FD">Blue</button>
                <button type="button" class="wf-ctrl-btn" style="padding:2px 8px;border:none;background:transparent;" data-demo="ms-col" data-col="#86EFAC">Green</button>
                <button type="button" class="wf-ctrl-btn" style="padding:2px 8px;border:none;background:transparent;" data-demo="ms-col" data-col="#F0F0F0">Reset</button>
              </div>
              <div style="margin-top:22px;font-size:0.84rem;color:#333;">اضغط على عناصر القائمة العلوية لتغيير لون الفورم</div>
            `,
            status: "شريط القوائم العلوي MenuStrip"
          };
        case "contextmenu":
          return {
            title: "ContextMenuStrip (Slide 52)",
            body: `
              <button type="button" id="wf10-btn" class="wf-ctrl-btn" data-demo="ctx-open">button1 (اضغط كليك يمين أو عادي)<span class="design-badge">button1</span></button>
              <div id="wf10-menu" style="display:none;background:#FFF;border:1px solid #666;box-shadow:3px 3px 8px rgba(0,0,0,0.2);padding:3px;direction:ltr;min-width:130px;">
                <button type="button" class="wf-ctrl-btn" style="display:block;width:100%;text-align:left;border:none;background:#FFF;" data-demo="ctx-col" data-col="#EF4444">Red</button>
                <button type="button" class="wf-ctrl-btn" style="display:block;width:100%;text-align:left;border:none;background:#FFF;" data-demo="ctx-col" data-col="#22C55E">Green</button>
                <button type="button" class="wf-ctrl-btn" style="display:block;width:100%;text-align:left;border:none;background:#FFF;" data-demo="ctx-col" data-col="#3B82F6">Blue</button>
                <button type="button" class="wf-ctrl-btn" style="display:block;width:100%;text-align:left;border:none;background:#FFF;" data-demo="ctx-col" data-col="#FACC15">Yellow</button>
              </div>
            `,
            status: "تمرين سلايد 52–57: قائمة الكليك يمين"
          };
        case "combobox":
          return {
            title: "Choose a Color (Slide 70)",
            bodyId: "wf11-body",
            body: `
              <select id="wf11-cmb" class="wf-ctrl-select" style="width:82%;direction:ltr;">
                <option value="#F0F0F0">Choose a Color...</option>
                <option value="#FCA5A5">Red</option>
                <option value="#93C5FD">Blue</option>
                <option value="#86EFAC">Green</option>
                <option value="#FDE047">Yellow</option>
              </select>
              <div style="font-size:0.8rem;color:#333;">SelectedIndexChanged يغير لون الفورم فوراً</div>
            `,
            status: "مثال سلايد 66–70: ComboBox Colors"
          };
        case "combobox2":
          return {
            title: "ComboBox Add/Remove (Ch07)",
            body: `
              <select id="wf12-cmb" class="wf-ctrl-select" style="width:82%;direction:ltr;">
                ${state.demo.comboItems.map(x => `<option value="${x}">${x}</option>`).join("")}
              </select>
              <div style="display:flex;gap:6px;direction:ltr;">
                <input type="text" id="wf12-inp" class="wf-ctrl-input" placeholder="New item..." style="width:115px;" />
                <button type="button" id="wf12-add" class="wf-ctrl-btn" data-demo="c12-add">Add</button>
                <button type="button" id="wf12-rem" class="wf-ctrl-btn" data-demo="c12-rem">Remove</button>
              </div>
            `,
            status: "إضافة وحذف عناصر القائمة برمجياً"
          };
        case "progressbar":
          return {
            title: "Days & ProgressBar (Slide 34)",
            body: `
              <div id="wf13-pb" style="width:86%;height:20px;background:#E6E6E6;border:1px solid #BCBCBC;overflow:hidden;direction:ltr;">
                <div id="wf13-fill" style="width:0%;height:100%;background:var(--wf-green);transition:width 0.25s ease;"></div>
              </div>
              <div style="display:flex;gap:8px;align-items:center;direction:ltr;">
                <select id="wf13-cmb" class="wf-ctrl-select" style="width:130px;"><option>Days...</option></select>
                <button type="button" id="wf13-btn" class="wf-ctrl-btn" data-demo="pb-add">Add Day + Step</button>
              </div>
            `,
            status: "تمرين سلايد 34: إضافة أيام الأسبوع + PerformStep()"
          };
        case "tooltip":
          return {
            title: "ToolTip Balloon (Slide 33)",
            body: `
              <div id="wf14-tip" style="display:none;background:#FFFFE1;border:1px solid #767676;border-radius:6px;padding:6px 10px;font-size:0.78rem;box-shadow:2px 2px 6px rgba(0,0,0,0.18);direction:ltr;">
                <strong>ℹ️ Help:</strong> Click to save your changes
              </div>
              <button type="button" id="wf14-btn" class="wf-ctrl-btn" data-demo="tip-btn">Hover / Click Save<span class="design-badge">btnSave</span></button>
            `,
            trayId: "wf14-tray",
            status: "بالونة ToolTip مع أيقونة وعنوان"
          };
        case "panel":
          return {
            title: "Panel Container",
            body: `
              <div id="wf15-panel" style="border:1px solid #888;padding:10px 14px;background:#FFF;display:flex;gap:8px;align-items:center;">
                <button type="button" id="wf15-b1" class="wf-ctrl-btn">Save</button>
                <button type="button" id="wf15-b2" class="wf-ctrl-btn">Edit</button>
                <input type="text" id="wf15-t1" class="wf-ctrl-input" value="Data" style="width:70px;" aria-label="حقل تجريبي" />
              </div>
              <label style="font-size:0.82rem;cursor:pointer;direction:ltr;"><input type="checkbox" id="wf15-chk" checked /> panel1.Enabled</label>
            `,
            status: "التحكم الجماعي في عناصر الـ Panel"
          };
        case "groupbox":
          return {
            title: "GroupBox Separation",
            body: `
              <div style="display:flex;gap:10px;width:100%;justify-content:center;direction:ltr;">
                <fieldset id="wf16-g1" style="border:1px solid #999;padding:6px 10px;margin:0;">
                  <legend style="font-size:0.76rem;color:#0046D5;">Gender</legend>
                  <label style="display:block;font-size:0.8rem;"><input type="radio" name="g16" checked /> Male</label>
                  <label style="display:block;font-size:0.8rem;"><input type="radio" name="g16" /> Female</label>
                </fieldset>
                <fieldset id="wf16-g2" style="border:1px solid #999;padding:6px 10px;margin:0;">
                  <legend style="font-size:0.76rem;color:#0046D5;">Payment</legend>
                  <label style="display:block;font-size:0.8rem;"><input type="radio" name="p16" checked /> Cash</label>
                  <label style="display:block;font-size:0.8rem;"><input type="radio" name="p16" /> Card</label>
                </fieldset>
              </div>
            `,
            status: "فصل مجموعات RadioButton داخل GroupBox"
          };
        case "tabcontrol":
          return {
            title: "TabControl (Dock = Fill)",
            body: `
              <div id="wf17-tabs" style="width:100%;direction:ltr;">
                <div style="display:flex;gap:2px;border-bottom:1px solid #888;">
                  <button type="button" class="wf-ctrl-btn" style="border-bottom:none;background:#FFF;" data-demo="tc-tab" data-idx="0">Books</button>
                  <button type="button" class="wf-ctrl-btn" style="border-bottom:none;" data-demo="tc-tab" data-idx="1">Members</button>
                  <button type="button" class="wf-ctrl-btn" style="border-bottom:none;" data-demo="tc-tab" data-idx="2">Reports</button>
                </div>
                <div id="wf17-pane" style="background:#FFF;border:1px solid #888;border-top:none;padding:14px;font-size:0.84rem;direction:rtl;">
                  صفحة 1: إدارة الكتب (إضافة / تعديل / بحث)
                </div>
              </div>
            `,
            status: "التنقل بين TabPages داخل نفس النافذة"
          };
        case "openfile":
          return {
            title: "OpenFileDialog (Slide 9–13)",
            body: `
              <div style="display:flex;gap:8px;direction:ltr;">
                <button type="button" id="wf18-btn" class="wf-ctrl-btn" data-demo="ofd-ok">Browse (OK)</button>
                <button type="button" class="wf-ctrl-btn" data-demo="ofd-cancel">Browse (Cancel)</button>
              </div>
              <div id="wf18-lbl" class="ltr" style="font-size:0.78rem;padding:6px 10px;background:#FFF;border:1px solid #CCC;width:92%;text-align:center;">Waiting for Browse...</div>
            `,
            trayId: "wf18-tray",
            status: "تجربة حالتي DialogResult.OK و Cancel"
          };
        case "savefile":
          return {
            title: "SaveFileDialog (Slide 18)",
            body: `
              <button type="button" id="wf19-btn" class="wf-ctrl-btn" data-demo="sfd-save">Save Background Image...</button>
              <div id="wf19-out" class="ltr" style="font-size:0.78rem;color:#059669;font-weight:700;text-align:center;">Filter: JPEG (*.jpg) | BMP (*.bmp)</div>
            `,
            trayId: "wf19-tray",
            status: "حفظ الملف على مسار saveFileDialog1.FileName"
          };
        case "picturebox":
          return {
            title: "ImageViewer (Slide 30)",
            body: `
              <div id="wf20-box" style="width:156px;height:82px;border:2px inset #999;background:#FFF;display:flex;align-items:center;justify-content:center;overflow:hidden;">
                <svg id="wf20-svg" width="84" height="52" viewBox="0 0 84 52" style="transition:transform 0.25s ease;">
                  <rect width="84" height="52" fill="#DBEAFE"></rect>
                  <circle cx="22" cy="17" r="7" fill="#F59E0B"></circle>
                  <polygon points="4,50 32,22 52,40 66,28 82,50" fill="#059669"></polygon>
                </svg>
              </div>
              <div id="wf20-modes" style="display:flex;gap:5px;direction:ltr;">
                <button type="button" class="wf-ctrl-btn" data-demo="pb-mode" data-m="Normal">Normal</button>
                <button type="button" class="wf-ctrl-btn" data-demo="pb-mode" data-m="Zoom">Zoom</button>
                <button type="button" class="wf-ctrl-btn" data-demo="pb-mode" data-m="StretchImage">Stretch</button>
              </div>
            `,
            status: "تطبيق ImageViewer وتجربة SizeMode"
          };
        case "fileio":
          return {
            title: "File Read/Write (Slide 35)",
            body: `
              <textarea id="wf21-txt" class="wf-ctrl-input" rows="2" style="width:92%;resize:none;" aria-label="محتوى الملف النصي">${state.demo.fileText}</textarea>
              <div style="display:flex;gap:6px;direction:ltr;">
                <button type="button" class="wf-ctrl-btn" data-demo="io-w">Write (Save)</button>
                <button type="button" class="wf-ctrl-btn" data-demo="io-clear">Clear Box</button>
                <button type="button" id="wf21-read" class="wf-ctrl-btn" data-demo="io-r">ReadToEnd()</button>
              </div>
              <div id="wf21-status" class="ltr" style="font-size:0.75rem;color:#059669;font-weight:700;">sr.Close(); fs.Close(); ✓</div>
            `,
            status: "القراءة والكتابة عبر FileStream"
          };
        default:
          return { title: t.name, body: "Preview", status: "" };
      }
    }

    function renderTools() {
      const container = document.getElementById("toolsContainer");
      const q = state.search.trim().toLowerCase();
      const filtered = TOOLS.filter(t => {
        const chOk = state.chFilter === "all" || t.ch === Number(state.chFilter);
        if (!chOk) return false;
        if (!q) return true;
        const hay = `${t.name} ${t.ar} ${t.what} ${t.clarify} ${t.props.join(" ")} ${t.events.join(" ")} ${t.methods.join(" ")}`.toLowerCase();
        return hay.includes(q);
      });

      if (!filtered.length) {
        container.innerHTML = `<div class="tool-card" style="padding:28px;text-align:center;">لا توجد نتائج مطابقة. جرب البحث بـ <code class="ltr">Timer</code> أو <code class="ltr">Zoom</code> أو <code class="ltr">Filter</code>.</div>`;
        return;
      }

      let html = "";
      let currentCh = null;

      filtered.forEach(t => {
        if (t.ch !== currentCh) {
          currentCh = t.ch;
          html += `
            <div class="chapter-banner ch-${currentCh}">
              <h2>${CHAPTER_NAMES[currentCh]}</h2>
              <span class="chapter-pill">CHAPTER 0${currentCh}</span>
            </div>
          `;
        }

        const wf = buildWinFormBody(t);
        html += `
          <article class="tool-card ch-${t.ch}" data-tool-id="${t.id}">
            <div class="tool-header">
              <div class="tool-title-wrap">
                <span class="tool-num">${String(t.id).padStart(2, "0")}</span>
                <div>
                  <h3 class="tool-name">${t.name}</h3>
                  <div class="tool-ar-name">${t.ar}</div>
                </div>
              </div>
              <span class="chapter-tag">Chapter ${t.ch}</span>
            </div>

            <div class="tool-content">
              <div class="explain-grid">
                <div class="explain-box">
                  <h4>💡 بتعمل إيه باختصار؟</h4>
                  <p>${t.what}</p>
                </div>
                <div class="explain-box clarify">
                  <h4>⚠️ حتة مهمة / توضيح من السلايدات</h4>
                  <p>${t.clarify}</p>
                </div>
              </div>

              <div class="specs-wrap">
                <div class="spec-row">
                  <span class="spec-label prop">Properties</span>
                  ${t.props.map(p => `<span class="token-chip">${p}</span>`).join("")}
                </div>
                <div class="spec-row">
                  <span class="spec-label ev">Events</span>
                  ${t.events.map(e => `<span class="token-chip">${e}</span>`).join("")}
                </div>
                <div class="spec-row">
                  <span class="spec-label fn">Methods</span>
                  ${t.methods.map(m => `<span class="token-chip">${m}</span>`).join("")}
                </div>
              </div>

              <div class="studio-split">
                <div class="code-panel">
                  <div class="panel-bar">
                    <span class="vs-file-tab"><span class="vs-cs-dot"></span>Form1.cs — C# Code</span>
                    <button type="button" class="copy-btn" data-copy-id="${t.id}">نسخ الكود</button>
                  </div>
                  <div class="code-lines">
                    ${t.codeLines.map((line, i) => `
                      <div class="code-line ${line.spot ? "mapped" : ""}" ${line.spot ? `data-spot="${line.spot}"` : ""}>
                        <span class="ln">${i + 1}</span>
                        <span>${escapeHtml(line.txt)}</span>
                        ${line.tag ? `<span class="line-tag">${line.tag}</span>` : ""}
                      </div>
                    `).join("")}
                  </div>
                  <div class="code-explain"><strong>الكود ده بيعمل إيه؟</strong> ${t.codeExplain}</div>
                </div>

                <div class="vs-designer-shell" id="vs-shell-${t.id}">
                  <div class="vs-top-chrome">
                    <span>Form1.cs [WinForms]</span>
                    <div class="mode-switch">
                      <button type="button" class="mode-btn active" data-mode="run" data-shell="${t.id}">▶ Run</button>
                      <button type="button" class="mode-btn" data-mode="design" data-shell="${t.id}">❖ Design</button>
                    </div>
                  </div>
                  <div class="vs-stage">
                    <div class="winform-window" ${wf.winId ? `id="${wf.winId}"` : ""}>
                      <div class="wf-win-bar">
                        <div class="wf-win-title" ${wf.titleId ? `id="${wf.titleId}"` : ""}>
                          <span class="wf-app-icon"><i></i><i></i><i></i><i></i></span>
                          <span>${wf.title}</span>
                        </div>
                        <div class="wf-caption-btns" ${wf.capsId ? `id="${wf.capsId}"` : ""}>
                          <span class="wf-cap">—</span>
                          <span class="wf-cap">□</span>
                          <span class="wf-cap x">×</span>
                        </div>
                      </div>
                      <div class="wf-body" ${wf.bodyId ? `id="${wf.bodyId}"` : ""}>
                        ${wf.body}
                      </div>
                    </div>
                    ${t.tray ? `<div class="vs-tray" ${wf.trayId ? `id="${wf.trayId}"` : ""}><span class="tray-chip">${t.tray}</span><span style="color:#64748B;">Component Tray</span></div>` : ""}
                  </div>
                  <div class="wf-status-bar">
                    <span>${wf.status}</span>
                    <span class="wf-pill">WinForms UI</span>
                  </div>
                </div>
              </div>

              <div class="tool-takeaway">
                <div>
                  <strong>🛠️ أعملها إزاي في Visual Studio؟</strong>
                  <span>${t.how}</span>
                </div>
                <div>
                  <strong>🎯 بتفيدني في إيه؟</strong>
                  <span>${t.benefit}</span>
                </div>
              </div>
            </div>
          </article>
        `;
      });

      container.innerHTML = html;
      attachAllInteractions();
    }

    function attachAllInteractions() {

      document.querySelectorAll("[data-copy-id]").forEach(btn => {
        btn.addEventListener("click", () => copyCode(Number(btn.dataset.copyId)));
      });

      document.querySelectorAll(".mode-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          const shell = document.getElementById(`vs-shell-${btn.dataset.shell}`);
          if (!shell) return;
          shell.querySelectorAll(".mode-btn").forEach(b => b.classList.remove("active"));
          btn.classList.add("active");
          shell.classList.toggle("design-mode", btn.dataset.mode === "design");
        });
      });

      document.querySelectorAll(".code-line.mapped").forEach(line => {
        const targetId = line.dataset.spot;
        const toggleSpot = (on) => {
          line.classList.toggle("active-line", on);
          const el = document.getElementById(targetId);
          if (el) el.classList.toggle("spot-highlight", on);
        };
        line.addEventListener("mouseenter", () => toggleSpot(true));
        line.addEventListener("mouseleave", () => toggleSpot(false));
        line.addEventListener("click", () => {
          const el = document.getElementById(targetId);
          if (el) {
            el.classList.add("spot-highlight");
            setTimeout(() => el.classList.remove("spot-highlight"), 1400);
          }
        });
      });

      const f1Click = document.querySelector('[data-demo="f1-click"]');
      if (f1Click) {
        f1Click.addEventListener("click", () => {
          document.getElementById("wf1-body").style.background = "#BAE6FD";
          document.getElementById("wf1-title").querySelector("span:last-child").textContent = "Welcome to IT202";
        });
      }
      const f1Ctrl = document.querySelector('[data-demo="f1-ctrlbox"]');
      if (f1Ctrl) {
        f1Ctrl.addEventListener("click", () => {
          const caps = document.getElementById("wf1-caps");
          caps.style.visibility = caps.style.visibility === "hidden" ? "visible" : "hidden";
        });
      }

      document.querySelectorAll('[data-demo="btn-col"]').forEach(b => {
        b.addEventListener("click", () => {
          document.getElementById("wf2-body").style.background = b.dataset.col;
          document.getElementById("wf2-title").querySelector("span:last-child").textContent = b.dataset.name;
        });
      });

      const lbl3 = document.getElementById("wf3-lbl");
      if (lbl3) {
        document.querySelector('[data-demo="lbl-bold"]').addEventListener("click", () => { lbl3.style.fontWeight = lbl3.style.fontWeight === "700" ? "400" : "700"; });
        document.querySelector('[data-demo="lbl-italic"]').addEventListener("click", () => { lbl3.style.fontStyle = lbl3.style.fontStyle === "italic" ? "normal" : "italic"; });
        document.querySelector('[data-demo="lbl-blue"]').addEventListener("click", () => { lbl3.style.color = "#1D4ED8"; });
        document.querySelector('[data-demo="lbl-reset"]').addEventListener("click", () => { lbl3.style.fontWeight = "400"; lbl3.style.fontStyle = "normal"; lbl3.style.color = "#000"; });
      }

      document.querySelectorAll('[data-demo="calc"]').forEach(btn => {
        btn.addEventListener("click", () => {
          const op = btn.dataset.op;
          const n1El = document.getElementById("wf4-n1");
          const n2El = document.getElementById("wf4-n2");
          const resEl = document.getElementById("wf4-res");
          if (op === "reset") { n1El.value = ""; n2El.value = ""; resEl.textContent = "= 0"; return; }
          const a = parseFloat(n1El.value || "0");
          const b = parseFloat(n2El.value || "0");
          let r = 0;
          if (op === "+") r = a + b;
          else if (op === "-") r = a - b;
          else if (op === "*") r = a * b;
          else if (op === "/") r = b !== 0 ? +(a / b).toFixed(2) : "Err";
          resEl.textContent = "= " + r;
        });
      });

      const navBtn = document.querySelector('[data-demo="nav-switch"]');
      if (navBtn) {
        navBtn.addEventListener("click", () => {
          const tEl = document.getElementById("wf5-title").querySelector("span:last-child");
          const lbl = document.getElementById("wf5-lbl");
          const body = document.getElementById("wf5-body");
          const isF2 = tEl.textContent === "Form2";
          tEl.textContent = isF2 ? "Form1" : "Form2";
          lbl.textContent = isF2 ? "الشاشة الحالية: Form1" : "الشاشة الحالية: Form2 (Form1 Hidden)";
          body.style.background = isF2 ? "#F0F0F0" : "#D1FAE5";
          navBtn.textContent = isF2 ? "Go to Form2 (Hide & Show)" : "Back to Form1";
        });
      }

      const tStart = document.querySelector('[data-demo="t-start"]');
      const tStop = document.querySelector('[data-demo="t-stop"]');
      if (tStart && tStop) {
        tStart.addEventListener("click", () => {
          clearInterval(state.demo.timerHandle);
          state.demo.timerSec = 5;
          const el = document.getElementById("wf6-count");
          el.textContent = "Moving in: 5s";
          state.demo.timerHandle = setInterval(() => {
            state.demo.timerSec -= 1;
            if (state.demo.timerSec <= 0) {
              clearInterval(state.demo.timerHandle);
              el.textContent = "Opened Form2! (timer1.Stop())";
            } else {
              el.textContent = `Moving in: ${state.demo.timerSec}s`;
            }
          }, 1000);
        });
        tStop.addEventListener("click", () => {
          clearInterval(state.demo.timerHandle);
          document.getElementById("wf6-count").textContent = "Timer Stopped";
        });
      }

      const c1 = document.getElementById("wf7-c1");
      const c2 = document.getElementById("wf7-c2");
      if (c1 && c2) {
        const upd = () => {
          const p = document.getElementById("wf7-preview");
          p.style.fontWeight = c1.checked ? "700" : "400";
          p.style.color = c2.checked ? "#DC2626" : "#000";
        };
        c1.addEventListener("change", upd);
        c2.addEventListener("change", upd);
      }

      const rbGo = document.querySelector('[data-demo="rb-go"]');
      if (rbGo) {
        rbGo.addEventListener("click", () => {
          clearTimeout(state.demo.rbTimerHandle);
          const sel = document.querySelector('input[name="wf8-r"]:checked').value;
          const msg = document.getElementById("wf8-msg");
          msg.textContent = `انتظار ${sel} ثانية (Interval = ${Number(sel) * 1000}ms)...`;
          state.demo.rbTimerHandle = setTimeout(() => {
            msg.textContent = `تم الانتقال إلى Form2 بعد ${sel} ثانية ✓`;
          }, Number(sel) * 1000);
        });
      }

      document.querySelectorAll('[data-demo="ms-col"]').forEach(b => {
        b.addEventListener("click", () => {
          document.getElementById("wf9-body").style.background = b.dataset.col;
        });
      });

      const ctxBtn = document.querySelector('[data-demo="ctx-open"]');
      const ctxMenu = document.getElementById("wf10-menu");
      if (ctxBtn && ctxMenu) {
        const openM = (e) => { e.preventDefault(); ctxMenu.style.display = ctxMenu.style.display === "none" ? "block" : "none"; };
        ctxBtn.addEventListener("contextmenu", openM);
        ctxBtn.addEventListener("click", openM);
        document.querySelectorAll('[data-demo="ctx-col"]').forEach(c => {
          c.addEventListener("click", () => {
            ctxBtn.style.background = c.dataset.col;
            ctxBtn.style.color = c.dataset.col === "#FACC15" ? "#000" : "#FFF";
            ctxMenu.style.display = "none";
          });
        });
      }

      const cmb11 = document.getElementById("wf11-cmb");
      if (cmb11) {
        cmb11.addEventListener("change", () => {
          document.getElementById("wf11-body").style.background = cmb11.value;
        });
      }

      const c12Add = document.querySelector('[data-demo="c12-add"]');
      const c12Rem = document.querySelector('[data-demo="c12-rem"]');
      if (c12Add && c12Rem) {
        c12Add.addEventListener("click", () => {
          const inp = document.getElementById("wf12-inp");
          const sel = document.getElementById("wf12-cmb");
          const v = inp.value.trim();
          if (!v) { showToast("اكتب اسم العنصر الأول"); return; }
          const o = document.createElement("option");
          o.value = v; o.textContent = v;
          sel.appendChild(o); sel.value = v; inp.value = "";
        });
        c12Rem.addEventListener("click", () => {
          const sel = document.getElementById("wf12-cmb");
          if (sel.selectedIndex >= 0) sel.remove(sel.selectedIndex);
        });
      }

      const pbAdd = document.querySelector('[data-demo="pb-add"]');
      if (pbAdd) {
        pbAdd.addEventListener("click", () => {
          const cmb = document.getElementById("wf13-cmb");
          const fill = document.getElementById("wf13-fill");
          if (state.demo.pbDayIdx >= state.demo.pbDays.length) {
            state.demo.pbDayIdx = 0;
            cmb.innerHTML = "<option>Days...</option>";
            fill.style.width = "0%";
            return;
          }
          const day = state.demo.pbDays[state.demo.pbDayIdx++];
          const opt = document.createElement("option");
          opt.textContent = day; cmb.appendChild(opt); cmb.value = day;
          fill.style.width = Math.round((state.demo.pbDayIdx / state.demo.pbDays.length) * 100) + "%";
        });
      }

      const tipBtn = document.querySelector('[data-demo="tip-btn"]');
      const tipEl = document.getElementById("wf14-tip");
      if (tipBtn && tipEl) {
        tipBtn.addEventListener("mouseenter", () => { tipEl.style.display = "block"; });
        tipBtn.addEventListener("mouseleave", () => { tipEl.style.display = "none"; });
        tipBtn.addEventListener("click", () => { tipEl.style.display = tipEl.style.display === "none" ? "block" : "none"; });
      }

      const pChk = document.getElementById("wf15-chk");
      if (pChk) {
        pChk.addEventListener("change", () => {
          const en = pChk.checked;
          ["wf15-b1", "wf15-b2", "wf15-t1"].forEach(id => { document.getElementById(id).disabled = !en; });
          document.getElementById("wf15-panel").style.opacity = en ? "1" : "0.45";
        });
      }

      const tcTexts = [
        "صفحة 1: إدارة الكتب (إضافة / تعديل / بحث)",
        "صفحة 2: بيانات الطلاب والمستعيرين",
        "صفحة 3: تقارير الكتب المتأخرة والغرامات"
      ];
      document.querySelectorAll('[data-demo="tc-tab"]').forEach(b => {
        b.addEventListener("click", () => {
          document.querySelectorAll('[data-demo="tc-tab"]').forEach(x => { x.style.background = "#E1E1E1"; });
          b.style.background = "#FFFFFF";
          document.getElementById("wf17-pane").textContent = tcTexts[Number(b.dataset.idx)];
        });
      });

      const ofdOk = document.querySelector('[data-demo="ofd-ok"]');
      const ofdCancel = document.querySelector('[data-demo="ofd-cancel"]');
      if (ofdOk && ofdCancel) {
        ofdOk.addEventListener("click", () => { document.getElementById("wf18-lbl").textContent = "C:\\Projects\\IT202\\Lecture_Notes.pdf"; });
        ofdCancel.addEventListener("click", () => { document.getElementById("wf18-lbl").textContent = "No file selected!"; });
      }

      const sfdBtn = document.querySelector('[data-demo="sfd-save"]');
      if (sfdBtn) {
        sfdBtn.addEventListener("click", () => { document.getElementById("wf19-out").textContent = "Saved -> C:\\Projects\\IT202\\form_bg.jpg ✓"; });
      }

      document.querySelectorAll('[data-demo="pb-mode"]').forEach(b => {
        b.addEventListener("click", () => {
          const svg = document.getElementById("wf20-svg");
          if (b.dataset.m === "Normal") svg.style.transform = "scale(0.85)";
          else if (b.dataset.m === "Zoom") svg.style.transform = "scale(1.35)";
          else svg.style.transform = "scale(1.9, 1.55)";
        });
      });

      const ioW = document.querySelector('[data-demo="io-w"]');
      const ioC = document.querySelector('[data-demo="io-clear"]');
      const ioR = document.querySelector('[data-demo="io-r"]');
      if (ioW && ioC && ioR) {
        ioW.addEventListener("click", () => {
          state.demo.fileText = document.getElementById("wf21-txt").value;
          document.getElementById("wf21-status").textContent = "StreamWriter.Write() & Close() ✓";
          showToast("تم الحفظ في المحاكاة وإغلاق الـ Stream");
        });
        ioC.addEventListener("click", () => { document.getElementById("wf21-txt").value = ""; });
        ioR.addEventListener("click", () => {
          document.getElementById("wf21-txt").value = state.demo.fileText;
          document.getElementById("wf21-status").textContent = "StreamReader.ReadToEnd() & Close() ✓";
        });
      }
    }

    function renderQuiz() {
      const container = document.getElementById("quizContainer");
      const filtered = QUIZ_QUESTIONS.filter(q => {
        const tOk = state.qType === "all" || q.type === state.qType;
        const cOk = state.qCh === "all" || q.ch === Number(state.qCh);
        return tOk && cOk;
      });

      document.getElementById("quizTotal").textContent = filtered.length;
      let score = 0;
      let answeredCount = 0;
      filtered.forEach(q => {
        if (state.answered[q.id] !== undefined) answeredCount += 1;
        if (state.answered[q.id] === q.ans) score += 1;
      });
      document.getElementById("quizScore").textContent = score;
      const pct = filtered.length ? Math.round((answeredCount / filtered.length) * 100) : 0;
      document.getElementById("quizProgressFill").style.width = pct + "%";

      container.innerHTML = filtered.map((q, idx) => {
        const userAns = state.answered[q.id];
        const hasAns = userAns !== undefined;
        const isCorrect = userAns === q.ans;
        return `
          <div class="quiz-card">
            <div class="quiz-meta">
              <span class="q-type ${q.type}">${q.type === "slide" ? "من أسئلة وتمارين السلايدات" : "سؤال إضافي للتدريب"}</span>
              <span class="chapter-tag">Chapter ${q.ch} · Q${idx + 1}</span>
            </div>
            <p class="q-question">${q.q}</p>
            ${q.code ? `<pre class="q-code">${escapeHtml(q.code)}</pre>` : ""}
            <div class="q-options">
              ${q.opts.map((opt, oIdx) => {
                let cls = "q-opt";
                if (hasAns) {
                  if (oIdx === q.ans) cls += " correct";
                  else if (oIdx === userAns) cls += " wrong";
                }
                return `<button type="button" class="${cls}" data-qid="${q.id}" data-oidx="${oIdx}" ${hasAns ? "disabled" : ""}>${String.fromCharCode(65 + oIdx)}. ${opt}</button>`;
              }).join("")}
            </div>
            <div class="q-feedback ${hasAns ? "show " + (isCorrect ? "ok" : "bad") : ""}">
              <strong>${isCorrect ? "إجابة صحيحة ✓" : "إجابة غير صحيحة ✕"}</strong> — ${q.explain}
            </div>
          </div>
        `;
      }).join("");

      document.querySelectorAll(".q-opt").forEach(btn => {
        btn.addEventListener("click", () => {
          state.answered[Number(btn.dataset.qid)] = Number(btn.dataset.oidx);
          renderQuiz();
        });
      });
    }

    function renderSummaryTable() {
      document.getElementById("summaryTableBody").innerHTML = TOOLS.map(t => `
        <tr>
          <td><strong class="ltr">${t.name}</strong><br><span style="font-size:0.82rem;color:var(--muted);">${t.ar}</span></td>
          <td><span class="chapter-tag">Ch ${t.ch}</span></td>
          <td>${t.benefit}</td>
          <td><code class="ltr">${t.props[0] || ""}</code> · <code class="ltr">${t.methods[0] || t.events[0] || ""}</code></td>
        </tr>
      `).join("");
    }

    document.querySelectorAll("[data-view]").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-view]").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        document.querySelectorAll(".view-panel").forEach(p => p.classList.remove("active"));
        document.getElementById(btn.dataset.view).classList.add("active");
      });
    });

    document.querySelectorAll("[data-ch]").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-ch]").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        state.chFilter = btn.dataset.ch;
        renderTools();
      });
    });

    document.getElementById("toolSearch").addEventListener("input", (e) => {
      state.search = e.target.value;
      renderTools();
    });

    document.querySelectorAll("[data-qfilter]").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-qfilter]").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        state.qType = btn.dataset.qfilter;
        renderQuiz();
      });
    });

    document.querySelectorAll("[data-qch]").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-qch]").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        state.qCh = btn.dataset.qch;
        renderQuiz();
      });
    });

    document.getElementById("resetQuizBtn").addEventListener("click", () => {
      state.answered = {};
      renderQuiz();
      showToast("تمت إعادة الاختبار");
    });

    document.querySelectorAll("[data-jump-view]").forEach(btn => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.jumpView;
        document.querySelectorAll("[data-view]").forEach(b => b.classList.toggle("active", b.dataset.view === target));
        document.querySelectorAll(".view-panel").forEach(p => p.classList.toggle("active", p.id === target));
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    document.getElementById("backToTopBtn").addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    renderTools();
    renderQuiz();
    renderSummaryTable();
