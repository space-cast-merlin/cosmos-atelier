import json
import os
import subprocess
import numpy as np
from PIL import Image, ImageDraw
from scipy.io import wavfile
from scipy.signal import butter, sosfilt
from weasyprint import HTML

INTER = 'artifacts/file_generation/ttl=63d/intermediate/s01e02'
AUDIO_DIR = '/working_dir/c_c24d5bdf989d2b69/user_uploaded_files/ttl=63d/tool_generated'
OUT_MP4 = 'artifacts/file_generation/ttl=63d/output/Astronomy_S01E02_Sun_FA.mp4'
os.makedirs(INTER, exist_ok=True)
os.makedirs(os.path.dirname(OUT_MP4), exist_ok=True)

CHAPTERS = [
    {
        'id': 'c1',
        'audio': 's01e02_p1_hook.wav',
        'tag': 'فصل ۱ • قسمت ۲ از ۸',
        'title': 'خورشید: راکتور هسته‌ای آسمان',
        'sub': 'بدون هیچ اکسیژنی در فضا، ۴.۶ میلیارد سال است که می‌درخشد',
        'accent': '#f59e0b',
    },
    {
        'id': 'c2',
        'audio': 's01e02_p2_fusion.wav',
        'tag': 'اعماق هسته‌ی خورشید',
        'title': 'هم‌جوشی هسته‌ای (زنجیره‌ی پروتون–پروتون)',
        'sub': 'دمای هسته: ۱۵ میلیون درجه‌ی سلسیوس • چگالی: ۱۵۰ گرم بر سانتی‌متر مکعب',
        'accent': '#ef4444',
    },
    {
        'id': 'c3',
        'audio': 's01e02_p3_emc2.wav',
        'tag': 'معادله‌ی انیشتین در عمل',
        'title': 'تبدیل جرم به انرژی خالص (E = mc²)',
        'sub': '۶۰۰ میلیون تن هیدروژن در ثانیه ← حدود ۴ میلیون تن جرم تبدیل به نور و گرما',
        'accent': '#fbbf24',
    },
    {
        'id': 'c4',
        'audio': 's01e02_p4_randomwalk.wav',
        'tag': 'سفر شگفت‌انگیز فوتون',
        'title': 'ولگردی تصادفی در منطقه‌ی تابشی',
        'sub': 'حدود ۱۷۰٬۰۰۰ سال درون خورشید • فقط ۸ دقیقه و ۲۰ ثانیه تا زمین',
        'accent': '#38bdf8',
    },
    {
        'id': 'c5',
        'audio': 's01e02_p5_surface.wav',
        'tag': 'فوتوسفر و تاج خورشید',
        'title': 'معمای تاج میلیون‌درجه‌ای',
        'sub': 'سطح خورشید: ۵٬۵۰۰ درجه‌ی سلسیوس • تاج بیرونی: بیش از ۱ تا ۲ میلیون درجه',
        'accent': '#fb923c',
    },
    {
        'id': 'c6',
        'audio': 's01e02_p6_parker_outro.wav',
        'tag': 'کاوشگر خورشیدی پارکر • ناسا',
        'title': 'سفر به درون تاج خورشید',
        'sub': 'قسمت بعدی (فصل ۱، قسمت ۳): ماه و رقص اقیانوس‌های زمین',
        'accent': '#34d399',
    },
]

# 20 distinct, clean, text-free dynamic HD shots across our 5 real NASA HD videos
# Format: (source_mp4, start_sec)
SHOT_SPECS = [
    ('sdo_year4.mp4', 18.0),
    ('sdo_year1.mp4', 76.0),
    ('sdo_year4.mp4', 34.0),
    ('sdo_year4.mp4', 48.0),
    ('sdo_year1.mp4', 24.0),
    ('sdo_year4.mp4', 64.0),
    ('sdo_year4.mp4', 82.0),
    ('sdo_year1.mp4', 48.0),
    ('sdo_year4.mp4', 98.0),
    ('sdo_year4.mp4', 114.0),
    ('sdo_year1.mp4', 68.0),
    ('sdo_year4.mp4', 128.0),
    ('sdo_year4.mp4', 142.0),
    ('sdo_flare.mp4', 31.0),
    ('sdo_year1.mp4', 96.0),
    ('sdo_recon.mp4', 37.5),
    ('sdo_year4.mp4', 158.0),
    ('sdo_year4.mp4', 172.0),
    ('parker_corona.mp4', 100.0),
    ('sdo_year4.mp4', 188.0),
]


def render_overlay_png(ch, out_png):
    accent = ch['accent']
    html_str = f"""<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
<meta charset="utf-8" />
<style>
  @page {{ size: 1280px 720px; margin: 0; }}
  * {{ box-sizing: border-box; margin: 0; padding: 0; }}
  html, body {{
    width: 1280px; height: 720px;
    background: transparent;
    font-family: 'Noto Sans Arabic', 'Noto Kufi Arabic', sans-serif;
    direction: rtl;
    position: relative;
    overflow: hidden;
  }}
  .top-pill {{
    position: absolute;
    top: 28px; right: 36px;
    padding: 8px 18px;
    border-radius: 999px;
    background: rgba(6, 10, 20, 0.72);
    border: 1.5px solid rgba(255, 255, 255, 0.18);
    color: {accent};
    font-family: 'Noto Kufi Arabic', 'Noto Sans Arabic', sans-serif;
    font-size: 16px;
    font-weight: 700;
  }}
  .lower-third {{
    position: absolute;
    bottom: 38px; right: 36px;
    max-width: 840px;
    padding: 16px 24px 18px 26px;
    border-radius: 16px;
    background: rgba(5, 8, 18, 0.76);
    border: 1.5px solid rgba(255, 255, 255, 0.15);
    border-right: 6px solid {accent};
    text-align: right;
  }}
  .title {{
    color: #ffffff;
    font-family: 'Noto Kufi Arabic', 'Noto Sans Arabic', sans-serif;
    font-size: 31px;
    font-weight: 700;
    line-height: 1.38;
    margin-bottom: 6px;
  }}
  .sub {{
    color: #e2e8f0;
    font-family: 'Noto Sans Arabic', sans-serif;
    font-size: 19px;
    font-weight: 400;
    line-height: 1.45;
  }}
  .credit {{
    position: absolute;
    bottom: 16px; left: 26px;
    color: rgba(226, 232, 240, 0.65);
    font-family: 'Noto Sans Arabic', sans-serif;
    font-size: 13px;
  }}
</style>
</head>
<body>
  <div class="top-pill">{ch['tag']}</div>
  <div class="lower-third">
    <div class="title">{ch['title']}</div>
    <div class="sub">{ch['sub']}</div>
  </div>
  <div class="credit">تصاویر واقعی: NASA / SDO • GSFC</div>
</body>
</html>"""
    pdf_path = os.path.join(INTER, f"ov_{ch['id']}.pdf")
    HTML(string=html_str).write_pdf(pdf_path)
    subprocess.run([
        'gs', '-q', '-dNOPAUSE', '-dBATCH', '-sDEVICE=pngalpha',
        '-r72', '-dEPSCrop', '-g1280x720',
        f'-sOutputFile={out_png}', pdf_path
    ], check=True)
    print('Overlay rendered:', out_png)


def build_audio():
    sr = 48000
    lead_in = 0.60
    gap = 0.70
    tail_out = 2.00

    segs = []
    t = lead_in
    timeline = []
    for i, ch in enumerate(CHAPTERS):
        in_wav = os.path.join(AUDIO_DIR, ch['audio'])
        out_wav = os.path.join(INTER, f"norm_{ch['id']}.wav")
        subprocess.run([
            'ffmpeg', '-y', '-loglevel', 'error', '-i', in_wav,
            '-ar', str(sr), '-ac', '1', '-c:a', 'pcm_s16le', out_wav
        ], check=True)
        _, data = wavfile.read(out_wav)
        data = data.astype(np.float32) / 32768.0
        dur = len(data) / sr
        timeline.append({
            'id': ch['id'],
            'speech_start': round(t, 3),
            'speech_end': round(t + dur, 3),
            'speech_dur': round(dur, 3),
        })
        segs.append((t, data))
        t += dur + (gap if i < len(CHAPTERS) - 1 else tail_out)

    total_dur = t
    n_samples = int(np.ceil(total_dur * sr))
    voice = np.zeros(n_samples, dtype=np.float32)
    for start_t, data in segs:
        idx = int(round(start_t * sr))
        end = min(n_samples, idx + len(data))
        voice[idx:end] += data[:end - idx]

    peak = np.max(np.abs(voice))
    if peak > 0:
        voice *= (0.84 / peak)

    # Warm stereo ambient space pad (~ -25 dB RMS)
    tt = np.linspace(0, total_dur, n_samples, endpoint=False)
    freqs_L = [55.00, 82.41, 123.47, 164.81, 220.00]
    freqs_R = [55.11, 82.56, 123.70, 165.10, 220.38]
    pad_L = np.zeros(n_samples, dtype=np.float32)
    pad_R = np.zeros(n_samples, dtype=np.float32)
    for k, (fl, fr) in enumerate(zip(freqs_L, freqs_R)):
        w = 1.0 / (1.0 + 0.35 * k)
        lfo = 0.65 + 0.35 * np.sin(2 * np.pi * (0.032 + 0.011 * k) * tt + k * 0.9)
        pad_L += w * lfo * np.sin(2 * np.pi * fl * tt + k * 0.5)
        pad_R += w * lfo * np.sin(2 * np.pi * fr * tt + k * 1.1)

    sos = butter(4, 600, btype='low', fs=sr, output='sos')
    pad_L = sosfilt(sos, pad_L)
    pad_R = sosfilt(sos, pad_R)

    env = np.ones(n_samples, dtype=np.float32)
    fi = int(1.8 * sr)
    fo = int(2.8 * sr)
    env[:fi] = np.linspace(0, 1, fi) ** 1.5
    env[-fo:] = np.linspace(1, 0, fo) ** 1.5
    pad_L *= env
    pad_R *= env

    target_rms = 10 ** (-25.0 / 20.0)
    curr_rms = np.sqrt(np.mean(0.5 * (pad_L ** 2 + pad_R ** 2)))
    if curr_rms > 0:
        pad_L *= (target_rms / curr_rms)
        pad_R *= (target_rms / curr_rms)

    stereo = np.stack([
        np.clip(voice + pad_L, -0.98, 0.98),
        np.clip(voice + pad_R, -0.98, 0.98),
    ], axis=1)
    master_wav = os.path.join(INTER, 'master_audio.wav')
    wavfile.write(master_wav, sr, (stereo * 32767.0).astype(np.int16))

    meta = {
        'total_dur': round(total_dur, 3),
        'pad_rms_db': round(float(20 * np.log10(np.sqrt(np.mean(0.5 * (pad_L**2 + pad_R**2))))), 2),
        'chapters': timeline,
    }
    with open(os.path.join(INTER, 'timings.json'), 'w', encoding='utf-8') as f:
        json.dump(meta, f, ensure_ascii=False, indent=2)
    print('Audio built:', json.dumps(meta, indent=2))
    return meta


def render_video(meta):
    FPS = 30
    XF = 0.50
    total_dur = meta['total_dur']
    n_shots = len(SHOT_SPECS)
    # Effective non-overlapping step per shot:
    # Total duration = n_shots * step + XF  =>  step = (total_dur - XF) / n_shots
    # Wait: with N clips of duration D and (N-1) xfades of XF, total = N*D - (N-1)*XF
    # So D = (total_dur + (N - 1) * XF) / N
    shot_dur = (total_dur + (n_shots - 1) * XF) / n_shots
    print(f'Rendering {n_shots} dynamic shots, each {shot_dur:.3f}s (xfade={XF}s -> total {total_dur:.3f}s)')

    shot_files = []
    for i, (src_name, st) in enumerate(SHOT_SPECS):
        src_path = os.path.join(INTER, src_name)
        out_shot = os.path.join(INTER, f'shot_{i:02d}.mp4')
        # Check source duration so we never run past end
        src_dur = float(subprocess.check_output([
            'ffprobe', '-v', 'error', '-show_entries', 'format=duration',
            '-of', 'default=noprint_wrappers=1:nokey=1', src_path
        ]).decode().strip())
        avail = src_dur - st
        if avail < shot_dur + 0.5:
            # slow down slightly or shift start earlier
            st = max(5.0, src_dur - shot_dur - 1.0)
        subprocess.run([
            'ffmpeg', '-y', '-loglevel', 'error',
            '-ss', f'{st:.2f}', '-i', src_path,
            '-t', f'{shot_dur:.3f}',
            '-an',
            '-vf', f'scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720,fps={FPS},format=yuv420p',
            '-r', str(FPS),
            '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18',
            '-pix_fmt', 'yuv420p',
            out_shot
        ], check=True)
        shot_files.append(out_shot)

    # Concatenate all 20 shots with smooth xfade into base_video.mp4
    inputs = []
    for sf in shot_files:
        inputs.extend(['-i', sf])

    fc = []
    prev = '[0:v]'
    step = shot_dur - XF
    for i in range(1, n_shots):
        offset = i * step
        lbl = f'[x{i}]' if i < n_shots - 1 else '[vbase]'
        fc.append(f'{prev}[{i}:v]xfade=transition=fade:duration={XF:.3f}:offset={offset:.3f}{lbl}')
        prev = lbl
    fc.append(f'[vbase]fade=t=in:st=0:d=0.60,fade=t=out:st={total_dur - 1.2:.3f}:d=1.15,format=yuv420p[vout]')

    base_mp4 = os.path.join(INTER, 'base_20shots.mp4')
    subprocess.run([
        'ffmpeg', '-y', '-loglevel', 'error',
        *inputs,
        '-filter_complex', ';'.join(fc),
        '-map', '[vout]',
        '-t', f'{total_dur:.3f}',
        '-r', str(FPS),
        '-c:v', 'libx264', '-preset', 'medium', '-crf', '19',
        '-pix_fmt', 'yuv420p',
        base_mp4
    ], check=True)
    print('Base 20-shot video assembled:', base_mp4)

    # Now overlay the 6 timed Persian RTL lower-thirds (each visible for ~11s at the start of its chapter)
    # plus mux master_audio.wav
    ov_inputs = ['-i', base_mp4]
    for ch in CHAPTERS:
        ov_inputs.extend(['-loop', '1', '-t', f'{total_dur:.3f}', '-i', os.path.join(INTER, f"ov_{ch['id']}.png")])
    ov_inputs.extend(['-i', os.path.join(INTER, 'master_audio.wav')])

    ov_fc = []
    prev = '[0:v]'
    for idx, ch_t in enumerate(meta['chapters']):
        in_idx = idx + 1
        st = ch_t['speech_start'] + 0.15
        # Show lower-third cleanly for ~10.5s (or until 1s before speech ends) so footage breathes nicely
        vis_dur = min(10.5, max(6.5, ch_t['speech_dur'] - 1.5))
        ed = st + vis_dur
        ov_lbl = f'[ov{idx}]'
        out_lbl = f'[m{idx}]' if idx < len(CHAPTERS) - 1 else '[vfinal]'
        ov_fc.append(
            f'[{in_idx}:v]format=rgba,'
            f'fade=t=in:st={st:.2f}:d=0.45:alpha=1,'
            f'fade=t=out:st={ed - 0.45:.2f}:d=0.45:alpha=1{ov_lbl}'
        )
        ov_fc.append(
            f"{prev}{ov_lbl}overlay=0:0:enable='between(t,{st:.2f},{ed:.2f})':format=auto{out_lbl}"
        )
        prev = out_lbl
    ov_fc.append('[vfinal]format=yuv420p[vout]')

    subprocess.run([
        'ffmpeg', '-y', '-loglevel', 'error',
        *ov_inputs,
        '-filter_complex', ';'.join(ov_fc),
        '-map', '[vout]',
        '-map', f'{len(CHAPTERS) + 1}:a',
        '-t', f'{total_dur:.3f}',
        '-r', str(FPS),
        '-c:v', 'libx264', '-preset', 'medium', '-crf', '19',
        '-pix_fmt', 'yuv420p',
        '-c:a', 'aac', '-b:a', '192k', '-ar', '48000',
        '-movflags', '+faststart',
        OUT_MP4
    ], check=True)

    probe = subprocess.check_output([
        'ffprobe', '-v', 'error',
        '-show_entries', 'format=duration,size:stream=codec_name,width,height,r_frame_rate,channels',
        '-of', 'default=noprint_wrappers=1', OUT_MP4
    ]).decode()
    print('=== FINAL S01E02 MP4 ===')
    print(probe)

    # Extract 6 verification frames (during each chapter's lower-third)
    sheet = Image.new('RGB', (1280, 3 * 370), (15, 15, 20))
    draw = ImageDraw.Draw(sheet)
    for i, ch_t in enumerate(meta['chapters']):
        t_snap = ch_t['speech_start'] + 3.0
        jpg = os.path.join(INTER, f"verify_{ch_t['id']}.jpg")
        subprocess.run([
            'ffmpeg', '-y', '-loglevel', 'error',
            '-ss', f'{t_snap:.2f}', '-i', OUT_MP4,
            '-frames:v', '1', '-q:v', '3', jpg
        ], check=True)
        im = Image.open(jpg).convert('RGB')
        im.thumbnail((620, 348))
        x = (i % 2) * 640 + 10
        y = (i // 2) * 370 + 6
        sheet.paste(im, (x, y))
        draw.text((x + 4, y + 350), f"{ch_t['id']} @ {t_snap:.1f}s", fill=(255, 255, 255))
    vpath = os.path.join(INTER, 'verify_s01e02.jpg')
    sheet.save(vpath, quality=90)
    print('Saved verification sheet:', vpath)


if __name__ == '__main__':
    for ch in CHAPTERS:
        render_overlay_png(ch, os.path.join(INTER, f"ov_{ch['id']}.png"))
    meta = build_audio()
    render_video(meta)
