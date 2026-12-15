"""KayKit props (.gltf + texture) -> single embedded .glb for the web (headless Blender).

    blender -b --factory-startup --python blender/convert_props.py -- <src_dir> <out_dir> bow quiver
"""
import bpy, sys, os
a = sys.argv[sys.argv.index("--") + 1:]
src, out, names = a[0], a[1], a[2:]
for n in names:
    for o in list(bpy.data.objects):
        bpy.data.objects.remove(o, do_unlink=True)
    bpy.ops.import_scene.gltf(filepath=os.path.join(src, n + ".gltf"))
    for o in bpy.data.objects:
        o.select_set(True)
    dst = os.path.join(out, n + ".glb")
    bpy.ops.export_scene.gltf(filepath=dst, export_format='GLB', use_selection=True, export_image_format='AUTO')
    print("PROP", n, os.path.getsize(dst))
