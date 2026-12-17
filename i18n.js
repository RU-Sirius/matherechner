// Sprache der Oberfläche (Deutsch/Englisch). Der Quelltext ist deutsch; bei „en“ übersetzt ein MutationObserver
// alle angezeigten Texte (Textknoten, placeholder/title/aria-label) sowie alert/confirm/prompt über das Wörterbuch.
const KEY = "mx:lang";
const store = typeof window !== "undefined" ? window.localStorage : null;
export const lang = store?.getItem(KEY) === "en" ? "en" : "de";
export const setLang = (l) => { store?.setItem(KEY, l); location.reload(); };
export const isEn = lang === "en";
// Dezimaltrenner für Anzeigen, die bisher fest ein Komma gesetzt haben
export const dec = (s) => (isEn ? String(s) : String(s).replace(".", ","));
export const locale = () => (isEn ? "en-GB" : "de-DE");

const D = {
  // ---------- Start, Navigation, Einstellungen ----------
  "Taschenrechner (Standard & Schulrechner)": "Calculator (standard & scientific)", "Taschenrechner": "Calculator",
  "Funktionsplotter mit Schiebereglern": "Function plotter with sliders", "Funktionsplotter": "Function plotter",
  "Polynomgleichungen (Grad 2–6)": "Polynomial equations (degree 2–6)", "Polynomgleichung": "Polynomial equation", "Ungleichung": "Inequality",
  "Lineare Gleichungssysteme (2–4)": "Systems of linear equations (2–4)", "Gleichungssystem": "Linear system",
  "Gleichung numerisch lösen": "Solve an equation numerically", "Gleichungslöser": "Equation solver",
  "Ableitung (symbolisch & Wert)": "Derivative (symbolic & value)", "Ableitung": "Derivative", "Bestimmtes Integral": "Definite integral", "Integral": "Integral",
  "Kurvendiskussion": "Curve sketching", "Summe Σ und Produkt Π": "Sum Σ and product Π", "Σ und Π": "Σ and Π", "Wertetabelle": "Table of values",
  "Matrizen (det, Inverse, Rang, Eigenwerte)": "Matrices (det, inverse, rank, eigenvalues)", "Matrizen": "Matrices",
  "Vektoren (2D/3D)": "Vectors (2D/3D)", "Vektoren": "Vectors", "Geraden & Ebenen (Lage, Schnitt, Abstand)": "Lines & planes (position, intersection, distance)",
  "Geraden & Ebenen": "Lines & planes", "Statistik (1 Variable, Quartile)": "Statistics (1 variable, quartiles)", "Statistik": "Statistics",
  "Regression (2 Variablen)": "Regression (2 variables)", "Regression": "Regression",
  "Verteilungen (Normal, Binomial, Poisson)": "Distributions (normal, binomial, Poisson)", "Verteilungen": "Distributions",
  "Kombinatorik (nCr, nPr, n!)": "Combinatorics (nCr, nPr, n!)", "Kombinatorik": "Combinatorics",
  "Signifikanztest (Binomialverteilung)": "Hypothesis test (binomial distribution)", "Signifikanztest": "Hypothesis test",
  "Baumdiagramm, Vierfeldertafel & Bayes": "Tree diagram, contingency table & Bayes", "Baumdiagramm": "Tree diagram",
  "Teiler, Primfaktoren, ggT & kgV": "Divisors, prime factors, GCD & LCM", "Zahlentheorie": "Number theory",
  "Zahlensysteme (Bin, Okt, Dez, Hex)": "Number systems (bin, oct, dec, hex)", "Zahlensysteme": "Number systems",
  "Komplexe Zahlen (kartesisch ↔ polar)": "Complex numbers (Cartesian ↔ polar)", "Komplexe Zahlen": "Complex numbers",
  "Einheiten umrechnen": "Unit conversion", "Einheiten": "Units", "Physikalische Konstanten": "Physical constants", "Konstanten": "Constants",
  "Rechnen": "Calculate", "Grafik": "Graphs", "Gleichungen": "Equations", "Analysis": "Calculus", "Lineare Algebra": "Linear algebra",
  "Statistik & Wahrscheinlichkeit": "Statistics & probability", "Nachschlagen": "Reference",
  "Liste": "List", "Rechner": "Calculator", "★ Favoriten": "★ Favourites", "Favoriten": "Favourites", "Zuletzt verwendet": "Recently used",
  "Projekte & gespeicherte Berechnungen": "Projects & saved calculations", "App installieren (iPhone, iPad, Mac)": "Install app (iPhone, iPad, Mac)",
  "Einstellungen & Lizenzen": "Settings & licences", "Eingabe": "Input", "Ziffernblock": "Number pad", "Volle Tastatur": "Full keyboard",
  "Tastatur für Zahlenfelder auf iPhone und iPad. Der Ziffernblock hat kein Minuszeichen und keine Buchstaben – für negative Werte, Präfixe (z. B. 4,7k) oder Ausdrücke (2pi, 1/3) die volle Tastatur wählen. Formel- und Textfelder nutzen immer die volle Tastatur.":
    "Keyboard for number fields on iPhone and iPad. The number pad has no minus sign and no letters – choose the full keyboard for negative values, prefixes (e.g. 4.7k) or expressions (2pi, 1/3). Formula and text fields always use the full keyboard.",
  "Startansicht": "Start view", "Erscheinungsbild": "Appearance", "Hell": "Light", "Dunkel": "Dark",
  "„System“ folgt der Einstellung des Geräts (z. B. abends automatisch dunkel).": "“System” follows the device setting (e.g. dark automatically in the evening).", "Zuletzt": "Last used",
  "Legt fest, womit die App startet: Funktionsliste, Rechner-Ansicht oder die zuletzt verwendete Ansicht. Umschalten geht jederzeit oben auf der Startseite.":
    "Sets what the app opens with: the function list, the calculator or the view you used last. You can switch at any time at the top of the start page.",
  "Sprache / Language": "Language / Sprache", "Haftungshinweis": "Disclaimer", "Verwendete Software": "Software used",
  "math.js – Copyright Jos de Jong, Apache License 2.0 (siehe vendor/LICENSE-mathjs.txt im Repository).": "math.js – Copyright Jos de Jong, Apache License 2.0 (see vendor/LICENSE-mathjs.txt in the repository).",
  "Entwickelt von": "Developed by", "Lizenz": "Licence", "Einstellungen": "Settings", "Projekte": "Projects", "App installieren": "Install app",
  "Projektbericht": "Project report", "Bitte beachten": "Please note", "Verstanden": "Got it", "‹ Zurück": "‹ Back", "Zurück": "Back",
  "Als Favorit markieren": "Mark as favourite",
  "Kostenloses Hilfsmittel ohne Gewähr. Numerische Verfahren liefern Näherungswerte; Ergebnisse vor der Verwendung in Prüfungen, Abgaben oder technischen Anwendungen bitte plausibilisieren. Die Nutzung erfolgt auf eigene Verantwortung.":
    "Free tool without warranty. Numerical methods give approximate values; please check results for plausibility before using them in exams, assignments or technical applications. Use at your own risk.",
  // ---------- Suche, Sicherung, weitere Apps ----------
  "Elektrotechnik, Schutztechnik, PV, Automatisierung, Netzwerk": "Electrical engineering, protection, PV, automation, networking",
  "Maschinenbau, Festigkeit, Antriebe, Fertigung, Hydraulik": "Mechanical engineering, strength, drives, manufacturing, hydraulics",
  "Schulrechner, Funktionsplotter, Gleichungen, Statistik": "Scientific calculator, function plotter, equations, statistics",
  "Rechner suchen …": "Search calculators …", "Rechner suchen": "Search calculators", "Kein Rechner gefunden.": "No calculator found.",
  "Die Datei ist keine gültige Sicherung.": "The file is not a valid backup.", "Datensicherung": "Backup",
  "Sicherung exportieren": "Export backup", "Sicherung einspielen": "Restore backup",
  "Speichert Projekte, Favoriten und Einstellungen dieser App als Datei (iPhone: Teilen-Menü → „In Dateien sichern“). Die Daten liegen sonst nur im Browser und gehen z. B. beim Löschen der Websitedaten verloren.":
    "Saves this app's projects, favourites and settings as a file (iPhone: Share menu → “Save to Files”). Otherwise the data only lives in the browser and is lost, e.g. when website data is cleared.",
  "Weitere Apps": "More apps",
  // ---------- Schulrechner (fx.js) ----------
  "Variablenfehler": "Variable ERROR", "MENU – Modus wählen": "MENU – choose mode", "▲▼ / Nr. · = einfügen · AC zurück": "▲▼ / No. · = insert · AC back",
  "SOLVE – Werte der übrigen Variablen": "SOLVE – values of the other variables", "CALC – Werte eingeben": "CALC – enter values",
  "Keine Variablen im Ausdruck.": "No variables in the expression.", "Lösen": "Solve", "Berechnen": "Calculate", "Abbrechen": "Cancel",
  "Keine Lösung gefunden": "No solution found", "OPTN – Komplex": "OPTN – complex", "i – imaginäre Einheit": "i – imaginary unit",
  "∠ – Polarform r∠φ (z. B. 5∠30)": "∠ – polar form r∠φ (e.g. 5∠30)", "Re – Realteil": "Re – real part", "Im – Imaginärteil": "Im – imaginary part",
  "Abs – Betrag": "Abs – absolute value", "arg – Argument": "arg – argument", "Konjugiert": "Conjugate",
  "Rnd – auf Anzeigegenauigkeit runden": "Rnd – round to display precision", "Int – ganzzahliger Teil": "Int – integer part",
  "Intg – größte ganze Zahl ≤ x": "Intg – greatest integer ≤ x", "Π – Produkt": "Π – product",
  "CONV – Einheit umrechnen (Wert vorher eingeben)": "CONV – convert unit (enter the value first)", "Einstellungen zurücksetzen": "Reset settings",
  "Variablen und Speicher löschen": "Clear variables and memory", "Alles zurücksetzen": "Reset all", "Schließen": "Close",
  "Winkel: Grad (Deg)": "Angle: degrees (Deg)", "Winkel: Bogenmaß (Rad)": "Angle: radians (Rad)", "Ausgabe: exakt (Bruch/Wurzel/π)": "Output: exact (fraction/root/π)",
  "Ausgabe: dezimal": "Output: decimal", "Zahlenformat: Norm": "Number format: Norm", "Variablen A–F, X, Y, M auf 0 setzen": "Set variables A–F, X, Y, M to 0",
  "Verlauf löschen": "Clear history", "nicht definiert": "undefined",
  // ---------- Display-Modi (lcdmodes.js) ----------
  "MatA … über ALPHA A–D oder OPTN": "MatA … via ALPHA A–D or OPTN", "▲▼  AC: zurück": "▲▼  AC: back", "Math ERROR – Eingabe prüfen": "Math ERROR – check input",
  "Komplex": "Complex", "Basis-N": "Base-N", "Basis-N: Eingabe": "Base-N: input", "Dezimal": "Decimal", "Hexadezimal": "Hexadecimal", "Binär": "Binary", "Oktal": "Octal",
  "Matrix": "Matrix", "Vektor": "Vector", "Verteilung": "Distribution", "Tabelle": "Table", "Gleichung": "Equation", "Plotter": "Plotter",
  "Anzahl Unbekannte?": "Number of unknowns?", "Grad?": "Degree?", "= lösen": "= solve", "Lösung": "Solution", "Keine Lösung": "No solution",
  "Unendlich viele Lösungen": "Infinitely many solutions", "x-Wert Min =": "x-value min =", "x-Wert Max =": "x-value max =", "y-Wert Min =": "y-value min =",
  "y-Wert Max =": "y-value max =", "Lösungen": "Solutions", "Alle reellen Zahlen": "All real numbers", "Matrix-Rechnung (MatA×MatB …)": "Matrix calculation (MatA×MatB …)",
  "Rang & Eigenwerte": "Rank & eigenvalues", "= rechnen  OPTN": "= calculate  OPTN", "OPTN – Matrix": "OPTN – matrix", "Trn( – transponiert": "Trn( – transpose",
  "Ident( – Einheitsmatrix": "Ident( – identity matrix", "Math ERROR: Größen passen nicht": "Math ERROR: sizes do not match", "Rang =": "Rank =",
  "Eigenwerte nur für quadratische Matrizen": "Eigenvalues only for square matrices", "AC: fertig": "AC: done", "VctA bearbeiten": "Edit VctA",
  "VctB bearbeiten": "Edit VctB", "VctA • VctB (Skalarprodukt)": "VctA • VctB (dot product)", "VctA × VctB (Kreuzprodukt)": "VctA × VctB (cross product)",
  "Winkel(VctA, VctB)": "Angle(VctA, VctB)", "Einheitsvektor VctA": "Unit vector VctA", "Math ERROR: Dimensionen verschieden": "Math ERROR: different dimensions",
  "Skalarprodukt": "Dot product", "Kreuzprodukt": "Cross product", "Eine Variable (x)": "One variable (x)", "Statistik 1 Variable": "Statistics 1 variable",
  "= / OPTN: Ergebnisse": "= / OPTN: results", "Ergebnisse anzeigen": "Show results", "Alle Daten löschen": "Clear all data", "Math ERROR: keine Daten": "Math ERROR: no data",
  "Normal-VD (Dichte)": "Normal PD (density)", "Normal-VK (kumulativ)": "Normal CD (cumulative)", "Untere": "Lower", "Obere": "Upper", "Invers Normal": "Inverse normal",
  "Fläche": "Area", "Variable": "Variable", "Math ERROR: n ≥ 0, 0 ≤ p ≤ 1": "Math ERROR: n ≥ 0, 0 ≤ p ≤ 1", "= weiter  OPTN": "= next  OPTN", "Liste löschen": "Clear list",
  "Math ERROR: keine k-Werte": "Math ERROR: no k values", "= berechnen": "= calculate", "= Tabelle": "= table", "Start :": "Start :", "Ende :": "End :", "Schritt :": "Step :",
  "Math ERROR: Bereich (max. 200 Zeilen)": "Math ERROR: range (max. 200 rows)", "von :": "from :", "bis :": "to :", "Keine besonderen Punkte im Bereich": "No special points in range",
  "= zeichnen": "= draw", "Math ERROR: keine Funktion": "Math ERROR: no function", "◀▶ Spur  ▲▼ f/g  +/− Zoom": "◀▶ trace  ▲▼ f/g  +/− zoom",
  "Binomial-VD": "Binomial PD", "Binomial-VK": "Binomial CD", "Poisson-VD": "Poisson PD", "Poisson-VK": "Poisson CD",
  // ---------- Rechenkern (mx.js) ----------
  "Sattelpunkt?": "Saddle point?", "Länge": "Length", "Volumen": "Volume", "Masse": "Mass", "Zeit": "Time", "Geschwindigkeit": "Speed", "Temperatur": "Temperature",
  "Druck": "Pressure", "Energie": "Energy", "Leistung": "Power", "Winkel": "Angle", "Datenmenge": "Data size",
  "Lichtgeschwindigkeit c": "Speed of light c", "Gravitationskonstante G": "Gravitational constant G", "Normfallbeschleunigung g": "Standard gravity g",
  "Planck-Konstante h": "Planck constant h", "Reduzierte Planck-Konstante ħ": "Reduced Planck constant ħ", "Elementarladung e": "Elementary charge e",
  "Elektronenmasse": "Electron mass", "Protonenmasse": "Proton mass", "Neutronenmasse": "Neutron mass", "Atomare Masseneinheit u": "Atomic mass unit u",
  "Avogadro-Konstante": "Avogadro constant", "Boltzmann-Konstante k": "Boltzmann constant k", "Universelle Gaskonstante R": "Molar gas constant R",
  "Faraday-Konstante": "Faraday constant", "Elektrische Feldkonstante ε₀": "Vacuum permittivity ε₀", "Magnetische Feldkonstante μ₀": "Vacuum permeability μ₀",
  "Stefan-Boltzmann-Konstante σ": "Stefan–Boltzmann constant σ", "Rydberg-Konstante": "Rydberg constant", "Bohrscher Radius": "Bohr radius",
  "Lichtgeschwindigkeit": "Speed of light", "Gravitationskonstante": "Gravitational constant", "Normfallbeschleunigung": "Standard gravity", "Planck-Konstante": "Planck constant", "Reduzierte Planck-Konstante": "Reduced Planck constant", "Elementarladung": "Elementary charge", "Atomare Masseneinheit": "Atomic mass unit", "Boltzmann-Konstante": "Boltzmann constant", "Universelle Gaskonstante": "Molar gas constant", "Elektrische Feldkonstante": "Vacuum permittivity", "Magnetische Feldkonstante": "Vacuum permeability", "Stefan-Boltzmann-Konstante": "Stefan–Boltzmann constant", "Matrix-Rechnung": "Matrix calculation",
  "Molares Volumen (ideales Gas)": "Molar volume (ideal gas)", "√z₁ (Hauptwert)": "√z₁ (principal value)", "konjugiert z̄₁": "conjugate z̄₁",
  // ---------- Funktionsplotter (graph.js) ----------
  "Funktionsgraph": "Function graph", "Bereich": "Range", "t-Bereich prüfen (von < bis).": "Check the t range (from < to).",
  "Kurve: Ausdruck nicht lesbar (Variable ist t).": "Curve: expression not readable (variable is t).", "Schieberegler (Parameter)": "Sliders (parameters)",
  "Buchstaben außer x in den Funktionen werden automatisch zu Parametern. Bereich −5 … 5.": "Letters other than x in the functions automatically become parameters. Range −5 … 5.",
  "Ziehen: verschieben · Zwei Finger oder Mausrad: zoomen · Tippen: Werte anzeigen": "Drag: pan · Two fingers or mouse wheel: zoom · Tap: show values",
  "Hochpunkt": "Maximum", "Tiefpunkt": "Minimum", "Sattelpunkt": "Saddle point", "Integral nicht berechenbar (Polstelle im Intervall?)": "Integral cannot be calculated (pole in the interval?)",
  "Besondere Punkte im sichtbaren Bereich": "Special points in the visible range", "Keine gefunden.": "None found.", "Nur die ersten 40 Punkte werden angezeigt.": "Only the first 40 points are shown.",
  "Numerisch ermittelt – auf 4 Nachkommastellen gerundet.": "Determined numerically – rounded to 4 decimal places.", "Vergrößern": "Zoom in", "Verkleinern": "Zoom out",
  "Standardansicht": "Default view", "Punkte": "Points", "Besondere Punkte ein/aus": "Special points on/off", "Ableitung von f1 einblenden (gestrichelt)": "Show derivative of f1 (dashed)",
  "Winkelmaß für sin/cos/tan": "Angle unit for sin/cos/tan", "Fläche unter f1 anzeigen": "Show area under f1", "von a =": "from a =", "bis b =": "to b =", "Aus": "Off",
  "Parameter x(t), y(t)": "Parametric x(t), y(t)", "Polar r(t)": "Polar r(t)", "Parameter- und Polarkurven": "Parametric and polar curves",
  "Polarkurve: x = r(t)·cos t, y = r(t)·sin t, t im Bogenmaß (z. B. 0 bis 2pi).": "Polar curve: x = r(t)·cos t, y = r(t)·sin t, t in radians (e.g. 0 to 2pi).",
  "Variable t; z. B. Lissajous-Figur x = cos(3t), y = sin(2t), t von 0 bis 2pi.": "Variable t; e.g. Lissajous figure x = cos(3t), y = sin(2t), t from 0 to 2pi.",
  "Zusätzliche Kurve in Orange.": "Additional curve in orange.", "Funktionen": "Functions",
  "Beispiele: x^2 − 4 · sin(x) · 2^x · sqrt(x) · abs(x) · ln(x) · a*x + b. Multiplikation darf entfallen (2x).": "Examples: x^2 − 4 · sin(x) · 2^x · sqrt(x) · abs(x) · ln(x) · a*x + b. The multiplication sign may be omitted (2x).",
  "Fläche / Integral": "Area / integral",
  // ---------- Installieren ----------
  "✓ Die App ist auf diesem Gerät bereits installiert.": "✓ The app is already installed on this device.", "iPhone & iPad (Safari)": "iPhone & iPad (Safari)",
  "Unten (iPad: oben rechts) auf das Teilen-Symbol tippen – das Quadrat mit dem Pfeil nach oben.": "Tap the Share icon at the bottom (iPad: top right) – the square with the arrow pointing up.",
  "Nach unten scrollen und „Zum Home-Bildschirm“ wählen.": "Scroll down and choose “Add to Home Screen”.",
  "Name prüfen und oben rechts auf „Hinzufügen“ tippen.": "Check the name and tap “Add” at the top right.",
  "Die App über das neue Symbol auf dem Home-Bildschirm starten.": "Start the app from the new icon on the home screen.",
  "Seit iOS 16.4 geht das auch aus anderen Browsern wie Chrome (Teilen-Symbol in der Adressleiste). Falls „Zum Home-Bildschirm“ fehlt: In der Liste ganz unten „Aktionen bearbeiten“ und den Eintrag hinzufügen.":
    "Since iOS 16.4 this also works from other browsers such as Chrome (Share icon in the address bar). If “Add to Home Screen” is missing: tap “Edit Actions” at the very bottom of the list and add the entry.",
  "Mac (Google Chrome)": "Mac (Google Chrome)",
  "Rechts in der Adressleiste auf das Installieren-Symbol klicken (Bildschirm mit Pfeil nach unten) und „Installieren“ bestätigen.": "Click the install icon on the right of the address bar (screen with a downward arrow) and confirm “Install”.",
  "Falls das Symbol fehlt: Menü ⋮ oben rechts → „Streamen, speichern und teilen“ → „Seite als App installieren…“ (Bezeichnung je nach Chrome-Version).":
    "If the icon is missing: menu ⋮ at the top right → “Cast, save and share” → “Install page as app…” (wording depends on the Chrome version).",
  "Die App öffnet sich in einem eigenen Fenster und liegt danach im Launchpad bzw. unter ~/Programme/Chrome-Apps. Für das Dock: App-Symbol im Dock rechtsklicken → Optionen → „Im Dock behalten“.":
    "The app opens in its own window and is then in Launchpad or under ~/Applications/Chrome Apps. For the Dock: right-click the app icon in the Dock → Options → “Keep in Dock”.",
  "Deinstallieren: In der App oben rechts auf ⋮ → „RootX deinstallieren“, oder in Chrome chrome://apps öffnen und die App per Rechtsklick entfernen.":
    "Uninstall: in the app click ⋮ at the top right → “Uninstall RootX”, or open chrome://apps in Chrome and remove the app with a right-click.",
  "Mac (Safari, ab macOS 14 Sonoma)": "Mac (Safari, macOS 14 Sonoma or later)", "In der Menüleiste „Ablage“ → „Zum Dock hinzufügen…“ wählen und bestätigen.": "In the menu bar choose “File” → “Add to Dock…” and confirm.",
  "Entfernen: Symbol aus dem Dock ziehen bzw. im Ordner ~/Programme löschen.": "Remove: drag the icon out of the Dock or delete it from ~/Applications.",
  "Gut zu wissen": "Good to know", "Nach dem ersten Öffnen mit Internet funktioniert die App auch offline.": "After it has been opened once with internet access, the app also works offline.",
  "Updates kommen automatisch, sobald die App mit Internetverbindung geöffnet wird. Die installierte Version steht unter Einstellungen.": "Updates arrive automatically whenever the app is opened with an internet connection. The installed version is shown under Settings.",
  "Projekte und Favoriten werden nur auf dem jeweiligen Gerät gespeichert – sie werden nicht zwischen iPhone und Mac abgeglichen. Beim Löschen der Website-Daten bzw. der App gehen sie verloren.":
    "Projects and favourites are stored only on the device – they are not synced between iPhone and Mac. They are lost when the website data or the app is deleted.",
  // ---------- Projekte, PDF ----------
  "Ort, Datum": "Place, date", "Unterschrift": "Signature", "Berechnung": "Calculation", "Speichern & Export": "Save & export", "Allgemein": "General",
  "In welchem Projekt speichern?": "Save in which project?", "Bezeichnung der Berechnung": "Name of the calculation", "In Projekt speichern": "Save to project",
  "PDF teilen / sichern": "Share / save PDF", "Drucken": "Print",
  "„PDF teilen / sichern“ öffnet auf dem iPhone das Teilen-Menü (z. B. „In Dateien sichern“, Mail, Drucken). Am Computer wird die Datei heruntergeladen.":
    "“Share / save PDF” opens the Share menu on the iPhone (e.g. “Save to Files”, Mail, Print). On a computer the file is downloaded.",
  "Noch keine gespeicherten Berechnungen. Öffne einen Rechner und tippe unten auf „In Projekt speichern“.": "No saved calculations yet. Open a calculator and tap “Save to project” at the bottom.",
  "Löschen": "Delete", "Bericht als PDF": "Report as PDF",
  // ---------- Formular-Helfer (ui.js) ----------
  "Bitte gültige Werte > 0 eingeben.": "Please enter valid values > 0.", "cos φ muss zwischen 0 und 1 liegen.": "cos φ must be between 0 and 1.",
  "Wirkungsgrad muss zwischen 0 und 1 liegen.": "Efficiency must be between 0 and 1.", "Ergebnis": "Result", "Werte außerhalb des gültigen Bereichs.": "Values outside the valid range.",
  // ---------- Listen-Rechner (views.js) ----------
  "Syntaxfehler – Klammern und Operatoren prüfen.": "Syntax error – check brackets and operators.", "Nicht berechenbar.": "Cannot be calculated.",
  "Standard": "Standard", "Schulrechner": "Scientific", "Ausdruck, z. B. 3/4 + √(2)": "Expression, e.g. 3/4 + √(2)", "In die Eingabe übernehmen": "Copy to input",
  "Fehler": "Error", "Systemtastatur verwenden": "Use system keyboard", "Rechner-Tastenfeld verwenden": "Use calculator keypad", "Berechnen (Enter)": "Calculate (Enter)",
  "S⇔D wechselt zwischen exakter Form (Bruch, Wurzel, π) und Dezimalzahl. Variablen: z. B. a = 5, danach 2a.": "S⇔D switches between exact form (fraction, root, π) and decimal. Variables: e.g. a = 5, then 2a.",
  "„=“ in der Eingabe weist Variablen zu. Weitere Funktionen: floor, ceil, round, gcd, lcm, mod, max, min, log(x, b), sinh, cosh, tanh.": "“=” in the input assigns variables. More functions: floor, ceil, round, gcd, lcm, mod, max, min, log(x, b), sinh, cosh, tanh.",
  "Verlauf und Variablen löschen?": "Clear history and variables?", "Gleichung aₙxⁿ + … + a₁x + a₀ = 0": "Equation aₙxⁿ + … + a₁x + a₀ = 0", "Grad": "Degree",
  "Der höchste Koeffizient darf nicht 0 sein.": "The leading coefficient must not be 0.", "Exakt": "Exact", "Diskriminante b² − 4ac": "Discriminant b² − 4ac",
  "Scheitelpunkt": "Vertex", "Koeffizienten prüfen (Zahlen oder Ausdrücke wie 1/2, √(2)).": "Check the coefficients (numbers or expressions such as 1/2, √(2)).",
  "Numerisch (Durand-Kerner, mehrfache Nullstellen nachgeschärft), bei Grad 2 zusätzlich exakt. Koeffizienten dürfen Ausdrücke sein (z. B. 1/3, sqrt(2)).":
    "Numerical (Durand–Kerner, multiple roots refined), for degree 2 also exact. Coefficients may be expressions (e.g. 1/3, sqrt(2)).",
  "Relation": "Relation", "Lösungsmenge": "Solution set", "leere Menge": "empty set", "Reelle Nullstellen": "Real roots",
  "Vorzeichentabelle über die reellen Nullstellen des Polynoms.": "Sign table over the real roots of the polynomial.", "Anzahl Unbekannte": "Number of unknowns",
  "rechte Seite": "right-hand side", "Keine Lösung (Gleichungen widersprechen sich).": "No solution (the equations contradict each other).",
  "Exakt mit Brüchen (Gauß-Jordan). Koeffizienten dürfen Brüche oder Ausdrücke sein.": "Exact with fractions (Gauss–Jordan). Coefficients may be fractions or expressions.",
  "Gleichung in x": "Equation in x", "Suchbereich von": "Search range from", "bis": "to", "von": "from", "Keine Lösung im Suchbereich gefunden.": "No solution found in the search range.",
  "Bitte Gleichung und Bereich (von < bis) prüfen.": "Please check the equation and the range (from < to).",
  "Numerische Suche (Vorzeichenwechsel + Bisektion, Berührstellen über Minima). Lösungen außerhalb des Bereichs werden nicht gefunden.":
    "Numerical search (sign changes + bisection, touching points via minima). Solutions outside the range are not found.",
  "Funktion": "Function", "an der Stelle x₀ (optional)": "at x₀ (optional)", "Funktion nicht lesbar.": "Function not readable.",
  "Symbolische Ableitung mit anschließender Vereinfachung (math.js). Die Form kann von der Schreibweise im Unterricht abweichen.": "Symbolic derivative followed by simplification (math.js). The form may differ from the notation used in class.",
  "untere Grenze a": "lower limit a", "obere Grenze b": "upper limit b", "Fläche (Betrag)": "Area (absolute)",
  "Funktion oder Grenzen prüfen (Grenzen dürfen Ausdrücke wie pi/2 sein).": "Check the function or limits (limits may be expressions such as pi/2).",
  "Adaptive Simpson-Regel. Bei Polstellen im Intervall ist das Ergebnis nicht verlässlich. „vermutlich exakt“: der Zahlenwert passt auf eine einfache Wurzel-/π-Form.":
    "Adaptive Simpson's rule. With poles in the interval the result is not reliable. “probably exact”: the value matches a simple root/π form.",
  "vermutlich exakt": "probably exact", "Summe / Produkt über k": "Sum / product over k", "Σ Summe": "Σ sum", "Π Produkt": "Π product", "Term in k": "Term in k",
  "von k =": "from k =", "Ganzzahlige Grenzen (von ≤ bis, max. 1 000 000 Glieder).": "Integer limits (from ≤ to, max. 1,000,000 terms).", "g(x) = (optional)": "g(x) = (optional)",
  "Start": "Start", "Ende": "End", "Schrittweite": "Step", "Bereich prüfen: Start ≤ Ende, Schrittweite > 0, max. 500 Zeilen.": "Check the range: start ≤ end, step > 0, max. 500 rows.",
  "Untersuchungsbereich von": "Range from", "y-Achsenabschnitt f(0)": "y-intercept f(0)", "Keine Nullstellen im Bereich.": "No roots in the range.", "Wendepunkt": "Inflection point",
  "Funktion oder Bereich prüfen.": "Check the function or range.",
  "Numerisch im angegebenen Bereich; Ableitungen symbolisch. Verhalten im Unendlichen und Definitionslücken bitte gesondert betrachten (z. B. mit dem Funktionsplotter).":
    "Numerical within the given range; derivatives symbolic. Please examine behaviour at infinity and gaps in the domain separately (e.g. with the function plotter).",
  "Nullstelle": "Root", "Summe": "Sum", "Produkt": "Product",
  // ---------- views2.js ----------
  "Rechnung": "Calculation", "Operation": "Operation", "Eigenschaften von A (det, A⁻¹, Rang, Eigenwerte)": "Properties of A (det, A⁻¹, rank, eigenvalues)",
  "Zeilen": "Rows", "Spalten": "Columns", "Rang": "Rank", "Transponierte Aᵀ": "Transpose Aᵀ", "Determinante": "Determinant", "Inverse A⁻¹": "Inverse A⁻¹",
  "A ist singulär (det = 0) – keine Inverse.": "A is singular (det = 0) – no inverse.", "Eigenwerte": "Eigenvalues",
  "Determinante, Inverse und Eigenwerte nur für quadratische Matrizen.": "Determinant, inverse and eigenvalues only for square matrices.",
  "Einträge prüfen (Zahlen, Brüche oder Ausdrücke).": "Check the entries (numbers, fractions or expressions).",
  "Exakt mit Brüchen, Eigenwerte numerisch (math.js). Bei A · B hat B so viele Zeilen wie A Spalten.": "Exact with fractions, eigenvalues numerical (math.js). For A · B, B has as many rows as A has columns.",
  "Dimension": "Dimension", "Vektor u": "Vector u", "Vektor v (optional)": "Vector v (optional)", "Einheitsvektor u/|u|": "Unit vector u/|u|", "Skalarprodukt u · v": "Dot product u · v",
  "Winkel ∠(u, v)": "Angle ∠(u, v)", "Kreuzprodukt u × v": "Cross product u × v", "Fläche des Parallelogramms": "Area of the parallelogram",
  "Fläche des Parallelogramms |u × v|": "Area of the parallelogram |u × v|", "orthogonal?": "orthogonal?", "ja": "yes", "nein": "no", "Ja": "Yes", "Nein": "No",
  "Daten (1 Variable)": "Data (1 variable)", "Werte (Leerzeichen/Semikolon)": "Values (space/semicolon)", "Häufigkeiten (optional)": "Frequencies (optional)",
  "Anzahl n": "Count n", "Mittelwert x̄": "Mean x̄", "Summe Σx": "Sum Σx", "Std.-Abw. σ (Grundgesamtheit)": "Std. dev. σ (population)", "Std.-Abw. s (Stichprobe)": "Std. dev. s (sample)",
  "Varianz σ² / s²": "Variance σ² / s²", "Minimum": "Minimum", "Median": "Median", "Maximum": "Maximum", "Spannweite / IQR": "Range / IQR", "Modus": "Mode",
  "Werte als Zahlen eingeben; Häufigkeiten in gleicher Anzahl.": "Enter the values as numbers; the same number of frequencies.",
  "Quartile als Median der unteren bzw. oberen Datenhälfte (bei ungerader Anzahl ohne den Median). Andere Programme nutzen teils andere Quartilsdefinitionen.":
    "Quartiles as the median of the lower and upper half of the data (for an odd count without the median). Other programs sometimes use other quartile definitions.",
  "Daten (2 Variablen)": "Data (2 variables)", "Modell": "Model", "Prognose für x = (optional)": "Prediction for x = (optional)", "Bestimmtheitsmaß R²": "Coefficient of determination R²",
  "Korrelationskoeffizient r": "Correlation coefficient r", "Gleich viele x- und y-Werte eingeben (bei exp/log/Potenz nur positive Werte, wo nötig).": "Enter the same number of x and y values (for exp/log/power only positive values where needed).",
  "Kleinste Quadrate. Bei exp, log und Potenz wird nach Logarithmieren linear angepasst; r bezieht sich dann auf die transformierten Daten.":
    "Least squares. For exp, log and power the fit is linear after taking logarithms; r then refers to the transformed data.",
  "x-Werte": "x values", "y-Werte": "y values", "Potenz": "Power", "Linear": "Linear", "Quadratisch": "Quadratic", "Exponentiell": "Exponential", "Logarithmisch": "Logarithmic",
  "Normal": "Normal", "Binomial": "Binomial", "Poisson": "Poisson", "Parameter": "Parameters", "Erwartungswert μ": "Mean μ", "Standardabweichung σ": "Standard deviation σ",
  "Quantil für p =": "Quantile for p =", "k (Liste: Werte mit ; trennen, z. B. 2; 3; 5)": "k (list: separate values with ;, e.g. 2; 3; 5)",
  "Erwartungswert n·p": "Mean n·p", "Standardabweichung √(n·p·(1−p))": "Standard deviation √(n·p·(1−p))", "Erwartungswert = Varianz": "Mean = variance",
  "Parameter prüfen (0 ≤ p ≤ 1, σ > 0, λ > 0, n ganzzahlig).": "Check the parameters (0 ≤ p ≤ 1, σ > 0, λ > 0, n an integer).",
  "Grenzen der Normalverteilung leer lassen oder inf/−inf eingeben für ±∞. Φ über die Fehlerfunktion (math.js).": "Leave the limits of the normal distribution empty or enter inf/−inf for ±∞. Φ via the error function (math.js).",
  "Kombinationen nCr (ohne Reihenfolge)": "Combinations nCr (order irrelevant)", "Variationen nPr (mit Reihenfolge)": "Permutations nPr (order matters)",
  "mit Wiederholung, ohne Reihenfolge C(n+k−1, k)": "with repetition, order irrelevant C(n+k−1, k)", "mit Wiederholung, mit Reihenfolge nᵏ": "with repetition, order matters nᵏ",
  "Ganze Zahlen mit 0 ≤ k ≤ n ≤ 10 000.": "Integers with 0 ≤ k ≤ n ≤ 10,000.", "Ganze Zahlen": "Integers", "b (optional)": "b (optional)", "Primfaktoren von a": "Prime factors of a",
  "a ist Primzahl?": "Is a prime?", "ggT(a, b)": "gcd(a, b)", "kgV(a, b)": "lcm(a, b)", "Gekürzter Bruch a/b": "Reduced fraction a/b",
  "Natürliche Zahlen ≥ 1 (bis 2⁵³) eingeben.": "Enter natural numbers ≥ 1 (up to 2⁵³).", "Zahlensystem": "Number system", "Eingabe als": "Input as", "Zahl": "Number",
  "Nur gültige Ziffern des gewählten Systems (ganze Zahlen, beliebig groß).": "Only valid digits of the chosen system (integers, any size).", "Winkelmaß": "Angle unit",
  "Bogenmaß": "Radians", "Zahlen (a+bi oder r∠φ)": "Numbers (a+bi or r∠φ)", "z₂ (optional)": "z₂ (optional)", "Exponent n für z₁ⁿ": "Exponent n for z₁ⁿ",
  "Freier Ausdruck": "Free expression", "Ausdruck": "Expression",
  "Beliebige Rechnung mit i und r∠φ, z. B. (1+i)^8, sqrt(−9), e^(i·π), conj(2−i)/(1+i), abs(3+4i).": "Any calculation with i and r∠φ, e.g. (1+i)^8, sqrt(−9), e^(i·π), conj(2−i)/(1+i), abs(3+4i).",
  "z₁/z₂: Eingabe nicht lesbar – z. B. 3+4i, −2i, 5∠30 oder (1+i)/2.": "z₁/z₂: input not readable – e.g. 3+4i, −2i, 5∠30 or (1+i)/2.",
  "Freier Ausdruck =": "Free expression =", "Freier Ausdruck: nicht lesbar.": "Free expression: not readable.",
  "Ergebnisse jeweils kartesisch (a + bi) und polar (r ∠ φ). Wurzeln liefern den Hauptwert. Im Taschenrechner geht r∠φ ebenfalls; das ∠ steht unter OPTN, i unter ALPHA + ENG.":
    "Results both in Cartesian (a + bi) and polar (r ∠ φ) form. Roots give the principal value. r∠φ also works in the calculator; ∠ is under OPTN, i under ALPHA + ENG.",
  "Größe": "Quantity", "Von": "From", "Wert": "Value", "Nach": "To",
  "Umrechnungsfaktoren aus math.js. Kurzzeichen: degC/degF = °C/°F, sqft = ft², cuft = ft³, hp = mechanische PS (hp), b/B = Bit/Byte, nmi = Seemeile (1852 m), kn = Knoten.":
    "Conversion factors from math.js. Abbreviations: degC/degF = °C/°F, sqft = ft², cuft = ft³, hp = mechanical horsepower, b/B = bit/byte, nmi = nautical mile (1852 m), kn = knots.",
  "Physikalische Konstanten (aus math.js)": "Physical constants (from math.js)", "Konstanten nicht verfügbar.": "Constants not available.",
  "Werte stammen aus math.js (CODATA). Die kleinen Namen können im Taschenrechner verwendet werden, z. B. 3*speedOfLight.": "Values come from math.js (CODATA). The short names can be used in the calculator, e.g. 3*speedOfLight.",
  "kartesisch": "Cartesian", "polar": "polar", "Betrag": "Absolute value", "Argument": "Argument",
  // ---------- views3.js ----------
  "Vektoren mit drei Komponenten eingeben, z. B. 1; 2; 3 (auch Brüche wie 1/2).": "Enter vectors with three components, e.g. 1; 2; 3 (fractions such as 1/2 too).",
  "Richtungs- bzw. Spannvektoren dürfen nicht null oder parallel sein.": "Direction and span vectors must not be zero or parallel.", "Eingaben prüfen.": "Check the inputs.",
  "Gerade – Gerade": "Line – line", "Gerade – Ebene": "Line – plane", "Ebene – Ebene": "Plane – plane", "Punkt – Abstand": "Point – distance", "Ebene aufstellen": "Set up plane",
  "Koordinatenform": "Coordinate form", "Parameterform": "Parametric form", "3 Punkte": "3 points", "Stützvektor": "Position vector", "Spannvektor 1": "Span vector 1",
  "Spannvektor 2": "Span vector 2", "Punkt A": "Point A", "Punkt B": "Point B", "Punkt C": "Point C", "Aufgabe": "Task", "Gerade g: x = P + r·u": "Line g: x = P + r·u",
  "Stützvektor P": "Position vector P", "Richtungsvektor u": "Direction vector u", "Gerade h: x = Q + s·v": "Line h: x = Q + s·v", "Stützvektor Q": "Position vector Q",
  "Richtungsvektor v": "Direction vector v", "Ebene E": "Plane E", "Ebene E₁": "Plane E₁", "Ebene E₂: a·x + b·y + c·z = d": "Plane E₂: a·x + b·y + c·z = d", "Punkt": "Point",
  "Punkt X": "Point X", "Abstand zu": "Distance to", "Ebene": "Plane", "Gerade": "Line", "Lage": "Position", "Schnittpunkt S": "Intersection point S", "Schnittwinkel": "Angle of intersection",
  "Abstand": "Distance", "Lotfußpunkte": "Feet of the perpendiculars", "Durchstoßpunkt S": "Intersection point S", "Parameter r": "Parameter r", "Schnittgerade": "Line of intersection",
  "Lotfußpunkt F": "Foot of the perpendicular F", "Normalenvektor n": "Normal vector n", "Hessesche Normalenform": "Hesse normal form", "Abstand zum Ursprung": "Distance to the origin",
  "Vektoren als „x; y; z“ eingeben (auch 1/2, √2, 2pi). Winkel zwischen Geraden bzw. Ebenen im Bereich 0°–90°. Numerisch berechnet; exakte Darstellung, wenn erkennbar.":
    "Enter vectors as “x; y; z” (1/2, √2, 2pi also work). Angles between lines or planes are in the range 0°–90°. Calculated numerically; exact form when recognisable.",
  "schneiden sich": "intersect", "schneidend": "intersecting", "keine": "none", "keiner": "none", "exakt": "exact",
  "Polynom-Ungleichungen": "Polynomial inequalities", "Normal-VD": "Normal PD", "Normal-VK": "Normal CD", "parallel": "parallel", "identisch": "identical", "windschief": "skew", "liegt in der Ebene": "lies in the plane", "echt parallel": "strictly parallel",
  "Nullhypothese H₀: p = p₀": "Null hypothesis H₀: p = p₀", "Stichprobenumfang n": "Sample size n", "Signifikanzniveau α": "Significance level α", "Gegenhypothese H₁": "Alternative hypothesis H₁",
  "Optional": "Optional", "Beobachtete Trefferzahl": "Observed number of successes", "Wahre Wahrscheinlichkeit p₁ (für β)": "True probability p₁ (for β)", "∅ (links)": "∅ (left)",
  "∅ (rechts)": "∅ (right)", "Ablehnungsbereich K̄": "Rejection region K̄", "Tatsächliche Irrtumswahrscheinlichkeit": "Actual probability of error",
  "Fehler 2. Art β (bei p₁)": "Type II error β (at p₁)", "Entscheidung": "Decision", "H₀ ablehnen": "Reject H₀", "H₀ nicht ablehnen": "Do not reject H₀",
  "linksseitig": "left-tailed", "rechtsseitig": "right-tailed", "beidseitig": "two-tailed",
  "X ~ B(n; p₀). Der Ablehnungsbereich ist so gewählt, dass P(X ∈ K̄) ≤ α (beidseitig je α/2). β = Wahrscheinlichkeit, H₀ beizubehalten, obwohl p = p₁ gilt.":
    "X ~ B(n; p₀). The rejection region is chosen so that P(X ∈ K̄) ≤ α (two-tailed: α/2 each). β = probability of keeping H₀ although p = p₁.",
  "Zweistufiger Zufallsversuch": "Two-stage random experiment", "Beispiel: A = krank, B = Test positiv. Eingabe auch als Bruch (1/6) oder Prozent als Dezimalzahl.":
    "Example: A = ill, B = test positive. Input also as a fraction (1/6) or a percentage as a decimal.", "P(B) (totale Wahrscheinlichkeit)": "P(B) (total probability)",
  "P(A | B) (Bayes)": "P(A | B) (Bayes)", "A und B unabhängig?": "A and B independent?", "Vierfeldertafel": "Contingency table", "Gesamt": "Total",
};

// Texte mit eingesetzten Werten
const R = [
  [/^(RootX – )?(Built by R\. U\. Sirius\? · )(.*)$/s, (_, a, b, l) => `${a ?? ""}${b}${tr(l)}`],
  [/^(.+?) :$/, (_, l) => `${tr(l)} :`],
  [/^([^:]+): (.+ → .+)$/, (_, c, r) => `${tr(c)}: ${r}`],
  [/^Projekte & gespeicherte Berechnungen \((\d+)\)$/, "Projects & saved calculations ($1)"],
  [/^(\d+) Treffer$/, (_, n) => `${n} result${n === "1" ? "" : "s"}`],
  [/^Diese Sicherung stammt aus dem (.*) und kann hier nicht eingespielt werden\.$/, "This backup comes from $1 and cannot be restored here."],
  [/^Sicherung vom (.*) einspielen\?\n\nProjekte, Favoriten und Einstellungen dieser App werden durch den Stand der Sicherung ersetzt\.?$/s, "Restore the backup from $1?\n\nThis app's projects, favourites and settings will be replaced by the backup."],
  [/^Sicherung vom (.*) einspielen\?/s, "Restore the backup from $1?"],
  [/^(\d+) Einträge wiederhergestellt\.$/, "$1 entries restored."],
  [/^Fix (\d+) Nachkommastellen$/, "Fix $1 decimal places"], [/^Sci (\d+) signifikante Stellen$/, "Sci $1 significant digits"],
  [/^(\d+) Unbekannte$/, "$1 unknowns"], [/^Grad (\d+)$/, "Degree $1"], [/^Gleichungssystem (\d+) Unbekannte$/, "Linear system $1 unknowns"],
  [/^Polynom Grad (\d+)$/, "Polynomial degree $1"], [/^Ungleichung Grad (\d+)$/, "Inequality degree $1"],
  [/^Mat(\w) bearbeiten \((.*)\)$/, "Edit Mat$1 ($2)"], [/^Mat(\w): Zeilen\?$/, "Mat$1: rows?"], [/^Mat(\w): Spalten\?$/, "Mat$1: columns?"],
  [/^(\d+) Zeilen?$/, (_, n) => `${n} row${n === "1" ? "" : "s"}`], [/^(\d+) Spalten?$/, (_, n) => `${n} column${n === "1" ? "" : "s"}`],
  [/^Vct(\w): Dimension\?$/, "Vct$1: dimension?"], [/^(\d+) Komponenten$/, "$1 components"], [/^Winkel \((.*)\)$/, "Angle ($1)"],
  [/^(.*): Liste k$/, (_, t) => `${tr(t)}: list k`], [/^(.*): Liste$/, (_, t) => `${tr(t)}: list`],
  [/^(.*) \(n = (.*), p = (.*)\)$/, (_, t, n, p) => `${tr(t)} (n = ${n}, p = ${p})`],
  [/^f(\d+): Ausdruck nicht lesbar \((.*)\)$/, "f$1: expression not readable ($2)"], [/^Nullstelle (.+)$/, "Root $1"],
  [/^(Hochpunkt|Tiefpunkt|Sattelpunkt) (.+)$/, (_, k, n) => `${tr(k)} ${n}`], [/^Schnittpunkt (.+) ∩ (.+)$/, "Intersection $1 ∩ $2"],
  [/^∫ f1 dx von (.+) bis (.+)$/, "∫ f1 dx from $1 to $2"], [/^(.+) in Safari öffnen\.$/, "Open $1 in Safari."], [/^(.+) in Chrome öffnen\.$/, "Open $1 in Chrome."],
  [/^Gespeichert in „(.*)“\.$/, "Saved in “$1”."], [/^„(.*)“ löschen\?$/, "Delete “$1”?"],
  [/^Projektbericht · (\d+) Berechnung\(en\) · erstellt (.*)$/, "Project report · $1 calculation(s) · created $2"],
  [/^RootX · (\d+) Berechnung\(en\) · erstellt (.*)$/, "RootX · $1 calculation(s) · created $2"], [/^Projektbericht: (.*)$/, "Project report: $1"],
  [/^Unbekannter Name: (.*)$/, "Unknown name: $1"], [/^gemischt: (.*)$/, "mixed: $1"], [/^Koeffizient von (.*)$/, "Coefficient of $1"], [/^Gleichung (\d+)$/, "Equation $1"],
  [/^Unendlich viele Lösungen \(Rang (\d+) < (\d+)\)\.$/, "Infinitely many solutions (rank $1 < $2)."], [/^Wert bei x₀ = (.*)$/, "Value at x₀ = $1"],
  [/^Nullstelle N(\d+)$/, "Root N$1"], [/^(.*) · Steigung (.*)$/, "$1 · slope $2"],
  [/^Matrix A \((.*)\)$/, "Matrix A ($1)"], [/^Matrix B \((.*)\)$/, "Matrix B ($1)"], [/^Teiler von a \((\d+)\)$/, "Divisors of a ($1)"],
  [/^Dichte φ\((.*)\)$/, "Density φ($1)"], [/^Quantil x mit P\(X ≤ x\) = (.*)$/, "Quantile x with P(X ≤ x) = $1"],
  [/^(.*): nicht umrechenbar$/, "$1: cannot be converted"], [/^im Rechner: (.*)$/, "in the calculator: $1"],
  [/^Fehler: (.*)$/, (_, m) => `Error: ${tr(m)}`],
];

const cache = new Map();
export function tr(s) {
  if (!isEn || typeof s !== "string" || !/[A-Za-zÄÖÜäöüß]/.test(s)) return s;
  if (cache.has(s)) return cache.get(s);
  const m = s.match(/^(\s*)([\s\S]*?)(\s*(?:✓)?\s*)$/);
  const core = m[2]; let out = D[core];
  if (out === undefined) for (const [re, rep] of R) if (re.test(core)) { out = core.replace(re, rep); break; }
  const res = out === undefined ? s : m[1] + out + m[3];
  if (cache.size < 5000) cache.set(s, res);
  return res;
}

// Ganze Oberfläche übersetzen (nur bei Englisch aktiv)
const ATTRS = ["placeholder", "title", "aria-label"];
function walk(root) {
  if (root.nodeType === 3) { const t = tr(root.data); if (t !== root.data) root.data = t; return; }
  if (root.nodeType !== 1) return;
  if (root.tagName === "SCRIPT" || root.tagName === "STYLE") return;
  for (const a of ATTRS) { const v = root.getAttribute?.(a); if (v) { const t = tr(v); if (t !== v) root.setAttribute(a, t); } }
  for (const c of root.childNodes) walk(c);
}
export function startTranslation() {
  if (!isEn || typeof document === "undefined") return;
  document.documentElement.lang = "en";
  walk(document.body);
  new MutationObserver((muts) => {
    for (const m of muts) {
      if (m.type === "characterData") walk(m.target);
      else if (m.type === "attributes") { const v = m.target.getAttribute(m.attributeName), t = v && tr(v); if (v && t !== v) m.target.setAttribute(m.attributeName, t); }
      else for (const n of m.addedNodes) walk(n);
    }
  }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  const wrap = (fn) => (msg, ...rest) => fn.call(window, tr(String(msg ?? "")), ...rest);
  window.alert = wrap(window.alert); window.confirm = wrap(window.confirm); window.prompt = wrap(window.prompt);
}
