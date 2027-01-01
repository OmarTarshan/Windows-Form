const CHAPTER_NAMES = {
  5: "Chapter 5 (Lecture 1) — الأساسيات وبناء الواجهة الأولى",
  6: "Chapter 6 (Lecture 3) — التنقل، المؤقت، الاختيارات، والقوائم",
  7: "Chapter 7 (Lecture 4) — الحاويات، التبويبات، ومؤشرات التقدم",
  8: "Chapter 8 (Lecture 5) — الصور، مربعات الحوار، والملفات",
  9: "Chapter 9 (Lecture 6) — قواعد البيانات و Entity Framework (CRUD)"
};

const GLOSSARY = {
  "Name": "الاسم البرمجي للعنصر جوه الكود (مثلاً btnSave أو txtName)، ولا يظهر للمستخدم.",
  "BackColor": "لون خلفية العنصر أو الفورم (مثلاً Color.LightBlue).",
  "BackgroundImage": "صورة توضع كخلفية للفورم أو الزر.",
  "BackgroundImageLayout": "طريقة عرض صورة الخلفية: Stretch تمطها، Zoom تحافظ على أبعادها، Tile تكررها، Center في المنتصف.",
  "ControlBox": "لو false بتخفي أزرار الإغلاق والتكبير والتصغير (× □ —) من شريط الفورم.",
  "Cursor": "شكل مؤشر الماوس لما يقف على العنصر (زي شكل اليد Hand أو السهم).",
  "Enabled": "لو false العنصر يظهر باهت وما يقبلش ضغط أو كتابة من المستخدم.",
  "Font": "نوع وحجم ونمط الخط (عريض Bold، مائل Italic).",
  "ForeColor": "لون النص المكتوب داخل العنصر.",
  "FormBorderStyle": "شكل إطار الفورم وهل يقبل تغيير الحجم أم لا (FixedSingle, None, Sizable).",
  "Icon": "الأيقونة الصغيرة اللي بتظهر جنب عنوان الفورم في الشريط العلوي (امتدادها .ico).",
  "Locked": "تثبيت العنصر في الـ Designer عشان ما يتحركش بالغلط أثناء التصميم.",
  "MaximizeBox": "إظهار أو إخفاء زر التكبير في أعلى الفورم.",
  "MinimizeBox": "إظهار أو إخفاء زر التصغير في أعلى الفورم.",
  "Opacity": "درجة شفافية الفورم: في الـ Designer من 0% لـ 100%، وفي الكود من 0.0 لـ 1.0.",
  "ShowInTaskbar": "تحديد ما إذا كانت أيقونة الفورم تظهر في شريط المهام أسفل الشاشة أم لا.",
  "Size": "عرض وارتفاع العنصر بالبيكسل (Width, Height).",
  "StartPosition": "مكان ظهور الفورم أول ما يشتغل البرنامج (CenterScreen بتخليه في نص الشاشة).",
  "Text": "النص الظاهر للمستخدم على العنصر أو عنوان الفورم فوق.",
  "TopMost": "عند تفعيلها (true) تظل الفورم دائماً فوق جميع النوافذ الأخرى المفتوحة.",
  "WindowState": "حالة الفورم عند الفتح: Normal عادي، Minimized مصغر، Maximized ملء الشاشة.",
  "Load": "حدث يتنفذ تلقائياً مرة واحدة لحظة فتح الفورم قبل ما تظهر للمستخدم.",
  "MouseClick": "حدث يتنفذ لما المستخدم يضغط بالماوس على الفورم أو العنصر.",
  "MouseHover": "حدث يتنفذ لما مؤشر الماوس يقف فوق العنصر.",
  "MouseLeave": "حدث يتنفذ لما مؤشر الماوس يخرج من فوق العنصر.",
  "KeyPress": "حدث يتنفذ لما المستخدم يضغط على أي مفتاح في الكيبورد.",
  "FlatStyle": "شكل الزر: Flat مسطح، Popup يبرز عند المرور، Standard العادي، System بشكل الويندوز.",
  "Image": "صورة تعرض داخل الزر أو داخل PictureBox.",
  "ImageAlign": "محاذاة الصورة جوه الزر (يمين، شمال، منتصف).",
  "TextAlign": "محاذاة النص داخل الزر أو الليبل.",
  "Visible": "إظهار (true) أو إخفاء (false) العنصر من على الشاشة.",
  "Click": "الحدث الأساسي اللي بيتنفذ عند الضغط على الزر أو عنصر القائمة.",
  "AutoSize": "لو true حجم الليبل بيتظبط تلقائياً على قد الكلام المكتوب جواه.",
  "UseSystemPasswordChar": "لو true بتحول الكلام اللي بيتكتب جوه TextBox لنقط (•••) عشان الباسورد.",
  "Multiline": "لو true بتسمح بكتابة أكتر من سطر جوه TextBox.",
  "ScrollBars": "إضافة شريط تمرير (رأسي أو أفقي) لـ TextBox متعدد الأسطر.",
  "ReadOnly": "تخلي المستخدم يقرأ الكلام جوه TextBox أو ينسخه بس ما يقدرش يعدل فيه.",
  "TextChanged": "حدث يتنفذ تلقائياً مع كل حرف بيتكتب أو يتمسح جوه TextBox.",
  "Interval": "المدة الزمنية بين كل Tick والتانية في الـ Timer بالملي ثانية (1000 = 1 ثانية).",
  "Tick": "الحدث الوحيد للـ Timer، وبيتكرر تلقائياً كل مدة Interval طول ما التايمر شغال.",
  "Checked": "قيمة true أو false تحدد هل الـ CheckBox أو RadioButton متعلم عليه ولا لأ.",
  "CheckState": "حالة الـ CheckBox وتأخذ 3 قيم: Checked (متعلم ✓)، Unchecked (فاضي)، Indeterminate (وسطي / غير محدد ▣ عند تفعيل ThreeState).",
  "CheckedChanged": "حدث يتنفذ أول ما المستخدم يعلم أو يشيل العلامة من CheckBox أو RadioButton.",
  "Items": "مجموعة العناصر الموجودة جوه القائمة (ComboBox أو MenuStrip).",
  "ShortcutKeys": "اختصار كيبورد لعنصر في القائمة العلوية زي Ctrl+S.",
  "ContextMenuStrip": "خاصية موجودة في أي عنصر بتربطه بقائمة الكليك يمين الخاصة بيه.",
  "AutoCompleteMode": "الإكمال التلقائي أثناء الكتابة في ComboBox: Suggest يقترح، Append يكمل، SuggestAppend الاتنين معاً.",
  "AutoCompleteSource": "المصدر اللي ComboBox بيجيب منه اقتراحات الإكمال التلقائي (زي ListItems).",
  "DropDownStyle": "شكل القائمة المنسدلة: DropDown يكتب ويختار، DropDownList يختار فقط بدون كتابة، Simple مفتوحة دايماً.",
  "SelectedIndexChanged": "حدث يتنفذ أول ما المستخدم يغير اختياره في ComboBox أو TabControl.",
  "SelectedIndex": "رقم (Index) العنصر المختار حالياً ويبدأ من 0، ولو مفيش اختيار بيبقى -1.",
  "SelectedItem": "قيمة العنصر المختار حالياً من القائمة.",
  "Minimum": "أقل قيمة يبدأ منها شريط التقدم ProgressBar (عادة 0).",
  "Maximum": "أعلى قيمة ينتهي عندها شريط التقدم ProgressBar (عادة 100).",
  "Step": "المقدار اللي بيزيد بيه شريط التقدم كل مرة تنادي PerformStep().",
  "Value": "القيمة الحالية المملوءة في شريط التقدم.",
  "Style": "شكل حركة الـ ProgressBar: Blocks مربعات، Continuous متصل، Marquee متحرك مستمر.",
  "RightToLeft": "عكس اتجاه عرض الأداة ليبدأ من اليمين إلى اليسار (مناسب للواجهات العربية).",
  "RightToLeftLayout": "مع تفعيل RightToLeft تجعل شريط التقدم ProgressBar يمتلئ من اليمين إلى اليسار.",
  "IsBalloon": "لو true بيظهر تلميح ToolTip على شكل بالونة بدل مستطيل عادي.",
  "ToolTipIcon": "الأيقونة اللي بتظهر جنب عنوان التلميح: Info أو Warning أو Error أو None.",
  "ToolTipTitle": "العنوان العريض اللي بيظهر فوق نص التلميح (مثلاً Help:).",
  "Popup": "حدث يتنفذ لحظة ظهور التلميح ToolTip.",
  "BorderStyle": "شكل إطار العنصر: None بدون إطار، FixedSingle خط رفيع، Fixed3D مجسم.",
  "AutoScroll": "لو true بيظهر شريط تمرير للـ Panel لما العناصر جواها تزيد عن حجمها.",
  "Enter": "حدث يتنفذ لما التركيز (Focus) يدخل على الحاوية أو العنصر.",
  "Dock": "تثبيت الأداة في حافة من الفورم أو ملء الفورم كلها (DockStyle.Fill).",
  "TabPages": "مجموعة الصفحات (التبويبات) الموجودة داخل TabControl.",
  "Filter": "تحديد أنواع الملفات المسموح ظهورها في نافذة الفتح أو الحفظ بصيغة: الوصف | الامتداد.",
  "FileName": "المسار الكامل للملف اللي اختاره المستخدم (مثلاً C:\\Docs\\file.pdf).",
  "Title": "العنوان اللي بيظهر فوق نافذة OpenFileDialog أو SaveFileDialog.",
  "InitialDirectory": "المجلد الافتراضي اللي بتفتح عليه نافذة اختيار الملف أول مرة.",
  "FileOk": "حدث يتنفذ لما المستخدم يضغط OK بعد اختيار الملف.",
  "DefaultExt": "الامتداد الافتراضي اللي بيتضاف للملف لو المستخدم ما كتبش امتداد في SaveFileDialog.",
  "SizeMode": "طريقة عرض الصورة في PictureBox: Normal أصلية، StretchImage مط، Zoom متناسب، CenterImage في النص، AutoSize تكبير الإطار.",
  "FileMode": "وضع فتح الملف في FileStream: Open فتح موجود، Create إنشاء جديد، Append إضافة في النهاية، OpenOrCreate.",
  "FileAccess": "صلاحية التعامل مع الملف: Read قراءة، Write كتابة، ReadWrite قراءة وكتابة.",
  "this.Hide()": "إخفاء الفورم الحالية بدون قفل البرنامج.",
  "this.Show()": "إظهار الفورم على الشاشة.",
  "this.Close()": "إغلاق الفورم الحالية (لو هي الرئيسية بتقفل البرنامج كله).",
  "MessageBox.Show": "عرض نافذة رسالة منبثقة للمستخدم.",
  "int.Parse": "تحويل النص المكتوب في TextBox إلى رقم صحيح int لإجراء عمليات حسابية.",
  "DecimalPlaces": "عدد الخانات العشرية المعروضة داخل NumericUpDown (مثلاً 2 لعرض GPA مثل 3.50).",
  "Increment": "مقدار الزيادة أو النقصان عند الضغط على سهمي الأعلى والأسفل في NumericUpDown.",
  "Format": "صيغة عرض التاريخ في DateTimePicker: مثل Long أو Short أو Custom لتخصيص الصيغة.",
  "CustomFormat": "الصيغة المخصصة للتاريخ عند ضبط Format = Custom (مثلاً \"dd/MM/yyyy\").",
  "DataSource": "مصدر البيانات المرتبط بـ DataGridView (مثل قائمة list من قاعدة البيانات لعرض الصفوف).",
  "Rows": "مجموعة الصفوف داخل DataGridView، ونصل للصف المضغوط عبر Rows[e.RowIndex].",
  "Cells": "مجموعة الخلايا (الأعمدة) داخل صف واحد في DataGridView، مثل row.Cells[0].Value.",
  "CellClick": "حدث يتنفذ عند الضغط على أي خلية داخل DataGridView، ويحمل رقم الصف في e.RowIndex.",
  "ValueChanged": "حدث يتنفذ تلقائياً عند تغيير الرقم في NumericUpDown أو التاريخ في DateTimePicker.",
  "DbContext": "الكلاس الوسيط (مثل StudentDBEntities) الذي يدير الاتصال بـ SQL Server وعمليات CRUD.",
  "DbSet": "خاصية داخل DbContext تمثل جدولاً في قاعدة البيانات (مثل tblStudents) وتوفر Add و ToList و Find و Remove.",
  "Add()": "تضيف كائناً جديداً إلى DbSet في الذاكرة (لا يُحفظ في SQL Server إلا بعد SaveChanges()).",
  "SaveChanges()": "ترسل أوامر INSERT أو UPDATE أو DELETE إلى SQL Server وترجع عدد الصفوف المتأثرة (int).",
  "ToList()": "تنفذ استعلام SELECT * على الجدول وترجع جميع الصفوف في قائمة List لعرضها في DataGridView.",
  "Find()": "تبحث عن صف واحد في الجدول بالمفتاح الأساسي (Primary Key مثل id) وترجع الكائن أو null.",
  "Remove()": "تحدد كائناً تم جلبه بـ Find() للحذف، ثم يُنفذ الحذف الفعلي عند استدعاء SaveChanges().",
  "Where()": "تفلتر صفوف الجدول بشرط محدد (مثل Where(s => s.name.Contains(txtSearch.Text)).ToList()).",
  "(double)numericUpDown1.Value": "تحويل قيمة NumericUpDown من النوع decimal إلى double لتوافق عمود float في SQL Server.",
  "Convert.ToDateTime": "تحويل القيمة المقروءة من خلية الجدول إلى كائن DateTime لوضعه في dateTimePicker1.Value.",
  ".ToString()": "تحويل الرقم أو الناتج إلى نص string لعرضه في TextBox أو Label.",
  "Clear()": "مسح النص الموجود داخل TextBox.",
  "timer1.Start()": "بدء تشغيل المؤقت الزمني ليعمل حدث Tick.",
  "timer1.Stop()": "إيقاف المؤقت الزمني فوراً.",
  "Application.Exit()": "إغلاق البرنامج بالكامل بجميع نوافذه.",
  "Items.Add": "إضافة عنصر جديد داخل ComboBox بالكود.",
  "Items.Remove": "حذف عنصر معين من ComboBox بالكود.",
  "PerformStep()": "تحريك شريط ProgressBar خطوة واحدة بمقدار Step.",
  "SetToolTip": "ربط رسالة تلميح بعنصر معين بالكود: toolTip1.SetToolTip(Control, \"text\").",
  "ShowDialog()": "فتح نافذة الحوار وإرجاع DialogResult.OK إذا اختار المستخدم ملفاً وضغط موافق.",
  "Image.FromFile": "تحميل صورة من مسارها على الجهاز لعرضها في PictureBox أو خلفية الفورم.",
  "ReadToEnd()": "قراءة كل النص الموجود داخل الملف مرة واحدة عبر StreamReader.",
  "Write": "كتابة النص داخل الملف عبر StreamWriter.",
  "Close()": "إغلاق الـ StreamReader أو StreamWriter والـ FileStream لتحرير الملف من الذاكرة.",
  "TabPages.Add": "إضافة صفحة تبويب (TabPage) جديدة داخل الـ TabControl بالكود.",
  "if (chk.Checked)": "شرط برمجي يتحقق هل الـ CheckBox متعلم عليه (true) أم لا قبل تنفيذ الكود.",
  "BackColor = Color.Red": "تغيير لون خلفية العنصر أو الفورم برمجياً عند اختيار عنصر من القائمة.",
  "panel1.Enabled = false": "تعطيل الـ Panel وكل الأدوات الموجودة بداخله بسطر كود واحد.",
  "groupBox1.Text = \"...\"": "تغيير العنوان المكتوب أعلى إطار الـ GroupBox برمجياً."
};

const TOOLS = [
  {
    id: 1, ch: 5, name: "Form", ar: "النافذة الرئيسية للبرنامج",
    what: "هي الإطار الأساسي (Window) اللي بتحط جواه كل الأدوات التانية زي الأزرار ومربعات النص. أول ما تنشئ مشروع WinForms بتلاقي Form1 جاهزة.",
    clarify: "نقطة بتلخبط: خاصية Name هي اسم الفورم جوه الكود، أما Text فهو العنوان الظاهر فوق! وفي حدث KeyPress تقدر تخفي أزرار الإغلاق والتكبير بـ this.ControlBox = false;.",
    props: ["Name", "BackColor", "BackgroundImage", "BackgroundImageLayout", "ControlBox", "Cursor", "Enabled", "Font", "ForeColor", "FormBorderStyle", "Icon", "Locked", "MaximizeBox", "MinimizeBox", "Opacity", "ShowInTaskbar", "Size", "StartPosition", "Text", "TopMost", "WindowState"],
    events: ["Load", "MouseClick", "MouseHover", "MouseLeave", "KeyPress"],
    methods: ["this.Hide()", "this.Show()", "this.Close()"],
    designProps: { Name: "Form1", Text: "Form1", BackColor: "Control", StartPosition: "CenterScreen", ControlBox: "True", Opacity: "100%" },
    codeLines: [
      { txt: "private void btnApplyTheme_Click(object sender, EventArgs e) {", spot: "wf1-btn", tag: "زر Apply Theme" },
      { txt: '    this.Text = "Welcome to IT202";', spot: "wf1-title-text", tag: "نص عنوان الفورم" },
      { txt: "    this.BackColor = Color.LightSkyBlue;", spot: "wf1-body", tag: "خلفية الفورم" },
      { txt: "}" },
      { txt: "private void btnToggleControlBox_Click(object sender, EventArgs e) {", spot: "wf1-ctrlbox", tag: "زر ControlBox" },
      { txt: "    this.ControlBox = !this.ControlBox;", spot: "wf1-caps", tag: "إظهار/إخفاء أزرار التحكم" },
      { txt: "}" }
    ],
    codeExplain: "زر Apply Form Theme يغيّر عنوان الفورم ولون خلفيتها، بينما زر Hide / Show ControlBox يبدّل حالة أزرار التحكم (الإغلاق والتكبير والتصغير) بشكل مستقل عبر ControlBox.",
    demoType: "form",
    tray: null,
    how: "افتح نافذة Properties (F4) للفورم واضبط StartPosition = CenterScreen، ودبل كليك عليها لكتابة كود حدث Load.",
    benefit: "التحكم الكامل في شكل النافذة وحجمها ومكان ظهورها وأزرار الإغلاق والتكبير."
  },
  {
    id: 2, ch: 5, name: "Button", ar: "زر تنفيذ الأوامر",
    what: "الأداة الأساسية اللي المستخدم بيضغط عليها لتنفيذ أمر معين (زي تغيير لون الفورم، الحفظ، أو تسجيل الدخول).",
    clarify: "خاصية FlatStyle بتغير شكل الزر (Flat مسطح، Popup، Standard العادي). وعرض رسائل التنبيه بيتم عبر MessageBox.Show(\"...\").",
    props: ["BackColor", "BackgroundImage", "FlatStyle", "Font", "ForeColor", "Image", "ImageAlign", "Size", "Text", "TextAlign", "Visible", "Enabled"],
    events: ["Click", "MouseHover"],
    methods: ["MessageBox.Show"],
    designProps: { Name: "btnRed", Text: "Red", FlatStyle: "Standard", BackColor: "Control", Enabled: "True", Visible: "True" },
    codeLines: [
      { txt: "private void btnRed_Click(object sender, EventArgs e) {", spot: "wf2-red", tag: "زر اللون الأحمر" },
      { txt: '    this.BackColor = Color.IndianRed; this.Text = "Red Theme";', spot: "wf2-body", tag: "خلفية وعنوان" },
      { txt: "}" },
      { txt: "private void btnBlue_Click(object sender, EventArgs e) {", spot: "wf2-blue", tag: "زر اللون الأزرق" },
      { txt: '    this.BackColor = Color.LightSkyBlue; this.Text = "Blue Theme";', spot: "wf2-body", tag: "خلفية وعنوان" },
      { txt: "}" },
      { txt: "private void btnGreen_Click(object sender, EventArgs e) {", spot: "wf2-green", tag: "زر اللون الأخضر" },
      { txt: '    this.BackColor = Color.LightGreen; this.Text = "Green Theme";', spot: "wf2-body", tag: "خلفية وعنوان" },
      { txt: "}" }
    ],
    codeExplain: "كل زرار (Red / Blue / Green) يغير خلفية الفورم وعنوانها عند الضغط عليه في حدث Click.",
    demoType: "button",
    tray: null,
    how: "اسحب Button على الفورم، غير خاصية Text، واضغط Double-Click عليه لفتح حدث Click.",
    benefit: "المحرك الأساسي لتنفيذ الأوامر والتفاعل مع المستخدم."
  },
  {
    id: 3, ch: 5, name: "Label", ar: "عرض النصوص والعناوين",
    what: "أداة لعرض نص توضيحي أو عنوان للمستخدم بدون إمكانية الكتابة المباشرة فيه، مع إمكانية تغيير نصه وتنسيقه بالكود (زي تطبيق Mini Word).",
    clarify: "لتغيير الخط بالكود بننشئ كائن Font جديد: label1.Font = new Font(\"Tahoma\", 14, FontStyle.Bold);.",
    props: ["Text", "Font", "ForeColor", "BackColor", "AutoSize", "TextAlign"],
    events: ["Click", "MouseHover"],
    methods: [".ToString()"],
    designProps: { Name: "lblPreview", Text: "Visual Programming", ForeColor: "ControlText", AutoSize: "True" },
    codeLines: [
      { txt: "private void btnBold_Click(object sender, EventArgs e) {", spot: "wf3-bold", tag: "زر Bold" },
      { txt: '    lblPreview.Font = new Font("Segoe UI", 13, FontStyle.Bold);', spot: "wf3-lbl", tag: "خط عريض" },
      { txt: "}" },
      { txt: "private void btnItalic_Click(object sender, EventArgs e) {", spot: "wf3-italic", tag: "زر Italic" },
      { txt: '    lblPreview.Font = new Font("Segoe UI", 13, FontStyle.Italic);', spot: "wf3-lbl", tag: "خط مائل" },
      { txt: "}" },
      { txt: "private void btnBlue_Click(object sender, EventArgs e) {", spot: "wf3-blue", tag: "زر Blue Text" },
      { txt: "    lblPreview.ForeColor = Color.DarkBlue;", spot: "wf3-lbl", tag: "لون النص" },
      { txt: "}" },
      { txt: "private void btnReset_Click(object sender, EventArgs e) {", spot: "wf3-reset", tag: "زر Reset" },
      { txt: '    lblPreview.Font = new Font("Segoe UI", 10, FontStyle.Regular);', spot: "wf3-lbl", tag: "إعادة الخط" },
      { txt: "    lblPreview.ForeColor = Color.Black;", spot: "wf3-lbl", tag: "إعادة اللون" },
      { txt: "}" }
    ],
    codeExplain: "أزرار Mini Word تتحكم في خصائص Font و ForeColor الخاصة بالـ Label فوراً.",
    demoType: "label",
    tray: null,
    how: "اسحب Label بجانب أي TextBox لتوضيح المطلوب إدخاله أو لعرض النتيجة.",
    benefit: "عرض العناوين والرسائل ونتائج الحسابات بشكل مرتب."
  },
  {
    id: 4, ch: 5, name: "TextBox", ar: "مربع إدخال النصوص",
    what: "المكان المخصص لكتابة بيانات المستخدم (نصوص، أرقام، كلمات مرور)، ومثاله العملي تطبيق الآلة الحاسبة (+ - * /) مع زر RESET.",
    clarify: "أي قيمة داخل TextBox نوعها string. لازم تحولها لرقم بـ int.Parse(txt1.Text) قبل الحساب، وترجع الناتج لنص بـ .ToString(). وللباسورد فعّل UseSystemPasswordChar = true.",
    props: ["Text", "UseSystemPasswordChar", "Multiline", "ScrollBars", "ReadOnly"],
    events: ["TextChanged", "KeyPress"],
    methods: ["int.Parse", ".ToString()", "Clear()"],
    designProps: { Name: "txtNum1", Text: "12", Multiline: "False", ReadOnly: "False", UseSystemPasswordChar: "False" },
    codeLines: [
      { txt: "private void btnAdd_Click(object sender, EventArgs e) {", spot: "wf4-add", tag: "زر الجمع +" },
      { txt: "    int n1 = int.Parse(txtNum1.Text), n2 = int.Parse(txtNum2.Text);", spot: "wf4-n1", tag: "قراءة الرقمين" },
      { txt: "    lblResult.Text = (n1 + n2).ToString();", spot: "wf4-res", tag: "ناتج الجمع" },
      { txt: "}" },
      { txt: "private void btnSub_Click(object sender, EventArgs e) {", spot: "wf4-sub", tag: "زر الطرح -" },
      { txt: "    lblResult.Text = (int.Parse(txtNum1.Text) - int.Parse(txtNum2.Text)).ToString();", spot: "wf4-res", tag: "ناتج الطرح" },
      { txt: "}" },
      { txt: "private void btnMul_Click(object sender, EventArgs e) {", spot: "wf4-mul", tag: "زر الضرب ×" },
      { txt: "    lblResult.Text = (int.Parse(txtNum1.Text) * int.Parse(txtNum2.Text)).ToString();", spot: "wf4-res", tag: "ناتج الضرب" },
      { txt: "}" },
      { txt: "private void btnDiv_Click(object sender, EventArgs e) {", spot: "wf4-div", tag: "زر القسمة ÷" },
      { txt: "    double n1 = double.Parse(txtNum1.Text), n2 = double.Parse(txtNum2.Text);", spot: "wf4-n2", tag: "قراءة كـ double" },
      { txt: '    lblResult.Text = (n2 != 0) ? (n1 / n2).ToString("0.##") : "Error";', spot: "wf4-res", tag: "ناتج القسمة" },
      { txt: "}" },
      { txt: "private void btnClear_Click(object sender, EventArgs e) {", spot: "wf4-reset", tag: "زر Clear" },
      { txt: '    txtNum1.Clear(); txtNum2.Clear(); lblResult.Text = "0";', spot: "wf4-reset", tag: "مسح الحقول" },
      { txt: "}" }
    ],
    codeExplain: "يقرأ الرقمين، يحولهما إلى int، ينفذ العملية الحسابية، ويعرض الناتج نصياً، وزر RESET يمسح المربعات بـ Clear().",
    demoType: "textbox",
    tray: null,
    how: "اسحب TextBox للأرقام و Label للنتيجة وأزرار العمليات، واكتب كود الحساب في حدث Click لكل زر.",
    benefit: "استقبال المدخلات النصية والرقمية وكلمات المرور من المستخدم."
  },
  {
    id: 5, ch: 6, name: "Adding New Forms & Navigation", ar: "إضافة فورم جديدة والتنقل بينها",
    what: "إضافة نافذة ثانية (Form2) والتنقل بينها وبين Form1 باستخدام كود إنشاء كائن جديد من الفورم وإظهاره.",
    clarify: "استخدم this.Hide() بدلاً من this.Close() عند مغادرة الفورم الرئيسية، لأن إغلاق الفورم الرئيسية يغلق البرنامج بالكامل.",
    props: ["Name", "Text"],
    events: ["Click", "Load"],
    methods: ["this.Hide()", "this.Show()"],
    designProps: { Name: "Form1", NextForm: "Form2", Action: "Hide() -> Show()" },
    codeLines: [
      { txt: "private void btnGoForm2_Click(object sender, EventArgs e) {", spot: "wf5-btn", tag: "زر الانتقال" },
      { txt: "    this.Hide();", spot: "wf5-win", tag: "إخفاء Form1" },
      { txt: "    Form2 f2 = new Form2();", spot: "wf5-title-text", tag: "عنوان الفورم الجديدة" },
      { txt: "    f2.Show();", spot: "wf5-lbl", tag: "الشاشة المعروضة" },
      { txt: "}" }
    ],
    codeExplain: "يخفي الشاشة الحالية ثم ينشئ نسخة جديدة من Form2 ويعرضها على الشاشة.",
    demoType: "nav",
    tray: null,
    how: "من قائمة Project اختر Add Windows Form، ثم اكتب سطور Hide و Show داخل زر الانتقال.",
    benefit: "تقسيم البرنامج إلى شاشات منظمة (تسجيل دخول، شاشة رئيسية، تقارير)."
  },
  {
    id: 6, ch: 6, name: "Timer", ar: "المؤقت الزمني",
    what: "أداة غير مرئية تنزل في الـ Component Tray أسفل الفورم، وتنفذ كود حدث Tick تلقائياً كل مدة زمنية محددة.",
    clarify: "خاصية Interval تقاس بالملي ثانية (1000 = 1 ثانية، 5000 = 5 ثواني). ولازم تكتب timer1.Stop(); داخل حدث Tick لو عايزه ينفذ مرة واحدة وما يفضلش شغال للأبد.",
    props: ["Enabled", "Interval"],
    events: ["Tick"],
    methods: ["timer1.Start()", "timer1.Stop()"],
    designProps: { Name: "timer1", Enabled: "False", Interval: "1000 (ms)", Event: "timer1_Tick" },
    codeLines: [
      { txt: "int seconds = 5;", spot: "wf6-count", tag: "العدّاد التنازلي" },
      { txt: "private void btnStart_Click(object sender, EventArgs e) {", spot: "wf6-start", tag: "زر Start" },
      { txt: "    timer1.Interval = 1000; timer1.Start();", spot: "wf6-tray", tag: "تشغيل التايمر" },
      { txt: "}" },
      { txt: "private void btnStop_Click(object sender, EventArgs e) {", spot: "wf6-stop", tag: "زر Stop" },
      { txt: "    timer1.Stop();", spot: "wf6-stop", tag: "إيقاف التايمر" },
      { txt: "}" },
      { txt: "private void timer1_Tick(object sender, EventArgs e) {", spot: "wf6-count", tag: "حدث Tick كل ثانية" },
      { txt: '    seconds--; lblTimer.Text = "Countdown: " + seconds + " sec";', spot: "wf6-count", tag: "تحديث النص" },
      { txt: "    if (seconds == 0) { timer1.Stop(); }", spot: "wf6-stop", tag: "إيقاف عند الصفر" },
      { txt: "}" }
    ],
    codeExplain: "التايمر يعمل كل ثانية (1000ms) وينقّص المتغير seconds بمقدار 1 مع تحديث النص، وعند الوصول للصفر يستدعي timer1.Stop() ليتوقف تلقائياً.",
    demoType: "timer",
    tray: "⏱ timer1",
    how: "دبل كليك على Timer من Toolbox فينزل تحت الفورم، اضبط Interval، وشغله بـ Start().",
    benefit: "عمل شاشات الترحيب (Splash Screen)، الساعات الرقمية، وتحريك ProgressBar."
  },
  {
    id: 7, ch: 6, name: "CheckBox", ar: "مربع الاختيار المتعدد",
    what: "أداة تسمح للمستخدم باختيار خيار واحد أو أكثر في نفس الوقت بدون تعارض بينها.",
    clarify: "الفرق بين Checked (بترجع true أو false فقط في الكود) و CheckState (فيها 3 حالات: Checked، Unchecked، و Indeterminate).",
    props: ["Checked", "CheckState", "Text"],
    events: ["CheckedChanged"],
    methods: ["if (chk.Checked)"],
    designProps: { Name: "chkBold", Text: "Bold", Checked: "False", CheckState: "Unchecked" },
    codeLines: [
      { txt: "private void checkBox1_CheckedChanged(object sender, EventArgs e) {", spot: "wf7-preview", tag: "النص المتأثر" },
      { txt: "    if (chkBold.Checked) lblSample.Font = Bold;", spot: "wf7-chk1", tag: "مربع Bold" },
      { txt: "    if (chkRed.Checked) lblSample.ForeColor = Color.Red;", spot: "wf7-chk2", tag: "مربع Red" },
      { txt: "}" }
    ],
    codeExplain: "حدث CheckedChanged يفحص حالة كل CheckBox بشكل مستقل لتطبيق أكثر من تنسيق في نفس اللحظة.",
    demoType: "checkbox",
    tray: null,
    how: "اسحب CheckBox واكتب الكود داخل حدث CheckedChanged أو داخل زر التنفيذ.",
    benefit: "الاختيارات المتعددة غير الحصرية مثل التنسيقات والهوايات والصلاحيات."
  },
  {
    id: 8, ch: 6, name: "RadioButton", ar: "زر الاختيار الفردي",
    what: "أداة تتيح للمستخدم اختيار خيار واحد فقط من بين مجموعة بدائل (مثل اختيار النوع أو طريقة الدفع أو مدة المؤقت).",
    clarify: "كل أزرار RadioButton الموضوعة مباشرة على الفورم تعتبر مجموعة واحدة؛ لفصل مجموعتين عن بعضهما ضع كل مجموعة داخل GroupBox أو Panel.",
    props: ["Checked", "Text"],
    events: ["CheckedChanged"],
    methods: ["timer1.Start()"],
    designProps: { Name: "rb1Sec", Text: "1 second", Checked: "True", Event: "CheckedChanged" },
    codeLines: [
      { txt: "private void btnStartTransition_Click(object sender, EventArgs e) {", spot: "wf8-go", tag: "زر Start Transition" },
      { txt: "    if (rb1Sec.Checked) timer1.Interval = 1000;", spot: "wf8-rb1", tag: "خيار 1 ثانية" },
      { txt: "    else if (rb3Sec.Checked) timer1.Interval = 3000;", spot: "wf8-rb3", tag: "خيار 3 ثواني" },
      { txt: "    timer1.Start();", spot: "wf8-tray", tag: "تشغيل التايمر" },
      { txt: "}" }
    ],
    codeExplain: "يحدد قيمة Interval حسب الـ RadioButton المختار ثم يشغل التايمر للانتقال إلى Form2.",
    demoType: "radiobutton",
    tray: "⏱ timer1",
    how: "ضع مجموعة الخيارات داخل GroupBox واستخدم if / else if لفحص خاصية Checked.",
    benefit: "ضمان اختيار قيمة واحدة فقط من عدة خيارات متعارضة."
  },
  {
    id: 9, ch: 6, name: "MenuStrip", ar: "شريط القوائم العلوي",
    what: "شريط القوائم الثابت في أعلى النافذة (مثل File و Colors و Help) لتنظيم أوامر التطبيق.",
    clarify: "كل عنصر داخل القائمة هو ToolStripMenuItem، والضغط المزدوج عليه يفتح حدث Click الخاص به.",
    props: ["Items", "Text", "ShortcutKeys"],
    events: ["Click"],
    methods: ["Application.Exit()"],
    designProps: { Name: "menuStrip1", Dock: "Top", Items: "Red, Blue, Green, Reset" },
    codeLines: [
      { txt: "private void redToolStripMenuItem_Click(object sender, EventArgs e) {", spot: "wf9-bar", tag: "عنصر Red" },
      { txt: "    this.BackColor = Color.LightCoral;", spot: "wf9-body", tag: "لون أحمر" },
      { txt: "}" },
      { txt: "private void blueToolStripMenuItem_Click(object sender, EventArgs e) {", spot: "wf9-blue", tag: "عنصر Blue" },
      { txt: "    this.BackColor = Color.LightBlue;", spot: "wf9-body", tag: "لون أزرق" },
      { txt: "}" },
      { txt: "private void greenToolStripMenuItem_Click(object sender, EventArgs e) {", spot: "wf9-bar", tag: "عنصر Green" },
      { txt: "    this.BackColor = Color.LightGreen;", spot: "wf9-body", tag: "لون أخضر" },
      { txt: "}" },
      { txt: "private void resetToolStripMenuItem_Click(object sender, EventArgs e) {", spot: "wf9-bar", tag: "عنصر Reset" },
      { txt: "    this.BackColor = SystemColors.Control;", spot: "wf9-body", tag: "اللون الافتراضي" },
      { txt: "}" }
    ],
    codeExplain: "عند اختيار أي لون من القائمة العلوية يتنفذ حدث Click الخاص به ويغير خلفية الفورم.",
    demoType: "menustrip",
    tray: "▤ menuStrip1",
    how: "اسحب MenuStrip على الفورم واكتب أسماء القوائم والأوامر مباشرة في المربعات العلوية.",
    benefit: "تنظيم أوامر البرنامج الرئيسية بشكل احترافي وسهل الوصول."
  },
  {
    id: 10, ch: 6, name: "ContextMenuStrip", ar: "قائمة الكليك يمين",
    what: "قائمة مختصرة تظهر عند الضغط بالزر الأيمن للماوس (Right-Click) على عنصر معين لتغيير لونه أو تنفيذ أمر سريع.",
    clarify: "خطوة مهمة لا تنساها: بعد إنشاء ContextMenuStrip1، اضغط على الزر المستهدف (مثلاً btnColorTarget) وحدد خاصيته ContextMenuStrip لتشير إلى ContextMenuStrip1.",
    props: ["Items", "ContextMenuStrip"],
    events: ["Click"],
    methods: ["BackColor = Color.Red"],
    designProps: { Name: "contextMenuStrip1", LinkedTo: "button1", Items: "Red, Green, Blue, Yellow" },
    codeLines: [
      { txt: "btnColorTarget.ContextMenuStrip = contextMenuStrip1;", spot: "wf10-tray", tag: "ربط القائمة بالزر" },
      { txt: "private void redToolStripMenuItem_Click(object sender, EventArgs e) { btnColorTarget.BackColor = Color.Red; }", spot: "wf10-btn", tag: "أحمر" },
      { txt: "private void greenToolStripMenuItem_Click(object sender, EventArgs e) { btnColorTarget.BackColor = Color.Green; }", spot: "wf10-btn", tag: "أخضر" },
      { txt: "private void blueToolStripMenuItem_Click(object sender, EventArgs e) { btnColorTarget.BackColor = Color.Blue; }", spot: "wf10-btn", tag: "أزرق" },
      { txt: "private void yellowToolStripMenuItem_Click(object sender, EventArgs e) { btnColorTarget.BackColor = Color.Yellow; }", spot: "wf10-btn", tag: "أصفر" }
    ],
    codeExplain: "بمجرد ربط القائمة بالزر، الضغط كليك يمين يفتح قائمة الألوان ويغير لون الزر فوراً.",
    demoType: "contextmenu",
    tray: "☰ contextMenuStrip1",
    how: "أضف ContextMenuStrip، اكتب أوامرها، واربطها بخاصية ContextMenuStrip للعنصر المطلوب.",
    benefit: "توفير اختصارات سريعة بالزر الأيمن للماوس على أي أداة."
  },
  {
    id: 11, ch: 6, name: "ComboBox", ar: "القائمة المنسدلة",
    what: "قائمة منسدلة للاختيار من بين عناصر متعددة في مساحة سطر واحد، مع دعم الإكمال التلقائي.",
    clarify: "وضع DropDownList يمنع الكتابة الحرة ويجبر المستخدم على الاختيار من القائمة فقط، بينما AutoCompleteMode = SuggestAppend يكمل الكلمة أثناء الكتابة.",
    props: ["Items", "Text", "AutoCompleteMode", "AutoCompleteSource", "DropDownStyle"],
    events: ["SelectedIndexChanged"],
    methods: ["Items.Add", "Items.Remove"],
    designProps: { Name: "comboBox1", Text: "Choose a Color...", DropDownStyle: "DropDownList", AutoCompleteMode: "SuggestAppend" },
    codeLines: [
      { txt: "private void comboBox1_SelectedIndexChanged(object sender, EventArgs e) {", spot: "wf11-cmb", tag: "تغيير الاختيار" },
      { txt: '    if (comboBox1.Text == "Red") this.BackColor = Color.LightCoral;', spot: "wf11-body", tag: "أحمر" },
      { txt: '    else if (comboBox1.Text == "Blue") this.BackColor = Color.LightBlue;', spot: "wf11-body", tag: "أزرق" },
      { txt: '    else if (comboBox1.Text == "Green") this.BackColor = Color.LightGreen;', spot: "wf11-body", tag: "أخضر" },
      { txt: '    else if (comboBox1.Text == "Yellow") this.BackColor = Color.LightYellow;', spot: "wf11-body", tag: "أصفر" },
      { txt: "}" }
    ],
    codeExplain: "حدث SelectedIndexChanged يعمل تلقائياً عند تغيير الاختيار فيغير لون الفورم مباشرة.",
    demoType: "combobox",
    tray: null,
    how: "أضف العناصر من خاصية Items، واضبط DropDownStyle، واكتب الكود في SelectedIndexChanged.",
    benefit: "عرض عشرات الخيارات في مساحة صغيرة مع دعم البحث السريع."
  },
  {
    id: 12, ch: 7, name: "ComboBox (Add & Remove)", ar: "إضافة وحذف عناصر القائمة برمجياً",
    what: "التحكم في عناصر القائمة أثناء تشغيل البرنامج عبر إضافة عناصر جديدة من TextBox وحذف العنصر المختار.",
    clarify: "تحقق دائماً من أن مربع النص غير فارغ قبل الإضافة، وأن SelectedIndex != -1 قبل الحذف لتجنب الأخطاء.",
    props: ["SelectedIndex", "SelectedItem", "Items"],
    events: ["SelectedIndexChanged"],
    methods: ["Items.Add", "Items.Remove"],
    designProps: { Name: "comboBox1", ItemsCount: "3", Methods: "Add() / Remove()" },
    codeLines: [
      { txt: "private void btnAdd_Click(object sender, EventArgs e) {", spot: "wf12-add", tag: "زر Add" },
      { txt: '    if (txtNewItem.Text != "") { comboBox1.Items.Add(txtNewItem.Text); txtNewItem.Clear(); }', spot: "wf12-inp", tag: "إضافة ومسح" },
      { txt: "}" },
      { txt: "private void btnRemove_Click(object sender, EventArgs e) {", spot: "wf12-rem", tag: "زر Remove" },
      { txt: "    if (comboBox1.SelectedIndex != -1) comboBox1.Items.Remove(comboBox1.SelectedItem);", spot: "wf12-cmb", tag: "حذف المحدد" },
      { txt: "}" }
    ],
    codeExplain: "زر Add يضيف النص الجديد إلى القائمة وزر Remove يحذف العنصر المحدد حالياً.",
    demoType: "combobox2",
    tray: null,
    how: "اربط زر الإضافة بـ Items.Add وزر الحذف بـ Items.Remove.",
    benefit: "تحديث قوائم البرنامج ديناميكياً بناءً على مدخلات المستخدم."
  },
  {
    id: 13, ch: 7, name: "ProgressBar", ar: "شريط التقدم",
    what: "شريط يمتلئ تدريجياً لعرض نسبة اكتمال مهمة معينة خطوة بخطوة.",
    clarify: "خصائص RightToLeft و RightToLeftLayout لو خليتهم true يتحرك الشريط من اليمين لليسار. ودالة PerformStep() تزوده بمقدار Step تلقائياً.",
    props: ["Minimum", "Maximum", "Step", "Value", "Style", "RightToLeft", "RightToLeftLayout"],
    events: ["Click"],
    methods: ["PerformStep()"],
    designProps: { Name: "progressBar1", Minimum: "0", Maximum: "100", Step: "15", Style: "Blocks" },
    codeLines: [
      { txt: "private void btnAddDay_Click(object sender, EventArgs e) {", spot: "wf13-btn", tag: "زر Add Day" },
      { txt: "    progressBar1.Minimum = 0; progressBar1.Maximum = 7; progressBar1.Step = 1;", spot: "wf13-pb", tag: "إعداد الشريط" },
      { txt: "    progressBar1.PerformStep();", spot: "wf13-counter", tag: "التقدم خطوة واحدة" },
      { txt: "}" }
    ],
    codeExplain: "لأن أيام الأسبوع 7 أيام، نضبط Maximum = 7 و Step = 1، ومع كل ضغطة يضاف يوم للقائمة ويتقدم الشريط خطوة واحدة بـ PerformStep().",
    demoType: "progressbar",
    tray: null,
    how: "اسحب ProgressBar واضبط Minimum و Maximum و Step، واستدعِ PerformStep() مع كل خطوة.",
    benefit: "إعطاء مؤشر بصري واضح للمستخدم على تقدم العمليات الطويلة."
  },
  {
    id: 14, ch: 7, name: "ToolTip", ar: "التلميح التوضيحي",
    what: "رسالة إرشادية صغيرة تظهر تلقائياً عند وقوف الماوس على أي أداة لتوضيح وظيفتها.",
    clarify: "أداة غير مرئية تنزل في الـ Tray أسفل الفورم. لضبط شكلها كبالونة مع أيقونة وعنوان استخدم IsBalloon = true و ToolTipIcon و ToolTipTitle.",
    props: ["IsBalloon", "ToolTipIcon", "ToolTipTitle"],
    events: ["Popup"],
    methods: ["SetToolTip"],
    designProps: { Name: "toolTip1", IsBalloon: "True", ToolTipIcon: "Info", ToolTipTitle: "Help:" },
    codeLines: [
      { txt: "toolTip1.IsBalloon = true;", spot: "wf14-tray", tag: "أداة ToolTip أسفل الفورم" },
      { txt: 'toolTip1.ToolTipTitle = "Help:";', spot: "wf14-tip", tag: "عنوان البالونة" },
      { txt: 'toolTip1.SetToolTip(btnSave, "Click to save data");', spot: "wf14-btn", tag: "الزر المستهدف" }
    ],
    codeExplain: "يربط رسالة مساعدة بزر الحفظ فتظهر في شكل بالونة عند الوقوف بالماوس عليه.",
    demoType: "tooltip",
    tray: "💬 toolTip1",
    how: "اسحب ToolTip على الفورم واستدعِ SetToolTip في Form_Load أو اضبطها من Properties.",
    benefit: "شرح وظائف الأزرار والأيقونات بدون ازدحام النصوص على الواجهة."
  },
  {
    id: 15, ch: 7, name: "Panel", ar: "إطار تجميع العناصر",
    what: "حاوية تجمع مجموعة من الأدوات معاً للتحكم فيها ككتلة واحدة (تعطيل، إخفاء، أو تحريك جماعي).",
    clarify: "بسطر واحد panel1.Enabled = false; يتم تعطيل كل الأزرار والمربعات الموجودة داخل الـ Panel مرة واحدة، كما يدعم شريط التمرير التلقائي AutoScroll.",
    props: ["Enabled", "Visible", "BorderStyle", "BackColor", "AutoScroll"],
    events: ["Click"],
    methods: ["panel1.Enabled = false"],
    designProps: { Name: "panel1", Enabled: "True", BorderStyle: "FixedSingle", AutoScroll: "False" },
    codeLines: [
      { txt: "private void chkEnablePanel_CheckedChanged(object sender, EventArgs e) {", spot: "wf15-chk", tag: "مربع التفعيل" },
      { txt: "    panel1.Enabled = chkEnablePanel.Checked;", spot: "wf15-panel", tag: "حاوية Panel" },
      { txt: "}" }
    ],
    codeExplain: "تغيير حالة Enabled للـ Panel يتحكم فوراً في تفعيل أو تعطيل كل العناصر بداخلها.",
    demoType: "panel",
    tray: null,
    how: "اسحب Panel أولاً ثم اسحب بداخلها الأدوات التي تريد تجميعها.",
    benefit: "التحكم الجماعي في مجموعات العناصر وتنظيم الواجهات الكبيرة."
  },
  {
    id: 16, ch: 7, name: "GroupBox", ar: "إطار تجميع بعنوان",
    what: "حاوية ذات إطار وعنوان واضح (Text)، وأهم وظيفة لها عزل مجموعات الـ RadioButton عن بعضها.",
    clarify: "الفرق الجوهري بين GroupBox و Panel: الـ GroupBox له خاصية Text تظهر كعنوان على الإطار ولا يدعم AutoScroll، بينما الـ Panel بدون عنوان ويدعم AutoScroll.",
    props: ["Text", "Enabled", "Visible", "ForeColor"],
    events: ["Enter"],
    methods: ['groupBox1.Text = "..."'],
    designProps: { Name: "grpGender", Text: "Gender", Enabled: "True", ForeColor: "ControlText" },
    codeLines: [
      { txt: 'grpGender.Text = "Gender";', spot: "wf16-g1-title", tag: "عنوان المجموعة 1" },
      { txt: 'grpPay.Text = "Payment";', spot: "wf16-g2-title", tag: "عنوان المجموعة 2" }
    ],
    codeExplain: "بفضل GroupBox يمكنك اختيار خيار من Gender وخيار آخر من Payment بشكل مستقل تماماً.",
    demoType: "groupbox",
    tray: null,
    how: "اسحب GroupBox، اكتب عنوانها في Text، ثم ضع بداخلها أزرار RadioButton.",
    benefit: "تنظيم الشاشة وفصل مجموعات الاختيارات الفردية."
  },
  {
    id: 17, ch: 7, name: "TabControl", ar: "التبويبات المتعددة",
    what: "أداة تقسم الفورم إلى عدة صفحات (TabPages) يمكنك التنقل بينها من الأعلى مثل المتصفح.",
    clarify: "اضبط Dock = DockStyle.Fill ليمتلئ التبويب بكامل مساحة الفورم، ويمكنك إضافة أو حذف الصفحات من خاصية TabPages.",
    props: ["Dock", "TabPages", "SelectedIndex"],
    events: ["SelectedIndexChanged"],
    methods: ["TabPages.Add"],
    designProps: { Name: "tabControl1", Dock: "Fill", TabCount: "3", SelectedIndex: "0" },
    codeLines: [
      { txt: "tabControl1.Dock = DockStyle.Fill;", spot: "wf17-tabs", tag: "تمدد التبويبات" },
      { txt: 'tabControl1.TabPages.Add("Reports");', spot: "wf17-tab-reports", tag: "تبويب Reports" }
    ],
    codeExplain: "يملأ الفورم بالكامل ويعرض صفحات متعددة (Books / Members / Reports) داخل نافذة واحدة.",
    demoType: "tabcontrol",
    tray: null,
    how: "اسحب TabControl، اضبط Dock = Fill، وعدل الصفحات من خاصية TabPages.",
    benefit: "جمع شاشات متعددة داخل نافذة واحدة منظمة."
  },
  {
    id: 18, ch: 8, name: "OpenFileDialog", ar: "مربع حوار فتح الملفات",
    what: "نافذة الويندوز الجاهزة لاختيار ملف من الجهاز مع تحديد الامتدادات المسموحة وقراءة مساره الكامل.",
    clarify: "صيغة Filter تفصل الوصف عن الامتداد بعلامة | وبين الامتدادات بـ ; مثل \"Image Files | *.bmp; *.jpg\". ولازم تفحص DialogResult.OK عشان لو المستخدم ضغط Cancel ما يحصلش خطأ.",
    props: ["Filter", "FileName", "Title", "InitialDirectory"],
    events: ["FileOk"],
    methods: ["ShowDialog()"],
    designProps: { Name: "openFileDialog1", Filter: "PDF|*.pdf|Images|*.jpg", FileName: "(None)" },
    codeLines: [
      { txt: "private void btnBrowse_Click(object sender, EventArgs e) {", spot: "wf18-btn", tag: "زر اختيار الملف" },
      { txt: '    openFileDialog1.Filter = "PDF Files|*.pdf|Image Files|*.bmp;*.jpg";', spot: "wf18-tray", tag: "فلتر الامتدادات" },
      { txt: "    if (openFileDialog1.ShowDialog() == DialogResult.OK)", spot: "wf18-btn", tag: "عند الضغط OK" },
      { txt: "        lblPath.Text = openFileDialog1.FileName;", spot: "wf18-lbl", tag: "عرض المسار" },
      { txt: '    else lblPath.Text = "No file selected!";', spot: "wf18-cancel", tag: "عند الضغط Cancel" },
      { txt: "}" }
    ],
    codeExplain: "يعرض مسار الملف المختار عند الضغط على OK، ويعرض رسالة عدم الاختيار عند الضغط على Cancel.",
    demoType: "openfile",
    tray: "📂 openFileDialog1",
    how: "اسحب OpenFileDialog (تنزل في الـ Tray)، اضبط Filter، واستدعِ ShowDialog() داخل if.",
    benefit: "السماح للمستخدم باختيار الملفات من جهازه بأمان وسهولة."
  },
  {
    id: 19, ch: 8, name: "SaveFileDialog", ar: "مربع حوار حفظ الملفات",
    what: "نافذة الويندوز الجاهزة لاختيار مكان واسم الملف الجديد المراد حفظه على الجهاز.",
    clarify: "تعمل بنفس أسلوب OpenFileDialog مع Filter و DialogResult.OK، وتستخدم FileName كمسار الحفظ في دالة Save().",
    props: ["Filter", "FileName", "DefaultExt"],
    events: ["FileOk"],
    methods: ["ShowDialog()"],
    designProps: { Name: "saveFileDialog1", Filter: "JPEG|*.jpg|BMP|*.bmp", DefaultExt: "jpg" },
    codeLines: [
      { txt: "private void btnSave_Click(object sender, EventArgs e) {", spot: "wf19-btn", tag: "زر الحفظ" },
      { txt: '    saveFileDialog1.Filter = "JPEG Image|*.jpg|Bitmap|*.bmp";', spot: "wf19-tray", tag: "فلتر الامتدادات" },
      { txt: "    if (saveFileDialog1.ShowDialog() == DialogResult.OK)", spot: "wf19-btn", tag: "عند الضغط Save" },
      { txt: "        this.BackgroundImage.Save(saveFileDialog1.FileName);", spot: "wf19-out", tag: "حفظ الملف" },
      { txt: "}" }
    ],
    codeExplain: "بعد اختيار اسم الملف والضغط على Save، يحفظ صورة الخلفية في المسار الذي حدده المستخدم.",
    demoType: "savefile",
    tray: "💾 saveFileDialog1",
    how: "اسحب SaveFileDialog، اضبط Filter، واحفظ الملف على المسار saveFileDialog1.FileName.",
    benefit: "تمكين المستخدم من حفظ الصور أو الملفات في أي مجلد يختاره."
  },
  {
    id: 20, ch: 8, name: "PictureBox", ar: "عارض الصور",
    what: "إطار مخصص لعرض الصور داخل الفورم مع التحكم الكامل في الإطار وطريقة احتواء الصورة.",
    clarify: "أهم قيم SizeMode: وضع Normal (بالحجم الأصلي)، StretchImage (يمط الصورة)، AutoSize (يكبر الإطار على قدها)، CenterImage (في المنتصف)، و Zoom (يحافظ على أبعاد الصورة بدون تشويه).",
    props: ["BorderStyle", "Image", "SizeMode"],
    events: ["Click"],
    methods: ["Image.FromFile"],
    designProps: { Name: "pictureBox1", BorderStyle: "Fixed3D", SizeMode: "Zoom" },
    codeLines: [
      { txt: "pictureBox1.BorderStyle = BorderStyle.Fixed3D;", spot: "wf20-box", tag: "شكل الإطار" },
      { txt: "pictureBox1.Image = Image.FromFile(path);", spot: "wf20-svg", tag: "تحميل الصورة" },
      { txt: "private void btnNormal_Click(object sender, EventArgs e) { pictureBox1.SizeMode = PictureBoxSizeMode.Normal; }", spot: "wf20-modes", tag: "وضع Normal" },
      { txt: "private void btnZoom_Click(object sender, EventArgs e) { pictureBox1.SizeMode = PictureBoxSizeMode.Zoom; }", spot: "wf20-zoom", tag: "وضع Zoom" },
      { txt: "private void btnStretch_Click(object sender, EventArgs e) { pictureBox1.SizeMode = PictureBoxSizeMode.StretchImage; }", spot: "wf20-modes", tag: "وضع Stretch" }
    ],
    codeExplain: "يعرض الصورة داخل إطار مجسم ويتيح التبديل بين Normal و Zoom و StretchImage.",
    demoType: "picturebox",
    tray: null,
    how: "اسحب PictureBox واضبط SizeMode = Zoom، وحمل الصورة من Properties أو بـ Image.FromFile().",
    benefit: "عرض الصور والشعارات بأبعاد متناسقة داخل الواجهة."
  },
  {
    id: 21, ch: 8, name: "Files Read/Write (System.IO)", ar: "القراءة والكتابة في الملفات النصية",
    what: "قراءة محتوى ملف نصي وعرضه في TextBox أو كتابة نص وحفظه على القرص الصلب عبر FileStream و StreamReader و StreamWriter.",
    clarify: "قاعدة ذهبية: لا تنسَ أبداً إغلاق الـ Stream بعد الانتهاء بـ sr.Close(); fs.Close(); وإلا سيبقى الملف محجوزاً في الذاكرة وقد يسبب خطأ عند فتحه مرة أخرى.",
    props: ["FileMode", "FileAccess"],
    events: ["Click"],
    methods: ["ReadToEnd()", "Write", "Close()"],
    designProps: { Namespace: "System.IO", Stream: "FileStream", Reader: "StreamReader", Writer: "StreamWriter" },
    codeLines: [
      { txt: "private void btnSave_Click(object sender, EventArgs e) {", spot: "wf21-write", tag: "زر Save to File" },
      { txt: '    FileStream fs = new FileStream("note.txt", FileMode.Create, FileAccess.Write);', spot: "wf21-write", tag: "فتح للكتابة" },
      { txt: "    StreamWriter sw = new StreamWriter(fs); sw.Write(txtEditor.Text);", spot: "wf21-txt", tag: "كتابة النص" },
      { txt: "    sw.Close(); fs.Close();", spot: "wf21-status", tag: "إغلاق الـ Stream" },
      { txt: "}" },
      { txt: "private void btnClear_Click(object sender, EventArgs e) {", spot: "wf21-clear", tag: "زر Clear Text" },
      { txt: "    txtEditor.Clear();", spot: "wf21-txt", tag: "مسح المربع" },
      { txt: "}" },
      { txt: "private void btnLoad_Click(object sender, EventArgs e) {", spot: "wf21-read", tag: "زر Load from File" },
      { txt: '    FileStream fs = new FileStream("note.txt", FileMode.Open, FileAccess.Read);', spot: "wf21-read", tag: "فتح للقراءة" },
      { txt: "    StreamReader sr = new StreamReader(fs); txtEditor.Text = sr.ReadToEnd();", spot: "wf21-txt", tag: "قراءة النص" },
      { txt: "    sr.Close(); fs.Close();", spot: "wf21-status", tag: "إغلاق الـ Stream" },
      { txt: "}" }
    ],
    codeExplain: "يفتح الملف للقراءة، ينسخ محتواه بالكامل إلى TextBox باستخدام ReadToEnd()، ثم يغلق الـ Reader والـ FileStream.",
    demoType: "fileio",
    tray: null,
    how: "أضف using System.IO; في أعلى الملف، ثم افتح FileStream مع Reader أو Writer ولا تنسَ Close().",
    benefit: "حفظ واسترجاع البيانات النصية الدائمة على جهاز المستخدم."
  },
  {
    id: 22, ch: 9, name: "NumericUpDown", ar: "مربع إدخال الأرقام العشرية (مثل GPA)",
    what: "أداة لإدخال الأرقام بدقة باستخدام أسهم الزيادة والنقصان، وتمنع المستخدم من كتابة حروف بالخطأ، وتُستخدم في مشروع إدارة الطلاب لإدخال المعدل التراكمي GPA.",
    clarify: "معلومة مهمة: خاصية Value في NumericUpDown نوعها decimal، لذلك عند حفظها في عمود gpa من نوع float / double? نكتب (double)numericUpDown1.Value، ونضبط DecimalPlaces = 2 لعرض رقمين بعد العلامة العشرية.",
    props: ["Value", "DecimalPlaces", "Minimum", "Maximum", "Increment"],
    events: ["ValueChanged"],
    methods: ["(double)numericUpDown1.Value"],
    designProps: { DecimalPlaces: "2", Minimum: "0", Maximum: "4", Increment: "0.10" },
    codeLines: [
      { txt: "private void btnReadGpa_Click(object sender, EventArgs e) {", spot: "wf22-read", tag: "زر Read GPA" },
      { txt: "    double gpa = (double)numericUpDown1.Value;", spot: "wf22-num", tag: "تحويل decimal لـ double" },
      { txt: '    lblGpaOut.Text = "GPA = " + gpa.ToString("0.00");', spot: "wf22-out", tag: "عرض المعدل" },
      { txt: "}" },
      { txt: "private void btnResetGpa_Click(object sender, EventArgs e) {", spot: "wf22-reset", tag: "زر Reset" },
      { txt: "    numericUpDown1.Value = 3.50m;", spot: "wf22-num", tag: "إعادة القيمة الافتراضية" },
      { txt: '    lblGpaOut.Text = "GPA = 3.50";', spot: "wf22-out", tag: "تحديث الناتج" },
      { txt: "}" }
    ],
    codeExplain: "الزر الأول يقرأ القيمة من numericUpDown1.Value ويحولها إلى double لعرضها أو حفظها في قاعدة البيانات، والزر الثاني يعيد القيمة الافتراضية.",
    demoType: "numericupdown",
    tray: null,
    how: "اسحب NumericUpDown من الـ Toolbox واضبط DecimalPlaces = 2 و Maximum = 4 لإدخال الـ GPA.",
    benefit: "إدخال قيم رقمية وعشرية مضبوطة بدون أخطاء كتابة حروف."
  },
  {
    id: 23, ch: 9, name: "DateTimePicker", ar: "منتقي التاريخ (التقويم)",
    what: "أداة تتيح للمستخدم اختيار تاريخ من تقويم جاهز وتخزنه مباشرة ككائن DateTime في خاصية Value، مما يمنع إدخال تواريخ بصيغ خاطئة.",
    clarify: "لإظهار التاريخ بصيغة يوم/شهر/سنة مثل 25/05/2026: لازم تضبط خاصيتين معاً: Format = DateTimePickerFormat.Custom ثم CustomFormat = \"dd/MM/yyyy\" (لاحظ أن MM كابيتال للشهور و mm سمول للدقائق!).",
    props: ["Value", "Format", "CustomFormat"],
    events: ["ValueChanged"],
    methods: ["Convert.ToDateTime"],
    designProps: { Format: "Custom", CustomFormat: "dd/MM/yyyy" },
    codeLines: [
      { txt: "private void btnReadDate_Click(object sender, EventArgs e) {", spot: "wf23-read", tag: "زر Read Date" },
      { txt: "    DateTime dt = dateTimePicker1.Value;", spot: "wf23-dt", tag: "قراءة التاريخ" },
      { txt: '    lblDateOut.Text = dt.ToString("dd/MM/yyyy");', spot: "wf23-out", tag: "عرض التاريخ المنسق" },
      { txt: "}" },
      { txt: "private void btnFormatDate_Click(object sender, EventArgs e) {", spot: "wf23-fmt", tag: "زر Custom Format" },
      { txt: "    dateTimePicker1.Format = DateTimePickerFormat.Custom;", spot: "wf23-dt", tag: "تفعيل الصيغة المخصصة" },
      { txt: '    dateTimePicker1.CustomFormat = "dd/MM/yyyy";', spot: "wf23-out", tag: "ضبط dd/MM/yyyy" },
      { txt: "}" }
    ],
    codeExplain: "الزر الأول يقرأ التاريخ المختار من dateTimePicker1.Value ككائن DateTime، والزر الثاني يضبط صيغة العرض المخصصة dd/MM/yyyy.",
    demoType: "datetimepicker",
    tray: null,
    how: "اسحب DateTimePicker واضبط Format = Custom ثم اكتب dd/MM/yyyy في خاصية CustomFormat.",
    benefit: "اختيار التواريخ بسهولة وحفظها مباشرة في عمود datetime بقاعدة البيانات."
  },
  {
    id: 24, ch: 9, name: "DataGridView", ar: "جدول عرض واختيار البيانات",
    what: "أداة جدولية قوية تعرض صفوف وأعمدة الجداول من قاعدة البيانات مباشرة عبر DataSource، وتتيح للمستخدم الضغط على أي صف لملء حقول الإدخال تلقائياً.",
    clarify: "فخ امتحاني شهير: داخل حدث dataGridView1_CellClick لازم تبدأ بشرط if (e.RowIndex != -1) لأن الضغط على رأس العمود (Column Header) يرجع e.RowIndex = -1 ولو ما عملتش الشرط ده البرنامج هيعمل Crash!",
    props: ["DataSource", "Rows", "Cells"],
    events: ["CellClick"],
    methods: ["ToList()"],
    designProps: { Name: "dataGridView1", Event: "CellClick", Guard: "e.RowIndex != -1" },
    codeLines: [
      { txt: "private void btnShow_Click(object sender, EventArgs e) {", spot: "wf24-show", tag: "زر Show" },
      { txt: "    var list = mainen.tblStudents.ToList();", spot: "wf24-grid", tag: "جلب كل الصفوف" },
      { txt: "    dataGridView1.DataSource = list;", spot: "wf24-grid", tag: "ربط الجدول بالبيانات" },
      { txt: "}" },
      { txt: "private void dataGridView1_CellClick(object sender, DataGridViewCellEventArgs e) {", spot: "wf24-grid", tag: "حدث الضغط على صف" },
      { txt: "    if (e.RowIndex != -1) {", spot: "wf24-grid", tag: "تجاهل رأس العمود (-1)" },
      { txt: "        var row = dataGridView1.Rows[e.RowIndex];", spot: "wf24-grid", tag: "الصف المختار" },
      { txt: "        txtId.Text = row.Cells[0].Value.ToString();", spot: "wf24-fields", tag: "العمود 0 -> ID" },
      { txt: "        textBox1.Text = row.Cells[1].Value.ToString();", spot: "wf24-fields", tag: "العمود 1 -> Name" },
      { txt: "        textBox2.Text = row.Cells[2].Value.ToString();", spot: "wf24-fields", tag: "العمود 2 -> Phone" },
      { txt: "        numericUpDown1.Text = row.Cells[3].Value.ToString();", spot: "wf24-fields", tag: "العمود 3 -> GPA" },
      { txt: "        dateTimePicker1.Value = Convert.ToDateTime(row.Cells[4].Value);", spot: "wf24-fields", tag: "العمود 4 -> Date" },
      { txt: "    }", spot: "wf24-grid" },
      { txt: "}" }
    ],
    codeExplain: "زر Show يجلب البيانات بـ ToList() ويعرضها عبر DataSource، وحدث CellClick ينسخ خلايا الصف المختار (Cells[0..4]) إلى أدوات الفورم بعد التأكد أن e.RowIndex != -1.",
    demoType: "datagridview",
    tray: null,
    how: "اسحب DataGridView للفورم، اربطه بـ DataSource في الكود، ثم فعّل حدث CellClick من قائمة الأحداث ⚡.",
    benefit: "عرض كل السجلات في جدول منظم واختيار أي سجل للتعديل أو الحذف بضغطة واحدة."
  },
  {
    id: 25, ch: 9, name: "Entity Framework & CRUD (SQL Server)", ar: "الربط بقاعدة البيانات وعمليات CRUD",
    what: "تقنية ORM تربط كود C# بقاعدة بيانات SQL Server عبر ملف Model1.edmx وكلاس DbContext (مثل StudentDBEntities) وسلسلة الاتصال في App.config، فتتعامل مع جدول tblStudent ككلاس وأعمدته كخصائص (id, name, phone, double? gpa, DateTime? date).",
    clarify: "تذكّر القاعدة الذهبية للعمليات الأربع: (1) Save يستخدم Add(obj) ثم SaveChanges() ولا يحدد id لأنه Identity تلقائي. (2) Update يستخدم Find(id) ثم يعدّل الخصائص ثم SaveChanges() بدون Add(). (3) Delete يستخدم Find(id) ثم Remove(obj) ثم SaveChanges(). (4) علامة ? في double? و DateTime? تعني Nullable (يقبل NULL من SQL).",
    props: ["DbContext", "DbSet", "DataSource"],
    events: ["Click", "CellClick"],
    methods: ["Add()", "SaveChanges()", "ToList()", "Find()", "Remove()", "Where()"],
    designProps: { Context: "StudentDBEntities", TableClass: "tblStudent", Config: "App.config", Mapping: "Model1.edmx" },
    codeLines: [
      { txt: "StudentDBEntities mainen = new StudentDBEntities(); // Class field shared by all buttons", spot: "wf25-status", tag: "إنشاء DbContext مرة واحدة" },
      { txt: "private void btnAdd_Click(object sender, EventArgs e) {", spot: "wf25-save", tag: "زر Save (Create)" },
      { txt: '    if (string.IsNullOrEmpty(textBox1.Text)) { MessageBox.Show("Name is required"); return; }', spot: "wf25-name", tag: "التحقق من الاسم" },
      { txt: "    tblStudent obj = new tblStudent();", spot: "wf25-save", tag: "كائن طالب جديد" },
      { txt: "    obj.name = textBox1.Text; obj.phone = textBox2.Text;", spot: "wf25-name", tag: "نسخ الاسم والهاتف" },
      { txt: "    obj.gpa = (double)numericUpDown1.Value; obj.date = dateTimePicker1.Value;", spot: "wf25-gpa", tag: "نسخ GPA والتاريخ" },
      { txt: "    mainen.tblStudents.Add(obj);", spot: "wf25-save", tag: "إضافة للذاكرة (Added)" },
      { txt: '    if (mainen.SaveChanges() >= 1) { MessageBox.Show("Saved Successfully"); Show(); }', spot: "wf25-grid", tag: "تنفيذ INSERT وتحديث الجدول" },
      { txt: "}" },
      { txt: "private void btnShow_Click(object sender, EventArgs e) {", spot: "wf25-show", tag: "زر Show (Read)" },
      { txt: "    dataGridView1.DataSource = mainen.tblStudents.ToList();", spot: "wf25-grid", tag: "تنفيذ SELECT *" },
      { txt: "}" },
      { txt: "private void btnUpdate_Click(object sender, EventArgs e) {", spot: "wf25-update", tag: "زر Update" },
      { txt: "    int id = int.Parse(txtId.Text);", spot: "wf25-id", tag: "تحويل ID لرقم صحيح" },
      { txt: "    var obj = mainen.tblStudents.Find(id);", spot: "wf25-grid", tag: "البحث بالـ Primary Key" },
      { txt: "    obj.name = textBox1.Text; obj.phone = textBox2.Text;", spot: "wf25-name", tag: "تعديل الخصائص" },
      { txt: "    obj.gpa = (double)numericUpDown1.Value; obj.date = dateTimePicker1.Value;", spot: "wf25-gpa", tag: "تحديث GPA والتاريخ" },
      { txt: '    if (mainen.SaveChanges() >= 1) { MessageBox.Show("Updated Successfully"); Show(); }', spot: "wf25-status", tag: "تنفيذ UPDATE بدون Add()" },
      { txt: "}" },
      { txt: "private void btnDel_Click(object sender, EventArgs e) {", spot: "wf25-del", tag: "زر Del (Delete)" },
      { txt: "    int id = int.Parse(txtId.Text);", spot: "wf25-id", tag: "قراءة ID الطالب" },
      { txt: "    var obj = mainen.tblStudents.Find(id);", spot: "wf25-grid", tag: "جلب الصف للحذف" },
      { txt: "    mainen.tblStudents.Remove(obj);", spot: "wf25-del", tag: "تحديد للحذف" },
      { txt: '    if (mainen.SaveChanges() >= 1) { MessageBox.Show("Deleted Successfully"); Show(); }', spot: "wf25-status", tag: "تنفيذ DELETE" },
      { txt: "}" },
      { txt: "private void btnSearch_Click(object sender, EventArgs e) {", spot: "wf25-search", tag: "زر Search (LINQ Where)" },
      { txt: "    dataGridView1.DataSource = mainen.tblStudents.Where(s => s.name.Contains(txtSearch.Text)).ToList();", spot: "wf25-grid", tag: "بحث LIKE '%...%'" },
      { txt: "}" }
    ],
    codeExplain: "يستخدم نفس كائن mainen (StudentDBEntities) في كل الأزرار: Save يضيف ثم يحفظ، Show يعرض بـ ToList()، Update يبحث بـ Find(id) ويعدل ثم SaveChanges()، Del يحذف بـ Remove(obj)، وSearch يفلتر بـ Where(...Contains).",
    demoType: "efcrud",
    tray: null,
    how: "أضف ADO.NET Entity Data Model (EF Designer from database) في المشروع لإنشاء Model1.edmx و App.config تلقائياً.",
    benefit: "تنفيذ عمليات الإضافة والعرض والتعديل والحذف والبحث في SQL Server بكود C# نظيف بدون كتابة جمل SQL يدوياً."
  }
];

const QUIZ_QUESTIONS = [
  { id: 1, set: 1, ch: 5, kind: "mcq", q: "Which Form property changes the title text displayed in the top window bar?", opts: ["Name", "Text", "Title", "Caption"], ans: 1, explain: "خاصية Text تغير العنوان الظاهر للمستخدم، أما Name فهو الاسم البرمجي داخل الكود." },
  { id: 2, set: 1, ch: 5, kind: "design", q: "Look at this WinForm title bar where the Minimize, Maximize, and Close buttons disappeared. Which property was set to false?", designHtml: `<div class="winform-window" style="max-width:260px;"><div class="wf-win-bar"><span class="wf-win-title">Form1</span><span style="font-size:0.7rem;color:#E11D48;font-weight:700;">[Hidden]</span></div><div class="wf-body" style="min-height:46px;padding:8px;font-size:0.8rem;">Control buttons removed!</div></div>`, opts: ["MaximizeBox", "ControlBox", "ShowInTaskbar", "TopMost"], ans: 1, explain: "تعيين ControlBox = false يخفي أزرار التحكم التلاتة (الإغلاق والتكبير والتصغير) معاً." },
  { id: 3, set: 1, ch: 5, kind: "tf", q: "True or False: In C# code, Form.Opacity accepts values from 0 to 100.", opts: ["True", "False"], ans: 1, explain: "خطأ (False) — في الكود تقبل قيماً من 0.0 إلى 1.0 فقط، بينما النسبة المئوية تكون في نافذة Properties." },
  { id: 4, set: 1, ch: 5, kind: "fill", q: "Complete the line to convert txtNum1.Text into an integer:", code: "int n1 = ___(txtNum1.Text);", answerText: ["int.Parse", "Int32.Parse", "Convert.ToInt32", "System.Convert.ToInt32", "System.Int32.Parse"], placeholder: "اكتب الإجابة هنا...", explain: "نستخدم int.Parse(txtNum1.Text) لتحويل النص إلى رقم صحيح int." },
  { id: 5, set: 1, ch: 5, kind: "mcq", q: "Which TextBox property turns typed characters into password dots (•••)?", opts: ["ReadOnly", "Multiline", "UseSystemPasswordChar", "PasswordMode"], ans: 2, explain: "خاصية UseSystemPasswordChar = true تخفي الحروف وتحولها إلى نقط لحماية كلمة المرور." },
  { id: 6, set: 1, ch: 5, kind: "mcq", q: "What is the default event created when you double-click a Button in Visual Studio?", opts: ["MouseHover", "Load", "Click", "KeyPress"], ans: 2, explain: "الحدث الافتراضي للزر هو Click، ويُفتح تلقائياً عند الضغط المزدوج عليه." },
  { id: 7, set: 1, ch: 5, kind: "tf", q: "True or False: A user can directly type text inside a Label control while the program is running.", opts: ["True", "False"], ans: 1, explain: "خطأ (False) — الـ Label للعرض فقط ولا يقبل الكتابة المباشرة من المستخدم، عكس TextBox." },
  { id: 8, set: 1, ch: 5, kind: "mcq", q: "Which property centers the Form automatically in the middle of the screen on startup?", opts: ["WindowState = Center", "StartPosition = CenterScreen", "Location = Middle", "Dock = Center"], ans: 1, explain: "ضبط StartPosition = CenterScreen يجعل الفورم تفتح في منتصف الشاشة." },
  { id: 9, set: 1, ch: 6, kind: "mcq", q: "To move from Form1 to Form2 without closing the entire app, which method should be called on Form1?", opts: ["this.Close()", "this.Hide()", "this.Dispose()", "Application.Exit()"], ans: 1, explain: "استخدام this.Hide() يخفي Form1 بدون إنهاء التطبيق، بينما Close() على الفورم الرئيسية يغلق البرنامج كله." },
  { id: 10, set: 1, ch: 6, kind: "fill", q: "Complete the Timer Interval value to trigger every 3 seconds:", code: "timer1.Interval = ___;", answerText: ["3000", "3000ms", "3*1000"], placeholder: "اكتب الإجابة هنا...", explain: "كل ثانية = 1000 ملي ثانية، إذن 3 ثواني = 3000." },
  { id: 11, set: 1, ch: 6, kind: "mcq", q: "What is the only event of the Timer control?", opts: ["Timer_Start", "Timer_Run", "Tick", "IntervalChanged"], ans: 2, explain: "الـ Timer له حدث واحد فقط هو Tick، ويتكرر كل مدة Interval." },
  { id: 12, set: 1, ch: 6, kind: "tf", q: "True or False: If you omit timer1.Stop() inside timer1_Tick when opening Form2, the timer will keep opening Form2 repeatedly.", opts: ["True", "False"], ans: 0, explain: "صحيح (True) — لأن التايمر يكرر حدث Tick باستمرار حتى تستدعي timer1.Stop()." },
  { id: 13, set: 1, ch: 6, kind: "mcq", q: "Which CheckBox property supports three states (Checked, Unchecked, Indeterminate)?", opts: ["Checked", "CheckState", "ThreeStateMode", "Status"], ans: 1, explain: "خاصية CheckState تدعم الحالات الثلاث، بينما Checked ترجع true أو false فقط." },
  { id: 14, set: 1, ch: 6, kind: "design", q: "You want the user to pick ONE Gender AND ONE Payment method independently on the same Form. What control must wrap each group?", designHtml: `<div style="display:flex;gap:10px;direction:ltr;background:#F0F0F0;padding:8px;border:1px solid #999;"><fieldset style="border:1px solid #666;padding:4px 8px;margin:0;font-size:0.78rem;"><legend>Gender</legend>● Male ○ Female</fieldset><fieldset style="border:1px solid #666;padding:4px 8px;margin:0;font-size:0.78rem;"><legend>Payment</legend>● Cash ○ Card</fieldset></div>`, opts: ["Label", "GroupBox", "MenuStrip", "ToolTip"], ans: 1, explain: "الـ GroupBox (أو Panel) يعزل كل مجموعة RadioButton عن الأخرى ليمكن اختيار قيمة من كل مجموعة." },
  { id: 15, set: 1, ch: 6, kind: "mcq", q: "How do you link a ContextMenuStrip to a specific Button?", opts: ["Set Button.MenuStrip", "Set Button.ContextMenuStrip", "Call Menu.Attach(Button)", "Set Form.TopMost"], ans: 1, explain: "من خصائص الزر نختار خاصية ContextMenuStrip ونربطها بالقائمة المطلوبة." },
  { id: 21, set: 2, ch: 7, kind: "fill", q: "Complete the statement to add 'Green' to comboBox1 at runtime:", code: 'comboBox1.Items.___("Green");', answerText: ["Add", "Items.Add"], placeholder: "اكتب الإجابة هنا...", explain: "نستخدم comboBox1.Items.Add(\"Green\"); لإضافة عنصر جديد برمجياً." },
  { id: 22, set: 2, ch: 7, kind: "mcq", q: "Which statement removes 'Blue' from comboBox1?", opts: ['comboBox1.Delete("Blue");', 'comboBox1.Items.Remove("Blue");', 'comboBox1.RemoveItem("Blue");', 'comboBox1.Clear("Blue");'], ans: 1, explain: "دالة Items.Remove(\"Blue\") تحذف العنصر المحدد من القائمة." },
  { id: 23, set: 2, ch: 7, kind: "fill", q: "Complete the method name that advances a ProgressBar by its Step value:", code: "progressBar1.___();", answerText: ["PerformStep", "progressBar1.PerformStep"], placeholder: "اكتب الإجابة هنا...", explain: "دالة PerformStep() تحرك شريط التقدم بمقدار خاصية Step." },
  { id: 24, set: 2, ch: 7, kind: "design", q: "To make this ProgressBar fill from Right to Left in an Arabic interface, which two properties must be set to true?", designHtml: `<div style="width:220px;height:20px;background:#E6E6E6;border:1px solid #999;display:flex;justify-content:flex-end;"><div style="width:65%;height:100%;background:#06B025;"></div></div>`, opts: ["RightToLeft & RightToLeftLayout", "Dock & Anchor", "Reverse & Mirror", "Style & Step"], ans: 0, explain: "تفعيل RightToLeft مع RightToLeftLayout يجعل الشريط يمتلئ من اليمين إلى اليسار." },
  { id: 25, set: 2, ch: 7, kind: "mcq", q: "Which ToolTip property displays the hint inside a rounded speech balloon?", opts: ["ShowBalloon", "IsBalloon", "BalloonStyle", "ToolTipStyle"], ans: 1, explain: "خاصية IsBalloon = true تغير شكل الـ ToolTip من مستطيل عادي إلى بالونة." },
  { id: 26, set: 2, ch: 7, kind: "fill", q: "Complete the method call to attach a hint to btnSave:", code: 'toolTip1.___(btnSave, "Click to save");', answerText: ["SetToolTip", "toolTip1.SetToolTip"], placeholder: "اكتب الإجابة هنا...", explain: "دالة SetToolTip(Control, \"text\") تربط نص التلميح بالعنصر." },
  { id: 27, set: 2, ch: 7, kind: "tf", q: "True or False: Setting panel1.Enabled = false disables all Buttons and TextBoxes placed inside panel1.", opts: ["True", "False"], ans: 0, explain: "صحيح (True) — تعطيل أو إخفاء الـ Panel ينطبق تلقائياً على جميع الأدوات بداخله." },
  { id: 28, set: 2, ch: 7, kind: "mcq", q: "Which property makes a TabControl expand to fill the entire Form automatically?", opts: ["Dock = DockStyle.Fill", "SizeMode = Zoom", "WindowState = Maximized", "AutoSize = true"], ans: 0, explain: "خاصية Dock = DockStyle.Fill تجعل التبويبات تملأ مساحة الفورم بالكامل." },
  { id: 29, set: 2, ch: 8, kind: "mcq", q: "What is the correct Filter format to show only BMP and JPG files in OpenFileDialog?", opts: ["Image Files (*.bmp, *.jpg)", "Image Files | *.bmp; *.jpg", "*.bmp / *.jpg", "Images: bmp;jpg"], ans: 1, explain: "الفلتر يفصل الوصف عن الامتدادات بعلامة | وبين كل امتداد وآخر بفاصلة منقوطة ;." },
  { id: 30, set: 2, ch: 8, kind: "fill", q: "Complete the condition to verify the user clicked OK in OpenFileDialog:", code: "if (openFileDialog1.ShowDialog() == DialogResult.___)", answerText: ["OK", "DialogResult.OK"], placeholder: "اكتب الإجابة هنا...", explain: "نفحص DialogResult.OK للتأكد من أن المستخدم اختار ملفاً ولم يضغط Cancel." },
  { id: 31, set: 2, ch: 8, kind: "design", q: "You want an image inside PictureBox to fit cleanly WITHOUT stretching or distorting its proportions. Which SizeMode should you pick?", designHtml: `<div style="width:140px;height:70px;border:2px inset #888;background:#FFF;display:flex;align-items:center;justify-content:center;"><div style="width:82px;height:56px;background:#DBEAFE;border:1px solid #2563EB;display:flex;align-items:center;justify-content:center;font-size:0.74rem;font-weight:700;">Proportional</div></div>`, opts: ["StretchImage", "Normal", "Zoom", "AutoSize"], ans: 2, explain: "وضع Zoom يحافظ على نسبة الطول للعرض (Aspect Ratio) عكس StretchImage الذي يمط الصورة." },
  { id: 32, set: 2, ch: 8, kind: "mcq", q: "Which method loads an image from a disk path into pictureBox1.Image?", opts: ["Image.Open(path)", "Image.FromFile(path)", "PictureBox.LoadPath(path)", "File.ReadImage(path)"], ans: 1, explain: "نستخدم Image.FromFile(path) لتحميل الصورة من مسارها." },
  { id: 33, set: 2, ch: 8, kind: "mcq", q: "Which namespace must be imported to use FileStream, StreamReader, and StreamWriter?", opts: ["System.Files", "System.Data", "System.IO", "System.Drawing"], ans: 2, explain: "كلاسات التعامل مع الملفات موجودة داخل مكتبة using System.IO;." },
  { id: 34, set: 2, ch: 8, kind: "fill", q: "Complete the StreamReader method that reads the entire text file at once:", code: "txtContent.Text = sr.___();", answerText: ["ReadToEnd", "sr.ReadToEnd"], placeholder: "اكتب الإجابة هنا...", explain: "دالة ReadToEnd() تقرأ كل النص الموجود في الملف دفعة واحدة." },
  { id: 35, set: 2, ch: 8, kind: "tf", q: "True or False: Forgetting sr.Close() and fs.Close() after reading a file can leave the file locked in memory.", opts: ["True", "False"], ans: 0, explain: "صحيح (True) — إغلاق الـ StreamReader والـ FileStream ضروري لتحرير الملف من الذاكرة." },
  { id: 51, set: 3, ch: 9, kind: "mcq", q: "Which NumericUpDown property controls how many digits appear after the decimal point (e.g., 3.50 for GPA)?", opts: ["Precision", "DecimalPlaces", "FractionDigits", "CustomFormat"], ans: 1, explain: "خاصية DecimalPlaces تحدد عدد الخانات العشرية المعروضة داخل NumericUpDown (مثل 2 لعرض GPA)." },
  { id: 52, set: 3, ch: 9, kind: "mcq", q: "To display a DateTimePicker as dd/MM/yyyy, which two properties must be configured together?", opts: ["Style = Custom & Mask = dd/MM/yyyy", "Format = Custom & CustomFormat = \"dd/MM/yyyy\"", "DateFormat = Short & Text = dd/MM/yyyy", "CustomMode = true & Value = \"dd/MM/yyyy\""], ans: 1, explain: "لازم نضبط Format = DateTimePickerFormat.Custom أولاً، ثم نكتب \"dd/MM/yyyy\" داخل CustomFormat." },
  { id: 53, set: 3, ch: 9, kind: "mcq", q: "Inside dataGridView1_CellClick, why must we check if (e.RowIndex != -1) before accessing Rows[e.RowIndex]?", opts: ["Because row 0 is read-only", "Because clicking a column header sets e.RowIndex to -1 and causes a crash", "Because negative rows store deleted records", "Because Cells starts at index 1"], ans: 1, explain: "عند الضغط على رأس العمود (Column Header) تكون قيمة e.RowIndex = -1، والشرط يمنع حدوث Exception." },
  { id: 54, set: 3, ch: 9, kind: "tf", q: "True or False: Calling mainen.tblStudents.Add(obj) immediately inserts the new student into SQL Server without calling SaveChanges().", opts: ["True", "False"], ans: 1, explain: "خطأ (False) — دالة Add(obj) تضيف الكائن للذاكرة فقط بحالة Added، ولا يُرسل أمر INSERT لـ SQL Server إلا عند استدعاء SaveChanges()." },
  { id: 55, set: 3, ch: 9, kind: "fill", q: "Complete the Entity Framework method that loads all rows from tblStudents into a List for DataGridView:", code: "dataGridView1.DataSource = mainen.tblStudents.___();", answerText: ["ToList", "tblStudents.ToList"], placeholder: "اكتب الإجابة هنا...", explain: "دالة ToList() تنفذ استعلام SELECT * وتعيد جميع الصفوف لعرضها في dataGridView1.DataSource." },
  { id: 56, set: 3, ch: 9, kind: "fill", q: "Complete the method used to locate a single student record by its Primary Key (id) before updating or deleting:", code: "var obj = mainen.tblStudents.___(id);", answerText: ["Find", "tblStudents.Find"], placeholder: "اكتب الإجابة هنا...", explain: "دالة Find(id) تبحث عن الصف باستخدام المفتاح الأساسي Primary Key مباشرة." },
  { id: 57, set: 3, ch: 9, kind: "tf", q: "True or False: When updating an existing student fetched with Find(id), you must call mainen.tblStudents.Add(obj) again before SaveChanges().", opts: ["True", "False"], ans: 1, explain: "خطأ (False) — لأن DbContext يتتبع الكائن الذي جلبه بـ Find(id) تلقائياً، وبمجرد تعديل خصائصه واستدعاء SaveChanges() يرسل SQL UPDATE." },
  { id: 58, set: 3, ch: 9, kind: "mcq", q: "In the auto-generated tblStudent class, what does the question mark (?) mean in double? gpa and DateTime? date?", opts: ["The property is read-only", "The column is a Primary Key", "The property is Nullable and can hold NULL from SQL Server", "The property is optional at compile time only"], ans: 2, explain: "علامة الاستفهام (?) تعني Nullable<T> أي أن العمود في SQL Server يقبل قيمة NULL." },
  { id: 59, set: 3, ch: 9, kind: "mcq", q: "Which file stores the Entity Framework connectionString (server name, database name StudentDB, and credentials) outside the C# code?", opts: ["Program.cs", "App.config", "Form1.Designer.cs", "tblStudent.cs"], ans: 1, explain: "ملف App.config يخزن الـ connectionStrings (مثل name=\"StudentDBEntities\" و initial catalog=StudentDB) لتسهيل تغيير السيرفر بدون إعادة كتابة الكود." },
  { id: 60, set: 3, ch: 9, kind: "design", q: "Look at this Student Manager search bar. Which LINQ expression filters tblStudents by a partial name match (SQL LIKE '%...%')?", designHtml: `<div style="display:flex;gap:6px;align-items:center;background:#F0F0F0;padding:8px;border:1px solid #999;direction:ltr;font-family:'Segoe UI',sans-serif;font-size:0.78rem;"><input type="text" value="Ali" readonly style="width:110px;padding:2px 6px;border:1px solid #7A7A7A;background:#FFF;" /><button type="button" style="padding:2px 10px;">Search</button></div>`, opts: ["mainen.tblStudents.Find(txtSearch.Text)", "mainen.tblStudents.Where(s => s.name.Contains(txtSearch.Text)).ToList()", "mainen.tblStudents.Remove(txtSearch.Text)", "mainen.tblStudents.Add(txtSearch.Text)"], ans: 1, explain: "تعبير Where(s => s.name.Contains(txtSearch.Text)).ToList() يترجمه Entity Framework إلى WHERE name LIKE '%...%'." }
];

const EXAMS = {
  1: {
    title: "الامتحان الشامل الأول (Chapters 5–9)",
    questions: [
      { id: 101, ch: 5, kind: "mcq", q: "Which Form property controls whether the window appears in the Windows taskbar at the bottom of the screen?", opts: ["TopMost", "ShowInTaskbar", "ControlBox", "WindowState"], ans: 1, explain: "خاصية ShowInTaskbar تتحكم في ظهور أو إخفاء أيقونة الفورم من شريط المهام (Taskbar)." },
      { id: 102, ch: 5, kind: "mcq", q: "Which Form property determines whether a Form opens as Normal, Minimized, or Maximized?", opts: ["StartPosition", "FormBorderStyle", "WindowState", "Dock"], ans: 2, explain: "خاصية WindowState تحدد حالة حجم النافذة عند التشغيل (Normal أو Minimized أو Maximized)." },
      { id: 103, ch: 5, kind: "tf", q: "True or False: Setting this.BackColor = Color.LightBlue inside Form1_Load changes the Form's background color as it opens.", opts: ["True", "False"], ans: 0, explain: "صحيح (True) — حدث Form_Load يُنفذ تلقائياً قبل عرض الفورم للمستخدم مباشرة." },
      { id: 104, ch: 5, kind: "fill", q: "Complete the C# statement to change the text color of lblMsg to Red:", code: "lblMsg.___ = Color.Red;", answerText: ["ForeColor", "lblMsg.ForeColor"], placeholder: "اكتب الإجابة هنا...", explain: "خاصية ForeColor تغير لون الخط (النص)، أما BackColor فتغير لون الخلفية." },
      { id: 105, ch: 5, kind: "design", q: "Look at this TextBox displaying several paragraphs with a vertical scrollbar. Which property must be set to true first to allow multiple lines?", designHtml: `<div style="width:210px;height:64px;background:#FFF;border:1px solid #7A7A7A;padding:5px 8px;font-size:0.76rem;text-align:left;direction:ltr;overflow-y:scroll;line-height:1.4;">Line 1: Welcome to IT202<br/>Line 2: C# WinForms<br/>Line 3: TextBox Notes</div>`, opts: ["WordWrap", "Multiline", "ReadOnly", "AutoSize"], ans: 1, explain: "تفعيل Multiline = true هو الشرط الأساسي لكتابة أكثر من سطر داخل الـ TextBox." },
      { id: 106, ch: 6, kind: "mcq", q: "What is the key difference between f2.Show() and f2.ShowDialog() when opening a second Form?", opts: ["Show() closes Form1 automatically", "ShowDialog() blocks interacting with Form1 until Form2 closes", "ShowDialog() hides Form2 in the taskbar", "There is no difference between them"], ans: 1, explain: "دالة ShowDialog() تفتح الفورم الثانية كنافذة مستقلة (Modal) تمنع الرجوع للفورم الأولى حتى تُغلق." },
      { id: 107, ch: 6, kind: "mcq", q: "Which Timer property controls whether the timer is currently active or paused?", opts: ["Running", "Active", "Enabled", "Visible"], ans: 2, explain: "خاصية Enabled = true تشغل التايمر، و Enabled = false توقفه مؤقتاً." },
      { id: 108, ch: 6, kind: "fill", q: "Complete the method call that stops timer1 from firing further Tick events:", code: "timer1.___();", answerText: ["Stop", "timer1.Stop"], placeholder: "اكتب الإجابة هنا...", explain: "دالة timer1.Stop() توقف التايمر فوراً وتمنع تكرار حدث Tick." },
      { id: 109, ch: 6, kind: "tf", q: "True or False: If two RadioButtons are placed directly on the same Form without a GroupBox, the user can select both at the same time.", opts: ["True", "False"], ans: 1, explain: "خطأ (False) — كل الـ RadioButtons الموجودة في نفس الحاوية تكون مجموعة واحدة لا يُختار منها إلا زر واحد فقط." },
      { id: 110, ch: 6, kind: "mcq", q: "Which event fires automatically whenever a CheckBox changes between checked and unchecked?", opts: ["TextChanged", "CheckedChanged", "SelectedIndexChanged", "ValueChanged"], ans: 1, explain: "حدث CheckedChanged يعمل كلما تغيرت حالة الاختيار في CheckBox أو RadioButton." },
      { id: 111, ch: 7, kind: "mcq", q: "Which ComboBox expression returns the total number of items currently stored in its list?", opts: ["comboBox1.Length", "comboBox1.Items.Count", "comboBox1.Count", "comboBox1.Size"], ans: 1, explain: "خاصية Items.Count ترجع العدد الإجمالي للعناصر الموجودة داخل الـ ComboBox." },
      { id: 112, ch: 7, kind: "fill", q: "Complete the method name to delete the item at index 0 from comboBox1:", code: "comboBox1.Items.___(0);", answerText: ["RemoveAt", "Items.RemoveAt"], placeholder: "اكتب الإجابة هنا...", explain: "دالة Items.RemoveAt(index) تحذف العنصر حسب رقمه الترتيبي، عكس Remove التي تحذف بالقيمة." },
      { id: 113, ch: 7, kind: "mcq", q: "Which ProgressBar property defines how much Value increases each time PerformStep() is called?", opts: ["Increment", "Step", "Interval", "Maximum"], ans: 1, explain: "خاصية Step تحدد مقدار الزيادة في كل مرة يتم فيها استدعاء PerformStep()." },
      { id: 114, ch: 7, kind: "design", q: "Look at this TabControl with three tabs. Which property stores the collection of pages (TabPage) inside it?", designHtml: `<div style="width:230px;direction:ltr;font-family:'Segoe UI',sans-serif;font-size:0.75rem;"><div style="display:flex;gap:2px;"><span style="background:#FFF;border:1px solid #888;border-bottom:none;padding:3px 10px;font-weight:700;">Home</span><span style="background:#E2E8F0;border:1px solid #999;padding:3px 10px;">Profile</span><span style="background:#E2E8F0;border:1px solid #999;padding:3px 10px;">Settings</span></div><div style="background:#FFF;border:1px solid #888;padding:10px;text-align:left;">Active TabPage Content</div></div>`, opts: ["Items", "TabPages", "ControlsList", "Panels"], ans: 1, explain: "خاصية TabPages هي المجموعة التي تحتوي على جميع صفحات التبويبات داخل الـ TabControl." },
      { id: 115, ch: 8, kind: "mcq", q: "Which OpenFileDialog property allows the user to pick multiple files at once?", opts: ["AllowMultiple", "Multiselect", "MultiFile", "SelectAll"], ans: 1, explain: "تفعيل Multiselect = true يسمح باختيار أكثر من ملف، وتقرأ المسارات من خاصية FileNames." },
      { id: 116, ch: 8, kind: "tf", q: "True or False: SaveFileDialog automatically writes and saves the file to disk as soon as the user clicks Save, without needing any C# saving code.", opts: ["True", "False"], ans: 1, explain: "خطأ (False) — الـ SaveFileDialog يحدد المسار والاسم فقط في FileName، ولازم تكتب كود الحفظ بنفسك." },
      { id: 117, ch: 8, kind: "fill", q: "Complete the method name to save the image displayed in pictureBox1 to a file path:", code: "pictureBox1.Image.___(saveFileDialog1.FileName);", answerText: ["Save", "Image.Save"], placeholder: "اكتب الإجابة هنا...", explain: "دالة Image.Save(path) تحفظ الصورة الموجودة في الـ PictureBox على المسار المختار." },
      { id: 118, ch: 8, kind: "mcq", q: "Which FileAccess value opens a FileStream strictly for writing data to a file?", opts: ["FileAccess.Output", "FileAccess.Write", "FileAccess.Save", "FileAccess.Modify"], ans: 1, explain: "FileAccess.Write يفتح الـ FileStream للكتابة فقط، و FileAccess.Read للقراءة فقط." },
      { id: 16, ch: 6, kind: "mcq", q: "Which ComboBox DropDownStyle prevents typing custom text and forces choosing from the list only?", opts: ["Simple", "DropDown", "DropDownList", "ReadOnly"], ans: 2, explain: "وضع DropDownList يمنع الكتابة الحرة ويجبر المستخدم على الاختيار من القائمة فقط." },
      { id: 17, ch: 6, kind: "fill", q: "Write the event name that fires when the user picks a different item in a ComboBox:", code: "private void comboBox1____(object sender, EventArgs e)", answerText: ["SelectedIndexChanged", "comboBox1_SelectedIndexChanged"], placeholder: "اكتب الإجابة هنا...", explain: "الحدث الافتراضي للـ ComboBox هو SelectedIndexChanged." },
      { id: 18, ch: 6, kind: "tf", q: "True or False: MenuStrip items use the Click event (ToolStripMenuItem_Click) to run code.", opts: ["True", "False"], ans: 0, explain: "صحيح (True) — كل عنصر في MenuStrip أو ContextMenuStrip ينفذ كوده عبر حدث Click." },
      { id: 19, ch: 5, kind: "mcq", q: "Which Button property controls whether the button looks flat, popup, or standard?", opts: ["BorderStyle", "FlatStyle", "ButtonMode", "Appearance"], ans: 1, explain: "خاصية FlatStyle تتحكم في شكل الزر (Flat, Popup, Standard, System)." },
      { id: 20, ch: 6, kind: "mcq", q: "Which AutoCompleteMode both shows a dropdown suggestion list AND appends matching text while typing?", opts: ["Suggest", "Append", "SuggestAppend", "AutoFill"], ans: 2, explain: "SuggestAppend يجمع بين إظهار القائمة المقترحة وإكمال النص تلقائياً." },
      { id: 36, ch: 8, kind: "mcq", q: "Which FileMode adds new text to the end of an existing file without erasing its previous content?", opts: ["FileMode.Create", "FileMode.Truncate", "FileMode.Append", "FileMode.CreateNew"], ans: 2, explain: "FileMode.Append يضيف البيانات الجديدة في نهاية الملف مع الإبقاء على المحتوى القديم." },
      { id: 42, ch: 7, kind: "mcq", q: "Which ComboBox property returns the zero-based position of the currently selected item (-1 if nothing is selected)?", opts: ["SelectedItem", "SelectedIndex", "Text", "Items.Count"], ans: 1, explain: "خاصية SelectedIndex ترجع رقم ترتيب العنصر المختار بدءاً من 0، وترجع -1 لو مفيش حاجة متعلمة." },
      { id: 43, ch: 7, kind: "tf", q: "True or False: Calling comboBox1.Items.Clear() deletes all items from the ComboBox at once.", opts: ["True", "False"], ans: 0, explain: "صحيح (True) — دالة Items.Clear() تمسح كل العناصر الموجودة داخل القائمة دفعة واحدة." },
      { id: 44, ch: 7, kind: "mcq", q: "What is the default Maximum value of a ProgressBar when first dragged onto a Form?", opts: ["10", "50", "100", "1000"], ans: 2, explain: "القيمة الافتراضية لـ Minimum هي 0 ولـ Maximum هي 100." },
      { id: 45, ch: 7, kind: "mcq", q: "Which ProgressBar Style displays a continuously scrolling green block when the exact duration is unknown?", opts: ["Blocks", "Continuous", "Marquee", "Infinite"], ans: 2, explain: "وضع Marquee يعرض حركة مستمرة بدون نسبة محددة، مناسب لعمليات التحميل غير معروفة المدة." },
      { id: 137, ch: 6, kind: "mcq", q: "Which CheckBox property must be set to true so clicking it cycles through Checked, Unchecked, and Indeterminate?", opts: ["CheckState", "ThreeState", "AllowIndeterminate", "MultiState"], ans: 1, explain: "تفعيل ThreeState = true يسمح للمستخدم بالتبديل بين الحالات الثلاث عند الضغط على الـ CheckBox." },
      { id: 138, ch: 8, kind: "tf", q: "True or False: Setting OpenFileDialog.Title changes the text shown in the top title bar of the file chooser dialog.", opts: ["True", "False"], ans: 0, explain: "صحيح (True) — خاصية Title تحدد العنوان الظاهر أعلى نافذة اختيار الملفات." },
      { id: 141, ch: 9, kind: "mcq", q: "What data type does numericUpDown1.Value return in C#, requiring a cast like (double) when saving to a float SQL column?", opts: ["int", "float", "decimal", "string"], ans: 2, explain: "خاصية Value في NumericUpDown من النوع decimal، لذا نكتب (double)numericUpDown1.Value عند حفظها في عمود gpa." },
      { id: 142, ch: 9, kind: "fill", q: "Complete the Entity Framework method call that deletes the found student object before SaveChanges():", code: "mainen.tblStudents.___(obj);", answerText: ["Remove", "tblStudents.Remove"], placeholder: "اكتب الإجابة هنا...", explain: "نستخدم mainen.tblStudents.Remove(obj); لتحديد السجل للحذف ثم SaveChanges() لتنفيذ SQL DELETE." },
      { id: 143, ch: 9, kind: "mcq", q: "Why do we NOT assign obj.id when creating a new tblStudent in btnAdd_Click?", opts: ["id is a string property", "SQL Server generates id automatically because it is an Identity Primary Key", "Entity Framework ignores all integers", "txtId is always hidden"], ans: 1, explain: "عمود id معرف في SQL Server كـ Primary Key Identity فيتم توليده تلقائياً عند تنفيذ INSERT." },
      { id: 144, ch: 9, kind: "tf", q: "True or False: mainen.SaveChanges() returns an int representing the number of database rows affected by the operation.", opts: ["True", "False"], ans: 0, explain: "صحيح (True) — SaveChanges() ترجع عدداً صحيحاً يمثل عدد الصفوف المتأثرة (مثل 1 عند نجاح حفظ طالب واحد)." },
      { id: 145, ch: 9, kind: "mcq", q: "In Entity Framework Database-First, what does each class property (e.g., obj.name, obj.gpa) map to in SQL Server?", opts: ["A separate database", "A column in the table", "A button on Form1", "A connection string"], ans: 1, explain: "في Entity Framework: الجدول يتحول إلى Class، والعمود إلى Property، والصف إلى Object." }
    ]
  },
  2: {
    title: "الامتحان الشامل الثاني (Chapters 5–9)",
    questions: [
      { id: 119, ch: 5, kind: "mcq", q: "Which TextBox property limits the maximum number of characters a user is allowed to type?", opts: ["CharacterLimit", "MaxLength", "TextSize", "MaxChars"], ans: 1, explain: "خاصية MaxLength تحدد الحد الأقصى لعدد الحروف المسموح بكتابتها داخل الـ TextBox." },
      { id: 120, ch: 5, kind: "fill", q: "Write the default event name that fires every time the user types or edits text inside textBox1:", code: "private void textBox1____(object sender, EventArgs e)", answerText: ["TextChanged", "textBox1_TextChanged"], placeholder: "اكتب الإجابة هنا...", explain: "الحدث الافتراضي للـ TextBox هو TextChanged، ويعمل مع أي تغيير في النص." },
      { id: 121, ch: 5, kind: "tf", q: "True or False: Setting Label.AutoSize = false lets you manually resize the Label's width and height on the Form.", opts: ["True", "False"], ans: 0, explain: "صحيح (True) — عندما يكون AutoSize = true يتغير حجم الـ Label تلقائياً حسب طول النص ولا يمكنك تعديل حجمه يدوياً." },
      { id: 122, ch: 5, kind: "design", q: "Look at this grayed-out Submit button that ignores user clicks. Which property was set to false?", designHtml: `<div style="padding:10px;background:#F0F0F0;border:1px solid #CCC;display:inline-block;"><button type="button" disabled style="padding:5px 16px;font-family:'Segoe UI',sans-serif;font-size:0.82rem;opacity:0.5;cursor:not-allowed;">Submit Order</button></div>`, opts: ["Visible", "Enabled", "ReadOnly", "Locked"], ans: 1, explain: "خاصية Enabled = false تعطل الزر وتجعله باهتاً غير قابل للضغط مع بقائه ظاهراً على الشاشة." },
      { id: 123, ch: 6, kind: "mcq", q: "Which method completely shuts down the entire Windows Forms application even if hidden forms remain open?", opts: ["this.Hide()", "Form.Stop()", "Application.Exit()", "Environment.Hide()"], ans: 2, explain: "دالة Application.Exit() تغلق كل الفورمات المفتوحة والمخفية وتنهي البرنامج بالكامل." },
      { id: 124, ch: 6, kind: "mcq", q: "Which Form property changes the window frame style (e.g., FixedSingle or None) to prevent the user from resizing it?", opts: ["FlatStyle", "FormBorderStyle", "WindowStyle", "SizeMode"], ans: 1, explain: "خاصية FormBorderStyle تتحكم في شكل حدود الفورم وإمكانية تغيير حجمها." },
      { id: 125, ch: 6, kind: "fill", q: "Complete the method call that starts timer1 running:", code: "timer1.___();", answerText: ["Start", "timer1.Start"], placeholder: "اكتب الإجابة هنا...", explain: "دالة timer1.Start() تبدأ تشغيل التايمر (وتكافئ تعيين timer1.Enabled = true)." },
      { id: 126, ch: 6, kind: "mcq", q: "Which AutoCompleteSource option makes a ComboBox suggest matches directly from its own Items list?", opts: ["CustomSource", "ListItems", "AllUrl", "FileSystem"], ans: 1, explain: "تعيين AutoCompleteSource = ListItems يجعل الإكمال التلقائي يقرأ من عناصر القائمة نفسها." },
      { id: 127, ch: 6, kind: "tf", q: "True or False: A ContextMenuStrip automatically docks as a permanent top menu bar at the top edge of the Form.", opts: ["True", "False"], ans: 1, explain: "خطأ (False) — الـ MenuStrip هو شريط القوائم العلوي، أما ContextMenuStrip فهي قائمة تظهر عند الضغط كليك يمين." },
      { id: 128, ch: 7, kind: "mcq", q: "Which ProgressBar property holds the current progress level between Minimum and Maximum?", opts: ["Step", "Progress", "Value", "Position"], ans: 2, explain: "خاصية Value تخزن القيمة الحالية للتقدم داخل شريط الـ ProgressBar." },
      { id: 129, ch: 7, kind: "mcq", q: "What is the main difference between GroupBox and Panel as container controls?", opts: ["Panel cannot contain RadioButtons", "GroupBox has a visible title caption, while Panel has no title and supports AutoScroll", "GroupBox cannot be hidden", "Panel only holds one control"], ans: 1, explain: "الـ GroupBox يظهر بإطار وعنوان نصي (Text)، بينما الـ Panel بدون عنوان ويدعم أشرطة التمرير عبر AutoScroll." },
      { id: 130, ch: 7, kind: "fill", q: "Complete the ToolTip property that displays a bold heading at the top of the tooltip popup:", code: 'toolTip1.___ = "Quick Tip";', answerText: ["ToolTipTitle", "toolTip1.ToolTipTitle"], placeholder: "اكتب الإجابة هنا...", explain: "خاصية ToolTipTitle تضيف عنواناً بارزاً أعلى نص التلميح." },
      { id: 131, ch: 7, kind: "design", q: "In this TabControl, the second tab (Settings) is currently active. What is the value of tabControl1.SelectedIndex?", designHtml: `<div style="width:230px;direction:ltr;font-family:'Segoe UI',sans-serif;font-size:0.75rem;"><div style="display:flex;gap:2px;"><span style="background:#E2E8F0;border:1px solid #999;padding:3px 10px;">General</span><span style="background:#FFF;border:1px solid #2563EB;border-bottom:none;padding:3px 10px;font-weight:700;color:#2563EB;">Settings</span><span style="background:#E2E8F0;border:1px solid #999;padding:3px 10px;">About</span></div><div style="background:#FFF;border:1px solid #2563EB;padding:10px;text-align:left;">Settings Tab Active</div></div>`, opts: ["0", "1", "2", "3"], ans: 1, explain: "الترقيم في SelectedIndex يبدأ من صفر (0 للأول، 1 للثاني، 2 للثالث)." },
      { id: 132, ch: 7, kind: "tf", q: "True or False: Calling progressBar1.Increment(10) increases the ProgressBar's current Value by 10.", opts: ["True", "False"], ans: 0, explain: "صحيح (True) — دالة Increment(n) تزيد قيمة الـ ProgressBar بالمقدار الممرر لها مباشرة." },
      { id: 133, ch: 8, kind: "mcq", q: "Which PictureBox SizeMode automatically resizes the PictureBox itself to match the image's exact width and height?", opts: ["Zoom", "StretchImage", "AutoSize", "CenterImage"], ans: 2, explain: "وضع AutoSize يغيّر حجم أداة الـ PictureBox نفسها لتطابق الأبعاد الأصلية للصورة." },
      { id: 134, ch: 8, kind: "mcq", q: "Which StreamReader method reads only a single line of text from a file on each call?", opts: ["ReadToEnd()", "ReadLine()", "ReadChar()", "GetLine()"], ans: 1, explain: "دالة ReadLine() تقرأ سطراً واحداً فقط في كل مرة، بينما ReadToEnd() تقرأ الملف كله." },
      { id: 135, ch: 8, kind: "fill", q: "Complete the FileMode option that opens an existing file for reading (and throws an error if it does not exist):", code: "FileStream fs = new FileStream(path, FileMode.___, FileAccess.Read);", answerText: ["Open", "FileMode.Open"], placeholder: "اكتب الإجابة هنا...", explain: "FileMode.Open يفتح ملفاً موجوداً بالفعل فقط." },
      { id: 136, ch: 8, kind: "tf", q: "True or False: Opening a FileStream with FileMode.Create overwrites the file if a file with the same name already exists.", opts: ["True", "False"], ans: 0, explain: "صحيح (True) — FileMode.Create ينشئ ملفاً جديداً ويمسح محتوى الملف القديم لو كان موجوداً بنفس الاسم." },
      { id: 37, ch: 5, kind: "mcq", q: "Which Form property makes a window stay always on top of all other windows?", opts: ["StartPosition", "TopMost", "ShowInTaskbar", "WindowState"], ans: 1, explain: "خاصية TopMost = true تجعل الفورم تظل فوق كل النوافذ الأخرى دائماً." },
      { id: 38, ch: 5, kind: "fill", q: "Complete the C# statement to display the integer variable sum inside lblResult:", code: "lblResult.Text = sum.___();", answerText: ["ToString", "Convert.ToString"], placeholder: "اكتب الإجابة هنا...", explain: "دالة ToString() تحول الرقم إلى نص ليتم عرضه داخل خاصية Text الخاصة بالـ Label." },
      { id: 39, ch: 5, kind: "tf", q: "True or False: Setting TextBox.ReadOnly = true allows the user to copy the text but prevents editing it.", opts: ["True", "False"], ans: 0, explain: "صحيح (True) — خاصية ReadOnly تمنع التعديل لكنها تتيح للمستخدم تحديد ونسخ النص عادي." },
      { id: 40, ch: 6, kind: "mcq", q: "Which MenuStrip feature lets the user trigger a menu item using a keyboard combination like Ctrl+S?", opts: ["Text", "ShortcutKeys", "CheckOnClick", "ToolTipText"], ans: 1, explain: "خاصية ShortcutKeys تربط عنصر القائمة باختصار لوحة مفاتيح مثل Ctrl+S أو Ctrl+O." },
      { id: 41, ch: 6, kind: "design", q: "A Timer is added to Form1 with Interval = 500 and Enabled = true. How many times will the Tick event fire in 2 seconds?", designHtml: `<div style="display:inline-flex;align-items:center;gap:8px;padding:6px 12px;background:#FFF;border:1.5px solid #2563EB;border-radius:4px;font-family:'JetBrains Mono',monospace;font-size:0.78rem;direction:ltr;"><span>⏱ timer1</span><span style="color:#059669;font-weight:700;">Interval = 500 ms</span></div>`, opts: ["2 times", "4 times", "5 times", "500 times"], ans: 1, explain: "كل 500 ملي ثانية = نصف ثانية، إذن في ثانيتين (2000ms) يتكرر حدث Tick عدد 4 مرات." },
      { id: 46, ch: 7, kind: "fill", q: "Complete the property name that sets the delay (in ms) before a ToolTip appears:", code: "toolTip1.___ = 500;", answerText: ["InitialDelay", "toolTip1.InitialDelay"], placeholder: "اكتب الإجابة هنا...", explain: "خاصية InitialDelay تحدد مدة الانتظار بالملي ثانية قبل ظهور التلميح عند الوقوف بالماوس." },
      { id: 47, ch: 7, kind: "mcq", q: "Which Panel property automatically shows scrollbars when inner controls exceed the Panel's visible size?", opts: ["AutoSize", "AutoScroll", "Dock", "BorderStyle"], ans: 1, explain: "تفعيل AutoScroll = true يظهر أشرطة التمرير تلقائياً لو العناصر جوه الـ Panel أكبر من مساحته." },
      { id: 48, ch: 8, kind: "mcq", q: "Which OpenFileDialog property returns the full path of the single file selected by the user?", opts: ["FilePath", "FileName", "SelectedFile", "FullPath"], ans: 1, explain: "خاصية FileName ترجع المسار الكامل للملف المختار مثل C:\\Images\\pic.jpg." },
      { id: 49, ch: 8, kind: "design", q: "Look at this SaveFileDialog setup. Which property sets the folder that opens first when ShowDialog() is called?", designHtml: `<div style="background:#FFF;border:1px solid #94A3B8;padding:6px 10px;border-radius:3px;font-family:'JetBrains Mono',monospace;font-size:0.76rem;direction:ltr;">📁 C:\Users\Student\Documents</div>`, opts: ["Filter", "InitialDirectory", "FileName", "DefaultExt"], ans: 1, explain: "خاصية InitialDirectory تحدد المجلد الافتراضي الذي تفتح عليه نافذة اختيار أو حفظ الملف." },
      { id: 50, ch: 8, kind: "fill", q: "Complete the StreamWriter method that writes a line of text followed by a newline:", code: 'sw.___("Hello IT202");', answerText: ["WriteLine", "sw.WriteLine"], placeholder: "اكتب الإجابة هنا...", explain: "دالة WriteLine() تكتب النص وتنزل سطراً جديداً داخل الملف." },
      { id: 139, ch: 5, kind: "mcq", q: "Which Button property hides the button completely from the Form while keeping it in memory?", opts: ["Enabled = false", "Visible = false", "Opacity = 0", "HideBox = true"], ans: 1, explain: "تعيين Visible = false يخفي الزر تماماً عن المستخدم، ويمكن إظهاره مرة أخرى بـ Visible = true." },
      { id: 140, ch: 7, kind: "mcq", q: "Which ComboBox property returns the actual object/value of the item currently selected by the user?", opts: ["SelectedIndex", "SelectedItem", "Items.Count", "DropDownStyle"], ans: 1, explain: "خاصية SelectedItem ترجع العنصر المختار نفسه، بينما SelectedIndex ترجع رقمه الترتيبي." },
      { id: 146, ch: 9, kind: "mcq", q: "In DateTimePicker CustomFormat = \"dd/MM/yyyy\", why must MM be uppercase instead of lowercase mm?", opts: ["Uppercase MM means Months, whereas lowercase mm means Minutes", "Lowercase mm causes a compiler error", "Uppercase MM means Milliseconds", "C# ignores case in CustomFormat"], ans: 0, explain: "في صيغ التاريخ بـ C# تعني MM الشهور (Months) بينما تعني mm الدقائق (Minutes)." },
      { id: 147, ch: 9, kind: "fill", q: "Complete the property name that connects a List of tblStudent objects to dataGridView1:", code: "dataGridView1.___ = list;", answerText: ["DataSource", "dataGridView1.DataSource"], placeholder: "اكتب الإجابة هنا...", explain: "خاصية DataSource تربط الـ DataGridView بقائمة البيانات لعرضها تلقائياً في صفوف وأعمدة." },
      { id: 148, ch: 9, kind: "mcq", q: "Where should StudentDBEntities mainen = new StudentDBEntities(); be declared inside Form1?", opts: ["Only inside btnAdd_Click", "As a class-level field inside Form1 so all CRUD buttons share it", "Inside App.config", "Inside Program.cs Main() only"], ans: 1, explain: "يُنشأ كائن DbContext كحقل على مستوى كلاس Form1 مرة واحدة لتستخدمه جميع أزرار Save و Show و Update و Del." },
      { id: 149, ch: 9, kind: "tf", q: "True or False: The connection string name in App.config (name=\"StudentDBEntities\") must match the name passed to base(\"name=StudentDBEntities\") in the DbContext constructor.", opts: ["True", "False"], ans: 0, explain: "صحيح (True) — لو اختلف الاسمان لن يتمكن Entity Framework من إيجاد سلسلة الاتصال بقاعدة البيانات." },
      { id: 150, ch: 9, kind: "mcq", q: "Which DataGridView event fires when the user clicks a student row to copy its values into the form's input controls?", opts: ["SelectedIndexChanged", "CellClick", "TextChanged", "ValueChanged"], ans: 1, explain: "حدث CellClick يعمل عند الضغط على أي خلية في الجدول ويمرر رقم الصف عبر e.RowIndex." }
    ]
  }
};

const state = {
  chFilter: "all",
  search: "",
  qSet: "1",
  qKind: "all",
  answered: {},
  fillDrafts: {},
  selectedExamId: 1,
  examUseTimer: true,
  examMins: 25,
  examRunning: false,
  examSubmitted: false,
  examTimerHandle: null,
  examSecondsLeft: 1500,
  examAnswers: {},
  demo: {
    timerHandle: null,
    timerSec: 5,
    rbTimerHandle: null,
    pbDays: ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    pbDayIdx: 0,
    comboItems: ["Red", "Blue", "Green"],
    fileText: "Hello IT202!\nSaved using System.IO StreamWriter.",
    students: [
      { id: 1, name: "Ahmed Ali", phone: "01012345678", gpa: 3.65, date: "2026-05-12" },
      { id: 2, name: "Sara Hassan", phone: "01198765432", gpa: 3.88, date: "2026-05-15" },
      { id: 3, name: "Omar Adel", phone: "01255512345", gpa: 3.25, date: "2026-05-20" }
    ],
    nextStudentId: 4
  }
};

function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove("show"), 2200);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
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

function lookupGlossary(term) {
  if (GLOSSARY[term]) return GLOSSARY[term];
  const base = term.split("(")[0].trim();
  return GLOSSARY[base] || "خاصية أو دالة أساسية للتحكم في سلوك الأداة داخل WinForms.";
}

function buildWinFormBody(t) {
  switch (t.demoType) {
    case "form":
      return {
        title: "Form1", titleId: "wf1-title", titleTextId: "wf1-title-text", capsId: "wf1-caps", bodyId: "wf1-body",
        body: `
          <div style="font-size:0.84rem;color:#333;text-align:center;">اضغط على أي زر لتجربة خصائص الفورم مباشرة</div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;">
            <button type="button" id="wf1-btn" class="wf-ctrl-btn" data-demo="f1-click">Apply Form Theme</button>
            <button type="button" id="wf1-ctrlbox" class="wf-ctrl-btn" data-demo="f1-ctrlbox">Hide / Show ControlBox</button>
          </div>
        `,
        status: "تغيير Text و BackColor و ControlBox"
      };
    case "button":
      return {
        title: "Color Changer", titleId: "wf2-title", titleTextId: "wf2-title-text", bodyId: "wf2-body",
        body: `
          <div style="font-size:0.82rem;color:#222;">اختر لون خلفية الفورم:</div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;direction:ltr;">
            <button type="button" id="wf2-red" class="wf-ctrl-btn" data-demo="btn-col" data-col="#FCA5A5" data-name="Red Theme">Set Red</button>
            <button type="button" id="wf2-blue" class="wf-ctrl-btn" data-demo="btn-col" data-col="#93C5FD" data-name="Blue Theme">Set Blue</button>
            <button type="button" id="wf2-green" class="wf-ctrl-btn" data-demo="btn-col" data-col="#86EFAC" data-name="Green Theme">Set Green</button>
          </div>
        `,
        status: "تطبيق أزرار تغيير الألوان (Click Event)"
      };
    case "label":
      return {
        title: "Mini Word",
        body: `
          <div id="wf3-lbl" style="font-size:1rem;padding:8px 14px;background:#FFF;border:1px solid #CCC;min-height:38px;display:flex;align-items:center;" dir="ltr">Visual Programming (C#)</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center;direction:ltr;">
            <button type="button" id="wf3-bold" class="wf-ctrl-btn" data-demo="lbl-bold"><strong>B</strong> Bold</button>
            <button type="button" id="wf3-italic" class="wf-ctrl-btn" data-demo="lbl-italic"><em>I</em> Italic</button>
            <button type="button" id="wf3-blue" class="wf-ctrl-btn" data-demo="lbl-blue">Blue Text</button>
            <button type="button" id="wf3-reset" class="wf-ctrl-btn" data-demo="lbl-reset">Reset Style</button>
          </div>
        `,
        status: "تطبيق Mini Word لتنسيق Label"
      };
    case "textbox":
      return {
        title: "Calculator",
        body: `
          <div style="display:flex;gap:6px;align-items:center;direction:ltr;" lang="en">
            <input type="text" inputmode="decimal" lang="en" dir="ltr" id="wf4-n1" class="wf-ctrl-input" value="12" style="width:64px;text-align:left;" aria-label="First Number" />
            <input type="text" inputmode="decimal" lang="en" dir="ltr" id="wf4-n2" class="wf-ctrl-input" value="4" style="width:64px;text-align:left;" aria-label="Second Number" />
            <span id="wf4-res" dir="ltr" style="padding:4px 10px;background:#FFFFFF;border:1px solid #7A7A7A;font-weight:700;min-width:60px;text-align:center;color:#000;">= 16</span>
          </div>
          <div style="display:flex;gap:5px;flex-wrap:wrap;justify-content:center;direction:ltr;">
            <button type="button" id="wf4-add" class="wf-ctrl-btn" data-demo="calc" data-op="+">+</button>
            <button type="button" id="wf4-sub" class="wf-ctrl-btn" data-demo="calc" data-op="-">-</button>
            <button type="button" id="wf4-mul" class="wf-ctrl-btn" data-demo="calc" data-op="*">×</button>
            <button type="button" id="wf4-div" class="wf-ctrl-btn" data-demo="calc" data-op="/">÷</button>
            <button type="button" id="wf4-reset" class="wf-ctrl-btn" data-demo="calc" data-op="reset">Clear / Reset</button>
          </div>
        `,
        status: "تطبيق الآلة الحاسبة + مسح الحقول"
      };
    case "nav":
      return {
        title: "Form1", titleId: "wf5-title", titleTextId: "wf5-title-text", winId: "wf5-win", bodyId: "wf5-body",
        body: `
          <div id="wf5-lbl" style="font-weight:700;font-size:0.95rem;min-height:24px;text-align:center;">الشاشة الحالية: Form1</div>
          <button type="button" id="wf5-btn" class="wf-ctrl-btn" data-demo="nav-switch">Open Form2</button>
        `,
        status: "التنقل بين Form1 و Form2"
      };
    case "timer":
      return {
        title: "Countdown Timer (5s)", winId: "wf6-win", trayId: "wf6-tray",
        body: `
          <div id="wf6-count" class="ltr" style="font-size:1.15rem;font-weight:700;color:#0078D7;min-height:30px;display:flex;align-items:center;">Countdown: 5 sec</div>
          <div style="display:flex;gap:8px;">
            <button type="button" id="wf6-start" class="wf-ctrl-btn" data-demo="t-start">Start Timer</button>
            <button type="button" id="wf6-stop" class="wf-ctrl-btn" data-demo="t-stop">Stop Timer</button>
          </div>
        `,
        status: "عدّاد تنازلي كل ثانية ثم يتوقف عند 0"
      };
    case "checkbox":
      return {
        title: "Text Style Options",
        body: `
          <div id="wf7-preview" style="font-size:0.95rem;padding:6px 12px;background:#FFF;border:1px solid #CCC;min-height:34px;display:flex;align-items:center;">Sample Text</div>
          <div style="display:flex;gap:14px;direction:ltr;">
            <label id="wf7-chk1" style="cursor:pointer;"><input type="checkbox" id="wf7-c1" /> Bold</label>
            <label id="wf7-chk2" style="cursor:pointer;"><input type="checkbox" id="wf7-c2" /> Red Color</label>
          </div>
        `,
        status: "اختيار أكثر من تنسيق في نفس الوقت"
      };
    case "radiobutton":
      return {
        title: "Transition Speed", trayId: "wf8-tray",
        body: `
          <div style="display:flex;gap:14px;direction:ltr;">
            <label id="wf8-rb1" style="cursor:pointer;"><input type="radio" name="wf8-r" value="1" checked /> 1 second</label>
            <label id="wf8-rb3" style="cursor:pointer;"><input type="radio" name="wf8-r" value="3" /> 3 seconds</label>
          </div>
          <button type="button" id="wf8-go" class="wf-ctrl-btn" data-demo="rb-go">Start Transition</button>
          <div id="wf8-msg" style="font-size:0.8rem;color:#059669;font-weight:700;min-height:22px;text-align:center;">اختر المدة واضغط Start Transition</div>
        `,
        status: "اختيار مدة واحدة فقط بـ RadioButton"
      };
    case "menustrip":
      return {
        title: "MenuStrip App", bodyId: "wf9-body", trayId: "wf9-tray",
        body: `
          <div id="wf9-bar" style="position:absolute;top:0;left:0;right:0;background:#F8F9FA;border-bottom:1px solid #CCC;display:flex;gap:2px;padding:2px 6px;direction:ltr;">
            <button type="button" class="wf-ctrl-btn" style="padding:2px 8px;border:none;background:transparent;" data-demo="ms-col" data-col="#FCA5A5">Red</button>
            <button type="button" id="wf9-blue" class="wf-ctrl-btn" style="padding:2px 8px;border:none;background:transparent;" data-demo="ms-col" data-col="#93C5FD">Blue</button>
            <button type="button" class="wf-ctrl-btn" style="padding:2px 8px;border:none;background:transparent;" data-demo="ms-col" data-col="#86EFAC">Green</button>
            <button type="button" class="wf-ctrl-btn" style="padding:2px 8px;border:none;background:transparent;" data-demo="ms-col" data-col="#F0F0F0">Reset</button>
          </div>
          <div style="margin-top:22px;font-size:0.84rem;color:#333;">اضغط على عناصر القائمة العلوية لتغيير لون الفورم</div>
        `,
        status: "شريط القوائم العلوي MenuStrip"
      };
    case "contextmenu":
      return {
        title: "ContextMenuStrip", trayId: "wf10-tray",
        body: `
          <div style="position:relative;display:inline-block;">
            <button type="button" id="wf10-btn" class="wf-ctrl-btn" data-demo="ctx-open">Change Button Color</button>
            <div id="wf10-menu" class="wf-floating-menu" style="display:none;">
              <button type="button" class="wf-menu-item" data-demo="ctx-col" data-col="#EF4444">Set Red</button>
              <button type="button" class="wf-menu-item" data-demo="ctx-col" data-col="#22C55E">Set Green</button>
              <button type="button" class="wf-menu-item" data-demo="ctx-col" data-col="#3B82F6">Set Blue</button>
              <button type="button" class="wf-menu-item" data-demo="ctx-col" data-col="#FACC15">Set Yellow</button>
            </div>
          </div>
          <div style="font-size:0.76rem;color:#475569;">اضغط كليك يمين (Right-Click) على الزر لفتح القائمة</div>
        `,
        status: "قائمة كليك يمين منبثقة بدون تحريك الزر"
      };
    case "combobox":
      return {
        title: "Choose a Color", bodyId: "wf11-body",
        body: `
          <select id="wf11-cmb" class="wf-ctrl-select" style="width:82%;direction:ltr;">
            <option value="#F0F0F0">Choose a Color...</option>
            <option value="#FCA5A5">Red</option>
            <option value="#93C5FD">Blue</option>
            <option value="#86EFAC">Green</option>
            <option value="#FDE047">Yellow</option>
          </select>
          <div style="font-size:0.8rem;color:#333;">اختيار أي لون يغيّر خلفية الفورم فوراً</div>
        `,
        status: "تغيير اللون عبر ComboBox"
      };
    case "combobox2":
      return {
        title: "ComboBox Items Manager",
        body: `
          <select id="wf12-cmb" class="wf-ctrl-select" style="width:86%;direction:ltr;">
            ${state.demo.comboItems.map(x => `<option value="${x}">${x}</option>`).join("")}
          </select>
          <div style="display:flex;gap:6px;direction:ltr;flex-wrap:wrap;justify-content:center;">
            <input type="text" id="wf12-inp" class="wf-ctrl-input" placeholder="New item..." style="width:105px;" />
            <button type="button" id="wf12-add" class="wf-ctrl-btn" data-demo="c12-add">Add Item</button>
            <button type="button" id="wf12-rem" class="wf-ctrl-btn" data-demo="c12-rem">Remove</button>
          </div>
        `,
        status: "إضافة وحذف العناصر برمجياً"
      };
    case "progressbar":
      return {
        title: "Days & ProgressBar (Max = 7)",
        body: `
          <div id="wf13-counter" class="ltr" style="font-size:0.78rem;font-weight:700;color:#059669;">Value: 0 / 7 Days (Step = 1)</div>
          <div id="wf13-pb" style="width:86%;height:20px;background:#E6E6E6;border:1px solid #BCBCBC;overflow:hidden;direction:ltr;">
            <div id="wf13-fill" style="width:0%;height:100%;background:var(--wf-green);transition:width 0.25s ease;"></div>
          </div>
          <div style="display:flex;gap:8px;align-items:center;direction:ltr;">
            <select id="wf13-cmb" class="wf-ctrl-select" style="width:122px;"><option>Days...</option></select>
            <button type="button" id="wf13-btn" class="wf-ctrl-btn" data-demo="pb-add">Add Day (+1 Step)</button>
          </div>
        `,
        status: "إضافة 7 أيام (Max = 7, Step = 1)"
      };
    case "tooltip":
      return {
        title: "ToolTip Balloon", trayId: "wf14-tray",
        body: `
          <div style="position:relative;display:inline-block;">
            <div id="wf14-tip" class="wf-floating-tip" style="display:none;">
              <strong>ℹ️ Help:</strong> Click to save your changes
            </div>
            <button type="button" id="wf14-btn" class="wf-ctrl-btn" data-demo="tip-btn">Save Changes</button>
          </div>
          <div style="font-size:0.76rem;color:#475569;">قف بالماوس على الزر أو اضغط عليه لإظهار التلميح</div>
        `,
        status: "بالونة ToolTip عائمة بدون تحريك الزر"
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
        status: "التحكم الجماعي في عناصر Panel"
      };
    case "groupbox":
      return {
        title: "GroupBox Separation",
        body: `
          <div style="display:flex;gap:10px;width:100%;justify-content:center;direction:ltr;">
            <fieldset id="wf16-g1" style="border:1px solid #999;padding:6px 10px;margin:0;">
              <legend id="wf16-g1-title" style="font-size:0.76rem;color:#0046D5;padding:0 4px;">Gender</legend>
              <label style="display:block;font-size:0.8rem;"><input type="radio" name="g16" checked /> Male</label>
              <label style="display:block;font-size:0.8rem;"><input type="radio" name="g16" /> Female</label>
            </fieldset>
            <fieldset id="wf16-g2" style="border:1px solid #999;padding:6px 10px;margin:0;">
              <legend id="wf16-g2-title" style="font-size:0.76rem;color:#0046D5;padding:0 4px;">Payment</legend>
              <label style="display:block;font-size:0.8rem;"><input type="radio" name="p16" checked /> Cash</label>
              <label style="display:block;font-size:0.8rem;"><input type="radio" name="p16" /> Card</label>
            </fieldset>
          </div>
        `,
        status: "فصل مجموعات RadioButton"
      };
    case "tabcontrol":
      return {
        title: "TabControl (Dock = Fill)",
        body: `
          <div id="wf17-tabs" style="width:100%;direction:ltr;">
            <div style="display:flex;gap:2px;border-bottom:1px solid #888;">
              <button type="button" class="wf-ctrl-btn" style="border-bottom:none;background:#FFF;" data-demo="tc-tab" data-idx="0">Books</button>
              <button type="button" class="wf-ctrl-btn" style="border-bottom:none;" data-demo="tc-tab" data-idx="1">Members</button>
              <button type="button" id="wf17-tab-reports" class="wf-ctrl-btn" style="border-bottom:none;" data-demo="tc-tab" data-idx="2">Reports</button>
            </div>
            <div id="wf17-pane" style="background:#FFF;border:1px solid #888;border-top:none;padding:14px;font-size:0.84rem;direction:rtl;min-height:54px;display:flex;align-items:center;">
              صفحة 1: إدارة الكتب (إضافة / تعديل / بحث)
            </div>
          </div>
        `,
        status: "التنقل بين TabPages"
      };
    case "openfile":
      return {
        title: "OpenFileDialog", trayId: "wf18-tray",
        body: `
          <div style="display:flex;gap:8px;direction:ltr;">
            <button type="button" id="wf18-btn" class="wf-ctrl-btn" data-demo="ofd-ok">Choose File (OK)</button>
            <button type="button" id="wf18-cancel" class="wf-ctrl-btn" data-demo="ofd-cancel">Cancel Dialog</button>
          </div>
          <div id="wf18-lbl" class="ltr" style="font-size:0.78rem;padding:6px 10px;background:#FFF;border:1px solid #CCC;width:92%;min-height:32px;display:flex;align-items:center;justify-content:center;text-align:center;">Waiting for Browse...</div>
        `,
        status: "تجربة DialogResult.OK و Cancel"
      };
    case "savefile":
      return {
        title: "SaveFileDialog", trayId: "wf19-tray",
        body: `
          <button type="button" id="wf19-btn" class="wf-ctrl-btn" data-demo="sfd-save">Save Background Image...</button>
          <div id="wf19-out" class="ltr" style="font-size:0.78rem;color:#059669;font-weight:700;text-align:center;min-height:24px;display:flex;align-items:center;">Filter: JPEG (*.jpg) | BMP (*.bmp)</div>
        `,
        status: "حفظ الملف عبر SaveFileDialog"
      };
    case "picturebox":
      return {
        title: "ImageViewer",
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
            <button type="button" id="wf20-zoom" class="wf-ctrl-btn" data-demo="pb-mode" data-m="Zoom">Zoom</button>
            <button type="button" class="wf-ctrl-btn" data-demo="pb-mode" data-m="StretchImage">Stretch</button>
          </div>
        `,
        status: "تجربة SizeMode في PictureBox"
      };
    case "fileio":
      return {
        title: "File Read / Write (System.IO)",
        body: `
          <textarea id="wf21-txt" class="wf-ctrl-input" rows="2" style="width:92%;resize:none;" aria-label="محتوى الملف النصي">${state.demo.fileText}</textarea>
          <div style="display:flex;gap:6px;direction:ltr;">
            <button type="button" id="wf21-write" class="wf-ctrl-btn" data-demo="io-w">Save to File</button>
            <button type="button" id="wf21-clear" class="wf-ctrl-btn" data-demo="io-clear">Clear Text</button>
            <button type="button" id="wf21-read" class="wf-ctrl-btn" data-demo="io-r">Load from File</button>
          </div>
          <div id="wf21-status" class="ltr" style="font-size:0.75rem;color:#059669;font-weight:700;min-height:20px;">sr.Close(); fs.Close(); ✓</div>
        `,
        status: "القراءة والكتابة عبر FileStream"
      };
    case "numericupdown":
      return {
        title: "NumericUpDown (GPA)",
        body: `
          <div style="display:flex;align-items:center;gap:8px;direction:ltr;" lang="en">
            <span style="font-size:0.8rem;font-weight:600;">GPA:</span>
            <input type="number" id="wf22-num" class="wf-num-input" value="3.50" min="0" max="4" step="0.10" style="width:96px;" aria-label="GPA" />
          </div>
          <div style="display:flex;gap:6px;direction:ltr;">
            <button type="button" id="wf22-read" class="wf-ctrl-btn" data-demo="nud-read">Read GPA</button>
            <button type="button" id="wf22-reset" class="wf-ctrl-btn" data-demo="nud-reset">Reset</button>
          </div>
          <div id="wf22-out" class="ltr" style="font-size:0.8rem;font-weight:700;color:#1D4ED8;min-height:20px;">GPA = 3.50</div>
        `,
        status: "DecimalPlaces = 2 · (double)Value"
      };
    case "datetimepicker":
      return {
        title: "DateTimePicker",
        body: `
          <div style="display:flex;align-items:center;gap:8px;direction:ltr;">
            <span style="font-size:0.8rem;font-weight:600;">Date:</span>
            <input type="date" id="wf23-dt" class="wf-date-input" value="2026-05-20" aria-label="Student Date" />
          </div>
          <div style="display:flex;gap:6px;direction:ltr;">
            <button type="button" id="wf23-read" class="wf-ctrl-btn" data-demo="dtp-read">Read Date</button>
            <button type="button" id="wf23-fmt" class="wf-ctrl-btn" data-demo="dtp-fmt">Custom Format</button>
          </div>
          <div id="wf23-out" class="ltr" style="font-size:0.79rem;font-weight:700;color:#047857;min-height:20px;">Format: Custom ("dd/MM/yyyy") → 20/05/2026</div>
        `,
        status: "Format = Custom · CustomFormat = dd/MM/yyyy"
      };
    case "datagridview": {
      const rowsHtml = state.demo.students.map((st, idx) => `
        <tr data-demo="dgv24-row" data-idx="${idx}">
          <td class="wf-dgv-selector">▸</td>
          <td>${st.id}</td>
          <td>${escapeHtml(st.name)}</td>
          <td>${escapeHtml(st.phone)}</td>
          <td>${st.gpa.toFixed(2)}</td>
          <td>${st.date}</td>
        </tr>
      `).join("");
      return {
        title: "DataGridView (CellClick)",
        body: `
          <div id="wf24-fields" style="display:grid;grid-template-columns:repeat(3,1fr);gap:4px;width:100%;direction:ltr;font-size:0.73rem;">
            <input type="text" id="wf24-id" class="wf-ctrl-input" placeholder="txtId" readonly style="width:100%;background:#F8FAFC;" />
            <input type="text" id="wf24-name" class="wf-ctrl-input" placeholder="textBox1 (Name)" readonly style="width:100%;background:#F8FAFC;" />
            <input type="text" id="wf24-gpa" class="wf-ctrl-input" placeholder="GPA" readonly style="width:100%;background:#F8FAFC;" />
          </div>
          <div id="wf24-grid" class="wf-dgv-wrap">
            <table class="wf-dgv">
              <thead>
                <tr data-demo="dgv24-hdr"><th class="wf-dgv-selector"></th><th>id</th><th>name</th><th>phone</th><th>gpa</th><th>date</th></tr>
              </thead>
              <tbody id="wf24-tbody">${rowsHtml}</tbody>
            </table>
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;width:100%;gap:6px;direction:ltr;">
            <button type="button" id="wf24-show" class="wf-ctrl-btn" data-demo="dgv24-show">Show (ToList)</button>
            <span id="wf24-note" style="font-size:0.72rem;color:#334155;">Click any row (header = -1 ignored)</span>
          </div>
        `,
        status: "DataSource + CellClick (e.RowIndex != -1)"
      };
    }
    case "efcrud": {
      const rowsHtml = state.demo.students.map(st => `
        <tr data-demo="ef25-row" data-id="${st.id}">
          <td class="wf-dgv-selector">▸</td>
          <td>${st.id}</td>
          <td>${escapeHtml(st.name)}</td>
          <td>${escapeHtml(st.phone)}</td>
          <td>${st.gpa.toFixed(2)}</td>
          <td>${st.date}</td>
        </tr>
      `).join("");
      return {
        title: "Student Manager (Entity Framework)",
        body: `
          <div style="display:grid;grid-template-columns:52px 1fr 1fr;gap:4px;width:100%;direction:ltr;">
            <input type="text" id="wf25-id" class="wf-ctrl-input" placeholder="Id" readonly style="width:100%;background:#F8FAFC;" />
            <input type="text" id="wf25-name" class="wf-ctrl-input" placeholder="Name" style="width:100%;" />
            <input type="text" id="wf25-phone" class="wf-ctrl-input" placeholder="Phone" style="width:100%;" />
          </div>
          <div style="display:grid;grid-template-columns:90px 1fr 1fr;gap:4px;width:100%;direction:ltr;">
            <input type="number" id="wf25-gpa" class="wf-num-input" value="3.50" min="0" max="4" step="0.10" style="width:100%;" aria-label="GPA" />
            <input type="date" id="wf25-date" class="wf-date-input" value="2026-05-20" style="width:100%;" aria-label="Date" />
            <input type="text" id="wf25-q" class="wf-ctrl-input" placeholder="Search name..." style="width:100%;" />
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:4px;justify-content:center;direction:ltr;">
            <button type="button" id="wf25-save" class="wf-ctrl-btn" data-demo="ef-save">Save</button>
            <button type="button" id="wf25-update" class="wf-ctrl-btn" data-demo="ef-update">Update</button>
            <button type="button" id="wf25-del" class="wf-ctrl-btn" data-demo="ef-del">Del</button>
            <button type="button" id="wf25-show" class="wf-ctrl-btn" data-demo="ef-show">Show</button>
            <button type="button" id="wf25-search" class="wf-ctrl-btn" data-demo="ef-search">Search</button>
          </div>
          <div id="wf25-grid" class="wf-dgv-wrap">
            <table class="wf-dgv">
              <thead><tr><th class="wf-dgv-selector"></th><th>id</th><th>name</th><th>phone</th><th>gpa</th><th>date</th></tr></thead>
              <tbody id="wf25-tbody">${rowsHtml}</tbody>
            </table>
          </div>
          <div id="wf25-status" class="ltr" style="font-size:0.72rem;font-weight:700;color:#047857;min-height:18px;">StudentDBEntities ready · Click a row or Save a new student</div>
        `,
        status: "Full CRUD + Search (StudentDBEntities)"
      };
    }
    default:
      return { title: t.name, body: "Preview", status: "" };
  }
}

function getToolSearchScore(t, q) {
  const name = t.name.toLowerCase();
  const ar = t.ar.toLowerCase();
  const tokens = [...t.props, ...t.events, ...t.methods].map(x => x.toLowerCase());
  if (name === q || name.startsWith(q)) return 400;
  if (name.includes(q) || ar.includes(q)) return 300;
  if (tokens.some(tok => tok === q || tok.startsWith(q))) return 200;
  if (tokens.some(tok => tok.includes(q))) return 100;
  return 0;
}

function highlightCSharp(str) {
  const re = /(\/\/.*$)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|\b(private|public|protected|void|int|double|float|decimal|string|bool|var|new|if|else|return|true|false|using|namespace|class|null|this|try|catch)\b|\b(Form|Form1|Form2|Button|Label|TextBox|Timer|CheckBox|RadioButton|MenuStrip|ContextMenuStrip|ComboBox|ListBox|ProgressBar|ToolTip|Panel|GroupBox|TabControl|OpenFileDialog|SaveFileDialog|PictureBox|NumericUpDown|DateTimePicker|DateTimePickerFormat|DataGridView|DataGridViewCellEventArgs|DbContext|DbSet|StudentDBEntities|tblStudent|Nullable|DateTime|MessageBox|MessageBoxButtons|MessageBoxIcon|DialogResult|Color|SystemColors|Font|FontStyle|DockStyle|BorderStyle|Convert|File|FileStream|StreamReader|StreamWriter|FileMode|FileAccess|Object|EventArgs|Image|PictureBoxSizeMode|Application)\b|\b(\d+(?:\.\d+)?[mMfFdD]?)\b|(\.[A-Z][A-Za-z0-9_]*)(?=\s*\()/g;
  let out = "";
  let last = 0;
  let m;
  while ((m = re.exec(str)) !== null) {
    if (m.index > last) out += escapeHtml(str.slice(last, m.index));
    if (m[1]) out += `<span class="cs-cmt">${escapeHtml(m[1])}</span>`;
    else if (m[2]) out += `<span class="cs-str">${escapeHtml(m[2])}</span>`;
    else if (m[3]) out += `<span class="cs-kw">${escapeHtml(m[3])}</span>`;
    else if (m[4]) out += `<span class="cs-type">${escapeHtml(m[4])}</span>`;
    else if (m[5]) out += `<span class="cs-num">${escapeHtml(m[5])}</span>`;
    else if (m[6]) out += `.<span class="cs-fn">${escapeHtml(m[6].slice(1))}</span>`;
    last = re.lastIndex;
  }
  if (last < str.length) out += escapeHtml(str.slice(last));
  return out;
}

const CHAPTER_DESCRIPTIONS = {
  5: "الأساسيات الأولى في WinForms: التعامل مع Form، الأزرار، النصوص، ومربعات الإدخال TextBox.",
  6: "التنقل بين النوافذ، المؤقت الزمني Timer، مربعات الاختيار CheckBox / RadioButton، والقوائم.",
  7: "إدارة عناصر ComboBox برمجياً، شريط التقدم ProgressBar، التلميحات ToolTip، والحاويات Panel وGroupBox وTabControl.",
  8: "مربعات حوار الملفات Open/SaveFileDialog، عرض الصور PictureBox، والقراءة والكتابة في الملفات عبر System.IO.",
  9: "بناء نظام إدارة الطلاب مع SQL Server و Entity Framework: أدوات NumericUpDown و DateTimePicker و DataGridView وعمليات CRUD كاملة."
};

const CHAPTER_PDFS = {
  5: {
    id: "pdf-ch5",
    file: "pdf/IT202_Ch05_Summary_AR.pdf",
    filename: "IT202_Ch05_Summary_AR.pdf",
    title: "ملخص الفصل الخامس (Chapter 5) — PDF",
    meta: "4 صفحات · Visual Studio · Form · Button · Label · TextBox + أسئلة امتحان"
  },
  6: {
    id: "pdf-ch6",
    file: "pdf/IT202_Ch06_Summary_AR.pdf",
    filename: "IT202_Ch06_Summary_AR.pdf",
    title: "ملخص الفصل السادس (Chapter 6) — PDF",
    meta: "4 صفحات · Multi-Form · Timer · CheckBox · RadioButton · Menus · ComboBox"
  },
  7: {
    id: "pdf-ch7",
    file: "pdf/IT202_Ch07_Summary_AR.pdf",
    filename: "IT202_Ch07_Summary_AR.pdf",
    title: "ملخص الفصل السابع (Chapter 7) — PDF",
    meta: "4 صفحات · ComboBox Add/Remove · ProgressBar · ToolTip · Panel · GroupBox · TabControl"
  },
  8: {
    id: "pdf-ch8",
    file: "pdf/IT202_Ch08_Summary_AR.pdf",
    filename: "IT202_Ch08_Summary_AR.pdf",
    title: "ملخص الفصل الثامن (Chapter 8) — PDF",
    meta: "4 صفحات · Open/SaveFileDialog · PictureBox · System.IO Files"
  },
  9: {
    id: "pdf-ch9",
    file: "pdf/IT202_Ch09_Summary_AR.pdf",
    filename: "IT202_Ch09_Summary_AR.pdf",
    title: "ملخص الفصل التاسع (Chapter 9) — PDF",
    meta: "4 صفحات · NumericUpDown · DateTimePicker · DataGridView · Entity Framework CRUD"
  }
};

const MASTER_PDF = {
  id: "pdf-master",
  file: "pdf/IT202_Master_Full_Course_Revision_AR.pdf",
  filename: "IT202_Master_Full_Course_Revision_AR.pdf",
  title: "الملخص الشامل للمنهج كاملاً (Chapters 5–9) — PDF",
  meta: "6 صفحات · جميع الأدوات والخصائص والأحداث والأكواد والمصائد الامتحانية + بنك أسئلة ليلة الامتحان"
};

function renderPdfBar(pdfInfo, accentClass, customId) {
  if (!pdfInfo) return "";
  const uid = customId || pdfInfo.id;
  return `
    <div class="pdf-bar ${accentClass}" data-pdf-bar="${uid}">
      <div class="pdf-bar-head">
        <div class="pdf-bar-info">
          <span class="pdf-icon-badge" aria-hidden="true">PDF</span>
          <div>
            <div class="pdf-bar-title">${escapeHtml(pdfInfo.title)}</div>
            <div class="pdf-bar-meta">${escapeHtml(pdfInfo.meta)}</div>
          </div>
        </div>
        <div class="pdf-bar-actions">
          <button type="button" class="pdf-btn pdf-btn-preview" data-pdf-toggle="${uid}" data-pdf-src="${pdfInfo.file}" aria-expanded="false">
            <span>👁️</span>
            <span class="pdf-toggle-label">معاينة PDF هنا</span>
          </button>
          <a class="pdf-btn pdf-btn-open" href="${pdfInfo.file}" target="_blank" rel="noopener noreferrer">
            <span>↗</span>
            <span>فتح في تبويب جديد</span>
          </a>
          <a class="pdf-btn pdf-btn-dl" href="${pdfInfo.file}" download="${pdfInfo.filename}">
            <span>⬇</span>
            <span>تحميل PDF</span>
          </a>
        </div>
      </div>
      <div class="pdf-preview-wrap" id="preview-${uid}" style="display:none;">
        <div class="wf-pdf-viewer" id="wf-shell-${uid}">
          <div class="wf-pdf-toolbar">
            <strong class="wf-pdf-title">${escapeHtml(pdfInfo.title)}</strong>
            <div class="wf-pdf-controls">
              <button type="button" class="wf-pdf-ctrl-btn" data-wfpdf-act="prev" data-wfpdf-id="${uid}">السابق</button>
              <span class="wf-pdf-pill" id="wf-page-${uid}">1 / -</span>
              <button type="button" class="wf-pdf-ctrl-btn" data-wfpdf-act="next" data-wfpdf-id="${uid}">التالي</button>
              <button type="button" class="wf-pdf-ctrl-btn" data-wfpdf-act="zout" data-wfpdf-id="${uid}">−</button>
              <button type="button" class="wf-pdf-ctrl-btn" data-wfpdf-act="zfit" data-wfpdf-id="${uid}" id="wf-zoom-${uid}">100%</button>
              <button type="button" class="wf-pdf-ctrl-btn" data-wfpdf-act="zin" data-wfpdf-id="${uid}">+</button>
              <button type="button" class="wf-pdf-ctrl-btn" data-wfpdf-act="fs" data-wfpdf-id="${uid}" id="wf-fs-${uid}">⛶ توسيع</button>
            </div>
          </div>
          <div class="wf-pdf-stage" id="wf-stage-${uid}">
            <div class="wf-pdf-loading">جاري تحميل صفحات الملخص...</div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderTools() {
  const container = document.getElementById("toolsContainer");
  const q = state.search.trim().toLowerCase();

  if (state.chFilter === "all" && !q) {
    const chapters = [5, 6, 7, 8, 9];
    container.innerHTML = `
      ${renderPdfBar(MASTER_PDF, "master", "pdf-master-all")}
      <div class="chapter-cards-grid">
        ${chapters.map(ch => {
          const chTools = TOOLS.filter(t => t.ch === ch);
          return `
            <article class="chapter-card" data-open-chapter="${ch}">
              <div class="chapter-card-top ch-${ch}">
                <span class="chapter-pill">CHAPTER 0${ch}</span>
                <span style="font-size:0.84rem;font-weight:800;">${chTools.length} أدوات</span>
              </div>
              <div class="chapter-card-body">
                <h3 class="chapter-card-title">${CHAPTER_NAMES[ch]}</h3>
                <p class="chapter-card-desc">${CHAPTER_DESCRIPTIONS[ch]}</p>
                <div class="chapter-controls-pills">
                  ${chTools.map(t => `<span class="chapter-mini-pill"><bdi dir="ltr">${escapeHtml(t.name.split(" (")[0])}</bdi></span>`).join("")}
                </div>
                <div class="chapter-card-foot">
                  <span>افتح شرح ومعاينة الفصل</span>
                  <span style="color:var(--ch${ch});">← فتح</span>
                </div>
              </div>
            </article>
          `;
        }).join("")}
      </div>
    `;
    container.querySelectorAll("[data-open-chapter]").forEach(card => {
      card.addEventListener("click", () => {
        const ch = card.dataset.openChapter;
        state.chFilter = ch;
        document.querySelectorAll("[data-ch]").forEach(b => b.classList.toggle("active", b.dataset.ch === ch));
        renderTools();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
    return;
  }

  let filtered;
  if (!q) {
    filtered = TOOLS.filter(t => state.chFilter === "all" || t.ch === Number(state.chFilter));
  } else {
    filtered = TOOLS
      .filter(t => state.chFilter === "all" || t.ch === Number(state.chFilter))
      .map(t => ({ tool: t, score: getToolSearchScore(t, q) }))
      .filter(item => item.score > 0)
      .sort((a, b) => b.score - a.score || a.tool.id - b.tool.id)
      .map(item => item.tool);
  }

  if (!filtered.length) {
    container.innerHTML = `<div class="tool-card" style="padding:28px;text-align:center;">لا توجد أداة أو خاصية مطابقة لـ <strong>${escapeHtml(state.search)}</strong>. جرب البحث باسم أداة مثل <code class="ltr">CheckBox</code> أو <code class="ltr">Timer</code> أو خاصية مثل <code class="ltr">Filter</code>.</div>`;
    return;
  }

  let html = "";
  let currentCh = null;

  if (q) {
    html += `
      <div class="search-meta-bar">
        <span>نتائج البحث عن <strong>"${escapeHtml(state.search)}"</strong> (${filtered.length} أداة)</span>
      </div>
    `;
  }

  filtered.forEach(t => {
    if (!q && t.ch !== currentCh) {
      currentCh = t.ch;
      html += `
        <div class="chapter-banner ch-${currentCh}">
          <h2>${CHAPTER_NAMES[currentCh]}</h2>
          <span class="chapter-pill">CHAPTER 0${currentCh}</span>
        </div>
        ${renderPdfBar(CHAPTER_PDFS[currentCh], `ch-${currentCh}`)}
      `;
    }

    const wf = buildWinFormBody(t);
    const firstToken = t.props[0] || t.events[0] || "";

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
          <div style="display:flex;align-items:center;gap:8px;">
            <button type="button" class="star-btn" data-bm-type="tools" data-bm-id="${t.id}" title="حفظ الأداة في المحفوظات" aria-label="حفظ الأداة">☆</button>
            <span class="chapter-tag ch-${t.ch}">Chapter ${t.ch}</span>
          </div>
        </div>

        <div class="tool-content">
          <div class="explain-grid">
            <div class="explain-box">
              <h4>💡 بتعمل إيه باختصار؟</h4>
              <p>${t.what}</p>
            </div>
            <div class="explain-box clarify">
              <h4>⚠️ حتة مهمة / توضيح</h4>
              <p>${t.clarify}</p>
            </div>
          </div>

          <div class="specs-wrap">
            <div class="specs-hint">اضغط على أي خاصية (Property) أو حدث (Event) أو دالة عشان تشوف شرحها بالعربي فوراً:</div>
            <div class="spec-row">
              <span class="spec-label prop">Properties</span>
              ${t.props.map((p, idx) => `<button type="button" class="token-chip ${idx === 0 ? "selected-token" : ""}" data-tool-inspect="${t.id}" data-term="${escapeHtml(p)}">${escapeHtml(p)}</button>`).join("")}
            </div>
            <div class="spec-row">
              <span class="spec-label ev">Events</span>
              ${t.events.map(e => `<button type="button" class="token-chip" data-tool-inspect="${t.id}" data-term="${escapeHtml(e)}">${escapeHtml(e)}</button>`).join("")}
            </div>
            <div class="spec-row">
              <span class="spec-label fn">Methods</span>
              ${t.methods.map(m => `<button type="button" class="token-chip" data-tool-inspect="${t.id}" data-term="${escapeHtml(m)}">${escapeHtml(m)}</button>`).join("")}
            </div>
            <div class="token-inspector" id="inspector-${t.id}">
              <strong>${escapeHtml(firstToken)}</strong>
              <span>${escapeHtml(lookupGlossary(firstToken))}</span>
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
                    <span>${highlightCSharp(line.txt)}</span>
                    ${line.tag ? `<span class="line-tag">${line.tag}</span>` : ""}
                  </div>
                `).join("")}
              </div>
              <div class="code-explain"><strong>الكود ده بيعمل إيه؟</strong> ${t.codeExplain}</div>
            </div>

            <div class="vs-designer-shell" id="vs-shell-${t.id}">
              <div class="vs-top-chrome">
                <span>Form1.cs [WinForms]</span>
                <span class="run-badge">▶ Live Run</span>
              </div>
              <div class="vs-stage">
                <div class="winform-frame-wrap">
                  <div class="winform-window" ${wf.winId ? `id="${wf.winId}"` : ""}>
                    <div class="wf-win-bar">
                      <div class="wf-win-title" ${wf.titleId ? `id="${wf.titleId}"` : ""}>
                        <span class="wf-app-icon"><i></i><i></i><i></i><i></i></span>
                        <span ${wf.titleTextId ? `id="${wf.titleTextId}"` : ""}>${wf.title}</span>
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
                </div>
                ${t.tray ? `<div class="vs-component-tray"><span class="vs-tray-chip" ${wf.trayId ? `id="${wf.trayId}"` : ""}>${t.tray}</span><span class="vs-tray-note">أداة غير مرئية (أسفل الفورم)</span></div>` : ""}
              </div>
              <div class="wf-status-bar">
                <span>${wf.status}</span>
                <span class="wf-pill">Run Mode</span>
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
  attachToolInteractions();
  if (window.WF_SYNC_STARS) window.WF_SYNC_STARS();
}

function attachToolInteractions() {
  document.querySelectorAll("[data-tool-inspect]").forEach(btn => {
    btn.addEventListener("click", () => {
      const tid = btn.dataset.toolInspect;
      const term = btn.dataset.term;
      const card = btn.closest(".specs-wrap");
      card.querySelectorAll(".token-chip").forEach(c => c.classList.remove("selected-token"));
      btn.classList.add("selected-token");
      const box = document.getElementById(`inspector-${tid}`);
      if (box) {
        box.innerHTML = `<strong>${escapeHtml(term)}</strong><span>${escapeHtml(lookupGlossary(term))}</span>`;
      }
    });
  });

  document.querySelectorAll("[data-copy-id]").forEach(btn => {
    btn.addEventListener("click", () => copyCode(Number(btn.dataset.copyId)));
  });

  document.querySelectorAll(".code-line.mapped").forEach(line => {
    const targetId = line.dataset.spot;
    const isFloatingTarget = targetId === "wf10-menu" || targetId === "wf14-tip";
    const toggleSpot = (on) => {
      line.classList.toggle("active-line", on);
      const el = document.getElementById(targetId);
      if (!el) return;
      if (isFloatingTarget) {
        if (on) {
          if (el.style.display === "none") el.dataset.tempShown = "1";
          el.style.display = "block";
        } else if (el.dataset.tempShown === "1") {
          el.style.display = "none";
          delete el.dataset.tempShown;
        }
      }
      el.classList.toggle("spot-highlight", on);
    };
    line.addEventListener("mouseenter", () => toggleSpot(true));
    line.addEventListener("mouseleave", () => toggleSpot(false));
    line.addEventListener("click", () => {
      toggleSpot(true);
      setTimeout(() => toggleSpot(false), 1200);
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
      navBtn.textContent = isF2 ? "Open Form2" : "Back to Form1";
    });
  }

  const tStart = document.querySelector('[data-demo="t-start"]');
  const tStop = document.querySelector('[data-demo="t-stop"]');
  if (tStart && tStop) {
    tStart.addEventListener("click", () => {
      clearInterval(state.demo.timerHandle);
      state.demo.timerSec = 5;
      const el = document.getElementById("wf6-count");
      el.textContent = "Countdown: 5 sec";
      state.demo.timerHandle = setInterval(() => {
        state.demo.timerSec -= 1;
        if (state.demo.timerSec <= 0) {
          clearInterval(state.demo.timerHandle);
          el.textContent = "Countdown: 0 sec — Stopped ✓";
        } else {
          el.textContent = `Countdown: ${state.demo.timerSec} sec`;
        }
      }, 1000);
    });
    tStop.addEventListener("click", () => {
      clearInterval(state.demo.timerHandle);
      document.getElementById("wf6-count").textContent = "Timer Stopped (Paused)";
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
    const toggleM = (e) => {
      e.preventDefault();
      e.stopPropagation();
      ctxMenu.style.display = ctxMenu.style.display === "none" ? "block" : "none";
    };
    ctxBtn.addEventListener("contextmenu", toggleM);
    ctxBtn.addEventListener("click", toggleM);
    document.querySelectorAll('[data-demo="ctx-col"]').forEach(c => {
      c.addEventListener("click", (e) => {
        e.stopPropagation();
        ctxBtn.style.background = c.dataset.col;
        ctxBtn.style.color = c.dataset.col === "#FACC15" ? "#000" : "#FFF";
        ctxMenu.style.display = "none";
      });
    });
    document.addEventListener("click", () => {
      if (ctxMenu && ctxMenu.style.display !== "none") ctxMenu.style.display = "none";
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
      const ctr = document.getElementById("wf13-counter");
      if (state.demo.pbDayIdx >= state.demo.pbDays.length) {
        state.demo.pbDayIdx = 0;
        cmb.innerHTML = "<option>Days...</option>";
        fill.style.width = "0%";
        if (ctr) ctr.textContent = "Value: 0 / 7 Days (Step = 1)";
        return;
      }
      const day = state.demo.pbDays[state.demo.pbDayIdx++];
      const opt = document.createElement("option");
      opt.textContent = day; cmb.appendChild(opt); cmb.value = day;
      fill.style.width = Math.round((state.demo.pbDayIdx / state.demo.pbDays.length) * 100) + "%";
      if (ctr) ctr.textContent = `Value: ${state.demo.pbDayIdx} / 7 Days (Step = 1)`;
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
      showToast("تم الحفظ وإغلاق الـ Stream");
    });
    ioC.addEventListener("click", () => { document.getElementById("wf21-txt").value = ""; });
    ioR.addEventListener("click", () => {
      document.getElementById("wf21-txt").value = state.demo.fileText;
      document.getElementById("wf21-status").textContent = "StreamReader.ReadToEnd() & Close() ✓";
    });
  }

  // Chapter 9 — Tool 22: NumericUpDown
  const nudRead = document.querySelector('[data-demo="nud-read"]');
  const nudReset = document.querySelector('[data-demo="nud-reset"]');
  if (nudRead && nudReset) {
    nudRead.addEventListener("click", () => {
      const val = parseFloat(document.getElementById("wf22-num").value) || 0;
      document.getElementById("wf22-out").textContent = `GPA = ${val.toFixed(2)} (cast to double)`;
    });
    nudReset.addEventListener("click", () => {
      document.getElementById("wf22-num").value = "3.50";
      document.getElementById("wf22-out").textContent = "GPA = 3.50";
    });
  }

  // Chapter 9 — Tool 23: DateTimePicker
  const dtpRead = document.querySelector('[data-demo="dtp-read"]');
  const dtpFmt = document.querySelector('[data-demo="dtp-fmt"]');
  if (dtpRead && dtpFmt) {
    const fmtDate = (iso) => {
      const parts = (iso || "2026-05-20").split("-");
      return parts.length === 3 ? `${parts[2]}/${parts[1]}/${parts[0]}` : iso;
    };
    dtpRead.addEventListener("click", () => {
      const val = document.getElementById("wf23-dt").value;
      document.getElementById("wf23-out").textContent = `DateTime.Value → ${fmtDate(val)}`;
    });
    dtpFmt.addEventListener("click", () => {
      const val = document.getElementById("wf23-dt").value;
      document.getElementById("wf23-out").textContent = `Format = Custom ("dd/MM/yyyy") → ${fmtDate(val)}`;
    });
  }

  // Chapter 9 — Tool 24: DataGridView
  const dgv24Show = document.querySelector('[data-demo="dgv24-show"]');
  const dgv24Tbody = document.getElementById("wf24-tbody");
  const dgv24Hdr = document.querySelector('[data-demo="dgv24-hdr"]');
  if (dgv24Hdr) {
    dgv24Hdr.addEventListener("click", () => {
      const note = document.getElementById("wf24-note");
      if (note) note.textContent = "Header clicked: e.RowIndex == -1 (safely ignored!)";
    });
  }
  if (dgv24Tbody) {
    const bindDgv24Rows = () => {
      dgv24Tbody.querySelectorAll('[data-demo="dgv24-row"]').forEach(tr => {
        tr.addEventListener("click", () => {
          dgv24Tbody.querySelectorAll("tr").forEach(r => r.classList.remove("selected"));
          tr.classList.add("selected");
          const st = state.demo.students[Number(tr.dataset.idx)];
          if (!st) return;
          document.getElementById("wf24-id").value = String(st.id);
          document.getElementById("wf24-name").value = st.name;
          document.getElementById("wf24-gpa").value = st.gpa.toFixed(2);
          document.getElementById("wf24-note").textContent = `RowIndex = ${tr.dataset.idx} loaded into inputs ✓`;
        });
      });
    };
    bindDgv24Rows();
    if (dgv24Show) {
      dgv24Show.addEventListener("click", () => {
        dgv24Tbody.innerHTML = state.demo.students.map((st, idx) => `
          <tr data-demo="dgv24-row" data-idx="${idx}">
            <td class="wf-dgv-selector">▸</td>
            <td>${st.id}</td><td>${escapeHtml(st.name)}</td><td>${escapeHtml(st.phone)}</td><td>${st.gpa.toFixed(2)}</td><td>${st.date}</td>
          </tr>
        `).join("");
        bindDgv24Rows();
        document.getElementById("wf24-note").textContent = `DataSource loaded (${state.demo.students.length} rows) ✓`;
      });
    }
  }

  // Chapter 9 — Tool 25: Entity Framework CRUD (Student Manager)
  const efTbody = document.getElementById("wf25-tbody");
  if (efTbody) {
    const renderEfGrid = (list) => {
      efTbody.innerHTML = list.length
        ? list.map(st => `
          <tr data-demo="ef25-row" data-id="${st.id}">
            <td class="wf-dgv-selector">▸</td>
            <td>${st.id}</td><td>${escapeHtml(st.name)}</td><td>${escapeHtml(st.phone)}</td><td>${st.gpa.toFixed(2)}</td><td>${st.date}</td>
          </tr>
        `).join("")
        : `<tr><td colspan="6" style="text-align:center;color:#64748B;">No matching students</td></tr>`;

      efTbody.querySelectorAll('[data-demo="ef25-row"]').forEach(tr => {
        tr.addEventListener("click", () => {
          efTbody.querySelectorAll("tr").forEach(r => r.classList.remove("selected"));
          tr.classList.add("selected");
          const st = state.demo.students.find(x => x.id === Number(tr.dataset.id));
          if (!st) return;
          document.getElementById("wf25-id").value = String(st.id);
          document.getElementById("wf25-name").value = st.name;
          document.getElementById("wf25-phone").value = st.phone;
          document.getElementById("wf25-gpa").value = st.gpa.toFixed(2);
          document.getElementById("wf25-date").value = st.date;
          document.getElementById("wf25-status").textContent = `Selected id=${st.id} via CellClick ✓`;
        });
      });
    };
    renderEfGrid(state.demo.students);

    const efSave = document.querySelector('[data-demo="ef-save"]');
    const efUpdate = document.querySelector('[data-demo="ef-update"]');
    const efDel = document.querySelector('[data-demo="ef-del"]');
    const efShow = document.querySelector('[data-demo="ef-show"]');
    const efSearch = document.querySelector('[data-demo="ef-search"]');

    if (efSave) {
      efSave.addEventListener("click", () => {
        const name = document.getElementById("wf25-name").value.trim();
        if (!name) {
          document.getElementById("wf25-status").textContent = "Name is required!";
          return;
        }
        const phone = document.getElementById("wf25-phone").value.trim() || "01000000000";
        const gpa = parseFloat(document.getElementById("wf25-gpa").value) || 3.0;
        const date = document.getElementById("wf25-date").value || "2026-05-20";
        state.demo.students.push({ id: state.demo.nextStudentId++, name, phone, gpa, date });
        renderEfGrid(state.demo.students);
        document.getElementById("wf25-status").textContent = "Saved Successfully (Add + SaveChanges → 1 row) ✓";
      });
    }
    if (efUpdate) {
      efUpdate.addEventListener("click", () => {
        const id = parseInt(document.getElementById("wf25-id").value, 10);
        const st = state.demo.students.find(x => x.id === id);
        if (!st) {
          document.getElementById("wf25-status").textContent = "Click a row first to select id for Find(id)!";
          return;
        }
        st.name = document.getElementById("wf25-name").value.trim() || st.name;
        st.phone = document.getElementById("wf25-phone").value.trim() || st.phone;
        st.gpa = parseFloat(document.getElementById("wf25-gpa").value) || st.gpa;
        st.date = document.getElementById("wf25-date").value || st.date;
        renderEfGrid(state.demo.students);
        document.getElementById("wf25-status").textContent = `Updated Successfully (Find(${id}) + SaveChanges) ✓`;
      });
    }
    if (efDel) {
      efDel.addEventListener("click", () => {
        const id = parseInt(document.getElementById("wf25-id").value, 10);
        const idx = state.demo.students.findIndex(x => x.id === id);
        if (idx === -1) {
          document.getElementById("wf25-status").textContent = "Click a row first to select id for Remove(obj)!";
          return;
        }
        state.demo.students.splice(idx, 1);
        document.getElementById("wf25-id").value = "";
        renderEfGrid(state.demo.students);
        document.getElementById("wf25-status").textContent = `Deleted Successfully (Find(${id}) + Remove + SaveChanges) ✓`;
      });
    }
    if (efShow) {
      efShow.addEventListener("click", () => {
        document.getElementById("wf25-q").value = "";
        renderEfGrid(state.demo.students);
        document.getElementById("wf25-status").textContent = `Show(): ToList() returned ${state.demo.students.length} students ✓`;
      });
    }
    if (efSearch) {
      efSearch.addEventListener("click", () => {
        const q = document.getElementById("wf25-q").value.trim().toLowerCase();
        const filtered = state.demo.students.filter(s => s.name.toLowerCase().includes(q));
        renderEfGrid(filtered);
        document.getElementById("wf25-status").textContent = filtered.length
          ? `Where(Contains): found ${filtered.length} student(s) ✓`
          : "No student found matching search!";
      });
    }
  }
}

function kindLabel(kind) {
  if (kind === "mcq") return "اختيار من متعدد (MCQ)";
  if (kind === "tf") return "صح أم خطأ (True / False)";
  if (kind === "fill") return "أكمل الكود (Complete Code)";
  return "سؤال ديزاين (Visual Design)";
}

function normalizeCodeAnswer(str) {
  return String(str)
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "")
    .replace(/^[\._]+/, "")
    .replace(/;+$/, "")
    .replace(/\(\)$/, "");
}

function checkQuestionCorrect(q, userVal) {
  if (userVal === undefined || userVal === null || userVal === "") return false;
  if (q.kind === "fill") {
    const clean = normalizeCodeAnswer(userVal);
    if (!clean) return false;
    return q.answerText.some(a => normalizeCodeAnswer(a) === clean);
  }
  return Number(userVal) === q.ans;
}

function renderQuiz() {
  const container = document.getElementById("quizContainer");
  const filtered = QUIZ_QUESTIONS.filter(q => {
    const setOk = state.qSet === "all" || q.set === Number(state.qSet);
    const kindOk = state.qKind === "all" || q.kind === state.qKind;
    return setOk && kindOk;
  });

  document.getElementById("quizTotal").textContent = filtered.length;
  let score = 0;
  let answeredCount = 0;
  filtered.forEach(q => {
    if (state.answered[q.id] !== undefined) {
      answeredCount += 1;
      if (checkQuestionCorrect(q, state.answered[q.id])) score += 1;
    }
  });
  document.getElementById("quizScore").textContent = score;
  const pct = filtered.length ? Math.round((answeredCount / filtered.length) * 100) : 0;
  document.getElementById("quizProgressFill").style.width = pct + "%";

  container.innerHTML = filtered.map((q, idx) => {
    const userAns = state.answered[q.id];
    const hasAns = userAns !== undefined;
    const isCorrect = checkQuestionCorrect(q, userAns);

    let interactionHtml = "";
    if (q.kind === "fill") {
      const val = hasAns ? userAns : (state.fillDrafts[q.id] || "");
      interactionHtml = `
        <div class="q-fill-row">
          <input type="text" class="q-fill-input" id="qfill-${q.id}" value="${escapeHtml(val)}" placeholder="اكتب الإجابة هنا..." ${hasAns ? "disabled" : ""} />
          <button type="button" class="nav-btn" data-check-fill="${q.id}" ${hasAns ? "disabled" : ""}>تحقق من الإجابة</button>
        </div>
      `;
    } else {
      interactionHtml = `
        <div class="q-options">
          ${q.opts.map((opt, oIdx) => {
            let cls = "q-opt";
            if (hasAns) {
              if (oIdx === q.ans) cls += " correct";
              else if (oIdx === userAns) cls += " wrong";
            }
            const prefix = q.kind === "tf" ? "" : `${String.fromCharCode(65 + oIdx)}. `;
            return `<button type="button" class="${cls}" data-qid="${q.id}" data-oidx="${oIdx}" ${hasAns ? "disabled" : ""}>${prefix}${escapeHtml(opt)}</button>`;
          }).join("")}
        </div>
      `;
    }

    const expectedNote = q.kind === "fill" && !isCorrect ? ` (الإجابة الصحيحة: <code class="ltr">${escapeHtml(q.answerText[0])}</code>)` : "";

    return `
      <div class="quiz-card">
        <div class="quiz-meta">
          <span class="q-type ${q.kind}">${kindLabel(q.kind)}</span>
          <div style="display:flex;align-items:center;gap:8px;">
            <button type="button" class="star-btn" data-bm-type="questions" data-bm-id="${q.id}" title="حفظ السؤال في المحفوظات" aria-label="حفظ السؤال">☆</button>
            <span class="chapter-tag ch-${q.ch}">Chapter ${q.ch} · Q${idx + 1}</span>
          </div>
        </div>
        <p class="q-question">${escapeHtml(q.q)}</p>
        ${q.code ? `<pre class="q-code">${escapeHtml(q.code)}</pre>` : ""}
        ${q.designHtml ? `<div class="q-design-box">${q.designHtml}</div>` : ""}
        ${interactionHtml}
        <div class="q-feedback ${hasAns ? "show " + (isCorrect ? "ok" : "bad") : ""}">
          <strong>${isCorrect ? "إجابة صحيحة ✓" : "إجابة غير صحيحة ✕"}</strong>${expectedNote} — ${q.explain}
        </div>
      </div>
    `;
  }).join("");

  document.querySelectorAll(".q-opt[data-qid]").forEach(btn => {
    btn.addEventListener("click", () => {
      state.answered[Number(btn.dataset.qid)] = Number(btn.dataset.oidx);
      renderQuiz();
    });
  });

  document.querySelectorAll("[data-check-fill]").forEach(btn => {
    btn.addEventListener("click", () => {
      const qid = Number(btn.dataset.checkFill);
      const inp = document.getElementById(`qfill-${qid}`);
      const val = inp ? inp.value.trim() : "";
      if (!val) { showToast("اكتب إجابتك أولاً"); return; }
      state.answered[qid] = val;
      renderQuiz();
    });
  });
  if (window.WF_SYNC_STARS) window.WF_SYNC_STARS();
}

function formatClock(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function startExam() {
  const exam = EXAMS[state.selectedExamId];
  state.examRunning = true;
  state.examSubmitted = false;
  state.examAnswers = {};
  state.examSecondsLeft = state.examMins * 60;

  document.getElementById("examSetupCard").style.display = "none";
  document.getElementById("examActiveArea").style.display = "block";
  document.getElementById("examResultBanner").style.display = "none";
  document.getElementById("examLiveTitle").textContent = exam.title;
  document.getElementById("submitExamBtn").disabled = false;

  const clockBox = document.getElementById("examClockBox");
  clearInterval(state.examTimerHandle);
  if (state.examUseTimer) {
    clockBox.style.display = "block";
    clockBox.classList.remove("urgent");
    clockBox.textContent = formatClock(state.examSecondsLeft);
    state.examTimerHandle = setInterval(() => {
      state.examSecondsLeft -= 1;
      clockBox.textContent = formatClock(Math.max(0, state.examSecondsLeft));
      if (state.examSecondsLeft <= 60) clockBox.classList.add("urgent");
      if (state.examSecondsLeft <= 0) {
        clearInterval(state.examTimerHandle);
        showToast("انتهى وقت الامتحان — تم التصحيح تلقائياً");
        submitExam();
      }
    }, 1000);
  } else {
    clockBox.style.display = "none";
  }

  renderExamQuestions();
}

function renderExamQuestions() {
  const exam = EXAMS[state.selectedExamId];
  const qs = exam.questions;
  const answeredCount = qs.filter(q => state.examAnswers[q.id] !== undefined && state.examAnswers[q.id] !== "").length;
  document.getElementById("examAnsweredMeta").textContent = `تم حل ${answeredCount} من ${qs.length} سؤال`;

  document.getElementById("examQuestionsList").innerHTML = qs.map((q, idx) => {
    const userAns = state.examAnswers[q.id];
    const submitted = state.examSubmitted;
    const isCorrect = checkQuestionCorrect(q, userAns);

    let bodyHtml = "";
    if (q.kind === "fill") {
      bodyHtml = `
        <div class="q-fill-row">
          <input type="text" class="q-fill-input" data-exam-fill="${q.id}" value="${escapeHtml(userAns || "")}" placeholder="اكتب الإجابة هنا..." ${submitted ? "disabled" : ""} />
        </div>
      `;
    } else {
      bodyHtml = `
        <div class="q-options">
          ${q.opts.map((opt, oIdx) => {
            let cls = "q-opt";
            if (submitted) {
              if (oIdx === q.ans) cls += " correct";
              else if (oIdx === userAns) cls += " wrong";
            } else if (oIdx === userAns) {
              cls += " chosen";
            }
            const prefix = q.kind === "tf" ? "" : `${String.fromCharCode(65 + oIdx)}. `;
            return `<button type="button" class="${cls}" data-eqid="${q.id}" data-eoidx="${oIdx}" ${submitted ? "disabled" : ""}>${prefix}${escapeHtml(opt)}</button>`;
          }).join("")}
        </div>
      `;
    }

    const expectedNote = q.kind === "fill" && !isCorrect ? ` (الإجابة الصحيحة: <code class="ltr">${escapeHtml(q.answerText[0])}</code>)` : "";

    return `
      <div class="quiz-card">
        <div class="quiz-meta">
          <span class="q-type ${q.kind}">${kindLabel(q.kind)}</span>
          <span class="chapter-tag ch-${q.ch}">سؤال ${idx + 1} · Chapter ${q.ch}</span>
        </div>
        <p class="q-question">${escapeHtml(q.q)}</p>
        ${q.code ? `<pre class="q-code">${escapeHtml(q.code)}</pre>` : ""}
        ${q.designHtml ? `<div class="q-design-box">${q.designHtml}</div>` : ""}
        ${bodyHtml}
        <div class="q-feedback ${submitted ? "show " + (isCorrect ? "ok" : "bad") : ""}">
          <strong>${isCorrect ? "إجابة صحيحة ✓" : "إجابة غير صحيحة ✕"}</strong>${expectedNote} — ${q.explain}
        </div>
      </div>
    `;
  }).join("");

  if (!state.examSubmitted) {
    document.querySelectorAll("[data-eqid]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.examAnswers[Number(btn.dataset.eqid)] = Number(btn.dataset.eoidx);
        renderExamQuestions();
      });
    });
    document.querySelectorAll("[data-exam-fill]").forEach(inp => {
      inp.addEventListener("input", () => {
        state.examAnswers[Number(inp.dataset.examFill)] = inp.value.trim();
        const cnt = qs.filter(q => state.examAnswers[q.id] !== undefined && state.examAnswers[q.id] !== "").length;
        document.getElementById("examAnsweredMeta").textContent = `تم حل ${cnt} من ${qs.length} سؤال`;
      });
    });
  }
}

function submitExam() {
  clearInterval(state.examTimerHandle);
  state.examSubmitted = true;
  document.getElementById("submitExamBtn").disabled = true;

  const exam = EXAMS[state.selectedExamId];
  const qs = exam.questions;
  let correct = 0;
  qs.forEach(q => {
    if (checkQuestionCorrect(q, state.examAnswers[q.id])) correct += 1;
  });
  const pct = Math.round((correct / qs.length) * 100);
  let grade = "يحتاج مراجعة";
  if (pct >= 90) grade = "ممتاز 🏆";
  else if (pct >= 75) grade = "جيد جداً ⭐";
  else if (pct >= 60) grade = "جيد ✓";

  const banner = document.getElementById("examResultBanner");
  banner.style.display = "block";
  banner.innerHTML = `
    <div class="exam-result-card">
      <div>
        <h3 style="margin:0 0 4px;">نتيجة الامتحان: ${correct} / ${qs.length} (${pct}%)</h3>
        <div style="font-weight:700;color:var(--ink2);">التقدير: ${grade} — راجع تصحيح وشرح كل سؤال بالأسفل</div>
      </div>
      <button type="button" class="start-exam-btn" id="retakeExamBtn">إعادة الامتحان</button>
    </div>
  `;
  document.getElementById("retakeExamBtn").addEventListener("click", startExam);
  renderExamQuestions();
  window.scrollTo({ top: 180, behavior: "smooth" });
}

const SUMMARY_SPECS = {
  1: ["Text", "Name", "StartPosition", "ControlBox", "Opacity", "Load"],
  2: ["Text", "BackColor", "FlatStyle", "Enabled", "Visible", "Click"],
  3: ["Text", "Font", "ForeColor", "AutoSize", "TextAlign"],
  4: ["Text", "UseSystemPasswordChar", "Multiline", "ReadOnly", "TextChanged", "Clear()"],
  5: ["this.Show()", "this.Hide()", "this.Close()", "Load"],
  6: ["Interval", "Enabled", "Tick", "timer1.Start()", "timer1.Stop()"],
  7: ["Checked", "CheckState", "Text", "CheckedChanged"],
  8: ["Checked", "Text", "CheckedChanged"],
  9: ["Items", "Text", "ShortcutKeys", "Click"],
  10: ["Items", "ContextMenuStrip", "Click"],
  11: ["Items", "DropDownStyle", "AutoCompleteMode", "AutoCompleteSource", "SelectedIndexChanged"],
  12: ["SelectedIndex", "SelectedItem", "Items.Add", "Items.Remove"],
  13: ["Minimum", "Maximum", "Step", "Value", "Style", "PerformStep()"],
  14: ["IsBalloon", "ToolTipIcon", "ToolTipTitle", "Popup", "SetToolTip"],
  15: ["Enabled", "Visible", "BorderStyle", "AutoScroll", "BackColor"],
  16: ["Text", "Enabled", "Visible", "ForeColor", "Enter"],
  17: ["Dock", "TabPages", "SelectedIndex", "SelectedIndexChanged", "TabPages.Add"],
  18: ["Filter", "FileName", "Title", "InitialDirectory", "ShowDialog()"],
  19: ["Filter", "FileName", "DefaultExt", "FileOk", "ShowDialog()"],
  20: ["Image", "SizeMode", "BorderStyle", "Image.FromFile"],
  21: ["FileMode", "FileAccess", "ReadToEnd()", "Write", "Close()"],
  22: ["Value", "DecimalPlaces", "Minimum", "Maximum", "(double)numericUpDown1.Value"],
  23: ["Value", "Format", "CustomFormat", "ValueChanged", "Convert.ToDateTime"],
  24: ["DataSource", "Rows", "Cells", "CellClick", "ToList()"],
  25: ["DbContext", "DbSet", "Add()", "SaveChanges()", "Find()", "Remove()", "Where()"]
};

function renderSummaryTable() {
  const container = document.getElementById("summaryContainer");
  if (!container) return;

  let html = renderPdfBar(MASTER_PDF, "master", "pdf-master-sum");
  [5, 6, 7, 8, 9].forEach(ch => {
    const chTools = TOOLS.filter(t => t.ch === ch);
    html += `
      <div class="chapter-banner ch-${ch}">
        <h2>${CHAPTER_NAMES[ch]}</h2>
        <span class="chapter-pill">CHAPTER 0${ch}</span>
      </div>
      <div class="summary-grid">
        ${chTools.map(t => {
          const highlights = SUMMARY_SPECS[t.id] || [...t.props.slice(0, 3), ...t.events.slice(0, 1)];
          const propsHtml = highlights.map(term => `
            <div class="summary-prop-line">
              <span class="summary-prop-code">${escapeHtml(term)}</span>
              <span>${escapeHtml(lookupGlossary(term))}</span>
            </div>
          `).join("");

          return `
            <article class="summary-card ch-${t.ch}">
              <div class="summary-card-head">
                <div class="summary-card-title">
                  <span class="summary-card-num">${String(t.id).padStart(2, "0")}</span>
                  <div>
                    <strong class="ltr" style="font-size:1rem;color:var(--ink);">${escapeHtml(t.name)}</strong>
                    <div style="font-size:0.82rem;color:var(--ink2);font-weight:600;">${escapeHtml(t.ar)}</div>
                  </div>
                </div>
                <div style="display:flex;align-items:center;gap:8px;">
            <button type="button" class="star-btn" data-bm-type="tools" data-bm-id="${t.id}" title="حفظ الأداة في المحفوظات" aria-label="حفظ الأداة">☆</button>
            <span class="chapter-tag ch-${t.ch}">Chapter ${t.ch}</span>
          </div>
              </div>
              <div class="summary-card-body">
                <p class="summary-what">${t.what}</p>
                <div class="summary-props-list">${propsHtml}</div>
              </div>
            </article>
          `;
        }).join("")}
      </div>
    `;
  });

  container.innerHTML = html;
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

document.querySelectorAll("[data-qset]").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-qset]").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    state.qSet = btn.dataset.qset;
    renderQuiz();
  });
});

document.querySelectorAll("[data-qkind]").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-qkind]").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    state.qKind = btn.dataset.qkind;
    renderQuiz();
  });
});

document.getElementById("resetQuizBtn").addEventListener("click", () => {
  state.answered = {};
  state.fillDrafts = {};
  renderQuiz();
  showToast("تمت إعادة الاختبار");
});

document.querySelectorAll(".exam-select-card").forEach(card => {
  card.addEventListener("click", () => {
    document.querySelectorAll(".exam-select-card").forEach(c => c.classList.remove("selected"));
    card.classList.add("selected");
    state.selectedExamId = Number(card.dataset.examId);
  });
});

document.getElementById("examUseTimer").addEventListener("change", (e) => {
  state.examUseTimer = e.target.checked;
  document.getElementById("timerDurationGroup").style.opacity = state.examUseTimer ? "1" : "0.4";
});

document.querySelectorAll("[data-mins]").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-mins]").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    state.examMins = Number(btn.dataset.mins);
  });
});

document.getElementById("startExamBtn").addEventListener("click", startExam);
document.getElementById("submitExamBtn").addEventListener("click", submitExam);
document.getElementById("exitExamBtn").addEventListener("click", () => {
  clearInterval(state.examTimerHandle);
  state.examRunning = false;
  document.getElementById("examActiveArea").style.display = "none";
  document.getElementById("examSetupCard").style.display = "block";
});

document.querySelectorAll("[data-jump-view]").forEach(btn => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.jumpView;
    document.querySelectorAll("[data-view]").forEach(b => b.classList.toggle("active", b.dataset.view === target));
    document.querySelectorAll(".view-panel").forEach(p => p.classList.toggle("active", p.id === target));
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

const backToTopBtn = document.getElementById("backToTopBtn");
if (backToTopBtn) {
  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ---------- INLINE FULL-WIDTH PDF.JS VIEWER (ZERO THUMBNAIL SIDEBAR) ---------- */
if (typeof Promise.withResolvers !== "function") {
  Promise.withResolvers = function () {
    let resolve, reject;
    const promise = new Promise((res, rej) => { resolve = res; reject = rej; });
    return { promise, resolve, reject };
  };
}

let wfPdfJsPromise = null;
const wfPdfDocCache = new Map();
const wfPdfInstances = new Map();

async function loadWfPdfJs() {
  if (!wfPdfJsPromise) {
    wfPdfJsPromise = import("https://cdn.jsdelivr.net/npm/pdfjs-dist@4.8.69/build/pdf.min.mjs").then((lib) => {
      lib.GlobalWorkerOptions.workerSrc = "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.8.69/build/pdf.worker.min.mjs";
      return lib;
    });
  }
  return wfPdfJsPromise;
}

async function getWfPdfDoc(pdfUrl) {
  if (wfPdfDocCache.has(pdfUrl)) return wfPdfDocCache.get(pdfUrl);
  const lib = await loadWfPdfJs();
  const res = await fetch(pdfUrl);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const bytes = new Uint8Array(await res.arrayBuffer());
  const doc = await lib.getDocument({
    data: bytes,
    cMapUrl: "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.8.69/cmaps/",
    cMapPacked: true,
    standardFontDataUrl: "https://cdn.jsdelivr.net/npm/pdfjs-dist@4.8.69/standard_fonts/",
    useSystemFonts: true
  }).promise;
  wfPdfDocCache.set(pdfUrl, doc);
  return doc;
}

function getWfPdfInst(uid, src) {
  let inst = wfPdfInstances.get(uid);
  if (!inst) {
    inst = { uid, src, zoom: 1.0, curPage: 1, numPages: 0, seq: 0, isFs: false, observer: null, tasks: new Map() };
    wfPdfInstances.set(uid, inst);
  } else if (src) {
    inst.src = src;
  }
  return inst;
}

async function renderWfPdf(uid, preserveScroll = false) {
  const inst = wfPdfInstances.get(uid);
  const stage = document.getElementById(`wf-stage-${uid}`);
  const pageLbl = document.getElementById(`wf-page-${uid}`);
  const zoomLbl = document.getElementById(`wf-zoom-${uid}`);
  if (!inst || !stage) return;

  const seq = ++inst.seq;
  if (inst.observer) { inst.observer.disconnect(); inst.observer = null; }
  inst.tasks.forEach(t => { try { t.cancel(); } catch {} });
  inst.tasks.clear();

  const prevRatio = preserveScroll && stage.scrollHeight > 0
    ? (stage.scrollTop + stage.clientHeight * 0.25) / stage.scrollHeight
    : 0;

  if (!preserveScroll && !stage.querySelector(".wf-pdf-page-slot")) {
    stage.innerHTML = `<div class="wf-pdf-loading">جاري تحميل صفحات الملخص...</div>`;
  }

  try {
    const doc = await getWfPdfDoc(inst.src);
    if (seq !== inst.seq) return;
    inst.numPages = doc.numPages;
    if (pageLbl) pageLbl.textContent = `${inst.curPage} / ${doc.numPages}`;
    if (zoomLbl) zoomLbl.textContent = `${Math.round(inst.zoom * 100)}%`;

    const firstPage = await doc.getPage(1);
    const vp1 = firstPage.getViewport({ scale: 1 });
    const cs = window.getComputedStyle(stage);
    const padX = (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0);
    const availW = Math.max(260, stage.clientWidth - padX - 8);
    const effScale = Math.min(3.5, Math.max(0.4, (availW / vp1.width) * inst.zoom));

    const baseDims = [];
    for (let p = 1; p <= doc.numPages; p++) {
      const pg = await doc.getPage(p);
      const v = pg.getViewport({ scale: 1 });
      baseDims.push({ width: v.width, height: v.height });
    }
    if (seq !== inst.seq) return;

    let slots = Array.from(stage.querySelectorAll(".wf-pdf-page-slot"));
    if (slots.length !== doc.numPages) {
      stage.innerHTML = "";
      slots = [];
      for (let p = 1; p <= doc.numPages; p++) {
        const slot = document.createElement("div");
        slot.className = "wf-pdf-page-slot";
        slot.dataset.page = String(p);
        const badge = document.createElement("span");
        badge.className = "wf-pdf-page-num";
        badge.textContent = String(p);
        slot.appendChild(badge);
        stage.appendChild(slot);
        slots.push(slot);
      }
    }

    slots.forEach((slot, idx) => {
      const d = baseDims[idx] || baseDims[0];
      const cssW = Math.floor(d.width * effScale);
      const cssH = Math.floor(d.height * effScale);
      slot.style.width = `${cssW}px`;
      slot.style.height = `${cssH}px`;
      const c = slot.querySelector("canvas");
      if (c) { c.style.width = `${cssW}px`; c.style.height = `${cssH}px`; }
      slot.dataset.renderedScale = "";
    });

    if (preserveScroll && prevRatio > 0) {
      stage.scrollTop = Math.max(0, prevRatio * stage.scrollHeight - stage.clientHeight * 0.25);
    }

    const renderPageSlot = async (pNum, slot) => {
      if (seq !== inst.seq) return;
      const scaleKey = effScale.toFixed(3);
      if (slot.dataset.renderedScale === scaleKey) return;
      try {
        const pg = await doc.getPage(pNum);
        if (seq !== inst.seq) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const vp = pg.getViewport({ scale: effScale });
        let canvas = slot.querySelector("canvas");
        if (!canvas) {
          canvas = document.createElement("canvas");
          slot.insertBefore(canvas, slot.firstChild);
        }
        canvas.width = Math.floor(vp.width * dpr);
        canvas.height = Math.floor(vp.height * dpr);
        canvas.style.width = `${Math.floor(vp.width)}px`;
        canvas.style.height = `${Math.floor(vp.height)}px`;
        const ctx = canvas.getContext("2d");
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.direction = "ltr";
        const task = pg.render({ canvasContext: ctx, viewport: vp });
        inst.tasks.set(pNum, task);
        await task.promise;
        if (seq === inst.seq) slot.dataset.renderedScale = scaleKey;
      } catch {}
    };

    if (typeof IntersectionObserver !== "undefined") {
      inst.observer = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            renderPageSlot(Number(en.target.dataset.page), en.target);
          }
        });
      }, { root: stage, rootMargin: "420px 0px" });
      slots.forEach(s => inst.observer.observe(s));
    } else {
      slots.forEach(s => renderPageSlot(Number(s.dataset.page), s));
    }
  } catch {
    if (seq === inst.seq) {
      stage.innerHTML = `<div class="wf-pdf-error">تعذّر عرض الملف مباشرة داخل الصفحة. استخدم زر «فتح في تبويب جديد» أو «تحميل PDF» أعلاه.</div>`;
    }
  }
}

document.addEventListener("click", (e) => {
  const toggleBtn = e.target.closest("[data-pdf-toggle]");
  if (toggleBtn) {
    const uid = toggleBtn.dataset.pdfToggle;
    const src = toggleBtn.dataset.pdfSrc;
    const wrap = document.getElementById(`preview-${uid}`);
    if (!wrap) return;
    const isOpen = wrap.style.display !== "none";
    const lbl = toggleBtn.querySelector(".pdf-toggle-label");
    if (isOpen) {
      wrap.style.display = "none";
      toggleBtn.classList.remove("active");
      toggleBtn.setAttribute("aria-expanded", "false");
      if (lbl) lbl.textContent = "معاينة PDF هنا";
      const shell = document.getElementById(`wf-shell-${uid}`);
      if (shell) shell.classList.remove("is-fullscreen");
    } else {
      wrap.style.display = "block";
      toggleBtn.classList.add("active");
      toggleBtn.setAttribute("aria-expanded", "true");
      if (lbl) lbl.textContent = "إخفاء المعاينة";
      getWfPdfInst(uid, src);
      requestAnimationFrame(() => renderWfPdf(uid, false));
    }
    return;
  }

  const ctrl = e.target.closest("[data-wfpdf-act]");
  if (!ctrl) return;
  const act = ctrl.dataset.wfpdfAct;
  const uid = ctrl.dataset.wfpdfId;
  const inst = wfPdfInstances.get(uid);
  const stage = document.getElementById(`wf-stage-${uid}`);
  const pageLbl = document.getElementById(`wf-page-${uid}`);
  if (!inst || !stage) return;

  if (act === "prev" || act === "next") {
    if (!inst.numPages) return;
    inst.curPage = Math.max(1, Math.min(inst.numPages, inst.curPage + (act === "next" ? 1 : -1)));
    if (pageLbl) pageLbl.textContent = `${inst.curPage} / ${inst.numPages}`;
    const el = stage.querySelector(`[data-page="${inst.curPage}"]`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  } else if (act === "zout" || act === "zin" || act === "zfit") {
    inst.zoom = act === "zfit" ? 1.0 : Math.min(2.0, Math.max(0.5, +(inst.zoom + (act === "zin" ? 0.15 : -0.15)).toFixed(2)));
    renderWfPdf(uid, true);
  } else if (act === "fs") {
    const shell = document.getElementById(`wf-shell-${uid}`);
    const fsBtn = document.getElementById(`wf-fs-${uid}`);
    inst.isFs = !inst.isFs;
    if (shell) shell.classList.toggle("is-fullscreen", inst.isFs);
    if (fsBtn) fsBtn.textContent = inst.isFs ? "✕ تصغير" : "⛶ توسيع";
    setTimeout(() => renderWfPdf(uid, true), 60);
  }
});

renderTools();
renderQuiz();
renderSummaryTable();
