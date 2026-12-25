#!/usr/bin/env python3
"""Build src/data/globe.json for the rotating globe on the home page.

Input: Natural Earth 1:110m land polygons as GeoJSON (public domain),
https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_110m_land.geojson

Usage: python3 scripts/build-globe-data.py ne_110m_land.geojson src/data/globe.json
"""
import json
import math
import sys

STEP_DEG = 2.6  # spacing of the dot lattice

# Illustrative node positions (latitude, longitude). The first one is "your server".
NODES = [
    (52, 5), (60, 25), (41, 29), (25, 55), (6, 3), (-26, 28), (38, -9), (55, 37),
    (20, 78), (64, -22), (-8, -35), (30, 31), (40, -100), (45, -75), (19, -99),
    (-23, -46), (-34, -58), (35, 139), (1, 104), (31, 121), (-34, 151), (52, -114), (56, 93),
]


def load_polygons(path):
    polygons = []
    for feature in json.load(open(path))["features"]:
        geometry = feature["geometry"]
        parts = [geometry["coordinates"]] if geometry["type"] == "Polygon" else geometry["coordinates"]
        for polygon in parts:
            ring = polygon[0]
            xs = [p[0] for p in ring]
            ys = [p[1] for p in ring]
            polygons.append((min(xs), max(xs), min(ys), max(ys), ring))
    return polygons


def is_land(polygons, lon, lat):
    for x0, x1, y0, y1, ring in polygons:
        if lon < x0 or lon > x1 or lat < y0 or lat > y1:
            continue
        inside = False
        k = len(ring) - 1
        for i in range(len(ring)):
            xi, yi = ring[i][0], ring[i][1]
            xk, yk = ring[k][0], ring[k][1]
            if (yi > lat) != (yk > lat) and lon < (xk - xi) * (lat - yi) / (yk - yi) + xi:
                inside = not inside
            k = i
        if inside:
            return True
    return False


def land_points(polygons):
    """Flat list [lat*10, lon*10, ...] of lattice points that fall on land."""
    points = []
    lat = -88.0
    while lat < 88:
        count = max(1, round(360 / STEP_DEG * math.cos(math.radians(lat))))
        for i in range(count):
            lon = -180 + 360.0 * i / count
            if is_land(polygons, lon, lat):
                points += [round(lat * 10), round(lon * 10)]
        lat += STEP_DEG
    return points


def edges():
    """Connect every node to its three nearest neighbours."""
    def vector(p):
        la, lo = math.radians(p[0]), math.radians(p[1])
        return (math.cos(la) * math.sin(lo), math.sin(la), math.cos(la) * math.cos(lo))

    vectors = [vector(p) for p in NODES]
    result = set()
    for a in range(len(vectors)):
        nearest = sorted(
            (-sum(x * y for x, y in zip(vectors[a], vectors[b])), b)
            for b in range(len(vectors)) if b != a
        )
        for _, b in nearest[:3]:
            result.add((min(a, b), max(a, b)))
    return sorted(result)


def main():
    source, target = sys.argv[1], sys.argv[2]
    data = {"land": land_points(load_polygons(source)), "nodes": NODES, "edges": edges()}
    with open(target, "w") as handle:
        json.dump(data, handle, separators=(",", ":"))
    print("wrote %s: %d land points" % (target, len(data["land"]) // 2))


if __name__ == "__main__":
    main()
