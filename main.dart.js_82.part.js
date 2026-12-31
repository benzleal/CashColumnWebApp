((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
dmp(d,e){var x=null
return A.f6(x,x,!0,x,x,new B.cTA(e),x,d,!0,!1,x,!0,!1,28,x,A.i("Steuerbelege exportieren",C.d),!0,y.v)},
cTA:function cTA(d){this.a=d},
EV:function EV(d,e){this.c=d
this.a=e},
a0q:function a0q(){var _=this
_.d=null
_.e=""
_.f=null
_.r=0
_.c=_.a=null},
cfI:function cfI(d,e){this.a=d
this.b=e},
cfJ:function cfJ(d,e){this.a=d
this.b=e},
cfK:function cfK(d){this.a=d},
cfL:function cfL(d){this.a=d},
cfO:function cfO(){},
cfP:function cfP(){},
cfQ:function cfQ(){},
cfN:function cfN(d,e){this.a=d
this.b=e},
cfR:function cfR(d,e){this.a=d
this.b=e},
cfM:function cfM(d,e){this.a=d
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
if(u.d==null){x=u.c.aW(y.D).f.ga3W()
w=A.M(new A.Y(Date.now(),0,!1))
v=u.a.c
if(v==null)v=x.length===0||C.b.j(x,w)?w:C.b.gE(x)
u.d=v
u.FD()}},
FD(){var x=0,w=A.T(y.v),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$FD=A.P(function(d,e){if(d===1)return A.Q(e,w)
for(;;)switch(x){case 0:i=u.c.aW(y.D).f
h=++u.r
g=u.d
g.toString
t=i.a3V(g)
s=i.at6(t)
r=i.bmd(t,s)
u.N(new B.cfI(u,r))
if(t.length===0){x=1
break}q=A.i("Steuer-{0}",[u.d])
p=new E.AM(A.c([],y.F),A.D(y.w,y.e))
o=C.bB.cD("\ufeff"+r)
p.D(0,E.e2_(A.i("{0}/Steuerliste-{1}.csv",[q,u.d]),o))
g=t.length,n=0
case 3:if(!(n<t.length)){x=5
break}m=t[n].a
l=s.h(0,m)
if(l==null){x=4
break}x=6
return A.B(A.CQ(m),$async$FD)
case 6:k=e
if(k!=null){m=new E.kK(A.i("{0}/Belege/{1}",[q,l]),420,C.e.a6(Date.now(),1000),0,!0)
m.ax=new E.nZ(k)
m.at=new E.nZ(k)
m.ay=k.length
p.D(0,m)}case 4:t.length===g||(0,A.o)(t),++n
x=3
break
case 5:j=new Uint8Array(A.e6(E.d13().BN(p)))
if(u.c!=null&&h===u.r)u.N(new B.cfJ(u,j))
case 1:return A.R(v,w)}})
return A.S($async$FD,w)},
b60(){var x,w=this,v=w.f
if(v==null)return
A.eM()
A.aH(2)
x=A.i("CashColumn-Steuer-{0}.zip",[w.d])
A.dbq(v,A.i("Steuerbelege sichern",C.d),x,"application/zip").dg(new B.cfK(w),y.c).jf(new B.cfL(w))},
aHD(){A.b5()
A.aH(0)
A.Gn(new A.xx(this.e))
var x=this.c
x.toString
A.fk(x,A.i("Liste kopiert. F\xfcg sie in dein Steuerprogramm, Excel oder eine KI ein.",C.d),100,null)},
K(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=a0.L(y.s).f,f=a0.L(y.D).f,e=y.e,d=A.br(f.ga3W(),e)
d.D(0,A.M(new A.Y(Date.now(),0,!1)))
x=A.x(d,A.G(d).c)
C.b.cd(x,new B.cfO())
d=i.d
d.toString
w=f.a3V(d)
v=new A.n(w,new B.cfP(),A.z(w).i("n<1>")).gt(0)
u=C.b.cc(w,0,new B.cfQ(),e)
t=w.length===0
s=new B.cfN(a0,g)
e=y.u
d=A.c([],e)
for(r=x.length,q=g.r,p=g.f,o=0;o<x.length;x.length===r||(0,A.o)(x),++o){n=x[o]
m=new A.bu(20,20)
l=new A.cP(n===i.d?p:q.Z(0.4),1,C.ak,-1)
k=n===i.d
j=k?p:q
k=k?C.C:C.L
d.push(new A.af(D.alY,new A.dR(A.c7(h,A.J(""+n,h,h,h,h,h,new A.a5(!0,j,h,h,h,h,16,k,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h),h,h),C.A,h,h,new A.cw(h,h,new A.hC(l,l,l,l),new A.eK(m,m,m,m),h,h,C.aj),h,h,h,h,D.amH,h,h,h),new B.cfR(i,n),h,26,1.03,h),h))}d=A.jp(A.aG(d,C.l,h,C.k,C.m,h),C.t,h,h,h,!1,C.bF)
if(t)r=A.i("In {0} gibt es noch keine steuerrelevanten Buchungen. Beim Buchen tippst du auf den Notizzettel und dann auf \u201e\xa7 Steuer\u201c.",[i.d])
else{r=w.length
m=A.oF(r,A.i("Buchung",C.d),A.i("Buchungen",C.d))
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
q=s.$3(D.bi8,q,!d||i.f==null?h:i.gb6_())
p=A.i("Liste kopieren",C.d)
return A.au(A.c([new A.fO(r,28,D.amN,h),C.bu,new A.fO(A.au(A.c([q,C.mQ,s.$3(C.HA,p,t?h:i.gaHC())],e),C.l,h,C.k,C.D),28,C.Y,h)],e),C.bY,h,C.k,C.D)}}
var z=a.updateTypes(["~()","EV(N)"])
B.cTA.prototype={
$1(d){return new B.EV(this.a,null)},
$S:z+1}
B.cfI.prototype={
$0(){var x=this.a
x.e=this.b
x.f=null},
$S:1}
B.cfJ.prototype={
$0(){return this.a.f=this.b},
$S:1}
B.cfK.prototype={
$1(d){var x
if(d!=null&&this.a.c!=null){x=this.a.c
x.toString
A.fk(x,A.i("Steuerbelege gesichert.",C.d),100,null)}},
$S:468}
B.cfL.prototype={
$1(d){var x=this.a.c
if(x!=null)A.fk(x,A.i("Speichern hat nicht geklappt.",C.d),100,null)},
$S:35}
B.cfO.prototype={
$2(d,e){return C.e.bh(e,d)},
$S:23}
B.cfP.prototype={
$1(d){return d.z},
$S:17}
B.cfQ.prototype={
$2(d,e){return d+e.b},
$S:107}
B.cfN.prototype={
$3(d,e,f){var x=null,w=A.e3(this.a),v=f==null,u=this.b,t=A.az(d,v?u.r:u.f,x,x,x,x)
return new A.dR(new A.a7(x,w,A.aG(A.c([C.lg,t,C.da,A.b3(A.J(e,x,x,x,x,x,A.L(x,x,v?u.r:u.f,x,x,x,x,x,x,x,x,17,x,x,C.C,x,x,!0,x,x,x,x,x,x,x,x),x,x),1,x)],y.u),C.l,x,C.k,C.m,x),x),f,x,26,1.03,x)},
$S:1207}
B.cfR.prototype={
$0(){var x=this.b,w=this.a
if(x===w.d)return
A.b5()
A.aH(0)
w.N(new B.cfM(w,x))
w.FD()},
$S:1}
B.cfM.prototype={
$0(){return this.a.d=this.b},
$S:1};(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.a0q.prototype,"gb6_","b60",0)
x(w,"gaHC","aHD",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.iV,[B.cTA,B.cfK,B.cfL,B.cfP,B.cfN])
w(B.EV,A.ai)
w(B.a0q,A.an)
x(A.mU,[B.cfI,B.cfJ,B.cfR,B.cfM])
x(A.ll,[B.cfO,B.cfQ])})()
A.up(b.typeUniverse,JSON.parse('{"EV":{"ai":[],"l":[]},"a0q":{"an":["EV"]}}'))
var y={s:A.a4("oO"),F:A.a4("F<kK>"),u:A.a4("F<l>"),c:A.a4("cB"),D:A.a4("wf"),w:A.a4("j"),e:A.a4("k"),v:A.a4("~")};(function constants(){D.alY=new A.ae(0,0,8,0)
D.amH=new A.ae(16,8,16,8)
D.amN=new A.ae(18,20,18,16)
D.bi8=new A.a(983841,"MaterialIcons",!1)})()};
(a=>{a["+aC8wAApvd0TXvPwjJZK/e8Wp8k="]=a.current})($__dart_deferred_initializers__);