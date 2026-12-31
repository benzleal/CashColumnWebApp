((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
dkX(d,e){var x=null
return A.fj(x,x,!0,x,x,new B.cSj(e),x,d,!0,!1,x,!0,!1,28,x,A.i("Steuerbelege exportieren",C.d),!0,y.v)},
cSj:function cSj(d){this.a=d},
EP:function EP(d,e){this.c=d
this.a=e},
a0d:function a0d(){var _=this
_.d=null
_.e=""
_.f=null
_.r=0
_.c=_.a=null},
cex:function cex(d,e){this.a=d
this.b=e},
cey:function cey(d,e){this.a=d
this.b=e},
cez:function cez(d){this.a=d},
ceA:function ceA(d){this.a=d},
ceD:function ceD(){},
ceE:function ceE(){},
ceF:function ceF(){},
ceC:function ceC(d,e){this.a=d
this.b=e},
ceG:function ceG(d,e){this.a=d
this.b=e},
ceB:function ceB(d,e){this.a=d
this.b=e}},D,E
A=c[0]
C=c[2]
B=a.updateHolder(c[4],B)
D=c[49]
E=c[22]
B.EP.prototype={
ag(){return new B.a0d()}}
B.a0d.prototype={
dl(){var x,w,v,u=this
u.f5()
if(u.d==null){x=u.c.aY(y.D).f.ga3u()
w=A.L(new A.Z(Date.now(),0,!1))
v=u.a.c
if(v==null)v=x.length===0||C.b.j(x,w)?w:C.b.gE(x)
u.d=v
u.Fr()}},
Fr(){var x=0,w=A.T(y.v),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$Fr=A.P(function(d,e){if(d===1)return A.Q(e,w)
for(;;)switch(x){case 0:i=u.c.aY(y.D).f
h=++u.r
g=u.d
g.toString
t=i.a3t(g)
s=i.asr(t)
r=i.bl2(t,s)
u.P(new B.cex(u,r))
if(t.length===0){x=1
break}q=A.i("Steuer-{0}",[u.d])
p=new E.AH(A.c([],y.F),A.D(y.w,y.e))
o=C.bA.cC("\ufeff"+r)
p.D(0,E.e0y(A.i("{0}/Steuerliste-{1}.csv",[q,u.d]),o))
g=t.length,n=0
case 3:if(!(n<t.length)){x=5
break}m=t[n].a
l=s.h(0,m)
if(l==null){x=4
break}x=6
return A.B(A.CL(m),$async$Fr)
case 6:k=e
if(k!=null){m=new E.kJ(A.i("{0}/Belege/{1}",[q,l]),420,C.e.a7(Date.now(),1000),0,!0)
m.ax=new E.nW(k)
m.at=new E.nW(k)
m.ay=k.length
p.D(0,m)}case 4:t.length===g||(0,A.o)(t),++n
x=3
break
case 5:j=new Uint8Array(A.e6(E.d_K().BD(p)))
if(u.c!=null&&h===u.r)u.P(new B.cey(u,j))
case 1:return A.R(v,w)}})
return A.S($async$Fr,w)},
b4Y(){var x,w=this,v=w.f
if(v==null)return
A.eU()
A.aL(2)
x=A.i("CashColumn-Steuer-{0}.zip",[w.d])
A.da2(v,A.i("Steuerbelege sichern",C.d),x,"application/zip").dg(new B.cez(w),y.c).ja(new B.ceA(w))},
aGT(){A.ba()
A.aL(0)
A.Gh(new A.xs(this.e))
var x=this.c
x.toString
A.ft(x,A.i("Liste kopiert. F\xfcg sie in dein Steuerprogramm, Excel oder eine KI ein.",C.d))},
K(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=a0.L(y.s).f,f=a0.L(y.D).f,e=y.e,d=A.by(f.ga3u(),e)
d.D(0,A.L(new A.Z(Date.now(),0,!1)))
x=A.x(d,A.G(d).c)
C.b.cj(x,new B.ceD())
d=i.d
d.toString
w=f.a3t(d)
v=new A.n(w,new B.ceE(),A.z(w).i("n<1>")).gt(0)
u=C.b.cc(w,0,new B.ceF(),e)
t=w.length===0
s=new B.ceC(a0,g)
e=y.u
d=A.c([],e)
for(r=x.length,q=g.r,p=g.f,o=0;o<x.length;x.length===r||(0,A.o)(x),++o){n=x[o]
m=new A.br(20,20)
l=new A.cN(n===i.d?p:q.Z(0.4),1,C.ak,-1)
k=n===i.d
j=k?p:q
k=k?C.C:C.L
d.push(new A.ah(D.alY,new A.dU(A.c5(h,A.K(""+n,h,h,h,h,h,new A.a5(!0,j,h,h,h,h,16,k,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h),h,h),C.A,h,h,new A.cw(h,h,new A.hz(l,l,l,l),new A.eI(m,m,m,m),h,h,C.aj),h,h,h,h,D.amG,h,h,h),new B.ceG(i,n),26,1.03,h),h))}d=A.jn(A.aG(d,C.l,h,C.k,C.m),C.t,h,h,h,!1,C.bF)
if(t)r=A.i("In {0} gibt es noch keine steuerrelevanten Buchungen. Beim Buchen tippst du auf den Notizzettel und dann auf \u201e\xa7 Steuer\u201c.",[i.d])
else{r=w.length
m=A.oC(r,A.i("Buchung",C.d),A.i("Buchungen",C.d))
k=u>0?"+":""
k=A.i("Summe {0}",[A.da(k+A.ct(u,h),h)])
k=A.C(k," ","\xa0")
r=A.i("{0} {1}, {2} mit Beleg \xb7 {3}",[r,m,v,A.C(k,"-\u20ac","-\u2060\u20ac")])}p=A.c([d,C.d2,A.K(r,h,h,h,h,h,A.M(h,h,p,h,h,h,h,h,h,h,h,16,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e)
d=!t
if(d)C.b.C(p,A.c([C.da,A.K(A.i("Die Liste ist nach Datum und Uhrzeit sortiert, mit Notiz. Die Fotos hei\xdfen wie Datum und Buchung, z.\xa0B. 2026-03-14_15-32_Handwerker_45,00.jpg.",C.d),h,h,h,h,h,A.M(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e))
p.push(C.bx)
p.push(A.K(A.i("Das Foto dient dir als Nachweis. Es ersetzt keine Pflicht, Originale aufzubewahren, falls du eine hast.",C.d),h,h,h,h,h,A.M(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h))
r=A.au(p,C.ae,h,C.k,C.E)
if(t)q=A.i("Als ZIP sichern",C.d)
else q=i.f==null?A.i("Wird vorbereitet \u2026",C.d):A.i("Als ZIP sichern (Liste + Fotos)",C.d)
q=s.$3(D.bi5,q,!d||i.f==null?h:i.gb4X())
p=A.i("Liste kopieren",C.d)
return A.au(A.c([new A.hp(r,28,D.amM,h),C.bx,new A.hp(A.au(A.c([q,C.mQ,s.$3(C.Hx,p,t?h:i.gaGS())],e),C.l,h,C.k,C.E),28,C.a_,h)],e),C.bY,h,C.k,C.E)}}
var z=a.updateTypes(["~()","EP(N)"])
B.cSj.prototype={
$1(d){return new B.EP(this.a,null)},
$S:z+1}
B.cex.prototype={
$0(){var x=this.a
x.e=this.b
x.f=null},
$S:1}
B.cey.prototype={
$0(){return this.a.f=this.b},
$S:1}
B.cez.prototype={
$1(d){var x
if(d!=null&&this.a.c!=null){x=this.a.c
x.toString
A.ft(x,A.i("Steuerbelege gesichert.",C.d))}},
$S:430}
B.ceA.prototype={
$1(d){var x=this.a.c
if(x!=null)A.ft(x,A.i("Speichern hat nicht geklappt.",C.d))},
$S:34}
B.ceD.prototype={
$2(d,e){return C.e.bi(e,d)},
$S:22}
B.ceE.prototype={
$1(d){return d.z},
$S:17}
B.ceF.prototype={
$2(d,e){return d+e.b},
$S:112}
B.ceC.prototype={
$3(d,e,f){var x=null,w=A.e3(this.a),v=f==null,u=this.b,t=A.aA(d,v?u.r:u.f,x,x,x,x)
return new A.dU(new A.a7(x,w,A.aG(A.c([C.ld,t,C.dG,A.b3(A.K(e,x,x,x,x,x,A.M(x,x,v?u.r:u.f,x,x,x,x,x,x,x,x,17,x,x,C.C,x,x,!0,x,x,x,x,x,x,x,x),x,x),1,x)],y.u),C.l,x,C.k,C.m),x),f,26,1.03,x)},
$S:1199}
B.ceG.prototype={
$0(){var x=this.b,w=this.a
if(x===w.d)return
A.ba()
A.aL(0)
w.P(new B.ceB(w,x))
w.Fr()},
$S:1}
B.ceB.prototype={
$0(){return this.a.d=this.b},
$S:1};(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.a0d.prototype,"gb4X","b4Y",0)
x(w,"gaGS","aGT",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.iU,[B.cSj,B.cez,B.ceA,B.ceE,B.ceC])
w(B.EP,A.ak)
w(B.a0d,A.ao)
x(A.mT,[B.cex,B.cey,B.ceG,B.ceB])
x(A.ll,[B.ceD,B.ceF])})()
A.un(b.typeUniverse,JSON.parse('{"EP":{"ak":[],"k":[]},"a0d":{"ao":["EP"]}}'))
var y={s:A.a4("oK"),F:A.a4("F<kJ>"),u:A.a4("F<k>"),c:A.a4("cA"),D:A.a4("wc"),w:A.a4("j"),e:A.a4("l"),v:A.a4("~")};(function constants(){D.alY=new A.ae(0,0,8,0)
D.amG=new A.ae(16,8,16,8)
D.amM=new A.ae(18,20,18,16)
D.bi5=new A.a(983841,"MaterialIcons",!1)})()};
(a=>{a["RseOUdgBGwXqHN2ZOT3Ju+bhNt4="]=a.current})($__dart_deferred_initializers__);