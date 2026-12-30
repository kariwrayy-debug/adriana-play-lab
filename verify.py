"""Verify compiled index.html: balanced JS delimiters, template literals,
no duplicate top-level const/let/function identifiers, and no raw base64 PNGs.
"""
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parent
INDEX = ROOT / "index.html"


def scan_js(code: str):
    """Scan JS code checking balanced (), [], {}, quotes, and template literals."""
    stack = []
    i = 0
    n = len(code)
    in_line_comment = False
    in_block_comment = False
    in_str = None  # "'", '"', or None
    # Stack of template-literal states: each entry is brace depth when entering `${`
    tpl_brace_stack = []
    in_template = False
    line = 1

    # Track top-level (depth == 1 inside outer `{ 'use strict'; ... }`) declarations
    top_decls = []
    depth = 0
    at_stmt_start = True

    while i < n:
        ch = code[i]
        nxt = code[i + 1] if i + 1 < n else ""

        if ch == "\n":
            line += 1
            in_line_comment = False
            i += 1
            continue

        if in_line_comment:
            i += 1
            continue

        if in_block_comment:
            if ch == "*" and nxt == "/":
                in_block_comment = False
                i += 2
            else:
                i += 1
            continue

        if in_str:
            if ch == "\\":
                if nxt == "\n":
                    line += 1
                i += 2
                continue
            if ch == in_str:
                in_str = None
            i += 1
            continue

        if in_template:
            if ch == "\\":
                if nxt == "\n":
                    line += 1
                i += 2
                continue
            if ch == "`":
                in_template = False
                i += 1
                continue
            if ch == "$" and nxt == "{":
                tpl_brace_stack.append(len(stack))
                stack.append("{")
                depth += 1
                in_template = False
                i += 2
                continue
            i += 1
            continue

        # Normal code
        if ch == "/" and nxt == "/":
            in_line_comment = True
            i += 2
            continue
        if ch == "/" and nxt == "*":
            in_block_comment = True
            i += 2
            continue
        if ch in ("'", '"'):
            in_str = ch
            at_stmt_start = False
            i += 1
            continue
        if ch == "`":
            in_template = True
            at_stmt_start = False
            i += 1
            continue

        # Heuristic for regex literals so quotes/brackets inside regexes don't confuse lexer
        if ch == "/" and nxt not in ("/", "*"):
            # Look back for previous non-whitespace char
            j = i - 1
            while j >= 0 and code[j].isspace():
                j -= 1
            prev = code[j] if j >= 0 else ""
            # Also check if preceded by keyword 'return'
            prev_word_m = re.search(r"([A-Za-z_$][A-Za-z0-9_$]*)\s*$", code[max(0, i - 12):i])
            prev_word = prev_word_m.group(1) if prev_word_m else ""
            if prev in ("", "(", "[", "{", ",", ";", "=", ":", "!", "&", "|", "?", "+", "-", "*", "%", "^", "~", "<", ">") or prev_word in ("return", "case", "throw", "typeof", "in", "of"):
                k = i + 1
                in_class = False
                while k < n:
                    rc = code[k]
                    if rc == "\\":
                        k += 2
                        continue
                    if rc == "\n":
                        i += 1  # not a regex after all (a division): step over it and carry on
                        break
                    if rc == "[":
                        in_class = True
                    elif rc == "]":
                        in_class = False
                    elif rc == "/" and not in_class:
                        # Advance past regex flags
                        k += 1
                        while k < n and code[k].isalpha():
                            k += 1
                        i = k
                        break
                    k += 1
                else:
                    i += 1
                continue

        # Capture top-level declarations right at the start of a line (inside the single outer IIFE block)
        if depth == 1 and ch.isalpha() and (i == 0 or code[i - 1] == "\n"):
            m = re.match(r"(?:async\s+)?(function|const|let)\s+([A-Za-z_$][A-Za-z0-9_$]*)", code[i:])
            if m:
                top_decls.append((m.group(1), m.group(2), line))

        if ch in "([{":
            stack.append(ch)
            if ch == "{":
                depth += 1
        elif ch in ")]}":
            expected = {")": "(", "]": "[", "}": "{"}[ch]
            if not stack or stack[-1] != expected:
                return [f"Unmatched '{ch}' at script line {line}"], top_decls
            stack.pop()
            if ch == "}":
                depth -= 1
                if tpl_brace_stack and len(stack) == tpl_brace_stack[-1]:
                    tpl_brace_stack.pop()
                    in_template = True

        i += 1

    errors = []
    if in_str:
        errors.append(f"Unclosed string literal ({in_str})")
    if in_template:
        errors.append("Unclosed template literal (`)")
    if in_block_comment:
        errors.append("Unclosed block comment")
    if stack:
        errors.append(f"Unclosed delimiters remaining: {''.join(stack)}")
    if tpl_brace_stack:
        errors.append("Unclosed template literal expression ${...}")
    return errors, top_decls


def main() -> int:
    html = INDEX.read_text(encoding="utf-8")
    errors = []

    # 1. No raw base64 PNG strings
    if "data:image/png;base64," in html:
        errors.append("Found inline base64 PNG in index.html")
    for p in (ROOT / "src").glob("*"):
        if "data:image/png;base64," in p.read_text(encoding="utf-8"):
            errors.append(f"Found inline base64 PNG in src/{p.name}")

    # 2. Check script block balance & duplicate top-level identifiers
    m = re.search(r"<script>\s*([\s\S]*?)\s*</script>", html)
    if not m:
        errors.append("No <script> block found in index.html")
    else:
        js = m.group(1)
        js_errs, decls = scan_js(js)
        errors.extend(js_errs)

        seen = {}
        for kind, name, ln in decls:
            if name in seen:
                errors.append(f"Duplicate top-level identifier '{name}' ({kind} at line {ln}, previous {seen[name]})")
            else:
                seen[name] = f"{kind} at line {ln}"
        print(f"Scanned JS: {len(decls)} top-level declarations, {len(seen)} unique")

    # 3. Verify PWA files exist
    for rel in ["manifest.json", "sw.js", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png"]:
        if not (ROOT / rel).exists():
            errors.append(f"Missing required asset: {rel}")

    if errors:
        print("VERIFICATION FAILED:")
        for e in errors:
            print("  -", e)
        return 1

    print("VERIFICATION PASSED: balanced delimiters, balanced template literals, 0 duplicate top-level identifiers, 0 inline base64 PNGs.")
    return 0


if __name__ == "__main__":
    sys.exit(main())

