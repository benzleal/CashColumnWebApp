((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
dc0(d,e){var x=null
return A.fC(x,x,!0,x,x,new B.cKs(e),x,d,!0,!1,x,!0,!1,28,x,A.j("Steuerbelege exportieren",C.d),!0,y.v)},
cKs:function cKs(d){this.a=d},
E7:function E7(d,e){this.c=d
this.a=e},
a_a:function a_a(){var _=this
_.d=null
_.e=""
_.f=null
_.r=0
_.c=_.a=null},
c8q:function c8q(d,e){this.a=d
this.b=e},
c8r:function c8r(d,e){this.a=d
this.b=e},
c8s:function c8s(d){this.a=d},
c8t:function c8t(d){this.a=d},
c8w:function c8w(){},
c8x:function c8x(){},
c8y:function c8y(){},
c8v:function c8v(d,e){this.a=d
this.b=e},
c8z:function c8z(d,e){this.a=d
this.b=e},
c8u:function c8u(d,e){this.a=d
this.b=e}},D,E
A=c[0]
C=c[2]
B=a.updateHolder(c[4],B)
D=c[47]
E=c[21]
B.E7.prototype={
ag(){return new B.a_a()}}
B.a_a.prototype={
dh(){var x,w,v,u=this
u.f6()
if(u.d==null){x=u.c.ba(y.D).f.ga2n()
w=A.O(new A.ac(Date.now(),0,!1))
v=u.a.c
if(v==null)v=x.length===0||C.c.j(x,w)?w:C.c.gE(x)
u.d=v
u.EL()}},
EL(){var x=0,w=A.T(y.v),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$EL=A.P(function(d,e){if(d===1)return A.Q(e,w)
for(;;)switch(x){case 0:i=u.c.ba(y.D).f
h=++u.r
g=u.d
g.toString
t=i.a2m(g)
s=i.aqy(t)
r=i.bhv(t,s)
u.R(new B.c8q(u,r))
if(t.length===0){x=1
break}q=A.j("Steuer-{0}",[u.d])
p=new E.A8(A.c([],y.F),A.E(y.w,y.e))
o=C.bt.cB("\ufeff"+r)
p.D(0,E.dRi(A.j("{0}/Steuerliste-{1}.csv",[q,u.d]),o))
g=t.length,n=0
case 3:if(!(n<t.length)){x=5
break}m=t[n].a
l=s.h(0,m)
if(l==null){x=4
break}x=6
return A.C(A.Cf(m),$async$EL)
case 6:k=e
if(k!=null){m=new E.ky(A.j("{0}/Belege/{1}",[q,l]),420,C.e.a6(Date.now(),1000),0,!0)
m.ax=new E.nG(k)
m.at=new E.nG(k)
m.ay=k.length
p.D(0,m)}case 4:t.length===g||(0,A.p)(t),++n
x=3
break
case 5:j=new Uint8Array(A.dX(E.cSw().B9(p)))
if(u.c!=null&&h===u.r)u.R(new B.c8r(u,j))
case 1:return A.R(v,w)}})
return A.S($async$EL,w)},
b1H(){var x,w=this,v=w.f
if(v==null)return
A.fb()
A.aT(2)
x=A.j("CashColumn-Steuer-{0}.zip",[w.d])
A.d1t(v,A.j("Steuerbelege sichern",C.d),x,"application/zip").d7(new B.c8s(w),y.c).j5(new B.c8t(w))},
aEH(){A.bx()
A.aT(0)
A.Fz(new A.wV(this.e))
var x=this.c
x.toString
A.fk(x,A.j("Liste kopiert. F\xfcg sie in dein Steuerprogramm, Excel oder eine KI ein.",C.d))},
K(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=a0.L(y.s).f,f=a0.L(y.D).f,e=y.e,d=A.bt(f.ga2n(),e)
d.D(0,A.O(new A.ac(Date.now(),0,!1)))
x=A.v(d,A.F(d).c)
C.c.cE(x,new B.c8w())
d=i.d
d.toString
w=f.a2m(d)
v=new A.n(w,new B.c8x(),A.y(w).i("n<1>")).gt(0)
u=C.c.cw(w,0,new B.c8y(),e)
t=w.length===0
s=new B.c8v(a0,g)
e=y.u
d=A.c([],e)
for(r=x.length,q=g.r,p=g.f,o=0;o<x.length;x.length===r||(0,A.p)(x),++o){n=x[o]
m=new A.bm(20,20)
l=new A.cw(n===i.d?p:q.Z(0.4),1,C.ai,-1)
k=n===i.d
j=k?p:q
k=k?C.D:C.K
d.push(new A.al(D.akV,new A.dL(A.ch(h,A.K(""+n,h,h,h,h,h,new A.a0(!0,j,h,h,h,h,16,k,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h),h,h),C.z,h,h,new A.cs(h,h,new A.h8(l,l,l,l),new A.eB(m,m,m,m),h,h,C.ao),h,h,h,h,D.alB,h,h,h),new B.c8z(i,n),26,1.03,h),h))}d=A.jv(A.aH(d,C.l,h,C.k,C.n),C.u,h,h,h,!1,C.bx)
if(t)r=A.j("In {0} gibt es noch keine steuerrelevanten Buchungen. Beim Buchen tippst du auf den Notizzettel und dann auf \u201e\xa7 Steuer\u201c.",[i.d])
else{r=w.length
m=A.r0(r,A.j("Buchung",C.d),A.j("Buchungen",C.d))
k=u>0?"+":""
k=A.j("Summe {0}",[A.ec(k+A.d5(u,h),h)])
k=A.D(k," ","\xa0")
r=A.j("{0} {1}, {2} mit Beleg \xb7 {3}",[r,m,v,A.D(k,"-\u20ac","-\u2060\u20ac")])}p=A.c([d,C.dj,A.K(r,h,h,h,h,h,A.L(h,h,p,h,h,h,h,h,h,h,h,16,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e)
d=!t
if(d)C.c.C(p,A.c([C.d3,A.K(A.j("Die Liste ist nach Datum und Uhrzeit sortiert, mit Notiz. Die Fotos hei\xdfen wie Datum und Buchung, z.\xa0B. 2026-03-14_15-32_Handwerker_45,00.jpg.",C.d),h,h,h,h,h,A.L(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e))
p.push(C.bf)
p.push(A.K(A.j("Das Foto dient dir als Nachweis. Es ersetzt keine Pflicht, Originale aufzubewahren, falls du eine hast.",C.d),h,h,h,h,h,A.L(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h))
r=A.ay(p,C.ag,h,C.k,C.E)
if(t)q=A.j("Als ZIP sichern",C.d)
else q=i.f==null?A.j("Wird vorbereitet \u2026",C.d):A.j("Als ZIP sichern (Liste + Fotos)",C.d)
q=s.$3(D.bh_,q,!d||i.f==null?h:i.gb1G())
p=A.j("Liste kopieren",C.d)
return A.ay(A.c([new A.he(r,28,D.alI,h),C.bf,new A.he(A.ay(A.c([q,C.mB,s.$3(C.GU,p,t?h:i.gaEG())],e),C.l,h,C.k,C.E),28,C.a0,h)],e),C.c6,h,C.k,C.E)}}
var z=a.updateTypes(["~()","E7(N)"])
B.cKs.prototype={
$1(d){return new B.E7(this.a,null)},
$S:z+1}
B.c8q.prototype={
$0(){var x=this.a
x.e=this.b
x.f=null},
$S:1}
B.c8r.prototype={
$0(){return this.a.f=this.b},
$S:1}
B.c8s.prototype={
$1(d){var x
if(d!=null&&this.a.c!=null){x=this.a.c
x.toString
A.fk(x,A.j("Steuerbelege gesichert.",C.d))}},
$S:414}
B.c8t.prototype={
$1(d){var x=this.a.c
if(x!=null)A.fk(x,A.j("Speichern hat nicht geklappt.",C.d))},
$S:32}
B.c8w.prototype={
$2(d,e){return C.e.bK(e,d)},
$S:23}
B.c8x.prototype={
$1(d){return d.z},
$S:20}
B.c8y.prototype={
$2(d,e){return d+e.b},
$S:109}
B.c8v.prototype={
$3(d,e,f){var x=null,w=A.eq(this.a),v=f==null,u=this.b,t=A.aD(d,v?u.r:u.f,x,x,x,x)
return new A.dL(new A.ab(x,w,A.aH(A.c([C.f6,t,C.cY,A.b6(A.K(e,x,x,x,x,x,A.L(x,x,v?u.r:u.f,x,x,x,x,x,x,x,x,17,x,x,C.D,x,x,!0,x,x,x,x,x,x,x,x),x,x),1,x)],y.u),C.l,x,C.k,C.n),x),f,26,1.03,x)},
$S:1131}
B.c8z.prototype={
$0(){var x=this.b,w=this.a
if(x===w.d)return
A.bx()
A.aT(0)
w.R(new B.c8u(w,x))
w.EL()},
$S:1}
B.c8u.prototype={
$0(){return this.a.d=this.b},
$S:1};(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.a_a.prototype,"gb1G","b1H",0)
x(w,"gaEG","aEH",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.j_,[B.cKs,B.c8s,B.c8t,B.c8x,B.c8v])
w(B.E7,A.aj)
w(B.a_a,A.ao)
x(A.nC,[B.c8q,B.c8r,B.c8z,B.c8u])
x(A.lM,[B.c8w,B.c8y])})()
A.wm(b.typeUniverse,JSON.parse('{"E7":{"aj":[],"k":[]},"a_a":{"ao":["E7"]}}'))
var y={s:A.a4("pT"),F:A.a4("G<ky>"),u:A.a4("G<k>"),c:A.a4("cq"),D:A.a4("CM"),w:A.a4("i"),e:A.a4("l"),v:A.a4("~")};(function constants(){D.akV=new A.ah(0,0,8,0)
D.alB=new A.ah(16,8,16,8)
D.alI=new A.ah(18,20,18,16)
D.bh_=new A.a(983841,"MaterialIcons",!1)})()};
(a=>{a["GZPHbI9bu+aCLBZNSJFRKG6H66M="]=a.current})($__dart_deferred_initializers__);