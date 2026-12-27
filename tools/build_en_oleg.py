# oleg.en.html = oleg.html с английскими метаданными (тексты берутся из oleg.data.js по lang)
# Запуск: python3 tools/build_en_oleg.py
import pathlib
root = pathlib.Path(__file__).resolve().parent.parent
s = (root / 'oleg.html').read_text(encoding='utf-8')
rep = [
  ('<html lang="ru">', '<html lang="en">'),
  ('<title>Квартира Баринова · Лихие</title>', '<title>Barinov’s flat · Likhiye</title>'),
  ('aria-label="Гостиная Олега Баринова"', 'aria-label="Oleg Barinov’s living room"'),
  ('<nav aria-label="Комнаты" id="nav">', '<nav aria-label="Rooms" id="nav">'),
]
for a, b in rep:
    assert s.count(a) == 1, a
    s = s.replace(a, b)
(root / 'oleg.en.html').write_text(s, encoding='utf-8')
print('oleg.en.html ok')
