#!/usr/bin/env python3
"""
Builds a single self-contained HTML bundle of FarrahMerge (inlining CSS,
all 19 ES modules via a lightweight module loader, and base64-encoded JPG art)
and exports it as `expo-app/farrahBundle.js` for react-native-webview in Expo Go.
"""

import base64
import json
import os
import re

ROOT = "/Users/shanevanabel/Downloads/FarrahMerge"
EXPO_DIR = os.path.join(ROOT, "expo-app")

# Topological dependency order (all 22 modules)
MODULE_ORDER = [
    "src/data/balance.js",
    "src/data/chains.js",
    "src/data/dogs.js",
    "src/data/story.js",
    "src/data/home.js",
    "src/data/dogShow.js",
    "src/art/svgPrimitives.js",
    "src/art/svgItems.js",
    "src/art/svgCharacters.js",
    "src/art/svgHomeScene.js",
    "src/art/svgLilyScene.js",
    "src/art/svgStoryPanels.js",
    "src/art/svgIcons.js",
    "src/data/validate.js",
    "src/engine/audio.js",
    "src/engine/mergeEngine.js",
    "src/engine/state.js",
    "src/ui/boardView.js",
    "src/ui/dogShowView.js",
    "src/ui/storyView.js",
    "src/ui/homeView.js",
    "src/main.js",
]


def load_asset_data_uris():
    """Encode all ./assets/**/*.jpg files as data:image/jpeg;base64,... URIs."""
    mapping = {}
    assets_root = os.path.join(ROOT, "assets")
    for dp, _, fns in os.walk(assets_root):
        for fn in sorted(fns):
            if not fn.lower().endswith((".jpg", ".jpeg", ".png")):
                continue
            full = os.path.join(dp, fn)
            rel = "./" + os.path.relpath(full, ROOT).replace(os.sep, "/")
            mime = "image/png" if fn.lower().endswith(".png") else "image/jpeg"
            with open(full, "rb") as f:
                b64 = base64.b64encode(f.read()).decode("ascii")
            mapping[rel] = f"data:{mime};base64,{b64}"
    return mapping


def resolve_rel(from_mod, rel_path):
    base_dir = os.path.dirname(from_mod)
    return os.path.normpath(os.path.join(base_dir, rel_path)).replace(os.sep, "/")


def transform_module(mod_path, src, asset_map):
    """Transform ES module imports/exports into our lightweight __req/__exp wrapper."""
    # Inline ./assets/... strings with base64 data URIs (skip comments)
    lines = []
    for line in src.splitlines():
        if not line.lstrip().startswith("//"):
            for rel, data_uri in asset_map.items():
                line = line.replace(f"'{rel}'", f"'{data_uri}'").replace(f'"{rel}"', f'"{data_uri}"')
        lines.append(line)
    code = "\n".join(lines)

    # Transform multiline or single-line `import { ... } from '...';`
    def repl_import(m):
        names_raw = m.group(1)
        rel = m.group(2)
        target = resolve_rel(mod_path, rel)
        # Convert `a as b` -> `a: b` for JS destructuring
        destructured = re.sub(r"\b(\w+)\s+as\s+(\w+)\b", r"\1: \2", names_raw)
        return f"const {{ {destructured} }} = __req('{target}');"

    code = re.sub(
        r"import\s*\{([^}]+)\}\s*from\s*['\"]([^'\"]+)['\"]\s*;",
        repl_import,
        code,
        flags=re.MULTILINE,
    )

    # Track exported names
    exported = []

    def repl_export_decl(m):
        kind = m.group(1)  # const | let | var | function | class
        name = m.group(2)
        exported.append(name)
        return f"{kind} {name}"

    code = re.sub(
        r"^export\s+(const|let|var|function|class)\s+(\w+)",
        repl_export_decl,
        code,
        flags=re.MULTILINE,
    )

    export_lines = "\n".join(f"  __exp.{n} = {n};" for n in exported)
    return f"__def('{mod_path}', function(__req, __exp) {{\n{code}\n{export_lines}\n}});"


def build():
    os.makedirs(EXPO_DIR, exist_ok=True)
    asset_map = load_asset_data_uris()

    with open(os.path.join(ROOT, "index.html"), "r", encoding="utf-8") as f:
        html = f.read()
    with open(os.path.join(ROOT, "styles/main.css"), "r", encoding="utf-8") as f:
        css = f.read()

    # Build JS bundle
    chunks = [
        "(function() {",
        "  const __mods = {};",
        "  const __cache = {};",
        "  function __def(id, fn) { __mods[id] = fn; }",
        "  function __req(id) {",
        "    if (__cache[id]) return __cache[id];",
        "    const exp = {};",
        "    __cache[id] = exp;",
        "    if (!__mods[id]) throw new Error('Missing module: ' + id);",
        "    __mods[id](__req, exp);",
        "    return exp;",
        "  }",
    ]
    for mod in MODULE_ORDER:
        with open(os.path.join(ROOT, mod), "r", encoding="utf-8") as f:
            src = f.read()
        chunks.append(transform_module(mod, src, asset_map))
    chunks.append("  __req('src/main.js');")
    chunks.append("})();")
    js_bundle = "\n".join(chunks)

    # Relax CSP inside WebView bundle to allow inline script/style & data URIs cleanly
    html = re.sub(
        r'<meta\s+http-equiv="Content-Security-Policy"[^>]*>',
        '<meta http-equiv="Content-Security-Policy" content="default-src \'self\' https://farrahmerge.local data: blob:; style-src \'self\' \'unsafe-inline\'; img-src \'self\' data: blob:; script-src \'self\' \'unsafe-inline\';">',
        html,
    )
    # Remove external manifest link (not needed inside native WebView)
    html = re.sub(r'\s*<link\s+rel="manifest"[^>]*>', "", html)
    # Inline CSS
    html = html.replace(
        '<link rel="stylesheet" href="./styles/main.css">',
        f"<style>\n{css}\n</style>",
    )
    # Inline JS bundle (escape </script> defensively)
    safe_js = js_bundle.replace("</script>", "<\\/script>")
    html = html.replace(
        '<script type="module" src="./src/main.js"></script>',
        f"<script>\n{safe_js}\n</script>",
    )

    # Write Expo JS module exporting the standalone HTML string
    bundle_js_path = os.path.join(EXPO_DIR, "farrahBundle.js")
    with open(bundle_js_path, "w", encoding="utf-8") as f:
        f.write("// Auto-generated by scripts/build_expo_bundle.py — do not edit by hand.\n")
        f.write("export const FARRAH_HTML = " + json.dumps(html) + ";\n")

    size_kb = os.path.getsize(bundle_js_path) / 1024
    print(f"Built {bundle_js_path} ({size_kb:.1f} KB, {len(MODULE_ORDER)} modules, {len(asset_map)} inline images)")


if __name__ == "__main__":
    build()
