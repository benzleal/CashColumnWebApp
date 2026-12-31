((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
dkY(d,e){var x=null
return A.fj(x,x,!0,x,x,new B.cSm(e),x,d,!0,!1,x,!0,!1,28,x,A.i("Steuerbelege exportieren",C.d),!0,y.v)},
cSm:function cSm(d){this.a=d},
EO:function EO(d,e){this.c=d
this.a=e},
a0e:function a0e(){var _=this
_.d=null
_.e=""
_.f=null
_.r=0
_.c=_.a=null},
ceD:function ceD(d,e){this.a=d
this.b=e},
ceE:function ceE(d,e){this.a=d
this.b=e},
ceF:function ceF(d){this.a=d},
ceG:function ceG(d){this.a=d},
ceJ:function ceJ(){},
ceK:function ceK(){},
ceL:function ceL(){},
ceI:function ceI(d,e){this.a=d
this.b=e},
ceM:function ceM(d,e){this.a=d
this.b=e},
ceH:function ceH(d,e){this.a=d
this.b=e}},D,E
A=c[0]
C=c[2]
B=a.updateHolder(c[4],B)
D=c[49]
E=c[22]
B.EO.prototype={
ag(){return new B.a0e()}}
B.a0e.prototype={
dk(){var x,w,v,u=this
u.f5()
if(u.d==null){x=u.c.aX(y.D).f.ga3w()
w=A.M(new A.a0(Date.now(),0,!1))
v=u.a.c
if(v==null)v=x.length===0||C.b.j(x,w)?w:C.b.gE(x)
u.d=v
u.Fr()}},
Fr(){var x=0,w=A.T(y.v),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$Fr=A.P(function(d,e){if(d===1)return A.Q(e,w)
for(;;)switch(x){case 0:i=u.c.aX(y.D).f
h=++u.r
g=u.d
g.toString
t=i.a3v(g)
s=i.aso(t)
r=i.bkZ(t,s)
u.O(new B.ceD(u,r))
if(t.length===0){x=1
break}q=A.i("Steuer-{0}",[u.d])
p=new E.AH(A.c([],y.F),A.D(y.w,y.e))
o=C.bA.cC("\ufeff"+r)
p.D(0,E.e0z(A.i("{0}/Steuerliste-{1}.csv",[q,u.d]),o))
g=t.length,n=0
case 3:if(!(n<t.length)){x=5
break}m=t[n].a
l=s.h(0,m)
if(l==null){x=4
break}x=6
return A.B(A.CL(m),$async$Fr)
case 6:k=e
if(k!=null){m=new E.kI(A.i("{0}/Belege/{1}",[q,l]),420,C.e.a7(Date.now(),1000),0,!0)
m.ax=new E.nW(k)
m.at=new E.nW(k)
m.ay=k.length
p.D(0,m)}case 4:t.length===g||(0,A.o)(t),++n
x=3
break
case 5:j=new Uint8Array(A.e6(E.d_O().BD(p)))
if(u.c!=null&&h===u.r)u.O(new B.ceE(u,j))
case 1:return A.R(v,w)}})
return A.S($async$Fr,w)},
b4V(){var x,w=this,v=w.f
if(v==null)return
A.eV()
A.aL(2)
x=A.i("CashColumn-Steuer-{0}.zip",[w.d])
A.da6(v,A.i("Steuerbelege sichern",C.d),x,"application/zip").df(new B.ceF(w),y.c).jb(new B.ceG(w))},
aGQ(){A.ba()
A.aL(0)
A.Gg(new A.xu(this.e))
var x=this.c
x.toString
A.ft(x,A.i("Liste kopiert. F\xfcg sie in dein Steuerprogramm, Excel oder eine KI ein.",C.d))},
K(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=a0.L(y.s).f,f=a0.L(y.D).f,e=y.e,d=A.bx(f.ga3w(),e)
d.D(0,A.M(new A.a0(Date.now(),0,!1)))
x=A.x(d,A.G(d).c)
C.b.cj(x,new B.ceJ())
d=i.d
d.toString
w=f.a3v(d)
v=new A.n(w,new B.ceK(),A.z(w).i("n<1>")).gt(0)
u=C.b.ca(w,0,new B.ceL(),e)
t=w.length===0
s=new B.ceI(a0,g)
e=y.u
d=A.c([],e)
for(r=x.length,q=g.r,p=g.f,o=0;o<x.length;x.length===r||(0,A.o)(x),++o){n=x[o]
m=new A.br(20,20)
l=new A.cN(n===i.d?p:q.Z(0.4),1,C.ak,-1)
k=n===i.d
j=k?p:q
k=k?C.C:C.L
d.push(new A.ah(D.alZ,new A.dU(A.c5(h,A.K(""+n,h,h,h,h,h,new A.a5(!0,j,h,h,h,h,16,k,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h),h,h),C.A,h,h,new A.cv(h,h,new A.hz(l,l,l,l),new A.eI(m,m,m,m),h,h,C.aj),h,h,h,h,D.amH,h,h,h),new B.ceM(i,n),26,1.03,h),h))}d=A.jn(A.aG(d,C.l,h,C.k,C.m),C.t,h,h,h,!1,C.bE)
if(t)r=A.i("In {0} gibt es noch keine steuerrelevanten Buchungen. Beim Buchen tippst du auf den Notizzettel und dann auf \u201e\xa7 Steuer\u201c.",[i.d])
else{r=w.length
m=A.pV(r,A.i("Buchung",C.d),A.i("Buchungen",C.d))
k=u>0?"+":""
k=A.i("Summe {0}",[A.de(k+A.cu(u,h),h)])
k=A.C(k," ","\xa0")
r=A.i("{0} {1}, {2} mit Beleg \xb7 {3}",[r,m,v,A.C(k,"-\u20ac","-\u2060\u20ac")])}p=A.c([d,C.d2,A.K(r,h,h,h,h,h,A.L(h,h,p,h,h,h,h,h,h,h,h,16,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e)
d=!t
if(d)C.b.C(p,A.c([C.da,A.K(A.i("Die Liste ist nach Datum und Uhrzeit sortiert, mit Notiz. Die Fotos hei\xdfen wie Datum und Buchung, z.\xa0B. 2026-03-14_15-32_Handwerker_45,00.jpg.",C.d),h,h,h,h,h,A.L(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e))
p.push(C.bx)
p.push(A.K(A.i("Das Foto dient dir als Nachweis. Es ersetzt keine Pflicht, Originale aufzubewahren, falls du eine hast.",C.d),h,h,h,h,h,A.L(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h))
r=A.au(p,C.ae,h,C.k,C.E)
if(t)q=A.i("Als ZIP sichern",C.d)
else q=i.f==null?A.i("Wird vorbereitet \u2026",C.d):A.i("Als ZIP sichern (Liste + Fotos)",C.d)
q=s.$3(D.bi6,q,!d||i.f==null?h:i.gb4U())
p=A.i("Liste kopieren",C.d)
return A.au(A.c([new A.hp(r,28,D.amN,h),C.bx,new A.hp(A.au(A.c([q,C.mQ,s.$3(C.Hy,p,t?h:i.gaGP())],e),C.l,h,C.k,C.E),28,C.a_,h)],e),C.bZ,h,C.k,C.E)}}
var z=a.updateTypes(["~()","EO(N)"])
B.cSm.prototype={
$1(d){return new B.EO(this.a,null)},
$S:z+1}
B.ceD.prototype={
$0(){var x=this.a
x.e=this.b
x.f=null},
$S:1}
B.ceE.prototype={
$0(){return this.a.f=this.b},
$S:1}
B.ceF.prototype={
$1(d){var x
if(d!=null&&this.a.c!=null){x=this.a.c
x.toString
A.ft(x,A.i("Steuerbelege gesichert.",C.d))}},
$S:429}
B.ceG.prototype={
$1(d){var x=this.a.c
if(x!=null)A.ft(x,A.i("Speichern hat nicht geklappt.",C.d))},
$S:34}
B.ceJ.prototype={
$2(d,e){return C.e.bi(e,d)},
$S:24}
B.ceK.prototype={
$1(d){return d.z},
$S:17}
B.ceL.prototype={
$2(d,e){return d+e.b},
$S:113}
B.ceI.prototype={
$3(d,e,f){var x=null,w=A.e3(this.a),v=f==null,u=this.b,t=A.az(d,v?u.r:u.f,x,x,x,x)
return new A.dU(new A.a8(x,w,A.aG(A.c([C.ld,t,C.dH,A.b4(A.K(e,x,x,x,x,x,A.L(x,x,v?u.r:u.f,x,x,x,x,x,x,x,x,17,x,x,C.C,x,x,!0,x,x,x,x,x,x,x,x),x,x),1,x)],y.u),C.l,x,C.k,C.m),x),f,26,1.03,x)},
$S:1197}
B.ceM.prototype={
$0(){var x=this.b,w=this.a
if(x===w.d)return
A.ba()
A.aL(0)
w.O(new B.ceH(w,x))
w.Fr()},
$S:1}
B.ceH.prototype={
$0(){return this.a.d=this.b},
$S:1};(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.a0e.prototype,"gb4U","b4V",0)
x(w,"gaGP","aGQ",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.iT,[B.cSm,B.ceF,B.ceG,B.ceK,B.ceI])
w(B.EO,A.ak)
w(B.a0e,A.ao)
x(A.mT,[B.ceD,B.ceE,B.ceM,B.ceH])
x(A.ll,[B.ceJ,B.ceL])})()
A.um(b.typeUniverse,JSON.parse('{"EO":{"ak":[],"k":[]},"a0e":{"ao":["EO"]}}'))
var y={s:A.a4("oJ"),F:A.a4("F<kI>"),u:A.a4("F<k>"),c:A.a4("cz"),D:A.a4("wc"),w:A.a4("j"),e:A.a4("l"),v:A.a4("~")};(function constants(){D.alZ=new A.ae(0,0,8,0)
D.amH=new A.ae(16,8,16,8)
D.amN=new A.ae(18,20,18,16)
D.bi6=new A.a(983841,"MaterialIcons",!1)})()};
(a=>{a["pFpGzZ4P8QvaIhsNq0n6TFxFZWo="]=a.current})($__dart_deferred_initializers__);