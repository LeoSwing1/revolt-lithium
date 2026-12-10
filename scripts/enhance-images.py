# Cleans product cutouts in img/a/ (alpha edge, tone, sharpen) and frames them on a 1000x750 canvas with a soft floor shadow -> img/c/<id>.webp + -400 thumb.
# Usage: pip install pillow numpy opencv-python-headless && python3 scripts/enhance-images.py
import glob,os,numpy as np
from PIL import Image,ImageFilter,ImageEnhance,ImageOps
import sys
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src=os.path.join(ROOT,'img/a/'); out=os.path.join(ROOT,'img/c/'); os.makedirs(out,exist_ok=True)
W,H=1000,750
for f in sorted(glob.glob(src+'*.webp')):
    id=os.path.basename(f)[:-5]
    im=Image.open(f).convert('RGBA')
    a=np.array(im.getchannel('A')).astype(np.float32)
    # clean alpha: kill haze, harden edge, remove 1px fringe, soft feather
    a=np.clip((a-50)*1.35,0,255)
    am=Image.fromarray(a.astype(np.uint8)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(.7))
    # keep largest blob only
    import cv2
    m=(np.array(am)>40).astype(np.uint8)
    n,lab,stats,_=cv2.connectedComponentsWithStats(m,8)
    if n>2:
        keep=1+np.argmax(stats[1:,cv2.CC_STAT_AREA]); amn=np.array(am); amn[lab!=keep]=0; am=Image.fromarray(amn)
    rgb=im.convert('RGB')
    # tone: autocontrast on object pixels only
    arr=np.array(rgb).astype(np.float32); mask=np.array(am)>200
    lo=np.percentile(arr[mask],0.6,axis=0); hi=np.percentile(arr[mask],99.4,axis=0)
    arr=np.clip((arr-lo)/(hi-lo+1e-3)*255,0,255)
    rgb=Image.fromarray(arr.astype(np.uint8))
    rgb=ImageEnhance.Color(rgb).enhance(1.06); rgb=ImageEnhance.Contrast(rgb).enhance(1.04)
    rgb=rgb.filter(ImageFilter.UnsharpMask(radius=1.6,percent=70,threshold=2))
    obj=rgb.convert('RGBA'); obj.putalpha(am)
    obj=obj.crop(obj.getbbox())
    # fit into canvas with padding, sit on a soft floor shadow
    pad_w,pad_h=W*0.84,H*0.80
    sc=min(pad_w/obj.width,pad_h/obj.height); obj=obj.resize((max(1,int(obj.width*sc)),max(1,int(obj.height*sc))),Image.LANCZOS)
    cv=Image.new('RGBA',(W,H),(0,0,0,0))
    x=(W-obj.width)//2; y=int(H*0.92)-obj.height
    sh=Image.new('L',(W,H),0)
    from PIL import ImageDraw
    d=ImageDraw.Draw(sh); sw=obj.width*0.92; d.ellipse((W/2-sw/2,y+obj.height-16,W/2+sw/2,y+obj.height+18),fill=120)
    sh=sh.filter(ImageFilter.GaussianBlur(16))
    shadow=Image.new('RGBA',(W,H),(12,31,23,0)); shadow.putalpha(sh)
    cv.alpha_composite(shadow); cv.alpha_composite(obj,(x,y))
    cv.save(out+id+'.webp',quality=86,method=6)
    cv.resize((400,300),Image.LANCZOS).save(out+id+'-400.webp',quality=82,method=6)
    print(id,obj.size)
