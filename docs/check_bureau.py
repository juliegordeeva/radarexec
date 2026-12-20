"""Проверка HTML после npm run build. Запуск: python3 check_bureau.py /путь/к/dist"""
import argparse
import re
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from xml.etree import ElementTree

BASE = "https://bureau.radarexec.ru"
PATHS = (
    "/", "/practices/", "/practices/market-research/",
    "/practices/strategy-facilitation/", "/practices/employee-onboarding/",
    "/practices/knowledge-management/", "/experts/", "/forum-programs/",
    "/forum-programs/svo-workplace/", "/forum-programs/territory-management/",
    "/forum-programs/corporate-mini-mba/",
    "/insights/", "/insights/leading-change/",
)
HEADINGS = {
    "/": ("Стратегический консалтинг для собственников и топ-команд",
          "Strategy consulting for business owners and leadership teams"),
    "/practices/": ("Консалтинговые практики бюро", "Our consulting services"),
    "/experts/": ("Кто ведёт проекты бюро", "Who leads our projects"),
    "/forum-programs/": ("Программы Форума Новых Идей", "Forum of New Ideas programmes"),
    "/insights/": (
        "Какую работу мы перестанем делать с понедельника?",
        "What will we stop doing on Monday?",
    ),
    "/insights/leading-change/": (
        "Какую работу мы перестанем делать с понедельника?",
        "What will we stop doing on Monday?",
    ),
}

def normalized(value):
    return " ".join(value.replace("\u00ad", "").replace("\u2011", "-").split())


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.lang = ""
        self.canonicals = []
        self.alternates = set()
        self.descriptions = []
        self.headings = []
        self.titles = []
        self.text = []
        self.field = None
        self.skip = 0

    def handle_starttag(self, tag, attrs):
        if tag in ("script", "style", "template", "noscript", "svg"):
            self.skip += 1
        if self.skip:
            return
        data = {key: value or "" for key, value in attrs}
        if tag == "html":
            self.lang = data.get("lang", "").lower().split("-")[0]
        if tag == "link":
            rel = data.get("rel", "").lower().split()
            if "canonical" in rel:
                self.canonicals.append(data.get("href"))
            if "alternate" in rel and data.get("hreflang"):
                lang = data["hreflang"].lower().split("-")[0]
                self.alternates.add((lang, data.get("href")))
        if tag == "meta" and data.get("name", "").lower() == "description":
            self.descriptions.append(data.get("content", "").strip())
        if tag in ("h1", "title"):
            self.field = self.headings if tag == "h1" else self.titles
            self.field.append("")
        if tag == "br" and self.field is not None:
            self.field[-1] += " "

    def handle_endtag(self, tag):
        if tag in ("script", "style", "template", "noscript", "svg"):
            self.skip = max(0, self.skip - 1)
        if not self.skip and tag in ("h1", "title"):
            self.field = None

    def handle_data(self, value):
        if self.skip:
            return
        self.text.append(value)
        if self.field is not None:
            self.field[-1] += value


def inspect_page(page, route, path, lang):
    errors = []
    if page.lang != lang:
        errors.append("проверить html lang")
    for tag, values in (("H1", page.headings), ("title", page.titles),
                        ("description", page.descriptions)):
        if len(values) != 1 or not values[0].strip():
            errors.append("нужен один заполненный " + tag)
    if path in HEADINGS and len(page.headings) == 1:
        expected = HEADINGS[path][int(lang == "en")]
        if normalized(page.headings[0]) != expected:
            errors.append("сверить H1 с утверждённым макетом")
    if page.canonicals != [BASE + route]:
        errors.append("проверить canonical")
    for code, local in (("ru", path), ("en", "/en" + path)):
        if (code, BASE + local) not in page.alternates:
            errors.append("проверить hreflang " + code)
    text = normalized(" ".join(page.text))
    if "prof@jgordeeva.ru" not in text:
        errors.append("адрес бюро отсутствует в тексте")
    if path == "/practices/" and any(t in text for t in
            ("Написать об этом формате", "Enquire about this format")):
        errors.append("остались общие подписи кнопок")
    if path == "/experts/":
        name = "Юлия Гордеева" if lang == "ru" else "Julia V. Gordeeva"
        if name not in text or "C-level" not in text:
            errors.append("проверить профиль Юлии")
    if path == "/forum-programs/corporate-mini-mba/":
        if re.search(r"\b\d+\s*(?:акад\w*\.?\s*|academic\s+)?(?:ч(?:ас\w*)?|hours?|hrs?|h)\b", text, re.I):
            errors.append("проверить упоминание часов мини-МВА")
    if path == "/forum-programs/" and re.search(r"\b(?:864|816)\b", text):
        errors.append("проверить часы мини-МВА в каталоге")
    if path == "/insights/leading-change/":
        if not all(needle in text for needle in ("3", "6", "12", "18")):
            errors.append("сверить цифры первого выпуска")
        author = "Юлия Гордеева" if lang == "ru" else "Julia V. Gordeeva"
        if author not in text:
            errors.append("проверить автора выпуска")
    return errors


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("dist", type=Path)
    folder = parser.parse_args().dist
    if not folder.is_dir():
        parser.error("Укажите папку готовой сборки dist")
    problems = {}
    missing = 0
    checks = PATHS
    if not (folder / 'insights/leading-change/index.html').exists() and not (folder / 'en/insights/leading-change/index.html').exists() and 'Disallow: /' not in (folder / 'robots.txt').read_text():
        checks = PATHS[:-1]
        HEADINGS['/insights/'] = ('RADAR Insights', 'RADAR Insights')
    for path in checks:
        for lang, route in (("ru", path), ("en", "/en" + path)):
            file = folder / route.strip("/") / "index.html"
            if not file.is_file():
                problems[route] = ["нет " + file.relative_to(folder).as_posix()]
                missing += 1
                continue
            page = Page()
            try:
                page.feed(file.read_text(encoding="utf-8"))
                page.close()
            except (OSError, UnicodeError) as error:
                problems[route] = [str(error)]
                continue
            issues = inspect_page(page, route, path, lang)
            if issues:
                problems[route] = issues
    for name in ("robots.txt", "consent.html", "privacy-policy.html"):
        if not (folder / name).is_file():
            problems[name] = ["нет файла"]
    try:
        tree = ElementTree.parse(folder / "sitemap.xml")
        urls = Counter((loc.text or "").strip() for loc in tree.findall(".//{*}loc"))
        invalid = [prefix + path for path in checks for prefix in ("", "/en")
                   if urls[BASE + prefix + path] != 1]
        if invalid:
            problems["sitemap.xml"] = ["отсутствуют или повторяются " + ", ".join(invalid)]
    except (OSError, ElementTree.ParseError) as error:
        problems["sitemap.xml"] = [str(error)]
    for route, issues in problems.items():
        print(route, "—", ", ".join(issues))
    total = 2 * len(checks)
    print(f"HTML найдено {total - missing} из {total}. Пропущено {missing}. Строк с замечаниями {len(problems)}.")
    return int(bool(problems))


if __name__ == "__main__":
    raise SystemExit(main())

