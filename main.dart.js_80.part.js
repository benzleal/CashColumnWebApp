((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
dcp(d,e){var x=null
return A.fC(x,x,!0,x,x,new B.cKN(e),x,d,!0,!1,x,!0,!1,28,x,A.j("Steuerbelege exportieren",C.d),!0,y.v)},
cKN:function cKN(d){this.a=d},
E9:function E9(d,e){this.c=d
this.a=e},
a_g:function a_g(){var _=this
_.d=null
_.e=""
_.f=null
_.r=0
_.c=_.a=null},
c8O:function c8O(d,e){this.a=d
this.b=e},
c8P:function c8P(d,e){this.a=d
this.b=e},
c8Q:function c8Q(d){this.a=d},
c8R:function c8R(d){this.a=d},
c8U:function c8U(){},
c8V:function c8V(){},
c8W:function c8W(){},
c8T:function c8T(d,e){this.a=d
this.b=e},
c8X:function c8X(d,e){this.a=d
this.b=e},
c8S:function c8S(d,e){this.a=d
this.b=e}},D,E
A=c[0]
C=c[2]
B=a.updateHolder(c[4],B)
D=c[47]
E=c[21]
B.E9.prototype={
ag(){return new B.a_g()}}
B.a_g.prototype={
dh(){var x,w,v,u=this
u.f6()
if(u.d==null){x=u.c.b9(y.D).f.ga2q()
w=A.O(new A.ac(Date.now(),0,!1))
v=u.a.c
if(v==null)v=x.length===0||C.c.j(x,w)?w:C.c.gE(x)
u.d=v
u.EN()}},
EN(){var x=0,w=A.T(y.v),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$EN=A.P(function(d,e){if(d===1)return A.Q(e,w)
for(;;)switch(x){case 0:i=u.c.b9(y.D).f
h=++u.r
g=u.d
g.toString
t=i.a2p(g)
s=i.aqD(t)
r=i.bhG(t,s)
u.R(new B.c8O(u,r))
if(t.length===0){x=1
break}q=A.j("Steuer-{0}",[u.d])
p=new E.Ab(A.c([],y.F),A.D(y.w,y.e))
o=C.bt.cC("\ufeff"+r)
p.D(0,E.dRI(A.j("{0}/Steuerliste-{1}.csv",[q,u.d]),o))
g=t.length,n=0
case 3:if(!(n<t.length)){x=5
break}m=t[n].a
l=s.h(0,m)
if(l==null){x=4
break}x=6
return A.A(A.Ci(m),$async$EN)
case 6:k=e
if(k!=null){m=new E.kx(A.j("{0}/Belege/{1}",[q,l]),420,C.e.a6(Date.now(),1000),0,!0)
m.ax=new E.nG(k)
m.at=new E.nG(k)
m.ay=k.length
p.D(0,m)}case 4:t.length===g||(0,A.p)(t),++n
x=3
break
case 5:j=new Uint8Array(A.dY(E.cSU().B9(p)))
if(u.c!=null&&h===u.r)u.R(new B.c8P(u,j))
case 1:return A.R(v,w)}})
return A.S($async$EN,w)},
b1T(){var x,w=this,v=w.f
if(v==null)return
A.fc()
A.aT(2)
x=A.j("CashColumn-Steuer-{0}.zip",[w.d])
A.d1R(v,A.j("Steuerbelege sichern",C.d),x,"application/zip").d7(new B.c8Q(w),y.c).j6(new B.c8R(w))},
aEO(){A.bx()
A.aT(0)
A.FA(new A.wX(this.e))
var x=this.c
x.toString
A.fk(x,A.j("Liste kopiert. F\xfcg sie in dein Steuerprogramm, Excel oder eine KI ein.",C.d))},
K(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=a0.L(y.s).f,f=a0.L(y.D).f,e=y.e,d=A.bt(f.ga2q(),e)
d.D(0,A.O(new A.ac(Date.now(),0,!1)))
x=A.v(d,A.F(d).c)
C.c.cB(x,new B.c8U())
d=i.d
d.toString
w=f.a2p(d)
v=new A.n(w,new B.c8V(),A.y(w).i("n<1>")).gt(0)
u=C.c.cn(w,0,new B.c8W(),e)
t=w.length===0
s=new B.c8T(a0,g)
e=y.u
d=A.c([],e)
for(r=x.length,q=g.r,p=g.f,o=0;o<x.length;x.length===r||(0,A.p)(x),++o){n=x[o]
m=new A.bn(20,20)
l=new A.cx(n===i.d?p:q.Z(0.4),1,C.ai,-1)
k=n===i.d
j=k?p:q
k=k?C.E:C.K
d.push(new A.al(D.al1,new A.dL(A.ci(h,A.K(""+n,h,h,h,h,h,new A.a0(!0,j,h,h,h,h,16,k,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h),h,h),C.z,h,h,new A.ct(h,h,new A.h8(l,l,l,l),new A.eC(m,m,m,m),h,h,C.ao),h,h,h,h,D.alG,h,h,h),new B.c8X(i,n),26,1.03,h),h))}d=A.jw(A.aH(d,C.l,h,C.k,C.n),C.u,h,h,h,!1,C.bx)
if(t)r=A.j("In {0} gibt es noch keine steuerrelevanten Buchungen. Beim Buchen tippst du auf den Notizzettel und dann auf \u201e\xa7 Steuer\u201c.",[i.d])
else{r=w.length
m=A.r2(r,A.j("Buchung",C.d),A.j("Buchungen",C.d))
k=u>0?"+":""
k=A.j("Summe {0}",[A.e3(k+A.d3(u,h),h)])
k=A.E(k," ","\xa0")
r=A.j("{0} {1}, {2} mit Beleg \xb7 {3}",[r,m,v,A.E(k,"-\u20ac","-\u2060\u20ac")])}p=A.c([d,C.dj,A.K(r,h,h,h,h,h,A.L(h,h,p,h,h,h,h,h,h,h,h,16,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e)
d=!t
if(d)C.c.C(p,A.c([C.d3,A.K(A.j("Die Liste ist nach Datum und Uhrzeit sortiert, mit Notiz. Die Fotos hei\xdfen wie Datum und Buchung, z.\xa0B. 2026-03-14_15-32_Handwerker_45,00.jpg.",C.d),h,h,h,h,h,A.L(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e))
p.push(C.bf)
p.push(A.K(A.j("Das Foto dient dir als Nachweis. Es ersetzt keine Pflicht, Originale aufzubewahren, falls du eine hast.",C.d),h,h,h,h,h,A.L(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h))
r=A.ay(p,C.ag,h,C.k,C.F)
if(t)q=A.j("Als ZIP sichern",C.d)
else q=i.f==null?A.j("Wird vorbereitet \u2026",C.d):A.j("Als ZIP sichern (Liste + Fotos)",C.d)
q=s.$3(D.bh5,q,!d||i.f==null?h:i.gb1S())
p=A.j("Liste kopieren",C.d)
return A.ay(A.c([new A.he(r,28,D.alM,h),C.bf,new A.he(A.ay(A.c([q,C.mC,s.$3(C.GX,p,t?h:i.gaEN())],e),C.l,h,C.k,C.F),28,C.a0,h)],e),C.c_,h,C.k,C.F)}}
var z=a.updateTypes(["~()","E9(N)"])
B.cKN.prototype={
$1(d){return new B.E9(this.a,null)},
$S:z+1}
B.c8O.prototype={
$0(){var x=this.a
x.e=this.b
x.f=null},
$S:1}
B.c8P.prototype={
$0(){return this.a.f=this.b},
$S:1}
B.c8Q.prototype={
$1(d){var x
if(d!=null&&this.a.c!=null){x=this.a.c
x.toString
A.fk(x,A.j("Steuerbelege gesichert.",C.d))}},
$S:415}
B.c8R.prototype={
$1(d){var x=this.a.c
if(x!=null)A.fk(x,A.j("Speichern hat nicht geklappt.",C.d))},
$S:32}
B.c8U.prototype={
$2(d,e){return C.e.bI(e,d)},
$S:22}
B.c8V.prototype={
$1(d){return d.z},
$S:23}
B.c8W.prototype={
$2(d,e){return d+e.b},
$S:108}
B.c8T.prototype={
$3(d,e,f){var x=null,w=A.eq(this.a),v=f==null,u=this.b,t=A.aD(d,v?u.r:u.f,x,x,x,x)
return new A.dL(new A.ab(x,w,A.aH(A.c([C.f5,t,C.cY,A.b5(A.K(e,x,x,x,x,x,A.L(x,x,v?u.r:u.f,x,x,x,x,x,x,x,x,17,x,x,C.E,x,x,!0,x,x,x,x,x,x,x,x),x,x),1,x)],y.u),C.l,x,C.k,C.n),x),f,26,1.03,x)},
$S:1137}
B.c8X.prototype={
$0(){var x=this.b,w=this.a
if(x===w.d)return
A.bx()
A.aT(0)
w.R(new B.c8S(w,x))
w.EN()},
$S:1}
B.c8S.prototype={
$0(){return this.a.d=this.b},
$S:1};(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.a_g.prototype,"gb1S","b1T",0)
x(w,"gaEN","aEO",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.j_,[B.cKN,B.c8Q,B.c8R,B.c8V,B.c8T])
w(B.E9,A.aj)
w(B.a_g,A.ao)
x(A.nC,[B.c8O,B.c8P,B.c8X,B.c8S])
x(A.lM,[B.c8U,B.c8W])})()
A.wo(b.typeUniverse,JSON.parse('{"E9":{"aj":[],"k":[]},"a_g":{"ao":["E9"]}}'))
var y={s:A.a5("pU"),F:A.a5("G<kx>"),u:A.a5("G<k>"),c:A.a5("cq"),D:A.a5("ys"),w:A.a5("i"),e:A.a5("l"),v:A.a5("~")};(function constants(){D.al1=new A.ai(0,0,8,0)
D.alG=new A.ai(16,8,16,8)
D.alM=new A.ai(18,20,18,16)
D.bh5=new A.a(983841,"MaterialIcons",!1)})()};
(a=>{a["aurfQ56KNanJbltNrE8dME4qKcw="]=a.current})($__dart_deferred_initializers__);