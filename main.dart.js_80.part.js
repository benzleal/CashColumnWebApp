((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
dcv(d,e){var x=null
return A.fD(x,x,!0,x,x,new B.cKS(e),x,d,!0,!1,x,!0,!1,28,x,A.i("Steuerbelege exportieren",C.d),!0,y.v)},
cKS:function cKS(d){this.a=d},
Eb:function Eb(d,e){this.c=d
this.a=e},
a_h:function a_h(){var _=this
_.d=null
_.e=""
_.f=null
_.r=0
_.c=_.a=null},
c8U:function c8U(d,e){this.a=d
this.b=e},
c8V:function c8V(d,e){this.a=d
this.b=e},
c8W:function c8W(d){this.a=d},
c8X:function c8X(d){this.a=d},
c9_:function c9_(){},
c90:function c90(){},
c91:function c91(){},
c8Z:function c8Z(d,e){this.a=d
this.b=e},
c92:function c92(d,e){this.a=d
this.b=e},
c8Y:function c8Y(d,e){this.a=d
this.b=e}},D,E
A=c[0]
C=c[2]
B=a.updateHolder(c[4],B)
D=c[47]
E=c[21]
B.Eb.prototype={
ag(){return new B.a_h()}}
B.a_h.prototype={
dh(){var x,w,v,u=this
u.f6()
if(u.d==null){x=u.c.b8(y.D).f.ga2r()
w=A.O(new A.ac(Date.now(),0,!1))
v=u.a.c
if(v==null)v=x.length===0||C.c.j(x,w)?w:C.c.gE(x)
u.d=v
u.EN()}},
EN(){var x=0,w=A.T(y.v),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$EN=A.P(function(d,e){if(d===1)return A.Q(e,w)
for(;;)switch(x){case 0:i=u.c.b8(y.D).f
h=++u.r
g=u.d
g.toString
t=i.a2q(g)
s=i.aqE(t)
r=i.bhM(t,s)
u.R(new B.c8U(u,r))
if(t.length===0){x=1
break}q=A.i("Steuer-{0}",[u.d])
p=new E.Ac(A.c([],y.F),A.D(y.w,y.e))
o=C.bt.cC("\ufeff"+r)
p.D(0,E.dRO(A.i("{0}/Steuerliste-{1}.csv",[q,u.d]),o))
g=t.length,n=0
case 3:if(!(n<t.length)){x=5
break}m=t[n].a
l=s.h(0,m)
if(l==null){x=4
break}x=6
return A.A(A.Cj(m),$async$EN)
case 6:k=e
if(k!=null){m=new E.ky(A.i("{0}/Belege/{1}",[q,l]),420,C.e.a6(Date.now(),1000),0,!0)
m.ax=new E.nH(k)
m.at=new E.nH(k)
m.ay=k.length
p.D(0,m)}case 4:t.length===g||(0,A.p)(t),++n
x=3
break
case 5:j=new Uint8Array(A.dY(E.cSZ().Ba(p)))
if(u.c!=null&&h===u.r)u.R(new B.c8V(u,j))
case 1:return A.R(v,w)}})
return A.S($async$EN,w)},
b1Z(){var x,w=this,v=w.f
if(v==null)return
A.fc()
A.aT(2)
x=A.i("CashColumn-Steuer-{0}.zip",[w.d])
A.d1W(v,A.i("Steuerbelege sichern",C.d),x,"application/zip").d7(new B.c8W(w),y.c).j6(new B.c8X(w))},
aEO(){A.bx()
A.aT(0)
A.FE(new A.wZ(this.e))
var x=this.c
x.toString
A.fk(x,A.i("Liste kopiert. F\xfcg sie in dein Steuerprogramm, Excel oder eine KI ein.",C.d))},
K(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=a0.L(y.s).f,f=a0.L(y.D).f,e=y.e,d=A.bt(f.ga2r(),e)
d.D(0,A.O(new A.ac(Date.now(),0,!1)))
x=A.v(d,A.F(d).c)
C.c.cz(x,new B.c9_())
d=i.d
d.toString
w=f.a2q(d)
v=new A.n(w,new B.c90(),A.y(w).i("n<1>")).gt(0)
u=C.c.co(w,0,new B.c91(),e)
t=w.length===0
s=new B.c8Z(a0,g)
e=y.u
d=A.c([],e)
for(r=x.length,q=g.r,p=g.f,o=0;o<x.length;x.length===r||(0,A.p)(x),++o){n=x[o]
m=new A.bn(20,20)
l=new A.cx(n===i.d?p:q.Z(0.4),1,C.ai,-1)
k=n===i.d
j=k?p:q
k=k?C.E:C.K
d.push(new A.al(D.al0,new A.dF(A.cc(h,A.K(""+n,h,h,h,h,h,new A.a0(!0,j,h,h,h,h,16,k,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h),h,h),C.z,h,h,new A.ct(h,h,new A.h8(l,l,l,l),new A.eC(m,m,m,m),h,h,C.ao),h,h,h,h,D.alH,h,h,h),new B.c92(i,n),26,1.03,h),h))}d=A.jv(A.aH(d,C.l,h,C.k,C.n),C.u,h,h,h,!1,C.bx)
if(t)r=A.i("In {0} gibt es noch keine steuerrelevanten Buchungen. Beim Buchen tippst du auf den Notizzettel und dann auf \u201e\xa7 Steuer\u201c.",[i.d])
else{r=w.length
m=A.r1(r,A.i("Buchung",C.d),A.i("Buchungen",C.d))
k=u>0?"+":""
k=A.i("Summe {0}",[A.e3(k+A.d4(u,h),h)])
k=A.E(k," ","\xa0")
r=A.i("{0} {1}, {2} mit Beleg \xb7 {3}",[r,m,v,A.E(k,"-\u20ac","-\u2060\u20ac")])}p=A.c([d,C.dj,A.K(r,h,h,h,h,h,A.L(h,h,p,h,h,h,h,h,h,h,h,16,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e)
d=!t
if(d)C.c.C(p,A.c([C.d3,A.K(A.i("Die Liste ist nach Datum und Uhrzeit sortiert, mit Notiz. Die Fotos hei\xdfen wie Datum und Buchung, z.\xa0B. 2026-03-14_15-32_Handwerker_45,00.jpg.",C.d),h,h,h,h,h,A.L(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e))
p.push(C.bf)
p.push(A.K(A.i("Das Foto dient dir als Nachweis. Es ersetzt keine Pflicht, Originale aufzubewahren, falls du eine hast.",C.d),h,h,h,h,h,A.L(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h))
r=A.ay(p,C.ag,h,C.k,C.F)
if(t)q=A.i("Als ZIP sichern",C.d)
else q=i.f==null?A.i("Wird vorbereitet \u2026",C.d):A.i("Als ZIP sichern (Liste + Fotos)",C.d)
q=s.$3(D.bh8,q,!d||i.f==null?h:i.gb1Y())
p=A.i("Liste kopieren",C.d)
return A.ay(A.c([new A.he(r,28,D.alN,h),C.bf,new A.he(A.ay(A.c([q,C.mD,s.$3(C.GV,p,t?h:i.gaEN())],e),C.l,h,C.k,C.F),28,C.a0,h)],e),C.c6,h,C.k,C.F)}}
var z=a.updateTypes(["~()","Eb(N)"])
B.cKS.prototype={
$1(d){return new B.Eb(this.a,null)},
$S:z+1}
B.c8U.prototype={
$0(){var x=this.a
x.e=this.b
x.f=null},
$S:1}
B.c8V.prototype={
$0(){return this.a.f=this.b},
$S:1}
B.c8W.prototype={
$1(d){var x
if(d!=null&&this.a.c!=null){x=this.a.c
x.toString
A.fk(x,A.i("Steuerbelege gesichert.",C.d))}},
$S:415}
B.c8X.prototype={
$1(d){var x=this.a.c
if(x!=null)A.fk(x,A.i("Speichern hat nicht geklappt.",C.d))},
$S:32}
B.c9_.prototype={
$2(d,e){return C.e.bA(e,d)},
$S:22}
B.c90.prototype={
$1(d){return d.z},
$S:23}
B.c91.prototype={
$2(d,e){return d+e.b},
$S:106}
B.c8Z.prototype={
$3(d,e,f){var x=null,w=A.eq(this.a),v=f==null,u=this.b,t=A.aD(d,v?u.r:u.f,x,x,x,x)
return new A.dF(new A.ab(x,w,A.aH(A.c([C.f5,t,C.cY,A.b6(A.K(e,x,x,x,x,x,A.L(x,x,v?u.r:u.f,x,x,x,x,x,x,x,x,17,x,x,C.E,x,x,!0,x,x,x,x,x,x,x,x),x,x),1,x)],y.u),C.l,x,C.k,C.n),x),f,26,1.03,x)},
$S:1136}
B.c92.prototype={
$0(){var x=this.b,w=this.a
if(x===w.d)return
A.bx()
A.aT(0)
w.R(new B.c8Y(w,x))
w.EN()},
$S:1}
B.c8Y.prototype={
$0(){return this.a.d=this.b},
$S:1};(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.a_h.prototype,"gb1Y","b1Z",0)
x(w,"gaEN","aEO",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.j_,[B.cKS,B.c8W,B.c8X,B.c90,B.c8Z])
w(B.Eb,A.aj)
w(B.a_h,A.ao)
x(A.nD,[B.c8U,B.c8V,B.c92,B.c8Y])
x(A.lM,[B.c9_,B.c91])})()
A.wp(b.typeUniverse,JSON.parse('{"Eb":{"aj":[],"k":[]},"a_h":{"ao":["Eb"]}}'))
var y={s:A.a5("pT"),F:A.a5("G<ky>"),u:A.a5("G<k>"),c:A.a5("cq"),D:A.a5("yu"),w:A.a5("j"),e:A.a5("l"),v:A.a5("~")};(function constants(){D.al0=new A.af(0,0,8,0)
D.alH=new A.af(16,8,16,8)
D.alN=new A.af(18,20,18,16)
D.bh8=new A.a(983841,"MaterialIcons",!1)})()};
(a=>{a["QQHiI+K+hpxR/6yka2sLV3+cx4E="]=a.current})($__dart_deferred_initializers__);