import bpy
import bmesh
import math
import os
from mathutils import Vector, Matrix

OUT_DIR = r"C:\Users\Dede\Desktop\Gemini Things\AGI Race\public\models\props"
os.makedirs(OUT_DIR, exist_ok=True)


def clear_scene():
    for obj in list(bpy.data.objects):
        bpy.data.objects.remove(obj, do_unlink=True)
    for col in list(bpy.data.collections):
        bpy.data.collections.remove(col)
    for mesh in list(bpy.data.meshes):
        bpy.data.meshes.remove(mesh)
    for mat in list(bpy.data.materials):
        bpy.data.materials.remove(mat)


def srgb(color):
    return tuple(c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in color)


def make_mat(name, color, roughness=0.30, metallic=0.0, emission=None, emission_strength=0.0, coat=0.0, alpha=1.0):
    if name in bpy.data.materials:
        return bpy.data.materials[name]
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    lin = srgb(color)
    bsdf = next(n for n in mat.node_tree.nodes if n.type == "BSDF_PRINCIPLED")
    bsdf.inputs["Base Color"].default_value = (*lin, 1.0)
    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["Metallic"].default_value = metallic
    if "Coat Weight" in bsdf.inputs and coat > 0:
        bsdf.inputs["Coat Weight"].default_value = coat
    if "Alpha" in bsdf.inputs and alpha < 1.0:
        bsdf.inputs["Alpha"].default_value = alpha
    if emission is not None and emission_strength > 0:
        elin = srgb(emission)
        if "Emission Color" in bsdf.inputs:
            bsdf.inputs["Emission Color"].default_value = (*elin, 1.0)
        if "Emission Strength" in bsdf.inputs:
            bsdf.inputs["Emission Strength"].default_value = emission_strength
    return mat


def set_smooth(obj, smooth=True):
    if obj.type == "MESH" and obj.data and len(obj.data.polygons) > 0:
        obj.data.polygons.foreach_set("use_smooth", [smooth] * len(obj.data.polygons))
        obj.data.update()


def create_obj(name, bm, mat, parent, loc=(0, 0, 0), rot=(0, 0, 0), smooth=True):
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    obj.location = loc
    obj.rotation_euler = rot
    if mat:
        obj.data.materials.append(mat)
    bpy.context.scene.collection.objects.link(obj)
    if parent:
        obj.parent = parent
    set_smooth(obj, smooth)
    return obj


def box(name, size, loc, rot=(0, 0, 0), mat=None, parent=None, bevel=0.06, smooth=True):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    bmesh.ops.scale(bm, vec=size, verts=bm.verts)
    obj = create_obj(name, bm, mat, parent, loc, rot, smooth=smooth)
    min_dim = min(abs(size[0]), abs(size[1]), abs(size[2]))
    safe_bevel = min(bevel, min_dim * 0.32)
    if safe_bevel > 0.002:
        m = obj.modifiers.new("Bevel", "BEVEL")
        m.width = safe_bevel
        m.segments = 2
    return obj


def sphere(name, r, scale, loc, rot=(0, 0, 0), mat=None, parent=None, segs=18, rings=12, smooth=True):
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=segs, v_segments=rings, radius=r)
    bmesh.ops.scale(bm, vec=scale, verts=bm.verts)
    return create_obj(name, bm, mat, parent, loc, rot, smooth=smooth)


def cyl(name, r1, r2, depth, loc, rot=(0, 0, 0), mat=None, parent=None, segs=18, smooth=True):
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=segs, radius1=r1, radius2=r2, depth=depth)
    return create_obj(name, bm, mat, parent, loc, rot, smooth=smooth)


def torus(name, major_r, minor_r, loc, rot=(0, 0, 0), mat=None, parent=None, maj=32, mn=12, smooth=True):
    bm = bmesh.new()
    grid = []
    for i in range(maj):
        t = 2.0 * math.pi * i / maj
        ct, st = math.cos(t), math.sin(t)
        ring = []
        for j in range(mn):
            p = 2.0 * math.pi * j / mn
            r = major_r + minor_r * math.cos(p)
            ring.append(bm.verts.new((r * ct, r * st, minor_r * math.sin(p))))
        grid.append(ring)
    for i in range(maj):
        ni = (i + 1) % maj
        for j in range(mn):
            nj = (j + 1) % mn
            bm.faces.new((grid[i][j], grid[ni][j], grid[ni][nj], grid[i][nj]))
    return create_obj(name, bm, mat, parent, loc, rot, smooth=smooth)


def tube_between(name, p0, p1, r, mat, parent, segs=10):
    v0 = Vector(p0)
    v1 = Vector(p1)
    diff = v1 - v0
    length = diff.length
    if length < 1e-4:
        return None
    mid = (v0 + v1) * 0.5
    quat = Vector((0, 0, 1)).rotation_difference(diff.normalized())
    return cyl(name, r, r, length, tuple(mid), tuple(quat.to_euler()), mat=mat, parent=parent, segs=segs)


def make_octahedron(name, radius_xy, half_z, loc, rot=(0, 0, 0), mat=None, parent=None):
    """Crisp faceted 8-face octahedron diamond crystal (flat-shaded for vibrant sparkle)."""
    bm = bmesh.new()
    top = bm.verts.new((0.0, 0.0, half_z))
    bot = bm.verts.new((0.0, 0.0, -half_z))
    ring = [
        bm.verts.new((radius_xy, 0.0, 0.0)),
        bm.verts.new((0.0, radius_xy, 0.0)),
        bm.verts.new((-radius_xy, 0.0, 0.0)),
        bm.verts.new((0.0, -radius_xy, 0.0)),
    ]
    for i in range(4):
        ni = (i + 1) % 4
        bm.faces.new((ring[i], ring[ni], top))
        bm.faces.new((ring[ni], ring[i], bot))
    return create_obj(name, bm, mat, parent, loc, rot, smooth=False)


def make_star_crystal(name, r_outer, r_inner, half_z, points, loc, rot=(0, 0, 0), mat=None, parent=None):
    """Faceted multi-pointed AGI neural star bipyramid crystal."""
    bm = bmesh.new()
    top = bm.verts.new((0.0, 0.0, half_z))
    bot = bm.verts.new((0.0, 0.0, -half_z))
    n = points * 2
    ring = []
    for i in range(n):
        a = 2.0 * math.pi * i / n
        r = r_outer if i % 2 == 0 else r_inner
        ring.append(bm.verts.new((r * math.cos(a), r * math.sin(a), 0.0)))
    for i in range(n):
        ni = (i + 1) % n
        bm.faces.new((ring[i], ring[ni], top))
        bm.faces.new((ring[ni], ring[i], bot))
    return create_obj(name, bm, mat, parent, loc, rot, smooth=False)


def make_elliptical_arch(name, rx, rz, half_depth, thickness, start_deg, end_deg, steps, mat, parent, y_offset=0.0, z_center=0.0, chamfer=0.22):
    """Continuous sleek chamfered aerodynamic elliptical arch spanning across X (road along Y, up along Z)."""
    bm = bmesh.new()
    ht = thickness * 0.5
    hd = half_depth
    c = min(chamfer, ht * 0.45, hd * 0.45)

    # 8-point chamfered octagonal cross-section in (radial_n, y_local)
    profile = [
        (-ht + c, -hd),
        (ht - c, -hd),
        (ht, -hd + c),
        (ht, hd - c),
        (ht - c, hd),
        (-ht + c, hd),
        (-ht, hd - c),
        (-ht, -hd + c),
    ]

    rings = []
    for i in range(steps + 1):
        a = math.radians(start_deg + (end_deg - start_deg) * (i / steps))
        ca, sa = math.cos(a), math.sin(a)
        px = rx * ca
        pz = z_center + rz * sa
        # Outward normal to ellipse (rx cos a, rz sin a) is proportional to (rz cos a, rx sin a)
        nx, nz = rz * ca, rx * sa
        nlen = math.hypot(nx, nz)
        nx, nz = nx / nlen, nz / nlen
        ring = []
        for rn, yl in profile:
            ring.append(bm.verts.new((px + nx * rn, y_offset + yl, pz + nz * rn)))
        rings.append(ring)

    m = len(profile)
    for i in range(steps):
        r0 = rings[i]
        r1 = rings[i + 1]
        for j in range(m):
            nj = (j + 1) % m
            bm.faces.new((r0[j], r1[j], r1[nj], r0[nj]))

    bm.faces.new(tuple(rings[0]))
    bm.faces.new(tuple(reversed(rings[-1])))
    return create_obj(name, bm, mat, parent, (0, 0, 0), (0, 0, 0), smooth=True)


def make_chevron_3d(name, width, height, stroke, depth, loc, rot=(0, 0, 0), mat=None, parent=None, direction="right"):
    """Crisp solid 3D arrow chevron extruded along Y (visible from both front -Y and back +Y)."""
    # Define 6-vertex chevron in X-Z plane pointing +X by default
    hw = width * 0.5
    hh = height * 0.5
    pts_2d = [
        (-hw, hh),
        (-hw + stroke, hh),
        (hw, 0.0),
        (-hw + stroke, -hh),
        (-hw, -hh),
        (hw - stroke, 0.0),
    ]
    if direction == "left":
        pts_2d = [(-x, z) for (x, z) in pts_2d]
    elif direction == "down":
        pts_2d = [(z, -x) for (x, z) in pts_2d]
    elif direction == "up":
        pts_2d = [(-z, x) for (x, z) in pts_2d]

    bm = bmesh.new()
    hd = depth * 0.5
    front = [bm.verts.new((x, -hd, z)) for (x, z) in pts_2d]
    back = [bm.verts.new((x, hd, z)) for (x, z) in pts_2d]
    n = len(pts_2d)
    # Build two quad halves for clean convex faces (no concave n-gon shading artifacts!)
    # Upper arm: 0,1,2,5; Lower arm: 5,2,3,4
    for quad_idx in [(0, 1, 2, 5), (5, 2, 3, 4)]:
        bm.faces.new(tuple(front[k] for k in quad_idx))
        bm.faces.new(tuple(back[k] for k in reversed(quad_idx)))
    for i in range(n):
        ni = (i + 1) % n
        bm.faces.new((front[i], front[ni], back[ni], back[i]))
    return create_obj(name, bm, mat, parent, loc, rot, smooth=False)


def make_swept_arc_xz(name, cx, cz, r_in, r_out, half_depth, start_deg, end_deg, steps, y_center, mat, parent):
    """Extruded curved ribbon arc in the X-Z plane (used for crisp 3D 'P' bowl)."""
    bm = bmesh.new()
    rings = []
    for i in range(steps + 1):
        a = math.radians(start_deg + (end_deg - start_deg) * (i / steps))
        ca, sa = math.cos(a), math.sin(a)
        v0 = bm.verts.new((cx + r_in * ca, y_center - half_depth, cz + r_in * sa))
        v1 = bm.verts.new((cx + r_out * ca, y_center - half_depth, cz + r_out * sa))
        v2 = bm.verts.new((cx + r_out * ca, y_center + half_depth, cz + r_out * sa))
        v3 = bm.verts.new((cx + r_in * ca, y_center + half_depth, cz + r_in * sa))
        rings.append((v0, v1, v2, v3))
    for i in range(steps):
        a0, a1, a2, a3 = rings[i]
        b0, b1, b2, b3 = rings[i + 1]
        bm.faces.new((a0, b0, b1, a1))
        bm.faces.new((a1, b1, b2, a2))
        bm.faces.new((a2, b2, b3, a3))
        bm.faces.new((a3, b3, b0, a0))
    bm.faces.new((rings[0][0], rings[0][1], rings[0][2], rings[0][3]))
    bm.faces.new((rings[-1][3], rings[-1][2], rings[-1][1], rings[-1][0]))
    return create_obj(name, bm, mat, parent, (0, 0, 0), (0, 0, 0), smooth=True)


def select_tree(obj):
    obj.select_set(True)
    for c in obj.children:
        select_tree(c)


def print_bounds(root, label):
    bpy.context.view_layer.update()
    mins = [1e9, 1e9, 1e9]
    maxs = [-1e9, -1e9, -1e9]

    def walk(o):
        if o.type == "MESH" and o.data:
            depsgraph = bpy.context.evaluated_depsgraph_get()
            eo = o.evaluated_get(depsgraph)
            mw = eo.matrix_world
            for corner in eo.bound_box:
                wc = mw @ Vector(corner)
                for k in range(3):
                    mins[k] = min(mins[k], wc[k])
                    maxs[k] = max(maxs[k], wc[k])
        for c in o.children:
            walk(c)

    walk(root)
    sx, sy, sz = maxs[0] - mins[0], maxs[1] - mins[1], maxs[2] - mins[2]
    print(f"   [{label}] X:({mins[0]:.2f}..{maxs[0]:.2f}, w={sx:.2f}m) Y:({mins[1]:.2f}..{maxs[1]:.2f}, d={sy:.2f}m) Z:({mins[2]:.2f}..{maxs[2]:.2f}, h={sz:.2f}m)")


def export_glb(root, filename):
    print_bounds(root, filename)
    bpy.ops.object.select_all(action="DESELECT")
    select_tree(root)
    bpy.context.view_layer.objects.active = root
    path = os.path.join(OUT_DIR, filename)
    bpy.ops.export_scene.gltf(
        filepath=path,
        export_format="GLB",
        use_selection=True,
        export_apply=True,
        export_yup=True,
        export_materials="EXPORT",
    )
    print(f" -> Exported {filename} ({os.path.getsize(path) / 1024:.1f} KB)")


# ==============================================================================
# 1. AGI CORE MONUMENT (Praca da Singularidade centerpiece, ~16m base, ~28m tall)
# ==============================================================================
def build_agi_core_monument():
    clear_scene()
    root = bpy.data.objects.new("AGICoreMonument_Root", None)
    bpy.context.scene.collection.objects.link(root)

    marble = make_mat("CoreMarble", (0.95, 0.97, 1.0), roughness=0.22, metallic=0.08, coat=0.6)
    navy = make_mat("CoreNavy", (0.14, 0.22, 0.46), roughness=0.28, metallic=0.45, emission=(0.05, 0.10, 0.26), emission_strength=0.45, coat=0.55)
    royal = make_mat("CoreRoyal", (0.12, 0.42, 0.96), roughness=0.24, metallic=0.30, emission=(0.04, 0.16, 0.42), emission_strength=0.45, coat=0.65)
    gold_metal = make_mat("CoreGoldMetal", (1.0, 0.74, 0.08), roughness=0.20, metallic=0.78, emission=(0.95, 0.62, 0.04), emission_strength=0.65, coat=0.65)
    radiant_gold = make_mat("CoreRadiantGold", (1.0, 0.76, 0.08), roughness=0.14, metallic=0.50, emission=(1.0, 0.66, 0.04), emission_strength=2.2, coat=0.85)
    holo_cyan = make_mat("CoreHoloCyan", (0.08, 0.96, 1.0), roughness=0.12, metallic=0.15, emission=(0.10, 0.98, 1.0), emission_strength=3.6, coat=0.7)
    pure_white = make_mat("CoreWhiteGlow", (0.98, 0.99, 1.0), roughness=0.10, emission=(0.96, 0.98, 1.0), emission_strength=3.4)

    # Layered marble-white + deep-navy stepped pedestal (bottom strictly at Z=0.0, width 16m!)
    cyl("Pedestal_Step1_Marble", 8.0, 7.6, 1.4, (0, 0, 0.7), mat=marble, parent=root, segs=24)
    torus("Pedestal_Glow1", 7.68, 0.18, (0, 0, 1.42), mat=holo_cyan, parent=root, maj=36, mn=10)

    cyl("Pedestal_Step2_Navy", 6.8, 6.2, 1.8, (0, 0, 2.3), mat=navy, parent=root, segs=24)
    torus("Pedestal_GoldTrim1", 6.26, 0.20, (0, 0, 3.22), mat=gold_metal, parent=root, maj=36, mn=10)

    cyl("Pedestal_Step3_Marble", 5.4, 4.7, 2.0, (0, 0, 4.2), mat=marble, parent=root, segs=16)
    torus("Pedestal_Glow2", 4.76, 0.16, (0, 0, 5.22), mat=holo_cyan, parent=root, maj=32, mn=10)

    cyl("Pedestal_Step4_Navy", 4.0, 3.3, 1.6, (0, 0, 6.0), mat=navy, parent=root, segs=16)
    torus("Pedestal_EmitterRim", 3.35, 0.24, (0, 0, 6.85), mat=gold_metal, parent=root, maj=32, mn=10)
    cyl("Pedestal_EmitterLens", 2.95, 2.55, 0.45, (0, 0, 6.95), mat=holo_cyan, parent=root, segs=24)

    # 8 decorative radial buttress fins bridging Step 1 to Step 3
    for k in range(8):
        a = k * (math.pi * 0.25)
        bx, by = math.cos(a) * 5.8, math.sin(a) * 5.8
        box(f"Pedestal_Rib_{k}", (2.4, 0.55, 2.6), (bx, by, 2.4), (0, math.radians(-26), a), mat=royal if k % 2 == 0 else gold_metal, parent=root, bevel=0.08)

    # 4 sleek vertical accent pylons at 45, 135, 225, 315 deg (r=7.0m so Core_Ring_0 clears them at ANY angle!)
    for k in range(4):
        a = k * (math.pi * 0.5) + math.pi * 0.25
        ca, sa = math.cos(a), math.sin(a)
        pylon_grp = bpy.data.objects.new(f"Core_Pylon_{k}", None)
        pylon_grp.location = (ca * 7.1, sa * 7.1, 0.0)
        pylon_grp.rotation_euler = (0.0, 0.0, a)
        bpy.context.scene.collection.objects.link(pylon_grp)
        pylon_grp.parent = root

        # Grounded pylon anchor foot (Z = 0.0..3.6)
        box(f"PylonFoot_{k}", (1.8, 1.9, 3.6), (0.1, 0.0, 1.8), mat=navy, parent=pylon_grp, bevel=0.14)
        box(f"PylonCollar_{k}", (2.0, 2.1, 0.55), (0.1, 0.0, 3.65), mat=gold_metal, parent=pylon_grp, bevel=0.08)

        # Sleek vertical marble-white wing shaft (Z = 3.6..22.8, clear inner edge at local X = -0.65 -> world r = 6.45m!)
        box(f"PylonShaft_{k}", (1.25, 1.35, 19.2), (0.05, 0.0, 13.2), mat=marble, parent=pylon_grp, bevel=0.16)
        # Outer deep-navy structural spine
        box(f"PylonSpine_{k}", (0.70, 0.85, 17.8), (0.62, 0.0, 13.0), mat=navy, parent=pylon_grp, bevel=0.10)
        # Inner-facing glowing cyan energy conduit strip
        box(f"PylonNeon_{k}", (0.28, 0.42, 17.4), (-0.56, 0.0, 13.2), mat=holo_cyan, parent=pylon_grp, bevel=0.05)

        # 3 golden collar bands along shaft
        for bi, bz in enumerate((8.2, 13.5, 18.8)):
            box(f"PylonBand_{k}_{bi}", (1.52, 1.56, 0.55), (0.08, 0.0, bz), mat=gold_metal, parent=pylon_grp, bevel=0.08)

        # Tapered spire finial + glowing crown beacon (up to Z = 25.4m)
        cyl(f"PylonTip_{k}", 0.58, 0.14, 2.6, (0.0, 0.0, 24.0), mat=gold_metal, parent=pylon_grp, segs=12)
        sphere(f"PylonOrb_{k}", 0.46, (1.0, 1.0, 1.25), (0.0, 0.0, 25.45), mat=holo_cyan, parent=pylon_grp, segs=14, rings=10)

    # 3 nested tilted glowing cyan/gold holographic torus rings (EXACT names Core_Ring_0, Core_Ring_1, Core_Ring_2!)
    core_z = 16.2
    ring0 = torus("Core_Ring_0", 5.25, 0.30, (0, 0, core_z), (math.radians(28), math.radians(18), 0), mat=holo_cyan, parent=root, maj=40, mn=12)
    for n in range(4):
        na = n * math.pi * 0.5
        sphere(f"CoreRing0_Node_{n}", 0.52, (1.0, 1.0, 1.0), (math.cos(na) * 5.25, math.sin(na) * 5.25, 0.0), mat=radiant_gold, parent=ring0, segs=12, rings=8)

    ring1 = torus("Core_Ring_1", 4.15, 0.26, (0, 0, core_z), (math.radians(-36), math.radians(42), math.radians(15)), mat=radiant_gold, parent=root, maj=36, mn=12)
    for n in range(4):
        na = n * math.pi * 0.5 + math.pi * 0.25
        sphere(f"CoreRing1_Node_{n}", 0.44, (1.0, 1.0, 1.0), (math.cos(na) * 4.15, math.sin(na) * 4.15, 0.0), mat=holo_cyan, parent=ring1, segs=12, rings=8)

    torus("Core_Ring_2", 3.10, 0.22, (0, 0, core_z), (math.radians(58), math.radians(-26), math.radians(32)), mat=holo_cyan, parent=root, maj=32, mn=12)

    # Central floating radiant golden neural octahedron crystal + cyan halo belt
    crystal_grp = bpy.data.objects.new("Core_Crystal", None)
    crystal_grp.location = (0.0, 0.0, core_z)
    bpy.context.scene.collection.objects.link(crystal_grp)
    crystal_grp.parent = root

    make_octahedron("Core_Octahedron", 1.95, 3.15, (0, 0, 0), mat=radiant_gold, parent=crystal_grp)
    make_octahedron("Core_Octahedron_Inner", 2.15, 1.45, (0, 0, 0), (0, 0, math.radians(45)), mat=holo_cyan, parent=crystal_grp)
    torus("Core_CrystalBelt", 2.25, 0.14, (0, 0, 0), mat=pure_white, parent=crystal_grp, maj=28, mn=8)

    # Crown Singularity Halo & Spire Beacon reaching Z = 28.0m!
    torus("Core_CrownHalo", 2.45, 0.22, (0, 0, 24.4), mat=gold_metal, parent=root, maj=32, mn=10)
    make_octahedron("Core_ApexBeacon", 0.95, 2.25, (0, 0, 25.75), mat=radiant_gold, parent=root)
    sphere("Core_ApexSpark", 0.55, (1.0, 1.0, 1.0), (0, 0, 25.75), mat=pure_white, parent=root, segs=14, rings=10)

    export_glb(root, "agi_core_monument.glb")


# ==============================================================================
# 2. P-SWITCH GATE (~12m inner road clearance width, ~8.5m height, open center!)
# ==============================================================================
def build_p_switch_gate():
    clear_scene()
    root = bpy.data.objects.new("PSwitchGate_Root", None)
    bpy.context.scene.collection.objects.link(root)

    royal_blue = make_mat("PSRoyalBlue", (0.08, 0.36, 0.96), roughness=0.22, metallic=0.24, emission=(0.04, 0.16, 0.48), emission_strength=0.45, coat=0.75)
    deep_blue = make_mat("PSDeepBlue", (0.12, 0.20, 0.48), roughness=0.30, metallic=0.42, emission=(0.04, 0.08, 0.24), emission_strength=0.40, coat=0.5)
    gold = make_mat("PSGold", (1.0, 0.74, 0.08), roughness=0.18, metallic=0.74, emission=(0.95, 0.62, 0.05), emission_strength=0.70, coat=0.7)
    p_face_blue = make_mat("PSFaceBlue", (0.04, 0.34, 0.98), roughness=0.16, metallic=0.15, emission=(0.06, 0.42, 1.0), emission_strength=1.45, coat=0.85)
    white_glow = make_mat("PSWhiteGlow", (0.98, 0.99, 1.0), roughness=0.10, emission=(0.98, 0.99, 1.0), emission_strength=3.6)
    neon_blue = make_mat("PSNeonBlue", (0.10, 0.82, 1.0), roughness=0.10, emission=(0.12, 0.84, 1.0), emission_strength=3.2)
    neon_yellow = make_mat("PSNeonYellow", (1.0, 0.82, 0.08), roughness=0.12, emission=(1.0, 0.78, 0.06), emission_strength=2.8)

    # Two bold royal-blue & gold pillar towers at X = +-7.3m (inner faces at +-6.2m => 12.4m clear drive-through!)
    for side in (-1, 1):
        tx = side * 7.3
        tag = "L" if side < 0 else "R"

        # Stepped grounded plinth (Z = 0.0..1.2, width 2.2m => inner edge at 6.2m!)
        box(f"TowerBase_{tag}", (2.2, 2.5, 1.2), (tx, 0, 0.6), mat=deep_blue, parent=root, bevel=0.14)
        box(f"TowerBaseGold_{tag}", (2.3, 2.6, 0.35), (tx, 0, 1.25), mat=gold, parent=root, bevel=0.07)

        # Bold royal-blue tapered column body (Z = 1.4..6.9)
        box(f"TowerBody_{tag}", (1.85, 2.05, 5.5), (tx, 0, 4.15), mat=royal_blue, parent=root, bevel=0.18)

        # Crisp gold collars
        box(f"TowerMidCollar_{tag}", (2.15, 2.30, 0.48), (tx, 0, 4.1), mat=gold, parent=root, bevel=0.09)
        box(f"TowerTopCap_{tag}", (2.25, 2.40, 0.65), (tx, 0, 7.1), mat=gold, parent=root, bevel=0.11)

        # Front & back vertical glowing neon-blue accent strips
        for sy in (-1.04, 1.04):
            box(f"TowerNeon_{tag}_{sy}", (0.42, 0.16, 4.8), (tx, sy, 4.15), mat=neon_blue, parent=root, bevel=0.04)

        # Glowing beacon topper dome (reaches Z = 8.50m!)
        cyl(f"TowerFinialBase_{tag}", 0.72, 0.56, 0.55, (tx, 0, 7.7), mat=royal_blue, parent=root, segs=16)
        sphere(f"TowerBeacon_{tag}", 0.62, (1.0, 1.0, 0.95), (tx, 0, 8.22), mat=neon_blue, parent=root, segs=16, rings=10)
        torus(f"TowerBeaconRing_{tag}", 0.74, 0.10, (tx, 0, 7.98), mat=gold, parent=root, maj=24, mn=8)

        # Sleek overhead emitter bracket extending inward from tower top toward floating P emblem
        box(f"EmitterArm_{tag}", (1.5, 0.85, 0.75), (side * 5.75, 0, 6.75), mat=royal_blue, parent=root, bevel=0.10)
        box(f"EmitterTip_{tag}", (0.35, 0.96, 0.90), (side * 4.95, 0, 6.75), mat=gold, parent=root, bevel=0.07)

        # Glowing energy light-rails bridging tower emitters to the floating circular P halo
        for rz in (6.45, 7.05):
            tube_between(f"EnergyRail_{tag}_{rz}", (side * 4.85, 0, rz), (side * 1.92, 0, rz), 0.085, neon_blue, root, segs=10)

        # Neon arrow chevrons flanking the overhead P emblem pointing INWARD toward center!
        chev_dir = "right" if side < 0 else "left"
        make_chevron_3d(f"TopChevronOuter_{tag}", 0.85, 1.15, 0.28, 0.26, (side * 4.05, 0, 6.75), mat=neon_yellow, parent=root, direction=chev_dir)
        make_chevron_3d(f"TopChevronInner_{tag}", 0.85, 1.15, 0.28, 0.26, (side * 2.95, 0, 6.75), mat=neon_blue, parent=root, direction=chev_dir)

        # Inner tower neon guide chevrons facing inward along the road approach
        for ci, cz in enumerate((2.4, 3.6, 5.2)):
            box(f"TowerInnerGlow_{tag}_{ci}", (0.14, 1.25, 0.34), (side * 6.32, 0, cz), mat=neon_yellow if ci == 1 else neon_blue, parent=root, bevel=0.04)

    # Glowing floating blue circular "P" emblem overhead (centered at Z = 6.75m, bottom at ~5.0m -> completely open drive-through!)
    p_grp = bpy.data.objects.new("PSwitch_Emblem", None)
    p_grp.location = (0.0, 0.0, 6.75)
    bpy.context.scene.collection.objects.link(p_grp)
    p_grp.parent = root

    # Main glowing P-Switch blue medallion disc (radius 1.48m, thickness 0.56m)
    cyl("PSwitch_Disc", 1.48, 1.48, 0.52, (0, 0, 0), (math.radians(90), 0, 0), mat=deep_blue, parent=p_grp, segs=32)
    cyl("PSwitch_InnerGlowFace", 1.28, 1.28, 0.58, (0, 0, 0), (math.radians(90), 0, 0), mat=p_face_blue, parent=p_grp, segs=32)
    torus("PSwitch_GoldRim", 1.50, 0.18, (0, 0, 0), (math.radians(90), 0, 0), mat=gold, parent=p_grp, maj=36, mn=12)
    torus("PSwitch_Halo", 1.82, 0.09, (0, 0, 0), (math.radians(90), 0, 0), mat=neon_yellow, parent=p_grp, maj=36, mn=10)

    # Bold 3D Letter "P" sculpted on BOTH front (-Y) and back (+Y) faces (properly mirrored on back so it reads 'P' from BOTH sides!)
    for side_y in (-1, 1):
        yc = side_y * 0.36
        # When viewing from -Y (front), +X is right. When viewing from +Y (back), -X is right.
        flip = 1.0 if side_y < 0 else -1.0
        tag = "F" if side_y < 0 else "B"
        # Vertical stem of "P"
        box(f"LetterP_Stem_{tag}", (0.34, 0.18, 1.56), (-0.42 * flip, yc, 0.0), mat=white_glow, parent=p_grp, bevel=0.04)
        # Top & mid horizontal bars of "P"
        box(f"LetterP_TopBar_{tag}", (0.48, 0.18, 0.30), (-0.08 * flip, yc, 0.63), mat=white_glow, parent=p_grp, bevel=0.04)
        box(f"LetterP_MidBar_{tag}", (0.48, 0.18, 0.30), (-0.08 * flip, yc, -0.02), mat=white_glow, parent=p_grp, bevel=0.04)
        # Crisp curved semicircular loop of "P"
        if flip > 0:
            make_swept_arc_xz(f"LetterP_Loop_{tag}", 0.12, 0.305, 0.18, 0.48, 0.09, -90, 90, 14, yc, white_glow, p_grp)
        else:
            make_swept_arc_xz(f"LetterP_Loop_{tag}", -0.12, 0.305, 0.18, 0.48, 0.09, 90, 270, 14, yc, white_glow, p_grp)

    export_glb(root, "p_switch_gate.glb")


# ==============================================================================
# 3. BIOME PORTAL ARCH (~24m wide inner road clearance, ~12m height!)
# ==============================================================================
def build_biome_portal_arch():
    clear_scene()
    root = bpy.data.objects.new("BiomePortalArch_Root", None)
    bpy.context.scene.collection.objects.link(root)

    silver = make_mat("PortalSilver", (0.91, 0.94, 0.99), roughness=0.20, metallic=0.38, coat=0.75)
    titanium = make_mat("PortalTitanium", (0.28, 0.36, 0.52), roughness=0.28, metallic=0.55, emission=(0.06, 0.10, 0.20), emission_strength=0.40, coat=0.55)
    cyan = make_mat("PortalCyan", (0.08, 0.96, 1.0), roughness=0.10, emission=(0.10, 0.98, 1.0), emission_strength=3.6)
    gold = make_mat("PortalGold", (1.0, 0.80, 0.16), roughness=0.18, metallic=0.70, emission=(1.0, 0.74, 0.12), emission_strength=2.4)
    white_glow = make_mat("PortalWhiteGlow", (0.98, 0.99, 1.0), roughness=0.10, emission=(0.94, 0.98, 1.0), emission_strength=3.0)

    # Twin grounded aerodynamic pier bases at X = +-13.8m (width 2.4m => inner clearance at +-12.6m => 25.2m clear!)
    for side in (-1, 1):
        px = side * 13.8
        tag = "L" if side < 0 else "R"
        # Heavy titanium plinth (Z = 0.0..1.5, depth 6.8m along Y holding both twin arches!)
        box(f"PierBase_{tag}", (2.4, 6.8, 1.5), (px, 0, 0.75), mat=titanium, parent=root, bevel=0.18)
        # Sleek silver upper shroud
        box(f"PierShroud_{tag}", (2.1, 6.2, 1.8), (px, 0, 2.2), mat=silver, parent=root, bevel=0.18)
        # Glowing cyan & gold trim on pier (cleanly separated, zero overlap!)
        box(f"PierCyanGlow_{tag}", (0.20, 5.4, 1.4), (side * 12.60, 0, 1.65), mat=cyan, parent=root, bevel=0.05)
        box(f"PierGoldTrim_{tag}", (2.25, 0.65, 2.6), (side * 13.95, 0, 1.5), mat=gold, parent=root, bevel=0.08)

    # Twin sweeping aerodynamic silver-white elliptical arches (Y = -2.1m and +2.1m, rx=13.8m, rz=9.8m from z_center=1.2m => crown Z=11.7m!)
    # Inner clearance at ground (Z=0..3m): +-12.6m (>25m wide!); inner height at center: ~10.3m!
    for idx, ay in enumerate((-2.1, 2.1)):
        make_elliptical_arch(
            f"AeroArch_Main_{idx}", rx=13.8, rz=9.8, half_depth=0.72, thickness=1.35,
            start_deg=4, end_deg=176, steps=32, mat=silver, parent=root, y_offset=ay, z_center=1.2, chamfer=0.22
        )
        # Inner-rim continuous glowing cyan accent strip
        make_elliptical_arch(
            f"AeroArch_CyanStrip_{idx}", rx=13.08, rz=9.08, half_depth=0.24, thickness=0.28,
            start_deg=8, end_deg=172, steps=30, mat=cyan, parent=root, y_offset=ay, z_center=1.2, chamfer=0.06
        )
        # Outer-shoulder continuous glowing gold accent light strip
        make_elliptical_arch(
            f"AeroArch_GoldStrip_{idx}", rx=14.48, rz=10.48, half_depth=0.20, thickness=0.26,
            start_deg=20, end_deg=160, steps=26, mat=gold, parent=root, y_offset=ay, z_center=1.2, chamfer=0.06
        )

    # Sculpted titanium aerodynamic cross-ribs connecting the twin arches overhead
    for k, deg in enumerate((30, 52, 74, 106, 128, 150)):
        a = math.radians(deg)
        cx = 13.8 * math.cos(a)
        cz = 1.2 + 9.8 * math.sin(a)
        tangent_pitch = math.atan2(9.8 * math.cos(a), -13.8 * math.sin(a))
        box(f"ArchCrossFin_{k}", (0.75, 4.4, 0.50), (cx, 0, cz), (0, -tangent_pitch, 0), mat=titanium, parent=root, bevel=0.08)
        box(f"ArchCrossGlow_{k}", (0.28, 3.6, 0.20), (cx, 0, cz - 0.24), (0, -tangent_pitch, 0), mat=cyan, parent=root, bevel=0.04)

    # Top Crest Beacon bridging both arches at apex (Z = 10.7..12.6m => ~12.6m total height!)
    box("CrestBridge", (5.4, 5.2, 0.95), (0, 0, 11.15), mat=titanium, parent=root, bevel=0.16)
    box("CrestDeckSilver", (6.2, 4.4, 0.45), (0, 0, 11.70), mat=silver, parent=root, bevel=0.10)
    # Swept glowing light-wings on either side of the central crest beacon
    for side in (-1, 1):
        box(f"CrestWing_{side}", (3.2, 0.60, 0.42), (side * 2.6, 0, 12.15), (0, math.radians(side * -12), 0), mat=cyan, parent=root, bevel=0.08)
    # Central glowing diamond crest beacon emblem
    torus("CrestHalo", 1.15, 0.14, (0, 0, 12.15), (math.radians(90), 0, 0), mat=gold, parent=root, maj=28, mn=10)
    make_octahedron("CrestBeaconCore", 0.72, 0.95, (0, 0, 12.15), mat=gold, parent=root)
    sphere("CrestSpark", 0.42, (1.0, 1.0, 1.0), (0, 0, 12.15), mat=white_glow, parent=root, segs=14, rings=10)

    export_glb(root, "biome_portal_arch.glb")


# ==============================================================================
# 4. TOKEN SHARD (~2.2m tall, centered cleanly at origin to bob ~1.6m above road)
# ==============================================================================
def build_token_shard():
    clear_scene()
    root = bpy.data.objects.new("TokenShard_Root", None)
    bpy.context.scene.collection.objects.link(root)

    gold_crystal = make_mat("ShardGold", (1.0, 0.74, 0.08), roughness=0.14, metallic=0.58, emission=(1.0, 0.66, 0.04), emission_strength=2.2, coat=0.9)
    cyan_crystal = make_mat("ShardCyan", (0.06, 0.94, 1.0), roughness=0.10, metallic=0.22, emission=(0.08, 0.94, 1.0), emission_strength=2.8, coat=0.9)
    white_core = make_mat("ShardCore", (0.98, 0.99, 1.0), roughness=0.08, emission=(1.0, 0.96, 0.80), emission_strength=3.4)
    ring_gold = make_mat("ShardRingGold", (1.0, 0.72, 0.08), roughness=0.16, metallic=0.80, emission=(1.0, 0.62, 0.04), emission_strength=1.4, coat=0.8)

    # Faceted glowing golden-cyan star-crystal (exact height 2.20m: Z = -1.10..+1.10, centered at (0,0,0)!)
    crystal_grp = bpy.data.objects.new("Shard_Crystal", None)
    bpy.context.scene.collection.objects.link(crystal_grp)
    crystal_grp.parent = root

    # Primary 4-point golden star-crystal spire
    make_star_crystal("Shard_GoldStar", r_outer=0.66, r_inner=0.34, half_z=1.10, points=4, loc=(0, 0, 0), mat=gold_crystal, parent=crystal_grp)
    # Interlocked rotated cyan crystal facet core
    make_star_crystal("Shard_CyanStar", r_outer=0.72, r_inner=0.28, half_z=0.76, points=4, loc=(0, 0, 0), rot=(0, 0, math.radians(45)), mat=cyan_crystal, parent=crystal_grp)
    # Radiant bright white-gold neural heart
    make_octahedron("Shard_Heart", 0.36, 0.44, (0, 0, 0), mat=white_core, parent=crystal_grp)

    # Crisp spinning tilted orbital ring with 4 satellite diamond pips!
    ring_grp = bpy.data.objects.new("Shard_Ring", None)
    ring_grp.rotation_euler = (math.radians(26), math.radians(-18), 0.0)
    bpy.context.scene.collection.objects.link(ring_grp)
    ring_grp.parent = root

    torus("Shard_OrbitCyan", 1.06, 0.072, (0, 0, 0), mat=cyan_crystal, parent=ring_grp, maj=36, mn=10)
    torus("Shard_OrbitGold", 0.96, 0.042, (0, 0, 0), mat=ring_gold, parent=ring_grp, maj=32, mn=8)
    for k in range(4):
        a = k * math.pi * 0.5
        make_octahedron(f"Shard_Sat_{k}", 0.12, 0.18, (math.cos(a) * 1.06, math.sin(a) * 1.06, 0.0), mat=gold_crystal if k % 2 == 0 else white_core, parent=ring_grp)

    export_glb(root, "token_shard.glb")


# ==============================================================================
# 5. HIGHWAY SIGN GANTRY (~24m wide inner span, ~10m clearance height, open truss!)
# ==============================================================================
def build_highway_sign_gantry():
    clear_scene()
    root = bpy.data.objects.new("HighwaySignGantry_Root", None)
    bpy.context.scene.collection.objects.link(root)

    steel = make_mat("GantrySteel", (0.78, 0.84, 0.92), roughness=0.26, metallic=0.58, coat=0.45)
    navy = make_mat("GantryNavy", (0.18, 0.28, 0.48), roughness=0.30, metallic=0.45, emission=(0.05, 0.10, 0.24), emission_strength=0.45)
    emerald = make_mat("SignEmerald", (0.04, 0.72, 0.44), roughness=0.22, metallic=0.08, emission=(0.05, 0.58, 0.36), emission_strength=1.05, coat=0.65)
    sign_cyan = make_mat("SignCyan", (0.04, 0.72, 0.94), roughness=0.22, metallic=0.08, emission=(0.08, 0.70, 0.96), emission_strength=1.20, coat=0.65)
    white_glow = make_mat("SignWhite", (0.97, 0.99, 1.0), roughness=0.16, emission=(0.92, 0.96, 1.0), emission_strength=1.7)
    chevron_gold = make_mat("SignChevronGold", (1.0, 0.88, 0.16), roughness=0.12, emission=(1.0, 0.84, 0.16), emission_strength=3.4)
    beacon_cyan = make_mat("SignBeaconCyan", (0.10, 0.96, 1.0), roughness=0.12, emission=(0.12, 0.98, 1.0), emission_strength=3.4)

    # Support towers centered at X = +-13.2m (footpads width 2.2m => inner clearance at +-12.1m => 24.2m clear span!)
    tower_x = 13.2
    truss_z_bot = 10.1
    truss_z_top = 12.1

    for side in (-1, 1):
        tx = side * tower_x
        tag = "L" if side < 0 else "R"

        # Grounded foundation plinth (Z = 0.0..1.1)
        box(f"GantryFoot_{tag}", (2.2, 2.8, 1.1), (tx, 0, 0.55), mat=navy, parent=root, bevel=0.14)
        box(f"GantryFootCollar_{tag}", (2.0, 2.5, 0.28), (tx, 0, 1.18), mat=steel, parent=root, bevel=0.06)

        # Twin vertical steel columns per tower (Y = +-0.78, Z = 1.1..12.4)
        for yi, cy_pos in enumerate((-0.78, 0.78)):
            cyl(f"TowerCol_{tag}_{yi}", 0.36, 0.34, 11.4, (tx, cy_pos, 6.8), mat=steel, parent=root, segs=14)

        # Horizontal & diagonal tower bracing struts (Z = 2.4..12.1)
        z_levels = [2.4, 4.9, 7.4, 10.1, 12.1]
        for zi, hz in enumerate(z_levels):
            tube_between(f"TowerBrace_{tag}_{zi}", (tx, -0.78, hz), (tx, 0.78, hz), 0.16, steel, root, segs=8)
            if zi < len(z_levels) - 1:
                hz_next = z_levels[zi + 1]
                y_a = -0.78 if zi % 2 == 0 else 0.78
                tube_between(f"TowerDiag_{tag}_{zi}", (tx, y_a, hz), (tx, -y_a, hz_next), 0.12, navy, root, segs=8)

        # Bolted inner highway clearance reflector panel mounted flush onto the twin tower columns!
        box(f"TowerReflectorMount_{tag}", (0.32, 1.88, 3.9), (side * 12.88, 0, 5.2), mat=navy, parent=root, bevel=0.06)
        box(f"TowerReflector_{tag}", (0.18, 1.48, 3.45), (side * 12.74, 0, 5.2), mat=beacon_cyan, parent=root, bevel=0.04)
        box(f"TowerCrown_{tag}", (1.5, 2.2, 0.45), (tx, 0, 12.55), mat=navy, parent=root, bevel=0.08)
        sphere(f"TowerBeacon_{tag}", 0.36, (1.0, 1.0, 1.0), (tx, 0, 13.05), mat=chevron_gold, parent=root, segs=12, rings=8)

    # Overhead open-web steel truss spanning X = -13.2..+13.2 at Z = 10.1..12.1 (10.0m completely open clearance underneath!)
    span_len = tower_x * 2.0
    for yi, cy_pos in enumerate((-0.78, 0.78)):
        for zi, cz_pos in enumerate((truss_z_bot, truss_z_top)):
            tube_between(f"TrussChord_{yi}_{zi}", (-tower_x, cy_pos, cz_pos), (tower_x, cy_pos, cz_pos), 0.19, steel, root, segs=10)

    # Open-web vertical posts + alternating diagonal struts across the 26.4m span
    bays = 12
    dx_bay = span_len / bays
    for bi in range(bays + 1):
        bx = -tower_x + bi * dx_bay
        # Verticals on front & back truss planes + top/bottom transverse ties
        for yi, cy_pos in enumerate((-0.78, 0.78)):
            tube_between(f"TrussVert_{bi}_{yi}", (bx, cy_pos, truss_z_bot), (bx, cy_pos, truss_z_top), 0.11, steel, root, segs=8)
        tube_between(f"TrussTieBot_{bi}", (bx, -0.78, truss_z_bot), (bx, 0.78, truss_z_bot), 0.10, navy, root, segs=8)
        tube_between(f"TrussTieTop_{bi}", (bx, -0.78, truss_z_top), (bx, 0.78, truss_z_top), 0.10, navy, root, segs=8)

        if bi < bays:
            bx_next = bx + dx_bay
            for yi, cy_pos in enumerate((-0.78, 0.78)):
                if bi % 2 == 0:
                    tube_between(f"TrussDiag_{bi}_{yi}", (bx, cy_pos, truss_z_bot), (bx_next, cy_pos, truss_z_top), 0.10, steel, root, segs=8)
                else:
                    tube_between(f"TrussDiag_{bi}_{yi}", (bx, cy_pos, truss_z_top), (bx_next, cy_pos, truss_z_bot), 0.10, steel, root, segs=8)

    # Subtle glowing cyan under-lighting rail flush along bottom of truss (Z = 9.96m)
    box("TrussUnderGlow", (23.2, 0.34, 0.14), (0, 0, 9.95), mat=beacon_cyan, parent=root, bevel=0.03)

    # 3 vibrant emerald/cyan highway sign boards mounted cleanly on BOTH front (-Y) and back (+Y) faces (bottom at Z = 9.85m!)
    boards = [
        # (tag, center_x, width, height, mat, chev_kind)
        ("Left", -7.5, 6.2, 2.55, emerald, "left_diag"),
        ("Center", 0.0, 7.2, 2.85, sign_cyan, "down_pair"),
        ("Right", 7.5, 6.2, 2.55, emerald, "right_diag"),
    ]
    board_z = 11.25  # Center board bottom = 11.25 - 1.425 = 9.825m (~10m clearance!)

    for btag, bx, bw, bh, bmat, chev_kind in boards:
        # Solid aluminum backing frame connecting cleanly to truss
        box(f"SignBacking_{btag}", (bw + 0.32, 2.08, bh + 0.30), (bx, 0, board_z), mat=navy, parent=root, bevel=0.08)
        # Bright emerald/cyan sign face plates protruding slightly on both front (-Y) and back (+Y)
        box(f"SignFace_{btag}", (bw, 2.22, bh), (bx, 0, board_z), mat=bmat, parent=root, bevel=0.06)

        # Crisp white highway border rails around each board (both sides)
        for sy in (-1.13, 1.13):
            stag = "F" if sy < 0 else "B"
            flip = 1.0 if sy < 0 else -1.0
            # Top & bottom white border strips
            box(f"BorderTop_{btag}_{stag}", (bw - 0.32, 0.07, 0.14), (bx, sy, board_z + bh * 0.5 - 0.18), mat=white_glow, parent=root, bevel=0.02)
            box(f"BorderBot_{btag}_{stag}", (bw - 0.32, 0.07, 0.14), (bx, sy, board_z - bh * 0.5 + 0.18), mat=white_glow, parent=root, bevel=0.02)
            # Left & right white border strips
            box(f"BorderL_{btag}_{stag}", (0.14, 0.07, bh - 0.32), (bx - bw * 0.5 + 0.18, sy, board_z), mat=white_glow, parent=root, bevel=0.02)
            box(f"BorderR_{btag}_{stag}", (0.14, 0.07, bh - 0.32), (bx + bw * 0.5 - 0.18, sy, board_z), mat=white_glow, parent=root, bevel=0.02)

            # Stylized highway destination text bars (crisp graphic readability at racing speed!)
            box(f"RouteBar1_{btag}_{stag}", (bw * 0.58, 0.08, 0.28), (bx, sy, board_z + 0.58), mat=white_glow, parent=root, bevel=0.02)
            box(f"RouteBar2_{btag}_{stag}", (bw * 0.42, 0.08, 0.20), (bx, sy, board_z + 0.14), mat=beacon_cyan if bmat == emerald else white_glow, parent=root, bevel=0.02)

            # Glowing arrow chevrons!
            cy_chev = sy + (-0.08 if sy < 0 else 0.08)
            if chev_kind == "down_pair":
                for ox in (-1.35, 1.35):
                    make_chevron_3d(f"SignChev_{btag}_{stag}_{ox}", 0.72, 0.96, 0.24, 0.14, (bx + ox, cy_chev, board_z - 0.58), mat=chevron_gold, parent=root, direction="down")
                # Center golden route shield badge at top of main sign
                make_octahedron(f"RouteShield_{stag}", 0.32, 0.34, (bx, cy_chev, board_z + 1.05), mat=chevron_gold, parent=root)
            elif chev_kind == "left_diag":
                cdir = "left" if flip > 0 else "right"
                make_chevron_3d(f"SignChevA_{btag}_{stag}", 0.76, 0.88, 0.24, 0.14, (bx - 0.55 * flip, cy_chev, board_z - 0.55), mat=chevron_gold, parent=root, direction=cdir)
                make_chevron_3d(f"SignChevB_{btag}_{stag}", 0.76, 0.88, 0.24, 0.14, (bx + 0.45 * flip, cy_chev, board_z - 0.55), mat=beacon_cyan, parent=root, direction=cdir)
            else:
                cdir = "right" if flip > 0 else "left"
                make_chevron_3d(f"SignChevA_{btag}_{stag}", 0.76, 0.88, 0.24, 0.14, (bx + 0.55 * flip, cy_chev, board_z - 0.55), mat=chevron_gold, parent=root, direction=cdir)
                make_chevron_3d(f"SignChevB_{btag}_{stag}", 0.76, 0.88, 0.24, 0.14, (bx - 0.45 * flip, cy_chev, board_z - 0.55), mat=beacon_cyan, parent=root, direction=cdir)

        # Overhead sign-lighting fixture bar atop each board
        box(f"SignLampBar_{btag}", (bw * 0.72, 0.35, 0.18), (bx, 0, board_z + bh * 0.5 + 0.36), mat=white_glow, parent=root, bevel=0.04)

    export_glb(root, "highway_sign_gantry.glb")


def main():
    print("=== GENERATING 5 OPEN-WORLD AI/AGI LANDMARK GLBs (BLENDER 5.2) ===")
    build_agi_core_monument()
    build_p_switch_gate()
    build_biome_portal_arch()
    build_token_shard()
    build_highway_sign_gantry()
    print("=== ALL 5 OPEN-WORLD GLBs GENERATED SUCCESSFULLY ===")


if __name__ == "__main__":
    main()
