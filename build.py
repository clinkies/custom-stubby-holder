from pathlib import Path
import shutil
root = Path(__file__).parent
out = root / 'public'
out.mkdir(exist_ok=True)
for name in ('index.html', 'styles.css'):
    shutil.copyfile(root / name, out / name)
shutil.copytree(root / 'assets', out / 'assets', dirs_exist_ok=True)
(out / '.nojekyll').touch()
print('Built public/: index.html, styles.css, .nojekyll')
