"""Stage a perspective camera in the host's local axes or render an angle study in Blender."""
import argparse
import json
import math
from pathlib import Path
import sys

import bpy
from bpy_extras.object_utils import world_to_camera_view
from mathutils import Matrix, Vector


def place(scene, camera, host, aim, direction, width, *, up=(0, 1, 0),
          screen=(0.5, 0.55), lens=55):
    """Frame a point in host coordinates. Width is the visible span at its depth in host units.

    Supply a free perspective camera. Direction points from subject to camera.
    Screen coordinates are fractions from the top left. The sensor fit comes from the camera.
    """
    if camera.parent or camera.constraints or camera.data.type != 'PERSP':
        raise ValueError('Use a free perspective camera')
    matrix = host.matrix_world if host else Matrix.Identity(4)
    scale = matrix.to_scale()
    if min(scale) <= 0 or max(scale) > min(scale) * 1.0001 or matrix.to_3x3().determinant() <= 0:
        raise ValueError('Use a uniformly scaled, unmirrored host or an empty at the joint')
    if width <= 0 or lens <= 0 or not all(0 <= v <= 1 for v in screen):
        raise ValueError('Check width, lens and screen coordinates')
    z = (matrix.to_3x3() @ Vector(direction)).normalized()
    x = (matrix.to_3x3() @ Vector(up)).normalized().cross(z)
    if x.length < .01:
        raise ValueError('Choose an up vector distinct from the viewing direction')
    x.normalize()
    y = z.cross(x)
    rot = Matrix((x, y, z)).transposed()
    data = camera.data
    data.lens = lens
    data.shift_x = data.shift_y = 0
    corners = data.view_frame(scene=scene)
    span_x = max(p.x for p in corners) - min(p.x for p in corners)
    span_y = max(p.y for p in corners) - min(p.y for p in corners)
    factor = width * scale.x / span_x
    distance = -corners[0].z * factor
    if not data.clip_start < distance < data.clip_end:
        raise ValueError('Target outside the camera clipping range')
    target = matrix @ Vector(aim)
    offset = (x * ((.5 - screen[0]) * span_x) + y * ((screen[1] - .5) * span_y)) * factor
    camera.matrix_world = Matrix.Translation(target + distance * z + offset) @ rot.to_4x4()
    data.dof.focus_object = None
    data.dof.focus_distance = distance
    return target


def travel(scene, camera, host, start, end, progress, **options):
    """Move between two resting poses (aim, direction, width) on a smooth arc."""
    a, b = Vector(start[1]).normalized(), Vector(end[1]).normalized()
    if not a.length or not b.length or a.dot(b) < -.999:
        raise ValueError('Use an intermediate direction for a half turn')
    t = min(1., max(0., progress))
    t = t**3 * (10 - 15*t + 6*t*t)
    aim = Vector(start[0]).lerp(Vector(end[0]), t)
    direction = a.slerp(b, t)
    width = start[2] + (end[2] - start[2]) * t
    return place(scene, camera, host, aim, direction, width, **options)


def study(argv):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--host', help='Exact object name. Omit for world coordinates.')
    parser.add_argument('--aim', nargs=3, type=float, required=True)
    parser.add_argument('--width', type=float, required=True)
    parser.add_argument('--view', nargs=3, type=float, action='append', required=True)
    parser.add_argument('--up', nargs=3, type=float, default=(0, 1, 0))
    parser.add_argument('--screen', nargs=2, type=float, default=(.5, .55))
    parser.add_argument('--lens', type=float, default=55)
    parser.add_argument('--frames', nargs='+', type=int, required=True)
    parser.add_argument('--out', type=Path, required=True)
    parser.add_argument('--percent', type=int, default=25)
    args = parser.parse_args(argv)
    scene = bpy.context.scene
    host = scene.objects[args.host] if args.host else None
    if not 1 <= args.percent <= 100 or any(
            f < scene.frame_start or f > scene.frame_end for f in args.frames):
        parser.error('Check resolution percentage and scene frame range')
    dest = args.out.resolve()
    dest.mkdir(parents=True, exist_ok=False)
    data = scene.camera.data.copy() if scene.camera else bpy.data.cameras.new('Angle')
    data.animation_data_clear()
    data.dof.use_dof = False
    camera = bpy.data.objects.new('Angle study', data)
    scene.collection.objects.link(camera)
    # Only change the in-memory proof scene. Ignore timeline camera cuts, VSE and post.
    for marker in scene.timeline_markers:
        marker.camera = None
    scene.camera = camera
    r = scene.render
    r.use_border = r.use_sequencer = r.use_compositing = r.use_motion_blur = False
    r.resolution_percentage = args.percent
    r.image_settings.file_format = 'JPEG'
    r.image_settings.color_mode = 'RGB'
    r.image_settings.quality = 94
    r.use_file_extension = True
    records = []
    for i, view in enumerate(args.view):
        for frame in args.frames:
            scene.frame_set(frame)
            target = place(scene, camera, host, args.aim, view, args.width, up=args.up,
                           screen=args.screen, lens=args.lens)
            bpy.context.view_layer.update()
            p = world_to_camera_view(scene, camera, target)
            if math.dist((p.x, 1-p.y), args.screen) > .001:
                raise ValueError('Camera no longer holds the requested screen position')
            name = f'view{i+1:02d}-f{frame:06d}.jpg'
            r.filepath = str(dest / name)
            bpy.ops.render.render(write_still=True)
            records.append(dict(file=name, frame=frame, direction=view, lens=data.lens,
                                screen=[p.x, 1-p.y], depth=p.z, eye=list(camera.location)))
    (dest / 'angles.json').write_text(json.dumps(records, indent=2) + '\n')


if __name__ == '__main__':
    study(sys.argv[sys.argv.index('--') + 1:])
