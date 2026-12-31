((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
dmO(d,e){var x=null
return A.f6(x,x,!0,x,x,new B.cTW(e),x,d,!0,!1,x,!0,!1,28,x,A.i("Steuerbelege exportieren",C.d),!0,y.v)},
cTW:function cTW(d){this.a=d},
EZ:function EZ(d,e){this.c=d
this.a=e},
a0s:function a0s(){var _=this
_.d=null
_.e=""
_.f=null
_.r=0
_.c=_.a=null},
cg2:function cg2(d,e){this.a=d
this.b=e},
cg3:function cg3(d,e){this.a=d
this.b=e},
cg4:function cg4(d){this.a=d},
cg5:function cg5(d){this.a=d},
cg8:function cg8(){},
cg9:function cg9(){},
cga:function cga(){},
cg7:function cg7(d,e){this.a=d
this.b=e},
cgb:function cgb(d,e){this.a=d
this.b=e},
cg6:function cg6(d,e){this.a=d
this.b=e}},D,E
A=c[0]
C=c[2]
B=a.updateHolder(c[4],B)
D=c[49]
E=c[22]
B.EZ.prototype={
ag(){return new B.a0s()}}
B.a0s.prototype={
dk(){var x,w,v,u=this
u.f0()
if(u.d==null){x=u.c.aW(y.D).f.ga3W()
w=A.M(new A.Z(Date.now(),0,!1))
v=u.a.c
if(v==null)v=x.length===0||C.b.j(x,w)?w:C.b.gE(x)
u.d=v
u.FE()}},
FE(){var x=0,w=A.T(y.v),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$FE=A.P(function(d,e){if(d===1)return A.Q(e,w)
for(;;)switch(x){case 0:i=u.c.aW(y.D).f
h=++u.r
g=u.d
g.toString
t=i.a3V(g)
s=i.atc(t)
r=i.bmj(t,s)
u.N(new B.cg2(u,r))
if(t.length===0){x=1
break}q=A.i("Steuer-{0}",[u.d])
p=new E.AO(A.c([],y.F),A.D(y.w,y.e))
o=C.bB.cD("\ufeff"+r)
p.D(0,E.e2n(A.i("{0}/Steuerliste-{1}.csv",[q,u.d]),o))
g=t.length,n=0
case 3:if(!(n<t.length)){x=5
break}m=t[n].a
l=s.h(0,m)
if(l==null){x=4
break}x=6
return A.B(A.CR(m),$async$FE)
case 6:k=e
if(k!=null){m=new E.kK(A.i("{0}/Belege/{1}",[q,l]),420,C.e.a6(Date.now(),1000),0,!0)
m.ax=new E.o_(k)
m.at=new E.o_(k)
m.ay=k.length
p.D(0,m)}case 4:t.length===g||(0,A.o)(t),++n
x=3
break
case 5:j=new Uint8Array(A.e6(E.d1s().BN(p)))
if(u.c!=null&&h===u.r)u.N(new B.cg3(u,j))
case 1:return A.R(v,w)}})
return A.S($async$FE,w)},
b65(){var x,w=this,v=w.f
if(v==null)return
A.eM()
A.aH(2)
x=A.i("CashColumn-Steuer-{0}.zip",[w.d])
A.dbP(v,A.i("Steuerbelege sichern",C.d),x,"application/zip").dg(new B.cg4(w),y.c).jf(new B.cg5(w))},
aHJ(){A.b4()
A.aH(0)
A.Gr(new A.xy(this.e))
var x=this.c
x.toString
A.fk(x,A.i("Liste kopiert. F\xfcg sie in dein Steuerprogramm, Excel oder eine KI ein.",C.d),100,null)},
L(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=a0.K(y.s).f,f=a0.K(y.D).f,e=y.e,d=A.br(f.ga3W(),e)
d.D(0,A.M(new A.Z(Date.now(),0,!1)))
x=A.x(d,A.G(d).c)
C.b.cd(x,new B.cg8())
d=i.d
d.toString
w=f.a3V(d)
v=new A.n(w,new B.cg9(),A.z(w).i("n<1>")).gt(0)
u=C.b.cc(w,0,new B.cga(),e)
t=w.length===0
s=new B.cg7(a0,g)
e=y.u
d=A.c([],e)
for(r=x.length,q=g.r,p=g.f,o=0;o<x.length;x.length===r||(0,A.o)(x),++o){n=x[o]
m=new A.bu(20,20)
l=new A.cP(n===i.d?p:q.Y(0.4),1,C.ak,-1)
k=n===i.d
j=k?p:q
k=k?C.C:C.L
d.push(new A.ag(D.am0,new A.dQ(A.c8(h,A.J(""+n,h,h,h,h,h,new A.a5(!0,j,h,h,h,h,16,k,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h),h,h),C.A,h,h,new A.cy(h,h,new A.hC(l,l,l,l),new A.eK(m,m,m,m),h,h,C.aj),h,h,h,h,D.amK,h,h,h),new B.cgb(i,n),h,26,1.03,h),h))}d=A.jq(A.aG(d,C.l,h,C.k,C.m,h),C.t,h,h,h,!1,C.bF)
if(t)r=A.i("In {0} gibt es noch keine steuerrelevanten Buchungen. Beim Buchen tippst du auf den Notizzettel und dann auf \u201e\xa7 Steuer\u201c.",[i.d])
else{r=w.length
m=A.nK(r,A.i("Buchung",C.d),A.i("Buchungen",C.d))
k=u>0?"+":""
k=A.i("Summe {0}",[A.db(k+A.cw(u,h),h)])
k=A.C(k," ","\xa0")
r=A.i("{0} {1}, {2} mit Beleg \xb7 {3}",[r,m,v,A.C(k,"-\u20ac","-\u2060\u20ac")])}p=A.c([d,C.d1,A.J(r,h,h,h,h,h,A.L(h,h,p,h,h,h,h,h,h,h,h,16,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e)
d=!t
if(d)C.b.C(p,A.c([C.dr,A.J(A.i("Die Liste ist nach Datum und Uhrzeit sortiert, mit Notiz. Die Fotos hei\xdfen wie Datum und Buchung, z.\xa0B. 2026-03-14_15-32_Handwerker_45,00.jpg.",C.d),h,h,h,h,h,A.L(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e))
p.push(C.bu)
p.push(A.J(A.i("Das Foto dient dir als Nachweis. Es ersetzt keine Pflicht, Originale aufzubewahren, falls du eine hast.",C.d),h,h,h,h,h,A.L(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h))
r=A.au(p,C.ae,h,C.k,C.E)
if(t)q=A.i("Als ZIP sichern",C.d)
else q=i.f==null?A.i("Wird vorbereitet \u2026",C.d):A.i("Als ZIP sichern (Liste + Fotos)",C.d)
q=s.$3(D.bia,q,!d||i.f==null?h:i.gb64())
p=A.i("Liste kopieren",C.d)
return A.au(A.c([new A.fQ(r,28,D.amQ,h),C.bu,new A.fQ(A.au(A.c([q,C.mQ,s.$3(C.HB,p,t?h:i.gaHI())],e),C.l,h,C.k,C.E),28,C.Y,h)],e),C.bY,h,C.k,C.E)}}
var z=a.updateTypes(["~()","EZ(N)"])
B.cTW.prototype={
$1(d){return new B.EZ(this.a,null)},
$S:z+1}
B.cg2.prototype={
$0(){var x=this.a
x.e=this.b
x.f=null},
$S:1}
B.cg3.prototype={
$0(){return this.a.f=this.b},
$S:1}
B.cg4.prototype={
$1(d){var x
if(d!=null&&this.a.c!=null){x=this.a.c
x.toString
A.fk(x,A.i("Steuerbelege gesichert.",C.d),100,null)}},
$S:470}
B.cg5.prototype={
$1(d){var x=this.a.c
if(x!=null)A.fk(x,A.i("Speichern hat nicht geklappt.",C.d),100,null)},
$S:35}
B.cg8.prototype={
$2(d,e){return C.e.bh(e,d)},
$S:23}
B.cg9.prototype={
$1(d){return d.z},
$S:17}
B.cga.prototype={
$2(d,e){return d+e.b},
$S:107}
B.cg7.prototype={
$3(d,e,f){var x=null,w=A.e2(this.a),v=f==null,u=this.b,t=A.az(d,v?u.r:u.f,x,x,x,x)
return new A.dQ(new A.a7(x,w,A.aG(A.c([C.lg,t,C.da,A.b2(A.J(e,x,x,x,x,x,A.L(x,x,v?u.r:u.f,x,x,x,x,x,x,x,x,17,x,x,C.C,x,x,!0,x,x,x,x,x,x,x,x),x,x),1,x)],y.u),C.l,x,C.k,C.m,x),x),f,x,26,1.03,x)},
$S:1208}
B.cgb.prototype={
$0(){var x=this.b,w=this.a
if(x===w.d)return
A.b4()
A.aH(0)
w.N(new B.cg6(w,x))
w.FE()},
$S:1}
B.cg6.prototype={
$0(){return this.a.d=this.b},
$S:1};(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.a0s.prototype,"gb64","b65",0)
x(w,"gaHI","aHJ",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.iV,[B.cTW,B.cg4,B.cg5,B.cg9,B.cg7])
w(B.EZ,A.ai)
w(B.a0s,A.an)
x(A.mV,[B.cg2,B.cg3,B.cgb,B.cg6])
x(A.lm,[B.cg8,B.cga])})()
A.uq(b.typeUniverse,JSON.parse('{"EZ":{"ai":[],"l":[]},"a0s":{"an":["EZ"]}}'))
var y={s:A.a4("oO"),F:A.a4("F<kK>"),u:A.a4("F<l>"),c:A.a4("cC"),D:A.a4("wg"),w:A.a4("j"),e:A.a4("k"),v:A.a4("~")};(function constants(){D.am0=new A.ae(0,0,8,0)
D.amK=new A.ae(16,8,16,8)
D.amQ=new A.ae(18,20,18,16)
D.bia=new A.a(983841,"MaterialIcons",!1)})()};
(a=>{a["KzjC0bQn9ztr/RKmYWnrNnxEtho="]=a.current})($__dart_deferred_initializers__);