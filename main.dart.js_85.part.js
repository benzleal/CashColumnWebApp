((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
dnM(d,e){var x=null
return A.f9(x,x,!0,x,x,new B.cUP(e),x,d,!0,!1,x,!0,!1,28,x,A.i("Steuerbelege exportieren",C.d),!0,y.v)},
cUP:function cUP(d){this.a=d},
F1:function F1(d,e){this.c=d
this.a=e},
a0y:function a0y(){var _=this
_.d=null
_.e=""
_.f=null
_.r=0
_.c=_.a=null},
cgO:function cgO(d,e){this.a=d
this.b=e},
cgP:function cgP(d,e){this.a=d
this.b=e},
cgQ:function cgQ(d){this.a=d},
cgR:function cgR(d){this.a=d},
cgU:function cgU(){},
cgV:function cgV(){},
cgW:function cgW(){},
cgT:function cgT(d,e){this.a=d
this.b=e},
cgX:function cgX(d,e){this.a=d
this.b=e},
cgS:function cgS(d,e){this.a=d
this.b=e}},D,E
A=c[0]
C=c[2]
B=a.updateHolder(c[4],B)
D=c[49]
E=c[22]
B.F1.prototype={
ag(){return new B.a0y()}}
B.a0y.prototype={
dk(){var x,w,v,u=this
u.f1()
if(u.d==null){x=u.c.aY(y.D).f.ga42()
w=A.L(new A.a_(Date.now(),0,!1))
v=u.a.c
if(v==null)v=x.length===0||C.b.j(x,w)?w:C.b.gE(x)
u.d=v
u.FJ()}},
FJ(){var x=0,w=A.T(y.v),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$FJ=A.P(function(d,e){if(d===1)return A.Q(e,w)
for(;;)switch(x){case 0:i=u.c.aY(y.D).f
h=++u.r
g=u.d
g.toString
t=i.a41(g)
s=i.atq(t)
r=i.bmG(t,s)
u.N(new B.cgO(u,r))
if(t.length===0){x=1
break}q=A.i("Steuer-{0}",[u.d])
p=new E.AS(A.c([],y.F),A.D(y.w,y.e))
o=C.bg.cr("\ufeff"+r)
p.D(0,E.e3k(A.i("{0}/Steuerliste-{1}.csv",[q,u.d]),o))
g=t.length,n=0
case 3:if(!(n<t.length)){x=5
break}m=t[n].a
l=s.h(0,m)
if(l==null){x=4
break}x=6
return A.B(A.CU(m),$async$FJ)
case 6:k=e
if(k!=null){m=new E.kN(A.i("{0}/Belege/{1}",[q,l]),420,C.e.a5(Date.now(),1000),0,!0)
m.ax=new E.o0(k)
m.at=new E.o0(k)
m.ay=k.length
p.D(0,m)}case 4:t.length===g||(0,A.p)(t),++n
x=3
break
case 5:j=new Uint8Array(A.e8(E.d2q().BS(p)))
if(u.c!=null&&h===u.r)u.N(new B.cgP(u,j))
case 1:return A.R(v,w)}})
return A.S($async$FJ,w)},
b6q(){var x,w=this,v=w.f
if(v==null)return
A.eN()
A.aH(2)
x=A.i("CashColumn-Steuer-{0}.zip",[w.d])
A.dcJ(v,A.i("Steuerbelege sichern",C.d),x,"application/zip").dg(new B.cgQ(w),y.c).jh(new B.cgR(w))},
aHZ(){A.b4()
A.aH(0)
A.Gt(new A.xD(this.e))
var x=this.c
x.toString
A.fn(x,A.i("Liste kopiert. F\xfcg sie in dein Steuerprogramm, Excel oder eine KI ein.",C.d),100,null)},
L(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=a0.K(y.s).f,f=a0.K(y.D).f,e=y.e,d=A.bt(f.ga42(),e)
d.D(0,A.L(new A.a_(Date.now(),0,!1)))
x=A.x(d,A.G(d).c)
C.b.ce(x,new B.cgU())
d=i.d
d.toString
w=f.a41(d)
v=new A.n(w,new B.cgV(),A.A(w).i("n<1>")).gt(0)
u=C.b.cc(w,0,new B.cgW(),e)
t=w.length===0
s=new B.cgT(a0,g)
e=y.u
d=A.c([],e)
for(r=x.length,q=g.r,p=g.f,o=0;o<x.length;x.length===r||(0,A.p)(x),++o){n=x[o]
m=new A.bs(20,20)
l=new A.cQ(n===i.d?p:q.X(0.4),1,C.al,-1)
k=n===i.d
j=k?p:q
k=k?C.C:C.Q
d.push(new A.ag(D.ann,new A.dS(A.ca(h,A.K(""+n,h,h,h,h,h,new A.a6(!0,j,h,h,h,h,16,k,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h),h,h),C.A,h,h,new A.cx(h,h,new A.hE(l,l,l,l),new A.eL(m,m,m,m),h,h,C.aj),h,h,h,h,D.ao6,h,h,h),new B.cgX(i,n),h,26,1.03,h),h))}d=A.jr(A.aG(d,C.l,h,C.k,C.m,h),C.t,h,h,h,!1,C.bG)
if(t)r=A.i("In {0} gibt es noch keine steuerrelevanten Buchungen. Beim Buchen tippst du auf den Notizzettel und dann auf \u201e\xa7 Steuer\u201c.",[i.d])
else{r=w.length
m=A.nL(r,A.i("Buchung",C.d),A.i("Buchungen",C.d))
k=u>0?"+":""
k=A.i("Summe {0}",[A.d8(k+A.cs(u,h),h)])
k=A.C(k," ","\xa0")
r=A.i("{0} {1}, {2} mit Beleg \xb7 {3}",[r,m,v,A.C(k,"-\u20ac","-\u2060\u20ac")])}p=A.c([d,C.d2,A.K(r,h,h,h,h,h,A.M(h,h,p,h,h,h,h,h,h,h,h,16,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e)
d=!t
if(d)C.b.C(p,A.c([C.ds,A.K(A.i("Die Liste ist nach Datum und Uhrzeit sortiert, mit Notiz. Die Fotos hei\xdfen wie Datum und Buchung, z.\xa0B. 2026-03-14_15-32_Handwerker_45,00.jpg.",C.d),h,h,h,h,h,A.M(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e))
p.push(C.bw)
p.push(A.K(A.i("Das Foto dient dir als Nachweis. Es ersetzt keine Pflicht, Originale aufzubewahren, falls du eine hast.",C.d),h,h,h,h,h,A.M(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h))
r=A.au(p,C.af,h,C.k,C.E)
if(t)q=A.i("Als ZIP sichern",C.d)
else q=i.f==null?A.i("Wird vorbereitet \u2026",C.d):A.i("Als ZIP sichern (Liste + Fotos)",C.d)
q=s.$3(D.bjx,q,!d||i.f==null?h:i.gb6p())
p=A.i("Liste kopieren",C.d)
return A.au(A.c([new A.fT(r,28,D.aoc,h),C.bw,new A.fT(A.au(A.c([q,C.mT,s.$3(C.HR,p,t?h:i.gaHY())],e),C.l,h,C.k,C.E),28,C.Y,h)],e),C.bZ,h,C.k,C.E)}}
var z=a.updateTypes(["~()","F1(N)"])
B.cUP.prototype={
$1(d){return new B.F1(this.a,null)},
$S:z+1}
B.cgO.prototype={
$0(){var x=this.a
x.e=this.b
x.f=null},
$S:1}
B.cgP.prototype={
$0(){return this.a.f=this.b},
$S:1}
B.cgQ.prototype={
$1(d){var x
if(d!=null&&this.a.c!=null){x=this.a.c
x.toString
A.fn(x,A.i("Steuerbelege gesichert.",C.d),100,null)}},
$S:440}
B.cgR.prototype={
$1(d){var x=this.a.c
if(x!=null)A.fn(x,A.i("Speichern hat nicht geklappt.",C.d),100,null)},
$S:34}
B.cgU.prototype={
$2(d,e){return C.e.bi(e,d)},
$S:19}
B.cgV.prototype={
$1(d){return d.z},
$S:16}
B.cgW.prototype={
$2(d,e){return d+e.b},
$S:113}
B.cgT.prototype={
$3(d,e,f){var x=null,w=A.e4(this.a),v=f==null,u=this.b,t=A.aA(d,v?u.r:u.f,x,x,x,x)
return new A.dS(new A.a7(x,w,A.aG(A.c([C.lg,t,C.db,A.b3(A.K(e,x,x,x,x,x,A.M(x,x,v?u.r:u.f,x,x,x,x,x,x,x,x,17,x,x,C.C,x,x,!0,x,x,x,x,x,x,x,x),x,x),1,x)],y.u),C.l,x,C.k,C.m,x),x),f,x,26,1.03,x)},
$S:1214}
B.cgX.prototype={
$0(){var x=this.b,w=this.a
if(x===w.d)return
A.b4()
A.aH(0)
w.N(new B.cgS(w,x))
w.FJ()},
$S:1}
B.cgS.prototype={
$0(){return this.a.d=this.b},
$S:1};(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.a0y.prototype,"gb6p","b6q",0)
x(w,"gaHY","aHZ",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.iY,[B.cUP,B.cgQ,B.cgR,B.cgV,B.cgT])
w(B.F1,A.ai)
w(B.a0y,A.ao)
x(A.mW,[B.cgO,B.cgP,B.cgX,B.cgS])
x(A.lp,[B.cgU,B.cgW])})()
A.uu(b.typeUniverse,JSON.parse('{"F1":{"ai":[],"l":[]},"a0y":{"ao":["F1"]}}'))
var y={s:A.a4("oQ"),F:A.a4("F<kN>"),u:A.a4("F<l>"),c:A.a4("cE"),D:A.a4("wj"),w:A.a4("j"),e:A.a4("k"),v:A.a4("~")};(function constants(){D.ann=new A.ae(0,0,8,0)
D.ao6=new A.ae(16,8,16,8)
D.aoc=new A.ae(18,20,18,16)
D.bjx=new A.a(983841,"MaterialIcons",!1)})()};
(a=>{a["3FJFGQLKtGz2Z763rbkQLi+zPHY="]=a.current})($__dart_deferred_initializers__);