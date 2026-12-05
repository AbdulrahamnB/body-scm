// =====================================================================
// ALL THE WORDS ON THE PAGE LIVE HERE, in English (en) and Arabic (ar).
// You can edit any text freely. No code knowledge needed.
// Just keep the quotes " " and the commas at the end of lines.
// If you change English text, change the Arabic one too (and the other way).
// =====================================================================

export const TEXT = {

  // ===================================================================
  // ENGLISH
  // ===================================================================
  en: {
    ui: {
      lang: "العربية",            // the language button shows the OTHER language
      loading: "Loading body…",
      loadError: "Could not load the 3D models. Check your internet connection and refresh the page.",
      watch: "Or watch one scenario",
      homeLabel: "The body as a supply chain",
      homeTitle: "Hover over an orange spot",
      homeText: "Every orange spot is a body part doing a supply chain job. Point at one to see what it does, click to zoom in. New here? Start the guided tour.",
      inBody: "In the body",
      inScm: "Supply chain role",
      problem: "Problem",
      scenario: "Scenario",
      start: "Start scenario",
      back: "Back to full body",
      showSkel: "Show skeleton",
      hideSkel: "Hide skeleton",
      scm: "Supply chain",
      body: "Body",
      kpiTitle: "Live supply chain numbers"
    },

    // Names of the live numbers (KPIs) shown in the bar above the play controls during a scenario
    kpis: {
      needed: "Demand (cells)",
      orders: "Orders sent",
      shipped: "Units shipped",
      fill: "Fill rate",
      excess: "Excess units",
      lead: "Lead time",
      transit: "Stuck in transit",
      stock: "Liver stock",
      brainFill: "Brain supply",
      hours: "Hours since meal",
      capacity: "Warehouse used",
      overflow: "Overflow to fat",
      holding: "Holding cost",
      flow: "Deliveries / sec",
      served: "Body parts supplied",
      network: "Network",
      target: "Target temp",
      actual: "Body temp",
      planErr: "Planning error",
      energy: "Energy used"
    },
    units: { s: "s", h: "h", pts: "pts", online: "Online", down: "DOWN" },

    // Each body part: BODY on top, then SUPPLY CHAIN job + connected problem.
    // "scenario" = which scenario opens when you click this part's spot.
    parts: {
      wound: {
        name: "Wound",
        body: "Damaged skin releases chemical signals (cytokines) that call white blood cells to the spot.",
        role: "Customer demand",
        roleText: "The signal is the purchase order: \"send white cells here\".",
        problem: "Bullwhip effect",
        problemText: "If the signal gets amplified on the way, the body overreacts: swelling, or in extreme cases a cytokine storm. Like a factory overproducing for a small order.",
        scenario: "bullwhip"
      },
      marrow: {
        name: "Bone marrow",
        body: "Soft tissue inside bones like the hip bone, breastbone and spine. In adults, this is where most blood is made: hundreds of billions of blood cells every day.",
        role: "Factory",
        roleText: "Produces the product (blood cells) and raises production when orders arrive.",
        problem: "Stockout",
        problemText: "Weak marrow (e.g. during chemotherapy) can't meet demand. Orders come in, nothing ships, and infections win.",
        scenario: "stockout"
      },
      heart: {
        name: "Heart",
        body: "A muscle that pumps blood to the whole body, about 100,000 beats a day.",
        role: "Distribution hub",
        roleText: "Every delivery passes through it before going out to the network.",
        problem: "Single point of failure",
        problemText: "If the hub stops (a heart attack), the whole network stops. Same as one central warehouse going down.",
        scenario: "hubfail"
      },
      vessels: {
        name: "Blood vessels",
        body: "Tubes that carry blood everywhere. Laid end to end, an adult's would stretch about 100,000 km.",
        role: "Transport network",
        roleText: "The roads. Red cells carry oxygen; white cells use the same roads to reach problems.",
        problem: "Route disruption",
        problemText: "A clot blocks the road and everything downstream stops (a stroke). Like the ship that blocked the Suez Canal in 2021.",
        scenario: "clot"
      },
      brain: {
        name: "Brain (hypothalamus)",
        body: "A small part of the brain that sets the body's targets: temperature, hunger, thirst, hormone levels.",
        role: "Supply planner",
        roleText: "Sets the targets the rest of the system works toward, like a planner setting stock levels.",
        problem: "Planning error",
        problemText: "If it sets the wrong target (e.g. a dangerously high fever), the whole body works hard toward the wrong goal. Like a bad forecast.",
        scenario: "fever"
      },
      liver: {
        name: "Liver",
        body: "Stores sugar (as glycogen) after meals and releases it between meals, so blood sugar stays steady.",
        role: "Warehouse (safety stock)",
        roleText: "Holds stock close to where it's needed and releases it when supply drops.",
        problem: "Running out of buffer",
        problemText: "The liver only holds about a day's worth. During long fasting or hard exercise it runs low, like a warehouse with no safety stock left.",
        scenario: "safety"
      },
      fat: {
        name: "Body fat",
        body: "Stores extra energy long-term. Some is healthy; too much strains the heart and joints.",
        role: "Excess inventory",
        roleText: "Long-term storage for stock the body doesn't need right now.",
        problem: "Holding cost",
        problemText: "Extra stock isn't free. The body carries it everywhere, raising the risk of heart disease and diabetes. Like overstock that ties up cash and warehouse space.",
        scenario: "excess"
      }
    },

    // The scenarios. "focus" = which body part's info shows while it plays.
    scenarios: {
      normal: {
        title: "Normal response",
        scm: "Demand comes in, the factory makes the right amount, it arrives on time.",
        body: "A small cut gets just enough white cells and heals.",
        focus: "wound",
        steps: {
          order: "1. The wound sends an order (yellow) to the factory (bone marrow).",
          ship:  "2. The factory ships just enough white cells (purple) along the roads.",
          done:  "Healed. Right amount, right place, right time."
        }
      },
      bullwhip: {
        title: "Bullwhip effect",
        scm: "A small change in demand grows bigger at every step, so the factory overproduces.",
        body: "The immune system overreacts to a small wound, and the swelling hurts healthy tissue.",
        focus: "wound",
        steps: {
          order:   "1. A small wound sends a small order.",
          amplify: "2. Each step amplifies the alarm. More and more orders pile up.",
          ship:    "3. The factory panics and overproduces.",
          done:    "Too much supply. The swelling (red) hurts healthy tissue. That's the body's bullwhip effect."
        }
      },
      stockout: {
        title: "Stockout",
        scm: "The customer orders, but there's no stock to send.",
        body: "Weak bone marrow can't make enough white cells, so the wound stays open.",
        focus: "marrow",
        steps: {
          order: "1. The wound sends an order, but the factory is weak (grey).",
          ship:  "2. The factory can only ship 2 cells.",
          done:  "Stockout. Demand came, supply didn't. The wound stays open."
        }
      },
      clot: {
        title: "Route disruption",
        scm: "The goods exist, but the road is blocked, so nothing arrives.",
        body: "A clot blocks a blood vessel. White cells pile up behind it and never reach the wound.",
        focus: "vessels",
        steps: {
          order: "1. The wound sends an order to the factory.",
          clot:  "2. A clot (dark ball) forms and blocks the road.",
          ship:  "3. The factory ships white cells, but they get stuck behind the clot.",
          done:  "Route disruption. Supply exists, the road doesn't. Like the ship that blocked the Suez Canal in 2021."
        }
      },
      hubfail: {
        title: "Single point of failure",
        scm: "Everything goes through one central warehouse. When it stops, the whole network stops.",
        body: "Every drop of blood passes through the heart. If it stops, nothing moves anywhere.",
        focus: "heart",
        steps: {
          flow: "1. The heart (hub) pumps blood to every part of the body.",
          fail: "2. The hub stops (heart attack).",
          done: "Single point of failure. One hub down = the whole network stops. That's why companies use more than one warehouse."
        }
      },
      fever: {
        title: "Planning error",
        scm: "The plan is wrong, so everyone works hard toward the wrong target.",
        body: "During an infection the brain can set the body's temperature target too high: a dangerous fever.",
        focus: "brain",
        steps: {
          target: "1. The brain (planner) sets the body's target temperature: 37°C.",
          error:  "2. An infection confuses the planner. It raises the target to 41°C.",
          work:   "3. The whole body works toward the wrong target: burning energy, shivering, heating up.",
          done:   "Planning error. Everyone executed perfectly, toward the wrong goal. Like a bad forecast."
        }
      },
      safety: {
        title: "Safety stock",
        scm: "A warehouse keeps extra stock so customers still get served when supply pauses.",
        body: "The liver stores sugar after a meal and feeds the brain hours later, when you haven't eaten.",
        focus: "liver",
        steps: {
          eat:     "1. You eat a meal. Sugar (green) enters the blood from the gut.",
          store:   "2. The liver stores the extra as glycogen. That's the safety stock.",
          wait:    "3. Hours later, no food. But the brain still needs sugar, non-stop.",
          release: "4. The liver releases its stock to the brain.",
          done:    "No stockout. Safety stock kept the brain supplied between meals."
        }
      },
      excess: {
        title: "Excess inventory",
        scm: "Ordering more than you sell fills the warehouse, then overflow storage, and it all costs money to hold.",
        body: "Eating more than the body needs fills the liver, and the rest is stored as fat.",
        focus: "fat",
        steps: {
          eat:      "1. You eat more than the body needs, meal after meal.",
          full:     "2. The liver (warehouse) fills up.",
          overflow: "3. The overflow goes to long-term storage: body fat.",
          done:     "Excess inventory. The body has to carry this stock everywhere: a holding cost, like overstock."
        }
      }
    }
  },

  // ===================================================================
  // ARABIC (العربية)
  // ===================================================================
  ar: {
    ui: {
      lang: "English",
      loading: "جاري تحميل الجسم…",
      loadError: "ما قدرنا نحمّل نماذج الجسم. تأكد من الإنترنت وحدّث الصفحة.",
      watch: "أو شوف سيناريو واحد",
      homeLabel: "الجسم كأنه سلسلة إمداد",
      homeTitle: "حط الماوس على نقطة برتقالية",
      homeText: "كل نقطة برتقالية جزء من الجسم يسوي شغلة في سلسلة الإمداد. حط الماوس عليها تشوف وش تسوي، واضغط عشان تقرّب. أول مرة؟ ابدأ الجولة كاملة.",
      inBody: "في الجسم",
      inScm: "دوره في سلسلة الإمداد",
      problem: "المشكلة",
      scenario: "سيناريو",
      start: "شغّل السيناريو",
      back: "رجوع للجسم كامل",
      showSkel: "ورّني الهيكل العظمي",
      hideSkel: "خبّي الهيكل العظمي",
      scm: "سلسلة الإمداد",
      body: "الجسم",
      kpiTitle: "أرقام سلسلة الإمداد مباشرة"
    },

    kpis: {
      needed: "الطلب (خلايا)",
      orders: "الطلبات المرسلة",
      shipped: "الوحدات المشحونة",
      fill: "نسبة تلبية الطلب",
      excess: "الزيادة",
      lead: "مدة التوريد",
      transit: "عالقة بالطريق",
      stock: "مخزون الكبد",
      brainFill: "إمداد الدماغ",
      hours: "ساعات من آخر وجبة",
      capacity: "المستخدم من المستودع",
      overflow: "الزيادة للدهون",
      holding: "تكلفة التخزين",
      flow: "توصيلات / ثانية",
      served: "أعضاء وصلها الإمداد",
      network: "الشبكة",
      target: "الحرارة المطلوبة",
      actual: "حرارة الجسم",
      planErr: "خطأ التخطيط",
      energy: "الطاقة المصروفة"
    },
    units: { s: "ث", h: "س", pts: "نقطة", online: "شغّالة", down: "واقفة" },

    parts: {
      wound: {
        name: "الجرح",
        body: "الجلد المصاب يطلّع إشارات كيميائية (السيتوكينات) تنادي خلايا الدم البيضاء للمكان.",
        role: "طلب العميل",
        roleText: "الإشارة هي أمر الشراء: \"أرسلوا خلايا بيضاء هنا\".",
        problem: "تأثير السوط",
        problemText: "لو الإشارة تضخّمت بالطريق، الجسم يبالغ في ردة فعله: تورّم، وفي الحالات الشديدة \"عاصفة سيتوكينات\". زي مصنع ينتج كميات ضخمة عشان طلب صغير.",
        scenario: "bullwhip"
      },
      marrow: {
        name: "نخاع العظم",
        body: "نسيج طري داخل عظام زي عظم الحوض والقص والعمود الفقري. عند الكبار هنا ينصنع أغلب الدم: يصنع مئات المليارات من خلايا الدم كل يوم.",
        role: "المصنع",
        roleText: "ينتج المنتج (خلايا الدم) ويزيد الإنتاج لما توصله الطلبات.",
        problem: "نفاد المخزون",
        problemText: "لما يكون النخاع ضعيف (مثلاً وقت العلاج الكيماوي) ما يقدر يلبّي الطلب. الطلبات توصل وما ينشحن شي، والعدوى تغلب.",
        scenario: "stockout"
      },
      heart: {
        name: "القلب",
        body: "عضلة تضخ الدم لكل الجسم، تقريباً 100,000 نبضة باليوم.",
        role: "مركز التوزيع",
        roleText: "كل شحنة لازم تمر فيه قبل ما تطلع للشبكة.",
        problem: "نقطة فشل وحيدة",
        problemText: "لو وقف المركز (جلطة قلبية) وقفت الشبكة كلها. نفس لو تعطّل المستودع المركزي الوحيد.",
        scenario: "hubfail"
      },
      vessels: {
        name: "الأوعية الدموية",
        body: "أنابيب توصّل الدم لكل مكان. لو صفّينا أوعية شخص بالغ ورا بعض، بتوصل تقريباً 100,000 كم.",
        role: "شبكة النقل",
        roleText: "هي الطرق. الكريات الحمراء تشيل الأكسجين، والبيضاء تمشي على نفس الطرق عشان توصل للمشاكل.",
        problem: "انقطاع الطريق",
        problemText: "جلطة تسد الطريق، وكل اللي بعدها يوقف (جلطة دماغية). زي السفينة اللي سدّت قناة السويس في 2021.",
        scenario: "clot"
      },
      brain: {
        name: "الدماغ (تحت المهاد)",
        body: "جزء صغير من الدماغ يحدد أهداف الجسم: الحرارة، الجوع، العطش، ومستوى الهرمونات.",
        role: "مخطط الإمداد",
        roleText: "يحدد الأهداف اللي يشتغل عليها باقي النظام، زي المخطط اللي يحدد مستويات المخزون.",
        problem: "خطأ في التخطيط",
        problemText: "لو حط هدف غلط (مثلاً حرارة عالية وخطيرة)، الجسم كله يتعب ويشتغل على الهدف الغلط. زي توقّع طلب غلط.",
        scenario: "fever"
      },
      liver: {
        name: "الكبد",
        body: "يخزّن السكر (على شكل جلايكوجين) بعد الأكل ويطلّعه بين الوجبات، عشان يبقى سكر الدم ثابت.",
        role: "المستودع (مخزون الأمان)",
        roleText: "يحتفظ بالمخزون قريب من مكان الحاجة ويطلّعه لما يقل الإمداد.",
        problem: "خلص المخزون الاحتياطي",
        problemText: "الكبد يخزّن اللي يكفي يوم تقريباً. مع الصيام الطويل أو التمرين القوي ينزل، زي مستودع ما بقى فيه مخزون أمان.",
        scenario: "safety"
      },
      fat: {
        name: "دهون الجسم",
        body: "تخزّن الطاقة الزايدة لفترة طويلة. شوي منها صحي، والكثير يتعب القلب والمفاصل.",
        role: "المخزون الزايد",
        roleText: "تخزين طويل المدى لمخزون الجسم ما يحتاجه الحين.",
        problem: "تكلفة التخزين",
        problemText: "المخزون الزايد مو ببلاش. الجسم يشيله معه وين ما راح، ويرفع خطر أمراض القلب والسكري. زي البضاعة الزايدة اللي تحبس الفلوس ومساحة المستودع.",
        scenario: "excess"
      }
    },

    scenarios: {
      normal: {
        title: "الاستجابة الطبيعية",
        scm: "يجي الطلب، المصنع ينتج الكمية الصح، وتوصل في وقتها.",
        body: "جرح صغير ياخذ كفايته من الخلايا البيضاء ويطيب.",
        focus: "wound",
        steps: {
          order: "1. الجرح يرسل طلب (أصفر) للمصنع (نخاع العظم).",
          ship:  "2. المصنع يشحن الخلايا البيضاء اللي تكفي بس (بنفسجي) على الطرق.",
          done:  "طاب الجرح. الكمية الصح، بالمكان الصح، بالوقت الصح."
        }
      },
      bullwhip: {
        title: "تأثير السوط",
        scm: "تغيّر صغير في الطلب يكبر مع كل مرحلة، والمصنع ينتج زيادة.",
        body: "جهاز المناعة يبالغ في ردّه على جرح صغير، والتورّم يأذي الأنسجة السليمة.",
        focus: "wound",
        steps: {
          order:   "1. جرح صغير يرسل طلب صغير.",
          amplify: "2. كل مرحلة تكبّر الإنذار، والطلبات تتكدّس أكثر وأكثر.",
          ship:    "3. المصنع ينفجع وينتج زيادة.",
          done:    "إمداد زايد. التورّم (الأحمر) يأذي الأنسجة السليمة. هذا تأثير السوط في الجسم."
        }
      },
      stockout: {
        title: "نفاد المخزون",
        scm: "العميل يطلب، بس ما فيه مخزون نشحنه.",
        body: "نخاع العظم الضعيف ما يصنع خلايا بيضاء كفاية، والجرح يظل مفتوح.",
        focus: "marrow",
        steps: {
          order: "1. الجرح يرسل طلب، بس المصنع ضعيف (رمادي).",
          ship:  "2. المصنع ما يقدر يشحن إلا خليتين.",
          done:  "نفاد مخزون. الطلب جا والإمداد ما جا. الجرح يظل مفتوح."
        }
      },
      clot: {
        title: "انقطاع الطريق",
        scm: "البضاعة موجودة، بس الطريق مسدود، فما يوصل شي.",
        body: "جلطة تسد وعاء دموي. الخلايا البيضاء تتكدّس وراها وما توصل للجرح أبداً.",
        focus: "vessels",
        steps: {
          order: "1. الجرح يرسل طلب للمصنع.",
          clot:  "2. تتكوّن جلطة (الكرة الغامقة) وتسد الطريق.",
          ship:  "3. المصنع يشحن خلايا بيضاء، بس تعلق ورا الجلطة.",
          done:  "انقطاع طريق. الإمداد موجود، بس الطريق لا. زي السفينة اللي سدّت قناة السويس في 2021."
        }
      },
      hubfail: {
        title: "نقطة فشل وحيدة",
        scm: "كل شي يمر من مستودع مركزي واحد. لو وقف، وقفت الشبكة كلها.",
        body: "كل قطرة دم تمر من القلب. لو وقف، ما يتحرك شي بأي مكان.",
        focus: "heart",
        steps: {
          flow: "1. القلب (المركز) يضخ الدم لكل أجزاء الجسم.",
          fail: "2. المركز يوقف (جلطة قلبية).",
          done: "نقطة فشل وحيدة. مركز واحد يطيح = الشبكة كلها توقف. عشان كذا الشركات تستخدم أكثر من مستودع."
        }
      },
      fever: {
        title: "خطأ في التخطيط",
        scm: "الخطة غلط، فالكل يشتغل بقوة على الهدف الغلط.",
        body: "وقت العدوى ممكن الدماغ يرفع هدف حرارة الجسم زيادة عن اللزوم: حمّى خطيرة.",
        focus: "brain",
        steps: {
          target: "1. الدماغ (المخطط) يحدد حرارة الجسم المطلوبة: 37°م.",
          error:  "2. العدوى تلخبط المخطط، فيرفع الهدف لـ 41°م.",
          work:   "3. الجسم كله يشتغل على الهدف الغلط: يحرق طاقة، يرجف، وحرارته ترتفع.",
          done:   "خطأ في التخطيط. الكل نفّذ صح، بس على الهدف الغلط. زي توقّع طلب غلط."
        }
      },
      safety: {
        title: "مخزون الأمان",
        scm: "المستودع يحتفظ بمخزون زيادة عشان العملاء ينخدمون حتى لو وقف الإمداد.",
        body: "الكبد يخزّن السكر بعد الأكل ويغذّي فيه الدماغ بعد ساعات، لما تكون ما أكلت.",
        focus: "liver",
        steps: {
          eat:     "1. تاكل وجبة. السكر (الأخضر) يدخل الدم من الأمعاء.",
          store:   "2. الكبد يخزّن الزيادة على شكل جلايكوجين. هذا مخزون الأمان.",
          wait:    "3. بعد ساعات بدون أكل، بس الدماغ لسا يحتاج سكر طول الوقت.",
          release: "4. الكبد يطلّع مخزونه للدماغ.",
          done:    "ما خلص المخزون. مخزون الأمان خلّى الدماغ ياخذ كفايته بين الوجبات."
        }
      },
      excess: {
        title: "المخزون الزايد",
        scm: "لما تطلب أكثر من اللي تبيعه، يمتلي المستودع ثم التخزين الإضافي، وكله يكلّفك فلوس.",
        body: "لما تاكل أكثر من حاجة جسمك، يمتلي الكبد والباقي يتخزّن دهون.",
        focus: "fat",
        steps: {
          eat:      "1. تاكل أكثر من حاجة جسمك، وجبة ورا وجبة.",
          full:     "2. الكبد (المستودع) يمتلي.",
          overflow: "3. الزيادة تروح للتخزين الطويل: دهون الجسم.",
          done:     "مخزون زايد. الجسم لازم يشيل هالمخزون معه وين ما راح: تكلفة تخزين، زي البضاعة الزايدة."
        }
      }
    }
  }
};

// =====================================================================
// SCM LAYER: lessons, "fix it" choices, real company cases, 3D labels.
// Same rules as above: edit the words, keep the quotes and commas.
// grade: "great" = best fix (green), "good" = works but not the best (orange), "bad" = wrong (dark red).
// =====================================================================
const SCM = {
  en: {
    ui: {
      pause: "Pause", play: "Play", replay: "Replay", speed: "Speed",
      tour: "Start the guided tour", tourStop: "Stop the tour",
      lesson: "SCM lesson", healthy: "Healthy chain", thisRun: "Problem", withFix: "Your fix", whatIfCol: "What if ×{n}",
      tryFix: "You're the supply chain manager. Pick a fix:", testing: "Testing:",
      verdictGreat: "Great decision.", verdictGood: "Good, but not the best.", verdictBad: "Bad decision.",
      whatIf: "What if…", amp: "Order amplification", ampHint: "How much each step inflates the order. Let go of the slider to replay.",
      caseQ: "Did this happen to a real company?", readMore: "Read the story",
      noGpu: "Running slowly? Your browser isn't using your graphics card. Turn on \"Use graphics acceleration when available\" in your browser settings, then restart the browser.",
      receiptTitle: "What's happening", receiptTotal: "Final numbers",
      madeBy: "Made by Abdulrahman Albelale © 2026", credits: "Credits", notMedical: "For learning only, not medical advice.",
      tags: { factory: "Factory", customer: "Customer", road: "Transport route", hub: "Central hub",
              store: "Store", heat: "Body heat", planner: "Planner", team: "Operations", supplier: "Supplier",
              warehouse: "Warehouse", overflow: "Overflow storage" }
    },
    scenarios: {
      normal: {
        lesson: "This is the target state: demand signal → right quantity → on-time delivery. Every other scenario breaks one link of this chain."
      },
      bullwhip: {
        lesson: "Small demand changes get amplified as they travel up the chain. The cure isn't more capacity, it's better information: share real demand with every step.",
        fixes: {
          share:   { grade: "great", label: "Share real demand data with the factory", body: "(Body: calming signals stop the alarm, so the marrow sees the real need)", result: "The factory sees the true demand (8 cells), ships 8, no swelling. Information beats inventory." },
          small:   { grade: "good", label: "Order in smaller, more frequent batches", body: "(Body: a milder alarm)", result: "Less whip: only a little extra. Better, but sharing real demand fixes the cause." },
          more:    { grade: "bad", label: "Order extra \"just in case\"", body: "(Body: even more alarm signals)", result: "Panic ordering makes the whip crack harder: even more excess." },
          storage: { grade: "bad", label: "Build a bigger warehouse", body: "(Body: more room for swelling)", result: "Storage doesn't fix a bad signal. The factory still overproduces." }
        },
        case: { company: "Procter & Gamble (Pampers), 1990s", text: "Babies use diapers at a steady rate, but P&G saw orders for Pampers swing wildly further up the chain. That's where the name \"bullwhip effect\" comes from.", url: "https://sloanreview.mit.edu/article/the-bullwhip-effect-in-supply-chains/" }
      },
      stockout: {
        lesson: "A stockout means the customer arrives and the shelf is empty. Protect against it with stock close to the customer, or a faster supplier.",
        fixes: {
          reserve: { grade: "great", label: "Keep safety stock close to the customer", body: "(Body: a reserve of white cells waits along the blood vessel walls)", result: "Stock near the customer ships right away. Fast and full." },
          boost:   { grade: "good", label: "Speed up the supplier", body: "(Body: a medicine called G-CSF pushes the marrow to make more white cells)", result: "It works, but slower: speeding up a supplier has its own lead time." },
          wait:    { grade: "bad", label: "Wait and hope it passes", body: "(Body: do nothing)", result: "Hope isn't a strategy. Still a stockout." }
        },
        case: { company: "KFC UK, 2018", text: "After switching its delivery company, KFC ran out of chicken and had to close hundreds of its UK restaurants.", url: "https://fortune.com/2018/02/19/kfc-closed-chicken-shortage/" }
      },
      clot: {
        lesson: "Having stock isn't enough, the route has to work. Plan backup routes before you need them.",
        fixes: {
          reroute: { grade: "great", label: "Use a backup route", body: "(Body: small side vessels, \"collateral circulation\", carry blood around the blockage)", result: "Cells take the detour and arrive. Backup routes keep supply moving." },
          clear:   { grade: "good", label: "Clear the blockage", body: "(Body: clot-dissolving medicine)", result: "Works after a delay: clearing a blocked route takes time." },
          more:    { grade: "bad", label: "Ship more units", body: "(Body: the marrow sends more cells)", result: "More units just pile up behind the same blockage." }
        },
        case: { company: "Suez Canal, 2021", text: "The container ship Ever Given got stuck for six days and blocked a route that carries about 12% of world trade. Hundreds of ships waited.", url: "https://en.wikipedia.org/wiki/2021_Suez_Canal_obstruction" }
      },
      hubfail: {
        lesson: "If everything flows through one node, that node is your biggest risk. Companies add a second hub, or at least an emergency plan.",
        fixes: {
          backup:  { grade: "good", label: "Open a second hub", body: "(Body: a heart-lung machine takes over during heart surgery)", result: "The backup hub keeps every store supplied, but slower and at a high cost. Smart for a company, but a body can't carry a spare heart." },
          trucks:  { grade: "bad", label: "Buy more trucks", body: "(Body: more blood vessels)", result: "More roads don't help while the hub is down." },
          restart: { grade: "great", label: "Have an emergency plan for the hub", body: "(Body: CPR and a defibrillator restart the heart. There's no second heart, so this is the body's only backup)", result: "The hub restarts and the network comes back online. The emergency plan saved the chain." }
        },
        case: { company: "Ocado, 2019", text: "A fire destroyed Ocado's robot warehouse in Andover, a single hub handling about 10% of its UK orders. Rebuilding it took over two years.", url: "https://www.insurancejournal.com/news/international/2019/02/06/516923.htm" }
      },
      fever: {
        lesson: "A bad plan makes good execution harmful. Check and correct the forecast, don't just push the team harder.",
        fixes: {
          correct: { grade: "great", label: "Correct the plan", body: "(Body: fever medicine like paracetamol lowers the brain's target temperature)", result: "The target is back near normal and the body stops overworking." },
          harder:  { grade: "bad", label: "Push the team to work harder", body: "(Body: even more shivering)", result: "Working harder toward the wrong target only burns more energy." }
        },
        case: { company: "Nike, 2001", text: "New demand-planning software made bad forecasts. Nike blamed about $100 million in lost sales on it.", url: "https://www.cio.com/article/2439601/nike-rebounds--how--and-why--nike-recovered-from-its-supply-chain-disaster.html" }
      },
      safety: {
        lesson: "Safety stock covers the gap between supply and demand. Cutting it saves holding cost, until the first disruption.",
        question: "Your boss wants to cut costs. What do you do with the safety stock?",
        fixes: {
          keep: { grade: "great", label: "Keep the safety stock", body: "(Body: the liver keeps storing sugar after meals)", result: "The brain stays supplied between meals. The buffer pays for itself at the first gap." },
          half: { grade: "good", label: "Keep a smaller safety stock", body: "(Body: the liver stores less sugar)", result: "It covers short gaps, but runs low before the next meal. Cheaper, but riskier." },
          cut: { grade: "bad", label: "Cut the safety stock to save money", body: "(Body: a liver that can't store sugar, as in some rare liver diseases)", result: "With no buffer, the brain runs short between meals. That's the risk of cutting safety stock." }
        },
        case: { company: "Toyota, 2021", text: "After the 2011 earthquake, Toyota asked suppliers to hold months of chip stock. In the 2021 chip shortage it kept building cars while others stopped.", url: "https://www.japantimes.co.jp/news/2021/03/09/business/corporate-business/toyota-semiconductors-3-11/" }
      },
      excess: {
        lesson: "Excess inventory looks safe but costs money every day you hold it. Order to real demand.",
        fixes: {
          match: { grade: "great", label: "Order only what you actually sell", body: "(Body: eat what the body needs)", result: "The warehouse never overflows. No holding cost." },
          rent:  { grade: "bad", label: "Rent more storage", body: "(Body: store more fat)", result: "Overflow still happens, now in more expensive storage." }
        },
        case: { company: "Target, 2022", text: "Target over-ordered, then had to cut prices to clear the extra stock. Its quarterly profit fell almost 90%.", url: "https://www.cnbc.com/2022/08/17/target-tgt-q2-2022-earnings.html" }
      }
    }
  },

  ar: {
    ui: {
      pause: "إيقاف", play: "تشغيل", replay: "عيد", speed: "السرعة",
      tour: "ابدأ الجولة كاملة", tourStop: "وقّف الجولة",
      lesson: "درس سلاسل الإمداد", healthy: "سلسلة سليمة", thisRun: "المشكلة", withFix: "حلّك", whatIfCol: "لو ×{n}",
      tryFix: "أنت مدير سلسلة الإمداد. وش الحل اللي تختاره؟", testing: "نجرّب:",
      verdictGreat: "قرار ممتاز.", verdictGood: "زين، بس مو الأفضل.", verdictBad: "قرار غلط.",
      whatIf: "طيب لو…", amp: "تضخيم الطلب", ampHint: "كم كل مرحلة تكبّر الطلب. فك المؤشر عشان يعيد التشغيل.",
      caseQ: "صار هذا لشركة حقيقية؟", readMore: "اقرأ القصة",
      noGpu: "الموقع ثقيل؟ متصفحك ما يستخدم كرت الشاشة. فعّل خيار «استخدام تسريع الرسومات عند توفره» من إعدادات المتصفح، وبعدين سكّره وافتحه من جديد.",
      receiptTitle: "وش اللي يصير", receiptTotal: "الأرقام النهائية",
      madeBy: "من تصميم عبدالرحمن البلالي © 2026", credits: "المصادر", notMedical: "للتعلّم بس، مو نصيحة طبية.",
      tags: { factory: "المصنع", customer: "العميل", road: "طريق النقل", hub: "المركز الرئيسي",
              store: "المحل", heat: "حرارة الجسم", planner: "المخطط", team: "التشغيل", supplier: "المورّد",
              warehouse: "المستودع", overflow: "تخزين إضافي" }
    },
    scenarios: {
      normal: {
        lesson: "هذي هي الحالة المثالية: إشارة طلب ← الكمية الصح ← توصيل بالوقت. كل سيناريو ثاني يكسر حلقة وحدة من هالسلسلة."
      },
      bullwhip: {
        lesson: "التغيرات الصغيرة في الطلب تتضخّم كل ما طلعت في السلسلة. الحل مو طاقة إنتاج أكبر، الحل معلومات أوضح: شارك الطلب الحقيقي مع كل مرحلة.",
        fixes: {
          share:   { grade: "great", label: "شارك بيانات الطلب الحقيقي مع المصنع", body: "(الجسم: إشارات تهدّي الإنذار، فيشوف النخاع الحاجة الحقيقية)", result: "المصنع يشوف الطلب الحقيقي (8 خلايا)، يشحن 8، وما فيه تورّم. المعلومة أقوى من المخزون." },
          small:   { grade: "good", label: "اطلب بدفعات أصغر وأكثر", body: "(الجسم: إنذار أخف)", result: "السوط أخف: زيادة بسيطة بس. أحسن، لكن مشاركة الطلب الحقيقي هي اللي تعالج السبب." },
          more:    { grade: "bad", label: "اطلب زيادة «احتياط»", body: "(الجسم: إشارات إنذار أكثر)", result: "الطلب من الخوف يخلّي السوط يضرب أقوى: زيادة أكبر." },
          storage: { grade: "bad", label: "ابنِ مستودع أكبر", body: "(الجسم: مساحة أكبر للتورّم)", result: "التخزين ما يصلّح إشارة غلط. المصنع لسا ينتج زيادة." }
        },
        case: { company: "بروكتر آند غامبل (بامبرز)، التسعينات", text: "الأطفال يستخدمون الحفايض بمعدل ثابت، بس P&G شافت طلبات بامبرز تتذبذب بقوة كل ما طلعت في السلسلة. ومن هنا جا اسم «تأثير السوط».", url: "https://sloanreview.mit.edu/article/the-bullwhip-effect-in-supply-chains/" }
      },
      stockout: {
        lesson: "نفاد المخزون يعني العميل جا والرف فاضي. احمِ نفسك بمخزون قريب من العميل، أو بمورّد أسرع.",
        fixes: {
          reserve: { grade: "great", label: "خلّ مخزون أمان قريب من العميل", body: "(الجسم: احتياطي من الخلايا البيضاء ينتظر على جدران الأوعية)", result: "المخزون القريب ينشحن على طول. سريع وكامل." },
          boost:   { grade: "good", label: "سرّع المورّد", body: "(الجسم: دوا اسمه G-CSF يخلّي النخاع يصنع خلايا بيضاء أكثر)", result: "ينفع، بس أبطأ: تسريع المورّد له مدة توريد هو بعد." },
          wait:    { grade: "bad", label: "انتظر وإن شاء الله تعدّي", body: "(الجسم: ما نسوي شي)", result: "الأمل مو استراتيجية. المخزون لسا خلصان." }
        },
        case: { company: "كنتاكي بريطانيا، 2018", text: "بعد ما غيّرت شركة التوصيل، خلص الدجاج عند كنتاكي واضطرت تسكّر مئات من مطاعمها في بريطانيا.", url: "https://fortune.com/2018/02/19/kfc-closed-chicken-shortage/" }
      },
      clot: {
        lesson: "وجود المخزون ما يكفي، لازم الطريق يكون شغّال. جهّز طرق بديلة قبل ما تحتاجها.",
        fixes: {
          reroute: { grade: "great", label: "استخدم طريق بديل", body: "(الجسم: أوعية جانبية صغيرة، «الدورة الجانبية»، توصّل الدم من حول الانسداد)", result: "الخلايا تاخذ التحويلة وتوصل. الطرق البديلة تخلّي الإمداد ماشي." },
          clear:   { grade: "good", label: "فك الانسداد", body: "(الجسم: دوا يذوّب الجلطة)", result: "ينفع بعد تأخير: فتح طريق مسدود ياخذ وقت." },
          more:    { grade: "bad", label: "اشحن وحدات أكثر", body: "(الجسم: النخاع يرسل خلايا أكثر)", result: "الوحدات الزيادة بس تتكدّس ورا نفس الانسداد." }
        },
        case: { company: "قناة السويس، 2021", text: "سفينة الحاويات «إيفر غيفن» علقت ستة أيام وسدّت طريق يمر منه تقريباً 12% من تجارة العالم. ومئات السفن انتظرت.", url: "https://en.wikipedia.org/wiki/2021_Suez_Canal_obstruction" }
      },
      hubfail: {
        lesson: "لو كل شي يمر من نقطة وحدة، هالنقطة هي أكبر خطر عليك. الشركات تضيف مركز ثاني، أو على الأقل خطة طوارئ.",
        fixes: {
          backup:  { grade: "good", label: "افتح مركز ثاني", body: "(الجسم: جهاز القلب والرئة الصناعي يشتغل بدال القلب وقت العملية)", result: "المركز الاحتياطي يخلي كل المحلات توصلها البضاعة، بس أبطأ وبتكلفة عالية. فكرة ذكية للشركات، بس الجسم ما يقدر يشيل قلب احتياطي." },
          trucks:  { grade: "bad", label: "اشترِ شاحنات أكثر", body: "(الجسم: أوعية دموية أكثر)", result: "طرق أكثر ما تفيد والمركز واقف." },
          restart: { grade: "great", label: "جهّز خطة طوارئ للمركز", body: "(الجسم: الإنعاش القلبي وجهاز الصدمات يرجّعون القلب يشتغل. ما فيه قلب ثاني، فهذي الخطة الاحتياطية الوحيدة)", result: "المركز رجع يشتغل والشبكة رجعت. خطة الطوارئ أنقذت السلسلة." }
        },
        case: { company: "أوكادو، 2019", text: "حريق دمّر مستودع الروبوتات حق أوكادو في أندوفر، مركز واحد كان يخدم حوالي 10% من طلباتها في بريطانيا. وإعادة بناءه أخذت أكثر من سنتين.", url: "https://www.insurancejournal.com/news/international/2019/02/06/516923.htm" }
      },
      fever: {
        lesson: "الخطة الغلط تخلّي حتى التنفيذ الممتاز يضر. راجع التوقعات وصحّحها، لا تضغط على الفريق وبس.",
        fixes: {
          correct: { grade: "great", label: "صحّح الخطة", body: "(الجسم: خافض حرارة زي الباراسيتامول (البنادول) ينزّل الحرارة اللي يطلبها الدماغ)", result: "الهدف رجع قريب من الطبيعي، والجسم ارتاح من الشغل الزايد." },
          harder:  { grade: "bad", label: "اضغط على الفريق يشتغل أكثر", body: "(الجسم: رجفة أكثر)", result: "الشغل الزيادة على هدف غلط بس يحرق طاقة أكثر." }
        },
        case: { company: "نايكي، 2001", text: "برنامج جديد لتخطيط الطلب طلّع توقعات غلط، ونايكي قالت إنه كلّفها تقريباً 100 مليون دولار مبيعات ضايعة.", url: "https://www.cio.com/article/2439601/nike-rebounds--how--and-why--nike-recovered-from-its-supply-chain-disaster.html" }
      },
      safety: {
        lesson: "مخزون الأمان يغطي الفجوة بين العرض والطلب. لو لغيته توفّر تكلفة التخزين، لين أول انقطاع.",
        question: "مديرك يبي يقلّل التكاليف. وش بتسوي بمخزون الأمان؟",
        fixes: {
          keep: { grade: "great", label: "خلّ مخزون الأمان مثل ما هو", body: "(الجسم: الكبد يكمّل يخزّن السكر بعد الأكل)", result: "الدماغ ياخذ كفايته بين الوجبات. الاحتياطي يرجّع تكلفته من أول فجوة." },
          half: { grade: "good", label: "خلّ مخزون أمان أصغر", body: "(الجسم: الكبد يخزّن سكر أقل)", result: "يغطي الفجوات القصيرة، بس يخلص قبل الوجبة الجاية. أرخص، بس أخطر." },
          cut: { grade: "bad", label: "ألغِ مخزون الأمان عشان توفّر", body: "(الجسم: كبد ما يقدر يخزّن السكر، زي بعض أمراض الكبد النادرة)", result: "بدون احتياطي، الدماغ يقصر عليه السكر بين الوجبات. هذا خطر إلغاء مخزون الأمان." }
        },
        case: { company: "تويوتا، 2021", text: "بعد زلزال 2011، طلبت تويوتا من مورّدينها يحتفظون بمخزون شرائح يكفي شهور. وفي أزمة الشرائح 2021 كمّلت تصنّع سيارات وغيرها وقف.", url: "https://www.japantimes.co.jp/news/2021/03/09/business/corporate-business/toyota-semiconductors-3-11/" }
      },
      excess: {
        lesson: "المخزون الزايد شكله أمان، بس يكلّفك فلوس كل يوم تحتفظ فيه. اطلب على قد الطلب الحقيقي.",
        fixes: {
          match: { grade: "great", label: "اطلب على قد اللي تبيعه بس", body: "(الجسم: كُل على قد حاجتك)", result: "المستودع ما يفيض أبداً. وما فيه تكلفة تخزين." },
          rent:  { grade: "bad", label: "استأجر مساحة تخزين أكبر", body: "(الجسم: خزّن دهون أكثر)", result: "الفيضان لسا يصير، بس الحين في تخزين أغلى." }
        },
        case: { company: "تارغت، 2022", text: "تارغت طلبت زيادة عن اللزوم، وبعدين اضطرت تنزّل الأسعار عشان تصرّف البضاعة الزايدة. وأرباحها الفصلية نزلت تقريباً 90%.", url: "https://www.cnbc.com/2022/08/17/target-tgt-q2-2022-earnings.html" }
      }
    }
  }
};

// Merge the SCM layer into TEXT (so the page reads everything from one place)
for (const lang of ["en", "ar"]) {
  Object.assign(TEXT[lang].ui, SCM[lang].ui);
  for (const key in SCM[lang].scenarios) Object.assign(TEXT[lang].scenarios[key], SCM[lang].scenarios[key]);
}

// =====================================================================
// BIG ALERTS: the banner that pops up at the key moment of each scenario.
// {n} is replaced by a number (for example the extra units).
// =====================================================================
const ALERTS = {
  en: {
    normal:   { done: "Delivered: right amount, on time" },
    bullwhip: { amplify: "Orders amplified ×{n}", done: "Overproduction: {n} extra units", fixed: "No bullwhip: exactly what was needed" },
    stockout: { short: "OUT OF STOCK: only {n} of 8 delivered", fixed: "Order filled: 8 of 8" },
    clot:     { block: "ROUTE BLOCKED", fixed: "Delivered despite the blockage" },
    hubfail:  { fail: "HUB DOWN: the whole network stopped", restart: "Emergency plan: hub back online", backup: "Backup hub running: slower, but stores supplied" },
    fever:    { error: "WRONG PLAN: target set to 41°C", fixed: "Plan corrected: target back near 37°C" },
    safety:   { release: "Safety stock released: brain still supplied", empty: "No safety stock: brain running short" },
    excess:   { full: "WAREHOUSE FULL: overflow goes to fat", fixed: "No overflow: ordered only what was needed" }
  },
  ar: {
    normal:   { done: "وصل: الكمية الصح وبوقتها" },
    bullwhip: { amplify: "الطلب تضخّم ×{n}", done: "إنتاج زايد: {n} وحدة زيادة", fixed: "ما فيه تأثير سوط: الكمية المطلوبة بالضبط" },
    stockout: { short: "خلص المخزون: وصل {n} بس من 8", fixed: "الطلب اكتمل: 8 من 8" },
    clot:     { block: "الطريق مسدود", fixed: "وصل الإمداد رغم الانسداد" },
    hubfail:  { fail: "المركز واقف: الشبكة كلها وقفت", restart: "خطة الطوارئ: المركز رجع يشتغل", backup: "المركز الاحتياطي شغّال: أبطأ، بس المحلات توصلها البضاعة" },
    fever:    { error: "خطة غلط: الهدف 41°م", fixed: "الخطة تصحّحت: الهدف قريب من 37°م" },
    safety:   { release: "انصرف مخزون الأمان: الدماغ لسا ياخذ سكر", empty: "ما فيه مخزون أمان: السكر يقصر على الدماغ" },
    excess:   { full: "المستودع مليان: الزيادة تروح للدهون", fixed: "ما فيه فيضان: طلبنا اللي نحتاجه بس" }
  }
};
for (const lang of ["en", "ar"]) for (const key in ALERTS[lang]) TEXT[lang].scenarios[key].alerts = ALERTS[lang][key];

// =====================================================================
// MAP KEY: one line per body part, shown on the home screen (who does what).
// Listed in the order the supply chain flows: plan → make → move → store → deliver.
// =====================================================================
const KEY = {
  en: {
    title: "Who does what in this supply chain",
    brain: "Sets the targets everyone works toward.",
    marrow: "Makes the product: blood cells.",
    vessels: "The roads every delivery travels on.",
    heart: "Every delivery passes through it.",
    liver: "Stores sugar and releases it between meals.",
    fat: "Where extra stock piles up and costs you.",
    wound: "Sends the order: \"send help here\"."
  },
  ar: {
    title: "مين يسوي إيش في هالسلسلة",
    brain: "يحدد الأهداف اللي الكل يشتغل عليها.",
    marrow: "يصنع المنتج: خلايا الدم.",
    vessels: "الطرق اللي تمشي عليها كل شحنة.",
    heart: "كل شحنة تمر فيه.",
    liver: "يخزّن السكر ويطلّعه بين الوجبات.",
    fat: "هنا يتكدّس المخزون الزايد ويكلّفك.",
    wound: "يرسل الطلب: «أرسلوا مساعدة هنا»."
  }
};
for (const lang of ["en", "ar"]) {
  TEXT[lang].ui.keyTitle = KEY[lang].title;
  for (const key in TEXT[lang].parts) TEXT[lang].parts[key].key = KEY[lang][key];
}
