# PNG mockups + photos -> WebP in assets/upsell.  python -I images.py <png dir>
import cv2,sys,glob,os,numpy as np
here=os.path.dirname(os.path.abspath(__file__));out=os.path.join(here,'..','assets','upsell');os.makedirs(out,exist_ok=True)
rd=lambda f:cv2.imdecode(np.fromfile(f,np.uint8),1)
def wr(im,n,w,q):
    h=round(im.shape[0]*w/im.shape[1]);i=cv2.resize(im,(w,h),interpolation=cv2.INTER_AREA if w<=im.shape[1] else cv2.INTER_CUBIC)
    b=cv2.imencode('.webp',i,[cv2.IMWRITE_WEBP_QUALITY,q])[1];b.tofile(os.path.join(out,n));print(n,w,h,len(b)//1024,'KB')
for f in sorted(glob.glob(os.path.join(sys.argv[1],'u*.png'))):
    im=rd(f);n=os.path.basename(f)[:-4]
    wr(im,n+'.webp',1080,80);wr(im,n+'-sm.webp',680,78)
def ph(src,n,x0,y0,x1,y1):
    wr(rd(os.path.join(here,'mockups',src+'.jpg'))[y0:y1,x0:x1],n+'.webp',min(760,(x1-x0)),82)
ph('belts','photo-class',40,230,700,725)
ph('kick','photo-kick',0,0,732,404)
ph('belts2','photo-welcome',30,215,486,640)
ph('partner','photo-partner',0,0,732,428)
ph('resources','photo-team',0,8,740,265)
ph('poomsae','photo-line',26,4,780,450)
