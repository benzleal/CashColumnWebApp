((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
dmA(d,e){var x=null
return A.f6(x,x,!0,x,x,new B.cTL(e),x,d,!0,!1,x,!0,!1,28,x,A.i("Steuerbelege exportieren",C.d),!0,y.v)},
cTL:function cTL(d){this.a=d},
EV:function EV(d,e){this.c=d
this.a=e},
a0q:function a0q(){var _=this
_.d=null
_.e=""
_.f=null
_.r=0
_.c=_.a=null},
cfS:function cfS(d,e){this.a=d
this.b=e},
cfT:function cfT(d,e){this.a=d
this.b=e},
cfU:function cfU(d){this.a=d},
cfV:function cfV(d){this.a=d},
cfY:function cfY(){},
cfZ:function cfZ(){},
cg_:function cg_(){},
cfX:function cfX(d,e){this.a=d
this.b=e},
cg0:function cg0(d,e){this.a=d
this.b=e},
cfW:function cfW(d,e){this.a=d
this.b=e}},D,E
A=c[0]
C=c[2]
B=a.updateHolder(c[4],B)
D=c[49]
E=c[22]
B.EV.prototype={
ag(){return new B.a0q()}}
B.a0q.prototype={
dk(){var x,w,v,u=this
u.f0()
if(u.d==null){x=u.c.aW(y.D).f.ga3U()
w=A.M(new A.Y(Date.now(),0,!1))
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
t=i.a3T(g)
s=i.at7(t)
r=i.bmf(t,s)
u.N(new B.cfS(u,r))
if(t.length===0){x=1
break}q=A.i("Steuer-{0}",[u.d])
p=new E.AM(A.c([],y.F),A.D(y.w,y.e))
o=C.bB.cD("\ufeff"+r)
p.D(0,E.e29(A.i("{0}/Steuerliste-{1}.csv",[q,u.d]),o))
g=t.length,n=0
case 3:if(!(n<t.length)){x=5
break}m=t[n].a
l=s.h(0,m)
if(l==null){x=4
break}x=6
return A.B(A.CQ(m),$async$FE)
case 6:k=e
if(k!=null){m=new E.kK(A.i("{0}/Belege/{1}",[q,l]),420,C.e.a6(Date.now(),1000),0,!0)
m.ax=new E.o_(k)
m.at=new E.o_(k)
m.ay=k.length
p.D(0,m)}case 4:t.length===g||(0,A.o)(t),++n
x=3
break
case 5:j=new Uint8Array(A.e7(E.d1f().BN(p)))
if(u.c!=null&&h===u.r)u.N(new B.cfT(u,j))
case 1:return A.R(v,w)}})
return A.S($async$FE,w)},
b62(){var x,w=this,v=w.f
if(v==null)return
A.eM()
A.aH(2)
x=A.i("CashColumn-Steuer-{0}.zip",[w.d])
A.dbB(v,A.i("Steuerbelege sichern",C.d),x,"application/zip").dg(new B.cfU(w),y.c).jf(new B.cfV(w))},
aHE(){A.b4()
A.aH(0)
A.Gn(new A.xx(this.e))
var x=this.c
x.toString
A.fk(x,A.i("Liste kopiert. F\xfcg sie in dein Steuerprogramm, Excel oder eine KI ein.",C.d),100,null)},
L(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=a0.K(y.s).f,f=a0.K(y.D).f,e=y.e,d=A.br(f.ga3U(),e)
d.D(0,A.M(new A.Y(Date.now(),0,!1)))
x=A.x(d,A.G(d).c)
C.b.cd(x,new B.cfY())
d=i.d
d.toString
w=f.a3T(d)
v=new A.n(w,new B.cfZ(),A.z(w).i("n<1>")).gt(0)
u=C.b.cc(w,0,new B.cg_(),e)
t=w.length===0
s=new B.cfX(a0,g)
e=y.u
d=A.c([],e)
for(r=x.length,q=g.r,p=g.f,o=0;o<x.length;x.length===r||(0,A.o)(x),++o){n=x[o]
m=new A.bu(20,20)
l=new A.cP(n===i.d?p:q.Y(0.4),1,C.ak,-1)
k=n===i.d
j=k?p:q
k=k?C.C:C.L
d.push(new A.ag(D.alZ,new A.dR(A.c7(h,A.J(""+n,h,h,h,h,h,new A.a5(!0,j,h,h,h,h,16,k,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h),h,h),C.A,h,h,new A.cw(h,h,new A.hC(l,l,l,l),new A.eK(m,m,m,m),h,h,C.aj),h,h,h,h,D.amI,h,h,h),new B.cg0(i,n),h,26,1.03,h),h))}d=A.jp(A.aG(d,C.l,h,C.k,C.m,h),C.t,h,h,h,!1,C.bF)
if(t)r=A.i("In {0} gibt es noch keine steuerrelevanten Buchungen. Beim Buchen tippst du auf den Notizzettel und dann auf \u201e\xa7 Steuer\u201c.",[i.d])
else{r=w.length
m=A.nK(r,A.i("Buchung",C.d),A.i("Buchungen",C.d))
k=u>0?"+":""
k=A.i("Summe {0}",[A.db(k+A.cu(u,h),h)])
k=A.C(k," ","\xa0")
r=A.i("{0} {1}, {2} mit Beleg \xb7 {3}",[r,m,v,A.C(k,"-\u20ac","-\u2060\u20ac")])}p=A.c([d,C.d1,A.J(r,h,h,h,h,h,A.L(h,h,p,h,h,h,h,h,h,h,h,16,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e)
d=!t
if(d)C.b.C(p,A.c([C.dr,A.J(A.i("Die Liste ist nach Datum und Uhrzeit sortiert, mit Notiz. Die Fotos hei\xdfen wie Datum und Buchung, z.\xa0B. 2026-03-14_15-32_Handwerker_45,00.jpg.",C.d),h,h,h,h,h,A.L(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e))
p.push(C.bu)
p.push(A.J(A.i("Das Foto dient dir als Nachweis. Es ersetzt keine Pflicht, Originale aufzubewahren, falls du eine hast.",C.d),h,h,h,h,h,A.L(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h))
r=A.au(p,C.ae,h,C.k,C.D)
if(t)q=A.i("Als ZIP sichern",C.d)
else q=i.f==null?A.i("Wird vorbereitet \u2026",C.d):A.i("Als ZIP sichern (Liste + Fotos)",C.d)
q=s.$3(D.bi9,q,!d||i.f==null?h:i.gb61())
p=A.i("Liste kopieren",C.d)
return A.au(A.c([new A.fP(r,28,D.amO,h),C.bu,new A.fP(A.au(A.c([q,C.mQ,s.$3(C.HB,p,t?h:i.gaHD())],e),C.l,h,C.k,C.D),28,C.Y,h)],e),C.bY,h,C.k,C.D)}}
var z=a.updateTypes(["~()","EV(N)"])
B.cTL.prototype={
$1(d){return new B.EV(this.a,null)},
$S:z+1}
B.cfS.prototype={
$0(){var x=this.a
x.e=this.b
x.f=null},
$S:1}
B.cfT.prototype={
$0(){return this.a.f=this.b},
$S:1}
B.cfU.prototype={
$1(d){var x
if(d!=null&&this.a.c!=null){x=this.a.c
x.toString
A.fk(x,A.i("Steuerbelege gesichert.",C.d),100,null)}},
$S:469}
B.cfV.prototype={
$1(d){var x=this.a.c
if(x!=null)A.fk(x,A.i("Speichern hat nicht geklappt.",C.d),100,null)},
$S:35}
B.cfY.prototype={
$2(d,e){return C.e.bh(e,d)},
$S:23}
B.cfZ.prototype={
$1(d){return d.z},
$S:17}
B.cg_.prototype={
$2(d,e){return d+e.b},
$S:107}
B.cfX.prototype={
$3(d,e,f){var x=null,w=A.e3(this.a),v=f==null,u=this.b,t=A.az(d,v?u.r:u.f,x,x,x,x)
return new A.dR(new A.a7(x,w,A.aG(A.c([C.lg,t,C.da,A.b3(A.J(e,x,x,x,x,x,A.L(x,x,v?u.r:u.f,x,x,x,x,x,x,x,x,17,x,x,C.C,x,x,!0,x,x,x,x,x,x,x,x),x,x),1,x)],y.u),C.l,x,C.k,C.m,x),x),f,x,26,1.03,x)},
$S:1208}
B.cg0.prototype={
$0(){var x=this.b,w=this.a
if(x===w.d)return
A.b4()
A.aH(0)
w.N(new B.cfW(w,x))
w.FE()},
$S:1}
B.cfW.prototype={
$0(){return this.a.d=this.b},
$S:1};(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.a0q.prototype,"gb61","b62",0)
x(w,"gaHD","aHE",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.iV,[B.cTL,B.cfU,B.cfV,B.cfZ,B.cfX])
w(B.EV,A.ai)
w(B.a0q,A.an)
x(A.mV,[B.cfS,B.cfT,B.cg0,B.cfW])
x(A.lm,[B.cfY,B.cg_])})()
A.up(b.typeUniverse,JSON.parse('{"EV":{"ai":[],"l":[]},"a0q":{"an":["EV"]}}'))
var y={s:A.a4("oO"),F:A.a4("F<kK>"),u:A.a4("F<l>"),c:A.a4("cC"),D:A.a4("wf"),w:A.a4("j"),e:A.a4("k"),v:A.a4("~")};(function constants(){D.alZ=new A.ae(0,0,8,0)
D.amI=new A.ae(16,8,16,8)
D.amO=new A.ae(18,20,18,16)
D.bi9=new A.a(983841,"MaterialIcons",!1)})()};
(a=>{a["hRAfSzKNODDDcylWQvx4omIMSyk="]=a.current})($__dart_deferred_initializers__);