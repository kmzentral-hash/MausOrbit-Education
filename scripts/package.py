"""Package the verified local development preview using an explicit include list."""
import hashlib
import json
import shutil
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

root = Path(__file__).resolve().parents[1]
catalogue = json.loads((root / "src/games.json").read_text(encoding="utf-8-sig"))
paths = {root / entry["file"] for entry in catalogue}
paths.update(root / name for name in (
    "README.md", "LICENSE", "THIRD_PARTY_NOTICES.md", "CHANGELOG.md", "ROADMAP.md",
    "start.bat", "package.json", "package-lock.json", "index.html", "dist/index.html",
    "eslint.config.mjs", ".prettierrc.json",
    "assets/radkow_lake_1k.hdr", ".gitignore", ".gitattributes", ".github/workflows/verify.yml",
    ".github/workflows/alphabet-racer.yml",
    "assets/alphabet-racer-galaxy-clean.webp",
    "assets/mausorbit-landing-galaxy.webp",
    "assets/world-countries-110m.json", "dist/alphabet-racer.html",
))
paths.update(root.glob('assets/alphabet-skins/*.webp'))
paths.update(root / name for name in ('assets/Vorschau Skins/Futuristische Rennstrecke durch den Weltraum-1.png', 'assets/Vorschau Skins/Neonpfad durch die Unterwasserwelt-2.png', 'assets/Vorschau Skins/Futuristische Wüstenstrecke bei Sonnenuntergang-3.png', 'assets/Vorschau Skins/Leuchtende Regenbogen-Rennstrecke über schwebenden Inseln-4.png', 'assets/Vorschau Skins/Neon-Candy-Rennstrecke im Schlaraffenland-5.png'))
pictures = json.loads((root / "src/education-pictures.json").read_text(encoding="utf-8"))
for identifier, record in pictures["assets"].items():
    expected = f"assets/lern-bilder/{identifier}.png"
    if record["path"] != expected:
        raise ValueError(f"Unexpected image path: {identifier}")
    image = root / expected
    if hashlib.sha256(image.read_bytes()).hexdigest() != record["sha256"]:
        raise ValueError(f"Unexpected image checksum: {identifier}")
    paths.add(image)
for pattern in ( "assets/fonts/caveat/*", "src/*", "scripts/*.mjs", "scripts/package.py", "scripts/prepare-original-*.py", "tests/*.mjs",
                "assets/audio/*.mp3", "tests/*.py", "tests/requirements.txt", "docs/*.md"):
    paths.update(root.glob(pattern))
if any(not path.is_file() for path in paths):
    raise FileNotFoundError("Required preview artifact missing")
relative_paths = {path.relative_to(root).as_posix() for path in paths}
required_font_files = {
    "assets/fonts/caveat/Caveat-Regular.ttf",
    "assets/fonts/caveat/Caveat-Bold.ttf",
    "assets/fonts/caveat/OFL.txt",
}
if not required_font_files.issubset(relative_paths):
    raise ValueError("Caveat font files and OFL license must ship together")
if any(
    part.lower() in {"node_modules", "checkpoints"}
    for path in relative_paths
    for part in Path(path).parts
) or any(Path(path).suffix.lower() == ".zip" for path in relative_paths):
    raise ValueError("Source ZIP include list contains an internal or nested archive")
if (root / "index.html").read_bytes() != (root / "dist/index.html").read_bytes():
    raise ValueError("Generated HTML files differ")

target = root / "MausOrbit-Education-Source.zip"
temporary = target.with_suffix(".tmp")
with ZipFile(temporary, "w", compression=ZIP_DEFLATED, compresslevel=8) as archive:
    for path in sorted(paths, key=lambda path: path.relative_to(root).as_posix()):
        name = path.relative_to(root).as_posix()
        entry = ZipInfo(f"MausOrbit-Education/{name}")
        archive.writestr(entry, path.read_bytes(), compress_type=ZIP_DEFLATED, compresslevel=8)
with ZipFile(temporary) as archive:
    if archive.testzip() is not None or len(archive.namelist()) != len(paths):
        raise ValueError("Archive verification failed")
temporary.replace(target)
digest = hashlib.sha256()
with target.open("rb") as archive:
    for chunk in iter(lambda: archive.read(1024 * 1024), b""):
        digest.update(chunk)
checksum = f"{digest.hexdigest()}  {target.name}\n"
sidecar = target.with_name(f"{target.name}.sha256")
sidecar.write_text(checksum, encoding="ascii")
dist = root / "dist"
shutil.copyfile(target, dist / target.name)
(dist / sidecar.name).write_text(checksum, encoding="ascii")
print(f"{target.name}: {len(paths)} files, {target.stat().st_size} bytes")
print(f"SHA-256: {digest.hexdigest()}")

