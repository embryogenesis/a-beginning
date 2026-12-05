# SPDX-License-Identifier: AGPL-3.0-or-later
# Measures one ratio from the hand-checked zona masks of Letort et al. 2022 (Zenodo 10.5281/zenodo.7152850, CC BY 4.0):
# zona thickness / outer width of the egg with its zona, on the human masks, by area of the ring (thickness = outer radius
# minus the radius of the equal-area hole). Only this ratio is used by the prototype; no outline or image is copied.
# Usage (outside the dataset folder, execute nothing from it):
#   mkdir -p $TMPDIR/letort && cd $TMPDIR/letort && unzip -q <zip> 'SegmentationZonaPellucida/human/clin1_test/mask/*'
#   python3 -I tools/acts/c6-zona-ratio.py $TMPDIR/letort/SegmentationZonaPellucida/human/clin1_test/mask
# Result when run (66 masks): median thickness/outer diameter 0.110 (quartiles 0.101-0.116); inner/outer diameter 0.780.
import sys, glob, math
import numpy as np
from PIL import Image
r=[]
for f in sorted(glob.glob(sys.argv[1]+'/*.png'))[:67]:
    m=np.array(Image.open(f).convert('L'))
    vals=np.unique(m)
    z=m>vals.max()//2 if len(vals)>1 else None
    if z is None or z.sum()<100: continue
    A=z.sum()
    ys,xs=np.nonzero(z)
    # ring: outer radius from bbox, thickness = A/(2*pi*r_mid)
    Do=max(xs.max()-xs.min(), ys.max()-ys.min())+1
    Ro=Do/2
    # solve A = pi(Ro^2-Ri^2)
    Ri2=Ro*Ro-A/math.pi
    if Ri2<=0: continue
    Ri=math.sqrt(Ri2)
    r.append((Ro-Ri, Ri*2, Do))
a=np.array(r)
print(len(a), 'thickness/outer diam: median %.3f  (q1 %.3f q3 %.3f)'%tuple(np.quantile(a[:,0]/a[:,2],[.5,.25,.75])), ' inner/outer diam median %.3f'%np.median(a[:,1]/a[:,2]))
