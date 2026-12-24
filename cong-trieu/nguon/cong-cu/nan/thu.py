import sys, time; sys.path.insert(0, '/home/user/lam-trang/cong-trieu/cong-cu/nan')
import nan as N, numpy as np
t=time.time(); D,g,s=N.khoi(2.7,1.35,2.5,12,0.024,{'nut':1,'ro':0.2}); print('nặn',round(time.time()-t,2),D.shape)
t=time.time(); V,T,n,l=N.boc(D,g,s,3000); print('bọc',round(time.time()-t,2),len(V),len(T),l.min(),l.max(),np.percentile(l,[5,50,95]))
