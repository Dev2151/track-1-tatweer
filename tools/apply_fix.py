import re

def edit(path, fn):
    s = open(path).read()
    new = fn(s)
    if new != s:
        open(path, 'w').write(new)
        print('changed', path)

# The reserve parts add up to 435 kg, not 457.
for path in ('ShaBot.md', 'parts.md', 'parts/01.html', 'parts/02.html', 'parts/10.html'):
    edit(path, lambda s: s.replace('457 kg', '435 kg'))

edit('ShaBot.md', lambda s: s.replace('| **31,550** | **457** |', '| **31,550** | **435** |'))
edit('parts.md', lambda s: s.replace('| 457 |', '| 435 |').replace('**457.0**', '**435.0**'))

# The reserve runs on 44 AED a night, as the design document says.
edit('README.md', lambda s: s.replace('| 37 AED | 48 AED |', '| 37 AED | 44 AED |'))

# A table cell with no closing tag shifts every later cell of the row.
edit('parts/02.html', lambda s: re.sub(r'(<td>[^<]*)<td>(\d+ kg</td>)', r'\1</td><td>\2', s))
edit('parts/02.html', lambda s: s.replace('<td>Partnership<td>', '<td>Partnership</td><td>'))

# No icon, so the browser asked for a favicon that does not exist.
edit('parts/01.html', lambda s: s.replace('<meta name="description"', '<link rel="icon" href="data:,">\n<meta name="description"', 1))

# The built-in PSA plant kept the last unit's weight and night numbers.
edit('viewer/app.js', lambda s: s.replace(
    "psa: () => ({ ...createPSAPlant(), label: 'PSA oxygen plant (code)' }),",
    "psa: () => ({ ...createPSAPlant(), label: 'PSA oxygen plant (code)', unit: 'plant' }),"))
edit('viewer/app.js', lambda s: s.replace(
    "    const { object, animations, label } = make();\n    adopt(object, animations, label);",
    "    const { object, animations, label, unit } = make();\n"
    "    // The built model is in metres too, so it gets a real size and a real label.\n"
    "    const real = new THREE.Box3().setFromObject(object).getSize(new THREE.Vector3());\n"
    "    adopt(object, animations, label);\n"
    "    // The night run must use this model's own numbers, not the last unit's.\n"
    "    unitState.kind = unit || 'plant';\n"
    "    unitState.jets = [];\n"
    "    unitState.intakes = [];\n"
    "    unitState.realSize = real;\n"
    "    state.realSize = real;\n"
    "    setName(`${label} · ${real.x.toFixed(1)} × ${real.y.toFixed(1)} × ${real.z.toFixed(1)} m`);\n"
    "    updateStatsText();"))
edit('viewer/app.js', lambda s: s.replace(
    "  state.realSize = null;\n  disposeModel();",
    "  state.realSize = null;\n"
    "  // Clear the last model's weight, so no number survives into a model without one.\n"
    "  showWeight({});\n"
    "  disposeModel();"))
