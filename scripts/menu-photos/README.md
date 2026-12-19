# Menu photo pipeline

Every roll photo uses the C30 shot as a template, so all rolls look identical
and only the filling changes.

1. `faces.py RAW_DIR OUT_DIR` finds the front cut face of each source photo
   and writes `faces.json` (centre, axes and angle of the ellipse).
2. `composite.py RAW_DIR COMP_DIR faces.json` warps each dish's cut face onto
   the template's face, matches the rice colour, re-tints the salmon in the
   back slices and makes the filling colours more vivid.
3. `grade.py COMP_DIR OUT_DIR` makes the square crop, swaps the white studio
   wall for a dark backdrop and applies the shared colour grade.

Results go to `public/menu/<slug>.jpg` (1200 x 1200).

## Inside-out rolls (U20-U30)

These are not put on a shared template: the outside (plain rice or sesame)
and the garnish behind each roll belong to the dish. `grade_io.py RAW_DIR
OUT_DIR` crops every photo the same way (roll width 86% of the frame, roll
bottom at a fixed height), makes the fillings more vivid and applies the same
grade. The white rice looks like the white studio wall to colour rules, so the
roll is cut out with a segmentation model (`pip install "rembg[cpu]"`, model
`isnet-general-use`, downloaded on first run). Roll boxes are measured by hand
in `PICKS`.
