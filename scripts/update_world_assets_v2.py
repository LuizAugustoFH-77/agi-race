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


def box(name, size, loc, rot=(0, 0, 0), mat=None, parent=None, bevel=0.06, smooth=True):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    bmesh.ops.scale(bm, vec=size, verts=bm.verts)
    obj = create_obj(name, bm, mat, parent, loc, rot, smooth=smooth)
    if bevel > 0:
        m = obj.modifiers.new("Bevel", "BEVEL")
        m.width = bevel
        m.segments = 2
    return obj


def sphere(name, r, scale, loc, rot=(0, 0, 0), mat=None, parent=None, segs=16, rings=10, smooth=True):
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=segs, v_segments=rings, radius=r)
    bmesh.ops.scale(bm, vec=scale, verts=bm.verts)
    return create_obj(name, bm, mat, parent, loc, rot, smooth=smooth)


def cyl(name, r1, r2, depth, loc, rot=(0, 0, 0), mat=None, parent=None, segs=16, smooth=True):
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=segs, radius1=r1, radius2=r2, depth=depth)
    return create_obj(name, bm, mat, parent, loc, rot, smooth=smooth)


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


def make_swept_arch(name, radius, half_depth, thickness, start_deg, end_deg, steps, mat, parent, z_center=0.0):
    """Build a TRUE continuous curved arch shell (zero gaps, zero disconnected wedges!)."""
    bm = bmesh.new()
    r_in = radius - thickness * 0.5
    r_out = radius + thickness * 0.5
    rings = []
    for i in range(steps + 1):
        a = math.radians(start_deg + (end_deg - start_deg) * (i / steps))
        ca, sa = math.cos(a), math.sin(a)
        # 4 cross-section vertices: inner-front, outer-front, outer-back, inner-back
        v0 = bm.verts.new((r_in * ca, -half_depth, z_center + r_in * sa))
        v1 = bm.verts.new((r_out * ca, -half_depth, z_center + r_out * sa))
        v2 = bm.verts.new((r_out * ca, half_depth, z_center + r_out * sa))
        v3 = bm.verts.new((r_in * ca, half_depth, z_center + r_in * sa))
        rings.append((v0, v1, v2, v3))

    for i in range(steps):
        a0, a1, a2, a3 = rings[i]
        b0, b1, b2, b3 = rings[i + 1]
        bm.faces.new((a0, b0, b1, a1))  # front face
        bm.faces.new((a1, b1, b2, a2))  # outer curved face
        bm.faces.new((a2, b2, b3, a3))  # back face
        bm.faces.new((a3, b3, b0, a0))  # inner curved face
    # Cap both ends cleanly
    bm.faces.new((rings[0][0], rings[0][1], rings[0][2], rings[0][3]))
    bm.faces.new((rings[-1][3], rings[-1][2], rings[-1][1], rings[-1][0]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    return create_obj(name, bm, mat, parent, (0, 0, 0), (0, 0, 0), smooth=True)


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


def build_glass_tunnel_arch():
    """TRUE CONTINUOUS Silicon Data-Center Glass Cyber-Tunnel (zero gaps, seated firmly on side foundation walls!)."""
    clear_scene()
    root = bpy.data.objects.new("TunnelArch_Root", None)
    bpy.context.scene.collection.objects.link(root)

    steel = make_mat("TunSteel", (0.24, 0.32, 0.46), 0.28, 0.55, coat=0.5)
    trim = make_mat("TunTrim", (0.90, 0.94, 0.99), 0.25, 0.2)
    glass = make_mat("TunGlass", (0.52, 0.90, 1.0), 0.08, 0.1, coat=1.0, alpha=0.30)
    cyan = make_mat("TunCyan", (0.08, 0.96, 1.0), 0.12, emission=(0.12, 0.98, 1.0), emission_strength=3.0)

    # Heavy concrete/steel foundation curbs on BOTH outer edges extending -4m down so NEVER floating!
    for sx in (-15.0, 15.0):
        box(f"TunBase_{sx}", (2.4, 16.2, 6.2), (sx, 0, -0.6), mat=steel, parent=root, bevel=0.14)
        box(f"TunGlowBase_{sx}", (0.5, 15.8, 0.65), (sx - (1.1 if sx > 0 else -1.1), 0, 1.8), mat=cyan, parent=root, bevel=0.06)

    # Continuous translucent glass barrel vault spanning cleanly from -15m to +15m!
    make_swept_arch("TunGlassShell", radius=15.0, half_depth=8.0, thickness=0.22, start_deg=0, end_deg=180, steps=20, mat=glass, parent=root, z_center=2.0)

    # 3 continuous sculpted steel structural ribs along the tunnel segment!
    for ry in (-6.8, 0.0, 6.8):
        rib = make_swept_arch(f"TunRib_{ry}", radius=15.1, half_depth=0.65, thickness=1.15, start_deg=0, end_deg=180, steps=20, mat=steel, parent=root, z_center=2.0)
        rib.location.y = ry
        neon = make_swept_arch(f"TunNeon_{ry}", radius=14.35, half_depth=0.22, thickness=0.36, start_deg=8, end_deg=172, steps=18, mat=cyan, parent=root, z_center=2.0)
        neon.location.y = ry

    # Continuous longitudinal sleek roof spine
    box("TunSpine", (2.2, 16.2, 0.9), (0, 0, 17.3), mat=trim, parent=root, bevel=0.12)
    export_glb(root, "glass_tunnel_arch.glb")


def build_quantum_ring_gate():
    """Sleek 200-deg Illuminated Quantum Accelerator Arch seated on viaduct side pylons (ZERO clipping through asphalt!)."""
    clear_scene()
    root = bpy.data.objects.new("QuantumRing_Root", None)
    bpy.context.scene.collection.objects.link(root)

    cobalt = make_mat("QRCobalt", (0.18, 0.34, 0.68), 0.24, 0.55, emission=(0.06, 0.14, 0.34), emission_strength=0.6, coat=0.6)
    orange = make_mat("QROrange", (0.98, 0.48, 0.10), 0.22, 0.3, emission=(0.95, 0.42, 0.08), emission_strength=0.55)
    plasma = make_mat("QRPlasma", (0.12, 0.96, 1.0), 0.10, emission=(0.15, 0.98, 1.0), emission_strength=3.6)
    magenta = make_mat("QRMag", (1.0, 0.24, 0.80), 0.12, emission=(1.0, 0.26, 0.84), emission_strength=3.2)

    # Twin heavy deck-gripping mounting pylons sitting cleanly outside the guardrails (x = +-15.4m)!
    for sx in (-15.4, 15.4):
        box(f"QRPylon_{sx}", (2.6, 3.8, 7.0), (sx, 0, 0.5), mat=cobalt, parent=root, bevel=0.2)
        box(f"QRTrim_{sx}", (2.9, 1.8, 1.2), (sx, 0, 3.2), mat=orange, parent=root, bevel=0.1)

    # Continuous 180-deg overhead metallic cobalt accelerator arch + inner glowing plasma ring!
    make_swept_arch("QRArchHull", radius=15.4, half_depth=1.25, thickness=2.2, start_deg=0, end_deg=180, steps=24, mat=cobalt, parent=root, z_center=3.0)
    make_swept_arch("QRPlasmaCore", radius=14.1, half_depth=0.45, thickness=0.72, start_deg=2, end_deg=178, steps=24, mat=plasma, parent=root, z_center=3.0)

    # 7 glowing energy accelerator coils around the overhead arch!
    for k in range(7):
        a = math.radians(15 + k * 25)
        cx = math.cos(a) * 15.6
        cz = 3.0 + math.sin(a) * 15.6
        box(f"QRCoil_{k}", (2.0, 3.4, 2.8), (cx, 0, cz), (0, -(a - math.pi * 0.5), 0), magenta if k % 2 == 1 else orange, parent=root, bevel=0.22)

    export_glb(root, "quantum_ring_gate.glb")


def build_canyon_arch():
    """Sculpted faceted Mario Kart World Red-Rock Canyon Arch with wide 34m clearance (never crowds curbs!)."""
    clear_scene()
    root = bpy.data.objects.new("CanyonArch_Root", None)
    bpy.context.scene.collection.objects.link(root)

    terra = make_mat("CanyonTerra", (0.84, 0.39, 0.22), 0.80)
    ochre = make_mat("CanyonOchre", (0.94, 0.58, 0.28), 0.78)
    sienna = make_mat("CanyonSienna", (0.68, 0.28, 0.16), 0.84)

    # Wide faceted sandstone slabs forming a dramatic carved natural canyon arch (x = +-19.5m base!)
    slabs = [
        (-19.5, 0, 2.0, (7.5, 8.5, 11.0), (0, math.radians(-8), math.radians(6)), sienna),
        (-18.2, 0, 11.0, (7.0, 7.6, 10.5), (0, math.radians(12), math.radians(-5)), terra),
        (-14.5, 0, 19.0, (8.2, 7.0, 7.5), (0, math.radians(32), math.radians(4)), ochre),
        (-7.5, 0, 23.8, (9.8, 6.6, 6.2), (0, math.radians(14), math.radians(-3)), terra),
        (0.0, 0, 25.2, (11.0, 7.2, 5.8), (0, 0, math.radians(2)), ochre),
        (7.5, 0, 23.8, (9.8, 6.6, 6.2), (0, math.radians(-14), math.radians(3)), terra),
        (14.5, 0, 19.0, (8.2, 7.0, 7.5), (0, math.radians(-32), math.radians(-4)), ochre),
        (18.2, 0, 11.0, (7.0, 7.6, 10.5), (0, math.radians(-12), math.radians(5)), terra),
        (19.5, 0, 2.0, (7.5, 8.5, 11.0), (0, math.radians(8), math.radians(-6)), sienna),
    ]
    for i, (x, y, z, sz, rot, m) in enumerate(slabs):
        box(f"Slab_{i}", sz, (x, y, z), rot, mat=m, parent=root, bevel=0.65, smooth=False)

    export_glb(root, "canyon_arch.glb")


def build_spaceport_mech():
    """Upgraded Colossal AGI Guardian Mech with deep sea-fortress pier reaching into the ocean + expressive front visor!"""
    clear_scene()
    root = bpy.data.objects.new("SpaceportMech_Root", None)
    bpy.context.scene.collection.objects.link(root)

    cobalt = make_mat("MechCobalt", (0.14, 0.44, 0.96), 0.24, 0.35, emission=(0.04, 0.14, 0.35), emission_strength=0.45, coat=0.7)
    white = make_mat("MechWhite", (0.95, 0.97, 1.0), 0.26, 0.12, coat=0.5)
    orange = make_mat("MechOrange", (0.98, 0.44, 0.08), 0.25, 0.2, emission=(0.8, 0.3, 0.05), emission_strength=0.35, coat=0.6)
    dark = make_mat("MechDark", (0.18, 0.24, 0.38), 0.38, 0.5)
    visor = make_mat("MechVisor", (0.08, 0.96, 1.0), 0.1, emission=(0.12, 0.98, 1.0), emission_strength=3.8)
    gold = make_mat("MechGold", (1.0, 0.80, 0.16), 0.2, 0.6, emission=(1.0, 0.74, 0.12), emission_strength=2.2)

    # Massive deep armored sea-fortress pedestal extending -36m DOWN into the ocean (NEVER floating!)
    cyl("SeaPierDeep", 11.5, 9.6, 38.0, (0, 0, -18.5), mat=dark, parent=root, segs=18)
    cyl("MechDeck", 10.2, 9.5, 3.2, (0, 0, 1.6), mat=cobalt, parent=root, segs=18)
    torus("DeckGlow", 10.0, 0.55, (0, 0, 3.2), mat=visor, parent=root)

    for sx in (-3.6, 3.6):
        box(f"MechFoot_{sx}", (3.8, 5.4, 2.2), (sx, 0.6, 4.2), mat=orange, parent=root, bevel=0.35)
        cyl(f"MechLeg_{sx}", 1.9, 2.2, 8.2, (sx, 0, 9.0), mat=cobalt, parent=root, segs=14)
        box(f"MechKnee_{sx}", (2.6, 2.8, 2.0), (sx, 1.4, 9.2), mat=white, parent=root, bevel=0.25)

    box("MechTorso", (11.6, 7.4, 10.8), (0, 0, 18.0), mat=cobalt, parent=root, bevel=1.1)
    box("MechChestPlate", (8.6, 1.8, 6.4), (0, 3.7, 18.6), mat=white, parent=root, bevel=0.45)
    torus("MechCoreRing", 2.3, 0.48, (0, 4.6, 18.6), (math.radians(90), 0, 0), visor, root)
    sphere("MechCoreOrb", 1.55, (1, 0.6, 1), (0, 4.5, 18.6), mat=gold, parent=root)

    for side in (-1, 1):
        sphere(f"MechShoulder_{side}", 3.3, (1.1, 1.0, 1.0), (side * 7.6, 0, 22.0), mat=orange, parent=root)
        cyl(f"MechUpperArm_{side}", 1.7, 1.9, 7.6, (side * 9.6, 1.2, 19.5), (math.radians(-22), math.radians(side * 28), 0), cobalt, root)
        cyl(f"MechForearm_{side}", 2.05, 1.8, 7.2, (side * 11.5, 4.2, 23.2), (math.radians(-48), math.radians(side * 10), 0), white, root)
        sphere(f"MechFist_{side}", 2.4, (1.0, 1.15, 0.95), (side * 12.0, 7.2, 26.6), mat=orange, parent=root)

    # Expressive happy robot face with twin glowing eyes + wide smile!
    box("MechHead", (7.2, 5.8, 5.6), (0, 0.4, 26.6), mat=white, parent=root, bevel=0.95)
    box("MechVisorFrame", (5.8, 1.2, 2.8), (0, 3.0, 26.8), mat=dark, parent=root, bevel=0.25)
    for sx in (-1.5, 1.5):
        sphere(f"MechEye_{sx}", 0.78, (1.0, 0.45, 1.2), (sx, 3.6, 27.3), mat=visor, parent=root)
    box("MechSmile", (3.2, 0.5, 0.48), (0, 3.55, 25.9), mat=gold, parent=root, bevel=0.14)
    for sx in (-2.5, 2.5):
        cyl(f"MechAnt_{sx}", 0.30, 0.14, 4.4, (sx, 0, 31.2), (0, math.radians(-sx * 8), 0), orange, root)
        sphere(f"MechAntBall_{sx}", 0.72, (1, 1, 1), (sx * 1.15, 0, 33.4), mat=gold, parent=root)

    export_glb(root, "spaceport_mech.glb")


def build_server_monolith():
    """Illuminated Blackwell Liquid-Cooled Server Monolith with bright gunmetal-indigo hull & anchored crown!"""
    clear_scene()
    root = bpy.data.objects.new("ServerMonolith_Root", None)
    bpy.context.scene.collection.objects.link(root)

    hull = make_mat("MonoHull", (0.18, 0.26, 0.42), 0.28, 0.5, emission=(0.04, 0.08, 0.18), emission_strength=0.55, coat=0.5)
    chrome = make_mat("MonoChrome", (0.80, 0.86, 0.94), 0.18, 0.85)
    lime = make_mat("MonoLime", (0.46, 0.98, 0.10), 0.12, emission=(0.48, 1.0, 0.12), emission_strength=3.2)
    cyan = make_mat("MonoCyan", (0.08, 0.92, 1.0), 0.12, emission=(0.10, 0.96, 1.0), emission_strength=3.0)

    # Deep tower reaching down cleanly to water/ground
    box("MonoBody", (11.0, 11.0, 52.0), (0, 0, 20.0), mat=hull, parent=root, bevel=0.55)
    for i in range(9):
        z = 2.0 + i * 4.8
        box(f"Blade_{i}", (11.7, 11.7, 0.85), (0, 0, z), mat=lime if i % 2 == 0 else cyan, parent=root, bevel=0.1)
    for sx in (-5.7, 5.7):
        cyl(f"CoolPipe_{sx}", 0.8, 0.8, 44.0, (sx, 0, 22.0), mat=chrome, parent=root, segs=12)
    # Solid anchored roof cap + glowing collar (zero floating halo!)
    cyl("RoofBase", 5.8, 5.2, 2.2, (0, 0, 47.0), mat=chrome, parent=root, segs=16)
    torus("CrownRing", 5.4, 0.65, (0, 0, 47.8), mat=cyan, parent=root)

    export_glb(root, "server_monolith.glb")


def build_floating_island():
    """Glowing Mario-Kart-World Floating Crystal Data Island with lighter stylized rock & cyan anti-grav thruster!"""
    clear_scene()
    root = bpy.data.objects.new("FloatIsland_Root", None)
    bpy.context.scene.collection.objects.link(root)

    rock = make_mat("FIRock", (0.36, 0.34, 0.56), 0.65, emission=(0.10, 0.08, 0.22), emission_strength=0.45)
    crystal = make_mat("FICrys", (0.98, 0.28, 0.86), 0.14, emission=(1.0, 0.30, 0.88), emission_strength=2.8)
    cyan = make_mat("FICyan", (0.10, 0.95, 1.0), 0.14, emission=(0.12, 0.98, 1.0), emission_strength=3.2)

    cyl("IslandCone", 1.2, 9.8, 13.0, (0, 0, -6.5), mat=rock, parent=root, segs=9, smooth=False)
    cyl("IslandCap", 10.2, 9.2, 2.4, (0, 0, 1.0), mat=rock, parent=root, segs=9, smooth=False)
    # Glowing cyan anti-gravity engine core underneath!
    torus("AntiGravRing", 4.5, 0.65, (0, 0, -10.5), mat=cyan, parent=root)
    sphere("AntiGravOrb", 2.2, (1, 1, 1.4), (0, 0, -12.6), mat=cyan, parent=root)

    for idx, (x, y, h, r, m) in enumerate([(0, 0, 9.5, 2.1, crystal), (3.8, 2.0, 6.5, 1.45, cyan), (-3.4, -1.8, 5.8, 1.35, crystal), (-2.4, 3.4, 5.0, 1.15, cyan)]):
        cyl(f"Crystal_{idx}", r, 0.1, h, (x, y, 1.8 + h * 0.5), (math.radians(idx * 5), math.radians(-idx * 4), 0), m, root, segs=6, smooth=False)

    export_glb(root, "floating_crystal_island.glb")


def main():
    print("UPDATING 6 REFINED BLENDER ARCHITECTURAL GLBs:")
    build_glass_tunnel_arch()
    build_quantum_ring_gate()
    build_canyon_arch()
    build_spaceport_mech()
    build_server_monolith()
    build_floating_island()


if __name__ == "__main__":
    main()
