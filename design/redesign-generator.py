import json, sys
W, H = 393, 852

def R(x, y, w, h, fill=None, r=0, name=None, **p):
    props = {"cornerRadius": r}
    if fill is not None:
        props["fills" if isinstance(fill, list) else "fill"] = fill
    props.update(p)
    n = {"type": "rectangle", "x": x, "y": y, "width": w, "height": h, "props": props}
    if name: n["name"] = name
    return n

def E(x, y, w, h, fill, **p):
    return {"type": "ellipse", "x": x, "y": y, "width": w, "height": h, "props": {"fill": fill, **p}}

def T(x, y, text, size, color, weight=400, family="Helvetica Neue", w=None, align=None, **p):
    props = {"fontSize": size, "fontWeight": weight, "fontFamily": family, "fill": color}
    if align: props["textAlign"] = align
    props.update(p)
    n = {"type": "text", "x": x, "y": y, "text": text, "props": props}
    if w: n["width"] = w
    return n

def F(name, x, y, kids, fill, w=W, h=H, r=0):
    return {"type": "frame", "name": name, "x": x, "y": y, "width": w, "height": h,
            "props": {"fills" if isinstance(fill, list) else "fill": fill, "cornerRadius": r, "clip": True}, "children": kids}

def status(c):
    return [T(32, 16, "9:41", 16, c, 600), R(306, 21, 22, 11, None, 3, stroke=c, strokeWeight=1, opacity=0.9),
            R(308, 23, 16, 7, c, 1.5), R(282, 22, 3, 9, c, 1), R(287, 20, 3, 11, c, 1), R(292, 18, 3, 13, c, 1),
            R(130, H - 13, 134, 5, c, 3, opacity=0.85)]

def shadow(col="#0000001f", y=2, r=8):
    return [{"type": "dropShadow", "color": col, "offset": [0, y], "radius": r}]

KEYS_SCI = [["x²", "√▫", "xʸ", "log", "ln"], ["sin", "cos", "tan", "(", ")"], ["a/b", "ⁿ√", "π", "e", "S⇔D"]]
KEYS_NUM = [["7", "8", "9", "DEL", "AC"], ["4", "5", "6", "×", "÷"], ["1", "2", "3", "+", "−"], ["0", ",", "×10ˣ", "Ans", "="]]

def keypad(style):
    """style(kind, label) -> (fill, textcolor, extra props, font, weight)"""
    out, m, g = [], 16, 8
    kw = (W - 2 * m - 4 * g) / 5
    y = 372
    rows = [("top", ["SHIFT", "ALPHA", "◀", "▶", "MODE"], 32)] + [("sci", r, 40) for r in KEYS_SCI] + [("num", r, 56) for r in KEYS_NUM]
    for kind, labels, h in rows:
        for i, lab in enumerate(labels):
            k = kind
            if kind == "num" and lab in ("DEL", "AC"): k = "del"
            elif kind == "num" and lab in ("×", "÷", "+", "−", "×10ˣ", "Ans", ","): k = "op" if lab in ("×", "÷", "+", "−") else "num2"
            if lab == "=": k = "eq"
            x = m + i * (kw + g)
            fill, tc, extra, fam, wt, fs = style(k, lab)
            out.append(R(round(x, 1), y, round(kw, 1), h, fill, extra.pop("r", 12), name=f"Taste {lab}", **extra))
            out.append(T(round(x, 1), y + (h - fs * 1.22) / 2, lab, fs, tc, wt, fam, w=round(kw, 1), align="center"))
        y += h + g
    return out

def lcd_content(x0, y0, w, ink, dim, fam, num_fam, accent):
    # Eingabe: 1 / (π×0,1²)   Ergebnis: 100/π  ≈ 31,83098862
    k = []
    k.append(T(x0 + 14, y0 + 10, "MATH   DEG   FIX", 11, dim, 600, fam, letterSpacing=1))
    # Eingabe-Bruch links
    k.append(T(x0 + 22, y0 + 34, "1", 24, ink, 400, num_fam, w=78, align="center"))
    k.append(R(x0 + 22, y0 + 66, 78, 2, ink, 1))
    if num_fam == "Monaco":  # Monospace-Schriften haben kein ² – Hochzahl als eigener Text
        k.append(T(x0 + 22, y0 + 72, "π×0,1", 22, ink, 400, num_fam, w=78, align="center"))
        k.append(T(x0 + 96, y0 + 68, "2", 13, ink, 400, num_fam))
        k.append(R(x0 + 110, y0 + 72, 2, 28, accent, 1, name="Schreibmarke"))
    else:
        k.append(T(x0 + 22, y0 + 72, "π×0,1²", 22, ink, 400, num_fam, w=78, align="center"))
        k.append(R(x0 + 104, y0 + 72, 2, 28, accent, 1, name="Schreibmarke"))
    # Ergebnis rechts
    k.append(T(x0 + w - 110, y0 + 118, "100", 34, ink, 600, num_fam, w=90, align="center"))
    k.append(R(x0 + w - 106, y0 + 162, 82, 3, ink, 1.5))
    k.append(T(x0 + w - 110, y0 + 168, "π", 34, ink, 600, num_fam, w=90, align="center"))
    k.append(T(x0 + 14, y0 + 192, "≈ 31,83098862", 15, dim, 500, num_fam))
    return k

# ---------------------------------------------------------------- A: Klar
def A_home():
    bg, card, ink, sub, green = "#F4F5F7", "#FFFFFF", "#111418", "#6B7280", "#1F9D63"
    k = status(ink)
    k += [R(16, 62, 40, 40, [{"type": "linearGradient", "stops": ["#3fbf80", "#1d6e48"]}], 11),
          T(16, 64, "√x", 22, "#FFFFFF", 700, w=40, align="center"),
          T(66, 62, "RootX", 30, ink, 700), T(66, 96, "Schulrechner · offline", 12, sub, 500),
          E(337, 64, 40, 40, "#E8EBEF"), T(337, 73, "⚙", 18, ink, 400, w=40, align="center")]
    k += [R(16, 120, 361, 44, "#E8EBEF", 12), T(48, 132, "Rechner suchen …", 16, "#9AA1AC"), T(24, 131, "⌕", 18, "#9AA1AC")]
    k.append(T(20, 184, "ZULETZT", 12, sub, 700, letterSpacing=1))
    x = 16
    for lab in ["Schulrechner", "Polynome", "Plotter"]:
        w = 22 + len(lab) * 8.2
        k += [R(x, 206, w, 34, card, 17, effects=shadow("#0000000f", 1, 4)), T(x, 214, lab, 14, ink, 600, w=w, align="center")]
        x += w + 8
    items = [("RECHNEN", [("Taschenrechner", "Standard & Schulrechner", "#1F9D63", "±"), ("Teiler & Primfaktoren", "ggT, kgV", "#1F9D63", "#"),
                          ("Zahlensysteme", "Bin, Okt, Dez, Hex", "#1F9D63", "01")]),
             ("GLEICHUNGEN", [("Polynomgleichungen", "Grad 2–6, exakt", "#F08A24", "x²"), ("Gleichungssysteme", "2–4 Unbekannte", "#F08A24", "≡"),
                              ("Numerisch lösen", "Newton & Bisektion", "#F08A24", "≈")]),
             ("GRAFIK", [("Funktionsplotter", "mit Schiebereglern", "#2F7BEA", "f")])]
    y = 260
    for sec, rows in items:
        k.append(T(20, y, sec, 12, sub, 700, letterSpacing=1)); y += 22
        hgt = len(rows) * 62
        k.append(R(16, y, 361, hgt, card, 16, effects=shadow("#0000000d", 1, 6)))
        for i, (t, s, c, g) in enumerate(rows):
            yy = y + i * 62
            k += [R(30, yy + 13, 36, 36, c, 10), T(30, yy + 21, g, 15, "#FFFFFF", 700, w=36, align="center"),
                  T(80, yy + 12, t, 16, ink, 600), T(80, yy + 33, s, 13, sub), T(350, yy + 20, "›", 20, "#C2C7CF")]
            if i: k.append(R(80, yy, 297, 1, "#EEF0F3"))
        y += hgt + 18
    return F("A · Startliste", 0, 0, k, bg)

def A_calc():
    bg, ink, sub, green = "#F4F5F7", "#111418", "#6B7280", "#1F9D63"
    k = status(ink)
    k += [T(16, 62, "‹ Zurück", 17, green, 500), T(0, 62, "Schulrechner", 17, ink, 700, w=W, align="center"),
          R(16, 98, 361, 28, "#E8EBEF", 9), R(18, 100, 178, 24, "#FFFFFF", 7, effects=shadow("#00000014", 1, 3)),
          T(18, 104, "Schulrechner", 13, ink, 600, w=178, align="center"), T(198, 104, "Standard", 13, sub, 600, w=178, align="center")]
    k += [R(16, 138, 361, 222, "#FFFFFF", 20, effects=shadow("#00000012", 2, 10))]
    k += lcd_content(16, 138, 361, ink, sub, "Helvetica Neue", "Helvetica Neue", green)
    def st(kind, lab):
        if kind == "top": return ("#E8EBEF", sub, {"r": 10}, "Helvetica Neue", 700, 11)
        if kind == "sci": return ("#FFFFFF", ink, {"r": 11, "effects": shadow("#0000000f", 1, 2)}, "Helvetica Neue", 500, 15)
        if kind == "del": return ("#FDE7E7", "#D23B3B", {"r": 14}, "Helvetica Neue", 700, 16)
        if kind == "op": return ("#DDF3E8", green, {"r": 14}, "Helvetica Neue", 500, 26)
        if kind == "num2": return ("#E8EBEF", ink, {"r": 14}, "Helvetica Neue", 500, 17)
        if kind == "eq": return ([{"type": "linearGradient", "stops": ["#3fbf80", "#1d6e48"]}], "#FFFFFF", {"r": 14, "effects": shadow("#1d6e4855", 3, 8)}, "Helvetica Neue", 600, 28)
        return ("#FFFFFF", ink, {"r": 14, "effects": shadow("#00000012", 1, 2)}, "Helvetica Neue", 400, 26)
    k += keypad(st)
    return F("A · Rechner", 453, 0, k, bg)

# ---------------------------------------------------------------- B: Nacht
def B_home():
    bg, card, ink, sub, mint, yel = "#0D1015", "#171B22", "#F2F4F7", "#8A93A3", "#3FD69A", "#FFD23F"
    k = status(ink)
    k += [T(20, 66, "Guten Abend", 15, sub, 500, "Avenir Next"), T(20, 86, "Was rechnen wir?", 30, ink, 700, "Avenir Next")]
    k += [R(16, 140, 361, 48, card, 14, stroke="#262C36", strokeWeight=1), T(52, 153, "Suchen: Ableitung, Matrix, nCr …", 15, "#6B7383", 400, "Avenir Next"),
          T(24, 152, "⌕", 18, "#6B7383")]
    # Hero: Schulrechner
    k += [R(16, 204, 361, 118, [{"type": "linearGradient", "stops": ["#1F7A52", "#123D2B"]}], 22),
          T(34, 222, "SCHULRECHNER", 11, "#BFF5DC", 700, "Avenir Next", letterSpacing=1.5),
          T(34, 242, "Natürliche Anzeige,\nexakte Ergebnisse", 19, "#FFFFFF", 600, "Avenir Next", lineHeight=24),
          R(34, 290, 92, 22, "#FFFFFF22", 11), T(34, 293, "Öffnen  →", 12, "#FFFFFF", 600, "Avenir Next", w=92, align="center"),
          T(250, 218, "√x", 64, yel, 400, "Georgia", fontStyle="Italic", opacity=0.95)]
    tiles = [("Gleichungen", "4 Rechner", "x²", "#F0A04B"), ("Analysis", "5 Rechner", "∫", "#B48CFF"), ("Grafik", "Plotter", "f(x)", "#5AA2FF"),
             ("Geometrie", "Vektoren, Ebenen", "∠", "#FF7A90"), ("Statistik", "6 Rechner", "σ", "#3FD6D0"), ("Nachschlagen", "Einheiten, Konst.", "π", "#C9CED8")]
    tw = (361 - 12) / 2
    for i, (t, s, g, c) in enumerate(tiles):
        x = 16 + (i % 2) * (tw + 12); y = 340 + (i // 2) * 124
        k += [R(round(x, 1), y, round(tw, 1), 112, card, 20, stroke="#232833", strokeWeight=1),
              R(round(x + 16, 1), y + 16, 40, 40, c + "26", 12), T(round(x + 16, 1), y + 25, g, 17, c, 700, "Avenir Next", w=40, align="center"),
              T(round(x + 16, 1), y + 66, t, 16, ink, 600, "Avenir Next"), T(round(x + 16, 1), y + 87, s, 12, sub, 500, "Avenir Next")]
    k += [R(16, 724, 361, 56, card, 16, stroke="#232833", strokeWeight=1), T(32, 742, "▣", 16, mint), T(58, 741, "Projekte & gespeicherte Berechnungen", 15, ink, 500, "Avenir Next"),
          T(352, 739, "›", 20, sub)]
    return F("B · Startliste", 0, 1060, k, bg)

def B_calc():
    bg, ink, sub, mint, yel = "#0D1015", "#F2F4F7", "#8A93A3", "#3FD69A", "#FFD23F"
    k = status(ink)
    k += [T(16, 58, "‹ Liste", 18, mint, 600, "Avenir Next"), T(0, 64, "Schulrechner", 17, ink, 600, "Avenir Next", w=W, align="center"), T(345, 64, "⋯", 20, sub)]
    # LCD wie ein echtes Display: leicht grünlich, eingelassen
    k += [R(16, 104, 361, 256, "#1A1F27", 24, stroke="#2A303B", strokeWeight=1),
          R(26, 114, 341, 236, [{"type": "linearGradient", "stops": ["#D9E4CF", "#C3D1B6"]}], 16, effects=[{"type": "innerShadow", "color": "#00000040", "offset": [0, 2], "radius": 6}])]
    k += lcd_content(26, 114, 341, "#1B2416", "#55654A", "Avenir Next", "Monaco", "#1B2416")
    def st(kind, lab):
        deep = lambda a, b, sh="#00000099": {"r": 14, "fills": None}
        if kind == "top": return ("#1A1F27", mint if lab == "SHIFT" else (yel if lab == "ALPHA" else sub), {"r": 10, "stroke": "#262C36", "strokeWeight": 1}, "Avenir Next", 700, 11)
        if kind == "sci": return ([{"type": "linearGradient", "stops": ["#2A303B", "#20252E"]}], ink, {"r": 12, "effects": shadow("#00000080", 2, 0)}, "Avenir Next", 500, 15)
        if kind == "del": return ([{"type": "linearGradient", "stops": ["#E2575A", "#B83A3D"]}], "#FFFFFF", {"r": 16, "effects": shadow("#5E1A1C", 3, 0)}, "Avenir Next", 700, 15)
        if kind == "op": return ([{"type": "linearGradient", "stops": ["#343B47", "#2A303A"]}], mint, {"r": 16, "effects": shadow("#00000099", 3, 0)}, "Avenir Next", 500, 26)
        if kind == "num2": return ([{"type": "linearGradient", "stops": ["#343B47", "#2A303A"]}], ink, {"r": 16, "effects": shadow("#00000099", 3, 0)}, "Avenir Next", 500, 17)
        if kind == "eq": return ([{"type": "linearGradient", "stops": ["#4BE3A6", "#24A673"]}], "#06281A", {"r": 16, "effects": shadow("#0F5A3C", 3, 0)}, "Avenir Next", 700, 28)
        return ([{"type": "linearGradient", "stops": ["#454D5B", "#373E4A"]}], "#FFFFFF", {"r": 16, "effects": shadow("#00000099", 3, 0)}, "Avenir Next", 500, 26)
    k += keypad(st)
    return F("B · Rechner", 453, 1060, k, bg)

# ---------------------------------------------------------------- C: Heft
def grid_lines(color="#DCE6F5", step=22):
    g = [R(0, y, W, 1, color) for y in range(step, H, step)] + [R(x, 0, 1, H, color) for x in range(step, W, step)]
    return g + [R(48, 0, 1.5, H, "#F2A7A7")]

def C_home():
    bg, ink, blue, sub, hl = "#FBFAF5", "#1C2333", "#1F3A93", "#5B6478", "#FFE45C"
    k = grid_lines() + status(ink)
    k += [R(62, 92, 128, 18, hl, 3, opacity=0.9), T(60, 62, "RootX", 40, blue, 700, "Georgia", fontStyle="Bold Italic"),
          T(62, 112, "dein Mathe-Heft, das rechnet", 14, sub, 400, "Georgia", fontStyle="Italic")]
    k += [R(62, 146, 315, 44, "#FFFFFF", 10, stroke=ink, strokeWeight=1.5, effects=shadow(ink, 3, 0)),
          T(76, 157, "Was willst du rechnen?", 16, "#8A90A0", 400, "Avenir Next")]
    secs = [("Rechnen", ["Taschenrechner", "Teiler & Primfaktoren", "Brüche & Prozent"]),
            ("Gleichungen", ["Polynomgleichungen", "Gleichungssysteme", "Ungleichungen"]),
            ("Statistik", ["Binomialverteilung", "Normalverteilung", "Baumdiagramm & Bayes"])]
    y = 214
    for sec, rows in secs:
        w = 16 + len(sec) * 11.5
        k += [R(60, y + 14, w, 14, hl, 3, opacity=0.85), T(62, y, sec, 22, ink, 700, "Georgia")]
        y += 40
        for t in rows:
            k += [T(62, y + 6, "→", 16, blue, 700, "Avenir Next"), T(86, y + 4, t, 17, ink, 500, "Avenir Next"), R(62, y + 32, 315, 1, "#C9D3E3")]
            y += 40
        y += 12
    k += [R(62, H - 92, 315, 50, blue, 12, effects=shadow(ink, 3, 0)), T(62, H - 77, "Schulrechner öffnen", 17, "#FFFFFF", 700, "Avenir Next", w=315, align="center")]
    return F("C · Startliste", 0, 2120, k, bg)

def C_calc():
    bg, ink, blue, sub, hl = "#FBFAF5", "#1C2333", "#1F3A93", "#5B6478", "#FFE45C"
    k = grid_lines() + status(ink)
    k += [T(16, 62, "← Liste", 16, blue, 600, "Avenir Next"), T(0, 60, "Schulrechner", 20, ink, 700, "Georgia", w=W, align="center")]
    k += [R(16, 100, 361, 258, "#FFFFFF", 14, stroke=ink, strokeWeight=1.5, effects=shadow(ink, 4, 0))]
    k += lcd_content(16, 112, 361, ink, sub, "Avenir Next", "Georgia", blue)
    k.insert(len(k) - len(lcd_content(16, 112, 361, ink, sub, "Avenir Next", "Georgia", blue)) + 0, R(278, 248, 82, 14, hl, 3, opacity=0.9))
    def st(kind, lab):
        base = {"stroke": ink, "strokeWeight": 1.5}
        if kind == "top": return ("#FFFFFF", blue, {"r": 8, **base}, "Avenir Next", 700, 11)
        if kind == "sci": return ("#FFFFFF", ink, {"r": 10, **base, "effects": shadow(ink, 2, 0)}, "Georgia", 400, 16)
        if kind == "del": return ("#FFD9D2", "#B3261E", {"r": 12, **base, "effects": shadow(ink, 3, 0)}, "Avenir Next", 700, 15)
        if kind == "op": return (hl, ink, {"r": 12, **base, "effects": shadow(ink, 3, 0)}, "Avenir Next", 600, 26)
        if kind == "num2": return ("#EEF2FA", ink, {"r": 12, **base, "effects": shadow(ink, 3, 0)}, "Avenir Next", 600, 17)
        if kind == "eq": return (blue, "#FFFFFF", {"r": 12, **base, "effects": shadow(ink, 3, 0)}, "Avenir Next", 700, 28)
        return ("#FFFFFF", ink, {"r": 12, **base, "effects": shadow(ink, 3, 0)}, "Georgia", 400, 26)
    k += keypad(st)
    return F("C · Rechner", 453, 2120, k, bg)

def label(y, title, text):
    return [{"command": "node.create", "params": {"type": "text", "x": 0, "y": y - 70, "text": title, "select": False,
             "props": {"fontSize": 28, "fontWeight": 700, "fontFamily": "Helvetica Neue", "fill": "#111418"}}},
            {"command": "node.create", "params": {"type": "text", "x": 0, "y": y - 32, "text": text, "select": False,
             "props": {"fontSize": 15, "fontWeight": 400, "fontFamily": "Helvetica Neue", "fill": "#6B7280"}}}]

def clean(n):
    if isinstance(n, dict):
        if "props" in n and n["props"].get("fills", 1) is None: n["props"].pop("fills")
        for c in n.get("children", []): clean(c)
    return n

cmds = []
cmds += label(0, "A · Klar", "Weiterentwicklung des jetzigen Looks: hell, ruhig, iOS-nah, grüner Akzent aus dem App-Symbol.")
cmds += label(1060, "B · Nacht", "Dunkel mit Tiefe: Tasten wie ein echter Rechner, LCD-Display, Kacheln statt langer Liste.")
cmds += label(2120, "C · Heft", "Karopapier und Textmarker: verspielt, eigenständig, klar für die Schule gemacht.")
for f in [A_home(), A_calc(), B_home(), B_calc(), C_home(), C_calc()]:
    cmds.append({"command": "node.create", "params": {**clean(f), "select": False}})
json.dump(cmds, open(sys.argv[1], "w"), ensure_ascii=False)
print(len(cmds), "Schritte")
