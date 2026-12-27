((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
db7(d,e){var x=null
return A.fK(x,x,!0,x,x,new B.cJD(e),x,d,!0,!1,x,!0,!1,28,x,A.j("Steuerbelege exportieren",C.d),!0,y.v)},
cJD:function cJD(d){this.a=d},
E6:function E6(d,e){this.c=d
this.a=e},
a_4:function a_4(){var _=this
_.d=null
_.e=""
_.f=null
_.r=0
_.c=_.a=null},
c7N:function c7N(d,e){this.a=d
this.b=e},
c7O:function c7O(d,e){this.a=d
this.b=e},
c7P:function c7P(d){this.a=d},
c7Q:function c7Q(d){this.a=d},
c7T:function c7T(){},
c7U:function c7U(){},
c7V:function c7V(){},
c7S:function c7S(d,e){this.a=d
this.b=e},
c7W:function c7W(d,e){this.a=d
this.b=e},
c7R:function c7R(d,e){this.a=d
this.b=e}},D,E
A=c[0]
C=c[2]
B=a.updateHolder(c[4],B)
D=c[47]
E=c[21]
B.E6.prototype={
ag(){return new B.a_4()}}
B.a_4.prototype={
dh(){var x,w,v,u=this
u.f6()
if(u.d==null){x=u.c.bc(y.D).f.ga2a()
w=A.T(new A.ah(Date.now(),0,!1))
v=u.a.c
if(v==null)v=x.length===0||C.c.j(x,w)?w:C.c.gE(x)
u.d=v
u.EB()}},
EB(){var x=0,w=A.S(y.v),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$EB=A.O(function(d,e){if(d===1)return A.P(e,w)
for(;;)switch(x){case 0:i=u.c.bc(y.D).f
h=++u.r
g=u.d
g.toString
t=i.a29(g)
s=i.aqb(t)
r=i.bgW(t,s)
u.K(new B.c7N(u,r))
if(t.length===0){x=1
break}q=A.j("Steuer-{0}",[u.d])
p=new E.A4(A.c([],y.F),A.E(y.w,y.e))
o=C.bt.cB("\ufeff"+r)
p.D(0,E.dQn(A.j("{0}/Steuerliste-{1}.csv",[q,u.d]),o))
g=t.length,n=0
case 3:if(!(n<t.length)){x=5
break}m=t[n].a
l=s.h(0,m)
if(l==null){x=4
break}x=6
return A.D(A.Ce(m),$async$EB)
case 6:k=e
if(k!=null){m=new E.kw(A.j("{0}/Belege/{1}",[q,l]),420,C.e.a8(Date.now(),1000),0,!0)
m.ax=new E.nH(k)
m.at=new E.nH(k)
m.ay=k.length
p.D(0,m)}case 4:t.length===g||(0,A.q)(t),++n
x=3
break
case 5:j=new Uint8Array(A.dX(E.cRG().B_(p)))
if(u.c!=null&&h===u.r)u.K(new B.c7O(u,j))
case 1:return A.Q(v,w)}})
return A.R($async$EB,w)},
b1d(){var x,w=this,v=w.f
if(v==null)return
A.fb()
A.aT(2)
x=A.j("CashColumn-Steuer-{0}.zip",[w.d])
A.d0B(v,A.j("Steuerbelege sichern",C.d),x,"application/zip").dd(new B.c7P(w),y.c).k8(new B.c7Q(w))},
aEj(){A.bx()
A.aT(0)
A.Fw(new A.wO(this.e))
var x=this.c
x.toString
A.fi(x,A.j("Liste kopiert. F\xfcg sie in dein Steuerprogramm, Excel oder eine KI ein.",C.d))},
L(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=a0.M(y.s).f,f=a0.M(y.D).f,e=y.e,d=A.bv(f.ga2a(),e)
d.D(0,A.T(new A.ah(Date.now(),0,!1)))
x=A.w(d,A.F(d).c)
C.c.cD(x,new B.c7T())
d=i.d
d.toString
w=f.a29(d)
v=new A.n(w,new B.c7U(),A.y(w).i("n<1>")).gt(0)
u=C.c.cw(w,0,new B.c7V(),e)
t=w.length===0
s=new B.c7S(a0,g)
e=y.u
d=A.c([],e)
for(r=x.length,q=g.r,p=g.f,o=0;o<x.length;x.length===r||(0,A.q)(x),++o){n=x[o]
m=new A.bm(20,20)
l=new A.cw(n===i.d?p:q.Z(0.4),1,C.ai,-1)
k=n===i.d
j=k?p:q
k=k?C.D:C.K
d.push(new A.al(D.akX,new A.dK(A.cd(h,A.K(""+n,h,h,h,h,h,new A.a0(!0,j,h,h,h,h,16,k,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h),h,h),C.z,h,h,new A.cq(h,h,new A.h5(l,l,l,l),new A.ez(m,m,m,m),h,h,C.aj),h,h,h,h,D.alD,h,h,h),new B.c7W(i,n),26,1.03,h),h))}d=A.ju(A.aH(d,C.l,h,C.k,C.n),C.u,h,h,h,!1,C.by)
if(t)r=A.j("In {0} gibt es noch keine steuerrelevanten Buchungen. Beim Buchen tippst du auf den Notizzettel und dann auf \u201e\xa7 Steuer\u201c.",[i.d])
else{r=w.length
m=A.qZ(r,A.j("Buchung",C.d),A.j("Buchungen",C.d))
k=u>0?"+":""
k=A.j("Summe {0}",[A.ec(k+A.d5(u,h),h)])
k=A.C(k," ","\xa0")
r=A.j("{0} {1}, {2} mit Beleg \xb7 {3}",[r,m,v,A.C(k,"-\u20ac","-\u2060\u20ac")])}p=A.c([d,C.dj,A.K(r,h,h,h,h,h,A.L(h,h,p,h,h,h,h,h,h,h,h,16,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e)
d=!t
if(d)C.c.C(p,A.c([C.cY,A.K(A.j("Die Liste ist nach Datum und Uhrzeit sortiert, mit Notiz. Die Fotos hei\xdfen wie Datum und Buchung, z.\xa0B. 2026-03-14_15-32_Handwerker_45,00.jpg.",C.d),h,h,h,h,h,A.L(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e))
p.push(C.bm)
p.push(A.K(A.j("Das Foto dient dir als Nachweis. Es ersetzt keine Pflicht, Originale aufzubewahren, falls du eine hast.",C.d),h,h,h,h,h,A.L(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h))
r=A.ay(p,C.ag,h,C.k,C.F)
if(t)q=A.j("Als ZIP sichern",C.d)
else q=i.f==null?A.j("Wird vorbereitet \u2026",C.d):A.j("Als ZIP sichern (Liste + Fotos)",C.d)
q=s.$3(D.bh3,q,!d||i.f==null?h:i.gb1c())
p=A.j("Liste kopieren",C.d)
return A.ay(A.c([new A.hT(r,28,D.alK,h),C.bm,new A.hT(A.ay(A.c([q,C.mB,s.$3(C.GM,p,t?h:i.gaEi())],e),C.l,h,C.k,C.F),28,C.a1,h)],e),C.c5,h,C.k,C.F)}}
var z=a.updateTypes(["~()","E6(N)"])
B.cJD.prototype={
$1(d){return new B.E6(this.a,null)},
$S:z+1}
B.c7N.prototype={
$0(){var x=this.a
x.e=this.b
x.f=null},
$S:1}
B.c7O.prototype={
$0(){return this.a.f=this.b},
$S:1}
B.c7P.prototype={
$1(d){var x
if(d!=null&&this.a.c!=null){x=this.a.c
x.toString
A.fi(x,A.j("Steuerbelege gesichert.",C.d))}},
$S:411}
B.c7Q.prototype={
$1(d){var x=this.a.c
if(x!=null)A.fi(x,A.j("Speichern hat nicht geklappt.",C.d))},
$S:39}
B.c7T.prototype={
$2(d,e){return C.e.bK(e,d)},
$S:22}
B.c7U.prototype={
$1(d){return d.z},
$S:24}
B.c7V.prototype={
$2(d,e){return d+e.b},
$S:104}
B.c7S.prototype={
$3(d,e,f){var x=null,w=A.ev(this.a),v=f==null,u=this.b,t=A.aD(d,v?u.r:u.f,x,x,x,x)
return new A.dK(new A.ab(x,w,A.aH(A.c([C.f5,t,C.cQ,A.b5(A.K(e,x,x,x,x,x,A.L(x,x,v?u.r:u.f,x,x,x,x,x,x,x,x,17,x,x,C.D,x,x,!0,x,x,x,x,x,x,x,x),x,x),1,x)],y.u),C.l,x,C.k,C.n),x),f,26,1.03,x)},
$S:1125}
B.c7W.prototype={
$0(){var x=this.b,w=this.a
if(x===w.d)return
A.bx()
A.aT(0)
w.K(new B.c7R(w,x))
w.EB()},
$S:1}
B.c7R.prototype={
$0(){return this.a.d=this.b},
$S:1};(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.a_4.prototype,"gb1c","b1d",0)
x(w,"gaEi","aEj",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.iX,[B.cJD,B.c7P,B.c7Q,B.c7U,B.c7S])
w(B.E6,A.ai)
w(B.a_4,A.ao)
x(A.nD,[B.c7N,B.c7O,B.c7W,B.c7R])
x(A.lN,[B.c7T,B.c7V])})()
A.wg(b.typeUniverse,JSON.parse('{"E6":{"ai":[],"k":[]},"a_4":{"ao":["E6"]}}'))
var y={s:A.a4("pT"),F:A.a4("G<kw>"),u:A.a4("G<k>"),c:A.a4("cr"),D:A.a4("CL"),w:A.a4("i"),e:A.a4("l"),v:A.a4("~")};(function constants(){D.akX=new A.af(0,0,8,0)
D.alD=new A.af(16,8,16,8)
D.alK=new A.af(18,20,18,16)
D.bh3=new A.a(983841,"MaterialIcons",!1)})()};
(a=>{a["ghghnwncpQH6IVe1eGM4Vkb80XM="]=a.current})($__dart_deferred_initializers__);