((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
d9g(d,e){var x=null
return A.fH(x,x,!0,x,x,new B.cHZ(e),x,d,!0,!1,x,!0,!1,28,x,A.j("Steuerbelege exportieren",C.d),!0,y.v)},
cHZ:function cHZ(d){this.a=d},
E1:function E1(d,e){this.c=d
this.a=e},
ZT:function ZT(){var _=this
_.d=null
_.e=""
_.f=null
_.r=0
_.c=_.a=null},
c7j:function c7j(d,e){this.a=d
this.b=e},
c7k:function c7k(d,e){this.a=d
this.b=e},
c7l:function c7l(d){this.a=d},
c7m:function c7m(d){this.a=d},
c7p:function c7p(){},
c7q:function c7q(){},
c7r:function c7r(){},
c7o:function c7o(d,e){this.a=d
this.b=e},
c7s:function c7s(d,e){this.a=d
this.b=e},
c7n:function c7n(d,e){this.a=d
this.b=e}},D,E
A=c[0]
C=c[2]
B=a.updateHolder(c[4],B)
D=c[47]
E=c[21]
B.E1.prototype={
ag(){return new B.ZT()}}
B.ZT.prototype={
dh(){var x,w,v,u=this
u.f5()
if(u.d==null){x=u.c.bb(y.D).f.ga29()
w=A.T(new A.ah(Date.now(),0,!1))
v=u.a.c
if(v==null)v=x.length===0||C.b.j(x,w)?w:C.b.gE(x)
u.d=v
u.EA()}},
EA(){var x=0,w=A.S(y.v),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$EA=A.O(function(d,e){if(d===1)return A.P(e,w)
for(;;)switch(x){case 0:i=u.c.bb(y.D).f
h=++u.r
g=u.d
g.toString
t=i.a28(g)
s=i.aq9(t)
r=i.bgS(t,s)
u.K(new B.c7j(u,r))
if(t.length===0){x=1
break}q=A.j("Steuer-{0}",[u.d])
p=new E.zZ(A.c([],y.F),A.E(y.w,y.e))
o=C.bs.cA("\ufeff"+r)
p.D(0,E.dMb(A.j("{0}/Steuerliste-{1}.csv",[q,u.d]),o))
g=t.length,n=0
case 3:if(!(n<t.length)){x=5
break}m=t[n].a
l=s.h(0,m)
if(l==null){x=4
break}x=6
return A.C(A.C8(m),$async$EA)
case 6:k=e
if(k!=null){m=new E.ks(A.j("{0}/Belege/{1}",[q,l]),420,C.e.a8(Date.now(),1000),0,!0)
m.ax=new E.nE(k)
m.at=new E.nE(k)
m.ay=k.length
p.D(0,m)}case 4:t.length===g||(0,A.q)(t),++n
x=3
break
case 5:j=new Uint8Array(A.dW(E.cQ0().AZ(p)))
if(u.c!=null&&h===u.r)u.K(new B.c7k(u,j))
case 1:return A.Q(v,w)}})
return A.R($async$EA,w)},
b19(){var x,w=this,v=w.f
if(v==null)return
A.f9()
A.aT(2)
x=A.j("CashColumn-Steuer-{0}.zip",[w.d])
A.cZN(v,A.j("Steuerbelege sichern",C.d),x,"application/zip").dd(new B.c7l(w),y.c).k8(new B.c7m(w))},
aEh(){A.bw()
A.aT(0)
A.Fr(new A.wK(this.e))
var x=this.c
x.toString
A.fg(x,A.j("Liste kopiert. F\xfcg sie in dein Steuerprogramm, Excel oder eine KI ein.",C.d))},
L(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=a0.M(y.s).f,f=a0.M(y.D).f,e=y.e,d=A.bx(f.ga29(),e)
d.D(0,A.T(new A.ah(Date.now(),0,!1)))
x=A.w(d,A.F(d).c)
C.b.cB(x,new B.c7p())
d=i.d
d.toString
w=f.a28(d)
v=new A.n(w,new B.c7q(),A.y(w).i("n<1>")).gt(0)
u=C.b.cv(w,0,new B.c7r(),e)
t=w.length===0
s=new B.c7o(a0,g)
e=y.u
d=A.c([],e)
for(r=x.length,q=g.r,p=g.f,o=0;o<x.length;x.length===r||(0,A.q)(x),++o){n=x[o]
m=new A.bl(20,20)
l=new A.cv(n===i.d?p:q.Z(0.4),1,C.ai,-1)
k=n===i.d
j=k?p:q
k=k?C.D:C.K
d.push(new A.al(D.akV,new A.dI(A.cc(h,A.K(""+n,h,h,h,h,h,new A.a0(!0,j,h,h,h,h,16,k,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h),h,h),C.z,h,h,new A.cp(h,h,new A.h3(l,l,l,l),new A.ey(m,m,m,m),h,h,C.aj),h,h,h,h,D.alB,h,h,h),new B.c7s(i,n),26,1.03,h),h))}d=A.jr(A.aG(d,C.l,h,C.k,C.n),C.u,h,h,h,!1,C.by)
if(t)r=A.j("In {0} gibt es noch keine steuerrelevanten Buchungen. Beim Buchen tippst du auf den Notizzettel und dann auf \u201e\xa7 Steuer\u201c.",[i.d])
else{r=w.length
m=A.qW(r,A.j("Buchung",C.d),A.j("Buchungen",C.d))
k=u>0?"+":""
k=A.j("Summe {0}",[A.eb(k+A.d1(u,h),h)])
k=A.D(k," ","\xa0")
r=A.j("{0} {1}, {2} mit Beleg \xb7 {3}",[r,m,v,A.D(k,"-\u20ac","-\u2060\u20ac")])}p=A.c([d,C.dj,A.K(r,h,h,h,h,h,A.L(h,h,p,h,h,h,h,h,h,h,h,16,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e)
d=!t
if(d)C.b.B(p,A.c([C.cY,A.K(A.j("Die Liste ist nach Datum und Uhrzeit sortiert, mit Notiz. Die Fotos hei\xdfen wie Datum und Buchung, z.\xa0B. 2026-03-14_15-32_Handwerker_45,00.jpg.",C.d),h,h,h,h,h,A.L(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e))
p.push(C.bl)
p.push(A.K(A.j("Das Foto dient dir als Nachweis. Es ersetzt keine Pflicht, Originale aufzubewahren, falls du eine hast.",C.d),h,h,h,h,h,A.L(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h))
r=A.ay(p,C.ag,h,C.k,C.F)
if(t)q=A.j("Als ZIP sichern",C.d)
else q=i.f==null?A.j("Wird vorbereitet \u2026",C.d):A.j("Als ZIP sichern (Liste + Fotos)",C.d)
q=s.$3(D.bh0,q,!d||i.f==null?h:i.gb18())
p=A.j("Liste kopieren",C.d)
return A.ay(A.c([new A.hP(r,28,D.alI,h),C.bl,new A.hP(A.ay(A.c([q,C.mB,s.$3(C.GM,p,t?h:i.gaEg())],e),C.l,h,C.k,C.F),28,C.a1,h)],e),C.c5,h,C.k,C.F)}}
var z=a.updateTypes(["~()","E1(N)"])
B.cHZ.prototype={
$1(d){return new B.E1(this.a,null)},
$S:z+1}
B.c7j.prototype={
$0(){var x=this.a
x.e=this.b
x.f=null},
$S:1}
B.c7k.prototype={
$0(){return this.a.f=this.b},
$S:1}
B.c7l.prototype={
$1(d){var x
if(d!=null&&this.a.c!=null){x=this.a.c
x.toString
A.fg(x,A.j("Steuerbelege gesichert.",C.d))}},
$S:411}
B.c7m.prototype={
$1(d){var x=this.a.c
if(x!=null)A.fg(x,A.j("Speichern hat nicht geklappt.",C.d))},
$S:40}
B.c7p.prototype={
$2(d,e){return C.e.bI(e,d)},
$S:22}
B.c7q.prototype={
$1(d){return d.z},
$S:24}
B.c7r.prototype={
$2(d,e){return d+e.b},
$S:108}
B.c7o.prototype={
$3(d,e,f){var x=null,w=A.eu(this.a),v=f==null,u=this.b,t=A.aD(d,v?u.r:u.f,x,x,x,x)
return new A.dI(new A.ab(x,w,A.aG(A.c([C.f5,t,C.cQ,A.b5(A.K(e,x,x,x,x,x,A.L(x,x,v?u.r:u.f,x,x,x,x,x,x,x,x,17,x,x,C.D,x,x,!0,x,x,x,x,x,x,x,x),x,x),1,x)],y.u),C.l,x,C.k,C.n),x),f,26,1.03,x)},
$S:1123}
B.c7s.prototype={
$0(){var x=this.b,w=this.a
if(x===w.d)return
A.bw()
A.aT(0)
w.K(new B.c7n(w,x))
w.EA()},
$S:1}
B.c7n.prototype={
$0(){return this.a.d=this.b},
$S:1};(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.ZT.prototype,"gb18","b19",0)
x(w,"gaEg","aEh",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.iU,[B.cHZ,B.c7l,B.c7m,B.c7q,B.c7o])
w(B.E1,A.ai)
w(B.ZT,A.ao)
x(A.nA,[B.c7j,B.c7k,B.c7s,B.c7n])
x(A.lJ,[B.c7p,B.c7r])})()
A.wd(b.typeUniverse,JSON.parse('{"E1":{"ai":[],"k":[]},"ZT":{"ao":["E1"]}}'))
var y={s:A.a4("pR"),F:A.a4("G<ks>"),u:A.a4("G<k>"),c:A.a4("cq"),D:A.a4("CF"),w:A.a4("i"),e:A.a4("l"),v:A.a4("~")};(function constants(){D.akV=new A.af(0,0,8,0)
D.alB=new A.af(16,8,16,8)
D.alI=new A.af(18,20,18,16)
D.bh0=new A.a(983841,"MaterialIcons",!1)})()};
(a=>{a["FUutOvZqAWplF4SLeDhDxJezjs0="]=a.current})($__dart_deferred_initializers__);