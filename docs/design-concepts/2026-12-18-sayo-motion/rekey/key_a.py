# key_a.py: SHIRO's palette-safe green key (Shiro/assets/generated/sayo-dreamina/key.py), adapted for Reboot clip A:
# key colour (0,253,3), crop 76,56 684x1004 (Sayo plus her sway; the "AI" badge at x28-56 is outside), 490x720 out.
import sys, glob, os
import numpy as np
from PIL import Image
src, out = sys.argv[1], sys.argv[2]; os.makedirs(out, exist_ok=True)
K = np.array([0,253,3], float)
for i, f in enumerate(sorted(glob.glob(os.path.join(src, "*.png")))):
    a = np.asarray(Image.open(f).convert("RGB").crop((76,56,760,1060)), float)
    r,g,b = a[...,0],a[...,1],a[...,2]
    spill = g - np.maximum(r,b)
    dist = np.sqrt(((a-K)**2).sum(-1))
    alpha = np.clip((dist-40)/(110-40), 0, 1)
    alpha = np.where(spill < 20, np.maximum(alpha, 1.0*(dist>60)), alpha)
    g2 = np.minimum(g, np.maximum(r,b))
    rgba = np.dstack([r,g2,b,alpha*255]).clip(0,255).astype(np.uint8)
    Image.fromarray(rgba,"RGBA").resize((490,720), Image.LANCZOS).save(os.path.join(out,"k%03d.png"%i))
print(i+1)
