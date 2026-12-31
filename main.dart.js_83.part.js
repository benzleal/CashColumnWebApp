((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={pw:function pw(d,e){this.a=d
this.$ti=e},AO:function AO(d,e){this.a=d
this.b=e},
e2n(d,e){var x=new A.kK(d,420,C.e.a6(Date.now(),1000),0,!0)
x.ax=new A.o_(e)
x.at=new A.o_(e)
x.ay=e.length
return x},
kK:function kK(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.e=f
_.f=$
_.ax=_.at=_.Q=_.y=_.w=null
_.ay=g
_.ch=h},
uQ:function uQ(d,e){this.a=d
this.b=e},
aD8:function aD8(d){this.a=d
this.b=0
this.c=8},
a4e:function a4e(d,e,f,g){var _=this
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
cZf(){return new A.aBD()},
aBD:function aBD(){var _=this
_.b=-1
_.d=_.c=$
_.e=0
_.k1=_.id=_.go=_.fy=_.fx=_.fr=_.dy=_.dx=_.db=_.cy=_.cx=_.CW=_.ch=_.ay=_.ax=_.at=_.as=_.Q=_.z=_.y=_.x=_.w=_.r=_.f=$},
aC_:function aC_(d,e,f){this.a=d
this.b=e
this.c=f},
aC0:function aC0(d,e,f){this.a=d
this.b=e
this.c=f},
aBZ:function aBZ(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aBQ:function aBQ(d,e){this.a=d
this.b=e},
aBO:function aBO(d,e,f){this.a=d
this.b=e
this.c=f},
aBR:function aBR(){},
aBN:function aBN(){},
aBP:function aBP(){},
aBM:function aBM(d,e,f){this.a=d
this.b=e
this.c=f},
aBJ:function aBJ(d){this.a=d},
aBH:function aBH(d){this.a=d},
aBI:function aBI(d){this.a=d},
aBL:function aBL(d){this.a=d},
aBK:function aBK(){},
aBF:function aBF(d,e,f){this.a=d
this.b=e
this.c=f},
aBE:function aBE(){},
aBG:function aBG(d){this.a=d},
aBY:function aBY(d){this.a=d},
aBW:function aBW(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aBS:function aBS(){},
aBX:function aBX(d){this.a=d},
aBT:function aBT(){},
aBU:function aBU(d,e){this.a=d
this.b=e},
aBV:function aBV(d,e,f){this.a=d
this.b=e
this.c=f},
d4R(d){var x,w=B.c([],y.t)
for(x=d;x>=128;){w.push(x&127|128)
x=C.e.a6(x,128)}w.push(x)
return new Uint8Array(B.e6(w))},
aiO:function aiO(d,e,f,g,h,i){var _=this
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
aqd:function aqd(d,e){this.a=d
this.b=e},
dnb(d){var x,w,v,u="Invalid dictionary size "
if(d===0)throw B.y(A.eJ(u+d))
if(d===4294967295)return 40
x=d
w=0
for(;;){v=x&1
if(!(v===0&&x>3))break
x=x>>>1;++w}if(x!==2&&x!==3||w<11||w>30)throw B.y(A.eJ(u+d))
return(w-11<<1|v)>>>0},
bwB:function bwB(d,e){this.a=d
this.b=e},
ais:function ais(){},
av3:function av3(d,e){this.a=d
this.b=e},
diW(d){var x
if(B.M(d)<1980)x=B.al(1980,1,1,0,0,0,0)
else x=B.M(d)>2107?B.al(2107,12,31,23,59,58,0):d
return x},
djf(d){var x
if(d==null)return null
x=A.diW(d)
return((B.ma(x)<<3|B.mb(x)>>>3)&255)<<8|((B.mb(x)&7)<<5|B.CM(x)/2|0)&255},
djd(d){var x
if(d==null)return null
x=A.diW(d)
return(((B.M(x)-1980&127)<<1|B.U(x)>>>3)&255)<<8|((B.U(x)&7)<<5|B.ac(x))&255},
d1s(){return new A.bxt()},
d1t(d){return A.jl(d>=0&&d<32768?d+64:null)},
dge(d,e,f,g){var x=e.b,w=f.y==null?0:18,v=d.gaH(),u=f.y
if(u==null)u=null
else u=new A.ajb(e,u,new Uint8Array(16384),D.ag)
return new A.bxw(d,e,f,g,x-w,v,u)},
bBM:function bBM(){this.a=0},
avE:function avE(d){var _=this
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
cnT:function cnT(d,e){var _=this
_.a=d
_.d=_.c=_.b=$
_.e=e},
bxt:function bxt(){var _=this
_.a=$
_.c=_.b=null
_.e=$
_.x=_.w=null},
bxv:function bxv(d,e,f){this.a=d
this.b=e
this.c=f},
bxu:function bxu(){},
bxw:function bxw(d,e,f,g,h,i,j){var _=this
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
bBL:function bBL(d,e,f){var _=this
_.b=d
_.d=_.c=0
_.e=e
_.a=f},
ajb:function ajb(d,e,f,g){var _=this
_.b=d
_.c=e
_.d=f
_.f=_.e=0
_.a=g},
bxp:function bxp(){},
W8:function W8(d){this.a=d
this.c=this.b=0},
cnS:function cnS(){},
dbi(d,e,f,g,h){var x=A.d1S(),w=A.d1S(),v=A.d1S(),u=new Uint16Array(16),t=new Uint32Array(573),s=new Uint8Array(573)
x=new A.aFY(d,g,x,w,v,u,t,s)
x.aRI(f,e,h)
x.aIL(D.nr)
return x},
dbj(d,e,f,g){var x=d[e*2],w=d[f*2]
if(x>=w)x=x===w&&g[e]<=g[f]
else x=!0
return x},
d1S(){return new A.bS4()},
ecB(d,e,f){var x,w,v,u,t,s,r,q=new Uint16Array(16)
for(x=0,w=1;w<=15;++w){x=x+f[w-1]<<1>>>0
q[w]=x}for(v=d.$flags|0,u=0;u<=e;++u){t=u*2
s=d[t+1]
if(s===0)continue
r=q[s]
q[s]=r+1
r=A.ecC(r,s)
v&2&&B.E(d)
d[t]=r}},
ecC(d,e){var x,w=0
do{x=A.nJ(d,1)
w=(w|d&1)<<1>>>0
if(--e,e>0){d=x
continue}else break}while(!0)
return A.nJ(w,1)},
dgT(d){return d<256?$.d7D()[d]:$.d7D()[256+A.nJ(d,7)]},
d2l(d,e,f,g,h){return new A.cbF(d,e,f,g,h)},
nJ(d,e){if(d>=0)return C.e.uk(d,e)
else return C.e.uk(d,e)+C.e.d_(2,(~e>>>0)+65536&65535)},
Kw:function Kw(d,e){this.a=d
this.b=e},
aFY:function aFY(d,e,f,g,h,i,j,k){var _=this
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
_.al=_.aj=_.ae=_.ac=_.H=_.be=_.aJ=_.y2=_.y1=_.xr=$},
pG:function pG(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
bS4:function bS4(){this.c=this.b=this.a=$},
cbF:function cbF(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
Wb:function Wb(d){var _=this
_.c=_.b=_.a=0
_.d=d
_.f=_.e=0
_.r=!1
_.w=32},
Wc:function Wc(d,e){var _=this
_.a=d
_.d=_.c=_.b=0
_.e=e},
dgg(c8,c9){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3=c9.b,c4=A.ebO(c9.x,c3),c5=A.dgk(),c6=A.dgk(),c7=new Uint32Array(256)
c7=new A.by9(c5,c6,c7,new Uint32Array(1024))
x=new Uint32Array(198)
w=new Uint32Array(3)
v=new Uint32Array(3)
u=new Uint32Array(3)
if(c4==null)t=null
else{t=C.e.f6(c8,c4.a)+1
s=new Uint32Array(t)
r=new Uint32Array(t)
t=new A.by6(s,r,new Uint32Array(t))}s=A.dgo(c9)?C.e.d_(1,c9.c):8
s=new Uint8Array(s)
r=$.hS()===C.cc?0:7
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
a3=J.lX(C.H.gcz(s))
a4=c9.a
a5=a4<2||a4>=4||A.byc(c9)?C.e.d_(1,c9.c):1
a5=new Uint32Array(a5)
a6=a4===1||a4>=4||A.byc(c9)?C.e.cM(1,c9.d):1
a6=new Uint32Array(a6)
a7=a4>=4
a8=a7?C.e.cM(1,c9.d-1)-1:0
if(a7)a7=2
else a7=A.byc(c9)?1:0
a9=c3<17
b0=a9?c3:17
b1=c9.w
b2=b1===3
if(b2){b3=C.e.d_(1,a9?c3:17)
a9=b3}else a9=1
a9=new Uint32Array(a9)
b3=b2?3:4
b4=A.ebQ(c9)
b5=c9.c
if(b1<4)b1=4
b6=A.K9(c9)
b7=C.e.d_(1,A.K9(c9))
b8=C.e.d_(1,A.K9(c9))
b9=C.e.d_(1,C.e.d_(1,A.K9(c9)))
c0=C.e.cM(1,A.K9(c9)-3)
c1=A.K9(c9)
c2=A.dgo(c9)?C.e.d_(1,b5):1
s=new A.bya(c9,a5,a6,b4,64-b5,b1,b6,b7,b8-1,b9-1,c0,56-b5+c1,a8,a7,b3,b0,a9,new Uint32Array(c2),s,a3,r,q,p,o,n,m,l,k,j,i,new A.bye(h,g,f,e,d,a0,a1,a2),new A.byd())
r=b2?3:4
q=new Uint8Array(c8+32)
r=r===3?3:4
B.hV(q)
r=C.e.f6(c8,r)
r=new Uint32Array((r+2)*4)
p=new Uint32Array(64)
o=new Uint32Array(32)
n=new Uint32Array(64)
m=new Int16Array(53)
l=new Uint8Array(512)
k=new Uint16Array(53)
j=new Uint32Array(54)
p=new A.byi(p,o,n,m,l,k,j,new Uint8Array(512),new A.a0q(A.K7(9,36),A.K7(9,36)),new A.a0q(A.K7(8,32),A.K7(8,32)),new A.a0q(A.K7(9,53),A.K7(9,53)))
o=C.e.aY(c8,1)
o=new Uint8Array(c8+o+1024)
n=a4===5
c3=n&&c3>=17
m=A.dne(c9)
p.Q=a4
c7.w=A.eqU(c9)
c7.x=a4===0&&c9.f>0
c7.Q=A.dne(c9)
c7.as=a4<3
c6.c=c5.c=n&&c9.r>=2
s.eI()
return new A.bxS(c7,s,new A.byg(q,r),p,new A.byf(x),o,c4,t,c3,w,v,u,m,null)},
Wd(d,e,f,g){var x=e?1:0,w=x|f<<1|g<<3
d.b6(w&255)
d.b6(w>>>8&255)
d.b6(w>>>16&255)},
ebI(d,e,f){var x,w=d[e]
for(x=e+1;x<f;++x)if(d[x]!==w)return!1
return!0},
bxS:function bxS(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
dgh(){var x=new Uint32Array(1024),w=new Uint32Array(1024)
return new A.bxT(x,w,new Uint32Array(1024))},
bxT:function bxT(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=0},
aiT:function aiT(d,e,f,g,h,i,j,k){var _=this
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
d1u:function d1u(d,e,f,g,h,i,j,k,l,m){var _=this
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
dgj(d,e,f,g,h,i){var x,w,v,u,t,s,r,q
if(f&&e<256)x=0
else if(e>=256&&e<65792)x=1
else x=e<4294967295?2:3
if(i===0)w=0
else if(i<256)w=1
else{v=i<65536?2:3
w=v}d.b6(40)
d.b6(181)
d.b6(47)
d.b6(253)
v=f?32:0
u=g?4:0
d.b6((x<<6|v|u|w)>>>0)
if(!f)d.b6(h-10<<3>>>0)
t=D.yI[w]
for(s=0;s<t;++s)d.b6(C.e.na(i,s<<3>>>0)&255)
r=x===1?e-256:e
q=x===0?1:C.e.d_(1,x)
for(s=0;s<q;++s){d.b6(C.e.S(r,256))
r=C.e.a6(r,256)}},
bxY:function bxY(d,e,f){this.a=d
this.b=e
this.c=f},
K8(d){return new A.aiX(d,null,null)},
dmv(d,a0,a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
if(a0>=a1)A.ejV()
for(x=a2.$flags|0,w=a3;w>=0;--w){x&2&&B.E(a2)
a2[w]=0}v=B.hV(d)
u=(d[a0]&15)+5
if(u>a4)A.eeT(u,a4)
t=C.e.d_(1,u)
s=t+1
r=u+1
q=a3+1
p=t
o=4
n=0
m=!1
for(;;){if(!(s>1&&n<=a3))break
if(m){for(l=0,k=3;k===3;){k=A.d37(v,a0,a1,o,2)
o+=2
l+=k}n+=l
if(n>q)A.ekO()
if(n>a3)break}j=(p<<1>>>0)-1-s
i=r-1
h=A.d37(v,a0,a1,o,i)
if(h<j){o+=i
g=h}else{g=A.d37(v,a0,a1,o,r)
if(g>=p)g-=j
o+=r}f=g-1
s-=f<0?-f:f
if(s<0)A.eiM()
x&2&&B.E(a2)
a2[n]=f;++n
m=f===0
if(s<p){if(s<=1)break
r=C.e.ghM(s)-1+1
p=C.e.cM(1,r-1)}}if(s!==1)A.eiL()
e=C.e.aY(o+7,3)
if(a0+e>a1)A.ejW()
return new A.by0(a2,n-1,u,e)},
ele(d,e,f,g,h,i){var x,w,v,u,t,s,r,q,p,o=C.e.d_(1,g)
d.b=g
x=d.a
w=$.d9L()
A.d4W(e,f,o,h,i)
for(v=i.$flags|0,u=x.$flags|0,t=0;t<o;++t){s=h[t]
r=i[s]
v&2&&B.E(i)
i[s]=r+1
q=g-w[r]
p=C.e.cM(r,q)
u&2&&B.E(x)
x[t]=(s|q<<8|p-o<<16)>>>0}},
d37(d,e,f,g,h){var x,w,v,u
if(h===0)return 0
x=e+C.e.aY(g,3)
if(x+4<=f)w=d.getUint32(x,!0)
else for(w=0,v=0;v<4;++v){u=x+v
if(u<f)w|=C.e.d_(d.getUint8(u),v<<3>>>0)}return(w>>>(g&7)&C.e.cM(1,h)-1)>>>0},
d4W(d,e,f,g,h){var x,w,v,u,t,s,r,q,p=f-1
for(x=h.$flags|0,w=g.$flags|0,v=p,u=0;u<=e;++u){t=d[u]
if(t===-1){w&2&&B.E(g)
g[v]=u;--v
x&2&&B.E(h)
h[u]=1}else{x&2&&B.E(h)
h[u]=t}}s=(f>>>1)+(f>>>3)+3
for(r=0,u=0;u<=e;++u){t=d[u]
for(q=0;q<t;++q){w&2&&B.E(g)
g[r]=u
do r=(r+s&p)>>>0
while(r>v)}}if(r!==0)A.ejY()},
ejV(){return B.a6(A.K8("Table description is empty"))},
ekO(){return B.a6(A.K8("Zero run runs past the last symbol"))},
eiM(){return B.a6(A.K8("Probabilities overshoot the table size"))},
eiL(){return B.a6(A.K8("Probabilities do not add up to the table size"))},
ejW(){return B.a6(A.K8("Table description is truncated"))},
ejY(){return B.a6(A.K8("Table spread did not return to its start"))},
eeT(d,e){return B.a6(A.K8("Accuracy log "+d+" exceeds the "+e+" allowed here"))},
by1:function by1(d){this.a=d
this.b=0},
by0:function by0(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aiX:function aiX(d,e,f){this.a=d
this.b=e
this.c=f},
d1w(d){return new A.aiW(d,null,null)},
d4U(d,e,f){var x,w,v,u
if(e<=1)return 5
x=C.e.ghM(e-1)-1-2
w=x>=0&&x<d?x:d
x=C.e.ghM(e)-1+1
v=C.e.ghM(f)-1+2
u=x<v?x:v
if(u>w)w=u
if(w<5)w=5
return w>d?d:w},
d4T(d,e,a0,a1,a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=a3?-1:1,f=C.e.uk(a0,a2)
C.e.f6(0,a0)
C.e.cM(1,62-a2-20)
x=C.e.cM(1,20-a2)
w=new A.aiY(a2,x)
w.ab5(1048576,0,0,a0)
v=C.e.cM(1,a2)
for(u=d.$flags|0,t=21-a2,s=v,r=0,q=0,p=0;p<=a1;++p){o=e[p]
if(o===a0)return!1
if(o===0){u&2&&B.E(d)
d[p]=0
continue}if(o<=f){u&2&&B.E(d)
d[p]=g;--s
continue}w.afv(o)
n=w.f
m=C.e.f6(n,x)
if(m<8){l=n-m*x
k=D.cEf[m]
j=C.e.qn(k,a2)
i=C.e.cM(k&v-1,t)
n=!0
if(l<=j)if(l===j){h=w.r
if(h<=i)n=h===i&&w.w!==0}else n=!1
if(n)++m}if(m>q){q=m
r=p}u&2&&B.E(d)
d[p]=m
s-=m}x=d[r]
if(-s>=C.e.aY(x,1))A.ejG(d,e,a0,a1,a2,g)
else{u&2&&B.E(d)
d[r]=x+s}return!0},
ejG(d,e,a0,a1,a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=2097152,g=C.e.uk(a0,a2),f=C.e.uk(a0*3,a2+1)
for(x=d.$flags|0,w=a0,v=0,u=0;u<=a1;++u){t=e[u]
if(t===0){x&2&&B.E(d)
d[u]=0}else if(t<=g){x&2&&B.E(d)
d[u]=a3;++v
w-=t}else if(t<=f){x&2&&B.E(d)
d[u]=1;++v
w-=t}else{x&2&&B.E(d)
d[u]=-2}}s=C.e.cM(1,a2)
r=s-v
if(r===0)return
if(C.e.f6(w,r)>f){f=C.e.f6(w*3,r*2)
for(u=0;u<=a1;++u)if(d[u]===-2&&e[u]<=f){x&2&&B.E(d)
d[u]=1;++v
w-=e[u]}r=s-v}s=a1+1
if(v===s){for(q=0,p=0,u=0;u<=a1;++u){o=e[u]
if(o>p){p=o
q=u}}s=d[q]
x&2&&B.E(d)
d[q]=s+r
return}if(w===0){for(u=0;r>0;){n=d[u]
if(n>0){--r
x&2&&B.E(d)
d[u]=n+1}u=C.e.S(u+1,s)}return}s=C.e.cM(1,20-a2)
m=new A.aiY(a2,s)
n=(s>>>1)-1
m.x=n
m.z=m.y=2097151
m.ab5(r*s+n,2097151,2097151,w)
for(u=0;u<=a1;++u)if(d[u]===-2){n=e[u]
l=C.e.f6(m.x,s)
m.afv(n)
k=m.z+m.w
j=m.y+m.r+C.e.a6(k,h)
m.z=C.e.S(k,h)
m.y=C.e.S(j,h)
n=m.x+(m.f+C.e.a6(j,h))
m.x=n
i=C.e.f6(n,s)-l
if(i<1)throw B.y(A.d1w("Accuracy of "+a2+" is too small for "+a1+" symbols"))
x&2&&B.E(d)
d[u]=i}return},
cXs(d,e,f,g,h){var x,w,v,u,t,s,r=C.e.cM(1,h),q=h-5,p=r+1,o=h+1,n=d.$flags|0,m=e,l=r,k=4,j=0,i=!1
for(;;){if(!(j<=g&&p>1))break
if(i){x=j
for(;;){if(!(x<=g&&f[x]===0))break;++x}if(x>g)break
for(w=j;v=w+24,x>=v;w=v){q|=C.e.cM(65535,k)
u=m+1
n&2&&B.E(d)
d[m]=q&255
m=u+1
d[u]=q>>>8&255
q=q>>>16}for(;v=w+3,x>=v;w=v){q|=C.e.cM(3,k)
k+=2}q|=C.e.cM(x-w,k)
k+=2
if(k>16){u=m+1
n&2&&B.E(d)
d[m]=q&255
m=u+1
d[u]=q>>>8&255
q=q>>>16
k-=16}j=x}x=j+1
t=f[j]
s=(l<<1>>>0)-1-p
p-=t<0?-t:t;++t
if(t>=l)t+=s
q=(q|C.e.cM(t,k))>>>0
k+=o
if(t<s)--k
i=t===1
if(p<1)throw B.y(A.d1w("Probabilities overshoot the table size"))
while(p<l){--o
l=l>>>1}if(k>16){u=m+1
n&2&&B.E(d)
d[m]=q&255
m=u+1
d[u]=q>>>8&255
q=q>>>16
k-=16}j=x}if(p!==1)throw B.y(A.d1w("Probabilities do not add up to the table"))
n&2&&B.E(d)
d[m]=q&255
d[m+1]=C.e.aY(q,8)&255
return m+C.e.aY(k+7,3)-e},
K7(d,e){var x=C.e.cM(1,d)
x=new Uint16Array(x)
return new A.by_(x,new Int32Array(e*2))},
aiW:function aiW(d,e,f){this.a=d
this.b=e
this.c=f},
by_:function by_(d,e){var _=this
_.a=d
_.b=e
_.c=0
_.d=-1},
l8(d){return new A.aj_(d,null,null)},
ebK(){var x=new Uint8Array(256),w=new Int16Array(256),v=new Uint8Array(64),u=new Uint16Array(256),t=new Uint32Array(13),s=new Uint32Array(64)
return new A.by3(x,w,v,u,t,new A.by1(s),new A.Wb(new DataView(new ArrayBuffer(0))))},
ep0(d,e,f,g,h){var x,w,v,u,t,s,r,q,p,o
if(e>=f)A.eke()
x=d[e]
w=h.a
if(x>=128){v=x-127
u=C.e.aY(v+1,1)
t=e+1
if(t+u>f)A.egi()
for(s=w.$flags|0,r=0;r<v;r+=2){q=d[t+(r>>>1)]
s&2&&B.E(w)
w[r]=q>>>4
p=r+1
if(p<v)w[p]=q&15}o=1+u}else{t=e+1
if(t+x>f)A.efI()
v=A.eiU(d,t,x,w,h)
o=1+x}A.efd(g,w,v,h.e)
return o},
eiU(d,e,f,g,h){var x,w,v,u,t,s,r,q,p,o=A.dmv(d,e,e+f,h.b,255,6),n=h.f
A.ele(n,o.a,o.b,o.c,h.c,h.d)
x=h.r
w=o.d
if(!x.Tp(d,e+w,f-w))A.ekl()
v=n.a
u=n.b
t=x.m3(u)
s=x.m3(u)
if(x.r||x.b>x.w)A.ekm()
for(n=g.$flags|0,r=0;;){if(r+2>=256)A.dkB()
q=v[t]
p=r+1
n&2&&B.E(g)
g[r]=q&255
t=(q>>>16)+x.m3(q>>>8&255)
x.a3J()
if(x.r||x.b>x.w){r=p+1
g[p]=v[s]&255
break}if(p+2>=256)A.dkB()
q=v[s]
r=p+1
g[p]=q&255
s=(q>>>16)+x.m3(q>>>8&255)
x.a3J()
if(x.r||x.b>x.w){p=r+1
g[r]=v[t]&255
r=p
break}}return r},
efd(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h
if(f<1||f>=256)A.ekn(f)
for(x=0,w=0;w<f;++w){v=e[w]
if(v>11)A.ekp(v)
if(v>0)x+=C.e.cM(1,v-1)}if(x===0)A.egC()
u=C.e.ghM(x)-1+1
if(u>11)A.ejX(u)
t=C.e.cM(1,u)
s=t-x
if(s<=0||(s&s-1)>>>0!==0)A.ekq()
r=C.e.ghM(s)
e.$flags&2&&B.E(e)
e[f]=r-1+1
q=d.c=f+1
for(r=g.$flags|0,v=12;v>=0;--v){r&2&&B.E(g)
g[v]=0}for(p=0;p<q;++p){v=e[p]
if(v>0){o=g[v]
n=C.e.cM(1,v-1)
r&2&&B.E(g)
g[v]=o+n}}m=g[1]
if(m<2||(m&1)!==0)A.eko(m)
for(l=0,v=1;v<=u;++v){k=g[v]
r&2&&B.E(g)
g[v]=l
l+=k}if(l!==t)A.ekr()
j=d.a
d.b=u
for(o=j.$flags|0,n=u+1,p=0;p<q;++p){v=e[p]
if(v===0)continue
i=(p|n-v<<8)>>>0
k=C.e.cM(1,v-1)
h=g[v]
for(w=0;w<k;++w){o&2&&B.E(j)
j[h+w]=i}r&2&&B.E(g)
g[v]=h+k}},
eke(){return B.a6(A.l8("Tree description is empty"))},
egi(){return B.a6(A.l8("Direct weights are truncated"))},
efI(){return B.a6(A.l8("Compressed weights are truncated"))},
ekl(){return B.a6(A.l8("Weight bitstream is empty or unterminated"))},
ekm(){return B.a6(A.l8("Weight bitstream lacks its two initial states"))},
dkB(){return B.a6(A.l8("Too many weights"))},
egC(){return B.a6(A.l8("Every weight is zero"))},
ekq(){return B.a6(A.l8("Weights do not complete a Huffman tree"))},
ekr(){return B.a6(A.l8("Weights do not fill the table exactly"))},
ekn(d){return B.a6(A.l8("Weight count "+d+" is out of range"))},
ekp(d){return B.a6(A.l8("Weight "+d+" exceeds the longest code allowed"))},
eko(d){return B.a6(A.l8("A complete tree needs an even count of two or more longest codes, not "+d))},
ejX(d){return B.a6(A.l8("Table log "+d+" is too large"))},
by4:function by4(d){this.a=d
this.c=this.b=0},
aj_:function aj_(d,e,f){this.a=d
this.b=e
this.c=f},
by3:function by3(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
dgk(){var x=new Uint16Array(256),w=new Uint8Array(256),v=new Uint8Array(1024),u=new Uint32Array(256),t=new Uint32Array(514),s=new Uint16Array(514),r=new Uint8Array(514),q=new Uint16Array(514),p=new Uint32Array(192),o=new Uint32Array(192),n=new Uint32Array(14),m=new Uint16Array(12)
return new A.by2(x,w,v,u,t,s,r,q,p,o,n,m,new Uint16Array(12))},
aiZ:function aiZ(d,e,f){this.a=d
this.b=e
this.c=f},
by2:function by2(d,e,f,g,h,i,j,k,l,m,n,o,p){var _=this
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
ebO(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k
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
s=A.ebN(v,x)
r=A.bxg()
q=new Int32Array(64)
p=new Int32Array(64)
o=new Uint32Array(64)
n=C.e.cM(1,t+u)
m=new Uint32Array(n)
n=new Uint32Array(n)
l=C.e.cM(1,t)
k=new A.by5(v,u,t,e,m,n,new Uint8Array(l),r,q,p,o,s)
k.ax=A.dgl(v,x,32)
return k},
ebN(d,e){return A.dgl(d,e,0)},
dgl(d,e,f){var x,w,v,u,t=d<64?d:64,s=e>0&&e<=t?t-e:0
for(x=s+e,w=f+32,v=s,u=0;v<x;++v)if(v>=f&&v<w)u=(u|C.e.cM(1,v-f))>>>0
return u},
ebL(d,e,f,g,h){return A.d4X(d,e,f,g,h)},
ebM(d,e,f,g,h){var x,w,v=0
for(;;){x=e-v
if(x>f){w=g-v
x=w>h&&d[x-1]===d[w-1]}else x=!1
if(!x)break;++v}return v},
by6:function by6(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.f=_.e=_.d=0},
byd:function byd(){var _=this
_.a=null
_.f=_.e=_.d=_.c=_.b=0},
by5:function by5(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
dnd(d){if(d<-131072)return-131072
if(d===0)return 3
return d>22?22:d},
dne(d){return d.a===5&&d.r>=2?d.r+5:6},
eqU(d){var x
if(d.a!==5)return 64
x=d.r
if(x===0)x=32
else x=x===2?16:8
return x},
d4V(d,e){var x,w,v,u,t,s,r,q,p=A.dnd(d),o=e<=262144?1:0,n=e<=131072?1:0,m=e<=16384?1:0,l=D.dhx[o+n+m]
o=p<0
x=(o?0:p)*7
w=l[x+6]
v=l[x]
u=l[x+1]
t=l[x+2]
s=6
for(;;){if(!(s<31&&C.e.d_(1,s)<e))break;++s}if(v>s)v=s
r=v+1
if(t>r)t=r
q=u-(w>=5?1:0)
if(q>v)u-=q-v
if(v<10)v=10
n=D.cQG[w]
m=l[x+3]
o=o?-p:l[x+5]
return new A.by7(n,v,t,u,m,o,D.cXs[w],l[x+4],w+1)},
by7:function by7(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l},
dgm(d,e){var x=e<256?0:6,w=e>=1024?1:0,v=e>=16384?1:0
return d+x+3+w+v},
wu(d,e,f,g,h,i){var x,w,v=h>31?1:0,u=h>4095?1:0,t=1+v+u
if(t===1){d.$flags&2&&B.E(d)
d[e]=(i|h<<3)>>>0}else{x=i|(t===2?1:3)<<2|h<<4
for(v=d.$flags|0,w=0;w<t;++w){v&2&&B.E(d)
d[e+w]=x&255
x=x>>>8}}if(i===1){v=f[g]
d.$flags&2&&B.E(d)
d[e+t]=v
return t+1}if(h>0){v=e+t
C.H.d4(d,v,v+h,f,g)}return t+h},
dgn(d,e,f,g,h,i,j){var x,w,v,u,t,s,r
if(h===3){x=f<256||j?0:1
w=10}else if(h===4){x=2
w=14}else{x=3
w=18}for(v=4+w,u=1,t=0;t<v;++t)u*=2
s=i+(x<<2>>>0)+f*16+g*u
for(v=d.$flags|0,t=0;t<h;++t){r=C.e.S(s,256)
v&2&&B.E(d)
d[e+t]=r
s=C.e.a6(s,256)}},
by9:function by9(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.r=_.f=_.e=!1
_.w=64
_.z=_.y=_.x=!1
_.Q=6
_.as=!1},
byc(d){var x=d.a
return(x===2||x===3)&&d.b<=14},
dgo(d){var x=d.a
return(x===2||x===3)&&d.b>14},
K9(d){var x=d.e
if(x<4)return 4
return x>6?6:x},
ebQ(d){var x,w=C.e.d_(1,d.e)
if(d.a>=4)return w
x=C.e.d_(1,A.K9(d))
return w<x?w:x},
DQ(d,e){var x,w,v,u,t
for(x=d.length,w=d.$flags|0,v=0;v<x;++v){u=d[v]
t=u<=e?0:u-e
w&2&&B.E(d)
d[v]=t}},
byb(d,e){var x,w,v,u,t,s
for(x=d.length,w=d.$flags|0,v=e+2,u=0;u<x;++u){t=d[u]
if(t===1)continue
s=t<v?0:t-e
w&2&&B.E(d)
d[u]=s}},
ebP(d,e,f,g,h){var x,w,v=0
for(;;){x=e-v
if(x>g){w=f-v
x=w>h&&d[x-1]===d[w-1]}else x=!1
if(!x)break;++v}return v},
bya:function bya(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v,w,x,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0){var _=this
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
d1x(d,e,f){var x,w,v,u,t,s
for(x=d.$flags|0,w=e==null,v=0,u=0;u<f;++u){t=w?0:C.e.aY(e.b[u*2]+65536-1,16)
s=t!==0?C.e.cM(1,10-t):1
x&2&&B.E(d)
d[u]=s
v+=s}return v},
d1y(d){var x,w,v
for(x=d.length,w=0,v=0;v<x;++v)w+=d[v]
return w},
bye:function bye(d,e,f,g,h,i,j,k){var _=this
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
dng(d,e,f){var x,w,v
if(e>3){x=d[1]
d.$flags&2&&B.E(d)
d[2]=x
d[1]=d[0]
d[0]=e-3
return}x=f?1:0
w=e-1+x
if(w===0)return
v=w===3?d[0]-1:d[w]
if(w>=2){x=d[1]
d.$flags&2&&B.E(d)
d[2]=x}x=d[0]
d.$flags&2&&B.E(d)
d[1]=x
d[0]=v},
eqV(d,e,f,g,h){var x,w,v,u,t,s,r,q,p,o=f.f
for(x=o.$flags|0,w=g;w<h;++w){v=w<<2>>>0
u=v+2
t=o[u]
s=o[v]===0
if(t<=3){r=t-1
q=r+(s?1:0)
p=q===3?e[0]-1:e[q]
q=r+(s?1:0)
if((q===3?d[0]-1:d[q])!==p){x&2&&B.E(o)
o[u]=p+3}}A.dng(d,o[u],s)
A.dng(e,t,s)}},
byf:function byf(d){var _=this
_.a=d
_.b=0
_.f=_.e=_.d=_.c=$},
dnf(d){return d<64?$.d9M()[d]:A.MR(d)+19},
d4S(d){return d<128?$.d9N()[d]:A.MR(d)+36},
d1z(d,e,f,g,h,i,j,k){var x,w,v,u,t,s
for(x=0,w=0;w<=f;++w)if(e[w]!==0)x=w
if(d===1)v=0
else if(d===0)v=A.dgq(h,i,e,x)
else{u=A.dgp(g.r?g.b:g.a,e,x)
if(u<0)return k*10
v=C.e.aY(u,8)}for(t=j==null,w=0;w<=x;++w){s=e[w]
if(s!==0)v+=s*(t?w:j[w])}return v>>>3},
dgq(d,e,f,g){var x,w,v,u,t,s=8-e
for(x=0,w=0;w<=g;++w){v=d[w]
u=f[w]
t=$.d8J()
x+=u*t[C.e.cM(v!==-1?v:1,s)]}return x>>>8},
ebR(d,e,f){var x,w,v,u
for(x=0,w=0;w<=e;++w){v=d[w]
u=C.e.f6(256*v,f)
if(v!==0&&u===0)u=1
x+=v*$.d8J()[u]}return x>>>8},
dgp(d,e,f){var x,w,v,u,t,s,r,q,p
if(d.d<f)return-1
x=d.c
w=x+1<<8>>>0
for(v=d.b,u=0,t=0;t<=f;++t){s=e[t]
if(s===0)continue
r=v[t*2]
q=C.e.aY(r,16)+1
p=(q<<8>>>0)-C.e.qn((q<<16>>>0)-(r+C.e.cM(1,x))<<8>>>0,x)
if(p>=w)return-1
u+=s*p}return u},
aj2:function aj2(d,e,f){this.a=d
this.b=e
this.c=f},
byg:function byg(d,e){var _=this
_.a=d
_.e=0
_.f=e
_.r=0},
a0q:function a0q(d,e){var _=this
_.a=d
_.b=e
_.r=_.f=_.e=_.d=_.c=!1},
byi:function byi(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
d4Y(d,e){return e===0?d:((d&D.yU[32-e]-1)>>>0)*D.yU[e]},
ey(d,e,f,g){var x=d.getUint32(e,!0),w=d.getUint32(e+4,!0),v=f===4?2654435761:3474701532,u=D.d3g[f],t=x&65535,s=x>>>16,r=w&65535,q=u&65535,p=u>>>16,o=v&65535,n=t*q,m=C.e.a6(n,65536)+t*p+s*q,l=C.e.a6(m,65536)+t*o+s*p+r*q,k=(l&65535)+(C.e.a6(l,65536)+t*(v>>>16)+s*o+r*p+(w>>>16)*q&65535)*65536
if(g>=32)return C.e.mh(k,g-32)
return k*D.yU[32-g]+C.e.mh((n&65535)+(m&65535)*65536,g)},
eqW(d,e){var x=d&65535,w=e&65535
return x*w+((d>>>16)*w+x*(e>>>16)&65535)*65536>>>0},
d4X(d,e,f,g,h){var x,w=0
for(;;){x=f+w
if(!(x+4<=h&&e.getUint32(x,!0)===e.getUint32(g+w,!0)))break
w+=4}for(;;){x=f+w
if(!(x<h&&d[x]===d[g+w]))break;++w}return w},
aiY:function aiY(d,e){var _=this
_.a=d
_.b=e
_.z=_.y=_.x=_.w=_.r=_.f=_.e=_.d=_.c=0},
aiU:function aiU(d,e){this.a=d
this.b=e},
diB(d){var x,w,v,u,t,s=new Uint32Array(256)
for(x=0;x<256;++x){for(w=x,v=0,u=0;u<8;++u){t=(w>>>1|(v&1)<<31)>>>0
v=v>>>1
if((w&1)!==0){w=(t^3615952706)>>>0
v=(v^3379320725)>>>0}else w=t}s[x]=d?v:w}return s},
diA(d){var x,w,v,u,t,s,r,q,p,o=new Uint32Array(2048)
C.aK.eB(o,0,256,$.cYJ())
x=new Uint32Array(2048)
C.aK.eB(x,0,256,$.cYI())
for(w=1;w<8;++w)for(v=(w-1)*256,u=w*256,t=0;t<256;++t){s=v+t
r=o[s]
q=x[s]
p=r&255
s=u+t
o[s]=((r>>>8|(q&255)<<24)^$.cYJ()[p])>>>0
x[s]=(q>>>8^$.cYI()[p])>>>0}return d?x:o},
a5t:function a5t(){this.b=this.a=0},
eec(d,e){return new A.wT(d,e)},
djE(d,e){var x=d&65535,w=e&65535
return x*w+((d>>>16)*w+x*(e>>>16)<<16>>>0)>>>0},
bxg(){var x=new A.bxf(0,0,new A.wT(0,0),new A.wT(0,0),new A.wT(0,0),new A.wT(0,0),new A.wT(0,0),new Uint8Array(32))
x.eI()
return x},
ebG(d,e,f){var x=$.ayC()
x.a=e
x.b=f
x.jI(3266489917,668265295)
d.fc(0,x.a,x.b)
d.pL(31)
d.jI(2654435761,2246822535)},
wT:function wT(d,e){this.a=d
this.b=e},
bxf:function bxf(d,e,f,g,h,i,j,k){var _=this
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
da5(d,e,f,g){var x,w,v,u=new A.azw(d,g),t=new Uint8Array(16)
t[0]=1
x=new Uint8Array(16)
w=new Uint8Array(32)
v=A.e2a(d)
C.H.iB(x,0,t)
u.d=new A.azx(v,(d.length/4|0)+6,!0,x,w)
u.e=A.dcf(e)
return u},
azw:function azw(d,e){var _=this
_.a=d
_.c=e
_.f=_.e=_.d=$},
e2a(d){var x,w,v,u,t,s,r,q=d.length,p=q/4|0
if(q!==16&&q!==24&&q!==32)throw B.y(B.hj(q,"key","Must be 16, 24 or 32 bytes"))
q=4*(p+7)
x=new Uint32Array(q)
for(w=0;w<p;++w){v=4*w
x[w]=(d[v]<<24|d[v+1]<<16|d[v+2]<<8|d[v+3])>>>0}for(v=p===8,w=p,u=1;w<q;++w){t=x[w-1]
s=C.e.S(w,p)
if(s===0){t=(C.bk[t>>>16&255]<<24|C.bk[t>>>8&255]<<16|C.bk[t&255]<<8|C.bk[t>>>24])^u<<24
r=u<<1
u=(u&128)!==0?r^283:r}else if(v&&s===4)t=C.bk[t>>>24]<<24|C.bk[t>>>16&255]<<16|C.bk[t>>>8&255]<<8|C.bk[t&255]
x[w]=(x[w-p]^t)>>>0}return x},
azx:function azx(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=32},
eJ(d){return new A.mQ(d,null,null)},
mQ:function mQ(d,e,f){this.a=d
this.b=e
this.c=f},
a4H:function a4H(d,e){this.a=d
this.b=e},
aDP:function aDP(){},
Dj:function Dj(d,e,f){var _=this
_.b=d
_.c=0
_.e=e
_.f=0
_.a=f},
a5s:function a5s(d){this.a=d},
a8w:function a8w(){},
o_:function o_(d){this.a=d},
iF(d,e,f,g){var x,w,v,u,t=new A.i5(e)
if(g==null)g=0
B.ha(g,"offset")
if(g<0)g=0
else{x=d.length
if(g>x)g=x}w=d.length-g
if(f==null)f=w
if(f<0||f>w)f=w
v=y.p.b(d)?d:new Uint8Array(B.e6(d))
u=J.fM(C.H.gcz(v),v.byteOffset+g,f)
t.b=u
t.d=u.length
return t},
i5:function i5(d){var _=this
_.b=null
_.c=0
_.d=$
_.a=d},
a9K:function a9K(){},
aPy:function aPy(d){this.a=d},
jl(d){var x=d==null?32768:d
return new A.tA(new Uint8Array(x),D.ag)},
tA:function tA(d,e){this.b=0
this.c=d
this.a=e},
nj:function nj(){},
dcf(d){var x,w=new Uint32Array(5),v=new Uint32Array(80)
w=new A.bl4(w,v,new Uint8Array(64))
w.eI()
v=new Uint32Array(5)
x=new Uint32Array(5)
w=new A.aOT(w,v,x,new Uint8Array(20))
w.aC7(d)
return w},
dmg(a0,a1,a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d
if(a2<1)throw B.y(B.hj(a2,"iterations","Must be positive"))
x=A.dcf(a0)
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
w.l0(a1,0,l)
w.l0(q,0,4)
x.yq(p,0)
for(i=0;i<5;++i){h=4*i
o[i]=(p[h]<<24|p[h+1]<<16|p[h+2]<<8|p[h+3])>>>0
n[i]=o[i]}for(g=1;g<a2;++g){for(f=s.length,e=0;e<f;++e){d=s[e]
C.aK.iB(v,0,o)
m&2&&B.E(v)
v[5]=2147483648
C.aK.ei(v,6,15,0)
v[15]=672
C.aK.iB(u,0,d)
w.a9Z()
C.aK.iB(o,0,u)}for(i=0;i<5;++i)n[i]=(n[i]^o[i])>>>0}C.aK.iB(u,0,t)
i=w.d=0
w.e=64
for(;;){if(!(i<20&&j+i<a3))break
r[j+i]=C.e.mh(n[i>>>2],24-8*(i&3))&255;++i}}return r},
bl4:function bl4(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=0},
aOT:function aOT(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
deO(){var x=new Uint32Array(8),w=new Uint32Array(64)
x=new A.bl5(x,w,new Uint8Array(64))
x.eI()
return x},
bl5:function bl5(d,e,f){var _=this
_.a=d
_.b=e
_.c=f
_.e=_.d=0},
d02(d){return new Int16Array(B.e6(d))},
e2r(d,e){return(e<<8^D.j8[e>>>24&255^d&255])>>>0},
efe(){var x,w=new Uint8Array(2048)
for(x=1;x<2048;++x)w[x]=C.e.ghM(x)-1
return w},
MR(d){return C.e.ghM(d)-1},
eqP(d,e,f,g,h){var x,w,v,u=A.d4V(f,1099511627776)
if(g===0)x=0
else if(g<256)x=1
else{w=g<65536?2:3
x=w}d.b6(40)
d.b6(181)
d.b6(47)
d.b6(253)
w=h?32:0
d.b6(w|x|4)
if(!h)d.b6(u.b-10<<3>>>0)
for(v=0;v<D.yI[x];++v)d.b6(C.e.na(g,v<<3>>>0)&255)
if(h)d.b6(0)},
ekN(d,e){d.b6(e&255)
d.b6(e>>>8&255)
d.b6(e>>>16&255)
d.b6(e>>>24&255)},
elG(d,e){var x,w,v,u,t=d.gaH()
try{x=d.gt(d)
if(x<=0)return
u=x<65536?x:65536
w=new Uint8Array(u)
while(!d.ghd()){v=d.oM(w,0,J.aE(w))
if(v<=0)break
e.l2(w,v)}}finally{d.hv(t)}},
emV(d){var x,w,v,u
if(d instanceof A.i5)return A.emU(d.fp(d.gt(0)).dv(),1)
x=d.gt(d)
for(w=1,v=0;x>0;){u=3800>x?x:3800
x-=u
while(--u,u>=0){w+=d.ew()
v+=w}w=C.e.S(w,65521)
v=C.e.S(v,65521)}return(v<<16|w)>>>0},
emU(d,e){var x=A.eeV(d,e)
return x},
eeV(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=e&65535,l=e>>>16,k=d.length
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
hP(d,e){var x,w,v=d.length
if(v>=32)return A.efU(d,e)
e^=4294967295
for(x=0;v>=8;){w=x+1
e=D.f7[(e^d[x])&255]^e>>>8
x=w+1
e=D.f7[(e^d[w])&255]^e>>>8
w=x+1
e=D.f7[(e^d[x])&255]^e>>>8
x=w+1
e=D.f7[(e^d[w])&255]^e>>>8
w=x+1
e=D.f7[(e^d[x])&255]^e>>>8
x=w+1
e=D.f7[(e^d[w])&255]^e>>>8
w=x+1
e=D.f7[(e^d[x])&255]^e>>>8
x=w+1
e=D.f7[(e^d[w])&255]^e>>>8
v-=8}if(v>0)do{w=x+1
e=D.f7[(e^d[x])&255]^e>>>8
if(--v,v>0){x=w
continue}else break}while(!0)
return(e^4294967295)>>>0},
efi(d){var x,w,v,u,t,s=new Uint32Array(8192)
for(x=0;x<256;++x)s[x]=d[x]
for(w=1;w<32;++w)for(v=(w-1)*256,u=w*256,x=0;x<256;++x){t=s[v+x]
s[u+x]=(t>>>8^s[t&255])>>>0}return s},
efU(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=$.dkA
if(j==null)j=$.dkA=A.efi(D.f7)
x=d.length
w=J.AF(C.H.gcz(d),d.byteOffset,x)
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
axE(d){return d instanceof A.mQ||y.J.b(d)||y.Y.b(d)||y.G.b(d)||y.c.b(d)}},D
J=c[1]
B=c[0]
C=c[2]
A=a.updateHolder(c[22],A)
D=c[33]
A.pw.prototype={
ig(d,e){return new A.pw(J.AG(this.a,e),e.i("pw<0>"))},
gt(d){return J.aE(this.a)},
h(d,e){return J.N7(this.a,e)}}
A.AO.prototype={
D(d,e){var x,w=this.b,v=e.a,u=w.h(0,v)
if(u!=null){this.a[u]=e
return}x=this.a
x.push(e)
w.n(0,v,x.length-1)},
gt(d){return this.a.length},
h(d,e){return this.a[e]},
n(d,e,f){var x,w
if(e.avg(0,0)||e.bnq(0,this.a.length))return
x=this.b
w=this.a
x.W(0,w[e].a)
w[e]=f
x.n(0,f.glC(),e)},
iJ(d){var x=this.b.h(0,d)
return x!=null?this.a[x]:null},
gE(d){return C.b.gE(this.a)},
gG(d){return C.b.gG(this.a)},
ga2(d){return this.a.length===0},
gaF(d){return this.a.length!==0},
gI(d){var x=this.a
return new J.e3(x,x.length,B.z(x).i("e3<1>"))}}
A.kK.prototype={
garO(){var x=this.f
return x===$?this.f=C.e.a6(Date.now(),1000):x},
kX(){var x,w
if(this.ax==null)this.h8()
x=this.ax
w=x==null?null:x.D0()
return w==null?null:w.dv()},
h8(){var x,w
if(this.ax!=null)return
x=this.at
if(x!=null){w=x.D0().dv()
this.ax=new A.o_(w)}}}
A.uQ.prototype={
a_(){return"CompressionType."+this.b}}
A.aD8.prototype={
dA(d){var x,w
for(x=d.length,w=0;w<x;++w)this.js(8,d[w])},
js(d,e){var x,w=this,v=w.c,u=v===8
if(u&&d===8){w.a.b6(e&255)
return}if(u&&d===16){v=w.a
v.b6(C.e.aY(e,8)&255)
v.b6(e&255)
return}if(u&&d===24){v=w.a
v.b6(C.e.aY(e,16)&255)
v.b6(C.e.aY(e,8)&255)
v.b6(e&255)
return}if(u&&d===32){v=w.a
v.b6(C.e.aY(e,24)&255)
v.b6(C.e.aY(e,16)&255)
v.b6(C.e.aY(e,8)&255)
v.b6(e&255)
return}for(u=w.a;d>0;){--d
x=C.e.uk(e,d)
x=(w.b<<1|x&1)>>>0
w.b=x
v=w.c=v-1
if(v===0){u.b6(x)
w.c=8
w.b=0
v=8}}}}
A.a4e.prototype={
ga8P(){var x=this.z
if(x===$)x=this.z=new A.Dj(this.a,new Uint8Array(65536),D.ag)
return x},
p6(){var x,w,v,u,t,s,r,q=this
q.a8t()
for(x=q.Q;w=q.e,v=q.d,w-=v,w>0;){u=B.fj(q.b,v,v+w)
w=u.length
t=0
s=!1
for(;;){if(!(t<w&&!s))break
x.a7C(u[t])
v=x.w
v===$&&B.h()
r=x.d
r===$&&B.h()
s=v>=r;++t}q.d+=t
q.w+=t
if(s)if(!x.Ps())B.a6(A.eJ("bzip2: a block could not be coded"))}},
qM(){this.a8t()
var x=this.Q
if(!x.Ps())B.a6(A.eJ("bzip2: a block could not be coded"))
x.apS()
this.ga8P().ux()},
a8t(){var x=this
if(x.as)return
x.as=!0
x.Q.anN(x.ga8P(),9)}}
A.aBD.prototype={
GQ(d,e){var x,w,v,u,t,s,r,q,p,o=this
o.b=d instanceof A.i5?d.gt(0):-1
o.anN(e,9)
for(x=null;!d.ghd();){w=d.gt(d)
v=w>0&&w<65536?w:65536
u=d.IB(v)
if(u==null){if(x==null)x=new Uint8Array(65536)
t=d.oM(x,0,v)
if(t<=0)break
u=B.fj(x,0,t)}for(s=u.length,r=0;r<s;++r){o.a7C(u[r])
q=o.w
q===$&&B.h()
p=o.d
p===$&&B.h()
if(q>=p&&!o.Ps())return!1}}o.apS()
return!0},
anN(d,e){var x,w,v,u,t,s,r=this
if(e<1||e>9)throw B.y(B.hj(e,"blockSize100k","Must be 1 to 9"))
x=new A.aD8(d)
r.c=x
x.dA(D.Kb)
r.c.js(8,48+e)
w=1e5*e
r.d=w-19
r.z=30
r.e=0
v=r.b
r.b=-1
if(v>=0&&v+C.e.aY(v,2)+64<w)w=v+C.e.aY(v,2)+64
r.at=new Uint32Array(w)
x=new Uint32Array(w+34)
r.ax=x
r.ay=new Uint32Array(65537)
r.ch=J.fM(C.aK.gcz(x),0,null)
r.cx=J.d9T(C.aK.gcz(r.at),0,null)
r.dy=new Uint8Array(256)
r.as=r.y=0
r.id=new Uint8Array(18002)
r.k1=new Uint8Array(18002)
r.fr=B.ct(6,$.d5_(),!1,y.p)
x=$.d4Z()
u=y.k
r.fx=B.ct(6,x,!1,u)
u=B.ct(6,x,!1,u)
r.fy=u
for(x=r.fx,t=r.fr,s=0;s<6;++s){t[s]=new Uint8Array(258)
x[s]=new Int32Array(258)
u[s]=new Int32Array(258)}x=B.ct(258,$.dni(),!1,y.y)
r.go=x
for(s=0;s<258;++s)x[s]=new Uint32Array(4)
r.ajS()},
Ps(){var x=this,w=x.w
w===$&&B.h()
if(w===0){w=x.f
w===$&&B.h()
w=w===256}else w=!1
if(w)return!0
w=x.f
w===$&&B.h()
if(w<256)x.a7J()
x.f=256
x.r=0
w=x.x
w===$&&B.h()
x.x=(w^4294967295)>>>0
if(!x.aFR())return!1
w=x.e
w=(w<<1|w>>>31)>>>0
x.e=w
x.e=(w^x.x)>>>0
w=x.y
w===$&&B.h()
x.y=w+1
x.ajS()
return!0},
apS(){var x,w,v=this
if(!v.Ps())throw B.y(A.eJ("bzip2: a block could not be coded"))
x=v.c
x===$&&B.h()
x.dA(D.Mp)
v.c.js(32,v.e)
x=v.c
w=x.c
if(w!==8)x.js(w,0)},
ajS(){var x=this
x.CW=new Uint8Array(256)
x.w=0
x.x=4294967295
x.f=256
x.r=0},
aFR(){var x,w=this,v=w.w
v===$&&B.h()
if(v>0)if(!w.aES())return!1
if(w.w>0){v=w.c
v===$&&B.h()
v.dA(D.Ry)
v=w.c
x=w.x
x===$&&B.h()
v.js(32,x)
w.c.js(1,0)
x=w.c
v=w.as
v===$&&B.h()
x.js(24,v)
if(!w.aMl())return!1
if(!w.b2J())return!1}return!0},
aMl(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=new Uint8Array(256)
d.cy=0
for(x=0;x<256;++x){w=d.CW
w===$&&B.h()
if(w[x]!==0){w=d.dy
w===$&&B.h()
v=d.cy
w.$flags&2&&B.E(w)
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
t.$flags&2&&B.E(t)
t[n]=1
i=s[1]
o&2&&B.E(s)
s[1]=i+1}else{t===$&&B.h()
t.$flags&2&&B.E(t)
t[n]=0
i=s[0]
o&2&&B.E(s)
s[0]=i+1}if(m<2){n=j
break}m=C.e.a6(m-2,2)}m=0}h=a0[1]
a0[1]=a0[0]
for(g=1;k!==h;h=f){++g
f=a0[g]
a0[g]=h}a0[0]=h
t===$&&B.h()
i=g+1
t.$flags&2&&B.E(t)
t[n]=i;++n
e=s[i]
o&2&&B.E(s)
s[i]=e+1}}if(m>0){--m
for(;;n=j){j=n+1
if((m&1)!==0){t===$&&B.h()
t.$flags&2&&B.E(t)
t[n]=1
w=s[1]
o&2&&B.E(s)
s[1]=w+1}else{t===$&&B.h()
t.$flags&2&&B.E(t)
t[n]=0
w=s[0]
o&2&&B.E(s)
s[0]=w+1}if(m<2){n=j
break}m=C.e.a6(m-2,2)}}t===$&&B.h()
t.$flags&2&&B.E(t)
t[n]=u
w=s[u]
o&2&&B.E(s)
s[u]=w+1
d.db=n+1
return!0},
b2J(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=this,b6={},b7=new Uint16Array(6),b8=new Int32Array(6),b9=b5.cy
b9===$&&B.h()
x=b9+2
for(b9=b5.fr,w=0;w<6;++w)for(v=0;v<x;++v){b9===$&&B.h()
u=b9[w]
u.$flags&2&&B.E(u)
u[v]=15}b9=b5.db
b9===$&&B.h()
if(b9<=0)return!1
if(b9<200)t=2
else if(b9<600)t=3
else if(b9<1200)t=4
else t=b9<2400?5:6
b6.a=0
for(u=x-1,s=b9,r=t,b9=0;r>0;b9=l){q=C.e.f6(s,r)
p=b9-1
o=b5.dx
n=0
for(;;){if(!(n<q&&p<u))break;++p
o===$&&B.h()
n+=o[p]}if(p>b9&&r!==t&&r!==1&&C.e.S(t-r,2)===1){o===$&&B.h()
n-=o[p];--p}for(o=b5.fr,--r,v=0;v<x;++v)if(v>=b9&&v<=p){o===$&&B.h()
m=o[r]
m.$flags&2&&B.E(m)
m[v]=0}else{o===$&&B.h()
m=o[r]
m.$flags&2&&B.E(m)
m[v]=15}l=p+1
b6.a=l
s-=n}for(b9=t===6,k=0,j=0;j<4;++j){for(w=0;w<t;++w)b8[w]=0
for(u=b5.fy,w=0;w<t;++w)for(v=0;v<x;++v){u===$&&B.h()
o=u[w]
o.$flags&2&&B.E(o)
o[v]=0}if(b9)for(u=b5.go,o=b5.fr,v=0;v<x;++v){u===$&&B.h()
m=u[v]
o===$&&B.h()
i=o[1][v]
h=o[0][v]
m.$flags&2&&B.E(m)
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
o=new A.aC_(b6,u,b5)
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
o.$flags&2&&B.E(o)
o[k]=u;++k
if(b9&&50===p-b6.a+1){u=new A.aC0(e,b6,b5)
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
i.$flags&2&&B.E(i)
i[h]=a2+1}l=p+1
b6.a=l}for(w=0;w<t;++w){u=b5.fr
u===$&&B.h()
u=u[w]
o=b5.fy
o===$&&B.h()
if(!b5.aQG(u,o[w],x,17))return!1}}if(!(k<32768&&k<=18002))return!1
a3=new Uint8Array(6)
for(f=0;f<t;++f)a3[f]=f
for(u=b5.k1,o=b5.id,f=0;f<k;++f){o===$&&B.h()
a4=o[f]
a5=a3[0]
for(a6=0;a4!==a5;a5=a7){++a6
a7=a3[a6]
a3[a6]=a5}a3[0]=a5
u===$&&B.h()
u.$flags&2&&B.E(u)
u[f]=a6}for(w=0;w<t;++w){for(u=b5.fr,a8=32,a9=0,f=0;f<x;++f){u===$&&B.h()
b0=u[w][f]
if(b0>a9)a9=b0
if(b0<a8)a8=b0}if(a9>17)return!1
if(a8<1)return!1
o=b5.fx
o===$&&B.h()
o=o[w]
u===$&&B.h()
b5.aQE(o,u[w],a8,a9,x)}b1=new Uint8Array(16)
for(u=b5.CW,f=0;f<16;++f){b1[f]=0
for(o=f*16,a6=0;a6<16;++a6){u===$&&B.h()
if(u[o+a6]!==0)b1[f]=1}}for(f=0;f<16;++f){u=b1[f]
o=b5.c
if(u!==0){o===$&&B.h()
o.js(1,1)}else{o===$&&B.h()
o.js(1,0)}}for(f=0;f<16;++f)if(b1[f]!==0)for(u=f*16,a6=0;a6<16;++a6){o=b5.CW
o===$&&B.h()
o=o[u+a6]
m=b5.c
if(o!==0){m===$&&B.h()
m.js(1,1)}else{m===$&&B.h()
m.js(1,0)}}u=b5.c
u===$&&B.h()
u.js(3,t)
b5.c.js(15,k)
for(f=0;f<k;++f){a6=0
for(;;){u=b5.k1
u===$&&B.h()
if(!(a6<u[f]))break
b5.c.js(1,1);++a6}b5.c.js(1,0)}for(w=0;w<t;++w){u=b5.fr
u===$&&B.h()
b2=u[w][0]
b5.c.js(5,b2)
for(f=0;f<x;++f){while(b2<b5.fr[w][f]){b5.c.js(2,2);++b2}while(b2>b5.fr[w][f]){b5.c.js(2,3);--b2}b5.c.js(1,0)}}b6.a=0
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
u=new A.aBZ(o,b6,b5,b4,m[u])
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
u.js(o,h[m][i])}l=p+1
b6.a=l;++b3}return b3===k},
aQG(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n,m,l,k={},j=new Int32Array(260),i=new Int32Array(516),h=new Int32Array(516)
k.a=0
for(x=0;x<f;x=w){w=x+1
v=e[x]
i[w]=(v===0?1:v)<<8>>>0}u=new A.aBQ(j,i)
t=new A.aBO(k,j,i)
s=new A.aBM(new A.aBR(),new A.aBP(),new A.aBN())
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
v&2&&B.E(d)
d[x-1]=l
if(l>g)n=!0}if(!n)break
for(x=1;x<=f;++x)i[x]=1+(C.e.aY(i[x],8)/2|0)<<8>>>0}return!0},
aQE(d,e,f,g,h){var x,w,v,u
for(x=d.$flags|0,w=f,v=0;w<=g;++w){for(u=0;u<h;++u)if(e[u]===w){x&2&&B.E(d)
d[u]=v;++v}v=v<<1>>>0}},
aES(){var x,w,v,u,t,s,r=this,q=r.w
q===$&&B.h()
if(q<1e4){x=r.at
x===$&&B.h()
w=r.ax
w===$&&B.h()
v=r.ay
v===$&&B.h()
r.abK(x,w,v,q)}else{u=q+34
if((u&1)!==0)++u
q=r.ch
q===$&&B.h()
t=J.d9T(C.H.gcz(q),u,null)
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
if(!r.aTJ(x,w,t,v,q))return!1
if(r.Q<0){q=r.at
x=r.ax
x===$&&B.h()
r.abK(q,x,r.ay,r.w)}}r.as=-1
for(q=r.w,x=r.at,u=0;u<q;++u){x===$&&B.h()
if(x[u]===0){r.as=u
break}}return r.as!==-1},
abK(d,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l=new Int32Array(257),k=new Int32Array(256),j=J.fM(C.aK.gcz(a0),0,null),i=new A.aBJ(a1),h=new A.aBH(a1),g=new A.aBI(a1),f=new A.aBL(a1),e=new A.aBK()
for(x=0;x<257;++x)l[x]=0
for(x=0;x<a2;++x){w=j[x]
l[w]=l[w]+1}for(x=0;x<256;++x)k[x]=l[x]
for(x=1;x<257;++x)l[x]=l[x]+l[x-1]
for(w=d.$flags|0,x=0;x<a2;++x){v=j[x]
u=l[v]-1
l[v]=u
w&2&&B.E(d)
d[u]=x}t=2+C.e.a6(a2,32)
for(w=a1.$flags|0,x=0;x<t;++x){w&2&&B.E(a1)
a1[x]=0}for(x=0;x<256;++x)i.$1(l[x])
for(x=0;x<32;++x){w=a2+2*x
i.$1(w)
h.$1(w+1)}for(w=a0.$flags|0,s=1;;){for(v=0,x=0;x<a2;++x){if(g.$1(x))v=x
u=d[x]-s
if(u<0)u+=a2
w&2&&B.E(a0)
a0[u]=v}for(r=0,q=-1;;){u=q+1
for(;;){if(!(g.$1(u)&&e.$1(u)))break;++u}if(g.$1(u)){while(J.q(f.$1(u),4294967295))u+=32
while(g.$1(u))++u}p=u-1
if(p>=a2)break
for(;;){if(!(!g.$1(u)&&e.$1(u)))break;++u}if(!g.$1(u)){while(J.q(f.$1(u),0))u+=32
while(!g.$1(u))++u}q=u-1
if(q>=a2)break
if(q>p){r+=q-p+1
if(!this.aL0(d,a0,p,q))return!1
for(x=p,o=-1;x<=q;++x){n=a0[d[x]]
if(o!==n){i.$1(x)
o=n}}}}s*=2
if(s>a2||r===0)break}for(w=j.$flags|0,v=0,x=0;x<a2;++x){while(m=k[v],m===0)++v
k[v]=m-1
m=d[x]
w&2&&B.E(j)
j[m]=v}return v<256},
aL0(a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={},d=new Int32Array(100),a0=new Int32Array(100)
e.a=0
x=new A.aBF(e,d,a0)
w=new A.aBE()
v=new A.aBG(a1)
x.$2(a3,a4)
for(u=a1.$flags|0,t=0;s=e.a,s>0;){if(s>=99)return!1
r=e.a=s-1
q=d[r]
p=a0[r]
if(p-q<10){this.aL1(a1,a2,q,p)
continue}t=(t*7621+1)%32768
o=C.e.S(t,3)
if(o===0)n=a2[a1[q]]
else n=o===1?a2[a1[C.e.aY(q+p,1)]]:a2[a1[p]]
for(m=p,l=m,k=q,j=k;;){for(;;){if(j>l)break
s=a1[j]
i=a2[s]-n
if(i===0){h=a1[k]
u&2&&B.E(a1)
a1[j]=h
a1[k]=s;++k;++j
continue}if(i>0)break;++j}for(;;){if(j>l)break
s=a1[l]
i=a2[s]-n
if(i===0){h=a1[m]
u&2&&B.E(a1)
a1[l]=h
a1[m]=s;--m;--l
continue}if(i<0)break;--l}if(j>l)break
g=a1[j]
s=a1[l]
u&2&&B.E(a1)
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
aL1(d,e,f,g){var x,w,v,u,t,s
if(f===g)return
if(g-f>3)for(x=g-4,w=d.$flags|0;x>=f;--x){v=d[x]
u=e[v]
t=x+4
for(;;){if(!(t<=g&&u>e[d[t]]))break
s=d[t]
w&2&&B.E(d)
d[t-4]=s
t+=4}w&2&&B.E(d)
d[t-4]=v}for(x=g-1,w=d.$flags|0;x>=f;--x){v=d[x]
u=e[v]
t=x+1
for(;;){if(!(t<=g&&u>e[d[t]]))break
s=d[t]
w&2&&B.E(d)
d[t-1]=s;++t}w&2&&B.E(d)
d[t-1]=v}},
aTJ(b1,b2,b3,b4,b5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5=this,a6=new Int32Array(256),a7=new Uint8Array(256),a8=new Int32Array(256),a9=new Int32Array(256),b0=new A.aBY(a5)
for(x=b4.$flags|0,w=65536;w>=0;--w){x&2&&B.E(b4)
b4[w]=0}v=b2[0]<<8
w=b5-1
for(u=b3.$flags|0,t=w;t>=3;t-=4){u&2&&B.E(b3)
b3[t]=0
v=(v>>>8|b2[t]<<8)>>>0
s=b4[v]
x&2&&B.E(b4)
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
b4[v]=b4[v]+1}for(;t>=0;--t){u&2&&B.E(b3)
b3[t]=0
v=(v>>>8|b2[t]<<8)>>>0
s=b4[v]
x&2&&B.E(b4)
b4[v]=s+1}for(s=b2.$flags|0,t=0;t<34;++t){r=b5+t
q=b2[t]
s&2&&B.E(b2)
b2[r]=q
u&2&&B.E(b3)
b3[r]=0}for(t=1;t<=65536;++t){s=b4[t]
r=b4[t-1]
x&2&&B.E(b4)
b4[t]=s+r}p=b2[0]<<8
for(s=b1.$flags|0,t=w;t>=3;t-=4){p=(p>>>8|b2[t]<<8)>>>0
v=b4[p]-1
x&2&&B.E(b4)
b4[p]=v
s&2&&B.E(b1)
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
x&2&&B.E(b4)
b4[p]=v
s&2&&B.E(b1)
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
if(h>i){if(!a5.aTH(b1,b2,b3,b5,i,h,2))return!1
l+=h-i+1
r=a5.Q
r===$&&B.h()
if(r<0)return!0}}r=a5.ay
q=r[j]
r.$flags&2&&B.E(r)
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
s&2&&B.E(b1)
b1[q]=g}}for(q=k+1<<8>>>0,v=((r[q]&4292870143)>>>0)-1;e=a9[k],v>e;--v){g=b1[v]-1
if(g<0)g+=b5
f=b2[g]
if(a7[f]===0){e=a9[f]
a9[f]=e-1
s&2&&B.E(b1)
b1[e]=g}}d=a8[k]
if(d-1!==e)e=d===0&&e===w
else e=!0
if(!e)return!1
for(v=0;v<=255;++v){e=(v<<8>>>0)+k
d=r[e]
r.$flags&2&&B.E(r)
r[e]=(d|2097152)>>>0}a7[k]=1
if(t<255){a0=(r[x]&4292870143)>>>0
a1=((r[q]&4292870143)>>>0)-a0
if(a1>0){for(a2=0;C.e.aY(a1,a2)>65534;)++a2
for(v=a1-1,m=v;m>=0;--m){a3=b1[a0+m]
a4=C.e.aY(m,a2)&65535
u&2&&B.E(b3)
b3[a3]=a4
if(a3<34)b3[a3+b5]=a4
if(C.e.aY(v,a2)>65535)return!1}}}}return!0},
aTH(a7,a8,a9,b0,b1,b2,b3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0={},a1=new Int32Array(100),a2=new Int32Array(100),a3=new Int32Array(100),a4=new Int32Array(3),a5=new Int32Array(3),a6=new Int32Array(3)
a0.a=0
x=new A.aBW(a0,a1,a2,a3)
w=new A.aBS()
v=new A.aBX(a7)
u=new A.aBT()
t=new A.aBU(a5,a4)
s=new A.aBV(a4,a5,a6)
x.$3(b1,b2,b3)
for(r=a7.$flags|0;q=a0.a,q>0;){if(q>=98)return!1
p=a0.a=q-1
o=a1[p]
n=a2[p]
m=a3[p]
if(n-o<20||m>14){this.aTI(a7,a8,a9,b0,o,n,m)
q=this.Q
q===$&&B.h()
if(q<0)return!0
continue}l=w.$3(a8[a7[o]+m],a8[a7[n]+m],a8[a7[C.e.aY(o+n,1)]+m])
for(k=n,j=k,i=o,h=i;;){for(;;){if(h>j)break
q=a7[h]
g=a8[q+m]-l
if(g===0){f=a7[i]
r&2&&B.E(a7)
a7[h]=f
a7[i]=q;++i;++h
continue}if(g>0)break;++h}for(;;){if(h>j)break
q=a7[j]
g=a8[q+m]-l
if(g===0){f=a7[k]
r&2&&B.E(a7)
a7[j]=f
a7[k]=q;--k;--j
continue}if(g<0)break;--j}if(h>j)break
e=a7[h]
q=a7[j]
r&2&&B.E(a7)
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
aTI(d,e,f,g,h,i,j){var x,w,v,u,t,s,r,q,p,o,n=this,m=i-h+1
if(m<2)return
for(x=0;D.NK[x]<m;)++x;--x
for(w=d.$flags|0;x>=0;--x){v=D.NK[x]
u=h+v
for(t=u-1;;){if(u>i)break
s=d[u]
for(r=s+j,q=u;p=q-v,n.XB(d[p]+j,r,e,f,g);q=p){o=d[p]
w&2&&B.E(d)
d[q]=o
if(p<=t){q=p
break}}w&2&&B.E(d)
d[q]=s;++u
if(u>i)break
s=d[u]
for(r=s+j,q=u;p=q-v,n.XB(d[p]+j,r,e,f,g);q=p){d[q]=d[p]
if(p<=t){q=p
break}}d[q]=s;++u
if(u>i)break
s=d[u]
for(r=s+j,q=u;p=q-v,n.XB(d[p]+j,r,e,f,g);q=p){d[q]=d[p]
if(p<=t){q=p
break}}d[q]=s;++u
r=n.Q
r===$&&B.h()
if(r<0)return}}},
XB(d,e,f,g,h){var x,w,v,u,t,s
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
a7C(d){var x,w,v=this,u=v.f
u===$&&B.h()
x=d===u
if(!x){w=v.r
w===$&&B.h()
w=w===1}else w=!1
if(w){x=v.x
x===$&&B.h()
v.x=A.e2r(u,x)
x=v.CW
x===$&&B.h()
u=v.f
x.$flags&2&&B.E(x)
x[u]=1
x=v.ch
x===$&&B.h()
w=v.w
w===$&&B.h()
x.$flags&2&&B.E(x)
x[w]=u
v.w=w+1
v.f=d}else{if(x){x=v.r
x===$&&B.h()
x=x===255}else x=!0
if(x){if(u<256)v.a7J()
v.f=d
v.r=1}else{u=v.r
u===$&&B.h()
v.r=u+1}}},
a7J(){var x,w,v,u,t,s=this,r=0
for(;;){x=s.r
x===$&&B.h()
if(!(r<x))break
x=s.f
x===$&&B.h()
w=s.x
w===$&&B.h()
s.x=(w<<8^D.j8[w>>>24&255^x&255])>>>0;++r}w=s.CW
w===$&&B.h()
v=s.f
v===$&&B.h()
w.$flags&2&&B.E(w)
w[v]=1
u=s.ch
t=s.w
switch(x){case 1:u===$&&B.h()
t===$&&B.h()
u.$flags&2&&B.E(u)
u[t]=v
s.w=t+1
break
case 2:u===$&&B.h()
t===$&&B.h()
u.$flags&2&&B.E(u)
u[t]=v
x=s.w=t+1
u[x]=v
s.w=x+1
break
case 3:u===$&&B.h()
t===$&&B.h()
u.$flags&2&&B.E(u)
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
u.$flags&2&&B.E(u)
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
A.aiO.prototype={
gvi(){var x=this.z
if(x===$)x=this.z=new A.Dj(this.a,new Uint8Array(65536),D.ag)
return x},
gac3(){switch(2){case 2:break}return 4},
p6(){while(this.e-this.d>=65536)this.amI(65536)},
qM(){var x=this,w=x.e-x.d
if(w>0)x.amI(w)
x.amM()
if(x.as){x.gvi().b6(0);++x.ax
x.b9y()}x.b9D()
x.gvi().ux()},
amI(d){var x,w,v,u=this
u.amM()
u.b9z()
x=u.b
w=u.d
v=B.fj(x,w,w+d)
u.aLZ(v)
w=u.gvi()
w.b6(u.ay===0?1:2)
x=d-1
w.b6(C.e.aY(x,8)&255)
w.b6(x&255)
w.dA(v)
u.ax=u.ax+(d+3)
u.ay+=d
u.dX(0,d)},
aLZ(d){switch(2){case 2:this.CW.a.er(d)
break}},
amM(){var x,w,v,u=this
if(u.Q)return
u.Q=!0
x=u.gvi()
w=y.t
x.dA(B.c([253,55,122,88,90,0],w))
v=new Uint8Array(B.e6(B.c([0,u.gac3()],w)))
x.dA(v)
x.fC(A.hP(v,0))},
b9z(){var x,w,v,u,t,s=this
if(s.as)return
s.as=!0
x=A.jl(32768)
x.b6(33)
x.b6(1)
x.b6(A.dnb(8388608))
w=6+x.b
while(C.e.S(w,4)!==0)++w
v=A.jl(32768)
v.b6(C.e.a6(w,4)-1)
v.b6(0)
v.dA(x.i_())
for(u=w-4;v.b<u;)v.b6(0)
t=v.i_()
s.at=w
u=s.gvi()
u.dA(t)
u.fC(A.hP(t,0))},
b9y(){var x,w=this
for(x=0;C.e.S(w.at+w.ax+x,4)!==0;){w.gvi().b6(0);++x}switch(2){case 2:w.gvi().dA(w.CW.gmz())
break}w.cy.push(new A.aqd(w.at+w.ax+8,w.ay))},
b9D(){var x,w,v,u,t,s,r,q=A.jl(32768)
q.b6(0)
x=this.cy
q.dA(A.d4R(x.length))
for(w=x.length,v=0;v<x.length;x.length===w||(0,B.o)(x),++v){u=x[v]
q.dA(A.d4R(u.a))
q.dA(A.d4R(u.b))}while(C.e.S(q.b,4)!==0)q.b6(0)
t=q.i_()
x=this.gvi()
x.dA(t)
x.fC(A.hP(t,0))
s=A.jl(32768)
s.fC(C.e.a6(t.length+4,4)-1)
s.b6(0)
s.b6(this.gac3())
r=s.i_()
x.fC(A.hP(r,0))
x.dA(r)
x.dA(B.c([89,90],y.t))}}
A.aqd.prototype={}
A.bwB.prototype={
a_(){return"XZCheck."+this.b}}
A.ais.prototype={
GQ(d,e){var x=D.eYO,w=e.a
e.a=D.ag
try{this.aKt(d,e,x)}finally{e.a=w}},
aKt(d,e,f){var x,w,v,u,t,s,r,q,p,o=0
switch(f.a){case 0:break
case 1:o=1
break
case 2:o=4
break
case 3:o=10
break}x=y.t
e.dA(B.c([253,55,122,88,90,0],x))
w=A.jl(64)
w.b6(0)
w.b6(o)
v=w.i_()
e.dA(v)
e.fC(A.hP(v,0))
u=B.c([],y.a)
t=d.gt(d)
if(t>0)u.push(new A.av3(this.b9x(e,d,o),t))
s=e.gt(e)
this.b9G(e,u)
r=e.gt(e)
q=A.jl(16)
q.fC(C.e.a6(r-s,4)-1)
q.b6(0)
q.b6(o)
p=q.i_()
e.fC(A.hP(p,0))
e.dA(p)
e.dA(B.c([89,90],x))
e.hB()},
b9x(a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=a3.gt(a3)
C.h.a6(a1+65536-1,65536)
a1
o=A.jl(24)
n=B.c([],y._)
m=A.jl(16)
a0.FQ(m,33)
a0.FQ(m,1)
m.b6(A.dnb(8388608))
n.push(m)
l=6+o.b
for(k=n.length,j=0;j<k;++j)l+=n[j].b
while(C.e.S(l,4)!==0)++l
i=A.jl(64)
i.b6(C.e.a6(l,4)-1)
i.b6((k-1|0)>>>0)
i.dA(o.i_())
for(k=n.length,j=0;j<n.length;n.length===k||(0,B.o)(n),++j)i.dA(n[j].i_())
a0.amK(i)
h=i.i_()
g=a2.gt(a2)
a2.dA(h)
a2.fC(A.hP(h,0))
x=0
w=new A.a5s(new A.a5t())
v=A.deO()
u=a3.gaH()
t=null
try{for(s=0,k=a4&15;s<a1;s+=65536){r=a1-s<65536?a1-s:65536
q=a3.IB(r)
if(q==null){if(t==null)t=new Uint8Array(65536)
p=a3.oM(t,0,r)
if(p<=0)break
q=B.fj(t,0,p)}switch(k){case 1:x=A.hP(q,x)
break
case 4:f=q
w.a.er(f)
break
case 10:v.l0(q,0,q.length)
break}a0.b9E(a2,q,J.q(s,0))}}finally{a3.hv(u)}a2.b6(0)
e=a0.amL(a2,g)
d=a4&15
switch(d){case 0:break
case 1:a2.fC(x)
break
case 4:a2.dA(w.gmz())
break
case 10:a2.dA(v.apw())
break
default:throw B.y("Unknown check type "+d)}return a2.gt(a2)-g-e},
b9E(d,e,f){var x,w,v,u=e.length,t=f,s=0
do{x=u-s
x=x<65536?x:65536
d.b6(t?1:2)
w=x-1
d.b6(C.e.aY(w,8)&255)
d.b6(w&255)
v=s+x
d.dA(B.fj(e,s,v))
if(v<u){s=v
t=!1
continue}else break}while(!0)},
b9G(d,e){var x,w,v,u,t=this,s=A.jl(64)
s.b6(0)
t.FQ(s,e.length)
for(x=e.length,w=0;w<e.length;e.length===x||(0,B.o)(e),++w){v=e[w]
t.FQ(s,v.a)
t.FQ(s,v.b)}t.amK(s)
u=s.i_()
d.dA(u)
d.fC(A.hP(u,0))},
FQ(d,e){var x
for(x=e;x>=128;){d.b6(x&127|128)
x=C.e.aY(x,7)}d.b6(x)},
amL(d,e){var x
for(x=0;C.e.S(d.gt(d)-e,4)!==0;){d.b6(0);++x}return x},
amK(d){return this.amL(d,0)}}
A.av3.prototype={}
A.bBM.prototype={
D(d,e){return this.a=A.hP(e,this.a)}}
A.avE.prototype={}
A.cnT.prototype={}
A.bxt.prototype={
beX(d,e,f,g,h,i){var x,w,v,u=this,t=null,s=new A.cnT(h,B.c([],y.m))
s.b=A.djf(t)
s.c=A.djd(t)
s.d=null
u.a=s
u.b=e
u.c=e.a
e.a=D.ag
try{for(s=d.a,w=B.z(s),s=new J.e3(s,s.length,w.i("e3<1>")),w=w.c;s.k();){v=s.d
x=v==null?w.a(v):v
v=u.ba1(x,!1,g,t)
if(v!=null)v.qM()}s=u.a
w=u.b
w.toString
u.b9B(s.e,t,w)
u.aib()}finally{u.aib()}},
beV(d,e,f,g,h,i){var x,w,v,u,t,s
for(x=d.a,w=B.z(x),x=new J.e3(x,x.length,w.i("e3<1>")),w=w.c,v=22,u=0;x.k();){t=x.d
if(t==null)t=w.a(t)
v+=128+3*t.a.length
s=t.at
if(t.Q===D.dA&&s instanceof A.o_){t=s.a
t=t==null?null:t.length
u+=t==null?0:t}}i=u>0?A.jl(v+u):A.jl(32768)
this.beX(d,i,!1,f,g,h)
return i.i_()},
BN(d){return this.beV(d,!1,null,1,null,null)},
aG3(d,e){var x
if(d instanceof A.o_)return!0
x=!1
if(e===D.dA)x=y.x.b(d)
return x},
a51(d){var x,w,v,u,t,s,r,q,p,o=d.at
if(o==null)return 0
if(o.ga2u()){x=new A.bBM()
w=new A.Dj(x,new Uint8Array(65536),D.ag)
o.apa(w)
w.ux()
return x.a}v=o.mf(!1)
v.eI()
if(!(v instanceof A.i5)){u=Math.min(v.gt(v),1048576)
t=new Uint8Array(u)
for(s=0;;){r=v.oM(t,0,u)
if(r<=0)break
s=A.hP(B.fj(t,0,r),s)}v.eI()
return s}q=v.gt(0)
for(s=0;q>1048576;){p=v.ja(1048576,v.gaH())
v.hv(v.gaH()+p.gt(0))
s=A.hP(p.dv(),s)
q-=1048576}if(q>0)s=A.hP(v.fp(q).dv(),s)
v.c=0
return s},
ba1(c0,c1,c2,c3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7=this,b8=null,b9=new A.avE(D.eW)
b7.x=b7.w=null
k=new B.Z(B.a7s(c0.garO()*1000,0),0,!1)
j=c0.a
i=b9.a=B.C(j,"\\","/")
h=c0.ch
g=!h
if(g&&!C.c.bE(i,"/"))i=b9.a=i+"/"
if(i.length>16383&&C.bB.cD(i).length>65535)throw B.y(A.eJ("zip: name is longer than 65535 bytes"))
i=b7.a
i===$&&B.h()
i=i.b
i===$&&B.h()
if(i==null){i=A.djf(k)
i.toString}b9.b=i
i=b7.a.c
i===$&&B.h()
if(i==null){i=A.djd(k)
i.toString}b9.c=i
b7.a.d===$&&B.h()
i=c0.garO()
b9.d=i
b9.dx=c0.b
b9.dy=h
f=c0.Q
x=f==null?D.eW:f
if(g)x=D.dA
i=c0.w
g=i==null
e=g?b8:i.length!==0
if(e===!0){d=C.bB.cD(g?"":i)
x=D.dA
a0=A.iF(d,D.ag,b8,b8)
a1=A.hP(d,0)
a2=d.length
b9.dx=c0.b&4095|40960
b9.fr=!0}else{a0=b8
if(h){i=c0.at
i=y.x.b(i)&&i.at!=null}else i=!1
if(i){a3=y.x.a(c0.at)
if(!a3.gbgV()){j=A.eJ("zip: CRC32 of "+j+" is unknown without AES")
throw B.y(j)}x=D.dA
a0=a3.mf(!1)
a1=a3.f
b9.ax=a3.at
b9.CW=a3.b&6}else if(h){j=c0.at
if(j!=null&&j.ga2u()){j=c0.Q
i=c0.at
if(j===D.dA)a0=i==null?b8:i.mf(!0)
else{a0=i==null?b8:i.mf(!1)
j=c0.at
if(y.x.b(j)){x=j.c
b9.ch=(j.b&2)!==0}}a1=c0.y
a1=a1!=null?a1:b7.a51(c0)}else{if(x===D.iN)x=D.eW
j=!1
if(x===D.iO)if(c0.ay===0){j=c0.at
j=j==null?b8:j.gt(j)
j=(j==null?0:j)===0}if(j)x=D.dA
a4=c0.at
j=a4!=null
a5=j&&!b7.aG3(a4,x)
a6=a5&&x===D.eW
a7=!1
if(x===D.h3||x===D.iO||x===D.k6)if(j)a7=a5
a8=a5&&x===D.dA
a1=!a6&&!a7&&!a8?b7.a51(c0):0
a9=b7.a.a
w=a9
b0=x===D.h3
b1=b0?-131072:-1
b2=b0?22:9
if(w<b1||w>b2)throw B.y(B.hj(w,"level","Must be "+b1+" to "+b2))
j=c0.at
if(j==null){x=D.dA
a0=A.iF(new Uint8Array(0),D.ag,b8,b8)}else if(a7){b9.z=a9===0?3:a9
j=j.mf(!1)
b9.x=j
if(j!==null)j.eI()
b3=c0.ay
b9.as=b3+(b3>>>6)+4096>4294967295}else if(a6){b9.z=w
j=j.mf(!1)
b9.x=j
if(j!==null)j.eI()
b3=c0.ay
b9.as=b3+(b3>>>12)+(b3>>>14)+(b3>>>25)+13>4294967295}else if(a8){j=j.mf(!1)
b9.x=j
if(j!==null)j.eI()
b9.as=c0.ay+4096>4294967295}else if(x===D.eW){v=j.mf(!1)
u=A.d1t(J.aE(v))
t=v.gaH()
try{D.DA.apR(v,u,w,!0)}finally{v.hv(t)}a0=A.iF(u.i_(),D.ag,b8,b8)}else if(x===D.k6){s=A.cZf()
r=j.mf(!1)
q=A.d1t(J.aE(r))
p=r.gaH()
try{s.GQ(r,q)}finally{r.hv(p)}a0=A.iF(q.i_(),D.ag,b8,b8)}else if(x===D.h3||x===D.iO){o=a9
n=j.mf(!1)
m=A.d1t(J.aE(n))
l=n.gaH()
try{if(x===D.h3){j=J.q(o,0)?b8:o
new A.aiU(3,b8).apQ(n,m,j)}else new A.ais().GQ(n,m)}finally{n.hv(l)}a0=A.iF(m.i_(),D.ag,b8,b8)}else a0=j.mf(!1)}}else a1=0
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
j=new A.bxv(b9,!1,c0)
b7.a.e.push(b9)
i=b7.b
i.toString
b6=b7.b9C(b9,i,j,b8)
if(b6==null)j.$0()
return b6},
aib(){var x,w=this.c
if(w!=null){x=this.b
if(x!=null)x.a=w
this.c=null}},
V5(d){var x=d.ax
if(x==null){x=d.at
if(x===D.eW)x=8
else if(x===D.k6)x=12
else if(x===D.iN)x=14
else if(x===D.h3)x=93
else x=x===D.iO?95:0}return x},
acq(d){var x=A.jl(11),w=this.V5(d)
x.hH(39169)
x.hH(7)
x.hH(d.ay)
x.dA(C.a60.cD("AE"))
x.b6(3)
x.hH(w)
return x.i_()},
b9C(d,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=4294967295,e=d.a
e===$&&B.h()
a0.fC(67324752)
v=d.f
u=v>4294967295||d.r>4294967295
t=d.Q
s=(t?8:0)|2048
r=d.at===D.iN
if(r&&d.ch)s|=2
s=d.db=s|d.CW
q=(s&1)!==0
p=q?99:this.V5(d)
o=d.b
n=d.c
m=t?0:d.e
if(t)l=0
else l=u?f:v
if(t)k=0
else k=u?f:d.r
j=B.c([],y.t)
if(u&&!d.as){i=A.jl(20)
i.b6(1)
i.b6(0)
i.b6(16)
i.b6(0)
i.nL(d.r)
i.nL(d.f)
C.b.C(j,i.i_())}if(d.as){C.b.C(j,D.dDJ)
C.b.C(j,D.cJj)}if(q)C.b.C(j,this.acq(d))
x=d.w
h=C.bB.cD(e)
if(r)e=63
else e=u||d.as?45:20
a0.hH(e)
a0.hH(s)
a0.hH(p)
a0.hH(o)
a0.hH(n)
a0.fC(m)
a0.fC(d.as?f:l)
a0.fC(d.as?f:k)
a0.hH(h.length)
a0.hH(j.length)
a0.dA(h)
a0.dA(j)
g=d.x
if(g!=null)return A.dge(g,a0,d,a1)
else{if(x!=null){e=x
e=e.gt(e)>1048576}else e=!1
if(e)return A.dge(x,a0,d,a1)
else if(x!=null){w=x.gaH()
try{a0.wo(x)}finally{x.hv(w)}}}return null},
b9B(b0,b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=4294967295,a8=C.bB.cD(""),a9=b2.b
for(x=b0.length,w=y.t,v=!1,u=0;t=b0.length,u<t;b0.length===x||(0,B.o)(b0),++u){s=b0[u]
r=s.f>4294967295||s.r>4294967295||s.cy>4294967295
v=C.f2.D6(v,r)
t=s.a
t===$&&B.h()
t=new B.jd(t)
t=t.B(t,new A.bxu())
q=t?40:20
t=s.fr?3:0
p=s.at===D.iN
if(p)o=63
else o=s.as||r?45:20
n=s.Q?2056:2048
m=(s.db&1)!==0
if(m)n|=1
if(p&&s.ch)n|=2
l=s.CW
k=m?99:this.V5(s)
j=s.b
i=s.c
h=s.e
g=r?a7:s.f
f=r?a7:s.r
e=s.dx<<16>>>0
if(!s.dy)e=(e|16)>>>0
d=r?a7:s.cy
a0=B.c([],w)
if(r){a1=new A.tA(new Uint8Array(28),D.ag)
a1.b6(1)
a1.b6(0)
a1.b6(24)
a1.b6(0)
a1.nL(s.r)
a1.nL(s.f)
a1.nL(s.cy)
C.b.C(a0,J.fM(C.H.gcz(a1.c),a1.c.byteOffset,a1.b))}if((s.db&1)!==0)C.b.C(a0,this.acq(s))
a2=C.e.S(s.d,4294967296)
C.b.C(a0,B.c([85,84,5,0,1,C.e.S(a2,256),C.e.S(C.e.a6(a2,256),256),C.e.S(C.e.a6(a2,65536),256),C.e.a6(a2,16777216)],w))
a3=s.cx
if(a3==null)a3=""
a4=C.bB.cD(s.a)
a5=C.bB.cD(a3)
b2.fC(33639248)
b2.hH((t<<8|q)>>>0)
b2.hH(o)
b2.hH(n|l)
b2.hH(k)
b2.hH(j)
b2.hH(i)
b2.fC(h)
b2.fC(g)
b2.fC(f)
b2.hH(a4.length)
b2.hH(a0.length)
b2.hH(a5.length)
b2.hH(0)
b2.hH(0)
b2.fC(e)
b2.fC(d)
b2.dA(a4)
b2.dA(a0)
b2.dA(a5)}x=b2.b
a6=x-a9
r=v||t>65535||a6>4294967295||a9>4294967295
if(r){b2.fC(101075792)
b2.nL(44)
b2.hH(45)
b2.hH(45)
b2.fC(0)
b2.fC(0)
b2.nL(t)
b2.nL(t)
b2.nL(a6)
b2.nL(a9)
b2.fC(117853008)
b2.fC(0)
b2.nL(x)
b2.fC(1)}b2.fC(101010256)
b2.hH(0)
b2.hH(r?65535:0)
b2.hH(r?65535:t)
b2.hH(r?65535:t)
b2.fC(r?a7:a6)
b2.fC(r?a7:a9)
b2.hH(a8.length)
b2.dA(a8)}}
A.bxw.prototype={
grQ(){var x,w=this,v=w.w
if(v===$){x=w.r
v=w.w=x==null?w.b:x}return v},
gb3R(){var x,w=this,v=w.y
if(v===$){x=w.c
if(x.Q&&x.at===D.eW)w.grQ()
w.y!==$&&B.aC()
v=w.y=null}return v},
b4O(){var x,w=this,v=w.a,u=v.gt(v)<65536?v.gt(v):65536
if(w.Q||u<=0)return!1
x=v.fp(u).dv()
v=w.c
v.e=A.hP(x,v.e)
w.x=w.x+x.length
w.grQ().dA(x)
return!0},
aKs(){var x,w,v=this,u=v.a,t=u.gt(u)<65536?u.gt(u):65536
if(v.Q||t<=0)return!1
x=v.b4l()
w=u.fp(t).dv()
u=v.c
u.e=A.hP(w,u.e)
u=w.length
v.x=v.x+u
x.fv(w,0,u,!1)
return!0},
b4l(){var x,w,v,u,t,s,r=this,q=r.z
if(q==null){q=r.c
switch(q.at.a){case 3:x=r.grQ()
q=q.z
w=r.a
w=w.gt(w)
v=A.dgh()
u=new Uint32Array(3)
C.aK.iB(u,0,$.cYV())
t=A.bxg()
q=A.dnd(q)
s=new Uint8Array(0)
q=new A.aiT(q,w,v,u,t,new A.W8(x),s,new Uint8Array(0))
if(w<0)B.a6(B.hj(w,"contentSize","Must not be negative"))
break
case 5:q=r.grQ()
x=A.deO()
w=B.c([],y.s)
v=new Uint8Array(0)
q=new A.aiO(new A.a5s(new A.a5t()),x,w,new A.W8(q),v,new Uint8Array(0))
break
default:q=r.grQ()
x=A.cZf()
w=new Uint8Array(0)
q=new A.a4e(x,new A.W8(q),w,new Uint8Array(0))
break}q=r.z=q}return q},
qM(){var x,w,v,u,t,s=this
if(s.Q)return
x=s.c
if(!x.Q){x=s.a
s.b.wo(x)
s.Q=!0
x.hv(s.f)
s.d.$0()
return}s.gb3R()
w=x.at
if(w===D.dA)while(s.b4O());else if(w!==D.eW)s.aLt()
else{v=s.a.dv()
x.e=A.hP(v,0)
s.x=v.length
D.DA.apR(A.iF(v,D.ag,null,null),s.grQ(),x.z,!0)}w=s.r
if(w!=null){w.VN()
u=w.c
u.aq3()
w=w.b
u=u.f
u===$&&B.h()
w.dA(u)}s.Q=!0
s.a.eI()
w=s.b
x.f=w.b-s.e
x.r=s.x
w.fC(134695760)
w.fC(x.e)
u=x.as
t=x.f
if(u){w.nL(t)
w.nL(x.r)}else{w.fC(t)
w.fC(x.r)}s.d.$0()},
aLt(){var x,w,v=this,u=v.z
if(u!=null){while(v.aKs());u.cH()
return}x=v.a
w=new A.bBL(x,new Uint8Array(1),x.a)
x=v.c
switch(x.at.a){case 3:new A.aiU(3,null).apQ(w,v.grQ(),x.z)
break
case 5:new A.ais().GQ(w,v.grQ())
break
default:A.cZf().GQ(w,v.grQ())}x.e=w.c
v.x=w.d}}
A.bBL.prototype={
gaH(){return this.b.gaH()},
gt(d){var x=this.b
return x.gt(x)},
ghd(){return this.b.ghd()},
hv(d){return this.b.hv(d)},
rp(d,e,f){return this.b.rp(d,e,f)},
ja(d,e){return this.rp(null,d,e)},
ew(){var x=this,w=x.b.ew(),v=x.e
v.$flags&2&&B.E(v)
v[0]=w
x.c=A.hP(v,x.c);++x.d
return w},
fp(d){var x=this,w=x.b.fp(d).dv()
x.c=A.hP(w,x.c)
x.d=x.d+w.length
return A.iF(w,D.ag,null,null)},
oM(d,e,f){var x=this,w=x.b.oM(d,e,f)
x.c=A.hP(B.fj(d,e,e+w),x.c)
x.d+=w
return w}}
A.ajb.prototype={
gt(d){return this.f},
b6(d){var x,w,v=this
if(v.e===16384)v.VN()
x=v.d
w=v.e++
x.$flags&2&&B.E(x)
x[w]=d;++v.f},
l2(d,e){var x,w,v,u,t=this,s=e==null?d.length:e
for(x=t.d,w=0;w<s;){if(t.e===16384)t.VN()
v=t.e
u=Math.min(s-w,16384-v)
C.H.d4(x,v,v+u,d,w)
t.e+=u
w+=u}t.f+=s},
dA(d){return this.l2(d,null)},
VN(){var x,w=this,v=w.e
if(v>0){x=w.d
w.c.asY(x,0,v)
w.b.l2(x,w.e)
w.e=0}},
hB(){},
l8(d,e){return B.a6(B.dn("An encrypting stream keeps no bytes"))},
ro(d){return this.l8(d,null)}}
A.bxp.prototype={}
A.W8.prototype={
D(d,e){this.a.dA(e)
this.b=this.b+e.length}}
A.cnS.prototype={
apR(d,e,f,g){var x,w,v,u=null
if(g){w=f==null?6:f
v=u
if(v==null)v=15
A.dbi(d,d instanceof A.i5?d.gt(0):null,w,e,v)
return}x=e.a
e.a=D.fU
try{this.b9N(d,e,f,u)}finally{e.a=x}},
b9N(d,e,f,g){var x,w,v,u
e.b6(120)
for(x=0;w=(x|0)>>>0,(30720+w)%31!==0;)++x
e.b6(w)
v=d.gaH()
u=A.emV(d)
d.hv(v)
w=f==null?6:f
A.dbi(d,d instanceof A.i5?d.gt(0):null,w,e,15)
e.fC(u)
e.hB()}}
A.Kw.prototype={
a_(){return"_DeflateFlushMode."+this.b}}
A.aFY.prototype={
aRI(d,e,f){var x,w,v,u,t,s,r=this
if(f===8)f=9
x=!0
if(f>=9)if(f<=15)x=d>9
if(x)throw B.y(B.dN("Invalid Deflate parameters",null))
w=r.aMr(d)
if(w==null)return!1
$.t6.b=w
r.p1=new Uint16Array(1146)
r.p2=new Uint16Array(122)
r.p3=new Uint16Array(78)
if(e!=null&&e>=0){x=e+262
v=9
for(;;){if(!(v<f&&C.e.d_(1,v)<=x))break;++v}x=e+2
u=10
for(;;){if(!(u<14&&C.e.d_(1,u)<x))break;++u}t=u
f=v}else t=14
r.as=f
x=r.Q=C.e.d_(1,f)
r.at=x-1
r.db=15
r.cy=32768
r.dx=32767
r.dy=5
r.ax=new Uint8Array(x*2)
r.ch=new Uint16Array(x)
r.CW=new Uint16Array(32768)
x=r.y1=C.e.d_(1,t)
s=x*4
r.f=new Uint8Array(s)
r.r=s
r.aJ=x
r.xr=3*x
r.k4=d
r.w=r.x=r.ok=0
r.c=113
r.d=0
x=r.p4
x.a=r.p1
x.c=$.dOm()
x=r.R8
x.a=r.p2
x.c=$.dOl()
x=r.RG
x.a=r.p3
x.c=$.dOk()
r.al=r.aj=0
r.ae=8
r.aea()
r.ay=2*r.Q
r.k2=r.fr=r.id=0
r.fx=r.k3=2
r.cx=r.go=0
return!0},
aIL(d){var x,w,v,u,t=this,s=t.x
s===$&&B.h()
if(s!==0)t.W8()
s=!0
if(t.a.ghd()){x=t.k2
x===$&&B.h()
if(x===0)s=d!==D.ts&&t.c!==666}if(s){switch($.t6.d2().e){case 0:w=t.aIO(d)
break
case 1:w=t.aIM(d)
break
case 2:w=t.aIN(d)
break
default:w=-1
break}s=w===2
if(s||w===3)t.c=666
if(w===0||s)return 0
if(w===1){if(d===D.eZ6){t.jy(2,3)
s=$.cYr()
t.AY(256,s)
t.anO()
x=t.ae
x===$&&B.h()
v=t.al
v===$&&B.h()
if(1+x+10-v<9){t.jy(2,3)
t.AY(256,s)
t.anO()}t.ae=7}else{t.alg(0,0,!1)
if(d===D.eZ7){s=t.cy
s===$&&B.h()
x=t.CW
u=0
for(;u<s;++u){x===$&&B.h()
x.$flags&2&&B.E(x)
x[u]=0}}}t.W8()}}if(d!==D.nr)return 0
return 1},
aea(){var x=this,w=x.p1
w===$&&B.h()
C.cI.ei(w,0,572,0)
w=x.p2
w===$&&B.h()
C.cI.ei(w,0,60,0)
w=x.p3
w===$&&B.h()
C.cI.ei(w,0,38,0)
w=x.p1
w.$flags&2&&B.E(w)
w[512]=1
x.y2=x.ac=x.be=x.H=0},
Yv(d,e){var x,w,v=this.ry,u=v[e],t=e<<1>>>0,s=v.$flags|0,r=this.x2
for(;;){x=this.to
x===$&&B.h()
if(!(t<=x))break
if(t<x&&A.dbj(d,v[t+1],v[t],r))++t
if(A.dbj(d,u,v[t],r))break
x=v[t]
s&2&&B.E(v)
v[e]=x
w=t<<1>>>0
e=t
t=w}s&2&&B.E(v)
v[e]=u},
aiz(d,e){var x,w,v,u,t,s,r,q,p,o,n=d[1]
if(n===0){x=138
w=3}else{x=7
w=4}d.$flags&2&&B.E(d)
d[(e+1)*2+1]=65535
for(v=this.p3,u=0,t=-1,s=0;u<=e;n=r){++u
r=d[u*2+1];++s
if(s<x&&n===r)continue
else{q=3
if(s<w){v===$&&B.h()
p=n*2
o=v[p]
v.$flags&2&&B.E(v)
v[p]=o+s}else if(n!==0){if(n!==t){v===$&&B.h()
p=n*2
o=v[p]
v.$flags&2&&B.E(v)
v[p]=o+1}v===$&&B.h()
p=v[32]
v.$flags&2&&B.E(v)
v[32]=p+1}else if(s<=10){v===$&&B.h()
p=v[34]
v.$flags&2&&B.E(v)
v[34]=p+1}else{v===$&&B.h()
p=v[36]
v.$flags&2&&B.E(v)
v[36]=p+1}}if(r===0){w=q
x=138}else if(n===r){w=q
x=6}else{x=7
w=4}t=n
s=0}},
aFe(){var x,w,v=this,u=v.p1
u===$&&B.h()
x=v.p4.b
x===$&&B.h()
v.aiz(u,x)
x=v.p2
x===$&&B.h()
u=v.R8.b
u===$&&B.h()
v.aiz(x,u)
v.RG.UC(v)
for(w=18;w>=3;--w){u=v.p3
u===$&&B.h()
if(u[$.d7E()[w]*2+1]!==0)break}u=v.be
u===$&&B.h()
v.be=u+(3*(w+1)+5+5+4)
return w},
b2H(d,e,f){var x,w,v,u=this
u.jy(d-257,5)
x=e-1
u.jy(x,5)
u.jy(f-4,4)
for(w=0;w<f;++w){v=u.p3
v===$&&B.h()
u.jy(v[$.d7E()[w]*2+1],3)}v=u.p1
v===$&&B.h()
u.aj5(v,d-1)
v=u.p2
v===$&&B.h()
u.aj5(v,x)},
aj5(d,e){var x,w,v,u,t,s,r,q,p,o,n=this,m=d[1]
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
n.jy(o[q]&65535,o[p]&65535)}while(--t,t!==0)}else if(m!==0){if(m!==u){q=n.p3
q===$&&B.h()
p=m*2
n.jy(q[p]&65535,q[p+1]&65535);--t}q=n.p3
q===$&&B.h()
n.jy(q[32]&65535,q[33]&65535)
n.jy(t-3,2)}else{q=n.p3
if(t<=10){q===$&&B.h()
n.jy(q[34]&65535,q[35]&65535)
n.jy(t-3,3)}else{q===$&&B.h()
n.jy(q[36]&65535,q[37]&65535)
n.jy(t-11,7)}}}if(s===0){w=r
x=138}else if(m===s){w=r
x=6}else{x=7
w=4}u=m
t=0}},
b_m(d,e,f){var x,w,v=this
if(f===0)return
x=v.f
x===$&&B.h()
w=v.x
w===$&&B.h()
C.H.d4(x,w,w+f,d,e)
v.x=v.x+f},
o4(d){var x,w=this.f
w===$&&B.h()
x=this.x
x===$&&B.h()
this.x=x+1
w.$flags&2&&B.E(w)
w[x]=d},
AY(d,e){var x=d*2
this.jy(e[x]&65535,e[x+1]&65535)},
jy(d,e){var x,w=this,v=w.al
v===$&&B.h()
x=w.aj
if(v>16-e){x===$&&B.h()
v=w.aj=(x|C.e.cM(d,v)&65535)>>>0
w.o4(v)
w.o4(A.nJ(v,8))
w.aj=A.nJ(d,16-w.al)
w.al=w.al+(e-16)}else{x===$&&B.h()
w.aj=(x|C.e.cM(d,v)&65535)>>>0
w.al=v+e}},
FK(d,e){var x,w,v,u,t,s=this,r=s.f
r===$&&B.h()
x=s.aJ
x===$&&B.h()
w=s.y2
w===$&&B.h()
v=A.nJ(d,8)
r.$flags&2&&B.E(r)
r[x+w*2]=v
v=s.f
w=s.aJ
x=s.y2
v.$flags&2&&B.E(v)
v[w+x*2+1]=d
w=s.xr
w===$&&B.h()
v[w+x]=e
s.y2=x+1
if(d===0){r=s.p1
r===$&&B.h()
x=e*2
w=r[x]
r.$flags&2&&B.E(r)
r[x]=w+1}else{r=s.ac
r===$&&B.h()
s.ac=r+1
r=s.p1
r===$&&B.h()
x=($.d7G()[e]+256+1)*2
w=r[x]
r.$flags&2&&B.E(r)
r[x]=w+1
w=s.p2
w===$&&B.h()
x=A.dgT(d-1)*2
r=w[x]
w.$flags&2&&B.E(w)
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
u+=w[t*2]*(5+$.cYk()[t])}u=A.nJ(u,3)
w=s.ac
w===$&&B.h()
v=s.y2
if(w<v/2&&u<(r-x)/2)return!0
r=v}x=s.y1
x===$&&B.h()
return r===x-1},
aaL(d,e){var x,w,v,u,t,s,r=this,q=r.y2
q===$&&B.h()
if(q!==0){x=0
do{q=r.f
q===$&&B.h()
w=r.aJ
w===$&&B.h()
w+=x*2
v=q[w]<<8&65280|q[w+1]&255
w=r.xr
w===$&&B.h()
u=q[w+x]&255;++x
if(v===0)r.AY(u,d)
else{t=$.d7G()[u]
r.AY(t+256+1,d)
s=$.d7F()[t]
if(s!==0)r.jy(u-$.dHz()[t],s);--v
t=A.dgT(v)
r.AY(t,e)
s=$.cYk()[t]
if(s!==0)r.jy(v-$.dHy()[t],s)}}while(x<r.y2)}r.AY(256,d)
r.ae=d[513]},
avO(){var x,w,v,u
for(x=this.p1,w=0,v=0;w<7;){x===$&&B.h()
v+=x[w*2];++w}for(u=0;w<128;){x===$&&B.h()
u+=x[w*2];++w}while(w<256){x===$&&B.h()
v+=x[w*2];++w}this.y=v>A.nJ(u,2)?0:1},
anO(){var x=this,w=x.al
w===$&&B.h()
if(w===16){w=x.aj
w===$&&B.h()
x.o4(w)
x.o4(A.nJ(w,8))
x.al=x.aj=0}else if(w>=8){w=x.aj
w===$&&B.h()
x.o4(w)
x.aj=A.nJ(x.aj,8)
x.al=x.al-8}},
a8v(){var x=this,w=x.al
w===$&&B.h()
if(w>8){w=x.aj
w===$&&B.h()
x.o4(w)
x.o4(A.nJ(w,8))}else if(w>0){w=x.aj
w===$&&B.h()
x.o4(w)}x.al=x.aj=0},
uH(d){var x,w,v,u,t,s=this,r=s.fr
r===$&&B.h()
if(r>=0)x=r
else x=-1
w=s.id
w===$&&B.h()
r=w-r
w=s.k4
w===$&&B.h()
if(w>0){if(s.y===2)s.avO()
s.p4.UC(s)
s.R8.UC(s)
v=s.aFe()
w=s.be
w===$&&B.h()
u=A.nJ(w+3+7,3)
w=s.H
w===$&&B.h()
t=A.nJ(w+3+7,3)
if(t<=u)u=t}else{t=r+5
u=t
v=0}if(r+4<=u&&x!==-1)s.alg(x,r,d)
else if(t===u){s.jy(2+(d?1:0),3)
s.aaL($.cYr(),$.d8b())}else{s.jy(4+(d?1:0),3)
r=s.p4.b
r===$&&B.h()
x=s.R8.b
x===$&&B.h()
s.b2H(r+1,x+1,v+1)
x=s.p1
x===$&&B.h()
r=s.p2
r===$&&B.h()
s.aaL(x,r)}s.aea()
if(d)s.a8v()
s.fr=s.id
s.W8()},
aIO(d){var x,w,v,u,t,s=this,r=s.r
r===$&&B.h()
x=r-5
x=65535>x?x:65535
for(r=d===D.ts;;){w=s.k2
w===$&&B.h()
if(w<=1){s.W1()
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
s.uH(!1)}w=s.id
v=s.fr
t=s.Q
t===$&&B.h()
if(w-v>=t-262)s.uH(!1)}r=d===D.nr
s.uH(r)
return r?3:1},
alg(d,e,f){var x,w=this
w.jy(f?1:0,3)
w.a8v()
w.ae=8
w.o4(e)
w.o4(A.nJ(e,8))
x=(~e>>>0)+65536&65535
w.o4(x)
w.o4(A.nJ(x,8))
x=w.ax
x===$&&B.h()
w.b_m(x,d,e)},
W1(){var x,w,v,u,t,s,r,q,p,o,n=this,m=n.a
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
C.H.d4(w,0,x,w,x)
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
v&2&&B.E(w)
w[s]=x}while(--r,r!==0)
x=n.ch
x===$&&B.h()
w=x.$flags|0
s=t
r=s
do{--s
q=x[s]&65535
v=q>=t?q-t:0
w&2&&B.E(x)
x[s]=v}while(--r,r!==0)
u+=t}}if(m.ghd())return
x=n.ax
x===$&&B.h()
r=n.b_D(x,n.id+n.k2,u)
x=n.k2=n.k2+r
if(x>=3){w=n.ax
v=n.id
p=w[v]&255
n.cx=p
o=n.dy
o===$&&B.h()
o=C.e.cM(p,o)
v=w[v+1]
w=n.dx
w===$&&B.h()
n.cx=((o^v&255)&w)>>>0}}while(x<262&&!m.ghd())},
aIM(d){var x,w,v,u,t,s,r,q,p,o,n,m=this
for(x=d===D.ts,w=$.t6.a,v=0;;){u=m.k2
u===$&&B.h()
if(u<262){m.W1()
u=m.k2
if(u<262&&x)return 0
if(u===0)break}if(u>=3){u=m.cx
u===$&&B.h()
t=m.dy
t===$&&B.h()
t=C.e.cM(u,t)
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
q.$flags&2&&B.E(q)
q[(s&p)>>>0]=t
u.$flags&2&&B.E(u)
u[r]=s}if(v!==0){u=m.id
u===$&&B.h()
t=m.Q
t===$&&B.h()
t=(u-v&65535)<=t-262
u=t}else u=!1
if(u){u=m.ok
u===$&&B.h()
if(u!==2)m.fx=m.af_(v)}u=m.fx
u===$&&B.h()
t=m.id
if(u>=3){t===$&&B.h()
o=m.FK(t-m.k1,u-3)
u=m.k2
t=m.fx
u-=t
m.k2=u
s=$.t6.b
if(s===$.t6)B.a6(B.qy(w))
if(t<=s.b&&u>=3){u=m.fx=t-1
do{t=m.id=m.id+1
s=m.cx
s===$&&B.h()
r=m.dy
r===$&&B.h()
r=C.e.cM(s,r)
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
p.$flags&2&&B.E(p)
p[(t&n)>>>0]=r
s.$flags&2&&B.E(s)
s[q]=t}while(u=m.fx=u-1,u!==0)
m.id=t+1}else{u=m.id=m.id+t
m.fx=0
t=m.ax
t===$&&B.h()
s=t[u]&255
m.cx=s
r=m.dy
r===$&&B.h()
r=C.e.cM(s,r)
u=t[u+1]
t=m.dx
t===$&&B.h()
m.cx=((r^u&255)&t)>>>0}}else{u=m.ax
u===$&&B.h()
t===$&&B.h()
o=m.FK(0,u[t]&255)
m.k2=m.k2-1
m.id=m.id+1}if(o)m.uH(!1)}x=d===D.nr
m.uH(x)
return x?3:1},
aIN(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
for(x=d===D.ts,w=$.t6.a,v=0;;){u=l.k2
u===$&&B.h()
if(u<262){l.W1()
u=l.k2
if(u<262&&x)return 0
if(u===0)break}if(u>=3){u=l.cx
u===$&&B.h()
t=l.dy
t===$&&B.h()
t=C.e.cM(u,t)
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
q.$flags&2&&B.E(q)
q[(s&p)>>>0]=t
u.$flags&2&&B.E(u)
u[r]=s}u=l.fx
u===$&&B.h()
l.k3=u
l.fy=l.k1
l.fx=2
t=!1
if(v!==0){s=$.t6.b
if(s===$.t6)B.a6(B.qy(w))
if(u<s.b){u=l.id
u===$&&B.h()
t=l.Q
t===$&&B.h()
t=(u-v&65535)<=t-262
u=t}else u=t}else u=t
t=2
if(u){u=l.ok
u===$&&B.h()
if(u!==2){u=l.af_(v)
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
n=l.FK(u-1-l.fy,t-3)
t=l.k2
u=l.k3
l.k2=t-(u-1)
u=l.k3=u-2
do{t=l.id=l.id+1
if(t<=o){s=l.cx
s===$&&B.h()
r=l.dy
r===$&&B.h()
r=C.e.cM(s,r)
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
p.$flags&2&&B.E(p)
p[(t&m)>>>0]=r
s.$flags&2&&B.E(s)
s[q]=t}}while(u=l.k3=u-1,u!==0)
l.go=0
l.fx=2
l.id=t+1
if(n)l.uH(!1)}else{u=l.go
u===$&&B.h()
if(u!==0){u=l.ax
u===$&&B.h()
t=l.id
t===$&&B.h()
if(l.FK(0,u[t-1]&255))l.uH(!1)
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
l.FK(0,x[w-1]&255)
l.go=0}x=d===D.nr
l.uH(x)
return x?3:1},
af_(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=$.t6.d2().d,g=i.id
g===$&&B.h()
x=i.k3
x===$&&B.h()
w=i.Q
w===$&&B.h()
w-=262
v=g>w?g-w:0
u=$.t6.d2().c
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
if(i.k3>=$.t6.d2().a)h=h>>>2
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
b_D(d,e,f){var x,w,v,u,t=this
if(f===0||t.a.ghd())return 0
x=t.a.fp(f)
w=x.gt(x)
if(w===0)return 0
v=x.dv()
u=v.length
if(w>u)w=u
C.H.eB(d,e,e+w,v)
t.e+=w
t.d=A.hP(v,t.d)
return w},
W8(){var x,w=this,v=w.x
v===$&&B.h()
x=w.f
x===$&&B.h()
w.b.l2(x,v)
x=w.w
x===$&&B.h()
w.w=x+v
v=w.x-v
w.x=v
if(v===0)w.w=0},
aMr(d){switch(d){case 0:return new A.pG(0,0,0,0,0)
case 1:return new A.pG(4,4,8,4,1)
case 2:return new A.pG(4,5,16,8,1)
case 3:return new A.pG(4,6,32,32,1)
case 4:return new A.pG(4,4,16,16,2)
case 5:return new A.pG(8,16,32,32,2)
case 6:return new A.pG(8,16,128,128,2)
case 7:return new A.pG(8,32,128,256,2)
case 8:return new A.pG(32,128,258,1024,2)
case 9:return new A.pG(32,258,258,4096,2)}return null}}
A.pG.prototype={}
A.bS4.prototype={
aMj(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.a
d===$&&B.h()
x=e.c
x===$&&B.h()
w=x.a
v=x.b
u=x.c
t=x.e
for(x=a0.rx,s=x.$flags|0,r=0;r<=15;++r){s&2&&B.E(x)
x[r]=0}q=a0.ry
p=a0.x1
p===$&&B.h()
o=q[p]
d.$flags&2&&B.E(d)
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
s&2&&B.E(x)
x[r]=j+1
i=l>=u?v[l-u]:0
h=d[o]
o=a0.be
o===$&&B.h()
a0.be=o+h*(r+i)
if(p){o=a0.H
o===$&&B.h()
a0.H=o+h*(w[k]+i)}}if(m===0)return
r=t-1
do{for(g=r;p=x[g],p===0;)--g
s&2&&B.E(x)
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
if(o!==r){k=a0.be
k===$&&B.h()
a0.be=k+(r-o)*d[s]
d[p]=r}--l}}},
UC(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=h.a
g===$&&B.h()
x=h.c
x===$&&B.h()
w=x.a
v=x.d
d.to=0
d.x1=573
for(x=g.$flags|0,u=d.ry,t=u.$flags|0,s=d.x2,r=s.$flags|0,q=0,p=-1;q<v;++q){o=q*2
if(g[o]!==0){o=++d.to
t&2&&B.E(u)
u[o]=q
r&2&&B.E(s)
s[q]=0
p=q}else{x&2&&B.E(g)
g[o+1]=0}}for(o=w!=null;n=d.to,n<2;){++n
d.to=n
if(p<2){++p
m=p}else m=0
t&2&&B.E(u)
u[n]=m
n=m*2
x&2&&B.E(g)
g[n]=1
r&2&&B.E(s)
s[m]=0
l=d.be
l===$&&B.h()
d.be=l-1
if(o){l=d.H
l===$&&B.h()
d.H=l-w[n+1]}}h.b=p
for(q=C.e.a6(n,2);q>=1;--q)d.Yv(g,q)
m=v
do{q=u[1]
o=u[d.to--]
t&2&&B.E(u)
u[1]=o
d.Yv(g,1)
k=u[1]
o=--d.x1
u[o]=q;--o
d.x1=o
u[o]=k
o=q*2
n=g[o]
l=k*2
j=g[l]
x&2&&B.E(g)
g[m*2]=n+j
j=s[q]
n=s[k]
if(j>n)n=j
r&2&&B.E(s)
s[m]=n+1
g[l+1]=m
g[o+1]=m
i=m+1
u[1]=m
d.Yv(g,1)
if(d.to>=2){m=i
continue}else break}while(!0)
u[--d.x1]=u[1]
h.aMj(d)
A.ecB(g,p,d.rx)}}
A.cbF.prototype={}
A.Wb.prototype={
garj(){var x=this
return!x.r&&x.c===x.e&&x.b===x.w},
Tp(d,e,f){var x,w,v,u,t,s,r,q=this
if(f>0)x=e+f>d.length
else x=!0
if(x)return!1
x=e+f
w=d[x-1]
if(w===0)return!1
v=B.hV(d)
q.d=v
q.e=e
q.f=x
q.r=!1
if(f>=4){x-=4
q.c=x
q.a=v.getUint32(x,!0)
q.w=32}else{q.c=e
for(u=f-1,t=0;u>=0;--u)t=(t<<8|d[e+u])>>>0
q.a=C.e.d_(t,4-f<<3>>>0)
q.w=f<<3>>>0}if(w>=16){s=w>>>4
r=4}else{s=w
r=0}if(s>=4){s=s>>>2
r+=2}q.b=8-(s>=2?r+1:r)
return!0},
I3(d){return C.e.mh(C.e.cM(this.a,this.b),32-d)},
m3(d){var x
if(d===0)return 0
x=this.I3(d)
this.b+=d
return x},
a3J(){var x,w,v=this,u=v.b,t=v.w
if(u>t){v.r=!0
v.b=t
return}t=v.c
x=v.e
if(t===x)return
w=t-C.e.aY(u,3)
if(w<x){v.b=u-(t-x<<3>>>0)
v.c=x
u=x}else{v.c=w
v.b=u&7
u=w}v.a=v.d.getUint32(u,!0)}}
A.Wc.prototype={
fc(d,e,f){this.a_S(f>=32?e:(e&C.e.cM(1,f)-1)>>>0,f)
return},
a_S(d,e){var x=this,w=x.d&63
if(w>=32)x.c=(x.c|A.d4Y(d,w-32))>>>0
else{x.b=(x.b|A.d4Y(d,w))>>>0
if(w>0)x.c=(x.c|C.e.mh(d,32-w))>>>0}x.d+=e
return},
hB(){var x,w=this,v=C.e.aY(w.d,3),u=w.a,t=w.e,s=w.b
u.$flags&2&&B.E(u,11)
u.setUint32(t,s,!0)
u.setUint32(w.e+4,w.c,!0)
w.e+=v
w.d&=7
x=v<<3&63
if(x>=32){w.b=C.e.mh(w.c,x-32)
w.c=0}else if(x>0){w.b=(C.e.na(w.b,x)|A.d4Y(w.c,32-x))>>>0
w.c=C.e.na(w.c,x)}return},
cH(){var x,w=this
w.a_S(1,1)
w.hB()
x=w.e
return x+(w.d>0?1:0)}}
A.bxS.prototype={
bkM(d,e,f,g){var x,w,v,u=this,t=null,s=u.b
s.p4=f
s.bkL(d,e,f)
x=u.r
if(x!=null)x.bfA(d,e,f)
x=u.d
x.a2L(g)
if(g.e){w=u.a
w.bih(g.r,g.f.b)
v=s.k4
v.cx=w.e?w.a:t
s=x.x
v.cy=s.e?s.a:t
s=x.y
v.db=s.e?s.a:t
s=x.z
v.dx=s.e?s.a:t}},
zz(d){var x=this.b,w=x.b,v=x.c
if(x.a.a>=4){A.byb(w,d)
A.byb(v,d)}else{A.DQ(w,d)
A.DQ(v,d)}A.DQ(x.cx,d)
A.DQ(x.ch,d)
w=x.p2
x.p2=w>d?w-d:0
w=x.CW
x.CW=w>d?w-d:0
w=x.p4
x.p4=w>d?w-d:0
w=x.R8
x.R8=w>d?w-d:0
x=this.r
if(x!=null)x.zz(d)},
Pr(a0,a1,a2,a3,a4,a5,a6){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=e.at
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
if(s!=null&&r!=null){s.auO(a0,B.hV(a0),a1,a2,r)
e.b.p1=r}else if(q!=null)e.b.p1=q
p=e.b
o=e.c
o.r=o.e=0
p.rx=!1
n=p.p2
if(n<a3)n=p.p2=a3
if(a1>n+384){m=a1-n-384
p.p2=a1-(m<192?m:192)}l=B.hV(a0)
n=p.p4
k=n>a3
p.RG=k
j=p.a
i=j.a
if(i===5){if(j.r>=3&&p.k4.f===0&&!k&&a1===n){n=p.fx
k=a6[0]
n.$flags&2&&B.E(n)
n[0]=k
n[1]=a6[1]
n[2]=a6[2]
p.agb(a0,l,a1,a2,a3,o,n)
o.r=o.e=0
p.eI()}p.agb(a0,l,a1,a2,a3,o,a6)}else if(i===0)if(p.ahj(a2,a3))p.aY1(a0,l,a1,a2,a3,o,a6)
else p.aY0(a0,l,a1,a2,a3,o,a6)
else if(i===1)if(p.ahj(a2,a3))p.aXX(a0,l,a1,a2,a3,o,a6)
else p.aXW(a0,l,a1,a2,a3,o,a6)
else p.aXO(a0,l,a1,a2,a3,o,a6,i===4)
if(q!=null)q.awE(x)
if(e.x){h=e.e.be_(e.f,o,e.a,e.d)
if(h>0){e.b9F(a0,a1,x,a4,a5,a6,d,h,v,u,t)
return}}g=o.e
f=e.a9I(a0,a1,x,0,o.r,0,g,d)
if(f===1){a6.$flags&2&&B.E(a6)
a6[0]=v
a6[1]=u
a6[2]=t
A.Wd(a4,a5,1,x)
a4.b6(a0[a1])
return}if(f>0){A.Wd(a4,a5,2,f)
a4.mV(e.f,0,f)
e.d.pr()
e.a.pr()
return}a6.$flags&2&&B.E(a6)
a6[0]=v
a6[1]=u
a6[2]=t}A.Wd(a4,a5,0,x)
if(w)a4.mV(a0,a1,a2)},
b9F(a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=this,a1=a0.y
a1.$flags&2&&B.E(a1)
a1[0]=b0
a1[1]=b1
a1[2]=b2
x=a0.z
C.aK.iB(x,0,a1)
for(w=a0.Q,v=a0.c,u=a0.e.a,t=a0.f,s=a0.d,r=s.x,q=s.y,s=s.z,p=a0.a,o=a3,n=0,m=0,l=0;l<=a9;++l,m=k){k=u[l]
j=v.QA(0,m)
i=v.QA(m,k)
h=k===v.r?v.e:j+i
g=i+v.biE(m,k)
n+=g
f=l===a9
if(f)g+=a4-n
C.aK.iB(w,0,a1)
A.eqV(a1,x,v,m,k)
e=a0.a9I(a2,o,g,m,k,j,h,a8)
d=f&&a6
if(e>1){A.Wd(a5,d,2,e)
a5.mV(t,0,e)
r.pr()
q.pr()
s.pr()
p.pr()}else{if(e===1){A.Wd(a5,d,1,g)
a5.b6(a2[o])}else{A.Wd(a5,d,0,g)
a5.mV(a2,o,o+g)}C.aK.iB(a1,0,w)}o+=g}x=a1[0]
a7.$flags&2&&B.E(a7)
a7[0]=x
a7[1]=a1[1]
a7[2]=a1[2]},
a9I(d,e,f,g,h,i,j,k){var x=this,w=h-g,v=w===0||C.e.f6(j-i,w)>=20,u=x.f,t=x.c,s=x.a.beU(u,0,t.a,i,j,v),r=s+x.d.beT(u,s,t,g,h)
if(r>=f-(C.e.aY(f,x.as)+2))r=0
if(!k&&r<25&&f>1&&A.ebI(d,e,e+f))return 1
return r}}
A.bxT.prototype={
a6c(d,e,f,g,h,i){var x,w,v=f<g?f:g
if(v<131072||i<3)return v
x=h.a
w=D.cNR[x]
if(x===3&&h.r>1)w=3
return w===0?this.aMf(d,e,v):this.aFN(d,e,v,w-1)},
aMf(d,e,f){var x,w,v,u,t,s,r=this,q=r.a
r.FS(d,e,512,q,1,8)
r.d=512
x=r.b
r.FS(d,e+f-512,512,x,1,8)
r.e=512
if(!r.aaZ(0,8))return f
w=C.e.aY(f,1)
v=r.c
r.FS(d,e+w-256,512,v,1,8)
u=r.VC(q,r.d,v,512,8)
t=r.VC(x,r.e,v,512,8)
s=u-t
if((s<0?-s:s)<87381)return w
return u>t?C.e.aY(f,2):f-C.e.aY(f,2)},
aFN(d,e,f,g){var x,w,v,u,t,s,r,q,p,o,n=this,m=D.cxU[g],l=D.cCb[g],k=n.a
n.FS(d,e,8191,k,m,l)
x=C.e.f6(8191,m)
n.d=x
for(w=f-8192,v=n.b,u=k.$flags|0,t=3,s=8192;s<=w;s+=8192){n.FS(d,e+s,8191,v,m,l)
n.e=x
if(n.aaZ(t,l))return s
for(r=C.e.d_(1,l),q=0;q<r;++q){p=k[q]
o=v[q]
u&2&&B.E(k)
k[q]=p+o}n.d=n.d+n.e
if(t>0)--t}return f},
FS(d,e,f,g,h,i){var x,w,v,u,t
C.aK.ei(g,0,C.e.d_(1,i),0)
if(i===8){for(x=g.$flags|0,w=0;w<f;w+=h){v=d[e+w]
u=g[v]
x&2&&B.E(g)
g[v]=u+1}return}t=32-i
for(x=g.$flags|0,w=0;w<f;w+=h){v=e+w
v=C.e.mh(((d[v]|d[v+1]<<8)>>>0)*2654435769>>>0,t)
u=g[v]
x&2&&B.E(g)
g[v]=u+1}},
aaZ(d,e){var x=this
return x.VC(x.a,x.d,x.b,x.e,e)>=C.e.a6(x.d*x.e*(14+d),16)},
VC(d,e,f,g,h){var x,w,v,u
for(x=C.e.d_(1,h),w=0,v=0;v<x;++v){u=d[v]*g-f[v]*e
w+=u<0?-u:u}return w}}
A.aiT.prototype={
gFT(){var x=this.at
if(x===$)x=this.at=new A.Dj(this.a,new Uint8Array(65536),D.ag)
return x},
gM2(){var x,w=this,v=w.ax
if(v===$){w.gKy()
x=A.d4V(w.y,w.as)
w.ax!==$&&B.aC()
v=w.ax=x}return v},
gEJ(){var x,w=this,v=w.ay
if(v===$){x=C.e.d_(1,w.gM2().b)
w.ay!==$&&B.aC()
w.ay=x
v=x}return v},
gamC(){var x,w,v,u=this,t=u.ch
if(t===$){x=u.as
if(x<1)w=1
else{v=u.gEJ()
x=x<v?x:v
w=x}u.ch!==$&&B.aC()
t=u.ch=w}return t},
gDJ(){var x,w=this,v=w.CW
if(v===$){x=w.gamC()
x=x<131072?x:131072
w.CW!==$&&B.aC()
v=w.CW=x}return v},
gDK(){var x,w=this,v=w.cx
if(v===$){x=A.dgg(w.gDJ(),w.gM2())
w.cx!==$&&B.aC()
w.cx=x
v=x}return v},
gUz(){var x,w,v,u,t,s=this,r=s.dy
if(r===$){x=s.gDK().b
w=x.ga6h()
v=s.gEJ()
if(w<v)w=v
s.gKy()
u=s.gDJ()
x=x.gTx()
t=new Uint8Array(v+w+u+x)
s.dy!==$&&B.aC()
s.dy=t
r=t}return r},
gKy(){return null},
b_e(){return},
p6(){var x=this,w=x.as,v=x.k1,u=x.e,t=x.d
if(v+(u-t)>w)throw B.y(A.eJ("Input is longer than contentSize "+w))
v=x.gDJ()
if(w===v)return
while(x.e-x.d>=v){x.acn(v)
x.abw(!1)}},
qM(){var x=this,w=x.as,v=x.k1,u=x.e-x.d
if(v+u!==w)throw B.y(A.eJ("Input is "+(v+x.gbaR())+" bytes, contentSize is "+w))
if(!x.id&&v===0&&u===0){x.id=!0
v=x.gFT()
x.gKy()
A.eqP(v,!0,x.y,0,!0)}else x.amJ()
v=x.e-x.d
if(v>0)x.acn(v)
x.abw(!0)
v=x.gFT()
A.ekN(v,x.dx.E_().b)
v.ux()},
acn(d){var x,w,v,u,t,s,r,q=this
q.b_e()
x=q.fx
w=q.gUz()
if(x+d>w.length){x=q.fr
v=q.gEJ()
u=x>v?q.fr-v:0
x=q.gDK()
u-=C.e.S(u,x.b.gTx())
if(u>0){C.H.d4(w,0,q.fx-u,w,u)
q.fr-=u
q.fx-=u
v=q.fy
q.fy=v>u?v-u:0
x.zz(u)}}x=q.k1
if(x>0){t=q.k2
if(t===$){v=q.gamC()
s=q.gDJ()
q.k2!==$&&B.aC()
t=q.k2=v+s}x=C.e.S(x,t)===0}else x=!1
if(x){x=q.gDK().b
x.p2=x.p4=q.fx}x=q.b
v=q.d
r=B.fj(x,v,v+d)
v=q.fx
C.H.eB(w,v,v+d,r)
q.dx.l0(w,q.fx,d)
q.fx+=d
q.k1+=d
q.dX(0,d)},
abw(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.amJ()
x=l.fx-l.fr
if(x===0){if(d){w=l.gDK()
v=l.gUz()
u=l.fr
w.Pr(v,u,u,l.fy,l.gFT(),!0,l.db)}return}for(w=l.db,v=l.cy;x>0;){u=l.gUz()
t=v.a6c(u,l.fr,x,l.gDJ(),l.gM2(),l.go)
s=l.gDK()
r=s.b
q=r.R8
if(q!==0&&l.fr+t-q>l.gEJ())r.R8=0
p=r.R8!==0?l.fy:l.fr-l.gEJ()
r=l.gFT()
o=r.c
q=l.fr
n=l.fy
if(p>n)n=p
m=d&&t===x
s.Pr(u,q,q+t,n,r,m,w)
l.go=l.go+(t-(r.c-o))
l.fr+=t
x-=t}},
amJ(){var x,w,v,u=this
if(u.id)return
u.id=!0
x=u.as
w=u.gFT()
v=u.gM2().b
u.gKy()
A.dgj(w,x,x<=C.e.d_(1,v),!0,v,0)
return}}
A.d1u.prototype={}
A.bxY.prototype={
beY(d,e,f,g,h,i){var x=d.IB(e)
if(x!=null){this.amH(null,x,0,e,f,!1,h,i)
return}this.amH(d,null,0,e,f,!1,h,i)},
amH(b7,b8,b9,c0,c1,c2,c3,c4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=null,b3=c3==null,b4=!b3&&c3.c>=8&&!C.H.ga2(c3.b)?c3:b2,b5=b4==null,b6=b5?b2:b4.b.length
if(b6==null)b6=0
b3=b3?b2:c3.c
x=A.d4V(c4,c0+(b3==null?0:b3))
b3=x.b
w=C.e.d_(1,b3)
v=c0<=w
u=v?c0:w
t=c1.gt(c1)
s=b5?b2:b4.a
A.dgj(c1,c0,v,!1,b3,s==null?0:s)
r=u<131072?u:131072
q=A.dgg(r,x)
b3=q.b
p=b3.gTx()
o=b3.ga6h()
if(o<w)o=w
s=b8==null
n=!s
if(!n||!b5){m=s&&w+o+r+p<c0?w+o+r+p:c0
l=new Uint8Array(b6+m)
if(!b5)C.H.eB(l,0,b6,b4.b)
if(n)C.H.d4(l,b6,b6+c0,b8,b9)
k=b6
j=l}else{k=b9
j=b8}i=k-b6
n=this.b
h=b5?b2:b4.d
C.aK.iB(n,0,h==null?$.cYV():h)
if(!b5)q.bkM(j,i,k,b4)
if(c0===0)q.Pr(j,k,k,i,c1,!0,n)
g=s?k:k+c0
f=s?0:c0
for(b5=this.c,s=j.length,h=q.r,e=0,d=0;d<c0;k=a9){if(g-k<r&&f<c0){if(g===s){a0=k>w?k-w:0
a0-=C.e.S(a0,p)
g-=a0
C.H.d4(j,0,g,j,a0)
k-=a0
i=i>a0?i-a0:0
b3.zz(a0)
if(h!=null)h.zz(a0)}a1=s-g
a2=c0-f
if(a1>a2)a1=a2
for(a3=0;a3<a1;){a4=b7.oM(j,g+a3,a1-a3)
if(a4<=0)throw B.y(A.eJ("zstd: the input ended "+a1+" bytes early"))
a3+=a4}g+=a1
f+=a1}a5=b5.a6c(j,k,c0-d,r,x,e)
a6=b3.R8
a7=(a6!==0&&k+a5-a6>w?b3.R8=0:a6)!==0?i:k-w
a8=c1.gt(c1)
a9=k+a5
a6=a7>i?a7:i
d+=a5
q.Pr(j,k,a9,a6,c1,d===c0,n)
e+=a5-(c1.gt(c1)-a8)
if(d===a5&&d<c0){b0=c0+C.e.aY(c0,7)+64
b1=c1.gt(c1)-t
a1=b1+C.e.f6(b1*(c0-d),d)
a1+=C.e.aY(a1,3)
c1.tX(t+(a1<b0?a1:b0))}}}}
A.by1.prototype={}
A.by0.prototype={}
A.aiX.prototype={
p(d){return"ZstdFseException: "+this.a}}
A.aiW.prototype={
p(d){return"ZstdFseEncoderException: "+this.a}}
A.by_.prototype={
Bq(d,e,f,g,h,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=C.e.cM(1,f)
j.c=f
j.d=e
a0.$flags&2&&B.E(a0)
a0[0]=0
for(x=e+1,w=1;w<=x;++w){v=w-1
u=d[v]
v=a0[v]
a0[w]=v+(u===-1?1:u)}A.d4W(d,e,i,g,h)
for(x=j.a,v=x.$flags|0,t=0;t<i;++t){s=g[t]
r=a0[s]
a0[s]=r+1
v&2&&B.E(x)
x[r]=i+t}for(q=j.b,x=q.$flags|0,p=(f<<16>>>0)-i,o=(f+1<<16>>>0)-i,n=0,w=0;w<=e;++w){u=d[w]
if(u===0){m=o
l=0}else if(u===-1||u===1){l=n-1;++n
m=p}else{k=f-(C.e.ghM(u-1)-1)
m=(k<<16>>>0)-C.e.cM(u,k)
l=n-u
n+=u}v=w*2
x&2&&B.E(q)
q[v]=m
q[v+1]=l}},
yz(d){var x=this.b,w=d*2,v=x[w],u=C.e.aY(v+32768,16)
return this.a[C.e.aY((u<<16>>>0)-v,u)+x[w+1]]},
qJ(d,e,f){var x=this.b,w=f*2,v=C.e.aY(e+x[w],16)&63
d.fc(0,e,v)
return this.a[C.e.xD(e,v)+x[w+1]]}}
A.by4.prototype={}
A.aj_.prototype={
p(d){return"ZstdHuffmanException: "+this.a}}
A.by3.prototype={}
A.aiZ.prototype={
p(d){return"ZstdHuffmanEncoderException: "+this.a}}
A.by2.prototype={
ng(d,e){var x,w,v,u,t,s,r,q,p=this
p.r=0
for(x=0,w=0;w<256;++w)if(d[w]!==0){++x
p.r=w}if(x<2)return!1
if(p.c)v=p.b2o(d,x)
else{u=C.e.ghM(e-1)-1-1
v=u>=0&&u<11?u:11
t=C.e.ghM(e)-1+1
s=C.e.ghM(p.r)-1+2
r=t<s?t:s
if(r>v)v=r
if(v<5)v=5}p.ajL(d)
q=x-1
p.f=p.aeL(q,v,p.amP(q))
p.a8j(q)
return!0},
b2o(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=C.e.ghM(e)-1+1
for(x=l.b,w=e-1,v=l.d,u=k,t=4611686018427388e3,s=11;u<=11;++u){l.ajL(d)
r=l.aeL(w,u,l.amP(w))
if(r<u&&u>k)break
l.f=r
l.a8j(w)
q=l.a4V(v,0)
if(q<0)continue
for(p=l.r,o=0,n=0;n<=p;++n)o+=x[n]*d[n]
m=C.e.aY(o,3)+q
if(m>t+1)break
if(m<t){s=u
t=m}}return s},
ajL(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.Q
C.aK.ei(j,0,192,0)
for(x=0;x<=k.r;++x){w=d[x]
if(w!==0){v=w<165?w:A.MR(w)+158
u=j[v]
j.$flags&2&&B.E(j)
j[v]=u+1}}for(v=j.$flags|0,u=k.as,t=u.$flags|0,s=191;s>0;s=q){r=j[s]
q=s-1
p=j[q]
v&2&&B.E(j)
j[q]=p+r
t&2&&B.E(u)
u[s]=r}for(v=k.w,p=v.$flags|0,o=k.z,n=o.$flags|0,x=0;x<=k.r;++x){w=d[x]
if(w!==0){m=(w<165?w:A.MR(w)+158)+1
l=u[m]
t&2&&B.E(u)
u[m]=l+1
p&2&&B.E(v)
v[l]=w
n&2&&B.E(o)
o[l]=x}}for(s=165;s<191;++s){v=u[s]
t=j[s]
if(v-t>1)k.Yz(t,v-1)}},
Yz(d,e){var x,w,v,u,t,s=this
if(e-d<8){s.aS0(d,e)
return}for(x=e,w=d;w<x;){v=s.aYQ(w,x)
u=v-1
t=v+1
if(v-w<x-v){s.Yz(w,u)
w=t}else{s.Yz(t,x)
x=u}}},
aS0(d,e){var x,w,v,u,t,s,r,q,p,o
for(x=d+1,w=this.w,v=w.$flags|0,u=this.z,t=u.$flags|0;x<=e;++x){s=w[x]
r=u[x]
q=x
for(;;){if(!(q>d&&w[q-1]<s))break
p=q-1
o=w[p]
v&2&&B.E(w)
w[q]=o
o=u[p]
t&2&&B.E(u)
u[q]=o
q=p}v&2&&B.E(w)
w[q]=s
t&2&&B.E(u)
u[q]=r}},
aYQ(d,e){var x,w=this.w,v=w[e],u=d-1
for(x=d;x<e;++x)if(w[x]>v){++u
this.akn(u,x)}w=u+1
this.akn(w,e)
return w},
akn(d,e){var x=this.w,w=x[d],v=this.z,u=v[d],t=x[e]
x.$flags&2&&B.E(x)
x[d]=t
t=v[e]
v.$flags&2&&B.E(v)
v[d]=t
x[e]=w
v[e]=u},
amP(d){var x,w,v,u,t,s,r=257+d-1,q=this.w,p=q[d],o=d-1,n=q[o]
q.$flags&2&&B.E(q)
q[257]=p+n
n=this.x
n.$flags&2&&B.E(n)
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
q.$flags&2&&B.E(q)
q[r]=0
for(w=r-1;w>=257;--w)q[w]=q[n[w]]+1
for(w=0;w<=d;++w)q[w]=q[n[w]]+1
return r},
aeL(d,e,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this.y,f=g[d]
if(f<=e)return f
x=f-e
w=C.e.cM(1,x)
for(v=g.$flags|0,u=d,t=0;s=g[u],s>e;){t+=w-C.e.cM(1,f-s)
v&2&&B.E(g)
g[u]=e;--u}for(;;){if(!(u>=0&&g[u]===e))break;--u}t=C.e.uk(t,x)
for(x=this.at,s=x.$flags|0,r=0;r<14;++r){s&2&&B.E(x)
x[r]=4294967295}for(q=u,p=e;q>=0;--q){o=g[q]
if(o>=p)continue
s&2&&B.E(x)
x[e-o]=q
p=o}for(n=this.w;t>0;){m=C.e.ghM(t)-1+1
for(;m>1;m=k){l=x[m]
k=m-1
j=x[k]
if(l===4294967295)continue
if(j===4294967295)break
if(n[l]<=2*n[j])break}for(;;){if(!(m<14&&x[m]===4294967295))break;++m}if(m>=14)throw B.y(new A.aiZ("No rank left to widen",null,null))
i=m-1
t-=C.e.cM(1,i)
q=x[m]
h=g[q]
v&2&&B.E(g)
g[q]=h+1
if(x[i]===4294967295){s&2&&B.E(x)
x[i]=q}if(q===0){s&2&&B.E(x)
x[m]=4294967295}else{i=q-1
s&2&&B.E(x)
x[m]=i
if(g[i]!==e-m)x[m]=4294967295}}while(t<0){n=x[1]
if(n===4294967295){while(g[u]===e)--u
n=u+1
i=g[n]
v&2&&B.E(g)
g[n]=i-1
s&2&&B.E(x)
x[1]=n;++t
continue}++n
i=g[n]
v&2&&B.E(g)
g[n]=i-1
i=x[1]
s&2&&B.E(x)
x[1]=i+1;++t}return e},
a8j(d){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this
for(x=e.f,w=e.ax,v=w.$flags|0,u=0;u<=x;++u){v&2&&B.E(w)
w[u]=0}for(t=e.y,s=0;s<=d;++s){r=t[s]
q=w[r]
v&2&&B.E(w)
w[r]=q+1}for(v=e.ay,r=v.$flags|0,p=0;x>0;--x){r&2&&B.E(v)
v[x]=p
p=p+w[x]>>>1}for(w=e.b,q=w.$flags|0,o=e.a,n=o.$flags|0,m=e.e,l=m.$flags|0,k=0;k<256;++k){q&2&&B.E(w)
w[k]=0
n&2&&B.E(o)
o[k]=0
l&2&&B.E(m)
m[k]=0}for(j=e.z,x=0;x<=d;++x){i=j[x]
h=t[x]
q&2&&B.E(w)
w[i]=h}for(t=e.r,k=0;k<=t;++k){g=w[k]
if(g!==0){f=v[g]
r&2&&B.E(v)
v[g]=f+1
n&2&&B.E(o)
o[k]=f
l&2&&B.E(m)
m[k]=(f|g<<16)>>>0}}},
bim(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
g.f=e
x=d.length
g.r=x-1
for(w=g.b,v=w.$flags|0,u=g.a,t=u.$flags|0,s=g.e,r=s.$flags|0,q=0;q<256;++q){v&2&&B.E(w)
w[q]=0
t&2&&B.E(u)
u[q]=0
r&2&&B.E(s)
s[q]=0}p=g.ax
C.cI.ei(p,0,12,0)
for(o=e+1,n=p.$flags|0,q=0;q<x;++q){m=d[q]
if(m!==0){l=o-m
v&2&&B.E(w)
w[q]=l
k=p[l]
n&2&&B.E(p)
p[l]=k+1}}for(v=g.ay,o=v.$flags|0,j=e,i=0;j>0;--j){o&2&&B.E(v)
v[j]=i
i=i+p[j]>>>1}for(q=0;q<x;++q){l=w[q]
if(l!==0){h=v[l]
o&2&&B.E(v)
v[l]=h+1
t&2&&B.E(u)
u[q]=h
r&2&&B.E(s)
s[q]=(h|l<<16)>>>0}}},
a4V(d,e){var x,w,v,u,t,s,r=this,q=r.r,p=new Uint8Array(q)
for(x=r.f+1,w=r.b,v=0;v<q;++v){u=w[v]
p[v]=u===0?0:x-u}q=e+1
t=r.aHo(d,q,p)
if(t>1&&t<C.e.a6(r.r,2)){d.$flags&2&&B.E(d)
d[e]=t
return t+1}x=r.r
if(x>128)return-1
d.$flags&2&&B.E(d)
d[e]=128+x-1
for(v=0;v<x;v+=2){w=v+1
s=w<x?p[w]:0
d[q+(v>>>1)]=(p[v]<<4|s)>>>0}return C.e.aY(x+1,1)+1},
aHo(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=f.length
if(g<=2)return 0
x=new Uint32Array(13)
for(w=0,v=0;v<g;++v){u=f[v]
x[u]=x[u]+1
if(u>w)w=u}for(t=0,u=0;u<=w;++u){s=x[u]
if(s>t)t=s}if(t===g||t===1)return 0
r=A.d4U(6,g,w)
q=w+1
p=new Int16Array(q)
if(!A.d4T(p,x,g,w,r,!1))return 0
o=A.cXs(d,e,p,w,r)
n=A.K7(r,q)
m=C.e.cM(1,r)
m=new Uint8Array(m)
q=new Uint16Array(q)
n.Bq(p,w,r,m,q,new Uint32Array(w+2))
l=new A.Wc(B.hV(d),e+o)
k=g-1
j=k-1
if((g&1)!==0){i=n.yz(f[k])
h=n.yz(f[j])
k=j-1
i=n.qJ(l,i,f[k])
l.hB()}else{h=n.yz(f[k])
i=n.yz(f[j])
k=j}if((g-2&2)!==0){--k
h=n.qJ(l,h,f[k]);--k
i=n.qJ(l,i,f[k])
l.hB()}while(k>0){--k
h=n.qJ(l,h,f[k]);--k
i=n.qJ(l,i,f[k]);--k
h=n.qJ(l,h,f[k]);--k
i=n.qJ(l,i,f[k])
l.hB()}l.fc(0,h,r)
l.hB()
l.fc(0,i,r)
l.hB()
return l.cH()-e},
apP(d,e,f,g,h){var x,w,v,u,t,s,r,q=h-g
if(q<256||this.ch)return this.abx(d,e,f,g,h)
x=C.e.aY(q+3,2)
w=e+6
for(v=d.$flags|0,u=0;u<4;++u){t=g+u*x
s=this.abx(d,w,f,t,u===3?h:t+x)
if(s>0)r=u<3&&s>65535
else r=!0
if(r)return-1
if(u<3){r=e+u*2
v&2&&B.E(d)
d[r]=s&255
d[r+1]=C.e.aY(s,8)&255}w+=s}return w-e},
abx(d,e,f,g,h){var x,w,v,u,t=new A.Wc(B.hV(d),e)
for(x=this.e,w=h;w>g;){v=0
for(;;){if(!(v<4&&w>g))break;--w
u=x[f[w]]
t.a_S(u&65535,u>>>16);++v}t.hB()}return t.cH()-e}}
A.by6.prototype={
awE(d){var x,w,v=this,u=v.f+d,t=v.a,s=v.b
for(;;){if(!(u!==0&&v.e<v.d))break
x=v.e
w=t[x]+s[x]
if(u>=w){u-=w
v.e=x+1}else{v.f=u
return}}v.f=0}}
A.byd.prototype={
asX(d,e,f,g,h,i){var x,w,v=this,u=v.a
if(u!=null){x=u.d
x=x===0||v.b>=x}else x=!0
if(x)return f
x=v.e
if(g>=x){if(g>x)v.O_(u,g-x)
v.amQ(u,g,h)}if(g<v.d||g>=v.e)return f
w=v.e-g
if(w<i)return f
if(f!==0)x=w>d[f-1]&&f<4096
else x=!0
if(x){d.$flags&2&&B.E(d)
d[f]=w
x=v.f
e.$flags&2&&B.E(e)
e[f]=x+3;++f}return f},
amQ(d,e,f){var x,w,v,u,t,s,r=this,q=r.b
if(q>=d.d){r.e=r.d=4294967295
return}x=d.a[q]
w=d.b[q]
v=e+f
u=r.c
t=u<x?x-u:0
s=t===0?w-(u-x):w
if(t>=f){r.e=r.d=4294967295
r.O_(d,f)
return}u=e+t
r.d=u
u+=s
r.e=u
r.f=d.c[q]
if(u>v){r.e=v
r.O_(d,v-e)}else r.O_(d,t+s)},
O_(d,e){var x,w,v,u=this,t=u.c+e,s=d.a,r=d.b
for(;;){x=t!==0
if(!(x&&u.b<d.d))break
w=u.b
v=s[w]+r[w]
if(t>=v){t-=v
u.b=w+1}else{u.c=t
break}}if(!x||u.b===d.d)u.c=0}}
A.by5.prototype={
zz(d){var x,w,v,u,t
for(x=this.e,w=x.length,v=0;v<w;++v){u=x[v]
t=u<=d?0:u-d
x.$flags&2&&B.E(x)
x[v]=t}x=this.CW
this.CW=x>d+1?x-d:1},
bfA(d,e,f){var x,w,v,u,t,s,r,q,p,o,n=this,m=C.e.cM(1,n.c)-1
n.ay=4294967295
x=n.ch=0
for(w=n.y,v=n.a,u=n.x,t=e+v,s=e;s<f;){r=n.abO(d,s,f-s)
for(q=x;q<n.as;++q){p=s+w[q]
if(p<t)continue
o=p-v
u.eI()
u.l0(d,o,v)
n.NZ((u.E_().b&m)>>>0,u.E_().a,o)}s+=r}},
auO(d,e,f,g,h){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=this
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
o=p+1-C.e.d_(1,u)
if(o>j.CW)j.CW=o
n=p-s
m=n<v?n:j.aMk(d,e,s,p,h)
l=h.d
if(q<l){k=x[q]
t&2&&B.E(x)
x[q]=k+r
r=m}else r+=n
q=l
s=p}},
aMk(c4,c5,c6,c7,c8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=this,b5=c8.a,b6=b5.length,b7=c7-8,b8=b4.CW-1,b9=b4.b,c0=C.e.cM(1,b9),c1=C.e.cM(1,b4.c)-1,c2=b4.a,c3=c6+c2
b4.ay=4294967295
b4.ch=0
for(x=b5.$flags|0,w=c8.b,v=w.$flags|0,u=c8.c,t=u.$flags|0,s=b4.f,r=b4.e,q=b4.y,p=b4.z,o=b4.Q,n=b4.x,m=q.$flags|0,l=p.$flags|0,k=o.$flags|0,j=c6;c3<b7;){i=b4.abO(c4,c3,b7-c3)
h=b4.as
for(g=0;g<h;++g){f=c3+q[g]-c2
n.eI()
n.l0(c4,f,c2)
m&2&&B.E(q)
q[g]=f
e=n.E_().b
l&2&&B.E(p)
p[g]=(e&c1)>>>0
e=n.E_().a
k&2&&B.E(o)
o[g]=e}for(e=c3+i,g=0;g<h;++g){f=q[g]
d=p[g]
a0=o[g]
if(f<j){b4.NZ(d,a0,f)
continue}a1=C.e.cM(d,b9)
for(a2=0,a3=0,a4=0,a5=-1,a6=0;a6<c0;++a6){a7=a1+a6
a8=r[a7]
if(s[a7]!==a0||a8<=b4.CW)continue
a9=a8-1
b0=A.ebL(c4,c5,f,a9,c7)
if(b0<c2)continue
b1=A.ebM(c4,f,j,a9,b8)
b2=b0+b1
if(b2>a2){a5=a9
a4=b1
a3=b0
a2=b2}}if(a5<0){b4.NZ(d,a0,f)
continue}b3=c8.d
if(b3===b6){b5=c7-j
return b5<0?0:b5}x&2&&B.E(b5)
b5[b3]=f-a4-j
v&2&&B.E(w)
w[b3]=a3+a4
t&2&&B.E(u)
u[b3]=f-a5
c8.d=b3+1
b4.NZ(d,a0,f)
j=f+a3
if(j>e){c3=j-i
break}}c3+=i}b5=c7-j
return b5<0?0:b5},
aL7(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.ch,j=l.ay
for(x=l.ax,w=l.at,v=l.y,u=v.$flags|0,t=0,s=0;s<f;j=o){r=d[e+s]
q=r*2
p=(j&2147483647)*2+D.Ok[q+1]
o=p>>>0
q=D.Ok[q]
n=p>=4294967296?1:0
k=(((k&2147483647)*2|j>>>31)>>>0)+q+n>>>0;++s
if((k&x)>>>0===0&&(o&w)>>>0===0){m=t+1
u&2&&B.E(v)
v[t]=s
if(m===64){t=m
j=o
break}t=m}}l.ch=k
l.ay=j
l.as=t
return s},
abO(d,e,f){return this.aL7(d,e,f)},
NZ(d,e,f){var x=this,w=x.b,v=x.r,u=C.e.cM(d,w)+v[d],t=x.e
t.$flags&2&&B.E(t)
t[u]=f+1
t=x.f
t.$flags&2&&B.E(t)
t[u]=e
t=v[d]
w=C.e.cM(1,w)
v.$flags&2&&B.E(v)
v[d]=(t+1&w-1)>>>0}}
A.by7.prototype={}
A.by9.prototype={
bih(d,e){var x,w,v
this.a.bim(d,e)
this.e=!0
x=d.length
w=x===256
v=0
for(;;){if(!(w&&v<x))break
w=d[v]!==0;++v}this.y=w},
pr(){var x,w=this
if(w.r){x=w.a
w.a=w.b
w.b=x}w.e=w.f
w.y=w.z},
beU(d,e,f,g,h,i){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.r=!1
l.f=l.e
x=l.y
l.z=x
w=h-g
if(!l.x){v=w<(x?6:l.w)
x=v}else x=!0
if(x)return A.wu(d,e,f,g,w,0)
if(i&&w>=40960)if(l.ahd(f,g)+l.ahd(f,h-4096)<=68)return A.wu(d,e,f,g,w,0)
x=w>=1024
v=x?1:0
u=w>=16384
t=u?1:0
if(l.as&&w<=1024&&l.y)return l.a_K(d,e,f,g,h,3+v+t,w)
s=l.amR(f,g,h)
if(s===w)return A.wu(d,e,f,g,w,1)
if(s<=C.e.aY(w,7)+4)return A.wu(d,e,f,g,w,0)
x=x?1:0
v=u?1:0
r=3+x+v
q=l.e?l.JK(l.a):-1
if(l.as&&w<=1024&&q>=0)return l.a_K(d,e,f,g,h,r,w)
if(!l.b.ng(l.c,w))return A.wu(d,e,f,g,w,0)
x=e+r
p=l.b.a4V(d,x)
if(p<0)return A.wu(d,e,f,g,w,0)
o=p+12>=w
if(q>=0)v=o||C.e.aY(q,3)<=p+C.e.aY(l.JK(l.b),3)
else v=!1
if(v)return l.a_K(d,e,f,g,h,r,w)
if(o)return A.wu(d,e,f,g,w,0)
v=l.b
v.ch=l.y&&r===3
n=v.apP(d,x+p,f,g,h)
if(n<0)return A.wu(d,e,f,g,w,0)
m=p+n
if(m>=w-(C.e.aY(w,l.Q)+2))return A.wu(d,e,f,g,w,0)
l.f=l.r=!0
l.z=!1
A.dgn(d,e,w,m,r,2,l.b.ch)
return r+m},
a1y(d,e,f,g){var x,w,v,u,t,s,r=this,q=g-f
if(q<=(r.y?6:63))return q
x=r.amR(e,f,g)
if(x===q)return 1
if(x<=C.e.aY(q,7)+4)return q
w=r.e?r.JK(r.a):-1
if(!r.b.ng(r.c,q))return q
v=r.b.a4V(d,0)
if(v<0)return q
u=C.e.aY(r.JK(r.b),3)
if(w>=0){t=C.e.aY(w,3)
if(t<q)s=t<=v+u||v+12>=q
else s=!1
if(s)return A.dgm(t,q)}s=u+v
if(s>=q)return q
return A.dgm(s,q)},
a_K(d,e,f,g,h,i,j){var x,w=this,v=w.a
v.ch=w.y&&i===3
x=v.apP(d,e+i,f,g,h)
if(x<0||x>=j-(C.e.aY(j,w.Q)+2))return A.wu(d,e,f,g,j,0)
A.dgn(d,e,j,x,i,3,w.a.ch)
return i+x},
ahd(d,e){var x,w,v,u,t,s=this.c
C.aK.ei(s,0,256,0)
for(x=s.$flags|0,w=0,v=0;v<4096;++v){u=d[e+v]
t=s[u]+1
x&2&&B.E(s)
s[u]=t
if(t>w)w=t}return w},
amR(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m,l=this.d
C.aK.ei(l,0,1024,0)
x=B.hV(d)
w=f-8
for(v=l.$flags|0,u=e;u<=w;){t=x.getUint32(u,!0)
s=x.getUint32(u+4,!0)
r=t&255
q=l[r]
v&2&&B.E(l)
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
v&2&&B.E(l)
l[r]=q+1}for(v=this.c,r=v.$flags|0,o=0,n=0;n<256;++n){m=l[n]+l[256+n]+l[512+n]+l[768+n]
r&2&&B.E(v)
v[n]=m
if(m>o)o=m}return o},
JK(d){var x,w,v,u,t,s
for(x=d.b,w=this.c,v=0,u=0;u<256;++u){t=w[u]
if(t===0)continue
s=x[u]
if(s===0)return-1
v+=t*s}return v}}
A.bya.prototype={
lc(d,e,f){if(this.R8!==0)return e
return d-e>f?d-f:e},
ahj(d,e){return this.p4>this.lc(d,e,C.e.d_(1,this.a.b))},
eI(){var x=this,w=x.b
C.aK.ei(w,0,w.length,0)
w=x.c
C.aK.ei(w,0,w.length,0)
w=x.cx
C.aK.ei(w,0,w.length,0)
w=x.db
C.H.ei(w,0,w.length,0)
x.CW=x.p2=0
w=x.ch
C.aK.ei(w,0,w.length,0)
x.R8=0},
gTx(){var x=this.a
if(x.a>=4)return this.as+1
return A.byc(x)?C.e.cM(1,x.d):1},
ga6h(){var x=this
return x.b.length+x.c.length+x.cx.length+x.ch.length},
zz(d){var x=this,w=x.b,v=x.c
if(x.a.a>=4){A.byb(w,d)
A.byb(v,d)}else{A.DQ(w,d)
A.DQ(v,d)}A.DQ(x.cx,d)
A.DQ(x.ch,d)
w=x.p2
x.p2=w>d?w-d:0
w=x.CW
x.CW=w>d?w-d:0
w=x.p4
x.p4=w>d?w-d:0
w=x.R8
x.R8=w>d?w-d:0},
bkL(d,e,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.a,i=j.c,h=i+3,g=j.d,f=g+1
if(f>h)h=f
x=h<31&&a0-e>C.e.cM(1,h)?a0-C.e.cM(1,h):e
k.R8=a0
w=a0-8
if(w<=x){k.CW=k.p2=a0
return}v=B.hV(d)
j=j.a
if(j===0)for(j=w+2,i=k.b,g=k.f,u=k.e,t=i.$flags|0,s=x;r=s+3,r<j;s=r){q=A.ey(v,s,g,u)
t&2&&B.E(i)
i[q]=s+1}else if(j===1){p=64-i
o=64-g
for(j=k.b,i=j.$flags|0,g=k.c,u=k.f,t=g.$flags|0,s=x;r=s+3,r-1<=w;s=r){q=A.ey(v,s,8,p)
n=s+1
i&2&&B.E(j)
j[q]=n
q=A.ey(v,s,u,o)
t&2&&B.E(g)
g[q]=n
continue}}else{j=k.at
if(j===0)k.a_O(v,x,w)
else if(j===1){m=C.e.cM(1,g)-1
for(j=k.f,i=k.e,g=k.c,u=k.b,t=g.$flags|0,q=u.$flags|0,s=x;s<w;){l=A.ey(v,s,j,i)
n=u[l]
t&2&&B.E(g)
g[(s&m)>>>0]=n;++s
q&2&&B.E(u)
u[l]=s}}else for(s=x;s<w;)s+=k.aeh(d,v,s,w,x,a0)}k.CW=k.p2=a0},
aY0(b8,b9,c0,c1,c2,c3,c4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=this,b4=c1-8,b5=b3.a,b6=C.e.d_(1,b5.b),b7=b3.lc(c1,c2,b6)
b5=b5.f
x=b5+(b5===0?1:0)+1
b5=b3.p4
w=c0===(b7>b5?b7:b5)&&b7>=b5?c0+1:c0
v=c4[0]
u=c4[1]
t=b3.lc(w,c2,b6)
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
h=A.ey(b9,w,q,p)
g=A.ey(b9,k,q,p)
f=r[h]
t=v>0
e=x
do{b5&2&&B.E(r)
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
a6=A.ey(b9,j,q,p)
r[g]=k+1
a0=f-1
if(a0>=b7&&b9.getUint32(k,!0)===b9.getUint32(a0,!0)){if(e<=4)r[a6]=j+1
d=k
w=d
break}f=r[a6]
g=A.ey(b9,i,q,p)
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
v=b0}a2+=b3.jO(b8,b9,w+a2,a0+a2,c1)
c3.mt(0,b8,m,w-m,a3,a2-3)
w+=a2
if(w<=b4){r[A.ey(b9,a9,q,p)]=a9+1
r[A.ey(b9,w-2,q,p)]=w-1
m=w
for(;;){if(!(u>0&&w<=b4&&b9.getUint32(w,!0)===b9.getUint32(w-u,!0)))break
b1=4+b3.jO(b8,b9,w+4,w-u+4,c1)
r[A.ey(b9,w,q,p)]=w+1
w+=b1
c3.mt(0,b8,m,0,1,b1-3)
m=w
b2=u
u=v
v=b2}}else m=w}c3.BZ(b8,m,c1)
b5=v!==0
t=b5?v:n
c4.$flags&2&&B.E(c4)
c4[0]=t
if(u!==0)b5=u
else b5=n!==0&&b5?n:o
c4[1]=b5
c4[2]=c4[2]},
aY1(c2,c3,c4,c5,c6,c7,c8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7=this,b8=c5-8,b9=b7.a,c0=b7.lc(c5,c6,C.e.d_(1,b9.b)),c1=b7.p4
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
h=A.ey(c3,n,v,u)
g=A.ey(c3,k,v,u)
f=w[h]-1
e=t>0
d=x
do{a2=j-t
b9&2&&B.E(w)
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
a8=A.ey(c3,j,v,u)
w[g]=k+1
if(f>=c0&&c3.getUint32(k,!0)===c3.getUint32(f,!0)){a0=k
k=j
a1=f
g=a8
n=a0
break}f=w[a8]-1
g=A.ey(c3,i,v,u)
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
t=b2}a4+=b7.jO(c2,c3,n+a4,a1+a4,c5)
c7.mt(0,c2,m,n-m,a5,a4-3)
n+=a4
if(k<n)w[g]=k+1
if(n<=b8){w[A.ey(c3,b1,v,u)]=b1+1
w[A.ey(c3,n-2,v,u)]=n-1
for(m=n;n<=b8;m=n,b4=s,s=t,t=b4){b5=n-s
if(s!==0){e=b7.p4
e=b5<e&&b5>e-4||c3.getUint32(b5,!0)!==c3.getUint32(n,!0)}else e=!0
if(e)break
b6=4+b7.jO(c2,c3,n+4,b5+4,c5)
w[A.ey(c3,n,v,u)]=n+1
n+=b6
c7.mt(0,c2,m,0,1,b6-3)}}else m=n}c7.BZ(c2,m,c5)
if(p!==0&&t!==0)q=p
b9=t!==0?t:p
c8.$flags&2&&B.E(c8)
c8[0]=b9
c8[1]=s!==0?s:q},
aXX(b2,b3,b4,b5,b6,b7,b8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=this,a8=b5-8,a9=a7.a,b0=a7.lc(b5,b6,C.e.d_(1,a9.b)),b1=a7.p4
if(b0>b1)b1=b0
x=64-a9.c
w=64-a9.d
v=b8[0]
u=b8[1]
for(a9=a7.b,t=a9.$flags|0,s=a7.f,r=a7.c,q=r.$flags|0,p=b4,o=p;p<a8;){n=A.ey(b3,p,s,w)
m=A.ey(b3,p,8,x)
l=r[n]-1
k=a9[m]-1
j=p+1
q&2&&B.E(r)
r[n]=j
t&2&&B.E(a9)
a9[m]=j
i=j-v
h=a7.p4
if(!(i<h&&i>h-4)&&v<=j-b0&&b3.getUint32(i,!0)===b3.getUint32(j,!0)){g=4+a7.jO(b2,b3,p+5,i+4,b5)
b7.mt(0,b2,o,j-o,1,g-3)}else{if(k>b0&&b3.getUint32(k,!0)===b3.getUint32(p,!0)&&b3.getUint32(k+4,!0)===b3.getUint32(p+4,!0)){g=8+a7.jO(b2,b3,p+8,k+8,b5)
f=k<b1?b0:b1
e=k
j=p
for(;;){if(!(j>o&&e>f&&b2[j-1]===b2[e-1]))break;--j;--e;++g}d=j-e
b7.mt(0,b2,o,j-o,d+3,g-3)}else if(l>b0&&b3.getUint32(l,!0)===b3.getUint32(p,!0)){a0=A.ey(b3,j,8,x)
a1=a9[a0]-1
a9[a0]=p+2
if(a1>b0&&b3.getUint32(a1,!0)===b3.getUint32(j,!0)&&b3.getUint32(a1+4,!0)===b3.getUint32(j+4,!0)){g=8+a7.jO(b2,b3,p+9,a1+8,b5)
e=a1}else{g=4+a7.jO(b2,b3,p+4,l+4,b5)
e=l
j=p}f=e<b1?b0:b1
for(;;){if(!(j>o&&e>f&&b2[j-1]===b2[e-1]))break;--j;--e;++g}d=j-e
b7.mt(0,b2,o,j-o,d+3,g-3)}else{p+=C.e.aY(p-o,8)+1
continue}u=v
v=d}j+=g
if(j<=a8){a2=p+2
h=a2+1
a9[A.ey(b3,a2,8,x)]=h
a3=j-1
a9[A.ey(b3,j-2,8,x)]=a3
r[A.ey(b3,a2,s,w)]=h
r[A.ey(b3,a3,s,w)]=j
for(p=j,o=p;p<=a8;o=p,a4=u,u=v,v=a4){a5=p-u
h=a7.p4
if(a5<h&&a5>h-4||u>p-b0||b3.getUint32(a5,!0)!==b3.getUint32(p,!0))break
a6=4+a7.jO(b2,b3,p+4,a5+4,b5)
b7.mt(0,b2,o,0,1,a6-3)
h=p+1
r[A.ey(b3,p,s,w)]=h
a9[A.ey(b3,p,8,x)]=h
p+=a6}}else{p=j
o=p}}b8.$flags&2&&B.E(b8)
b8[0]=v
b8[1]=u
b7.BZ(b2,o,b5)},
aXW(b9,c0,c1,c2,c3,c4,c5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=this,b3=c2-8,b4=b2.a,b5=C.e.d_(1,b4.b),b6=b2.lc(c2,c3,b5),b7=64-b4.c,b8=64-b4.d
b4=b2.p4
x=c1===(b6>b4?b6:b4)&&b6>=b4?c1+1:c1
w=c5[0]
v=c5[1]
u=b2.lc(x,c3,b5)
t=x-(u>b4?u:b4)
if(v>t){s=v
v=0}else s=0
if(w>t){r=w
w=0}else r=0
for(b4=b2.b,u=b2.f,q=b2.c,p=b4.$flags|0,o=q.$flags|0,n=c1;;){m=x+256
l=x+1
if(l>b3)break
k=A.ey(c0,x,8,b7)
j=b4[k]
i=w>0
h=1
g=0
do{d=A.ey(c0,x,u,b8)
a0=q[d]
f=x+1
p&2&&B.E(b4)
b4[k]=f
o&2&&B.E(q)
q[d]=f
a1=-1
a2=!1
if(i&&c0.getUint32(f-w,!0)===c0.getUint32(f,!0)){e=4+b2.uF(b9,c0,f+4,f-w+4,c2)
c4.mt(0,b9,n,f-n,1,e-3)
a2=!0
break}g=A.ey(c0,l,8,b7)
if(j!==0){a3=j-1
a3=a3>=b6&&c0.getUint32(a3,!0)===c0.getUint32(x,!0)&&c0.getUint32(a3+4,!0)===c0.getUint32(x+4,!0)}else a3=!1
if(a3){a1=j-1
e=8+b2.uF(b9,c0,x+8,a1+8,c2)
f=x
for(;;){if(!(f>n&&a1>b6&&b9[f-1]===b9[a1-1]))break;--f;--a1;++e}break}a4=b4[g]
if(a0!==0){a3=a0-1
a3=a3>=b6&&c0.getUint32(a3,!0)===c0.getUint32(x,!0)}else a3=!1
if(a3){a1=a0-1
e=4+b2.uF(b9,c0,x+4,a1+4,c2)
a5=a4-1
if(a5>b6&&c0.getUint32(a5,!0)===c0.getUint32(l,!0)&&c0.getUint32(a5+4,!0)===c0.getUint32(l+4,!0)){a6=8+b2.uF(b9,c0,l+8,a5+8,c2)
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
c4.mt(0,b9,n,f-n,a8+3,e-3)
v=w
w=a8}f+=e
if(f<=b3){a9=x+2
i=a9+1
b4[A.ey(c0,a9,8,b7)]=i
a3=f-1
b4[A.ey(c0,f-2,8,b7)]=a3
q[A.ey(c0,a9,u,b8)]=i
q[A.ey(c0,a3,u,b8)]=f
x=f
n=x
for(;;){if(!(x<=b3&&v>0&&c0.getUint32(x,!0)===c0.getUint32(x-v,!0)))break
b0=4+b2.uF(b9,c0,x+4,x-v+4,c2)
i=x+1
q[A.ey(c0,x,u,b8)]=i
b4[A.ey(c0,x,8,b7)]=i
c4.mt(0,b9,n,0,1,b0-3)
x+=b0
n=x
b1=v
v=w
w=b1}}else{x=f
n=x}}c4.BZ(b9,n,c2)
b4=w!==0
u=b4?w:r
c5.$flags&2&&B.E(c5)
c5[0]=u
if(v!==0)b4=v
else b4=r!==0&&b4?r:s
c5[1]=b4},
aXO(b1,b2,b3,b4,b5,b6,b7,b8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8=this,a9=a8.at===0?8:0,b0=b4-4-4-a9
a9=a8.a
x=a9.r
w=a8.p4
v=b3===(b5>w?b5:w)?b3+1:b3
if(a8.p2<b5)a8.p2=b5
u=b7[0]
t=b7[1]
s=C.e.d_(1,a9.b)
r=v<s?v:s
q=0
p=0
if(!a8.RG){if(t>r){p=t
t=0}if(u>r){q=u
u=0}}for(a9=b7.$flags|0,w=x>0,o=x===2,n=b3;v<b0;){m=v+1
l=m-u
k=u>0
j=!1
if(k)if(l>=(a8.RG?a8.lc(m,b5,s):b5)){i=a8.p4
i=!(l<i&&l>i-4)&&b2.getUint32(l,!0)===b2.getUint32(m,!0)
j=i}h=j?4+a8.jO(b1,b2,m+4,l+4,b4):0
g=1
if(!j||w){f=a8.Zg(b1,b2,v,b5,b4)
if(f>h){e=a8.p3+3
m=v
h=f}else e=g
if(h<4){d=C.e.aY(v-n,8)
a8.rx=(a8.RG?d:d+1)>8
v+=d+1
continue}for(;;){if(!(w&&v<b0)){g=e
break}A:{++v
a0=v-u
i=!1
if(k)if(a0>=(a8.RG?a8.lc(v,b5,s):b5)){i=a8.p4
i=!(a0<i&&a0>i-4)&&b2.getUint32(a0,!0)===b2.getUint32(v,!0)}if(i){a1=4+a8.jO(b1,b2,v+4,a0+4,b4)
if(a1*3>h*3-(C.e.ghM(e)-1)+1){m=v
e=g
h=a1}}a2=a8.Zg(b1,b2,v,b5,b4)
if(a2>=4&&a2*4-(C.e.ghM(a8.p3+3)-1)>h*4-(C.e.ghM(e)-1)+4){e=a8.p3+3
m=v
h=a2
break A}if(o&&v<b0){++v
a3=v-u
i=!1
if(k)if(a3>=(a8.RG?a8.lc(v,b5,s):b5)){i=a8.p4
i=!(a3<i&&a3>i-4)&&b2.getUint32(a3,!0)===b2.getUint32(v,!0)}if(i){a1=4+a8.jO(b1,b2,v+4,a3+4,b4)
if(a1*4>h*4-(C.e.ghM(e)-1)+1){m=v
e=g
h=a1}}a4=a8.Zg(b1,b2,v,b5,b4)
if(a4>=4&&a4*4-(C.e.ghM(a8.p3+3)-1)>h*4-(C.e.ghM(e)-1)+7){e=a8.p3+3
m=v
h=a4
break A}g=e}else g=e
break}}if(g>3){a5=g-3
a6=m-a5
k=a8.p4
if(a6<k)k=b5
else if(b5>k)k=b5
a7=A.ebP(b1,m,a6,n,k)
m-=a7
h+=a7
t=u
u=a5}}a8.rx=!1
b6.mt(0,b1,n,m-n,g,h-3)
a9&2&&B.E(b7)
b7[0]=u
b7[1]=t
v=a8.aRr(b1,b2,m+h,b0,b5,b4,b6,b7)
u=b7[0]
t=b7[1]
n=v}b6.BZ(b1,n,b4)
w=u!==0
o=w?u:q
a9&2&&B.E(b7)
b7[0]=o
if(t!==0)a9=t
else a9=q!==0&&w?q:p
b7[1]=a9},
aRr(d,e,f,g,h,i,j,k){var x,w,v,u,t,s,r=this
for(x=k.$flags|0,w=r.a.b;f<=g;){v=k[1]
u=f-v
t=!0
if(v!==0)if(u>=(r.RG?r.lc(f,h,C.e.d_(1,w)):h)){t=r.p4
t=u<t&&u>t-4||e.getUint32(u,!0)!==e.getUint32(f,!0)}if(t)break
s=4+r.jO(d,e,f+4,u+4,i)
t=k[0]
x&2&&B.E(k)
k[1]=t
k[0]=v
j.mt(0,d,f,0,1,s-3)
f+=s}return f},
Zg(d,e,f,g,h){var x=this,w=x.at
if(w===2)return x.aEL(d,e,f,g,h)
return w===1?x.aEK(d,e,f,g,h):x.aEJ(d,e,f,g,h)},
aEK(d,e,f,g,h){var x,w,v,u,t=this,s=t.a,r=t.lc(f,g,C.e.d_(1,s.b)),q=C.e.cM(1,s.d),p=q-1,o=f>q?f-q:0,n=C.e.d_(1,s.e),m=t.aRY(e,f)-1
s=t.c
x=f+4
w=3
v=0
for(;;){if(!(m>=r&&n>0))break;--n
if(m<t.p4)u=e.getUint32(m,!0)===e.getUint32(f,!0)?4+t.uF(d,e,x,m+4,h):0
else u=e.getUint32(m+w-3,!0)===e.getUint32(f+w-3,!0)?t.uF(d,e,f,m,h):0
if(u>w){v=f-m
if(f+u>=h){w=u
break}w=u}if(m<=o)break
m=s[(m&p)>>>0]-1}t.p3=v
return w},
aRY(d,e){var x,w,v,u,t,s,r,q,p=this,o=C.e.cM(1,p.a.d)-1,n=p.p2
for(x=p.f,w=p.e,v=p.c,u=p.b,t=v.$flags|0,s=u.$flags|0;n<e;){r=A.ey(d,n,x,w)
q=u[r]
t&2&&B.E(v)
v[(n&o)>>>0]=q;++n
s&2&&B.E(u)
u[r]=n
if(p.rx)break}p.p2=e
return u[A.ey(d,e,x,w)]},
aEM(d,a0,a1,a2,a3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=f.lc(a1,a2,C.e.d_(1,f.a.b))
f.aRX(a0,a1)
x=A.ey(a0,a1,f.f,f.Q)
w=x>>>8
v=x&255
u=f.db
t=C.e.d_(w,f.r)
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
h=f.uF(d,a0,a1,i,a3)
if(h>m){l=a1-i
g=a1+h
if(g>=a3){m=h
break}q=a0.getUint32(g-3,!0)
m=h}}++k}f.aeg(w,v,a1)
f.p2=a1+1
f.p3=l
return m},
aEJ(d,e,f,g,h){return this.aEM(d,e,f,g,h)},
aEL(d,e,f,g,h){var x=this
x.p3=0
if(f<x.p2)return 0
x.b7G(e,f)
return x.b2m(d,e,f,g,h)},
b7G(d,e){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=m.p2
for(x=m.f,w=m.e,v=m.as,u=m.c,t=m.b,s=u.$flags|0,r=t.$flags|0;l<e;){q=A.ey(d,l,x,w)
p=l+2
o=(p&v)<<1>>>0
n=t[q]
s&2&&B.E(u)
u[o]=n
u[o+1]=1
r&2&&B.E(t)
t[q]=p;++l}m.p2=e},
b2m(b0,b1,b2,b3,b4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this,f=A.ey(b1,b2,g.f,g.e),e=b2+2,d=g.lc(b2,b3,C.e.d_(1,g.a.b))+2,a0=g.as,a1=a0>=e?0:e-a0,a2=a1>d?a1:d,a3=g.d,a4=g.b,a5=a4[f],a6=g.c,a7=a6.$flags|0,a8=a3,a9=0
for(;;){x=a5>a2
if(!(x&&a6[((a5&a0)<<1>>>0)+1]===1&&a8>1))break
x=(a5&a0)<<1>>>0
a7&2&&B.E(a6)
a6[x+1]=a9
w=a6[x];--a8
a9=a5
a5=w}if(x&&a6[((a5&a0)<<1>>>0)+1]===1){v=(a5&a0)<<1>>>0
a7&2&&B.E(a6)
a6[v]=0
a6[v+1]=0}for(a5=a9;a5!==0;a5=u){u=a6[((a5&a0)<<1>>>0)+1]
g.b48(b0,b1,a5,b3,b4,a8,a2);++a8}t=(e&a0)<<1>>>0
s=t+1
r=e+9
a5=a4[f]
a4.$flags&2&&B.E(a4)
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
h+=g.jO(b0,b1,b2+h,j+h,b4)
if(h>m){if(h>r-a5)r=a5+h
if(4*(h-m)>C.e.ghM(e-a5+1)-1-(C.e.ghM(k)-1)){l=b2-j
k=l+3
m=h}if(b2+h===b4)break}if(b0[j+h]<b0[b2+h]){a7&2&&B.E(a6)
a6[p]=a5
if(a5<=a1){p=-1
break}p=i+1
a5=a6[p]
o=h}else{a7&2&&B.E(a6)
a6[s]=a5
if(a5<=a1){s=-1
break}a5=a6[i]
n=h
s=i}}if(p>=0){a7&2&&B.E(a6)
a6[p]=0}if(s>=0){a7&2&&B.E(a6)
a6[s]=0}g.p2=r-8-2
g.p3=l
return m},
b48(d,e,a0,a1,a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=a0-2,f=h.p4
f=g<f?f:a2
x=C.e.d_(1,h.a.b)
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
j+=h.jO(d,e,g+j,l+j,f)
i=g+j
if(i===f)break
if(d[l+j]<d[i]){p&2&&B.E(r)
r[o]=q
if(q<=a4){o=-1
break}o=k+1
q=r[o]
n=j}else{p&2&&B.E(r)
r[s]=q
if(q<=a4){s=-1
break}q=r[k]
m=j
s=k}}if(o>=0){p&2&&B.E(r)
r[o]=0}if(s>=0){p&2&&B.E(r)
r[s]=0}},
aLc(d,e,f,g,h){var x=this.p2
if(x<g)x=g
while(x<f)x+=this.aeh(d,e,x,f,g,h)
this.p2=f},
aeh(a3,a4,a5,a6,a7,a8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=A.ey(a4,a5,e.f,e.e),a0=e.b,a1=a0[d],a2=a5+2
a0.$flags&2&&B.E(a0)
a0[d]=a2
a0=e.as
x=(a2&a0)<<1>>>0
w=x+1
v=e.lc(a6,a7,C.e.d_(1,e.a.b))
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
j+=e.jO(a3,a4,a5+j,l+j,a8)
if(j>m){i=l+j
if(i>s)s=i
m=j}h=a5+j
if(h===a8)break
if(a3[l+j]<a3[h]){q&2&&B.E(a2)
a2[p]=a1
if(l<=t){p=-1
break}p=k+1
a1=a2[p]
o=j}else{q&2&&B.E(a2)
a2[w]=a1
if(l<=t){w=-1
break}a1=a2[k]
n=j
w=k}}if(p>=0){q&2&&B.E(a2)
a2[p]=0}if(w>=0){q&2&&B.E(a2)
a2[w]=0}g=s-(a5+8)
if(m>384){f=m-384
f=f<192?f:192
if(f>g)g=f}return g},
a7U(b4,b5,b6,b7,b8,b9,c0,c1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3=this
if(b6<b3.p2)return 0
b3.aLc(b4,b5,b6,b7,b8)
x=b3.ax
w=x-1
v=b3.lc(b6,b7,C.e.d_(1,b3.a.b))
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
h=x+b3.jO(b4,b5,s,k+x,b8)
if(h>w){j=c0?1:0
n&2&&B.E(o)
o[m]=t-j+1
p&2&&B.E(q)
q[m]=h;++m
if(h>c1||b6+h>=b8)return m
w=h}}if(r&&w<3){k=b3.CW
if(k<b7)k=b7
for(s=b3.ch,r=32-b3.ay,j=s.$flags|0;k<b6;){g=C.e.mh(A.eqW(b5.getUint32(k,!0)<<8>>>0,506832829),r);++k
j&2&&B.E(s)
s[g]=k}b3.CW=b6
f=s[b3.b3u(b5,b6)]
e=f-1
if(f!==0&&e>=v&&b6-e<262144){h=b3.jO(b4,b5,b6,e,b8)
if(h>=3){n&2&&B.E(o)
o[0]=b6-e+3
p&2&&B.E(q)
q[0]=h
if(h>c1||b6+h>=b8){b3.p2=b6+1
return 1}w=h
m=1}}}d=A.ey(b5,b6,b3.f,b3.e)
s=b3.b
f=s[d]
r=b6+2
s.$flags&2&&B.E(s)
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
h+=b3.jO(b4,b5,b6+h,e+h,b8)
if(h>w){b1=e+h
if(b1>a2)a2=b1
n&2&&B.E(o)
o[m]=b6-e+3
p&2&&B.E(q)
q[m]=h;++m
if(h>4096||b6+h>=b8)break
w=h}if(b4[e+h]<b4[b6+h]){j&2&&B.E(r)
r[a6]=f
if(e<=a4){a6=-1
break}a6=b0+1
f=r[a6]
a7=h}else{j&2&&B.E(r)
r[a1]=f
if(e<=a4){a1=-1
break}f=r[b0]
a8=h
a1=b0}a5=a9}if(a6>=0){j&2&&B.E(r)
r[a6]=0}if(a1>=0){j&2&&B.E(r)
r[a1]=0}b2=a2-8
s=b6+1
b3.p2=b2>s?b2:s
return m},
XT(d,e,f,g){var x,w,v,u,t=d*3,s=e*3
if(f>3){x=this.k3
w=x[t+1]
x.$flags&2&&B.E(x)
x[s+2]=w
x[s+1]=x[t]
x[s]=f-3
return}x=g?1:0
v=f-1+x
if(v===0){x=this.k3
w=x[t]
x.$flags&2&&B.E(x)
x[s]=w
x[s+1]=x[t+1]
x[s+2]=x[t+2]
return}x=this.k3
u=v===3?x[t]-1:x[t+v]
w=v>=2?x[t+1]:x[t+2]
x.$flags&2&&B.E(x)
x[s+2]=w
x[s+1]=x[t]
x[s]=u},
agb(e2,e3,e4,e5,e6,e7,e8){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7=this,d8=e5-8,d9=d7.k4,e0=d7.a,e1=e0.r
d9.ch=e1>2?2:e1
d9.blZ(e2,e4,e5)
e1=d7.ok
x=d7.p1
e1.a=x
w=x==null
v=w?null:x.e
e1.b=v==null?0:v
v=w?null:x.f
e1.c=v==null?0:v
e1.f=e1.e=e1.d=0
if(!w)e1.amQ(x,0,e5-e4)
u=e0.f
u=u<4095?u:4095
e0=d7.p4
t=e4===(e6>e0?e6:e0)?e4+1:e4
e0=d7.p2
d7.CW=e0<e6?d7.p2=e6:e0
for(e0=d7.k1,x=d7.id,w=d7.k2,v=x.$flags|0,s=w.$flags|0,r=e0.$flags|0,q=d7.k3,p=e8.$flags|0,o=d7.go,n=o.$flags|0,m=q.$flags|0,l=d7.dy,k=d7.fr,j=d7.ax,i=d7.fy,h=i.$flags|0,g=e4;t<d8;){f=t-g
e=e1.asX(l,k,d7.a7U(e2,e3,t,e6,e5,e8,f===0,u),t-e4,e5-t,j)
if(e===0){++t
continue}v&2&&B.E(x)
x[0]=0
r&2&&B.E(e0)
e0[0]=f
d=d9.pD(f)
n&2&&B.E(o)
o[0]=d
d=e8[0]
m&2&&B.E(q)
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
s&2&&B.E(w)
w[a6]=a8
e0[a6]=0
o[a6]=o[0]+d9.as4(a8,a6)+d9.pD(0)}else{b0=d9.as3(a8)
for(;a6<=a9;++a6){x[a6]=a6
s&2&&B.E(w)
w[a6]=a8
e0[a6]=0
o[a6]=o[0]+b0+d9.as2(a6)+d9.pD(0)}}}a4=a6-1
o[a6]=1073741824
for(b1=1;a1=!1,b1<=a4;++b1){b2=t+b1
d=b1-1
b3=e0[d]+1
b4=o[d]+d9.a2K(e2,b2-1,1)+d9.pD(b3)-d9.pD(b3-1)
b5=o[b1]
if(b4<=b5){b6=x[b1]
b7=w[b1]
b8=e0[b1]
o[b1]=b4
x[b1]=x[d]
b9=w[d]
s&2&&B.E(w)
w[b1]=b9
e0[b1]=b3
c0=d*3
c1=b1*3
q[c1]=q[c0]
q[c1+1]=q[c0+1]
q[c1+2]=q[c0+2]
c2=d9.pD(1)-d9.pD(0)
if(d9.ch>=1&&b8===0&&c2<0&&b2<e5){c3=b5+d9.a2K(e2,b2,1)+c2
if(c3<b4+d9.a2K(e2,b2,1)+d9.pD(b3+1)-d9.pD(b3)&&c3<o[b1+1]){c4=b1-b6
c5=b1+1
x[c5]=b6
w[c5]=b7
d7.XT(c4,c5,b7,e0[c4]===0)
e0[c5]=1
o[c5]=c3
if(a4<c5)a4=c5}}}if(e0[b1]===0){d=b1-x[b1]
d7.XT(d,b1,w[b1],e0[d]===0)}if(b2>d8)continue
if(b1===a4)break
if(d9.ch===0&&o[b1+1]<=o[b1]+128)continue
c6=o[b1]+d9.pD(0)
c7=b1*3
d=q[c7]
h&2&&B.E(i)
i[0]=d
i[1]=q[c7+1]
i[2]=q[c7+2]
e=e1.asX(l,k,d7.a7U(e2,e3,b2,e6,e5,i,e0[b1]===0,u),b2-e4,e5-b2,j)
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
d1=c6+d9.as4(a8,d0)
if(a6>a4||d1<o[a6]){while(a4<a6){++a4
o[a4]=1073741824
e0[a4]=1}x[a6]=d0
s&2&&B.E(w)
w[a6]=a8
e0[a6]=0
o[a6]=d1}else break}else for(d=c6+d9.as3(a8),d0=a9;d0>=c9;--d0){a6=b1+d0
d1=d+d9.as2(d0)
if(a6>a4||d1<o[a6]){while(a4<a6){++a4
o[a4]=1073741824
e0[a4]=1}x[a6]=d0
s&2&&B.E(w)
w[a6]=a8
e0[a6]=0
o[a6]=d1}}}o[a4+1]=1073741824}if(!a1){a3=x[a4]
a5=e0[a4]
a2=w[a4]
b1=a4-a3}}else b1=0
if(a3===0){t+=a4
continue}if(a5===0){d7.XT(b1,4098,a2,e0[b1]===0)
d=q[12294]
p&2&&B.E(e8)
e8[0]=d
e8[1]=q[12295]
e8[2]=q[12296]}else{d=a4*3
b5=q[d]
p&2&&B.E(e8)
e8[0]=b5
e8[1]=q[d+1]
e8[2]=q[d+2]
b1-=a5}d2=b1+2
x[d2]=a3
s&2&&B.E(w)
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
continue}d9.blo(e2,g,d5,a8,d0)
e7.mt(0,e2,g,d5,a8,d0-3)
g+=d5+d0
t=g}d9.Tf()}e7.BZ(e2,g,e5)},
aRX(d,e){var x=this,w=x.p2
if(x.rx||w===e){x.p2=e
return}if(e-w>384){x.a_O(d,w,w+96)
w=e-32}x.a_O(d,w,e)
x.p2=e},
aeg(d,e,f){var x,w=this,v=C.e.d_(d,w.r),u=w.db,t=w.dx,s=(v^t)>>>0,r=w.x,q=(u[s]-1&r)>>>0
r=q===0?r:q
u.$flags&2&&B.E(u)
u[s]=r
s=w.cx
x=(v|r)>>>0
s.$flags&2&&B.E(s)
s[x]=f+1
u[(x^t)>>>0]=e},
a_O(d,e,f){var x,w,v,u
for(x=this.Q,w=this.f,v=e;v<f;){u=A.ey(d,v,w,x)
this.aeg(u>>>8,u&255,v);++v}},
uF(d,e,f,g,h){return A.d4X(d,e,f,g,h)},
jO(d,e,f,g,h){return A.d4X(d,e,f,g,h)},
b3u(d,e){var x=d.getUint32(e,!0)<<8,w=x&65535
return C.e.mh(w*42941+((x>>>16)*42941+w*7733&65535)*65536>>>0,32-this.ay)}}
A.bye.prototype={
lO(d){var x=d+1,w=C.e.ghM(x)-1
if(this.ch===0)return w<<8>>>0
return(w<<8>>>0)+C.e.qn(x<<8>>>0,w)},
blZ(d,e,f){var x,w,v,u,t,s,r=this
r.CW=!1
if(r.f===0){if(f-e<=8)r.CW=!0
x=r.cx
if(x!=null){r.b2q(x)
r.ahq()
r.Tf()
return}w=r.a
C.aK.ei(w,0,256,0)
for(v=w.$flags|0,u=e;u<f;++u){t=d[u]
s=w[t]
v&2&&B.E(w)
w[t]=s+1}r.e=r.ab9(w,8,!1)
w=r.b
C.aK.ei(w,0,36,1)
w.$flags&2&&B.E(w)
w[0]=4
w[1]=2
r.f=A.d1y(w)
C.aK.ei(r.c,0,53,1)
r.r=53
w=r.d
C.aK.ei(w,0,32,1)
for(v=w.$flags|0,u=0;u<11;++u){t=D.dzo[u]
v&2&&B.E(w)
w[u]=t}r.w=A.d1y(w)}else{r.e=r.MD(r.a,12)
r.f=r.MD(r.b,11)
r.r=r.MD(r.c,11)
r.w=r.MD(r.d,11)}r.ahq()
r.Tf()},
b2q(d){var x,w,v,u,t,s,r,q=this
q.CW=!1
q.e=0
for(x=q.a,w=x.$flags|0,v=d.b,u=0,t=0;u<256;++u){s=u>d.r?0:v[u]
r=s!==0?C.e.cM(1,11-s):1
w&2&&B.E(x)
x[u]=r
t+=r
q.e=t}q.f=A.d1x(q.b,q.cy,36)
q.r=A.d1x(q.c,q.dx,53)
q.w=A.d1x(q.d,q.db,32)},
ahq(){var x,w,v,u,t,s=this
for(x=s.x,w=s.a,v=x.$flags|0,u=0;u<256;++u){t=s.lO(w[u])
v&2&&B.E(x)
x[u]=t}for(x=s.y,w=s.b,v=x.$flags|0,u=0;u<36;++u){t=s.lO(w[u])
v&2&&B.E(x)
x[u]=t}for(x=s.z,w=s.c,v=x.$flags|0,u=0;u<53;++u){t=s.lO(w[u])
v&2&&B.E(x)
x[u]=t}for(x=s.Q,w=s.d,v=x.$flags|0,u=0;u<32;++u){t=s.lO(w[u])
v&2&&B.E(x)
x[u]=t}},
Tf(){var x=this
x.as=x.lO(x.e)
x.at=x.lO(x.f)
x.ax=x.lO(x.r)
x.ay=x.lO(x.w)},
ab9(d,e,f){var x,w,v,u,t,s
for(x=d.length,w=d.$flags|0,v=0,u=0;u<x;++u){if(f)t=1
else t=d[u]>0?1:0
s=t+C.e.qn(d[u],e)
w&2&&B.E(d)
d[u]=s
v+=s}return v},
MD(d,e){var x=A.d1y(d),w=C.e.xD(x,e)
if(w<=1)return x
return this.ab9(d,C.e.ghM(w)-1,!0)},
a2K(d,e,f){var x,w,v,u,t
if(f===0)return 0
if(this.CW)return f*6*256
x=this.as
w=x*f
v=x-256
for(x=this.x,u=0;u<f;++u){t=x[d[e+u]]
w-=t>v?v:t}return w},
pD(d){var x,w=this
if(w.CW)return w.lO(d)
if(d===131072)return 256+w.pD(131071)
x=A.dnf(d)
return($.ayX()[x]<<8>>>0)+w.at-w.y[x]},
as4(d,e){var x,w,v=this,u=C.e.ghM(d)-1,t=e-3
if(v.CW)return v.lO(t)+(16+u<<8>>>0)
x=(u<<8>>>0)+(v.ay-v.Q[u])
if(v.ch<2&&u>=20)x+=(u-19)*2*256
w=A.d4S(t)
return x+(($.a3M()[w]<<8>>>0)+(v.ax-v.z[w]))+51},
as3(d){var x,w=this,v=C.e.ghM(d)-1
if(w.CW)return 16+v<<8>>>0
x=(v<<8>>>0)+(w.ay-w.Q[v])
return(w.ch<2&&v>=20?x+(v-19)*2*256:x)+51},
as2(d){var x,w=this,v=d-3
if(w.CW)return w.lO(v)
x=A.d4S(v)
return($.a3M()[x]<<8>>>0)+(w.ax-w.z[x])},
blo(d,e,f,g,h){var x,w,v,u,t,s,r,q,p,o,n,m=this
for(x=m.a,w=x.$flags|0,v=m.x,u=v.$flags|0,t=0;t<f;++t){s=d[e+t]
r=x[s]+2
w&2&&B.E(x)
x[s]=r
q=m.lO(r)
u&2&&B.E(v)
v[s]=q}m.e=m.e+f*2
p=A.dnf(f)
x=m.y
w=m.b
v=w[p]+1
w.$flags&2&&B.E(w)
w[p]=v
v=m.lO(v)
x.$flags&2&&B.E(x)
x[p]=v;++m.f
o=C.e.ghM(g)-1
v=m.Q
x=m.d
w=x[o]+1
x.$flags&2&&B.E(x)
x[o]=w
w=m.lO(w)
v.$flags&2&&B.E(v)
v[o]=w;++m.w
n=A.d4S(h-3)
w=m.z
v=m.c
x=v[n]+1
v.$flags&2&&B.E(v)
v[n]=x
x=m.lO(x)
w.$flags&2&&B.E(w)
w[n]=x;++m.r}}
A.byf.prototype={
be_(d,e,f,g){var x,w,v,u=this
u.b=0
x=e.r
if(x<=4)return 0
u.c=d
u.d=e
u.e=f
u.f=g
u.Zf(0,x)
w=u.a
v=u.b
w.$flags&2&&B.E(w)
w[v]=x
return v},
Zf(d,e){var x,w,v,u,t=this
if(e-d<300||t.b>=196)return
x=C.e.a6(d+e,2)
w=t.VW(d,e)
if(t.VW(d,x)+t.VW(x,e)<w){t.Zf(d,x)
v=t.a
u=t.b++
v.$flags&2&&B.E(v)
v[u]=x
t.Zf(x,e)}},
VW(d,e){var x,w,v,u=this,t=u.d
t===$&&B.h()
x=t.QA(0,d)
t=u.d
w=e===t.r?t.e:x+t.QA(d,e)
t=u.e
t===$&&B.h()
v=u.c
v===$&&B.h()
v=t.a1y(v,u.d.a,x,w)
t=u.f
t===$&&B.h()
return v+t.a1y(u.c,u.d,d,e)+3}}
A.aj2.prototype={
p(d){return"ZstdSequencesEncoderException: "+this.a}}
A.byg.prototype={
mt(d,e,f,g,h,i){var x,w,v,u=this
if(g>0){x=u.e
C.H.d4(u.a,x,x+g,e,f)
u.e+=g}x=u.r
w=x<<2>>>0
v=u.f
v.$flags&2&&B.E(v)
v[w]=g
v[w+1]=i
v[w+2]=h
u.r=x+1},
QA(d,e){var x,w,v,u
for(x=d*4,w=e*4,v=this.f,u=0;x<w;x+=4)u+=v[x]
return u},
biE(d,e){var x,w,v,u
for(x=d*4,w=e*4,v=this.f,u=0;x<w;x+=4)u+=v[x+1]+3
return u},
BZ(d,e,f){var x,w=f-e
if(w>0){x=this.e
C.H.d4(this.a,x,x+w,d,e)
this.e+=w}}}
A.a0q.prototype={
pr(){var x,w=this
if(w.r){x=w.a
w.a=w.b
w.b=x}w.c=w.d
w.e=w.f}}
A.byi.prototype={
beT(d,e,f,g,h){var x,w,v,u,t,s,r=this,q=h-g
r.adZ()
if(q<128){x=e+1
d.$flags&2&&B.E(d)
d[e]=q}else{x=e+1
w=d.$flags|0
v=x+1
if(q<32512){u=C.e.aY(q,8)
w&2&&B.E(d)
d[e]=u+128
d[x]=q&255
x=v}else{w&2&&B.E(d)
d[e]=255
w=q-32512
d[x]=w&255
x=v+1
d[v]=C.e.aY(w,8)}}if(q===0)return x-e
r.aab(f,g,h)
v=x+1
w=r.aaO(d,v,f,q,h)
u=r.as
t=r.at
s=r.ax
d.$flags&2&&B.E(d)
d[x]=(u<<6|t<<4|s<<2)>>>0
return r.b9w(d,v+w,f,g,h)-e},
a1y(d,e,f,g){var x=this,w=g-f,v=w>=128?1:0,u=w>=32512?1:0,t=2+v+u
if(w===0)return t
x.adZ()
x.aab(e,f,g)
return t+x.aaO(d,0,e,w,g)+A.d1z(x.as,x.a,35,x.x,$.cYW(),6,$.ayX(),w)+A.d1z(x.at,x.b,31,x.y,$.cYY(),5,null,w)+A.d1z(x.ax,x.c,52,x.z,$.cYX(),6,$.a3M(),w)},
adZ(){var x,w,v,u
for(x=[this.x,this.y,this.z],w=x.length,v=0;v<w;++v){u=x[v]
u.r=!1
u.d=u.c
u.f=u.e}},
aab(a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this.a
C.aK.ei(d,0,64,0)
x=this.b
C.aK.ei(x,0,32,0)
w=this.c
C.aK.ei(w,0,64,0)
v=$.d9M()
u=$.d9N()
t=$.ayX()
s=$.a3M()
r=a0.f
q=a2*4
for(p=a1*4,o=r.$flags|0,n=d.$flags|0,m=x.$flags|0,l=w.$flags|0;p<q;p+=4){k=r[p]
j=k<64?v[k]:A.MR(k)+19
i=r[p+1]
h=i<128?u[i]:A.MR(i)+36
g=A.MR(r[p+2])
f=t[j]
e=s[h]
o&2&&B.E(r)
r[p+3]=(j|h<<6|g<<12|f<<18|e<<23)>>>0
e=j&63
f=d[e]
n&2&&B.E(d)
d[e]=f+1
f=g&31
e=x[f]
m&2&&B.E(x)
x[f]=e+1
e=h&63
f=w[e]
l&2&&B.E(w)
w[e]=f+1}},
aaO(d,e,f,g,h){var x,w=this,v=f.f[(h-1<<2>>>0)+3],u=w.a_J(d,e,w.a,g,35,9,$.cYW(),6,w.x,v&63),t=e+u.b,s=w.a_J(d,t,w.b,g,31,8,$.cYY(),5,w.y,C.e.aY(v,12)&63)
t+=s.b
x=w.a_J(d,t,w.c,g,52,9,$.cYX(),6,w.z,C.e.aY(v,6)&63)
w.as=u.a
w.at=s.a
w.ax=x.a
return t+x.b-e},
a_J(d,e,f,g,a0,a1,a2,a3,a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=1099511627776
a4.f=a4.d=a4.r=!1
for(x=0,w=0,v=0,u=0;u<=a0;++u){t=f[u]
if(t===0)continue
if(t>w){w=t
x=u}v=u}s=a2.length-1
r=v<=s
if(w===g){if(r&&g<=2)return i.ZQ(a2,s,a3,a4)
d.$flags&2&&B.E(d)
d[e]=x
i.aFu(a4.b,x)
a4.r=!0
return D.evi}q=i.Q
if(q<3){if(r&&a4.e&&g<1000){a4.f=a4.d=!0
return D.a0Y}p=C.e.aY(C.e.d_(1,a3)*(9-q),3)
if(r)q=g<p||w<C.e.uk(g,a3-1)
else q=!1
if(q)return i.ZQ(a2,s,a3,a4)
o=A.d4U(a1,g,v)
i.aaN(f,g,v,o,a5)
q=i.d
n=A.cXs(d,e,q,v,o)
a4.b.Bq(q,v,o,i.e,i.f,i.r)
a4.d=a4.r=!0
return new B.zV(2,n)}o=A.d4U(a1,g,v)
m=r?A.dgq(a2,a3,f,v):h
l=a4.c?A.dgp(a4.a,f,v):-1
k=l<0?h:C.e.aY(l,8)
q=i.d
A.d4T(q,f,g,v,o,g>=2048)
j=(A.cXs(i.w,0,q,v,o)<<3>>>0)+A.ebR(f,v,g)
if(r&&m<=k&&m<=j)return i.ZQ(a2,s,a3,a4)
if(k<=j){a4.d=!0
a4.f=a4.e
return D.a0Y}i.aaN(f,g,v,o,a5)
n=A.cXs(d,e,q,v,o)
a4.b.Bq(q,v,o,i.e,i.f,i.r)
a4.d=a4.r=!0
return new B.zV(2,n)},
aaN(d,e,f,g,h){var x,w,v=d[h]
if(v>1){d.$flags&2&&B.E(d)
d[h]=v-1
x=e-1}else x=e
w=A.d4T(this.d,d,x,f,g,x>=2048)
d.$flags&2&&B.E(d)
d[h]=v
if(!w)throw B.y(new A.aj2("One code takes every sequence",null,null))},
ZQ(d,e,f,g){g.b.Bq(d,e,f,this.e,this.f,this.r)
g.r=!0
return D.evh},
a2L(d){var x,w=this
if(!d.e)return
x=d.x
w.Xs(w.x,d,0,x[0])
w.Xs(w.y,d,1,31)
w.Xs(w.z,d,2,x[2])},
Xs(d,e,f,g){d.a.Bq(e.w[f],g,e.y[f],this.e,this.f,this.r)
d.e=d.c=!0},
pr(){this.x.pr()
this.y.pr()
this.z.pr()},
aFu(d,e){var x,w,v,u=this
for(x=u.d,w=x.$flags|0,v=0;v<=e;++v){w&2&&B.E(x)
x[v]=0}w&2&&B.E(x)
x[e]=1
d.Bq(x,e,0,u.e,u.f,u.r)},
b9w(d,e,f,g,a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=new A.Wc(B.hV(d),e),i=this.x,h=i.r?i.b:i.a
i=this.y
x=i.r?i.b:i.a
i=this.z
w=i.r?i.b:i.a
v=f.f
u=(a0-1)*4
t=v[u+3]
s=w.yz(C.e.aY(t,6)&63)
i=C.e.aY(t,12)&63
r=x.yz(i)
q=h.yz(t&63)
j.fc(0,v[u],C.e.aY(t,18)&31)
j.fc(0,v[u+1],C.e.aY(t,23)&31)
j.hB()
j.fc(0,v[u+2],i)
j.hB()
p=g*4
for(e=u-4;e>=p;e-=4){o=v[e+3]
n=C.e.aY(o,12)&63
m=C.e.aY(o,18)&31
l=C.e.aY(o,23)&31
k=n+l+m
r=x.qJ(j,r,n)
s=w.qJ(j,s,C.e.aY(o,6)&63)
q=h.qJ(j,q,o&63)
if(k>=31)j.hB()
j.fc(0,v[e],m)
j.fc(0,v[e+1],l)
if(k>56)j.hB()
j.fc(0,v[e+2],n)
j.hB()}j.fc(0,s,w.c)
j.hB()
j.fc(0,r,x.c)
j.hB()
j.fc(0,q,h.c)
j.hB()
return j.cH()}}
A.aiY.prototype={
ab5(d,e,f,g){var x
this.c=C.e.f6(d,g)
x=C.e.S(d,g)*2097152+e
this.d=C.e.f6(x,g)
this.e=C.e.f6(C.e.S(x,g)*2097152+f,g)},
afv(d){var x=this,w=2097152,v=d*x.e,u=d*x.d+C.e.a6(v,w)
x.w=C.e.S(v,w)
x.r=C.e.S(u,w)
x.f=d*x.c+C.e.a6(u,w)}}
A.aiU.prototype={
beW(d,e,f,g){var x,w,v,u,t,s,r,q
try{v=A.bxg()
u=new Uint32Array(3)
t=A.dgh()
s=d.gt(d)
r=g==null?this.a:g
new A.bxY(v,u,t).beY(d,s,e,!1,this.b,r)}catch(q){x=B.b9(q)
w=B.bT(q)
v=x
if(A.axE(v)&&!(v instanceof A.mQ))v=new A.mQ("zstd: "+B.e(v),null,null)
B.aKj(v,w)}},
apQ(d,e,f){return this.beW(d,e,!1,f)}}
A.a5t.prototype={
er(a1){var x,w,v,u,t,s,r,q,p,o,n,m=this,l=$.cYI(),k=$.cYJ(),j=m.a^4294967295,i=m.b^4294967295,h=$.dYy(),g=$.dYz(),f=a1.length,e=J.AF(C.H.gcz(a1),a1.byteOffset,f),d=f-8,a0=0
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
A.wT.prototype={
fc(d,e,f){var x,w,v=this,u=v.b+f
v.b=u>>>0
x=v.a
w=u>=4294967296?1:0
v.a=x+e+w>>>0},
IF(d,e){var x=this
x.a=(x.a^d)>>>0
x.b=(x.b^e)>>>0},
jI(d,e){var x=this,w=x.b,v=w&65535,u=w>>>16,t=e&65535,s=e>>>16,r=v*t,q=v*s,p=u*t,o=(r>>>16)+(q&65535)+(p&65535)
x.a=(o>>>16)+(q>>>16)+(p>>>16)+u*s+A.djE(x.a,e)+A.djE(w,d)>>>0
x.b=(r&65535|(o&65535)<<16)>>>0},
pL(d){var x=this,w=32-d,v=x.a,u=C.e.d_(v,d),t=x.b,s=C.e.mh(t,w)
x.b=(C.e.d_(t,d)|C.e.mh(v,w))>>>0
x.a=(u|s)>>>0},
Tv(d){var x,w,v=this
if(d>=32){v.b=C.e.mh(v.a,d-32)
v.a=0
return}x=C.e.na(v.b,d)
w=v.a
v.b=(x|C.e.cM(w,32-d))>>>0
v.a=C.e.na(w,d)}}
A.bxf.prototype={
gUA(){var x,w=this,v=w.z
if(v===$){x=B.hV(w.y)
w.z!==$&&B.aC()
w.z=x
v=x}return v},
eI(){var x,w=this,v=3266489917,u=w.c,t=u.a=w.a,s=u.b=w.b
u.fc(0,2654435761,2246822535)
u.fc(0,v,668265295)
u=w.d
u.a=t
u.b=s
u.fc(0,v,668265295)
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
l0(d,e,f){var x,w,v,u,t,s=this
if(f<=0)return
s.w+=f
x=s.x
if(x>0){w=32-x
if(f<w){C.H.d4(s.y,x,x+f,d,e)
s.x+=f
return}C.H.d4(s.y,x,32,d,e)
s.a7B(s.gUA(),0,1)
s.x=0
v=e+w
u=f-w}else{u=f
v=e}t=C.e.aY(u,5)
if(t>0){s.a7B(B.hV(d),v,t)
x=t<<5>>>0
v+=x
u-=x}if(u>0){C.H.d4(s.y,0,u,d,v)
s.x=u}},
E_(){var x,w,v,u,t,s,r=this,q=4294967296,p=3266489917,o=668265295,n=2654435761,m=2246822535,l=2654435833,k=new A.wT(0,0)
if(r.w>=32){x=r.r
w=r.c
v=w.a
u=w.b
x.a=v
x.b=u
x.pL(1)
u=x.a
x=x.b
k.a=u
k.b=x
x=r.d
r.Uh(k,x,7)
u=r.e
r.Uh(k,u,12)
v=r.f
r.Uh(k,v,18)
r.LJ(k,w)
r.LJ(k,x)
r.LJ(k,u)
r.LJ(k,v)}else{k.a=r.a
k.b=r.b
k.fc(0,668265263,374761413)}x=r.w
k.fc(0,C.e.a6(x,q),C.e.S(x,q))
t=r.x
for(x=r.r,s=0;t>=8;){x.b=x.a=0
w=r.gUA()
v=w.getUint32(s+4,!0)
w=w.getUint32(s,!0)
u=$.ayC()
u.a=v
u.b=w
u.jI(p,o)
x.fc(0,u.a,u.b)
x.pL(31)
x.jI(n,m)
u=x.a
w=x.b
k.a=(k.a^u)>>>0
k.b=(k.b^w)>>>0
k.pL(27)
k.jI(n,m)
k.fc(0,2246822519,3266489955)
s+=8
t-=8}if(t>=4){w=r.gUA().getUint32(s,!0)
x.a=0
x.b=w
x.jI(n,m)
k.IF(x.a,x.b)
k.pL(23)
k.jI(p,o)
k.fc(0,374761393,l)
s+=4
t-=4}for(w=r.y;t>0;){v=w[s]
x.a=0
x.b=v
x.jI(668265263,374761413)
v=x.a
u=x.b
k.a=(k.a^v)>>>0
k.b=(k.b^u)>>>0
k.pL(11)
k.jI(n,m);++s;--t}x=$.ayC()
w=k.a
v=k.b
x.a=w
x.b=v
x.Tv(33)
k.IF(x.a,x.b)
k.jI(p,o)
v=k.a
w=k.b
x.a=v
x.b=w
x.Tv(29)
k.IF(x.a,x.b)
k.jI(374761393,l)
w=k.a
v=k.b
x.a=w
x.b=v
x.Tv(32)
k.IF(x.a,x.b)
return k},
a7B(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=3266489917,m=668265295,l=2654435761,k=2246822535
for(x=o.c,w=o.d,v=o.e,u=o.f,t=e,s=0;s<f;++s){r=d.getUint32(t+4,!0)
q=d.getUint32(t,!0)
p=$.ayC()
p.a=r
p.b=q
p.jI(n,m)
x.fc(0,p.a,p.b)
x.pL(31)
x.jI(l,k)
q=d.getUint32(t+12,!0)
r=d.getUint32(t+8,!0)
p.a=q
p.b=r
p.jI(n,m)
w.fc(0,p.a,p.b)
w.pL(31)
w.jI(l,k)
r=d.getUint32(t+20,!0)
q=d.getUint32(t+16,!0)
p.a=r
p.b=q
p.jI(n,m)
v.fc(0,p.a,p.b)
v.pL(31)
v.jI(l,k)
q=d.getUint32(t+28,!0)
r=d.getUint32(t+24,!0)
p.a=q
p.b=r
p.jI(n,m)
u.fc(0,p.a,p.b)
u.pL(31)
u.jI(l,k)
t+=32}},
Uh(d,e,f){var x=this.r,w=e.a,v=e.b
x.a=w
x.b=v
x.pL(f)
d.fc(0,x.a,x.b)},
LJ(d,e){var x=this.r
x.b=x.a=0
A.ebG(x,e.a,e.b)
d.IF(x.a,x.b)
d.jI(2654435761,2246822535)
d.fc(0,2246822519,3266489955)}}
A.azw.prototype={
bkN(d,e,f){var x,w=this,v=w.c
if(!v){x=w.e
x===$&&B.h()
x.a.l0(d,e,f)}x=w.d
x===$&&B.h()
x.asW(d,e,e+f)
if(v){v=w.e
v===$&&B.h()
v.a.l0(d,e,f)}v=new Uint8Array(20)
w.f=v
x=w.e
x===$&&B.h()
x.yq(v,0)
w.f=C.H.b_(w.f,0,10)
return f},
asY(d,e,f){var x,w=this,v=w.c
if(!v){x=w.e
x===$&&B.h()
x.a.l0(d,e,f)}x=w.d
x===$&&B.h()
x.asW(d,e,e+f)
if(v){v=w.e
v===$&&B.h()
v.a.l0(d,e,f)}},
aq3(){var x=new Uint8Array(20),w=this.e
w===$&&B.h()
w.yq(x,0)
this.f=C.H.b_(x,0,10)}}
A.azx.prototype={
asW(d,e,f){var x,w,v,u,t,s,r=this,q=r.e,p=d.$flags|0,o=e
for(;;){if(!(o<f&&r.f<32))break
x=o+1
w=d[o]
v=q[r.f++]
p&2&&B.E(d)
d[o]=(w^v)>>>0
o=x}while(o<f){r.aV6()
u=f-o
u=u<32?u:32
for(t=0;t<u;++t){w=o+t
v=d[w]
s=q[t]
p&2&&B.E(d)
d[w]=(v^s)>>>0}o+=u
r.f=u}},
aV6(){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=i.d,g=i.a,f=h[0],e=h[1],d=h[2],a0=h[3],a1=h[4],a2=h[5],a3=h[6],a4=h[7],a5=h[8],a6=h[9],a7=h[10],a8=h[11],a9=h[12],b0=h[13],b1=h[14],b2=h[15]
i.ae5()
x=((h[0]<<24|h[1]<<16|h[2]<<8|h[3])^g[0])>>>0
w=((h[4]<<24|h[5]<<16|h[6]<<8|h[7])^g[1])>>>0
v=((h[8]<<24|h[9]<<16|h[10]<<8|h[11])^g[2])>>>0
u=((h[12]<<24|h[13]<<16|h[14]<<8|h[15])^g[3])>>>0
i.ae5()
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
j=(C.eF[u>>>24]^C.eD[x>>>16&255]^C.eE[w>>>8&255]^C.eI[v&255]^a7)>>>0}i.uP(t,s,r,q,g[p],0)
f=p+1
i.uP(s,r,q,t,g[f],4)
e=p+2
i.uP(r,q,t,s,g[e],8)
d=p+3
i.uP(q,t,s,r,g[d],12)
i.uP(x,w,v,u,g[p],16)
i.uP(w,v,u,x,g[f],20)
i.uP(v,u,x,w,g[e],24)
i.uP(u,x,w,v,g[d],28)},
ae5(){var x,w,v,u=this.d
for(x=u.$flags|0,w=0;w<16;++w){v=u[w]
x&2&&B.E(u)
u[w]=v+1
if(u[w]!==0)break}},
uP(d,e,f,g,h,i){var x=(C.bk[d>>>24]<<24|C.bk[e>>>16&255]<<16|C.bk[f>>>8&255]<<8|C.bk[g&255])^h,w=this.e
w.$flags&2&&B.E(w)
w[i]=x>>>24
w[i+1]=x>>>16&255
w[i+2]=x>>>8&255
w[i+3]=x&255}}
A.mQ.prototype={}
A.a4H.prototype={
a_(){return"ByteOrder."+this.b}}
A.aDP.prototype={
gbaR(){return this.e-this.d},
dX(d,e){this.d+=e
this.w+=e},
D(d,e){return this.fv(e,0,J.aE(e),!1)},
fv(d,e,f,g){var x,w
B.fG(e,f,J.aE(d),null,null)
if(y.p.b(d))x=B.fj(d,e,f)
else{x=f-e
w=new Uint8Array(x)
C.H.d4(w,0,x,d,e)
x=w}this.aGQ(x)
if(g)this.cH()},
aGQ(d){var x,w,v=this
if(v.f)throw B.y(B.bz("Cannot add to a closed sink"))
x=v.r
if(x!=null)throw B.y(x)
w=d.length
if(w===0)return
if(v.d===v.e){v.b=d
v.d=0
v.e=w
try{v.KZ(v.gDn())}finally{v.aSH()}return}v.aGR(d)
v.KZ(v.gDn())},
cH(){var x,w=this
if(w.f)return
w.f=!0
x=w.r
if(x!=null)throw B.y(x)
w.KZ(w.gDn())
w.KZ(w.gBY())
w.a.a.hB()},
KZ(d){var x,w,v,u=this
try{d.$0()}catch(w){x=B.b9(w)
v=u.r
if(v==null){v=x
v=u.r=A.axE(v)&&!(v instanceof A.mQ)?new A.mQ(B.e(v),null,null):v}u.b=u.c=new Uint8Array(0)
u.e=u.d=0
throw B.y(v)}},
aGR(d){var x,w,v,u,t,s=this,r=s.e,q=s.d,p=r-q
if(q<p){x=s.b
w=s.c
x=x===w&&r+d.length<=w.length}else x=!1
if(x){q=d.length
C.H.eB(s.c,r,r+q,d)
s.e+=q
return}r=d.length
v=p+r
x=s.c
u=x.length
if(v>u||p>u>>>1){if(u===0)u=65536
if(p>u>>>1)u=u<<1>>>0
while(u<v)u=u<<1>>>0
t=new Uint8Array(u)
C.H.d4(t,0,p,s.b,q)
s.c=t}else C.H.d4(x,0,p,s.b,q)
q=s.c
s.b=q
s.d=0
s.e=p
C.H.eB(q,p,v,d)
s.e+=r},
aSH(){var x=this,w=x.e-x.d,v=x.c,u=v.length
if(w>u){if(u===0)u=65536
while(u<w)u=u<<1>>>0
v=x.c=new Uint8Array(u)}if(w>0)C.H.d4(v,0,w,x.b,x.d)
x.b=x.c
x.d=0
x.e=w}}
A.Dj.prototype={
gt(d){return this.c},
mV(d,e,f){return this.US(B.fj(d,e,f))},
l2(d,e){var x=d.length
this.US(y.p.b(d)?B.fj(d,0,x):new Uint8Array(B.e6(J.da1(d,0,x))))},
dA(d){return this.l2(d,null)},
b6(d){var x,w,v,u=this;++u.c
x=u.e
w=u.f
v=w+1
u.f=v
x.$flags&2&&B.E(x)
x[w]=d
if(v===65536)u.ux()},
wo(d){var x,w=d.gaH(),v=new Uint8Array(65536)
try{while(!d.ghd()){x=d.oM(v,0,J.aE(v))
if(x<=0)break
this.US(B.fj(v,0,x))}}finally{d.hv(w)}},
US(d){var x,w,v,u,t,s,r=this,q=d.length
if(q===0)return
r.c+=q
if(q>=65536){r.ux()
for(x=r.b,w=0;w<q;w=v){v=w+65536
x.D(0,new Uint8Array(B.e6(B.fj(d,w,v<q?v:q))))}return}for(x=r.e,w=0;w<q;){u=r.f
t=65536-u
s=q-w
if(t>s)t=s
C.H.d4(x,u,u+t,d,w)
w+=t
if((r.f+=t)===65536)r.ux()}},
ux(){var x=this,w=x.f
if(w===0)return
x.b.D(0,new Uint8Array(B.e6(B.fj(x.e,0,w))))
x.f=0},
l8(d,e){return B.a6(B.dn("a streamed result cannot be read back"))},
ro(d){return this.l8(d,null)},
hB(){return this.ux()}}
A.a5s.prototype={
gmz(){var x=this.a,w=x.b,v=x.a
return new Uint8Array(B.e6(B.c([w&255,w>>>8&255,w>>>16&255,w>>>24&255,v&255,v>>>8&255,v>>>16&255,v>>>24&255],y.t)))},
biC(d,e){var x,w
if(e+8>d.length)return!1
x=this.gmz()
for(w=0;w<8;++w)if(d[e+w]!==x[w])return!1
return!0}}
A.a8w.prototype={
apa(d){d.wo(this.D0())},
ga2u(){return!1}}
A.o_.prototype={
gt(d){var x=this.a
x=x==null?null:x.length
return x==null?0:x},
mf(d){var x=this.a
if(x==null)x=new Uint8Array(0)
return A.iF(x,D.ag,null,null)},
D0(){return this.mf(!0)}}
A.i5.prototype={
n0(d,e,f,g){var x,w,v,u
if(g==null)g=0
B.ha(g,"offset")
if(g<0)g=0
else{x=d.length
if(g>x)g=x}w=d.length-g
if(f==null)f=w
if(f<0||f>w)f=w
v=y.p.b(d)?d:new Uint8Array(B.e6(d))
u=J.fM(C.H.gcz(v),v.byteOffset+g,f)
this.b=u
this.d=u.length},
gaH(){return this.c},
gt(d){var x=this.b
return x==null?0:x.length-this.c},
ghd(){var x=this.c,w=this.d
w===$&&B.h()
return x>=w},
hv(d){this.c=d},
eI(){this.c=0},
Sb(d){var x,w=this,v=w.c
if(d>=v)w.c=0
else{x=w.d
x===$&&B.h()
if(d<=v-x)w.c=x
else w.c=v-d}},
atH(){return this.Sb(1)},
dX(d,e){var x,w=this,v=w.d
v===$&&B.h()
x=w.c
if(e>=v-x)w.c=v
else if(e<=-x)w.c=0
else w.c=x+e},
h(d,e){return this.b[this.c+e]},
rp(d,e,f){var x,w=this,v=w.b
if(v==null)return A.iF(B.c([],y.t),D.ag,null,null)
if(f==null)f=w.c
if(e==null){x=w.d
x===$&&B.h()
e=x-f}return A.iF(v,w.a,e,f)},
ja(d,e){return this.rp(null,d,e)},
a6q(d){return this.rp(null,null,d)},
ew(){var x=this.b
x.toString
return x[this.c++]},
IB(d){var x,w,v=this,u=v.b
if(u==null||d>u.length-v.c)return null
x=v.c
w=B.fj(u,x,x+d)
v.c+=d
return w},
oM(d,e,f){var x,w,v,u=this.b
if(u==null)return 0
x=u.length
w=this.c
v=x-w
v=f>v?v:f
if(v<=0)return 0
C.H.d4(d,e,e+v,u,w)
this.c+=v
return v},
dv(){var x,w,v,u,t=this,s=t.b
if(s==null)return new Uint8Array(0)
x=t.gt(0)
w=s.length
v=t.c
u=w-v
if(x<0||x>u)x=u
if(v<0)throw B.y(B.f2(v,0,w,"position",null))
return J.fM(C.H.gcz(s),t.b.byteOffset+t.c,x)}}
A.a9K.prototype={
IB(d){return null},
a3l(d){return this.ja(d,this.gaH())},
fK(){var x=this.ew(),w=this.ew()
if(this.a===D.fU)return(x<<8|w)>>>0
return(w<<8|x)>>>0},
f5(){var x=this,w=x.ew(),v=x.ew(),u=x.ew(),t=x.ew()
if(x.a===D.fU)return(w<<24|v<<16|u<<8|t)>>>0
return(t<<24|u<<16|v<<8|w)>>>0},
nG(){var x=this,w=x.ew(),v=x.ew(),u=x.ew(),t=x.ew(),s=x.ew(),r=x.ew(),q=x.ew(),p=x.ew()
if(x.a===D.fU)return(C.e.d_(w,56)|C.e.d_(v,48)|C.e.d_(u,40)|C.e.d_(t,32)|s<<24|r<<16|q<<8|p)>>>0
return(C.e.d_(p,56)|C.e.d_(q,48)|C.e.d_(r,40)|C.e.d_(s,32)|t<<24|u<<16|v<<8|w)>>>0},
fp(d){var x=this,w=x.ja(d,x.gaH())
x.hv(x.gaH()+w.gt(w))
return w},
at9(d,e){return new A.aPy(e).$1(this.fp(d).dv())},
a3C(d){return this.at9(d,!0)}}
A.tA.prototype={
hB(){},
i_(){return J.fM(C.H.gcz(this.c),this.c.byteOffset,this.b)},
tX(d){var x,w=this.c
if(d>w.length){x=new Uint8Array(d)
C.H.eB(x,0,this.b,w)
this.c=x}},
b6(d){var x,w,v=this
if(v.b===v.c.length)v.aKR()
x=v.c
w=v.b++
x.$flags&2&&B.E(x)
x[w]=d},
l2(d,e){var x,w,v,u,t=this
if(e==null)e=d.length
while(x=t.b,w=x+e,v=t.c,u=v.length,w>u)t.KE(w-u)
C.H.eB(v,x,w,d)
t.b+=e},
dA(d){return this.l2(d,null)},
wo(d){var x,w,v,u,t,s=this
if(d instanceof A.i5){x=d.gt(0)
while(w=s.b,v=w+x,u=s.c,t=u.length,v>t)s.KE(v-t)
t=d.b
if(t!=null)C.H.d4(u,w,v,t,d.c)
s.b+=x
return}if(y.T.b(d)){s.dA(d.dv())
return}s.tX(s.b+d.gt(d))
A.elG(d,s)},
SQ(d,e){var x,w,v,u,t,s,r,q,p,o=this
while(x=o.b,w=x+e,v=o.c,u=v.length,w>u)o.KE(w-u)
t=x-d
if(d>=e)C.H.d4(v,x,w,v,t)
else for(u=v.$flags|0,s=t;x<w;x=r,s=q){r=x+1
q=s+1
p=v[s]
u&2&&B.E(v)
v[x]=p}o.b+=e},
l8(d,e){var x=this
if(d<0)d=x.b+d
if(e==null)e=x.b
else if(e<0)e=x.b+e
return J.fM(C.H.gcz(x.c),x.c.byteOffset+d,e-d)},
ro(d){return this.l8(d,null)},
KE(d){var x,w=this.c,v=w.length,u=v+(d==null?1:d),t=v===0?32768:v*2
if(t<u)t=u
x=new Uint8Array(t)
C.H.eB(x,0,this.b,w)
this.c=x},
aKR(){return this.KE(null)},
gt(d){return this.b}}
A.nj.prototype={
mV(d,e,f){this.dA(B.fj(d,e,f))},
tX(d){},
hH(d){var x=this,w=d&255,v=d>>>8&255
if(x.a===D.fU){x.b6(v)
x.b6(w)}else{x.b6(w)
x.b6(v)}},
fC(d){var x=this,w=d&255
if(x.a===D.fU){x.b6(C.e.aY(d,24)&255)
x.b6(C.e.aY(d,16)&255)
x.b6(C.e.aY(d,8)&255)
x.b6(w)}else{x.b6(w)
x.b6(C.e.aY(d,8)&255)
x.b6(C.e.aY(d,16)&255)
x.b6(C.e.aY(d,24)&255)}},
nL(d){var x,w=this
if((d&9223372036854776e3)>>>0!==0){d=(d^9223372036854776e3)>>>0
x=128}else x=0
if(w.a===D.fU){w.b6(x|C.e.aY(d,56)&255)
w.b6(C.e.aY(d,48)&255)
w.b6(C.e.aY(d,40)&255)
w.b6(C.e.aY(d,32)&255)
w.b6(C.e.aY(d,24)&255)
w.b6(C.e.aY(d,16)&255)
w.b6(C.e.aY(d,8)&255)
w.b6(d&255)
return}w.b6(d&255)
w.b6(C.e.aY(d,8)&255)
w.b6(C.e.aY(d,16)&255)
w.b6(C.e.aY(d,24)&255)
w.b6(C.e.aY(d,32)&255)
w.b6(C.e.aY(d,40)&255)
w.b6(C.e.aY(d,48)&255)
w.b6(x|C.e.aY(d,56)&255)},
SQ(d,e){var x,w=this
for(x=-d;e>d;){w.dA(w.ro(x))
e-=d}if(e===d)w.dA(w.ro(x))
else w.dA(w.l8(x,e-d))},
i_(){return this.l8(0,this.gt(this))}}
A.bl4.prototype={
eI(){C.aK.iB(this.a,0,D.dhD)
this.e=this.d=0},
l0(d,e,f){var x,w,v,u,t,s,r=this
if(f<=0)return
r.e+=f
x=e+f
w=r.d
if(w>0){v=64-w
if(f<v)v=f
u=r.c
C.H.d4(u,w,w+v,d,e)
t=e+v
if((r.d+=v)<64)return
r.ML(u,0,64)
r.d=0}else t=e
s=t+((x-t&4294967232)>>>0)
r.ML(d,t,s)
w=x-s
C.H.d4(r.c,0,w,d,s)
r.d=w},
yq(d,e){var x,w,v,u,t,s,r=this,q=r.c,p=r.d,o=p+1
q.$flags&2&&B.E(q)
q[p]=128
if(o>56){C.H.ei(q,o,64,0)
r.ML(q,0,64)
p=0}else p=o
C.H.ei(q,p,56,0)
x=r.e*8
for(w=63;w>=56;--w){q[w]=C.e.S(x,256)
x=C.e.a6(x,256)}r.ML(q,0,64)
for(v=r.a,u=d.$flags|0,w=0;w<5;++w){t=v[w]
s=e+4*w
u&2&&B.E(d)
d[s]=t>>>24
d[s+1]=t>>>16&255
d[s+2]=t>>>8&255
d[s+3]=t&255}r.eI()},
Z5(d){C.aK.iB(this.a,0,d)
this.d=0
this.e=64},
ML(d,e,f){var x,w,v,u,t,s,r,q=this.b
for(x=q.$flags|0;e<f;e+=64){for(w=0;w<16;++w){v=e+4*w
u=d[v]
t=d[v+1]
s=d[v+2]
r=d[v+3]
x&2&&B.E(q)
q[w]=(u<<24|t<<16|s<<8|r)>>>0}this.a9Z()}},
a9Z(){var x,w,v,u,t,s,r,q,p,o=this.a,n=this.b
for(x=n.$flags|0,w=16;w<80;++w){v=n[w-3]^n[w-8]^n[w-14]^n[w-16]
x&2&&B.E(n)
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
s=(s<<30|s>>>2)>>>0}o.$flags&2&&B.E(o)
o[0]=u+p
o[1]=o[1]+t
o[2]=o[2]+s
o[3]=o[3]+r
o[4]=o[4]+q}}
A.aOT.prototype={
aC7(d){var x,w,v,u=this,t=new Uint8Array(64),s=d.length
if(s>64){x=u.a
x.l0(d,0,s)
x.yq(t,0)}else C.H.eB(t,0,s,d)
for(w=0;w<64;++w)t[w]=t[w]^54
s=u.a
s.l0(t,0,64)
x=u.b
v=s.a
C.aK.iB(x,0,v)
for(w=0;w<64;++w)t[w]=t[w]^106
s.eI()
s.l0(t,0,64)
C.aK.iB(u.c,0,v)
s.Z5(x)},
yq(d,e){var x=this,w=x.a,v=x.d
w.yq(v,0)
w.Z5(x.c)
w.l0(v,0,20)
w.yq(d,e)
w.Z5(x.b)}}
A.bl5.prototype={
eI(){C.aK.iB(this.a,0,C.O9)
this.e=this.d=0},
l0(d,e,f){var x,w,v,u,t,s,r=this
if(f<=0)return
r.e+=f
x=e+f
w=r.d
if(w>0){v=64-w
if(f<v)v=f
u=r.c
C.H.d4(u,w,w+v,d,e)
t=e+v
if((r.d+=v)<64)return
r.V4(u,0,64)
r.d=0}else t=e
s=t+((x-t&4294967232)>>>0)
r.V4(d,t,s)
w=x-s
C.H.d4(r.c,0,w,d,s)
r.d=w},
apw(){var x,w,v,u,t=this,s=t.d,r=s<56?64:128,q=new Uint8Array(r)
C.H.eB(q,0,s,t.c)
q[t.d]=128
x=t.e*8
for(w=r-1,s=r-8;w>=s;--w){q[w]=C.e.S(x,256)
x=C.e.a6(x,256)}t.V4(q,0,r)
v=new Uint8Array(32)
for(s=t.a,w=0;w<8;++w){u=s[w]
r=4*w
v[r]=u>>>24
v[r+1]=u>>>16&255
v[r+2]=u>>>8&255
v[r+3]=u&255}t.eI()
return v},
V4(a3,a4,a5){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this.a,a2=this.b
for(x=a1.$flags|0,w=a2.$flags|0;a4<a5;a4+=64){for(v=0;v<16;++v){u=a4+4*v
t=a3[u]
s=a3[u+1]
r=a3[u+2]
q=a3[u+3]
w&2&&B.E(a2)
a2[v]=(t<<24|s<<16|r<<8|q)>>>0}for(v=16;v<64;++v){p=a2[v-15]
o=a2[v-2]
t=a2[v-16]
s=a2[v-7]
w&2&&B.E(a2)
a2[v]=t+(((p>>>7|p<<25)^(p>>>18|p<<14)^p>>>3)>>>0)+s+(((o>>>17|o<<15)^(o>>>19|o<<13)^o>>>10)>>>0)}n=a1[0]
m=a1[1]
l=a1[2]
k=a1[3]
j=a1[4]
i=a1[5]
h=a1[6]
g=a1[7]
for(f=n,v=0;v<64;++v,g=h,h=i,i=j,j=d,k=l,l=m,m=f,f=a0){e=g+(((j>>>6|j<<26)^(j>>>11|j<<21)^(j>>>25|j<<7))>>>0)+((h^j&(i^h))>>>0)+C.Ls[v]+a2[v]>>>0
d=k+e>>>0
a0=e+(((f>>>2|f<<30)^(f>>>13|f<<19)^(f>>>22|f<<10))>>>0)+((f&(m|l)|m&l)>>>0)>>>0}x&2&&B.E(a1)
a1[0]=n+f
a1[1]=a1[1]+m
a1[2]=a1[2]+l
a1[3]=a1[3]+k
a1[4]=a1[4]+j
a1[5]=a1[5]+i
a1[6]=a1[6]+h
a1[7]=a1[7]+g}}}
var z=a.updateTypes(["~()"])
A.aC_.prototype={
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
A.aC0.prototype={
$1(d){var x,w=this.c,v=w.fy
v===$&&B.h()
v=v[this.a.a]
w=w.cx
w===$&&B.h()
w=w[this.b.a+d]
x=v[w]
v.$flags&2&&B.E(v)
v[w]=x+1},
$S:16}
A.aBZ.prototype={
$1(d){var x,w=this,v=w.c,u=v.cx
u===$&&B.h()
x=u[w.b.a+d]
w.a.a=x
v=v.c
v===$&&B.h()
v.js(w.d[x],w.e[x])},
$S:16}
A.aBQ.prototype={
$1(d){var x,w,v,u,t,s,r=this.a,q=r[d]
for(x=this.b,w=r.$flags|0,v=d;u=x[q],t=C.e.aY(v,1),s=r[t],u<x[s];v=t){w&2&&B.E(r)
r[v]=s}w&2&&B.E(r)
r[v]=q},
$S:16}
A.aBO.prototype={
$1(d){var x,w,v,u,t,s,r,q=this.b,p=q[d]
for(x=q.$flags|0,w=this.c,v=this.a.a,u=d;;u=t){t=u<<1>>>0
if(t>v)break
if(t<v&&w[q[t+1]]<w[q[t]])++t
s=w[p]
r=q[t]
if(s<w[r])break
x&2&&B.E(q)
q[u]=r}x&2&&B.E(q)
q[u]=p},
$S:16}
A.aBR.prototype={
$1(d){return(d&4294967040)>>>0},
$S:27}
A.aBN.prototype={
$1(d){return d&255},
$S:27}
A.aBP.prototype={
$2(d,e){return d>e?d:e},
$S:23}
A.aBM.prototype={
$2(d,e){var x=this.a,w=this.c
return(x.$1(d)+x.$1(e)|1+this.b.$2(w.$1(d),w.$1(e)))>>>0},
$S:23}
A.aBJ.prototype={
$1(d){var x=this.a,w=C.e.aY(d,5),v=(x[w]|1<<(d&31))>>>0
x.$flags&2&&B.E(x)
x[w]=v
return v},
$S:27}
A.aBH.prototype={
$1(d){var x=this.a,w=d>>>5,v=(x[w]&~(1<<(d&31)))>>>0
x.$flags&2&&B.E(x)
x[w]=v
return v},
$S:27}
A.aBI.prototype={
$1(d){return(this.a[C.e.aY(d,5)]&1<<(d&31))>>>0!==0},
$S:19}
A.aBL.prototype={
$1(d){return this.a[C.e.aY(d,5)]},
$S:27}
A.aBK.prototype={
$1(d){return(d&31)!==0},
$S:19}
A.aBF.prototype={
$2(d,e){var x=this.b,w=this.a,v=w.a
x.$flags&2&&B.E(x)
x[v]=d
x=this.c
x.$flags&2&&B.E(x)
x[v]=e
w.a=v+1},
$S:176}
A.aBE.prototype={
$2(d,e){return d<e?d:e},
$S:23}
A.aBG.prototype={
$3(d,e,f){var x,w,v,u
for(x=this.a,w=x.$flags|0;f>0;){v=x[d]
u=x[e]
w&2&&B.E(x)
x[d]=u
x[e]=v;++d;++e;--f}},
$S:197}
A.aBY.prototype={
$1(d){var x=this.a.ay
x===$&&B.h()
return x[d+1<<8>>>0]-x[d<<8>>>0]},
$S:27}
A.aBW.prototype={
$3(d,e,f){var x=this,w=x.b,v=x.a,u=v.a
w.$flags&2&&B.E(w)
w[u]=d
w=x.c
w.$flags&2&&B.E(w)
w[u]=e
w=x.d
w.$flags&2&&B.E(w)
w[u]=f
v.a=u+1},
$S:197}
A.aBS.prototype={
$3(d,e,f){var x
if(d>e){x=e
e=d
d=x}if(e>f)e=d>f?d:f
return e},
$S:1186}
A.aBX.prototype={
$3(d,e,f){var x,w,v,u
for(x=this.a,w=x.$flags|0;f>0;){v=x[d]
u=x[e]
w&2&&B.E(x)
x[d]=u
x[e]=v;++d;++e;--f}},
$S:197}
A.aBT.prototype={
$2(d,e){return d<e?d:e},
$S:23}
A.aBU.prototype={
$1(d){return this.a[d]-this.b[d]},
$S:27}
A.aBV.prototype={
$2(d,e){var x=this.a,w=x[d],v=x[e]
x.$flags&2&&B.E(x)
x[d]=v
x[e]=w
x=this.b
w=x[d]
v=x[e]
x.$flags&2&&B.E(x)
x[d]=v
x[e]=w
x=this.c
w=x[d]
v=x[e]
x.$flags&2&&B.E(x)
x[d]=v
x[e]=w},
$S:176}
A.bxv.prototype={
$0(){var x=this.a
x.x=x.w=null},
$S:1}
A.bxu.prototype={
$1(d){return d>127},
$S:19}
A.aPy.prototype={
$1(d){var x,w,v
try{x=this.a?C.hE.cD(d):B.ps(d,0,null)
return x}catch(w){v=B.ps(d,0,null)
return v}},
$S:1187};(function installTearOffs(){var x=a._instance_0u
var w
x(w=A.a4e.prototype,"gDn","p6",0)
x(w,"gBY","qM",0)
x(w=A.aiO.prototype,"gDn","p6",0)
x(w,"gBY","qM",0)
x(w=A.aiT.prototype,"gDn","p6",0)
x(w,"gBY","qM",0)})();(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.pw,B.DL)
x(A.AO,B.w)
w(B.av,[A.kK,A.aD8,A.aBD,A.aqd,A.ais,A.av3,A.bBM,A.avE,A.cnT,A.bxt,A.bxw,A.a9K,A.nj,A.bxp,A.W8,A.aFY,A.pG,A.bS4,A.cbF,A.Wb,A.Wc,A.bxS,A.bxT,A.d1u,A.bxY,A.by1,A.by0,A.by_,A.by4,A.by3,A.by2,A.by6,A.byd,A.by5,A.by7,A.by9,A.bya,A.bye,A.byf,A.byg,A.a0q,A.byi,A.aiY,A.aiU,A.a5t,A.wT,A.bxf,A.azw,A.azx,A.a5s,A.a8w,A.bl4,A.aOT,A.bl5])
w(B.wD,[A.uQ,A.bwB,A.Kw,A.a4H])
x(A.aDP,B.a4G)
w(A.aDP,[A.a4e,A.aiO,A.aiT])
w(B.iV,[A.aC_,A.aC0,A.aBZ,A.aBQ,A.aBO,A.aBR,A.aBN,A.aBJ,A.aBH,A.aBI,A.aBL,A.aBK,A.aBG,A.aBY,A.aBW,A.aBS,A.aBX,A.aBU,A.bxu,A.aPy])
w(B.lm,[A.aBP,A.aBM,A.aBF,A.aBE,A.aBT,A.aBV])
x(A.bxv,B.mV)
w(A.a9K,[A.bBL,A.i5])
w(A.nj,[A.ajb,A.Dj,A.tA])
x(A.cnS,A.bxp)
x(A.mQ,B.e_)
w(A.mQ,[A.aiX,A.aiW,A.aj_,A.aiZ,A.aj2])
x(A.o_,A.a8w)})()
B.uq(b.typeUniverse,JSON.parse('{"pw":{"c4":["1"],"A":["1"],"c6":["1"],"w":["1"],"c4.E":"1","w.E":"1"},"AO":{"w":["kK"],"w.E":"kK"},"ajb":{"nj":[]},"aiX":{"e_":[],"di":[]},"aiW":{"e_":[],"di":[]},"aj_":{"e_":[],"di":[]},"aiZ":{"e_":[],"di":[]},"aj2":{"e_":[],"di":[]},"mQ":{"e_":[],"di":[]},"Dj":{"nj":[]},"tA":{"nj":[]}}'))
var y=(function rtii(){var x=B.a4
return{J:x("xp"),Y:x("e_"),T:x("Qs"),k:x("Qw"),_:x("F<nj>"),s:x("F<aqd>"),a:x("F<av3>"),m:x("F<avE>"),t:x("F<k>"),G:x("tH"),c:x("u2"),y:x("zm"),p:x("ie"),x:x("aiQ")}})();(function constants(){var x=a.makeConstList
D.ag=new A.a4H(0,"littleEndian")
D.fU=new A.a4H(1,"bigEndian")
D.DA=new A.cnS()
D.dA=new A.uQ(0,"none")
D.eW=new A.uQ(1,"deflate")
D.k6=new A.uQ(2,"bzip2")
D.h3=new A.uQ(3,"zstd")
D.iN=new A.uQ(4,"lzma")
D.iO=new A.uQ(5,"xz")
D.yI=x([0,1,2,4],y.t)
D.cvB=x([1,4,8],y.t)
D.cvF=x([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],y.t)
D.cvS=x([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,16,17,17,18,18,19,19,20,20,20,20,21,21,21,21,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24],y.t)
D.cwr=x([0,1,2,3,4,5,6,7,8,10,12,14,16,20,24,28,32,40,48,56,64,80,96,112,128,160,192,224,0],y.t)
D.cwu=x([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,3,7],y.t)
D.JK=x([35,31,52],y.t)
D.cxU=x([43,11,5,1],y.t)
D.czg=x([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,2,2,3,3,4,4,5,7,8,9,10,11,12,13,14,15,16],y.t)
D.Kb=x([66,90,104],y.t)
D.cCb=x([8,9,10,10],y.t)
D.cCN=x([0,1,2,3,4,6,8,12,16,24,32,48,64,96,128,192,256,384,512,768,1024,1536,2048,3072,4096,6144,8192,12288,16384,24576],y.t)
D.cDe=x([9,8,9],y.t)
D.cEf=x([0,473195,504333,520860,55e4,7e5,75e4,83e4],y.t)
D.cEZ=x([0,1,2,3,4,4,5,5,6,6,6,6,7,7,7,7,8,8,8,8,8,8,8,8,9,9,9,9,9,9,9,9,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,10,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,11,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,13,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,14,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,15,0,0,16,17,18,18,19,19,20,20,20,20,21,21,21,21,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29,29],y.t)
D.cJj=x([0,0,0,0,0,0,0,0],y.t)
D.cJw=x([0,1,2,3,4,5,6,7,8,8,9,9,10,10,11,11,12,12,12,12,13,13,13,13,14,14,14,14,15,15,15,15,16,16,16,16,16,16,16,16,17,17,17,17,17,17,17,17,18,18,18,18,18,18,18,18,19,19,19,19,19,19,19,19,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,20,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,22,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,23,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,24,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,25,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,27,28],y.t)
D.Lw=x([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],y.t)
D.yU=x([1,2,4,8,16,32,64,128,256,512,1024,2048,4096,8192,16384,32768,65536,131072,262144,524288,1048576,2097152,4194304,8388608,16777216,33554432,67108864,134217728,268435456,536870912,1073741824,2147483648,4294967296],y.t)
D.cLh=x([1,1,1,1,1,1,2,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,-1,-1,-1,-1,-1],y.t)
D.cNE=x([12,8,140,8,76,8,204,8,44,8,172,8,108,8,236,8,28,8,156,8,92,8,220,8,60,8,188,8,124,8,252,8,2,8,130,8,66,8,194,8,34,8,162,8,98,8,226,8,18,8,146,8,82,8,210,8,50,8,178,8,114,8,242,8,10,8,138,8,74,8,202,8,42,8,170,8,106,8,234,8,26,8,154,8,90,8,218,8,58,8,186,8,122,8,250,8,6,8,134,8,70,8,198,8,38,8,166,8,102,8,230,8,22,8,150,8,86,8,214,8,54,8,182,8,118,8,246,8,14,8,142,8,78,8,206,8,46,8,174,8,110,8,238,8,30,8,158,8,94,8,222,8,62,8,190,8,126,8,254,8,1,8,129,8,65,8,193,8,33,8,161,8,97,8,225,8,17,8,145,8,81,8,209,8,49,8,177,8,113,8,241,8,9,8,137,8,73,8,201,8,41,8,169,8,105,8,233,8,25,8,153,8,89,8,217,8,57,8,185,8,121,8,249,8,5,8,133,8,69,8,197,8,37,8,165,8,101,8,229,8,21,8,149,8,85,8,213,8,53,8,181,8,117,8,245,8,13,8,141,8,77,8,205,8,45,8,173,8,109,8,237,8,29,8,157,8,93,8,221,8,61,8,189,8,125,8,253,8,19,9,275,9,147,9,403,9,83,9,339,9,211,9,467,9,51,9,307,9,179,9,435,9,115,9,371,9,243,9,499,9,11,9,267,9,139,9,395,9,75,9,331,9,203,9,459,9,43,9,299,9,171,9,427,9,107,9,363,9,235,9,491,9,27,9,283,9,155,9,411,9,91,9,347,9,219,9,475,9,59,9,315,9,187,9,443,9,123,9,379,9,251,9,507,9,7,9,263,9,135,9,391,9,71,9,327,9,199,9,455,9,39,9,295,9,167,9,423,9,103,9,359,9,231,9,487,9,23,9,279,9,151,9,407,9,87,9,343,9,215,9,471,9,55,9,311,9,183,9,439,9,119,9,375,9,247,9,503,9,15,9,271,9,143,9,399,9,79,9,335,9,207,9,463,9,47,9,303,9,175,9,431,9,111,9,367,9,239,9,495,9,31,9,287,9,159,9,415,9,95,9,351,9,223,9,479,9,63,9,319,9,191,9,447,9,127,9,383,9,255,9,511,9,0,7,64,7,32,7,96,7,16,7,80,7,48,7,112,7,8,7,72,7,40,7,104,7,24,7,88,7,56,7,120,7,4,7,68,7,36,7,100,7,20,7,84,7,52,7,116,7,3,8,131,8,67,8,195,8,35,8,163,8,99,8,227,8],y.t)
D.cNJ=x([0,5,16,5,8,5,24,5,4,5,20,5,12,5,28,5,2,5,18,5,10,5,26,5,6,5,22,5,14,5,30,5,1,5,17,5,9,5,25,5,5,5,21,5,13,5,29,5,3,5,19,5,11,5,27,5,7,5,23,5],y.t)
D.cNR=x([0,1,2,2,3,4],y.t)
D.cOU=x([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,32,33,33,34,34,35,35,36,36,36,36,37,37,37,37,38,38,38,38,38,38,38,38,39,39,39,39,39,39,39,39,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,40,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,41,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42,42],y.t)
D.j8=x([0,79764919,159529838,222504665,319059676,398814059,445009330,507990021,638119352,583659535,797628118,726387553,890018660,835552979,1015980042,944750013,1276238704,1221641927,1167319070,1095957929,1595256236,1540665371,1452775106,1381403509,1780037320,1859660671,1671105958,1733955601,2031960084,2111593891,1889500026,1952343757,2552477408,2632100695,2443283854,2506133561,2334638140,2414271883,2191915858,2254759653,3190512472,3135915759,3081330742,3009969537,2905550212,2850959411,2762807018,2691435357,3560074640,3505614887,3719321342,3648080713,3342211916,3287746299,3467911202,3396681109,4063920168,4143685023,4223187782,4286162673,3779000052,3858754371,3904687514,3967668269,881225847,809987520,1023691545,969234094,662832811,591600412,771767749,717299826,311336399,374308984,453813921,533576470,25881363,88864420,134795389,214552010,2023205639,2086057648,1897238633,1976864222,1804852699,1867694188,1645340341,1724971778,1587496639,1516133128,1461550545,1406951526,1302016099,1230646740,1142491917,1087903418,2896545431,2825181984,2770861561,2716262478,3215044683,3143675388,3055782693,3001194130,2326604591,2389456536,2200899649,2280525302,2578013683,2640855108,2418763421,2498394922,3769900519,3832873040,3912640137,3992402750,4088425275,4151408268,4197601365,4277358050,3334271071,3263032808,3476998961,3422541446,3585640067,3514407732,3694837229,3640369242,1762451694,1842216281,1619975040,1682949687,2047383090,2127137669,1938468188,2001449195,1325665622,1271206113,1183200824,1111960463,1543535498,1489069629,1434599652,1363369299,622672798,568075817,748617968,677256519,907627842,853037301,1067152940,995781531,51762726,131386257,177728840,240578815,269590778,349224269,429104020,491947555,4046411278,4126034873,4172115296,4234965207,3794477266,3874110821,3953728444,4016571915,3609705398,3555108353,3735388376,3664026991,3290680682,3236090077,3449943556,3378572211,3174993278,3120533705,3032266256,2961025959,2923101090,2868635157,2813903052,2742672763,2604032198,2683796849,2461293480,2524268063,2284983834,2364738477,2175806836,2238787779,1569362073,1498123566,1409854455,1355396672,1317987909,1246755826,1192025387,1137557660,2072149281,2135122070,1912620623,1992383480,1753615357,1816598090,1627664531,1707420964,295390185,358241886,404320391,483945776,43990325,106832002,186451547,266083308,932423249,861060070,1041341759,986742920,613929101,542559546,756411363,701822548,3316196985,3244833742,3425377559,3370778784,3601682597,3530312978,3744426955,3689838204,3819031489,3881883254,3928223919,4007849240,4037393693,4100235434,4180117107,4259748804,2310601993,2373574846,2151335527,2231098320,2596047829,2659030626,2470359227,2550115596,2947551409,2876312838,2788305887,2733848168,3165939309,3094707162,3040238851,2985771188],y.t)
D.cQG=x([0,1,2,3,3,4,5,5,5],y.t)
D.Mp=x([23,114,69,56,80,144],y.t)
D.cXs=x([0,0,0,1,2,2,0,2,3],y.t)
D.NK=x([1,4,13,40,121,364,1093,3280,9841,29524,88573,265720,797161,2391484],y.t)
D.d_i=x([0,2048,1792,1642,1536,1453,1386,1329,1280,1236,1197,1162,1130,1100,1073,1047,1024,1001,980,960,941,923,906,889,874,859,844,830,817,804,791,779,768,756,745,734,724,714,704,694,685,676,667,658,650,642,633,626,618,610,603,595,588,581,574,567,561,554,548,542,535,529,523,517,512,506,500,495,489,484,478,473,468,463,458,453,448,443,438,434,429,424,420,415,411,407,402,398,394,390,386,382,377,373,370,366,362,358,354,350,347,343,339,336,332,329,325,322,318,315,311,308,305,302,298,295,292,289,286,282,279,276,273,270,267,264,261,258,256,253,250,247,244,241,239,236,233,230,228,225,222,220,217,215,212,209,207,204,202,199,197,194,192,190,187,185,182,180,178,175,173,171,168,166,164,162,159,157,155,153,151,149,146,144,142,140,138,136,134,132,130,128,126,123,121,119,117,115,114,112,110,108,106,104,102,100,98,96,94,93,91,89,87,85,83,82,80,78,76,74,73,71,69,67,66,64,62,61,59,57,55,54,52,50,49,47,46,44,42,41,39,37,36,34,33,31,30,28,26,25,23,22,20,19,17,16,14,13,11,10,8,7,5,4,2,1],y.t)
D.d3g=x([0,0,0,0,0,3137339392,3214606336,3215287040,3081069667],y.t)
D.Ok=x([4122539820,1601664860,2224250662,1803207698,3058150825,3396537548,2959457099,290435550,878202494,2352652240,1318576508,1793223429,973330243,3164186116,3469542436,583271503,1994290885,2233738654,2625972470,1538124490,2253797126,3792270633,688015199,2742409353,2947754647,967175142,3458667738,948168249,35565442,388163230,228194,2250290728,77237573,1569245941,2237060881,3868557632,83340916,4234173471,2191461428,1757231648,1342032005,3324319646,2222185988,2319298331,1358989346,2958444210,1775721746,3000093791,2359118361,361845948,3284930804,2881306627,3496860700,3971576721,3192448743,3984601134,880925489,3470800199,2898523772,3668038160,1707833117,2357171916,2394059127,89596893,3347682573,1154323646,2471488220,922792235,1581801233,3988648322,506341958,4251219578,694798961,3626957436,2638670227,1589361198,3763779198,98992683,2497134421,1939669920,3446673597,3063634435,1163852284,3617293044,2258416970,2269757793,953263354,1636160037,3027572335,2495343035,2752787784,1913215473,2062370688,3127584442,3503171140,970990354,2218159476,1618531592,2832111420,1928140734,566436770,2588084993,2573391383,3819929838,2869750045,2626484059,1393463014,3516550588,787909644,4114570610,3225053206,1084773638,1231965855,2620459367,2019034226,3046839456,657990850,993559927,1723830842,3562845523,1202592346,613595782,904070230,2653066841,1197807658,1183255407,1824175653,3909719058,3719076398,1501897409,1903298670,1717970162,3746563018,1346074679,2294333915,2018917641,1490360421,2902206621,393638318,3327272177,4219066530,1105815511,736223489,3403261082,1713727535,1848186987,966087493,2059431504,56491956,3258628980,1117631065,525642462,3307733672,58527753,1791698744,520824307,4099810641,3998188091,2332992217,2508243703,1005408668,3165970913,267670146,1035665674,2638409057,1329451623,1536365504,1649919355,2702489600,2338198594,3254661404,297876811,1726510654,2739688808,2342005489,3261263965,4001920762,2859858871,2321720528,3513957162,3242038435,3074726551,1841019549,3244098428,3347451935,496165105,3615916457,127973275,4128943913,1657383865,754783996,3553327833,2257345383,1147292961,635850889,2624904663,3120835316,2814604387,1320265017,1180319434,3188317168,990238154,2001623606,726954682,1201742354,701596621,1347095713,2398462687,3757825981,3796201145,1187851055,3202565684,4071553278,2174589123,897536630,3562642785,614811704,2042909667,142616200,2442310841,685413991,394451948,1324579904,1485740714,2285353222,1371316147,3244619585,3555780054,3155384842,1883992250,110942312,4150405850,3157768841,3770269867,1203849729,842355446,1325431115,2901317819,1896341117,1668966869,2293201211,3069322590,4089857643,2274997656,3263743510,2860464985,2177524687,1123853309,2295880398,916612939,218459091,2032372199,3848026476,1318966061,3204141125,1910948006,2527801873,1586620620,3213544216,3733928145,1725621640,23537158,2201706519,2267224059,3095140082,3519621220,3681970804,3851118236,2305138565,3323205566,3369774469,1611786764,1990505829,3070131886,2758398085,4129518354,2867869270,2208557420,1304130671,2217015224,104363354,4108627137,1031276533,3185984646,398355855,1539012153,151253197,1155282396,1740010218,4260436332,2792816531,3981214449,1377636356,3305455005,934976208,2630652418,2229620009,2058156881,168512375,1779708997,136369265,3792385166,410269756,3091023580,2548952775,2716852508,3006326027,467419818,500767061,3463503922,2769604024,2401843669,663823167,3641555411,2070350412,3306125979,2009103658,96919461,3816262502,1188079354,3013381850,1203070793,2470368328,2916871976,2944690934,2877098996,240841224,3949358665,1583751927,892652906,696102602,1122982766,2251140851,3545577894,3867615817,2408455849,2551993097,1036047730,4194939071,3213294581,816965985,1713479445,1894241382,3183803267,1516663662,905095401,3453704658,3082926831,3603419719,3530394006,3930995178,3369999267,1402768305,2678304754,167317068,1607796952,2739820886,4222563205,774868501,490664821,389452265,3091181249,3092942166,3204539257,2206349330,1732283107,3104804891,3183479149,2087375657,868019301,1991990831,747296149,957318426,1827958056,3286632013,2713901682,3307867152,486167433,3616452484,2751186224,931248610,680237438,1942157022,2822571460,69373494,1281056471,2642034399,228866321,2396847834,610821974,1584818087,3081352097,1280260255,2705553693,2961948930,1034407388,2058665530,3844714956,1968070962,3689369593,1902335042,2822364997,795849060,1069437662,2518551106,3480912247,4088683907,3634295530,3997033679,1248738971,3446163540,741512679,3838763366,1282958895,2571588747,1196189892,634861431,2783808267,13178289,3593910268,566409845,3652244186,1600871887,1619682465,3706925861,1610176268,1664848420,416208110,3241598432,2953098058,1489798064,1565208410,1588864221,2727232210,1658799926,2537147800,3034625060,2246364695,383905985,4188590567,2395181415,123080383,1656385069,4073495987,3422156031,2010659350,2027542480,2100018372,4015344865,3760996852,2373288210,2127362381,2847224630,3409742341,952380427,4099690385,1678283725,4098394211,2162963644,1465820520,972236021,3029248576,3923373343,2399097471,2451897349,2361762324,3132752048,1291745089,815439634,265245359,2774070252,1700946450,1112272011,2061155887,1096951059,2796463155,3096290005,843884440,3532092219,609560740,2588174718,1835577027,2064683966,793361192,1354493027,775785133,1826162467,3790242435,2306580084,833629171,564067787,864710727,990056944,2726037078,3675766673,3235616487,2362768747,1317381554,4205867269,1269186717,1087831683,531226585,2939522539,2910681374,3951889957,2791194200,3150697439,350258560,217534962,2127407915,726507855,638834932],y.t)
D.d7E=x([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,2,2,3,3,4,6,7,8,9,10,11,12,13,14,15,16],y.t)
D.f7=x([0,1996959894,3993919788,2567524794,124634137,1886057615,3915621685,2657392035,249268274,2044508324,3772115230,2547177864,162941995,2125561021,3887607047,2428444049,498536548,1789927666,4089016648,2227061214,450548861,1843258603,4107580753,2211677639,325883990,1684777152,4251122042,2321926636,335633487,1661365465,4195302755,2366115317,997073096,1281953886,3579855332,2724688242,1006888145,1258607687,3524101629,2768942443,901097722,1119000684,3686517206,2898065728,853044451,1172266101,3705015759,2882616665,651767980,1373503546,3369554304,3218104598,565507253,1454621731,3485111705,3099436303,671266974,1594198024,3322730930,2970347812,795835527,1483230225,3244367275,3060149565,1994146192,31158534,2563907772,4023717930,1907459465,112637215,2680153253,3904427059,2013776290,251722036,2517215374,3775830040,2137656763,141376813,2439277719,3865271297,1802195444,476864866,2238001368,4066508878,1812370925,453092731,2181625025,4111451223,1706088902,314042704,2344532202,4240017532,1658658271,366619977,2362670323,4224994405,1303535960,984961486,2747007092,3569037538,1256170817,1037604311,2765210733,3554079995,1131014506,879679996,2909243462,3663771856,1141124467,855842277,2852801631,3708648649,1342533948,654459306,3188396048,3373015174,1466479909,544179635,3110523913,3462522015,1591671054,702138776,2966460450,3352799412,1504918807,783551873,3082640443,3233442989,3988292384,2596254646,62317068,1957810842,3939845945,2647816111,81470997,1943803523,3814918930,2489596804,225274430,2053790376,3826175755,2466906013,167816743,2097651377,4027552580,2265490386,503444072,1762050814,4150417245,2154129355,426522225,1852507879,4275313526,2312317920,282753626,1742555852,4189708143,2394877945,397917763,1622183637,3604390888,2714866558,953729732,1340076626,3518719985,2797360999,1068828381,1219638859,3624741850,2936675148,906185462,1090812512,3747672003,2825379669,829329135,1181335161,3412177804,3160834842,628085408,1382605366,3423369109,3138078467,570562233,1426400815,3317316542,2998733608,733239954,1555261956,3268935591,3050360625,752459403,1541320221,2607071920,3965973030,1969922972,40735498,2617837225,3943577151,1913087877,83908371,2512341634,3803740692,2075208622,213261112,2463272603,3855990285,2094854071,198958881,2262029012,4057260610,1759359992,534414190,2176718541,4139329115,1873836001,414664567,2282248934,4279200368,1711684554,285281116,2405801727,4167216745,1634467795,376229701,2685067896,3608007406,1308918612,956543938,2808555105,3495958263,1231636301,1047427035,2932959818,3654703836,1088359270,936918e3,2847714899,3736837829,1202900863,817233897,3183342108,3401237130,1404277552,615818150,3134207493,3453421203,1423857449,601450431,3009837614,3294710456,1567103746,711928724,3020668471,3272380065,1510334235,755167117],y.t)
D.cup=x([19,12,13,1,6,1,0,19,13,14,1,7,0,0,20,15,16,1,6,0,0,21,16,17,1,5,0,1,21,18,18,1,5,0,1,21,18,19,3,5,64,2,21,18,19,3,5,64,3,21,19,20,4,5,96,3,21,19,20,4,5,128,4,22,20,21,4,5,128,4,22,21,22,5,5,192,4,22,21,22,6,5,256,4,22,22,23,6,5,512,4,22,22,22,4,5,32,5,22,22,23,5,5,32,5,22,23,23,6,5,32,5,22,22,22,5,5,48,6,23,23,22,5,4,64,6,23,23,22,6,3,64,7,23,24,22,7,3,256,8,25,25,23,7,3,256,8,26,26,24,7,3,512,8,27,27,25,9,3,999,8],y.t)
D.cZo=x([18,12,13,1,5,1,0,18,13,14,1,6,0,0,18,14,14,1,5,0,1,18,16,16,1,4,0,1,18,16,17,3,5,64,2,18,17,18,5,5,64,2,18,18,19,3,5,64,3,18,18,19,4,4,96,3,18,18,19,4,4,128,4,18,18,19,5,4,128,4,18,18,19,6,4,192,4,18,18,19,5,4,12,5,18,19,19,7,4,12,5,18,18,19,4,4,16,6,18,18,19,4,3,32,6,18,18,19,6,3,128,6,18,19,19,6,3,128,7,18,19,19,8,3,256,7,18,19,19,6,3,128,8,18,19,19,8,3,256,8,18,19,19,10,3,512,8,18,19,19,12,3,512,8,18,19,19,13,3,999,8],y.t)
D.d7k=x([17,12,12,1,5,1,0,17,12,13,1,6,0,0,17,13,15,1,5,0,0,17,15,16,2,5,0,1,17,17,17,2,4,0,1,17,16,17,3,4,64,2,17,16,17,3,4,64,3,17,16,17,3,4,96,4,17,16,17,4,4,128,4,17,16,17,5,4,128,4,17,16,17,6,4,192,4,17,17,17,5,4,8,5,17,18,17,7,4,12,5,17,18,17,3,4,12,6,17,18,17,4,3,32,6,17,18,17,6,3,256,6,17,18,17,6,3,128,7,17,18,17,8,3,256,7,17,18,17,10,3,512,7,17,18,17,5,3,256,8,17,18,17,7,3,512,8,17,18,17,9,3,512,8,17,18,17,11,3,999,8],y.t)
D.dBt=x([14,12,13,1,5,1,0,14,14,15,1,5,0,0,14,14,15,1,4,0,0,14,14,15,2,4,0,1,14,14,14,4,4,64,2,14,14,14,3,4,64,3,14,14,14,4,4,64,4,14,14,14,6,4,96,4,14,14,14,8,4,128,4,14,15,14,5,4,8,5,14,15,14,9,4,8,5,14,15,14,3,4,12,6,14,15,14,4,3,24,6,14,15,14,5,3,32,7,14,15,15,6,3,64,7,14,15,15,7,3,256,7,14,15,15,5,3,48,8,14,15,15,6,3,128,8,14,15,15,7,3,256,8,14,15,15,8,3,256,8,14,15,15,8,3,512,8,14,15,15,9,3,512,8,14,15,15,10,3,999,8],y.t)
D.dhx=x([D.cup,D.cZo,D.d7k,D.dBt],B.a4("F<A<k>>"))
D.dhD=x([1732584193,4023233417,2562383102,271733878,3285377520],y.t)
D.Q_=x([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15],y.t)
D.djr=x([4,3,2,2,2,2,2,2,2,2,2,2,2,1,1,1,2,2,2,2,2,2,2,2,2,3,2,1,1,1,1,1,-1,-1,-1,-1],y.t)
D.dkw=x([1,4,3,2,2,2,2,2,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,-1,-1,-1,-1,-1,-1,-1],y.t)
D.dzo=x([6,2,1,1,2,3,4,4,4,3,2],y.t)
D.dDJ=x([1,0,16,0,0,0,0,0,0,0,0,0],y.t)
D.Ry=x([49,65,89,38,83,89],y.t)
D.evh=new B.zV(0,0)
D.evi=new B.zV(1,1)
D.a0Y=new B.zV(3,0)
D.eYO=new A.bwB(2,"crc64")
D.ts=new A.Kw(0,"none")
D.eZ6=new A.Kw(1,"partial")
D.eZ7=new A.Kw(2,"full")
D.nr=new A.Kw(3,"finish")})();(function staticFields(){$.t6=B.dF()
$.dkA=null})();(function lazyInitializers(){var x=a.lazyFinal
x($,"er_","iy",()=>B.aco(0))
x($,"er3","d5_",()=>B.aco(0))
x($,"er2","dni",()=>B.e7L(0))
x($,"er1","d4Z",()=>B.d03(0))
x($,"eQH","d7F",()=>B.qE(D.cvF))
x($,"eQG","cYk",()=>B.qE(D.Lw))
x($,"eQF","dHA",()=>B.qE(D.cwu))
x($,"eQE","d7E",()=>B.qE(D.Q_))
x($,"eQB","d7D",()=>B.qE(D.cEZ))
x($,"eQI","d7G",()=>B.qE(D.cJw))
x($,"eQD","dHz",()=>B.RF(D.cwr))
x($,"eQC","dHy",()=>B.RF(D.cCN))
x($,"eYe","cYr",()=>B.RF(D.cNE))
x($,"eYc","d8b",()=>B.RF(D.cNJ))
x($,"eYd","dOm",()=>A.d2l($.cYr(),$.d7F(),257,286,15))
x($,"eYb","dOl",()=>A.d2l($.d8b(),$.cYk(),0,30,15))
x($,"eYa","dOk",()=>A.d2l(null,$.dHA(),0,19,7))
x($,"feq","cYV",()=>B.baS(D.cvB))
x($,"fet","ayX",()=>B.qE(D.d7E))
x($,"few","a3M",()=>B.qE(D.czg))
x($,"fep","d9L",()=>A.efe())
x($,"fez","cYW",()=>A.d02(D.djr))
x($,"feA","cYX",()=>A.d02(D.dkw))
x($,"feB","cYY",()=>A.d02(D.cLh))
x($,"fes","d9M",()=>B.qE(D.cvS))
x($,"fev","d9N",()=>B.qE(D.cOU))
x($,"f3a","d8J",()=>B.RF(D.d_i))
x($,"f9L","cYI",()=>A.diB(!0))
x($,"f9M","cYJ",()=>A.diB(!1))
x($,"f9_","dYy",()=>A.diA(!0))
x($,"f90","dYz",()=>A.diA(!1))
x($,"eQ3","ayC",()=>A.eec(0,0))})()};
(a=>{a["fAzTrB5cI5bkE9J8v17FONHI1Kk="]=a.current})($__dart_deferred_initializers__);