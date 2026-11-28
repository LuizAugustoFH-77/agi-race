import bpy
import bmesh
import math
import os
from mathutils import Vector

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


def srgb_to_linear(color):
    def conv(c):
        return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
    return (conv(color[0]), conv(color[1]), conv(color[2]))


def make_mat(name, color, roughness=0.32, metallic=0.0, emission=None, emission_strength=0.0, coat=0.0, alpha=1.0):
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
    return mat


def set_smooth(obj):
    if obj.type != "MESH" or not obj.data:
        return
    n = len(obj.data.polygons)
    if n > 0:
        obj.data.polygons.foreach_set("use_smooth", [True] * n)
    obj.data.update()


def create_mesh_obj(name, bm, mat, parent, loc=(0, 0, 0), rot=(0, 0, 0), smooth=True):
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


def box(name, size, loc, rot=(0, 0, 0), mat=None, parent=None, bevel=0.04):
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    bmesh.ops.scale(bm, vec=size, verts=bm.verts)
    obj = create_mesh_obj(name, bm, mat, parent, loc, rot)
    if bevel > 0:
        mod = obj.modifiers.new("Bevel", "BEVEL")
        mod.width = bevel
        mod.segments = 2
    return obj


def sphere(name, r, scale, loc, rot=(0, 0, 0), mat=None, parent=None, segs=18, rings=12):
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=segs, v_segments=rings, radius=r)
    bmesh.ops.scale(bm, vec=scale, verts=bm.verts)
    return create_mesh_obj(name, bm, mat, parent, loc, rot)


def cyl(name, r1, r2, depth, loc, rot=(0, 0, 0), mat=None, parent=None, segs=18):
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=segs, radius1=r1, radius2=r2, depth=depth)
    return create_mesh_obj(name, bm, mat, parent, loc, rot)


def torus(name, major_r, minor_r, loc, rot=(0, 0, 0), mat=None, parent=None, maj=24, mn=10):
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
    return create_mesh_obj(name, bm, mat, parent, loc, rot)


def select_tree(obj):
    obj.select_set(True)
    for c in obj.children:
        select_tree(c)


def export_prop(root, filename):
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
    print(f" - {filename} ({os.path.getsize(path)/1024:.1f} KB)")


def build_item_box():
    clear_scene()
    root = bpy.data.objects.new("ItemBox_Root", None)
    bpy.context.scene.collection.objects.link(root)

    glass = make_mat("ItemGlass", (0.28, 0.78, 1.0), roughness=0.10, metallic=0.15, emission=(0.35, 0.72, 1.0), emission_strength=0.9, coat=1.0, alpha=0.52)
    gold = make_mat("ItemGold", (1.0, 0.80, 0.14), roughness=0.18, metallic=0.75, emission=(1.0, 0.72, 0.10), emission_strength=1.4)
    pink = make_mat("ItemNeonPink", (1.0, 0.24, 0.74), roughness=0.20, emission=(1.0, 0.28, 0.76), emission_strength=2.2)

    # Tilted glossy crystal cube shell
    box("ItemShell", (1.35, 1.35, 1.35), (0, 0, 0), (math.radians(35), math.radians(25), 0), glass, root, bevel=0.14)
    # Chunky glowing edge frame rings
    torus("ItemRing1", 0.92, 0.065, (0, 0, 0), (math.radians(45), math.radians(35), 0), pink, root)
    torus("ItemRing2", 0.92, 0.065, (0, 0, 0), (math.radians(-45), math.radians(35), 0), gold, root)
    # Central sparkling Question/AI star core
    sphere("ItemCore", 0.36, (1, 1, 1), (0, 0, 0), mat=gold, parent=root)
    for k in range(3):
        rot = [(0, 0, 0), (math.radians(90), 0, 0), (0, math.radians(90), 0)][k]
        box(f"ItemStar_{k}", (0.18, 0.18, 0.95), (0, 0, 0), rot, gold, root, bevel=0.04)

    export_prop(root, "item_box.glb")


def build_token_coin():
    clear_scene()
    root = bpy.data.objects.new("TokenCoin_Root", None)
    bpy.context.scene.collection.objects.link(root)

    gold = make_mat("CoinGold", (1.0, 0.78, 0.12), roughness=0.18, metallic=0.88, coat=0.7, emission=(0.95, 0.68, 0.05), emission_strength=0.45)
    trim = make_mat("CoinGlow", (1.0, 0.94, 0.48), roughness=0.12, metallic=0.6, emission=(1.0, 0.88, 0.30), emission_strength=1.5)

    # Chunky Mario Kart World thick golden coin!
    cyl("CoinBody", 0.56, 0.56, 0.16, (0, 0, 0), (math.radians(90), 0, 0), gold, root, segs=24)
    torus("CoinRim", 0.54, 0.095, (0, 0, 0), (math.radians(90), 0, 0), gold, root, maj=28, mn=10)
    # Raised vertical slot emblem on both sides (like Mario Kart coin!)
    box("CoinEmblem", (0.14, 0.24, 0.54), (0, 0, 0), (0, 0, 0), trim, root, bevel=0.03)
    export_prop(root, "token_coin.glb")


def build_rlhf_rocket():
    clear_scene()
    root = bpy.data.objects.new("RLHFRocket_Root", None)
    bpy.context.scene.collection.objects.link(root)

    red = make_mat("RocketRed", (0.96, 0.14, 0.18), roughness=0.22, metallic=0.2, coat=0.8)
    white = make_mat("RocketWhite", (0.96, 0.97, 0.99), roughness=0.25, coat=0.6)
    dark = make_mat("RocketDark", (0.12, 0.14, 0.18), roughness=0.4, metallic=0.5)
    flame = make_mat("RocketFlame", (1.0, 0.65, 0.10), roughness=0.15, emission=(1.0, 0.58, 0.08), emission_strength=3.5)

    # Chunky Mario Kart Red-Shell meets cartoon homing rocket!
    cyl("RocketBody", 0.34, 0.34, 1.05, (0, 0, 0.45), (math.radians(90), 0, 0), white, root, segs=20)
    sphere("RocketNose", 0.35, (1.0, 1.35, 1.0), (0, 0.58, 0.45), mat=red, parent=root)
    cyl("RocketBand", 0.36, 0.36, 0.24, (0, 0.15, 0.45), (math.radians(90), 0, 0), red, root, segs=20)
    cyl("RocketNozzle", 0.22, 0.30, 0.26, (0, -0.58, 0.45), (math.radians(90), 0, 0), dark, root, segs=16)
    sphere("RocketExhaust", 0.20, (1.0, 1.7, 1.0), (0, -0.82, 0.45), mat=flame, parent=root)
    for k in range(4):
        a = k * math.pi * 0.5 + math.pi * 0.25
        box(f"RocketFin_{k}", (0.07, 0.42, 0.40), (math.cos(a) * 0.34, -0.34, 0.45 + math.sin(a) * 0.34), (0, -a, 0), red, root, bevel=0.015)

    export_prop(root, "rlhf_rocket.glb")


def build_glitch_peel():
    clear_scene()
    root = bpy.data.objects.new("GlitchPeel_Root", None)
    bpy.context.scene.collection.objects.link(root)

    yellow = make_mat("PeelYellow", (1.0, 0.84, 0.08), roughness=0.26, coat=0.6, emission=(0.95, 0.72, 0.04), emission_strength=0.45)
    magenta = make_mat("GlitchMagenta", (0.98, 0.12, 0.82), roughness=0.20, emission=(1.0, 0.18, 0.86), emission_strength=2.2)
    cyan = make_mat("GlitchCyan", (0.08, 0.92, 1.0), roughness=0.20, emission=(0.10, 0.95, 1.0), emission_strength=2.0)

    # Classic splayed cartoon banana hazard with floating AI glitch cubes!
    sphere("PeelTop", 0.22, (0.9, 0.9, 1.45), (0, 0, 0.78), mat=yellow, parent=root)
    for k in range(4):
        a = k * math.pi * 0.5
        box(f"PeelLeaf_{k}", (0.24, 0.76, 0.12), (math.sin(a) * 0.42, math.cos(a) * 0.42, 0.26), (math.radians(-38) * math.cos(a), math.radians(38) * math.sin(a), -a), yellow, root, bevel=0.04)
    # Floating glitch voxels around it
    box("GlitchVox1", (0.24, 0.24, 0.24), (0.48, 0.24, 0.82), (0.3, 0.5, 0.2), magenta, root, bevel=0.02)
    box("GlitchVox2", (0.20, 0.20, 0.20), (-0.45, -0.22, 0.94), (0.5, 0.2, 0.4), cyan, root, bevel=0.02)

    export_prop(root, "glitch_peel.glb")


def build_agi_rocket():
    """Colossal DK-Spaceport-style stylized AGI Launch Rocket landmark for Track 2!"""
    clear_scene()
    root = bpy.data.objects.new("AGIRocket_Root", None)
    bpy.context.scene.collection.objects.link(root)

    orange = make_mat("SpOrange", (0.98, 0.42, 0.08), roughness=0.28, coat=0.5)
    white = make_mat("SpWhite", (0.92, 0.94, 0.97), roughness=0.30)
    blue = make_mat("SpBlue", (0.08, 0.46, 0.88), roughness=0.32)
    dark = make_mat("SpDark", (0.12, 0.14, 0.19), roughness=0.45, metallic=0.45)
    cyan_glow = make_mat("SpCyanGlow", (0.12, 0.92, 1.0), roughness=0.15, emission=(0.16, 0.94, 1.0), emission_strength=3.0)
    amber_glow = make_mat("SpAmberGlow", (1.0, 0.70, 0.12), roughness=0.15, emission=(1.0, 0.72, 0.14), emission_strength=2.8)

    # Launch pad base
    cyl("PadBase", 12.0, 10.5, 3.0, (0, 0, 1.5), mat=dark, parent=root, segs=16)
    torus("PadRing", 10.8, 0.65, (0, 0, 3.0), mat=cyan_glow, parent=root)

    # Central massive cartoon rocket core (46m tall!)
    cyl("CoreLower", 4.4, 4.2, 18.0, (0, 0, 12.0), mat=white, parent=root, segs=24)
    cyl("CoreUpper", 4.2, 3.8, 12.0, (0, 0, 27.0), mat=orange, parent=root, segs=24)
    cyl("CoreStripe", 4.35, 4.35, 2.4, (0, 0, 20.0), mat=blue, parent=root, segs=24)
    cyl("CoreGlowRing", 4.32, 4.32, 1.0, (0, 0, 32.0), mat=cyan_glow, parent=root, segs=24)
    # Nose cone + spire
    cyl("NoseCone", 3.8, 0.3, 8.5, (0, 0, 37.2), mat=white, parent=root, segs=24)
    cyl("Spire", 0.35, 0.12, 5.5, (0, 0, 44.0), mat=amber_glow, parent=root, segs=12)

    # 4 chunky side strap-on boosters (iconic Mario Kart World DK Spaceport silhouette!)
    for k in range(4):
        a = k * math.pi * 0.5 + math.pi * 0.25
        bx, by = math.cos(a) * 5.8, math.sin(a) * 5.8
        cyl(f"Booster_{k}", 2.0, 1.9, 13.5, (bx, by, 10.0), mat=orange, parent=root, segs=16)
        sphere(f"BoosterCap_{k}", 1.92, (1, 1, 1.45), (bx, by, 17.2), mat=white, parent=root, segs=16, rings=10)
        cyl(f"BoosterNoz_{k}", 1.6, 1.2, 2.5, (bx, by, 2.6), mat=amber_glow, parent=root, segs=14)

    # Blue steel launch gantry tower next to rocket
    gx = -9.2
    for dx in (-1.8, 1.8):
        for dy in (-1.8, 1.8):
            box(f"GantryLeg_{dx}_{dy}", (0.85, 0.85, 34.0), (gx + dx, dy, 17.0), mat=blue, parent=root, bevel=0.06)
    for hz in (8.0, 16.0, 24.0, 32.0):
        box(f"GantryDeck_{hz}", (5.2, 5.2, 0.9), (gx, 0, hz), mat=orange, parent=root, bevel=0.08)
        box(f"GantryBridge_{hz}", (5.5, 2.2, 0.8), (gx + 4.0, 0, hz), mat=dark, parent=root, bevel=0.06)

    export_prop(root, "agi_rocket.glb")


def build_gpu_tower():
    """Stylized Silicon Sunway glowing GPU-Cluster Landmark Tower!"""
    clear_scene()
    root = bpy.data.objects.new("GPUTower_Root", None)
    bpy.context.scene.collection.objects.link(root)

    pearl = make_mat("TowerPearl", (0.94, 0.96, 0.99), roughness=0.26, coat=0.5)
    teal = make_mat("TowerTeal", (0.06, 0.68, 0.62), roughness=0.30)
    slate = make_mat("TowerSlate", (0.16, 0.20, 0.28), roughness=0.38, metallic=0.35)
    lime = make_mat("TowerLime", (0.44, 0.96, 0.14), roughness=0.18, emission=(0.46, 0.98, 0.16), emission_strength=2.4)
    gold = make_mat("TowerGold", (1.0, 0.72, 0.18), roughness=0.22, emission=(1.0, 0.74, 0.20), emission_strength=1.8)

    # Sculpted campus tower podium + stacked cartoon server fins
    box("TowerBase", (11.0, 11.0, 4.0), (0, 0, 2.0), mat=slate, parent=root, bevel=0.35)
    box("TowerCore", (8.6, 8.6, 26.0), (0, 0, 16.5), mat=pearl, parent=root, bevel=0.45)
    for i in range(5):
        z = 6.5 + i * 4.6
        box(f"TowerFin_{i}", (9.8, 9.8, 1.3), (0, 0, z), mat=teal, parent=root, bevel=0.2)
        box(f"TowerGlow_{i}", (9.95, 3.4, 0.55), (0, 0, z), mat=lime if i % 2 == 0 else gold, parent=root, bevel=0.08)
        box(f"TowerGlowB_{i}", (3.4, 9.95, 0.55), (0, 0, z), mat=lime if i % 2 == 0 else gold, parent=root, bevel=0.08)

    # Rooftop giant spinning-style GPU cooling dome
    cyl("RoofDome", 4.2, 3.6, 2.6, (0, 0, 30.8), mat=slate, parent=root, segs=20)
    torus("RoofHalo", 4.0, 0.42, (0, 0, 32.0), mat=lime, parent=root)
    cyl("Antenna", 0.3, 0.12, 6.0, (0, 0, 35.0), mat=gold, parent=root, segs=10)

    export_prop(root, "gpu_tower.glb")


def build_cartoon_trees():
    # 1. Mario Kart World Sunny Palm Tree
    clear_scene()
    root = bpy.data.objects.new("PalmTree_Root", None)
    bpy.context.scene.collection.objects.link(root)
    trunk_m = make_mat("PalmTrunk", (0.62, 0.40, 0.22), roughness=0.65)
    leaf_m = make_mat("PalmLeaf", (0.16, 0.72, 0.26), roughness=0.42)
    coco_m = make_mat("PalmCoco", (0.34, 0.20, 0.10), roughness=0.55)

    for i in range(6):
        z = 0.75 + i * 1.15
        bend = i * i * 0.055
        r = 0.42 - i * 0.032
        cyl(f"TrunkSeg_{i}", r, r * 0.88, 1.25, (bend, 0, z), (0, math.radians(i * 3.8), 0), trunk_m, root, segs=10)
    top_x, top_z = 5 * 5 * 0.055 + 0.15, 7.2
    for k in range(3):
        a = k * 2.09
        sphere(f"Coco_{k}", 0.28, (1, 1, 1.1), (top_x + math.cos(a) * 0.34, math.sin(a) * 0.34, top_z - 0.35), mat=coco_m, parent=root, segs=10, rings=8)
    for k in range(7):
        a = 2.0 * math.pi * k / 7.0
        sphere(f"Frond_{k}", 0.55, (2.7, 0.85, 0.25), (top_x + math.cos(a) * 1.45, math.sin(a) * 1.45, top_z + 0.2), (0, math.radians(22), a), leaf_m, root, segs=12, rings=8)

    export_prop(root, "palm_tree.glb")

    # 2. Mario Kart World Sunrise Autumn Canopy Tree (like mkw_sunrise_track.jpg!)
    clear_scene()
    root2 = bpy.data.objects.new("AutumnTree_Root", None)
    bpy.context.scene.collection.objects.link(root2)
    bark = make_mat("AutBark", (0.38, 0.23, 0.16), roughness=0.72)
    foliage1 = make_mat("AutRedOrange", (0.94, 0.32, 0.18), roughness=0.48)
    foliage2 = make_mat("AutGold", (0.98, 0.62, 0.16), roughness=0.46)

    cyl("AutTrunk", 0.55, 0.34, 4.4, (0, 0, 2.2), mat=bark, parent=root2, segs=10)
    puffs = [
        (0, 0, 5.4, 2.2, 0.68, foliage1),
        (1.4, 0.7, 4.5, 1.5, 0.62, foliage2),
        (-1.3, 0.9, 4.7, 1.55, 0.62, foliage1),
        (0.2, -1.35, 4.6, 1.5, 0.60, foliage2),
        (0, 0.1, 6.4, 1.45, 0.65, foliage2),
    ]
    for idx, (px, py, pz, r, hz, m) in enumerate(puffs):
        sphere(f"AutPuff_{idx}", r, (1.0, 1.0, hz), (px, py, pz), mat=m, parent=root2, segs=14, rings=10)

    export_prop(root2, "autumn_tree.glb")


def main():
    print("EXPORTING TRACK PROPS:")
    build_item_box()
    build_token_coin()
    build_rlhf_rocket()
    build_glitch_peel()
    build_agi_rocket()
    build_gpu_tower()
    build_cartoon_trees()


if __name__ == "__main__":
    main()
