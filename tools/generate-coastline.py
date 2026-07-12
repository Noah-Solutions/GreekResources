"""Regenerate js/med-land.js (the map's coastline) from Natural Earth 50m data.

Usage:
  pip install shapely
  Download ne_50m_land.geojson from
  https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_50m_land.geojson
  into this tools/ folder, then run:  python generate-coastline.py

Adjust LONMIN/LATMIN/LONMAX/LATMAX to change the map's extent — map.html reads
its projection constants from the generated file, so everything stays in sync.
"""
import json, math, os
from shapely.geometry import shape, box
from shapely.ops import unary_union

SP = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(SP, "..", "js", "med-land.js")

LONMIN, LATMIN, LONMAX, LATMAX = -11.0, 29.0, 42.5, 47.8
W = 1000.0
SX = W / (LONMAX - LONMIN)
SY = SX / math.cos(math.radians(38.4))
H = (LATMAX - LATMIN) * SY

def project(lon, lat):
    return ((lon - LONMIN) * SX, (LATMAX - lat) * SY)

with open(os.path.join(SP, "ne_50m_land.geojson"), encoding="utf-8") as f:
    gj = json.load(f)

window = box(LONMIN, LATMIN, LONMAX, LATMAX)
pieces = []
for feat in gj["features"]:
    g = shape(feat["geometry"])
    if not g.intersects(window):
        continue
    clipped = g.intersection(window)
    if not clipped.is_empty:
        pieces.append(clipped)

land = unary_union(pieces).simplify(0.012, preserve_topology=True)

def rings(geom):
    polys = list(geom.geoms) if geom.geom_type == "MultiPolygon" else [geom]
    for p in polys:
        if p.area < 0.0035:      # drop specks < ~30 km^2
            continue
        yield p.exterior.coords
        for hole in p.interiors:
            yield hole.coords

parts, count, aegean = [], 0, 0
for ring in rings(land):
    seg = []
    pts = list(ring)
    for i, (lon, lat) in enumerate(pts[:-1]):   # last == first
        x, y = project(lon, lat)
        seg.append(("M" if i == 0 else "L") + f"{x:.1f},{y:.1f}")
    seg.append("Z")
    parts.append("".join(seg))
    count += 1
    cx = sum(p[0] for p in pts) / len(pts)
    cy = sum(p[1] for p in pts) / len(pts)
    if 23.5 <= cx <= 26.5 and 36.0 <= cy <= 38.5:
        aegean += 1

d = " ".join(parts)
js = (
    "// Auto-generated from Natural Earth 50m land data (public domain).\n"
    f"const MED = {{ W: 1000, H: {H:.0f}, LONMIN: {LONMIN}, LATMAX: {LATMAX}, SX: {SX:.5f}, SY: {SY:.5f},\n"
    f"LAND: \"{d}\" }};\n"
)
with open(OUT, "w", encoding="utf-8") as f:
    f.write(js)
print(f"rings: {count} | aegean rings: {aegean} | js size: {len(js)//1024} KB")
