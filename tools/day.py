"""The glass words and the day of light behind the portfolio.

    blender -b --factory-startup -P tools/day.py -- jobs.json path/to/FunnelDisplay-Bold.ttf

jobs.json is a list; each job renders one run of frames:
    text   the word                 t0, t1  time of day, 0 dawn to 1 deep night
    w, h   frame size               n       number of frames   (only: [..] to pick some)
    scale  word width, 0 to 1       off     word centre from the top, in frame widths
    s      samples                  out     output folder
    blank  true for the bare wall   lamp, boost, den: lamp power, light gain, glass tint
"""
import bpy,sys,math,json,os
from mathutils import Vector
jobs=json.load(open(sys.argv[sys.argv.index('--')+1])); FONT=sys.argv[-1]
K=[ # time, light direction x/z, sun colour, sun power, sky colour, sky power
 (0.00,-1.45,-.30,(1,.42,.26),.25,(.20,.30,.62),.16),
 (0.07,-1.25,-.36,(1,.56,.34),5.5,(.45,.57,.95),.38),
 (0.25,-.85,-.52,(1,.78,.52),7.5,(.55,.72,1),.58),
 (0.50,-.15,-.95,(1,.92,.80),8.5,(.62,.76,1),.70),
 (0.70,.70,-.55,(1,.64,.30),8.0,(.45,.55,.95),.42),
 (0.88,1.15,-.36,(1,.36,.14),6.5,(.22,.32,.85),.26),
 (0.93,-1.0,-.60,(.42,.60,1),.9,(.12,.19,.48),.085),
 (1.00,-.70,-.60,(.45,.62,1),1.0,(.12,.19,.48),.085)]
def key(T):
    T=min(1,max(0,T)); i=max(j for j in range(len(K)) if K[j][0]<=T); 
    if i==len(K)-1: return K[i][1:]
    a,b=K[i],K[i+1]; f=(T-a[0])/(b[0]-a[0]); m=lambda p,q: tuple(m(x,y) for x,y in zip(p,q)) if isinstance(p,tuple) else p+(q-p)*f
    return tuple(m(p,q) for p,q in zip(a[1:],b[1:]))
def build(J):
    text,W,H,S,scale,off=J['text'],J['w'],J['h'],J['s'],J['scale'],J['off']
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc=bpy.context.scene; sc.render.engine='CYCLES'
    pr=bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type='OPTIX'; pr.get_devices()
    for d in pr.devices: d.use=(d.type=='OPTIX')
    c=sc.cycles; sc.render.use_persistent_data=True; c.device='GPU'; c.samples=S; c.use_denoising=True; c.denoiser='OPTIX' if J.get('dn')=='optix' else 'OPENIMAGEDENOISE'; c.denoising_use_gpu=True; c.use_adaptive_sampling=True; c.adaptive_threshold=.03; c.use_auto_tile=False; c.max_bounces=J.get('mb',32); c.transmission_bounces=J.get('mb',32); c.diffuse_bounces=3; c.glossy_bounces=4; c.volume_bounces=0; c.caustics_refractive=True; c.blur_glossy=.4; c.sample_clamp_indirect=6
    sc.render.resolution_x=W; sc.render.resolution_y=H; sc.view_settings.view_transform='AgX'; sc.view_settings.look='AgX - Medium High Contrast'
    P=[(.80,.76,.70)]
    def mat(n):
        m=bpy.data.materials.new(n); m.use_nodes=True; m.node_tree.nodes.clear(); return m,m.node_tree
    m,t=mat('wall'); o=t.nodes.new('ShaderNodeOutputMaterial'); b=t.nodes.new('ShaderNodeBsdfPrincipled'); b.inputs['Base Color'].default_value=(*P[0],1); b.inputs['Roughness'].default_value=.9
    n=t.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value=9; n.inputs['Detail'].default_value=8; bu=t.nodes.new('ShaderNodeBump'); bu.inputs['Strength'].default_value=.06; t.links.new(n.outputs[0],bu.inputs['Height']); t.links.new(bu.outputs[0],b.inputs['Normal']); t.links.new(b.outputs[0],o.inputs[0]); wall=m
    # dispersive glass: one refraction per colour, plus a clean reflection
    m,t=mat('glass'); o=t.nodes.new('ShaderNodeOutputMaterial'); prev=None
    for col,ior in (((1,0,0,1),1.40),((0,1,0,1),1.45),((0,0,1,1),1.51)):
        g=t.nodes.new('ShaderNodeBsdfGlass'); g.inputs['Color'].default_value=col; g.inputs['IOR'].default_value=ior; g.inputs['Roughness'].default_value=.015
        if prev is None: prev=g
        else:
            ad=t.nodes.new('ShaderNodeAddShader'); t.links.new(prev.outputs[0],ad.inputs[0]); t.links.new(g.outputs[0],ad.inputs[1]); prev=ad
    t.links.new(prev.outputs[0],o.inputs[0]); ab=t.nodes.new('ShaderNodeVolumeAbsorption'); ab.inputs['Color'].default_value=(.55,.80,.86,1); ab.inputs['Density'].default_value=J.get('den',.5); t.links.new(ab.outputs[0],o.inputs[1]); glass=m
    bpy.ops.mesh.primitive_plane_add(size=60,location=(0,1.1,0),rotation=(math.pi/2,0,0)); bpy.context.object.data.materials.append(wall)
    f=bpy.data.fonts.load(FONT)
    cu=bpy.data.curves.new('t','FONT'); cu.body=text; cu.font=f; cu.size=1; cu.extrude=.13; cu.bevel_depth=.035; cu.bevel_resolution=8; cu.resolution_u=24; cu.offset=-.012; cu.space_character=1.02
    ob=bpy.data.objects.new('t',cu); sc.collection.objects.link(ob); ob.data.materials.append(glass); ob.hide_render=bool(J.get('blank')); ob.rotation_euler=(math.pi/2,0,0); bpy.context.view_layer.update()
    bb=[Vector(v) for v in ob.bound_box]; w=max(v.x for v in bb)-min(v.x for v in bb); h0=min(v.y for v in bb); h1=max(v.y for v in bb)
    k=10*scale/w; ob.scale=(k,k,k); ob.location=(-(min(v.x for v in bb)+w/2)*k,0,-(h0+h1)/2*k)
    fr=bpy.data.objects.new('fr',None); sc.collection.objects.link(fr)
    bl,_t=mat('blk'); d=_t.nodes.new('ShaderNodeBsdfDiffuse'); d.inputs[0].default_value=(0,0,0,1); _t.links.new(d.outputs[0],_t.nodes.new('ShaderNodeOutputMaterial').inputs[0])
    def bar(x,y,sx,sy):
        bpy.ops.mesh.primitive_cube_add(size=1); e=bpy.context.object; e.parent=fr; e.location=(x,y,0); e.scale=(sx,sy,.05); e.data.materials.append(bl); e.visible_camera=False; e.visible_transmission=False; e.visible_glossy=False
    tall=H>W; ow,oh=(3.4,6.2) if tall else (3.9,3.0)
    for x in (-1,1): bar(x*(ow+15),0,30,90)
    for y in (-1,1): bar(0,y*(oh+20),90,40)
    nx,ny=(3,6) if tall else (4,3)
    for i in range(1,nx): bar(-ow+2*ow*i/nx,0,.13,2*oh)
    for i in range(1,ny): bar(0,-oh+2*oh*i/ny,2*ow,.10)
    s=bpy.data.lights.new('sun','SUN'); s.angle=math.radians(1.1); so=bpy.data.objects.new('sun',s); sc.collection.objects.link(so)
    l=bpy.data.lights.new('key','AREA'); l.size=5; lo=bpy.data.objects.new('key',l); lo.location=(-7,-6,6); lo.rotation_euler=(-lo.location).to_track_quat('-Z','Y').to_euler(); sc.collection.objects.link(lo)
    lp=bpy.data.lights.new('lamp','AREA'); lp.size=1.6; lp.color=(1,.50,.20); lp.energy=0; lm=bpy.data.objects.new('lamp',lp); lm.location=(6.2,-2.2,-1.2); lm.rotation_euler=(Vector((0,.6,0))-lm.location).to_track_quat('-Z','Y').to_euler(); sc.collection.objects.link(lm)
    wd=bpy.data.worlds.new('w'); sc.world=wd; wd.use_nodes=True; bg=wd.node_tree.nodes.get('Background') or wd.node_tree.nodes.new('ShaderNodeBackground')
    cam=bpy.data.cameras.new('c'); cam.lens=60; cam.sensor_width=36; cam.sensor_fit='HORIZONTAL'; co=bpy.data.objects.new('c',cam); co.location=(0,-16.67,0); co.rotation_euler=(math.pi/2,0,0); sc.collection.objects.link(co); sc.camera=co
    # keep the lens square to the word and shift the frame instead, so the letters never lean
    cam.shift_y=-(H/W/2-off)*(1 if tall or W>H else 1)
    N=J['n']
    for i in (J.get('only') or range(N)):
        u=i/max(1,N-1); T=J['t0']+(J['t1']-J['t0'])*u; dx,dz,sc_,se,fc,fs=key(T)
        dr=Vector((dx,1,dz)).normalized(); q=dr.to_track_quat('-Z','Y').to_euler()
        tx=(-.9+1.8*u)*J.get('sweep',1)+J.get('tx',0); tz=J.get('tz',1.0 if not tall else -1.2)
        fr.location=Vector((tx,1.1,tz))-dr*14; fr.rotation_euler=q; so.rotation_euler=q
        s.color=sc_; s.energy=se*J.get('boost',1); l.color=fc; l.energy=fs*600; bg.inputs[0].default_value=(*fc,1); bg.inputs[1].default_value=fs; lp.energy=J.get('lamp',0)
        sc.render.filepath=os.path.join(J['out'],'%02d.png'%i); sc.render.image_settings.file_format='PNG'
        if os.path.exists(sc.render.filepath): continue
        import time; _t0=time.time(); bpy.ops.render.render(write_still=True); print('FRAME',i,round(time.time()-_t0,1),flush=True)
for J in jobs: build(J)
