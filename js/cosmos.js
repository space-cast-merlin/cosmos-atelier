(() => {
  'use strict';
  const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* -------------------------------------------------------------
     1. Embedded High-Craft Season 1 Monograph Data (8 Unique Plates)
     ------------------------------------------------------------- */
  const IMG = {
    E01: "./images/s01e01_scale_nebula.jpg",
    E02: "./images/s01e02_sun_corona.jpg",
    E03: "./images/s01e03_moon_tides.jpg",
    E04: "./images/s01e04_mercury_venus.jpg",
    E05: "./images/s01e05_earth_observatory.jpg",
    E06: "./images/s01e06_mars_canyon.jpg",
    E07: "./images/s01e07_jupiter_saturn.jpg",
    E08: "./images/s01e08_neptune_kuiper.jpg"
  };

  const EPISODES = [
    {
      id: "S01E01", order: 1, accent: "#C9A96E", rgb: "201, 169, 110",
      img: IMG.E01, dist: "10⁰ → 10²⁶ m", film: null, filmStatusFa: "قسمت ۱ ویدیو ندارد و قابل بازیابی نیست.", filmStatusEn: "Episode 1 has no video and is not recoverable.",
      titleFa: "مقیاس کیهان", titleEn: "Scale of the Cosmos",
      kickerFa: "فصل اول · قسمت ۱ · آغاز ادراک", kickerEn: "S01 · EPISODE 01 · LOGARITHMIC REALITY",
      summaryFa: "از ابعاد یک پروتون تا دیواره‌ی بزرگ کیهانی؛ بازتعریف معنای اندازه، زمانِ سفرِ نور و فروتنیِ انسان در برابر وسعتی ۲۶ مرتبه بزرگ‌تر.",
      summaryEn: "From the femtometer realm to the observable horizon—recalibrating human intuition across twenty-six orders of magnitude in light and time.",
      quoteFa: "«کیهان از ما نخواسته است که مرکزش باشیم؛ تنها خواسته است که جسارتِ نگاه‌کردن به مقیاس واقعی‌اش را داشته باشیم.»",
      quoteEn: "“The universe never promised to sit at human scale; it merely invited us to build the lens to measure it.”",
      specs: [
        { kFa: "افق مشاهده‌پذیر", kEn: "Observable Radius", v: "46.5 Bly" },
        { kFa: "سرعت نور (c)", kEn: "Speed of Light", v: "299,792 km/s" },
        { kFa: "سن کیهان", kEn: "Age of Cosmos", v: "13.79 Gyr" },
        { kFa: "تعداد کهکشان‌ها", kEn: "Est. Galaxies", v: "~2×10¹²" },
        { kFa: "ثابت هابل", kEn: "Hubble H₀", v: "~67.4 km/s/Mpc" },
        { kFa: "واحد نجومی", kEn: "1 AU", v: "1.496×10⁸ km" }
      ],
      sections: [
        {
          hFa: "نردبان لگاریتمیِ فاصله", hEn: "The Logarithmic Ladder",
          pFa: "چون مغز انسان برای فاصله‌های خطی تا چند کیلومتر تکامل یافته است، تنها راه درک کیهان استفاده از پرش‌های توانی ۱۰ است. هر پله در این مقیاس کلِ واقعیتِ پله‌ی پیشین را به یک نقطه‌ی ناچیز بدل می‌کند.",
          pEn: "Because biological perception evolved for linear kilometers, true cosmic comprehension demands logarithmic jumps—each power of ten collapses the entirety of the previous world into a point.",
          f: "d_obs ≈ c · ∫ [dz / H(z)]   |   1 ly = 9.4607 × 10¹⁵ m"
        },
        {
          hFa: "نگاهِ فروسرخ وب (JWST)", hEn: "Webb’s Infrared Horizon",
          pFa: "انبساط کیهان نورِ ستارگانِ آغازین را به طول موج‌های فروسرخ منتقل می‌کند (انتقال به سرخ کیهان‌شناختی). آینه‌های طلاییِ ۶.۵ متریِ جیمز وب دقیقاً برای شکار همین پژواکِ کهن در نقطه لاگرانژی L2 طراحی شده‌اند.",
          pEn: "Cosmic expansion stretches primordial starlight into infrared wavelengths. Positioned at Sun–Earth L2, JWST’s 6.5m gold-coated mirror captures echoes from galaxies formed under 400 Myr after the Big Bang."
        }
      ]
    },
    {
      id: "S01E02", order: 2, accent: "#E0A358", rgb: "224, 163, 88",
      img: IMG.E02, dist: "0.0046 AU", film: "Sun_S01E02_NatGeo_Ultimate_FA.mp4", films: [{labelFa:"تماشای نسخهٔ مستند",labelEn:"Watch documentary version",url:"https://github.com/space-cast-merlin/cosmos-atelier/releases/download/s01e02-videos/Sun_S01E02_Documentary_FA.mp4"},{labelFa:"تماشای نسخهٔ NatGeo",labelEn:"Watch NatGeo version",url:"https://github.com/space-cast-merlin/cosmos-atelier/releases/download/s01e02-videos/Sun_S01E02_NatGeo_Ultimate_FA.mp4"},{labelFa:"تماشای نسخهٔ فشردهٔ وب (۳:۱۴)",labelEn:"Watch web-lite version (3:14)",url:"https://github.com/space-cast-merlin/cosmos-atelier/releases/download/s01e02-videos/Astronomy_S01E02_Sun_FA.mp4"}],
      titleFa: "خورشید: راکتور هسته‌ای", titleEn: "The Sun: Fusion Reactor",
      kickerFa: "فصل اول · قسمت ۲ · موتور حیات", kickerEn: "S01 · EPISODE 02 · STELLAR ENGINE",
      summaryFa: "هر ثانیه ۶۰۰ میلیون تن هیدروژن در هسته‌ای به دمای ۱۵.۷ میلیون کلوین به هلیوم تبدیل می‌شود؛ نوری که امروز روی پوست شما می‌نشیند ده‌ها هزار سال پیش در قلب خورشید متولد شده است.",
      summaryEn: "Inside a 15.7-million-kelvin core, 600 million tonnes of hydrogen fuse every second—releasing photons that random-walk for millennia before escaping to warm Earth.",
      quoteFa: "«پرتو آفتابی که امروز پنجره را روشن می‌کند، پیش از آغازِ نخستین تمدن‌های بشری در هسته‌ی خورشید به دنیا آمده است.»",
      quoteEn: "“The sunlight striking your window this morning began its climb from the solar core before the earliest human cities existed.”",
      specs: [
        { kFa: "رده‌ی طیفی", kEn: "Spectral Class", v: "G2V" },
        { kFa: "دمای هسته", kEn: "Core Temp", v: "1.57×10⁷ K" },
        { kFa: "دمای فتوسفر", kEn: "Photosphere", v: "5,778 K" },
        { kFa: "توان تابشی", kEn: "Luminosity", v: "3.828×10²⁶ W" },
        { kFa: "جرم خورشیدی", kEn: "Mass (M☉)", v: "1.989×10³⁰ kg" },
        { kFa: "زمان سفر نور", kEn: "Light to Earth", v: "08m 19s" }
      ],
      sections: [
        {
          hFa: "زنجیره پروتون‌ـ‌پروتون و تونل‌زنی کوانتومی", hEn: "Proton–Proton Chain & Quantum Tunneling",
          pFa: "حتی در دمای ۱۵.۷ میلیون کلوین، انرژی جنبشی پروتون‌ها برای غلبه بر دافعه کولنی کافی نیست. این پدیده شگفت‌انگیز تونل‌زنی کوانتومی است که اجازه می‌دهد هسته‌ی خورشید به‌جای انفجارِ آنی، میلیاردها سال با آهنگی آرام و پایدار بسوزد.",
          pEn: "Even at 15.7 million K, classical thermal energy cannot overcome Coulomb repulsion. Quantum tunneling governs the reaction rate, turning what could be a brief bomb into a steady 10-billion-year reactor.",
          f: "4 ¹H → ⁴He + 2 e⁺ + 2 νₑ + 26.73 MeV   |   E = Δm·c²"
        },
        {
          hFa: "قدم‌زدن تصادفی فوتون‌ها", hEn: "The Photonic Random Walk",
          pFa: "در ناحیه تابشی، چگالی پلاسما به‌قدری بالاست که یک فوتون پیش از جذب و بازتابش دوباره تنها چند میلی‌متر پیش می‌رود. این سفر هزاران تا صدهزار سال طول می‌کشد تا سرانجام در ۸ دقیقه و ۱۹ ثانیه به زمین برسد.",
          pEn: "Dense ionized plasma scatters photons every fraction of a centimeter across the radiative zone. The climb to the surface lasts tens of millennia; the vacuum sprint to Earth takes just 8 minutes 19 seconds."
        }
      ]
    },
    {
      id: "S01E03", order: 3, accent: "#A6B4C4", rgb: "166, 180, 196",
      img: IMG.E03, dist: "384,400 km", film: null,
      titleFa: "ماه و جزرومد", titleEn: "Moon & Tides",
      kickerFa: "فصل اول · قسمت ۳ · لنگر گرانشی", kickerEn: "S01 · EPISODE 03 · TIDAL LOCK",
      summaryFa: "ماه تنها یک قمر ساکت نیست؛ ژیروسکوپ غول‌پیکری است که انحراف محور زمین را تثبیت می‌کند و با نیروی تفاضلی گرانش، اقیانوس‌ها و چرخه‌ی شبانه‌روز ما را شکل می‌دهد.",
      summaryEn: "Far more than a silent satellite, the Moon acts as Earth’s stabilizing gyroscope—governing ocean tides, lengthening our days, and preserving steady seasons.",
      quoteFa: "«بی‌وجود ماه، اقلیم زمین در طول میلیون‌ها سال بین یخبندان‌های مطلق و تابستان‌های سوزان نوسان می‌کرد.»",
      quoteEn: "“Without the Moon’s torque, Earth’s axial tilt would wander chaotically across eras of extreme climate.”",
      specs: [
        { kFa: "میانگین فاصله", kEn: "Mean Distance", v: "384,400 km" },
        { kFa: "دوره‌ی مداری", kEn: "Orbital Period", v: "27.32 d" },
        { kFa: "سرعت عقب‌نشینی", kEn: "Recession Rate", v: "3.8 cm/yr" },
        { kFa: "گرانش سطحی", kEn: "Surface Gravity", v: "1.62 m/s²" },
        { kFa: "نسبت جرم به زمین", kEn: "Mass Ratio", v: "1 : 81.3" },
        { kFa: "زمان سفر نور", kEn: "Light Time", v: "1.28 s" }
      ],
      sections: [
        {
          hFa: "گرانش تفاضلی و برآمدگی جزرومدی", hEn: "Differential Gravity & Tidal Bulges",
          pFa: "نیروی جزرومدی با معکوس توان سوم فاصله تغییر می‌کند (1/r³). همین اختلاف جزئی میان کشش ماه روی نزدیک‌ترین و دورترین سوی زمین است که اقیانوس‌ها را می‌کشد و با اصطکاک کف دریا، روز زمین را در هر قرن حدود ۲.۳ میلی‌ثانیه بلندتر می‌کند.",
          pEn: "Tidal acceleration falls off as 1/r³ rather than 1/r². That subtle gradient across Earth’s diameter lifts twin oceanic bulges and dissipates rotational energy, slowly pushing the Moon outward at 3.8 cm per year.",
          f: "a_tidal ≈ (2 · G · M_moon · R_earth) / d³"
        }
      ]
    },
    {
      id: "S01E04", order: 4, accent: "#D8C39E", rgb: "216, 195, 158",
      img: IMG.E04, dist: "0.39–0.72 AU", film: null,
      titleFa: "عطارد و زهره", titleEn: "Mercury & Venus",
      kickerFa: "فصل اول · قسمت ۴ · دو دنیای افراطی", kickerEn: "S01 · EPISODE 04 · INNER EXTREMES",
      summaryFa: "عطارد با هسته‌ای فلزی و روزهایی داغ در کنار شب‌های یخ‌زده، و زهره به‌عنوان هشداری زنده از اثر گلخانه‌ای مهارنشدنی با فشار سطحی ۹۲ برابر زمین.",
      summaryEn: "Iron-cored Mercury swings between scorching day and glacial night, while Venus stands as a breathtaking warning of runaway greenhouse physics under 92 atmospheres.",
      quoteFa: "«زهره آینه‌ی تیره‌ای است که نشان می‌دهد یک جوِ غلیظ از دی‌اکسید کربن چگونه بهشت را به کوره تبدیل می‌کند.»",
      quoteEn: "“Venus is a luminous mirror showing how a runaway carbon atmosphere turns a twin of Earth into a pressure furnace.”",
      specs: [
        { kFa: "مدار زهره", kEn: "Venus Orbit", v: "0.723 AU" },
        { kFa: "دمای سطح زهره", kEn: "Venus Surface", v: "737 K (464°C)" },
        { kFa: "فشار جوی زهره", kEn: "Surface Press.", v: "92 bar" },
        { kFa: "مدار عطارد", kEn: "Mercury Orbit", v: "0.387 AU" },
        { kFa: "تقدیم حضیض عطارد", kEn: "Perihelion Shift", v: "43″ / century" },
        { kFa: "زمان نور (زهره)", kEn: "Light Time (V)", v: "06m 01s" }
      ],
      sections: [
        {
          hFa: "تقدیم حضیض عطارد و نسبیت عام", hEn: "Mercury’s Precession & General Relativity",
          pFa: "اختلاف ۴۳ ثانیه‌قوسی در هر قرن در چرخش مدار عطارد که فیزیک نیوتنی از توضیح آن عاجز بود، یکی از نخستین پیروزی‌های بزرگ نظریه نسبیت عام اینشتین در سال ۱۹۱۵ بود.",
          pEn: "The anomalous 43 arcseconds per century advance of Mercury’s perihelion baffled Newtonian mechanics until Einstein’s general relativity matched observation on the first calculation.",
          f: "Δφ = (6π G M☉) / [a (1 − e²) c²]"
        }
      ]
    },
    {
      id: "S01E05", order: 5, accent: "#7EA3BE", rgb: "126, 163, 190",
      img: IMG.E05, dist: "1.000 AU", film: null,
      titleFa: "زمین: پناهگاه آبی", titleEn: "Earth: Pale Blue Refuge",
      kickerFa: "فصل اول · قسمت ۵ · تعادل نادر", kickerEn: "S01 · EPISODE 05 · MAGNETIC SANCTUARY",
      summaryFa: "میدان مغناطیسی ژئودینامو، آب مایع پایدار و تکتونیک صفحه‌ای دست در دست هم داده‌اند تا این نقطه‌ی کوچک زیر گنبد آسمانِ رصدخانه‌ها به تنها زیستگاه شناخته‌شده بدل شود.",
      summaryEn: "A liquid-iron geodynamo, plate tectonics, and stable oceans conspire to keep this singular sphere sheltered from stellar wind—the quiet home of every observatory we have ever built.",
      quoteFa: "«رصدخانه روی قله‌ی کوه تنها زمانی معنا دارد که جوّی شفاف و سپری مغناطیسی بالای سرش بی‌صدا نگهبانی دهند.»",
      quoteEn: "“An observatory on a desert ridge can only dream upward because a silent magnetosphere guards every breath beneath it.”",
      specs: [
        { kFa: "محور نیم‌قطر", kEn: "Semi-Major Axis", v: "1.000 AU" },
        { kFa: "سرعت مداری", kEn: "Orbital Speed", v: "29.78 km/s" },
        { kFa: "خروج از مرکز", kEn: "Eccentricity", v: "0.0167" },
        { kFa: "انحراف محوری", kEn: "Axial Tilt", v: "23.44°" },
        { kFa: "میدان مغناطیسی", kEn: "Field Strength", v: "25–65 μT" },
        { kFa: "سرعت فرار", kEn: "Escape Vel.", v: "11.19 km/s" }
      ],
      sections: [
        {
          hFa: "معادله ویس‌ویوا و سپر مغناطیسی", hEn: "Vis-Viva Dynamics & Magnetopause",
          pFa: "زمین با سرعت میانگین ۲۹.۷۸ کیلومتر در ثانیه در مداری تقریباً دایره‌ای می‌چرخد و در نقطه حضیض دی‌ماه کمی سریع‌تر حرکت می‌کند. سپر مغناطیسی زمین باد خورشیدی را در ارتفاعی حدود ۱۰ برابر شعاع زمین منحرف می‌سازد.",
          pEn: "Earth sweeps around the Sun at a mean 29.78 km/s, slightly accelerating at perihelion in January. Meanwhile, its dipole magnetic field deflects high-energy solar wind roughly 10 Earth radii sunward.",
          f: "v = √[ μ · (2/r − 1/a) ]"
        }
      ]
    },
    {
      id: "S01E06", order: 6, accent: "#C47B5B", rgb: "196, 123, 91",
      img: IMG.E06, dist: "1.524 AU", film: null,
      titleFa: "مریخ: سیاره سرخ", titleEn: "Mars: The Red Canyon",
      kickerFa: "فصل اول · قسمت ۶ · بایگانی خاموش", kickerEn: "S01 · EPISODE 06 · ANCIENT ARCHIVE",
      summaryFa: "دره‌ای به طول ۴۰۰۰ کیلومتر (والس مارینریس)، آتشفشانِ المپوس و ردپای رودخانه‌های باستانی نشان می‌دهند که مریخ زمانی آبی، پویا و شاید زنده بوده است.",
      summaryEn: "Four-thousand-kilometer canyons and dried river deltas preserve a planetary memory of flowing water, thicker skies, and vanished warmth.",
      quoteFa: "«در سکوت سرخِ والس مارینریس، هر لایه‌ی سنگ صفحه‌ای از کتابی است که چهار میلیارد سال پیش بسته شد.»",
      quoteEn: "“Every stratified cliff in Valles Marineris is a chapter of a wet world closed nearly four billion years ago.”",
      specs: [
        { kFa: "محور نیم‌قطر", kEn: "Semi-Major Axis", v: "1.524 AU" },
        { kFa: "طول سال مریخی", kEn: "Orbital Period", v: "687 d" },
        { kFa: "گرانش سطحی", kEn: "Surface Gravity", v: "3.72 m/s²" },
        { kFa: "فشار سطحی", kEn: "Surface Press.", v: "0.006 bar" },
        { kFa: "خروج از مرکز", kEn: "Eccentricity", v: "0.0934" },
        { kFa: "زمان سفر نور", kEn: "Light Time", v: "12m 40s" }
      ],
      sections: [
        {
          hFa: "فروپاشی سپر مغناطیسی و فرار جو", hEn: "Loss of Magnetosphere & Atmospheric Stripping",
          pFa: "به‌دلیل جرم کوچک‌تر (تنها ۱۱ درصد جرم زمین)، هسته مریخ سریع‌تر سرد شد و ژئودیناموی آن خاموش گشت. بدون این سپر، باد خورشیدی بخش بزرگی از جو باستانی را طی صدها میلیون سال در فضا پراکنده کرد.",
          pEn: "With just 11% of Earth’s mass, Mars cooled faster and lost its global dynamo. Stripped of magnetic protection, solar wind gradually sputtered away its ancient atmosphere into space."
        }
      ]
    },
    {
      id: "S01E07", order: 7, accent: "#C8B899", rgb: "200, 184, 153",
      img: IMG.E07, dist: "5.2–9.58 AU", film: null,
      titleFa: "مشتری و زحل", titleEn: "Jupiter & Saturn",
      kickerFa: "فصل اول · قسمت ۷ · معمارانِ غول‌پیکر", kickerEn: "S01 · EPISODE 07 · RINGED MONOLITHS",
      summaryFa: "غول‌های گازی که بیش از ۹۰ درصد جرم سیاره‌ای منظومه شمسی را در اختیار دارند؛ از تلاطم بزرگ سرخ مشتری تا حلقه‌های یخیِ نازک و ته‌نشین‌شده‌ی زحل در سایه‌ی کاسینی.",
      summaryEn: "Holding over ninety percent of the Solar System’s planetary mass, the gas giants sculpt asteroid belts, shepherd icy moons, and cast stark Cassini shadows across razor-thin rings.",
      quoteFa: "«حلقه‌های زحل اگرچه به پهنای ۲۸۲ هزار کیلومتر گسترده‌اند، در بسیاری بخش‌ها ضخامتشان از یک ساختمان ده‌طبقه کمتر است.»",
      quoteEn: "“Spanning 282,000 kilometers wide, Saturn’s shimmering ice rings are often thinner than a ten-story building.”",
      specs: [
        { kFa: "مدار مشتری", kEn: "Jupiter Orbit", v: "5.20 AU" },
        { kFa: "مدار زحل", kEn: "Saturn Orbit", v: "9.58 AU" },
        { kFa: "جرم مشتری", kEn: "Jupiter Mass", v: "317.8 M⊕" },
        { kFa: "جرم زحل", kEn: "Saturn Mass", v: "95.2 M⊕" },
        { kFa: "چگالی زحل", kEn: "Saturn Density", v: "0.687 g/cm³" },
        { kFa: "زمان نور (زحل)", kEn: "Light Time (S)", v: "79m 38s" }
      ],
      sections: [
        {
          hFa: "شکاف کاسینی و رزونانس مداری", hEn: "Cassini Division & Orbital Resonance",
          pFa: "شکاف تاریک و مشهور کاسینی در میان حلقه‌های زحل نتیجه‌ی کشش گرانشی مکررِ قمرِ میماس در رزونانس مداری ۲:۱ است که ذرات یخ را به‌صورت منظم از آن ناحیه تخلیه می‌کند.",
          pEn: "The iconic Cassini Division is sculpted by a 2:1 orbital resonance with the icy moon Mimas, clearing particles into crisp architectural bands visible across billions of kilometers."
        }
      ]
    },
    {
      id: "S01E08", order: 8, accent: "#6E95BA", rgb: "110, 149, 186",
      img: IMG.E08, dist: "19.2–30+ AU", film: null,
      titleFa: "اورانوس، نپتون و کویپر", titleEn: "Ice Giants & Kuiper",
      kickerFa: "فصل اول · قسمت ۸ · مرز سکوت آبی", kickerEn: "S01 · EPISODE 08 · OUTER FRONTIER",
      summaryFa: "در فاصله‌ای که خورشید دیگر تنها یک ستاره درخشان است، تندبادهای مافوق‌صوت ۲۱۰۰ کیلومتری بر فراز ابرهای متانی نپتون می‌وزند و کمان‌های نازک حلقه در تاریکی می‌درخشند.",
      summaryEn: "Where the Sun dwindles to a brilliant star, supersonic methane winds howl across sapphire clouds at 2,100 km/h—marking the quiet threshold of the Kuiper Belt.",
      quoteFa: "«در نپتون، یک سال زمینی تنها سه روز و اندی از گردش ۱۶۵ ساله‌ی سیاره به دور خورشید است.»",
      quoteEn: "“Out at Neptune, an entire human lifetime lasts less than half a single planetary year.”",
      specs: [
        { kFa: "مدار اورانوس", kEn: "Uranus Orbit", v: "19.20 AU" },
        { kFa: "مدار نپتون", kEn: "Neptune Orbit", v: "30.07 AU" },
        { kFa: "دوره‌ی مداری نپتون", kEn: "Neptune Year", v: "164.8 yr" },
        { kFa: "بیشترین باد", kEn: "Peak Winds", v: "2,100 km/h" },
        { kFa: "انحراف محوری اورانوس", kEn: "Uranus Tilt", v: "97.77°" },
        { kFa: "زمان نور (نپتون)", kEn: "Light Time (N)", v: "4h 10m" }
      ],
      sections: [
        {
          hFa: "پیش‌بینی ریاضی پیش از رصد", hEn: "Discovered by Mathematics",
          pFa: "نپتون نخستین سیاره‌ای بود که نه با چشم و تلسکوپ، بلکه روی کاغذ و بر پایه اختلال‌های مداری اورانوس توسط اوربن لو وریه و جان کوچ آدامز در سال ۱۸۴۶ کشف شد.",
          pEn: "Neptune was the first planet discovered with a pencil before a telescope—predicted mathematically in 1846 from subtle gravitational perturbations tugging on Uranus’s orbit."
        }
      ]
    }
  ];

  /* -------------------------------------------------------------
     2. Bilingual Dictionary (FA ↔ EN)
     ------------------------------------------------------------- */
  const I18N = {
    fa: {
      brandTitle: "آتلیه کیهان",
      navObservatory: "رصدخانه سه‌بعدی",
      navGallery: "تک‌نگاشت‌های فصل ۱",
      navScale: "مقیاس کیهانی",
      navMilkyWay: "کهکشان راه شیری",
      heroEyebrow: "فصل اول · رصدخانه تعاملی و تک‌نگاشت کیهان",
      heroTitle: "معماریِ نور، گرانش و سکوتِ بی‌انتها",
      heroLead: "سفری سینمایی و دقیق از هسته‌ی همجوشی خورشید تا لبه‌ی یخ‌زده‌ی کمربند کویپر — با شبیه‌سازهای WebGL زنده، تله‌متری NASA و هشت تک‌نگاشت علمی‌ـ‌هنری با طراحی کاملاً منحصربه‌فرد.",
      heroCtaPrimary: "ورود به رصدخانه سه‌بعدی",
      heroCtaSecondary: "مرور ۸ قسمت فصل ۱",
      htSunDist: "فاصله خورشید تا زمین",
      htLightTime: "زمان سفر نور خورشید",
      htJwst: "موقعیت تلسکوپ JWST",
      htKuiper: "لبه‌ی منظومه (نپتون)",
      scrollCue: "ادامه",
      obsTitle: "رصدخانه سه‌بعدی زنده",
      obsSub: "سه شبیه‌ساز فیزیکی واقعی با شیدرهای خورشیدی، مدارهای کپلری خروج‌ازمرکزدار و آزمایشگاه نسبیتی ۸:۲۰. با درگ بچرخانید و بدون گیرکردن اسکرول صفحه از دکمه‌های بزرگ‌نمایی یا Ctrl+Wheel استفاده کنید.",
      tabSun: "خورشید برش‌خورده",
      tabOrrery: "منظومه کپلری + JWST",
      tabLightcone: "آزمایشگاه نسبیتی ۸:۲۰",
      tabMilkyWay: "کهکشان راه شیری",
      obsScrollHint: "درگ: چرخش · کلیک روی جرم: قفل و زوم · پینچ یا Ctrl+Wheel: زوم · ⛶: تمام‌صفحه",
      lblCutaway: "برش داخلی",
      lblPhotons: "سرعت فوتون",
      btnPause: "توقف",
      btnPlay: "پخش",
      lblSpeed: "سرعت مداری",
      btnReleaseSun: "حذف آنی خورشید (آزمایش ۸:۲۰)",
      btnResetLc: "بازنشانی",
      galTitle: "هشت قاب، هشت زبان بصری",
      galSub: "هر قسمت با چیدمان، ریتم نوری و رنگ تاکیدی منحصربه‌فرد خودش چیده شده است. روی هر قاب کلیک کنید تا تک‌نگاشت کامل علمی، فرمول‌ها، داده‌های NASA/ESA و جایگاه پخش فیلم سینمایی باز شود.",
      openMonograph: "گشودن تک‌نگاشت",
      scaleTitle: "مقیاس‌های کلیدی از اتم تا کویپر",
      scaleSub: "چهار ایستگاه عددی برای لمسِ فاصله‌هایی که ذهن روزمره هرگز آن‌ها را به‌صورت خطی تجربه نکرده است.",
      sc1t: "مقیاس انسان", sc1d: "نقطه‌ی صفرِ ادراک حسی ما؛ جایی که زمان و فاصله هنوز در مقیاس قدم‌زدن معنا دارند.",
      sc2t: "مدار ماه (۱.۲۸ ثانیه نوری)", sc2d: "تمامی سیارات منظومه شمسی به‌سادگی میان زمین و ماه جای می‌گیرند.",
      sc3t: "زمین تا خورشید (۰۸:۱۹)", sc3d: "هر ثانیه نور مسافت تقریبی هفت‌و‌نیم دورِ محیط زمین را پشت سر می‌گذارد.",
      sc4t: "نپتون و کمربند کویپر", sc4d: "نور خورشید بیش از چهار ساعت در سکوت سفر می‌کند تا به ابرهای متانی آبی برسد.",
      prevLbl: "← قسمت قبلی",
      nextLbl: "قسمت بعدی →"
    },
    en: {
      brandTitle: "COSMOS ATELIER",
      navObservatory: "3D Observatory",
      navGallery: "Season 1 Plates",
      navScale: "Cosmic Scale",
      navMilkyWay: "Milky Way",
      heroEyebrow: "SEASON 01 · INTERACTIVE COSMIC OBSERVATORY",
      heroTitle: "Architecture of Light, Gravity & Deep Silence",
      heroLead: "A museum-cinema monograph from the Sun’s fusion core to the sapphire edge of the Kuiper Belt—featuring live WebGL shaders, NASA Keplerian telemetry, and eight bespoke authored plates.",
      heroCtaPrimary: "Launch 3D Observatory",
      heroCtaSecondary: "Explore 8 Episodes",
      htSunDist: "Mean Sun–Earth Distance",
      htLightTime: "Solar Light Travel Time",
      htJwst: "JWST Lagrange Anchor",
      htKuiper: "Outer Edge (Neptune)",
      scrollCue: "SCROLL",
      obsTitle: "Live 3D Observatory",
      obsSub: "Three physics-accurate simulations: a cutaway solar shader, an eccentric Keplerian orrery with JWST at L2, and the 8:20 relativistic gravity cone. Drag to orbit; scroll freely past the viewport.",
      tabSun: "Cutaway Sun Shader",
      tabOrrery: "Keplerian Orrery + JWST",
      tabLightcone: "8:20 Gravity Cone",
      tabMilkyWay: "Milky Way Galaxy",
      obsScrollHint: "Drag: rotate · Click a body: lock & zoom · Pinch / Ctrl+Wheel: zoom · ⛶: fullscreen",
      lblCutaway: "Core Cutaway",
      lblPhotons: "Photon Rate",
      btnPause: "Pause",
      btnPlay: "Play",
      lblSpeed: "Orbital Rate",
      btnReleaseSun: "Release Sun (8:20 Test)",
      btnResetLc: "Reset",
      galTitle: "Eight Plates, Eight Compositions",
      galSub: "Zero repetitive grids—each episode receives its own architectural spread, light ratio, and accent signature. Open any frame to read the full physics monograph and cinema slot.",
      openMonograph: "Open Monograph",
      scaleTitle: "Logarithmic Distance Anchors",
      scaleSub: "Four numerical checkpoints for grasping distances our everyday linear intuition was never built to measure.",
      sc1t: "Human Scale", sc1d: "Our sensory origin, where distance and time still fit within walking pace.",
      sc2t: "Lunar Orbit (1.28 ls)", sc2d: "Every single planet in the Solar System fits between Earth and the Moon.",
      sc3t: "Earth to Sun (08:19)", sc3d: "In a single second, light wraps roughly seven-and-a-half times around Earth.",
      sc4t: "Neptune & Kuiper Edge", sc4d: "Sunlight travels more than four quiet hours to reach methane sapphire clouds.",
      prevLbl: "← PREVIOUS",
      nextLbl: "NEXT →"
    }
  };

  let state = {
    lang: 'fa',
    theme: 'dark',
    scene: 'sun',
    soundOn: false,
    drawerIdx: -1
  };

  /* -------------------------------------------------------------
     3. Optional Web Audio API Cosmic Ambient Bed (Muted by default)
     ------------------------------------------------------------- */
  let audioCtx = null;
  let droneGain = null;
  let droneStarted = false;

  function ensureAudio() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      audioCtx = new AC();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    if (!droneStarted) {
      droneStarted = true;
      droneGain = audioCtx.createGain();
      droneGain.gain.value = 0.0001;

      const filter = audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 340;
      filter.Q.value = 1.2;

      const lfo = audioCtx.createOscillator();
      const lfoGain = audioCtx.createGain();
      lfo.frequency.value = 0.07;
      lfoGain.gain.value = 140;
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);
      lfo.start();

      // Warm D-minor / sus2 space bed: D2, A2, E3, F3
      const freqs = [73.42, 110.0, 164.81, 174.61];
      freqs.forEach((hz, idx) => {
        const osc = audioCtx.createOscillator();
        const og = audioCtx.createGain();
        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.value = hz;
        osc.detune.value = (idx - 1.5) * 4.5;
        og.gain.value = idx === 0 ? 0.16 : idx === 1 ? 0.10 : 0.045;
        osc.connect(og);
        og.connect(filter);
        osc.start();
      });

      filter.connect(droneGain);
      droneGain.connect(audioCtx.destination);
    }
    return true;
  }

  function playChime(noteFreq = 587.33) {
    if (!state.soundOn || !audioCtx || audioCtx.state !== 'running') return;
    try {
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(noteFreq, now);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(0.028, now + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.85);
      osc.connect(g);
      g.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.9);
    } catch (_) {}
  }

  const soundBtn = document.getElementById('sound-toggle');
  soundBtn.addEventListener('click', () => {
    state.soundOn = !state.soundOn;
    soundBtn.classList.toggle('active', state.soundOn);
    soundBtn.setAttribute('aria-pressed', String(state.soundOn));
    document.getElementById('sound-label').textContent = state.soundOn ? 'ON' : 'SFX';
    if (state.soundOn && ensureAudio() && droneGain) {
      droneGain.gain.cancelScheduledValues(audioCtx.currentTime);
      droneGain.gain.linearRampToValueAtTime(0.18, audioCtx.currentTime + 0.9);
      playChime(587.33);
    } else if (droneGain && audioCtx) {
      droneGain.gain.cancelScheduledValues(audioCtx.currentTime);
      droneGain.gain.linearRampToValueAtTime(0.0001, audioCtx.currentTime + 0.5);
    }
  });

  /* -------------------------------------------------------------
     4. Live World Clocks (Tehran · Zurich · New York)
     ------------------------------------------------------------- */
  function updateClocks() {
    const now = new Date();
    const fmt = (tz) => new Intl.DateTimeFormat('en-GB', {
      timeZone: tz, hour: '2-digit', minute: '2-digit', hour12: false
    }).format(now);
    try {
      document.getElementById('clk-thr').textContent = fmt('Asia/Tehran');
      document.getElementById('clk-zrh').textContent = fmt('Europe/Zurich');
      document.getElementById('clk-nyc').textContent = fmt('America/New_York');
    } catch (_) {}
  }
  updateClocks();
  setInterval(updateClocks, 15000);

  /* -------------------------------------------------------------
     5. Render Authored Non-Uniform Season 1 Gallery (8 Layouts)
     ------------------------------------------------------------- */
  function epCardHTML(ep, variant = 'standard') {
    const title = state.lang === 'fa' ? ep.titleFa : ep.titleEn;
    const kicker = state.lang === 'fa' ? ep.kickerFa : ep.kickerEn;
    const summary = state.lang === 'fa' ? ep.summaryFa : ep.summaryEn;
    const openTxt = I18N[state.lang].openMonograph;
    const overlay = variant === 'overlay';
    const extraCls = variant === 'monolith' ? 'layout-monolith' : '';
    const arrow = state.lang === 'fa'
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

    return `
      <article class="ep-card ${extraCls}" data-ep-id="${ep.id}" data-accent="${ep.accent}" data-rgb="${ep.rgb}" data-scale="${ep.dist}" style="--ep-accent:${ep.accent};" tabindex="0" role="button" aria-label="${title}">
        <span class="ep-accent-bar"></span>
        <div class="ep-media">
          <img src="${ep.img}" alt="${title}" loading="lazy" decoding="async" />
          <div class="ep-badge-row">
            <span class="ep-code">${ep.id}</span>
            <span class="ep-dist">${ep.dist}</span>
          </div>
        </div>
        <div class="ep-body ${overlay ? 'overlay' : ''}">
          <span class="ep-kicker">${kicker}</span>
          <h3 class="ep-title serif">${title}</h3>
          <p class="ep-summary">${summary}</p>
          ${ep.specs && ep.specs[0] ? `<div class="ep-fact-line">${state.lang === 'fa' ? ep.specs[0].kFa : ep.specs[0].kEn}: <strong>${ep.specs[0].v}</strong>${ep.specs[1] ? ` · ${state.lang === 'fa' ? ep.specs[1].kFa : ep.specs[1].kEn}: <strong>${ep.specs[1].v}</strong>` : ''}</div>` : ''}
          <div class="ep-meta-footer">
            <span class="ep-status-pill ${ep.films ? 'ready' : 'none'}">${
              ep.films
                ? (state.lang === 'fa' ? '▶ فیلم ۱۰۸۰p آماده پخش' : '▶ 1080p FILM READY')
                : (ep.id === 'S01E01'
                    ? (state.lang === 'fa' ? 'تک‌نگاشت علمی · بدون ویدیو' : 'MONOGRAPH · NO VIDEO')
                    : (state.lang === 'fa' ? 'تک‌نگاشت علمی + تصویر اختصاصی' : 'MONOGRAPH + ART PLATE'))
            }</span>
            <span class="ep-open-cta">${openTxt} ${arrow}</span>
          </div>
        </div>
      </article>
    `;
  }

  function renderGallery() {
    const byId = Object.fromEntries(EPISODES.map(e => [e.id, e]));
    const flow = document.getElementById('gallery-flow');
    flow.innerHTML = `
      <!-- 1. Full-width Spotlight: S01E02 (The Sun) -->
      <div class="layout-spotlight reveal">${epCardHTML(byId.S01E02, 'overlay')}</div>

      <!-- 2. Split 70/30 Editorial Magazine Spread: S01E01 & S01E03 -->
      <div class="layout-split-7030 reveal">
        ${epCardHTML(byId.S01E01, 'standard')}
        ${epCardHTML(byId.S01E03, 'standard')}
      </div>

      <!-- 3. Balanced Architectural Diptych: S01E04 & S01E05 -->
      <div class="layout-diptych reveal">
        ${epCardHTML(byId.S01E04, 'standard')}
        ${epCardHTML(byId.S01E05, 'standard')}
      </div>

      <!-- 4. Cinema Wide Scope Frame: S01E06 (Mars) -->
      <div class="layout-cinema reveal">${epCardHTML(byId.S01E06, 'overlay')}</div>

      <!-- 5. Dark Museum Monolith Spread: S01E07 (Jupiter & Saturn) -->
      <div class="reveal">${epCardHTML(byId.S01E07, 'monolith')}</div>

      <!-- 6. Quiet Atmospheric Fade-Out Finale: S01E08 (Ice Giants & Kuiper) -->
      <div class="layout-finale reveal">${epCardHTML(byId.S01E08, 'standard')}</div>
    `;

    // Bind click & hover chime
    flow.querySelectorAll('.ep-card').forEach(card => {
      const id = card.dataset.epId;
      const idx = EPISODES.findIndex(e => e.id === id);
      card.addEventListener('click', () => openDrawer(idx));
      card.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          openDrawer(idx);
        }
      });
      card.addEventListener('mouseenter', () => {
        const scale = [392, 440, 493.88, 523.25, 587.33, 659.25, 739.99, 783.99];
        playChime(scale[idx % scale.length]);
      });
    });

    setupReveals();
    setupAccentObserver();
  }

  /* -------------------------------------------------------------
     6. Floating Vertical Cosmic Progress Rail
     ------------------------------------------------------------- */
  function buildRailDots() {
    const dots = document.getElementById('rail-dots');
    dots.innerHTML = '';
    EPISODES.forEach((ep) => {
      const b = document.createElement('button');
      b.className = 'rail-dot';
      b.type = 'button';
      b.title = `${ep.id} · ${state.lang === 'fa' ? ep.titleFa : ep.titleEn}`;
      b.addEventListener('click', () => {
        const el = document.querySelector(`.ep-card[data-ep-id="${ep.id}"]`);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
      dots.appendChild(b);
    });
  }

  function onScrollUpdate() {
    const y = window.scrollY || document.documentElement.scrollTop;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.max(0, Math.min(1, y / max));

    document.getElementById('site-header').classList.toggle('scrolled', y > 40);
    document.getElementById('rail-fill').style.height = (pct * 100).toFixed(1) + '%';

    // Logarithmic distance readout: 1.0 m -> 30 AU (4.49e12 m)
    const exp = pct * 12.65;
    let readout = '1.0 m';
    if (exp < 3) readout = `${Math.pow(10, exp).toFixed(0)} m`;
    else if (exp < 8) readout = `${(Math.pow(10, exp) / 1000).toFixed(0)} km`;
    else {
      const au = Math.pow(10, exp) / 1.496e11;
      readout = au < 1 ? `${au.toFixed(2)} AU` : `${Math.min(30, au).toFixed(1)} AU`;
    }
    document.getElementById('rail-readout').textContent = readout;

    // Gentle parallax on hero image
    const heroImg = document.querySelector('#hero-media img');
    if (heroImg && y < window.innerHeight * 1.2) {
      heroImg.style.objectPosition = `50% ${Math.min(82, 62 + y * 0.025)}%`;
    }
  }
  window.addEventListener('scroll', onScrollUpdate, { passive: true });

  /* Subtle mouse parallax inside hero */
  const heroEl = document.querySelector('.hero');
  heroEl.addEventListener('mousemove', (e) => {
    const r = heroEl.getBoundingClientRect();
    const nx = (e.clientX / r.width - 0.5) * 14;
    const ny = (e.clientY / r.height - 0.5) * 10;
    document.getElementById('hero-media').style.transform = `translate3d(${nx.toFixed(1)}px, ${ny.toFixed(1)}px, 0)`;
  }, { passive: true });

  /* -------------------------------------------------------------
     7. Scroll Reveals + Dynamic Ambient Accent Shifting
     ------------------------------------------------------------- */
  let revealObs = null;
  function setupReveals() {
    if (revealObs) revealObs.disconnect();
    revealObs = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          en.target.classList.add('in-view');
          revealObs.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));
  }

  let accentObs = null;
  function setupAccentObserver() {
    if (accentObs) accentObs.disconnect();
    accentObs = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          const acc = en.target.dataset.accent;
          const rgb = en.target.dataset.rgb;
          if (acc && rgb) {
            document.documentElement.style.setProperty('--accent', acc);
            document.documentElement.style.setProperty('--accent-rgb', rgb);
          }
          const epId = en.target.dataset.epId;
          if (epId) {
            const dots = document.querySelectorAll('.rail-dot');
            EPISODES.forEach((ep, i) => {
              if (dots[i]) dots[i].classList.toggle('active', ep.id === epId);
            });
          }
        }
      });
    }, { threshold: 0.35 });
    document.querySelectorAll('[data-accent]').forEach(el => accentObs.observe(el));
  }

  /* -------------------------------------------------------------
     8. Slide-Over Monograph Drawer + Keyboard Navigation
     ------------------------------------------------------------- */
  const drawer = document.getElementById('monograph-drawer');
  const backdrop = document.getElementById('drawer-backdrop');

  function populateDrawer(idx) {
    if (idx < 0 || idx >= EPISODES.length) return;
    state.drawerIdx = idx;
    const ep = EPISODES[idx];
    const isFa = state.lang === 'fa';
    drawer.style.setProperty('--drawer-accent', ep.accent);
    document.getElementById('drawer-code').textContent = ep.id;
    document.getElementById('drawer-dist').textContent = ep.dist;
    const cinemaEl = document.getElementById('drawer-cinema');
    const prevVid = cinemaEl.querySelector('video');
    if (prevVid) { prevVid.pause(); prevVid.removeAttribute('src'); prevVid.load(); }

    if (ep.films && ep.films.length) {
      const f0 = ep.films[0];
      const labels = [
        isFa ? 'مستند ۷۲۰p (۱۱۰ MB)' : 'Documentary 720p (110 MB)',
        isFa ? 'نسخه NatGeo ۱۰۸۰p (۲۵۵ MB)' : 'NatGeo 1080p (255 MB)',
        isFa ? 'فشردهٔ وب ۳:۱۴ (۸۸ MB)' : 'Web-lite 3:14 (88 MB)'
      ];
      const switchBtns = ep.films.map((f, fi) =>
        `<button type="button" class="v-pill${fi === 0 ? ' active' : ''}" data-film-idx="${fi}">${labels[fi] || (isFa ? f.labelFa : f.labelEn)}</button>`
      ).join('');
      const dlLinks = ep.films.map((f, fi) =>
        `<a class="v-pill" href="${f.url}" target="_blank" rel="noopener noreferrer">${isFa ? `دانلود ${['۷۲۰p', '۱۰۸۰p', 'فشردهٔ وب'][fi] || ''} ↗` : `Download ${['720p', '1080p', 'web-lite'][fi] || ''} ↗`}</a>`
      ).join('');

      cinemaEl.innerHTML = `
        <div class="drawer-video-wrap">
          <video id="drawer-video" controls playsinline preload="metadata" poster="./images/s01e02_sun_corona.jpg" aria-label="${isFa ? 'پخش فیلم قسمت' : 'Episode film player'}">
            <source src="${f0.url}" type="video/mp4" />
            ${isFa ? 'مرورگر شما از پخش مستقیم ویدیو پشتیبانی نمی‌کند.' : 'Your browser does not support inline video playback.'}
          </video>
          <div class="drawer-video-toolbar">
            <div class="v-btns">${switchBtns}</div>
            <div class="v-btns">${dlLinks}</div>
          </div>
          <div class="drawer-video-note" id="drawer-video-note">
            ${isFa ? 'پخش مستقیم از GitHub Releases (پشتیبانی از Range/Seek). اگر مرورگر موبایل با هدر octet-stream مشکل داشت، از دکمه دانلود مستقیم استفاده کنید.' : 'Streamed via GitHub Releases (Range/Seek enabled). Use the direct download buttons if a mobile browser blocks octet-stream inline playback.'}
          </div>
        </div>`;

      const vid = document.getElementById('drawer-video');
      const note = document.getElementById('drawer-video-note');
      const wrap = cinemaEl.querySelector('.drawer-video-wrap');
      const speedBtn = document.createElement('button');
      speedBtn.type = 'button';
      speedBtn.className = 'v-pill';
      speedBtn.textContent = '1×';
      speedBtn.setAttribute('aria-label', isFa ? 'سرعت پخش' : 'Playback speed');
      speedBtn.addEventListener('click', () => {
        const rates = [1, 1.25, 1.5, 2, 0.75];
        const next = rates[(rates.indexOf(vid.playbackRate) + 1) % rates.length];
        vid.playbackRate = next;
        speedBtn.textContent = next + '×';
      });
      cinemaEl.querySelector('.drawer-video-toolbar .v-btns').appendChild(speedBtn);
      const resumeKey = () => 'cosmos-film-pos:' + (vid.currentSrc || f0.url);
      vid.addEventListener('loadedmetadata', () => {
        try {
          const saved = Number(localStorage.getItem(resumeKey()));
          if (saved > 5 && vid.duration && saved < vid.duration - 10) vid.currentTime = saved;
        } catch (_) {}
      });
      let lastSave = 0;
      vid.addEventListener('timeupdate', () => {
        const nowMs = Date.now();
        if (nowMs - lastSave < 5000 || !vid.currentTime) return;
        lastSave = nowMs;
        try { localStorage.setItem(resumeKey(), String(Math.floor(vid.currentTime))); } catch (_) {}
      });
      vid.addEventListener('ended', () => { try { localStorage.removeItem(resumeKey()); } catch (_) {} });
      vid.addEventListener('waiting', () => wrap.classList.add('is-buffering'));
      ['canplay', 'playing', 'pause'].forEach(ev => vid.addEventListener(ev, () => wrap.classList.remove('is-buffering')));
      vid.addEventListener('error', () => {
        note.textContent = isFa
          ? 'پخش درون‌مرورگر متوقف شد (محدودیت مرورگر روی هدر octet-stream گیت‌هاب). لطفاً از دکمه «دانلود مستقیم» بالا استفاده کنید.'
          : 'Inline playback failed due to browser handling of octet-stream headers. Please use the direct download buttons above.';
      });
      cinemaEl.querySelectorAll('[data-film-idx]').forEach(btn => {
        btn.addEventListener('click', () => {
          const idxPick = Number(btn.dataset.filmIdx);
          const picked = ep.films[idxPick];
          if (!picked) return;
          cinemaEl.querySelectorAll('[data-film-idx]').forEach(b => b.classList.toggle('active', b === btn));
          vid.pause();
          vid.poster = idxPick === 1 ? './assets/s01e02/Sun_S01E02_NatGeo_Cover_FA.png' : idxPick === 2 ? './assets/s01e02/Astronomy_S01E02_Thumb_FA.jpg' : './images/s01e02_sun_corona.jpg';
          vid.innerHTML = `<source src="${picked.url}" type="video/mp4" />`;
          vid.load();
        });
      });
    } else {
      cinemaEl.innerHTML = `
        <img id="drawer-img" src="${ep.img}" alt="${ep.titleEn}" loading="lazy" decoding="async" />
        <span class="cinema-slot-tag" id="drawer-film-slot"></span>
        <div class="film-links" id="drawer-film-links" aria-label="Episode films"></div>`;
      document.getElementById('drawer-film-slot').textContent = (isFa && ep.filmStatusFa)
        ? ep.filmStatusFa
        : (ep.filmStatusEn || `PLATE ARCHIVE · ${ep.id}`);
    }
    document.getElementById('drawer-kicker').textContent = isFa ? ep.kickerFa : ep.kickerEn;
    document.getElementById('drawer-title').textContent = isFa ? ep.titleFa : ep.titleEn;
    document.getElementById('drawer-quote').textContent = isFa ? ep.quoteFa : ep.quoteEn;

    document.getElementById('drawer-specs').innerHTML = ep.specs.map(s => `
      <div class="spec-cell">
        <span>${isFa ? s.kFa : s.kEn}</span>
        <strong>${s.v}</strong>
      </div>
    `).join('');

    document.getElementById('drawer-sections').innerHTML = ep.sections.map(sec => `
      <div class="monograph-sec">
        <h4>${isFa ? sec.hFa : sec.hEn}</h4>
        <p>${isFa ? sec.pFa : sec.pEn}</p>
        ${sec.f ? `<div class="formula-box">${sec.f}</div>` : ''}
      </div>
    `).join('') + `
      <div class="monograph-sec">
        <p><a href="episodes/s01e0${ep.order}.html" style="color:var(--gold,#E0A358)">${isFa ? 'مقالهٔ علمی کامل این قسمت را بخوانید ↗' : 'Read the full scientific article ↗'}</a></p>
      </div>`;

    const prev = EPISODES[(idx - 1 + EPISODES.length) % EPISODES.length];
    const next = EPISODES[(idx + 1) % EPISODES.length];
    document.getElementById('drawer-prev-lbl').textContent = I18N[state.lang].prevLbl;
    document.getElementById('drawer-prev-title').textContent = isFa ? prev.titleFa : prev.titleEn;
    document.getElementById('drawer-next-lbl').textContent = I18N[state.lang].nextLbl;
    document.getElementById('drawer-next-title').textContent = isFa ? next.titleFa : next.titleEn;
    drawer.scrollTop = 0;
  }

  let lastDrawerTrigger = null;
  function openDrawer(idx) {
    lastDrawerTrigger = document.activeElement;
    populateDrawer(idx);
    drawer.classList.add('open');
    backdrop.classList.add('open');
    const closeBtn = document.getElementById('drawer-close');
    if (closeBtn) closeBtn.focus();
    playChime(659.25);
  }
  function closeDrawer() {
    const vid = document.getElementById('drawer-video');
    if (vid) vid.pause();
    drawer.classList.remove('open');
    backdrop.classList.remove('open');
    state.drawerIdx = -1;
    if (lastDrawerTrigger && typeof lastDrawerTrigger.focus === 'function') {
      lastDrawerTrigger.focus();
      lastDrawerTrigger = null;
    }
  }

  document.getElementById('drawer-close').addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', closeDrawer);
  document.getElementById('drawer-prev').addEventListener('click', () => {
    populateDrawer((state.drawerIdx - 1 + EPISODES.length) % EPISODES.length);
  });
  document.getElementById('drawer-next').addEventListener('click', () => {
    populateDrawer((state.drawerIdx + 1) % EPISODES.length);
  });
  window.addEventListener('keydown', (e) => {
    if (!drawer.classList.contains('open')) return;
    if (e.key === 'Escape') closeDrawer();
    else if (e.key === 'ArrowRight') {
      const step = state.lang === 'fa' ? -1 : 1;
      populateDrawer((state.drawerIdx + step + EPISODES.length) % EPISODES.length);
    } else if (e.key === 'ArrowLeft') {
      const step = state.lang === 'fa' ? 1 : -1;
      populateDrawer((state.drawerIdx + step + EPISODES.length) % EPISODES.length);
    }
  });

  /* -------------------------------------------------------------
     9. Language & Theme Switchers
     ------------------------------------------------------------- */
  function applyI18n() {
    const dict = I18N[state.lang];
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === 'fa' ? 'rtl' : 'ltr';
    document.getElementById('lang-toggle').textContent = state.lang === 'fa' ? 'EN' : 'FA';
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const k = el.getAttribute('data-i18n');
      if (dict[k]) el.textContent = dict[k];
    });
    const playBtn = document.getElementById('orrery-play');
    if (playBtn) playBtn.textContent = orreryState.playing ? dict.btnPause : dict.btnPlay;
    renderGallery();
    buildRailDots();
    buildOrreryPills();
    if (typeof updateScaleNote === 'function') updateScaleNote();
    updateObsHud();
    if (state.drawerIdx >= 0) populateDrawer(state.drawerIdx);
  }

  document.getElementById('lang-toggle').addEventListener('click', () => {
    state.lang = state.lang === 'fa' ? 'en' : 'fa';
    applyI18n();
  });

  document.getElementById('theme-toggle').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = state.theme;
  });

  /* -------------------------------------------------------------
     10. Shared Physics & NASA Telemetry Data for Observatory
     ------------------------------------------------------------- */
  // Keplerian elements: NASA JPL Approximate Positions of the Planets, Table 1
  // (mean ecliptic/equinox J2000, valid 1800-2050). rAU = semi-major axis a [AU],
  // e = eccentricity, incl/meanLong/longPeri/longNode in degrees, period = a^1.5 yr
  // (Kepler III, two-body). Orbit distances use an explicit power-law
  // compression so the whole system fits one viewport: display a = 9.4*a_AU^0.35.
  // Body sizes are NOT compressed: the Sun and all eight planets share ONE
  // linear scale, display radius = real radius [km] * 4.6 / 695700 km
  // (IAU nominal solar radius; planet mean radii from NASA planetary fact
  // sheets), so every Sun/planet and planet/planet size ratio is the real one.
  // Labels, selection rings and click proxies are locators only, not bodies.
  // Scale modes. Distance: 'compressed' = display a = 9.4 * a_AU^0.35 (explicit
  // power-law compression, stated on screen); 'true' = display a = 9.4 * a_AU,
  // i.e. every distance ratio is the real linear ratio (Earth orbit = 9.4 units).
  // Size: Sun + 8 planets always share one true linear size scale. Small bodies
  // would be sub-pixel at that scale, so 'locator' enlarges only them to a minimum
  // marker size and the HUD states the exact enlargement factor per body;
  // 'true' removes even that. Orbital speed ratios are always Kepler III (n=a^-1.5).
  let orreryScale = { dist: 'compressed', size: 'locator', small: true, pop: true, bounds: true };
  let applyOrreryScale = null;   // set by the Three.js scene
  let applyOrreryLayers = null;  // set by the Three.js scene
  function displayA(aAU) {
    if (!aAU || aAU <= 0) return 0;
    return orreryScale.dist === 'true' ? 9.4 * aAU : 9.4 * Math.pow(aAU, 0.35);
  }
  function maxCamDist() { return orreryScale.dist === 'true' ? 1600000 : 1500; }
  function defaultOrreryDist() { return orreryScale.dist === 'true' ? 430 : 86; }
  const SUN_DISPLAY_RADIUS = 4.6;
  const realRadius = (km) => km * SUN_DISPLAY_RADIUS / 695700;
  const SOLAR_BODIES = [
    { id: 'sun',     nameFa: 'خورشید (G2V)',       nameEn: 'Sun (G2V)',        rAU: 0.0,   a: 0.0,  e: 0.0,    speed: 0.0,   radius: realRadius(695700), color: '#E0A358', tilt: '7.25°',  light: '00:00',  descFa: 'راکتور همجوشی هیدروژن در مرکز منظومه با ۹۹.۸۶٪ از کل جرم.', descEn: 'Central fusion reactor holding 99.86% of total Solar System mass.' },
    { id: 'mercury', nameFa: 'عطارد',              nameEn: 'Mercury',          rAU: 0.38709927, a: 6.74,  e: 0.20563593, period: 0.2408, radius: realRadius(2439.7), color: '#B7A99A', tilt: '0.03°',  light: '03:13',  incl: 7.00497902, meanLong: 252.2503235, longPeri: 77.45779628, longNode: 48.33076593, descFa: 'نزدیک‌ترین سیاره با خروج از مرکز مداری بالا و هسته آهنی بزرگ.', descEn: 'Innermost world with pronounced eccentricity and an oversized iron core.' },
    { id: 'venus',   nameFa: 'زهره',               nameEn: 'Venus',            rAU: 0.72333566, a: 8.39,  e: 0.00677672, period: 0.6152, radius: realRadius(6051.8), color: '#D8C39E', tilt: '177.4°', light: '06:01',  incl: 3.39467605, meanLong: 181.9790995, longPeri: 131.60246718, longNode: 76.67984255, descFa: 'چرخش معکوس در زیر جوّ غلیظ دی‌اکسید کربن با اثر گلخانه‌ای مهارنشدنی.', descEn: 'Retrograde spin beneath a runaway CO₂ blanket at 92 bar surface pressure.' },
    { id: 'earth',   nameFa: 'زمین + ماه',         nameEn: 'Earth + Moon',     rAU: 1.00000261, a: 9.40,  e: 0.01671123, period: 1.0, radius: realRadius(6371), color: '#5E9AC7', tilt: '23.44°', light: '08:19',  incl: -1.531e-05, meanLong: 100.46457166, longPeri: 102.93768193, longNode: 0.0, descFa: 'تنها زیستگاه شناخته‌شده با سپر مغناطیسی پایدار و هاله فرسنل آبی.', descEn: 'Ocean refuge shielded by a dipole magnetosphere and blue Fresnel limb.' },
    { id: 'jwst',    nameFa: 'تلسکوپ JWST @ L2',   nameEn: 'JWST @ L2',        rAU: 1.0100782, a: 9.43,e: 0.01671123, period: 1.0, radius: 0.22, color: '#F0C76B', tilt: 'Sunshield', light: '08:24', incl: 0.0, meanLong: 100.46457166, longPeri: 102.93768193, longNode: 0.0, descFa: 'دقیقاً بین مدار زمین و مریخ (نقطه لاگرانژی L2 در فاصله ۱.۵ میلیون کیلومتری).', descEn: 'Anchored strictly between Earth and Mars orbits at anti-sunward L2 (1.5M km).' },
    { id: 'mars',    nameFa: 'مریخ',               nameEn: 'Mars',             rAU: 1.52371034, a: 10.89, e: 0.0933941, period: 1.8808, radius: realRadius(3389.5), color: '#C47B5B', tilt: '25.19°', light: '12:40',  incl: 1.84969142, meanLong: -4.55343205, longPeri: -23.94362959, longNode: 49.55953891, descFa: 'سیاره سرخ با دره‌های چهارهزار کیلومتری و خروج از مرکز محسوس.', descEn: 'Red world of ancient river deltas and a distinctly eccentric orbit.' },
    { id: 'jupiter', nameFa: 'مشتری',              nameEn: 'Jupiter',          rAU: 5.202887, a: 16.74, e: 0.04838624, period: 11.8677, radius: realRadius(69911), color: '#D1B38D', tilt: '3.13°',  light: '43:16',  incl: 1.30439695, meanLong: 34.39644051, longPeri: 14.72847983, longNode: 100.47390909, descFa: 'بزرگ‌ترین سیاره منظومه با جرم بیش از دو برابر تمامی سیارات دیگر.', descEn: 'Giant shepherd holding more than twice the mass of all other planets combined.' },
    { id: 'saturn',  nameFa: 'زحل و حلقه‌ها',       nameEn: 'Saturn & Rings',   rAU: 9.53667594, a: 20.70, e: 0.05386179, period: 29.4507, radius: realRadius(58232), color: '#C8B899', tilt: '26.73°', light: '79:19',  incl: 2.48599187, meanLong: 49.95424423, longPeri: 92.59887831, longNode: 113.66242448, descFa: 'سیستم حلقه‌های یخی چندلایه با شکاف کاسینی و سایه واقعی روی حلقه‌ها.', descEn: 'Multi-band icy ring architecture sculpted by Mimas resonance and Cassini shadow.' },
    { id: 'uranus',  nameFa: 'اورانوس',            nameEn: 'Uranus',           rAU: 19.18916464, a: 26.44, e: 0.04725744, period: 84.059, radius: realRadius(25362), color: '#8CC4CF', tilt: '97.77°', light: '159:35', incl: 0.77263783, meanLong: 313.23810451, longPeri: 170.9542763, longNode: 74.01692503, descFa: 'غول یخی که تقریباً به‌صورت افقی در مدار خود می‌غلتد.', descEn: 'Ice giant rolling nearly sideways on its orbital plane.' },
    { id: 'neptune', nameFa: 'نپتون',              nameEn: 'Neptune',          rAU: 30.06992276, a: 30.94, e: 0.00859048, period: 164.8916, radius: realRadius(24622), color: '#6E95BA', tilt: '28.32°', light: '250:05', incl: 1.77004347, meanLong: -55.12002969, longPeri: 44.96476227, longNode: 131.78422574, descFa: 'دورترین سیاره اصلی با تندبادهای مافوق‌صوت ۲۱۰۰ کیلومتری.', descEn: 'Outer sapphire sentinel driven by supersonic 2,100 km/h methane winds.' }
  ];

  // Small bodies: osculating Keplerian elements from NASA JPL Small-Body
  // Database (SBDB API, retrieved 2026-12-30; epoch JD per body, equinox J2000),
  // propagated two-body to the J2000 epoch of the planet elements above
  // (meanLong = longPeri + M_epoch + n*(2451545.0 - epoch)). Diameters: NASA
  // dwarf-planet pages for the five recognised dwarfs; mission/literature mean
  // diameters otherwise, diaApprox=true where the value is an estimate and
  // radiusKm=null (نامشخص) where no reliable diameter exists - never invented.
  // Bernardinelli-Bernstein (a ~ 61,265 AU, aphelion ~ 122,500 AU) is the
  // farthest-aphelion bound body in the set, inside the Sun's Hill sphere.
  const SMALL_BODIES = [
    { id: 'ceres', nameFa: 'سرس', nameEn: 'Ceres', catFa: 'سیاره کوتوله · کمربند سیارکی', catEn: 'Dwarf planet · asteroid belt', rAU: 2.7655526, e: 0.079692295, period: 4.5991003, radiusKm: 469.7, diaApprox: false, color: '#B8AFA2', tilt: 'نامشخص', incl: 10.588028, meanLong: -1641.2544, longPeri: 153.54284, longNode: 80.248627, qAU: 2.5451594, QAU: 2.9859458, epochJD: 2461200.5 },
    { id: 'vesta', nameFa: 'وستا', nameEn: 'Vesta', catFa: 'کمربند سیارکی', catEn: 'Asteroid belt', rAU: 2.361366, e: 0.090203744, period: 3.6286489, radiusKm: 262.7, diaApprox: false, color: '#C9B18C', tilt: 'نامشخص', incl: 7.1439255, meanLong: -2286.251, longPeri: 255.16994, longNode: 103.70129, qAU: 2.1483619, QAU: 2.57437, epochJD: 2461200.5 },
    { id: 'pallas', nameFa: 'پالاس', nameEn: 'Pallas', catFa: 'کمربند سیارکی', catEn: 'Asteroid belt', rAU: 2.769559, e: 0.2307001, period: 4.6090979, radiusKm: 256, diaApprox: true, color: '#A9B4BC', tilt: 'نامشخص', incl: 34.932793, meanLong: -1326.6221, longPeri: 483.85654, longNode: 172.88662, qAU: 2.1306215, QAU: 3.4084966, epochJD: 2461200.5 },
    { id: 'hygiea', nameFa: 'هایجیئا', nameEn: 'Hygiea', catFa: 'کمربند سیارکی', catEn: 'Asteroid belt', rAU: 3.150974, e: 0.10670927, period: 5.5932887, radiusKm: 217, diaApprox: true, color: '#8E9AA3', tilt: 'نامشخص', incl: 3.8295299, meanLong: -853.84173, longPeri: 595.54413, longNode: 283.11989, qAU: 2.8147359, QAU: 3.4872122, epochJD: 2461200.5 },
    { id: 'juno', nameFa: 'یونو', nameEn: 'Juno', catFa: 'کمربند سیارکی', catEn: 'Asteroid belt', rAU: 2.6709895, e: 0.25569998, period: 4.3652415, radiusKm: 123, diaApprox: true, color: '#C2A37E', tilt: 'نامشخص', incl: 12.986592, meanLong: -1499.6317, longPeri: 417.70667, longNode: 169.8116, qAU: 1.9880175, QAU: 3.3539615, epochJD: 2461200.5 },
    { id: 'eros', nameFa: 'اروس', nameEn: 'Eros', catFa: 'نزدیک زمین', catEn: 'Near-Earth', rAU: 1.4582437, e: 0.22287796, period: 1.7609425, radiusKm: 8.4, diaApprox: true, color: '#C08A5E', tilt: 'نامشخص', incl: 10.828544, meanLong: -4858.5305, longPeri: 483.1861, longNode: 304.26797, qAU: 1.1332333, QAU: 1.7832541, epochJD: 2461200.5 },
    { id: 'bennu', nameFa: 'بنو', nameEn: 'Bennu', catFa: 'نزدیک زمین', catEn: 'Near-Earth', rAU: 1.126391, e: 0.20374508, period: 1.1954565, radiusKm: 0.245, diaApprox: false, color: '#7E7A72', tilt: 'نامشخص', incl: 6.0349438, meanLong: -3142.2856, longPeri: 68.283927, longNode: 2.0608662, qAU: 0.8968944, QAU: 1.3558877, epochJD: 2455562.5 },
    { id: 'apophis', nameFa: 'آپوفیس', nameEn: 'Apophis', catFa: 'نزدیک زمین', catEn: 'Near-Earth', rAU: 0.92235922, e: 0.19114923, period: 0.8858295, radiusKm: 0.185, diaApprox: true, color: '#B09A7A', tilt: 'نامشخص', incl: 3.3409969, meanLong: -10237.174, longPeri: 330.57322, longNode: 203.89365, qAU: 0.74605097, QAU: 1.0986675, epochJD: 2461200.5 },
    { id: 'hektor', nameFa: 'هکتور', nameEn: 'Hektor', catFa: 'تروجان مشتری L4', catEn: 'Jupiter Trojan L4', rAU: 5.2769861, e: 0.024344892, period: 12.12213, radiusKm: 112.5, diaApprox: true, color: '#A67C5B', tilt: 'نامشخص', incl: 18.147152, meanLong: -236.05014, longPeri: 524.09071, longNode: 342.80185, qAU: 5.1485184, QAU: 5.4054538, epochJD: 2461200.5 },
    { id: 'patroclus', nameFa: 'پاتروکلوس', nameEn: 'Patroclus', catFa: 'تروجان مشتری L5', catEn: 'Jupiter Trojan L5', rAU: 5.2059752, e: 0.13914679, period: 11.878269, radiusKm: 70, diaApprox: true, color: '#96755A', tilt: 'نامشخص', incl: 22.063591, meanLong: -389.30904, longPeri: 353.18742, longNode: 44.349688, qAU: 4.4815804, QAU: 5.9303699, epochJD: 2461200.5 },
    { id: 'achilles', nameFa: 'آخیلوس', nameEn: 'Achilles', catFa: 'تروجان مشتری L4', catEn: 'Jupiter Trojan L4', rAU: 5.215907, e: 0.14811752, period: 11.912276, radiusKm: 67.5, diaApprox: true, color: '#8F7A63', tilt: 'نامشخص', incl: 10.315073, meanLong: -254.72628, longPeri: 450.84453, longNode: 316.52989, qAU: 4.4433398, QAU: 5.9884742, epochJD: 2461200.5 },
    { id: 'chiron', nameFa: 'کایرون', nameEn: 'Chiron', catFa: 'سنتور', catEn: 'Centaur', rAU: 13.684268, e: 0.37976563, period: 50.621189, radiusKm: 109, diaApprox: true, color: '#9DB3B8', tilt: 'نامشخص', incl: 6.9305745, meanLong: 577.30877, longPeri: 548.58396, longNode: 209.29613, qAU: 8.4874531, QAU: 18.881082, epochJD: 2461200.5 },
    { id: 'chariklo', nameFa: 'کاریکلو', nameEn: 'Chariklo', catFa: 'سنتور حلقه‌دار', catEn: 'Ringed centaur', rAU: 15.734373, e: 0.17081959, period: 62.412873, radiusKm: 151, diaApprox: true, color: '#B7A6C9', tilt: 'نامشخص', incl: 23.431904, meanLong: 519.29547, longPeri: 541.6835, longNode: 300.47689, qAU: 13.046634, QAU: 18.422112, epochJD: 2461200.5 },
    { id: 'pholus', nameFa: 'فولوس', nameEn: 'Pholus', catFa: 'سنتور', catEn: 'Centaur', rAU: 20.289654, e: 0.5746873, period: 91.392798, radiusKm: 92.5, diaApprox: true, color: '#C98A6B', tilt: 'نامشخص', incl: 24.760688, meanLong: 506.43986, longPeri: 474.0673, longNode: 119.28639, qAU: 8.6294477, QAU: 31.949861, epochJD: 2461200.5 },
    { id: 'nessus', nameFa: 'نسوس', nameEn: 'Nessus', catFa: 'سنتور', catEn: 'Centaur', rAU: 24.505116, e: 0.51838686, period: 121.3068, radiusKm: 35, diaApprox: true, color: '#A88F7D', tilt: 'نامشخص', incl: 15.654598, meanLong: 225.31527, longPeri: 201.61511, longNode: 31.257045, qAU: 11.801986, QAU: 37.208247, epochJD: 2461200.5 },
    { id: 'pluto', nameFa: 'پلوتو', nameEn: 'Pluto', catFa: 'سیاره کوتوله · کویپر', catEn: 'Dwarf planet · Kuiper', rAU: 39.588629, e: 0.25183788, period: 249.08966, radiusKm: 1188.3, diaApprox: false, color: '#D8B48F', tilt: 'نامشخص', incl: 17.147711, meanLong: 238.77189, longPeri: 224.00139, longNode: 110.29238, qAU: 29.618713, QAU: 49.558546, epochJD: 2457588.5 },
    { id: 'haumea', nameFa: 'هائومیا', nameEn: 'Haumea', catFa: 'سیاره کوتوله · کویپر', catEn: 'Dwarf planet · Kuiper', rAU: 43.06029, e: 0.19444301, period: 282.56309, radiusKm: 797.5, diaApprox: true, color: '#E8E4DA', tilt: 'نامشخص', incl: 28.208474, meanLong: 552.00769, longPeri: 362.4766, longNode: 121.78606, qAU: 34.687518, QAU: 51.433063, epochJD: 2461200.5 },
    { id: 'makemake', nameFa: 'ماکی‌ماکی', nameEn: 'Makemake', catFa: 'سیاره کوتوله · کویپر', catEn: 'Dwarf planet · Kuiper', rAU: 45.570933, e: 0.158889, period: 307.63226, radiusKm: 715, diaApprox: true, color: '#D9A679', tilt: 'نامشخص', incl: 29.027856, meanLong: 515.39033, longPeri: 376.38711, longNode: 79.294834, qAU: 38.330213, QAU: 52.811653, epochJD: 2461200.5 },
    { id: 'quaoar', nameFa: 'کوائوآر', nameEn: 'Quaoar', catFa: 'نامزد سیاره کوتوله · کویپر', catEn: 'Dwarf candidate · Kuiper', rAU: 43.156176, e: 0.035200193, period: 283.50742, radiusKm: 555, diaApprox: true, color: '#C9B8A3', tilt: 'نامشخص', incl: 7.9915758, meanLong: 611.40978, longPeri: 352.12817, longNode: 188.91912, qAU: 41.637071, QAU: 44.675282, epochJD: 2461200.5 },
    { id: 'orcus', nameFa: 'اورکوس', nameEn: 'Orcus', catFa: 'نامزد سیاره کوتوله · پلوتینو', catEn: 'Dwarf candidate · plutino', rAU: 39.376865, e: 0.22052406, period: 247.09372, radiusKm: 455, diaApprox: true, color: '#BFC5CC', tilt: 'نامشخص', incl: 20.55681, meanLong: 492.55726, longPeri: 341.97384, longNode: 268.40535, qAU: 30.693319, QAU: 48.060412, epochJD: 2461200.5 },
    { id: 'salacia', nameFa: 'سالاسیا', nameEn: 'Salacia', catFa: 'نامزد سیاره کوتوله · کویپر', catEn: 'Dwarf candidate · Kuiper', rAU: 42.055212, e: 0.10460398, period: 272.72801, radiusKm: 423, diaApprox: true, color: '#AFC2C9', tilt: 'نامشخص', incl: 23.927199, meanLong: 689.01572, longPeri: 589.23165, longNode: 280.25434, qAU: 37.65607, QAU: 46.454355, epochJD: 2461200.5 },
    { id: 'varda', nameFa: 'واردا', nameEn: 'Varda', catFa: 'نامزد سیاره کوتوله · کویپر', catEn: 'Dwarf candidate · Kuiper', rAU: 45.553793, e: 0.1422792, period: 307.45872, radiusKm: 370, diaApprox: true, color: '#CBB7A0', tilt: 'نامشخص', incl: 21.51272, meanLong: 615.25886, longPeri: 368.91954, longNode: 184.07619, qAU: 39.072436, QAU: 52.03515, epochJD: 2461200.5 },
    { id: 'ixion', nameFa: 'ایکسیون', nameEn: 'Ixion', catFa: 'پلوتینو', catEn: 'Plutino', rAU: 39.346465, e: 0.24356093, period: 246.80763, radiusKm: null, diaApprox: true, color: '#B59A7E', tilt: 'نامشخص', incl: 19.662515, meanLong: 628.11229, longPeri: 371.70316, longNode: 71.080826, qAU: 29.763203, QAU: 48.929726, epochJD: 2461200.5 },
    { id: 'varuna', nameFa: 'وارونا', nameEn: 'Varuna', catFa: 'کویپر کلاسیک', catEn: 'Classical Kuiper', rAU: 43.200023, e: 0.051615437, period: 283.9396, radiusKm: 327, diaApprox: true, color: '#A8B8C4', tilt: 'نامشخص', incl: 17.140544, meanLong: 452.72666, longPeri: 370.57481, longNode: 97.215834, qAU: 40.970235, QAU: 45.429811, epochJD: 2461200.5 },
    { id: 'albion', nameFa: 'آلبیون', nameEn: 'Albion', catFa: 'کویپر کلاسیک', catEn: 'Classical Kuiper', rAU: 44.13128, e: 0.071155761, period: 293.17018, radiusKm: null, diaApprox: true, color: '#93A7B5', tilt: 'نامشخص', incl: 2.1879864, meanLong: 369.67863, longPeri: 365.88139, longNode: 359.50242, qAU: 40.991085, QAU: 47.271475, epochJD: 2461200.5 },
    { id: 'arrokoth', nameFa: 'آروکوت', nameEn: 'Arrokoth', catFa: 'کویپر کلاسیک سرد', catEn: 'Cold classical Kuiper', rAU: 44.052578, e: 0.035557176, period: 292.38629, radiusKm: 15.5, diaApprox: true, color: '#C08B66', tilt: 'نامشخص', incl: 2.4506139, meanLong: 626.32459, longPeri: 347.88847, longNode: 159.03773, qAU: 42.486193, QAU: 45.618964, epochJD: 2461200.5 },
    { id: 'eris', nameFa: 'اریس', nameEn: 'Eris', catFa: 'سیاره کوتوله · دیسک پراکنده', catEn: 'Dwarf planet · scattered disc', rAU: 67.933947, e: 0.43823853, period: 559.92553, radiusKm: 1163, diaApprox: false, color: '#D9D9D9', tilt: 'نامشخص', incl: 43.925828, meanLong: 381.57806, longPeri: 186.79969, longNode: 36.00477, qAU: 38.162674, QAU: 97.70522, epochJD: 2461200.5 },
    { id: 'gonggong', nameFa: 'گونگ‌گونگ', nameEn: 'Gonggong', catFa: 'نامزد سیاره کوتوله · دیسک پراکنده', catEn: 'Dwarf candidate · scattered', rAU: 66.866666, e: 0.504251, period: 546.78237, radiusKm: 615, diaApprox: true, color: '#C97B5A', tilt: 'نامشخص', incl: 30.899067, meanLong: 637.72153, longPeri: 543.4616, longNode: 336.83832, qAU: 33.149083, QAU: 100.58425, epochJD: 2461200.5 },
    { id: 'deedee', nameFa: 'دی‌دی', nameEn: 'DeeDee', catFa: 'دیسک پراکنده', catEn: 'Scattered disc', rAU: 109.73011, e: 0.64907874, period: 1149.4465, radiusKm: 317.5, diaApprox: true, color: '#B8A8C9', tilt: 'نامشخص', incl: 26.77643, meanLong: 475.40097, longPeri: 159.94405, longNode: 131.21028, qAU: 38.50663, QAU: 180.9536, epochJD: 2461200.5 },
    { id: 'farout', nameFa: 'فاراوت', nameEn: 'Farout', catFa: 'دیسک پراکنده', catEn: 'Scattered disc', rAU: 81.907208, e: 0.52448223, period: 741.28154, radiusKm: null, diaApprox: true, color: '#C4B49A', tilt: 'نامشخص', incl: 24.171461, meanLong: 410.62692, longPeri: 262.13546, longNode: 245.27298, qAU: 38.948333, QAU: 124.86608, epochJD: 2461200.5 },
    { id: 'farfarout', nameFa: 'فارفاراوت', nameEn: 'FarFarOut', catFa: 'دیسک پراکنده · دورترین جرم مشاهده‌شده', catEn: 'Scattered · farthest observed', rAU: 80.178221, e: 0.65544566, period: 717.93417, radiusKm: null, diaApprox: true, color: '#D8C9A8', tilt: 'نامشخص', incl: 18.674897, meanLong: 477.90056, longPeri: 300.07788, longNode: 68.356497, qAU: 27.625754, QAU: 132.73069, epochJD: 2458539.5 },
    { id: 'vp113', nameFa: '2012 VP113', nameEn: '2012 VP113', catFa: 'جداافتاده', catEn: 'Detached', rAU: 267.52099, e: 0.69855894, period: 4375.5917, radiusKm: null, diaApprox: true, color: '#C9A0B4', tilt: 'نامشخص', incl: 24.001792, meanLong: 386.83722, longPeri: 385.17785, longNode: 90.89262, qAU: 80.641811, QAU: 454.40016, epochJD: 2461200.5 },
    { id: 'sedna', nameFa: 'سدنا', nameEn: 'Sedna', catFa: 'جداافتاده · ابر اورت درونی', catEn: 'Detached · inner Oort', rAU: 543.71953, e: 0.85988246, period: 12678.34, radiusKm: null, diaApprox: true, color: '#D96C4A', tilt: 'نامشخص', incl: 11.925276, meanLong: 813.45002, longPeri: 455.60494, longNode: 144.50617, qAU: 76.184644, QAU: 1011.2544, epochJD: 2461200.5 },
    { id: 'leleakuhonua', nameFa: 'لله‌آکوهونوآ', nameEn: 'Leleakuhonua', catFa: 'جداافتاده · دورترین مدار شناخته‌شده', catEn: 'Detached · farthest known orbit', rAU: 1344.9054, e: 0.95190532, period: 49321.65, radiusKm: null, diaApprox: true, color: '#E0B48C', tilt: 'نامشخص', incl: 11.678871, meanLong: 778.78941, longPeri: 419.36379, longNode: 301.13443, qAU: 64.682795, QAU: 2625.128, epochJD: 2461200.5 },
    { id: 'encke', nameFa: 'انکه', nameEn: 'Encke', catFa: 'دنباله‌دار دوره‌ای', catEn: 'Periodic comet', rAU: 2.2182116, e: 0.84708577, period: 3.3037294, radiusKm: 2.4, diaApprox: true, color: '#C9D8D2', tilt: 'نامشخص', incl: 11.342901, meanLong: -2072.7214, longPeri: 521.29409, longNode: 334.01355, qAU: 0.33919613, QAU: 4.0972271, epochJD: 2460750.5 },
    { id: 'cg67p', nameFa: 'چوریوموف–گراسیمنکو', nameEn: '67P/C-G', catFa: 'دنباله‌دار خانواده مشتری', catEn: 'Jupiter-family comet', rAU: 3.4622495, e: 0.64090813, period: 6.4422495, radiusKm: 1.95, diaApprox: true, color: '#B5A58E', tilt: 'نامشخص', incl: 7.0402949, meanLong: -809.51222, longPeri: 62.933823, longNode: 50.135574, qAU: 1.2432656, QAU: 5.6812333, epochJD: 2457305.5 },
    { id: 'schwassmann', nameFa: 'شواسمان–واخمان', nameEn: '29P/S-W', catFa: 'دنباله‌دار سنتوری', catEn: 'Centaur comet', rAU: 6.0459766, e: 0.044798145, period: 14.86619, radiusKm: 30, diaApprox: true, color: '#BFD4D8', tilt: 'نامشخص', incl: 9.3647714, meanLong: -104.01514, longPeri: 363.05362, longNode: 312.39092, qAU: 5.775128, QAU: 6.3168251, epochJD: 2459866.5 },
    { id: 'halley', nameFa: 'هالی', nameEn: 'Halley', catFa: 'دنباله‌دار دوره‌ای', catEn: 'Periodic comet', rAU: 17.928635, e: 0.967936, period: 75.913819, radiusKm: 5.5, diaApprox: true, color: '#AEE2E8', tilt: 'نامشخص', incl: 162.19053, meanLong: 597.23069, longPeri: 171.34038, longNode: 59.098947, qAU: 0.57486383, QAU: 35.282406, epochJD: 2439875.5 },
    { id: 'hale-bopp', nameFa: 'هیل–باپ', nameEn: 'Hale-Bopp', catFa: 'دنباله‌دار بلنددوره', catEn: 'Long-period comet', rAU: 177.43338, e: 0.994981, period: 2363.4858, radiusKm: 30, diaApprox: true, color: '#D8ECF2', tilt: 'نامشخص', incl: 89.287594, meanLong: 413.56838, longPeri: 413.14809, longNode: 282.73342, qAU: 0.89053766, QAU: 353.97623, epochJD: 2459837.5 },
    { id: 'bernardinelli', nameFa: 'برناردینلی–برنشتاین', nameEn: 'Bernardinelli-Bernstein', catFa: 'دنباله‌دار ابر اورت', catEn: 'Oort-cloud comet', rAU: 61265.162, e: 0.99982143, period: 15164230, radiusKm: 68.5, diaApprox: true, color: '#C9DDE8', tilt: 'نامشخص', incl: 95.432411, meanLong: 876.20885, longPeri: 516.20959, longNode: 189.90291, qAU: 10.940085, QAU: 122519.38, epochJD: 2459716.5 },
  ];
  const DWARF_IDS = ['ceres','pluto','eris','haumea','makemake'];
  const CANDIDATE_IDS = ['gonggong','quaoar','orcus','salacia','varda'];
  const COMET_IDS = ['encke','cg67p','schwassmann','halley','hale-bopp','bernardinelli'];
  const MAJOR_LABEL_IDS = ['ceres','pluto','eris','haumea','makemake','sedna','halley','chariklo','chiron','leleakuhonua','bernardinelli','farfarout','gonggong'];
  SMALL_BODIES.forEach(b => {
    b.small = true;
    b.a = displayA(b.rAU);
    b.radius = b.radiusKm ? realRadius(b.radiusKm) : 0.09; // unknown size: locator base only
    b.descFa = b.catFa + ' · حضیض ' + b.qAU.toFixed(3) + ' AU · اوج ' + (b.QAU >= 100 ? Math.round(b.QAU).toLocaleString('en-US') : b.QAU.toFixed(2)) + ' AU';
    b.descEn = b.catEn + ' · perihelion ' + b.qAU.toFixed(3) + ' AU · aphelion ' + (b.QAU >= 100 ? Math.round(b.QAU).toLocaleString('en-US') : b.QAU.toFixed(2)) + ' AU';
  });
  SOLAR_BODIES.push(...SMALL_BODIES);
  // Minimum on-screen marker radius in 'locator' size mode (display units)
  function locatorMinRadius(b) {
    if (DWARF_IDS.includes(b.id)) return 0.15;
    if (CANDIDATE_IDS.includes(b.id)) return 0.135;
    if (COMET_IDS.includes(b.id)) return 0.10;
    return 0.11;
  }
  function displayRadiusFor(b) {
    if (!b.small || orreryScale.size === 'true') return b.radius;
    return Math.max(b.radius, locatorMinRadius(b));
  }
  function sizeExaggeration(b) {
    if (!b.small) return 1;
    if (!b.radiusKm) return null; // نامشخص
    return displayRadiusFor(b) / b.radius;
  }

  // Vis-viva velocity in km/s: v = sqrt(GM(2/r - 1/a)), GM_sun based,
  // normalised so a circular 1 AU orbit gives 29.7847 km/s.
  function visVivaKmS(rAU, aAU) {
    if (aAU <= 0 || rAU <= 0) return 0;
    return 29.7847 * Math.sqrt(Math.max(0.01, (2 / rAU) - (1 / aAU)));
  }

  // ---- Keplerian motion (all three laws, solved - not faked) ----
  // Law III: mean motion n = a^-1.5 (Earth = 1), so period P = a^1.5 years.
  // Law II:  mean anomaly M advances uniformly; eccentric anomaly E solves
  //          Kepler's equation M = E - e*sinE (Newton iteration), so the
  //          body genuinely speeds up at perihelion and slows at aphelion.
  // Law I:   position on the ellipse with the Sun at the focus,
  //          x' = a(cosE - e), y' = a*sqrt(1-e^2)*sinE, then rotated by
  //          argument of perihelion, inclination and node (JPL formulae).
  const DEG = Math.PI / 180;
  function solveKeplerE(M, e) {
    let m = ((M + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
    if (e > 0.8) {
      // High-eccentricity comets / detached bodies (Hale-Bopp e=0.995,
      // Bernardinelli-Bernstein e=0.99982): Newton alone can diverge near
      // perihelion, so bracket E in [-pi, pi] and bisect to machine precision.
      let lo = -Math.PI, hi = Math.PI;
      for (let i = 0; i < 60; i++) {
        const mid = (lo + hi) / 2;
        if (mid - e * Math.sin(mid) < m) lo = mid; else hi = mid;
      }
      return (lo + hi) / 2;
    }
    let E = m + e * Math.sin(m);
    for (let i = 0; i < 8; i++) {
      E -= (E - e * Math.sin(E) - m) / (1 - e * Math.cos(E));
    }
    return E;
  }
  // Display-space point for eccentric anomaly E (Three.js coords: y = ecliptic north)
  function keplerPoint(b, E) {
    if (b.rAU) b.a = displayA(b.rAU); // honour current distance-scale mode
    const xp = b.a * (Math.cos(E) - b.e);
    const yp = b.a * Math.sqrt(1 - b.e * b.e) * Math.sin(E);
    const w = (b.longPeri - b.longNode) * DEG;   // argument of perihelion
    const Om = b.longNode * DEG;                 // longitude of ascending node
    const I = b.incl * DEG;                      // inclination to ecliptic
    const cw = Math.cos(w), sw = Math.sin(w), cO = Math.cos(Om), sO = Math.sin(Om), cI = Math.cos(I), sI = Math.sin(I);
    const xe = (cw * cO - sw * sO * cI) * xp + (-sw * cO - cw * sO * cI) * yp;
    const ye = (cw * sO + sw * cO * cI) * xp + (-sw * sO + cw * cO * cI) * yp;
    const ze = (sw * sI) * xp + (cw * sI) * yp;
    return { x: xe, y: ze, z: -ye };
  }
  function keplerStateAtM(b, M) {
    const E = solveKeplerE(M, b.e);
    const pt = keplerPoint(b, E);
    return { ...pt, E, M, rAU: b.rAU * (1 - b.e * Math.cos(E)) };
  }
  // earthAdvance = Earth's mean-anomaly advance [rad] since J2000 epoch;
  // each body advances by n = a^-1.5 times that (Kepler III).
  function keplerState(b, earthAdvance) {
    const M0 = (b.meanLong - b.longPeri) * DEG;
    return keplerStateAtM(b, M0 + earthAdvance * Math.pow(b.rAU / 1.00000261, -1.5)); // n relative to Earth
  }
  function fmtLightTime(rAU) {
    const sec = rAU * 499.004783836; // 1 AU / c in seconds
    if (sec >= 86400 * 365.256) return (sec / (86400 * 365.256)).toFixed(2) + ' ly';
    if (sec >= 86400) return (sec / 86400).toFixed(1) + ' d';
    if (sec >= 3600) return (sec / 3600).toFixed(2) + ' h';
    const s = Math.round(sec);
    return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  }
  function fmtPeriod(p) {
    if (p < 1) return Math.round(p * 365.256) + ' d';
    if (p >= 1000) return Math.round(p).toLocaleString('en-US') + ' yr';
    return p.toFixed(p < 10 ? 2 : 1) + ' yr';
  }

  let sunState = { cutaway: 0.48, photonSpeed: 1.0 };
  let orreryState = { playing: true, speed: 0.9, selectedId: 'jwst', angle: 0 }; // angle = Earth mean-anomaly advance since J2000
  let lcState = { released: false, elapsedSec: 0, waveR: 0, hit: { mercury: false, venus: false, earth: false, mars: false } };
  let camState = { yaw: 0.55, pitch: 0.42, targetYaw: 0.55, targetPitch: 0.42, dist: 24, targetDist: 24,
    tx: 0, ty: 0, tz: 0,                 // smoothed look-at target (world)
    panX: 0, panY: 0, panZ: 0,           // user pan offset from the target
    focusId: null, focusLevel: 0,        // 0 system, 1 region, 2 body, 3 close, 4 surface
    velYaw: 0, velPitch: 0,              // drag inertia
    transition: null,                    // {t, dur, fromX,fromY,fromZ, fromDist, toDist}
    suppressClickUntil: 0 };
  const FOCUS_LEVEL_FA = ['نمای کل منظومه', 'نمای منطقه', 'نمای جرم', 'نمای نزدیک', 'نمای سطح'];
  const FOCUS_LEVEL_EN = ['System view', 'Region view', 'Body view', 'Close view', 'Surface view'];
  function focusBodyData() {
    return camState.focusId ? SOLAR_BODIES.find(b => b.id === camState.focusId) : null;
  }
  // Camera distance for each zoom level, scaled by the body's on-screen
  // radius so every body - Jupiter or Bennu - fills the frame the same way.
  function focusDistFor(b, level) {
    if (b.id === 'sun') return [defaultOrreryDist(), 38, 20, 11.5, 7.2][level] || 20;
    const r = b.id === 'jwst' ? 0.46 : displayRadiusFor(b);
    if (level <= 0) return defaultOrreryDist();
    if (level === 1) return Math.max(3.2, Math.min(260, displayA(b.rAU) * 0.55 + r * 8));
    if (level === 2) return Math.max(0.9, Math.min(20, r * 30));
    if (level === 3) return Math.max(0.26, Math.min(7, r * 9));
    return Math.max(0.085, Math.min(3.2, r * 3.2));
  }
  function minCamDist() {
    const b = focusBodyData();
    return b ? focusDistFor(b, 4) * 0.55 : 0.35;
  }
  function updateFocusStatus() {
    const el = document.getElementById('focus-status');
    if (!el) return;
    const b = focusBodyData();
    const isFa = state.lang === 'fa';
    el.textContent = b
      ? (isFa ? 'قفل روی ' + b.nameFa + ' · ' + FOCUS_LEVEL_FA[camState.focusLevel] + ' (' + camState.focusLevel + '/۴)'
              : 'Locked on ' + b.nameEn + ' · ' + FOCUS_LEVEL_EN[camState.focusLevel] + ' (' + camState.focusLevel + '/4)')
      : (isFa ? 'نمای کل منظومه · روی هر جرم کلیک کنید تا دوربین رویش قفل شود'
              : 'System view · click any body to lock the camera on it');
    const fz = document.getElementById('focus-zoom');
    if (fz) fz.textContent = isFa
      ? (camState.focusLevel >= 4 ? 'برگشت به نمای منطقه' : 'زوم عمیق‌تر روی جرم')
      : (camState.focusLevel >= 4 ? 'Back to region view' : 'Zoom deeper on body');
  }
  function startCamTransition(toDist, dur) {
    camState.transition = { t: 0, dur: dur || 1.25,
      fromX: camState.tx, fromY: camState.ty, fromZ: camState.tz,
      fromDist: camState.dist, toDist };
    camState.targetDist = toDist;
    camState.velYaw = 0; camState.velPitch = 0;
  }
  // Select + fly to a body and lock/follow it. Clicking the same body again
  // steps one zoom level deeper (multi-level zoom on anything).
  function focusBody(id, level) {
    const b = SOLAR_BODIES.find(x => x.id === id);
    if (!b) return;
    orreryState.selectedId = id;
    camState.focusId = id;
    camState.focusLevel = level;
    camState.panX = camState.panY = camState.panZ = 0;
    startCamTransition(focusDistFor(b, level));
    buildOrreryPills();
    updateObsHud();
    updateFocusStatus();
  }
  function resetSystemView() {
    camState.focusId = null;
    camState.focusLevel = 0;
    camState.panX = camState.panY = camState.panZ = 0;
    camState.targetYaw = 0.55;
    camState.targetPitch = 0.60;
    startCamTransition(defaultOrreryDist(), 1.4);
    updateFocusStatus();
  }
  let orreryHudTick = 0;

  // orbitR proportional to real light-travel time (AU ratios 0.387/0.723/1/1.524)
  const LC_TARGETS = [
    { id: 'mercury', sec: 193, orbitR: 4.10,  color: '#B7A99A', angle: 0.6, size: 0.30 },
    { id: 'venus',   sec: 361, orbitR: 7.67,  color: '#D8C39E', angle: 2.1, size: 0.44 },
    { id: 'earth',   sec: 499, orbitR: 10.6,  color: '#5E9AC7', angle: -0.7, size: 0.46 },
    { id: 'mars',    sec: 760, orbitR: 16.14, color: '#C47B5B', angle: 3.4, size: 0.37 }
  ];
  let lcPlanets = LC_TARGETS.map(p => ({ ...p, x: Math.cos(p.angle) * p.orbitR, z: Math.sin(p.angle) * p.orbitR, vx: 0, vz: 0, freed: false, curAngle: p.angle }));

  function resetLightCone() {
    lcState.released = false;
    lcState.elapsedSec = 0;
    lcState.waveR = 0;
    lcState.hit = { mercury: false, venus: false, earth: false, mars: false };
    lcPlanets = LC_TARGETS.map(p => ({
      ...p,
      x: Math.cos(p.angle) * p.orbitR,
      z: Math.sin(p.angle) * p.orbitR,
      vx: 0, vz: 0, freed: false, curAngle: p.angle
    }));
    const btn = document.getElementById('lc-release');
    btn.classList.remove('active');
    document.getElementById('lc-clock').textContent = 'T+ 00:00';
    document.querySelectorAll('.lc-chip').forEach(c => c.classList.remove('hit'));
  }

  function updateObsHud() {
    const isFa = state.lang === 'fa';
    const eyebrow = document.getElementById('hud-eyebrow');
    const title = document.getElementById('hud-title');
    const desc = document.getElementById('hud-desc');
    const stats = document.getElementById('hud-stats');

    if (state.scene === 'sun') {
      eyebrow.textContent = 'SOLAR CUTAWAY SHADER · G2V';
      title.textContent = isFa ? 'خورشید زنده و برش‌خورده' : 'Cutaway Solar Reactor';
      desc.textContent = isFa
        ? 'لایه‌ها: هسته (۱۵.۷ میلیون K)، ناحیه تابشی، همرفتی و فتوسفر به همراه فوتون‌های در حال فرار.'
        : 'Layers: Fusion Core (15.7M K), Radiative Zone, Convective Shell, Photosphere & escaping photons.';
      stats.innerHTML = `
        <div class="obs-stat"><span>${isFa ? 'برش نمایش' : 'Cutaway'}</span><strong>${Math.round(sunState.cutaway * 100)}%</strong></div>
        <div class="obs-stat"><span>${isFa ? 'دمای هسته' : 'Core Temp'}</span><strong>15.7M K</strong></div>
        <div class="obs-stat"><span>${isFa ? 'دمای سطح' : 'Surface'}</span><strong>5,778 K</strong></div>
        <div class="obs-stat"><span>${isFa ? 'نور تا زمین' : 'Light Time'}</span><strong>08m 19s</strong></div>
      `;
    } else if (state.scene === 'orrery') {
      const b = SOLAR_BODIES.find(x => x.id === orreryState.selectedId) || SOLAR_BODIES[4];
      // Instantaneous heliocentric distance from the solved Kepler state;
      // JWST rides at Sun-Earth L2 (~1.010 AU), not on a Kepler ellipse.
      const st = (b.id === 'jwst' || b.id === 'sun') ? null : keplerState(b, orreryState.angle);
      const rNow = st ? st.rAU : b.rAU;
      const v = b.rAU > 0 ? visVivaKmS(rNow, b.rAU).toFixed(2) + ' km/s' : '0.00 km/s';
      eyebrow.textContent = b.id === 'jwst' ? 'LAGRANGE L2 TELEMETRY'
        : (b.small ? 'NASA JPL SBDB · KEPLERIAN ELEMENTS' : 'NASA KEPLERIAN TELEMETRY');
      title.textContent = isFa ? b.nameFa : b.nameEn;
      desc.textContent = isFa ? b.descFa : b.descEn;
      const exag = sizeExaggeration(b);
      const diaTxt = b.small
        ? (b.radiusKm ? (b.diaApprox ? '≈ ' : '') + Math.round(b.radiusKm * 2).toLocaleString('en-US') + ' km' : (isFa ? 'نامشخص' : 'unknown'))
        : '—';
      const exagTxt = !b.small ? '×1 ' + (isFa ? '(واقعی)' : '(true)')
        : (exag === null ? (isFa ? 'نامشخص' : 'unknown')
          : '×' + (exag >= 100 ? Math.round(exag).toLocaleString('en-US') : exag.toFixed(1)));
      stats.innerHTML = `
        <div class="obs-stat"><span>${isFa ? 'فاصله r' : 'Distance r'}</span><strong>${rNow ? (rNow >= 100 ? Math.round(rNow).toLocaleString('en-US') : rNow.toFixed(3)) + ' AU' : '0 AU'}</strong></div>
        <div class="obs-stat"><span>vis-viva v</span><strong>${v}</strong></div>
        <div class="obs-stat"><span>${isFa ? 'دوره مداری' : 'Period'}</span><strong>${b.period ? fmtPeriod(b.period) : '—'}</strong></div>
        <div class="obs-stat"><span>${isFa ? 'خروج از مرکز' : 'Eccentricity'}</span><strong>${b.e ? b.e.toFixed(4) : '0'}</strong></div>
        <div class="obs-stat"><span>${isFa ? 'زمان نور' : 'Light Time'}</span><strong>${fmtLightTime(rNow)}</strong></div>
        <div class="obs-stat"><span>${isFa ? 'قطر' : 'Diameter'}</span><strong>${diaTxt}</strong></div>
        <div class="obs-stat"><span>${isFa ? 'بزرگ‌نمایی اندازه روی صفحه' : 'On-screen size factor'}</span><strong>${exagTxt}</strong></div>
        <div class="obs-stat"><span>${isFa ? 'انحراف محوری' : 'Axial Tilt'}</span><strong>${b.tilt}</strong></div>
      `;
    } else {
      eyebrow.textContent = 'RELATIVISTIC CAUSALITY · 8:20';
      title.textContent = isFa ? 'مخروط نور و گرانش' : 'Light & Gravity Cone';
      desc.textContent = isFa
        ? 'اگر خورشید همین لحظه ناپدید شود، موج گرانش با سرعت نور حرکت می‌کند و زمین دقیقاً ۸:۱۹ بعد روی خط مماس آزاد می‌شود.'
        : 'If the Sun vanished right now, gravity updates propagate at c—releasing Earth onto its tangent vector strictly 8:19 later.';
      stats.innerHTML = `
        <div class="obs-stat"><span>${isFa ? 'عطارد' : 'Mercury'}</span><strong>03m 13s</strong></div>
        <div class="obs-stat"><span>${isFa ? 'زهره' : 'Venus'}</span><strong>06m 01s</strong></div>
        <div class="obs-stat"><span>${isFa ? 'زمین' : 'Earth'}</span><strong>08m 19s</strong></div>
        <div class="obs-stat"><span>${isFa ? 'مریخ' : 'Mars'}</span><strong>12m 40s</strong></div>
      `;
    }
  }

  function buildOrreryPills() {
    const wrap = document.getElementById('orrery-body-pills');
    wrap.innerHTML = '';
    const sel = document.getElementById('orrery-body-select');
    if (sel) {
      sel.innerHTML = '';
      SOLAR_BODIES.forEach(b => {
        const opt = document.createElement('option');
        opt.value = b.id;
        opt.textContent = (state.lang === 'fa' ? b.nameFa : b.nameEn) + (b.catFa ? ' · ' + (state.lang === 'fa' ? b.catFa : b.catEn) : '');
        sel.appendChild(opt);
      });
      sel.value = orreryState.selectedId;
    }
    ['mercury', 'venus', 'earth', 'jwst', 'mars', 'jupiter', 'saturn', 'neptune', 'ceres', 'pluto', 'eris', 'sedna', 'halley', 'bernardinelli'].forEach(id => {
      const b = SOLAR_BODIES.find(x => x.id === id);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'body-pill' + (orreryState.selectedId === id ? ' active' : '');
      btn.textContent = id === 'jwst' ? 'JWST @ L2' : (state.lang === 'fa' ? b.nameFa.split(' ')[0] : b.nameEn.split(' ')[0]);
      btn.addEventListener('click', () => {
        focusBody(id, camState.focusId === id ? Math.min(4, camState.focusLevel + 1) : 2);
        playChime(id === 'jwst' ? 783.99 : 523.25);
      });
      wrap.appendChild(btn);
    });
  }

  /* Controls binding */
  document.getElementById('sun-cutaway').addEventListener('input', (e) => {
    sunState.cutaway = Number(e.target.value) / 100;
    document.getElementById('sun-cutaway-val').textContent = e.target.value + '%';
    updateObsHud();
  });
  document.getElementById('sun-photon-speed').addEventListener('input', (e) => {
    sunState.photonSpeed = Number(e.target.value) / 100;
  });
  document.getElementById('orrery-play').addEventListener('click', () => {
    orreryState.playing = !orreryState.playing;
    document.getElementById('orrery-play').textContent = orreryState.playing ? I18N[state.lang].btnPause : I18N[state.lang].btnPlay;
  });
  document.getElementById('orrery-speed').addEventListener('input', (e) => {
    orreryState.speed = Number(e.target.value) / 100;
  });
  function updateScaleNote() {
    const note = document.getElementById('scale-note');
    if (!note) return;
    const isFa = state.lang === 'fa';
    const distBtn = document.getElementById('scale-dist');
    const sizeBtn = document.getElementById('scale-size');
    if (distBtn) distBtn.textContent = isFa
      ? (orreryScale.dist === 'true' ? 'فاصله: نسبت واقعی خطی' : 'فاصله: فشرده (فرمول روی صفحه)')
      : (orreryScale.dist === 'true' ? 'Distance: true linear ratio' : 'Distance: compressed (formula shown)');
    if (sizeBtn) sizeBtn.textContent = isFa
      ? (orreryScale.size === 'true' ? 'اندازه اجرام کوچک: واقعی' : 'اندازه اجرام کوچک: نشانگر بزرگ‌نمایی‌شده')
      : (orreryScale.size === 'true' ? 'Small-body size: true' : 'Small-body size: enlarged marker');
    note.innerHTML = isFa
      ? '<strong>مقیاس‌ها صریح:</strong> ' + (orreryScale.dist === 'true'
          ? 'فاصله‌ها با نسبت واقعی خطی‌اند (مدار زمین = ۹٫۴ واحد؛ نپتون ۳۰ برابر، لبه ابر اورت حدود ۱۰۰٬۰۰۰ برابر دورتر از زمین) — برای دیدن لبه منظومه زوم‌اوت کنید.'
          : 'فاصله‌ها فشرده‌اند: شعاع نمایشی مدار = 9.4 × (a برحسب AU)<sup>0.35</sup> تا کل منظومه تا ابر اورت در یک قاب جا شود؛ نسبت واقعی فاصله‌ها در این حالت حفظ نمی‌شود.')
        + ' اندازه خورشید و ۸ سیاره همیشه با یک مقیاس خطی واقعی است. '
        + (orreryScale.size === 'true'
          ? 'اجرام کوچک هم اندازه واقعی دارند (بیشترشان زیر یک پیکسل‌اند و با برچسب پیدا می‌شوند).'
          : 'اجرام کوچک تا حداقل اندازه نشانگر بزرگ شده‌اند؛ ضریب دقیق هر جرم در پنل اطلاعاتش نوشته شده است.')
        + ' سرعت مداری همیشه نسبت واقعی کپلر سوم است (n = a<sup>−1.5</sup>). ماه‌ها: نسبت دوره‌ها واقعی، فاصله و اندازه نشانگر اغراق‌شده. جمعیت‌های کمربندها/ابر اورت توزیع شماتیک‌اند ولی هر ذره مدار کپلری خودش را می‌رود. عناصر مداری اجرام کوچک: NASA JPL Small-Body Database (۲۰۲۶)؛ مرزها: ناسا (هلیوپاز ~۱۲۰ AU، ابر اورت ۵٬۰۰۰ تا ۱۰۰٬۰۰۰ AU). اجرام میان‌ستاره‌ای نامقید (اوموآموا، بوریسوف) چون در بند گرانش خورشید نیستند وارد نشده‌اند.'
      : '<strong>Scales, explicitly:</strong> ' + (orreryScale.dist === 'true'
          ? 'distances are true linear ratios (Earth orbit = 9.4 units; Neptune 30x, Oort edge ~100,000x farther than Earth) - zoom out for the edge.'
          : 'distances are compressed: display orbit radius = 9.4 x (a in AU)<sup>0.35</sup> so the whole system to the Oort cloud fits one frame; true distance ratios are not preserved in this mode.')
        + ' Sun + 8 planets always share one true linear size scale. '
        + (orreryScale.size === 'true'
          ? 'Small bodies are true-size too (most sub-pixel, found by label).'
          : 'Small bodies are enlarged to a minimum marker; each body panel states its exact factor.')
        + ' Orbital speeds always follow true Kepler III ratios (n = a<sup>-1.5</sup>). Moons: true period ratios, exaggerated marker distance/size. Belt/Oort populations are schematic distributions, each particle on its own Keplerian orbit. Small-body elements: NASA JPL Small-Body Database (2026); boundaries: NASA (heliopause ~120 AU, Oort cloud 5,000-100,000 AU). Unbound interstellar visitors (Oumuamua, Borisov) are excluded - not gravitationally bound to the Sun.';
  }
  document.getElementById('orrery-body-select').addEventListener('change', (e) => {
    focusBody(e.target.value, 2);
    playChime(659.25);
  });
  document.getElementById('focus-zoom').addEventListener('click', () => {
    const id = camState.focusId || orreryState.selectedId;
    const next = camState.focusId === id
      ? (camState.focusLevel >= 4 ? 1 : camState.focusLevel + 1) : 2;
    focusBody(id, next);
    playChime(587.33);
  });
  document.getElementById('focus-system').addEventListener('click', () => {
    resetSystemView();
    playChime(440.0);
  });
  updateFocusStatus();
  document.getElementById('scale-dist').addEventListener('click', () => {
    orreryScale.dist = orreryScale.dist === 'true' ? 'compressed' : 'true';
    const fb = focusBodyData();
    startCamTransition(fb ? focusDistFor(fb, camState.focusLevel) : defaultOrreryDist(), 1.1);
    if (applyOrreryScale) applyOrreryScale();
    updateScaleNote();
    updateObsHud();
  });
  document.getElementById('scale-size').addEventListener('click', () => {
    orreryScale.size = orreryScale.size === 'true' ? 'locator' : 'true';
    const fb2 = focusBodyData();
    if (fb2) startCamTransition(focusDistFor(fb2, camState.focusLevel), 0.9);
    if (applyOrreryScale) applyOrreryScale();
    updateScaleNote();
    updateObsHud();
  });
  [['layer-small', 'small'], ['layer-pop', 'pop'], ['layer-bounds', 'bounds']].forEach(([id, key]) => {
    document.getElementById(id).addEventListener('click', (e) => {
      orreryScale[key] = !orreryScale[key];
      e.currentTarget.classList.toggle('toggle-on', orreryScale[key]);
      if (applyOrreryLayers) applyOrreryLayers();
    });
  });
  updateScaleNote();
  document.getElementById('lc-release').addEventListener('click', (e) => {
    lcState.released = true;
    lcState.elapsedSec = 0;
    lcState.waveR = 0;
    e.currentTarget.classList.add('active');
    playChime(392.0);
  });
  document.getElementById('lc-reset').addEventListener('click', resetLightCone);

  /* Scene Tab switching */
  document.querySelectorAll('.scene-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      state.scene = tab.dataset.scene;
      document.querySelectorAll('.scene-tab').forEach(t => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      document.getElementById('ctrl-sun').classList.toggle('hidden', state.scene !== 'sun');
      document.getElementById('ctrl-orrery').classList.toggle('hidden', state.scene !== 'orrery');
      document.getElementById('ctrl-lightcone').classList.toggle('hidden', state.scene !== 'lightcone');

      camState.focusId = null; camState.focusLevel = 0;
      camState.panX = camState.panY = camState.panZ = 0;
      camState.transition = null;
      if (state.scene === 'sun') { camState.targetDist = 11.5; camState.targetPitch = 0.28; }
      else if (state.scene === 'orrery') { camState.targetDist = defaultOrreryDist(); camState.targetPitch = 0.60; } // whole system to the scattered disc fits
      else { camState.targetDist = 26; camState.targetPitch = 0.62; }
      updateFocusStatus();

      if (threeReady && switchThreeScene) switchThreeScene(state.scene);
      updateObsHud();
      playChime(587.33);
    });
  });

  /* Professional camera: drag-rotate with inertia, shift/right-drag pan,
     two-finger pinch zoom, wheel zoom (Ctrl+wheel, or plain wheel while
     focused/fullscreen so page scroll is never trapped), keyboard control.
     Clicking a body flies to it and locks on (raycast in the 3D scene). */
  const vp = document.getElementById('obs-viewport');
  const activePointers = new Map();
  let dragMoved = 0, lastPinchDist = 0, panning = false;
  vp.addEventListener('contextmenu', (e) => e.preventDefault());
  vp.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button') || e.target.closest('input') || e.target.closest('.obs-hud')) return;
    activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    dragMoved = 0;
    panning = e.shiftKey || e.button === 2 || e.button === 1;
    camState.velYaw = 0; camState.velPitch = 0;
    try { vp.setPointerCapture(e.pointerId); } catch (_) {}
  });
  vp.addEventListener('pointermove', (e) => {
    if (!activePointers.has(e.pointerId)) return;
    const prev = activePointers.get(e.pointerId);
    const dx = e.clientX - prev.x, dy = e.clientY - prev.y;
    activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    dragMoved += Math.abs(dx) + Math.abs(dy);
    if (activePointers.size === 2) {
      const [a, b] = [...activePointers.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (lastPinchDist > 0 && d > 0) {
        camState.transition = null;
        camState.targetDist = Math.max(minCamDist(),
          Math.min(maxCamDist(), camState.targetDist * lastPinchDist / d));
      }
      lastPinchDist = d;
      return;
    }
    if (activePointers.size !== 1) return;
    if (panning) {
      // Pan in the camera plane, scaled by distance so it feels 1:1
      const k = camState.dist * 0.0016;
      const cy = Math.cos(camState.yaw), sy = Math.sin(camState.yaw);
      camState.panX -= (cy * dx) * k;
      camState.panZ += (sy * dx) * k;
      camState.panY += dy * k;
    } else {
      camState.targetYaw -= dx * 0.0058;
      camState.targetPitch = Math.max(-1.25, Math.min(1.35, camState.targetPitch + dy * 0.0048));
      camState.velYaw = -dx * 0.0058;
      camState.velPitch = dy * 0.0048;
    }
  });
  const endPointer = (e) => {
    if (dragMoved > 7) camState.suppressClickUntil = performance.now() + 250;
    activePointers.delete(e.pointerId);
    if (activePointers.size < 2) lastPinchDist = 0;
    if (activePointers.size === 0) panning = false;
  };
  vp.addEventListener('pointerup', endPointer);
  vp.addEventListener('pointercancel', endPointer);

  function isFullscreen() {
    return !!(document.fullscreenElement || document.webkitFullscreenElement
      || document.querySelector('.observatory-shell.pseudo-fullscreen'));
  }
  vp.addEventListener('wheel', (e) => {
    if (e.ctrlKey || e.metaKey || camState.focusId || isFullscreen()) {
      e.preventDefault();
      camState.transition = null;
      const step = e.deltaMode === 1 ? e.deltaY * 33 : e.deltaY;
      camState.targetDist = Math.max(minCamDist(),
        Math.min(maxCamDist(), camState.targetDist * Math.exp(step * 0.0013)));
    }
  }, { passive: false });

  document.getElementById('zoom-in').addEventListener('click', () => {
    camState.transition = null;
    camState.targetDist = Math.max(minCamDist(), camState.targetDist * 0.72);
  });
  document.getElementById('zoom-out').addEventListener('click', () => {
    camState.transition = null;
    camState.targetDist = Math.min(maxCamDist(), camState.targetDist * 1.38);
  });
  document.getElementById('zoom-reset').addEventListener('click', () => {
    if (state.scene === 'orrery') { resetSystemView(); return; }
    camState.targetYaw = 0.55;
    camState.targetPitch = state.scene === 'sun' ? 0.28 : 0.62;
    camState.targetDist = state.scene === 'sun' ? 11.5 : 26;
  });

  /* Fullscreen: real Fullscreen API on the whole observatory shell
     (tabs + viewport + controls), pseudo-fullscreen fallback for iOS. */
  const shell = document.querySelector('.observatory-shell');
  function toggleFullscreen() {
    if (document.fullscreenElement || document.webkitFullscreenElement) {
      (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    } else if (shell.classList.contains('pseudo-fullscreen')) {
      shell.classList.remove('pseudo-fullscreen');
      document.body.style.overflow = '';
      document.getElementById('obs-fullscreen').textContent = '⛶';
    } else if (shell.requestFullscreen) {
      shell.requestFullscreen().catch(() => {
        shell.classList.add('pseudo-fullscreen');
        document.body.style.overflow = 'hidden';
        document.getElementById('obs-fullscreen').textContent = '✕';
      });
    } else if (shell.webkitRequestFullscreen) {
      shell.webkitRequestFullscreen();
    } else {
      shell.classList.add('pseudo-fullscreen');
      document.body.style.overflow = 'hidden';
      document.getElementById('obs-fullscreen').textContent = '✕';
    }
  }
  document.getElementById('obs-fullscreen').addEventListener('click', toggleFullscreen);
  ['fullscreenchange', 'webkitfullscreenchange'].forEach(ev =>
    document.addEventListener(ev, () => {
      const btn = document.getElementById('obs-fullscreen');
      if (btn) btn.textContent = isFullscreen() ? '✕' : '⛶';
      window.dispatchEvent(new Event('resize'));
    }));

  vp.addEventListener('keydown', (e) => {
    const k = e.key;
    if (k === '+' || k === '=') { camState.transition = null; camState.targetDist = Math.max(minCamDist(), camState.targetDist * 0.78); }
    else if (k === '-' || k === '_') { camState.transition = null; camState.targetDist = Math.min(maxCamDist(), camState.targetDist * 1.28); }
    else if (k === 'ArrowLeft') camState.targetYaw += 0.14;
    else if (k === 'ArrowRight') camState.targetYaw -= 0.14;
    else if (k === 'ArrowUp') camState.targetPitch = Math.min(1.35, camState.targetPitch + 0.1);
    else if (k === 'ArrowDown') camState.targetPitch = Math.max(-1.25, camState.targetPitch - 0.1);
    else if (k === 'f' || k === 'F') toggleFullscreen();
    else if (k === '0') resetSystemView();
    else if (k === 'Enter' && state.scene === 'orrery') {
      const id = camState.focusId || orreryState.selectedId;
      focusBody(id, camState.focusId === id ? Math.min(4, camState.focusLevel + 1) : 2);
    } else return;
    e.preventDefault();
  });

  /* -------------------------------------------------------------
     11. True 3D WebGL Observatory (Three.js) + Graceful HiDPI 2D Fallback
     ------------------------------------------------------------- */
  let threeReady = false;
  let switchThreeScene = null;

  function initThreeObservatory() {
    const mount = document.getElementById('obs-webgl-mount');
    const badge = document.getElementById('obs-engine-badge');
    const w = mount.clientWidth || 960;
    const h = mount.clientHeight || 520;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch (_) {
      init2DFallback();
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    mount.innerHTML = '';
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(44, w / h, 0.05, 3000000); // far plane reaches the true-scale Oort edge

    // Subtle Starfield backdrop
    const starCount = 1600;
    const starGeo = new THREE.BufferGeometry();
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const r = 70 + Math.random() * 140;
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      starPos[i * 3] = r * Math.sin(ph) * Math.cos(th);
      starPos[i * 3 + 1] = r * Math.cos(ph);
      starPos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th);
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xF2EDE4, size: 1.6, sizeAttenuation: false, transparent: true, opacity: 0.72 }));
    scene.add(stars);

    const ambient = new THREE.AmbientLight(0x8899bb, 0.42);
    scene.add(ambient);
    const sunLight = new THREE.PointLight(0xFFE0B2, 2.2, 160);
    scene.add(sunLight);

    // ---- Scene A: 3D Cutaway Sun Shader (pixel-level upgrade) ----
    const sunGroup = new THREE.Group();
    const sunUniforms = { uTime: { value: 0 }, uCut: { value: sunState.cutaway } };

    const NOISE_GLSL = `
        float hash(vec3 p) {
          p = fract(p * 0.3183099 + 0.1);
          p *= 17.0;
          return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
        }
        float noise(vec3 x) {
          vec3 i = floor(x);
          vec3 f = fract(x);
          f = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
                mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
            mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
                mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z
          );
        }
        float fbm(vec3 p) {
          float v = 0.0;
          float a = 0.55;
          for (int i = 0; i < 5; i++) {
            v += a * noise(p);
            p = p * 2.03 + vec3(11.3, 7.7, 5.1);
            a *= 0.52;
          }
          return v;
        }
    `;

    const sunMat = new THREE.ShaderMaterial({
      uniforms: sunUniforms,
      side: THREE.DoubleSide,
      vertexShader: `
        varying vec3 vPos;
        varying vec3 vNorm;
        varying vec3 vView;
        void main() {
          vPos = position;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vNorm = normalize(normalMatrix * normal);
          vView = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform float uCut;
        varying vec3 vPos;
        varying vec3 vNorm;
        varying vec3 vView;
        ${NOISE_GLSL}
        void main() {
          vec3 sp = normalize(vPos);
          float ang = atan(vPos.z, vPos.x);
          float cutEnd = uCut * 3.14159 * 1.15;
          bool inCut = uCut > 0.02 && vPos.y > -0.2 && ang > 0.0 && ang < cutEnd;
          if (inCut) discard;
          // Domain-warped multi-octave convection
          vec3 warp = vec3(
            fbm(sp * 2.1 + uTime * 0.05),
            fbm(sp * 2.1 + vec3(5.2, 1.3, 2.8) - uTime * 0.04),
            fbm(sp * 2.1 + vec3(1.7, 9.2, 3.1) + uTime * 0.03)
          );
          float conv = fbm(sp * 3.4 + warp * 1.6 + uTime * 0.06);
          // Photosphere granulation: fine cells with bright centres, dark lanes
          float gran = noise(sp * 46.0 + warp * 6.0 + uTime * 0.25);
          float gran2 = noise(sp * 92.0 - uTime * 0.4);
          float cells = smoothstep(0.32, 0.72, gran) * 0.75 + smoothstep(0.4, 0.8, gran2) * 0.25;
          float lanes = smoothstep(0.55, 0.18, gran);
          float heat = clamp(conv * 0.72 + cells * 0.42 - lanes * 0.16, 0.0, 1.15);
          vec3 col = mix(vec3(0.52, 0.13, 0.015), vec3(0.96, 0.42, 0.06), smoothstep(0.08, 0.52, heat));
          col = mix(col, vec3(1.0, 0.76, 0.32), smoothstep(0.52, 0.82, heat));
          col = mix(col, vec3(1.0, 0.95, 0.78), smoothstep(0.84, 1.08, heat));
          // Sunspots: cooler magnetic regions (dark umbra, warmer penumbra), faculae brighten near limb
          float spotField = fbm(sp * 5.5 + vec3(3.1, 8.4, 1.9));
          float umbra = smoothstep(0.66, 0.74, spotField);
          float penumbra = smoothstep(0.58, 0.66, spotField) - umbra;
          col = mix(col, vec3(0.16, 0.05, 0.02), umbra * 0.82);
          col = mix(col, vec3(0.55, 0.22, 0.06), clamp(penumbra, 0.0, 1.0) * 0.55);
          // Limb darkening (real photosphere falls off toward the edge)
          float mu = clamp(dot(normalize(vNorm), normalize(vView)), 0.0, 1.0);
          float limb = 0.32 + 0.68 * pow(mu, 0.65);
          col *= limb;
          // Chromosphere rim glow
          float rim = pow(1.0 - mu, 3.0);
          col += vec3(1.0, 0.42, 0.10) * rim * 0.85;
          // Faculae: bright magnetic patches, most visible toward the limb
          float fac = smoothstep(0.62, 0.85, fbm(sp * 14.0 - uTime * 0.03)) * rim;
          col += vec3(1.0, 0.80, 0.45) * fac * 0.35;
          // Soft glowing cut edge instead of jagged discard line
          if (uCut > 0.02 && vPos.y > -0.2) {
            float edge = min(abs(ang), abs(ang - cutEnd));
            float glow = smoothstep(0.055, 0.0, edge);
            col += vec3(1.0, 0.62, 0.22) * glow * 0.9;
          }
          gl_FragColor = vec4(col, 1.0);
        }
      `
    });
    const outerSun = new THREE.Mesh(new THREE.SphereGeometry(3.5, 160, 120), sunMat);
    sunGroup.add(outerSun);

    // Corona halo: fresnel shell, additive, soft falloff
    const coronaMat = new THREE.ShaderMaterial({
      uniforms: sunUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      vertexShader: `
        varying vec3 vNorm;
        varying vec3 vPos;
        void main() {
          vNorm = normalize(normalMatrix * normal);
          vPos = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        varying vec3 vNorm;
        varying vec3 vPos;
        ${NOISE_GLSL}
        void main() {
          float intensity = pow(0.72 - dot(vNorm, vec3(0.0, 0.0, 1.0)), 2.6);
          float streamers = 0.55 + 0.85 * pow(fbm(normalize(vPos) * vec3(2.0, 5.0, 2.0) + uTime * 0.04), 1.6); // equatorial streamers
          vec3 col = vec3(1.0, 0.55, 0.20) * intensity * streamers;
          gl_FragColor = vec4(col, intensity * 0.9);
        }
      `
    });
    const corona = new THREE.Mesh(new THREE.SphereGeometry(4.35, 96, 72), coronaMat);
    sunGroup.add(corona);

    // Internal shells revealed by cutaway: shader-shaded, not flat colour
    function shellMaterial(deep, bright, scale, speed, opacity) {
      return new THREE.ShaderMaterial({
        uniforms: { uTime: sunUniforms.uTime },
        transparent: opacity < 1.0,
        opacity: opacity,
        vertexShader: `
          varying vec3 vPos;
          varying vec3 vNorm;
          varying vec3 vView;
          void main() {
            vPos = position;
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            vNorm = normalize(normalMatrix * normal);
            vView = normalize(-mv.xyz);
            gl_Position = projectionMatrix * mv;
          }
        `,
        fragmentShader: `
          uniform float uTime;
          varying vec3 vPos;
          varying vec3 vNorm;
          varying vec3 vView;
          ${NOISE_GLSL}
          void main() {
            vec3 sp = normalize(vPos);
            float n = fbm(sp * ${scale} + uTime * ${speed});
            float fine = noise(sp * ${scale} * 7.0 - uTime * ${speed} * 2.0);
            float heat = clamp(n * 0.85 + fine * 0.3, 0.0, 1.0);
            vec3 col = mix(${deep}, ${bright}, smoothstep(0.18, 0.88, heat));
            float mu = clamp(dot(normalize(vNorm), normalize(vView)), 0.0, 1.0);
            col *= 0.45 + 0.55 * pow(mu, 0.6);
            col += ${bright} * pow(1.0 - mu, 2.6) * 0.5;
            gl_FragColor = vec4(col, ${opacity});
          }
        `
      });
    }
    const convShell = new THREE.Mesh(new THREE.SphereGeometry(3.42, 160, 120), // convective zone top, just under photosphere (1R=3.5)
      shellMaterial('vec3(0.55, 0.16, 0.02)', 'vec3(1.0, 0.55, 0.16)', '4.2', '0.10', '0.92'));
    const radShell = new THREE.Mesh(new THREE.SphereGeometry(2.485, 144, 108), // radiative zone top = tachocline at 0.71R
      shellMaterial('vec3(0.72, 0.34, 0.05)', 'vec3(1.0, 0.78, 0.34)', '3.1', '0.06', '1.0'));
    const coreShell = new THREE.Mesh(new THREE.SphereGeometry(0.875, 112, 84), // fusion core boundary at 0.25R
      shellMaterial('vec3(1.0, 0.72, 0.30)', 'vec3(1.0, 0.99, 0.94)', '2.4', '0.14', '1.0'));
    sunGroup.add(convShell, radShell, coreShell);

    // Tachocline: thin shear layer ring at 0.71R (exaggerated thickness to be visible)
    const tachMat = new THREE.MeshBasicMaterial({ color: 0xffb35c, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false });
    const tachRing = new THREE.Mesh(new THREE.TorusGeometry(2.485, 0.035, 12, 180), tachMat);
    tachRing.rotation.x = Math.PI / 2.35;
    sunGroup.add(tachRing);
    const tachRing2 = new THREE.Mesh(new THREE.TorusGeometry(2.485, 0.02, 12, 180), tachMat);
    tachRing2.rotation.x = Math.PI / 1.7; tachRing2.rotation.y = 0.6;
    sunGroup.add(tachRing2);

    // Chromosphere: thin red shell above photosphere with spicule-like noise (thickness exaggerated)
    const chromoMat = new THREE.ShaderMaterial({
      uniforms: { uTime: sunUniforms.uTime },
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      vertexShader: `varying vec3 vPos; varying vec3 vNorm; varying vec3 vView;
        void main(){ vPos=position; vec4 mv=modelViewMatrix*vec4(position,1.0);
        vNorm=normalize(normalMatrix*normal); vView=normalize(-mv.xyz);
        gl_Position=projectionMatrix*mv; }`,
      fragmentShader: `uniform float uTime; varying vec3 vPos; varying vec3 vNorm; varying vec3 vView;
        ${NOISE_GLSL}
        void main(){
          vec3 sp=normalize(vPos);
          float spicules = fbm(sp*38.0 + uTime*0.35);
          float mu = clamp(dot(normalize(vNorm), normalize(vView)), 0.0, 1.0);
          float rim = pow(1.0-mu, 2.2);
          float a = rim * (0.25 + 0.75*smoothstep(0.35,0.85,spicules));
          gl_FragColor = vec4(vec3(1.0,0.28,0.16)*a, a*0.85);
        }`
    });
    const chromosphere = new THREE.Mesh(new THREE.SphereGeometry(3.58, 128, 96), chromoMat);
    sunGroup.add(chromosphere);

    // Escaping photon particles
    const phCount = 260;
    const phData = [];
    const phPos = new Float32Array(phCount * 3);
    for (let i = 0; i < phCount; i++) {
      const dir = new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize();
      phData.push({ dir, r: 0.8 + Math.random() * 5.2, speed: 0.6 + Math.random() * 1.1 });
    }
    const phGeo = new THREE.BufferGeometry();
    phGeo.setAttribute('position', new THREE.BufferAttribute(phPos, 3));
    const photons = new THREE.Points(phGeo, new THREE.PointsMaterial({ color: 0xFFE6A6, size: 0.14, transparent: true, opacity: 0.88 }));
    sunGroup.add(photons);

    scene.add(sunGroup);

    // ---- Scene B: 3D Keplerian Orrery + JWST @ L2 ----
    // Calculations first (see keplerState): JPL J2000 elements, Kepler I/II/III
    // solved per frame, real inclinations/nodes/perihelia. Graphics second:
    // shader Sun + corona, procedural planet surfaces with a true Sun-facing
    // terminator, banded giants, Cassini-gap rings, Keplerian asteroid belt,
    // analytic fading trails, labels, JWST halo orbit around L2.
    const orreryGroup = new THREE.Group();
    const orreryUniforms = { uTime: { value: 0 } };

    // Granulated shader Sun (same family as the cutaway/relativity scenes)
    const orrerySun = new THREE.Mesh(new THREE.SphereGeometry(SOLAR_BODIES[0].radius, 128, 96), new THREE.ShaderMaterial({
      uniforms: orreryUniforms,
      vertexShader: `varying vec3 vN; varying vec3 vP; varying vec3 vView;
        void main(){ vP = position; vec4 mv = modelViewMatrix * vec4(position,1.0);
          vN = normalize(normalMatrix * normal); vView = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `uniform float uTime; varying vec3 vN; varying vec3 vP; varying vec3 vView;
        ${NOISE_GLSL}
        void main(){
          vec3 dir = normalize(vP);
          vec3 warp = vec3(fbm(dir*2.2 + uTime*0.04), fbm(dir*2.2 + vec3(5.2,1.3,2.8)), fbm(dir*2.2 + vec3(1.7,9.2,3.1)));
          float gran = noise(dir*52.0 + warp*7.0 + uTime*0.22);
          float gran2 = noise(dir*104.0 - uTime*0.35);
          float cells = smoothstep(0.3,0.72,gran)*0.75 + smoothstep(0.4,0.8,gran2)*0.25;
          float heat = clamp(fbm(dir*3.4 + warp*1.5)*0.72 + cells*0.42, 0.0, 1.12);
          vec3 col = mix(vec3(0.55,0.17,0.02), vec3(0.97,0.44,0.07), smoothstep(0.08,0.52,heat));
          col = mix(col, vec3(1.0,0.77,0.33), smoothstep(0.52,0.82,heat));
          col = mix(col, vec3(1.0,0.96,0.82), smoothstep(0.84,1.08,heat));
          float spot = smoothstep(0.68,0.76,fbm(dir*5.5 + vec3(3.1,8.4,1.9)));
          col = mix(col, vec3(0.20,0.07,0.03), spot*0.8);
          float mu = clamp(dot(normalize(vN), normalize(vView)), 0.0, 1.0);
          col *= 0.34 + 0.66*pow(mu,0.65);                       // limb darkening
          col += vec3(1.0,0.42,0.10) * pow(1.0-mu,3.0) * 0.85;   // chromosphere rim
          gl_FragColor = vec4(col, 1.0);
        }`
    }));
    orrerySun.userData = { bodyId: 'sun' };
    orreryGroup.add(orrerySun);
    const orreryGlowCanvas = document.createElement('canvas');
    orreryGlowCanvas.width = orreryGlowCanvas.height = 256;
    const ogx = orreryGlowCanvas.getContext('2d');
    const ograd = ogx.createRadialGradient(128,128,0,128,128,128);
    ograd.addColorStop(0,'rgba(255,216,144,0.80)');
    ograd.addColorStop(0.32,'rgba(242,154,64,0.30)');
    ograd.addColorStop(1,'rgba(242,124,44,0)');
    ogx.fillStyle = ograd; ogx.fillRect(0,0,256,256);
    const orreryGlow = new THREE.Sprite(new THREE.SpriteMaterial({
      map: new THREE.CanvasTexture(orreryGlowCanvas), blending: THREE.AdditiveBlending,
      depthWrite: false, transparent: true }));
    orreryGlow.scale.setScalar(11.5);
    orreryGroup.add(orreryGlow);

    // ---- Populations: every particle flies its own Keplerian orbit ----
    // Distributions are schematic (seeded, stable between visits) but each
    // particle's motion is the same solved Kepler I/II/III as the named
    // bodies: own a, e, inclination, node, perihelion; n = a^-1.5.
    // Ranges: main belt 2.2-3.2 AU; Jupiter Trojans clustered at L4/L5
    // (Jupiter mean longitude +/- 60 deg); Hildas near 4.0 AU; centaurs
    // 8-30 AU; classical Kuiper belt 42-47.5 AU (NASA: belt 30-55 AU);
    // plutinos at the 3:2 resonance ~39.4 AU; scattered disc a 50-150 AU.
    let _seed = 20261230;
    const rng = () => { _seed |= 0; _seed = _seed + 0x6D2B79F5 | 0; let t = Math.imul(_seed ^ _seed >>> 15, 1 | _seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    const gauss = () => (rng() + rng() + rng() - 1.5) / 1.5;
    const populations = [];
    function makePopulation(count, gen, size, opacity, hueBase) {
      const pos = new Float32Array(count * 3);
      const col = new Float32Array(count * 3);
      const data = [];
      const tint = new THREE.Color();
      for (let i = 0; i < count; i++) {
        const d = gen(i);
        d.rAU = d.aAU;
        data.push(d);
        tint.setHSL(hueBase + rng() * 0.05, 0.16 + rng() * 0.22, 0.40 + rng() * 0.32);
        col[i*3] = tint.r; col[i*3+1] = tint.g; col[i*3+2] = tint.b;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
      const points = new THREE.Points(geo, new THREE.PointsMaterial({
        size: size * 20, sizeAttenuation: false, vertexColors: true, transparent: true, opacity, depthWrite: false }));
      points.frustumCulled = false;
      orreryGroup.add(points);
      const pop = { data, pos, geo, points };
      populations.push(pop);
      return pop;
    }
    const anyAngles = (d) => { d.meanLong = rng() * 360; d.longPeri = rng() * 360; d.longNode = rng() * 360; d.M = rng() * Math.PI * 2; return d; };
    makePopulation(1500, () => anyAngles({ aAU: 2.2 + Math.pow(rng(), 0.8) * 1.0, e: rng() * 0.16, incl: gauss() * 9 }), 0.10, 0.55, 0.09); // main belt
    makePopulation(650, (i) => { const L = i % 2 === 0 ? 60 : -60; // Jupiter Trojans L4/L5
      const ml = 34.396 + L + gauss() * 17;
      return { aAU: 5.20 + gauss() * 0.16, e: rng() * 0.12, incl: gauss() * 16,
               meanLong: ml, longPeri: rng() * 360, longNode: rng() * 360, M: (ml - rng() * 360) * DEG }; }, 0.10, 0.6, 0.07);
    makePopulation(260, () => anyAngles({ aAU: 3.97 + gauss() * 0.07, e: 0.08 + rng() * 0.14, incl: gauss() * 7 }), 0.09, 0.5, 0.08); // Hildas 3:2
    makePopulation(320, () => anyAngles({ aAU: 8 + Math.pow(rng(), 1.4) * 22, e: 0.1 + rng() * 0.45, incl: gauss() * 18 }), 0.10, 0.5, 0.55); // centaurs
    makePopulation(1300, () => anyAngles({ aAU: 42 + rng() * 5.5, e: rng() * 0.12, incl: gauss() * 11 }), 0.11, 0.55, 0.58); // classical Kuiper
    makePopulation(520, () => anyAngles({ aAU: 39.4 + gauss() * 0.35, e: 0.1 + rng() * 0.2, incl: gauss() * 14 }), 0.11, 0.55, 0.52); // plutinos
    makePopulation(750, () => { const aAU = 50 * Math.pow(3, rng()); // scattered disc 50-150 AU
      return anyAngles({ aAU, e: Math.min(0.72, Math.max(0.25, 1 - (33 + rng() * 14) / aAU)), incl: gauss() * 24 }); }, 0.11, 0.5, 0.62);
    function updatePopulations(advanceDelta) {
      populations.forEach(pop => {
        const { data, pos, geo } = pop;
        for (let i = 0; i < data.length; i++) {
          const d = data[i];
          if (advanceDelta) d.M += advanceDelta * Math.pow(d.aAU, -1.5); // Kepler III
          const pt = keplerPoint(d, solveKeplerE(d.M, d.e));
          pos[i*3] = pt.x; pos[i*3+1] = pt.y; pos[i*3+2] = pt.z;
        }
        geo.attributes.position.needsUpdate = true;
      });
    }
    updatePopulations(0);

    // ---- Oort cloud: spherical shell, NASA range 5,000-100,000 AU ----
    // Inner Hills cloud is flattened toward the ecliptic; outer cloud is
    // near-isotropic. No Oort object has been observed in place: this is the
    // inferred reservoir that feeds long-period comets, drawn as such.
    const oortCount = 1900;
    const oortPos = new Float32Array(oortCount * 3);
    const oortData = [];
    for (let i = 0; i < oortCount; i++) {
      const rAU = 2000 * Math.pow(50, Math.pow(rng(), 1.6)); // 2,000-100,000 AU, denser inside
      const th = rng() * Math.PI * 2;
      const ph = Math.acos(2 * rng() - 1);
      let dir = [Math.sin(ph) * Math.cos(th), Math.cos(ph), Math.sin(ph) * Math.sin(th)];
      if (rAU < 20000) { dir[1] *= 0.42; const l = Math.hypot(...dir); dir = dir.map(v => v / l); }
      oortData.push({ rAU, dir });
    }
    const oortGeo = new THREE.BufferGeometry();
    oortGeo.setAttribute('position', new THREE.BufferAttribute(oortPos, 3));
    const oortCloud = new THREE.Points(oortGeo, new THREE.PointsMaterial({
      color: 0xBCD4E8, size: 2.2, sizeAttenuation: false, transparent: true, opacity: 0.5, depthWrite: false }));
    oortCloud.frustumCulled = false;
    orreryGroup.add(oortCloud);
    function updateOortCloud() {
      for (let i = 0; i < oortCount; i++) {
        const d = oortData[i];
        const R = displayA(d.rAU);
        oortPos[i*3] = d.dir[0] * R; oortPos[i*3+1] = d.dir[1] * R; oortPos[i*3+2] = d.dir[2] * R;
      }
      oortGeo.attributes.position.needsUpdate = true;
    }
    updateOortCloud();

    // Procedural planet surfaces. Kinds: 0 rocky, 1 Earth-like, 2 banded giant,
    // 3 ice giant. Lighting is a true terminator: diffuse from the Sun at the
    // origin, so the night side always faces away from the Sun.
    const PLANET_ART = {
      mercury: { kind: 0, a: '#8d8175', b: '#c9bda9', atmo: null,       spin: 0.05 },
      venus:   { kind: 2, a: '#c8a468', b: '#eed9ac', atmo: '#e8c98c',  spin: -0.03 },
      earth:   { kind: 1, a: '#1d5f9e', b: '#3f8f5f', atmo: '#5ea8e8',  spin: 0.55 },
      mars:    { kind: 0, a: '#9c4a2d', b: '#d98a5f', atmo: '#e0a37c',  spin: 0.53 },
      jupiter: { kind: 2, a: '#b08a5e', b: '#ecd9b8', atmo: '#e8cf9f',  spin: 1.25 },
      saturn:  { kind: 2, a: '#bfa87e', b: '#f0e2c0', atmo: '#e8d9ae',  spin: 1.15 },
      uranus:  { kind: 3, a: '#6fb3c4', b: '#c4ecec', atmo: '#9fd8e0',  spin: -0.8 },
      neptune: { kind: 3, a: '#33549e', b: '#7fa8e8', atmo: '#7fa8e8',  spin: 0.85 }
    };
    function planetMaterial(art, seed) {
      return new THREE.ShaderMaterial({
        uniforms: {
          uTime: orreryUniforms.uTime,
          uColA: { value: new THREE.Color(art.a) },
          uColB: { value: new THREE.Color(art.b) },
          uKind: { value: art.kind }, uSeed: { value: seed }
        },
        vertexShader: `varying vec3 vLocal; varying vec3 vNormW; varying vec3 vPosW;
          void main(){ vLocal = position;
            vec4 wp = modelMatrix * vec4(position,1.0); vPosW = wp.xyz;
            vNormW = normalize(mat3(modelMatrix) * normal);
            gl_Position = projectionMatrix * viewMatrix * wp; }`,
        fragmentShader: `uniform float uTime; uniform vec3 uColA; uniform vec3 uColB;
          uniform float uKind; uniform float uSeed;
          varying vec3 vLocal; varying vec3 vNormW; varying vec3 vPosW;
          ${NOISE_GLSL}
          void main(){
            vec3 dir = normalize(vLocal);
            float lat = dir.y;
            vec3 surf;
            if (uKind < 0.5) {                       // rocky: cratered noise + maria
              float n = fbm(dir*7.0 + uSeed);
              float craters = smoothstep(0.62,0.78,noise(dir*26.0 + uSeed*2.0));
              surf = mix(uColA, uColB, smoothstep(0.25,0.8,n));
              surf *= 1.0 - craters*0.35;
              surf = mix(surf, vec3(0.96,0.94,0.90), smoothstep(0.86,0.98,abs(lat))*0.55);
            } else if (uKind < 1.5) {                // Earth: oceans, continents, ice, clouds
              float land = fbm(dir*3.1 + uSeed);
              float coast = smoothstep(0.50,0.545,land);
              vec3 ocean = mix(vec3(0.03,0.16,0.38), uColA, fbm(dir*9.0)*0.7);
              vec3 terra = mix(uColB, vec3(0.76,0.66,0.42), smoothstep(0.55,0.85,fbm(dir*6.0+4.0)));
              surf = mix(ocean, terra, coast);
              surf = mix(surf, vec3(0.97,0.98,1.0), smoothstep(0.80,0.93,abs(lat)+fbm(dir*8.0)*0.08));
              float clouds = smoothstep(0.55,0.8,fbm(dir*5.5 + vec3(uTime*0.015,0.0,uSeed)));
              surf = mix(surf, vec3(1.0), clouds*0.55);
            } else if (uKind < 2.5) {                // banded giant / Venus cloud decks
              float turb = fbm(dir*4.5 + uSeed + vec3(0.0,0.0,uTime*0.01));
              float bands = sin(lat*16.0 + turb*5.0 + uSeed) * 0.5 + 0.5;
              surf = mix(uColA, uColB, smoothstep(0.15,0.85,bands));
              surf *= 0.92 + 0.16*fbm(dir*13.0 - uSeed);
              float spot = smoothstep(0.24,0.05,length(dir - normalize(vec3(0.55,-0.34,0.76))));
              surf = mix(surf, vec3(0.78,0.36,0.20), spot*step(10.0,uSeed)*0.75); // Great Red Spot (Jupiter seed)
            } else {                                 // ice giant: smooth, faint bands, streaks
              float bands = sin(lat*9.0 + fbm(dir*3.0+uSeed)*2.5) * 0.5 + 0.5;
              surf = mix(uColA, uColB, 0.35 + 0.4*bands);
              float streak = smoothstep(0.68,0.9,fbm(vec3(dir.x*2.0, dir.y*14.0, dir.z*2.0)+uSeed));
              surf = mix(surf, vec3(0.95,0.98,1.0), streak*0.35);
              float dark = smoothstep(0.30,0.08,length(dir - normalize(vec3(-0.4,0.42,0.81))));
              surf = mix(surf, uColA*0.45, dark*0.6);
            }
            vec3 nrm = normalize(vNormW);
            vec3 sunDir = normalize(-vPosW);         // Sun sits at the origin
            float diff = clamp(dot(nrm, sunDir), 0.0, 1.0);
            vec3 col = surf * (0.10 + 1.05*pow(diff, 0.85));   // terminator + faint night side
            vec3 viewDir = normalize(cameraPosition - vPosW);
            float fres = pow(1.0 - abs(dot(nrm, viewDir)), 3.0);
            col += uColB * fres * diff * 0.35;                 // sunlit limb haze
            gl_FragColor = vec4(col, 1.0);
          }`
      });
    }
    function atmosphereShell(radius, colorHex, strength) {
      return new THREE.Mesh(new THREE.SphereGeometry(radius * 1.04, 64, 48), new THREE.ShaderMaterial({
        transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.BackSide,
        uniforms: { uColor: { value: new THREE.Color(colorHex) }, uStrength: { value: strength } },
        vertexShader: `varying vec3 vN; void main(){ vN = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
        fragmentShader: `uniform vec3 uColor; uniform float uStrength; varying vec3 vN;
          void main(){ float f = pow(clamp(0.72 - dot(vN, vec3(0.0,0.0,1.0)), 0.0, 1.0), 2.6);
            gl_FragColor = vec4(uColor, clamp(f,0.0,1.0) * uStrength); }`
      }));
    }
    function makeLabel(text, scale) {
      const cv = document.createElement('canvas'); cv.width = 320; cv.height = 72;
      const cx2 = cv.getContext('2d');
      cx2.font = '600 34px "DM Mono", monospace'; cx2.textAlign = 'center';
      cx2.shadowColor = 'rgba(0,0,0,0.85)'; cx2.shadowBlur = 8;
      cx2.fillStyle = 'rgba(242,237,228,0.94)';
      cx2.fillText(text, 160, 46);
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({
        map: new THREE.CanvasTexture(cv), transparent: true, depthWrite: false }));
      sp.scale.set(scale, scale * 0.225, 1);
      return sp;
    }
    // Analytic fading trail: last 16% of the orbit behind the body, sampled
    // from the same Kepler solution (so it hugs the true ellipse).
    function makeTrail(colorHex, segments) {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(segments * 3), 3));
      const cols = new Float32Array(segments * 3);
      const c = new THREE.Color(colorHex);
      for (let i = 0; i < segments; i++) {
        const f = Math.pow(i / (segments - 1), 1.7);   // 0 at tail -> 1 at body
        cols[i*3] = c.r * f; cols[i*3+1] = c.g * f; cols[i*3+2] = c.b * f;
      }
      geo.setAttribute('color', new THREE.BufferAttribute(cols, 3));
      const line = new THREE.Line(geo, new THREE.LineBasicMaterial({
        vertexColors: true, transparent: true, opacity: 0.85,
        blending: THREE.AdditiveBlending, depthWrite: false }));
      line.frustumCulled = false;
      return line;
    }

    function shadeHex(hex, f) {
      const c = new THREE.Color(hex);
      c.multiplyScalar(f);
      return '#' + c.getHexString();
    }
    const ICY_IDS = ['pluto','eris','haumea','makemake','gonggong','quaoar','orcus','salacia','varda','ixion','varuna','albion','arrokoth','sedna','vp113','leleakuhonua','farfarout','farout','deedee','chiron','chariklo','pholus','nessus'];
    function artFor(b) {
      if (PLANET_ART[b.id]) return PLANET_ART[b.id];
      return { kind: ICY_IDS.includes(b.id) ? 3 : 0, a: shadeHex(b.color, 0.62), b: b.color,
               atmo: null, spin: 0.35 + ((b.id.length * 37) % 10) / 14 };
    }
    // Irregular rock geometry: deterministic radial displacement of a sphere,
    // so asteroids/comet nuclei are lumpy, not billiard balls.
    function irregularGeometry(radius, seedNum) {
      const geo = new THREE.SphereGeometry(radius, 46, 34);
      const posA = geo.attributes.position;
      const v = new THREE.Vector3();
      for (let i = 0; i < posA.count; i++) {
        v.fromBufferAttribute(posA, i);
        const d = v.clone().normalize();
        const n = Math.sin(d.x * 5.1 + seedNum) * Math.cos(d.y * 4.3 + seedNum * 1.7)
                + 0.6 * Math.sin(d.z * 7.7 + seedNum * 2.3) + 0.4 * Math.cos((d.x + d.y) * 9.1 + seedNum);
        v.multiplyScalar(1 + n * 0.13);
        posA.setXYZ(i, v.x, v.y, v.z);
      }
      geo.computeVertexNormals();
      return geo;
    }
    const TRAIL_IDS = new Set([...DWARF_IDS, ...CANDIDATE_IDS, ...COMET_IDS, 'sedna','leleakuhonua','chariklo','chiron']);
    const orreryOrbitLines = [];
    const cometTails = {};
    const moonMeshes = [];
    const planetMeshes = {};
    const orreryTrails = {};
    let earthMoonMesh = null;
    let earthMoonOrbit = null;
    let jwstHaloLine = null;
    SOLAR_BODIES.forEach((b, idx) => {
      if (b.id === 'sun') return;
      if (b.id !== 'jwst') {
        // Orbit ellipse from the Kepler elements; brightness peaks at
        // perihelion so eccentricity is visible, not just drawn.
        const seg = 320, pts = [], cols = [];
        const base = new THREE.Color(b.color);
        for (let i = 0; i <= seg; i++) {
          const E = (i / seg) * Math.PI * 2;
          const pt = keplerPoint(b, E);
          pts.push(new THREE.Vector3(pt.x, pt.y, pt.z));
          const rFrac = 1 - b.e * Math.cos(E);              // r/a
          const glow = 0.30 + 0.70 * Math.pow((1 + b.e - rFrac) / (2 * b.e + 0.001), 1.5);
          const cc = base.clone().multiplyScalar(Math.min(1, glow));
          cols.push(cc.r, cc.g, cc.b);
        }
        const orbitGeo = new THREE.BufferGeometry().setFromPoints(pts);
        orbitGeo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
        const orbitOpacity = !b.small ? 0.5 : (DWARF_IDS.includes(b.id) ? 0.42 : (COMET_IDS.includes(b.id) ? 0.34 : 0.20));
        const orbitLine = new THREE.Line(orbitGeo, new THREE.LineBasicMaterial({
          vertexColors: true, transparent: true, opacity: orbitOpacity, depthWrite: false }));
        orbitLine.frustumCulled = false;
        orreryGroup.add(orbitLine);
        orreryOrbitLines.push({ line: orbitLine, body: b });
        if (!b.small || DWARF_IDS.includes(b.id) || COMET_IDS.includes(b.id)) {
          // Perihelion marker (E = 0, closest approach to the Sun focus)
          const peri = keplerPoint(b, 0);
          const periMark = new THREE.Mesh(new THREE.OctahedronGeometry(0.09, 0),
            new THREE.MeshBasicMaterial({ color: 0xFFD98C, transparent: true, opacity: 0.9 }));
          periMark.position.set(peri.x, peri.y, peri.z);
          periMark.userData.orbitBody = b;
          orreryGroup.add(periMark);
          orreryOrbitLines.push({ line: periMark, body: b, isPeri: true });
        }
        if (!b.small || TRAIL_IDS.has(b.id)) {
          const trail = makeTrail(b.color, 72);
          orreryGroup.add(trail);
          orreryTrails[b.id] = trail;
        }
      }

      if (b.id === 'jwst') {
        // JWST: gold hexagonal sunshield + segmented mirror + bus. It does NOT
        // fly a Kepler ellipse; it halo-orbits Sun-Earth L2 (~1.5M km anti-
        // sunward, ~6-month period) while circling the Sun with Earth.
        const jwst = new THREE.Group();
        const shield = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.045, 6),
          new THREE.MeshStandardMaterial({ color: 0xE8B45A, roughness: 0.35, metalness: 0.75, emissive: 0x6a4a10, emissiveIntensity: 0.35 }));
        shield.rotation.x = Math.PI / 2;
        jwst.add(shield);
        const mirror = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.20, 0.05, 6),
          new THREE.MeshStandardMaterial({ color: 0xF5D076, roughness: 0.18, metalness: 0.9, emissive: 0x8a6414, emissiveIntensity: 0.5 }));
        mirror.rotation.x = Math.PI / 2; mirror.position.z = -0.16;
        jwst.add(mirror);
        const bus = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.20, 0.26),
          new THREE.MeshStandardMaterial({ color: 0xC8CED4, roughness: 0.5, metalness: 0.6 }));
        bus.position.z = -0.05;
        jwst.add(bus);
        const jLabel = makeLabel('JWST @ L2', 3.4);
        jLabel.position.y = 0.85;
        jwst.add(jLabel);
        jwst.userData = { bodyId: 'jwst' };
        orreryGroup.add(jwst);
        planetMeshes.jwst = { mesh: jwst, data: b, spinMesh: null };
        jwstHaloLine = makeTrail('#F0C76B', 96);
        jwstHaloLine.material.opacity = 0.55;
        orreryGroup.add(jwstHaloLine);
      } else {
        const art = artFor(b);
        const grp = new THREE.Group();
        grp.userData = { bodyId: b.id };
        const tiltGrp = new THREE.Group();
        const tiltDeg = parseFloat(b.tilt);
        tiltGrp.rotation.z = (isNaN(tiltDeg) ? 0 : tiltDeg) * DEG;   // true axial tilt where known
        grp.add(tiltGrp);
        const seed = b.id === 'jupiter' ? 17.3 : idx * 3.7 + 1.3;
        const isRock = b.small && !DWARF_IDS.includes(b.id) && !CANDIDATE_IDS.includes(b.id);
        const bodyGeo = isRock ? irregularGeometry(b.radius, seed)
                               : new THREE.SphereGeometry(b.radius, b.small ? 64 : 96, b.small ? 48 : 72);
        const mesh = new THREE.Mesh(bodyGeo, planetMaterial(art, seed));
        mesh.userData = { bodyId: b.id };
        // Haumea is a triaxial ellipsoid (fast spin); Arrokoth is bilobed.
        const baseScale = b.id === 'haumea' ? new THREE.Vector3(1.42, 0.64, 1.05) : new THREE.Vector3(1, 1, 1);
        mesh.scale.copy(baseScale).multiplyScalar(displayRadiusFor(b) / b.radius);
        tiltGrp.add(mesh);
        if (b.id === 'arrokoth') {
          const lobe = new THREE.Mesh(irregularGeometry(b.radius * 0.72, seed + 4), planetMaterial(art, seed + 2));
          lobe.position.x = b.radius * 1.15;
          mesh.add(lobe);
        }
        if (['chariklo', 'haumea', 'quaoar'].includes(b.id)) {
          // Real ring systems (Chariklo 2014, Haumea 2017, Quaoar 2023),
          // drawn in body-local units so size-mode scaling carries them.
          const ringMat = new THREE.MeshBasicMaterial({ color: 0xD8CDB4, transparent: true,
            opacity: b.id === 'chariklo' ? 0.75 : 0.5, side: THREE.DoubleSide, depthWrite: false });
          const ring1 = new THREE.Mesh(new THREE.RingGeometry(b.radius * 2.05, b.radius * 2.35, 96), ringMat);
          ring1.rotation.x = Math.PI / 2.25;
          mesh.add(ring1);
          if (b.id === 'chariklo') {
            const ring2 = new THREE.Mesh(new THREE.RingGeometry(b.radius * 2.55, b.radius * 2.68, 96), ringMat.clone());
            ring2.material.opacity = 0.45;
            ring2.rotation.x = Math.PI / 2.25;
            mesh.add(ring2);
          }
        }
        // Invisible click proxy (locator only): true-scale rocky planets are
        // a few pixels across, so picking needs a larger invisible target.
        const hitProxy = new THREE.Mesh(new THREE.SphereGeometry(Math.max(displayRadiusFor(b), 0.55), 12, 8),
          new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false }));
        hitProxy.userData = { bodyId: b.id };
        grp.add(hitProxy);
        if (art.atmo) grp.add(atmosphereShell(b.radius, art.atmo, b.id === 'earth' ? 0.95 : 0.6));
        if (b.id === 'saturn' || b.id === 'uranus') {
          // Multi-band rings with a real Cassini-style gap, lit by ring radius
          const inner = b.radius * 1.35, outer = b.radius * (b.id === 'saturn' ? 2.35 : 1.95);
          const ringGeo = new THREE.RingGeometry(inner, outer, 180, 1);
          const posA = ringGeo.attributes.position;
          const uvA = ringGeo.attributes.uv;
          for (let i = 0; i < posA.count; i++) {
            const rr = Math.hypot(posA.getX(i), posA.getY(i));
            uvA.setXY(i, (rr - inner) / (outer - inner), 0.5);
          }
          const rings = new THREE.Mesh(ringGeo, new THREE.ShaderMaterial({
            transparent: true, depthWrite: false, side: THREE.DoubleSide,
            uniforms: { uSaturn: { value: b.id === 'saturn' ? 1 : 0 } },
            vertexShader: `varying vec2 vUv; varying vec3 vPosW;
              void main(){ vUv = uv; vec4 wp = modelMatrix * vec4(position,1.0); vPosW = wp.xyz;
                gl_Position = projectionMatrix * viewMatrix * wp; }`,
            fragmentShader: `uniform float uSaturn; varying vec2 vUv; varying vec3 vPosW;
              void main(){
                float t = vUv.x;
                float bands = 0.55 + 0.45*sin(t*90.0) * sin(t*23.0+1.7);
                float cassini = smoothstep(0.015,0.05,abs(t-0.62));       // Cassini division
                float encke = smoothstep(0.008,0.03,abs(t-0.86));
                float alpha = mix(0.16, 0.85, bands) * cassini * encke;
                alpha *= smoothstep(0.0,0.08,t) * smoothstep(1.0,0.92,t);
                if (uSaturn < 0.5) alpha *= 0.35;                          // Uranus: faint narrow rings
                vec3 col = mix(vec3(0.72,0.64,0.50), vec3(0.95,0.89,0.76), bands);
                float sunFace = 0.55 + 0.45*clamp(dot(normalize(vPosW), vec3(0.0,1.0,0.0)),0.0,1.0);
                gl_FragColor = vec4(col * sunFace, alpha);
              }`
          }));
          rings.rotation.x = Math.PI / 2;   // ring plane = equatorial plane of tilted group
          tiltGrp.add(rings);
        }
        const label = makeLabel((b.small ? b.nameEn : b.nameEn.split(' ')[0]).toUpperCase(), Math.max(3.0, displayRadiusFor(b) * 3.2));
        label.position.y = displayRadiusFor(b) + 0.58;
        label.visible = !b.small || MAJOR_LABEL_IDS.includes(b.id);
        grp.add(label);
        if (COMET_IDS.includes(b.id)) {
          // Coma + anti-sunward tail; length/brightness follow heliocentric
          // distance in the tick (sublimation ~ 1/r^2), direction always
          // away from the Sun - never along the velocity vector.
          const tailGeo = new THREE.BufferGeometry();
          tailGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(6), 3));
          const tail = new THREE.Line(tailGeo, new THREE.LineBasicMaterial({
            color: 0xBFE6F2, transparent: true, opacity: 0.8,
            blending: THREE.AdditiveBlending, depthWrite: false }));
          tail.frustumCulled = false;
          grp.add(tail);
          const coma = new THREE.Sprite(new THREE.SpriteMaterial({
            map: new THREE.CanvasTexture(orreryGlowCanvas), color: 0x9FD4E8,
            blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: 0.55 }));
          coma.scale.setScalar(0.85);
          grp.add(coma);
          cometTails[b.id] = { tail, coma };
        }
        orreryGroup.add(grp);
        planetMeshes[b.id] = { mesh: grp, data: b, spinMesh: mesh, spin: art.spin,
                               label, baseScale, isSmall: !!b.small,
                               hitProxy, proxyBase: Math.max(displayRadiusFor(b), 0.55) };

        if (b.id === 'earth') {
          // Moon: sidereal period 27.321661 d => 13.3687 laps per Earth year;
          // orbit inclined 5.14 deg to the ecliptic (distance exaggerated).
          earthMoonOrbit = new THREE.Group();
          const mPts = [];
          for (let i = 0; i <= 96; i++) {
            const t = i / 96 * Math.PI * 2;
            mPts.push(new THREE.Vector3(Math.cos(t) * 1.05, Math.sin(t) * Math.sin(5.14 * DEG) * 1.05, Math.sin(t) * Math.cos(5.14 * DEG) * 1.05));
          }
          earthMoonOrbit.add(new THREE.Line(
            new THREE.BufferGeometry().setFromPoints(mPts),
            new THREE.LineBasicMaterial({ color: 0xC8CED4, transparent: true, opacity: 0.35, depthWrite: false })));
          earthMoonMesh = new THREE.Mesh(new THREE.SphereGeometry(realRadius(1737.4), 40, 30),
            planetMaterial({ kind: 0, a: '#7d838a', b: '#d4d9de' }, 9.1));
          earthMoonOrbit.add(earthMoonMesh);
          orreryGroup.add(earthMoonOrbit);
        }
      }
    });
    // Pulsing selection ring that follows the chosen body
    const orrerySelRing = new THREE.Mesh(new THREE.RingGeometry(0.972, 1.0, 96),
      new THREE.MeshBasicMaterial({ color: 0xFFD98C, transparent: true, opacity: 0.85,
        side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending }));
    orrerySelRing.rotation.x = -Math.PI / 2;
    orreryGroup.add(orrerySelRing);
    // ---- Major moons: true period ratios, exaggerated marker distance ----
    // [parent, name, radiusKm, periodDays, distKm, color, retrograde]
    const MOON_DATA = [
      ['jupiter', 'Io', 1821.6, 1.769, 421700, '#E8D28A', 0],
      ['jupiter', 'Europa', 1560.8, 3.551, 671000, '#D8CDB8', 0],
      ['jupiter', 'Ganymede', 2634.1, 7.155, 1070400, '#B8A88E', 0],
      ['jupiter', 'Callisto', 2410.3, 16.689, 1882700, '#8E8474', 0],
      ['saturn', 'Enceladus', 252.1, 1.370, 237948, '#EAF2F5', 0],
      ['saturn', 'Titan', 2574.7, 15.945, 1221870, '#E0A85E', 0],
      ['neptune', 'Triton', 1353.4, 5.877, 354760, '#D8C9C0', 1],
      ['pluto', 'Charon', 606, 6.387, 19591, '#C9BBA8', 0]
    ];
    MOON_DATA.forEach(([parentId, name, radiusKm, periodDays, distKm, color, retro], mi) => {
      const parent = planetMeshes[parentId];
      if (!parent) return;
      const siblings = MOON_DATA.filter(m => m[0] === parentId);
      const maxDist = Math.max(...siblings.map(m => m[4]));
      const orbitR = (parentId === 'pluto' ? 0.5 : 1.55) * (0.38 + 0.62 * distKm / maxDist);
      const pts = [];
      for (let i = 0; i <= 72; i++) {
        const t = i / 72 * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(t) * orbitR, 0, Math.sin(t) * orbitR));
      }
      parent.mesh.add(new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(pts),
        new THREE.LineBasicMaterial({ color: 0xC8CED4, transparent: true, opacity: 0.22, depthWrite: false })));
      const moon = new THREE.Mesh(
        new THREE.SphereGeometry(Math.max(realRadius(radiusKm), 0.038), 28, 20),
        planetMaterial({ kind: 0, a: shadeHex(color, 0.6), b: color }, mi * 2.9 + 5));
      moon.userData = { bodyId: parentId };
      parent.mesh.add(moon);
      moonMeshes.push({ mesh: moon, periodDays, orbitR, phase: mi * 1.7, retro: !!retro });
    });

    // ---- Boundaries of the Sun's domain (NASA figures) ----
    // Termination shock ~94 AU (Voyager 1 crossing), heliopause ~122 AU
    // (Voyager 1, 2012; Voyager 2 at 119 AU, 2018), Kuiper belt outer edge
    // ~55 AU, Oort cloud 5,000-100,000 AU - the outer edge is also the
    // practical Hill-sphere / gravitational-influence boundary.
    const boundaryGroup = new THREE.Group();
    const BOUNDARIES = [
      { au: 55,     label: 'KUIPER EDGE ~55 AU',        color: 0x7FA8C9, opacity: 0.10 },
      { au: 94,     label: 'TERMINATION SHOCK ~94 AU',  color: 0xE0A358, opacity: 0.08 },
      { au: 122,    label: 'HELIOPAUSE ~122 AU',        color: 0xF0C76B, opacity: 0.10 },
      { au: 5000,   label: 'OORT CLOUD INNER ~5,000 AU', color: 0x9FC4E8, opacity: 0.05 },
      { au: 100000, label: 'OORT EDGE / HILL SPHERE ~100,000 AU', color: 0xBCD4E8, opacity: 0.07 }
    ];
    const boundaryMeshes = BOUNDARIES.map(bd => {
      // Three great circles (ecliptic + two meridians): reads as a spherical
      // boundary without a dense wireframe ball swallowing the scene.
      const sphere = new THREE.Group();
      const circlePts = [];
      for (let i = 0; i <= 128; i++) {
        const t = i / 128 * Math.PI * 2;
        circlePts.push(new THREE.Vector3(Math.cos(t), 0, Math.sin(t)));
      }
      const circleGeo = new THREE.BufferGeometry().setFromPoints(circlePts);
      [[0,0,0],[Math.PI/2,0,0],[0,0,Math.PI/2]].forEach(([rx,ry,rz]) => {
        const loop = new THREE.Line(circleGeo, new THREE.LineBasicMaterial({
          color: bd.color, transparent: true, opacity: bd.opacity * 3.2, depthWrite: false }));
        loop.rotation.set(rx, ry, rz);
        loop.frustumCulled = false;
        sphere.add(loop);
      });
      boundaryGroup.add(sphere);
      const label = makeLabel(bd.label, 6);
      boundaryGroup.add(label);
      return { ...bd, sphere, label };
    });
    orreryGroup.add(boundaryGroup);
    function updateBoundaries() {
      boundaryMeshes.forEach(bd => {
        const R = displayA(bd.au);
        bd.sphere.scale.setScalar(R);
        bd.label.position.set(0, R * 1.02, 0);
        const ls = Math.max(4.5, Math.min(90, R * 0.22));
        bd.label.scale.set(ls, ls * 0.225, 1);
      });
    }
    updateBoundaries();

    // ---- Scale-mode / layer appliers (called from the control buttons) ----
    applyOrreryScale = () => {
      orreryOrbitLines.forEach(({ line, body, isPeri }) => {
        if (isPeri) {
          const peri = keplerPoint(body, 0);
          line.position.set(peri.x, peri.y, peri.z);
          return;
        }
        const posA = line.geometry.attributes.position;
        const seg = posA.count - 1;
        for (let i = 0; i <= seg; i++) {
          const pt = keplerPoint(body, i / seg * Math.PI * 2);
          posA.setXYZ(i, pt.x, pt.y, pt.z);
        }
        posA.needsUpdate = true;
      });
      Object.values(planetMeshes).forEach(entry => {
        if (entry.spinMesh && entry.baseScale) {
          entry.spinMesh.scale.copy(entry.baseScale)
            .multiplyScalar(displayRadiusFor(entry.data) / entry.data.radius);
        }
        if (entry.label) {
          entry.label.position.y = displayRadiusFor(entry.data) + 0.58;
          const ls = Math.max(3.0, displayRadiusFor(entry.data) * 3.2);
          entry.label.scale.set(ls, ls * 0.225, 1);
        }
      });
      updatePopulations(0);
      updateOortCloud();
      updateBoundaries();
    };
    applyOrreryLayers = () => {
      Object.values(planetMeshes).forEach(entry => {
        if (entry.isSmall) entry.mesh.visible = orreryScale.small;
      });
      orreryOrbitLines.forEach(({ line, body }) => {
        if (body.small) line.visible = orreryScale.small;
      });
      Object.entries(orreryTrails).forEach(([id, trail]) => {
        const b = SOLAR_BODIES.find(x => x.id === id);
        if (b && b.small) trail.visible = orreryScale.small;
      });
      populations.forEach(pop => { pop.points.visible = orreryScale.pop; });
      oortCloud.visible = orreryScale.pop;
      boundaryGroup.visible = orreryScale.bounds;
    };
    orreryGroup.visible = false;
    scene.add(orreryGroup);

    // ---- Scene C: 3D Relativistic Light & Gravity Cone (8:20) ----
    // Stunning + correct: spacetime stays curved OUTSIDE the causal wavefront
    // and flattens INSIDE it; planets keep orbiting until the wave reaches
    // them, then fly off tangentially (no faster-than-light gravity).
    const lcGroup = new THREE.Group();
    const lcUniforms = { uTime: { value: 0 }, uWaveR: { value: -1 } };

    // Dense spacetime grid with depth-graded vertex colours; vertices are
    // re-curved every frame so the well flattens behind the wavefront.
    const lcGridBase = [];
    const lcGridCol = [];
    const cDeep = new THREE.Color(0xE0A358), cMid = new THREE.Color(0x6E95BA), cFar = new THREE.Color(0x2C4A66);
    function lcGridVertex(x, z) {
      lcGridBase.push(x, z);
      const r = Math.sqrt(x * x + z * z);
      const c = r < 5 ? cDeep.clone().lerp(cMid, r / 5) : cMid.clone().lerp(cFar, Math.min(1, (r - 5) / 13));
      lcGridCol.push(c.r, c.g, c.b);
    }
    for (let i = -18; i <= 18; i += 1.5) {
      for (let j = -18; j < 18; j += 0.75) {
        lcGridVertex(i, j); lcGridVertex(i, j + 0.75);
        lcGridVertex(j, i); lcGridVertex(j + 0.75, i);
      }
    }
    const lcGridGeo = new THREE.BufferGeometry();
    lcGridGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(lcGridBase.length / 2 * 3), 3));
    lcGridGeo.setAttribute('color', new THREE.Float32BufferAttribute(lcGridCol, 3));
    const lcGrid = new THREE.LineSegments(lcGridGeo, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.5 }));
    lcGroup.add(lcGrid);
    function lcCurveY(x, z, waveR) {
      const r = Math.sqrt(x * x + z * z);
      let depth = -5.0 / (1 + Math.pow(r * 0.35, 1.4));
      if (waveR >= 0) {
        // Inside the causal front the well is gone; smooth rim at the front.
        const t = Math.min(1, Math.max(0, (r - waveR) / 1.6 + 0.5));
        depth *= t * t * (3 - 2 * t);
      }
      return depth;
    }
    function lcUpdateGrid(waveR) {
      const arr = lcGridGeo.attributes.position.array;
      for (let k = 0; k < lcGridBase.length / 2; k++) {
        const x = lcGridBase[k * 2], z = lcGridBase[k * 2 + 1];
        arr[k * 3] = x; arr[k * 3 + 1] = lcCurveY(x, z, waveR); arr[k * 3 + 2] = z;
      }
      lcGridGeo.attributes.position.needsUpdate = true;
    }
    lcUpdateGrid(-1);

    // Granulated shader Sun with limb darkening + additive corona glow sprite
    const lcSun = new THREE.Mesh(new THREE.SphereGeometry(1.4, 96, 72), new THREE.ShaderMaterial({
      uniforms: lcUniforms,
      vertexShader: `varying vec3 vN; varying vec3 vP; varying vec3 vW;
        void main(){ vN = normalize(normalMatrix * normal); vP = position;
          vec4 wp = modelMatrix * vec4(position,1.0); vW = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp; }`,
      fragmentShader: `uniform float uTime; varying vec3 vN; varying vec3 vP; varying vec3 vW;
        float hash(vec3 p){ return fract(sin(dot(p, vec3(127.1,311.7,74.7))) * 43758.5453); }
        float noise(vec3 p){ vec3 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
          return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
                     mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z); }
        float fbm(vec3 p){ float v=0.0,a=0.5; for(int i=0;i<5;i++){ v+=a*noise(p); p*=2.03; a*=0.5; } return v; }
        void main(){
          vec3 dir = normalize(vP);
          float gran = fbm(dir*14.0 + vec3(0.0, uTime*0.05, 0.0));
          float cells = fbm(dir*34.0 - vec3(uTime*0.03));
          float heat = clamp(gran*0.75 + cells*0.55, 0.0, 1.0);
          vec3 col = mix(vec3(0.62,0.16,0.02), vec3(1.0,0.48,0.10), smoothstep(0.15,0.55,heat));
          col = mix(col, vec3(1.0,0.82,0.42), smoothstep(0.55,0.85,heat));
          col = mix(col, vec3(1.0,0.98,0.90), smoothstep(0.85,1.0,heat));
          float mu = abs(normalize(vN).z);
          col *= 0.45 + 0.55*pow(mu, 0.65);              // limb darkening
          col += vec3(1.0,0.35,0.08) * pow(1.0-mu, 3.0) * 0.8; // chromosphere rim
          gl_FragColor = vec4(col, 1.0);
        }`
    }));
    lcGroup.add(lcSun);
    const glowCanvas = document.createElement('canvas'); glowCanvas.width = glowCanvas.height = 256;
    const gctx = glowCanvas.getContext('2d');
    const grad = gctx.createRadialGradient(128,128,0,128,128,128);
    grad.addColorStop(0,'rgba(255,214,140,0.85)'); grad.addColorStop(0.35,'rgba(240,150,60,0.32)');
    grad.addColorStop(1,'rgba(240,120,40,0)');
    gctx.fillStyle = grad; gctx.fillRect(0,0,256,256);
    const lcGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(glowCanvas), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
    lcGlow.scale.setScalar(7.5);
    lcGroup.add(lcGlow);

    // Causal wavefront: fresnel shell + bright equatorial ring + echo shells
    function lcShell(opacity) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(1, 96, 64), new THREE.ShaderMaterial({
        uniforms: { uOpacity: { value: opacity } },
        transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
        vertexShader: `varying vec3 vN; varying vec3 vV;
          void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0);
            vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz);
            gl_Position = projectionMatrix * mv; }`,
        fragmentShader: `uniform float uOpacity; varying vec3 vN; varying vec3 vV;
          void main(){ float fr = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.2);
            vec3 col = mix(vec3(0.45,0.75,1.0), vec3(1.0,0.78,0.42), fr);
            gl_FragColor = vec4(col, (0.05 + fr*0.85) * uOpacity); }`
      }));
      m.visible = false; lcGroup.add(m); return m;
    }
    const waveSphere = lcShell(1.0);
    const waveEcho1 = lcShell(0.35);
    const waveEcho2 = lcShell(0.18);
    const waveRing = new THREE.Mesh(new THREE.RingGeometry(0.985, 1.015, 160),
      new THREE.MeshBasicMaterial({ color: 0xFFD98C, transparent: true, opacity: 0.9, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending }));
    waveRing.rotation.x = -Math.PI / 2; waveRing.visible = false;
    lcGroup.add(waveRing);

    // Photon particles riding the wavefront shell
    const lcPhCount = 900;
    const lcPhGeo = new THREE.BufferGeometry();
    const lcPhPos = new Float32Array(lcPhCount * 3);
    const lcPhDir = [];
    for (let i = 0; i < lcPhCount; i++) {
      const u = Math.random() * 2 - 1, th = Math.random() * Math.PI * 2, s2 = Math.sqrt(1 - u * u);
      lcPhDir.push([s2 * Math.cos(th), u, s2 * Math.sin(th)]);
    }
    lcPhGeo.setAttribute('position', new THREE.BufferAttribute(lcPhPos, 3));
    const lcPhotons = new THREE.Points(lcPhGeo, new THREE.PointsMaterial({ color: 0xFFE6A6, size: 0.13, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false }));
    lcPhotons.visible = false;
    lcGroup.add(lcPhotons);

    // Planets: distinct sizes, orbit rings, fading trails, atmosphere rims, labels
    const lcMeshes = {};
    const lcTrails = {};
    const lcFlashes = {};
    LC_TARGETS.forEach(p => {
      const ringPts = [];
      for (let a = 0; a <= 128; a++) { const t = a / 128 * Math.PI * 2; ringPts.push(new THREE.Vector3(Math.cos(t) * p.orbitR, 0, Math.sin(t) * p.orbitR)); }
      const ring = new THREE.Line(new THREE.BufferGeometry().setFromPoints(ringPts),
        new THREE.LineBasicMaterial({ color: new THREE.Color(p.color), transparent: true, opacity: 0.28 }));
      lcGroup.add(ring);

      const grp = new THREE.Group();
      const body = new THREE.Mesh(new THREE.SphereGeometry(p.size, 48, 36),
        new THREE.MeshStandardMaterial({ color: new THREE.Color(p.color), roughness: 0.55, metalness: 0.08, emissive: new THREE.Color(p.color), emissiveIntensity: 0.12 }));
      grp.add(body);
      if (p.id === 'earth' || p.id === 'venus') {
        const atmo = new THREE.Mesh(new THREE.SphereGeometry(p.size * 1.22, 48, 36), new THREE.ShaderMaterial({
          transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.BackSide,
          uniforms: { uColor: { value: new THREE.Color(p.id === 'earth' ? 0x5EA8E8 : 0xE8C98C) } },
          vertexShader: `varying vec3 vN; void main(){ vN = normalize(normalMatrix * normal);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
          fragmentShader: `uniform vec3 uColor; varying vec3 vN;
            void main(){ float f = pow(0.72 - dot(vN, vec3(0.0,0.0,1.0)), 2.4);
              gl_FragColor = vec4(uColor, clamp(f,0.0,1.0) * 0.9); }`
        }));
        grp.add(atmo);
      }
      const labelCanvas = document.createElement('canvas'); labelCanvas.width = 256; labelCanvas.height = 64;
      const lctx = labelCanvas.getContext('2d');
      lctx.font = '600 30px "DM Mono", monospace'; lctx.textAlign = 'center';
      lctx.fillStyle = 'rgba(242,237,228,0.92)';
      lctx.fillText(p.id.toUpperCase(), 128, 40);
      const label = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(labelCanvas), transparent: true, depthWrite: false }));
      label.scale.set(2.4, 0.6, 1); label.position.y = p.size + 0.55;
      grp.add(label);
      lcGroup.add(grp);
      lcMeshes[p.id] = grp;

      const trailGeo = new THREE.BufferGeometry();
      trailGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(90 * 3), 3));
      const trail = new THREE.Line(trailGeo, new THREE.LineBasicMaterial({ color: new THREE.Color(p.color), transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false }));
      trail.frustumCulled = false;
      lcGroup.add(trail);
      lcTrails[p.id] = { line: trail, pts: [] };

      const flash = new THREE.Mesh(new THREE.RingGeometry(0.9, 1.0, 64),
        new THREE.MeshBasicMaterial({ color: 0xFFD98C, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending }));
      flash.rotation.x = -Math.PI / 2; flash.visible = false;
      lcGroup.add(flash);
      lcFlashes[p.id] = { mesh: flash, t: 1e9 };
    });
    lcGroup.visible = false;
    scene.add(lcGroup);

    // Raycaster for clicking planets in Orrery
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    function pickBody(e) {
      const r = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1;
      pointer.y = -((e.clientY - r.top) / r.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const targets = [orrerySun, ...Object.values(planetMeshes).map(p => p.mesh)];
      const hits = raycaster.intersectObjects(targets, true);
      for (const hit of hits) {
        let obj = hit.object;
        while (obj && !obj.userData.bodyId) obj = obj.parent;
        if (obj && obj.userData.bodyId) return obj.userData.bodyId;
      }
      return null;
    }
    // Click picking lives on the viewport, not the canvas: pointer capture
    // for drag-rotate retargets the click event to the viewport element.
    vp.addEventListener('click', (e) => {
      if (state.scene !== 'orrery') return;
      if (e.target.closest('button') || e.target.closest('input') || e.target.closest('.obs-hud')) return;
      if (performance.now() < camState.suppressClickUntil) return; // it was a drag
      const id = pickBody(e);
      if (id) {
        focusBody(id, camState.focusId === id ? Math.min(4, camState.focusLevel + 1) : 2);
        playChime(659.25);
      }
    });
    vp.addEventListener('dblclick', (e) => {
      if (state.scene !== 'orrery') return;
      if (e.target.closest('button') || e.target.closest('.obs-hud')) return;
      if (!pickBody(e)) resetSystemView();
    });
    // Public camera API (also used by automated live-site tests)
    window.CosmosOrrery = {
      focusBody, resetSystemView,
      getState: () => ({ scene: state.scene, focusId: camState.focusId,
        focusLevel: camState.focusLevel, dist: camState.dist, targetDist: camState.targetDist,
        target: [camState.tx, camState.ty, camState.tz],
        selectedId: orreryState.selectedId, transitioning: !!camState.transition }),
      bodyPosition: (id) => {
        if (id === 'sun') return [0, 0, 0];
        const en = planetMeshes[id];
        return en ? [en.mesh.position.x, en.mesh.position.y, en.mesh.position.z] : null;
      }
    };

    switchThreeScene = (name) => {
      sunGroup.visible = name === 'sun';
      orreryGroup.visible = name === 'orrery';
      lcGroup.visible = name === 'lightcone';
    };
    switchThreeScene(state.scene);
    camState.targetDist = state.scene === 'sun' ? 11.5 : state.scene === 'orrery' ? defaultOrreryDist() : 26;
    camState.dist = camState.targetDist;
    camState.targetPitch = state.scene === 'sun' ? 0.28 : state.scene === 'orrery' ? 0.60 : 0.62;

    const resizeObs = new ResizeObserver(() => {
      const nw = mount.clientWidth || 960;
      const nh = mount.clientHeight || 520;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(nw, nh);
    });
    resizeObs.observe(mount);

    let lastT = performance.now();
    function tick(now) {
      // Camera/transitions run on wall-clock time (capped 0.25s) so a fly-to
      // takes its stated duration even on a slow device; simulation time is
      // capped tighter so orbits never jump.
      const rawDt = Math.min(0.5, Math.max(0.0001, (now - lastT) / 1000));
      const dt = REDUCED_MOTION ? 0 : Math.min(0.05, rawDt);
      lastT = now;
      stars.rotation.y += dt * 0.008;

      // Update Sun Shader + photons
      if (state.scene === 'sun') {
        sunUniforms.uTime.value += dt;
        sunUniforms.uCut.value = sunState.cutaway;
        outerSun.rotation.y += dt * 0.06;
        const arr = phGeo.attributes.position.array;
        for (let i = 0; i < phCount; i++) {
          const d = phData[i];
          d.r += dt * d.speed * sunState.photonSpeed * 1.4;
          if (d.r > 6.6) d.r = 0.85;
          arr[i * 3] = d.dir.x * d.r;
          arr[i * 3 + 1] = d.dir.y * d.r;
          arr[i * 3 + 2] = d.dir.z * d.r;
        }
        phGeo.attributes.position.needsUpdate = true;
      }

      // Update Orrery (Kepler-solved positions; angle = Earth mean anomaly)
      if (state.scene === 'orrery') {
        orreryUniforms.uTime.value += dt;
        const advanceDelta = orreryState.playing ? dt * 0.35 * orreryState.speed : 0;
        orreryState.angle += advanceDelta;
        orrerySun.rotation.y += dt * 0.03;
        orreryGlow.scale.setScalar(11.5 + Math.sin(orreryUniforms.uTime.value * 1.6) * 0.35);
        if (advanceDelta && orreryScale.pop) updatePopulations(advanceDelta);
        let earthPos = null;
        Object.entries(planetMeshes).forEach(([id, entry]) => {
          if (id === 'jwst') return;
          const b = entry.data;
          const st = keplerState(b, orreryState.angle);
          entry.mesh.position.set(st.x, st.y, st.z);
          if (entry.spinMesh && orreryState.playing) entry.spinMesh.rotation.y += dt * entry.spin * orreryState.speed;
          if (id === 'earth') earthPos = st;
          // Analytic trail over the last 16% of this body's own orbit
          const trail = orreryTrails[id];
          if (trail) {
            const arr = trail.geometry.attributes.position.array;
            const seg = arr.length / 3;
            for (let i = 0; i < seg; i++) {
              const back = (1 - i / (seg - 1)) * Math.PI * 2 * 0.16;
              const tp = keplerStateAtM(b, st.M - back);
              arr[i*3] = tp.x; arr[i*3+1] = tp.y; arr[i*3+2] = tp.z;
            }
            trail.geometry.attributes.position.needsUpdate = true;
          }
        });
        // Moon around Earth: 13.3687 sidereal laps per Earth year
        if (earthPos && earthMoonOrbit && earthMoonMesh) {
          earthMoonOrbit.position.set(earthPos.x, earthPos.y, earthPos.z);
          const ma = orreryState.angle * 13.3687 + 1.1;
          earthMoonMesh.position.set(
            Math.cos(ma) * 1.05,
            Math.sin(ma) * Math.sin(5.14 * DEG) * 1.05,
            Math.sin(ma) * Math.cos(5.14 * DEG) * 1.05);
        }
        // JWST halo orbit around Sun-Earth L2: L2 sits anti-sunward of Earth;
        // the halo loop period is ~6 months (twice Earth's mean-anomaly rate).
        // Display offset/amplitudes are exaggerated (true L2 offset is 0.010 AU).
        if (earthPos && planetMeshes.jwst) {
          const eLen = Math.hypot(earthPos.x, earthPos.y, earthPos.z) || 1;
          const ux = earthPos.x / eLen, uy = earthPos.y / eLen, uz = earthPos.z / eLen;
          // tangent = direction of Earth's orbital motion (approx, ecliptic)
          let tx = -uz, ty = 0, tz = ux;
          const tLen = Math.hypot(tx, ty, tz) || 1; tx /= tLen; tz /= tLen;
          const l2x = earthPos.x + ux * 0.95, l2y = earthPos.y + uy * 0.95, l2z = earthPos.z + uz * 0.95;
          const haloPos = (phase) => ({
            x: l2x + ux * Math.cos(phase) * 0.34 + tx * Math.sin(phase) * 0.58,
            y: l2y + uy * Math.cos(phase) * 0.34 + Math.sin(phase * 1.0 + 0.9) * 0.30,
            z: l2z + uz * Math.cos(phase) * 0.34 + tz * Math.sin(phase) * 0.58
          });
          const phase = orreryState.angle * 2 + 0.7;
          const hp = haloPos(phase);
          planetMeshes.jwst.mesh.position.set(hp.x, hp.y, hp.z);
          planetMeshes.jwst.mesh.lookAt(0, 0, 0);   // sunshield faces the Sun
          if (jwstHaloLine) {
            const arr = jwstHaloLine.geometry.attributes.position.array;
            const seg = arr.length / 3;
            for (let i = 0; i < seg; i++) {
              const pp = haloPos(phase - (1 - i / (seg - 1)) * Math.PI * 2);
              arr[i*3] = pp.x; arr[i*3+1] = pp.y; arr[i*3+2] = pp.z;
            }
            jwstHaloLine.geometry.attributes.position.needsUpdate = true;
          }
        }
        // Major moons at true period ratios (marker distance exaggerated)
        moonMeshes.forEach(m => {
          const ma = orreryState.angle * 365.256 / m.periodDays * (m.retro ? -1 : 1) + m.phase;
          m.mesh.position.set(Math.cos(ma) * m.orbitR, Math.sin(ma) * m.orbitR * 0.18, Math.sin(ma) * m.orbitR);
        });
        // Comet tails: anti-sunward, length/brightness ~ 1/r^2 sublimation
        Object.entries(cometTails).forEach(([id, ct]) => {
          const entry = planetMeshes[id];
          if (!entry) return;
          const pos = entry.mesh.position;
          const rAU = Math.max(0.05, keplerState(entry.data, orreryState.angle).rAU);
          const len = Math.min(3.2, Math.max(0.12, 1.9 / rAU));
          const dir = pos.clone().normalize();
          const arr = ct.tail.geometry.attributes.position.array;
          arr[0] = 0; arr[1] = 0; arr[2] = 0;
          arr[3] = dir.x * len; arr[4] = dir.y * len; arr[5] = dir.z * len;
          ct.tail.geometry.attributes.position.needsUpdate = true;
          ct.tail.material.opacity = Math.min(0.9, Math.max(0.08, 1.4 / (rAU * rAU)));
          ct.coma.scale.setScalar(Math.min(1.6, Math.max(0.3, 1.1 / rAU)));
          ct.coma.material.opacity = Math.min(0.7, Math.max(0.1, 0.9 / (rAU * rAU)));
        });
        // Labels: major bodies always, any other body while selected;
        // hidden when the camera is closer than the label is wide.
        Object.values(planetMeshes).forEach(entry => {
          if (entry.label) {
            const wanted = !entry.isSmall || MAJOR_LABEL_IDS.includes(entry.data.id)
              || orreryState.selectedId === entry.data.id;
            entry.label.visible = wanted && camState.dist > entry.label.scale.x * 2.3;
          }
          if (entry.hitProxy) {
            const want = Math.max(displayRadiusFor(entry.data) * 1.7,
              Math.min(0.55, camState.dist * 0.02));
            entry.hitProxy.scale.setScalar(want / entry.proxyBase);
          }
        });
        // Selection ring follows the chosen body
        if (planetMeshes.jwst) {
          planetMeshes.jwst.mesh.visible = !(camState.focusId && camState.focusId !== 'jwst' && camState.dist < 1.6);
        }
        const sel = planetMeshes[orreryState.selectedId];
        if (sel && camState.dist > displayRadiusFor(sel.data) * 7) {
          orrerySelRing.visible = true;
          orrerySelRing.position.copy(sel.mesh.position);
          const base = camState.dist > 12 ? Math.max(0.75, displayRadiusFor(sel.data) * 2.1) : displayRadiusFor(sel.data) * 2.5;
          orrerySelRing.scale.setScalar(base * (1 + Math.sin(orreryUniforms.uTime.value * 3.2) * 0.07));
          orrerySelRing.material.opacity = 0.65 + Math.sin(orreryUniforms.uTime.value * 3.2) * 0.25;
        } else {
          orrerySelRing.visible = false;
        }
        // Live HUD telemetry (instantaneous r / vis-viva v / light time)
        orreryHudTick = (orreryHudTick + 1) % 20;
        if (orreryHudTick === 0) updateObsHud();
      }

      // Update Light Cone 8:20
      if (state.scene === 'lightcone') {
        lcUniforms.uTime.value += dt;
        lcSun.visible = !lcState.released;
        lcGlow.visible = !lcState.released;
        if (!lcState.released) lcSun.rotation.y += dt * 0.05;
        if (lcState.released) {
          lcState.elapsedSec += dt * 68; // sped up for interactive clarity
          const rScale = lcState.elapsedSec * (10.6 / 499); // Earth hit at 499s (08:19)
          lcState.waveR = rScale;
          waveSphere.visible = waveEcho1.visible = waveEcho2.visible = waveRing.visible = lcPhotons.visible = true;
          waveSphere.scale.setScalar(Math.max(0.2, rScale));
          waveEcho1.scale.setScalar(Math.max(0.2, rScale * 0.94));
          waveEcho2.scale.setScalar(Math.max(0.2, rScale * 0.88));
          waveRing.scale.setScalar(Math.max(0.2, rScale));
          const fade = Math.max(0.25, 1 - rScale * 0.018);
          waveSphere.material.uniforms.uOpacity.value = fade;
          waveRing.material.opacity = 0.9 * fade;
          for (let i = 0; i < lcPhCount; i++) {
            const d = lcPhDir[i];
            lcPhPos[i*3] = d[0] * rScale; lcPhPos[i*3+1] = d[1] * rScale; lcPhPos[i*3+2] = d[2] * rScale;
          }
          lcPhGeo.attributes.position.needsUpdate = true;
          lcUpdateGrid(rScale); // well flattens behind the causal front
          const mm = String(Math.floor(lcState.elapsedSec / 60)).padStart(2, '0');
          const ss = String(Math.floor(lcState.elapsedSec % 60)).padStart(2, '0');
          document.getElementById('lc-clock').textContent = `T+ ${mm}:${ss}`;
        } else {
          waveSphere.visible = waveEcho1.visible = waveEcho2.visible = waveRing.visible = lcPhotons.visible = false;
          lcUpdateGrid(-1);
        }

        lcPlanets.forEach(p => {
          const omega = 0.55 / Math.sqrt(p.orbitR / 4.5);
          if (!p.freed) {
            p.curAngle += dt * omega;
            p.x = Math.cos(p.curAngle) * p.orbitR;
            p.z = Math.sin(p.curAngle) * p.orbitR;
            if (lcState.released && lcState.elapsedSec >= p.sec) {
              p.freed = true;
              p.vx = -Math.sin(p.curAngle) * p.orbitR * omega;
              p.vz = Math.cos(p.curAngle) * p.orbitR * omega;
              const chip = document.querySelector(`.lc-chip[data-p="${p.id}"]`);
              if (chip) chip.classList.add('hit');
              const fl = lcFlashes[p.id];
              fl.t = 0; fl.mesh.visible = true;
              fl.mesh.position.set(p.x, 0, p.z);
              playChime(p.id === 'earth' ? 587.33 : 493.88);
            }
          } else {
            p.x += p.vx * dt;
            p.z += p.vz * dt;
          }
          lcMeshes[p.id].position.set(p.x, 0, p.z);
          const tr = lcTrails[p.id];
          if (tr.pts.length >= 3) {
            const lx = tr.pts[tr.pts.length - 3], lz = tr.pts[tr.pts.length - 1];
            if (Math.hypot(p.x - lx, p.z - lz) > 2.5) tr.pts.length = 0;
          }
          tr.pts.push(p.x, 0, p.z);
          if (tr.pts.length > 90 * 3) tr.pts.splice(0, 3);
          const tarr = tr.line.geometry.attributes.position.array;
          tarr.fill(0); tarr.set(tr.pts);
          tr.line.geometry.setDrawRange(0, tr.pts.length / 3);
          tr.line.geometry.attributes.position.needsUpdate = true;
          const fl = lcFlashes[p.id];
          if (fl.t < 1.4) {
            fl.t += dt;
            const k = Math.max(0.001, fl.t / 1.4);
            fl.mesh.scale.setScalar(0.6 + k * 3.2);
            fl.mesh.material.opacity = 0.85 * (1 - k);
            if (fl.t >= 1.4) fl.mesh.visible = false;
          }
        });
      }

      // ---- Camera: inertia, eased fly-to transitions, exact follow lock ----
      // Runs AFTER bodies move, so a locked body never lags off-centre,
      // even Mercury at high time speed.
      if (activePointers.size === 0 && (Math.abs(camState.velYaw) > 0.00004 || Math.abs(camState.velPitch) > 0.00004)) {
        camState.targetYaw += camState.velYaw;
        camState.targetPitch = Math.max(-1.25, Math.min(1.35, camState.targetPitch + camState.velPitch));
        const decay = Math.exp(-rawDt * 2.4);
        camState.velYaw *= decay; camState.velPitch *= decay;
      }
      const dampK = 1 - Math.exp(-rawDt * 7.5);
      camState.yaw += (camState.targetYaw - camState.yaw) * dampK;
      camState.pitch += (camState.targetPitch - camState.pitch) * dampK;
      let desiredX = 0, desiredY = 0, desiredZ = 0;
      if (state.scene === 'orrery' && camState.focusId && camState.focusId !== 'sun') {
        const en = planetMeshes[camState.focusId];
        if (en) { desiredX = en.mesh.position.x; desiredY = en.mesh.position.y; desiredZ = en.mesh.position.z; }
      }
      if (camState.transition) {
        const tr = camState.transition;
        tr.t += rawDt / tr.dur;
        const x = Math.min(1, tr.t);
        const ease = x * x * x * (x * (x * 6 - 15) + 10); // smootherstep
        camState.tx = tr.fromX + (desiredX - tr.fromX) * ease;
        camState.ty = tr.fromY + (desiredY - tr.fromY) * ease;
        camState.tz = tr.fromZ + (desiredZ - tr.fromZ) * ease;
        camState.dist = Math.exp(Math.log(tr.fromDist) + (Math.log(tr.toDist) - Math.log(tr.fromDist)) * ease);
        if (x >= 1) { camState.transition = null; camState.dist = tr.toDist; }
      } else {
        camState.tx = desiredX; camState.ty = desiredY; camState.tz = desiredZ;
        camState.dist += (camState.targetDist - camState.dist) * (1 - Math.exp(-rawDt * 6));
        if (Math.abs(camState.targetDist - camState.dist) < camState.targetDist * 0.0005) {
          camState.dist = camState.targetDist;
        }
      }
      const lookX = camState.tx + camState.panX;
      const lookY = camState.ty + camState.panY;
      const lookZ = camState.tz + camState.panZ;
      camera.position.set(
        lookX + Math.cos(camState.pitch) * Math.sin(camState.yaw) * camState.dist,
        lookY + Math.sin(camState.pitch) * camState.dist,
        lookZ + Math.cos(camState.pitch) * Math.cos(camState.yaw) * camState.dist
      );
      camera.lookAt(lookX, lookY, lookZ);
      camera.near = Math.max(0.0004, camState.dist / 3000);
      camera.far = Math.max(400, camState.dist * 60 + 3000000 * (orreryScale.dist === 'true' ? 1 : 0.001));
      camera.updateProjectionMatrix();
      stars.position.set(lookX, lookY, lookZ);
      stars.scale.setScalar(Math.max(1, camState.dist / 46));

      renderer.render(scene, camera);
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);

    threeReady = true;
    badge.textContent = 'WEBGL 3D SHADER · LIVE';
  }

  /* Graceful HiDPI 2D Fallback if WebGL or CDN unavailable */
  function init2DFallback() {
    const mount = document.getElementById('obs-webgl-mount');
    const c = document.getElementById('obs-2d-canvas');
    const badge = document.getElementById('obs-engine-badge');
    mount.style.display = 'none';
    c.style.display = 'block';
    badge.textContent = 'HiDPI 2D ENGINE · LIVE';
    const ctx = c.getContext('2d');

    function fit() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      c.width = (c.clientWidth || 960) * dpr;
      c.height = (c.clientHeight || 520) * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    fit();
    window.addEventListener('resize', fit);

    function draw(now) {
      const w = c.clientWidth || 960;
      const h = c.clientHeight || 520;
      ctx.clearRect(0, 0, w, h);
      const cx = w / 2, cy = h / 2;
      const zoom = 26 / Math.max(0.12, camState.dist);

      if (state.scene === 'sun') {
        const r = Math.min(w, h) * 0.28 * zoom;
        const g = ctx.createRadialGradient(cx, cy, r * 0.1, cx, cy, r * 1.45);
        g.addColorStop(0, '#FFF6DA');
        g.addColorStop(0.45, '#E0A358');
        g.addColorStop(1, 'rgba(224,163,88,0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(cx, cy, r * 1.45, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#E0782A';
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
        if (sunState.cutaway > 0.02) {
          ctx.save();
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.arc(cx, cy, r * 1.02, -Math.PI / 2, -Math.PI / 2 + sunState.cutaway * Math.PI * 1.2);
          ctx.closePath(); ctx.clip();
          [[r*0.78,'#C84E1D'],[r*0.54,'#F2A843'],[r*0.28,'#FFF7DE']].forEach(([rr, col]) => {
            ctx.fillStyle = col; ctx.beginPath(); ctx.arc(cx, cy, rr, 0, Math.PI * 2); ctx.fill();
          });
          ctx.restore();
        }
      } else if (state.scene === 'lightcone') {
        const sc = Math.min(w, h) * 0.021 * zoom;
        if (lcState.released) {
          lcState.elapsedSec += 12;
          lcState.waveR = lcState.elapsedSec * (10.6 / 499);
        }
        ctx.fillStyle = '#F2B864';
        ctx.beginPath(); ctx.arc(cx, cy, 10, 0, Math.PI * 2); ctx.fill();
        LC_TARGETS.forEach(t => {
          const rx = t.orbitR * sc * 2.0;
          ctx.strokeStyle = 'rgba(255,255,255,0.12)';
          ctx.beginPath(); ctx.arc(cx, cy, rx, 0, Math.PI * 2); ctx.stroke();
          const hit = lcState.elapsedSec >= t.sec;
          ctx.fillStyle = hit ? '#7ED6DF' : t.color;
          ctx.beginPath(); ctx.arc(cx + rx, cy, hit ? 7 : 5, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = 'rgba(242,237,228,0.78)';
          ctx.font = '11px "DM Mono", monospace';
          ctx.fillText(t.id.toUpperCase() + (hit ? ' ✓' : ''), cx + rx - 14, cy + 20);
        });
        if (lcState.released) {
          const wr = Math.min(Math.max(w, h) * 0.75, lcState.waveR * sc * 2.0);
          ctx.strokeStyle = 'rgba(224,163,88,0.88)';
          ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(cx, cy, wr, 0, Math.PI * 2); ctx.stroke();
          ctx.lineWidth = 1;
        }
      } else {
        // 2D fallback: same Kepler solution, projected (x, z squashed, y lifted)
        if (orreryState.playing && state.scene === 'orrery') orreryState.angle += 0.006 * orreryState.speed;
        const sc = Math.min(w, h) * 0.0135 * zoom * (orreryScale.dist === 'true' ? 0.10 : 1);
        let fx = 0, fy = 0, fz = 0;
        const fb = focusBodyData();
        if (fb && fb.id !== 'sun' && fb.id !== 'jwst') {
          const fp = keplerState(fb, orreryState.angle);
          fx = fp.x; fy = fp.y; fz = fp.z;
        }
        const proj = (pt) => [cx + (pt.x - fx) * sc, cy + (pt.z - fz) * sc * 0.62 - (pt.y - fy) * sc * 0.9];
        const sunPx = SOLAR_BODIES[0].radius * sc;   // same single size scale as 3D
        const [sunX, sunY] = proj({ x: 0, y: 0, z: 0 });
        const sg = ctx.createRadialGradient(sunX, sunY, 2, sunX, sunY, Math.max(2, sunPx * 1.5));
        sg.addColorStop(0, '#FFF6DA'); sg.addColorStop(0.45, '#F2B864'); sg.addColorStop(1, 'rgba(224,163,88,0)');
        ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(sunX, sunY, sunPx * 1.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#F2B864'; ctx.beginPath(); ctx.arc(sunX, sunY, sunPx, 0, Math.PI * 2); ctx.fill();
        let earthPt = null;
        SOLAR_BODIES.slice(1).forEach(b => {
          if (b.id === 'jwst') return;
          if (b.small && !MAJOR_LABEL_IDS.includes(b.id) && orreryState.selectedId !== b.id) return;
          ctx.strokeStyle = 'rgba(255,255,255,0.16)';
          ctx.beginPath();
          for (let i = 0; i <= 128; i++) {
            const [px, py] = proj(keplerPoint(b, i / 128 * Math.PI * 2));
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.stroke();
          const st = keplerState(b, orreryState.angle);
          if (b.id === 'earth') earthPt = st;
          const [px, py] = proj(st);
          ctx.fillStyle = b.color;
          ctx.beginPath(); ctx.arc(px, py, Math.max(1.2, displayRadiusFor(b) * sc), 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = 'rgba(242,237,228,0.8)';
          ctx.font = '10px "DM Mono", monospace';
          ctx.fillText(b.nameEn.split(' ')[0].toUpperCase(), px + 8, py - 6);
        });
        if (earthPt) {
          const eLen = Math.hypot(earthPt.x, earthPt.z) || 1;
          const jx = earthPt.x + earthPt.x / eLen * 0.95, jz = earthPt.z + earthPt.z / eLen * 0.95;
          const [px, py] = proj({ x: jx, y: earthPt.y, z: jz });
          ctx.fillStyle = '#F5D076';
          ctx.beginPath(); ctx.arc(px, py, 3.5, 0, Math.PI * 2); ctx.fill();
          ctx.fillText('JWST @ L2', px + 8, py - 6);
          const ma = orreryState.angle * 13.3687 + 1.1;
          const [mx, my] = proj({ x: earthPt.x + Math.cos(ma) * 1.05, y: earthPt.y, z: earthPt.z + Math.sin(ma) * 1.05 });
          ctx.fillStyle = '#C8CED4';
          ctx.beginPath(); ctx.arc(mx, my, realRadius(1737.4) * sc, 0, Math.PI * 2); ctx.fill();
        }
      }
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  /* Wait briefly for deferred Three.js CDN, else graceful 2D fallback */
  function bootObservatory(tries = 0) {
    if (window.THREE) {
      initThreeObservatory();
    } else if (tries < 22) {
      setTimeout(() => bootObservatory(tries + 1), 150);
    } else {
      init2DFallback();
    }
  }

  /* Initialize Everything */
  applyI18n();
  onScrollUpdate();
  bootObservatory();
})();

/* WebGL context-loss recovery (audit P0): never leave a dead black canvas. */
(function () {
  function showContextNotice(restored) {
    var old = document.getElementById('webgl-context-notice');
    if (old) old.remove();
    var box = document.createElement('div');
    box.id = 'webgl-context-notice';
    box.setAttribute('role', 'alert');
    box.style.cssText = 'position:fixed;inset-inline:1rem;bottom:1rem;z-index:9999;max-width:34rem;margin-inline:auto;padding:1rem 1.1rem;border:1px solid rgba(224,163,88,.55);border-radius:14px;background:rgba(10,11,16,.94);color:#F2EDE4;font:500 .95rem/1.9 Vazirmatn,system-ui,sans-serif;text-align:center;box-shadow:0 18px 50px rgba(0,0,0,.5)';
    box.innerHTML = restored
      ? 'اتصال گرافیکی برگشت؛ برای ادامهٔ رصدخانه صفحه را تازه کنید. <button type="button" style="margin-inline-start:.5rem;padding:.3rem .9rem;border-radius:999px;border:1px solid rgba(224,163,88,.7);background:transparent;color:#E0A358;cursor:pointer;font:inherit">تازه‌کردن</button>'
      : 'اتصال گرافیکی مرورگر موقتاً قطع شد؛ متن و مقاله‌ها در دسترس‌اند و رصدخانه با تازه‌کردن صفحه برمی‌گردد. <button type="button" style="margin-inline-start:.5rem;padding:.3rem .9rem;border-radius:999px;border:1px solid rgba(224,163,88,.7);background:transparent;color:#E0A358;cursor:pointer;font:inherit">تازه‌کردن</button>';
    box.querySelector('button').addEventListener('click', function () { location.reload(); });
    document.body.appendChild(box);
  }
  document.addEventListener('webglcontextlost', function (e) { e.preventDefault(); showContextNotice(false); }, true);
  document.addEventListener('webglcontextrestored', function () { showContextNotice(true); }, true);
})();
