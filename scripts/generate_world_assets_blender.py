import bpy
import bmesh
import math
import os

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


def make_mat(name, color, roughness=0.34, metallic=0.0, emission=None, emission_strength=0.0, coat=0.0, alpha=1.0):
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


def set_smooth(obj):
    if obj.type == "MESH" and obj.data and len(obj.data.polygons) > 0:
        obj.data.polygons.foreach_set("use_smooth", [True] * len(obj.data.polygons))
        obj.data.update()


def create_obj(name, bm, mat, parent, loc=(0, 0, 0), rot=(0, 0, 0), smooth=True):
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
    if smooth:
        set_smooth(obj)
    return obj


def box(name, size, loc, rot=(0, 0, 0), mat=None, parent=None, bevel=0.06):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    bmesh.ops.scale(bm, vec=size, verts=bm.verts)
    obj = create_obj(name, bm, mat, parent, loc, rot)
    if bevel > 0:
        m = obj.modifiers.new("Bevel", "BEVEL")
        m.width = bevel
        m.segments = 2
    return obj


def sphere(name, r, scale, loc, rot=(0, 0, 0), mat=None, parent=None, segs=16, rings=10):
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=segs, v_segments=rings, radius=r)
    bmesh.ops.scale(bm, vec=scale, verts=bm.verts)
    return create_obj(name, bm, mat, parent, loc, rot)


def cyl(name, r1, r2, depth, loc, rot=(0, 0, 0), mat=None, parent=None, segs=16):
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=segs, radius1=r1, radius2=r2, depth=depth)
    return create_obj(name, bm, mat, parent, loc, rot)


def torus(name, major_r, minor_r, loc, rot=(0, 0, 0), mat=None, parent=None, maj=28, mn=10):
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
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return create_obj(name, bm, mat, parent, loc, rot)


def select_tree(obj):
    obj.select_set(True)
    for c in obj.children:
        select_tree(c)


def export_glb(root, filename):
    bpy.ops.object.select_all(action="DESELECT")
    select_tree(root)
    bpy.context.view_layer.objects.active = root
    path = os.path.join(OUT_DIR, filename)
    bpy.ops.export_scene.gltf(filepath=path, export_format="GLB", use_selection=True, export_apply=True, export_yup=True, export_materials="EXPORT")
    print(f" - {filename} ({os.path.getsize(path)/1024:.1f} KB)")


def build_spaceport_mech():
    """Colossal Mario-Kart-World DK-Spaceport-style friendly AGI Guardian Mech overlooking the viaduct!"""
    clear_scene()
    root = bpy.data.objects.new("SpaceportMech_Root", None)
    bpy.context.scene.collection.objects.link(root)

    cobalt = make_mat("MechCobalt", (0.10, 0.36, 0.92), 0.25, 0.3, coat=0.7)
    white = make_mat("MechWhite", (0.94, 0.96, 0.99), 0.28, 0.1, coat=0.5)
    orange = make_mat("MechOrange", (0.98, 0.42, 0.08), 0.26, 0.2, coat=0.6)
    dark = make_mat("MechDark", (0.10, 0.12, 0.18), 0.45, 0.5)
    visor = make_mat("MechVisor", (0.08, 0.95, 1.0), 0.1, emission=(0.12, 0.96, 1.0), emission_strength=3.5)
    gold = make_mat("MechGold", (1.0, 0.78, 0.16), 0.2, 0.6, emission=(1.0, 0.72, 0.12), emission_strength=1.8)

    # Pedestal & massive muscular legs
    cyl("MechBase", 9.0, 8.2, 3.0, (0, 0, 1.5), mat=dark, parent=root, segs=16)
    for sx in (-3.6, 3.6):
        box(f"MechFoot_{sx}", (3.6, 5.2, 2.0), (sx, 0.6, 3.8), mat=orange, parent=root, bevel=0.35)
        cyl(f"MechLeg_{sx}", 1.8, 2.1, 8.0, (sx, 0, 8.5), mat=cobalt, parent=root, segs=14)
    # Giant cartoon barrel chest + glowing AGI arc-reactor core!
    box("MechTorso", (11.2, 7.2, 10.5), (0, 0, 17.5), mat=cobalt, parent=root, bevel=1.2)
    box("MechChestPlate", (8.2, 1.6, 6.2), (0, 3.6, 18.2), mat=white, parent=root, bevel=0.45)
    torus("MechCoreRing", 2.2, 0.45, (0, 4.4, 18.2), (math.radians(90), 0, 0), visor, root)
    sphere("MechCoreOrb", 1.5, (1, 0.6, 1), (0, 4.3, 18.2), mat=gold, parent=root)

    # Giant cartoon shoulder pauldrons & raised cheering arms!
    for side in (-1, 1):
        sphere(f"MechShoulder_{side}", 3.2, (1.1, 1.0, 1.0), (side * 7.5, 0, 21.5), mat=orange, parent=root)
        cyl(f"MechUpperArm_{side}", 1.65, 1.85, 7.5, (side * 9.5, 1.2, 19.0), (math.radians(-22), math.radians(side * 28), 0), cobalt, root)
        cyl(f"MechForearm_{side}", 2.0, 1.75, 7.0, (side * 11.4, 4.2, 22.8), (math.radians(-48), math.radians(side * 10), 0), white, root)
        sphere(f"MechFist_{side}", 2.35, (1.0, 1.15, 0.95), (side * 11.8, 7.2, 26.2), mat=orange, parent=root)

    # Expressive friendly retro-robot head + giant glowing cyan smile-visor + twin antennae!
    box("MechHead", (6.8, 5.6, 5.4), (0, 0.4, 26.0), mat=white, parent=root, bevel=0.95)
    box("MechVisorScreen", (5.4, 1.2, 2.2), (0, 3.0, 26.3), mat=visor, parent=root, bevel=0.25)
    for sx in (-2.4, 2.4):
        cyl(f"MechAnt_{sx}", 0.28, 0.14, 4.2, (sx, 0, 30.5), (0, math.radians(-sx * 8), 0), orange, root)
        sphere(f"MechAntBall_{sx}", 0.65, (1, 1, 1), (sx * 1.15, 0, 32.6), mat=gold, parent=root)

    export_glb(root, "spaceport_mech.glb")


def build_pagoda_temple():
    """Mario Kart World Sunrise Shrine / AI Pavilion inspired by Cheep Cheep Falls Sunrise!"""
    clear_scene()
    root = bpy.data.objects.new("PagodaShrine_Root", None)
    bpy.context.scene.collection.objects.link(root)

    crimson = make_mat("ShrineRed", (0.88, 0.18, 0.15), 0.36, coat=0.4)
    teal_roof = make_mat("ShrineTeal", (0.12, 0.56, 0.54), 0.32, coat=0.5)
    cream = make_mat("ShrineCream", (0.96, 0.92, 0.84), 0.48)
    stone = make_mat("ShrineStone", (0.58, 0.56, 0.54), 0.78)
    lantern = make_mat("ShrineLantern", (1.0, 0.78, 0.28), 0.2, emission=(1.0, 0.72, 0.22), emission_strength=2.8)
    gold = make_mat("ShrineGold", (1.0, 0.80, 0.18), 0.2, 0.8)

    # Terraced stone foundation
    box("ShrineBase", (13.5, 13.5, 2.6), (0, 0, 1.3), mat=stone, parent=root, bevel=0.25)

    # 3 graceful tiered pavilion floors with curved overhanging teal eaves & glowing paper lanterns!
    tiers = [(0, 9.6, 5.2, 13.8, 3.0), (1, 7.6, 4.6, 11.4, 8.6), (2, 5.6, 4.0, 9.0, 13.6)]
    for idx, w, h, roof_w, base_z in tiers:
        box(f"Core_{idx}", (w, w, h), (0, 0, base_z + h * 0.5), mat=cream, parent=root, bevel=0.12)
        for sx in (-w * 0.52, w * 0.52):
            for sy in (-w * 0.52, w * 0.52):
                cyl(f"Pillar_{idx}_{sx}_{sy}", 0.42, 0.42, h + 0.4, (sx, sy, base_z + h * 0.5), mat=crimson, parent=root, segs=12)
        # Overhanging curved pagoda eave
        box(f"EaveBase_{idx}", (roof_w, roof_w, 0.8), (0, 0, base_z + h + 0.35), mat=crimson, parent=root, bevel=0.14)
        cyl(f"RoofPyr_{idx}", roof_w * 0.72, roof_w * 0.46, 2.0, (0, 0, base_z + h + 1.65), (0, 0, math.radians(45)), teal_roof, root, segs=4)
        # Hanging lanterns at 4 corners!
        for sx in (-roof_w * 0.44, roof_w * 0.44):
            for sy in (-roof_w * 0.44, roof_w * 0.44):
                sphere(f"Lantern_{idx}_{sx}_{sy}", 0.55, (0.9, 0.9, 1.35), (sx, sy, base_z + h - 0.7), mat=lantern, parent=root, segs=10, rings=8)

    # Golden finial spire!
    cyl("Finial", 0.35, 0.12, 3.8, (0, 0, 21.2), mat=gold, parent=root, segs=12)
    sphere("FinialOrb", 0.75, (1, 1, 1), (0, 0, 20.0), mat=gold, parent=root)

    export_glb(root, "pagoda_temple.glb")


def build_stadium_grandstand():
    """Grand Mario Kart World curved stadium grandstand with striped canopy, floodlights & cartoon spectators!"""
    clear_scene()
    root = bpy.data.objects.new("StadiumStand_Root", None)
    bpy.context.scene.collection.objects.link(root)

    white = make_mat("StWhite", (0.95, 0.96, 0.99), 0.35)
    coral = make_mat("StCoral", (0.98, 0.32, 0.24), 0.30, coat=0.4)
    sky = make_mat("StSky", (0.08, 0.62, 0.96), 0.28, coat=0.5)
    dark = make_mat("StDark", (0.14, 0.18, 0.26), 0.45, 0.3)
    lamp = make_mat("StLamp", (1.0, 0.96, 0.78), 0.1, emission=(1.0, 0.95, 0.75), emission_strength=3.2)

    # Stepped stadium seating concrete + brightly colored awning!
    box("StandWall", (34.0, 12.0, 4.0), (0, 0, 2.0), mat=white, parent=root, bevel=0.25)
    for tier in range(5):
        box(f"Tier_{tier}", (33.0, 2.2, 1.4), (0, -3.8 + tier * 1.9, 4.5 + tier * 1.4), mat=dark if tier % 2 == 0 else white, parent=root, bevel=0.1)

    # Striped Mario Kart stadium canopy roof!
    for i in range(9):
        box(f"RoofStripe_{i}", (3.8, 13.5, 0.9), (-15.2 + i * 3.8, 0.8, 14.5), (math.radians(-12), 0, 0), mat=coral if i % 2 == 0 else white, parent=root, bevel=0.1)
    for sx in (-15.5, 0.0, 15.5):
        cyl(f"RoofPillar_{sx}", 0.55, 0.65, 11.0, (sx, 5.5, 9.0), mat=sky, parent=root, segs=12)

    # Iconic Mario Kart twin floodlight towers!
    for sx in (-16.5, 16.5):
        cyl(f"FloodPole_{sx}", 0.45, 0.35, 19.0, (sx, 5.8, 11.0), mat=dark, parent=root, segs=10)
        box(f"FloodHead_{sx}", (3.6, 1.2, 2.2), (sx, 5.2, 20.5), (math.radians(22), 0, 0), mat=dark, parent=root, bevel=0.12)
        for lx in (-1.0, 0.0, 1.0):
            sphere(f"Bulb_{sx}_{lx}", 0.42, (1, 0.5, 1), (sx + lx, 4.5, 20.5), mat=lamp, parent=root, segs=8, rings=6)

    # Colorful cartoon spectator crowd dots across all 5 tiers!
    crowd_mats = [
        make_mat("Crowd0", (0.96, 0.24, 0.30), 0.45),
        make_mat("Crowd1", (1.0, 0.78, 0.14), 0.45),
        make_mat("Crowd2", (0.14, 0.82, 0.46), 0.45),
        make_mat("Crowd3", (0.16, 0.66, 1.0), 0.45),
        make_mat("Crowd4", (0.94, 0.28, 0.84), 0.45),
    ]
    for tier in range(5):
        for c in range(15):
            if (tier * 3 + c) % 4 == 0:
                continue
            sphere(f"Fan_{tier}_{c}", 0.62, (1, 1, 1.15), (-14.0 + c * 2.0, -3.8 + tier * 1.9, 5.7 + tier * 1.4), mat=crowd_mats[(tier * 7 + c) % 5], parent=root, segs=8, rings=6)

    export_glb(root, "stadium_grandstand.glb")


def build_beach_lighthouse():
    """Chunky Mario Kart World coastal red-and-white striped Lighthouse!"""
    clear_scene()
    root = bpy.data.objects.new("Lighthouse_Root", None)
    bpy.context.scene.collection.objects.link(root)

    red = make_mat("LHRed", (0.94, 0.20, 0.18), 0.32, coat=0.45)
    white = make_mat("LHWhite", (0.97, 0.97, 0.99), 0.35, coat=0.35)
    rock = make_mat("LHRock", (0.56, 0.52, 0.48), 0.82)
    beam = make_mat("LHBeacon", (1.0, 0.92, 0.45), 0.1, emission=(1.0, 0.88, 0.35), emission_strength=3.6)

    cyl("RockBase", 7.2, 5.6, 4.0, (0, 0, 2.0), mat=rock, parent=root, segs=12)
    for i in range(6):
        r1 = 4.2 - i * 0.36
        r2 = 4.2 - (i + 1) * 0.36
        cyl(f"LHSeg_{i}", r1, r2, 3.6, (0, 0, 5.8 + i * 3.6), mat=red if i % 2 == 0 else white, parent=root, segs=18)
    cyl("LHBalcony", 2.8, 2.6, 0.9, (0, 0, 25.8), mat=red, parent=root, segs=18)
    cyl("LHLamp", 1.8, 1.8, 3.2, (0, 0, 27.8), mat=beam, parent=root, segs=16)
    cyl("LHDome", 2.5, 0.15, 3.4, (0, 0, 31.1), mat=red, parent=root, segs=18)

    export_glb(root, "beach_lighthouse.glb")


def build_canyon_arch():
    """Warm Mario Kart World Red-Rock Natural Canyon Archway spanning over the track!"""
    clear_scene()
    root = bpy.data.objects.new("CanyonArch_Root", None)
    bpy.context.scene.collection.objects.link(root)

    terra = make_mat("CanyonTerra", (0.82, 0.38, 0.22), 0.82)
    ochre = make_mat("CanyonOchre", (0.92, 0.56, 0.28), 0.80)

    # Massive chunky stylized red-rock boulders forming a dramatic drive-through canyon arch (28m span!)
    pts = [
        (-16.5, 0, 3.5, 5.2, 1.2, 1.5, terra),
        (-15.5, 0, 10.5, 4.8, 1.1, 1.4, ochre),
        (-12.5, 0, 17.5, 4.6, 1.0, 1.1, terra),
        (-6.5, 0, 21.8, 5.0, 1.4, 0.9, ochre),
        (0.0, 0, 23.0, 5.6, 1.6, 0.85, terra),
        (6.5, 0, 21.8, 5.0, 1.4, 0.9, ochre),
        (12.5, 0, 17.5, 4.6, 1.0, 1.1, terra),
        (15.5, 0, 10.5, 4.8, 1.1, 1.4, ochre),
        (16.5, 0, 3.5, 5.2, 1.2, 1.5, terra),
    ]
    for i, (x, y, z, r, sx, sz, m) in enumerate(pts):
        sphere(f"Rock_{i}", r, (sx, 1.15, sz), (x, y, z), (0, math.radians(i * 11), 0), m, root, segs=10, rings=7)

    export_glb(root, "canyon_arch.glb")


def build_glass_tunnel_arch():
    """Sleek illuminated Silicon Data-Center Glass Tunnel Rib!"""
    clear_scene()
    root = bpy.data.objects.new("TunnelArch_Root", None)
    bpy.context.scene.collection.objects.link(root)

    steel = make_mat("TunSteel", (0.14, 0.18, 0.26), 0.35, 0.65)
    glass = make_mat("TunGlass", (0.55, 0.90, 1.0), 0.08, 0.1, coat=1.0, alpha=0.32)
    cyan = make_mat("TunCyan", (0.08, 0.94, 1.0), 0.12, emission=(0.12, 0.96, 1.0), emission_strength=3.0)

    # Half-ring segmented futuristic tunnel canopy spanning 26m wide, 15m tall, 14m deep!
    segs = 10
    R = 13.5
    for k in range(segs):
        a = math.pi * (k + 0.5) / segs
        x = math.cos(a) * R
        z = math.sin(a) * R
        rot_y = -(a - math.pi * 0.5)
        box(f"Rib_{k}", (1.2, 1.4, 4.6), (x, 0, z), (0, rot_y, 0), steel, root, bevel=0.1)
        box(f"Pane_{k}", (0.25, 13.8, 4.5), (x * 1.01, 0, z * 1.01), (0, rot_y, 0), glass, root, bevel=0.0)
        if k in (2, 4, 5, 7):
            box(f"Strip_{k}", (0.35, 12.6, 0.6), (x * 0.94, 0, z * 0.94), (0, rot_y, 0), cyan, root, bevel=0.05)

    export_glb(root, "glass_tunnel_arch.glb")


def build_quantum_ring_gate():
    """Colossal glowing Quantum Accelerator Ring Gate for Compute Spaceport!"""
    clear_scene()
    root = bpy.data.objects.new("QuantumRing_Root", None)
    bpy.context.scene.collection.objects.link(root)

    dark = make_mat("QRDark", (0.11, 0.14, 0.24), 0.32, 0.65)
    orange = make_mat("QROrange", (0.98, 0.45, 0.08), 0.25, 0.35)
    plasma = make_mat("QRPlasma", (0.12, 0.95, 1.0), 0.10, emission=(0.15, 0.96, 1.0), emission_strength=3.6)
    magenta = make_mat("QRMag", (1.0, 0.22, 0.78), 0.12, emission=(1.0, 0.24, 0.82), emission_strength=3.2)

    torus("OuterRing", 14.5, 1.45, (0, 0, 12.5), (math.radians(90), 0, 0), dark, root, maj=32, mn=12)
    torus("InnerPlasma", 13.0, 0.55, (0, 0, 12.5), (math.radians(90), 0, 0), plasma, root, maj=32, mn=10)
    for k in range(8):
        a = 2.0 * math.pi * k / 8.0
        box(f"Coil_{k}", (2.4, 3.6, 2.2), (math.cos(a) * 14.5, 0, 12.5 + math.sin(a) * 14.5), (0, -a, 0), orange if k % 2 == 0 else magenta, root, bevel=0.2)

    export_glb(root, "quantum_ring_gate.glb")


def build_server_monolith():
    """Towering liquid-cooled Blackwell AI Server Monolith for high-tech zones!"""
    clear_scene()
    root = bpy.data.objects.new("ServerMonolith_Root", None)
    bpy.context.scene.collection.objects.link(root)

    obs = make_mat("MonoObs", (0.08, 0.10, 0.16), 0.28, 0.55, coat=0.6)
    chrome = make_mat("MonoChrome", (0.78, 0.82, 0.88), 0.2, 0.85)
    lime = make_mat("MonoLime", (0.46, 0.98, 0.08), 0.12, emission=(0.48, 1.0, 0.10), emission_strength=3.0)
    cyan = make_mat("MonoCyan", (0.08, 0.90, 1.0), 0.12, emission=(0.10, 0.94, 1.0), emission_strength=2.8)

    box("MonoBody", (10.5, 10.5, 42.0), (0, 0, 21.0), mat=obs, parent=root, bevel=0.55)
    for i in range(8):
        z = 5.0 + i * 4.5
        box(f"Blade_{i}", (11.2, 11.2, 0.75), (0, 0, z), mat=lime if i % 2 == 0 else cyan, parent=root, bevel=0.1)
    for sx in (-5.5, 5.5):
        cyl(f"CoolPipe_{sx}", 0.75, 0.75, 38.0, (sx, 0, 20.0), mat=chrome, parent=root, segs=12)
    torus("CrownRing", 6.2, 0.6, (0, 0, 43.2), mat=cyan, parent=root)

    export_glb(root, "server_monolith.glb")


def build_wind_turbine():
    """Sleek Coastal Clean-Energy Wind Turbine with separately named Rotor_Hub so Three.js spins it!"""
    clear_scene()
    root = bpy.data.objects.new("WindTurbine_Root", None)
    bpy.context.scene.collection.objects.link(root)

    white = make_mat("WTWhite", (0.96, 0.97, 0.99), 0.26, coat=0.5)
    red = make_mat("WTRed", (0.95, 0.24, 0.20), 0.30)

    cyl("Mast", 1.3, 0.65, 32.0, (0, 0, 16.0), mat=white, parent=root, segs=14)
    sphere("Nacelle", 1.4, (0.9, 1.8, 0.95), (0, 0, 32.2), mat=white, parent=root)

    hub = bpy.data.objects.new("Rotor_Hub", None)
    hub.location = (0, 2.2, 32.2)
    bpy.context.scene.collection.objects.link(hub)
    hub.parent = root

    sphere("NoseCap", 1.0, (1, 1.3, 1), (0, 0.4, 0), mat=red, parent=hub)
    for k in range(3):
        a = 2.0 * math.pi * k / 3.0
        box(f"Blade_{k}", (0.85, 0.28, 12.5), (math.sin(a) * 6.5, 0, math.cos(a) * 6.5), (0, a, 0), white, hub, bevel=0.1)
        box(f"Tip_{k}", (0.72, 0.30, 2.2), (math.sin(a) * 11.8, 0, math.cos(a) * 11.8), (0, a, 0), red, hub, bevel=0.08)

    export_glb(root, "wind_turbine.glb")


def build_floating_island():
    """Stylized Floating Crystal Data Island for Compute Spaceport horizon & sky!"""
    clear_scene()
    root = bpy.data.objects.new("FloatIsland_Root", None)
    bpy.context.scene.collection.objects.link(root)

    rock = make_mat("FIRock", (0.24, 0.22, 0.36), 0.72)
    crystal = make_mat("FICrys", (0.96, 0.24, 0.84), 0.14, emission=(0.98, 0.26, 0.86), emission_strength=2.6)
    cyan = make_mat("FICyan", (0.10, 0.94, 1.0), 0.14, emission=(0.12, 0.96, 1.0), emission_strength=2.6)

    cyl("IslandCone", 0.6, 9.5, 14.0, (0, 0, -7.0), mat=rock, parent=root, segs=9)
    cyl("IslandCap", 9.8, 8.8, 2.2, (0, 0, 1.0), mat=rock, parent=root, segs=9)
    for idx, (x, y, h, r, m) in enumerate([(0, 0, 9.0, 2.0, crystal), (3.6, 2.0, 6.2, 1.4, cyan), (-3.2, -1.8, 5.5, 1.3, crystal), (-2.4, 3.2, 4.8, 1.1, cyan)]):
        cyl(f"Crystal_{idx}", r, 0.1, h, (x, y, 1.5 + h * 0.5), (math.radians(idx * 5), math.radians(-idx * 4), 0), m, root, segs=6)

    export_glb(root, "floating_crystal_island.glb")


def build_boulder_cluster():
    """Stylized Mario Kart World sculpted canyon boulders!"""
    clear_scene()
    root = bpy.data.objects.new("BoulderCluster_Root", None)
    bpy.context.scene.collection.objects.link(root)

    rock1 = make_mat("BRock1", (0.78, 0.42, 0.26), 0.84)
    rock2 = make_mat("BRock2", (0.64, 0.52, 0.42), 0.84)
    sphere("B1", 3.2, (1.3, 1.0, 0.85), (0, 0, 2.0), mat=rock1, parent=root, segs=9, rings=6)
    sphere("B2", 2.2, (1.1, 1.2, 0.9), (3.0, 1.4, 1.3), mat=rock2, parent=root, segs=9, rings=6)
    sphere("B3", 1.8, (1.2, 0.9, 1.1), (-2.4, -1.2, 1.1), mat=rock1, parent=root, segs=8, rings=6)
    export_glb(root, "boulder_cluster.glb")


def main():
    print("EXPORTING GRANDIOSE WORLD ARCHITECTURE GLBs:")
    build_spaceport_mech()
    build_pagoda_temple()
    build_stadium_grandstand()
    build_beach_lighthouse()
    build_canyon_arch()
    build_glass_tunnel_arch()
    build_quantum_ring_gate()
    build_server_monolith()
    build_wind_turbine()
    build_floating_island()
    build_boulder_cluster()


if __name__ == "__main__":
    main()
