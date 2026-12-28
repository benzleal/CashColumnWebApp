((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={pg:function pg(d,e){this.a=d
this.$ti=e},An:function An(d,e){this.a=d
this.b=e},
dUQ(d,e){var x=new A.kC(d,420,C.e.a6(Date.now(),1000),0,!0)
x.ax=new A.nO(e)
x.at=new A.nO(e)
x.ay=e.length
return x},
kC:function kC(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.e=f
_.f=$
_.ax=_.at=_.Q=_.y=_.w=null
_.ay=g
_.ch=h},
uv:function uv(d,e){this.a=d
this.b=e},
aBD:function aBD(d){this.a=d
this.b=0
this.c=8},
a3g:function a3g(d,e,f,g){var _=this
_.z=$
_.Q=d
_.as=!1
_.a=e
_.b=f
_.c=g
_.e=_.d=0
_.f=!1
_.r=null
_.w=0},
cSa(){return new A.aA9()},
aA9:function aA9(){var _=this
_.b=-1
_.d=_.c=$
_.e=0
_.k1=_.id=_.go=_.fy=_.fx=_.fr=_.dy=_.dx=_.db=_.cy=_.cx=_.CW=_.ch=_.ay=_.ax=_.at=_.as=_.Q=_.z=_.y=_.x=_.w=_.r=_.f=$},
aAw:function aAw(d,e,f){this.a=d
this.b=e
this.c=f},
aAx:function aAx(d,e,f){this.a=d
this.b=e
this.c=f},
aAv:function aAv(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aAm:function aAm(d,e){this.a=d
this.b=e},
aAk:function aAk(d,e,f){this.a=d
this.b=e
this.c=f},
aAn:function aAn(){},
aAj:function aAj(){},
aAl:function aAl(){},
aAi:function aAi(d,e,f){this.a=d
this.b=e
this.c=f},
aAf:function aAf(d){this.a=d},
aAd:function aAd(d){this.a=d},
aAe:function aAe(d){this.a=d},
aAh:function aAh(d){this.a=d},
aAg:function aAg(){},
aAb:function aAb(d,e,f){this.a=d
this.b=e
this.c=f},
aAa:function aAa(){},
aAc:function aAc(d){this.a=d},
aAu:function aAu(d){this.a=d},
aAs:function aAs(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aAo:function aAo(){},
aAt:function aAt(d){this.a=d},
aAp:function aAp(){},
aAq:function aAq(d,e){this.a=d
this.b=e},
aAr:function aAr(d,e,f){this.a=d
this.b=e
this.c=f},
cYy(d){var x,w=B.c([],y.t)
for(x=d;x>=128;){w.push(x&127|128)
x=C.e.a6(x,128)}w.push(x)
return new Uint8Array(B.e_(w))},
ahK:function ahK(d,e,f,g,h,i){var _=this
_.z=$
_.as=_.Q=!1
_.ch=_.ay=_.ax=_.at=0
_.CW=d
_.cx=e
_.cy=f
_.a=g
_.b=h
_.c=i
_.e=_.d=0
_.f=!1
_.r=null
_.w=0},
ap_:function ap_(d,e){this.a=d
this.b=e},
dfs(d){var x,w,v,u="Invalid dictionary size "
if(d===0)throw B.x(A.eD(u+d))
if(d===4294967295)return 40
x=d
w=0
for(;;){v=x&1
if(!(v===0&&x>3))break
x=x>>>1;++w}if(x!==2&&x!==3||w<11||w>30)throw B.x(A.eD(u+d))
return(w-11<<1|v)>>>0},
buf:function buf(d,e){this.a=d
this.b=e},
aho:function aho(){},
atN:function atN(d,e){this.a=d
this.b=e},
dbk(d){var x
if(B.O(d)<1980)x=B.ap(1980,1,1,0,0,0,0)
else x=B.O(d)>2107?B.ap(2107,12,31,23,59,58,0):d
return x},
dbD(d){var x
if(d==null)return null
x=A.dbk(d)
return((B.m1(x)<<3|B.m2(x)>>>3)&255)<<8|((B.m2(x)&7)<<5|B.Cm(x)/2|0)&255},
dbB(d){var x
if(d==null)return null
x=A.dbk(d)
return(((B.O(x)-1980&127)<<1|B.W(x)>>>3)&255)<<8|((B.W(x)&7)<<5|B.af(x))&255},
cVe(){return new A.bv7()},
cVf(d){return A.jb(d>=0&&d<32768?d+64:null)},
d8J(d,e,f,g){var x=e.b,w=f.y==null?0:18,v=d.gaK(),u=f.y
if(u==null)u=null
else u=new A.ai7(e,u,new Uint8Array(16384),D.ae)
return new A.bva(d,e,f,g,x-w,v,u)},
bzb:function bzb(){this.a=0},
aun:function aun(d){var _=this
_.a=$
_.r=_.f=_.e=_.d=_.c=_.b=0
_.y=_.x=_.w=null
_.z=6
_.as=_.Q=!1
_.at=d
_.ax=null
_.ay=1
_.ch=!1
_.CW=0
_.cx=""
_.dx=_.db=_.cy=0
_.dy=!0
_.fr=!1},
chD:function chD(d,e){var _=this
_.a=d
_.d=_.c=_.b=$
_.e=e},
bv7:function bv7(){var _=this
_.a=$
_.c=_.b=null
_.e=$
_.x=_.w=null},
bv9:function bv9(d,e,f){this.a=d
this.b=e
this.c=f},
bv8:function bv8(){},
bva:function bva(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=$
_.x=0
_.y=$
_.z=null
_.Q=!1
_.as=null},
bza:function bza(d,e,f){var _=this
_.b=d
_.d=_.c=0
_.e=e
_.a=f},
ai7:function ai7(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.f=_.e=0
_.a=g},
bv3:function bv3(){},
Vm:function Vm(d){this.a=d
this.c=this.b=0},
chC:function chC(){},
d3N(d,e,f,g,h){var x=A.cVG(),w=A.cVG(),v=A.cVG(),u=new Uint16Array(16),t=new Uint32Array(573),s=new Uint8Array(573)
x=new A.aEh(d,g,x,w,v,u,t,s)
x.aPw(f,e,h)
x.aGL(D.nj)
return x},
d3O(d,e,f,g){var x=d[e*2],w=d[f*2]
if(x>=w)x=x===w&&g[e]<=g[f]
else x=!0
return x},
cVG(){return new A.bNW()},
e3X(d,e,f){var x,w,v,u,t,s,r,q=new Uint16Array(16)
for(x=0,w=1;w<=15;++w){x=x+f[w-1]<<1>>>0
q[w]=x}for(v=d.$flags|0,u=0;u<=e;++u){t=u*2
s=d[t+1]
if(s===0)continue
r=q[s]
q[s]=r+1
r=A.e3Y(r,s)
v&2&&B.C(d)
d[t]=r}},
e3Y(d,e){var x,w=0
do{x=A.nz(d,1)
w=(w|d&1)<<1>>>0
if(--e,e>0){d=x
continue}else break}while(!0)
return A.nz(w,1)},
d9l(d){return d<256?$.d0f()[d]:$.d0f()[256+A.nz(d,7)]},
cW6(d,e,f,g,h){return new A.c6q(d,e,f,g,h)},
nz(d,e){if(d>=0)return C.e.uc(d,e)
else return C.e.uc(d,e)+C.e.cV(2,(~e>>>0)+65536&65535)},
JQ:function JQ(d,e){this.a=d
this.b=e},
aEh:function aEh(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=null
_.e=_.d=0
_.x=_.w=_.r=_.f=$
_.y=2
_.id=_.go=_.fy=_.fx=_.fr=_.dy=_.dx=_.db=_.cy=_.cx=_.CW=_.ch=_.ay=_.ax=_.at=_.as=_.Q=$
_.k1=0
_.p3=_.p2=_.p1=_.ok=_.k4=_.k3=_.k2=$
_.p4=f
_.R8=g
_.RG=h
_.rx=i
_.ry=j
_.x1=_.to=$
_.x2=k
_.ai=_.ar=_.ad=_.aa=_.H=_.aM=_.au=_.y2=_.y1=_.xr=$},
pq:function pq(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bNW:function bNW(){this.c=this.b=this.a=$},
c6q:function c6q(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
Vp:function Vp(d){var _=this
_.c=_.b=_.a=0
_.d=d
_.f=_.e=0
_.r=!1
_.w=32},
Vq:function Vq(d,e){var _=this
_.a=d
_.d=_.c=_.b=0
_.e=e},
d8L(c8,c9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3=c9.b,c4=A.e3b(c9.x,c3),c5=A.d8P(),c6=A.d8P(),c7=new Uint32Array(256)
c7=new A.bvO(c5,c6,c7,new Uint32Array(1024))
x=new Uint32Array(198)
w=new Uint32Array(3)
v=new Uint32Array(3)
u=new Uint32Array(3)
if(c4==null)t=null
else{t=C.e.f1(c8,c4.a)+1
s=new Uint32Array(t)
r=new Uint32Array(t)
t=new A.bvL(s,r,new Uint32Array(t))}s=A.d8T(c9)?C.e.cV(1,c9.c):8
s=new Uint8Array(s)
r=$.hN()===C.c8?0:7
q=new Uint32Array(4096)
p=new Uint32Array(4096)
o=new Uint32Array(3)
n=new Uint32Array(3)
m=new Int32Array(4099)
l=new Uint32Array(4099)
k=new Uint32Array(4099)
j=new Uint32Array(4099)
i=new Uint32Array(12297)
h=new Uint32Array(256)
g=new Uint32Array(36)
f=new Uint32Array(53)
e=new Uint32Array(32)
d=new Uint32Array(256)
a0=new Uint32Array(36)
a1=new Uint32Array(53)
a2=new Uint32Array(32)
a3=J.lQ(C.H.gct(s))
a4=c9.a
a5=a4<2||a4>=4||A.bvR(c9)?C.e.cV(1,c9.c):1
a5=new Uint32Array(a5)
a6=a4===1||a4>=4||A.bvR(c9)?C.e.cJ(1,c9.d):1
a6=new Uint32Array(a6)
a7=a4>=4
a8=a7?C.e.cJ(1,c9.d-1)-1:0
if(a7)a7=2
else a7=A.bvR(c9)?1:0
a9=c3<17
b0=a9?c3:17
b1=c9.w
b2=b1===3
if(b2){b3=C.e.cV(1,a9?c3:17)
a9=b3}else a9=1
a9=new Uint32Array(a9)
b3=b2?3:4
b4=A.e3d(c9)
b5=c9.c
if(b1<4)b1=4
b6=A.Jv(c9)
b7=C.e.cV(1,A.Jv(c9))
b8=C.e.cV(1,A.Jv(c9))
b9=C.e.cV(1,C.e.cV(1,A.Jv(c9)))
c0=C.e.cJ(1,A.Jv(c9)-3)
c1=A.Jv(c9)
c2=A.d8T(c9)?C.e.cV(1,b5):1
s=new A.bvP(c9,a5,a6,b4,64-b5,b1,b6,b7,b8-1,b9-1,c0,56-b5+c1,a8,a7,b3,b0,a9,new Uint32Array(c2),s,a3,r,q,p,o,n,m,l,k,j,i,new A.bvT(h,g,f,e,d,a0,a1,a2),new A.bvS())
r=b2?3:4
q=new Uint8Array(c8+32)
r=r===3?3:4
B.hP(q)
r=C.e.f1(c8,r)
r=new Uint32Array((r+2)*4)
p=new Uint32Array(64)
o=new Uint32Array(32)
n=new Uint32Array(64)
m=new Int16Array(53)
l=new Uint8Array(512)
k=new Uint16Array(53)
j=new Uint32Array(54)
p=new A.bvX(p,o,n,m,l,k,j,new Uint8Array(512),new A.a_y(A.Jt(9,36),A.Jt(9,36)),new A.a_y(A.Jt(8,32),A.Jt(8,32)),new A.a_y(A.Jt(9,53),A.Jt(9,53)))
o=C.e.aW(c8,1)
o=new Uint8Array(c8+o+1024)
n=a4===5
c3=n&&c3>=17
m=A.dfu(c9)
p.Q=a4
c7.w=A.ei2(c9)
c7.x=a4===0&&c9.f>0
c7.Q=A.dfu(c9)
c7.as=a4<3
c6.c=c5.c=n&&c9.r>=2
s.eD()
return new A.bvw(c7,s,new A.bvV(q,r),p,new A.bvU(x),o,c4,t,c3,w,v,u,m,null)},
Vr(d,e,f,g){var x=e?1:0,w=x|f<<1|g<<3
d.b4(w&255)
d.b4(w>>>8&255)
d.b4(w>>>16&255)},
e35(d,e,f){var x,w=d[e]
for(x=e+1;x<f;++x)if(d[x]!==w)return!1
return!0},
bvw:function bvw(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n
_.Q=o
_.as=p
_.at=!0
_.ax=q},
d8M(){var x=new Uint32Array(1024),w=new Uint32Array(1024)
return new A.bvx(x,w,new Uint32Array(1024))},
bvx:function bvx(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=0},
ahP:function ahP(d,e,f,g,h,i,j,k){var _=this
_.y=d
_.as=e
_.cx=_.CW=_.ch=_.ay=_.ax=_.at=$
_.cy=f
_.db=g
_.dx=h
_.dy=$
_.go=_.fy=_.fx=_.fr=0
_.id=!1
_.k1=0
_.k2=$
_.k3=!1
_.a=i
_.b=j
_.c=k
_.e=_.d=0
_.f=!1
_.r=null
_.w=0},
cVg:function cVg(d,e,f,g,h,i,j,k,l,m){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m},
d8O(d,e,f,g,h,i){var x,w,v,u,t,s,r,q
if(f&&e<256)x=0
else if(e>=256&&e<65792)x=1
else x=e<4294967295?2:3
if(i===0)w=0
else if(i<256)w=1
else{v=i<65536?2:3
w=v}d.b4(40)
d.b4(181)
d.b4(47)
d.b4(253)
v=f?32:0
u=g?4:0
d.b4((x<<6|v|u|w)>>>0)
if(!f)d.b4(h-10<<3>>>0)
t=D.yt[w]
for(s=0;s<t;++s)d.b4(C.e.n3(i,s<<3>>>0)&255)
r=x===1?e-256:e
q=x===0?1:C.e.cV(1,x)
for(s=0;s<q;++s){d.b4(C.e.S(r,256))
r=C.e.a6(r,256)}},
bvC:function bvC(d,e,f){this.a=d
this.b=e
this.c=f},
Ju(d){return new A.ahT(d,null,null)},
deP(d,a0,a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
if(a0>=a1)A.eb9()
for(x=a2.$flags|0,w=a3;w>=0;--w){x&2&&B.C(a2)
a2[w]=0}v=B.hP(d)
u=(d[a0]&15)+5
if(u>a4)A.e68(u,a4)
t=C.e.cV(1,u)
s=t+1
r=u+1
q=a3+1
p=t
o=4
n=0
m=!1
for(;;){if(!(s>1&&n<=a3))break
if(m){for(l=0,k=3;k===3;){k=A.cWU(v,a0,a1,o,2)
o+=2
l+=k}n+=l
if(n>q)A.ec2()
if(n>a3)break}j=(p<<1>>>0)-1-s
i=r-1
h=A.cWU(v,a0,a1,o,i)
if(h<j){o+=i
g=h}else{g=A.cWU(v,a0,a1,o,r)
if(g>=p)g-=j
o+=r}f=g-1
s-=f<0?-f:f
if(s<0)A.ea1()
x&2&&B.C(a2)
a2[n]=f;++n
m=f===0
if(s<p){if(s<=1)break
r=C.e.ghM(s)-1+1
p=C.e.cJ(1,r-1)}}if(s!==1)A.ea0()
e=C.e.aW(o+7,3)
if(a0+e>a1)A.eba()
return new A.bvF(a2,n-1,u,e)},
ecs(d,e,f,g,h,i){var x,w,v,u,t,s,r,q,p,o=C.e.cV(1,g)
d.b=g
x=d.a
w=$.d2k()
A.cYE(e,f,o,h,i)
for(v=i.$flags|0,u=x.$flags|0,t=0;t<o;++t){s=h[t]
r=i[s]
v&2&&B.C(i)
i[s]=r+1
q=g-w[r]
p=C.e.cJ(r,q)
u&2&&B.C(x)
x[t]=(s|q<<8|p-o<<16)>>>0}},
cWU(d,e,f,g,h){var x,w,v,u
if(h===0)return 0
x=e+C.e.aW(g,3)
if(x+4<=f)w=d.getUint32(x,!0)
else for(w=0,v=0;v<4;++v){u=x+v
if(u<f)w|=C.e.cV(d.getUint8(u),v<<3>>>0)}return(w>>>(g&7)&C.e.cJ(1,h)-1)>>>0},
cYE(d,e,f,g,h){var x,w,v,u,t,s,r,q,p=f-1
for(x=h.$flags|0,w=g.$flags|0,v=p,u=0;u<=e;++u){t=d[u]
if(t===-1){w&2&&B.C(g)
g[v]=u;--v
x&2&&B.C(h)
h[u]=1}else{x&2&&B.C(h)
h[u]=t}}s=(f>>>1)+(f>>>3)+3
for(r=0,u=0;u<=e;++u){t=d[u]
for(q=0;q<t;++q){w&2&&B.C(g)
g[r]=u
do r=(r+s&p)>>>0
while(r>v)}}if(r!==0)A.ebc()},
eb9(){return B.a2(A.Ju("Table description is empty"))},
ec2(){return B.a2(A.Ju("Zero run runs past the last symbol"))},
ea1(){return B.a2(A.Ju("Probabilities overshoot the table size"))},
ea0(){return B.a2(A.Ju("Probabilities do not add up to the table size"))},
eba(){return B.a2(A.Ju("Table description is truncated"))},
ebc(){return B.a2(A.Ju("Table spread did not return to its start"))},
e68(d,e){return B.a2(A.Ju("Accuracy log "+d+" exceeds the "+e+" allowed here"))},
bvG:function bvG(d){this.a=d
this.b=0},
bvF:function bvF(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ahT:function ahT(d,e,f){this.a=d
this.b=e
this.c=f},
cVi(d){return new A.ahS(d,null,null)},
cYC(d,e,f){var x,w,v,u
if(e<=1)return 5
x=C.e.ghM(e-1)-1-2
w=x>=0&&x<d?x:d
x=C.e.ghM(e)-1+1
v=C.e.ghM(f)-1+2
u=x<v?x:v
if(u>w)w=u
if(w<5)w=5
return w>d?d:w},
cYB(d,e,a0,a1,a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=a3?-1:1,f=C.e.uc(a0,a2)
C.e.f1(0,a0)
C.e.cJ(1,62-a2-20)
x=C.e.cJ(1,20-a2)
w=new A.ahU(a2,x)
w.a9W(1048576,0,0,a0)
v=C.e.cJ(1,a2)
for(u=d.$flags|0,t=21-a2,s=v,r=0,q=0,p=0;p<=a1;++p){o=e[p]
if(o===a0)return!1
if(o===0){u&2&&B.C(d)
d[p]=0
continue}if(o<=f){u&2&&B.C(d)
d[p]=g;--s
continue}w.aeg(o)
n=w.f
m=C.e.f1(n,x)
if(m<8){l=n-m*x
k=D.cCY[m]
j=C.e.q7(k,a2)
i=C.e.cJ(k&v-1,t)
n=!0
if(l<=j)if(l===j){h=w.r
if(h<=i)n=h===i&&w.w!==0}else n=!1
if(n)++m}if(m>q){q=m
r=p}u&2&&B.C(d)
d[p]=m
s-=m}x=d[r]
if(-s>=C.e.aW(x,1))A.eaV(d,e,a0,a1,a2,g)
else{u&2&&B.C(d)
d[r]=x+s}return!0},
eaV(d,e,a0,a1,a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=2097152,g=C.e.uc(a0,a2),f=C.e.uc(a0*3,a2+1)
for(x=d.$flags|0,w=a0,v=0,u=0;u<=a1;++u){t=e[u]
if(t===0){x&2&&B.C(d)
d[u]=0}else if(t<=g){x&2&&B.C(d)
d[u]=a3;++v
w-=t}else if(t<=f){x&2&&B.C(d)
d[u]=1;++v
w-=t}else{x&2&&B.C(d)
d[u]=-2}}s=C.e.cJ(1,a2)
r=s-v
if(r===0)return
if(C.e.f1(w,r)>f){f=C.e.f1(w*3,r*2)
for(u=0;u<=a1;++u)if(d[u]===-2&&e[u]<=f){x&2&&B.C(d)
d[u]=1;++v
w-=e[u]}r=s-v}s=a1+1
if(v===s){for(q=0,p=0,u=0;u<=a1;++u){o=e[u]
if(o>p){p=o
q=u}}s=d[q]
x&2&&B.C(d)
d[q]=s+r
return}if(w===0){for(u=0;r>0;){n=d[u]
if(n>0){--r
x&2&&B.C(d)
d[u]=n+1}u=C.e.S(u+1,s)}return}s=C.e.cJ(1,20-a2)
m=new A.ahU(a2,s)
n=(s>>>1)-1
m.x=n
m.z=m.y=2097151
m.a9W(r*s+n,2097151,2097151,w)
for(u=0;u<=a1;++u)if(d[u]===-2){n=e[u]
l=C.e.f1(m.x,s)
m.aeg(n)
k=m.z+m.w
j=m.y+m.r+C.e.a6(k,h)
m.z=C.e.S(k,h)
m.y=C.e.S(j,h)
n=m.x+(m.f+C.e.a6(j,h))
m.x=n
i=C.e.f1(n,s)-l
if(i<1)throw B.x(A.cVi("Accuracy of "+a2+" is too small for "+a1+" symbols"))
x&2&&B.C(d)
d[u]=i}return},
cQp(d,e,f,g,h){var x,w,v,u,t,s,r=C.e.cJ(1,h),q=h-5,p=r+1,o=h+1,n=d.$flags|0,m=e,l=r,k=4,j=0,i=!1
for(;;){if(!(j<=g&&p>1))break
if(i){x=j
for(;;){if(!(x<=g&&f[x]===0))break;++x}if(x>g)break
for(w=j;v=w+24,x>=v;w=v){q|=C.e.cJ(65535,k)
u=m+1
n&2&&B.C(d)
d[m]=q&255
m=u+1
d[u]=q>>>8&255
q=q>>>16}for(;v=w+3,x>=v;w=v){q|=C.e.cJ(3,k)
k+=2}q|=C.e.cJ(x-w,k)
k+=2
if(k>16){u=m+1
n&2&&B.C(d)
d[m]=q&255
m=u+1
d[u]=q>>>8&255
q=q>>>16
k-=16}j=x}x=j+1
t=f[j]
s=(l<<1>>>0)-1-p
p-=t<0?-t:t;++t
if(t>=l)t+=s
q=(q|C.e.cJ(t,k))>>>0
k+=o
if(t<s)--k
i=t===1
if(p<1)throw B.x(A.cVi("Probabilities overshoot the table size"))
while(p<l){--o
l=l>>>1}if(k>16){u=m+1
n&2&&B.C(d)
d[m]=q&255
m=u+1
d[u]=q>>>8&255
q=q>>>16
k-=16}j=x}if(p!==1)throw B.x(A.cVi("Probabilities do not add up to the table"))
n&2&&B.C(d)
d[m]=q&255
d[m+1]=C.e.aW(q,8)&255
return m+C.e.aW(k+7,3)-e},
Jt(d,e){var x=C.e.cJ(1,d)
x=new Uint16Array(x)
return new A.bvE(x,new Int32Array(e*2))},
ahS:function ahS(d,e,f){this.a=d
this.b=e
this.c=f},
bvE:function bvE(d,e){var _=this
_.a=d
_.b=e
_.c=0
_.d=-1},
l1(d){return new A.ahW(d,null,null)},
e37(){var x=new Uint8Array(256),w=new Int16Array(256),v=new Uint8Array(64),u=new Uint16Array(256),t=new Uint32Array(13),s=new Uint32Array(64)
return new A.bvI(x,w,v,u,t,new A.bvG(s),new A.Vp(new DataView(new ArrayBuffer(0))))},
ege(d,e,f,g,h){var x,w,v,u,t,s,r,q,p,o
if(e>=f)A.ebt()
x=d[e]
w=h.a
if(x>=128){v=x-127
u=C.e.aW(v+1,1)
t=e+1
if(t+u>f)A.e7z()
for(s=w.$flags|0,r=0;r<v;r+=2){q=d[t+(r>>>1)]
s&2&&B.C(w)
w[r]=q>>>4
p=r+1
if(p<v)w[p]=q&15}o=1+u}else{t=e+1
if(t+x>f)A.e6Y()
v=A.ea9(d,t,x,w,h)
o=1+x}A.e6t(g,w,v,h.e)
return o},
ea9(d,e,f,g,h){var x,w,v,u,t,s,r,q,p,o=A.deP(d,e,e+f,h.b,255,6),n=h.f
A.ecs(n,o.a,o.b,o.c,h.c,h.d)
x=h.r
w=o.d
if(!x.SB(d,e+w,f-w))A.ebA()
v=n.a
u=n.b
t=x.lW(u)
s=x.lW(u)
if(x.r||x.b>x.w)A.ebB()
for(n=g.$flags|0,r=0;;){if(r+2>=256)A.dcZ()
q=v[t]
p=r+1
n&2&&B.C(g)
g[r]=q&255
t=(q>>>16)+x.lW(q>>>8&255)
x.a2G()
if(x.r||x.b>x.w){r=p+1
g[p]=v[s]&255
break}if(p+2>=256)A.dcZ()
q=v[s]
r=p+1
g[p]=q&255
s=(q>>>16)+x.lW(q>>>8&255)
x.a2G()
if(x.r||x.b>x.w){p=r+1
g[r]=v[t]&255
r=p
break}}return r},
e6t(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h
if(f<1||f>=256)A.ebC(f)
for(x=0,w=0;w<f;++w){v=e[w]
if(v>11)A.ebE(v)
if(v>0)x+=C.e.cJ(1,v-1)}if(x===0)A.e7S()
u=C.e.ghM(x)-1+1
if(u>11)A.ebb(u)
t=C.e.cJ(1,u)
s=t-x
if(s<=0||(s&s-1)>>>0!==0)A.ebF()
r=C.e.ghM(s)
e.$flags&2&&B.C(e)
e[f]=r-1+1
q=d.c=f+1
for(r=g.$flags|0,v=12;v>=0;--v){r&2&&B.C(g)
g[v]=0}for(p=0;p<q;++p){v=e[p]
if(v>0){o=g[v]
n=C.e.cJ(1,v-1)
r&2&&B.C(g)
g[v]=o+n}}m=g[1]
if(m<2||(m&1)!==0)A.ebD(m)
for(l=0,v=1;v<=u;++v){k=g[v]
r&2&&B.C(g)
g[v]=l
l+=k}if(l!==t)A.ebG()
j=d.a
d.b=u
for(o=j.$flags|0,n=u+1,p=0;p<q;++p){v=e[p]
if(v===0)continue
i=(p|n-v<<8)>>>0
k=C.e.cJ(1,v-1)
h=g[v]
for(w=0;w<k;++w){o&2&&B.C(j)
j[h+w]=i}r&2&&B.C(g)
g[v]=h+k}},
ebt(){return B.a2(A.l1("Tree description is empty"))},
e7z(){return B.a2(A.l1("Direct weights are truncated"))},
e6Y(){return B.a2(A.l1("Compressed weights are truncated"))},
ebA(){return B.a2(A.l1("Weight bitstream is empty or unterminated"))},
ebB(){return B.a2(A.l1("Weight bitstream lacks its two initial states"))},
dcZ(){return B.a2(A.l1("Too many weights"))},
e7S(){return B.a2(A.l1("Every weight is zero"))},
ebF(){return B.a2(A.l1("Weights do not complete a Huffman tree"))},
ebG(){return B.a2(A.l1("Weights do not fill the table exactly"))},
ebC(d){return B.a2(A.l1("Weight count "+d+" is out of range"))},
ebE(d){return B.a2(A.l1("Weight "+d+" exceeds the longest code allowed"))},
ebD(d){return B.a2(A.l1("A complete tree needs an even count of two or more longest codes, not "+d))},
ebb(d){return B.a2(A.l1("Table log "+d+" is too large"))},
bvJ:function bvJ(d){this.a=d
this.c=this.b=0},
ahW:function ahW(d,e,f){this.a=d
this.b=e
this.c=f},
bvI:function bvI(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
d8P(){var x=new Uint16Array(256),w=new Uint8Array(256),v=new Uint8Array(1024),u=new Uint32Array(256),t=new Uint32Array(514),s=new Uint16Array(514),r=new Uint8Array(514),q=new Uint16Array(514),p=new Uint32Array(192),o=new Uint32Array(192),n=new Uint32Array(14),m=new Uint16Array(12)
return new A.bvH(x,w,v,u,t,s,r,q,p,o,n,m,new Uint16Array(12))},
ahV:function ahV(d,e,f){this.a=d
this.b=e
this.c=f},
bvH:function bvH(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
_.a=d
_.b=e
_.c=!1
_.d=f
_.e=g
_.r=_.f=0
_.w=h
_.x=i
_.y=j
_.z=k
_.Q=l
_.as=m
_.at=n
_.ax=o
_.ay=p
_.ch=!1},
e3b(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k
if(d<7||e<27)return null
x=7-(d/3|0)
w=e-x
if(w<6)w=6
else if(w>30)w=30
v=d>=8?32:64
if(d<4)u=4
else u=d>8?8:d
if(u>w)u=w
t=w-u
s=A.e3a(v,x)
r=A.buV()
q=new Int32Array(64)
p=new Int32Array(64)
o=new Uint32Array(64)
n=C.e.cJ(1,t+u)
m=new Uint32Array(n)
n=new Uint32Array(n)
l=C.e.cJ(1,t)
k=new A.bvK(v,u,t,e,m,n,new Uint8Array(l),r,q,p,o,s)
k.ax=A.d8Q(v,x,32)
return k},
e3a(d,e){return A.d8Q(d,e,0)},
d8Q(d,e,f){var x,w,v,u,t=d<64?d:64,s=e>0&&e<=t?t-e:0
for(x=s+e,w=f+32,v=s,u=0;v<x;++v)if(v>=f&&v<w)u=(u|C.e.cJ(1,v-f))>>>0
return u},
e38(d,e,f,g,h){return A.cYF(d,e,f,g,h)},
e39(d,e,f,g,h){var x,w,v=0
for(;;){x=e-v
if(x>f){w=g-v
x=w>h&&d[x-1]===d[w-1]}else x=!1
if(!x)break;++v}return v},
bvL:function bvL(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.f=_.e=_.d=0},
bvS:function bvS(){var _=this
_.a=null
_.f=_.e=_.d=_.c=_.b=0},
bvK:function bvK(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.x=k
_.y=l
_.z=m
_.Q=n
_.as=0
_.at=o
_.ch=_.ay=_.ax=0
_.CW=1},
dft(d){if(d<-131072)return-131072
if(d===0)return 3
return d>22?22:d},
dfu(d){return d.a===5&&d.r>=2?d.r+5:6},
ei2(d){var x
if(d.a!==5)return 64
x=d.r
if(x===0)x=32
else x=x===2?16:8
return x},
cYD(d,e){var x,w,v,u,t,s,r,q,p=A.dft(d),o=e<=262144?1:0,n=e<=131072?1:0,m=e<=16384?1:0,l=D.dcL[o+n+m]
o=p<0
x=(o?0:p)*7
w=l[x+6]
v=l[x]
u=l[x+1]
t=l[x+2]
s=6
for(;;){if(!(s<31&&C.e.cV(1,s)<e))break;++s}if(v>s)v=s
r=v+1
if(t>r)t=r
q=u-(w>=5?1:0)
if(q>v)u-=q-v
if(v<10)v=10
n=D.cNS[w]
m=l[x+3]
o=o?-p:l[x+5]
return new A.bvM(n,v,t,u,m,o,D.cTY[w],l[x+4],w+1)},
bvM:function bvM(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
d8R(d,e){var x=e<256?0:6,w=e>=1024?1:0,v=e>=16384?1:0
return d+x+3+w+v},
w9(d,e,f,g,h,i){var x,w,v=h>31?1:0,u=h>4095?1:0,t=1+v+u
if(t===1){d.$flags&2&&B.C(d)
d[e]=(i|h<<3)>>>0}else{x=i|(t===2?1:3)<<2|h<<4
for(v=d.$flags|0,w=0;w<t;++w){v&2&&B.C(d)
d[e+w]=x&255
x=x>>>8}}if(i===1){v=f[g]
d.$flags&2&&B.C(d)
d[e+t]=v
return t+1}if(h>0){v=e+t
C.H.d2(d,v,v+h,f,g)}return t+h},
d8S(d,e,f,g,h,i,j){var x,w,v,u,t,s,r
if(h===3){x=f<256||j?0:1
w=10}else if(h===4){x=2
w=14}else{x=3
w=18}for(v=4+w,u=1,t=0;t<v;++t)u*=2
s=i+(x<<2>>>0)+f*16+g*u
for(v=d.$flags|0,t=0;t<h;++t){r=C.e.S(s,256)
v&2&&B.C(d)
d[e+t]=r
s=C.e.a6(s,256)}},
bvO:function bvO(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.r=_.f=_.e=!1
_.w=64
_.z=_.y=_.x=!1
_.Q=6
_.as=!1},
bvR(d){var x=d.a
return(x===2||x===3)&&d.b<=14},
d8T(d){var x=d.a
return(x===2||x===3)&&d.b>14},
Jv(d){var x=d.e
if(x<4)return 4
return x>6?6:x},
e3d(d){var x,w=C.e.cV(1,d.e)
if(d.a>=4)return w
x=C.e.cV(1,A.Jv(d))
return w<x?w:x},
Do(d,e){var x,w,v,u,t
for(x=d.length,w=d.$flags|0,v=0;v<x;++v){u=d[v]
t=u<=e?0:u-e
w&2&&B.C(d)
d[v]=t}},
bvQ(d,e){var x,w,v,u,t,s
for(x=d.length,w=d.$flags|0,v=e+2,u=0;u<x;++u){t=d[u]
if(t===1)continue
s=t<v?0:t-e
w&2&&B.C(d)
d[u]=s}},
e3c(d,e,f,g,h){var x,w,v=0
for(;;){x=e-v
if(x>g){w=f-v
x=w>h&&d[x-1]===d[w-1]}else x=!1
if(!x)break;++v}return v},
bvP:function bvP(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n
_.Q=o
_.as=p
_.at=q
_.ax=r
_.ay=s
_.ch=t
_.CW=0
_.cx=u
_.cy=v
_.db=w
_.dx=x
_.dy=a0
_.fr=a1
_.fx=a2
_.fy=a3
_.go=a4
_.id=a5
_.k1=a6
_.k2=a7
_.k3=a8
_.k4=a9
_.ok=b0
_.p1=null
_.R8=_.p4=_.p3=_.p2=0
_.rx=_.RG=!1},
cVj(d,e,f){var x,w,v,u,t,s
for(x=d.$flags|0,w=e==null,v=0,u=0;u<f;++u){t=w?0:C.e.aW(e.b[u*2]+65536-1,16)
s=t!==0?C.e.cJ(1,10-t):1
x&2&&B.C(d)
d[u]=s
v+=s}return v},
cVk(d){var x,w,v
for(x=d.length,w=0,v=0;v<x;++v)w+=d[v]
return w},
bvT:function bvT(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.w=_.r=_.f=_.e=0
_.x=h
_.y=i
_.z=j
_.Q=k
_.ch=_.ay=_.ax=_.at=_.as=0
_.CW=!1
_.dx=_.db=_.cy=_.cx=null},
dfw(d,e,f){var x,w,v
if(e>3){x=d[1]
d.$flags&2&&B.C(d)
d[2]=x
d[1]=d[0]
d[0]=e-3
return}x=f?1:0
w=e-1+x
if(w===0)return
v=w===3?d[0]-1:d[w]
if(w>=2){x=d[1]
d.$flags&2&&B.C(d)
d[2]=x}x=d[0]
d.$flags&2&&B.C(d)
d[1]=x
d[0]=v},
ei3(d,e,f,g,h){var x,w,v,u,t,s,r,q,p,o=f.f
for(x=o.$flags|0,w=g;w<h;++w){v=w<<2>>>0
u=v+2
t=o[u]
s=o[v]===0
if(t<=3){r=t-1
q=r+(s?1:0)
p=q===3?e[0]-1:e[q]
q=r+(s?1:0)
if((q===3?d[0]-1:d[q])!==p){x&2&&B.C(o)
o[u]=p+3}}A.dfw(d,o[u],s)
A.dfw(e,t,s)}},
bvU:function bvU(d){var _=this
_.a=d
_.b=0
_.f=_.e=_.d=_.c=$},
dfv(d){return d<64?$.d2l()[d]:A.M6(d)+19},
cYA(d){return d<128?$.d2m()[d]:A.M6(d)+36},
cVl(d,e,f,g,h,i,j,k){var x,w,v,u,t,s
for(x=0,w=0;w<=f;++w)if(e[w]!==0)x=w
if(d===1)v=0
else if(d===0)v=A.d8V(h,i,e,x)
else{u=A.d8U(g.r?g.b:g.a,e,x)
if(u<0)return k*10
v=C.e.aW(u,8)}for(t=j==null,w=0;w<=x;++w){s=e[w]
if(s!==0)v+=s*(t?w:j[w])}return v>>>3},
d8V(d,e,f,g){var x,w,v,u,t,s=8-e
for(x=0,w=0;w<=g;++w){v=d[w]
u=f[w]
t=$.d1i()
x+=u*t[C.e.cJ(v!==-1?v:1,s)]}return x>>>8},
e3e(d,e,f){var x,w,v,u
for(x=0,w=0;w<=e;++w){v=d[w]
u=C.e.f1(256*v,f)
if(v!==0&&u===0)u=1
x+=v*$.d1i()[u]}return x>>>8},
d8U(d,e,f){var x,w,v,u,t,s,r,q,p
if(d.d<f)return-1
x=d.c
w=x+1<<8>>>0
for(v=d.b,u=0,t=0;t<=f;++t){s=e[t]
if(s===0)continue
r=v[t*2]
q=C.e.aW(r,16)+1
p=(q<<8>>>0)-C.e.q7((q<<16>>>0)-(r+C.e.cJ(1,x))<<8>>>0,x)
if(p>=w)return-1
u+=s*p}return u},
ahZ:function ahZ(d,e,f){this.a=d
this.b=e
this.c=f},
bvV:function bvV(d,e){var _=this
_.a=d
_.e=0
_.f=e
_.r=0},
a_y:function a_y(d,e){var _=this
_.a=d
_.b=e
_.r=_.f=_.e=_.d=_.c=!1},
bvX:function bvX(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n
_.Q=3
_.ax=_.at=_.as=0},
cYG(d,e){return e===0?d:((d&D.yF[32-e]-1)>>>0)*D.yF[e]},
et(d,e,f,g){var x=d.getUint32(e,!0),w=d.getUint32(e+4,!0),v=f===4?2654435761:3474701532,u=D.d_i[f],t=x&65535,s=x>>>16,r=w&65535,q=u&65535,p=u>>>16,o=v&65535,n=t*q,m=C.e.a6(n,65536)+t*p+s*q,l=C.e.a6(m,65536)+t*o+s*p+r*q,k=(l&65535)+(C.e.a6(l,65536)+t*(v>>>16)+s*o+r*p+(w>>>16)*q&65535)*65536
if(g>=32)return C.e.m8(k,g-32)
return k*D.yF[32-g]+C.e.m8((n&65535)+(m&65535)*65536,g)},
ei4(d,e){var x=d&65535,w=e&65535
return x*w+((d>>>16)*w+x*(e>>>16)&65535)*65536>>>0},
cYF(d,e,f,g,h){var x,w=0
for(;;){x=f+w
if(!(x+4<=h&&e.getUint32(x,!0)===e.getUint32(g+w,!0)))break
w+=4}for(;;){x=f+w
if(!(x<h&&d[x]===d[g+w]))break;++w}return w},
ahU:function ahU(d,e){var _=this
_.a=d
_.b=e
_.z=_.y=_.x=_.w=_.r=_.f=_.e=_.d=_.c=0},
ahQ:function ahQ(d,e){this.a=d
this.b=e},
db0(d){var x,w,v,u,t,s=new Uint32Array(256)
for(x=0;x<256;++x){for(w=x,v=0,u=0;u<8;++u){t=(w>>>1|(v&1)<<31)>>>0
v=v>>>1
if((w&1)!==0){w=(t^3615952706)>>>0
v=(v^3379320725)>>>0}else w=t}s[x]=d?v:w}return s},
db_(d){var x,w,v,u,t,s,r,q,p,o=new Uint32Array(2048)
C.aJ.ex(o,0,256,$.cRE())
x=new Uint32Array(2048)
C.aJ.ex(x,0,256,$.cRD())
for(w=1;w<8;++w)for(v=(w-1)*256,u=w*256,t=0;t<256;++t){s=v+t
r=o[s]
q=x[s]
p=r&255
s=u+t
o[s]=((r>>>8|(q&255)<<24)^$.cRE()[p])>>>0
x[s]=(q>>>8^$.cRD()[p])>>>0}return d?x:o},
a4u:function a4u(){this.b=this.a=0},
e5s(d,e){return new A.wy(d,e)},
dc1(d,e){var x=d&65535,w=e&65535
return x*w+((d>>>16)*w+x*(e>>>16)<<16>>>0)>>>0},
buV(){var x=new A.buU(0,0,new A.wy(0,0),new A.wy(0,0),new A.wy(0,0),new A.wy(0,0),new A.wy(0,0),new Uint8Array(32))
x.eD()
return x},
e33(d,e,f){var x=$.axl()
x.a=e
x.b=f
x.jF(3266489917,668265295)
d.f9(0,x.a,x.b)
d.pw(31)
d.jF(2654435761,2246822535)},
wy:function wy(d,e){this.a=d
this.b=e},
buU:function buU(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.x=_.w=0
_.y=k
_.z=$},
d2G(d,e,f,g){var x,w,v,u=new A.ayb(d,g),t=new Uint8Array(16)
t[0]=1
x=new Uint8Array(16)
w=new Uint8Array(32)
v=A.dUD(d)
C.H.ix(x,0,t)
u.d=new A.ayc(v,(d.length/4|0)+6,!0,x,w)
u.e=A.d4L(e)
return u},
ayb:function ayb(d,e){var _=this
_.a=d
_.c=e
_.f=_.e=_.d=$},
dUD(d){var x,w,v,u,t,s,r,q=d.length,p=q/4|0
if(q!==16&&q!==24&&q!==32)throw B.x(B.hc(q,"key","Must be 16, 24 or 32 bytes"))
q=4*(p+7)
x=new Uint32Array(q)
for(w=0;w<p;++w){v=4*w
x[w]=(d[v]<<24|d[v+1]<<16|d[v+2]<<8|d[v+3])>>>0}for(v=p===8,w=p,u=1;w<q;++w){t=x[w-1]
s=C.e.S(w,p)
if(s===0){t=(C.bg[t>>>16&255]<<24|C.bg[t>>>8&255]<<16|C.bg[t&255]<<8|C.bg[t>>>24])^u<<24
r=u<<1
u=(u&128)!==0?r^283:r}else if(v&&s===4)t=C.bg[t>>>24]<<24|C.bg[t>>>16&255]<<16|C.bg[t>>>8&255]<<8|C.bg[t&255]
x[w]=(x[w-p]^t)>>>0}return x},
ayc:function ayc(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=32},
eD(d){return new A.mG(d,null,null)},
mG:function mG(d,e,f){this.a=d
this.b=e
this.c=f},
a3I:function a3I(d,e){this.a=d
this.b=e},
aCk:function aCk(){},
CU:function CU(d,e,f){var _=this
_.b=d
_.c=0
_.e=e
_.f=0
_.a=f},
a4t:function a4t(d){this.a=d},
a7v:function a7v(){},
nO:function nO(d){this.a=d},
ix(d,e,f,g){var x,w,v,u,t=new A.hY(e)
if(g==null)g=0
B.h3(g,"offset")
if(g<0)g=0
else{x=d.length
if(g>x)g=x}w=d.length-g
if(f==null)f=w
if(f<0||f>w)f=w
v=y.p.b(d)?d:new Uint8Array(B.e_(d))
u=J.fJ(C.H.gct(v),v.byteOffset+g,f)
t.b=u
t.d=u.length
return t},
hY:function hY(d){var _=this
_.b=null
_.c=0
_.d=$
_.a=d},
a8I:function a8I(){},
aNR:function aNR(d){this.a=d},
jb(d){var x=d==null?32768:d
return new A.te(new Uint8Array(x),D.ae)},
te:function te(d,e){this.b=0
this.c=d
this.a=e},
nb:function nb(){},
d4L(d){var x,w=new Uint32Array(5),v=new Uint32Array(80)
w=new A.biK(w,v,new Uint8Array(64))
w.eD()
v=new Uint32Array(5)
x=new Uint32Array(5)
w=new A.aNb(w,v,x,new Uint8Array(20))
w.aAf(d)
return w},
deB(a0,a1,a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
if(a2<1)throw B.x(B.hc(a2,"iterations","Must be positive"))
x=A.d4L(a0)
w=x.a
v=w.b
u=w.a
t=x.b
s=[t,x.c]
r=new Uint8Array(a3)
q=new Uint8Array(4)
p=new Uint8Array(20)
o=new Uint32Array(5)
n=new Uint32Array(5)
for(m=v.$flags|0,l=a1.length,k=1,j=0;j<a3;++k,j+=20){q[0]=k>>>24
q[1]=k>>>16&255
q[2]=k>>>8&255
q[3]=k&255
w.kU(a1,0,l)
w.kU(q,0,4)
x.y5(p,0)
for(i=0;i<5;++i){h=4*i
o[i]=(p[h]<<24|p[h+1]<<16|p[h+2]<<8|p[h+3])>>>0
n[i]=o[i]}for(g=1;g<a2;++g){for(f=s.length,e=0;e<f;++e){d=s[e]
C.aJ.ix(v,0,o)
m&2&&B.C(v)
v[5]=2147483648
C.aJ.ea(v,6,15,0)
v[15]=672
C.aJ.ix(u,0,d)
w.a8R()
C.aJ.ix(o,0,u)}for(i=0;i<5;++i)n[i]=(n[i]^o[i])>>>0}C.aJ.ix(u,0,t)
i=w.d=0
w.e=64
for(;;){if(!(i<20&&j+i<a3))break
r[j+i]=C.e.m8(n[i>>>2],24-8*(i&3))&255;++i}}return r},
biK:function biK(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=0},
aNb:function aNb(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d7j(){var x=new Uint32Array(8),w=new Uint32Array(64)
x=new A.biL(x,w,new Uint8Array(64))
x.eD()
return x},
biL:function biL(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=0},
cTV(d){return new Int16Array(B.e_(d))},
dUU(d,e){return(e<<8^D.j_[e>>>24&255^d&255])>>>0},
e6u(){var x,w=new Uint8Array(2048)
for(x=1;x<2048;++x)w[x]=C.e.ghM(x)-1
return w},
M6(d){return C.e.ghM(d)-1},
ehY(d,e,f,g,h){var x,w,v,u=A.cYD(f,1099511627776)
if(g===0)x=0
else if(g<256)x=1
else{w=g<65536?2:3
x=w}d.b4(40)
d.b4(181)
d.b4(47)
d.b4(253)
w=h?32:0
d.b4(w|x|4)
if(!h)d.b4(u.b-10<<3>>>0)
for(v=0;v<D.yt[x];++v)d.b4(C.e.n3(g,v<<3>>>0)&255)
if(h)d.b4(0)},
ec1(d,e){d.b4(e&255)
d.b4(e>>>8&255)
d.b4(e>>>16&255)
d.b4(e>>>24&255)},
ecU(d,e){var x,w,v,u,t=d.gaK()
try{x=d.gt(d)
if(x<=0)return
u=x<65536?x:65536
w=new Uint8Array(u)
while(!d.ghc()){v=d.ou(w,0,J.aE(w))
if(v<=0)break
e.kW(w,v)}}finally{d.hw(t)}},
ee7(d){var x,w,v,u
if(d instanceof A.hY)return A.ee6(d.fk(d.gt(0)).dm(),1)
x=d.gt(d)
for(w=1,v=0;x>0;){u=3800>x?x:3800
x-=u
while(--u,u>=0){w+=d.eo()
v+=w}w=C.e.S(w,65521)
v=C.e.S(v,65521)}return(v<<16|w)>>>0},
ee6(d,e){var x=A.e6a(d,e)
return x},
e6a(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=e&65535,l=e>>>16,k=d.length
for(x=0;k>0;){w=k<3800?k:3800
k-=w
v=x+w
u=v-8
for(;x<=u;m=n){m+=d[x]
t=m+d[x+1]
s=t+d[x+2]
r=s+d[x+3]
q=r+d[x+4]
p=q+d[x+5]
o=p+d[x+6]
n=o+d[x+7]
l=l+m+t+s+r+q+p+o+n
x+=8}for(;x<v;++x){m+=d[x]
l+=m}m=C.e.S(m,65521)
l=C.e.S(l,65521)}return(l<<16|m)>>>0},
hK(d,e){var x,w,v=d.length
if(v>=32)return A.e79(d,e)
e^=4294967295
for(x=0;v>=8;){w=x+1
e=D.f2[(e^d[x])&255]^e>>>8
x=w+1
e=D.f2[(e^d[w])&255]^e>>>8
w=x+1
e=D.f2[(e^d[x])&255]^e>>>8
x=w+1
e=D.f2[(e^d[w])&255]^e>>>8
w=x+1
e=D.f2[(e^d[x])&255]^e>>>8
x=w+1
e=D.f2[(e^d[w])&255]^e>>>8
w=x+1
e=D.f2[(e^d[x])&255]^e>>>8
x=w+1
e=D.f2[(e^d[w])&255]^e>>>8
v-=8}if(v>0)do{w=x+1
e=D.f2[(e^d[x])&255]^e>>>8
if(--v,v>0){x=w
continue}else break}while(!0)
return(e^4294967295)>>>0},
e6y(d){var x,w,v,u,t,s=new Uint32Array(8192)
for(x=0;x<256;++x)s[x]=d[x]
for(w=1;w<32;++w)for(v=(w-1)*256,u=w*256,x=0;x<256;++x){t=s[v+x]
s[u+x]=(t>>>8^s[t&255])>>>0}return s},
e79(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=$.dcY
if(j==null)j=$.dcY=A.e6y(D.f2)
x=d.length
w=J.Ad(C.H.gct(d),d.byteOffset,x)
v=e^4294967295
u=x-32
for(t=0;t<=u;){s=v^w.getUint32(t,!0)
r=w.getUint32(t+4,!0)
q=w.getUint32(t+8,!0)
p=w.getUint32(t+12,!0)
o=w.getUint32(t+16,!0)
n=w.getUint32(t+20,!0)
m=w.getUint32(t+24,!0)
l=w.getUint32(t+28,!0)
v=j[7936+(s&255)]^j[7680+(s>>>8&255)]^j[7424+(s>>>16&255)]^j[7168+(s>>>24)]^j[6912+(r&255)]^j[6656+(r>>>8&255)]^j[6400+(r>>>16&255)]^j[6144+(r>>>24)]^j[5888+(q&255)]^j[5632+(q>>>8&255)]^j[5376+(q>>>16&255)]^j[5120+(q>>>24)]^j[4864+(p&255)]^j[4608+(p>>>8&255)]^j[4352+(p>>>16&255)]^j[4096+(p>>>24)]^j[3840+(o&255)]^j[3584+(o>>>8&255)]^j[3328+(o>>>16&255)]^j[3072+(o>>>24)]^j[2816+(n&255)]^j[2560+(n>>>8&255)]^j[2304+(n>>>16&255)]^j[2048+(n>>>24)]^j[1792+(m&255)]^j[1536+(m>>>8&255)]^j[1280+(m>>>16&255)]^j[1024+(m>>>24)]^j[768+(l&255)]^j[512+(l>>>8&255)]^j[256+(l>>>16&255)]^j[l>>>24]
t+=32}for(;t<x;t=k){k=t+1
v=j[(v^d[t])&255]^v>>>8}return(v^4294967295)>>>0},
awp(d){return d instanceof A.mG||y.J.b(d)||y.Y.b(d)||y.G.b(d)||y.c.b(d)}},D
J=c[1]
B=c[0]
C=c[2]
A=a.updateHolder(c[22],A)
D=c[33]
A.pg.prototype={
i8(d,e){return new A.pg(J.Ae(this.a,e),e.i("pg<0>"))},
gt(d){return J.aE(this.a)},
h(d,e){return J.Mm(this.a,e)}}
A.An.prototype={
D(d,e){var x,w=this.b,v=e.a,u=w.h(0,v)
if(u!=null){this.a[u]=e
return}x=this.a
x.push(e)
w.p(0,v,x.length-1)},
gt(d){return this.a.length},
h(d,e){return this.a[e]},
p(d,e,f){var x,w
if(e.atn(0,0)||e.bkq(0,this.a.length))return
x=this.b
w=this.a
x.U(0,w[e].a)
w[e]=f
x.p(0,f.gls(),e)},
iB(d){var x=this.b.h(0,d)
return x!=null?this.a[x]:null},
gE(d){return C.c.gE(this.a)},
gG(d){return C.c.gG(this.a)},
ga2(d){return this.a.length===0},
gaI(d){return this.a.length!==0},
gI(d){var x=this.a
return new J.dX(x,x.length,B.y(x).i("dX<1>"))}}
A.kC.prototype={
gaq3(){var x=this.f
return x===$?this.f=C.e.a6(Date.now(),1000):x},
kQ(){var x,w
if(this.ax==null)this.h7()
x=this.ax
w=x==null?null:x.CB()
return w==null?null:w.dm()},
h7(){var x,w
if(this.ax!=null)return
x=this.at
if(x!=null){w=x.CB().dm()
this.ax=new A.nO(w)}}}
A.uv.prototype={
a_(){return"CompressionType."+this.b}}
A.aBD.prototype={
ds(d){var x,w
for(x=d.length,w=0;w<x;++w)this.jq(8,d[w])},
jq(d,e){var x,w=this,v=w.c,u=v===8
if(u&&d===8){w.a.b4(e&255)
return}if(u&&d===16){v=w.a
v.b4(C.e.aW(e,8)&255)
v.b4(e&255)
return}if(u&&d===24){v=w.a
v.b4(C.e.aW(e,16)&255)
v.b4(C.e.aW(e,8)&255)
v.b4(e&255)
return}if(u&&d===32){v=w.a
v.b4(C.e.aW(e,24)&255)
v.b4(C.e.aW(e,16)&255)
v.b4(C.e.aW(e,8)&255)
v.b4(e&255)
return}for(u=w.a;d>0;){--d
x=C.e.uc(e,d)
x=(w.b<<1|x&1)>>>0
w.b=x
v=w.c=v-1
if(v===0){u.b4(x)
w.c=8
w.b=0
v=8}}}}
A.a3g.prototype={
ga7H(){var x=this.z
if(x===$)x=this.z=new A.CU(this.a,new Uint8Array(65536),D.ae)
return x},
oL(){var x,w,v,u,t,s,r,q=this
q.a7m()
for(x=q.Q;w=q.e,v=q.d,w-=v,w>0;){u=B.fg(q.b,v,v+w)
w=u.length
t=0
s=!1
for(;;){if(!(t<w&&!s))break
x.a6y(u[t])
v=x.w
v===$&&B.h()
r=x.d
r===$&&B.h()
s=v>=r;++t}q.d+=t
q.w+=t
if(s)if(!x.OF())B.a2(A.eD("bzip2: a block could not be coded"))}},
qA(){this.a7m()
var x=this.Q
if(!x.OF())B.a2(A.eD("bzip2: a block could not be coded"))
x.aob()
this.ga7H().uq()},
a7m(){var x=this
if(x.as)return
x.as=!0
x.Q.ama(x.ga7H(),9)}}
A.aA9.prototype={
Gc(d,e){var x,w,v,u,t,s,r,q,p,o=this
o.b=d instanceof A.hY?d.gt(0):-1
o.ama(e,9)
for(x=null;!d.ghc();){w=d.gt(d)
v=w>0&&w<65536?w:65536
u=d.HU(v)
if(u==null){if(x==null)x=new Uint8Array(65536)
t=d.ou(x,0,v)
if(t<=0)break
u=B.fg(x,0,t)}for(s=u.length,r=0;r<s;++r){o.a6y(u[r])
q=o.w
q===$&&B.h()
p=o.d
p===$&&B.h()
if(q>=p&&!o.OF())return!1}}o.aob()
return!0},
ama(d,e){var x,w,v,u,t,s,r=this
if(e<1||e>9)throw B.x(B.hc(e,"blockSize100k","Must be 1 to 9"))
x=new A.aBD(d)
r.c=x
x.ds(D.JR)
r.c.jq(8,48+e)
w=1e5*e
r.d=w-19
r.z=30
r.e=0
v=r.b
r.b=-1
if(v>=0&&v+C.e.aW(v,2)+64<w)w=v+C.e.aW(v,2)+64
r.at=new Uint32Array(w)
x=new Uint32Array(w+34)
r.ax=x
r.ay=new Uint32Array(65537)
r.ch=J.fJ(C.aJ.gct(x),0,null)
r.cx=J.d2t(C.aJ.gct(r.at),0,null)
r.dy=new Uint8Array(256)
r.as=r.y=0
r.id=new Uint8Array(18002)
r.k1=new Uint8Array(18002)
r.fr=B.cp(6,$.cYI(),!1,y.p)
x=$.cYH()
u=y.k
r.fx=B.cp(6,x,!1,u)
u=B.cp(6,x,!1,u)
r.fy=u
for(x=r.fx,t=r.fr,s=0;s<6;++s){t[s]=new Uint8Array(258)
x[s]=new Int32Array(258)
u[s]=new Int32Array(258)}x=B.cp(258,$.dfy(),!1,y.y)
r.go=x
for(s=0;s<258;++s)x[s]=new Uint32Array(4)
r.aif()},
OF(){var x=this,w=x.w
w===$&&B.h()
if(w===0){w=x.f
w===$&&B.h()
w=w===256}else w=!1
if(w)return!0
w=x.f
w===$&&B.h()
if(w<256)x.a6F()
x.f=256
x.r=0
w=x.x
w===$&&B.h()
x.x=(w^4294967295)>>>0
if(!x.aDV())return!1
w=x.e
w=(w<<1|w>>>31)>>>0
x.e=w
x.e=(w^x.x)>>>0
w=x.y
w===$&&B.h()
x.y=w+1
x.aif()
return!0},
aob(){var x,w,v=this
if(!v.OF())throw B.x(A.eD("bzip2: a block could not be coded"))
x=v.c
x===$&&B.h()
x.ds(D.M3)
v.c.jq(32,v.e)
x=v.c
w=x.c
if(w!==8)x.jq(w,0)},
aif(){var x=this
x.CW=new Uint8Array(256)
x.w=0
x.x=4294967295
x.f=256
x.r=0},
aDV(){var x,w=this,v=w.w
v===$&&B.h()
if(v>0)if(!w.aCY())return!1
if(w.w>0){v=w.c
v===$&&B.h()
v.ds(D.Rb)
v=w.c
x=w.x
x===$&&B.h()
v.jq(32,x)
w.c.jq(1,0)
x=w.c
v=w.as
v===$&&B.h()
x.jq(24,v)
if(!w.aKd())return!1
if(!w.b0j())return!1}return!0},
aKd(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=new Uint8Array(256)
d.cy=0
for(x=0;x<256;++x){w=d.CW
w===$&&B.h()
if(w[x]!==0){w=d.dy
w===$&&B.h()
v=d.cy
w.$flags&2&&B.C(w)
w[x]=v
d.cy=v+1}}w=d.cy
u=w+1
d.dx=new Int32Array(258)
for(x=0;x<w;++x)a0[x]=x
v=d.w
v===$&&B.h()
t=d.cx
s=d.dx
r=d.dy
q=d.ch
p=d.at
o=s.$flags|0
n=0
m=0
x=0
for(;x<v;++x){if(n>x)return!1
p===$&&B.h()
l=p[x]-1
if(l<0)l+=v
r===$&&B.h()
q===$&&B.h()
k=r[q[l]]
if(k>=w)return!1
if(a0[0]===k)++m
else{if(m>0){--m
for(;;n=j){j=n+1
if((m&1)!==0){t===$&&B.h()
t.$flags&2&&B.C(t)
t[n]=1
i=s[1]
o&2&&B.C(s)
s[1]=i+1}else{t===$&&B.h()
t.$flags&2&&B.C(t)
t[n]=0
i=s[0]
o&2&&B.C(s)
s[0]=i+1}if(m<2){n=j
break}m=C.e.a6(m-2,2)}m=0}h=a0[1]
a0[1]=a0[0]
for(g=1;k!==h;h=f){++g
f=a0[g]
a0[g]=h}a0[0]=h
t===$&&B.h()
i=g+1
t.$flags&2&&B.C(t)
t[n]=i;++n
e=s[i]
o&2&&B.C(s)
s[i]=e+1}}if(m>0){--m
for(;;n=j){j=n+1
if((m&1)!==0){t===$&&B.h()
t.$flags&2&&B.C(t)
t[n]=1
w=s[1]
o&2&&B.C(s)
s[1]=w+1}else{t===$&&B.h()
t.$flags&2&&B.C(t)
t[n]=0
w=s[0]
o&2&&B.C(s)
s[0]=w+1}if(m<2){n=j
break}m=C.e.a6(m-2,2)}}t===$&&B.h()
t.$flags&2&&B.C(t)
t[n]=u
w=s[u]
o&2&&B.C(s)
s[u]=w+1
d.db=n+1
return!0},
b0j(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=this,b6={},b7=new Uint16Array(6),b8=new Int32Array(6),b9=b5.cy
b9===$&&B.h()
x=b9+2
for(b9=b5.fr,w=0;w<6;++w)for(v=0;v<x;++v){b9===$&&B.h()
u=b9[w]
u.$flags&2&&B.C(u)
u[v]=15}b9=b5.db
b9===$&&B.h()
if(b9<=0)return!1
if(b9<200)t=2
else if(b9<600)t=3
else if(b9<1200)t=4
else t=b9<2400?5:6
b6.a=0
for(u=x-1,s=b9,r=t,b9=0;r>0;b9=l){q=C.e.f1(s,r)
p=b9-1
o=b5.dx
n=0
for(;;){if(!(n<q&&p<u))break;++p
o===$&&B.h()
n+=o[p]}if(p>b9&&r!==t&&r!==1&&C.e.S(t-r,2)===1){o===$&&B.h()
n-=o[p];--p}for(o=b5.fr,--r,v=0;v<x;++v)if(v>=b9&&v<=p){o===$&&B.h()
m=o[r]
m.$flags&2&&B.C(m)
m[v]=0}else{o===$&&B.h()
m=o[r]
m.$flags&2&&B.C(m)
m[v]=15}l=p+1
b6.a=l
s-=n}for(b9=t===6,k=0,j=0;j<4;++j){for(w=0;w<t;++w)b8[w]=0
for(u=b5.fy,w=0;w<t;++w)for(v=0;v<x;++v){u===$&&B.h()
o=u[w]
o.$flags&2&&B.C(o)
o[v]=0}if(b9)for(u=b5.go,o=b5.fr,v=0;v<x;++v){u===$&&B.h()
m=u[v]
o===$&&B.h()
i=o[1][v]
h=o[0][v]
m.$flags&2&&B.C(m)
m[0]=(i<<16|h)>>>0
m[1]=(o[3][v]<<16|o[2][v])>>>0
m[2]=(o[5][v]<<16|o[4][v])>>>0}b6.a=0
for(k=0,g=0,f=0;;f=l){e={}
u=b5.db
if(f>=u)break
p=f+50-1
if(p>=u)p=u-1
for(w=0;w<t;++w)b7[w]=0
if(b9&&50===p-f+1){u={}
u.a=u.b=u.c=0
o=new A.aAw(b6,u,b5)
o.$1(0)
o.$1(1)
o.$1(2)
o.$1(3)
o.$1(4)
o.$1(5)
o.$1(6)
o.$1(7)
o.$1(8)
o.$1(9)
o.$1(10)
o.$1(11)
o.$1(12)
o.$1(13)
o.$1(14)
o.$1(15)
o.$1(16)
o.$1(17)
o.$1(18)
o.$1(19)
o.$1(20)
o.$1(21)
o.$1(22)
o.$1(23)
o.$1(24)
o.$1(25)
o.$1(26)
o.$1(27)
o.$1(28)
o.$1(29)
o.$1(30)
o.$1(31)
o.$1(32)
o.$1(33)
o.$1(34)
o.$1(35)
o.$1(36)
o.$1(37)
o.$1(38)
o.$1(39)
o.$1(40)
o.$1(41)
o.$1(42)
o.$1(43)
o.$1(44)
o.$1(45)
o.$1(46)
o.$1(47)
o.$1(48)
o.$1(49)
o=u.c
b7[0]=o&65535
b7[1]=o>>>16
o=u.b
b7[2]=o&65535
b7[3]=o>>>16
u=u.a
b7[4]=u&65535
b7[5]=u>>>16}else for(u=b5.fr,o=b5.cx;f<=p;++f){o===$&&B.h()
d=o[f]
for(w=0;w<t;++w){m=b7[w]
u===$&&B.h()
b7[w]=m+u[w][d]}}e.a=-1
for(a0=999999999,w=0;w<t;++w){a1=b7[w]
if(a1<a0){e.a=w
a0=a1}}g+=a0
u=e.a
b8[u]=b8[u]+1
o=b5.id
o===$&&B.h()
o.$flags&2&&B.C(o)
o[k]=u;++k
if(b9&&50===p-b6.a+1){u=new A.aAx(e,b6,b5)
u.$1(0)
u.$1(1)
u.$1(2)
u.$1(3)
u.$1(4)
u.$1(5)
u.$1(6)
u.$1(7)
u.$1(8)
u.$1(9)
u.$1(10)
u.$1(11)
u.$1(12)
u.$1(13)
u.$1(14)
u.$1(15)
u.$1(16)
u.$1(17)
u.$1(18)
u.$1(19)
u.$1(20)
u.$1(21)
u.$1(22)
u.$1(23)
u.$1(24)
u.$1(25)
u.$1(26)
u.$1(27)
u.$1(28)
u.$1(29)
u.$1(30)
u.$1(31)
u.$1(32)
u.$1(33)
u.$1(34)
u.$1(35)
u.$1(36)
u.$1(37)
u.$1(38)
u.$1(39)
u.$1(40)
u.$1(41)
u.$1(42)
u.$1(43)
u.$1(44)
u.$1(45)
u.$1(46)
u.$1(47)
u.$1(48)
u.$1(49)}else for(f=b6.a,o=b5.fy,m=b5.cx;f<=p;++f){o===$&&B.h()
i=o[u]
m===$&&B.h()
h=m[f]
a2=i[h]
i.$flags&2&&B.C(i)
i[h]=a2+1}l=p+1
b6.a=l}for(w=0;w<t;++w){u=b5.fr
u===$&&B.h()
u=u[w]
o=b5.fy
o===$&&B.h()
if(!b5.aOz(u,o[w],x,17))return!1}}if(!(k<32768&&k<=18002))return!1
a3=new Uint8Array(6)
for(f=0;f<t;++f)a3[f]=f
for(u=b5.k1,o=b5.id,f=0;f<k;++f){o===$&&B.h()
a4=o[f]
a5=a3[0]
for(a6=0;a4!==a5;a5=a7){++a6
a7=a3[a6]
a3[a6]=a5}a3[0]=a5
u===$&&B.h()
u.$flags&2&&B.C(u)
u[f]=a6}for(w=0;w<t;++w){for(u=b5.fr,a8=32,a9=0,f=0;f<x;++f){u===$&&B.h()
b0=u[w][f]
if(b0>a9)a9=b0
if(b0<a8)a8=b0}if(a9>17)return!1
if(a8<1)return!1
o=b5.fx
o===$&&B.h()
o=o[w]
u===$&&B.h()
b5.aOx(o,u[w],a8,a9,x)}b1=new Uint8Array(16)
for(u=b5.CW,f=0;f<16;++f){b1[f]=0
for(o=f*16,a6=0;a6<16;++a6){u===$&&B.h()
if(u[o+a6]!==0)b1[f]=1}}for(f=0;f<16;++f){u=b1[f]
o=b5.c
if(u!==0){o===$&&B.h()
o.jq(1,1)}else{o===$&&B.h()
o.jq(1,0)}}for(f=0;f<16;++f)if(b1[f]!==0)for(u=f*16,a6=0;a6<16;++a6){o=b5.CW
o===$&&B.h()
o=o[u+a6]
m=b5.c
if(o!==0){m===$&&B.h()
m.jq(1,1)}else{m===$&&B.h()
m.jq(1,0)}}u=b5.c
u===$&&B.h()
u.jq(3,t)
b5.c.jq(15,k)
for(f=0;f<k;++f){a6=0
for(;;){u=b5.k1
u===$&&B.h()
if(!(a6<u[f]))break
b5.c.jq(1,1);++a6}b5.c.jq(1,0)}for(w=0;w<t;++w){u=b5.fr
u===$&&B.h()
b2=u[w][0]
b5.c.jq(5,b2)
for(f=0;f<x;++f){while(b2<b5.fr[w][f]){b5.c.jq(2,2);++b2}while(b2>b5.fr[w][f]){b5.c.jq(2,3);--b2}b5.c.jq(1,0)}}b6.a=0
for(b3=0,f=0;;f=l){u=b5.db
if(f>=u)break
p=f+50-1
if(p>=u)p=u-1
u=b5.id
u===$&&B.h()
u=u[b3]
if(u>=t)return!1
if(b9&&50===p-f+1){o={}
o.a=null
m=b5.fr
m===$&&B.h()
b4=m[u]
m=b5.fx
m===$&&B.h()
u=new A.aAv(o,b6,b5,b4,m[u])
u.$1(0)
u.$1(1)
u.$1(2)
u.$1(3)
u.$1(4)
u.$1(5)
u.$1(6)
u.$1(7)
u.$1(8)
u.$1(9)
u.$1(10)
u.$1(11)
u.$1(12)
u.$1(13)
u.$1(14)
u.$1(15)
u.$1(16)
u.$1(17)
u.$1(18)
u.$1(19)
u.$1(20)
u.$1(21)
u.$1(22)
u.$1(23)
u.$1(24)
u.$1(25)
u.$1(26)
u.$1(27)
u.$1(28)
u.$1(29)
u.$1(30)
u.$1(31)
u.$1(32)
u.$1(33)
u.$1(34)
u.$1(35)
u.$1(36)
u.$1(37)
u.$1(38)
u.$1(39)
u.$1(40)
u.$1(41)
u.$1(42)
u.$1(43)
u.$1(44)
u.$1(45)
u.$1(46)
u.$1(47)
u.$1(48)
u.$1(49)}else for(;f<=p;++f){u=b5.c
o=b5.fr
o===$&&B.h()
m=b5.id[b3]
o=o[m]
i=b5.cx
i===$&&B.h()
i=i[f]
o=o[i]
h=b5.fx
h===$&&B.h()
u.jq(o,h[m][i])}l=p+1
b6.a=l;++b3}return b3===k},
aOz(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l,k={},j=new Int32Array(260),i=new Int32Array(516),h=new Int32Array(516)
k.a=0
for(x=0;x<f;x=w){w=x+1
v=e[x]
i[w]=(v===0?1:v)<<8>>>0}u=new A.aAm(j,i)
t=new A.aAk(k,j,i)
s=new A.aAi(new A.aAn(),new A.aAl(),new A.aAj())
for(v=d.$flags|0;;){k.a=0
j[0]=0
i[0]=0
h[0]=-2
for(x=1;x<=f;++x){h[x]=-1
r=++k.a
j[r]=x
u.$1(r)}if(k.a>=260)return!1
for(q=f;r=k.a,r>1;){p=j[1]
j[1]=j[r]
k.a=r-1
t.$1(1)
o=j[1]
r=k.a
j[1]=j[r]
k.a=r-1
t.$1(1);++q
h[o]=q
h[p]=q
i[q]=s.$2(i[p],i[o])
h[q]=-1
r=++k.a
j[r]=q
u.$1(r)}if(q>=516)return!1
for(n=!1,x=1;x<=f;++x){for(m=x,l=0;m=h[m],m>=0;)++l
v&2&&B.C(d)
d[x-1]=l
if(l>g)n=!0}if(!n)break
for(x=1;x<=f;++x)i[x]=1+(C.e.aW(i[x],8)/2|0)<<8>>>0}return!0},
aOx(d,e,f,g,h){var x,w,v,u
for(x=d.$flags|0,w=f,v=0;w<=g;++w){for(u=0;u<h;++u)if(e[u]===w){x&2&&B.C(d)
d[u]=v;++v}v=v<<1>>>0}},
aCY(){var x,w,v,u,t,s,r=this,q=r.w
q===$&&B.h()
if(q<1e4){x=r.at
x===$&&B.h()
w=r.ax
w===$&&B.h()
v=r.ay
v===$&&B.h()
r.aaA(x,w,v,q)}else{u=q+34
if((u&1)!==0)++u
q=r.ch
q===$&&B.h()
t=J.d2t(C.H.gct(q),u,null)
q=r.z
q===$&&B.h()
if(q<1)s=1
else s=q
if(s>100)s=100
q=r.w
r.Q=q*C.e.a6(s-1,3)
x=r.at
x===$&&B.h()
w=r.ch
v=r.ay
v===$&&B.h()
if(!r.aRu(x,w,t,v,q))return!1
if(r.Q<0){q=r.at
x=r.ax
x===$&&B.h()
r.aaA(q,x,r.ay,r.w)}}r.as=-1
for(q=r.w,x=r.at,u=0;u<q;++u){x===$&&B.h()
if(x[u]===0){r.as=u
break}}return r.as!==-1},
aaA(d,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l=new Int32Array(257),k=new Int32Array(256),j=J.fJ(C.aJ.gct(a0),0,null),i=new A.aAf(a1),h=new A.aAd(a1),g=new A.aAe(a1),f=new A.aAh(a1),e=new A.aAg()
for(x=0;x<257;++x)l[x]=0
for(x=0;x<a2;++x){w=j[x]
l[w]=l[w]+1}for(x=0;x<256;++x)k[x]=l[x]
for(x=1;x<257;++x)l[x]=l[x]+l[x-1]
for(w=d.$flags|0,x=0;x<a2;++x){v=j[x]
u=l[v]-1
l[v]=u
w&2&&B.C(d)
d[u]=x}t=2+C.e.a6(a2,32)
for(w=a1.$flags|0,x=0;x<t;++x){w&2&&B.C(a1)
a1[x]=0}for(x=0;x<256;++x)i.$1(l[x])
for(x=0;x<32;++x){w=a2+2*x
i.$1(w)
h.$1(w+1)}for(w=a0.$flags|0,s=1;;){for(v=0,x=0;x<a2;++x){if(g.$1(x))v=x
u=d[x]-s
if(u<0)u+=a2
w&2&&B.C(a0)
a0[u]=v}for(r=0,q=-1;;){u=q+1
for(;;){if(!(g.$1(u)&&e.$1(u)))break;++u}if(g.$1(u)){while(J.q(f.$1(u),4294967295))u+=32
while(g.$1(u))++u}p=u-1
if(p>=a2)break
for(;;){if(!(!g.$1(u)&&e.$1(u)))break;++u}if(!g.$1(u)){while(J.q(f.$1(u),0))u+=32
while(!g.$1(u))++u}q=u-1
if(q>=a2)break
if(q>p){r+=q-p+1
if(!this.aJ_(d,a0,p,q))return!1
for(x=p,o=-1;x<=q;++x){n=a0[d[x]]
if(o!==n){i.$1(x)
o=n}}}}s*=2
if(s>a2||r===0)break}for(w=j.$flags|0,v=0,x=0;x<a2;++x){while(m=k[v],m===0)++v
k[v]=m-1
m=d[x]
w&2&&B.C(j)
j[m]=v}return v<256},
aJ_(a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={},d=new Int32Array(100),a0=new Int32Array(100)
e.a=0
x=new A.aAb(e,d,a0)
w=new A.aAa()
v=new A.aAc(a1)
x.$2(a3,a4)
for(u=a1.$flags|0,t=0;s=e.a,s>0;){if(s>=99)return!1
r=e.a=s-1
q=d[r]
p=a0[r]
if(p-q<10){this.aJ0(a1,a2,q,p)
continue}t=(t*7621+1)%32768
o=C.e.S(t,3)
if(o===0)n=a2[a1[q]]
else n=o===1?a2[a1[C.e.aW(q+p,1)]]:a2[a1[p]]
for(m=p,l=m,k=q,j=k;;){for(;;){if(j>l)break
s=a1[j]
i=a2[s]-n
if(i===0){h=a1[k]
u&2&&B.C(a1)
a1[j]=h
a1[k]=s;++k;++j
continue}if(i>0)break;++j}for(;;){if(j>l)break
s=a1[l]
i=a2[s]-n
if(i===0){h=a1[m]
u&2&&B.C(a1)
a1[l]=h
a1[m]=s;--m;--l
continue}if(i<0)break;--l}if(j>l)break
g=a1[j]
s=a1[l]
u&2&&B.C(a1)
a1[j]=s
a1[l]=g;++j;--l}if(l!==j-1)return!1
if(m<k)continue
i=w.$2(k-q,j-k)
v.$3(q,j-i,i)
s=m-l
f=w.$2(p-m,s)
v.$3(j,p-f+1,f)
i=q+j-k-1
f=p-s+1
if(i-q>p-f){x.$2(q,i)
x.$2(f,p)}else{x.$2(f,p)
x.$2(q,i)}}return!0},
aJ0(d,e,f,g){var x,w,v,u,t,s
if(f===g)return
if(g-f>3)for(x=g-4,w=d.$flags|0;x>=f;--x){v=d[x]
u=e[v]
t=x+4
for(;;){if(!(t<=g&&u>e[d[t]]))break
s=d[t]
w&2&&B.C(d)
d[t-4]=s
t+=4}w&2&&B.C(d)
d[t-4]=v}for(x=g-1,w=d.$flags|0;x>=f;--x){v=d[x]
u=e[v]
t=x+1
for(;;){if(!(t<=g&&u>e[d[t]]))break
s=d[t]
w&2&&B.C(d)
d[t-1]=s;++t}w&2&&B.C(d)
d[t-1]=v}},
aRu(b1,b2,b3,b4,b5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=this,a6=new Int32Array(256),a7=new Uint8Array(256),a8=new Int32Array(256),a9=new Int32Array(256),b0=new A.aAu(a5)
for(x=b4.$flags|0,w=65536;w>=0;--w){x&2&&B.C(b4)
b4[w]=0}v=b2[0]<<8
w=b5-1
for(u=b3.$flags|0,t=w;t>=3;t-=4){u&2&&B.C(b3)
b3[t]=0
v=(v>>>8|b2[t]<<8)>>>0
s=b4[v]
x&2&&B.C(b4)
b4[v]=s+1
s=t-1
b3[s]=0
v=(v>>>8|b2[s]<<8)>>>0
b4[v]=b4[v]+1
s=t-2
b3[s]=0
v=(v>>>8|b2[s]<<8)>>>0
b4[v]=b4[v]+1
s=t-3
b3[s]=0
v=(v>>>8|b2[s]<<8)>>>0
b4[v]=b4[v]+1}for(;t>=0;--t){u&2&&B.C(b3)
b3[t]=0
v=(v>>>8|b2[t]<<8)>>>0
s=b4[v]
x&2&&B.C(b4)
b4[v]=s+1}for(s=b2.$flags|0,t=0;t<34;++t){r=b5+t
q=b2[t]
s&2&&B.C(b2)
b2[r]=q
u&2&&B.C(b3)
b3[r]=0}for(t=1;t<=65536;++t){s=b4[t]
r=b4[t-1]
x&2&&B.C(b4)
b4[t]=s+r}p=b2[0]<<8
for(s=b1.$flags|0,t=w;t>=3;t-=4){p=(p>>>8|b2[t]<<8)>>>0
v=b4[p]-1
x&2&&B.C(b4)
b4[p]=v
s&2&&B.C(b1)
b1[v]=t
r=t-1
p=(p>>>8|b2[r]<<8)>>>0
v=b4[p]-1
b4[p]=v
b1[v]=r
r=t-2
p=(p>>>8|b2[r]<<8)>>>0
v=b4[p]-1
b4[p]=v
b1[v]=r
r=t-3
p=(p>>>8|b2[r]<<8)>>>0
v=b4[p]-1
b4[p]=v
b1[v]=r}for(;t>=0;--t){p=(p>>>8|b2[t]<<8)>>>0
v=b4[p]-1
x&2&&B.C(b4)
b4[p]=v
s&2&&B.C(b1)
b1[v]=t}for(t=0;t<=255;++t){a7[t]=0
a6[t]=t}o=1
do o=3*o+1
while(o<=256)
do{o=C.e.a6(o,3)
for(x=o-1,t=o;t<=255;++t){n=a6[t]
for(v=t;m=v-o,b0.$1(a6[m])>b0.$1(n);v=m){a6[v]=a6[m]
if(m<=x){v=m
break}}a6[v]=n}}while(o!==1)
for(t=0,l=0;t<=255;++t){k=a6[t]
for(x=k<<8>>>0,v=0;v<=255;++v)if(v!==k){j=x+v
r=a5.ay
r===$&&B.h()
q=r[j]
if((q&2097152)===0){i=(q&4292870143)>>>0
h=((r[j+1]&4292870143)>>>0)-1
if(h>i){if(!a5.aRs(b1,b2,b3,b5,i,h,2))return!1
l+=h-i+1
r=a5.Q
r===$&&B.h()
if(r<0)return!0}}r=a5.ay
q=r[j]
r.$flags&2&&B.C(r)
r[j]=(q|2097152)>>>0}if(a7[k]!==0)return!1
for(r=a5.ay,v=0;v<=255;++v){r===$&&B.h()
q=(v<<8>>>0)+k
a8[v]=(r[q]&4292870143)>>>0
a9[v]=((r[q+1]&4292870143)>>>0)-1}r===$&&B.h()
v=(r[x]&4292870143)>>>0
for(;v<a8[k];++v){g=b1[v]-1
if(g<0)g+=b5
f=b2[g]
if(a7[f]===0){q=a8[f]
a8[f]=q+1
s&2&&B.C(b1)
b1[q]=g}}for(q=k+1<<8>>>0,v=((r[q]&4292870143)>>>0)-1;e=a9[k],v>e;--v){g=b1[v]-1
if(g<0)g+=b5
f=b2[g]
if(a7[f]===0){e=a9[f]
a9[f]=e-1
s&2&&B.C(b1)
b1[e]=g}}d=a8[k]
if(d-1!==e)e=d===0&&e===w
else e=!0
if(!e)return!1
for(v=0;v<=255;++v){e=(v<<8>>>0)+k
d=r[e]
r.$flags&2&&B.C(r)
r[e]=(d|2097152)>>>0}a7[k]=1
if(t<255){a0=(r[x]&4292870143)>>>0
a1=((r[q]&4292870143)>>>0)-a0
if(a1>0){for(a2=0;C.e.aW(a1,a2)>65534;)++a2
for(v=a1-1,m=v;m>=0;--m){a3=b1[a0+m]
a4=C.e.aW(m,a2)&65535
u&2&&B.C(b3)
b3[a3]=a4
if(a3<34)b3[a3+b5]=a4
if(C.e.aW(v,a2)>65535)return!1}}}}return!0},
aRs(a7,a8,a9,b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0={},a1=new Int32Array(100),a2=new Int32Array(100),a3=new Int32Array(100),a4=new Int32Array(3),a5=new Int32Array(3),a6=new Int32Array(3)
a0.a=0
x=new A.aAs(a0,a1,a2,a3)
w=new A.aAo()
v=new A.aAt(a7)
u=new A.aAp()
t=new A.aAq(a5,a4)
s=new A.aAr(a4,a5,a6)
x.$3(b1,b2,b3)
for(r=a7.$flags|0;q=a0.a,q>0;){if(q>=98)return!1
p=a0.a=q-1
o=a1[p]
n=a2[p]
m=a3[p]
if(n-o<20||m>14){this.aRt(a7,a8,a9,b0,o,n,m)
q=this.Q
q===$&&B.h()
if(q<0)return!0
continue}l=w.$3(a8[a7[o]+m],a8[a7[n]+m],a8[a7[C.e.aW(o+n,1)]+m])
for(k=n,j=k,i=o,h=i;;){for(;;){if(h>j)break
q=a7[h]
g=a8[q+m]-l
if(g===0){f=a7[i]
r&2&&B.C(a7)
a7[h]=f
a7[i]=q;++i;++h
continue}if(g>0)break;++h}for(;;){if(h>j)break
q=a7[j]
g=a8[q+m]-l
if(g===0){f=a7[k]
r&2&&B.C(a7)
a7[j]=f
a7[k]=q;--k;--j
continue}if(g<0)break;--j}if(h>j)break
e=a7[h]
q=a7[j]
r&2&&B.C(a7)
a7[h]=q
a7[j]=e;++h;--j}if(j!==h-1)return!1
if(k<i){x.$3(o,n,m+1)
continue}g=u.$2(i-o,h-i)
v.$3(o,h-g,g)
q=k-j
d=u.$2(n-k,q)
v.$3(h,n-d+1,d)
g=o+h-i-1
d=n-q+1
a4[0]=o
a5[0]=g
a6[0]=m
a4[1]=d
a5[1]=n
a6[1]=m
a4[2]=g+1
a5[2]=d-1
a6[2]=m+1
if(t.$1(0)<t.$1(1))s.$2(0,1)
if(t.$1(1)<t.$1(2))s.$2(1,2)
if(t.$1(0)<t.$1(1))s.$2(0,1)
if(t.$1(0)<t.$1(1))return!1
if(t.$1(1)<t.$1(2))return!1
x.$3(a4[0],a5[0],a6[0])
x.$3(a4[1],a5[1],a6[1])
x.$3(a4[2],a5[2],a6[2])}return!0},
aRt(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p,o,n=this,m=i-h+1
if(m<2)return
for(x=0;D.Nn[x]<m;)++x;--x
for(w=d.$flags|0;x>=0;--x){v=D.Nn[x]
u=h+v
for(t=u-1;;){if(u>i)break
s=d[u]
for(r=s+j,q=u;p=q-v,n.WG(d[p]+j,r,e,f,g);q=p){o=d[p]
w&2&&B.C(d)
d[q]=o
if(p<=t){q=p
break}}w&2&&B.C(d)
d[q]=s;++u
if(u>i)break
s=d[u]
for(r=s+j,q=u;p=q-v,n.WG(d[p]+j,r,e,f,g);q=p){d[q]=d[p]
if(p<=t){q=p
break}}d[q]=s;++u
if(u>i)break
s=d[u]
for(r=s+j,q=u;p=q-v,n.WG(d[p]+j,r,e,f,g);q=p){d[q]=d[p]
if(p<=t){q=p
break}}d[q]=s;++u
r=n.Q
r===$&&B.h()
if(r<0)return}}},
WG(d,e,f,g,h){var x,w,v,u,t,s
if(d===e)return!1
x=f[d]
w=f[e]
if(x!==w)return x>w;++d;++e
x=f[d]
w=f[e]
if(x!==w)return x>w;++d;++e
x=f[d]
w=f[e]
if(x!==w)return x>w;++d;++e
x=f[d]
w=f[e]
if(x!==w)return x>w;++d;++e
x=f[d]
w=f[e]
if(x!==w)return x>w;++d;++e
x=f[d]
w=f[e]
if(x!==w)return x>w;++d;++e
x=f[d]
w=f[e]
if(x!==w)return x>w;++d;++e
x=f[d]
w=f[e]
if(x!==w)return x>w;++d;++e
x=f[d]
w=f[e]
if(x!==w)return x>w;++d;++e
x=f[d]
w=f[e]
if(x!==w)return x>w;++d;++e
x=f[d]
w=f[e]
if(x!==w)return x>w;++d;++e
x=f[d]
w=f[e]
if(x!==w)return x>w;++d;++e
v=h+8
do{x=f[d]
w=f[e]
if(x!==w)return x>w
u=g[d]
t=g[e]
if(u!==t)return u>t;++d;++e
x=f[d]
w=f[e]
if(x!==w)return x>w
u=g[d]
t=g[e]
if(u!==t)return u>t;++d;++e
x=f[d]
w=f[e]
if(x!==w)return x>w
u=g[d]
t=g[e]
if(u!==t)return u>t;++d;++e
x=f[d]
w=f[e]
if(x!==w)return x>w
u=g[d]
t=g[e]
if(u!==t)return u>t;++d;++e
x=f[d]
w=f[e]
if(x!==w)return x>w
u=g[d]
t=g[e]
if(u!==t)return u>t;++d;++e
x=f[d]
w=f[e]
if(x!==w)return x>w
u=g[d]
t=g[e]
if(u!==t)return u>t;++d;++e
x=f[d]
w=f[e]
if(x!==w)return x>w
u=g[d]
t=g[e]
if(u!==t)return u>t;++d;++e
x=f[d]
w=f[e]
if(x!==w)return x>w
u=g[d]
t=g[e]
if(u!==t)return u>t;++d;++e
if(d>=h)d-=h
if(e>=h)e-=h
v-=8
s=this.Q
s===$&&B.h()
this.Q=s-1}while(v>=0)
return!1},
a6y(d){var x,w,v=this,u=v.f
u===$&&B.h()
x=d===u
if(!x){w=v.r
w===$&&B.h()
w=w===1}else w=!1
if(w){x=v.x
x===$&&B.h()
v.x=A.dUU(u,x)
x=v.CW
x===$&&B.h()
u=v.f
x.$flags&2&&B.C(x)
x[u]=1
x=v.ch
x===$&&B.h()
w=v.w
w===$&&B.h()
x.$flags&2&&B.C(x)
x[w]=u
v.w=w+1
v.f=d}else{if(x){x=v.r
x===$&&B.h()
x=x===255}else x=!0
if(x){if(u<256)v.a6F()
v.f=d
v.r=1}else{u=v.r
u===$&&B.h()
v.r=u+1}}},
a6F(){var x,w,v,u,t,s=this,r=0
for(;;){x=s.r
x===$&&B.h()
if(!(r<x))break
x=s.f
x===$&&B.h()
w=s.x
w===$&&B.h()
s.x=(w<<8^D.j_[w>>>24&255^x&255])>>>0;++r}w=s.CW
w===$&&B.h()
v=s.f
v===$&&B.h()
w.$flags&2&&B.C(w)
w[v]=1
u=s.ch
t=s.w
switch(x){case 1:u===$&&B.h()
t===$&&B.h()
u.$flags&2&&B.C(u)
u[t]=v
s.w=t+1
break
case 2:u===$&&B.h()
t===$&&B.h()
u.$flags&2&&B.C(u)
u[t]=v
x=s.w=t+1
u[x]=v
s.w=x+1
break
case 3:u===$&&B.h()
t===$&&B.h()
u.$flags&2&&B.C(u)
u[t]=v
x=s.w=t+1
u[x]=v
x=s.w=x+1
u[x]=v
s.w=x+1
break
default:x-=4
w[x]=1
u===$&&B.h()
t===$&&B.h()
u.$flags&2&&B.C(u)
u[t]=v
t=s.w=t+1
u[t]=v
t=s.w=t+1
u[t]=v
t=s.w=t+1
u[t]=v
t=s.w=t+1
u[t]=x
s.w=t+1
break}}}
A.ahK.prototype={
gv7(){var x=this.z
if(x===$)x=this.z=new A.CU(this.a,new Uint8Array(65536),D.ae)
return x},
gaaU(){switch(2){case 2:break}return 4},
oL(){while(this.e-this.d>=65536)this.al4(65536)},
qA(){var x=this,w=x.e-x.d
if(w>0)x.al4(w)
x.al8()
if(x.as){x.gv7().b4(0);++x.ax
x.b6L()}x.b6Q()
x.gv7().uq()},
al4(d){var x,w,v,u=this
u.al8()
u.b6M()
x=u.b
w=u.d
v=B.fg(x,w,w+d)
u.aJS(v)
w=u.gv7()
w.b4(u.ay===0?1:2)
x=d-1
w.b4(C.e.aW(x,8)&255)
w.b4(x&255)
w.ds(v)
u.ax=u.ax+(d+3)
u.ay+=d
u.dR(0,d)},
aJS(d){switch(2){case 2:this.CW.a.el(d)
break}},
al8(){var x,w,v,u=this
if(u.Q)return
u.Q=!0
x=u.gv7()
w=y.t
x.ds(B.c([253,55,122,88,90,0],w))
v=new Uint8Array(B.e_(B.c([0,u.gaaU()],w)))
x.ds(v)
x.fA(A.hK(v,0))},
b6M(){var x,w,v,u,t,s=this
if(s.as)return
s.as=!0
x=A.jb(32768)
x.b4(33)
x.b4(1)
x.b4(A.dfs(8388608))
w=6+x.b
while(C.e.S(w,4)!==0)++w
v=A.jb(32768)
v.b4(C.e.a6(w,4)-1)
v.b4(0)
v.ds(x.hV())
for(u=w-4;v.b<u;)v.b4(0)
t=v.hV()
s.at=w
u=s.gv7()
u.ds(t)
u.fA(A.hK(t,0))},
b6L(){var x,w=this
for(x=0;C.e.S(w.at+w.ax+x,4)!==0;){w.gv7().b4(0);++x}switch(2){case 2:w.gv7().ds(w.CW.gmr())
break}w.cy.push(new A.ap_(w.at+w.ax+8,w.ay))},
b6Q(){var x,w,v,u,t,s,r,q=A.jb(32768)
q.b4(0)
x=this.cy
q.ds(A.cYy(x.length))
for(w=x.length,v=0;v<x.length;x.length===w||(0,B.p)(x),++v){u=x[v]
q.ds(A.cYy(u.a))
q.ds(A.cYy(u.b))}while(C.e.S(q.b,4)!==0)q.b4(0)
t=q.hV()
x=this.gv7()
x.ds(t)
x.fA(A.hK(t,0))
s=A.jb(32768)
s.fA(C.e.a6(t.length+4,4)-1)
s.b4(0)
s.b4(this.gaaU())
r=s.hV()
x.fA(A.hK(r,0))
x.ds(r)
x.ds(B.c([89,90],y.t))}}
A.ap_.prototype={}
A.buf.prototype={
a_(){return"XZCheck."+this.b}}
A.aho.prototype={
Gc(d,e){var x=D.eQA,w=e.a
e.a=D.ae
try{this.aIs(d,e,x)}finally{e.a=w}},
aIs(d,e,f){var x,w,v,u,t,s,r,q,p,o=0
switch(f.a){case 0:break
case 1:o=1
break
case 2:o=4
break
case 3:o=10
break}x=y.t
e.ds(B.c([253,55,122,88,90,0],x))
w=A.jb(64)
w.b4(0)
w.b4(o)
v=w.hV()
e.ds(v)
e.fA(A.hK(v,0))
u=B.c([],y.a)
t=d.gt(d)
if(t>0)u.push(new A.atN(this.b6K(e,d,o),t))
s=e.gt(e)
this.b6T(e,u)
r=e.gt(e)
q=A.jb(16)
q.fA(C.e.a6(r-s,4)-1)
q.b4(0)
q.b4(o)
p=q.hV()
e.fA(A.hK(p,0))
e.ds(p)
e.ds(B.c([89,90],x))
e.hB()},
b6K(a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=a3.gt(a3)
C.h.a6(a1+65536-1,65536)
a1
o=A.jb(24)
n=B.c([],y._)
m=A.jb(16)
a0.Fe(m,33)
a0.Fe(m,1)
m.b4(A.dfs(8388608))
n.push(m)
l=6+o.b
for(k=n.length,j=0;j<k;++j)l+=n[j].b
while(C.e.S(l,4)!==0)++l
i=A.jb(64)
i.b4(C.e.a6(l,4)-1)
i.b4((k-1|0)>>>0)
i.ds(o.hV())
for(k=n.length,j=0;j<n.length;n.length===k||(0,B.p)(n),++j)i.ds(n[j].hV())
a0.al6(i)
h=i.hV()
g=a2.gt(a2)
a2.ds(h)
a2.fA(A.hK(h,0))
x=0
w=new A.a4t(new A.a4u())
v=A.d7j()
u=a3.gaK()
t=null
try{for(s=0,k=a4&15;s<a1;s+=65536){r=a1-s<65536?a1-s:65536
q=a3.HU(r)
if(q==null){if(t==null)t=new Uint8Array(65536)
p=a3.ou(t,0,r)
if(p<=0)break
q=B.fg(t,0,p)}switch(k){case 1:x=A.hK(q,x)
break
case 4:f=q
w.a.el(f)
break
case 10:v.kU(q,0,q.length)
break}a0.b6R(a2,q,J.q(s,0))}}finally{a3.hw(u)}a2.b4(0)
e=a0.al7(a2,g)
d=a4&15
switch(d){case 0:break
case 1:a2.fA(x)
break
case 4:a2.ds(w.gmr())
break
case 10:a2.ds(v.anQ())
break
default:throw B.x("Unknown check type "+d)}return a2.gt(a2)-g-e},
b6R(d,e,f){var x,w,v,u=e.length,t=f,s=0
do{x=u-s
x=x<65536?x:65536
d.b4(t?1:2)
w=x-1
d.b4(C.e.aW(w,8)&255)
d.b4(w&255)
v=s+x
d.ds(B.fg(e,s,v))
if(v<u){s=v
t=!1
continue}else break}while(!0)},
b6T(d,e){var x,w,v,u,t=this,s=A.jb(64)
s.b4(0)
t.Fe(s,e.length)
for(x=e.length,w=0;w<e.length;e.length===x||(0,B.p)(e),++w){v=e[w]
t.Fe(s,v.a)
t.Fe(s,v.b)}t.al6(s)
u=s.hV()
d.ds(u)
d.fA(A.hK(u,0))},
Fe(d,e){var x
for(x=e;x>=128;){d.b4(x&127|128)
x=C.e.aW(x,7)}d.b4(x)},
al7(d,e){var x
for(x=0;C.e.S(d.gt(d)-e,4)!==0;){d.b4(0);++x}return x},
al6(d){return this.al7(d,0)}}
A.atN.prototype={}
A.bzb.prototype={
D(d,e){return this.a=A.hK(e,this.a)}}
A.aun.prototype={}
A.chD.prototype={}
A.bv7.prototype={
bc5(d,e,f,g,h,i){var x,w,v,u=this,t=null,s=new A.chD(h,B.c([],y.m))
s.b=A.dbD(t)
s.c=A.dbB(t)
s.d=null
u.a=s
u.b=e
u.c=e.a
e.a=D.ae
try{for(s=d.a,w=B.y(s),s=new J.dX(s,s.length,w.i("dX<1>")),w=w.c;s.k();){v=s.d
x=v==null?w.a(v):v
v=u.b7d(x,!1,g,t)
if(v!=null)v.qA()}s=u.a
w=u.b
w.toString
u.b6O(s.e,t,w)
u.agJ()}finally{u.agJ()}},
bc3(d,e,f,g,h,i){var x,w,v,u,t,s
for(x=d.a,w=B.y(x),x=new J.dX(x,x.length,w.i("dX<1>")),w=w.c,v=22,u=0;x.k();){t=x.d
if(t==null)t=w.a(t)
v+=128+3*t.a.length
s=t.at
if(t.Q===D.dw&&s instanceof A.nO){t=s.a
t=t==null?null:t.length
u+=t==null?0:t}}i=u>0?A.jb(v+u):A.jb(32768)
this.bc5(d,i,!1,f,g,h)
return i.hV()},
Bo(d){return this.bc3(d,!1,null,1,null,null)},
aE7(d,e){var x
if(d instanceof A.nO)return!0
x=!1
if(e===D.dw)x=y.x.b(d)
return x},
a4_(d){var x,w,v,u,t,s,r,q,p,o=d.at
if(o==null)return 0
if(o.ga1p()){x=new A.bzb()
w=new A.CU(x,new Uint8Array(65536),D.ae)
o.anv(w)
w.uq()
return x.a}v=o.m6(!1)
v.eD()
if(!(v instanceof A.hY)){u=Math.min(v.gt(v),1048576)
t=new Uint8Array(u)
for(s=0;;){r=v.ou(t,0,u)
if(r<=0)break
s=A.hK(B.fg(t,0,r),s)}v.eD()
return s}q=v.gt(0)
for(s=0;q>1048576;){p=v.j7(1048576,v.gaK())
v.hw(v.gaK()+p.gt(0))
s=A.hK(p.dm(),s)
q-=1048576}if(q>0)s=A.hK(v.fk(q).dm(),s)
v.c=0
return s},
b7d(c0,c1,c2,c3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7=this,b8=null,b9=new A.aun(D.eT)
b7.x=b7.w=null
k=new B.a6(B.a6t(c0.gaq3()*1000,0),0,!1)
j=c0.a
i=b9.a=B.E(j,"\\","/")
h=c0.ch
g=!h
if(g&&!C.b.bL(i,"/"))i=b9.a=i+"/"
if(i.length>16383&&C.bw.cA(i).length>65535)throw B.x(A.eD("zip: name is longer than 65535 bytes"))
i=b7.a
i===$&&B.h()
i=i.b
i===$&&B.h()
if(i==null){i=A.dbD(k)
i.toString}b9.b=i
i=b7.a.c
i===$&&B.h()
if(i==null){i=A.dbB(k)
i.toString}b9.c=i
b7.a.d===$&&B.h()
i=c0.gaq3()
b9.d=i
b9.dx=c0.b
b9.dy=h
f=c0.Q
x=f==null?D.eT:f
if(g)x=D.dw
i=c0.w
g=i==null
e=g?b8:i.length!==0
if(e===!0){d=C.bw.cA(g?"":i)
x=D.dw
a0=A.ix(d,D.ae,b8,b8)
a1=A.hK(d,0)
a2=d.length
b9.dx=c0.b&4095|40960
b9.fr=!0}else{a0=b8
if(h){i=c0.at
i=y.x.b(i)&&i.at!=null}else i=!1
if(i){a3=y.x.a(c0.at)
if(!a3.gbe3()){j=A.eD("zip: CRC32 of "+j+" is unknown without AES")
throw B.x(j)}x=D.dw
a0=a3.m6(!1)
a1=a3.f
b9.ax=a3.at
b9.CW=a3.b&6}else if(h){j=c0.at
if(j!=null&&j.ga1p()){j=c0.Q
i=c0.at
if(j===D.dw)a0=i==null?b8:i.m6(!0)
else{a0=i==null?b8:i.m6(!1)
j=c0.at
if(y.x.b(j)){x=j.c
b9.ch=(j.b&2)!==0}}a1=c0.y
a1=a1!=null?a1:b7.a4_(c0)}else{if(x===D.iF)x=D.eT
j=!1
if(x===D.iG)if(c0.ay===0){j=c0.at
j=j==null?b8:j.gt(j)
j=(j==null?0:j)===0}if(j)x=D.dw
a4=c0.at
j=a4!=null
a5=j&&!b7.aE7(a4,x)
a6=a5&&x===D.eT
a7=!1
if(x===D.h_||x===D.iG||x===D.jW)if(j)a7=a5
a8=a5&&x===D.dw
a1=!a6&&!a7&&!a8?b7.a4_(c0):0
a9=b7.a.a
w=a9
b0=x===D.h_
b1=b0?-131072:-1
b2=b0?22:9
if(w<b1||w>b2)throw B.x(B.hc(w,"level","Must be "+b1+" to "+b2))
j=c0.at
if(j==null){x=D.dw
a0=A.ix(new Uint8Array(0),D.ae,b8,b8)}else if(a7){b9.z=a9===0?3:a9
j=j.m6(!1)
b9.x=j
if(j!==null)j.eD()
b3=c0.ay
b9.as=b3+(b3>>>6)+4096>4294967295}else if(a6){b9.z=w
j=j.m6(!1)
b9.x=j
if(j!==null)j.eD()
b3=c0.ay
b9.as=b3+(b3>>>12)+(b3>>>14)+(b3>>>25)+13>4294967295}else if(a8){j=j.m6(!1)
b9.x=j
if(j!==null)j.eD()
b9.as=c0.ay+4096>4294967295}else if(x===D.eT){v=j.m6(!1)
u=A.cVf(J.aE(v))
t=v.gaK()
try{D.Dg.aoa(v,u,w,!0)}finally{v.hw(t)}a0=A.ix(u.hV(),D.ae,b8,b8)}else if(x===D.jW){s=A.cSa()
r=j.m6(!1)
q=A.cVf(J.aE(r))
p=r.gaK()
try{s.Gc(r,q)}finally{r.hw(p)}a0=A.ix(q.hV(),D.ae,b8,b8)}else if(x===D.h_||x===D.iG){o=a9
n=j.m6(!1)
m=A.cVf(J.aE(n))
l=n.gaK()
try{if(x===D.h_){j=J.q(o,0)?b8:o
new A.ahQ(3,b8).ao9(n,m,j)}else new A.aho().Gc(n,m)}finally{n.hw(l)}a0=A.ix(m.hV(),D.ae,b8,b8)}else a0=j.m6(!1)}}else a1=0
a2=-1}j=a0==null?b8:a0.gt(a0)
if(j==null)j=0
i=null==null?0:b8
h=b7.w
h=h==null?b8:h.length
if(h==null)h=0
g=b7.x
g=g==null?b8:g.length
if(g==null)g=0
b4=j+i+h+g
b5=b9.x!=null
b9.Q=b5
b9.e=a1
b9.f=b5?0:b4
b9.w=a0
b9.r=c0.ay
if(a2>=0)b9.r=a2
b9.at=x
b9.cx=null
b9.cy=b7.b.b
j=new A.bv9(b9,!1,c0)
b7.a.e.push(b9)
i=b7.b
i.toString
b6=b7.b6P(b9,i,j,b8)
if(b6==null)j.$0()
return b6},
agJ(){var x,w=this.c
if(w!=null){x=this.b
if(x!=null)x.a=w
this.c=null}},
Uf(d){var x=d.ax
if(x==null){x=d.at
if(x===D.eT)x=8
else if(x===D.jW)x=12
else if(x===D.iF)x=14
else if(x===D.h_)x=93
else x=x===D.iG?95:0}return x},
abf(d){var x=A.jb(11),w=this.Uf(d)
x.hH(39169)
x.hH(7)
x.hH(d.ay)
x.ds(C.a5D.cA("AE"))
x.b4(3)
x.hH(w)
return x.hV()},
b6P(d,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=4294967295,e=d.a
e===$&&B.h()
a0.fA(67324752)
v=d.f
u=v>4294967295||d.r>4294967295
t=d.Q
s=(t?8:0)|2048
r=d.at===D.iF
if(r&&d.ch)s|=2
s=d.db=s|d.CW
q=(s&1)!==0
p=q?99:this.Uf(d)
o=d.b
n=d.c
m=t?0:d.e
if(t)l=0
else l=u?f:v
if(t)k=0
else k=u?f:d.r
j=B.c([],y.t)
if(u&&!d.as){i=A.jb(20)
i.b4(1)
i.b4(0)
i.b4(16)
i.b4(0)
i.nx(d.r)
i.nx(d.f)
C.c.C(j,i.hV())}if(d.as){C.c.C(j,D.dxH)
C.c.C(j,D.cHh)}if(q)C.c.C(j,this.abf(d))
x=d.w
h=C.bw.cA(e)
if(r)e=63
else e=u||d.as?45:20
a0.hH(e)
a0.hH(s)
a0.hH(p)
a0.hH(o)
a0.hH(n)
a0.fA(m)
a0.fA(d.as?f:l)
a0.fA(d.as?f:k)
a0.hH(h.length)
a0.hH(j.length)
a0.ds(h)
a0.ds(j)
g=d.x
if(g!=null)return A.d8J(g,a0,d,a1)
else{if(x!=null){e=x
e=e.gt(e)>1048576}else e=!1
if(e)return A.d8J(x,a0,d,a1)
else if(x!=null){w=x.gaK()
try{a0.w9(x)}finally{x.hw(w)}}}return null},
b6O(b0,b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=4294967295,a8=C.bw.cA(""),a9=b2.b
for(x=b0.length,w=y.t,v=!1,u=0;t=b0.length,u<t;b0.length===x||(0,B.p)(b0),++u){s=b0[u]
r=s.f>4294967295||s.r>4294967295||s.cy>4294967295
v=C.eZ.CH(v,r)
t=s.a
t===$&&B.h()
t=new B.j4(t)
t=t.B(t,new A.bv8())
q=t?40:20
t=s.fr?3:0
p=s.at===D.iF
if(p)o=63
else o=s.as||r?45:20
n=s.Q?2056:2048
m=(s.db&1)!==0
if(m)n|=1
if(p&&s.ch)n|=2
l=s.CW
k=m?99:this.Uf(s)
j=s.b
i=s.c
h=s.e
g=r?a7:s.f
f=r?a7:s.r
e=s.dx<<16>>>0
if(!s.dy)e=(e|16)>>>0
d=r?a7:s.cy
a0=B.c([],w)
if(r){a1=new A.te(new Uint8Array(28),D.ae)
a1.b4(1)
a1.b4(0)
a1.b4(24)
a1.b4(0)
a1.nx(s.r)
a1.nx(s.f)
a1.nx(s.cy)
C.c.C(a0,J.fJ(C.H.gct(a1.c),a1.c.byteOffset,a1.b))}if((s.db&1)!==0)C.c.C(a0,this.abf(s))
a2=C.e.S(s.d,4294967296)
C.c.C(a0,B.c([85,84,5,0,1,C.e.S(a2,256),C.e.S(C.e.a6(a2,256),256),C.e.S(C.e.a6(a2,65536),256),C.e.a6(a2,16777216)],w))
a3=s.cx
if(a3==null)a3=""
a4=C.bw.cA(s.a)
a5=C.bw.cA(a3)
b2.fA(33639248)
b2.hH((t<<8|q)>>>0)
b2.hH(o)
b2.hH(n|l)
b2.hH(k)
b2.hH(j)
b2.hH(i)
b2.fA(h)
b2.fA(g)
b2.fA(f)
b2.hH(a4.length)
b2.hH(a0.length)
b2.hH(a5.length)
b2.hH(0)
b2.hH(0)
b2.fA(e)
b2.fA(d)
b2.ds(a4)
b2.ds(a0)
b2.ds(a5)}x=b2.b
a6=x-a9
r=v||t>65535||a6>4294967295||a9>4294967295
if(r){b2.fA(101075792)
b2.nx(44)
b2.hH(45)
b2.hH(45)
b2.fA(0)
b2.fA(0)
b2.nx(t)
b2.nx(t)
b2.nx(a6)
b2.nx(a9)
b2.fA(117853008)
b2.fA(0)
b2.nx(x)
b2.fA(1)}b2.fA(101010256)
b2.hH(0)
b2.hH(r?65535:0)
b2.hH(r?65535:t)
b2.hH(r?65535:t)
b2.fA(r?a7:a6)
b2.fA(r?a7:a9)
b2.hH(a8.length)
b2.ds(a8)}}
A.bva.prototype={
grF(){var x,w=this,v=w.w
if(v===$){x=w.r
v=w.w=x==null?w.b:x}return v},
gb1k(){var x,w=this,v=w.y
if(v===$){x=w.c
if(x.Q&&x.at===D.eT)w.grF()
w.y!==$&&B.aC()
v=w.y=null}return v},
b29(){var x,w=this,v=w.a,u=v.gt(v)<65536?v.gt(v):65536
if(w.Q||u<=0)return!1
x=v.fk(u).dm()
v=w.c
v.e=A.hK(x,v.e)
w.x=w.x+x.length
w.grF().ds(x)
return!0},
aIr(){var x,w,v=this,u=v.a,t=u.gt(u)<65536?u.gt(u):65536
if(v.Q||t<=0)return!1
x=v.b1O()
w=u.fk(t).dm()
u=v.c
u.e=A.hK(w,u.e)
u=w.length
v.x=v.x+u
x.fq(w,0,u,!1)
return!0},
b1O(){var x,w,v,u,t,s,r=this,q=r.z
if(q==null){q=r.c
switch(q.at.a){case 3:x=r.grF()
q=q.z
w=r.a
w=w.gt(w)
v=A.d8M()
u=new Uint32Array(3)
C.aJ.ix(u,0,$.cRP())
t=A.buV()
q=A.dft(q)
s=new Uint8Array(0)
q=new A.ahP(q,w,v,u,t,new A.Vm(x),s,new Uint8Array(0))
if(w<0)B.a2(B.hc(w,"contentSize","Must not be negative"))
break
case 5:q=r.grF()
x=A.d7j()
w=B.c([],y.s)
v=new Uint8Array(0)
q=new A.ahK(new A.a4t(new A.a4u()),x,w,new A.Vm(q),v,new Uint8Array(0))
break
default:q=r.grF()
x=A.cSa()
w=new Uint8Array(0)
q=new A.a3g(x,new A.Vm(q),w,new Uint8Array(0))
break}q=r.z=q}return q},
qA(){var x,w,v,u,t,s=this
if(s.Q)return
x=s.c
if(!x.Q){x=s.a
s.b.w9(x)
s.Q=!0
x.hw(s.f)
s.d.$0()
return}s.gb1k()
w=x.at
if(w===D.dw)while(s.b29());else if(w!==D.eT)s.aJr()
else{v=s.a.dm()
x.e=A.hK(v,0)
s.x=v.length
D.Dg.aoa(A.ix(v,D.ae,null,null),s.grF(),x.z,!0)}w=s.r
if(w!=null){w.UV()
u=w.c
u.aon()
w=w.b
u=u.f
u===$&&B.h()
w.ds(u)}s.Q=!0
s.a.eD()
w=s.b
x.f=w.b-s.e
x.r=s.x
w.fA(134695760)
w.fA(x.e)
u=x.as
t=x.f
if(u){w.nx(t)
w.nx(x.r)}else{w.fA(t)
w.fA(x.r)}s.d.$0()},
aJr(){var x,w,v=this,u=v.z
if(u!=null){while(v.aIr());u.cF()
return}x=v.a
w=new A.bza(x,new Uint8Array(1),x.a)
x=v.c
switch(x.at.a){case 3:new A.ahQ(3,null).ao9(w,v.grF(),x.z)
break
case 5:new A.aho().Gc(w,v.grF())
break
default:A.cSa().Gc(w,v.grF())}x.e=w.c
v.x=w.d}}
A.bza.prototype={
gaK(){return this.b.gaK()},
gt(d){var x=this.b
return x.gt(x)},
ghc(){return this.b.ghc()},
hw(d){return this.b.hw(d)},
rb(d,e,f){return this.b.rb(d,e,f)},
j7(d,e){return this.rb(null,d,e)},
eo(){var x=this,w=x.b.eo(),v=x.e
v.$flags&2&&B.C(v)
v[0]=w
x.c=A.hK(v,x.c);++x.d
return w},
fk(d){var x=this,w=x.b.fk(d).dm()
x.c=A.hK(w,x.c)
x.d=x.d+w.length
return A.ix(w,D.ae,null,null)},
ou(d,e,f){var x=this,w=x.b.ou(d,e,f)
x.c=A.hK(B.fg(d,e,e+w),x.c)
x.d+=w
return w}}
A.ai7.prototype={
gt(d){return this.f},
b4(d){var x,w,v=this
if(v.e===16384)v.UV()
x=v.d
w=v.e++
x.$flags&2&&B.C(x)
x[w]=d;++v.f},
kW(d,e){var x,w,v,u,t=this,s=e==null?d.length:e
for(x=t.d,w=0;w<s;){if(t.e===16384)t.UV()
v=t.e
u=Math.min(s-w,16384-v)
C.H.d2(x,v,v+u,d,w)
t.e+=u
w+=u}t.f+=s},
ds(d){return this.kW(d,null)},
UV(){var x,w=this,v=w.e
if(v>0){x=w.d
w.c.ara(x,0,v)
w.b.kW(x,w.e)
w.e=0}},
hB(){},
l1(d,e){return B.a2(B.de("An encrypting stream keeps no bytes"))},
ra(d){return this.l1(d,null)}}
A.bv3.prototype={}
A.Vm.prototype={
D(d,e){this.a.ds(e)
this.b=this.b+e.length}}
A.chC.prototype={
aoa(d,e,f,g){var x,w,v,u=null
if(g){w=f==null?6:f
v=u
if(v==null)v=15
A.d3N(d,d instanceof A.hY?d.gt(0):null,w,e,v)
return}x=e.a
e.a=D.fQ
try{this.b6Z(d,e,f,u)}finally{e.a=x}},
b6Z(d,e,f,g){var x,w,v,u
e.b4(120)
for(x=0;w=(x|0)>>>0,(30720+w)%31!==0;)++x
e.b4(w)
v=d.gaK()
u=A.ee7(d)
d.hw(v)
w=f==null?6:f
A.d3N(d,d instanceof A.hY?d.gt(0):null,w,e,15)
e.fA(u)
e.hB()}}
A.JQ.prototype={
a_(){return"_DeflateFlushMode."+this.b}}
A.aEh.prototype={
aPw(d,e,f){var x,w,v,u,t,s,r=this
if(f===8)f=9
x=!0
if(f>=9)if(f<=15)x=d>9
if(x)throw B.x(B.dL("Invalid Deflate parameters",null))
w=r.aKj(d)
if(w==null)return!1
$.rM.b=w
r.p1=new Uint16Array(1146)
r.p2=new Uint16Array(122)
r.p3=new Uint16Array(78)
if(e!=null&&e>=0){x=e+262
v=9
for(;;){if(!(v<f&&C.e.cV(1,v)<=x))break;++v}x=e+2
u=10
for(;;){if(!(u<14&&C.e.cV(1,u)<x))break;++u}t=u
f=v}else t=14
r.as=f
x=r.Q=C.e.cV(1,f)
r.at=x-1
r.db=15
r.cy=32768
r.dx=32767
r.dy=5
r.ax=new Uint8Array(x*2)
r.ch=new Uint16Array(x)
r.CW=new Uint16Array(32768)
x=r.y1=C.e.cV(1,t)
s=x*4
r.f=new Uint8Array(s)
r.r=s
r.au=x
r.xr=3*x
r.k4=d
r.w=r.x=r.ok=0
r.c=113
r.d=0
x=r.p4
x.a=r.p1
x.c=$.dG3()
x=r.R8
x.a=r.p2
x.c=$.dG2()
x=r.RG
x.a=r.p3
x.c=$.dG1()
r.ai=r.ar=0
r.ad=8
r.acX()
r.ay=2*r.Q
r.k2=r.fr=r.id=0
r.fx=r.k3=2
r.cx=r.go=0
return!0},
aGL(d){var x,w,v,u,t=this,s=t.x
s===$&&B.h()
if(s!==0)t.Vg()
s=!0
if(t.a.ghc()){x=t.k2
x===$&&B.h()
if(x===0)s=d!==D.tf&&t.c!==666}if(s){switch($.rM.cY().e){case 0:w=t.aGO(d)
break
case 1:w=t.aGM(d)
break
case 2:w=t.aGN(d)
break
default:w=-1
break}s=w===2
if(s||w===3)t.c=666
if(w===0||s)return 0
if(w===1){if(d===D.eQT){t.jx(2,3)
s=$.cRm()
t.Az(256,s)
t.amb()
x=t.ad
x===$&&B.h()
v=t.ai
v===$&&B.h()
if(1+x+10-v<9){t.jx(2,3)
t.Az(256,s)
t.amb()}t.ad=7}else{t.ajE(0,0,!1)
if(d===D.eQU){s=t.cy
s===$&&B.h()
x=t.CW
u=0
for(;u<s;++u){x===$&&B.h()
x.$flags&2&&B.C(x)
x[u]=0}}}t.Vg()}}if(d!==D.nj)return 0
return 1},
acX(){var x=this,w=x.p1
w===$&&B.h()
C.cI.ea(w,0,572,0)
w=x.p2
w===$&&B.h()
C.cI.ea(w,0,60,0)
w=x.p3
w===$&&B.h()
C.cI.ea(w,0,38,0)
w=x.p1
w.$flags&2&&B.C(w)
w[512]=1
x.y2=x.aa=x.aM=x.H=0},
Xz(d,e){var x,w,v=this.ry,u=v[e],t=e<<1>>>0,s=v.$flags|0,r=this.x2
for(;;){x=this.to
x===$&&B.h()
if(!(t<=x))break
if(t<x&&A.d3O(d,v[t+1],v[t],r))++t
if(A.d3O(d,u,v[t],r))break
x=v[t]
s&2&&B.C(v)
v[e]=x
w=t<<1>>>0
e=t
t=w}s&2&&B.C(v)
v[e]=u},
ah1(d,e){var x,w,v,u,t,s,r,q,p,o,n=d[1]
if(n===0){x=138
w=3}else{x=7
w=4}d.$flags&2&&B.C(d)
d[(e+1)*2+1]=65535
for(v=this.p3,u=0,t=-1,s=0;u<=e;n=r){++u
r=d[u*2+1];++s
if(s<x&&n===r)continue
else{q=3
if(s<w){v===$&&B.h()
p=n*2
o=v[p]
v.$flags&2&&B.C(v)
v[p]=o+s}else if(n!==0){if(n!==t){v===$&&B.h()
p=n*2
o=v[p]
v.$flags&2&&B.C(v)
v[p]=o+1}v===$&&B.h()
p=v[32]
v.$flags&2&&B.C(v)
v[32]=p+1}else if(s<=10){v===$&&B.h()
p=v[34]
v.$flags&2&&B.C(v)
v[34]=p+1}else{v===$&&B.h()
p=v[36]
v.$flags&2&&B.C(v)
v[36]=p+1}}if(r===0){w=q
x=138}else if(n===r){w=q
x=6}else{x=7
w=4}t=n
s=0}},
aDi(){var x,w,v=this,u=v.p1
u===$&&B.h()
x=v.p4.b
x===$&&B.h()
v.ah1(u,x)
x=v.p2
x===$&&B.h()
u=v.R8.b
u===$&&B.h()
v.ah1(x,u)
v.RG.TN(v)
for(w=18;w>=3;--w){u=v.p3
u===$&&B.h()
if(u[$.d0g()[w]*2+1]!==0)break}u=v.aM
u===$&&B.h()
v.aM=u+(3*(w+1)+5+5+4)
return w},
b0h(d,e,f){var x,w,v,u=this
u.jx(d-257,5)
x=e-1
u.jx(x,5)
u.jx(f-4,4)
for(w=0;w<f;++w){v=u.p3
v===$&&B.h()
u.jx(v[$.d0g()[w]*2+1],3)}v=u.p1
v===$&&B.h()
u.ahy(v,d-1)
v=u.p2
v===$&&B.h()
u.ahy(v,x)},
ahy(d,e){var x,w,v,u,t,s,r,q,p,o,n=this,m=d[1]
if(m===0){x=138
w=3}else{x=7
w=4}for(v=0,u=-1,t=0;v<=e;m=s){++v
s=d[v*2+1];++t
if(t<x&&m===s)continue
else{r=3
if(t<w){q=m*2
p=q+1
do{o=n.p3
o===$&&B.h()
n.jx(o[q]&65535,o[p]&65535)}while(--t,t!==0)}else if(m!==0){if(m!==u){q=n.p3
q===$&&B.h()
p=m*2
n.jx(q[p]&65535,q[p+1]&65535);--t}q=n.p3
q===$&&B.h()
n.jx(q[32]&65535,q[33]&65535)
n.jx(t-3,2)}else{q=n.p3
if(t<=10){q===$&&B.h()
n.jx(q[34]&65535,q[35]&65535)
n.jx(t-3,3)}else{q===$&&B.h()
n.jx(q[36]&65535,q[37]&65535)
n.jx(t-11,7)}}}if(s===0){w=r
x=138}else if(m===s){w=r
x=6}else{x=7
w=4}u=m
t=0}},
aXX(d,e,f){var x,w,v=this
if(f===0)return
x=v.f
x===$&&B.h()
w=v.x
w===$&&B.h()
C.H.d2(x,w,w+f,d,e)
v.x=v.x+f},
nQ(d){var x,w=this.f
w===$&&B.h()
x=this.x
x===$&&B.h()
this.x=x+1
w.$flags&2&&B.C(w)
w[x]=d},
Az(d,e){var x=d*2
this.jx(e[x]&65535,e[x+1]&65535)},
jx(d,e){var x,w=this,v=w.ai
v===$&&B.h()
x=w.ar
if(v>16-e){x===$&&B.h()
v=w.ar=(x|C.e.cJ(d,v)&65535)>>>0
w.nQ(v)
w.nQ(A.nz(v,8))
w.ar=A.nz(d,16-w.ai)
w.ai=w.ai+(e-16)}else{x===$&&B.h()
w.ar=(x|C.e.cJ(d,v)&65535)>>>0
w.ai=v+e}},
F8(d,e){var x,w,v,u,t,s=this,r=s.f
r===$&&B.h()
x=s.au
x===$&&B.h()
w=s.y2
w===$&&B.h()
v=A.nz(d,8)
r.$flags&2&&B.C(r)
r[x+w*2]=v
v=s.f
w=s.au
x=s.y2
v.$flags&2&&B.C(v)
v[w+x*2+1]=d
w=s.xr
w===$&&B.h()
v[w+x]=e
s.y2=x+1
if(d===0){r=s.p1
r===$&&B.h()
x=e*2
w=r[x]
r.$flags&2&&B.C(r)
r[x]=w+1}else{r=s.aa
r===$&&B.h()
s.aa=r+1
r=s.p1
r===$&&B.h()
x=($.d0i()[e]+256+1)*2
w=r[x]
r.$flags&2&&B.C(r)
r[x]=w+1
w=s.p2
w===$&&B.h()
x=A.d9l(d-1)*2
r=w[x]
w.$flags&2&&B.C(w)
w[x]=r+1}r=s.y2
if((r&8191)===0){x=s.k4
x===$&&B.h()
x=x>2}else x=!1
if(x){u=r*8
r=s.id
r===$&&B.h()
x=s.fr
x===$&&B.h()
for(t=0;t<30;++t){w=s.p2
w===$&&B.h()
u+=w[t*2]*(5+$.cRg()[t])}u=A.nz(u,3)
w=s.aa
w===$&&B.h()
v=s.y2
if(w<v/2&&u<(r-x)/2)return!0
r=v}x=s.y1
x===$&&B.h()
return r===x-1},
a9B(d,e){var x,w,v,u,t,s,r=this,q=r.y2
q===$&&B.h()
if(q!==0){x=0
do{q=r.f
q===$&&B.h()
w=r.au
w===$&&B.h()
w+=x*2
v=q[w]<<8&65280|q[w+1]&255
w=r.xr
w===$&&B.h()
u=q[w+x]&255;++x
if(v===0)r.Az(u,d)
else{t=$.d0i()[u]
r.Az(t+256+1,d)
s=$.d0h()[t]
if(s!==0)r.jx(u-$.dzx()[t],s);--v
t=A.d9l(v)
r.Az(t,e)
s=$.cRg()[t]
if(s!==0)r.jx(v-$.dzw()[t],s)}}while(x<r.y2)}r.Az(256,d)
r.ad=d[513]},
atW(){var x,w,v,u
for(x=this.p1,w=0,v=0;w<7;){x===$&&B.h()
v+=x[w*2];++w}for(u=0;w<128;){x===$&&B.h()
u+=x[w*2];++w}while(w<256){x===$&&B.h()
v+=x[w*2];++w}this.y=v>A.nz(u,2)?0:1},
amb(){var x=this,w=x.ai
w===$&&B.h()
if(w===16){w=x.ar
w===$&&B.h()
x.nQ(w)
x.nQ(A.nz(w,8))
x.ai=x.ar=0}else if(w>=8){w=x.ar
w===$&&B.h()
x.nQ(w)
x.ar=A.nz(x.ar,8)
x.ai=x.ai-8}},
a7o(){var x=this,w=x.ai
w===$&&B.h()
if(w>8){w=x.ar
w===$&&B.h()
x.nQ(w)
x.nQ(A.nz(w,8))}else if(w>0){w=x.ar
w===$&&B.h()
x.nQ(w)}x.ai=x.ar=0},
uA(d){var x,w,v,u,t,s=this,r=s.fr
r===$&&B.h()
if(r>=0)x=r
else x=-1
w=s.id
w===$&&B.h()
r=w-r
w=s.k4
w===$&&B.h()
if(w>0){if(s.y===2)s.atW()
s.p4.TN(s)
s.R8.TN(s)
v=s.aDi()
w=s.aM
w===$&&B.h()
u=A.nz(w+3+7,3)
w=s.H
w===$&&B.h()
t=A.nz(w+3+7,3)
if(t<=u)u=t}else{t=r+5
u=t
v=0}if(r+4<=u&&x!==-1)s.ajE(x,r,d)
else if(t===u){s.jx(2+(d?1:0),3)
s.a9B($.cRm(),$.d0M())}else{s.jx(4+(d?1:0),3)
r=s.p4.b
r===$&&B.h()
x=s.R8.b
x===$&&B.h()
s.b0h(r+1,x+1,v+1)
x=s.p1
x===$&&B.h()
r=s.p2
r===$&&B.h()
s.a9B(x,r)}s.acX()
if(d)s.a7o()
s.fr=s.id
s.Vg()},
aGO(d){var x,w,v,u,t,s=this,r=s.r
r===$&&B.h()
x=r-5
x=65535>x?x:65535
for(r=d===D.tf;;){w=s.k2
w===$&&B.h()
if(w<=1){s.V9()
w=s.k2
v=w===0
if(v&&r)return 0
if(v)break}v=s.id
v===$&&B.h()
w=s.id=v+w
s.k2=0
v=s.fr
v===$&&B.h()
u=v+x
if(w>=u){s.k2=w-u
s.id=u
s.uA(!1)}w=s.id
v=s.fr
t=s.Q
t===$&&B.h()
if(w-v>=t-262)s.uA(!1)}r=d===D.nj
s.uA(r)
return r?3:1},
ajE(d,e,f){var x,w=this
w.jx(f?1:0,3)
w.a7o()
w.ad=8
w.nQ(e)
w.nQ(A.nz(e,8))
x=(~e>>>0)+65536&65535
w.nQ(x)
w.nQ(A.nz(x,8))
x=w.ax
x===$&&B.h()
w.aXX(x,d,e)},
V9(){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.a
do{x=n.ay
x===$&&B.h()
w=n.k2
w===$&&B.h()
v=n.id
v===$&&B.h()
u=x-w-v
if(u===0&&v===0&&w===0){x=n.Q
x===$&&B.h()
u=x}else{x=n.Q
x===$&&B.h()
if(v>=x+x-262){w=n.ax
w===$&&B.h()
C.H.d2(w,0,x,w,x)
x=n.k1
t=n.Q
n.k1=x-t
n.id=n.id-t
x=n.fr
x===$&&B.h()
n.fr=x-t
x=n.cy
x===$&&B.h()
w=n.CW
w===$&&B.h()
v=w.$flags|0
s=x
r=s
do{--s
q=w[s]&65535
x=q>=t?q-t:0
v&2&&B.C(w)
w[s]=x}while(--r,r!==0)
x=n.ch
x===$&&B.h()
w=x.$flags|0
s=t
r=s
do{--s
q=x[s]&65535
v=q>=t?q-t:0
w&2&&B.C(x)
x[s]=v}while(--r,r!==0)
u+=t}}if(m.ghc())return
x=n.ax
x===$&&B.h()
r=n.aYd(x,n.id+n.k2,u)
x=n.k2=n.k2+r
if(x>=3){w=n.ax
v=n.id
p=w[v]&255
n.cx=p
o=n.dy
o===$&&B.h()
o=C.e.cJ(p,o)
v=w[v+1]
w=n.dx
w===$&&B.h()
n.cx=((o^v&255)&w)>>>0}}while(x<262&&!m.ghc())},
aGM(d){var x,w,v,u,t,s,r,q,p,o,n,m=this
for(x=d===D.tf,w=$.rM.a,v=0;;){u=m.k2
u===$&&B.h()
if(u<262){m.V9()
u=m.k2
if(u<262&&x)return 0
if(u===0)break}if(u>=3){u=m.cx
u===$&&B.h()
t=m.dy
t===$&&B.h()
t=C.e.cJ(u,t)
u=m.ax
u===$&&B.h()
s=m.id
s===$&&B.h()
u=u[s+2]
r=m.dx
r===$&&B.h()
r=m.cx=((t^u&255)&r)>>>0
u=m.CW
u===$&&B.h()
t=u[r]
v=t&65535
q=m.ch
q===$&&B.h()
p=m.at
p===$&&B.h()
q.$flags&2&&B.C(q)
q[(s&p)>>>0]=t
u.$flags&2&&B.C(u)
u[r]=s}if(v!==0){u=m.id
u===$&&B.h()
t=m.Q
t===$&&B.h()
t=(u-v&65535)<=t-262
u=t}else u=!1
if(u){u=m.ok
u===$&&B.h()
if(u!==2)m.fx=m.adO(v)}u=m.fx
u===$&&B.h()
t=m.id
if(u>=3){t===$&&B.h()
o=m.F8(t-m.k1,u-3)
u=m.k2
t=m.fx
u-=t
m.k2=u
s=$.rM.b
if(s===$.rM)B.a2(B.qf(w))
if(t<=s.b&&u>=3){u=m.fx=t-1
do{t=m.id=m.id+1
s=m.cx
s===$&&B.h()
r=m.dy
r===$&&B.h()
r=C.e.cJ(s,r)
s=m.ax
s===$&&B.h()
s=s[t+2]
q=m.dx
q===$&&B.h()
q=m.cx=((r^s&255)&q)>>>0
s=m.CW
s===$&&B.h()
r=s[q]
v=r&65535
p=m.ch
p===$&&B.h()
n=m.at
n===$&&B.h()
p.$flags&2&&B.C(p)
p[(t&n)>>>0]=r
s.$flags&2&&B.C(s)
s[q]=t}while(u=m.fx=u-1,u!==0)
m.id=t+1}else{u=m.id=m.id+t
m.fx=0
t=m.ax
t===$&&B.h()
s=t[u]&255
m.cx=s
r=m.dy
r===$&&B.h()
r=C.e.cJ(s,r)
u=t[u+1]
t=m.dx
t===$&&B.h()
m.cx=((r^u&255)&t)>>>0}}else{u=m.ax
u===$&&B.h()
t===$&&B.h()
o=m.F8(0,u[t]&255)
m.k2=m.k2-1
m.id=m.id+1}if(o)m.uA(!1)}x=d===D.nj
m.uA(x)
return x?3:1},
aGN(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
for(x=d===D.tf,w=$.rM.a,v=0;;){u=l.k2
u===$&&B.h()
if(u<262){l.V9()
u=l.k2
if(u<262&&x)return 0
if(u===0)break}if(u>=3){u=l.cx
u===$&&B.h()
t=l.dy
t===$&&B.h()
t=C.e.cJ(u,t)
u=l.ax
u===$&&B.h()
s=l.id
s===$&&B.h()
u=u[s+2]
r=l.dx
r===$&&B.h()
r=l.cx=((t^u&255)&r)>>>0
u=l.CW
u===$&&B.h()
t=u[r]
v=t&65535
q=l.ch
q===$&&B.h()
p=l.at
p===$&&B.h()
q.$flags&2&&B.C(q)
q[(s&p)>>>0]=t
u.$flags&2&&B.C(u)
u[r]=s}u=l.fx
u===$&&B.h()
l.k3=u
l.fy=l.k1
l.fx=2
t=!1
if(v!==0){s=$.rM.b
if(s===$.rM)B.a2(B.qf(w))
if(u<s.b){u=l.id
u===$&&B.h()
t=l.Q
t===$&&B.h()
t=(u-v&65535)<=t-262
u=t}else u=t}else u=t
t=2
if(u){u=l.ok
u===$&&B.h()
if(u!==2){u=l.adO(v)
l.fx=u}else u=t
s=!1
if(u<=5)if(l.ok!==1){if(u===3){s=l.id
s===$&&B.h()
s=s-l.k1>4096}}else s=!0
if(s){l.fx=2
u=t}}else u=t
t=l.k3
if(t>=3&&u<=t){u=l.id
u===$&&B.h()
o=u+l.k2-3
n=l.F8(u-1-l.fy,t-3)
t=l.k2
u=l.k3
l.k2=t-(u-1)
u=l.k3=u-2
do{t=l.id=l.id+1
if(t<=o){s=l.cx
s===$&&B.h()
r=l.dy
r===$&&B.h()
r=C.e.cJ(s,r)
s=l.ax
s===$&&B.h()
s=s[t+2]
q=l.dx
q===$&&B.h()
q=l.cx=((r^s&255)&q)>>>0
s=l.CW
s===$&&B.h()
r=s[q]
v=r&65535
p=l.ch
p===$&&B.h()
m=l.at
m===$&&B.h()
p.$flags&2&&B.C(p)
p[(t&m)>>>0]=r
s.$flags&2&&B.C(s)
s[q]=t}}while(u=l.k3=u-1,u!==0)
l.go=0
l.fx=2
l.id=t+1
if(n)l.uA(!1)}else{u=l.go
u===$&&B.h()
if(u!==0){u=l.ax
u===$&&B.h()
t=l.id
t===$&&B.h()
if(l.F8(0,u[t-1]&255))l.uA(!1)
l.id=l.id+1
l.k2=l.k2-1}else{l.go=1
u=l.id
u===$&&B.h()
l.id=u+1
l.k2=l.k2-1}}}x=l.go
x===$&&B.h()
if(x!==0){x=l.ax
x===$&&B.h()
w=l.id
w===$&&B.h()
l.F8(0,x[w-1]&255)
l.go=0}x=d===D.nj
l.uA(x)
return x?3:1},
adO(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=$.rM.cY().d,g=i.id
g===$&&B.h()
x=i.k3
x===$&&B.h()
w=i.Q
w===$&&B.h()
w-=262
v=g>w?g-w:0
u=$.rM.cY().c
w=i.at
w===$&&B.h()
t=i.ax
t===$&&B.h()
s=i.ch
s===$&&B.h()
r=i.id+258
q=g+x
p=t[q-1]
o=t[q]
if(i.k3>=$.rM.cY().a)h=h>>>2
q=i.k2
q===$&&B.h()
if(u>q)u=q
n=r-258
m=x
l=g
do{A:{g=d+m
x=!0
if(t[g]===o)if(t[g-1]===p)if(t[d]===t[l]){k=d+1
g=t[k]!==t[l+1]}else{g=x
k=d}else{g=x
k=d}else{g=x
k=d}if(g)break A
l+=2;++k
do{++l;++k
g=!1
if(t[l]===t[k]){++l;++k
if(t[l]===t[k]){++l;++k
if(t[l]===t[k]){++l;++k
if(t[l]===t[k]){++l;++k
if(t[l]===t[k]){++l;++k
if(t[l]===t[k]){++l;++k
if(t[l]===t[k]){++l;++k
g=t[l]===t[k]&&l<r}}}}}}}}while(g)
j=258-(r-l)
if(j>m){i.k1=d
if(j>=u){m=j
break}g=n+j
p=t[g-1]
o=t[g]
m=j}l=n}d=s[d&w]&65535
if(d>v){--h
g=h!==0}else g=!1}while(g)
g=i.k2
if(m<=g)return m
return g},
aYd(d,e,f){var x,w,v,u,t=this
if(f===0||t.a.ghc())return 0
x=t.a.fk(f)
w=x.gt(x)
if(w===0)return 0
v=x.dm()
u=v.length
if(w>u)w=u
C.H.ex(d,e,e+w,v)
t.e+=w
t.d=A.hK(v,t.d)
return w},
Vg(){var x,w=this,v=w.x
v===$&&B.h()
x=w.f
x===$&&B.h()
w.b.kW(x,v)
x=w.w
x===$&&B.h()
w.w=x+v
v=w.x-v
w.x=v
if(v===0)w.w=0},
aKj(d){switch(d){case 0:return new A.pq(0,0,0,0,0)
case 1:return new A.pq(4,4,8,4,1)
case 2:return new A.pq(4,5,16,8,1)
case 3:return new A.pq(4,6,32,32,1)
case 4:return new A.pq(4,4,16,16,2)
case 5:return new A.pq(8,16,32,32,2)
case 6:return new A.pq(8,16,128,128,2)
case 7:return new A.pq(8,32,128,256,2)
case 8:return new A.pq(32,128,258,1024,2)
case 9:return new A.pq(32,258,258,4096,2)}return null}}
A.pq.prototype={}
A.bNW.prototype={
aKb(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.a
d===$&&B.h()
x=e.c
x===$&&B.h()
w=x.a
v=x.b
u=x.c
t=x.e
for(x=a0.rx,s=x.$flags|0,r=0;r<=15;++r){s&2&&B.C(x)
x[r]=0}q=a0.ry
p=a0.x1
p===$&&B.h()
o=q[p]
d.$flags&2&&B.C(d)
d[o*2+1]=0
for(n=p+1,p=w!=null,m=0;n<573;++n){l=q[n]
o=l*2
k=o+1
r=d[d[k]*2+1]+1
if(r>t){++m
r=t}d[k]=r
j=e.b
j===$&&B.h()
if(l>j)continue
j=x[r]
s&2&&B.C(x)
x[r]=j+1
i=l>=u?v[l-u]:0
h=d[o]
o=a0.aM
o===$&&B.h()
a0.aM=o+h*(r+i)
if(p){o=a0.H
o===$&&B.h()
a0.H=o+h*(w[k]+i)}}if(m===0)return
r=t-1
do{for(g=r;p=x[g],p===0;)--g
s&2&&B.C(x)
x[g]=p-1
p=g+1
x[p]=x[p]+2
x[t]=x[t]-1
m-=2}while(m>0)
for(r=t;r!==0;--r){l=x[r]
while(l!==0){--n
f=q[n]
s=e.b
s===$&&B.h()
if(f>s)continue
s=f*2
p=s+1
o=d[p]
if(o!==r){k=a0.aM
k===$&&B.h()
a0.aM=k+(r-o)*d[s]
d[p]=r}--l}}},
TN(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.a
g===$&&B.h()
x=h.c
x===$&&B.h()
w=x.a
v=x.d
d.to=0
d.x1=573
for(x=g.$flags|0,u=d.ry,t=u.$flags|0,s=d.x2,r=s.$flags|0,q=0,p=-1;q<v;++q){o=q*2
if(g[o]!==0){o=++d.to
t&2&&B.C(u)
u[o]=q
r&2&&B.C(s)
s[q]=0
p=q}else{x&2&&B.C(g)
g[o+1]=0}}for(o=w!=null;n=d.to,n<2;){++n
d.to=n
if(p<2){++p
m=p}else m=0
t&2&&B.C(u)
u[n]=m
n=m*2
x&2&&B.C(g)
g[n]=1
r&2&&B.C(s)
s[m]=0
l=d.aM
l===$&&B.h()
d.aM=l-1
if(o){l=d.H
l===$&&B.h()
d.H=l-w[n+1]}}h.b=p
for(q=C.e.a6(n,2);q>=1;--q)d.Xz(g,q)
m=v
do{q=u[1]
o=u[d.to--]
t&2&&B.C(u)
u[1]=o
d.Xz(g,1)
k=u[1]
o=--d.x1
u[o]=q;--o
d.x1=o
u[o]=k
o=q*2
n=g[o]
l=k*2
j=g[l]
x&2&&B.C(g)
g[m*2]=n+j
j=s[q]
n=s[k]
if(j>n)n=j
r&2&&B.C(s)
s[m]=n+1
g[l+1]=m
g[o+1]=m
i=m+1
u[1]=m
d.Xz(g,1)
if(d.to>=2){m=i
continue}else break}while(!0)
u[--d.x1]=u[1]
h.aKb(d)
A.e3X(g,p,d.rx)}}
A.c6q.prototype={}
A.Vp.prototype={
gapB(){var x=this
return!x.r&&x.c===x.e&&x.b===x.w},
SB(d,e,f){var x,w,v,u,t,s,r,q=this
if(f>0)x=e+f>d.length
else x=!0
if(x)return!1
x=e+f
w=d[x-1]
if(w===0)return!1
v=B.hP(d)
q.d=v
q.e=e
q.f=x
q.r=!1
if(f>=4){x-=4
q.c=x
q.a=v.getUint32(x,!0)
q.w=32}else{q.c=e
for(u=f-1,t=0;u>=0;--u)t=(t<<8|d[e+u])>>>0
q.a=C.e.cV(t,4-f<<3>>>0)
q.w=f<<3>>>0}if(w>=16){s=w>>>4
r=4}else{s=w
r=0}if(s>=4){s=s>>>2
r+=2}q.b=8-(s>=2?r+1:r)
return!0},
Hp(d){return C.e.m8(C.e.cJ(this.a,this.b),32-d)},
lW(d){var x
if(d===0)return 0
x=this.Hp(d)
this.b+=d
return x},
a2G(){var x,w,v=this,u=v.b,t=v.w
if(u>t){v.r=!0
v.b=t
return}t=v.c
x=v.e
if(t===x)return
w=t-C.e.aW(u,3)
if(w<x){v.b=u-(t-x<<3>>>0)
v.c=x
u=x}else{v.c=w
v.b=u&7
u=w}v.a=v.d.getUint32(u,!0)}}
A.Vq.prototype={
f9(d,e,f){this.ZU(f>=32?e:(e&C.e.cJ(1,f)-1)>>>0,f)
return},
ZU(d,e){var x=this,w=x.d&63
if(w>=32)x.c=(x.c|A.cYG(d,w-32))>>>0
else{x.b=(x.b|A.cYG(d,w))>>>0
if(w>0)x.c=(x.c|C.e.m8(d,32-w))>>>0}x.d+=e
return},
hB(){var x,w=this,v=C.e.aW(w.d,3),u=w.a,t=w.e,s=w.b
u.$flags&2&&B.C(u,11)
u.setUint32(t,s,!0)
u.setUint32(w.e+4,w.c,!0)
w.e+=v
w.d&=7
x=v<<3&63
if(x>=32){w.b=C.e.m8(w.c,x-32)
w.c=0}else if(x>0){w.b=(C.e.n3(w.b,x)|A.cYG(w.c,32-x))>>>0
w.c=C.e.n3(w.c,x)}return},
cF(){var x,w=this
w.ZU(1,1)
w.hB()
x=w.e
return x+(w.d>0?1:0)}}
A.bvw.prototype={
bhN(d,e,f,g){var x,w,v,u=this,t=null,s=u.b
s.p4=f
s.bhM(d,e,f)
x=u.r
if(x!=null)x.bcJ(d,e,f)
x=u.d
x.a1G(g)
if(g.e){w=u.a
w.bfl(g.r,g.f.b)
v=s.k4
v.cx=w.e?w.a:t
s=x.x
v.cy=s.e?s.a:t
s=x.y
v.db=s.e?s.a:t
s=x.z
v.dx=s.e?s.a:t}},
zf(d){var x=this.b,w=x.b,v=x.c
if(x.a.a>=4){A.bvQ(w,d)
A.bvQ(v,d)}else{A.Do(w,d)
A.Do(v,d)}A.Do(x.cx,d)
A.Do(x.ch,d)
w=x.p2
x.p2=w>d?w-d:0
w=x.CW
x.CW=w>d?w-d:0
w=x.p4
x.p4=w>d?w-d:0
w=x.R8
x.R8=w>d?w-d:0
x=this.r
if(x!=null)x.zf(d)},
OE(a0,a1,a2,a3,a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.at
e.at=!1
if(!d)e.d.y.e=!1
x=a2-a1
w=x>0
if(w){v=a6[0]
u=a6[1]
t=a6[2]
s=e.r
r=e.w
q=e.ax
if(s!=null&&r!=null){s.asW(a0,B.hP(a0),a1,a2,r)
e.b.p1=r}else if(q!=null)e.b.p1=q
p=e.b
o=e.c
o.r=o.e=0
p.rx=!1
n=p.p2
if(n<a3)n=p.p2=a3
if(a1>n+384){m=a1-n-384
p.p2=a1-(m<192?m:192)}l=B.hP(a0)
n=p.p4
k=n>a3
p.RG=k
j=p.a
i=j.a
if(i===5){if(j.r>=3&&p.k4.f===0&&!k&&a1===n){n=p.fx
k=a6[0]
n.$flags&2&&B.C(n)
n[0]=k
n[1]=a6[1]
n[2]=a6[2]
p.aeU(a0,l,a1,a2,a3,o,n)
o.r=o.e=0
p.eD()}p.aeU(a0,l,a1,a2,a3,o,a6)}else if(i===0)if(p.afR(a2,a3))p.aVG(a0,l,a1,a2,a3,o,a6)
else p.aVF(a0,l,a1,a2,a3,o,a6)
else if(i===1)if(p.afR(a2,a3))p.aVB(a0,l,a1,a2,a3,o,a6)
else p.aVA(a0,l,a1,a2,a3,o,a6)
else p.aVs(a0,l,a1,a2,a3,o,a6,i===4)
if(q!=null)q.auL(x)
if(e.x){h=e.e.bb8(e.f,o,e.a,e.d)
if(h>0){e.b6S(a0,a1,x,a4,a5,a6,d,h,v,u,t)
return}}g=o.e
f=e.a8B(a0,a1,x,0,o.r,0,g,d)
if(f===1){a6.$flags&2&&B.C(a6)
a6[0]=v
a6[1]=u
a6[2]=t
A.Vr(a4,a5,1,x)
a4.b4(a0[a1])
return}if(f>0){A.Vr(a4,a5,2,f)
a4.mO(e.f,0,f)
e.d.p9()
e.a.p9()
return}a6.$flags&2&&B.C(a6)
a6[0]=v
a6[1]=u
a6[2]=t}A.Vr(a4,a5,0,x)
if(w)a4.mO(a0,a1,a2)},
b6S(a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=a0.y
a1.$flags&2&&B.C(a1)
a1[0]=b0
a1[1]=b1
a1[2]=b2
x=a0.z
C.aJ.ix(x,0,a1)
for(w=a0.Q,v=a0.c,u=a0.e.a,t=a0.f,s=a0.d,r=s.x,q=s.y,s=s.z,p=a0.a,o=a3,n=0,m=0,l=0;l<=a9;++l,m=k){k=u[l]
j=v.PN(0,m)
i=v.PN(m,k)
h=k===v.r?v.e:j+i
g=i+v.bfI(m,k)
n+=g
f=l===a9
if(f)g+=a4-n
C.aJ.ix(w,0,a1)
A.ei3(a1,x,v,m,k)
e=a0.a8B(a2,o,g,m,k,j,h,a8)
d=f&&a6
if(e>1){A.Vr(a5,d,2,e)
a5.mO(t,0,e)
r.p9()
q.p9()
s.p9()
p.p9()}else{if(e===1){A.Vr(a5,d,1,g)
a5.b4(a2[o])}else{A.Vr(a5,d,0,g)
a5.mO(a2,o,o+g)}C.aJ.ix(a1,0,w)}o+=g}x=a1[0]
a7.$flags&2&&B.C(a7)
a7[0]=x
a7[1]=a1[1]
a7[2]=a1[2]},
a8B(d,e,f,g,h,i,j,k){var x=this,w=h-g,v=w===0||C.e.f1(j-i,w)>=20,u=x.f,t=x.c,s=x.a.bc2(u,0,t.a,i,j,v),r=s+x.d.bc1(u,s,t,g,h)
if(r>=f-(C.e.aW(f,x.as)+2))r=0
if(!k&&r<25&&f>1&&A.e35(d,e,e+f))return 1
return r}}
A.bvx.prototype={
a59(d,e,f,g,h,i){var x,w,v=f<g?f:g
if(v<131072||i<3)return v
x=h.a
w=D.cLm[x]
if(x===3&&h.r>1)w=3
return w===0?this.aK8(d,e,v):this.aDQ(d,e,v,w-1)},
aK8(d,e,f){var x,w,v,u,t,s,r=this,q=r.a
r.Fg(d,e,512,q,1,8)
r.d=512
x=r.b
r.Fg(d,e+f-512,512,x,1,8)
r.e=512
if(!r.a9P(0,8))return f
w=C.e.aW(f,1)
v=r.c
r.Fg(d,e+w-256,512,v,1,8)
u=r.UL(q,r.d,v,512,8)
t=r.UL(x,r.e,v,512,8)
s=u-t
if((s<0?-s:s)<87381)return w
return u>t?C.e.aW(f,2):f-C.e.aW(f,2)},
aDQ(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n=this,m=D.cxa[g],l=D.cB4[g],k=n.a
n.Fg(d,e,8191,k,m,l)
x=C.e.f1(8191,m)
n.d=x
for(w=f-8192,v=n.b,u=k.$flags|0,t=3,s=8192;s<=w;s+=8192){n.Fg(d,e+s,8191,v,m,l)
n.e=x
if(n.a9P(t,l))return s
for(r=C.e.cV(1,l),q=0;q<r;++q){p=k[q]
o=v[q]
u&2&&B.C(k)
k[q]=p+o}n.d=n.d+n.e
if(t>0)--t}return f},
Fg(d,e,f,g,h,i){var x,w,v,u,t
C.aJ.ea(g,0,C.e.cV(1,i),0)
if(i===8){for(x=g.$flags|0,w=0;w<f;w+=h){v=d[e+w]
u=g[v]
x&2&&B.C(g)
g[v]=u+1}return}t=32-i
for(x=g.$flags|0,w=0;w<f;w+=h){v=e+w
v=C.e.m8(((d[v]|d[v+1]<<8)>>>0)*2654435769>>>0,t)
u=g[v]
x&2&&B.C(g)
g[v]=u+1}},
a9P(d,e){var x=this
return x.UL(x.a,x.d,x.b,x.e,e)>=C.e.a6(x.d*x.e*(14+d),16)},
UL(d,e,f,g,h){var x,w,v,u
for(x=C.e.cV(1,h),w=0,v=0;v<x;++v){u=d[v]*g-f[v]*e
w+=u<0?-u:u}return w}}
A.ahP.prototype={
gFh(){var x=this.at
if(x===$)x=this.at=new A.CU(this.a,new Uint8Array(65536),D.ae)
return x},
gLl(){var x,w=this,v=w.ax
if(v===$){w.gJR()
x=A.cYD(w.y,w.as)
w.ax!==$&&B.aC()
v=w.ax=x}return v},
gEd(){var x,w=this,v=w.ay
if(v===$){x=C.e.cV(1,w.gLl().b)
w.ay!==$&&B.aC()
w.ay=x
v=x}return v},
gakY(){var x,w,v,u=this,t=u.ch
if(t===$){x=u.as
if(x<1)w=1
else{v=u.gEd()
x=x<v?x:v
w=x}u.ch!==$&&B.aC()
t=u.ch=w}return t},
gDi(){var x,w=this,v=w.CW
if(v===$){x=w.gakY()
x=x<131072?x:131072
w.CW!==$&&B.aC()
v=w.CW=x}return v},
gDj(){var x,w=this,v=w.cx
if(v===$){x=A.d8L(w.gDi(),w.gLl())
w.cx!==$&&B.aC()
w.cx=x
v=x}return v},
gTK(){var x,w,v,u,t,s=this,r=s.dy
if(r===$){x=s.gDj().b
w=x.ga5e()
v=s.gEd()
if(w<v)w=v
s.gJR()
u=s.gDi()
x=x.gSJ()
t=new Uint8Array(v+w+u+x)
s.dy!==$&&B.aC()
s.dy=t
r=t}return r},
gJR(){return null},
aXP(){return},
oL(){var x=this,w=x.as,v=x.k1,u=x.e,t=x.d
if(v+(u-t)>w)throw B.x(A.eD("Input is longer than contentSize "+w))
v=x.gDi()
if(w===v)return
while(x.e-x.d>=v){x.abc(v)
x.aam(!1)}},
qA(){var x=this,w=x.as,v=x.k1,u=x.e-x.d
if(v+u!==w)throw B.x(A.eD("Input is "+(v+x.gb82())+" bytes, contentSize is "+w))
if(!x.id&&v===0&&u===0){x.id=!0
v=x.gFh()
x.gJR()
A.ehY(v,!0,x.y,0,!0)}else x.al5()
v=x.e-x.d
if(v>0)x.abc(v)
x.aam(!0)
v=x.gFh()
A.ec1(v,x.dx.Dw().b)
v.uq()},
abc(d){var x,w,v,u,t,s,r,q=this
q.aXP()
x=q.fx
w=q.gTK()
if(x+d>w.length){x=q.fr
v=q.gEd()
u=x>v?q.fr-v:0
x=q.gDj()
u-=C.e.S(u,x.b.gSJ())
if(u>0){C.H.d2(w,0,q.fx-u,w,u)
q.fr-=u
q.fx-=u
v=q.fy
q.fy=v>u?v-u:0
x.zf(u)}}x=q.k1
if(x>0){t=q.k2
if(t===$){v=q.gakY()
s=q.gDi()
q.k2!==$&&B.aC()
t=q.k2=v+s}x=C.e.S(x,t)===0}else x=!1
if(x){x=q.gDj().b
x.p2=x.p4=q.fx}x=q.b
v=q.d
r=B.fg(x,v,v+d)
v=q.fx
C.H.ex(w,v,v+d,r)
q.dx.kU(w,q.fx,d)
q.fx+=d
q.k1+=d
q.dR(0,d)},
aam(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.al5()
x=l.fx-l.fr
if(x===0){if(d){w=l.gDj()
v=l.gTK()
u=l.fr
w.OE(v,u,u,l.fy,l.gFh(),!0,l.db)}return}for(w=l.db,v=l.cy;x>0;){u=l.gTK()
t=v.a59(u,l.fr,x,l.gDi(),l.gLl(),l.go)
s=l.gDj()
r=s.b
q=r.R8
if(q!==0&&l.fr+t-q>l.gEd())r.R8=0
p=r.R8!==0?l.fy:l.fr-l.gEd()
r=l.gFh()
o=r.c
q=l.fr
n=l.fy
if(p>n)n=p
m=d&&t===x
s.OE(u,q,q+t,n,r,m,w)
l.go=l.go+(t-(r.c-o))
l.fr+=t
x-=t}},
al5(){var x,w,v,u=this
if(u.id)return
u.id=!0
x=u.as
w=u.gFh()
v=u.gLl().b
u.gJR()
A.d8O(w,x,x<=C.e.cV(1,v),!0,v,0)
return}}
A.cVg.prototype={}
A.bvC.prototype={
bc6(d,e,f,g,h,i){var x=d.HU(e)
if(x!=null){this.al3(null,x,0,e,f,!1,h,i)
return}this.al3(d,null,0,e,f,!1,h,i)},
al3(b7,b8,b9,c0,c1,c2,c3,c4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=null,b3=c3==null,b4=!b3&&c3.c>=8&&!C.H.ga2(c3.b)?c3:b2,b5=b4==null,b6=b5?b2:b4.b.length
if(b6==null)b6=0
b3=b3?b2:c3.c
x=A.cYD(c4,c0+(b3==null?0:b3))
b3=x.b
w=C.e.cV(1,b3)
v=c0<=w
u=v?c0:w
t=c1.gt(c1)
s=b5?b2:b4.a
A.d8O(c1,c0,v,!1,b3,s==null?0:s)
r=u<131072?u:131072
q=A.d8L(r,x)
b3=q.b
p=b3.gSJ()
o=b3.ga5e()
if(o<w)o=w
s=b8==null
n=!s
if(!n||!b5){m=s&&w+o+r+p<c0?w+o+r+p:c0
l=new Uint8Array(b6+m)
if(!b5)C.H.ex(l,0,b6,b4.b)
if(n)C.H.d2(l,b6,b6+c0,b8,b9)
k=b6
j=l}else{k=b9
j=b8}i=k-b6
n=this.b
h=b5?b2:b4.d
C.aJ.ix(n,0,h==null?$.cRP():h)
if(!b5)q.bhN(j,i,k,b4)
if(c0===0)q.OE(j,k,k,i,c1,!0,n)
g=s?k:k+c0
f=s?0:c0
for(b5=this.c,s=j.length,h=q.r,e=0,d=0;d<c0;k=a9){if(g-k<r&&f<c0){if(g===s){a0=k>w?k-w:0
a0-=C.e.S(a0,p)
g-=a0
C.H.d2(j,0,g,j,a0)
k-=a0
i=i>a0?i-a0:0
b3.zf(a0)
if(h!=null)h.zf(a0)}a1=s-g
a2=c0-f
if(a1>a2)a1=a2
for(a3=0;a3<a1;){a4=b7.ou(j,g+a3,a1-a3)
if(a4<=0)throw B.x(A.eD("zstd: the input ended "+a1+" bytes early"))
a3+=a4}g+=a1
f+=a1}a5=b5.a59(j,k,c0-d,r,x,e)
a6=b3.R8
a7=(a6!==0&&k+a5-a6>w?b3.R8=0:a6)!==0?i:k-w
a8=c1.gt(c1)
a9=k+a5
a6=a7>i?a7:i
d+=a5
q.OE(j,k,a9,a6,c1,d===c0,n)
e+=a5-(c1.gt(c1)-a8)
if(d===a5&&d<c0){b0=c0+C.e.aW(c0,7)+64
b1=c1.gt(c1)-t
a1=b1+C.e.f1(b1*(c0-d),d)
a1+=C.e.aW(a1,3)
c1.tQ(t+(a1<b0?a1:b0))}}}}
A.bvG.prototype={}
A.bvF.prototype={}
A.ahT.prototype={
m(d){return"ZstdFseException: "+this.a}}
A.ahS.prototype={
m(d){return"ZstdFseEncoderException: "+this.a}}
A.bvE.prototype={
B1(d,e,f,g,h,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=C.e.cJ(1,f)
j.c=f
j.d=e
a0.$flags&2&&B.C(a0)
a0[0]=0
for(x=e+1,w=1;w<=x;++w){v=w-1
u=d[v]
v=a0[v]
a0[w]=v+(u===-1?1:u)}A.cYE(d,e,i,g,h)
for(x=j.a,v=x.$flags|0,t=0;t<i;++t){s=g[t]
r=a0[s]
a0[s]=r+1
v&2&&B.C(x)
x[r]=i+t}for(q=j.b,x=q.$flags|0,p=(f<<16>>>0)-i,o=(f+1<<16>>>0)-i,n=0,w=0;w<=e;++w){u=d[w]
if(u===0){m=o
l=0}else if(u===-1||u===1){l=n-1;++n
m=p}else{k=f-(C.e.ghM(u-1)-1)
m=(k<<16>>>0)-C.e.cJ(u,k)
l=n-u
n+=u}v=w*2
x&2&&B.C(q)
q[v]=m
q[v+1]=l}},
yd(d){var x=this.b,w=d*2,v=x[w],u=C.e.aW(v+32768,16)
return this.a[C.e.aW((u<<16>>>0)-v,u)+x[w+1]]},
qs(d,e,f){var x=this.b,w=f*2,v=C.e.aW(e+x[w],16)&63
d.f9(0,e,v)
return this.a[C.e.xf(e,v)+x[w+1]]}}
A.bvJ.prototype={}
A.ahW.prototype={
m(d){return"ZstdHuffmanException: "+this.a}}
A.bvI.prototype={}
A.ahV.prototype={
m(d){return"ZstdHuffmanEncoderException: "+this.a}}
A.bvH.prototype={
n8(d,e){var x,w,v,u,t,s,r,q,p=this
p.r=0
for(x=0,w=0;w<256;++w)if(d[w]!==0){++x
p.r=w}if(x<2)return!1
if(p.c)v=p.b_Z(d,x)
else{u=C.e.ghM(e-1)-1-1
v=u>=0&&u<11?u:11
t=C.e.ghM(e)-1+1
s=C.e.ghM(p.r)-1+2
r=t<s?t:s
if(r>v)v=r
if(v<5)v=5}p.ai8(d)
q=x-1
p.f=p.adB(q,v,p.alb(q))
p.a7c(q)
return!0},
b_Z(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=C.e.ghM(e)-1+1
for(x=l.b,w=e-1,v=l.d,u=k,t=4611686018427388e3,s=11;u<=11;++u){l.ai8(d)
r=l.adB(w,u,l.alb(w))
if(r<u&&u>k)break
l.f=r
l.a7c(w)
q=l.a3T(v,0)
if(q<0)continue
for(p=l.r,o=0,n=0;n<=p;++n)o+=x[n]*d[n]
m=C.e.aW(o,3)+q
if(m>t+1)break
if(m<t){s=u
t=m}}return s},
ai8(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.Q
C.aJ.ea(j,0,192,0)
for(x=0;x<=k.r;++x){w=d[x]
if(w!==0){v=w<165?w:A.M6(w)+158
u=j[v]
j.$flags&2&&B.C(j)
j[v]=u+1}}for(v=j.$flags|0,u=k.as,t=u.$flags|0,s=191;s>0;s=q){r=j[s]
q=s-1
p=j[q]
v&2&&B.C(j)
j[q]=p+r
t&2&&B.C(u)
u[s]=r}for(v=k.w,p=v.$flags|0,o=k.z,n=o.$flags|0,x=0;x<=k.r;++x){w=d[x]
if(w!==0){m=(w<165?w:A.M6(w)+158)+1
l=u[m]
t&2&&B.C(u)
u[m]=l+1
p&2&&B.C(v)
v[l]=w
n&2&&B.C(o)
o[l]=x}}for(s=165;s<191;++s){v=u[s]
t=j[s]
if(v-t>1)k.XD(t,v-1)}},
XD(d,e){var x,w,v,u,t,s=this
if(e-d<8){s.aPP(d,e)
return}for(x=e,w=d;w<x;){v=s.aWu(w,x)
u=v-1
t=v+1
if(v-w<x-v){s.XD(w,u)
w=t}else{s.XD(t,x)
x=u}}},
aPP(d,e){var x,w,v,u,t,s,r,q,p,o
for(x=d+1,w=this.w,v=w.$flags|0,u=this.z,t=u.$flags|0;x<=e;++x){s=w[x]
r=u[x]
q=x
for(;;){if(!(q>d&&w[q-1]<s))break
p=q-1
o=w[p]
v&2&&B.C(w)
w[q]=o
o=u[p]
t&2&&B.C(u)
u[q]=o
q=p}v&2&&B.C(w)
w[q]=s
t&2&&B.C(u)
u[q]=r}},
aWu(d,e){var x,w=this.w,v=w[e],u=d-1
for(x=d;x<e;++x)if(w[x]>v){++u
this.aiK(u,x)}w=u+1
this.aiK(w,e)
return w},
aiK(d,e){var x=this.w,w=x[d],v=this.z,u=v[d],t=x[e]
x.$flags&2&&B.C(x)
x[d]=t
t=v[e]
v.$flags&2&&B.C(v)
v[d]=t
x[e]=w
v[e]=u},
alb(d){var x,w,v,u,t,s,r=257+d-1,q=this.w,p=q[d],o=d-1,n=q[o]
q.$flags&2&&B.C(q)
q[257]=p+n
n=this.x
n.$flags&2&&B.C(n)
n[d]=257
n[o]=257
x=d-2
for(w=258;w<=r;++w)q[w]=1073741824
for(v=258,u=257;v<=r;){t=x>=0&&q[x]<q[u]?x:u
if(t===x)--x
else ++u
s=x>=0&&q[x]<q[u]?x:u
if(s===x)--x
else ++u
q[v]=q[t]+q[s]
n[t]=v
n[s]=v;++v}q=this.y
q.$flags&2&&B.C(q)
q[r]=0
for(w=r-1;w>=257;--w)q[w]=q[n[w]]+1
for(w=0;w<=d;++w)q[w]=q[n[w]]+1
return r},
adB(d,e,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this.y,f=g[d]
if(f<=e)return f
x=f-e
w=C.e.cJ(1,x)
for(v=g.$flags|0,u=d,t=0;s=g[u],s>e;){t+=w-C.e.cJ(1,f-s)
v&2&&B.C(g)
g[u]=e;--u}for(;;){if(!(u>=0&&g[u]===e))break;--u}t=C.e.uc(t,x)
for(x=this.at,s=x.$flags|0,r=0;r<14;++r){s&2&&B.C(x)
x[r]=4294967295}for(q=u,p=e;q>=0;--q){o=g[q]
if(o>=p)continue
s&2&&B.C(x)
x[e-o]=q
p=o}for(n=this.w;t>0;){m=C.e.ghM(t)-1+1
for(;m>1;m=k){l=x[m]
k=m-1
j=x[k]
if(l===4294967295)continue
if(j===4294967295)break
if(n[l]<=2*n[j])break}for(;;){if(!(m<14&&x[m]===4294967295))break;++m}if(m>=14)throw B.x(new A.ahV("No rank left to widen",null,null))
i=m-1
t-=C.e.cJ(1,i)
q=x[m]
h=g[q]
v&2&&B.C(g)
g[q]=h+1
if(x[i]===4294967295){s&2&&B.C(x)
x[i]=q}if(q===0){s&2&&B.C(x)
x[m]=4294967295}else{i=q-1
s&2&&B.C(x)
x[m]=i
if(g[i]!==e-m)x[m]=4294967295}}while(t<0){n=x[1]
if(n===4294967295){while(g[u]===e)--u
n=u+1
i=g[n]
v&2&&B.C(g)
g[n]=i-1
s&2&&B.C(x)
x[1]=n;++t
continue}++n
i=g[n]
v&2&&B.C(g)
g[n]=i-1
i=x[1]
s&2&&B.C(x)
x[1]=i+1;++t}return e},
a7c(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
for(x=e.f,w=e.ax,v=w.$flags|0,u=0;u<=x;++u){v&2&&B.C(w)
w[u]=0}for(t=e.y,s=0;s<=d;++s){r=t[s]
q=w[r]
v&2&&B.C(w)
w[r]=q+1}for(v=e.ay,r=v.$flags|0,p=0;x>0;--x){r&2&&B.C(v)
v[x]=p
p=p+w[x]>>>1}for(w=e.b,q=w.$flags|0,o=e.a,n=o.$flags|0,m=e.e,l=m.$flags|0,k=0;k<256;++k){q&2&&B.C(w)
w[k]=0
n&2&&B.C(o)
o[k]=0
l&2&&B.C(m)
m[k]=0}for(j=e.z,x=0;x<=d;++x){i=j[x]
h=t[x]
q&2&&B.C(w)
w[i]=h}for(t=e.r,k=0;k<=t;++k){g=w[k]
if(g!==0){f=v[g]
r&2&&B.C(v)
v[g]=f+1
n&2&&B.C(o)
o[k]=f
l&2&&B.C(m)
m[k]=(f|g<<16)>>>0}}},
bfq(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
g.f=e
x=d.length
g.r=x-1
for(w=g.b,v=w.$flags|0,u=g.a,t=u.$flags|0,s=g.e,r=s.$flags|0,q=0;q<256;++q){v&2&&B.C(w)
w[q]=0
t&2&&B.C(u)
u[q]=0
r&2&&B.C(s)
s[q]=0}p=g.ax
C.cI.ea(p,0,12,0)
for(o=e+1,n=p.$flags|0,q=0;q<x;++q){m=d[q]
if(m!==0){l=o-m
v&2&&B.C(w)
w[q]=l
k=p[l]
n&2&&B.C(p)
p[l]=k+1}}for(v=g.ay,o=v.$flags|0,j=e,i=0;j>0;--j){o&2&&B.C(v)
v[j]=i
i=i+p[j]>>>1}for(q=0;q<x;++q){l=w[q]
if(l!==0){h=v[l]
o&2&&B.C(v)
v[l]=h+1
t&2&&B.C(u)
u[q]=h
r&2&&B.C(s)
s[q]=(h|l<<16)>>>0}}},
a3T(d,e){var x,w,v,u,t,s,r=this,q=r.r,p=new Uint8Array(q)
for(x=r.f+1,w=r.b,v=0;v<q;++v){u=w[v]
p[v]=u===0?0:x-u}q=e+1
t=r.aFp(d,q,p)
if(t>1&&t<C.e.a6(r.r,2)){d.$flags&2&&B.C(d)
d[e]=t
return t+1}x=r.r
if(x>128)return-1
d.$flags&2&&B.C(d)
d[e]=128+x-1
for(v=0;v<x;v+=2){w=v+1
s=w<x?p[w]:0
d[q+(v>>>1)]=(p[v]<<4|s)>>>0}return C.e.aW(x+1,1)+1},
aFp(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=f.length
if(g<=2)return 0
x=new Uint32Array(13)
for(w=0,v=0;v<g;++v){u=f[v]
x[u]=x[u]+1
if(u>w)w=u}for(t=0,u=0;u<=w;++u){s=x[u]
if(s>t)t=s}if(t===g||t===1)return 0
r=A.cYC(6,g,w)
q=w+1
p=new Int16Array(q)
if(!A.cYB(p,x,g,w,r,!1))return 0
o=A.cQp(d,e,p,w,r)
n=A.Jt(r,q)
m=C.e.cJ(1,r)
m=new Uint8Array(m)
q=new Uint16Array(q)
n.B1(p,w,r,m,q,new Uint32Array(w+2))
l=new A.Vq(B.hP(d),e+o)
k=g-1
j=k-1
if((g&1)!==0){i=n.yd(f[k])
h=n.yd(f[j])
k=j-1
i=n.qs(l,i,f[k])
l.hB()}else{h=n.yd(f[k])
i=n.yd(f[j])
k=j}if((g-2&2)!==0){--k
h=n.qs(l,h,f[k]);--k
i=n.qs(l,i,f[k])
l.hB()}while(k>0){--k
h=n.qs(l,h,f[k]);--k
i=n.qs(l,i,f[k]);--k
h=n.qs(l,h,f[k]);--k
i=n.qs(l,i,f[k])
l.hB()}l.f9(0,h,r)
l.hB()
l.f9(0,i,r)
l.hB()
return l.cF()-e},
ao8(d,e,f,g,h){var x,w,v,u,t,s,r,q=h-g
if(q<256||this.ch)return this.aan(d,e,f,g,h)
x=C.e.aW(q+3,2)
w=e+6
for(v=d.$flags|0,u=0;u<4;++u){t=g+u*x
s=this.aan(d,w,f,t,u===3?h:t+x)
if(s>0)r=u<3&&s>65535
else r=!0
if(r)return-1
if(u<3){r=e+u*2
v&2&&B.C(d)
d[r]=s&255
d[r+1]=C.e.aW(s,8)&255}w+=s}return w-e},
aan(d,e,f,g,h){var x,w,v,u,t=new A.Vq(B.hP(d),e)
for(x=this.e,w=h;w>g;){v=0
for(;;){if(!(v<4&&w>g))break;--w
u=x[f[w]]
t.ZU(u&65535,u>>>16);++v}t.hB()}return t.cF()-e}}
A.bvL.prototype={
auL(d){var x,w,v=this,u=v.f+d,t=v.a,s=v.b
for(;;){if(!(u!==0&&v.e<v.d))break
x=v.e
w=t[x]+s[x]
if(u>=w){u-=w
v.e=x+1}else{v.f=u
return}}v.f=0}}
A.bvS.prototype={
ar9(d,e,f,g,h,i){var x,w,v=this,u=v.a
if(u!=null){x=u.d
x=x===0||v.b>=x}else x=!0
if(x)return f
x=v.e
if(g>=x){if(g>x)v.Nc(u,g-x)
v.alc(u,g,h)}if(g<v.d||g>=v.e)return f
w=v.e-g
if(w<i)return f
if(f!==0)x=w>d[f-1]&&f<4096
else x=!0
if(x){d.$flags&2&&B.C(d)
d[f]=w
x=v.f
e.$flags&2&&B.C(e)
e[f]=x+3;++f}return f},
alc(d,e,f){var x,w,v,u,t,s,r=this,q=r.b
if(q>=d.d){r.e=r.d=4294967295
return}x=d.a[q]
w=d.b[q]
v=e+f
u=r.c
t=u<x?x-u:0
s=t===0?w-(u-x):w
if(t>=f){r.e=r.d=4294967295
r.Nc(d,f)
return}u=e+t
r.d=u
u+=s
r.e=u
r.f=d.c[q]
if(u>v){r.e=v
r.Nc(d,v-e)}else r.Nc(d,t+s)},
Nc(d,e){var x,w,v,u=this,t=u.c+e,s=d.a,r=d.b
for(;;){x=t!==0
if(!(x&&u.b<d.d))break
w=u.b
v=s[w]+r[w]
if(t>=v){t-=v
u.b=w+1}else{u.c=t
break}}if(!x||u.b===d.d)u.c=0}}
A.bvK.prototype={
zf(d){var x,w,v,u,t
for(x=this.e,w=x.length,v=0;v<w;++v){u=x[v]
t=u<=d?0:u-d
x.$flags&2&&B.C(x)
x[v]=t}x=this.CW
this.CW=x>d+1?x-d:1},
bcJ(d,e,f){var x,w,v,u,t,s,r,q,p,o,n=this,m=C.e.cJ(1,n.c)-1
n.ay=4294967295
x=n.ch=0
for(w=n.y,v=n.a,u=n.x,t=e+v,s=e;s<f;){r=n.aaE(d,s,f-s)
for(q=x;q<n.as;++q){p=s+w[q]
if(p<t)continue
o=p-v
u.eD()
u.kU(d,o,v)
n.Nb((u.Dw().b&m)>>>0,u.Dw().a,o)}s+=r}},
asW(d,e,f,g,h){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
h.f=h.e=h.d=0
x=h.a
w=x.length
v=j.a
u=j.d
t=x.$flags|0
s=f
r=0
q=0
for(;;){if(!(s<g&&q<w))break
p=g-s<1048576?g:s+1048576
o=p+1-C.e.cV(1,u)
if(o>j.CW)j.CW=o
n=p-s
m=n<v?n:j.aKc(d,e,s,p,h)
l=h.d
if(q<l){k=x[q]
t&2&&B.C(x)
x[q]=k+r
r=m}else r+=n
q=l
s=p}},
aKc(c4,c5,c6,c7,c8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=this,b5=c8.a,b6=b5.length,b7=c7-8,b8=b4.CW-1,b9=b4.b,c0=C.e.cJ(1,b9),c1=C.e.cJ(1,b4.c)-1,c2=b4.a,c3=c6+c2
b4.ay=4294967295
b4.ch=0
for(x=b5.$flags|0,w=c8.b,v=w.$flags|0,u=c8.c,t=u.$flags|0,s=b4.f,r=b4.e,q=b4.y,p=b4.z,o=b4.Q,n=b4.x,m=q.$flags|0,l=p.$flags|0,k=o.$flags|0,j=c6;c3<b7;){i=b4.aaE(c4,c3,b7-c3)
h=b4.as
for(g=0;g<h;++g){f=c3+q[g]-c2
n.eD()
n.kU(c4,f,c2)
m&2&&B.C(q)
q[g]=f
e=n.Dw().b
l&2&&B.C(p)
p[g]=(e&c1)>>>0
e=n.Dw().a
k&2&&B.C(o)
o[g]=e}for(e=c3+i,g=0;g<h;++g){f=q[g]
d=p[g]
a0=o[g]
if(f<j){b4.Nb(d,a0,f)
continue}a1=C.e.cJ(d,b9)
for(a2=0,a3=0,a4=0,a5=-1,a6=0;a6<c0;++a6){a7=a1+a6
a8=r[a7]
if(s[a7]!==a0||a8<=b4.CW)continue
a9=a8-1
b0=A.e38(c4,c5,f,a9,c7)
if(b0<c2)continue
b1=A.e39(c4,f,j,a9,b8)
b2=b0+b1
if(b2>a2){a5=a9
a4=b1
a3=b0
a2=b2}}if(a5<0){b4.Nb(d,a0,f)
continue}b3=c8.d
if(b3===b6){b5=c7-j
return b5<0?0:b5}x&2&&B.C(b5)
b5[b3]=f-a4-j
v&2&&B.C(w)
w[b3]=a3+a4
t&2&&B.C(u)
u[b3]=f-a5
c8.d=b3+1
b4.Nb(d,a0,f)
j=f+a3
if(j>e){c3=j-i
break}}c3+=i}b5=c7-j
return b5<0?0:b5},
aJ6(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.ch,j=l.ay
for(x=l.ax,w=l.at,v=l.y,u=v.$flags|0,t=0,s=0;s<f;j=o){r=d[e+s]
q=r*2
p=(j&2147483647)*2+D.NY[q+1]
o=p>>>0
q=D.NY[q]
n=p>=4294967296?1:0
k=(((k&2147483647)*2|j>>>31)>>>0)+q+n>>>0;++s
if((k&x)>>>0===0&&(o&w)>>>0===0){m=t+1
u&2&&B.C(v)
v[t]=s
if(m===64){t=m
j=o
break}t=m}}l.ch=k
l.ay=j
l.as=t
return s},
aaE(d,e,f){return this.aJ6(d,e,f)},
Nb(d,e,f){var x=this,w=x.b,v=x.r,u=C.e.cJ(d,w)+v[d],t=x.e
t.$flags&2&&B.C(t)
t[u]=f+1
t=x.f
t.$flags&2&&B.C(t)
t[u]=e
t=v[d]
w=C.e.cJ(1,w)
v.$flags&2&&B.C(v)
v[d]=(t+1&w-1)>>>0}}
A.bvM.prototype={}
A.bvO.prototype={
bfl(d,e){var x,w,v
this.a.bfq(d,e)
this.e=!0
x=d.length
w=x===256
v=0
for(;;){if(!(w&&v<x))break
w=d[v]!==0;++v}this.y=w},
p9(){var x,w=this
if(w.r){x=w.a
w.a=w.b
w.b=x}w.e=w.f
w.y=w.z},
bc2(d,e,f,g,h,i){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.r=!1
l.f=l.e
x=l.y
l.z=x
w=h-g
if(!l.x){v=w<(x?6:l.w)
x=v}else x=!0
if(x)return A.w9(d,e,f,g,w,0)
if(i&&w>=40960)if(l.afM(f,g)+l.afM(f,h-4096)<=68)return A.w9(d,e,f,g,w,0)
x=w>=1024
v=x?1:0
u=w>=16384
t=u?1:0
if(l.as&&w<=1024&&l.y)return l.ZM(d,e,f,g,h,3+v+t,w)
s=l.ald(f,g,h)
if(s===w)return A.w9(d,e,f,g,w,1)
if(s<=C.e.aW(w,7)+4)return A.w9(d,e,f,g,w,0)
x=x?1:0
v=u?1:0
r=3+x+v
q=l.e?l.J3(l.a):-1
if(l.as&&w<=1024&&q>=0)return l.ZM(d,e,f,g,h,r,w)
if(!l.b.n8(l.c,w))return A.w9(d,e,f,g,w,0)
x=e+r
p=l.b.a3T(d,x)
if(p<0)return A.w9(d,e,f,g,w,0)
o=p+12>=w
if(q>=0)v=o||C.e.aW(q,3)<=p+C.e.aW(l.J3(l.b),3)
else v=!1
if(v)return l.ZM(d,e,f,g,h,r,w)
if(o)return A.w9(d,e,f,g,w,0)
v=l.b
v.ch=l.y&&r===3
n=v.ao8(d,x+p,f,g,h)
if(n<0)return A.w9(d,e,f,g,w,0)
m=p+n
if(m>=w-(C.e.aW(w,l.Q)+2))return A.w9(d,e,f,g,w,0)
l.f=l.r=!0
l.z=!1
A.d8S(d,e,w,m,r,2,l.b.ch)
return r+m},
a0w(d,e,f,g){var x,w,v,u,t,s,r=this,q=g-f
if(q<=(r.y?6:63))return q
x=r.ald(e,f,g)
if(x===q)return 1
if(x<=C.e.aW(q,7)+4)return q
w=r.e?r.J3(r.a):-1
if(!r.b.n8(r.c,q))return q
v=r.b.a3T(d,0)
if(v<0)return q
u=C.e.aW(r.J3(r.b),3)
if(w>=0){t=C.e.aW(w,3)
if(t<q)s=t<=v+u||v+12>=q
else s=!1
if(s)return A.d8R(t,q)}s=u+v
if(s>=q)return q
return A.d8R(s,q)},
ZM(d,e,f,g,h,i,j){var x,w=this,v=w.a
v.ch=w.y&&i===3
x=v.ao8(d,e+i,f,g,h)
if(x<0||x>=j-(C.e.aW(j,w.Q)+2))return A.w9(d,e,f,g,j,0)
A.d8S(d,e,j,x,i,3,w.a.ch)
return i+x},
afM(d,e){var x,w,v,u,t,s=this.c
C.aJ.ea(s,0,256,0)
for(x=s.$flags|0,w=0,v=0;v<4096;++v){u=d[e+v]
t=s[u]+1
x&2&&B.C(s)
s[u]=t
if(t>w)w=t}return w},
ald(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=this.d
C.aJ.ea(l,0,1024,0)
x=B.hP(d)
w=f-8
for(v=l.$flags|0,u=e;u<=w;){t=x.getUint32(u,!0)
s=x.getUint32(u+4,!0)
r=t&255
q=l[r]
v&2&&B.C(l)
l[r]=q+1
q=256+(t>>>8&255)
l[q]=l[q]+1
q=512+(t>>>16&255)
l[q]=l[q]+1
q=768+(t>>>24)
l[q]=l[q]+1
q=s&255
l[q]=l[q]+1
q=256+(s>>>8&255)
l[q]=l[q]+1
q=512+(s>>>16&255)
l[q]=l[q]+1
q=768+(s>>>24)
l[q]=l[q]+1
u+=8
continue}for(;u<f;u=p){p=u+1
r=d[u]
q=l[r]
v&2&&B.C(l)
l[r]=q+1}for(v=this.c,r=v.$flags|0,o=0,n=0;n<256;++n){m=l[n]+l[256+n]+l[512+n]+l[768+n]
r&2&&B.C(v)
v[n]=m
if(m>o)o=m}return o},
J3(d){var x,w,v,u,t,s
for(x=d.b,w=this.c,v=0,u=0;u<256;++u){t=w[u]
if(t===0)continue
s=x[u]
if(s===0)return-1
v+=t*s}return v}}
A.bvP.prototype={
l5(d,e,f){if(this.R8!==0)return e
return d-e>f?d-f:e},
afR(d,e){return this.p4>this.l5(d,e,C.e.cV(1,this.a.b))},
eD(){var x=this,w=x.b
C.aJ.ea(w,0,w.length,0)
w=x.c
C.aJ.ea(w,0,w.length,0)
w=x.cx
C.aJ.ea(w,0,w.length,0)
w=x.db
C.H.ea(w,0,w.length,0)
x.CW=x.p2=0
w=x.ch
C.aJ.ea(w,0,w.length,0)
x.R8=0},
gSJ(){var x=this.a
if(x.a>=4)return this.as+1
return A.bvR(x)?C.e.cJ(1,x.d):1},
ga5e(){var x=this
return x.b.length+x.c.length+x.cx.length+x.ch.length},
zf(d){var x=this,w=x.b,v=x.c
if(x.a.a>=4){A.bvQ(w,d)
A.bvQ(v,d)}else{A.Do(w,d)
A.Do(v,d)}A.Do(x.cx,d)
A.Do(x.ch,d)
w=x.p2
x.p2=w>d?w-d:0
w=x.CW
x.CW=w>d?w-d:0
w=x.p4
x.p4=w>d?w-d:0
w=x.R8
x.R8=w>d?w-d:0},
bhM(d,e,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.a,i=j.c,h=i+3,g=j.d,f=g+1
if(f>h)h=f
x=h<31&&a0-e>C.e.cJ(1,h)?a0-C.e.cJ(1,h):e
k.R8=a0
w=a0-8
if(w<=x){k.CW=k.p2=a0
return}v=B.hP(d)
j=j.a
if(j===0)for(j=w+2,i=k.b,g=k.f,u=k.e,t=i.$flags|0,s=x;r=s+3,r<j;s=r){q=A.et(v,s,g,u)
t&2&&B.C(i)
i[q]=s+1}else if(j===1){p=64-i
o=64-g
for(j=k.b,i=j.$flags|0,g=k.c,u=k.f,t=g.$flags|0,s=x;r=s+3,r-1<=w;s=r){q=A.et(v,s,8,p)
n=s+1
i&2&&B.C(j)
j[q]=n
q=A.et(v,s,u,o)
t&2&&B.C(g)
g[q]=n
continue}}else{j=k.at
if(j===0)k.ZQ(v,x,w)
else if(j===1){m=C.e.cJ(1,g)-1
for(j=k.f,i=k.e,g=k.c,u=k.b,t=g.$flags|0,q=u.$flags|0,s=x;s<w;){l=A.et(v,s,j,i)
n=u[l]
t&2&&B.C(g)
g[(s&m)>>>0]=n;++s
q&2&&B.C(u)
u[l]=s}}else for(s=x;s<w;)s+=k.ad3(d,v,s,w,x,a0)}k.CW=k.p2=a0},
aVF(b8,b9,c0,c1,c2,c3,c4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=this,b4=c1-8,b5=b3.a,b6=C.e.cV(1,b5.b),b7=b3.l5(c1,c2,b6)
b5=b5.f
x=b5+(b5===0?1:0)+1
b5=b3.p4
w=c0===(b7>b5?b7:b5)&&b7>=b5?c0+1:c0
v=c4[0]
u=c4[1]
t=b3.l5(w,c2,b6)
s=w-(t>b5?t:b5)
r=b3.b
q=b3.f
p=b3.e
if(u>s){o=u
u=0}else o=0
if(v>s){n=v
v=0}else n=0
for(b5=r.$flags|0,m=c0;;){l=w+128
k=w+1
j=w+x
i=j+1
if(i>=b4)break
h=A.et(b9,w,q,p)
g=A.et(b9,k,q,p)
f=r[h]
t=v>0
e=x
do{b5&2&&B.C(r)
r[h]=w+1
a1=j-v
a2=0
a3=0
if(b9.getUint32(j,!0)===b9.getUint32(a1,!0)&&t){a2=a1>c2&&b8[j-1]===b8[a1-1]?1:0
a4=j-a2
a5=a1-a2
a2+=4
r[g]=k+1
d=w
w=a4
a0=a5
a3=1
break}a0=f-1
if(a0>=b7&&b9.getUint32(w,!0)===b9.getUint32(a0,!0)){r[g]=k+1
d=w
break}f=r[g]
a6=A.et(b9,j,q,p)
r[g]=k+1
a0=f-1
if(a0>=b7&&b9.getUint32(k,!0)===b9.getUint32(a0,!0)){if(e<=4)r[a6]=j+1
d=k
w=d
break}f=r[a6]
g=A.et(b9,i,q,p)
a7=j+e
a8=i+e
if(a7>=l){++e
l+=128}if(a8<b4){h=a6
k=i
i=a8
w=j
j=a7
continue}else{d=k
w=j
a0=-1
break}}while(!0)
if(a0<0)break
a9=d+2
if(a3===0){b0=w-a0
a3=b0+3
a2=4
for(;;){if(!(w>m&&a0>b7&&b8[w-1]===b8[a0-1]))break;--w;--a0;++a2}u=v
v=b0}a2+=b3.jK(b8,b9,w+a2,a0+a2,c1)
c3.ml(0,b8,m,w-m,a3,a2-3)
w+=a2
if(w<=b4){r[A.et(b9,a9,q,p)]=a9+1
r[A.et(b9,w-2,q,p)]=w-1
m=w
for(;;){if(!(u>0&&w<=b4&&b9.getUint32(w,!0)===b9.getUint32(w-u,!0)))break
b1=4+b3.jK(b8,b9,w+4,w-u+4,c1)
r[A.et(b9,w,q,p)]=w+1
w+=b1
c3.ml(0,b8,m,0,1,b1-3)
m=w
b2=u
u=v
v=b2}}else m=w}c3.Bz(b8,m,c1)
b5=v!==0
t=b5?v:n
c4.$flags&2&&B.C(c4)
c4[0]=t
if(u!==0)b5=u
else b5=n!==0&&b5?n:o
c4[1]=b5
c4[2]=c4[2]},
aVG(c2,c3,c4,c5,c6,c7,c8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7=this,b8=c5-8,b9=b7.a,c0=b7.l5(c5,c6,C.e.cV(1,b9.b)),c1=b7.p4
if(c0>c1)c1=c0
b9=b9.f
x=b9+(b9===0?1:0)+1
w=b7.b
v=b7.f
u=b7.e
t=c8[0]
s=c8[1]
r=c4-c0
if(s>=r){q=s
s=0}else q=0
if(t>=r){p=t
t=0}else p=0
for(b9=w.$flags|0,o=c1-4,n=c4,m=n;;){l=n+128
k=n+1
j=n+x
i=j+1
if(i>=b8)break
h=A.et(c3,n,v,u)
g=A.et(c3,k,v,u)
f=w[h]-1
e=t>0
d=x
do{a2=j-t
b9&2&&B.C(w)
w[h]=n+1
if(e)a3=(a2<=o||a2>c1)&&c3.getUint32(j,!0)===c3.getUint32(a2,!0)
else a3=!1
a4=0
a5=0
if(a3){a4=c2[j-1]===c2[a2-1]?1:0
a6=j-a4
a7=a2-a4
a4+=4
a0=n
n=a6
a1=a7
a5=1
break}if(f>=c0&&c3.getUint32(n,!0)===c3.getUint32(f,!0)){a0=n
a1=f
break}f=w[g]-1
a8=A.et(c3,j,v,u)
w[g]=k+1
if(f>=c0&&c3.getUint32(k,!0)===c3.getUint32(f,!0)){a0=k
k=j
a1=f
g=a8
n=a0
break}f=w[a8]-1
g=A.et(c3,i,v,u)
a9=j+d
b0=i+d
if(a9>=l){++d
l+=128}if(b0<b8){h=a8
k=i
i=b0
n=j
j=a9
continue}else{a0=k
k=i
n=j
a1=-1
break}}while(!0)
if(a1<0)break
b1=a0+2
if(a5===0){b2=a0-a1
a5=b2+3
b3=a1<c1?c0:c1
a4=4
for(;;){if(!(n>m&&a1>b3&&c2[n-1]===c2[a1-1]))break;--n;--a1;++a4}s=t
t=b2}a4+=b7.jK(c2,c3,n+a4,a1+a4,c5)
c7.ml(0,c2,m,n-m,a5,a4-3)
n+=a4
if(k<n)w[g]=k+1
if(n<=b8){w[A.et(c3,b1,v,u)]=b1+1
w[A.et(c3,n-2,v,u)]=n-1
for(m=n;n<=b8;m=n,b4=s,s=t,t=b4){b5=n-s
if(s!==0){e=b7.p4
e=b5<e&&b5>e-4||c3.getUint32(b5,!0)!==c3.getUint32(n,!0)}else e=!0
if(e)break
b6=4+b7.jK(c2,c3,n+4,b5+4,c5)
w[A.et(c3,n,v,u)]=n+1
n+=b6
c7.ml(0,c2,m,0,1,b6-3)}}else m=n}c7.Bz(c2,m,c5)
if(p!==0&&t!==0)q=p
b9=t!==0?t:p
c8.$flags&2&&B.C(c8)
c8[0]=b9
c8[1]=s!==0?s:q},
aVB(b2,b3,b4,b5,b6,b7,b8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=this,a8=b5-8,a9=a7.a,b0=a7.l5(b5,b6,C.e.cV(1,a9.b)),b1=a7.p4
if(b0>b1)b1=b0
x=64-a9.c
w=64-a9.d
v=b8[0]
u=b8[1]
for(a9=a7.b,t=a9.$flags|0,s=a7.f,r=a7.c,q=r.$flags|0,p=b4,o=p;p<a8;){n=A.et(b3,p,s,w)
m=A.et(b3,p,8,x)
l=r[n]-1
k=a9[m]-1
j=p+1
q&2&&B.C(r)
r[n]=j
t&2&&B.C(a9)
a9[m]=j
i=j-v
h=a7.p4
if(!(i<h&&i>h-4)&&v<=j-b0&&b3.getUint32(i,!0)===b3.getUint32(j,!0)){g=4+a7.jK(b2,b3,p+5,i+4,b5)
b7.ml(0,b2,o,j-o,1,g-3)}else{if(k>b0&&b3.getUint32(k,!0)===b3.getUint32(p,!0)&&b3.getUint32(k+4,!0)===b3.getUint32(p+4,!0)){g=8+a7.jK(b2,b3,p+8,k+8,b5)
f=k<b1?b0:b1
e=k
j=p
for(;;){if(!(j>o&&e>f&&b2[j-1]===b2[e-1]))break;--j;--e;++g}d=j-e
b7.ml(0,b2,o,j-o,d+3,g-3)}else if(l>b0&&b3.getUint32(l,!0)===b3.getUint32(p,!0)){a0=A.et(b3,j,8,x)
a1=a9[a0]-1
a9[a0]=p+2
if(a1>b0&&b3.getUint32(a1,!0)===b3.getUint32(j,!0)&&b3.getUint32(a1+4,!0)===b3.getUint32(j+4,!0)){g=8+a7.jK(b2,b3,p+9,a1+8,b5)
e=a1}else{g=4+a7.jK(b2,b3,p+4,l+4,b5)
e=l
j=p}f=e<b1?b0:b1
for(;;){if(!(j>o&&e>f&&b2[j-1]===b2[e-1]))break;--j;--e;++g}d=j-e
b7.ml(0,b2,o,j-o,d+3,g-3)}else{p+=C.e.aW(p-o,8)+1
continue}u=v
v=d}j+=g
if(j<=a8){a2=p+2
h=a2+1
a9[A.et(b3,a2,8,x)]=h
a3=j-1
a9[A.et(b3,j-2,8,x)]=a3
r[A.et(b3,a2,s,w)]=h
r[A.et(b3,a3,s,w)]=j
for(p=j,o=p;p<=a8;o=p,a4=u,u=v,v=a4){a5=p-u
h=a7.p4
if(a5<h&&a5>h-4||u>p-b0||b3.getUint32(a5,!0)!==b3.getUint32(p,!0))break
a6=4+a7.jK(b2,b3,p+4,a5+4,b5)
b7.ml(0,b2,o,0,1,a6-3)
h=p+1
r[A.et(b3,p,s,w)]=h
a9[A.et(b3,p,8,x)]=h
p+=a6}}else{p=j
o=p}}b8.$flags&2&&B.C(b8)
b8[0]=v
b8[1]=u
b7.Bz(b2,o,b5)},
aVA(b9,c0,c1,c2,c3,c4,c5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=this,b3=c2-8,b4=b2.a,b5=C.e.cV(1,b4.b),b6=b2.l5(c2,c3,b5),b7=64-b4.c,b8=64-b4.d
b4=b2.p4
x=c1===(b6>b4?b6:b4)&&b6>=b4?c1+1:c1
w=c5[0]
v=c5[1]
u=b2.l5(x,c3,b5)
t=x-(u>b4?u:b4)
if(v>t){s=v
v=0}else s=0
if(w>t){r=w
w=0}else r=0
for(b4=b2.b,u=b2.f,q=b2.c,p=b4.$flags|0,o=q.$flags|0,n=c1;;){m=x+256
l=x+1
if(l>b3)break
k=A.et(c0,x,8,b7)
j=b4[k]
i=w>0
h=1
g=0
do{d=A.et(c0,x,u,b8)
a0=q[d]
f=x+1
p&2&&B.C(b4)
b4[k]=f
o&2&&B.C(q)
q[d]=f
a1=-1
a2=!1
if(i&&c0.getUint32(f-w,!0)===c0.getUint32(f,!0)){e=4+b2.uz(b9,c0,f+4,f-w+4,c2)
c4.ml(0,b9,n,f-n,1,e-3)
a2=!0
break}g=A.et(c0,l,8,b7)
if(j!==0){a3=j-1
a3=a3>=b6&&c0.getUint32(a3,!0)===c0.getUint32(x,!0)&&c0.getUint32(a3+4,!0)===c0.getUint32(x+4,!0)}else a3=!1
if(a3){a1=j-1
e=8+b2.uz(b9,c0,x+8,a1+8,c2)
f=x
for(;;){if(!(f>n&&a1>b6&&b9[f-1]===b9[a1-1]))break;--f;--a1;++e}break}a4=b4[g]
if(a0!==0){a3=a0-1
a3=a3>=b6&&c0.getUint32(a3,!0)===c0.getUint32(x,!0)}else a3=!1
if(a3){a1=a0-1
e=4+b2.uz(b9,c0,x+4,a1+4,c2)
a5=a4-1
if(a5>b6&&c0.getUint32(a5,!0)===c0.getUint32(l,!0)&&c0.getUint32(a5+4,!0)===c0.getUint32(l+4,!0)){a6=8+b2.uz(b9,c0,l+8,a5+8,c2)
if(a6>e){e=a6
a1=a5
f=l}else f=x}else f=x
for(;;){if(!(f>n&&a1>b6&&b9[f-1]===b9[a1-1]))break;--f;--a1;++e}break}if(l>=m){++h
m+=256}a7=l+h
if(a7<=b3){j=a4
k=g
x=l
l=a7
continue}else{f=l
l=a7
e=0
break}}while(!0)
if(!a2){if(a1<0)break
a8=f-a1
if(h<4)b4[g]=l+1
c4.ml(0,b9,n,f-n,a8+3,e-3)
v=w
w=a8}f+=e
if(f<=b3){a9=x+2
i=a9+1
b4[A.et(c0,a9,8,b7)]=i
a3=f-1
b4[A.et(c0,f-2,8,b7)]=a3
q[A.et(c0,a9,u,b8)]=i
q[A.et(c0,a3,u,b8)]=f
x=f
n=x
for(;;){if(!(x<=b3&&v>0&&c0.getUint32(x,!0)===c0.getUint32(x-v,!0)))break
b0=4+b2.uz(b9,c0,x+4,x-v+4,c2)
i=x+1
q[A.et(c0,x,u,b8)]=i
b4[A.et(c0,x,8,b7)]=i
c4.ml(0,b9,n,0,1,b0-3)
x+=b0
n=x
b1=v
v=w
w=b1}}else{x=f
n=x}}c4.Bz(b9,n,c2)
b4=w!==0
u=b4?w:r
c5.$flags&2&&B.C(c5)
c5[0]=u
if(v!==0)b4=v
else b4=r!==0&&b4?r:s
c5[1]=b4},
aVs(b1,b2,b3,b4,b5,b6,b7,b8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8=this,a9=a8.at===0?8:0,b0=b4-4-4-a9
a9=a8.a
x=a9.r
w=a8.p4
v=b3===(b5>w?b5:w)?b3+1:b3
if(a8.p2<b5)a8.p2=b5
u=b7[0]
t=b7[1]
s=C.e.cV(1,a9.b)
r=v<s?v:s
q=0
p=0
if(!a8.RG){if(t>r){p=t
t=0}if(u>r){q=u
u=0}}for(a9=b7.$flags|0,w=x>0,o=x===2,n=b3;v<b0;){m=v+1
l=m-u
k=u>0
j=!1
if(k)if(l>=(a8.RG?a8.l5(m,b5,s):b5)){i=a8.p4
i=!(l<i&&l>i-4)&&b2.getUint32(l,!0)===b2.getUint32(m,!0)
j=i}h=j?4+a8.jK(b1,b2,m+4,l+4,b4):0
g=1
if(!j||w){f=a8.Yk(b1,b2,v,b5,b4)
if(f>h){e=a8.p3+3
m=v
h=f}else e=g
if(h<4){d=C.e.aW(v-n,8)
a8.rx=(a8.RG?d:d+1)>8
v+=d+1
continue}for(;;){if(!(w&&v<b0)){g=e
break}A:{++v
a0=v-u
i=!1
if(k)if(a0>=(a8.RG?a8.l5(v,b5,s):b5)){i=a8.p4
i=!(a0<i&&a0>i-4)&&b2.getUint32(a0,!0)===b2.getUint32(v,!0)}if(i){a1=4+a8.jK(b1,b2,v+4,a0+4,b4)
if(a1*3>h*3-(C.e.ghM(e)-1)+1){m=v
e=g
h=a1}}a2=a8.Yk(b1,b2,v,b5,b4)
if(a2>=4&&a2*4-(C.e.ghM(a8.p3+3)-1)>h*4-(C.e.ghM(e)-1)+4){e=a8.p3+3
m=v
h=a2
break A}if(o&&v<b0){++v
a3=v-u
i=!1
if(k)if(a3>=(a8.RG?a8.l5(v,b5,s):b5)){i=a8.p4
i=!(a3<i&&a3>i-4)&&b2.getUint32(a3,!0)===b2.getUint32(v,!0)}if(i){a1=4+a8.jK(b1,b2,v+4,a3+4,b4)
if(a1*4>h*4-(C.e.ghM(e)-1)+1){m=v
e=g
h=a1}}a4=a8.Yk(b1,b2,v,b5,b4)
if(a4>=4&&a4*4-(C.e.ghM(a8.p3+3)-1)>h*4-(C.e.ghM(e)-1)+7){e=a8.p3+3
m=v
h=a4
break A}g=e}else g=e
break}}if(g>3){a5=g-3
a6=m-a5
k=a8.p4
if(a6<k)k=b5
else if(b5>k)k=b5
a7=A.e3c(b1,m,a6,n,k)
m-=a7
h+=a7
t=u
u=a5}}a8.rx=!1
b6.ml(0,b1,n,m-n,g,h-3)
a9&2&&B.C(b7)
b7[0]=u
b7[1]=t
v=a8.aPg(b1,b2,m+h,b0,b5,b4,b6,b7)
u=b7[0]
t=b7[1]
n=v}b6.Bz(b1,n,b4)
w=u!==0
o=w?u:q
a9&2&&B.C(b7)
b7[0]=o
if(t!==0)a9=t
else a9=q!==0&&w?q:p
b7[1]=a9},
aPg(d,e,f,g,h,i,j,k){var x,w,v,u,t,s,r=this
for(x=k.$flags|0,w=r.a.b;f<=g;){v=k[1]
u=f-v
t=!0
if(v!==0)if(u>=(r.RG?r.l5(f,h,C.e.cV(1,w)):h)){t=r.p4
t=u<t&&u>t-4||e.getUint32(u,!0)!==e.getUint32(f,!0)}if(t)break
s=4+r.jK(d,e,f+4,u+4,i)
t=k[0]
x&2&&B.C(k)
k[1]=t
k[0]=v
j.ml(0,d,f,0,1,s-3)
f+=s}return f},
Yk(d,e,f,g,h){var x=this,w=x.at
if(w===2)return x.aCR(d,e,f,g,h)
return w===1?x.aCQ(d,e,f,g,h):x.aCP(d,e,f,g,h)},
aCQ(d,e,f,g,h){var x,w,v,u,t=this,s=t.a,r=t.l5(f,g,C.e.cV(1,s.b)),q=C.e.cJ(1,s.d),p=q-1,o=f>q?f-q:0,n=C.e.cV(1,s.e),m=t.aPM(e,f)-1
s=t.c
x=f+4
w=3
v=0
for(;;){if(!(m>=r&&n>0))break;--n
if(m<t.p4)u=e.getUint32(m,!0)===e.getUint32(f,!0)?4+t.uz(d,e,x,m+4,h):0
else u=e.getUint32(m+w-3,!0)===e.getUint32(f+w-3,!0)?t.uz(d,e,f,m,h):0
if(u>w){v=f-m
if(f+u>=h){w=u
break}w=u}if(m<=o)break
m=s[(m&p)>>>0]-1}t.p3=v
return w},
aPM(d,e){var x,w,v,u,t,s,r,q,p=this,o=C.e.cJ(1,p.a.d)-1,n=p.p2
for(x=p.f,w=p.e,v=p.c,u=p.b,t=v.$flags|0,s=u.$flags|0;n<e;){r=A.et(d,n,x,w)
q=u[r]
t&2&&B.C(v)
v[(n&o)>>>0]=q;++n
s&2&&B.C(u)
u[r]=n
if(p.rx)break}p.p2=e
return u[A.et(d,e,x,w)]},
aCS(d,a0,a1,a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=f.l5(a1,a2,C.e.cV(1,f.a.b))
f.aPL(a0,a1)
x=A.et(a0,a1,f.f,f.Q)
w=x>>>8
v=x&255
u=f.db
t=C.e.cV(w,f.r)
s=u[(t^f.dx)>>>0]
r=f.d
q=a0.getUint32(a1,!0)
p=f.cx
o=f.x
n=f.w
m=3
l=0
k=0
for(;;){if(!(k<n&&r>0))break
A:{j=(s+k&o)>>>0
if(j===0||u[t+j]!==v)break A
i=p[t+j]-1
if(i<e)break;--r
if(a0.getUint32(i+m-3,!0)!==q)break A
h=f.uz(d,a0,a1,i,a3)
if(h>m){l=a1-i
g=a1+h
if(g>=a3){m=h
break}q=a0.getUint32(g-3,!0)
m=h}}++k}f.ad2(w,v,a1)
f.p2=a1+1
f.p3=l
return m},
aCP(d,e,f,g,h){return this.aCS(d,e,f,g,h)},
aCR(d,e,f,g,h){var x=this
x.p3=0
if(f<x.p2)return 0
x.b4W(e,f)
return x.b_X(d,e,f,g,h)},
b4W(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=m.p2
for(x=m.f,w=m.e,v=m.as,u=m.c,t=m.b,s=u.$flags|0,r=t.$flags|0;l<e;){q=A.et(d,l,x,w)
p=l+2
o=(p&v)<<1>>>0
n=t[q]
s&2&&B.C(u)
u[o]=n
u[o+1]=1
r&2&&B.C(t)
t[q]=p;++l}m.p2=e},
b_X(b0,b1,b2,b3,b4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=A.et(b1,b2,g.f,g.e),e=b2+2,d=g.l5(b2,b3,C.e.cV(1,g.a.b))+2,a0=g.as,a1=a0>=e?0:e-a0,a2=a1>d?a1:d,a3=g.d,a4=g.b,a5=a4[f],a6=g.c,a7=a6.$flags|0,a8=a3,a9=0
for(;;){x=a5>a2
if(!(x&&a6[((a5&a0)<<1>>>0)+1]===1&&a8>1))break
x=(a5&a0)<<1>>>0
a7&2&&B.C(a6)
a6[x+1]=a9
w=a6[x];--a8
a9=a5
a5=w}if(x&&a6[((a5&a0)<<1>>>0)+1]===1){v=(a5&a0)<<1>>>0
a7&2&&B.C(a6)
a6[v]=0
a6[v+1]=0}for(a5=a9;a5!==0;a5=u){u=a6[((a5&a0)<<1>>>0)+1]
g.b1C(b0,b1,a5,b3,b4,a8,a2);++a8}t=(e&a0)<<1>>>0
s=t+1
r=e+9
a5=a4[f]
a4.$flags&2&&B.C(a4)
a4[f]=e
q=a3
p=t
o=0
n=0
m=0
l=0
k=999999999
for(;;){if(!(q>0&&a5>d))break;--q
j=a5-2
i=(a5&a0)<<1>>>0
h=o<n?o:n
h+=g.jK(b0,b1,b2+h,j+h,b4)
if(h>m){if(h>r-a5)r=a5+h
if(4*(h-m)>C.e.ghM(e-a5+1)-1-(C.e.ghM(k)-1)){l=b2-j
k=l+3
m=h}if(b2+h===b4)break}if(b0[j+h]<b0[b2+h]){a7&2&&B.C(a6)
a6[p]=a5
if(a5<=a1){p=-1
break}p=i+1
a5=a6[p]
o=h}else{a7&2&&B.C(a6)
a6[s]=a5
if(a5<=a1){s=-1
break}a5=a6[i]
n=h
s=i}}if(p>=0){a7&2&&B.C(a6)
a6[p]=0}if(s>=0){a7&2&&B.C(a6)
a6[s]=0}g.p2=r-8-2
g.p3=l
return m},
b1C(d,e,a0,a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=a0-2,f=h.p4
f=g<f?f:a2
x=C.e.cV(1,h.a.b)
w=a1+2
v=a0-w>x?a0-x:w
u=h.as
t=(a0&u)<<1>>>0
s=t+1
r=h.c
q=r[t]
p=r.$flags|0
o=t
n=0
m=0
for(;;){if(!(a3>0&&q>v))break;--a3
l=q-2
k=(q&u)<<1>>>0
j=n<m?n:m
j+=h.jK(d,e,g+j,l+j,f)
i=g+j
if(i===f)break
if(d[l+j]<d[i]){p&2&&B.C(r)
r[o]=q
if(q<=a4){o=-1
break}o=k+1
q=r[o]
n=j}else{p&2&&B.C(r)
r[s]=q
if(q<=a4){s=-1
break}q=r[k]
m=j
s=k}}if(o>=0){p&2&&B.C(r)
r[o]=0}if(s>=0){p&2&&B.C(r)
r[s]=0}},
aJb(d,e,f,g,h){var x=this.p2
if(x<g)x=g
while(x<f)x+=this.ad3(d,e,x,f,g,h)
this.p2=f},
ad3(a3,a4,a5,a6,a7,a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=A.et(a4,a5,e.f,e.e),a0=e.b,a1=a0[d],a2=a5+2
a0.$flags&2&&B.C(a0)
a0[d]=a2
a0=e.as
x=(a2&a0)<<1>>>0
w=x+1
v=e.l5(a6,a7,C.e.cV(1,e.a.b))
u=a5>a0?a5-a0:0
t=u>a7?u:a7
s=a5+9
r=e.d
a2=e.c
q=a2.$flags|0
p=x
o=0
n=0
m=8
for(;;){if(!(r>0&&a1!==0))break
l=a1-2
if(l<v)break;--r
k=(a1&a0)<<1>>>0
j=o<n?o:n
j+=e.jK(a3,a4,a5+j,l+j,a8)
if(j>m){i=l+j
if(i>s)s=i
m=j}h=a5+j
if(h===a8)break
if(a3[l+j]<a3[h]){q&2&&B.C(a2)
a2[p]=a1
if(l<=t){p=-1
break}p=k+1
a1=a2[p]
o=j}else{q&2&&B.C(a2)
a2[w]=a1
if(l<=t){w=-1
break}a1=a2[k]
n=j
w=k}}if(p>=0){q&2&&B.C(a2)
a2[p]=0}if(w>=0){q&2&&B.C(a2)
a2[w]=0}g=s-(a5+8)
if(m>384){f=m-384
f=f<192?f:192
if(f>g)g=f}return g},
a6Q(b4,b5,b6,b7,b8,b9,c0,c1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=this
if(b6<b3.p2)return 0
b3.aJb(b4,b5,b6,b7,b8)
x=b3.ax
w=x-1
v=b3.l5(b6,b7,C.e.cV(1,b3.a.b))
u=c0?4:3
t=c0?1:0
s=b6+x
r=x===3
q=b3.dy
p=q.$flags|0
o=b3.fr
n=o.$flags|0
m=0
for(;t<u;++t){l=t===3?b9[0]-1:b9[t]
k=b6-l
j=!0
if(l>0)if(k>=v){j=b3.p4
if(k<j)j=k>j-4
else j=!1}if(j)continue
i=r?16777215:4294967295
if((b5.getUint32(k,!0)&i)>>>0!==(b5.getUint32(b6,!0)&i)>>>0)continue
h=x+b3.jK(b4,b5,s,k+x,b8)
if(h>w){j=c0?1:0
n&2&&B.C(o)
o[m]=t-j+1
p&2&&B.C(q)
q[m]=h;++m
if(h>c1||b6+h>=b8)return m
w=h}}if(r&&w<3){k=b3.CW
if(k<b7)k=b7
for(s=b3.ch,r=32-b3.ay,j=s.$flags|0;k<b6;){g=C.e.m8(A.ei4(b5.getUint32(k,!0)<<8>>>0,506832829),r);++k
j&2&&B.C(s)
s[g]=k}b3.CW=b6
f=s[b3.b0Z(b5,b6)]
e=f-1
if(f!==0&&e>=v&&b6-e<262144){h=b3.jK(b4,b5,b6,e,b8)
if(h>=3){n&2&&B.C(o)
o[0]=b6-e+3
p&2&&B.C(q)
q[0]=h
if(h>c1||b6+h>=b8){b3.p2=b6+1
return 1}w=h
m=1}}}d=A.et(b5,b6,b3.f,b3.e)
s=b3.b
f=s[d]
r=b6+2
s.$flags&2&&B.C(s)
s[d]=r
s=b3.as
a0=(r&s)<<1>>>0
a1=a0+1
a2=b6+9
a3=b6>s?b6-s:0
a4=a3>b7?a3:b7
a5=b3.d
r=b3.c
j=r.$flags|0
a6=a0
a7=0
a8=0
for(;;){a9=a5-1
if(!(a5>0&&f!==0))break
e=f-2
if(e<v)break
b0=(f&s)<<1>>>0
h=a7<a8?a7:a8
h+=b3.jK(b4,b5,b6+h,e+h,b8)
if(h>w){b1=e+h
if(b1>a2)a2=b1
n&2&&B.C(o)
o[m]=b6-e+3
p&2&&B.C(q)
q[m]=h;++m
if(h>4096||b6+h>=b8)break
w=h}if(b4[e+h]<b4[b6+h]){j&2&&B.C(r)
r[a6]=f
if(e<=a4){a6=-1
break}a6=b0+1
f=r[a6]
a7=h}else{j&2&&B.C(r)
r[a1]=f
if(e<=a4){a1=-1
break}f=r[b0]
a8=h
a1=b0}a5=a9}if(a6>=0){j&2&&B.C(r)
r[a6]=0}if(a1>=0){j&2&&B.C(r)
r[a1]=0}b2=a2-8
s=b6+1
b3.p2=b2>s?b2:s
return m},
WY(d,e,f,g){var x,w,v,u,t=d*3,s=e*3
if(f>3){x=this.k3
w=x[t+1]
x.$flags&2&&B.C(x)
x[s+2]=w
x[s+1]=x[t]
x[s]=f-3
return}x=g?1:0
v=f-1+x
if(v===0){x=this.k3
w=x[t]
x.$flags&2&&B.C(x)
x[s]=w
x[s+1]=x[t+1]
x[s+2]=x[t+2]
return}x=this.k3
u=v===3?x[t]-1:x[t+v]
w=v>=2?x[t+1]:x[t+2]
x.$flags&2&&B.C(x)
x[s+2]=w
x[s+1]=x[t]
x[s]=u},
aeU(e2,e3,e4,e5,e6,e7,e8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7=this,d8=e5-8,d9=d7.k4,e0=d7.a,e1=e0.r
d9.ch=e1>2?2:e1
d9.bj0(e2,e4,e5)
e1=d7.ok
x=d7.p1
e1.a=x
w=x==null
v=w?null:x.e
e1.b=v==null?0:v
v=w?null:x.f
e1.c=v==null?0:v
e1.f=e1.e=e1.d=0
if(!w)e1.alc(x,0,e5-e4)
u=e0.f
u=u<4095?u:4095
e0=d7.p4
t=e4===(e6>e0?e6:e0)?e4+1:e4
e0=d7.p2
d7.CW=e0<e6?d7.p2=e6:e0
for(e0=d7.k1,x=d7.id,w=d7.k2,v=x.$flags|0,s=w.$flags|0,r=e0.$flags|0,q=d7.k3,p=e8.$flags|0,o=d7.go,n=o.$flags|0,m=q.$flags|0,l=d7.dy,k=d7.fr,j=d7.ax,i=d7.fy,h=i.$flags|0,g=e4;t<d8;){f=t-g
e=e1.ar9(l,k,d7.a6Q(e2,e3,t,e6,e5,e8,f===0,u),t-e4,e5-t,j)
if(e===0){++t
continue}v&2&&B.C(x)
x[0]=0
r&2&&B.C(e0)
e0[0]=f
d=d9.pn(f)
n&2&&B.C(o)
o[0]=d
d=e8[0]
m&2&&B.C(q)
q[0]=d
q[1]=e8[1]
q[2]=e8[2]
d=e-1
a0=l[d]
a1=a0>u
if(a1){a2=k[d]
a3=a0
a4=a3}else{a4=0
a3=0
a2=0}a5=0
if(!a1){for(a6=1;a6<j;++a6){o[a6]=1073741824
x[a6]=0
e0[a6]=f+a6}for(a7=0;a7<e;++a7){a8=k[a7]
a9=l[a7]
if(d9.ch===0)for(;a6<=a9;++a6){x[a6]=a6
s&2&&B.C(w)
w[a6]=a8
e0[a6]=0
o[a6]=o[0]+d9.aqj(a8,a6)+d9.pn(0)}else{b0=d9.aqi(a8)
for(;a6<=a9;++a6){x[a6]=a6
s&2&&B.C(w)
w[a6]=a8
e0[a6]=0
o[a6]=o[0]+b0+d9.aqh(a6)+d9.pn(0)}}}a4=a6-1
o[a6]=1073741824
for(b1=1;a1=!1,b1<=a4;++b1){b2=t+b1
d=b1-1
b3=e0[d]+1
b4=o[d]+d9.a1F(e2,b2-1,1)+d9.pn(b3)-d9.pn(b3-1)
b5=o[b1]
if(b4<=b5){b6=x[b1]
b7=w[b1]
b8=e0[b1]
o[b1]=b4
x[b1]=x[d]
b9=w[d]
s&2&&B.C(w)
w[b1]=b9
e0[b1]=b3
c0=d*3
c1=b1*3
q[c1]=q[c0]
q[c1+1]=q[c0+1]
q[c1+2]=q[c0+2]
c2=d9.pn(1)-d9.pn(0)
if(d9.ch>=1&&b8===0&&c2<0&&b2<e5){c3=b5+d9.a1F(e2,b2,1)+c2
if(c3<b4+d9.a1F(e2,b2,1)+d9.pn(b3+1)-d9.pn(b3)&&c3<o[b1+1]){c4=b1-b6
c5=b1+1
x[c5]=b6
w[c5]=b7
d7.WY(c4,c5,b7,e0[c4]===0)
e0[c5]=1
o[c5]=c3
if(a4<c5)a4=c5}}}if(e0[b1]===0){d=b1-x[b1]
d7.WY(d,b1,w[b1],e0[d]===0)}if(b2>d8)continue
if(b1===a4)break
if(d9.ch===0&&o[b1+1]<=o[b1]+128)continue
c6=o[b1]+d9.pn(0)
c7=b1*3
d=q[c7]
h&2&&B.C(i)
i[0]=d
i[1]=q[c7+1]
i[2]=q[c7+2]
e=e1.ar9(l,k,d7.a6Q(e2,e3,b2,e6,e5,i,e0[b1]===0,u),b2-e4,e5-b2,j)
if(e===0)continue
d=e-1
c8=l[d]
if(c8>u||b1+c8>=4096||b2+c8>=e5){a2=k[d]
a4=b1+c8
a3=c8
a1=!0
break}for(a7=0;a7<e;++a7){a8=k[a7]
a9=l[a7]
c9=a7>0?l[a7-1]+1:j
if(d9.ch===0)for(d0=a9;d0>=c9;--d0){a6=b1+d0
d1=c6+d9.aqj(a8,d0)
if(a6>a4||d1<o[a6]){while(a4<a6){++a4
o[a4]=1073741824
e0[a4]=1}x[a6]=d0
s&2&&B.C(w)
w[a6]=a8
e0[a6]=0
o[a6]=d1}else break}else for(d=c6+d9.aqi(a8),d0=a9;d0>=c9;--d0){a6=b1+d0
d1=d+d9.aqh(d0)
if(a6>a4||d1<o[a6]){while(a4<a6){++a4
o[a4]=1073741824
e0[a4]=1}x[a6]=d0
s&2&&B.C(w)
w[a6]=a8
e0[a6]=0
o[a6]=d1}}}o[a4+1]=1073741824}if(!a1){a3=x[a4]
a5=e0[a4]
a2=w[a4]
b1=a4-a3}}else b1=0
if(a3===0){t+=a4
continue}if(a5===0){d7.WY(b1,4098,a2,e0[b1]===0)
d=q[12294]
p&2&&B.C(e8)
e8[0]=d
e8[1]=q[12295]
e8[2]=q[12296]}else{d=a4*3
b5=q[d]
p&2&&B.C(e8)
e8[0]=b5
e8[1]=q[d+1]
e8[2]=q[d+2]
b1-=a5}d2=b1+2
x[d2]=a3
s&2&&B.C(w)
w[d2]=a2
e0[d2]=a5
for(d3=b1,d4=d2;;){d0=x[d3]
d5=e0[d3]
d6=w[d3]
e0[d4]=d5
if(d0===0)break;--d4
x[d4]=d0
w[d4]=d6
e0[d4]=d5
d3-=d5+d0}for(c7=d4;c7<=d2;++c7){d5=e0[c7]
d0=x[c7]
a8=w[c7]
if(d0===0){t=g+d5
continue}d9.biq(e2,g,d5,a8,d0)
e7.ml(0,e2,g,d5,a8,d0-3)
g+=d5+d0
t=g}d9.Sr()}e7.Bz(e2,g,e5)},
aPL(d,e){var x=this,w=x.p2
if(x.rx||w===e){x.p2=e
return}if(e-w>384){x.ZQ(d,w,w+96)
w=e-32}x.ZQ(d,w,e)
x.p2=e},
ad2(d,e,f){var x,w=this,v=C.e.cV(d,w.r),u=w.db,t=w.dx,s=(v^t)>>>0,r=w.x,q=(u[s]-1&r)>>>0
r=q===0?r:q
u.$flags&2&&B.C(u)
u[s]=r
s=w.cx
x=(v|r)>>>0
s.$flags&2&&B.C(s)
s[x]=f+1
u[(x^t)>>>0]=e},
ZQ(d,e,f){var x,w,v,u
for(x=this.Q,w=this.f,v=e;v<f;){u=A.et(d,v,w,x)
this.ad2(u>>>8,u&255,v);++v}},
uz(d,e,f,g,h){return A.cYF(d,e,f,g,h)},
jK(d,e,f,g,h){return A.cYF(d,e,f,g,h)},
b0Z(d,e){var x=d.getUint32(e,!0)<<8,w=x&65535
return C.e.m8(w*42941+((x>>>16)*42941+w*7733&65535)*65536>>>0,32-this.ay)}}
A.bvT.prototype={
lE(d){var x=d+1,w=C.e.ghM(x)-1
if(this.ch===0)return w<<8>>>0
return(w<<8>>>0)+C.e.q7(x<<8>>>0,w)},
bj0(d,e,f){var x,w,v,u,t,s,r=this
r.CW=!1
if(r.f===0){if(f-e<=8)r.CW=!0
x=r.cx
if(x!=null){r.b00(x)
r.afY()
r.Sr()
return}w=r.a
C.aJ.ea(w,0,256,0)
for(v=w.$flags|0,u=e;u<f;++u){t=d[u]
s=w[t]
v&2&&B.C(w)
w[t]=s+1}r.e=r.aa_(w,8,!1)
w=r.b
C.aJ.ea(w,0,36,1)
w.$flags&2&&B.C(w)
w[0]=4
w[1]=2
r.f=A.cVk(w)
C.aJ.ea(r.c,0,53,1)
r.r=53
w=r.d
C.aJ.ea(w,0,32,1)
for(v=w.$flags|0,u=0;u<11;++u){t=D.dtH[u]
v&2&&B.C(w)
w[u]=t}r.w=A.cVk(w)}else{r.e=r.LV(r.a,12)
r.f=r.LV(r.b,11)
r.r=r.LV(r.c,11)
r.w=r.LV(r.d,11)}r.afY()
r.Sr()},
b00(d){var x,w,v,u,t,s,r,q=this
q.CW=!1
q.e=0
for(x=q.a,w=x.$flags|0,v=d.b,u=0,t=0;u<256;++u){s=u>d.r?0:v[u]
r=s!==0?C.e.cJ(1,11-s):1
w&2&&B.C(x)
x[u]=r
t+=r
q.e=t}q.f=A.cVj(q.b,q.cy,36)
q.r=A.cVj(q.c,q.dx,53)
q.w=A.cVj(q.d,q.db,32)},
afY(){var x,w,v,u,t,s=this
for(x=s.x,w=s.a,v=x.$flags|0,u=0;u<256;++u){t=s.lE(w[u])
v&2&&B.C(x)
x[u]=t}for(x=s.y,w=s.b,v=x.$flags|0,u=0;u<36;++u){t=s.lE(w[u])
v&2&&B.C(x)
x[u]=t}for(x=s.z,w=s.c,v=x.$flags|0,u=0;u<53;++u){t=s.lE(w[u])
v&2&&B.C(x)
x[u]=t}for(x=s.Q,w=s.d,v=x.$flags|0,u=0;u<32;++u){t=s.lE(w[u])
v&2&&B.C(x)
x[u]=t}},
Sr(){var x=this
x.as=x.lE(x.e)
x.at=x.lE(x.f)
x.ax=x.lE(x.r)
x.ay=x.lE(x.w)},
aa_(d,e,f){var x,w,v,u,t,s
for(x=d.length,w=d.$flags|0,v=0,u=0;u<x;++u){if(f)t=1
else t=d[u]>0?1:0
s=t+C.e.q7(d[u],e)
w&2&&B.C(d)
d[u]=s
v+=s}return v},
LV(d,e){var x=A.cVk(d),w=C.e.xf(x,e)
if(w<=1)return x
return this.aa_(d,C.e.ghM(w)-1,!0)},
a1F(d,e,f){var x,w,v,u,t
if(f===0)return 0
if(this.CW)return f*6*256
x=this.as
w=x*f
v=x-256
for(x=this.x,u=0;u<f;++u){t=x[d[e+u]]
w-=t>v?v:t}return w},
pn(d){var x,w=this
if(w.CW)return w.lE(d)
if(d===131072)return 256+w.pn(131071)
x=A.dfv(d)
return($.axD()[x]<<8>>>0)+w.at-w.y[x]},
aqj(d,e){var x,w,v=this,u=C.e.ghM(d)-1,t=e-3
if(v.CW)return v.lE(t)+(16+u<<8>>>0)
x=(u<<8>>>0)+(v.ay-v.Q[u])
if(v.ch<2&&u>=20)x+=(u-19)*2*256
w=A.cYA(t)
return x+(($.a2P()[w]<<8>>>0)+(v.ax-v.z[w]))+51},
aqi(d){var x,w=this,v=C.e.ghM(d)-1
if(w.CW)return 16+v<<8>>>0
x=(v<<8>>>0)+(w.ay-w.Q[v])
return(w.ch<2&&v>=20?x+(v-19)*2*256:x)+51},
aqh(d){var x,w=this,v=d-3
if(w.CW)return w.lE(v)
x=A.cYA(v)
return($.a2P()[x]<<8>>>0)+(w.ax-w.z[x])},
biq(d,e,f,g,h){var x,w,v,u,t,s,r,q,p,o,n,m=this
for(x=m.a,w=x.$flags|0,v=m.x,u=v.$flags|0,t=0;t<f;++t){s=d[e+t]
r=x[s]+2
w&2&&B.C(x)
x[s]=r
q=m.lE(r)
u&2&&B.C(v)
v[s]=q}m.e=m.e+f*2
p=A.dfv(f)
x=m.y
w=m.b
v=w[p]+1
w.$flags&2&&B.C(w)
w[p]=v
v=m.lE(v)
x.$flags&2&&B.C(x)
x[p]=v;++m.f
o=C.e.ghM(g)-1
v=m.Q
x=m.d
w=x[o]+1
x.$flags&2&&B.C(x)
x[o]=w
w=m.lE(w)
v.$flags&2&&B.C(v)
v[o]=w;++m.w
n=A.cYA(h-3)
w=m.z
v=m.c
x=v[n]+1
v.$flags&2&&B.C(v)
v[n]=x
x=m.lE(x)
w.$flags&2&&B.C(w)
w[n]=x;++m.r}}
A.bvU.prototype={
bb8(d,e,f,g){var x,w,v,u=this
u.b=0
x=e.r
if(x<=4)return 0
u.c=d
u.d=e
u.e=f
u.f=g
u.Yj(0,x)
w=u.a
v=u.b
w.$flags&2&&B.C(w)
w[v]=x
return v},
Yj(d,e){var x,w,v,u,t=this
if(e-d<300||t.b>=196)return
x=C.e.a6(d+e,2)
w=t.V3(d,e)
if(t.V3(d,x)+t.V3(x,e)<w){t.Yj(d,x)
v=t.a
u=t.b++
v.$flags&2&&B.C(v)
v[u]=x
t.Yj(x,e)}},
V3(d,e){var x,w,v,u=this,t=u.d
t===$&&B.h()
x=t.PN(0,d)
t=u.d
w=e===t.r?t.e:x+t.PN(d,e)
t=u.e
t===$&&B.h()
v=u.c
v===$&&B.h()
v=t.a0w(v,u.d.a,x,w)
t=u.f
t===$&&B.h()
return v+t.a0w(u.c,u.d,d,e)+3}}
A.ahZ.prototype={
m(d){return"ZstdSequencesEncoderException: "+this.a}}
A.bvV.prototype={
ml(d,e,f,g,h,i){var x,w,v,u=this
if(g>0){x=u.e
C.H.d2(u.a,x,x+g,e,f)
u.e+=g}x=u.r
w=x<<2>>>0
v=u.f
v.$flags&2&&B.C(v)
v[w]=g
v[w+1]=i
v[w+2]=h
u.r=x+1},
PN(d,e){var x,w,v,u
for(x=d*4,w=e*4,v=this.f,u=0;x<w;x+=4)u+=v[x]
return u},
bfI(d,e){var x,w,v,u
for(x=d*4,w=e*4,v=this.f,u=0;x<w;x+=4)u+=v[x+1]+3
return u},
Bz(d,e,f){var x,w=f-e
if(w>0){x=this.e
C.H.d2(this.a,x,x+w,d,e)
this.e+=w}}}
A.a_y.prototype={
p9(){var x,w=this
if(w.r){x=w.a
w.a=w.b
w.b=x}w.c=w.d
w.e=w.f}}
A.bvX.prototype={
bc1(d,e,f,g,h){var x,w,v,u,t,s,r=this,q=h-g
r.acL()
if(q<128){x=e+1
d.$flags&2&&B.C(d)
d[e]=q}else{x=e+1
w=d.$flags|0
v=x+1
if(q<32512){u=C.e.aW(q,8)
w&2&&B.C(d)
d[e]=u+128
d[x]=q&255
x=v}else{w&2&&B.C(d)
d[e]=255
w=q-32512
d[x]=w&255
x=v+1
d[v]=C.e.aW(w,8)}}if(q===0)return x-e
r.a93(f,g,h)
v=x+1
w=r.a9E(d,v,f,q,h)
u=r.as
t=r.at
s=r.ax
d.$flags&2&&B.C(d)
d[x]=(u<<6|t<<4|s<<2)>>>0
return r.b6J(d,v+w,f,g,h)-e},
a0w(d,e,f,g){var x=this,w=g-f,v=w>=128?1:0,u=w>=32512?1:0,t=2+v+u
if(w===0)return t
x.acL()
x.a93(e,f,g)
return t+x.a9E(d,0,e,w,g)+A.cVl(x.as,x.a,35,x.x,$.cRQ(),6,$.axD(),w)+A.cVl(x.at,x.b,31,x.y,$.cRS(),5,null,w)+A.cVl(x.ax,x.c,52,x.z,$.cRR(),6,$.a2P(),w)},
acL(){var x,w,v,u
for(x=[this.x,this.y,this.z],w=x.length,v=0;v<w;++v){u=x[v]
u.r=!1
u.d=u.c
u.f=u.e}},
a93(a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this.a
C.aJ.ea(d,0,64,0)
x=this.b
C.aJ.ea(x,0,32,0)
w=this.c
C.aJ.ea(w,0,64,0)
v=$.d2l()
u=$.d2m()
t=$.axD()
s=$.a2P()
r=a0.f
q=a2*4
for(p=a1*4,o=r.$flags|0,n=d.$flags|0,m=x.$flags|0,l=w.$flags|0;p<q;p+=4){k=r[p]
j=k<64?v[k]:A.M6(k)+19
i=r[p+1]
h=i<128?u[i]:A.M6(i)+36
g=A.M6(r[p+2])
f=t[j]
e=s[h]
o&2&&B.C(r)
r[p+3]=(j|h<<6|g<<12|f<<18|e<<23)>>>0
e=j&63
f=d[e]
n&2&&B.C(d)
d[e]=f+1
f=g&31
e=x[f]
m&2&&B.C(x)
x[f]=e+1
e=h&63
f=w[e]
l&2&&B.C(w)
w[e]=f+1}},
a9E(d,e,f,g,h){var x,w=this,v=f.f[(h-1<<2>>>0)+3],u=w.ZL(d,e,w.a,g,35,9,$.cRQ(),6,w.x,v&63),t=e+u.b,s=w.ZL(d,t,w.b,g,31,8,$.cRS(),5,w.y,C.e.aW(v,12)&63)
t+=s.b
x=w.ZL(d,t,w.c,g,52,9,$.cRR(),6,w.z,C.e.aW(v,6)&63)
w.as=u.a
w.at=s.a
w.ax=x.a
return t+x.b-e},
ZL(d,e,f,g,a0,a1,a2,a3,a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=1099511627776
a4.f=a4.d=a4.r=!1
for(x=0,w=0,v=0,u=0;u<=a0;++u){t=f[u]
if(t===0)continue
if(t>w){w=t
x=u}v=u}s=a2.length-1
r=v<=s
if(w===g){if(r&&g<=2)return i.YS(a2,s,a3,a4)
d.$flags&2&&B.C(d)
d[e]=x
i.aDy(a4.b,x)
a4.r=!0
return D.enH}q=i.Q
if(q<3){if(r&&a4.e&&g<1000){a4.f=a4.d=!0
return D.a0z}p=C.e.aW(C.e.cV(1,a3)*(9-q),3)
if(r)q=g<p||w<C.e.uc(g,a3-1)
else q=!1
if(q)return i.YS(a2,s,a3,a4)
o=A.cYC(a1,g,v)
i.a9D(f,g,v,o,a5)
q=i.d
n=A.cQp(d,e,q,v,o)
a4.b.B1(q,v,o,i.e,i.f,i.r)
a4.d=a4.r=!0
return new B.zy(2,n)}o=A.cYC(a1,g,v)
m=r?A.d8V(a2,a3,f,v):h
l=a4.c?A.d8U(a4.a,f,v):-1
k=l<0?h:C.e.aW(l,8)
q=i.d
A.cYB(q,f,g,v,o,g>=2048)
j=(A.cQp(i.w,0,q,v,o)<<3>>>0)+A.e3e(f,v,g)
if(r&&m<=k&&m<=j)return i.YS(a2,s,a3,a4)
if(k<=j){a4.d=!0
a4.f=a4.e
return D.a0z}i.a9D(f,g,v,o,a5)
n=A.cQp(d,e,q,v,o)
a4.b.B1(q,v,o,i.e,i.f,i.r)
a4.d=a4.r=!0
return new B.zy(2,n)},
a9D(d,e,f,g,h){var x,w,v=d[h]
if(v>1){d.$flags&2&&B.C(d)
d[h]=v-1
x=e-1}else x=e
w=A.cYB(this.d,d,x,f,g,x>=2048)
d.$flags&2&&B.C(d)
d[h]=v
if(!w)throw B.x(new A.ahZ("One code takes every sequence",null,null))},
YS(d,e,f,g){g.b.B1(d,e,f,this.e,this.f,this.r)
g.r=!0
return D.enG},
a1G(d){var x,w=this
if(!d.e)return
x=d.x
w.Wx(w.x,d,0,x[0])
w.Wx(w.y,d,1,31)
w.Wx(w.z,d,2,x[2])},
Wx(d,e,f,g){d.a.B1(e.w[f],g,e.y[f],this.e,this.f,this.r)
d.e=d.c=!0},
p9(){this.x.p9()
this.y.p9()
this.z.p9()},
aDy(d,e){var x,w,v,u=this
for(x=u.d,w=x.$flags|0,v=0;v<=e;++v){w&2&&B.C(x)
x[v]=0}w&2&&B.C(x)
x[e]=1
d.B1(x,e,0,u.e,u.f,u.r)},
b6J(d,e,f,g,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=new A.Vq(B.hP(d),e),i=this.x,h=i.r?i.b:i.a
i=this.y
x=i.r?i.b:i.a
i=this.z
w=i.r?i.b:i.a
v=f.f
u=(a0-1)*4
t=v[u+3]
s=w.yd(C.e.aW(t,6)&63)
i=C.e.aW(t,12)&63
r=x.yd(i)
q=h.yd(t&63)
j.f9(0,v[u],C.e.aW(t,18)&31)
j.f9(0,v[u+1],C.e.aW(t,23)&31)
j.hB()
j.f9(0,v[u+2],i)
j.hB()
p=g*4
for(e=u-4;e>=p;e-=4){o=v[e+3]
n=C.e.aW(o,12)&63
m=C.e.aW(o,18)&31
l=C.e.aW(o,23)&31
k=n+l+m
r=x.qs(j,r,n)
s=w.qs(j,s,C.e.aW(o,6)&63)
q=h.qs(j,q,o&63)
if(k>=31)j.hB()
j.f9(0,v[e],m)
j.f9(0,v[e+1],l)
if(k>56)j.hB()
j.f9(0,v[e+2],n)
j.hB()}j.f9(0,s,w.c)
j.hB()
j.f9(0,r,x.c)
j.hB()
j.f9(0,q,h.c)
j.hB()
return j.cF()}}
A.ahU.prototype={
a9W(d,e,f,g){var x
this.c=C.e.f1(d,g)
x=C.e.S(d,g)*2097152+e
this.d=C.e.f1(x,g)
this.e=C.e.f1(C.e.S(x,g)*2097152+f,g)},
aeg(d){var x=this,w=2097152,v=d*x.e,u=d*x.d+C.e.a6(v,w)
x.w=C.e.S(v,w)
x.r=C.e.S(u,w)
x.f=d*x.c+C.e.a6(u,w)}}
A.ahQ.prototype={
bc4(d,e,f,g){var x,w,v,u,t,s,r,q
try{v=A.buV()
u=new Uint32Array(3)
t=A.d8M()
s=d.gt(d)
r=g==null?this.a:g
new A.bvC(v,u,t).bc6(d,s,e,!1,this.b,r)}catch(q){x=B.b5(q)
w=B.bM(q)
v=x
if(A.awp(v)&&!(v instanceof A.mG))v=new A.mG("zstd: "+B.e(v),null,null)
B.aIF(v,w)}},
ao9(d,e,f){return this.bc4(d,e,!1,f)}}
A.a4u.prototype={
el(a1){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=$.cRD(),k=$.cRE(),j=m.a^4294967295,i=m.b^4294967295,h=$.dQa(),g=$.dQb(),f=a1.length,e=J.Ad(C.H.gct(a1),a1.byteOffset,f),d=f-8,a0=0
while(a0<=d){x=i^e.getUint32(a0,!0)
w=j^e.getUint32(a0+4,!0)
v=1792+(x&255)
u=1536+(x>>>8&255)
t=1280+(x>>>16&255)
s=1024+(x>>>24)
r=768+(w&255)
q=512+(w>>>8&255)
p=256+(w>>>16&255)
o=w>>>24
i=g[v]^g[u]^g[t]^g[s]^g[r]^g[q]^g[p]^g[o]
j=h[v]^h[u]^h[t]^h[s]^h[r]^h[q]^h[p]^h[o]
a0+=8}for(;a0<f;++a0){n=(i^a1[a0])&255
i=(i>>>8|(j&255)<<24)^k[n]
j=j>>>8^l[n]}m.a=(j^4294967295)>>>0
m.b=(i^4294967295)>>>0}}
A.wy.prototype={
f9(d,e,f){var x,w,v=this,u=v.b+f
v.b=u>>>0
x=v.a
w=u>=4294967296?1:0
v.a=x+e+w>>>0},
HY(d,e){var x=this
x.a=(x.a^d)>>>0
x.b=(x.b^e)>>>0},
jF(d,e){var x=this,w=x.b,v=w&65535,u=w>>>16,t=e&65535,s=e>>>16,r=v*t,q=v*s,p=u*t,o=(r>>>16)+(q&65535)+(p&65535)
x.a=(o>>>16)+(q>>>16)+(p>>>16)+u*s+A.dc1(x.a,e)+A.dc1(w,d)>>>0
x.b=(r&65535|(o&65535)<<16)>>>0},
pw(d){var x=this,w=32-d,v=x.a,u=C.e.cV(v,d),t=x.b,s=C.e.m8(t,w)
x.b=(C.e.cV(t,d)|C.e.m8(v,w))>>>0
x.a=(u|s)>>>0},
SH(d){var x,w,v=this
if(d>=32){v.b=C.e.m8(v.a,d-32)
v.a=0
return}x=C.e.n3(v.b,d)
w=v.a
v.b=(x|C.e.cJ(w,32-d))>>>0
v.a=C.e.n3(w,d)}}
A.buU.prototype={
gTL(){var x,w=this,v=w.z
if(v===$){x=B.hP(w.y)
w.z!==$&&B.aC()
w.z=x
v=x}return v},
eD(){var x,w=this,v=3266489917,u=w.c,t=u.a=w.a,s=u.b=w.b
u.f9(0,2654435761,2246822535)
u.f9(0,v,668265295)
u=w.d
u.a=t
u.b=s
u.f9(0,v,668265295)
u=w.e
u.a=t
u.b=s
u=w.f
u.a=t
u.b=s
x=s-2246822535
u.b=x>>>0
s=x<0?1:0
u.a=t-2654435761-s>>>0
w.x=w.w=0},
kU(d,e,f){var x,w,v,u,t,s=this
if(f<=0)return
s.w+=f
x=s.x
if(x>0){w=32-x
if(f<w){C.H.d2(s.y,x,x+f,d,e)
s.x+=f
return}C.H.d2(s.y,x,32,d,e)
s.a6x(s.gTL(),0,1)
s.x=0
v=e+w
u=f-w}else{u=f
v=e}t=C.e.aW(u,5)
if(t>0){s.a6x(B.hP(d),v,t)
x=t<<5>>>0
v+=x
u-=x}if(u>0){C.H.d2(s.y,0,u,d,v)
s.x=u}},
Dw(){var x,w,v,u,t,s,r=this,q=4294967296,p=3266489917,o=668265295,n=2654435761,m=2246822535,l=2654435833,k=new A.wy(0,0)
if(r.w>=32){x=r.r
w=r.c
v=w.a
u=w.b
x.a=v
x.b=u
x.pw(1)
u=x.a
x=x.b
k.a=u
k.b=x
x=r.d
r.Tt(k,x,7)
u=r.e
r.Tt(k,u,12)
v=r.f
r.Tt(k,v,18)
r.L1(k,w)
r.L1(k,x)
r.L1(k,u)
r.L1(k,v)}else{k.a=r.a
k.b=r.b
k.f9(0,668265263,374761413)}x=r.w
k.f9(0,C.e.a6(x,q),C.e.S(x,q))
t=r.x
for(x=r.r,s=0;t>=8;){x.b=x.a=0
w=r.gTL()
v=w.getUint32(s+4,!0)
w=w.getUint32(s,!0)
u=$.axl()
u.a=v
u.b=w
u.jF(p,o)
x.f9(0,u.a,u.b)
x.pw(31)
x.jF(n,m)
u=x.a
w=x.b
k.a=(k.a^u)>>>0
k.b=(k.b^w)>>>0
k.pw(27)
k.jF(n,m)
k.f9(0,2246822519,3266489955)
s+=8
t-=8}if(t>=4){w=r.gTL().getUint32(s,!0)
x.a=0
x.b=w
x.jF(n,m)
k.HY(x.a,x.b)
k.pw(23)
k.jF(p,o)
k.f9(0,374761393,l)
s+=4
t-=4}for(w=r.y;t>0;){v=w[s]
x.a=0
x.b=v
x.jF(668265263,374761413)
v=x.a
u=x.b
k.a=(k.a^v)>>>0
k.b=(k.b^u)>>>0
k.pw(11)
k.jF(n,m);++s;--t}x=$.axl()
w=k.a
v=k.b
x.a=w
x.b=v
x.SH(33)
k.HY(x.a,x.b)
k.jF(p,o)
v=k.a
w=k.b
x.a=v
x.b=w
x.SH(29)
k.HY(x.a,x.b)
k.jF(374761393,l)
w=k.a
v=k.b
x.a=w
x.b=v
x.SH(32)
k.HY(x.a,x.b)
return k},
a6x(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=3266489917,m=668265295,l=2654435761,k=2246822535
for(x=o.c,w=o.d,v=o.e,u=o.f,t=e,s=0;s<f;++s){r=d.getUint32(t+4,!0)
q=d.getUint32(t,!0)
p=$.axl()
p.a=r
p.b=q
p.jF(n,m)
x.f9(0,p.a,p.b)
x.pw(31)
x.jF(l,k)
q=d.getUint32(t+12,!0)
r=d.getUint32(t+8,!0)
p.a=q
p.b=r
p.jF(n,m)
w.f9(0,p.a,p.b)
w.pw(31)
w.jF(l,k)
r=d.getUint32(t+20,!0)
q=d.getUint32(t+16,!0)
p.a=r
p.b=q
p.jF(n,m)
v.f9(0,p.a,p.b)
v.pw(31)
v.jF(l,k)
q=d.getUint32(t+28,!0)
r=d.getUint32(t+24,!0)
p.a=q
p.b=r
p.jF(n,m)
u.f9(0,p.a,p.b)
u.pw(31)
u.jF(l,k)
t+=32}},
Tt(d,e,f){var x=this.r,w=e.a,v=e.b
x.a=w
x.b=v
x.pw(f)
d.f9(0,x.a,x.b)},
L1(d,e){var x=this.r
x.b=x.a=0
A.e33(x,e.a,e.b)
d.HY(x.a,x.b)
d.jF(2654435761,2246822535)
d.f9(0,2246822519,3266489955)}}
A.ayb.prototype={
bhO(d,e,f){var x,w=this,v=w.c
if(!v){x=w.e
x===$&&B.h()
x.a.kU(d,e,f)}x=w.d
x===$&&B.h()
x.ar8(d,e,e+f)
if(v){v=w.e
v===$&&B.h()
v.a.kU(d,e,f)}v=new Uint8Array(20)
w.f=v
x=w.e
x===$&&B.h()
x.y5(v,0)
w.f=C.H.b0(w.f,0,10)
return f},
ara(d,e,f){var x,w=this,v=w.c
if(!v){x=w.e
x===$&&B.h()
x.a.kU(d,e,f)}x=w.d
x===$&&B.h()
x.ar8(d,e,e+f)
if(v){v=w.e
v===$&&B.h()
v.a.kU(d,e,f)}},
aon(){var x=new Uint8Array(20),w=this.e
w===$&&B.h()
w.y5(x,0)
this.f=C.H.b0(x,0,10)}}
A.ayc.prototype={
ar8(d,e,f){var x,w,v,u,t,s,r=this,q=r.e,p=d.$flags|0,o=e
for(;;){if(!(o<f&&r.f<32))break
x=o+1
w=d[o]
v=q[r.f++]
p&2&&B.C(d)
d[o]=(w^v)>>>0
o=x}while(o<f){r.aSP()
u=f-o
u=u<32?u:32
for(t=0;t<u;++t){w=o+t
v=d[w]
s=q[t]
p&2&&B.C(d)
d[w]=(v^s)>>>0}o+=u
r.f=u}},
aSP(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=i.d,g=i.a,f=h[0],e=h[1],d=h[2],a0=h[3],a1=h[4],a2=h[5],a3=h[6],a4=h[7],a5=h[8],a6=h[9],a7=h[10],a8=h[11],a9=h[12],b0=h[13],b1=h[14],b2=h[15]
i.acR()
x=((h[0]<<24|h[1]<<16|h[2]<<8|h[3])^g[0])>>>0
w=((h[4]<<24|h[5]<<16|h[6]<<8|h[7])^g[1])>>>0
v=((h[8]<<24|h[9]<<16|h[10]<<8|h[11])^g[2])>>>0
u=((h[12]<<24|h[13]<<16|h[14]<<8|h[15])^g[3])>>>0
i.acR()
t=((f<<24|e<<16|d<<8|a0)^g[0])>>>0
s=((a1<<24|a2<<16|a3<<8|a4)^g[1])>>>0
r=((a5<<24|a6<<16|a7<<8|a8)^g[2])>>>0
q=((a9<<24|b0<<16|b1<<8|b2)^g[3])>>>0
for(f=i.b,p=4,o=1;o<f;++o,p+=4,u=j,v=k,w=l,x=m,q=d,r=e,s=a6,t=n){e=C.eF[t>>>24]
d=C.eD[s>>>16&255]
a0=C.eE[r>>>8&255]
a1=C.eI[q&255]
a2=g[p]
n=(e^d^a0^a1^a2)>>>0
a1=C.eF[s>>>24]
a0=C.eD[r>>>16&255]
d=C.eE[q>>>8&255]
e=C.eI[t&255]
a3=g[p+1]
a6=(a1^a0^d^e^a3)>>>0
e=C.eF[r>>>24]
d=C.eD[q>>>16&255]
a0=C.eE[t>>>8&255]
a1=C.eI[s&255]
a4=g[p+2]
e=(e^d^a0^a1^a4)>>>0
a1=C.eF[q>>>24]
a0=C.eD[t>>>16&255]
d=C.eE[s>>>8&255]
a5=C.eI[r&255]
a7=g[p+3]
d=(a1^a0^d^a5^a7)>>>0
m=(C.eF[x>>>24]^C.eD[w>>>16&255]^C.eE[v>>>8&255]^C.eI[u&255]^a2)>>>0
l=(C.eF[w>>>24]^C.eD[v>>>16&255]^C.eE[u>>>8&255]^C.eI[x&255]^a3)>>>0
k=(C.eF[v>>>24]^C.eD[u>>>16&255]^C.eE[x>>>8&255]^C.eI[w&255]^a4)>>>0
j=(C.eF[u>>>24]^C.eD[x>>>16&255]^C.eE[w>>>8&255]^C.eI[v&255]^a7)>>>0}i.uH(t,s,r,q,g[p],0)
f=p+1
i.uH(s,r,q,t,g[f],4)
e=p+2
i.uH(r,q,t,s,g[e],8)
d=p+3
i.uH(q,t,s,r,g[d],12)
i.uH(x,w,v,u,g[p],16)
i.uH(w,v,u,x,g[f],20)
i.uH(v,u,x,w,g[e],24)
i.uH(u,x,w,v,g[d],28)},
acR(){var x,w,v,u=this.d
for(x=u.$flags|0,w=0;w<16;++w){v=u[w]
x&2&&B.C(u)
u[w]=v+1
if(u[w]!==0)break}},
uH(d,e,f,g,h,i){var x=(C.bg[d>>>24]<<24|C.bg[e>>>16&255]<<16|C.bg[f>>>8&255]<<8|C.bg[g&255])^h,w=this.e
w.$flags&2&&B.C(w)
w[i]=x>>>24
w[i+1]=x>>>16&255
w[i+2]=x>>>8&255
w[i+3]=x&255}}
A.mG.prototype={}
A.a3I.prototype={
a_(){return"ByteOrder."+this.b}}
A.aCk.prototype={
gb82(){return this.e-this.d},
dR(d,e){this.d+=e
this.w+=e},
D(d,e){return this.fq(e,0,J.aE(e),!1)},
fq(d,e,f,g){var x,w
B.fz(e,f,J.aE(d),null,null)
if(y.p.b(d))x=B.fg(d,e,f)
else{x=f-e
w=new Uint8Array(x)
C.H.d2(w,0,x,d,e)
x=w}this.aET(x)
if(g)this.cF()},
aET(d){var x,w,v=this
if(v.f)throw B.x(B.bw("Cannot add to a closed sink"))
x=v.r
if(x!=null)throw B.x(x)
w=d.length
if(w===0)return
if(v.d===v.e){v.b=d
v.d=0
v.e=w
try{v.Kh(v.gCY())}finally{v.aQq()}return}v.aEU(d)
v.Kh(v.gCY())},
cF(){var x,w=this
if(w.f)return
w.f=!0
x=w.r
if(x!=null)throw B.x(x)
w.Kh(w.gCY())
w.Kh(w.gBy())
w.a.a.hB()},
Kh(d){var x,w,v,u=this
try{d.$0()}catch(w){x=B.b5(w)
v=u.r
if(v==null){v=x
v=u.r=A.awp(v)&&!(v instanceof A.mG)?new A.mG(B.e(v),null,null):v}u.b=u.c=new Uint8Array(0)
u.e=u.d=0
throw B.x(v)}},
aEU(d){var x,w,v,u,t,s=this,r=s.e,q=s.d,p=r-q
if(q<p){x=s.b
w=s.c
x=x===w&&r+d.length<=w.length}else x=!1
if(x){q=d.length
C.H.ex(s.c,r,r+q,d)
s.e+=q
return}r=d.length
v=p+r
x=s.c
u=x.length
if(v>u||p>u>>>1){if(u===0)u=65536
if(p>u>>>1)u=u<<1>>>0
while(u<v)u=u<<1>>>0
t=new Uint8Array(u)
C.H.d2(t,0,p,s.b,q)
s.c=t}else C.H.d2(x,0,p,s.b,q)
q=s.c
s.b=q
s.d=0
s.e=p
C.H.ex(q,p,v,d)
s.e+=r},
aQq(){var x=this,w=x.e-x.d,v=x.c,u=v.length
if(w>u){if(u===0)u=65536
while(u<w)u=u<<1>>>0
v=x.c=new Uint8Array(u)}if(w>0)C.H.d2(v,0,w,x.b,x.d)
x.b=x.c
x.d=0
x.e=w}}
A.CU.prototype={
gt(d){return this.c},
mO(d,e,f){return this.U1(B.fg(d,e,f))},
kW(d,e){var x=d.length
this.U1(y.p.b(d)?B.fg(d,0,x):new Uint8Array(B.e_(J.d2C(d,0,x))))},
ds(d){return this.kW(d,null)},
b4(d){var x,w,v,u=this;++u.c
x=u.e
w=u.f
v=w+1
u.f=v
x.$flags&2&&B.C(x)
x[w]=d
if(v===65536)u.uq()},
w9(d){var x,w=d.gaK(),v=new Uint8Array(65536)
try{while(!d.ghc()){x=d.ou(v,0,J.aE(v))
if(x<=0)break
this.U1(B.fg(v,0,x))}}finally{d.hw(w)}},
U1(d){var x,w,v,u,t,s,r=this,q=d.length
if(q===0)return
r.c+=q
if(q>=65536){r.uq()
for(x=r.b,w=0;w<q;w=v){v=w+65536
x.D(0,new Uint8Array(B.e_(B.fg(d,w,v<q?v:q))))}return}for(x=r.e,w=0;w<q;){u=r.f
t=65536-u
s=q-w
if(t>s)t=s
C.H.d2(x,u,u+t,d,w)
w+=t
if((r.f+=t)===65536)r.uq()}},
uq(){var x=this,w=x.f
if(w===0)return
x.b.D(0,new Uint8Array(B.e_(B.fg(x.e,0,w))))
x.f=0},
l1(d,e){return B.a2(B.de("a streamed result cannot be read back"))},
ra(d){return this.l1(d,null)},
hB(){return this.uq()}}
A.a4t.prototype={
gmr(){var x=this.a,w=x.b,v=x.a
return new Uint8Array(B.e_(B.c([w&255,w>>>8&255,w>>>16&255,w>>>24&255,v&255,v>>>8&255,v>>>16&255,v>>>24&255],y.t)))},
bfG(d,e){var x,w
if(e+8>d.length)return!1
x=this.gmr()
for(w=0;w<8;++w)if(d[e+w]!==x[w])return!1
return!0}}
A.a7v.prototype={
anv(d){d.w9(this.CB())},
ga1p(){return!1}}
A.nO.prototype={
gt(d){var x=this.a
x=x==null?null:x.length
return x==null?0:x},
m6(d){var x=this.a
if(x==null)x=new Uint8Array(0)
return A.ix(x,D.ae,null,null)},
CB(){return this.m6(!0)}}
A.hY.prototype={
mT(d,e,f,g){var x,w,v,u
if(g==null)g=0
B.h3(g,"offset")
if(g<0)g=0
else{x=d.length
if(g>x)g=x}w=d.length-g
if(f==null)f=w
if(f<0||f>w)f=w
v=y.p.b(d)?d:new Uint8Array(B.e_(d))
u=J.fJ(C.H.gct(v),v.byteOffset+g,f)
this.b=u
this.d=u.length},
gaK(){return this.c},
gt(d){var x=this.b
return x==null?0:x.length-this.c},
ghc(){var x=this.c,w=this.d
w===$&&B.h()
return x>=w},
hw(d){this.c=d},
eD(){this.c=0},
Rj(d){var x,w=this,v=w.c
if(d>=v)w.c=0
else{x=w.d
x===$&&B.h()
if(d<=v-x)w.c=x
else w.c=v-d}},
arU(){return this.Rj(1)},
dR(d,e){var x,w=this,v=w.d
v===$&&B.h()
x=w.c
if(e>=v-x)w.c=v
else if(e<=-x)w.c=0
else w.c=x+e},
h(d,e){return this.b[this.c+e]},
rb(d,e,f){var x,w=this,v=w.b
if(v==null)return A.ix(B.c([],y.t),D.ae,null,null)
if(f==null)f=w.c
if(e==null){x=w.d
x===$&&B.h()
e=x-f}return A.ix(v,w.a,e,f)},
j7(d,e){return this.rb(null,d,e)},
a5m(d){return this.rb(null,null,d)},
eo(){var x=this.b
x.toString
return x[this.c++]},
HU(d){var x,w,v=this,u=v.b
if(u==null||d>u.length-v.c)return null
x=v.c
w=B.fg(u,x,x+d)
v.c+=d
return w},
ou(d,e,f){var x,w,v,u=this.b
if(u==null)return 0
x=u.length
w=this.c
v=x-w
v=f>v?v:f
if(v<=0)return 0
C.H.d2(d,e,e+v,u,w)
this.c+=v
return v},
dm(){var x,w,v,u,t=this,s=t.b
if(s==null)return new Uint8Array(0)
x=t.gt(0)
w=s.length
v=t.c
u=w-v
if(x<0||x>u)x=u
if(v<0)throw B.x(B.f_(v,0,w,"position",null))
return J.fJ(C.H.gct(s),t.b.byteOffset+t.c,x)}}
A.a8I.prototype={
HU(d){return null},
a2h(d){return this.j7(d,this.gaK())},
fG(){var x=this.eo(),w=this.eo()
if(this.a===D.fQ)return(x<<8|w)>>>0
return(w<<8|x)>>>0},
f_(){var x=this,w=x.eo(),v=x.eo(),u=x.eo(),t=x.eo()
if(x.a===D.fQ)return(w<<24|v<<16|u<<8|t)>>>0
return(t<<24|u<<16|v<<8|w)>>>0},
ns(){var x=this,w=x.eo(),v=x.eo(),u=x.eo(),t=x.eo(),s=x.eo(),r=x.eo(),q=x.eo(),p=x.eo()
if(x.a===D.fQ)return(C.e.cV(w,56)|C.e.cV(v,48)|C.e.cV(u,40)|C.e.cV(t,32)|s<<24|r<<16|q<<8|p)>>>0
return(C.e.cV(p,56)|C.e.cV(q,48)|C.e.cV(r,40)|C.e.cV(s,32)|t<<24|u<<16|v<<8|w)>>>0},
fk(d){var x=this,w=x.j7(d,x.gaK())
x.hw(x.gaK()+w.gt(w))
return w},
arn(d,e){return new A.aNR(e).$1(this.fk(d).dm())},
a2z(d){return this.arn(d,!0)}}
A.te.prototype={
hB(){},
hV(){return J.fJ(C.H.gct(this.c),this.c.byteOffset,this.b)},
tQ(d){var x,w=this.c
if(d>w.length){x=new Uint8Array(d)
C.H.ex(x,0,this.b,w)
this.c=x}},
b4(d){var x,w,v=this
if(v.b===v.c.length)v.aIR()
x=v.c
w=v.b++
x.$flags&2&&B.C(x)
x[w]=d},
kW(d,e){var x,w,v,u,t=this
if(e==null)e=d.length
while(x=t.b,w=x+e,v=t.c,u=v.length,w>u)t.JW(w-u)
C.H.ex(v,x,w,d)
t.b+=e},
ds(d){return this.kW(d,null)},
w9(d){var x,w,v,u,t,s=this
if(d instanceof A.hY){x=d.gt(0)
while(w=s.b,v=w+x,u=s.c,t=u.length,v>t)s.JW(v-t)
t=d.b
if(t!=null)C.H.d2(u,w,v,t,d.c)
s.b+=x
return}if(y.T.b(d)){s.ds(d.dm())
return}s.tQ(s.b+d.gt(d))
A.ecU(d,s)},
S1(d,e){var x,w,v,u,t,s,r,q,p,o=this
while(x=o.b,w=x+e,v=o.c,u=v.length,w>u)o.JW(w-u)
t=x-d
if(d>=e)C.H.d2(v,x,w,v,t)
else for(u=v.$flags|0,s=t;x<w;x=r,s=q){r=x+1
q=s+1
p=v[s]
u&2&&B.C(v)
v[x]=p}o.b+=e},
l1(d,e){var x=this
if(d<0)d=x.b+d
if(e==null)e=x.b
else if(e<0)e=x.b+e
return J.fJ(C.H.gct(x.c),x.c.byteOffset+d,e-d)},
ra(d){return this.l1(d,null)},
JW(d){var x,w=this.c,v=w.length,u=v+(d==null?1:d),t=v===0?32768:v*2
if(t<u)t=u
x=new Uint8Array(t)
C.H.ex(x,0,this.b,w)
this.c=x},
aIR(){return this.JW(null)},
gt(d){return this.b}}
A.nb.prototype={
mO(d,e,f){this.ds(B.fg(d,e,f))},
tQ(d){},
hH(d){var x=this,w=d&255,v=d>>>8&255
if(x.a===D.fQ){x.b4(v)
x.b4(w)}else{x.b4(w)
x.b4(v)}},
fA(d){var x=this,w=d&255
if(x.a===D.fQ){x.b4(C.e.aW(d,24)&255)
x.b4(C.e.aW(d,16)&255)
x.b4(C.e.aW(d,8)&255)
x.b4(w)}else{x.b4(w)
x.b4(C.e.aW(d,8)&255)
x.b4(C.e.aW(d,16)&255)
x.b4(C.e.aW(d,24)&255)}},
nx(d){var x,w=this
if((d&9223372036854776e3)>>>0!==0){d=(d^9223372036854776e3)>>>0
x=128}else x=0
if(w.a===D.fQ){w.b4(x|C.e.aW(d,56)&255)
w.b4(C.e.aW(d,48)&255)
w.b4(C.e.aW(d,40)&255)
w.b4(C.e.aW(d,32)&255)
w.b4(C.e.aW(d,24)&255)
w.b4(C.e.aW(d,16)&255)
w.b4(C.e.aW(d,8)&255)
w.b4(d&255)
return}w.b4(d&255)
w.b4(C.e.aW(d,8)&255)
w.b4(C.e.aW(d,16)&255)
w.b4(C.e.aW(d,24)&255)
w.b4(C.e.aW(d,32)&255)
w.b4(C.e.aW(d,40)&255)
w.b4(C.e.aW(d,48)&255)
w.b4(x|C.e.aW(d,56)&255)},
S1(d,e){var x,w=this
for(x=-d;e>d;){w.ds(w.ra(x))
e-=d}if(e===d)w.ds(w.ra(x))
else w.ds(w.l1(x,e-d))},
hV(){return this.l1(0,this.gt(this))}}
A.biK.prototype={
eD(){C.aJ.ix(this.a,0,D.dcR)
this.e=this.d=0},
kU(d,e,f){var x,w,v,u,t,s,r=this
if(f<=0)return
r.e+=f
x=e+f
w=r.d
if(w>0){v=64-w
if(f<v)v=f
u=r.c
C.H.d2(u,w,w+v,d,e)
t=e+v
if((r.d+=v)<64)return
r.M3(u,0,64)
r.d=0}else t=e
s=t+((x-t&4294967232)>>>0)
r.M3(d,t,s)
w=x-s
C.H.d2(r.c,0,w,d,s)
r.d=w},
y5(d,e){var x,w,v,u,t,s,r=this,q=r.c,p=r.d,o=p+1
q.$flags&2&&B.C(q)
q[p]=128
if(o>56){C.H.ea(q,o,64,0)
r.M3(q,0,64)
p=0}else p=o
C.H.ea(q,p,56,0)
x=r.e*8
for(w=63;w>=56;--w){q[w]=C.e.S(x,256)
x=C.e.a6(x,256)}r.M3(q,0,64)
for(v=r.a,u=d.$flags|0,w=0;w<5;++w){t=v[w]
s=e+4*w
u&2&&B.C(d)
d[s]=t>>>24
d[s+1]=t>>>16&255
d[s+2]=t>>>8&255
d[s+3]=t&255}r.eD()},
Y9(d){C.aJ.ix(this.a,0,d)
this.d=0
this.e=64},
M3(d,e,f){var x,w,v,u,t,s,r,q=this.b
for(x=q.$flags|0;e<f;e+=64){for(w=0;w<16;++w){v=e+4*w
u=d[v]
t=d[v+1]
s=d[v+2]
r=d[v+3]
x&2&&B.C(q)
q[w]=(u<<24|t<<16|s<<8|r)>>>0}this.a8R()}},
a8R(){var x,w,v,u,t,s,r,q,p,o=this.a,n=this.b
for(x=n.$flags|0,w=16;w<80;++w){v=n[w-3]^n[w-8]^n[w-14]^n[w-16]
x&2&&B.C(n)
n[w]=(v<<1|v>>>31)>>>0}u=o[0]
t=o[1]
s=o[2]
r=o[3]
q=o[4]
for(p=u,w=0;w<20;w+=5){q=q+1518500249+n[w]+((r^t&(s^r))>>>0)+((p<<5|p>>>27)>>>0)>>>0
t=(t<<30|t>>>2)>>>0
r=r+1518500249+n[w+1]+((s^p&(t^s))>>>0)+((q<<5|q>>>27)>>>0)>>>0
p=(p<<30|p>>>2)>>>0
s=s+1518500249+n[w+2]+((t^q&(p^t))>>>0)+((r<<5|r>>>27)>>>0)>>>0
q=(q<<30|q>>>2)>>>0
t=t+1518500249+n[w+3]+((p^r&(q^p))>>>0)+((s<<5|s>>>27)>>>0)>>>0
r=(r<<30|r>>>2)>>>0
p=p+1518500249+n[w+4]+((q^s&(r^q))>>>0)+((t<<5|t>>>27)>>>0)>>>0
s=(s<<30|s>>>2)>>>0}for(w=20;w<40;w+=5){q=q+1859775393+n[w]+((t^s^r)>>>0)+((p<<5|p>>>27)>>>0)>>>0
t=(t<<30|t>>>2)>>>0
r=r+1859775393+n[w+1]+((p^t^s)>>>0)+((q<<5|q>>>27)>>>0)>>>0
p=(p<<30|p>>>2)>>>0
s=s+1859775393+n[w+2]+((q^p^t)>>>0)+((r<<5|r>>>27)>>>0)>>>0
q=(q<<30|q>>>2)>>>0
t=t+1859775393+n[w+3]+((r^q^p)>>>0)+((s<<5|s>>>27)>>>0)>>>0
r=(r<<30|r>>>2)>>>0
p=p+1859775393+n[w+4]+((s^r^q)>>>0)+((t<<5|t>>>27)>>>0)>>>0
s=(s<<30|s>>>2)>>>0}for(w=40;w<60;w+=5){q=q+2400959708+n[w]+((t&s|r&(t|s))>>>0)+((p<<5|p>>>27)>>>0)>>>0
t=(t<<30|t>>>2)>>>0
r=r+2400959708+n[w+1]+((p&t|s&(p|t))>>>0)+((q<<5|q>>>27)>>>0)>>>0
p=(p<<30|p>>>2)>>>0
s=s+2400959708+n[w+2]+((q&p|t&(q|p))>>>0)+((r<<5|r>>>27)>>>0)>>>0
q=(q<<30|q>>>2)>>>0
t=t+2400959708+n[w+3]+((r&q|p&(r|q))>>>0)+((s<<5|s>>>27)>>>0)>>>0
r=(r<<30|r>>>2)>>>0
p=p+2400959708+n[w+4]+((s&r|q&(s|r))>>>0)+((t<<5|t>>>27)>>>0)>>>0
s=(s<<30|s>>>2)>>>0}for(w=60;w<80;w+=5){q=q+3395469782+n[w]+((t^s^r)>>>0)+((p<<5|p>>>27)>>>0)>>>0
t=(t<<30|t>>>2)>>>0
r=r+3395469782+n[w+1]+((p^t^s)>>>0)+((q<<5|q>>>27)>>>0)>>>0
p=(p<<30|p>>>2)>>>0
s=s+3395469782+n[w+2]+((q^p^t)>>>0)+((r<<5|r>>>27)>>>0)>>>0
q=(q<<30|q>>>2)>>>0
t=t+3395469782+n[w+3]+((r^q^p)>>>0)+((s<<5|s>>>27)>>>0)>>>0
r=(r<<30|r>>>2)>>>0
p=p+3395469782+n[w+4]+((s^r^q)>>>0)+((t<<5|t>>>27)>>>0)>>>0
s=(s<<30|s>>>2)>>>0}o.$flags&2&&B.C(o)
o[0]=u+p
o[1]=o[1]+t
o[2]=o[2]+s
o[3]=o[3]+r
o[4]=o[4]+q}}
A.aNb.prototype={
aAf(d){var x,w,v,u=this,t=new Uint8Array(64),s=d.length
if(s>64){x=u.a
x.kU(d,0,s)
x.y5(t,0)}else C.H.ex(t,0,s,d)
for(w=0;w<64;++w)t[w]=t[w]^54
s=u.a
s.kU(t,0,64)
x=u.b
v=s.a
C.aJ.ix(x,0,v)
for(w=0;w<64;++w)t[w]=t[w]^106
s.eD()
s.kU(t,0,64)
C.aJ.ix(u.c,0,v)
s.Y9(x)},
y5(d,e){var x=this,w=x.a,v=x.d
w.y5(v,0)
w.Y9(x.c)
w.kU(v,0,20)
w.y5(d,e)
w.Y9(x.b)}}
A.biL.prototype={
eD(){C.aJ.ix(this.a,0,C.NN)
this.e=this.d=0},
kU(d,e,f){var x,w,v,u,t,s,r=this
if(f<=0)return
r.e+=f
x=e+f
w=r.d
if(w>0){v=64-w
if(f<v)v=f
u=r.c
C.H.d2(u,w,w+v,d,e)
t=e+v
if((r.d+=v)<64)return
r.Ue(u,0,64)
r.d=0}else t=e
s=t+((x-t&4294967232)>>>0)
r.Ue(d,t,s)
w=x-s
C.H.d2(r.c,0,w,d,s)
r.d=w},
anQ(){var x,w,v,u,t=this,s=t.d,r=s<56?64:128,q=new Uint8Array(r)
C.H.ex(q,0,s,t.c)
q[t.d]=128
x=t.e*8
for(w=r-1,s=r-8;w>=s;--w){q[w]=C.e.S(x,256)
x=C.e.a6(x,256)}t.Ue(q,0,r)
v=new Uint8Array(32)
for(s=t.a,w=0;w<8;++w){u=s[w]
r=4*w
v[r]=u>>>24
v[r+1]=u>>>16&255
v[r+2]=u>>>8&255
v[r+3]=u&255}t.eD()
return v},
Ue(a3,a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this.a,a2=this.b
for(x=a1.$flags|0,w=a2.$flags|0;a4<a5;a4+=64){for(v=0;v<16;++v){u=a4+4*v
t=a3[u]
s=a3[u+1]
r=a3[u+2]
q=a3[u+3]
w&2&&B.C(a2)
a2[v]=(t<<24|s<<16|r<<8|q)>>>0}for(v=16;v<64;++v){p=a2[v-15]
o=a2[v-2]
t=a2[v-16]
s=a2[v-7]
w&2&&B.C(a2)
a2[v]=t+(((p>>>7|p<<25)^(p>>>18|p<<14)^p>>>3)>>>0)+s+(((o>>>17|o<<15)^(o>>>19|o<<13)^o>>>10)>>>0)}n=a1[0]
m=a1[1]
l=a1[2]
k=a1[3]
j=a1[4]
i=a1[5]
h=a1[6]
g=a1[7]
for(f=n,v=0;v<64;++v,g=h,h=i,i=j,j=d,k=l,l=m,m=f,f=a0){e=g+(((j>>>6|j<<26)^(j>>>11|j<<21)^(j>>>25|j<<7))>>>0)+((h^j&(i^h))>>>0)+C.L6[v]+a2[v]>>>0
d=k+e>>>0
a0=e+(((f>>>2|f<<30)^(f>>>13|f<<19)^(f>>>22|f<<10))>>>0)+((f&(m|l)|m&l)>>>0)>>>0}x&2&&B.C(a1)
a1[0]=n+f
a1[1]=a1[1]+m
a1[2]=a1[2]+l
a1[3]=a1[3]+k
a1[4]=a1[4]+j
a1[5]=a1[5]+i
a1[6]=a1[6]+h
a1[7]=a1[7]+g}}}
var z=a.updateTypes(["~()"])
A.aAw.prototype={
$1(d){var x,w,v=this.c,u=v.cx
u===$&&B.h()
x=u[this.a.a+d]
u=this.b
w=u.c
v=v.go
v===$&&B.h()
v=v[x]
u.c=w+v[0]
u.b=u.b+v[1]
u.a=u.a+v[2]},
$S:16}
A.aAx.prototype={
$1(d){var x,w=this.c,v=w.fy
v===$&&B.h()
v=v[this.a.a]
w=w.cx
w===$&&B.h()
w=w[this.b.a+d]
x=v[w]
v.$flags&2&&B.C(v)
v[w]=x+1},
$S:16}
A.aAv.prototype={
$1(d){var x,w=this,v=w.c,u=v.cx
u===$&&B.h()
x=u[w.b.a+d]
w.a.a=x
v=v.c
v===$&&B.h()
v.jq(w.d[x],w.e[x])},
$S:16}
A.aAm.prototype={
$1(d){var x,w,v,u,t,s,r=this.a,q=r[d]
for(x=this.b,w=r.$flags|0,v=d;u=x[q],t=C.e.aW(v,1),s=r[t],u<x[s];v=t){w&2&&B.C(r)
r[v]=s}w&2&&B.C(r)
r[v]=q},
$S:16}
A.aAk.prototype={
$1(d){var x,w,v,u,t,s,r,q=this.b,p=q[d]
for(x=q.$flags|0,w=this.c,v=this.a.a,u=d;;u=t){t=u<<1>>>0
if(t>v)break
if(t<v&&w[q[t+1]]<w[q[t]])++t
s=w[p]
r=q[t]
if(s<w[r])break
x&2&&B.C(q)
q[u]=r}x&2&&B.C(q)
q[u]=p},
$S:16}
A.aAn.prototype={
$1(d){return(d&4294967040)>>>0},
$S:26}
A.aAj.prototype={
$1(d){return d&255},
$S:26}
A.aAl.prototype={
$2(d,e){return d>e?d:e},
$S:23}
A.aAi.prototype={
$2(d,e){var x=this.a,w=this.c
return(x.$1(d)+x.$1(e)|1+this.b.$2(w.$1(d),w.$1(e)))>>>0},
$S:23}
A.aAf.prototype={
$1(d){var x=this.a,w=C.e.aW(d,5),v=(x[w]|1<<(d&31))>>>0
x.$flags&2&&B.C(x)
x[w]=v
return v},
$S:26}
A.aAd.prototype={
$1(d){var x=this.a,w=d>>>5,v=(x[w]&~(1<<(d&31)))>>>0
x.$flags&2&&B.C(x)
x[w]=v
return v},
$S:26}
A.aAe.prototype={
$1(d){return(this.a[C.e.aW(d,5)]&1<<(d&31))>>>0!==0},
$S:17}
A.aAh.prototype={
$1(d){return this.a[C.e.aW(d,5)]},
$S:26}
A.aAg.prototype={
$1(d){return(d&31)!==0},
$S:17}
A.aAb.prototype={
$2(d,e){var x=this.b,w=this.a,v=w.a
x.$flags&2&&B.C(x)
x[v]=d
x=this.c
x.$flags&2&&B.C(x)
x[v]=e
w.a=v+1},
$S:185}
A.aAa.prototype={
$2(d,e){return d<e?d:e},
$S:23}
A.aAc.prototype={
$3(d,e,f){var x,w,v,u
for(x=this.a,w=x.$flags|0;f>0;){v=x[d]
u=x[e]
w&2&&B.C(x)
x[d]=u
x[e]=v;++d;++e;--f}},
$S:192}
A.aAu.prototype={
$1(d){var x=this.a.ay
x===$&&B.h()
return x[d+1<<8>>>0]-x[d<<8>>>0]},
$S:26}
A.aAs.prototype={
$3(d,e,f){var x=this,w=x.b,v=x.a,u=v.a
w.$flags&2&&B.C(w)
w[u]=d
w=x.c
w.$flags&2&&B.C(w)
w[u]=e
w=x.d
w.$flags&2&&B.C(w)
w[u]=f
v.a=u+1},
$S:192}
A.aAo.prototype={
$3(d,e,f){var x
if(d>e){x=e
e=d
d=x}if(e>f)e=d>f?d:f
return e},
$S:1135}
A.aAt.prototype={
$3(d,e,f){var x,w,v,u
for(x=this.a,w=x.$flags|0;f>0;){v=x[d]
u=x[e]
w&2&&B.C(x)
x[d]=u
x[e]=v;++d;++e;--f}},
$S:192}
A.aAp.prototype={
$2(d,e){return d<e?d:e},
$S:23}
A.aAq.prototype={
$1(d){return this.a[d]-this.b[d]},
$S:26}
A.aAr.prototype={
$2(d,e){var x=this.a,w=x[d],v=x[e]
x.$flags&2&&B.C(x)
x[d]=v
x[e]=w
x=this.b
w=x[d]
v=x[e]
x.$flags&2&&B.C(x)
x[d]=v
x[e]=w
x=this.c
w=x[d]
v=x[e]
x.$flags&2&&B.C(x)
x[d]=v
x[e]=w},
$S:185}
A.bv9.prototype={
$0(){var x=this.a
x.x=x.w=null},
$S:1}
A.bv8.prototype={
$1(d){return d>127},
$S:17}
A.aNR.prototype={
$1(d){var x,w,v
try{x=this.a?C.hz.cA(d):B.pd(d,0,null)
return x}catch(w){v=B.pd(d,0,null)
return v}},
$S:1136};(function installTearOffs(){var x=a._instance_0u
var w
x(w=A.a3g.prototype,"gCY","oL",0)
x(w,"gBy","qA",0)
x(w=A.ahK.prototype,"gCY","oL",0)
x(w,"gBy","qA",0)
x(w=A.ahP.prototype,"gCY","oL",0)
x(w,"gBy","qA",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.pg,B.Dj)
x(A.An,B.u)
w(B.at,[A.kC,A.aBD,A.aA9,A.ap_,A.aho,A.atN,A.bzb,A.aun,A.chD,A.bv7,A.bva,A.a8I,A.nb,A.bv3,A.Vm,A.aEh,A.pq,A.bNW,A.c6q,A.Vp,A.Vq,A.bvw,A.bvx,A.cVg,A.bvC,A.bvG,A.bvF,A.bvE,A.bvJ,A.bvI,A.bvH,A.bvL,A.bvS,A.bvK,A.bvM,A.bvO,A.bvP,A.bvT,A.bvU,A.bvV,A.a_y,A.bvX,A.ahU,A.ahQ,A.a4u,A.wy,A.buU,A.ayb,A.ayc,A.a4t,A.a7v,A.biK,A.aNb,A.biL])
w(B.wh,[A.uv,A.buf,A.JQ,A.a3I])
x(A.aCk,B.a3H)
w(A.aCk,[A.a3g,A.ahK,A.ahP])
w(B.iP,[A.aAw,A.aAx,A.aAv,A.aAm,A.aAk,A.aAn,A.aAj,A.aAf,A.aAd,A.aAe,A.aAh,A.aAg,A.aAc,A.aAu,A.aAs,A.aAo,A.aAt,A.aAq,A.bv8,A.aNR])
w(B.ld,[A.aAl,A.aAi,A.aAb,A.aAa,A.aAp,A.aAr])
x(A.bv9,B.mL)
w(A.a8I,[A.bza,A.hY])
w(A.nb,[A.ai7,A.CU,A.te])
x(A.chC,A.bv3)
x(A.mG,B.dV)
w(A.mG,[A.ahT,A.ahS,A.ahW,A.ahV,A.ahZ])
x(A.nO,A.a7v)})()
B.u3(b.typeUniverse,JSON.parse('{"pg":{"c0":["1"],"z":["1"],"c_":["1"],"u":["1"],"c0.E":"1","u.E":"1"},"An":{"u":["kC"],"u.E":"kC"},"ai7":{"nb":[]},"ahT":{"dV":[],"d7":[]},"ahS":{"dV":[],"d7":[]},"ahW":{"dV":[],"d7":[]},"ahV":{"dV":[],"d7":[]},"ahZ":{"dV":[],"d7":[]},"mG":{"dV":[],"d7":[]},"CU":{"nb":[]},"te":{"nb":[]}}'))
var y=(function rtii(){var x=B.a7
return{J:x("x1"),Y:x("dV"),T:x("PH"),k:x("PL"),_:x("F<nb>"),s:x("F<ap_>"),a:x("F<atN>"),m:x("F<aun>"),t:x("F<l>"),G:x("tl"),c:x("tF"),y:x("yX"),p:x("i5"),x:x("ahM")}})();(function constants(){var x=a.makeConstList
D.ae=new A.a3I(0,"littleEndian")
D.fQ=new A.a3I(1,"bigEndian")
D.Dg=new A.chC()
D.dw=new A.uv(0,"none")
D.eT=new A.uv(1,"deflate")
D.jW=new A.uv(2,"bzip2")
D.h_=new A.uv(3,"zstd")
D.iF=new A.uv(4,"lzma")
D.iG=new A.uv(5,"xz")
D.yt=x([0,1,2,4],y.t)
D.cv2=x([1,4,8],y.t)
D.cv6=x([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],y.t)
D.cvg=x([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,16,17,17,18,18,19,19,20,20,20,20,21,21,21,21,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24],y.t)
D.cvM=x([0,1,2,3,4,5,6,7,8,10,12,14,16,20,24,28,32,40,48,56,64,80,96,112,128,160,192,224,0],y.t)
D.cvP=x([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],y.t)
D.Jp=x([35,31,52],y.t)
D.cxa=x([43,11,5,1],y.t)
D.cyq=x([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,2,2,3,3,4,4,5,7,8,9,10,11,12,13,14,15,16],y.t)
D.JR=x([66,90,104],y.t)
D.cB4=x([8,9,10,10],y.t)
D.cBF=x([0,1,2,3,4,6,8,12,16,24,32,48,64,96,128,192,256,384,512,768,1024,1536,2048,3072,4096,6144,8192,12288,16384,24576],y.t)
D.cC2=x([9,8,9],y.t)
D.cCY=x([0,473195,504333,520860,55e4,7e5,75e4,83e4],y.t)
D.cDB=x([0,1,2,3,4,4,5,5,6,6,6,6,7,7,7,7,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,0,0,16,17,18,18,19,19,20,20,20,20,21,21,21,21,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29],y.t)
D.cHh=x([0,0,0,0,0,0,0,0],y.t)
D.cHt=x([0,1,2,3,4,5,6,7,8,8,9,9,10,10,11,11,12,12,12,12,13,13,13,13,14,14,14,14,15,15,15,15,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,18,18,18,18,18,18,18,18,19,19,19,19,19,19,19,19,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28],y.t)
D.La=x([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],y.t)
D.yF=x([1,2,4,8,16,32,64,128,256,512,1024,2048,4096,8192,16384,32768,65536,131072,262144,524288,1048576,2097152,4194304,8388608,16777216,33554432,67108864,134217728,268435456,536870912,1073741824,2147483648,4294967296],y.t)
D.cJ1=x([1,1,1,1,1,1,2,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,-1,-1,-1,-1,-1],y.t)
D.cLb=x([12,8,140,8,76,8,204,8,44,8,172,8,108,8,236,8,28,8,156,8,92,8,220,8,60,8,188,8,124,8,252,8,2,8,130,8,66,8,194,8,34,8,162,8,98,8,226,8,18,8,146,8,82,8,210,8,50,8,178,8,114,8,242,8,10,8,138,8,74,8,202,8,42,8,170,8,106,8,234,8,26,8,154,8,90,8,218,8,58,8,186,8,122,8,250,8,6,8,134,8,70,8,198,8,38,8,166,8,102,8,230,8,22,8,150,8,86,8,214,8,54,8,182,8,118,8,246,8,14,8,142,8,78,8,206,8,46,8,174,8,110,8,238,8,30,8,158,8,94,8,222,8,62,8,190,8,126,8,254,8,1,8,129,8,65,8,193,8,33,8,161,8,97,8,225,8,17,8,145,8,81,8,209,8,49,8,177,8,113,8,241,8,9,8,137,8,73,8,201,8,41,8,169,8,105,8,233,8,25,8,153,8,89,8,217,8,57,8,185,8,121,8,249,8,5,8,133,8,69,8,197,8,37,8,165,8,101,8,229,8,21,8,149,8,85,8,213,8,53,8,181,8,117,8,245,8,13,8,141,8,77,8,205,8,45,8,173,8,109,8,237,8,29,8,157,8,93,8,221,8,61,8,189,8,125,8,253,8,19,9,275,9,147,9,403,9,83,9,339,9,211,9,467,9,51,9,307,9,179,9,435,9,115,9,371,9,243,9,499,9,11,9,267,9,139,9,395,9,75,9,331,9,203,9,459,9,43,9,299,9,171,9,427,9,107,9,363,9,235,9,491,9,27,9,283,9,155,9,411,9,91,9,347,9,219,9,475,9,59,9,315,9,187,9,443,9,123,9,379,9,251,9,507,9,7,9,263,9,135,9,391,9,71,9,327,9,199,9,455,9,39,9,295,9,167,9,423,9,103,9,359,9,231,9,487,9,23,9,279,9,151,9,407,9,87,9,343,9,215,9,471,9,55,9,311,9,183,9,439,9,119,9,375,9,247,9,503,9,15,9,271,9,143,9,399,9,79,9,335,9,207,9,463,9,47,9,303,9,175,9,431,9,111,9,367,9,239,9,495,9,31,9,287,9,159,9,415,9,95,9,351,9,223,9,479,9,63,9,319,9,191,9,447,9,127,9,383,9,255,9,511,9,0,7,64,7,32,7,96,7,16,7,80,7,48,7,112,7,8,7,72,7,40,7,104,7,24,7,88,7,56,7,120,7,4,7,68,7,36,7,100,7,20,7,84,7,52,7,116,7,3,8,131,8,67,8,195,8,35,8,163,8,99,8,227,8],y.t)
D.cLf=x([0,5,16,5,8,5,24,5,4,5,20,5,12,5,28,5,2,5,18,5,10,5,26,5,6,5,22,5,14,5,30,5,1,5,17,5,9,5,25,5,5,5,21,5,13,5,29,5,3,5,19,5,11,5,27,5,7,5,23,5],y.t)
D.cLm=x([0,1,2,2,3,4],y.t)
D.cMi=x([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,32,33,33,34,34,35,35,36,36,36,36,37,37,37,37,38,38,38,38,38,38,38,38,39,39,39,39,39,39,39,39,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42],y.t)
D.j_=x([0,79764919,159529838,222504665,319059676,398814059,445009330,507990021,638119352,583659535,797628118,726387553,890018660,835552979,1015980042,944750013,1276238704,1221641927,1167319070,1095957929,1595256236,1540665371,1452775106,1381403509,1780037320,1859660671,1671105958,1733955601,2031960084,2111593891,1889500026,1952343757,2552477408,2632100695,2443283854,2506133561,2334638140,2414271883,2191915858,2254759653,3190512472,3135915759,3081330742,3009969537,2905550212,2850959411,2762807018,2691435357,3560074640,3505614887,3719321342,3648080713,3342211916,3287746299,3467911202,3396681109,4063920168,4143685023,4223187782,4286162673,3779000052,3858754371,3904687514,3967668269,881225847,809987520,1023691545,969234094,662832811,591600412,771767749,717299826,311336399,374308984,453813921,533576470,25881363,88864420,134795389,214552010,2023205639,2086057648,1897238633,1976864222,1804852699,1867694188,1645340341,1724971778,1587496639,1516133128,1461550545,1406951526,1302016099,1230646740,1142491917,1087903418,2896545431,2825181984,2770861561,2716262478,3215044683,3143675388,3055782693,3001194130,2326604591,2389456536,2200899649,2280525302,2578013683,2640855108,2418763421,2498394922,3769900519,3832873040,3912640137,3992402750,4088425275,4151408268,4197601365,4277358050,3334271071,3263032808,3476998961,3422541446,3585640067,3514407732,3694837229,3640369242,1762451694,1842216281,1619975040,1682949687,2047383090,2127137669,1938468188,2001449195,1325665622,1271206113,1183200824,1111960463,1543535498,1489069629,1434599652,1363369299,622672798,568075817,748617968,677256519,907627842,853037301,1067152940,995781531,51762726,131386257,177728840,240578815,269590778,349224269,429104020,491947555,4046411278,4126034873,4172115296,4234965207,3794477266,3874110821,3953728444,4016571915,3609705398,3555108353,3735388376,3664026991,3290680682,3236090077,3449943556,3378572211,3174993278,3120533705,3032266256,2961025959,2923101090,2868635157,2813903052,2742672763,2604032198,2683796849,2461293480,2524268063,2284983834,2364738477,2175806836,2238787779,1569362073,1498123566,1409854455,1355396672,1317987909,1246755826,1192025387,1137557660,2072149281,2135122070,1912620623,1992383480,1753615357,1816598090,1627664531,1707420964,295390185,358241886,404320391,483945776,43990325,106832002,186451547,266083308,932423249,861060070,1041341759,986742920,613929101,542559546,756411363,701822548,3316196985,3244833742,3425377559,3370778784,3601682597,3530312978,3744426955,3689838204,3819031489,3881883254,3928223919,4007849240,4037393693,4100235434,4180117107,4259748804,2310601993,2373574846,2151335527,2231098320,2596047829,2659030626,2470359227,2550115596,2947551409,2876312838,2788305887,2733848168,3165939309,3094707162,3040238851,2985771188],y.t)
D.cNS=x([0,1,2,3,3,4,5,5,5],y.t)
D.M3=x([23,114,69,56,80,144],y.t)
D.cTY=x([0,0,0,1,2,2,0,2,3],y.t)
D.Nn=x([1,4,13,40,121,364,1093,3280,9841,29524,88573,265720,797161,2391484],y.t)
D.cWA=x([0,2048,1792,1642,1536,1453,1386,1329,1280,1236,1197,1162,1130,1100,1073,1047,1024,1001,980,960,941,923,906,889,874,859,844,830,817,804,791,779,768,756,745,734,724,714,704,694,685,676,667,658,650,642,633,626,618,610,603,595,588,581,574,567,561,554,548,542,535,529,523,517,512,506,500,495,489,484,478,473,468,463,458,453,448,443,438,434,429,424,420,415,411,407,402,398,394,390,386,382,377,373,370,366,362,358,354,350,347,343,339,336,332,329,325,322,318,315,311,308,305,302,298,295,292,289,286,282,279,276,273,270,267,264,261,258,256,253,250,247,244,241,239,236,233,230,228,225,222,220,217,215,212,209,207,204,202,199,197,194,192,190,187,185,182,180,178,175,173,171,168,166,164,162,159,157,155,153,151,149,146,144,142,140,138,136,134,132,130,128,126,123,121,119,117,115,114,112,110,108,106,104,102,100,98,96,94,93,91,89,87,85,83,82,80,78,76,74,73,71,69,67,66,64,62,61,59,57,55,54,52,50,49,47,46,44,42,41,39,37,36,34,33,31,30,28,26,25,23,22,20,19,17,16,14,13,11,10,8,7,5,4,2,1],y.t)
D.d_i=x([0,0,0,0,0,3137339392,3214606336,3215287040,3081069667],y.t)
D.NY=x([4122539820,1601664860,2224250662,1803207698,3058150825,3396537548,2959457099,290435550,878202494,2352652240,1318576508,1793223429,973330243,3164186116,3469542436,583271503,1994290885,2233738654,2625972470,1538124490,2253797126,3792270633,688015199,2742409353,2947754647,967175142,3458667738,948168249,35565442,388163230,228194,2250290728,77237573,1569245941,2237060881,3868557632,83340916,4234173471,2191461428,1757231648,1342032005,3324319646,2222185988,2319298331,1358989346,2958444210,1775721746,3000093791,2359118361,361845948,3284930804,2881306627,3496860700,3971576721,3192448743,3984601134,880925489,3470800199,2898523772,3668038160,1707833117,2357171916,2394059127,89596893,3347682573,1154323646,2471488220,922792235,1581801233,3988648322,506341958,4251219578,694798961,3626957436,2638670227,1589361198,3763779198,98992683,2497134421,1939669920,3446673597,3063634435,1163852284,3617293044,2258416970,2269757793,953263354,1636160037,3027572335,2495343035,2752787784,1913215473,2062370688,3127584442,3503171140,970990354,2218159476,1618531592,2832111420,1928140734,566436770,2588084993,2573391383,3819929838,2869750045,2626484059,1393463014,3516550588,787909644,4114570610,3225053206,1084773638,1231965855,2620459367,2019034226,3046839456,657990850,993559927,1723830842,3562845523,1202592346,613595782,904070230,2653066841,1197807658,1183255407,1824175653,3909719058,3719076398,1501897409,1903298670,1717970162,3746563018,1346074679,2294333915,2018917641,1490360421,2902206621,393638318,3327272177,4219066530,1105815511,736223489,3403261082,1713727535,1848186987,966087493,2059431504,56491956,3258628980,1117631065,525642462,3307733672,58527753,1791698744,520824307,4099810641,3998188091,2332992217,2508243703,1005408668,3165970913,267670146,1035665674,2638409057,1329451623,1536365504,1649919355,2702489600,2338198594,3254661404,297876811,1726510654,2739688808,2342005489,3261263965,4001920762,2859858871,2321720528,3513957162,3242038435,3074726551,1841019549,3244098428,3347451935,496165105,3615916457,127973275,4128943913,1657383865,754783996,3553327833,2257345383,1147292961,635850889,2624904663,3120835316,2814604387,1320265017,1180319434,3188317168,990238154,2001623606,726954682,1201742354,701596621,1347095713,2398462687,3757825981,3796201145,1187851055,3202565684,4071553278,2174589123,897536630,3562642785,614811704,2042909667,142616200,2442310841,685413991,394451948,1324579904,1485740714,2285353222,1371316147,3244619585,3555780054,3155384842,1883992250,110942312,4150405850,3157768841,3770269867,1203849729,842355446,1325431115,2901317819,1896341117,1668966869,2293201211,3069322590,4089857643,2274997656,3263743510,2860464985,2177524687,1123853309,2295880398,916612939,218459091,2032372199,3848026476,1318966061,3204141125,1910948006,2527801873,1586620620,3213544216,3733928145,1725621640,23537158,2201706519,2267224059,3095140082,3519621220,3681970804,3851118236,2305138565,3323205566,3369774469,1611786764,1990505829,3070131886,2758398085,4129518354,2867869270,2208557420,1304130671,2217015224,104363354,4108627137,1031276533,3185984646,398355855,1539012153,151253197,1155282396,1740010218,4260436332,2792816531,3981214449,1377636356,3305455005,934976208,2630652418,2229620009,2058156881,168512375,1779708997,136369265,3792385166,410269756,3091023580,2548952775,2716852508,3006326027,467419818,500767061,3463503922,2769604024,2401843669,663823167,3641555411,2070350412,3306125979,2009103658,96919461,3816262502,1188079354,3013381850,1203070793,2470368328,2916871976,2944690934,2877098996,240841224,3949358665,1583751927,892652906,696102602,1122982766,2251140851,3545577894,3867615817,2408455849,2551993097,1036047730,4194939071,3213294581,816965985,1713479445,1894241382,3183803267,1516663662,905095401,3453704658,3082926831,3603419719,3530394006,3930995178,3369999267,1402768305,2678304754,167317068,1607796952,2739820886,4222563205,774868501,490664821,389452265,3091181249,3092942166,3204539257,2206349330,1732283107,3104804891,3183479149,2087375657,868019301,1991990831,747296149,957318426,1827958056,3286632013,2713901682,3307867152,486167433,3616452484,2751186224,931248610,680237438,1942157022,2822571460,69373494,1281056471,2642034399,228866321,2396847834,610821974,1584818087,3081352097,1280260255,2705553693,2961948930,1034407388,2058665530,3844714956,1968070962,3689369593,1902335042,2822364997,795849060,1069437662,2518551106,3480912247,4088683907,3634295530,3997033679,1248738971,3446163540,741512679,3838763366,1282958895,2571588747,1196189892,634861431,2783808267,13178289,3593910268,566409845,3652244186,1600871887,1619682465,3706925861,1610176268,1664848420,416208110,3241598432,2953098058,1489798064,1565208410,1588864221,2727232210,1658799926,2537147800,3034625060,2246364695,383905985,4188590567,2395181415,123080383,1656385069,4073495987,3422156031,2010659350,2027542480,2100018372,4015344865,3760996852,2373288210,2127362381,2847224630,3409742341,952380427,4099690385,1678283725,4098394211,2162963644,1465820520,972236021,3029248576,3923373343,2399097471,2451897349,2361762324,3132752048,1291745089,815439634,265245359,2774070252,1700946450,1112272011,2061155887,1096951059,2796463155,3096290005,843884440,3532092219,609560740,2588174718,1835577027,2064683966,793361192,1354493027,775785133,1826162467,3790242435,2306580084,833629171,564067787,864710727,990056944,2726037078,3675766673,3235616487,2362768747,1317381554,4205867269,1269186717,1087831683,531226585,2939522539,2910681374,3951889957,2791194200,3150697439,350258560,217534962,2127407915,726507855,638834932],y.t)
D.d3n=x([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,2,2,3,3,4,6,7,8,9,10,11,12,13,14,15,16],y.t)
D.f2=x([0,1996959894,3993919788,2567524794,124634137,1886057615,3915621685,2657392035,249268274,2044508324,3772115230,2547177864,162941995,2125561021,3887607047,2428444049,498536548,1789927666,4089016648,2227061214,450548861,1843258603,4107580753,2211677639,325883990,1684777152,4251122042,2321926636,335633487,1661365465,4195302755,2366115317,997073096,1281953886,3579855332,2724688242,1006888145,1258607687,3524101629,2768942443,901097722,1119000684,3686517206,2898065728,853044451,1172266101,3705015759,2882616665,651767980,1373503546,3369554304,3218104598,565507253,1454621731,3485111705,3099436303,671266974,1594198024,3322730930,2970347812,795835527,1483230225,3244367275,3060149565,1994146192,31158534,2563907772,4023717930,1907459465,112637215,2680153253,3904427059,2013776290,251722036,2517215374,3775830040,2137656763,141376813,2439277719,3865271297,1802195444,476864866,2238001368,4066508878,1812370925,453092731,2181625025,4111451223,1706088902,314042704,2344532202,4240017532,1658658271,366619977,2362670323,4224994405,1303535960,984961486,2747007092,3569037538,1256170817,1037604311,2765210733,3554079995,1131014506,879679996,2909243462,3663771856,1141124467,855842277,2852801631,3708648649,1342533948,654459306,3188396048,3373015174,1466479909,544179635,3110523913,3462522015,1591671054,702138776,2966460450,3352799412,1504918807,783551873,3082640443,3233442989,3988292384,2596254646,62317068,1957810842,3939845945,2647816111,81470997,1943803523,3814918930,2489596804,225274430,2053790376,3826175755,2466906013,167816743,2097651377,4027552580,2265490386,503444072,1762050814,4150417245,2154129355,426522225,1852507879,4275313526,2312317920,282753626,1742555852,4189708143,2394877945,397917763,1622183637,3604390888,2714866558,953729732,1340076626,3518719985,2797360999,1068828381,1219638859,3624741850,2936675148,906185462,1090812512,3747672003,2825379669,829329135,1181335161,3412177804,3160834842,628085408,1382605366,3423369109,3138078467,570562233,1426400815,3317316542,2998733608,733239954,1555261956,3268935591,3050360625,752459403,1541320221,2607071920,3965973030,1969922972,40735498,2617837225,3943577151,1913087877,83908371,2512341634,3803740692,2075208622,213261112,2463272603,3855990285,2094854071,198958881,2262029012,4057260610,1759359992,534414190,2176718541,4139329115,1873836001,414664567,2282248934,4279200368,1711684554,285281116,2405801727,4167216745,1634467795,376229701,2685067896,3608007406,1308918612,956543938,2808555105,3495958263,1231636301,1047427035,2932959818,3654703836,1088359270,936918e3,2847714899,3736837829,1202900863,817233897,3183342108,3401237130,1404277552,615818150,3134207493,3453421203,1423857449,601450431,3009837614,3294710456,1567103746,711928724,3020668471,3272380065,1510334235,755167117],y.t)
D.ctV=x([19,12,13,1,6,1,0,19,13,14,1,7,0,0,20,15,16,1,6,0,0,21,16,17,1,5,0,1,21,18,18,1,5,0,1,21,18,19,3,5,64,2,21,18,19,3,5,64,3,21,19,20,4,5,96,3,21,19,20,4,5,128,4,22,20,21,4,5,128,4,22,21,22,5,5,192,4,22,21,22,6,5,256,4,22,22,23,6,5,512,4,22,22,22,4,5,32,5,22,22,23,5,5,32,5,22,23,23,6,5,32,5,22,22,22,5,5,48,6,23,23,22,5,4,64,6,23,23,22,6,3,64,7,23,24,22,7,3,256,8,25,25,23,7,3,256,8,26,26,24,7,3,512,8,27,27,25,9,3,999,8],y.t)
D.cVM=x([18,12,13,1,5,1,0,18,13,14,1,6,0,0,18,14,14,1,5,0,1,18,16,16,1,4,0,1,18,16,17,3,5,64,2,18,17,18,5,5,64,2,18,18,19,3,5,64,3,18,18,19,4,4,96,3,18,18,19,4,4,128,4,18,18,19,5,4,128,4,18,18,19,6,4,192,4,18,18,19,5,4,12,5,18,19,19,7,4,12,5,18,18,19,4,4,16,6,18,18,19,4,3,32,6,18,18,19,6,3,128,6,18,19,19,6,3,128,7,18,19,19,8,3,256,7,18,19,19,6,3,128,8,18,19,19,8,3,256,8,18,19,19,10,3,512,8,18,19,19,12,3,512,8,18,19,19,13,3,999,8],y.t)
D.d39=x([17,12,12,1,5,1,0,17,12,13,1,6,0,0,17,13,15,1,5,0,0,17,15,16,2,5,0,1,17,17,17,2,4,0,1,17,16,17,3,4,64,2,17,16,17,3,4,64,3,17,16,17,3,4,96,4,17,16,17,4,4,128,4,17,16,17,5,4,128,4,17,16,17,6,4,192,4,17,17,17,5,4,8,5,17,18,17,7,4,12,5,17,18,17,3,4,12,6,17,18,17,4,3,32,6,17,18,17,6,3,256,6,17,18,17,6,3,128,7,17,18,17,8,3,256,7,17,18,17,10,3,512,7,17,18,17,5,3,256,8,17,18,17,7,3,512,8,17,18,17,9,3,512,8,17,18,17,11,3,999,8],y.t)
D.dvx=x([14,12,13,1,5,1,0,14,14,15,1,5,0,0,14,14,15,1,4,0,0,14,14,15,2,4,0,1,14,14,14,4,4,64,2,14,14,14,3,4,64,3,14,14,14,4,4,64,4,14,14,14,6,4,96,4,14,14,14,8,4,128,4,14,15,14,5,4,8,5,14,15,14,9,4,8,5,14,15,14,3,4,12,6,14,15,14,4,3,24,6,14,15,14,5,3,32,7,14,15,15,6,3,64,7,14,15,15,7,3,256,7,14,15,15,5,3,48,8,14,15,15,6,3,128,8,14,15,15,7,3,256,8,14,15,15,8,3,256,8,14,15,15,8,3,512,8,14,15,15,9,3,512,8,14,15,15,10,3,999,8],y.t)
D.dcL=x([D.ctV,D.cVM,D.d39,D.dvx],B.a7("F<z<l>>"))
D.dcR=x([1732584193,4023233417,2562383102,271733878,3285377520],y.t)
D.PD=x([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],y.t)
D.deA=x([4,3,2,2,2,2,2,2,2,2,2,2,2,1,1,1,2,2,2,2,2,2,2,2,2,3,2,1,1,1,1,1,-1,-1,-1,-1],y.t)
D.dfB=x([1,4,3,2,2,2,2,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,-1,-1,-1,-1,-1,-1,-1],y.t)
D.dtH=x([6,2,1,1,2,3,4,4,4,3,2],y.t)
D.dxH=x([1,0,16,0,0,0,0,0,0,0,0,0],y.t)
D.Rb=x([49,65,89,38,83,89],y.t)
D.enG=new B.zy(0,0)
D.enH=new B.zy(1,1)
D.a0z=new B.zy(3,0)
D.eQA=new A.buf(2,"crc64")
D.tf=new A.JQ(0,"none")
D.eQT=new A.JQ(1,"partial")
D.eQU=new A.JQ(2,"full")
D.nj=new A.JQ(3,"finish")})();(function staticFields(){$.rM=B.dB()
$.dcY=null})();(function lazyInitializers(){var x=a.lazyFinal
x($,"ei8","ir",()=>B.abl(0))
x($,"eic","cYI",()=>B.abl(0))
x($,"eib","dfy",()=>B.e_a(0))
x($,"eia","cYH",()=>B.cTW(0))
x($,"eHr","d0h",()=>B.ql(D.cv6))
x($,"eHq","cRg",()=>B.ql(D.La))
x($,"eHp","dzy",()=>B.ql(D.cvP))
x($,"eHo","d0g",()=>B.ql(D.PD))
x($,"eHl","d0f",()=>B.ql(D.cDB))
x($,"eHs","d0i",()=>B.ql(D.cHt))
x($,"eHn","dzx",()=>B.QV(D.cvM))
x($,"eHm","dzw",()=>B.QV(D.cBF))
x($,"eOD","cRm",()=>B.QV(D.cLb))
x($,"eOB","d0M",()=>B.QV(D.cLf))
x($,"eOC","dG3",()=>A.cW6($.cRm(),$.d0h(),257,286,15))
x($,"eOA","dG2",()=>A.cW6($.d0M(),$.cRg(),0,30,15))
x($,"eOz","dG1",()=>A.cW6(null,$.dzy(),0,19,7))
x($,"f4y","cRP",()=>B.b8T(D.cv2))
x($,"f4B","axD",()=>B.ql(D.d3n))
x($,"f4E","a2P",()=>B.ql(D.cyq))
x($,"f4x","d2k",()=>A.e6u())
x($,"f4H","cRQ",()=>A.cTV(D.deA))
x($,"f4I","cRR",()=>A.cTV(D.dfB))
x($,"f4J","cRS",()=>A.cTV(D.cJ1))
x($,"f4A","d2l",()=>B.ql(D.cvg))
x($,"f4D","d2m",()=>B.ql(D.cMi))
x($,"eUt","d1i",()=>B.QV(D.cWA))
x($,"f03","cRD",()=>A.db0(!0))
x($,"f04","cRE",()=>A.db0(!1))
x($,"f_i","dQa",()=>A.db_(!0))
x($,"f_j","dQb",()=>A.db_(!1))
x($,"eGO","axl",()=>A.e5s(0,0))})()};
(a=>{a["O+DXnhmYNsg3x1F2O1f/nM9bzOQ="]=a.current})($__dart_deferred_initializers__);