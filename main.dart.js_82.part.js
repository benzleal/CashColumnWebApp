((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
dlH(d,e){var x=null
return A.fj(x,x,!0,x,x,new B.cSZ(e),x,d,!0,!1,x,!0,!1,28,x,A.i("Steuerbelege exportieren",C.d),!0,y.v)},
cSZ:function cSZ(d){this.a=d},
ER:function ER(d,e){this.c=d
this.a=e},
a0g:function a0g(){var _=this
_.d=null
_.e=""
_.f=null
_.r=0
_.c=_.a=null},
cf6:function cf6(d,e){this.a=d
this.b=e},
cf7:function cf7(d,e){this.a=d
this.b=e},
cf8:function cf8(d){this.a=d},
cf9:function cf9(d){this.a=d},
cfc:function cfc(){},
cfd:function cfd(){},
cfe:function cfe(){},
cfb:function cfb(d,e){this.a=d
this.b=e},
cff:function cff(d,e){this.a=d
this.b=e},
cfa:function cfa(d,e){this.a=d
this.b=e}},D,E
A=c[0]
C=c[2]
B=a.updateHolder(c[4],B)
D=c[49]
E=c[22]
B.ER.prototype={
ag(){return new B.a0g()}}
B.a0g.prototype={
dm(){var x,w,v,u=this
u.f3()
if(u.d==null){x=u.c.aW(y.D).f.ga3E()
w=A.M(new A.a_(Date.now(),0,!1))
v=u.a.c
if(v==null)v=x.length===0||C.b.j(x,w)?w:C.b.gE(x)
u.d=v
u.Fu()}},
Fu(){var x=0,w=A.T(y.v),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$Fu=A.P(function(d,e){if(d===1)return A.Q(e,w)
for(;;)switch(x){case 0:i=u.c.aW(y.D).f
h=++u.r
g=u.d
g.toString
t=i.a3D(g)
s=i.asM(t)
r=i.blE(t,s)
u.N(new B.cf6(u,r))
if(t.length===0){x=1
break}q=A.i("Steuer-{0}",[u.d])
p=new E.AI(A.c([],y.F),A.D(y.w,y.e))
o=C.bA.cD("\ufeff"+r)
p.D(0,E.e1h(A.i("{0}/Steuerliste-{1}.csv",[q,u.d]),o))
g=t.length,n=0
case 3:if(!(n<t.length)){x=5
break}m=t[n].a
l=s.h(0,m)
if(l==null){x=4
break}x=6
return A.B(A.CM(m),$async$Fu)
case 6:k=e
if(k!=null){m=new E.kK(A.i("{0}/Belege/{1}",[q,l]),420,C.e.a6(Date.now(),1000),0,!0)
m.ax=new E.nW(k)
m.at=new E.nW(k)
m.ay=k.length
p.D(0,m)}case 4:t.length===g||(0,A.o)(t),++n
x=3
break
case 5:j=new Uint8Array(A.e6(E.d0r().BI(p)))
if(u.c!=null&&h===u.r)u.N(new B.cf7(u,j))
case 1:return A.R(v,w)}})
return A.S($async$Fu,w)},
b5r(){var x,w=this,v=w.f
if(v==null)return
A.eM()
A.aI(2)
x=A.i("CashColumn-Steuer-{0}.zip",[w.d])
A.daL(v,A.i("Steuerbelege sichern",C.d),x,"application/zip").dg(new B.cf8(w),y.c).jc(new B.cf9(w))},
aHg(){A.b9()
A.aI(0)
A.Gi(new A.xu(this.e))
var x=this.c
x.toString
A.fk(x,A.i("Liste kopiert. F\xfcg sie in dein Steuerprogramm, Excel oder eine KI ein.",C.d),100,null)},
K(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=a0.L(y.s).f,f=a0.L(y.D).f,e=y.e,d=A.by(f.ga3E(),e)
d.D(0,A.M(new A.a_(Date.now(),0,!1)))
x=A.x(d,A.G(d).c)
C.b.cj(x,new B.cfc())
d=i.d
d.toString
w=f.a3D(d)
v=new A.n(w,new B.cfd(),A.z(w).i("n<1>")).gt(0)
u=C.b.cc(w,0,new B.cfe(),e)
t=w.length===0
s=new B.cfb(a0,g)
e=y.u
d=A.c([],e)
for(r=x.length,q=g.r,p=g.f,o=0;o<x.length;x.length===r||(0,A.o)(x),++o){n=x[o]
m=new A.br(20,20)
l=new A.cO(n===i.d?p:q.Z(0.4),1,C.ak,-1)
k=n===i.d
j=k?p:q
k=k?C.C:C.L
d.push(new A.ag(D.alZ,new A.dR(A.c5(h,A.J(""+n,h,h,h,h,h,new A.a5(!0,j,h,h,h,h,16,k,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h),h,h),C.A,h,h,new A.cw(h,h,new A.hA(l,l,l,l),new A.eK(m,m,m,m),h,h,C.aj),h,h,h,h,D.amI,h,h,h),new B.cff(i,n),h,26,1.03,h),h))}d=A.jo(A.aG(d,C.l,h,C.k,C.m),C.t,h,h,h,!1,C.bF)
if(t)r=A.i("In {0} gibt es noch keine steuerrelevanten Buchungen. Beim Buchen tippst du auf den Notizzettel und dann auf \u201e\xa7 Steuer\u201c.",[i.d])
else{r=w.length
m=A.oE(r,A.i("Buchung",C.d),A.i("Buchungen",C.d))
k=u>0?"+":""
k=A.i("Summe {0}",[A.da(k+A.cu(u,h),h)])
k=A.C(k," ","\xa0")
r=A.i("{0} {1}, {2} mit Beleg \xb7 {3}",[r,m,v,A.C(k,"-\u20ac","-\u2060\u20ac")])}p=A.c([d,C.d2,A.J(r,h,h,h,h,h,A.L(h,h,p,h,h,h,h,h,h,h,h,16,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e)
d=!t
if(d)C.b.C(p,A.c([C.da,A.J(A.i("Die Liste ist nach Datum und Uhrzeit sortiert, mit Notiz. Die Fotos hei\xdfen wie Datum und Buchung, z.\xa0B. 2026-03-14_15-32_Handwerker_45,00.jpg.",C.d),h,h,h,h,h,A.L(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e))
p.push(C.bx)
p.push(A.J(A.i("Das Foto dient dir als Nachweis. Es ersetzt keine Pflicht, Originale aufzubewahren, falls du eine hast.",C.d),h,h,h,h,h,A.L(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h))
r=A.au(p,C.ae,h,C.k,C.E)
if(t)q=A.i("Als ZIP sichern",C.d)
else q=i.f==null?A.i("Wird vorbereitet \u2026",C.d):A.i("Als ZIP sichern (Liste + Fotos)",C.d)
q=s.$3(D.bi6,q,!d||i.f==null?h:i.gb5q())
p=A.i("Liste kopieren",C.d)
return A.au(A.c([new A.hp(r,28,D.amO,h),C.bx,new A.hp(A.au(A.c([q,C.mQ,s.$3(C.Hz,p,t?h:i.gaHf())],e),C.l,h,C.k,C.E),28,C.a_,h)],e),C.bZ,h,C.k,C.E)}}
var z=a.updateTypes(["~()","ER(N)"])
B.cSZ.prototype={
$1(d){return new B.ER(this.a,null)},
$S:z+1}
B.cf6.prototype={
$0(){var x=this.a
x.e=this.b
x.f=null},
$S:1}
B.cf7.prototype={
$0(){return this.a.f=this.b},
$S:1}
B.cf8.prototype={
$1(d){var x
if(d!=null&&this.a.c!=null){x=this.a.c
x.toString
A.fk(x,A.i("Steuerbelege gesichert.",C.d),100,null)}},
$S:432}
B.cf9.prototype={
$1(d){var x=this.a.c
if(x!=null)A.fk(x,A.i("Speichern hat nicht geklappt.",C.d),100,null)},
$S:36}
B.cfc.prototype={
$2(d,e){return C.e.bi(e,d)},
$S:22}
B.cfd.prototype={
$1(d){return d.z},
$S:17}
B.cfe.prototype={
$2(d,e){return d+e.b},
$S:111}
B.cfb.prototype={
$3(d,e,f){var x=null,w=A.e3(this.a),v=f==null,u=this.b,t=A.aA(d,v?u.r:u.f,x,x,x,x)
return new A.dR(new A.a7(x,w,A.aG(A.c([C.lf,t,C.dI,A.b4(A.J(e,x,x,x,x,x,A.L(x,x,v?u.r:u.f,x,x,x,x,x,x,x,x,17,x,x,C.C,x,x,!0,x,x,x,x,x,x,x,x),x,x),1,x)],y.u),C.l,x,C.k,C.m),x),f,x,26,1.03,x)},
$S:1202}
B.cff.prototype={
$0(){var x=this.b,w=this.a
if(x===w.d)return
A.b9()
A.aI(0)
w.N(new B.cfa(w,x))
w.Fu()},
$S:1}
B.cfa.prototype={
$0(){return this.a.d=this.b},
$S:1};(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.a0g.prototype,"gb5q","b5r",0)
x(w,"gaHf","aHg",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.iU,[B.cSZ,B.cf8,B.cf9,B.cfd,B.cfb])
w(B.ER,A.ak)
w(B.a0g,A.ao)
x(A.mT,[B.cf6,B.cf7,B.cff,B.cfa])
x(A.lk,[B.cfc,B.cfe])})()
A.up(b.typeUniverse,JSON.parse('{"ER":{"ak":[],"k":[]},"a0g":{"ao":["ER"]}}'))
var y={s:A.a4("oM"),F:A.a4("F<kK>"),u:A.a4("F<k>"),c:A.a4("cB"),D:A.a4("wc"),w:A.a4("j"),e:A.a4("l"),v:A.a4("~")};(function constants(){D.alZ=new A.ae(0,0,8,0)
D.amI=new A.ae(16,8,16,8)
D.amO=new A.ae(18,20,18,16)
D.bi6=new A.a(983841,"MaterialIcons",!1)})()};
(a=>{a["PkzBZaKSYseqPUv9M74qIyVCxfQ="]=a.current})($__dart_deferred_initializers__);