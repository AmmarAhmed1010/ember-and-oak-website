from PIL import Image
from pathlib import Path
base=Path(r'C:\Users\Ammar\.codex\generated_images\01a29410-cba3-7d61-a276-e21865be035c')
out=Path('public/images')
files={'hero':'exec-a888ed20-ba4f-437e-9bf5-5490b0a1f99f.png','origin':'exec-9193367c-3820-487e-8b6f-387c50d65f3b.png','brewing':'exec-3c3be142-c5db-49e7-865d-3c6a8f9d2d40.png','collection':'exec-3a798626-4795-42f1-b594-409113d54515.png'}
for name,file in files.items():
 im=Image.open(base/file).convert('RGB')
 im.thumbnail((1600,1600))
 im.save(out/(name+'.webp'),'WEBP',quality=88)
im=Image.open(base/files['collection']).convert('RGB')
w,h=im.size
for name,box in {'house':(.06,.15,.37,.98),'sunrise':(.35,0,.66,.73),'night':(.65,.19,.98,.99)}.items():
 crop=im.crop(tuple(int(v*(w if i%2==0 else h)) for i,v in enumerate(box)))
 crop.save(out/(name+'.webp'),'WEBP',quality=88)
