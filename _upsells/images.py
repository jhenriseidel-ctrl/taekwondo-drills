# PNG hero mockups -> WebP in assets/upsell.  python -I images.py <png dir>
import cv2,sys,glob,os,numpy as np
here=os.path.dirname(os.path.abspath(__file__));out=os.path.join(here,'..','assets','upsell');os.makedirs(out,exist_ok=True)
rd=lambda f:cv2.imdecode(np.fromfile(f,np.uint8),1)
def wr(im,n,w,q):
    h=round(im.shape[0]*w/im.shape[1]);i=cv2.resize(im,(w,h),interpolation=cv2.INTER_AREA if w<=im.shape[1] else cv2.INTER_CUBIC)
    b=cv2.imencode('.webp',i,[cv2.IMWRITE_WEBP_QUALITY,q])[1];b.tofile(os.path.join(out,n));print(n,w,h,len(b)//1024,'KB')
for f in sorted(glob.glob(os.path.join(sys.argv[1],'u*-hero.png'))+glob.glob(os.path.join(sys.argv[1],'u*-wide.png'))):
    im=rd(f);n=os.path.basename(f)[:-4]
    wr(im,n+'.webp',1080,80)
    if 'wide' in n: wr(im,n+'-sm.webp',680,78)  # phones only load the wide one
