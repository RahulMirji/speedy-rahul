"""Check camera projection in a clean Blender scene and audit local render sequences."""
import json
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'scripts'))
from check_motion_pass import audit


class MotionPass(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.folder = Path(tmp.name)
        for n in range(10, 16):
            stem = self.folder / f'f{n:04d}'
            stem.with_suffix('.jpg').write_bytes(bytes([n]))
            stem.with_suffix('.json').write_text(json.dumps({'time': 2 + (n-10)/60}))

    def test_complete_pass_with_absolute_timing(self):
        report = audit(self.folder, 3, first=10, start_time=2)
        self.assertTrue(report['coverage_ok'])
        self.assertEqual(report['last_edit_sample'], 14)
        self.assertEqual(report['last'], 15)

    def test_wrong_clock_missing_intermediate_and_empty_last_frame(self):
        (self.folder/'f0011.jpg').unlink()
        (self.folder/'f0012.json').write_text('{"time":2.066667}')
        (self.folder/'f0013.json').unlink()
        (self.folder/'f0015.jpg').write_bytes(b'')
        report = audit(self.folder, 3, first=10, start_time=2)
        self.assertFalse(report['coverage_ok'])
        self.assertEqual(report['missing'], [11, 15])
        self.assertEqual(report['mistimed'], [12, 13])

    def test_repeated_bytes_trigger_review_and_constant_pattern_fails(self):
        (self.folder/'f0012.jpg').write_bytes(bytes([11]))
        report = audit(self.folder, 3, first=10)
        self.assertEqual(report['identical_to_previous'], [12])
        self.assertTrue(report['coverage_ok'])
        with self.assertRaises(ValueError):
            audit(self.folder, 3, pattern='f0010.jpg')


@unittest.skipUnless(shutil.which('blender'), 'Requires Blender')
class Camera(unittest.TestCase):
    def test_framing_on_rotated_parent_with_multiple_sensor_fits(self):
        code = """
import bpy, math, sys
sys.path.insert(0, 'scripts')
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view
from mechanism_camera import place, travel

s = bpy.context.scene
cam, host = s.camera, s.objects['Cube']
host.scale = (2, 2, 2)
host.rotation_euler = (.4, .3, .9)
host.location = (-2, 1, 3)
bpy.context.view_layer.update()
start = ((1, 0, 0), (0, 0, 1), 8)
end = ((-.2, .1, 1), (.5, -.8, .5), 2)
for w, h, fit in ((1080, 1920, 'VERTICAL'), (1920, 1080, 'HORIZONTAL'), (1080, 1920, 'AUTO')):
    s.render.resolution_x, s.render.resolution_y = w, h
    cam.data.sensor_fit = fit
    for u, width in [(0, 8), (.5, 5), (1, 2), (1.25, 2)]:
        p = travel(s, cam, host, start, end, u, screen=(.46, .62))
        bpy.context.view_layer.update()
        a = world_to_camera_view(s, cam, p)
        right = cam.matrix_world.to_3x3() @ Vector((1,0,0))
        b = world_to_camera_view(s, cam, p + right * width * 2)
        assert math.dist((a.x, 1 - a.y), (.46, .62)) < .0001, (fit, a)
        assert abs(b.x - a.x - 1) < .0001, (fit, a, b)
        assert abs(a.z - cam.data.dof.focus_distance) < .0001
        if u == 1:
            eye = cam.location.copy()
        if u > 1:
            assert (eye - cam.location).length < .0001
for direction in [(0, 0, 0), (0, 1, 0)]:
    try:
        place(s, cam, host, (0,0,0), direction, 3)
    except ValueError:
        continue
    raise AssertionError('Degenerate direction accepted')
print('Camera projection passed')
"""
        result = subprocess.run(['blender', '--background', '--factory-startup',
                                 '--disable-autoexec', '--python-exit-code', '1',
                                 '--python-expr', code], cwd=ROOT, capture_output=True,
                                text=True, timeout=60)
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
        self.assertIn('Camera projection passed', result.stdout)


if __name__ == '__main__':
    unittest.main()
