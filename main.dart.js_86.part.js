((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
dow(d,e){var x=null
return A.fc(x,x,!0,x,x,new B.cVw(e),x,d,!0,!1,x,!0,!1,28,x,A.i("Steuerbelege exportieren",C.d),!0,y.v)},
cVw:function cVw(d){this.a=d},
F6:function F6(d,e){this.c=d
this.a=e},
a0M:function a0M(){var _=this
_.d=null
_.e=""
_.f=null
_.r=0
_.c=_.a=null},
cht:function cht(d,e){this.a=d
this.b=e},
chu:function chu(d,e){this.a=d
this.b=e},
chv:function chv(d){this.a=d},
chw:function chw(d){this.a=d},
chz:function chz(){},
chA:function chA(){},
chB:function chB(){},
chy:function chy(d,e){this.a=d
this.b=e},
chC:function chC(d,e){this.a=d
this.b=e},
chx:function chx(d,e){this.a=d
this.b=e}},D,E
A=c[0]
C=c[2]
B=a.updateHolder(c[4],B)
D=c[49]
E=c[22]
B.F6.prototype={
ah(){return new B.a0M()}}
B.a0M.prototype={
dl(){var x,w,v,u=this
u.f3()
if(u.d==null){x=u.c.aX(y.D).f.ga4c()
w=A.L(new A.a_(Date.now(),0,!1))
v=u.a.c
if(v==null)v=x.length===0||C.b.j(x,w)?w:C.b.gE(x)
u.d=v
u.FO()}},
FO(){var x=0,w=A.T(y.v),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$FO=A.P(function(d,e){if(d===1)return A.Q(e,w)
for(;;)switch(x){case 0:i=u.c.aX(y.D).f
h=++u.r
g=u.d
g.toString
t=i.a4b(g)
s=i.atE(t)
r=i.bn2(t,s)
u.N(new B.cht(u,r))
if(t.length===0){x=1
break}q=A.i("Steuer-{0}",[u.d])
p=new E.AW(A.d([],y.F),A.D(y.w,y.e))
o=C.bg.cr("\ufeff"+r)
p.D(0,E.e43(A.i("{0}/Steuerliste-{1}.csv",[q,u.d]),o))
g=t.length,n=0
case 3:if(!(n<t.length)){x=5
break}m=t[n].a
l=s.h(0,m)
if(l==null){x=4
break}x=6
return A.B(A.CZ(m),$async$FO)
case 6:k=e
if(k!=null){m=new E.kR(A.i("{0}/Belege/{1}",[q,l]),420,C.e.a5(Date.now(),1000),0,!0)
m.ax=new E.o1(k)
m.at=new E.o1(k)
m.ay=k.length
p.D(0,m)}case 4:t.length===g||(0,A.p)(t),++n
x=3
break
case 5:j=new Uint8Array(A.e9(E.d39().BY(p)))
if(u.c!=null&&h===u.r)u.N(new B.chu(u,j))
case 1:return A.R(v,w)}})
return A.S($async$FO,w)},
b6K(){var x,w=this,v=w.f
if(v==null)return
A.eP()
A.aG(2)
x=A.i("CashColumn-Steuer-{0}.zip",[w.d])
A.ddu(v,A.i("Steuerbelege sichern",C.d),x,"application/zip").dg(new B.chv(w),y.c).ji(new B.chw(w))},
aIf(){A.b5()
A.aG(0)
A.Gz(new A.xG(this.e))
var x=this.c
x.toString
A.fp(x,A.i("Liste kopiert. F\xfcg sie in dein Steuerprogramm, Excel oder eine KI ein.",C.d),100,null)},
K(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=a0.J(y.s).f,f=a0.J(y.D).f,e=y.e,d=A.bw(f.ga4c(),e)
d.D(0,A.L(new A.a_(Date.now(),0,!1)))
x=A.x(d,A.G(d).c)
C.b.cf(x,new B.chz())
d=i.d
d.toString
w=f.a4b(d)
v=new A.o(w,new B.chA(),A.A(w).i("o<1>")).gt(0)
u=C.b.cd(w,0,new B.chB(),e)
t=w.length===0
s=new B.chy(a0,g)
e=y.u
d=A.d([],e)
for(r=x.length,q=g.r,p=g.f,o=0;o<x.length;x.length===r||(0,A.p)(x),++o){n=x[o]
m=new A.bt(20,20)
l=new A.cR(n===i.d?p:q.T(0.4),1,C.al,-1)
k=n===i.d
j=k?p:q
k=k?C.C:C.Q
d.push(new A.af(D.aoS,new A.dT(A.ca(h,A.J(""+n,h,h,h,h,h,new A.a6(!0,j,h,h,h,h,16,k,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h),h,h),C.A,h,h,new A.cx(h,h,new A.hH(l,l,l,l),new A.eN(m,m,m,m),h,h,C.aj),h,h,h,h,D.apB,h,h,h),new B.chC(i,n),h,26,1.03,h),h))}d=A.jq(A.aH(d,C.l,h,C.k,C.m,h),C.t,h,h,h,!1,C.bG)
if(t)r=A.i("In {0} gibt es noch keine steuerrelevanten Buchungen. Beim Buchen tippst du auf den Notizzettel und dann auf \u201e\xa7 Steuer\u201c.",[i.d])
else{r=w.length
m=A.nM(r,A.i("Buchung",C.d),A.i("Buchungen",C.d))
k=u>0?"+":""
k=A.i("Summe {0}",[A.d9(k+A.cs(u,h),h)])
k=A.C(k," ","\xa0")
r=A.i("{0} {1}, {2} mit Beleg \xb7 {3}",[r,m,v,A.C(k,"-\u20ac","-\u2060\u20ac")])}p=A.d([d,C.d3,A.J(r,h,h,h,h,h,A.M(h,h,p,h,h,h,h,h,h,h,h,16,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e)
d=!t
if(d)C.b.C(p,A.d([C.dt,A.J(A.i("Die Liste ist nach Datum und Uhrzeit sortiert, mit Notiz. Die Fotos hei\xdfen wie Datum und Buchung, z.\xa0B. 2026-03-14_15-32_Handwerker_45,00.jpg.",C.d),h,h,h,h,h,A.M(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e))
p.push(C.bw)
p.push(A.J(A.i("Das Foto dient dir als Nachweis. Es ersetzt keine Pflicht, Originale aufzubewahren, falls du eine hast.",C.d),h,h,h,h,h,A.M(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h))
r=A.av(p,C.af,h,C.k,C.F)
if(t)q=A.i("Als ZIP sichern",C.d)
else q=i.f==null?A.i("Wird vorbereitet \u2026",C.d):A.i("Als ZIP sichern (Liste + Fotos)",C.d)
q=s.$3(D.bl2,q,!d||i.f==null?h:i.gb6J())
p=A.i("Liste kopieren",C.d)
return A.av(A.d([new A.fU(r,28,D.apH,h),C.bw,new A.fU(A.av(A.d([q,C.mT,s.$3(C.I7,p,t?h:i.gaIe())],e),C.l,h,C.k,C.F),28,C.Y,h)],e),C.bZ,h,C.k,C.F)}}
var z=a.updateTypes(["~()","F6(N)"])
B.cVw.prototype={
$1(d){return new B.F6(this.a,null)},
$S:z+1}
B.cht.prototype={
$0(){var x=this.a
x.e=this.b
x.f=null},
$S:1}
B.chu.prototype={
$0(){return this.a.f=this.b},
$S:1}
B.chv.prototype={
$1(d){var x
if(d!=null&&this.a.c!=null){x=this.a.c
x.toString
A.fp(x,A.i("Steuerbelege gesichert.",C.d),100,null)}},
$S:473}
B.chw.prototype={
$1(d){var x=this.a.c
if(x!=null)A.fp(x,A.i("Speichern hat nicht geklappt.",C.d),100,null)},
$S:35}
B.chz.prototype={
$2(d,e){return C.e.bj(e,d)},
$S:19}
B.chA.prototype={
$1(d){return d.z},
$S:16}
B.chB.prototype={
$2(d,e){return d+e.b},
$S:120}
B.chy.prototype={
$3(d,e,f){var x=null,w=A.e4(this.a),v=f==null,u=this.b,t=A.aA(d,v?u.r:u.f,x,x,x,x)
return new A.dT(new A.a7(x,w,A.aH(A.d([C.li,t,C.db,A.b2(A.J(e,x,x,x,x,x,A.M(x,x,v?u.r:u.f,x,x,x,x,x,x,x,x,17,x,x,C.C,x,x,!0,x,x,x,x,x,x,x,x),x,x),1,x)],y.u),C.l,x,C.k,C.m,x),x),f,x,26,1.03,x)},
$S:1217}
B.chC.prototype={
$0(){var x=this.b,w=this.a
if(x===w.d)return
A.b5()
A.aG(0)
w.N(new B.chx(w,x))
w.FO()},
$S:1}
B.chx.prototype={
$0(){return this.a.d=this.b},
$S:1};(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.a0M.prototype,"gb6J","b6K",0)
x(w,"gaIe","aIf",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.iZ,[B.cVw,B.chv,B.chw,B.chA,B.chy])
w(B.F6,A.ai)
w(B.a0M,A.ap)
x(A.mY,[B.cht,B.chu,B.chC,B.chx])
x(A.lt,[B.chz,B.chB])})()
A.ux(b.typeUniverse,JSON.parse('{"F6":{"ai":[],"l":[]},"a0M":{"ap":["F6"]}}'))
var y={s:A.a4("oS"),F:A.a4("F<kR>"),u:A.a4("F<l>"),c:A.a4("cF"),D:A.a4("wm"),w:A.a4("j"),e:A.a4("k"),v:A.a4("~")};(function constants(){D.aoS=new A.ae(0,0,8,0)
D.apB=new A.ae(16,8,16,8)
D.apH=new A.ae(18,20,18,16)
D.bl2=new A.a(983841,"MaterialIcons",!1)})()};
(a=>{a["SF5h0Y37Vy/WUkKC3zjyko7WG9M="]=a.current})($__dart_deferred_initializers__);