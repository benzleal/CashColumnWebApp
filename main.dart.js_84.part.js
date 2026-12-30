((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
dj6(d,e){var x=null
return A.fH(x,x,!0,x,x,new B.cQx(e),x,d,!0,!1,x,!0,!1,28,x,A.j("Steuerbelege exportieren",C.d),!0,y.v)},
cQx:function cQx(d){this.a=d},
EA:function EA(d,e){this.c=d
this.a=e},
a_V:function a_V(){var _=this
_.d=null
_.e=""
_.f=null
_.r=0
_.c=_.a=null},
cd2:function cd2(d,e){this.a=d
this.b=e},
cd3:function cd3(d,e){this.a=d
this.b=e},
cd4:function cd4(d){this.a=d},
cd5:function cd5(d){this.a=d},
cd8:function cd8(){},
cd9:function cd9(){},
cda:function cda(){},
cd7:function cd7(d,e){this.a=d
this.b=e},
cdb:function cdb(d,e){this.a=d
this.b=e},
cd6:function cd6(d,e){this.a=d
this.b=e}},D,E
A=c[0]
C=c[2]
B=a.updateHolder(c[4],B)
D=c[49]
E=c[22]
B.EA.prototype={
ag(){return new B.a_V()}}
B.a_V.prototype={
dl(){var x,w,v,u=this
u.f1()
if(u.d==null){x=u.c.b5(y.D).f.ga3i()
w=A.M(new A.a3(Date.now(),0,!1))
v=u.a.c
if(v==null)v=x.length===0||C.c.j(x,w)?w:C.c.gE(x)
u.d=v
u.Fc()}},
Fc(){var x=0,w=A.T(y.v),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$Fc=A.P(function(d,e){if(d===1)return A.Q(e,w)
for(;;)switch(x){case 0:i=u.c.b5(y.D).f
h=++u.r
g=u.d
g.toString
t=i.a3h(g)
s=i.arW(t)
r=i.bkf(t,s)
u.P(new B.cd2(u,r))
if(t.length===0){x=1
break}q=A.j("Steuer-{0}",[u.d])
p=new E.Az(A.c([],y.F),A.D(y.w,y.e))
o=C.bz.cz("\ufeff"+r)
p.D(0,E.dZJ(A.j("{0}/Steuerliste-{1}.csv",[q,u.d]),o))
g=t.length,n=0
case 3:if(!(n<t.length)){x=5
break}m=t[n].a
l=s.h(0,m)
if(l==null){x=4
break}x=6
return A.C(A.CB(m),$async$Fc)
case 6:k=e
if(k!=null){m=new E.kF(A.j("{0}/Belege/{1}",[q,l]),420,C.e.a6(Date.now(),1000),0,!0)
m.ax=new E.nR(k)
m.at=new E.nR(k)
m.ay=k.length
p.D(0,m)}case 4:t.length===g||(0,A.p)(t),++n
x=3
break
case 5:j=new Uint8Array(A.e4(E.cYZ().Bw(p)))
if(u.c!=null&&h===u.r)u.P(new B.cd3(u,j))
case 1:return A.R(v,w)}})
return A.S($async$Fc,w)},
b4e(){var x,w=this,v=w.f
if(v==null)return
A.f7()
A.aP(2)
x=A.j("CashColumn-Steuer-{0}.zip",[w.d])
A.d8g(v,A.j("Steuerbelege sichern",C.d),x,"application/zip").dg(new B.cd4(w),y.c).j9(new B.cd5(w))},
aGj(){A.bo()
A.aP(0)
A.G2(new A.xe(this.e))
var x=this.c
x.toString
A.ft(x,A.j("Liste kopiert. F\xfcg sie in dein Steuerprogramm, Excel oder eine KI ein.",C.d))},
K(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=a0.L(y.s).f,f=a0.L(y.D).f,e=y.e,d=A.bx(f.ga3i(),e)
d.D(0,A.M(new A.a3(Date.now(),0,!1)))
x=A.x(d,A.G(d).c)
C.c.cq(x,new B.cd8())
d=i.d
d.toString
w=f.a3h(d)
v=new A.n(w,new B.cd9(),A.z(w).i("n<1>")).gt(0)
u=C.c.ce(w,0,new B.cda(),e)
t=w.length===0
s=new B.cd7(a0,g)
e=y.u
d=A.c([],e)
for(r=x.length,q=g.r,p=g.f,o=0;o<x.length;x.length===r||(0,A.p)(x),++o){n=x[o]
m=new A.br(20,20)
l=new A.cH(n===i.d?p:q.Z(0.4),1,C.ak,-1)
k=n===i.d
j=k?p:q
k=k?C.D:C.L
d.push(new A.ak(D.alQ,new A.dS(A.cg(h,A.K(""+n,h,h,h,h,h,new A.a4(!0,j,h,h,h,h,16,k,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h),h,h),C.A,h,h,new A.ct(h,h,new A.hz(l,l,l,l),new A.eF(m,m,m,m),h,h,C.aj),h,h,h,h,D.amy,h,h,h),new B.cdb(i,n),26,1.03,h),h))}d=A.k5(A.aG(d,C.l,h,C.k,C.m),C.t,h,h,h,!1,C.bD)
if(t)r=A.j("In {0} gibt es noch keine steuerrelevanten Buchungen. Beim Buchen tippst du auf den Notizzettel und dann auf \u201e\xa7 Steuer\u201c.",[i.d])
else{r=w.length
m=A.pQ(r,A.j("Buchung",C.d),A.j("Buchungen",C.d))
k=u>0?"+":""
k=A.j("Summe {0}",[A.dM(k+A.cX(u,h),h)])
k=A.B(k," ","\xa0")
r=A.j("{0} {1}, {2} mit Beleg \xb7 {3}",[r,m,v,A.B(k,"-\u20ac","-\u2060\u20ac")])}p=A.c([d,C.d1,A.K(r,h,h,h,h,h,A.L(h,h,p,h,h,h,h,h,h,h,h,16,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e)
d=!t
if(d)C.c.C(p,A.c([C.d8,A.K(A.j("Die Liste ist nach Datum und Uhrzeit sortiert, mit Notiz. Die Fotos hei\xdfen wie Datum und Buchung, z.\xa0B. 2026-03-14_15-32_Handwerker_45,00.jpg.",C.d),h,h,h,h,h,A.L(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e))
p.push(C.bw)
p.push(A.K(A.j("Das Foto dient dir als Nachweis. Es ersetzt keine Pflicht, Originale aufzubewahren, falls du eine hast.",C.d),h,h,h,h,h,A.L(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h))
r=A.av(p,C.ae,h,C.k,C.F)
if(t)q=A.j("Als ZIP sichern",C.d)
else q=i.f==null?A.j("Wird vorbereitet \u2026",C.d):A.j("Als ZIP sichern (Liste + Fotos)",C.d)
q=s.$3(D.bhX,q,!d||i.f==null?h:i.gb4d())
p=A.j("Liste kopieren",C.d)
return A.av(A.c([new A.ho(r,28,D.amE,h),C.bw,new A.ho(A.av(A.c([q,C.mN,s.$3(C.Hr,p,t?h:i.gaGi())],e),C.l,h,C.k,C.F),28,C.a0,h)],e),C.c1,h,C.k,C.F)}}
var z=a.updateTypes(["~()","EA(N)"])
B.cQx.prototype={
$1(d){return new B.EA(this.a,null)},
$S:z+1}
B.cd2.prototype={
$0(){var x=this.a
x.e=this.b
x.f=null},
$S:1}
B.cd3.prototype={
$0(){return this.a.f=this.b},
$S:1}
B.cd4.prototype={
$1(d){var x
if(d!=null&&this.a.c!=null){x=this.a.c
x.toString
A.ft(x,A.j("Steuerbelege gesichert.",C.d))}},
$S:452}
B.cd5.prototype={
$1(d){var x=this.a.c
if(x!=null)A.ft(x,A.j("Speichern hat nicht geklappt.",C.d))},
$S:33}
B.cd8.prototype={
$2(d,e){return C.e.bs(e,d)},
$S:24}
B.cd9.prototype={
$1(d){return d.z},
$S:17}
B.cda.prototype={
$2(d,e){return d+e.b},
$S:107}
B.cd7.prototype={
$3(d,e,f){var x=null,w=A.ep(this.a),v=f==null,u=this.b,t=A.aB(d,v?u.r:u.f,x,x,x,x)
return new A.dS(new A.aa(x,w,A.aG(A.c([C.l9,t,C.dG,A.b5(A.K(e,x,x,x,x,x,A.L(x,x,v?u.r:u.f,x,x,x,x,x,x,x,x,17,x,x,C.D,x,x,!0,x,x,x,x,x,x,x,x),x,x),1,x)],y.u),C.l,x,C.k,C.m),x),f,26,1.03,x)},
$S:1177}
B.cdb.prototype={
$0(){var x=this.b,w=this.a
if(x===w.d)return
A.bo()
A.aP(0)
w.P(new B.cd6(w,x))
w.Fc()},
$S:1}
B.cd6.prototype={
$0(){return this.a.d=this.b},
$S:1};(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.a_V.prototype,"gb4d","b4e",0)
x(w,"gaGi","aGj",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.iR,[B.cQx,B.cd4,B.cd5,B.cd9,B.cd7])
w(B.EA,A.aj)
w(B.a_V,A.ap)
x(A.mP,[B.cd2,B.cd3,B.cdb,B.cd6])
x(A.lj,[B.cd8,B.cda])})()
A.uc(b.typeUniverse,JSON.parse('{"EA":{"aj":[],"k":[]},"a_V":{"ap":["EA"]}}'))
var y={s:A.a5("oC"),F:A.a5("F<kF>"),u:A.a5("F<k>"),c:A.a5("cx"),D:A.a5("w1"),w:A.a5("i"),e:A.a5("l"),v:A.a5("~")};(function constants(){D.alQ=new A.ae(0,0,8,0)
D.amy=new A.ae(16,8,16,8)
D.amE=new A.ae(18,20,18,16)
D.bhX=new A.a(983841,"MaterialIcons",!1)})()};
(a=>{a["d2lzRlfmECTPhK/iLjZpAL37kxU="]=a.current})($__dart_deferred_initializers__);