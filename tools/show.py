# blender -b -P show.py -- kind outdir W H samples count [frames]
import bpy, sys, math, random, os, bmesh, time
from mathutils import Vector, Matrix
a = sys.argv[sys.argv.index('--') + 1:]
kind, out, W0, H0, samples, FRAMES = a[0], a[1], int(a[2]), int(a[3]), int(a[4]), int(a[5])
frames = [int(x) for x in a[6].split(',')] if len(a) > 6 else range(FRAMES)
out = os.path.abspath(out); TALL = H0 > W0; LIT = kind == 'lit'; kind = 'cards' if LIT else kind
os.makedirs(out, exist_ok=True); bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene
def lin(h):
    v = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return tuple(x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in v) + (1,)

def mat(name, col, rough=.45, metal=0, **kw):
    m = bpy.data.materials.new(name); m.use_nodes = True
    p = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
    p.inputs['Base Color'].default_value = lin(col) if isinstance(col, str) else col
    p.inputs['Roughness'].default_value = rough; p.inputs['Metallic'].default_value = metal
    for k, v in kw.items():
        n = k.replace('_', ' ')
        if n in p.inputs: p.inputs[n].default_value = v
    return m

def obj(name, mesh, m=None, loc=(0, 0, 0), rot=(0, 0, 0)):
    o = bpy.data.objects.new(name, mesh); S.collection.objects.link(o); o.location = loc; o.rotation_euler = rot
    if m: o.data.materials.append(m)
    return o

def slab(w, h, d, r, seg=8, bevel=.006):
    """Rounded rectangle in XZ, thickness along Y, softened edge."""
    c = bpy.data.curves.new('s', 'CURVE'); c.dimensions = '2D'; c.fill_mode = 'BOTH'; c.extrude = d / 2 - bevel; c.bevel_depth = bevel; c.bevel_resolution = 3
    pts = []
    for cx, cy, s in ((w / 2 - r, h / 2 - r, 0), (-w / 2 + r, h / 2 - r, 90), (-w / 2 + r, -h / 2 + r, 180), (w / 2 - r, -h / 2 + r, 270)):
        for i in range(seg + 1):
            t = math.radians(s + 90 * i / seg); pts.append((cx + r * math.cos(t), cy + r * math.sin(t)))
    sp = c.splines.new('POLY'); sp.points.add(len(pts) - 1); sp.use_cyclic_u = True
    for p, (x, y) in zip(sp.points, pts): p.co = (x, y, 0, 1)
    o = bpy.data.objects.new('t', c); S.collection.objects.link(o); dg = bpy.context.evaluated_depsgraph_get(); me = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); bpy.data.objects.remove(o)
    me.transform(__import__('mathutils').Matrix.Rotation(math.pi / 2, 4, 'X')); return me

def area(loc, target, power, size_, col=(1, 1, 1)):
    l = bpy.data.lights.new('L', 'AREA'); l.energy = power; l.shape = 'RECTANGLE'; l.size, l.size_y = size_; l.color = col
    o = bpy.data.objects.new('L', l); S.collection.objects.link(o); o.location = loc; o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); return o

def camera(loc, target, lens, dof=None):
    c = bpy.data.cameras.new('C'); c.lens = lens; o = bpy.data.objects.new('C', c); S.collection.objects.link(o); o.location = loc
    o.rotation_euler = (Vector(target) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); S.camera = o
    if dof: c.dof.use_dof = True; c.dof.focus_distance = (Vector(dof[0]) - Vector(loc)).length; c.dof.aperture_fstop = dof[1]
    return o

def ground(z=0, vertical=False):
    bpy.ops.mesh.primitive_plane_add(size=60, location=(0, 0, z)); g = bpy.context.object; g.is_shadow_catcher = True; return g

def world(col, s):
    w = bpy.data.worlds.new('W'); S.world = w; w.use_nodes = True; b = next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND'); b.inputs[0].default_value = lin(col); b.inputs[1].default_value = s

def text(s, m, size_, loc, rot, ext=.02, font=None, bev=.004, align='CENTER'):
    c = bpy.data.curves.new('T', 'FONT'); c.body = s; c.size = size_; c.extrude = ext; c.bevel_depth = bev; c.bevel_resolution = 3; c.align_x = align; c.align_y = 'CENTER'
    if font: c.font = bpy.data.fonts.load(font)
    o = bpy.data.objects.new('T', c); S.collection.objects.link(o); o.location = loc; o.rotation_euler = rot; c.materials.append(m); return o


def gloss(col='#0a0605', rough=.16):
    bpy.ops.mesh.primitive_plane_add(size=200); g = bpy.context.object; g.data.materials.append(mat('floor', col, rough, 0, Specular_IOR_Level=.6)); return g
def card_parts(front, ink, back, mark):
    W, H, D = .86, .56, .03; body = slab(W, H, D, .06, 10, .008); body.materials.append(front); body.materials.append(back)
    for p in body.polygons: p.material_index = 0 if p.center.y < 0 else 1
    def marks(sign, m):
        bm = bmesh.new(); y = -sign * (D / 2 + .002)
        def poly(pts): bm.faces.new([bm.verts.new((x * sign, y, z)) for x, z in pts])
        poly([(-.235 + .062 * math.cos(t), .085 + .07 * math.sin(t)) for t in [i * math.tau / 40 for i in range(40)]])
        poly([(-.235 + .125 * math.cos(t), -.15 + .125 * math.sin(t)) for t in [i * math.pi / 28 for i in range(29)]])
        for z, l in ((.12, .34), (.02, .34), (-.08, .22)): poly([(-.01, z - .019), (-.01 + l, z - .019), (-.01 + l, z + .019), (-.01, z + .019)])
        me = bpy.data.meshes.new('mk'); bm.to_mesh(me); bm.free(); me.materials.append(m); return me
    return body, marks(1, ink), marks(-1, mark)

# A crowd of cards. Most are genuine, a few are fraud and turn orange. The counts are only for looks
FRAUD = 13
def cards():
    ps = card_parts(mat('hot', '#ff4a14', .22, 0, Coat_Weight=.6), mat('ink', '#1a0803', .4), mat('off', '#3b2c26', .3, 0, Coat_Weight=.4), mat('offm', '#7a645a', .5))
    cols, rows = (10, 10) if TALL else (20, 5); random.seed(7); order = list(range(100)); random.shuffle(order); items = []
    # the fraud is spread out: no two side by side, and every row has some
    near = lambda p, q: abs(p // cols - q // cols) <= 1 and abs(p % cols - q % cols) <= (1 if TALL else 2)
    pick = []
    for limit in range(1, 9):
        for c in order:
            if len(pick) < FRAUD and sum(p // cols == c // cols for p in pick) < limit and not any(near(c, p) for p in pick): pick.append(c)
    random.shuffle(pick); order = pick + [c for c in order if c not in pick]; rank = {c: i for i, c in enumerate(order)}
    for i in range(100):
        r, c = divmod(i, cols); e = bpy.data.objects.new('E', None); S.collection.objects.link(e); e.location = ((c - (cols - 1) / 2) * 1.02, (r - (rows - 1) / 2) * (1.25 if TALL else 1.7), .3)
        for me in ps: o = bpy.data.objects.new('p', me); S.collection.objects.link(o); o.parent = e
        e['fraud'] = int(rank[i] < FRAUD); items.append((e, rank[i], c, r))
    if LIT:
        # the genuine cards turn to face you, pale; the fraud stays orange
        pale = card_parts(mat('pale', '#fff3ea', .3, 0, Coat_Weight=.4), mat('pink', '#160a05', .4), mat('po', '#2b211d', .3), mat('pm', '#54453e', .5))
        for e, rk, c, r in items:
            if rk >= FRAUD:
                for ch, me in zip(list(e.children), pale): ch.data = me
        area((-2, -10, 14), (0, 0, 0), 2600, (9, 5), (1, .95, .9))
    gloss(); world('#241410', .35)
    area((-9, -12, 9), (0, 0, 0), 2300, (6, 6), (1, .93, .88)); area((12, -4, 6), (0, 0, 0), 900, (3, 8), (1, .5, .25)); k_ = area((0, 13, 5), (0, 0, .5), 1500, (20, 2), (1, .5, .28)); k_.visible_glossy = False
    for l_ in [o for o in S.objects if o.type == 'LIGHT']: l_.visible_glossy = False
    if TALL: camera((-2.6, -19.5, 11.5), (.1, .4, 1.6), 43)
    else: camera((-4.2, -19.2, 6.6), (.02, 0, 1.15), 30.8, ((0, -2, .3), 2.2))
    def pose(fr):
        t = fr / (FRAMES - 1)
        for e, rk, c, r in items:
            if rk < FRAUD: s = .04 + rk / FRAUD * .7; x = max(0, min(1, (t - s) / .26)); k = x * x * (3 - 2 * x)
            else: k = 1 if LIT else 0
            e.rotation_euler = (0, 0, math.pi * (1 - k)); e.location.z = .3 + math.sin(math.pi * k) * .55
    return pose

# A storm of cards for the cover. Fourteen personalities repeat along one stream, and a loop
# moves every card on by fourteen places, so the last frame meets the first
def swirl():
    kinds = [card_parts(mat('w', '#fffaf6', .26, 0, Coat_Weight=.5), mat('ink', '#160a05', .4), mat('k', '#1a0c06', .24, 0, Coat_Weight=.7), mat('m', '#ff5a26', .4)), card_parts(mat('k2', '#1a0c06', .24, 0, Coat_Weight=.7), mat('m2', '#ff5a26', .4), mat('w2', '#fffaf6', .26, 0, Coat_Weight=.5), mat('i2', '#160a05', .4))]
    G, N = 14, 84; random.seed(8); P = [dict(o=Vector((random.uniform(-.5, .5), random.uniform(-1.5, 1.5), random.uniform(-.95, .95))), r=[random.uniform(0, 6.28) for _ in range(3)], s=random.uniform(.8, 1.12), k=int(random.random() < .3), w=random.choice((-2, -1, 1, 2)), j=random.uniform(-.35, .35)) for _ in range(G)]; items = []
    for i in range(N):
        e = bpy.data.objects.new('E', None); S.collection.objects.link(e)
        for me in kinds[P[i % G]['k']]: o = bpy.data.objects.new('p', me); S.collection.objects.link(o); o.parent = e
        items.append(e)
    def path(u):
        u = max(0, u)
        # in from the lower right close to the lens, up and round, out top left
        return Vector((8.2 - 14.5 * u - 1.5 * math.sin(u * math.pi), -5.6 + 11 * u ** 1.15, -2.5 + 5.6 * math.sin(min(1, u * 1.25) * math.pi * .62) - 1.1 * u * u))
    world('#ffffff', .8); area((-6, -8, 9), (0, 0, 0), 1500, (4, 4)); area((7, -3, -2), (0, 0, 0), 260, (4, 4), (1, .5, .3))
    camera((0, -13, 1.0), (0, 0, 1.55), 40, ((0, -.6, 0), 1.1)); S.render.film_transparent = True
    def pose(fr):
        for i, e in enumerate(items):
            q = P[i % G]; u = (i + q['j'] + G * fr / FRAMES) / N; p = path(u) + q['o'] * (.8 + .7 * u); tw = math.tau * u * 3
            e.location = p; e.rotation_euler = (q['r'][0] * .35 + math.sin(tw + q['r'][1]) * .9, q['r'][2] * .3 + tw * .35 * q['w'], math.sin(tw * .8 + q['r'][0]) * 1.1); z_ = max(0.001, min(1, (1.0 - u) / .16)); e.scale = [q['s'] * z_ * z_ * (3 - 2 * z_)] * 3
    return pose

# A finished wafer. The rainbow is diffraction: hue follows the radius, the streak follows the light
def wafer():
    R = 3.0; bpy.ops.mesh.primitive_cylinder_add(vertices=360, radius=R, depth=.05); disc = bpy.context.object; bv = disc.modifiers.new('b', 'BEVEL'); bv.width = .02; bv.segments = 5; bv.limit_method = 'ANGLE'
    m = bpy.data.materials.new('wafer'); m.use_nodes = True; nt = m.node_tree; p = next(n for n in nt.nodes if n.type == 'BSDF_PRINCIPLED'); L = nt.links.new; N = nt.nodes.new
    def M(op, x, y=None, z=None):
        n = N('ShaderNodeMath'); n.operation = op
        for i, v in enumerate((x, y, z)):
            if v is None: continue
            if isinstance(v, (int, float)): n.inputs[i].default_value = v
            else: L(v, n.inputs[i])
        return n.outputs[0]
    tc = N('ShaderNodeTexCoord'); sp = N('ShaderNodeSeparateXYZ'); L(tc.outputs['Object'], sp.inputs[0]); x, y = sp.outputs[0], sp.outputs[1]
    phi = N('ShaderNodeValue'); phi.name = 'phi'; r = M('SQRT', M('ADD', M('MULTIPLY', x, x), M('MULTIPLY', y, y))); th = M('ARCTAN2', y, x)
    pitch = .3; cell = lambda v: M('ABSOLUTE', M('SUBTRACT', M('FRACT', M('DIVIDE', M('ADD', v, 30.15), pitch)), .5))
    edge = M('MAXIMUM', cell(x), cell(y)); street = M('GREATER_THAN', edge, .468); rim = M('GREATER_THAN', r, R - .13)
    fine = lambda v, k, w: M('LESS_THAN', M('ABSOLUTE', M('SUBTRACT', M('FRACT', M('MULTIPLY', v, k)), .5)), w)
    ix, iy = M('FLOOR', M('DIVIDE', M('ADD', x, 30.15), pitch)), M('FLOOR', M('DIVIDE', M('ADD', y, 30.15), pitch))
    lx, ly = M('FRACT', M('DIVIDE', M('ADD', x, 30.15), pitch)), M('FRACT', M('DIVIDE', M('ADD', y, 30.15), pitch))
    block = M('ADD', M('MULTIPLY', M('GREATER_THAN', lx, .42), .5), M('MULTIPLY', M('GREATER_THAN', ly, .63), .27))
    def streak(off, pw): return M('POWER', M('ABSOLUTE', M('COSINE', M('SUBTRACT', th, M('ADD', phi.outputs[0], off)))), pw)
    beam = M('ADD', M('ADD', streak(0, 26), M('MULTIPLY', streak(1.15, 60), .7)), M('MULTIPLY', streak(-.8, 120), .6))
    hue = M('FRACT', M('ADD', M('ADD', M('MULTIPLY', r, .46), M('MULTIPLY', block, .16)), M('MULTIPLY', phi.outputs[0], .35)))
    hsv = N('ShaderNodeHueSaturation'); col = N('ShaderNodeCombineColor'); col.mode = 'HSV'; L(hue, col.inputs[0]); col.inputs[1].default_value = .88; col.inputs[2].default_value = 1
    em = M('MULTIPLY', M('MULTIPLY', beam, M('SUBTRACT', 1, M('MULTIPLY', M('MAXIMUM', street, rim), .93))), M('ADD', .55, M('MULTIPLY', block, .7)))
    L(col.outputs[0], p.inputs['Emission Color']); L(M('MULTIPLY', em, 1.25), p.inputs['Emission Strength'])
    base = N('ShaderNodeMix'); base.data_type = 'RGBA'; base.inputs[6].default_value = lin('#3b3431'); base.inputs[7].default_value = lin('#0e0a09'); L(M('MAXIMUM', street, M('MULTIPLY', block, .45)), base.inputs[0]); L(base.outputs[2], p.inputs['Base Color'])
    p.inputs['Metallic'].default_value = 1; p.inputs['Roughness'].default_value = .19; disc.data.materials.append(m)
    disc.rotation_euler = (math.radians(38), math.radians(-14), 0); disc.location = (0, 0, 2.4); bpy.context.view_layer.update()
    gloss('#080504', .2); world('#1a0f0b', .25); area((-6, 3, 9), (0, 0, 2), 900, (8, 2.4), (1, .95, .9)); area((7, 2, 5), (0, 0, 2), 900, (1.6, 7), (1, .42, .14)); area((0, -7, 9), (0, 0, 2), 160, (5, 5))
    if TALL: camera((0, -12.5, 6.4), (0, 0, 2.0), 50)
    else: camera((0, -9.6, 5.2), (-1.35, 0, 1.95), 46)
    q0 = disc.rotation_euler.copy()
    def pose(fr):
        t = fr / (FRAMES - 1); phi.outputs[0].default_value = -.2 + 1.9 * t; disc.rotation_euler = (q0[0] + .10 * math.sin(t * 3), q0[1] + .18 * (t - .5), .5 * t)
    return pose

def plate():
    jp = next((f for f in ('C:/Windows/Fonts/YuGothB.ttc', 'C:/Windows/Fonts/meiryob.ttc', 'C:/Windows/Fonts/msgothic.ttc') if os.path.exists(f)), None)
    num = next((f for f in ('C:/Windows/Fonts/arialbd.ttf',) if os.path.exists(f)), None)
    W, H = 3.3, 1.65
    body = slab(W, H, .05, .1, 12, .014); wm = mat('w', '#f6f8f5', .3, 0, Coat_Weight=.35); body.materials.append(wm); root = bpy.data.objects.new('root', None); S.collection.objects.link(root)
    b = bpy.data.objects.new('b', body); S.collection.objects.link(b); b.parent = root
    g = mat('g', '#0e6a3f', .34, 0, Coat_Weight=.4); steel = mat('s', '#c4c8cb', .28, 1.0); R = (math.pi / 2, 0, 0)
    ring = bpy.data.curves.new('r', 'CURVE'); ring.dimensions = '3D'; ring.bevel_depth = .034; ring.bevel_resolution = 4; sp = ring.splines.new('POLY'); pts = []
    for cx, cz, s in ((W / 2 - .17, H / 2 - .17, 0), (-W / 2 + .17, H / 2 - .17, 90), (-W / 2 + .17, -H / 2 + .17, 180), (W / 2 - .17, -H / 2 + .17, 270)):
        for i in range(9): t = math.radians(s + 90 * i / 8); pts.append((cx + .08 * math.cos(t), -.024, cz + .08 * math.sin(t)))
    sp.points.add(len(pts) - 1); sp.use_cyclic_u = True
    for p, q in zip(sp.points, pts): p.co = (*q, 1)
    ro = bpy.data.objects.new('r', ring); S.collection.objects.link(ro); ring.materials.append(wm); ro.parent = root
    for s, z, loc, f in (('横浜 500', .36, (.02, -.03, .49), jp), ('さ', .36, (-1.29, -.03, -.2), jp), ('12-34', 1.08, (.26, -.03, -.24), num)):
        o = text(s, g, z, loc, R, .03, f, .012 if z > 1 else .003); o.parent = root
    for x in (-1.0, 1.0):
        bpy.ops.mesh.primitive_cylinder_add(vertices=6, radius=.075, depth=.05, location=(x, -.05, .53), rotation=(math.pi / 2, 0, .3)); o = bpy.context.object; o.data.materials.append(steel); o.parent = root
    root.rotation_euler = (math.radians(-13), 0, math.radians(-26)); root.location = (0, 0, H / 2 * math.cos(math.radians(13)) + .02)

    root.rotation_euler = (math.radians(-6), 0, math.radians(-20)); root.location = (0, 0, .92)
    gloss('#060404', .07); world('#160c09', .3)
    trails = []; random.seed(5)
    for i in range(34):
        c = bpy.data.curves.new('t', 'CURVE'); c.dimensions = '3D'; c.bevel_depth = random.choice((.006, .009, .013, .02)); q = c.splines.new('POLY'); q.points.add(60); y = random.uniform(1.0, 7); z = random.choice((.14, .2, .3, .45, .6, .85, 1.0)) + random.uniform(-.05, .05); w = random.uniform(.02, .12)
        for k, pt in enumerate(q.points): xx = -26 + 52 * k / 60; pt.co = (xx, y + .012 * xx * xx * .5, z + w * math.sin(xx * .22 + i), 1)
        e = bpy.data.materials.new('e'); e.use_nodes = True; b_ = next(n for n in e.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'); cc = random.choice(('#ff4a14', '#ff3a08', '#ff4a14', '#ff1c06', '#ff7a30', '#ffe2c8')); b_.inputs['Emission Color'].default_value = lin(cc); b_.inputs['Emission Strength'].default_value = random.uniform(.9, 2.1); c.materials.append(e)
        o = bpy.data.objects.new('t', c); S.collection.objects.link(o); trails.append((c, random.uniform(0, .45)))
    area((-5, -7.5, 4.2), (0, 0, .8), 860, (3, 3)); area((5, -1.5, 2.6), (0, 0, .8), 500, (1.2, 4), (1, .4, .14))
    for l_ in [o for o in S.objects if o.type == 'LIGHT']: l_.visible_glossy = False
    if TALL: camera((-.2, -13.2, 2.4), (0, 0, 1.75), 62)
    else: camera((-.6, -9.6, 1.9), (-1.85, 0, 2.05), 42, ((0, 0, 1), 1.2))
    def pose(fr):
        t = fr / (FRAMES - 1)
        for c, d in trails: k = max(0, min(1, (t * 1.45 - d) / 1.0)); k = 1 - (1 - k) ** 2; c.bevel_factor_start = 0; c.bevel_factor_end = max(.001, k)
        root.rotation_euler[2] = math.radians(-26 + 10 * t)
    return pose

pose = {'cards': cards, 'wafer': wafer, 'plate': plate, 'swirl': swirl}[kind]()
S.world.cycles_visibility.camera = False; S.render.engine = 'CYCLES'; c = S.cycles; c.samples = samples; c.use_denoising = True; c.denoiser = 'OPENIMAGEDENOISE'; c.denoising_use_gpu = True; c.use_adaptive_sampling = True; c.adaptive_threshold = .015; c.max_bounces = 8; c.sample_clamp_indirect = 8
pr = bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type = 'OPTIX'; pr.get_devices()
for d in pr.devices: d.use = d.type == 'OPTIX'
c.device = 'GPU'; S.view_settings.view_transform = 'Standard'; S.view_settings.look = 'None'; S.render.resolution_x = W0; S.render.resolution_y = H0; S.render.image_settings.file_format = 'PNG'; S.render.image_settings.color_mode = 'RGBA' if S.render.film_transparent else 'RGB'; S.render.use_persistent_data = True
if os.environ.get('SPOTS'):
    import json; from bpy_extras.object_utils import world_to_camera_view as wv
    pose(FRAMES - 1); bpy.context.view_layer.update(); q = lambda v: [round(wv(S, S.camera, v).x, 4), round(1 - wv(S, S.camera, v).y, 4)]
    if kind == 'cards':
        es = [o for o in S.objects if o.type == 'EMPTY' and o.children]
        d = [q(e.matrix_world.translation) + [e['fraud']] for e in es]
    else:
        ro = S.objects['root']; d = [q(ro.matrix_world @ Vector(p)) for p in ((-1.65, 0, .825), (1.65, 0, .825), (1.65, 0, -.825), (-1.65, 0, -.825))]
    print('SPOTS', kind, 'p' if TALL else 'l', json.dumps(d), flush=True); sys.exit()
for f in frames:
    fn = os.path.join(out, '%02d.png' % f)
    if os.path.exists(fn): continue
    t0 = time.time(); pose(f); S.render.filepath = fn; bpy.ops.render.render(write_still=True); print('FRAME', f, round(time.time() - t0, 1), flush=True)
