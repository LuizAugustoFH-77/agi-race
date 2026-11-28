import bpy
import bmesh
import math
import os
from mathutils import Vector

OUT_DIR = r"C:\Users\Dede\Desktop\Gemini Things\AGI Race\public\models\racers"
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
    for cam in list(bpy.data.cameras):
        bpy.data.cameras.remove(cam)
    for light in list(bpy.data.lights):
        bpy.data.lights.remove(light)


def srgb_to_linear(color):
    def conv(c):
        return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
    return (conv(color[0]), conv(color[1]), conv(color[2]))


def make_mat(name, color, roughness=0.35, metallic=0.0, emission=None, emission_strength=0.0, coat=0.0, alpha=1.0):
    if name in bpy.data.materials:
        return bpy.data.materials[name]
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    lin = srgb_to_linear(color)
    bsdf = next(n for n in mat.node_tree.nodes if n.type == "BSDF_PRINCIPLED")
    bsdf.inputs["Base Color"].default_value = (*lin, 1.0)
    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["Metallic"].default_value = metallic
    if "Coat Weight" in bsdf.inputs and coat > 0:
        bsdf.inputs["Coat Weight"].default_value = coat
    if "Alpha" in bsdf.inputs and alpha < 1.0:
        bsdf.inputs["Alpha"].default_value = alpha
    if emission is not None and emission_strength > 0:
        elin = srgb_to_linear(emission)
        if "Emission Color" in bsdf.inputs:
            bsdf.inputs["Emission Color"].default_value = (*elin, 1.0)
        if "Emission Strength" in bsdf.inputs:
            bsdf.inputs["Emission Strength"].default_value = emission_strength
    mat.diffuse_color = (*lin, 1.0)
    return mat


def set_smooth(obj):
    if obj.type != "MESH" or not obj.data:
        return
    n = len(obj.data.polygons)
    if n > 0:
        obj.data.polygons.foreach_set("use_smooth", [True] * n)
    obj.data.update()


def add_subsurf(obj, levels=1):
    mod = obj.modifiers.new("Subsurf", "SUBSURF")
    mod.levels = levels
    mod.render_levels = levels


def add_bevel(obj, width=0.03, segments=2):
    mod = obj.modifiers.new("Bevel", "BEVEL")
    mod.width = width
    mod.segments = segments
    mod.limit_method = "ANGLE"
    mod.angle_limit = math.radians(35)


def link_to(obj, parent=None, col=None):
    if col is None:
        col = bpy.context.scene.collection
    if obj.name not in col.objects:
        col.objects.link(obj)
    if parent is not None:
        obj.parent = parent
    return obj


def create_mesh_obj(name, bm, mat=None, parent=None, col=None, location=(0, 0, 0), rotation=(0, 0, 0), smooth=True):
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    obj = bpy.data.objects.new(name, mesh)
    obj.location = location
    obj.rotation_euler = rotation
    if mat is not None:
        obj.data.materials.append(mat)
    link_to(obj, parent, col)
    if smooth:
        set_smooth(obj)
    return obj


def make_box(name, size, loc=(0, 0, 0), rot=(0, 0, 0), mat=None, parent=None, col=None, bevel=0.025, subsurf=0):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    bmesh.ops.scale(bm, vec=size, verts=bm.verts)
    obj = create_mesh_obj(name, bm, mat, parent, col, loc, rot)
    if bevel > 0:
        add_bevel(obj, bevel, 2)
    if subsurf > 0:
        add_subsurf(obj, subsurf)
    return obj


def make_sphere(name, radius, scale=(1, 1, 1), loc=(0, 0, 0), rot=(0, 0, 0), segs=22, rings=14, mat=None, parent=None, col=None):
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=segs, v_segments=rings, radius=radius)
    bmesh.ops.scale(bm, vec=scale, verts=bm.verts)
    return create_mesh_obj(name, bm, mat, parent, col, loc, rot)


def make_cyl(name, r1, r2, depth, segs=20, loc=(0, 0, 0), rot=(0, 0, 0), mat=None, parent=None, col=None, cap=True):
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=cap, cap_tris=False, segments=segs, radius1=r1, radius2=r2, depth=depth)
    return create_mesh_obj(name, bm, mat, parent, col, loc, rot)


def make_torus(name, major_r, minor_r, maj_seg=28, min_seg=14, loc=(0, 0, 0), rot=(0, 0, 0), mat=None, parent=None, col=None):
    bm = bmesh.new()
    verts_grid = []
    for i in range(maj_seg):
        theta = 2.0 * math.pi * i / maj_seg
        ct, st = math.cos(theta), math.sin(theta)
        ring = []
        for j in range(min_seg):
            phi = 2.0 * math.pi * j / min_seg
            cp, sp = math.cos(phi), math.sin(phi)
            r = major_r + minor_r * cp
            ring.append(bm.verts.new((r * ct, r * st, minor_r * sp)))
        verts_grid.append(ring)
    for i in range(maj_seg):
        ni = (i + 1) % maj_seg
        for j in range(min_seg):
            nj = (j + 1) % min_seg
            bm.faces.new((verts_grid[i][j], verts_grid[ni][j], verts_grid[ni][nj], verts_grid[i][nj]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return create_mesh_obj(name, bm, mat, parent, col, loc, rot)


def make_capsule(name, radius, length, loc=(0, 0, 0), rot=(0, 0, 0), segs=16, mat=None, parent=None, col=None):
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=segs, v_segments=12, radius=radius)
    half = max(0.001, length * 0.5)
    for v in bm.verts:
        v.co.z += half if v.co.z > 0 else -half
    return create_mesh_obj(name, bm, mat, parent, col, loc, rot)


def make_rounded_wedge_chassis(name, style, primary_mat, secondary_mat, accent_mat, trim_mat, glow_mat, chrome_mat, glass_mat, parent, col):
    """Build v2.0 Mario Kart World bodywork with windshields, mirrors, underglow & detailed steering pivot!"""
    make_box(f"{name}_FloorPan", (1.04, 2.08, 0.14), (0, -0.02, 0.24), mat=trim_mat, parent=parent, col=col, bevel=0.04)
    # Subtle neon underglow strip on underbody!
    make_box(f"{name}_Underglow", (0.96, 1.55, 0.04), (0, -0.02, 0.16), mat=glow_mat, parent=parent, col=col, bevel=0.01)

    if style == "roadster":
        bm = bmesh.new()
        bmesh.ops.create_cube(bm, size=1.0)
        bmesh.ops.subdivide_edges(bm, edges=bm.edges, cuts=2, use_grid_fill=True)
        for v in bm.verts:
            x, y, z = v.co.x, v.co.y, v.co.z
            w = 1.12 - 0.34 * max(0.0, y)
            l = 2.32
            h = 0.46 - 0.12 * max(0.0, y)
            v.co.x = x * w
            v.co.y = y * l
            v.co.z = z * h + (0.04 if y < 0 else -0.03 * y)
            if -0.25 < y < 0.18 and z > 0 and abs(x) < 0.36:
                v.co.z -= 0.14
        body = create_mesh_obj(f"{name}_Body", bm, primary_mat, parent, col, (0, 0.0, 0.44))
        add_subsurf(body, 2)

        make_box(f"{name}_Stripe", (0.28, 0.96, 0.06), (0, 0.62, 0.62), (math.radians(-8), 0, 0), mat=secondary_mat, parent=parent, col=col, bevel=0.02)
        make_torus(f"{name}_FrontBumper", 0.44, 0.072, 24, 12, (0, 1.08, 0.28), (0, 0, 0), mat=chrome_mat, parent=parent, col=col)
        # Cute curved retro windshield!
        make_box(f"{name}_Windshield", (0.64, 0.05, 0.24), (0, 0.46, 0.74), (math.radians(-38), 0, 0), mat=glass_mat, parent=parent, col=col, bevel=0.015)
        for side in (-1, 1):
            make_capsule(f"{name}_Sidepod_{side}", 0.17, 0.84, (side * 0.58, -0.05, 0.34), (math.radians(90), 0, 0), mat=secondary_mat, parent=parent, col=col)
            make_box(f"{name}_SideAccent_{side}", (0.06, 0.64, 0.09), (side * 0.69, -0.05, 0.36), mat=accent_mat, parent=parent, col=col, bevel=0.02)
            make_sphere(f"{name}_Headlight_{side}", 0.10, (1.0, 0.6, 1.0), (side * 0.33, 1.08, 0.45), mat=glow_mat, parent=parent, col=col)
            # Cute cartoon side mirrors!
            make_sphere(f"{name}_Mirror_{side}", 0.065, (1.1, 0.65, 0.85), (side * 0.46, 0.36, 0.72), mat=chrome_mat, parent=parent, col=col)
        make_sphere(f"{name}_RearCowl", 0.38, (1.35, 1.15, 0.70), (0, -0.80, 0.55), mat=primary_mat, parent=parent, col=col)

    elif style == "cyber":
        bm = bmesh.new()
        bmesh.ops.create_cube(bm, size=1.0)
        bmesh.ops.subdivide_edges(bm, edges=bm.edges, cuts=1, use_grid_fill=True)
        for v in bm.verts:
            x, y, z = v.co.x, v.co.y, v.co.z
            w = 1.26 - 0.16 * max(0.0, y)
            l = 2.36
            h = 0.46
            v.co.x = x * w
            v.co.y = y * l
            v.co.z = z * h
            if y > 0.25 and z > 0:
                v.co.z -= 0.16 * (y - 0.25) / 0.25
            if -0.25 < y < 0.20 and z > 0 and abs(x) < 0.36:
                v.co.z -= 0.12
        body = create_mesh_obj(f"{name}_Body", bm, primary_mat, parent, col, (0, 0.0, 0.44), smooth=False)
        add_bevel(body, 0.035, 2)

        make_box(f"{name}_FrontLightbar", (0.98, 0.09, 0.09), (0, 1.17, 0.48), mat=glow_mat, parent=parent, col=col, bevel=0.015)
        make_box(f"{name}_RearLightbar", (1.04, 0.08, 0.08), (0, -1.18, 0.56), mat=accent_mat, parent=parent, col=col, bevel=0.015)
        make_box(f"{name}_CyberVisor", (0.72, 0.05, 0.22), (0, 0.48, 0.72), (math.radians(-46), 0, 0), mat=glass_mat, parent=parent, col=col, bevel=0.01)
        for side in (-1, 1):
            make_box(f"{name}_SideSkirt_{side}", (0.17, 1.22, 0.23), (side * 0.63, -0.02, 0.34), mat=secondary_mat, parent=parent, col=col, bevel=0.025)
            make_box(f"{name}_SideLED_{side}", (0.04, 0.95, 0.05), (side * 0.72, -0.02, 0.36), mat=glow_mat, parent=parent, col=col, bevel=0.008)
            make_box(f"{name}_RearFin_{side}", (0.075, 0.58, 0.34), (side * 0.53, -0.84, 0.74), (math.radians(-18), 0, 0), mat=secondary_mat, parent=parent, col=col, bevel=0.015)

    elif style == "beast":
        make_box(f"{name}_MainTub", (1.18, 2.26, 0.38), (0, 0.0, 0.42), mat=primary_mat, parent=parent, col=col, bevel=0.07, subsurf=1)
        make_box(f"{name}_HoodBulge", (0.66, 0.98, 0.22), (0, 0.58, 0.60), (math.radians(-6), 0, 0), mat=secondary_mat, parent=parent, col=col, bevel=0.05, subsurf=1)
        make_box(f"{name}_Grille", (0.70, 0.12, 0.22), (0, 1.12, 0.38), mat=trim_mat, parent=parent, col=col, bevel=0.02)
        for k in (-0.22, 0.0, 0.22):
            make_box(f"{name}_GrilleBar_{k}", (0.045, 0.15, 0.17), (k, 1.14, 0.38), mat=glow_mat, parent=parent, col=col, bevel=0.008)
        for side in (-1, 1):
            make_box(f"{name}_Fender_{side}", (0.25, 1.14, 0.29), (side * 0.65, -0.06, 0.38), mat=secondary_mat, parent=parent, col=col, bevel=0.05)
            make_box(f"{name}_TrimStripe_{side}", (0.05, 0.94, 0.08), (side * 0.77, -0.06, 0.42), mat=glow_mat, parent=parent, col=col, bevel=0.01)
            make_sphere(f"{name}_Headlight_{side}", 0.11, (1.0, 0.55, 0.85), (side * 0.44, 1.11, 0.46), mat=glow_mat, parent=parent, col=col)
            # Chrome side exhaust heatpipe!
            make_capsule(f"{name}_SidePipe_{side}", 0.05, 0.75, (side * 0.74, -0.15, 0.26), (math.radians(90), 0, 0), mat=chrome_mat, parent=parent, col=col)

    elif style == "aero":
        make_capsule(f"{name}_AeroNose", 0.28, 1.36, (0, 0.44, 0.40), (math.radians(92), 0, 0), mat=primary_mat, parent=parent, col=col)
        make_box(f"{name}_AeroTub", (1.00, 1.50, 0.34), (0, -0.26, 0.40), mat=primary_mat, parent=parent, col=col, bevel=0.07, subsurf=1)
        make_box(f"{name}_FrontWing", (1.40, 0.30, 0.075), (0, 1.18, 0.24), mat=secondary_mat, parent=parent, col=col, bevel=0.02)
        for side in (-1, 1):
            make_box(f"{name}_FrontEndplate_{side}", (0.065, 0.36, 0.24), (side * 0.70, 1.16, 0.30), mat=accent_mat, parent=parent, col=col, bevel=0.015)
            make_box(f"{name}_AeroPod_{side}", (0.25, 0.94, 0.27), (side * 0.55, -0.18, 0.38), mat=secondary_mat, parent=parent, col=col, bevel=0.05)
            make_box(f"{name}_PodGlow_{side}", (0.045, 0.74, 0.065), (side * 0.67, -0.18, 0.42), mat=glow_mat, parent=parent, col=col, bevel=0.01)
            make_box(f"{name}_WingStrut_{side}", (0.07, 0.22, 0.44), (side * 0.36, -0.96, 0.74), (math.radians(-16), 0, 0), mat=trim_mat, parent=parent, col=col, bevel=0.015)
        make_box(f"{name}_RearWing", (1.36, 0.32, 0.08), (0, -1.04, 0.94), (math.radians(10), 0, 0), mat=secondary_mat, parent=parent, col=col, bevel=0.02)
        for side in (-1, 1):
            make_box(f"{name}_WingPlate_{side}", (0.065, 0.38, 0.28), (side * 0.68, -1.04, 0.94), mat=accent_mat, parent=parent, col=col, bevel=0.015)

    elif style == "pod":
        make_sphere(f"{name}_PodShell", 0.68, (0.98, 1.74, 0.46), (0, 0.02, 0.44), mat=primary_mat, parent=parent, col=col)
        make_box(f"{name}_PodTrim", (0.48, 0.88, 0.09), (0, 0.62, 0.65), (math.radians(-13), 0, 0), mat=secondary_mat, parent=parent, col=col, bevel=0.03, subsurf=1)
        make_box(f"{name}_PodVisor", (0.58, 0.05, 0.22), (0, 0.46, 0.75), (math.radians(-40), 0, 0), mat=glass_mat, parent=parent, col=col, bevel=0.015)
        for side in (-1, 1):
            make_capsule(f"{name}_TubeRail_{side}", 0.078, 1.26, (side * 0.65, -0.04, 0.36), (math.radians(90), 0, 0), mat=accent_mat, parent=parent, col=col)
            make_sphere(f"{name}_Headlight_{side}", 0.115, (0.9, 0.55, 0.9), (side * 0.30, 1.10, 0.45), mat=glow_mat, parent=parent, col=col)
        make_sphere(f"{name}_RearDome", 0.38, (1.1, 0.95, 0.78), (0, -0.82, 0.56), mat=secondary_mat, parent=parent, col=col)

    # Bucket seat
    make_box(f"{name}_SeatBase", (0.58, 0.54, 0.12), (0, -0.18, 0.46), mat=trim_mat, parent=parent, col=col, bevel=0.04)
    make_box(f"{name}_SeatBack", (0.58, 0.15, 0.54), (0, -0.46, 0.74), (math.radians(-14), 0, 0), mat=trim_mat, parent=parent, col=col, bevel=0.05)
    make_box(f"{name}_SeatPad", (0.44, 0.07, 0.38), (0, -0.40, 0.74), (math.radians(-14), 0, 0), mat=accent_mat, parent=parent, col=col, bevel=0.03)

    # Steering column + ANIMATED Steer_Wheel pivot!
    make_cyl(f"{name}_SteerCol", 0.04, 0.048, 0.30, 12, (0, 0.31, 0.67), (math.radians(-48), 0, 0), mat=trim_mat, parent=parent, col=col)
    steer_pivot = bpy.data.objects.new("Steer_Wheel", None)
    steer_pivot.location = (0, 0.22, 0.80)
    steer_pivot.rotation_euler = (math.radians(38), 0, 0)
    link_to(steer_pivot, parent, col)
    make_torus(f"{name}_SteerRim", 0.17, 0.033, 20, 10, (0, 0, 0), (0, 0, 0), mat=trim_mat, parent=steer_pivot, col=col)
    make_cyl(f"{name}_SteerHub", 0.065, 0.065, 0.05, 14, (0, 0, 0), (0, 0, 0), mat=accent_mat, parent=steer_pivot, col=col)
    make_box(f"{name}_SteerSpoke", (0.31, 0.04, 0.025), (0, 0, 0), (0, 0, 0), mat=chrome_mat, parent=steer_pivot, col=col, bevel=0.005)

    # Axles & suspension coil springs
    make_cyl(f"{name}_FrontAxle", 0.045, 0.045, 1.36, 12, (0, 0.78, 0.28), (0, math.radians(90), 0), mat=trim_mat, parent=parent, col=col)
    make_cyl(f"{name}_RearAxle", 0.055, 0.055, 1.46, 12, (0, -0.78, 0.33), (0, math.radians(90), 0), mat=trim_mat, parent=parent, col=col)
    for side in (-1, 1):
        make_cyl(f"{name}_CoilSpring_{side}", 0.05, 0.05, 0.28, 12, (side * 0.56, 0.76, 0.42), (0, math.radians(-side * 24), 0), mat=accent_mat, parent=parent, col=col)

    # Dual Mario-Kart megaphone exhausts
    for side_name, sx in (("L", -0.34), ("R", 0.34)):
        ex = make_cyl(f"Exhaust_{side_name}", 0.078, 0.13, 0.50, 16, (sx, -1.16, 0.60), (math.radians(66), 0, math.radians(-sx * 24)), mat=trim_mat, parent=parent, col=col)
        make_torus(f"ExhaustTip_{side_name}", 0.115, 0.024, 16, 8, (0, 0, 0.24), (0, 0, 0), mat=glow_mat, parent=ex, col=col)


def make_wheel(name, loc, radius, width, tire_mat, rim_mat, hub_mat, parent, col):
    root = bpy.data.objects.new(name, None)
    root.location = loc
    link_to(root, parent, col)

    bm = bmesh.new()
    segs = 24
    prof = [
        (-width * 0.50, radius * 0.58),
        (-width * 0.50, radius * 0.86),
        (-width * 0.38, radius * 0.98),
        (-width * 0.18, radius * 1.00),
        (width * 0.18, radius * 1.00),
        (width * 0.38, radius * 0.98),
        (width * 0.50, radius * 0.86),
        (width * 0.50, radius * 0.58),
    ]
    rings = []
    for i in range(segs):
        ang = 2.0 * math.pi * i / segs
        ca, sa = math.cos(ang), math.sin(ang)
        rings.append([bm.verts.new((px, pr * ca, pr * sa)) for (px, pr) in prof])
    m = len(prof)
    for i in range(segs):
        ni = (i + 1) % segs
        for j in range(m):
            nj = (j + 1) % m
            bm.faces.new((rings[i][j], rings[ni][j], rings[ni][nj], rings[i][nj]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    create_mesh_obj(f"{name}_Tire", bm, tire_mat, root, col)

    make_cyl(f"{name}_Rim", radius * 0.60, radius * 0.60, width * 0.82, 18, (0, 0, 0), (0, math.radians(90), 0), mat=rim_mat, parent=root, col=col)
    side_sign = 1 if loc[0] >= 0 else -1
    make_cyl(f"{name}_Hub", radius * 0.26, radius * 0.22, width * 0.18, 14, (side_sign * width * 0.42, 0, 0), (0, math.radians(90), 0), mat=hub_mat, parent=root, col=col)
    for k in range(5):
        a = 2.0 * math.pi * k / 5.0
        make_sphere(f"{name}_Lug_{k}", radius * 0.088, (0.6, 1.0, 1.0), (side_sign * width * 0.42, math.cos(a) * radius * 0.38, math.sin(a) * radius * 0.38), mat=hub_mat, parent=root, col=col)
    return root


def add_signature_kart_prop(racer_id, parent, col, mats):
    """Named Special_Prop pivots so Three.js animates spinning GPU fans, pulsing halos, rising coffee steam & orbiting crystals!"""
    if racer_id == "jensen_huang":
        make_box("RTX_Shroud", (1.00, 0.48, 0.34), (0, -0.84, 0.72), (math.radians(14), 0, 0), mat=mats["dark_metal"], parent=parent, col=col, bevel=0.03)
        for idx, sx in enumerate((-0.25, 0.25)):
            make_torus(f"RTX_FanRing_{idx}", 0.165, 0.028, 20, 10, (sx, -0.88, 0.91), (math.radians(14), 0, 0), mat=mats["glow"], parent=parent, col=col)
            fan_pivot = bpy.data.objects.new(f"Special_Fan_{idx}", None)
            fan_pivot.location = (sx, -0.88, 0.91)
            fan_pivot.rotation_euler = (math.radians(14), 0, 0)
            link_to(fan_pivot, parent, col)
            make_cyl(f"RTX_Hub_{idx}", 0.055, 0.055, 0.05, 12, (0, 0, 0), mat=mats["chrome"], parent=fan_pivot, col=col)
            for b in range(5):
                ba = 2.0 * math.pi * b / 5.0
                make_box(f"RTX_Blade_{idx}_{b}", (0.14, 0.042, 0.018), (math.cos(ba) * 0.085, math.sin(ba) * 0.085, 0), (0, math.radians(18), ba), mat=mats["chrome"], parent=fan_pivot, col=col, bevel=0.004)
        make_box("RTX_NoseBadge", (0.36, 0.08, 0.11), (0, 1.10, 0.56), mat=mats["glow"], parent=parent, col=col, bevel=0.015)

    elif racer_id == "tibo":
        mug_x, mug_y, mug_z = 0.32, -0.82, 0.80
        make_cyl("Tibo_CoffeeMug", 0.165, 0.175, 0.31, 18, (mug_x, mug_y, mug_z), mat=mats["white"], parent=parent, col=col)
        make_cyl("Tibo_CoffeeLiquid", 0.15, 0.15, 0.04, 16, (mug_x, mug_y, mug_z + 0.14), mat=mats["coffee"], parent=parent, col=col)
        make_torus("Tibo_MugHandle", 0.095, 0.026, 16, 8, (mug_x + 0.17, mug_y, mug_z), (math.radians(90), 0, 0), mat=mats["white"], parent=parent, col=col)
        steam_pivot = bpy.data.objects.new("Special_Prop", None)
        steam_pivot.location = (mug_x, mug_y, mug_z + 0.30)
        link_to(steam_pivot, parent, col)
        make_sphere("Tibo_Steam1", 0.068, (1, 1, 1.25), (-0.03, 0, 0.0), mat=mats["glow"], parent=steam_pivot, col=col)
        make_sphere("Tibo_Steam2", 0.052, (1, 1, 1.25), (0.05, -0.04, 0.12), mat=mats["glow"], parent=steam_pivot, col=col)
        make_box("Tibo_TerminalBody", (0.40, 0.08, 0.29), (-0.24, -0.84, 0.84), (math.radians(-12), 0, math.radians(15)), mat=mats["dark_metal"], parent=parent, col=col, bevel=0.015)
        make_box("Tibo_TerminalScreen", (0.34, 0.03, 0.22), (-0.23, -0.80, 0.84), (math.radians(-12), 0, math.radians(15)), mat=mats["glow"], parent=parent, col=col, bevel=0.005)

    elif racer_id == "sam_altman":
        swirl_pivot = bpy.data.objects.new("Special_Prop", None)
        swirl_pivot.location = (0, 0.96, 0.62)
        swirl_pivot.rotation_euler = (math.radians(-10), 0, 0)
        link_to(swirl_pivot, parent, col)
        for k in range(6):
            a = 2.0 * math.pi * k / 6.0
            make_capsule(f"Sam_Swirl_{k}", 0.032, 0.14, (math.cos(a) * 0.11, math.sin(a) * 0.11, 0), (math.radians(90), 0, a + 0.5), mat=mats["glow"], parent=swirl_pivot, col=col)
        make_box("Sam_Backpack", (0.44, 0.22, 0.42), (0, -0.64, 0.78), (math.radians(-12), 0, 0), mat=mats["accent"], parent=parent, col=col, bevel=0.07, subsurf=1)
        make_box("Sam_BackPocket", (0.32, 0.08, 0.18), (0, -0.76, 0.68), (math.radians(-12), 0, 0), mat=mats["secondary"], parent=parent, col=col, bevel=0.03)

    elif racer_id == "dario_amodei":
        star_pivot = bpy.data.objects.new("Special_Prop", None)
        star_pivot.location = (0, -0.96, 0.94)
        link_to(star_pivot, parent, col)
        for k in range(8):
            a = 2.0 * math.pi * k / 8.0
            make_capsule(f"Dario_Ray_{k}", 0.028, 0.27, (math.cos(a) * 0.14, 0, math.sin(a) * 0.14), (0, a, 0), mat=mats["glow"], parent=star_pivot, col=col)
        make_sphere("Dario_StarCore", 0.095, (1, 0.6, 1), (0, 0, 0), mat=mats["accent"], parent=star_pivot, col=col)

    elif racer_id == "demis_hassabis":
        make_sphere("Demis_WhiteStone", 0.16, (1.0, 1.0, 0.45), (-0.34, -1.04, 1.04), mat=mats["white"], parent=parent, col=col)
        make_sphere("Demis_BlackStone", 0.16, (1.0, 1.0, 0.45), (0.34, -1.04, 1.04), mat=mats["dark_metal"], parent=parent, col=col)
        trophy_pivot = bpy.data.objects.new("Special_Prop", None)
        trophy_pivot.location = (0, -1.04, 1.12)
        link_to(trophy_pivot, parent, col)
        make_cyl("Demis_Trophy", 0.08, 0.14, 0.24, 12, (0, 0, 0), mat=mats["glow"], parent=trophy_pivot, col=col)

    elif racer_id == "andrej_karpathy":
        nn_pivot = bpy.data.objects.new("Special_Prop", None)
        nn_pivot.location = (0, -0.88, 1.02)
        link_to(nn_pivot, parent, col)
        make_box("Andrej_NNFrame", (0.36, 0.36, 0.36), (0, 0, 0), (math.radians(18), math.radians(22), math.radians(30)), mat=mats["glow"], parent=nn_pivot, col=col, bevel=0.04)
        for dx in (-0.18, 0.18):
            for dz in (-0.18, 0.18):
                make_sphere(f"Andrej_Node_{dx}_{dz}", 0.055, (1, 1, 1), (dx, 0, dz), mat=mats["accent"], parent=nn_pivot, col=col)

    elif racer_id == "yann_lecun":
        tricolor_cols = [
            make_mat("Mat_FR_Blue", (0.06, 0.25, 0.85), 0.28),
            make_mat("Mat_FR_White", (0.96, 0.96, 0.98), 0.28),
            make_mat("Mat_FR_Red", (0.90, 0.14, 0.16), 0.28),
        ]
        for idx, m in enumerate(tricolor_cols):
            make_box(f"Yann_Tricolor_{idx}", (0.34, 0.24, 0.08), ((idx - 1) * 0.34, -0.96, 0.90), (math.radians(8), 0, 0), mat=m, parent=parent, col=col, bevel=0.015)
        for sx in (-0.34, 0.34):
            make_cyl(f"Yann_WingPost_{sx}", 0.036, 0.036, 0.32, 10, (sx, -0.94, 0.72), mat=mats["chrome"], parent=parent, col=col)

    elif racer_id == "ilya_sutskever":
        halo_pivot = bpy.data.objects.new("Special_Prop", None)
        halo_pivot.location = (0, -0.86, 1.04)
        link_to(halo_pivot, parent, col)
        make_torus("Ilya_HaloRing", 0.44, 0.05, 28, 12, (0, 0, 0), (math.radians(78), 0, 0), mat=mats["glow"], parent=halo_pivot, col=col)
        make_sphere("Ilya_CoreOrb", 0.135, (1, 1, 1), (0, 0, 0), mat=mats["accent"], parent=halo_pivot, col=col)

    elif racer_id == "elon_musk":
        x_pivot = bpy.data.objects.new("Special_Prop", None)
        x_pivot.location = (0, -0.96, 0.98)
        link_to(x_pivot, parent, col)
        make_box("Elon_X1", (0.095, 0.10, 0.74), (0, 0, 0), (0, math.radians(38), 0), mat=mats["glow"], parent=x_pivot, col=col, bevel=0.015)
        make_box("Elon_X2", (0.095, 0.10, 0.74), (0, 0, 0), (0, math.radians(-38), 0), mat=mats["glow"], parent=x_pivot, col=col, bevel=0.015)

    elif racer_id == "fei_fei_li":
        prism_pivot = bpy.data.objects.new("Special_Prop", None)
        prism_pivot.location = (0, -1.04, 1.22)
        link_to(prism_pivot, parent, col)
        bm = bmesh.new()
        verts = [
            bm.verts.new((0, 0, 0.25)), bm.verts.new((0, 0, -0.25)),
            bm.verts.new((0.19, 0, 0)), bm.verts.new((-0.19, 0, 0)),
            bm.verts.new((0, 0.19, 0)), bm.verts.new((0, -0.19, 0)),
        ]
        for f in ((0, 2, 4), (0, 4, 3), (0, 3, 5), (0, 5, 2), (1, 4, 2), (1, 3, 4), (1, 5, 3), (1, 2, 5)):
            bm.faces.new([verts[i] for i in f])
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        create_mesh_obj("FeiFei_Prism", bm, mats["glow"], prism_pivot, col, (0, 0, 0), smooth=False)
        make_torus("FeiFei_Orbit", 0.32, 0.026, 24, 10, (0, 0, 0), (math.radians(28), math.radians(22), 0), mat=mats["accent"], parent=prism_pivot, col=col)


def build_driver(cfg, parent, col, mats):
    """Build v2.0 animated cartoon AI personality with Driver_Body, Driver_Head, Arm_L & Arm_R pivots!"""
    skin_mat = make_mat(f"Skin_{cfg['id']}", cfg["skin"], roughness=0.45)
    outfit_mat = make_mat(f"Outfit_{cfg['id']}", cfg["outfit"], roughness=0.48, metallic=cfg.get("outfit_metal", 0.0), coat=cfg.get("outfit_coat", 0.0))
    outfit2_mat = make_mat(f"Outfit2_{cfg['id']}", cfg["outfit2"], roughness=0.42)
    hair_mat = make_mat(f"Hair_{cfg['id']}", cfg["hair_color"], roughness=0.40)
    eye_white = make_mat("EyeWhite", (0.98, 0.98, 0.99), roughness=0.10, coat=0.7)
    iris_mat = make_mat(f"Iris_{cfg['id']}", cfg.get("eye_color", (0.16, 0.34, 0.62)), roughness=0.08, coat=0.85)
    pupil_mat = make_mat("EyePupil", (0.02, 0.02, 0.03), roughness=0.04, coat=1.0)
    glove_mat = make_mat(f"Glove_{cfg['id']}", cfg.get("glove_color", (0.95, 0.95, 0.96)), roughness=0.38)
    mouth_mat = make_mat("SmileWhite", (0.98, 0.96, 0.94), roughness=0.16)
    lip_mat = make_mat("SmileInner", (0.72, 0.16, 0.22), roughness=0.42)

    # DRIVER BODY ROOT (pivots at seat base so driver leans into corners, breathes & bounces!)
    body_root = bpy.data.objects.new("Driver_Body", None)
    body_root.location = (0, -0.20, 0.54)
    link_to(body_root, parent, col)

    # Torso
    make_sphere(f"{cfg['id']}_Torso", 0.255, (1.14, 0.88, 1.34), (0, 0, 0.28), (math.radians(8), 0, 0), mat=outfit_mat, parent=body_root, col=col)

    if cfg.get("jacket_lapels"):
        for side in (-1, 1):
            make_box(f"{cfg['id']}_Lapel_{side}", (0.115, 0.08, 0.25), (side * 0.13, 0.18, 0.38), (math.radians(10), math.radians(-side * 16), math.radians(side * 18)), mat=outfit2_mat, parent=body_root, col=col, bevel=0.02)
        if cfg["id"] == "jensen_huang":
            make_box("Jensen_Zipper", (0.032, 0.04, 0.34), (0.03, 0.23, 0.30), (math.radians(8), math.radians(-10), 0), mat=mats["chrome"], parent=body_root, col=col, bevel=0.008)
    elif cfg.get("scarf"):
        make_torus(f"{cfg['id']}_Scarf", 0.18, 0.056, 20, 10, (0, 0.03, 0.52), (math.radians(8), 0, 0), mat=outfit2_mat, parent=body_root, col=col)
    else:
        make_torus(f"{cfg['id']}_Collar", 0.165, 0.05, 18, 10, (0, 0.02, 0.52), (math.radians(12), 0, 0), mat=outfit2_mat, parent=body_root, col=col)

    # INDEPENDENT SHOULDER ARM PIVOTS (Arm_L, Arm_R) so racers can WAVE & FIST-PUMP in menus & victory!
    for arm_name, side in (("Arm_L", -1), ("Arm_R", 1)):
        arm_pivot = bpy.data.objects.new(arm_name, None)
        arm_pivot.location = (side * 0.27, 0.03, 0.42)
        link_to(arm_pivot, body_root, col)
        make_sphere(f"{cfg['id']}_Shoulder_{side}", 0.105, (1, 1, 1), (0, 0, 0), mat=outfit_mat, parent=arm_pivot, col=col)
        make_capsule(f"{cfg['id']}_ArmSeg_{side}", 0.072, 0.28, (-side * 0.03, 0.18, -0.08), (math.radians(74), 0, math.radians(side * 18)), mat=outfit_mat, parent=arm_pivot, col=col)
        make_sphere(f"{cfg['id']}_Glove_{side}", 0.09, (0.95, 1.15, 0.92), (-side * 0.105, 0.38, -0.15), mat=glove_mat, parent=arm_pivot, col=col)

    # Neck
    make_cyl(f"{cfg['id']}_Neck", 0.085, 0.095, 0.14, 14, (0, 0.03, 0.58), mat=skin_mat, parent=body_root, col=col)

    # HEAD ROOT
    head_root = bpy.data.objects.new("Driver_Head", None)
    head_root.location = (0, 0.04, 0.81)
    link_to(head_root, body_root, col)

    # Sculpted Mario Kart World oversized expressive head
    make_sphere(f"{cfg['id']}_HeadMesh", 0.252, (0.96, 1.00, 1.08), (0, 0, 0), mat=skin_mat, parent=head_root, col=col)
    make_sphere(f"{cfg['id']}_Nose", 0.050, (0.85, 1.18, 0.85), (0, 0.242, -0.025), mat=skin_mat, parent=head_root, col=col)
    for side in (-1, 1):
        make_sphere(f"{cfg['id']}_Ear_{side}", 0.056, (0.55, 0.85, 1.15), (side * 0.242, -0.01, -0.01), mat=skin_mat, parent=head_root, col=col)

    # Expressive glossy cartoon eyes + dual specular catchlights + warm eyelids!
    for side in (-1, 1):
        ex, ey, ez = side * 0.094, 0.212, 0.032
        make_sphere(f"{cfg['id']}_EyeW_{side}", 0.054, (0.94, 0.55, 1.14), (ex, ey, ez), (0, 0, math.radians(-side * 12)), mat=eye_white, parent=head_root, col=col)
        make_sphere(f"{cfg['id']}_Iris_{side}", 0.036, (0.92, 0.45, 1.08), (ex + side * 0.004, ey + 0.020, ez), mat=iris_mat, parent=head_root, col=col)
        make_sphere(f"{cfg['id']}_Pupil_{side}", 0.021, (0.90, 0.45, 1.05), (ex + side * 0.005, ey + 0.029, ez), mat=pupil_mat, parent=head_root, col=col)
        make_sphere(f"{cfg['id']}_SparkleA_{side}", 0.012, (1, 0.5, 1), (ex + side * 0.016, ey + 0.033, ez + 0.019), mat=eye_white, parent=head_root, col=col)
        make_sphere(f"{cfg['id']}_SparkleB_{side}", 0.006, (1, 0.5, 1), (ex - side * 0.010, ey + 0.033, ez - 0.014), mat=eye_white, parent=head_root, col=col)
        brow_tilt = cfg.get("brow_tilt", 6)
        make_capsule(f"{cfg['id']}_Brow_{side}", 0.019, 0.072, (ex, ey + 0.019, ez + 0.076), (0, math.radians(90 - side * brow_tilt), math.radians(-side * 14)), mat=hair_mat, parent=head_root, col=col)

    if cfg["id"] == "tibo":
        bag_mat = make_mat("Tibo_Bags", (0.72, 0.50, 0.48), roughness=0.55)
        for side in (-1, 1):
            make_capsule(f"Tibo_Bag_{side}", 0.013, 0.052, (side * 0.094, 0.222, -0.024), (0, math.radians(90), math.radians(-side * 12)), mat=bag_mat, parent=head_root, col=col)

    blush_mat = make_mat(f"Blush_{cfg['id']}", (0.98, 0.54, 0.50), roughness=0.50)
    for side in (-1, 1):
        make_sphere(f"{cfg['id']}_Cheek_{side}", 0.048, (1.15, 0.32, 0.72), (side * 0.148, 0.202, -0.048), (0, 0, math.radians(-side * 28)), mat=blush_mat, parent=head_root, col=col)

    make_sphere(f"{cfg['id']}_MouthBack", 0.066, (1.38, 0.42, 0.54), (0, 0.220, -0.108), (math.radians(-10), 0, 0), mat=lip_mat, parent=head_root, col=col)
    make_sphere(f"{cfg['id']}_Teeth", 0.054, (1.30, 0.34, 0.30), (0, 0.234, -0.098), mat=mouth_mat, parent=head_root, col=col)

    if cfg.get("glasses"):
        g_mat = make_mat(f"GlassFrame_{cfg['id']}", cfg.get("glasses_color", (0.08, 0.09, 0.11)), roughness=0.20, metallic=0.65)
        for side in (-1, 1):
            make_torus(f"{cfg['id']}_Frame_{side}", 0.064, 0.011, 18, 8, (side * 0.097, 0.248, 0.032), (math.radians(90), 0, math.radians(-side * 8)), mat=g_mat, parent=head_root, col=col)
            make_capsule(f"{cfg['id']}_Temple_{side}", 0.009, 0.20, (side * 0.188, 0.11, 0.032), (math.radians(90), 0, math.radians(-side * 18)), mat=g_mat, parent=head_root, col=col)
        make_capsule(f"{cfg['id']}_Bridge", 0.010, 0.044, (0, 0.254, 0.038), (0, math.radians(90), 0), mat=g_mat, parent=head_root, col=col)

    if cfg.get("beard"):
        beard_mat = make_mat(f"Beard_{cfg['id']}", cfg.get("beard_color", cfg["hair_color"]), roughness=0.55)
        make_sphere(f"{cfg['id']}_BeardChin", 0.165, (1.10, 0.72, 0.85), (0, 0.125, -0.170), mat=beard_mat, parent=head_root, col=col)
        for side in (-1, 1):
            make_sphere(f"{cfg['id']}_BeardJaw_{side}", 0.098, (0.85, 1.15, 0.92), (side * 0.155, 0.06, -0.11), mat=beard_mat, parent=head_root, col=col)
            make_capsule(f"{cfg['id']}_Stache_{side}", 0.026, 0.068, (side * 0.054, 0.235, -0.070), (0, math.radians(90 + side * 14), math.radians(-side * 16)), mat=beard_mat, parent=head_root, col=col)

    hair_style = cfg["hair_style"]
    if hair_style == "curly_afro":
        curl_spots = [
            (0, -0.02, 0.24, 0.145), (-0.14, 0.05, 0.21, 0.125), (0.14, 0.05, 0.21, 0.125),
            (-0.08, 0.14, 0.20, 0.115), (0.08, 0.14, 0.20, 0.115), (0, 0.17, 0.18, 0.105),
            (-0.21, -0.02, 0.14, 0.115), (0.21, -0.02, 0.14, 0.115),
            (-0.18, -0.14, 0.13, 0.125), (0.18, -0.14, 0.13, 0.125), (0, -0.18, 0.16, 0.135),
            (-0.11, -0.21, 0.04, 0.115), (0.11, -0.21, 0.04, 0.115), (0, -0.22, -0.02, 0.125),
        ]
        for idx, (cx, cy, cz, cr) in enumerate(curl_spots):
            make_sphere(f"{cfg['id']}_Curl_{idx}", cr, (1.05, 0.95, 1.0), (cx, cy, cz), mat=hair_mat, parent=head_root, col=col)
    elif hair_style == "long_wavy":
        make_sphere(f"{cfg['id']}_HairCap", 0.264, (1.02, 1.04, 0.96), (0, -0.03, 0.08), mat=hair_mat, parent=head_root, col=col)
        for side in (-1, 1):
            make_capsule(f"{cfg['id']}_Bang_{side}", 0.070, 0.19, (side * 0.14, 0.14, 0.16), (math.radians(48), math.radians(side * 24), math.radians(-side * 20)), mat=hair_mat, parent=head_root, col=col)
            make_capsule(f"{cfg['id']}_SideLock1_{side}", 0.074, 0.28, (side * 0.22, -0.04, -0.02), (math.radians(-14), math.radians(side * 12), 0), mat=hair_mat, parent=head_root, col=col)
            make_capsule(f"{cfg['id']}_SideLock2_{side}", 0.070, 0.30, (side * 0.19, -0.16, -0.08), (math.radians(-24), math.radians(side * 10), 0), mat=hair_mat, parent=head_root, col=col)
        for bx in (-0.11, 0.0, 0.11):
            make_capsule(f"{cfg['id']}_BackLock_{bx}", 0.080, 0.32, (bx, -0.22, -0.08), (math.radians(-28), 0, 0), mat=hair_mat, parent=head_root, col=col)
    elif hair_style == "bob":
        make_sphere(f"{cfg['id']}_HairCap", 0.268, (1.03, 1.04, 0.98), (0, -0.025, 0.07), mat=hair_mat, parent=head_root, col=col)
        make_sphere(f"{cfg['id']}_BobBang", 0.145, (1.4, 0.65, 0.68), (-0.05, 0.16, 0.17), (0, 0, math.radians(-16)), mat=hair_mat, parent=head_root, col=col)
        for side in (-1, 1):
            make_sphere(f"{cfg['id']}_BobSide_{side}", 0.125, (0.75, 1.15, 1.55), (side * 0.215, -0.05, -0.04), mat=hair_mat, parent=head_root, col=col)
        make_sphere(f"{cfg['id']}_BobBack", 0.205, (1.15, 0.72, 1.25), (0, -0.17, -0.05), mat=hair_mat, parent=head_root, col=col)
    elif hair_style == "swept_back":
        make_sphere(f"{cfg['id']}_HairCap", 0.258, (0.99, 1.04, 0.88), (0, -0.03, 0.09), mat=hair_mat, parent=head_root, col=col)
        make_sphere(f"{cfg['id']}_HairWave", 0.165, (1.35, 1.25, 0.72), (0.02, 0.08, 0.21), (math.radians(-18), 0, math.radians(-10)), mat=hair_mat, parent=head_root, col=col)
        for side in (-1, 1):
            make_capsule(f"{cfg['id']}_HairSide_{side}", 0.056, 0.15, (side * 0.215, -0.02, 0.08), (math.radians(80), 0, math.radians(side * 10)), mat=hair_mat, parent=head_root, col=col)
    elif hair_style == "tousled":
        make_sphere(f"{cfg['id']}_HairCap", 0.256, (1.00, 1.03, 0.90), (0, -0.025, 0.085), mat=hair_mat, parent=head_root, col=col)
        for idx, (tx, ty, tz, r) in enumerate([(-0.08, 0.16, 0.20, 0.088), (0.04, 0.17, 0.21, 0.098), (0.14, 0.11, 0.19, 0.078), (-0.01, 0.07, 0.24, 0.092)]):
            make_sphere(f"{cfg['id']}_Tuft_{idx}", r, (1.1, 1.25, 0.78), (tx, ty, tz), mat=hair_mat, parent=head_root, col=col)
    elif hair_style != "bald":
        make_sphere(f"{cfg['id']}_HairCap", 0.254, (0.99, 1.02, 0.86), (0, -0.03, 0.09), mat=hair_mat, parent=head_root, col=col)
        make_sphere(f"{cfg['id']}_HairFront", 0.135, (1.35, 0.85, 0.65), (0.03, 0.12, 0.20), (math.radians(-10), 0, 0), mat=hair_mat, parent=head_root, col=col)


RACERS = [
    {"id": "sam_altman", "style": "roadster", "primary": (0.95, 0.97, 0.98), "secondary": (0.06, 0.68, 0.56), "accent": (0.12, 0.86, 0.72), "glow": (0.15, 1.0, 0.82), "rim": (0.06, 0.72, 0.58), "skin": (0.96, 0.78, 0.66), "hair_color": (0.42, 0.30, 0.19), "hair_style": "tousled", "eye_color": (0.18, 0.52, 0.88), "outfit": (0.15, 0.17, 0.21), "outfit2": (0.08, 0.68, 0.56), "glove_color": (0.95, 0.96, 0.98)},
    {"id": "tibo", "style": "cyber", "primary": (0.11, 0.13, 0.22), "secondary": (0.28, 0.20, 0.72), "accent": (0.0, 0.92, 1.0), "glow": (0.18, 0.95, 1.0), "rim": (0.05, 0.85, 0.96), "skin": (0.95, 0.77, 0.65), "hair_color": (0.26, 0.16, 0.10), "hair_style": "long_wavy", "eye_color": (0.22, 0.38, 0.56), "outfit": (0.12, 0.14, 0.19), "outfit2": (0.28, 0.22, 0.72), "glove_color": (0.18, 0.86, 0.95), "brow_tilt": 10},
    {"id": "dario_amodei", "style": "roadster", "primary": (0.85, 0.43, 0.28), "secondary": (0.96, 0.91, 0.82), "accent": (0.98, 0.66, 0.32), "glow": (1.0, 0.76, 0.36), "rim": (0.95, 0.62, 0.30), "skin": (0.94, 0.74, 0.61), "hair_color": (0.11, 0.08, 0.07), "hair_style": "curly_afro", "eye_color": (0.25, 0.18, 0.12), "outfit": (0.14, 0.18, 0.26), "outfit2": (0.88, 0.48, 0.32), "glove_color": (0.96, 0.91, 0.82), "jacket_lapels": True},
    {"id": "jensen_huang", "style": "beast", "primary": (0.10, 0.11, 0.13), "secondary": (0.18, 0.20, 0.22), "accent": (0.46, 0.86, 0.04), "glow": (0.48, 0.96, 0.04), "rim": (0.46, 0.88, 0.05), "skin": (0.94, 0.76, 0.62), "hair_color": (0.76, 0.78, 0.82), "hair_style": "swept_back", "eye_color": (0.16, 0.14, 0.12), "outfit": (0.06, 0.06, 0.07), "outfit2": (0.12, 0.12, 0.14), "outfit_coat": 0.65, "jacket_lapels": True, "glasses": True, "glasses_color": (0.18, 0.20, 0.24), "glove_color": (0.08, 0.09, 0.10), "brow_tilt": 10},
    {"id": "demis_hassabis", "style": "aero", "primary": (0.08, 0.38, 0.92), "secondary": (0.16, 0.74, 0.98), "accent": (0.98, 0.78, 0.16), "glow": (0.28, 0.84, 1.0), "rim": (0.98, 0.78, 0.18), "skin": (0.93, 0.74, 0.60), "hair_color": (0.12, 0.10, 0.09), "hair_style": "neat", "eye_color": (0.20, 0.16, 0.12), "outfit": (0.10, 0.16, 0.30), "outfit2": (0.92, 0.94, 0.98), "jacket_lapels": True, "glasses": True, "glasses_color": (0.08, 0.10, 0.14), "glove_color": (0.96, 0.96, 0.98)},
    {"id": "andrej_karpathy", "style": "pod", "primary": (0.98, 0.42, 0.08), "secondary": (0.16, 0.19, 0.25), "accent": (1.0, 0.76, 0.12), "glow": (1.0, 0.56, 0.10), "rim": (1.0, 0.68, 0.12), "skin": (0.96, 0.78, 0.66), "hair_color": (0.30, 0.21, 0.14), "hair_style": "neat", "eye_color": (0.20, 0.42, 0.68), "outfit": (0.28, 0.31, 0.36), "outfit2": (0.98, 0.46, 0.10), "glove_color": (0.16, 0.19, 0.24)},
    {"id": "yann_lecun", "style": "beast", "primary": (0.06, 0.42, 0.95), "secondary": (0.94, 0.95, 0.98), "accent": (0.92, 0.16, 0.22), "glow": (0.24, 0.68, 1.0), "rim": (0.95, 0.96, 0.98), "skin": (0.95, 0.75, 0.63), "hair_color": (0.58, 0.56, 0.54), "beard_color": (0.52, 0.50, 0.48), "hair_style": "neat", "beard": True, "glasses": True, "glasses_color": (0.12, 0.14, 0.18), "eye_color": (0.20, 0.36, 0.52), "outfit": (0.14, 0.20, 0.36), "outfit2": (0.90, 0.18, 0.22), "scarf": True, "glove_color": (0.94, 0.95, 0.98)},
    {"id": "ilya_sutskever", "style": "pod", "primary": (0.10, 0.10, 0.15), "secondary": (0.96, 0.94, 0.88), "accent": (0.98, 0.78, 0.22), "glow": (1.0, 0.86, 0.38), "rim": (0.98, 0.80, 0.24), "skin": (0.96, 0.79, 0.68), "hair_color": (0.28, 0.22, 0.18), "hair_style": "bald", "eye_color": (0.24, 0.42, 0.58), "outfit": (0.07, 0.07, 0.09), "outfit2": (0.09, 0.09, 0.11), "glove_color": (0.98, 0.82, 0.28)},
    {"id": "elon_musk", "style": "cyber", "primary": (0.72, 0.75, 0.80), "secondary": (0.10, 0.11, 0.14), "accent": (0.96, 0.98, 1.0), "glow": (0.88, 0.96, 1.0), "rim": (0.15, 0.17, 0.20), "primary_metal": 0.72, "skin": (0.95, 0.78, 0.66), "hair_color": (0.22, 0.16, 0.12), "hair_style": "swept_back", "eye_color": (0.26, 0.42, 0.48), "outfit": (0.08, 0.08, 0.10), "outfit2": (0.22, 0.24, 0.28), "jacket_lapels": True, "glove_color": (0.12, 0.13, 0.16), "brow_tilt": 12},
    {"id": "fei_fei_li", "style": "aero", "primary": (0.86, 0.16, 0.58), "secondary": (0.96, 0.94, 0.98), "accent": (0.36, 0.24, 0.95), "glow": (1.0, 0.36, 0.82), "rim": (0.96, 0.94, 0.98), "skin": (0.96, 0.79, 0.66), "hair_color": (0.08, 0.07, 0.09), "hair_style": "bob", "eye_color": (0.14, 0.11, 0.10), "outfit": (0.22, 0.14, 0.42), "outfit2": (0.92, 0.24, 0.62), "scarf": True, "glove_color": (0.98, 0.95, 0.98)},
]


def build_single_racer(cfg, col, offset=(0, 0, 0)):
    root = bpy.data.objects.new(f"Racer_{cfg['id']}", None)
    root.location = offset
    link_to(root, None, col)

    primary_mat = make_mat(f"KartPrim_{cfg['id']}", cfg["primary"], roughness=0.20, metallic=cfg.get("primary_metal", 0.16), coat=0.82)
    secondary_mat = make_mat(f"KartSec_{cfg['id']}", cfg["secondary"], roughness=0.26, metallic=0.14, coat=0.6)
    accent_mat = make_mat(f"KartAcc_{cfg['id']}", cfg["accent"], roughness=0.24, metallic=0.28, coat=0.65)
    glow_mat = make_mat(f"KartGlow_{cfg['id']}", cfg["glow"], roughness=0.16, emission=cfg["glow"], emission_strength=2.5)
    trim_mat = make_mat("KartDarkTrim", (0.10, 0.11, 0.14), roughness=0.42, metallic=0.38)
    tire_mat = make_mat("KartTireRubber", (0.09, 0.095, 0.11), roughness=0.78, metallic=0.02)
    rim_mat = make_mat(f"KartRim_{cfg['id']}", cfg["rim"], roughness=0.22, metallic=0.48, coat=0.65)
    chrome_mat = make_mat("KartChrome", (0.86, 0.89, 0.93), roughness=0.14, metallic=0.94)
    glass_mat = make_mat("KartGlass", (0.55, 0.86, 1.0), roughness=0.06, metallic=0.1, coat=1.0, alpha=0.52)
    white_mat = make_mat("PropWhite", (0.96, 0.96, 0.98), roughness=0.24, coat=0.5)
    coffee_mat = make_mat("PropCoffee", (0.18, 0.09, 0.04), roughness=0.12, coat=0.8)

    mats = {"primary": primary_mat, "secondary": secondary_mat, "accent": accent_mat, "glow": glow_mat, "dark_metal": trim_mat, "chrome": chrome_mat, "white": white_mat, "coffee": coffee_mat}

    make_rounded_wedge_chassis(cfg["id"], cfg["style"], primary_mat, secondary_mat, accent_mat, trim_mat, glow_mat, chrome_mat, glass_mat, root, col)

    r_front, w_front = 0.29, 0.25
    r_rear, w_rear = 0.34, 0.32
    make_wheel("Wheel_FL", (-0.70, 0.78, r_front), r_front, w_front, tire_mat, rim_mat, chrome_mat, root, col)
    make_wheel("Wheel_FR", (0.70, 0.78, r_front), r_front, w_front, tire_mat, rim_mat, chrome_mat, root, col)
    make_wheel("Wheel_RL", (-0.76, -0.78, r_rear), r_rear, w_rear, tire_mat, rim_mat, chrome_mat, root, col)
    make_wheel("Wheel_RR", (0.76, -0.78, r_rear), r_rear, w_rear, tire_mat, rim_mat, chrome_mat, root, col)

    add_signature_kart_prop(cfg["id"], root, col, mats)
    build_driver(cfg, root, col, mats)
    return root


def select_hierarchy(obj):
    obj.select_set(True)
    for ch in obj.children:
        select_hierarchy(ch)


def export_racer_glb(root, filepath):
    bpy.ops.object.select_all(action="DESELECT")
    orig_loc = root.location.copy()
    root.location = (0, 0, 0)
    bpy.context.view_layer.update()
    select_hierarchy(root)
    bpy.context.view_layer.objects.active = root
    bpy.ops.export_scene.gltf(filepath=filepath, export_format="GLB", use_selection=True, export_apply=True, export_yup=True, export_materials="EXPORT")
    root.location = orig_loc
    bpy.context.view_layer.update()


def main():
    clear_scene()
    blend_dir = r"C:\Users\Dede\Desktop\Gemini Things\AGI Race\blender"
    os.makedirs(blend_dir, exist_ok=True)
    exported = []
    for idx, cfg in enumerate(RACERS):
        col = bpy.data.collections.new(f"Col_{cfg['id']}")
        bpy.context.scene.collection.children.link(col)
        gx = ((idx % 5) - 2) * 2.8
        gy = 1.8 - (idx // 5) * 3.6
        root = build_single_racer(cfg, col, offset=(gx, gy, 0.0))
        out_path = os.path.join(OUT_DIR, f"{cfg['id']}.glb")
        export_racer_glb(root, out_path)
        exported.append(f"{cfg['id']}.glb ({os.path.getsize(out_path)/1024:.1f} KB)")
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(blend_dir, "agi_race_racers.blend"))
    print("EXPORTED 10 UPGRADED RACERS v2:")
    for line in exported:
        print(" -", line)


if __name__ == "__main__":
    main()
