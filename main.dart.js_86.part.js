((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
dok(d,e){var x=null
return A.fa(x,x,!0,x,x,new B.cVl(e),x,d,!0,!1,x,!0,!1,28,x,A.i("Steuerbelege exportieren",C.d),!0,y.v)},
cVl:function cVl(d){this.a=d},
F6:function F6(d,e){this.c=d
this.a=e},
a0M:function a0M(){var _=this
_.d=null
_.e=""
_.f=null
_.r=0
_.c=_.a=null},
chi:function chi(d,e){this.a=d
this.b=e},
chj:function chj(d,e){this.a=d
this.b=e},
chk:function chk(d){this.a=d},
chl:function chl(d){this.a=d},
cho:function cho(){},
chp:function chp(){},
chq:function chq(){},
chn:function chn(d,e){this.a=d
this.b=e},
chr:function chr(d,e){this.a=d
this.b=e},
chm:function chm(d,e){this.a=d
this.b=e}},D,E
A=c[0]
C=c[2]
B=a.updateHolder(c[4],B)
D=c[49]
E=c[22]
B.F6.prototype={
af(){return new B.a0M()}}
B.a0M.prototype={
dl(){var x,w,v,u=this
u.f2()
if(u.d==null){x=u.c.aW(y.D).f.ga49()
w=A.L(new A.a_(Date.now(),0,!1))
v=u.a.c
if(v==null)v=x.length===0||C.b.j(x,w)?w:C.b.gE(x)
u.d=v
u.FN()}},
FN(){var x=0,w=A.T(y.v),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$FN=A.P(function(d,e){if(d===1)return A.Q(e,w)
for(;;)switch(x){case 0:i=u.c.aW(y.D).f
h=++u.r
g=u.d
g.toString
t=i.a48(g)
s=i.atC(t)
r=i.bn1(t,s)
u.N(new B.chi(u,r))
if(t.length===0){x=1
break}q=A.i("Steuer-{0}",[u.d])
p=new E.AW(A.c([],y.F),A.D(y.w,y.e))
o=C.bg.cq("\ufeff"+r)
p.D(0,E.e3T(A.i("{0}/Steuerliste-{1}.csv",[q,u.d]),o))
g=t.length,n=0
case 3:if(!(n<t.length)){x=5
break}m=t[n].a
l=s.h(0,m)
if(l==null){x=4
break}x=6
return A.B(A.CZ(m),$async$FN)
case 6:k=e
if(k!=null){m=new E.kQ(A.i("{0}/Belege/{1}",[q,l]),420,C.e.a5(Date.now(),1000),0,!0)
m.ax=new E.o1(k)
m.at=new E.o1(k)
m.ay=k.length
p.D(0,m)}case 4:t.length===g||(0,A.p)(t),++n
x=3
break
case 5:j=new Uint8Array(A.e8(E.d2Z().BX(p)))
if(u.c!=null&&h===u.r)u.N(new B.chj(u,j))
case 1:return A.R(v,w)}})
return A.S($async$FN,w)},
b6J(){var x,w=this,v=w.f
if(v==null)return
A.eN()
A.aG(2)
x=A.i("CashColumn-Steuer-{0}.zip",[w.d])
A.ddi(v,A.i("Steuerbelege sichern",C.d),x,"application/zip").dg(new B.chk(w),y.c).ji(new B.chl(w))},
aId(){A.b4()
A.aG(0)
A.Gz(new A.xG(this.e))
var x=this.c
x.toString
A.fn(x,A.i("Liste kopiert. F\xfcg sie in dein Steuerprogramm, Excel oder eine KI ein.",C.d),100,null)},
K(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=a0.J(y.s).f,f=a0.J(y.D).f,e=y.e,d=A.bu(f.ga49(),e)
d.D(0,A.L(new A.a_(Date.now(),0,!1)))
x=A.x(d,A.G(d).c)
C.b.ce(x,new B.cho())
d=i.d
d.toString
w=f.a48(d)
v=new A.n(w,new B.chp(),A.A(w).i("n<1>")).gt(0)
u=C.b.cc(w,0,new B.chq(),e)
t=w.length===0
s=new B.chn(a0,g)
e=y.u
d=A.c([],e)
for(r=x.length,q=g.r,p=g.f,o=0;o<x.length;x.length===r||(0,A.p)(x),++o){n=x[o]
m=new A.bs(20,20)
l=new A.cQ(n===i.d?p:q.X(0.4),1,C.al,-1)
k=n===i.d
j=k?p:q
k=k?C.C:C.Q
d.push(new A.af(D.any,new A.dT(A.ca(h,A.J(""+n,h,h,h,h,h,new A.a6(!0,j,h,h,h,h,16,k,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h),h,h),C.A,h,h,new A.cx(h,h,new A.hF(l,l,l,l),new A.eL(m,m,m,m),h,h,C.aj),h,h,h,h,D.aoh,h,h,h),new B.chr(i,n),h,26,1.03,h),h))}d=A.jq(A.aH(d,C.l,h,C.k,C.m,h),C.t,h,h,h,!1,C.bG)
if(t)r=A.i("In {0} gibt es noch keine steuerrelevanten Buchungen. Beim Buchen tippst du auf den Notizzettel und dann auf \u201e\xa7 Steuer\u201c.",[i.d])
else{r=w.length
m=A.nM(r,A.i("Buchung",C.d),A.i("Buchungen",C.d))
k=u>0?"+":""
k=A.i("Summe {0}",[A.d8(k+A.cs(u,h),h)])
k=A.C(k," ","\xa0")
r=A.i("{0} {1}, {2} mit Beleg \xb7 {3}",[r,m,v,A.C(k,"-\u20ac","-\u2060\u20ac")])}p=A.c([d,C.d2,A.J(r,h,h,h,h,h,A.M(h,h,p,h,h,h,h,h,h,h,h,16,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e)
d=!t
if(d)C.b.C(p,A.c([C.dt,A.J(A.i("Die Liste ist nach Datum und Uhrzeit sortiert, mit Notiz. Die Fotos hei\xdfen wie Datum und Buchung, z.\xa0B. 2026-03-14_15-32_Handwerker_45,00.jpg.",C.d),h,h,h,h,h,A.M(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e))
p.push(C.bw)
p.push(A.J(A.i("Das Foto dient dir als Nachweis. Es ersetzt keine Pflicht, Originale aufzubewahren, falls du eine hast.",C.d),h,h,h,h,h,A.M(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h))
r=A.au(p,C.af,h,C.k,C.F)
if(t)q=A.i("Als ZIP sichern",C.d)
else q=i.f==null?A.i("Wird vorbereitet \u2026",C.d):A.i("Als ZIP sichern (Liste + Fotos)",C.d)
q=s.$3(D.bjJ,q,!d||i.f==null?h:i.gb6I())
p=A.i("Liste kopieren",C.d)
return A.au(A.c([new A.fT(r,28,D.aon,h),C.bw,new A.fT(A.au(A.c([q,C.mT,s.$3(C.HV,p,t?h:i.gaIc())],e),C.l,h,C.k,C.F),28,C.Y,h)],e),C.bZ,h,C.k,C.F)}}
var z=a.updateTypes(["~()","F6(N)"])
B.cVl.prototype={
$1(d){return new B.F6(this.a,null)},
$S:z+1}
B.chi.prototype={
$0(){var x=this.a
x.e=this.b
x.f=null},
$S:1}
B.chj.prototype={
$0(){return this.a.f=this.b},
$S:1}
B.chk.prototype={
$1(d){var x
if(d!=null&&this.a.c!=null){x=this.a.c
x.toString
A.fn(x,A.i("Steuerbelege gesichert.",C.d),100,null)}},
$S:441}
B.chl.prototype={
$1(d){var x=this.a.c
if(x!=null)A.fn(x,A.i("Speichern hat nicht geklappt.",C.d),100,null)},
$S:34}
B.cho.prototype={
$2(d,e){return C.e.bi(e,d)},
$S:19}
B.chp.prototype={
$1(d){return d.z},
$S:16}
B.chq.prototype={
$2(d,e){return d+e.b},
$S:106}
B.chn.prototype={
$3(d,e,f){var x=null,w=A.e4(this.a),v=f==null,u=this.b,t=A.aA(d,v?u.r:u.f,x,x,x,x)
return new A.dT(new A.a7(x,w,A.aH(A.c([C.lg,t,C.db,A.b2(A.J(e,x,x,x,x,x,A.M(x,x,v?u.r:u.f,x,x,x,x,x,x,x,x,17,x,x,C.C,x,x,!0,x,x,x,x,x,x,x,x),x,x),1,x)],y.u),C.l,x,C.k,C.m,x),x),f,x,26,1.03,x)},
$S:1216}
B.chr.prototype={
$0(){var x=this.b,w=this.a
if(x===w.d)return
A.b4()
A.aG(0)
w.N(new B.chm(w,x))
w.FN()},
$S:1}
B.chm.prototype={
$0(){return this.a.d=this.b},
$S:1};(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.a0M.prototype,"gb6I","b6J",0)
x(w,"gaIc","aId",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.iZ,[B.cVl,B.chk,B.chl,B.chp,B.chn])
w(B.F6,A.ai)
w(B.a0M,A.ao)
x(A.mY,[B.chi,B.chj,B.chr,B.chm])
x(A.ls,[B.cho,B.chq])})()
A.uw(b.typeUniverse,JSON.parse('{"F6":{"ai":[],"l":[]},"a0M":{"ao":["F6"]}}'))
var y={s:A.a4("oS"),F:A.a4("F<kQ>"),u:A.a4("F<l>"),c:A.a4("cE"),D:A.a4("wl"),w:A.a4("j"),e:A.a4("k"),v:A.a4("~")};(function constants(){D.any=new A.ae(0,0,8,0)
D.aoh=new A.ae(16,8,16,8)
D.aon=new A.ae(18,20,18,16)
D.bjJ=new A.a(983841,"MaterialIcons",!1)})()};
(a=>{a["WlH2fzU8PrVx8bAkfGEXJCuwgVc="]=a.current})($__dart_deferred_initializers__);