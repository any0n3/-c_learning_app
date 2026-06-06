// C Learning App State
const state = {
    currentChapter: 0,
    currentStep: 0,
    completedChapters: JSON.parse(localStorage.getItem('c_completed_chapters')) || [],
    currentQuizIndex: 0,
    quizScore: 0,
    selectedOption: null,
    isQuizSubmitted: false,
    simulationActive: false,
    simStepIndex: 0,
    simInterval: null
};

// Chapters Data (in Arabic)
const chapters = [
    {
        id: 0,
        title: "مقدمة وبنية لغة C",
        badge: "الفصل الأول",
        intro: "لغة C هي لغة هيكلية قوية، تُعتبر أم لغات البرمجة الحديثة. تُستخدم في كتابة أنظمة التشغيل (مثل Windows و Linux)، محركات الألعاب، والأنظمة المدمجة (Embedded Systems) لأنها سريعة جداً وتمنحك تحكماً مباشراً بالذاكرة.",
        content: `
            <h4>1. الهيكل الأساسي للبرنامج</h4>
            <p>أي برنامج بلغة C يحتوي على أجزاء أساسية لا يمكن الاستغناء عنها:</p>
            <div class="highlight-box">
                <strong>#include &lt;stdio.h&gt;</strong>: هذه مكتبة الإدخال والإخراج القياسية، ونستدعيها لنتمكن من استخدام دالة طباعة النصوص <code>printf</code>.<br><br>
                <strong>int main()</strong>: هي الدالة الرئيسية التي يبدأ معها تشغيل البرنامج دائماً. الأقواس الحاصرة <code>{ }</code> تحتوي على الأكواد التي سيتم تنفيذها.<br><br>
                <strong>printf()</strong>: دالة تُستخدم لطباعة النصوص والبيانات على الشاشة.<br><br>
                <strong>return 0;</strong>: تُخبر نظام التشغيل أن البرنامج انتهى بنجاح وبدون أي أخطاء.
            </div>
            
            <h4>2. القواعد الأساسية في لغة C</h4>
            <ul>
                <li><strong>الفاصلة المنقوطة (Semicolon)</strong>: يجب إنهاء كل جملة برمجية بفاصلة منقوطة <code>;</code> وإلا سيحدث خطأ في الترجمة (Syntax Error).</li>
                <li><strong>حساسية حالة الأحرف (Case Sensitivity)</strong>: الكلمة <code>Main</code> تختلف تماماً عن <code>main</code>، لغة C حساسة جداً لحالة الأحرف.</li>
            </ul>
        `,
        code: `#include <stdio.h>\n\nint main() {\n    printf("Hello, World!\\n");\n    printf("Welcome to C!\\n");\n    return 0;\n}`,
        simSteps: [
            { line: 1, action: "include", desc: "استدعاء مكتبة الإدخال والإخراج القياسية <stdio.h>", memory: [] },
            { line: 3, action: "main", desc: "بدء تنفيذ البرنامج من الدالة الرئيسية main()", memory: [] },
            { line: 4, action: "print", output: "Hello, World!\n", desc: "طباعة نص 'Hello, World!' على الشاشة", memory: [] },
            { line: 5, action: "print", output: "Welcome to C!\n", desc: "طباعة نص 'Welcome to C!' على الشاشة", memory: [] },
            { line: 6, action: "return", output: "\n[Program finished with exit code 0]", desc: "إرجاع القيمة 0 لنظام التشغيل، معلناً انتهاء البرنامج بنجاح", memory: [] }
        ],
        quiz: [
            {
                question: "ما هي المكتبة المسؤولة عن توفير دالة الطباعة printf في لغة C؟",
                options: [
                    "stdlib.h",
                    "stdio.h",
                    "conio.h",
                    "math.h"
                ],
                correct: 1,
                explanation: "المكتبة stdio.h تعني (Standard Input/Output) وهي تحتوي على الدوال الأساسية للتعامل مع الشاشة ولوحة المفاتيح مثل printf و scanf."
            },
            {
                question: "ماذا يحدث إذا نسيت كتابة الفاصلة المنقوطة (;) في نهاية سطر برمجي في C؟",
                options: [
                    "يعمل البرنامج بشكل طبيعي ولكنه يتجاهل السطر.",
                    "يقوم البرنامج بإضافة الفاصلة تلقائياً.",
                    "يحدث خطأ أثناء الترجمة (Syntax Error) ولا يعمل البرنامج.",
                    "تظهر رسالة تحذير فقط ويستمر العمل."
                ],
                correct: 2,
                explanation: "لغة C تتطلب إنهاء الجمل البرمجية بفاصلة منقوطة (;) بشكل صارم. نسيانها يسبب فشل الترجمة (Compile Error)."
            }
        ]
    },
    {
        id: 1,
        title: "المتغيرات وأنواع البيانات",
        badge: "الفصل الثاني",
        intro: "المتغيرات (Variables) هي بمثابة حاويات أو صناديق في ذاكرة العشوائية (RAM) نستخدمها لحفظ البيانات أثناء تشغيل البرنامج. لكل صندوق اسم ونوع وحجم معين بالبايت.",
        content: `
            <h4>1. أنواع البيانات الأساسية (Data Types)</h4>
            <ul>
                <li><strong>int</strong>: لتخزين الأعداد الصحيحة (مثل 5, -12, 100). حجمه عادة 4 بايت في الذاكرة.</li>
                <li><strong>float</strong>: لتخزين الأعداد العشرية بدقة بسيطة (مثل 3.14, -0.5). حجمه 4 بايت.</li>
                <li><strong>double</strong>: لتخزين الأعداد العشرية بدقة مضاعفة (أكبر وأدق). حجمه 8 بايت.</li>
                <li><strong>char</strong>: لتخزين حرف واحد فقط (مثل 'A', '9', '#'). حجمه 1 بايت ويُكتب بين علامتي اقتباس مفردتين.</li>
            </ul>
            
            <h4>2. محددات التنسيق (Format Specifiers)</h4>
            <p>عند طباعة المتغيرات باستخدام <code>printf</code>، نحتاج لاستخدام رموز خاصة لتحديد كيفية عرض البيانات:</p>
            <ul>
                <li><code>%d</code> أو <code>%i</code>: لطباعة الأعداد الصحيحة (int).</li>
                <li><code>%f</code>: لطباعة الأعداد العشرية (float / double).</li>
                <li><code>%c</code>: لطباعة الأحرف (char).</li>
            </ul>
        `,
        code: `#include <stdio.h>\n\nint main() {\n    int age = 20;\n    float gpa = 3.8;\n    char grade = 'A';\n    printf("Age: %d\\n", age);\n    return 0;\n}`,
        simSteps: [
            { line: 3, action: "main", desc: "دخول الدالة main() وبداية حجز المتغيرات في الذاكرة", memory: [] },
            { line: 4, action: "assign", desc: "حجز صندوق في الذاكرة باسم age ونوع int وتخزين القيمة 20", memory: [{ address: "0x7ffe04", name: "age", type: "int", value: "20" }] },
            { line: 5, action: "assign", desc: "حجز صندوق في الذاكرة باسم gpa ونوع float وتخزين القيمة 3.8", memory: [{ address: "0x7ffe04", name: "age", type: "int", value: "20" }, { address: "0x7ffe08", name: "gpa", type: "float", value: "3.8" }] },
            { line: 6, action: "assign", desc: "حجز صندوق في الذاكرة باسم grade ونوع char وتخزين الحرف 'A'", memory: [{ address: "0x7ffe04", name: "age", type: "int", value: "20" }, { address: "0x7ffe08", name: "gpa", type: "float", value: "3.8" }, { address: "0x7ffe0c", name: "grade", type: "char", value: "'A'" }] },
            { line: 7, action: "print", output: "Age: 20\n", desc: "قراءة قيمة age (20) من الذاكرة وطباعتها مكان %d", memory: [{ address: "0x7ffe04", name: "age", type: "int", value: "20" }, { address: "0x7ffe08", name: "gpa", type: "float", value: "3.8" }, { address: "0x7ffe0c", name: "grade", type: "char", value: "'A'" }] },
            { line: 8, action: "return", output: "\n[Program finished with exit code 0]", desc: "تفريغ الذاكرة المحجوزة وإنهاء البرنامج", memory: [] }
        ],
        quiz: [
            {
                question: "أي من الخيارات التالية يُستخدم لحجز مساحة لحرف واحد فقط في الذاكرة؟",
                options: [
                    "string",
                    "float",
                    "char",
                    "int"
                ],
                correct: 2,
                explanation: "النوع char يُستخدم لتخزين حرف واحد ويأخذ مساحة 1 بايت في الذاكرة."
            },
            {
                question: "ما هو محدد التنسيق (Format Specifier) المناسب لطباعة عدد عشري (float)؟",
                options: [
                    "%d",
                    "%c",
                    "%f",
                    "%s"
                ],
                correct: 2,
                explanation: "الرمز %f (float) يُستخدم لطباعة الأعداد العشرية، بينما %d للأعداد الصحيحة و %c للأحرف."
            }
        ]
    },
    {
        id: 2,
        title: "التحكم بالتدفق (الشروط والتكرار)",
        badge: "الفصل الثالث",
        intro: "لجعل البرنامج ذكياً وقادراً على اتخاذ القرارات، نستخدم الشروط (if-else). ولتكرار تنفيذ الأكواد دون كتابتها مجدداً، نستخدم الحلقات التكرارية (Loops).",
        content: `
            <h4>1. الشروط (if - else)</h4>
            <p>تتحقق جملة <code>if</code> من شرط معين، إذا كان الشرط صحيحاً (True) ينفذ الكود التابع لها، وإلا ينتقل إلى <code>else</code>.</p>
            
            <h4>2. الحلقات التكرارية (Loops)</h4>
            <ul>
                <li><strong>for loop</strong>: تُستخدم عندما نعرف عدد مرات التكرار مسبقاً (مثلاً: تكرار 5 مرات).</li>
                <li><strong>while loop</strong>: تُكرر تنفيذ الكود طالما أن الشرط المحدد لا يزال صحيحاً.</li>
                <li><strong>do-while</strong>: تشبه while ولكنها تضمن تنفيذ الكود مرة واحدة على الأقل قبل التحقق من الشرط.</li>
            </ul>
        `,
        code: `#include <stdio.h>\n\nint main() {\n    int count = 1;\n    while(count <= 3) {\n        printf("Count: %d\\n", count);\n        count++;\n    }\n    return 0;\n}`,
        simSteps: [
            { line: 3, action: "main", desc: "بدء تشغيل الدالة main()", memory: [] },
            { line: 4, action: "assign", desc: "تعريف المتغير count وتعيين قيمته بـ 1 في الذاكرة", memory: [{ address: "0x7ffe04", name: "count", type: "int", value: "1" }] },
            { line: 5, action: "condition", desc: "التحقق من الشرط (count <= 3) -> (1 <= 3) هو True. ندخل الحلقة التكرارية.", memory: [{ address: "0x7ffe04", name: "count", type: "int", value: "1" }] },
            { line: 6, action: "print", output: "Count: 1\n", desc: "طباعة قيمة count وهي 1", memory: [{ address: "0x7ffe04", name: "count", type: "int", value: "1" }] },
            { line: 7, action: "assign", desc: "زيادة count بمقدار 1 (count++). تصبح قيمته 2 في الذاكرة.", memory: [{ address: "0x7ffe04", name: "count", type: "int", value: "2" }] },
            { line: 5, action: "condition", desc: "التحقق من الشرط (count <= 3) -> (2 <= 3) هو True. ندخل الحلقة مجدداً.", memory: [{ address: "0x7ffe04", name: "count", type: "int", value: "2" }] },
            { line: 6, action: "print", output: "Count: 2\n", desc: "طباعة قيمة count وهي 2", memory: [{ address: "0x7ffe04", name: "count", type: "int", value: "2" }] },
            { line: 7, action: "assign", desc: "زيادة count بمقدار 1 (count++). تصبح قيمته 3 في الذاكرة.", memory: [{ address: "0x7ffe04", name: "count", type: "int", value: "3" }] },
            { line: 5, action: "condition", desc: "التحقق من الشرط (count <= 3) -> (3 <= 3) هو True. ندخل الحلقة مجدداً.", memory: [{ address: "0x7ffe04", name: "count", type: "int", value: "3" }] },
            { line: 6, action: "print", output: "Count: 3\n", desc: "طباعة قيمة count وهي 3", memory: [{ address: "0x7ffe04", name: "count", type: "int", value: "3" }] },
            { line: 7, action: "assign", desc: "زيادة count بمقدار 1 (count++). تصبح قيمته 4 في الذاكرة.", memory: [{ address: "0x7ffe04", name: "count", type: "int", value: "4" }] },
            { line: 5, action: "condition", desc: "التحقق من الشرط (count <= 3) -> (4 <= 3) هو False. نخرج من الحلقة التكرارية.", memory: [{ address: "0x7ffe04", name: "count", type: "int", value: "4" }] },
            { line: 9, action: "return", output: "\n[Program finished with exit code 0]", desc: "تفريغ الذاكرة وإنهاء البرنامج", memory: [] }
        ],
        quiz: [
            {
                question: "ما الفرق الأساسي بين حلقة while وحلقة do-while؟",
                options: [
                    "حلقة while سريعة جداً بالمقارنة مع do-while.",
                    "حلقة do-while تضمن تنفيذ الكود مرة واحدة على الأقل حتى لو كان الشرط خاطئاً من البداية.",
                    "لا يوجد أي فرق بينهما.",
                    "حلقة while تعمل فقط مع الأرقام الصحيحة."
                ],
                correct: 1,
                explanation: "حلقة do-while تبدأ بتنفيذ جسم الحلقة أولاً ثم تتحقق من الشرط، لذا يُنفذ الكود مرة واحدة على الأقل دائماً."
            },
            {
                question: "ماذا يعني الرمز ++ بعد المتغير (مثال: x++)؟",
                options: [
                    "مضاعفة قيمة المتغير مرتين.",
                    "إنقاص قيمة المتغير بمقدار 1.",
                    "زيادة قيمة المتغير بمقدار 1.",
                    "حذف المتغير من الذاكرة."
                ],
                correct: 2,
                explanation: "معامل الزيادة (Increment Operator) ++ يزيد قيمة المتغير بمقدار واحد."
            }
        ]
    },
    {
        id: 3,
        title: "الدوال (Functions)",
        badge: "الفصل الرابع",
        intro: "الدوال (Functions) هي كتل من الأكواد البرمجية المستقلة التي تؤدي وظيفة معينة. نستخدمها لتنظيم الكود وتجنب التكرار، حيث نكتب الدالة مرة واحدة ونستدعيها وقتما نشاء.",
        content: `
            <h4>1. مكونات الدالة</h4>
            <ul>
                <li><strong>نوع الإرجاع (Return Type)</strong>: يحدد نوع القيمة التي سترجعها الدالة (مثل <code>int</code>، <code>float</code>). إذا كانت الدالة لا ترجع شيئاً نكتب <code>void</code>.</li>
                <li><strong>اسم الدالة (Function Name)</strong>: نستخدمه لاستدعاء الدالة.</li>
                <li><strong>المعاملات (Parameters)</strong>: متغيرات نمررها للدالة كمدخلات لتقوم بمعالجتها.</li>
            </ul>
            
            <h4>2. تمرير القيم بالقيم (Call by Value)</h4>
            <p>عند تمرير متغير لدالة في C، يتم نسخ قيمته فقط. أي تعديل للمتغير داخل الدالة لا يؤثر على المتغير الأصلي خارجها.</p>
        `,
        code: `#include <stdio.h>\n\nint square(int num) {\n    return num * num;\n}\n\nint main() {\n    int x = 5;\n    int result = square(x);\n    printf("Result: %d\\n", result);\n    return 0;\n}`,
        simSteps: [
            { line: 7, action: "main", desc: "دخول الدالة main()", memory: [] },
            { line: 8, action: "assign", desc: "تعريف متغير x بقيمة 5 في الذاكرة", memory: [{ address: "0x7ffe04", name: "x", type: "int", value: "5" }] },
            { line: 9, action: "call", desc: "استدعاء الدالة square وتمرير قيمة x (5) كمعامل num. يتم حجز مساحة لـ num بقيمة 5 في Stack.", memory: [{ address: "0x7ffe04", name: "x", type: "int", value: "5" }, { address: "0x7ffd90", name: "num (square)", type: "int", value: "5" }] },
            { line: 4, action: "math", desc: "حساب num * num -> (5 * 5 = 25) وإرجاع النتيجة وتفريغ متغير الدالة num من الذاكرة.", memory: [{ address: "0x7ffe04", name: "x", type: "int", value: "5" }] },
            { line: 9, action: "assign", desc: "تخزين النتيجة الراجعة (25) في المتغير result في الذاكرة", memory: [{ address: "0x7ffe04", name: "x", type: "int", value: "5" }, { address: "0x7ffe08", name: "result", type: "int", value: "25" }] },
            { line: 10, action: "print", output: "Result: 25\n", desc: "طباعة النتيجة المخزنة في الذاكرة (25)", memory: [{ address: "0x7ffe04", name: "x", type: "int", value: "5" }, { address: "0x7ffe08", name: "result", type: "int", value: "25" }] },
            { line: 11, action: "return", output: "\n[Program finished with exit code 0]", desc: "إنهاء البرنامج وتنظيف الذاكرة بالكامل", memory: [] }
        ],
        quiz: [
            {
                question: "إذا كانت الدالة لا تُرجع أي قيمة لنظام التشغيل أو للمكان الذي استُدعيت منه، فما هو نوع الإرجاع المناسب لها؟",
                options: [
                    "int",
                    "void",
                    "null",
                    "empty"
                ],
                correct: 1,
                explanation: "الكلمة المحجوزة void تعني أن الدالة لا تعيد أي قيمة (دالة إجرائية)."
            },
            {
                question: "أين يبدأ تنفيذ أي برنامج مكتوب بلغة C دائماً؟",
                options: [
                    "من أول سطر في الملف البرمجي.",
                    "من الدالة الرئيسية main().",
                    "من الدوال التي يحددها المبرمج يدوياً.",
                    "من مكتبة stdio.h."
                ],
                correct: 1,
                explanation: "يبدأ معالج التشغيل دائماً بالبحث عن الدالة المسماة main وتعتبر هي المدخل الرئيسي لتنفيذ البرنامج."
            }
        ]
    },
    {
        id: 4,
        title: "المصفوفات والسلاسل النصية (Arrays & Strings)",
        badge: "الفصل الخامس",
        intro: "المصفوفة (Array) هي سلسلة متتالية من العناصر من نفس نوع البيانات تُخزن في الذاكرة بشكل متجاور. بينما السلسلة النصية (String) في لغة C هي ببساطة مصفوفة من الأحرف (chars) تنتهي برمز خاص.",
        content: `
            <h4>1. المصفوفات (Arrays)</h4>
            <p>بدلاً من تعريف 5 متغيرات منفصلة لحفظ درجات الطلاب، يمكننا تعريف مصفوفة واحدة:</p>
            <div class="highlight-box">
                <code>int grades[5];</code> // يحجز 5 مواقع متجاورة للأعداد الصحيحة في الذاكرة.<br>
                الوصول للعناصر يتم عبر الدليل (Index) ويبدأ دائماً من <strong>0</strong>. العنصر الأول هو <code>grades[0]</code> والأخير هو <code>grades[4]</code>.
            </div>
            
            <h4>2. السلاسل النصية (Strings)</h4>
            <p>لا تحتوي لغة C على نوع بيانات مدمج يسمى String. بدلاً من ذلك، نستخدم مصفوفة أحرف تنتهي برمز النهاية الصفرية <code>'\\0'</code> (Null Terminator) والذي يحدد نهاية النص في الذاكرة.</p>
        `,
        code: `#include <stdio.h>\n\nint main() {\n    int nums[3] = {10, 20, 30};\n    printf("First: %d\\n", nums[0]);\n    return 0;\n}`,
        simSteps: [
            { line: 3, action: "main", desc: "دخول الدالة main()", memory: [] },
            { line: 4, action: "assign", desc: "حجز مصفوفة من 3 عناصر متجاورة في الذاكرة وإسناد القيم {10, 20, 30}", memory: [{ address: "0x7ffe00", name: "nums[0]", type: "int", value: "10" }, { address: "0x7ffe04", name: "nums[1]", type: "int", value: "20" }, { address: "0x7ffe08", name: "nums[2]", type: "int", value: "30" }] },
            { line: 5, action: "print", output: "First: 10\n", desc: "قراءة قيمة العنصر الأول nums[0] (Index 0) وطباعته", memory: [{ address: "0x7ffe00", name: "nums[0]", type: "int", value: "10" }, { address: "0x7ffe04", name: "nums[1]", type: "int", value: "20" }, { address: "0x7ffe08", name: "nums[2]", type: "int", value: "30" }] },
            { line: 6, action: "return", output: "\n[Program finished with exit code 0]", desc: "مسح المصفوفة من الذاكرة وإنهاء البرنامج", memory: [] }
        ],
        quiz: [
            {
                question: "ما هو دليل (Index) العنصر الأول في أي مصفوفة بلغة C؟",
                options: [
                    "1",
                    "-1",
                    "0",
                    "يحدده المبرمج بحرية"
                ],
                correct: 2,
                explanation: "فهرسة المصفوفات في لغة C تبدأ دائماً بالرقم 0 كأول عنصر."
            },
            {
                question: "كيف تمثل لغة C السلسلة النصية (String) في الذاكرة؟",
                options: [
                    "كنوع بيانات خاص يسمى string.",
                    "كمصفوفة من الأحرف تنتهي بالرمز الخاص '\\0'.",
                    "كجدول من الكلمات البرمجية.",
                    "كقيمة رقمية مشفرة فقط."
                ],
                correct: 1,
                explanation: "النصوص في C هي مصفوفة أحرف تنتهي بالرمز '\\0' (Null Terminator) ليعرف برنامج التشغيل مكان انتهاء النص."
            }
        ]
    },
    {
        id: 5,
        title: "المؤشرات (Pointers) - قلب لغة C",
        badge: "الفصل السادس",
        intro: "المؤشرات (Pointers) هي الميزة الأقوى في لغة C. المؤشر هو متغير عادي ولكنه لا يخزن قيمة عادية (مثل 5 أو 3.14)، بل يخزن عنوان متغير آخر في الذاكرة العشوائية (RAM Address)!",
        content: `
            <h4>1. لماذا نستخدم المؤشرات؟</h4>
            <p>تمنحنا المؤشرات القدرة على الوصول المباشر للذاكرة، وتعديل قيم المتغيرات خارج نطاق الدوال، وبناء تراكيب بيانات متقدمة (مثل Linked Lists و Trees)، وتحسين سرعة البرنامج بشكل هائل.</p>
            
            <h4>2. الرموز الأساسية للمؤشرات</h4>
            <ul>
                <li><strong>معامل العنوان <code>&amp;</code> (Address-of)</strong>: يُوضع قبل المتغير للحصول على عنوانه الفعلي في الذاكرة.</li>
                <li><strong>معامل القيمة <code>*</code> (Dereferencing)</strong>: يُوضع قبل المؤشر للوصول للقيمة الفعلية الموجودة في العنوان الذي يشير إليه.</li>
                <li><strong>تعريف مؤشر</strong>: نستخدم النجمة عند التعريف، مثلاً <code>int *p;</code> يعني أن <code>p</code> مؤشر يشير لعنوان متغير من نوع int.</li>
            </ul>
        `,
        code: `#include <stdio.h>\n\nint main() {\n    int num = 42;\n    int *ptr = &num;\n    printf("Value: %d\\n", *ptr);\n    return 0;\n}`,
        simSteps: [
            { line: 3, action: "main", desc: "دخول الدالة main()", memory: [] },
            { line: 4, action: "assign", desc: "تعريف متغير num وحفظ القيمة 42 في العنوان 0x7ffe04", memory: [{ address: "0x7ffe04", name: "num", type: "int", value: "42" }] },
            { line: 5, action: "assign-ptr", desc: "تعريف مؤشر ptr وحفظ عنوان num (0x7ffe04) داخله. المؤشر يشير الآن إلى num!", memory: [{ address: "0x7ffe04", name: "num", type: "int", value: "42" }, { address: "0x7ffe08", name: "ptr", type: "int*", value: "0x7ffe04" }] },
            { line: 6, action: "print", output: "Value: 42\n", desc: "استخدام *ptr لقراءة القيمة من العنوان المخزن (0x7ffe04) وهي 42 ثم طباعتها", memory: [{ address: "0x7ffe04", name: "num", type: "int", value: "42" }, { address: "0x7ffe08", name: "ptr", type: "int*", value: "0x7ffe04" }] },
            { line: 7, action: "return", output: "\n[Program finished with exit code 0]", desc: "إنهاء البرنامج وتنظيف الذاكرة", memory: [] }
        ],
        quiz: [
            {
                question: "ماذا يخزن متغير المؤشر (Pointer) في لغة C؟",
                options: [
                    "قيمة عددية صحيحة دائماً.",
                    "عنوان متغير آخر في الذاكرة (Memory Address).",
                    "اسم الملف البرمجي.",
                    "أكواد الآلة الثنائية."
                ],
                correct: 1,
                explanation: "المؤشر يخزن بشكل خاص عناوين خلايا الذاكرة لتمكيننا من الإشارة والتحكم بمتغيرات أخرى بشكل مباشر."
            },
            {
                question: "أي رمز يُستخدم للحصول على عنوان متغير في الذاكرة؟",
                options: [
                    "*",
                    "%",
                    "&",
                    "#"
                ],
                correct: 2,
                explanation: "الرمز & (Address-of operator) يُستخدم لجلب عنوان المتغير في الذاكرة، بينما * يُستخدم للوصول للقيمة داخل هذا العنوان."
            }
        ]
    },
    {
        id: 6,
        title: "التراكيب (Structs)",
        badge: "الفصل السابع",
        intro: "التركيب (Struct) هو نوع بيانات مخصص ننشئه بأنفسنا لنجمع فيه متغيرات ذات أنواع مختلفة تحت اسم واحد. هذا يسهل تمثيل الكائنات المعقدة في الواقع (مثل طالب يحتوي على اسم ورقم وجي بي إيه).",
        content: `
            <h4>1. تعريف وتصميم Struct</h4>
            <p>نقوم بتعريف الهيكل خارج الدوال باستخدام الكلمة المفتاحية <code>struct</code>:</p>
            <div class="highlight-box">
                <pre>struct Student {
    int id;
    float gpa;
};</pre>
            </div>
            
            <h4>2. إنشاء واستخدام متغيرات Struct</h4>
            <p>للوصول لعناصر الـ struct نستخدم نقطة الربط <code>.</code> (Dot Operator)، مثل: <code>s1.id = 101;</code></p>
        `,
        code: `#include <stdio.h>\n\nstruct Point {\n    int x;\n    int y;\n};\n\nint main() {\n    struct Point p1;\n    p1.x = 10;\n    p1.y = 20;\n    printf("P1: (%d, %d)\\n", p1.x, p1.y);\n    return 0;\n}`,
        simSteps: [
            { line: 8, action: "main", desc: "دخول الدالة main() وبدء إنشاء التركيب", memory: [] },
            { line: 9, action: "assign", desc: "حجز مساحة لـ p1 من نوع struct Point يحتوي على حقلين x و y في الذاكرة متجاورين", memory: [{ address: "0x7ffe00", name: "p1.x", type: "int", value: "?" }, { address: "0x7ffe04", name: "p1.y", type: "int", value: "?" }] },
            { line: 10, action: "assign", desc: "تخزين القيمة 10 في حقل p1.x في الذاكرة", memory: [{ address: "0x7ffe00", name: "p1.x", type: "int", value: "10" }, { address: "0x7ffe04", name: "p1.y", type: "int", value: "?" }] },
            { line: 11, action: "assign", desc: "تخزين القيمة 20 في حقل p1.y في الذاكرة", memory: [{ address: "0x7ffe00", name: "p1.x", type: "int", value: "10" }, { address: "0x7ffe04", name: "p1.y", type: "int", value: "20" }] },
            { line: 12, action: "print", output: "P1: (10, 20)\n", desc: "قراءة حقول Struct وطباعة إحداثيات النقطة (10, 20)", memory: [{ address: "0x7ffe00", name: "p1.x", type: "int", value: "10" }, { address: "0x7ffe04", name: "p1.y", type: "int", value: "20" }] },
            { line: 13, action: "return", output: "\n[Program finished with exit code 0]", desc: "حذف p1 من الذاكرة وإنهاء البرنامج", memory: [] }
        ],
        quiz: [
            {
                question: "أي معامل (Operator) يُستخدم للوصول لأعضاء Struct عند التعامل مع متغير عادي منه؟",
                options: [
                    "-> (السهم)",
                    ". (النقطة)",
                    ":: (نطاق الحل)",
                    "* (النجمة)"
                ],
                correct: 1,
                explanation: "نستخدم عامل النقطة (.) للوصول لأعضاء الـ struct من متغير عادي، بينما نستخدم السهم (->) للوصول للأعضاء عبر مؤشر يشير لـ struct."
            },
            {
                question: "ما الفرق الجوهري بين المصفوفة (Array) والتركيب (Struct)؟",
                options: [
                    "المصفوفة تخزن عناصر من نفس النوع، بينما Struct يخزن عناصر من أنواع مختلفة.",
                    "لا فرق بينهما على الإطلاق.",
                    "المصفوفة تخزن الحروف فقط و Struct يخزن الأرقام فقط.",
                    "Struct أسرع في المعالجة دائماً."
                ],
                correct: 0,
                explanation: "المصفوفة هيكل متجانس (Homogeneous) يحمل نوعاً واحداً، بينما Struct هيكل غير متجانس (Heterogeneous) يجمع أنواعاً مختلفة."
            }
        ]
    },
    {
        id: 7,
        title: "إدارة الذاكرة الديناميكية (Dynamic Memory)",
        badge: "الفصل الثامن",
        intro: "بشكل افتراضي، يتم تخزين المتغيرات في جزء من الذاكرة يسمى Stack وهو محدود ويُدار تلقائياً. لإدارة الذاكرة بأنفسنا وحجز مساحات مرنة أثناء تشغيل البرنامج بأحجام غير معروفة مسبقاً، نستخدم الذاكرة الحرة (Heap).",
        content: `
            <h4>1. دوال إدارة الذاكرة الديناميكية</h4>
            <p>للتعامل مع الذاكرة الديناميكية (Dynamic Memory Allocation)، نستخدم مكتبة <code>&lt;stdlib.h&gt;</code> والدوال التالية:</p>
            <ul>
                <li><strong>malloc(size)</strong>: تحجز عدداً معيناً من البايتات في الذاكرة الحرة (Heap) وترجع مؤشراً يشير إلى أول بايت محجوز. القيمة المحجوزة تكون عشوائية (Garbage Value).</li>
                <li><strong>calloc(num, size)</strong>: تحجز مساحة وتصفر جميع القيم المحجوزة تلقائياً.</li>
                <li><strong>free(ptr)</strong>: أهم دالة! تقوم بتحرير وتفريغ المساحة التي حجزناها في Heap لكي لا يحدث تسريب للذاكرة (Memory Leak) يستهلك ذاكرة الجهاز بالكامل ويغلق التطبيق.</li>
            </ul>
        `,
        code: `#include <stdio.h>\n#include <stdlib.h>\n\nint main() {\n    int *p = malloc(sizeof(int));\n    *p = 99;\n    free(p);\n    return 0;\n}`,
        simSteps: [
            { line: 4, action: "main", desc: "دخول الدالة main()", memory: [] },
            { line: 5, action: "malloc", desc: "استدعاء malloc لحجز 4 بايت في Heap. نتحصل على العنوان 0x900a00. نحفظ هذا العنوان في مؤشر p في Stack.", memory: [{ address: "0x7ffe04", name: "p (Stack)", type: "int*", value: "0x900a00" }, { address: "0x900a00", name: "Allocated (Heap)", type: "int", value: "?" }] },
            { line: 6, action: "assign", desc: "تخزين القيمة 99 في العنوان المحجوز ديناميكياً في Heap عبر dereferencing (*p = 99)", memory: [{ address: "0x7ffe04", name: "p (Stack)", type: "int*", value: "0x900a00" }, { address: "0x900a00", name: "Allocated (Heap)", type: "int", value: "99" }] },
            { line: 7, action: "free", desc: "استدعاء free(p) لتحرير وإلغاء حجز العنوان 0x900a00 في Heap لمنع تسريب الذاكرة.", memory: [{ address: "0x7ffe04", name: "p (Stack)", type: "int*", value: "Null" }] },
            { line: 8, action: "return", output: "\n[Program finished with exit code 0]", desc: "إنهاء البرنامج وتنظيف Stack بالكامل", memory: [] }
        ],
        quiz: [
            {
                question: "ما هي الدالة المسؤولة عن تحرير وإرجاع الذاكرة المحجوزة ديناميكياً لتجنب تسريب الذاكرة (Memory Leak)؟",
                options: [
                    "delete()",
                    "clear()",
                    "free()",
                    "release()"
                ],
                correct: 2,
                explanation: "دالة free() تقوم بتحرير الذاكرة التي تم حجزها مسبقاً في Heap عن طريق malloc أو calloc."
            },
            {
                question: "في أي جزء من الذاكرة يتم تخصيص المساحات ديناميكياً باستخدام malloc؟",
                options: [
                    "Stack",
                    "CPU Cache",
                    "Heap",
                    "Hard Disk"
                ],
                correct: 2,
                explanation: "الذاكرة الحرة (Heap) هي الجزء المخصص للمبرمج لحجز مساحات ديناميكية أثناء تشغيل البرنامج بأحجام متغيرة."
            }
        ]
    }
];

// Initialize UI
document.addEventListener('DOMContentLoaded', () => {
    renderSidebar();
    showPanel('dashboard');
    updateGlobalProgress();
});

// Sidebar renderer
function renderSidebar() {
    const chaptersList = document.getElementById('chapters-list');
    chaptersList.innerHTML = '';
    
    chapters.forEach((ch, idx) => {
        const li = document.createElement('li');
        const isCompleted = state.completedChapters.includes(ch.id);
        const isActive = state.currentChapter === ch.id;
        
        li.className = `nav-item ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`;
        li.onclick = () => loadChapter(ch.id);
        
        li.innerHTML = `
            <span>${ch.badge}: ${ch.title}</span>
            <div class="status-dot"></div>
        `;
        chaptersList.appendChild(li);
    });
    
    // Update Dashboard Roadmap Step status
    const roadmapTimeline = document.getElementById('roadmap-timeline');
    if (roadmapTimeline) {
        roadmapTimeline.innerHTML = '';
        chapters.forEach((ch, idx) => {
            const step = document.createElement('div');
            const isActive = state.currentChapter === ch.id;
            const isCompleted = state.completedChapters.includes(ch.id);
            
            step.className = `roadmap-step ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`;
            step.onclick = () => {
                loadChapter(ch.id);
                showPanel('chapter');
            };
            
            step.innerHTML = `
                <div class="roadmap-step-info">
                    <h4>${ch.title}</h4>
                    <span>${ch.badge}</span>
                </div>
            `;
            roadmapTimeline.appendChild(step);
        });
    }
}

// Global Progress Tracker
function updateGlobalProgress() {
    const total = chapters.length;
    const completed = state.completedChapters.length;
    const pct = Math.round((completed / total) * 100);
    
    const progressFill = document.getElementById('progress-fill');
    const progressText = document.getElementById('progress-text');
    const statCompleted = document.getElementById('stat-completed');
    
    if (progressFill) progressFill.style.width = `${pct}%`;
    if (progressText) progressText.innerText = `${pct}%`;
    if (statCompleted) statCompleted.innerText = `${completed}/${total}`;
}

// Panel Switcher
function showPanel(panelId) {
    // Stop any active simulations
    stopSimulation();
    
    document.querySelectorAll('.page-panel').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(item => {
        if(item.getAttribute('data-target') === panelId) {
            item.classList.add('active');
        } else if(!item.parentNode.classList.contains('nav-menu') || item.id !== 'chapters-list') {
            // Only remove active from non-chapter menu items
            if(item.getAttribute('data-target')) item.classList.remove('active');
        }
    });
    
    const targetPanel = document.getElementById(panelId);
    if (targetPanel) targetPanel.classList.add('active');
    
    // Refresh Sidebar highlights
    if (panelId === 'chapter') {
        renderSidebar();
    } else {
        // remove active highlighting from sidebar chapters
        document.querySelectorAll('#chapters-list .nav-item').forEach(item => item.classList.remove('active'));
    }
}

// Load Chapter Data
function loadChapter(chapterId) {
    state.currentChapter = chapterId;
    const chapter = chapters[chapterId];
    
    // Set titles
    document.getElementById('ch-badge').innerText = chapter.badge;
    document.getElementById('ch-title').innerText = chapter.title;
    document.getElementById('ch-intro').innerText = chapter.intro;
    document.getElementById('ch-content').innerHTML = chapter.content;
    
    // Load code to simulator editor
    const textarea = document.getElementById('c-editor');
    textarea.value = chapter.code;
    updateLineNumbers();
    
    // Reset simulated terminal and memory visualizer
    document.getElementById('term-body').innerHTML = 'اضغط على زر (تشغيل المحاكاة) لرؤية التنفيذ خطوة بخطوة...';
    renderMemory([]);
    
    // Disable/Enable Chapter Buttons
    const prevBtn = document.getElementById('btn-prev-chapter');
    const nextBtn = document.getElementById('btn-next-chapter');
    
    if (chapterId === 0) {
        prevBtn.classList.add('btn-disabled');
        prevBtn.onclick = null;
    } else {
        prevBtn.classList.remove('btn-disabled');
        prevBtn.onclick = () => loadChapter(chapterId - 1);
    }
    
    if (chapterId === chapters.length - 1) {
        nextBtn.classList.add('btn-disabled');
        nextBtn.onclick = null;
    } else {
        nextBtn.classList.remove('btn-disabled');
        nextBtn.onclick = () => loadChapter(chapterId + 1);
    }
    
    // Initialize Quiz for this chapter
    initQuiz();
    
    showPanel('chapter');
}

// Update Line Numbers in Editor
function updateLineNumbers() {
    const textarea = document.getElementById('c-editor');
    const lines = textarea.value.split('\n').length;
    const lineNumContainer = document.getElementById('editor-line-numbers');
    lineNumContainer.innerHTML = '';
    for (let i = 1; i <= lines; i++) {
        lineNumContainer.innerHTML += i + '<br>';
    }
}

// Memory Grid Renderer
function renderMemory(memoryList) {
    const grid = document.getElementById('mem-grid');
    if (!grid) return;
    
    if (memoryList.length === 0) {
        grid.innerHTML = '<div class="memory-empty">الذاكرة فارغة حالياً. ابدأ المحاكاة لرؤية حجز المتغيرات.</div>';
        return;
    }
    
    grid.innerHTML = '';
    memoryList.forEach(slot => {
        const slotDiv = document.createElement('div');
        const isPointer = slot.type.includes('*');
        slotDiv.className = `memory-slot active ${isPointer ? 'pointer-link' : ''}`;
        
        slotDiv.innerHTML = `
            <span class="slot-address">${slot.address}</span>
            <span class="slot-name">${slot.name}</span>
            <span class="slot-type">${slot.type}</span>
            <span class="slot-value ${isPointer ? 'pointer-val' : ''}">${slot.value}</span>
        `;
        grid.appendChild(slotDiv);
    });
}

// Simulation Execution
function startSimulation() {
    if (state.simulationActive) return;
    
    const chapter = chapters[state.currentChapter];
    state.simulationActive = true;
    state.simStepIndex = 0;
    
    const term = document.getElementById('term-body');
    term.innerHTML = '--- بدء تشغيل المترجم والمحاكي ---\n';
    
    // Highlight first line
    highlightLine(chapter.simSteps[0].line);
    executeSimStep();
}

function executeSimStep() {
    if (!state.simulationActive) return;
    
    const chapter = chapters[state.currentChapter];
    const steps = chapter.simSteps;
    
    if (state.simStepIndex >= steps.length) {
        stopSimulation();
        return;
    }
    
    const step = steps[state.simStepIndex];
    const term = document.getElementById('term-body');
    
    // Highlight current executing line
    highlightLine(step.line);
    
    // Update terminal output
    if (step.output) {
        term.innerHTML += step.output;
        term.scrollTop = term.scrollHeight;
    }
    
    // Update Memory Visualizer
    renderMemory(step.memory);
    
    // Show instruction explanation in Arabic inside the terminal header or as an overlay
    document.getElementById('sim-step-desc').innerText = `السطر ${step.line}: ${step.desc}`;
    
    state.simStepIndex++;
    
    // Schedule next step in 2.2 seconds
    state.simInterval = setTimeout(executeSimStep, 2200);
}

function stopSimulation() {
    state.simulationActive = false;
    if (state.simInterval) {
        clearTimeout(state.simInterval);
        state.simInterval = null;
    }
    
    // Remove highlighted lines
    const lineNumContainer = document.getElementById('editor-line-numbers');
    // Clear custom line highlight (simplified style adjustment)
    document.getElementById('sim-step-desc').innerText = "المحاكاة جاهزة للبدء";
}

function highlightLine(lineNum) {
    // Visual line highlight helper in simulated IDE
    const lines = document.getElementById('editor-line-numbers');
    const arr = lines.innerHTML.split('<br>');
    const newArr = arr.map((item, idx) => {
        const clean = item.replace(/<[^>]*>?/gm, ''); // remove tags
        if (parseInt(clean) === lineNum) {
            return `<span style="color: var(--accent-cyan); font-weight: bold; background: rgba(0, 242, 254, 0.15); padding: 0 4px; border-radius: 4px;">&gt; ${clean}</span>`;
        }
        return clean;
    });
    // Join omitting the last element if it is trailing empty
    if(newArr[newArr.length - 1] === "") newArr.pop();
    lines.innerHTML = newArr.join('<br>') + '<br>';
}

// Interactive Quiz Logic
function initQuiz() {
    state.currentQuizIndex = 0;
    state.quizScore = 0;
    state.selectedOption = null;
    state.isQuizSubmitted = false;
    
    // Hide score panel, show question panel
    document.getElementById('quiz-question-panel').style.display = 'block';
    document.getElementById('quiz-score-panel').style.display = 'none';
    
    renderQuizQuestion();
}

function renderQuizQuestion() {
    const chapter = chapters[state.currentChapter];
    const quiz = chapter.quiz;
    
    if (state.currentQuizIndex >= quiz.length) {
        showQuizScore();
        return;
    }
    
    const q = quiz[state.currentQuizIndex];
    
    // Progress
    document.getElementById('quiz-progress-txt').innerText = `السؤال ${state.currentQuizIndex + 1} من ${quiz.length}`;
    const pct = ((state.currentQuizIndex) / quiz.length) * 100;
    document.getElementById('quiz-progress-bar-fill').style.width = `${pct}%`;
    
    // Question Text
    document.getElementById('quiz-q-text').innerText = q.question;
    
    // Options
    const optContainer = document.getElementById('quiz-options-container');
    optContainer.innerHTML = '';
    
    const letters = ['أ', 'ب', 'ج', 'د'];
    q.options.forEach((opt, idx) => {
        const div = document.createElement('div');
        div.className = 'quiz-option';
        div.onclick = () => selectQuizOption(idx);
        div.id = `opt-${idx}`;
        
        div.innerHTML = `
            <div class="quiz-option-letter">${letters[idx]}</div>
            <span>${opt}</span>
        `;
        optContainer.appendChild(div);
    });
    
    // Reset action button
    const actionBtn = document.getElementById('quiz-action-btn');
    actionBtn.innerText = 'تحقق من الإجابة';
    actionBtn.className = 'btn btn-primary btn-disabled';
    actionBtn.onclick = null;
    
    // Hide explanation
    document.getElementById('quiz-exp').style.display = 'none';
    state.selectedOption = null;
    state.isQuizSubmitted = false;
}

function selectQuizOption(idx) {
    if (state.isQuizSubmitted) return;
    
    state.selectedOption = idx;
    
    // Highlight selection
    document.querySelectorAll('.quiz-option').forEach(opt => opt.classList.remove('selected'));
    const chosen = document.getElementById(`opt-${idx}`);
    if (chosen) chosen.classList.add('selected');
    
    // Enable submit button
    const actionBtn = document.getElementById('quiz-action-btn');
    actionBtn.className = 'btn btn-primary';
    actionBtn.onclick = submitQuizAnswer;
}

function submitQuizAnswer() {
    if (state.isQuizSubmitted || state.selectedOption === null) return;
    
    state.isQuizSubmitted = true;
    
    const chapter = chapters[state.currentChapter];
    const q = chapter.quiz[state.currentQuizIndex];
    const isCorrect = state.selectedOption === q.correct;
    
    // Visual feedback
    const chosen = document.getElementById(`opt-${state.selectedOption}`);
    const correctOpt = document.getElementById(`opt-${q.correct}`);
    
    if (isCorrect) {
        state.quizScore++;
        chosen.classList.add('correct');
    } else {
        chosen.classList.add('incorrect');
        correctOpt.classList.add('correct'); // reveal correct
    }
    
    // Show Explanation
    const expBox = document.getElementById('quiz-exp');
    expBox.innerHTML = `<strong>${isCorrect ? 'إجابة صحيحة! 🎉' : 'إجابة خاطئة ❌'}</strong><br>${q.explanation}`;
    expBox.style.display = 'block';
    
    // Update button action to 'Next' or 'Finish'
    const actionBtn = document.getElementById('quiz-action-btn');
    const isLast = state.currentQuizIndex === chapter.quiz.length - 1;
    
    if (isLast) {
        actionBtn.innerText = 'عرض النتيجة النهائية';
    } else {
        actionBtn.innerText = 'السؤال التالي';
    }
    
    actionBtn.onclick = () => {
        state.currentQuizIndex++;
        renderQuizQuestion();
    };
}

function showQuizScore() {
    const chapter = chapters[state.currentChapter];
    const quiz = chapter.quiz;
    const scorePct = Math.round((state.quizScore / quiz.length) * 100);
    
    document.getElementById('quiz-question-panel').style.display = 'none';
    document.getElementById('quiz-score-panel').style.display = 'block';
    
    document.getElementById('quiz-pct').innerText = `${scorePct}%`;
    document.getElementById('quiz-score-details').innerText = `لقد أجبت بشكل صحيح على ${state.quizScore} من أصل ${quiz.length} أسئلة.`;
    
    const emoji = document.getElementById('quiz-emoji');
    const title = document.getElementById('quiz-score-title');
    
    if (scorePct >= 80) {
        emoji.innerText = '🏆';
        title.innerText = 'ممتاز! عمل رائع';
        // Add to completed chapters
        if (!state.completedChapters.includes(chapter.id)) {
            state.completedChapters.push(chapter.id);
            localStorage.setItem('c_completed_chapters', JSON.stringify(state.completedChapters));
            updateGlobalProgress();
            renderSidebar();
        }
    } else if (scorePct >= 50) {
        emoji.innerText = '👍';
        title.innerText = 'جيد جداً! قاربت على الإتقان';
    } else {
        emoji.innerText = '📚';
        title.innerText = 'حاول مرة أخرى! التعلم يحتاج للصبر';
    }
}

// Copy Code Block Utility
function copyCode(id) {
    const text = document.getElementById(id).innerText;
    navigator.clipboard.writeText(text).then(() => {
        const btn = document.querySelector(`[onclick="copyCode('${id}')"]`);
        const oldTxt = btn.innerText;
        btn.innerText = 'تم النسخ!';
        setTimeout(() => { btn.innerText = oldTxt; }, 1500);
    });
}

// Guide Tab Switcher
function switchGuideTab(tabId) {
    document.querySelectorAll('.guide-tab-btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById(`tab-btn-${tabId}`).classList.add('active');
    
    document.querySelectorAll('.guide-step-list').forEach(list => list.style.display = 'none');
    document.getElementById(`guide-list-${tabId}`).style.display = 'flex';
}

// Toggle Sidebar View
function toggleSidebar() {
    const body = document.body;
    const isCollapsed = body.classList.toggle('sidebar-collapsed');
    const toggleText = document.getElementById('sidebar-toggle-text');
    
    if (toggleText) {
        toggleText.innerText = isCollapsed ? 'إظهار القائمة' : 'إخفاء القائمة';
    }
}

// Toggle Simulator View
function toggleSimulator() {
    const layout = document.getElementById('ch-body-layout');
    const toggleText = document.getElementById('toggle-sim-text');
    
    if (layout) {
        const isHidden = layout.classList.toggle('simulator-hidden');
        if (toggleText) {
            toggleText.innerText = isHidden ? 'إظهار المحاكي (شاشة كاملة)' : 'إخفاء المحاكي (قراءة فقط)';
        }
    }
}
