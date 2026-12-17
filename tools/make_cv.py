# Builds cv/cv-en.pdf and cv/cv-ru.pdf from the texts below with headless Chrome.
# Run from the repository root: python tools/make_cv.py
# Inter comes from Google Fonts. No OpenType alternates (ss01, cv11): Chrome writes
# alternate glyphs into the PDF without a Unicode mapping, so copied text and
# ATS parsers lose every "a" and some digits.
import os, shutil, subprocess, pathlib, tempfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / 'cv'
CHROME = next(p for p in (os.environ.get('CHROME'), shutil.which('google-chrome'), shutil.which('chromium'),
                          r'C:\Program Files\Google\Chrome\Application\chrome.exe',
                          r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe',
                          '/opt/pw-browsers/chromium') if p and pathlib.Path(p).exists())
FONTS = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,400..600&display=block">'

CSS = """
@page { size: A4; margin: 16mm 17mm 15mm 17mm; }
* { box-sizing: border-box; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { margin: 0; font-family: 'Inter', sans-serif; font-size: 11pt; line-height: 1.42; color: #141414; font-optical-sizing: auto; }
a { color: inherit; text-decoration: none; }
header { display: grid; grid-template-columns: 1fr; gap: 3mm; padding-bottom: 5mm; border-bottom: 1.4pt solid #141414; }
h1 { font-family: 'Inter', sans-serif; font-weight: 600; font-size: 27pt; letter-spacing: -0.02em; line-height: 1; margin: 0 0 2.2mm; }
.role { font-size: 12pt; font-weight: 500; }
.role span { color: #E23428; }
.contacts { font-size: 9.5pt; line-height: 1.5; color: #3a3a3a; }
.contacts b { color: #141414; font-weight: 500; }
section { display: grid; grid-template-columns: 31mm 1fr; gap: 6mm; padding: 4.2mm 0; border-bottom: 0.5pt solid #cfcbc2; }
section:last-of-type { border-bottom: 0; }
h2 { font-size: 8.5pt; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: #E23428; margin: 0.6mm 0 0; }
p { margin: 0; }
.nums { display: grid; grid-template-columns: repeat(4, 1fr); gap: 3mm; margin-top: 3mm; }
.nums div { border-top: 0.5pt solid #141414; padding-top: 1.4mm; font-size: 8.5pt; line-height: 1.3; color: #3a3a3a; }
.nums b { display: block; font-family: 'Inter', sans-serif; font-size: 16pt; font-weight: 500; color: #141414; letter-spacing: -0.02em; line-height: 1.15; }
.org { font-size: 9pt; color: #6a665e; margin-bottom: 2mm; }
.job { margin-bottom: 3mm; break-inside: avoid; }
.job:last-child { margin-bottom: 0; }
.jt { display: flex; justify-content: space-between; gap: 4mm; }
.jt b { font-weight: 600; }
.jt time { font-size: 9pt; color: #6a665e; white-space: nowrap; font-variant-numeric: tabular-nums; }
.off { font-size: 9pt; color: #6a665e; }
ul { margin: 1mm 0 0; padding: 0; list-style: none; }
li { position: relative; padding-left: 3.6mm; margin-top: 0.7mm; }
li::before { content: ''; position: absolute; left: 0; top: 0.62em; width: 1.6mm; height: 0.5pt; background: #141414; }
.short li { margin-top: 0.4mm; }
.grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5mm 6mm; }
.grid2 b { font-weight: 600; }
.wine .job { margin-bottom: 2mm; }
"""

EN = dict(
    lang='en', name='Egor Dziuban',
    role='Training & Knowledge Management Lead <span>·</span> L&amp;D and enablement for support teams',
    contacts=['Belgrade, Serbia · open to remote and relocation',
              '<b>your.own.egor@gmail.com</b> · Telegram @jegor_off',
              'jegor-off.github.io/portfolio · linkedin.com/in/egor-dziuban'],
    h_summary='Summary',
    summary=("Trainer since 2018, now leading content and trainee training for a Level 2 payment support department "
             "and a team of specialists. I build the training, documentation and internal tools that help "
             "support agents work faster, and I ship working tools with AI as a pair programmer."),
    nums=[('70+', 'trainees across 20+ training flows'), ('100+', 'knowledge-base pages written from scratch'),
          ('150+', 'Confluence pages maintained, thousands of edits'), ('3', 'teams on one documentation design system')],
    nums_note='October 2025 – October 2026',
    h_exp='Experience',
    org='Confidential company · high-volume online payments · Belgrade, Serbia',
    jobs=[
        ('Training & Knowledge Management Lead', 'May 2026 – present', 'Official title: Training & Assistance Specialist (Senior L2 PS)', [
            'Lead two tracks, content and trainee training, and a team of specialists.',
            'Built an isolated training space for remote trainees to information security requirements; supervised 20+ training flows covering 70+ trainees.',
            'Built a documentation design system and moved three teams onto it: shared hubs, one CSS style for every article, pages assembled from ready blocks.',
            'Rebuilt the department’s main hubs in one style and one content logic, with an interactive OKR progress block.',
            'Merged the KPI and bonus rules into one article: 17 sections, 7 interactive calculators.',
            'Shipped six browser extensions that remove manual steps in ticket work, a request template generator and a one-page format for monthly one-to-ones.']),
        ('Instructional Designer & Technical Writer', 'Aug 2025 – May 2026', 'Official title: Content & Training Specialist (L2 PS)', [
            'Built the Moodle course trainees are assessed on before probation: structure, lesson pages, slides.',
            'Moved the knowledge base from Bookstack to Confluence; redesigned contents pages and rolled out a dark theme.',
            'Made the onboarding deck for new hires and set the visual style for monthly and annual reports.']),
        ('Support Trainer', 'Mar 2025 – Aug 2025', 'Official title: Training & Assistance Specialist (L2 PS)', [
            'Took trainees from day one to independent work on live payment cases; turned recurring cases into lessons.']),
        ('Payment Support Specialist (L2)', 'Sep 2024 – Mar 2025', '', [
            'Resolved escalated transaction issues across payment methods; documented fixes with payment providers.']),
    ],
    h_proj='Projects',
    proj=[('Studio', 'my editors for knowledge-base hubs and org charts, with a search engine that runs in the reader’s browser (typos, word forms, wrong keyboard layout, BM25F ranking).'),
          ('Built with AI', 'Pocket Coach (gym programme PWA), an offline phrasebook with an AI translator, a cleaning-habit app. Details: jegor-off.github.io/portfolio')],
    h_wine='Earlier',
    wine=[('Wine Boutique Manager, Wine Buyer', 'Moscow', '2021 – 2023', 'Opened a boutique from scratch, hired and trained staff, grew a range to 2,000+ SKUs, built an online store.'),
          ('Regional Sales Manager', 'Lion Wine, Moscow', '2019 – 2021', 'Sales in Moscow and 6 regions; product training and training cards for partners.'),
          ('Wine Educator', 'Wine Class, Vladivostok', '2018 – 2019', 'Co-developed the curriculum of the first wine school in the Russian Far East; taught three full courses.'),
          ('Sommelier', 'Nevinnye Radosti, Vladivostok', '2017 – 2019', 'Wine list awarded Russian Wine Awards 2018, 3 stars (top rating).')],
    h_skills='Skills',
    skills=[('Learning', 'instructional design, onboarding programmes, Moodle, assessments, mentoring'),
            ('Knowledge', 'Confluence, documentation design systems, technical writing, HTML/CSS'),
            ('Tools & AI', 'LLM-assisted development, Tampermonkey, Miro, Canva, Google Slides'),
            ('Domain', 'L2 payment support, transaction investigation, payment providers')],
    h_lang='Languages',
    langs='Russian — native · English — C1 (EF SET 65/100: listening C2, reading B2), working language · French — basic',
    h_edu='Education',
    edu='Far Eastern Federal University, Journalism · 2013 – 2016',
)

RU = dict(
    lang='ru', name='Егор Дзюбан',
    role='Training & Knowledge Management Lead <span>·</span> обучение и база знаний для поддержки',
    contacts=['Белград, Сербия · удалённо или релокация',
              '<b>your.own.egor@gmail.com</b> · Telegram @jegor_off',
              'jegor-off.github.io/portfolio · linkedin.com/in/egor-dziuban'],
    h_summary='Коротко',
    summary=("Обучаю людей с 2018 года. Сейчас веду контент и обучение стажёров в отделе платёжной поддержки второй линии, "
             "руковожу командой специалистов. Делаю обучение, документацию и внутренние инструменты, с которыми "
             "поддержка работает быстрее, и довожу рабочие инструменты до запуска вместе с ИИ."),
    nums=[('70+', 'стажёров в 20+ потоках обучения'), ('100+', 'страниц базы знаний с нуля'),
          ('150+', 'страниц Confluence на поддержке, тысячи правок'), ('3', 'команды на одной дизайн-системе документации')],
    nums_note='Октябрь 2025 – октябрь 2026',
    h_exp='Опыт',
    org='Компания под NDA · онлайн-платежи · Белград, Сербия',
    jobs=[
        ('Training & Knowledge Management Lead', 'май 2026 – сейчас', 'Официально: Training & Assistance Specialist (Senior L2 PS)', [
            'Веду два направления — контент и обучение стажёров — и команду специалистов.',
            'Собрал изолированное пространство для удалённых стажёров с учётом требований ИБ; провёл 20+ потоков обучения, 70+ стажёров.',
            'Создал дизайн-систему документации и перевёл на неё три команды: общие хабы, единый CSS-стиль статей, страницы из готовых блоков.',
            'Пересобрал главные хабы отдела в одном стиле и одной логике, с интерактивным блоком прогресса по OKR.',
            'Свёл регламент KPI и премий в одну статью: 17 разделов, 7 интерактивных калькуляторов.',
            'Сделал шесть расширений для браузера, убирающих ручную работу в тикетах, генератор шаблонов запросов и формат ежемесячных встреч один на один.']),
        ('Instructional Designer & Technical Writer', 'авг 2025 – май 2026', 'Официально: Content & Training Specialist (L2 PS)', [
            'Собрал курс в Moodle, по которому стажёров допускают к испытательному сроку: структура, уроки, слайды.',
            'Перенёс базу знаний из Bookstack в Confluence, переделал оглавления и внедрил тёмную тему.',
            'Сделал онбординг-презентацию для новичков и визуальный стиль ежемесячных и годовых отчётов.']),
        ('Support Trainer', 'мар 2025 – авг 2025', 'Официально: Training & Assistance Specialist (L2 PS)', [
            'Вёл стажёров от первого дня до самостоятельной работы; превращал частые сложные кейсы в уроки.']),
        ('Payment Support Specialist (L2)', 'сен 2024 – мар 2025', '', [
            'Решал эскалированные проблемы с транзакциями; документировал решения вместе с платёжными провайдерами.']),
    ],
    h_proj='Проекты',
    proj=[('Studio', 'мои редакторы хабов базы знаний и оргструктур с поиском, который работает прямо в браузере читателя (опечатки, формы слов, неверная раскладка, ранжирование BM25F).'),
          ('Сделано с ИИ', 'Pocket Coach (PWA-тренер), офлайн-разговорник с ИИ-переводчиком, приложение для привычки к уборке. Подробнее: jegor-off.github.io/portfolio')],
    h_wine='Раньше',
    wine=[('Управляющий винным бутиком, закупщик', 'Москва', '2021 – 2023', 'Открыл бутик с нуля, нанял и обучил персонал, расширил ассортимент до 2000+ SKU, сделал интернет-магазин.'),
          ('Региональный менеджер по продажам', 'Lion Wine, Москва', '2019 – 2021', 'Продажи в Москве и 6 регионах; обучение партнёров и обучающие карточки.'),
          ('Преподаватель', 'Wine Class, Владивосток', '2018 – 2019', 'Разработал программу первой винной школы на Дальнем Востоке вместе с коллегой; провёл три полных курса.'),
          ('Сомелье', 'Невинные радости, Владивосток', '2017 – 2019', 'Винная карта получила 3 звезды Russian Wine Awards 2018 (высшая оценка).')],
    h_skills='Навыки',
    skills=[('Обучение', 'проектирование курсов, онбординг, Moodle, тестирование, наставничество'),
            ('Знания', 'Confluence, дизайн-системы документации, техписательство, HTML/CSS'),
            ('Инструменты и ИИ', 'разработка с LLM, Tampermonkey, Miro, Canva, Google Slides'),
            ('Сфера', 'платёжная поддержка L2, разбор транзакций, работа с провайдерами')],
    h_lang='Языки',
    langs='Русский — родной · английский — C1 (EF SET 65/100: аудирование C2, чтение B2), рабочий · французский — базовый',
    h_edu='Образование',
    edu='Дальневосточный федеральный университет, журналистика · 2013 – 2016',
)


LINKS = {
    'your.own.egor@gmail.com': 'mailto:your.own.egor@gmail.com',
    'Telegram @jegor_off': 'https://t.me/jegor_off',
    'jegor-off.github.io/portfolio': 'https://jegor-off.github.io/portfolio/',
    'linkedin.com/in/egor-dziuban': 'https://www.linkedin.com/in/egor-dziuban',
}


def linkify(text, lang):
    # Clickable contacts that never break across lines (a broken URL reads as "jegoroff" in the text layer).
    for label, url in LINKS.items():
        if url.startswith('https://jegor-off') and lang == 'ru':
            url += 'ru/'
        text = text.replace(label, f'<a href="{url}" style="white-space:nowrap">{label}</a>')
    # Words with a hyphen and year ranges stay whole: a line break inside them garbles the text layer.
    for w in ('one-to-ones', 'дизайн-системы', 'дизайн-системе', 'дизайн-систему', '2013 – 2016'):
        text = text.replace(w, f'<span style="white-space:nowrap">{w}</span>')
    return text


def li(items, cls=''):
    return f'<ul class="{cls}">' + ''.join(f'<li>{x}</li>' for x in items) + '</ul>'


def build(d):
    jobs = ''.join(
        f'<div class="job"><div class="jt"><b>{t}</b><time>{dt}</time></div>'
        + (f'<div class="off">{off}</div>' if off else '') + li(b) + '</div>'
        for t, dt, off, b in d['jobs'])
    wine = ''.join(
        f'<div class="job"><div class="jt"><span><b>{t}</b> · {o}</span><time>{dt}</time></div><p>{x}</p></div>'
        for t, o, dt, x in d['wine'])
    proj = li([f'<b>{n}</b> — {x}' for n, x in d['proj']], 'short')
    skills = '<div class="grid2">' + ''.join(f'<div><b>{k}:</b> {v}</div>' for k, v in d['skills']) + '</div>'
    nums = '<div class="nums">' + ''.join(f'<div><b>{n}</b>{t}</div>' for n, t in d['nums']) + '</div>'
    out = f"""<!doctype html><html lang="{d['lang']}"><head><meta charset="utf-8"><title>{d['name']} — CV</title>{FONTS}<style>{CSS}</style></head><body>
<header><div><h1>{d['name']}</h1><div class="role">{d['role']}</div></div>
<div class="contacts">{' · '.join('<span style="white-space:nowrap">'+x+'</span>' for c in d['contacts'] for x in c.split(' · '))}</div></header>
<section><h2>{d['h_summary']}</h2><div><p>{d['summary']}</p>{nums}</div></section>
<section><h2>{d['h_exp']}</h2><div><div class="org">{d['org']}</div>{jobs}</div></section>
<section><h2>{d['h_proj']}</h2><div>{proj}</div></section>
<section class="wine"><h2>{d['h_wine']}</h2><div>{wine}</div></section>
<section><h2>{d['h_skills']}</h2><div>{skills}</div></section>
<section><h2>{d['h_lang']}</h2><p>{d['langs']}</p></section>
<section><h2>{d['h_edu']}</h2><p>{d['edu']}</p></section>
</body></html>"""
    head, body = out.split('<body>', 1)
    return head + '<body>' + linkify(body, d['lang'])


tmp = pathlib.Path(tempfile.mkdtemp())
for d in (EN, RU):
    html = tmp / f"cv-{d['lang']}.html"
    html.write_text(build(d), encoding='utf-8')
    pdf = OUT / f"cv-{d['lang']}.pdf"
    subprocess.run([CHROME, '--headless=new', '--disable-gpu', '--no-pdf-header-footer', '--virtual-time-budget=10000',
                    f'--print-to-pdf={pdf}', html.as_uri()], check=True, capture_output=True)
    print(pdf, pdf.stat().st_size)
shutil.rmtree(tmp, ignore_errors=True)
