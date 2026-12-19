import sys, numpy as np, cv2, json
R, out = sys.argv[1], sys.argv[2]
# approx front-face centre (orig px) and search radius
SEED = {'C30':(1744,1873,750),'C31.1':(1938,1744,560),'C32.1':(1809,1873,600),
        'C34':(1615,2067,750),'C35':(1163,1615,700),'C33.1':(1560,1930,650)}
res = {}; tiles = []
for n,(cx,cy,r) in SEED.items():
    img = cv2.imread(f'{R}/{n}.JPG')
    x0,y0 = cx-r, cy-r; roi = img[y0:cy+r, x0:cx+r]
    hsv = cv2.cvtColor(roi, cv2.COLOR_BGR2HSV).astype(np.float32)
    s, v = hsv[...,1]/255, hsv[...,2]/255
    rice = ((v > 0.55) & (s < 0.22)).astype(np.uint8)
    rice = cv2.morphologyEx(rice, cv2.MORPH_OPEN, np.ones((7,7),np.uint8))
    n_, lab, st, cen = cv2.connectedComponentsWithStats(rice)
    # component closest to roi centre among big ones
    best = max(range(1,n_), key=lambda i: st[i,4] / (1 + np.hypot(*(cen[i]-r))/50))
    m = (lab==best).astype(np.uint8)
    cnts,_ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    hull = cv2.convexHull(max(cnts, key=cv2.contourArea))
    (ex,ey),(a,b),ang = cv2.fitEllipse(hull)
    res[n] = [ex+x0, ey+y0, a, b, ang]
    vis = roi.copy(); cv2.ellipse(vis, ((ex,ey),(a,b),ang), (0,0,255), 4)
    cv2.ellipse(vis, ((ex,ey),(a*1.07,b*1.07),ang), (0,255,0), 3)
    vis = cv2.resize(vis, (400,400)); cv2.putText(vis,n,(8,24),0,0.8,(255,255,255),2); tiles.append(vis)
cv2.imwrite(out+'/faces.jpg', np.hstack(tiles))
json.dump(res, open(out+'/faces.json','w'), indent=1); print(json.dumps(res))
