# نقشه دقیق اتصال فصل ۱، قسمت ۲ به سایت آتلیه کیهان (`cosmos-atelier`)

**آدرس زنده بررسی‌شده:** `https://space-cast-merlin.github.io/cosmos-atelier/`
**عنوان صفحه:** `آتلیه کیهان | COSMOS ATELIER — نسخه سطح ۷`
**بخش‌های واقعی موجود در صفحه:** `#top` · `#observatory` · `#gallery` · `#scale-ribbon` · `#archive`
**تگ واقعی ریلیز ویدیوهای قسمت ۲ در GitHub Releases:** `https://github.com/space-cast-merlin/cosmos-atelier/releases/tag/s01e02-videos`

## ۱. دو نسخهٔ موجود روی سایت vs نسخهٔ جدید این بسته
روی ریلیز `s01e02-videos` سایت هم‌اکنون این دو فایل قرار دارند (که نباید دوباره دانلود شوند):
- `Sun_S01E02_Documentary_FA.mp4` (`110,207,822` بایت، `220.2` ثانیه، `1280×720`، `25 fps`)
- `Sun_S01E02_NatGeo_Ultimate_FA.mp4` (`255,084,083` بایت، `263.70` ثانیه، `1920×1080`، `30 fps`)

فایل تولیدشده در این گفتگو یک **نسخه/تدوین مستقل و سوم** است:
- **`Astronomy_S01E02_Sun_FA.mp4`** — **`91,986,660` بایت**، **`194.50` ثانیه (`03:14`)**، **`1280×720`**، **`30 fps`**، H.264/AAC استریو
- **SHA-256:** `452721646a2de3f892f6d38c672324920be81cf4e7ededabf5903c755f4bfa48`
- **ویژگی متمایز:** تدوین فشرده و سبک‌تر (~۸۷.۷ مگابایت) برای پخش سریع وب/موبایل با ۲۰ نمای واقعی NASA SDO/Parker، زیرنویس‌های مینیمال RTL فارسی متصل و گویندگی `fa-IR` `Charon` همراه با پد فضایی `−25 dB`.

## ۲. محل قرارگیری دقیق در مخزن `space-cast-merlin/cosmos-atelier`
بر اساس ارجاعات واقعی صفحهٔ زنده (`content/SEASON1_CONTENT_FA_EN.md`, `docs/WIRING_MAP_AND_GAPS_FA.md`, `manifest/HANDOFF_MANIFEST_S01.json`, `assets/s01e02/`):

| فایل در این بسته | محل قرارگیری در ریپو / ریلیز | بخش متصل در سایت |
| --- | --- | --- |
| `Astronomy_S01E02_Sun_FA.mp4` | آپلود در GitHub Release `s01e02-videos` (`.../releases/download/s01e02-videos/Astronomy_S01E02_Sun_FA.mp4`) | کارت `byId.S01E02` در `#gallery` و بخش `#archive` (به‌عنوان نسخهٔ سوم / وب سبک ۳:۱۴) |
| `S01E02_Sun_Lesson_FA.md` | `content/s01e02/S01E02_Sun_Lesson_FA.md` (یا ادغام در `content/SEASON1_CONTENT_FA_EN.md`) | متن کامل درس ۷بخشی در کارت/مودال `byId.S01E02` و بخش `#archive` |
| `FILE_MANIFEST_S01E02.json` / `.md` | `manifest/FILE_MANIFEST_S01E02.json` (به‌عنوان مکمل `manifest/HANDOFF_MANIFEST_S01.json`) | بخش `#archive` («همهٔ مطالب و دارایی‌های فصل اول») |
| `MISSING_ITEMS_FA.md` | `docs/MISSING_ITEMS_S01E02_FA.md` (یا ادغام در `docs/WIRING_MAP_AND_GAPS_FA.md`) | مستندات فنی مخزن |
| `assets/thumbnails/verify_c1.jpg` | `assets/s01e02/Astronomy_S01E02_Thumb_FA.jpg` (مکمل `Sun_S01E02_Cover_FA.png` و `Sun_S01E02_NatGeo_Cover_FA.png`) | تصویر پیش‌نمایش نسخه ۳:۱۴ در کارت `byId.S01E02` |
| `assets/overlays/ov_c1.png` … `ov_c6.png` | `assets/s01e02/overlays/` | دارایی‌های گرافیکی بازتولید زیرنویس |
| `assets/audio/s01e02_p1_hook.wav` … `p6.wav` | `assets/s01e02/audio/` (اختیاری) | قطعات اصلی گویندگی فارسی جهت بازتدوین |

## ۳. ورودی پیشنهادی برای افزودن به کارت `byId.S01E02`
```json
{
  "variant_id": "s01e02-web-lite-3m14",
  "label_fa": "نسخهٔ فشرده وب (۳:۱۴ • ۷۲۰p • گویندگی فارسی)",
  "file_name": "Astronomy_S01E02_Sun_FA.mp4",
  "bytes": 91986660,
  "duration_sec": 194.5,
  "duration_label": "03:14",
  "resolution": "1280x720",
  "fps": 30,
  "sha256": "452721646a2de3f892f6d38c672324920be81cf4e7ededabf5903c755f4bfa48",
  "release_tag": "s01e02-videos",
  "subtitles_srt": null,
  "drive_url": null
}
```

## ۴. وضعیت قسمت‌های ۳ تا ۸
- **قسمت‌های ۳ تا ۸ (ماه تا مرور فصل ۱):** **وجود ندارد.** تازه‌ترین قسمت تولیدشده همان `S01E02` است.
