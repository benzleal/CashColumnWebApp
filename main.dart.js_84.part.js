((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
dke(d,e){var x=null
return A.fk(x,x,!0,x,x,new B.cRF(e),x,d,!0,!1,x,!0,!1,28,x,A.j("Steuerbelege exportieren",C.d),!0,y.v)},
cRF:function cRF(d){this.a=d},
EL:function EL(d,e){this.c=d
this.a=e},
a08:function a08(){var _=this
_.d=null
_.e=""
_.f=null
_.r=0
_.c=_.a=null},
cdX:function cdX(d,e){this.a=d
this.b=e},
cdY:function cdY(d,e){this.a=d
this.b=e},
cdZ:function cdZ(d){this.a=d},
ce_:function ce_(d){this.a=d},
ce2:function ce2(){},
ce3:function ce3(){},
ce4:function ce4(){},
ce1:function ce1(d,e){this.a=d
this.b=e},
ce5:function ce5(d,e){this.a=d
this.b=e},
ce0:function ce0(d,e){this.a=d
this.b=e}},D,E
A=c[0]
C=c[2]
B=a.updateHolder(c[4],B)
D=c[49]
E=c[22]
B.EL.prototype={
ag(){return new B.a08()}}
B.a08.prototype={
dk(){var x,w,v,u=this
u.f5()
if(u.d==null){x=u.c.aY(y.D).f.ga3r()
w=A.M(new A.a_(Date.now(),0,!1))
v=u.a.c
if(v==null)v=x.length===0||C.b.j(x,w)?w:C.b.gE(x)
u.d=v
u.Fm()}},
Fm(){var x=0,w=A.T(y.v),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$Fm=A.P(function(d,e){if(d===1)return A.Q(e,w)
for(;;)switch(x){case 0:i=u.c.aY(y.D).f
h=++u.r
g=u.d
g.toString
t=i.a3q(g)
s=i.asf(t)
r=i.bkN(t,s)
u.P(new B.cdX(u,r))
if(t.length===0){x=1
break}q=A.j("Steuer-{0}",[u.d])
p=new E.AF(A.c([],y.F),A.D(y.w,y.e))
o=C.bA.cA("\ufeff"+r)
p.D(0,E.e_R(A.j("{0}/Steuerliste-{1}.csv",[q,u.d]),o))
g=t.length,n=0
case 3:if(!(n<t.length)){x=5
break}m=t[n].a
l=s.h(0,m)
if(l==null){x=4
break}x=6
return A.B(A.CJ(m),$async$Fm)
case 6:k=e
if(k!=null){m=new E.kF(A.j("{0}/Belege/{1}",[q,l]),420,C.e.a7(Date.now(),1000),0,!0)
m.ax=new E.nT(k)
m.at=new E.nT(k)
m.ay=k.length
p.D(0,m)}case 4:t.length===g||(0,A.p)(t),++n
x=3
break
case 5:j=new Uint8Array(A.e5(E.d_6().BC(p)))
if(u.c!=null&&h===u.r)u.P(new B.cdY(u,j))
case 1:return A.R(v,w)}})
return A.S($async$Fm,w)},
b4L(){var x,w=this,v=w.f
if(v==null)return
A.eT()
A.aM(2)
x=A.j("CashColumn-Steuer-{0}.zip",[w.d])
A.d9p(v,A.j("Steuerbelege sichern",C.d),x,"application/zip").df(new B.cdZ(w),y.c).ja(new B.ce_(w))},
aGG(){A.bh()
A.aM(0)
A.Ge(new A.xp(this.e))
var x=this.c
x.toString
A.fu(x,A.j("Liste kopiert. F\xfcg sie in dein Steuerprogramm, Excel oder eine KI ein.",C.d))},
K(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=a0.L(y.s).f,f=a0.L(y.D).f,e=y.e,d=A.bx(f.ga3r(),e)
d.D(0,A.M(new A.a_(Date.now(),0,!1)))
x=A.x(d,A.G(d).c)
C.b.cl(x,new B.ce2())
d=i.d
d.toString
w=f.a3q(d)
v=new A.n(w,new B.ce3(),A.z(w).i("n<1>")).gt(0)
u=C.b.cb(w,0,new B.ce4(),e)
t=w.length===0
s=new B.ce1(a0,g)
e=y.u
d=A.c([],e)
for(r=x.length,q=g.r,p=g.f,o=0;o<x.length;x.length===r||(0,A.p)(x),++o){n=x[o]
m=new A.br(20,20)
l=new A.cJ(n===i.d?p:q.Z(0.4),1,C.ak,-1)
k=n===i.d
j=k?p:q
k=k?C.D:C.L
d.push(new A.ah(D.alX,new A.dT(A.cf(h,A.K(""+n,h,h,h,h,h,new A.a4(!0,j,h,h,h,h,16,k,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h),h,h),C.A,h,h,new A.ct(h,h,new A.hz(l,l,l,l),new A.eF(m,m,m,m),h,h,C.aj),h,h,h,h,D.amF,h,h,h),new B.ce5(i,n),26,1.03,h),h))}d=A.jn(A.aG(d,C.l,h,C.k,C.m),C.t,h,h,h,!1,C.bE)
if(t)r=A.j("In {0} gibt es noch keine steuerrelevanten Buchungen. Beim Buchen tippst du auf den Notizzettel und dann auf \u201e\xa7 Steuer\u201c.",[i.d])
else{r=w.length
m=A.pT(r,A.j("Buchung",C.d),A.j("Buchungen",C.d))
k=u>0?"+":""
k=A.j("Summe {0}",[A.dq(k+A.cG(u,h),h)])
k=A.C(k," ","\xa0")
r=A.j("{0} {1}, {2} mit Beleg \xb7 {3}",[r,m,v,A.C(k,"-\u20ac","-\u2060\u20ac")])}p=A.c([d,C.d2,A.K(r,h,h,h,h,h,A.L(h,h,p,h,h,h,h,h,h,h,h,16,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e)
d=!t
if(d)C.b.C(p,A.c([C.d9,A.K(A.j("Die Liste ist nach Datum und Uhrzeit sortiert, mit Notiz. Die Fotos hei\xdfen wie Datum und Buchung, z.\xa0B. 2026-03-14_15-32_Handwerker_45,00.jpg.",C.d),h,h,h,h,h,A.L(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e))
p.push(C.bx)
p.push(A.K(A.j("Das Foto dient dir als Nachweis. Es ersetzt keine Pflicht, Originale aufzubewahren, falls du eine hast.",C.d),h,h,h,h,h,A.L(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h))
r=A.at(p,C.ae,h,C.k,C.E)
if(t)q=A.j("Als ZIP sichern",C.d)
else q=i.f==null?A.j("Wird vorbereitet \u2026",C.d):A.j("Als ZIP sichern (Liste + Fotos)",C.d)
q=s.$3(D.bi3,q,!d||i.f==null?h:i.gb4K())
p=A.j("Liste kopieren",C.d)
return A.at(A.c([new A.ho(r,28,D.amL,h),C.bx,new A.ho(A.at(A.c([q,C.mQ,s.$3(C.Hx,p,t?h:i.gaGF())],e),C.l,h,C.k,C.E),28,C.a_,h)],e),C.c2,h,C.k,C.E)}}
var z=a.updateTypes(["~()","EL(N)"])
B.cRF.prototype={
$1(d){return new B.EL(this.a,null)},
$S:z+1}
B.cdX.prototype={
$0(){var x=this.a
x.e=this.b
x.f=null},
$S:1}
B.cdY.prototype={
$0(){return this.a.f=this.b},
$S:1}
B.cdZ.prototype={
$1(d){var x
if(d!=null&&this.a.c!=null){x=this.a.c
x.toString
A.fu(x,A.j("Steuerbelege gesichert.",C.d))}},
$S:424}
B.ce_.prototype={
$1(d){var x=this.a.c
if(x!=null)A.fu(x,A.j("Speichern hat nicht geklappt.",C.d))},
$S:34}
B.ce2.prototype={
$2(d,e){return C.e.bn(e,d)},
$S:24}
B.ce3.prototype={
$1(d){return d.z},
$S:16}
B.ce4.prototype={
$2(d,e){return d+e.b},
$S:112}
B.ce1.prototype={
$3(d,e,f){var x=null,w=A.e2(this.a),v=f==null,u=this.b,t=A.aA(d,v?u.r:u.f,x,x,x,x)
return new A.dT(new A.aa(x,w,A.aG(A.c([C.ld,t,C.dG,A.b3(A.K(e,x,x,x,x,x,A.L(x,x,v?u.r:u.f,x,x,x,x,x,x,x,x,17,x,x,C.D,x,x,!0,x,x,x,x,x,x,x,x),x,x),1,x)],y.u),C.l,x,C.k,C.m),x),f,26,1.03,x)},
$S:1189}
B.ce5.prototype={
$0(){var x=this.b,w=this.a
if(x===w.d)return
A.bh()
A.aM(0)
w.P(new B.ce0(w,x))
w.Fm()},
$S:1}
B.ce0.prototype={
$0(){return this.a.d=this.b},
$S:1};(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.a08.prototype,"gb4K","b4L",0)
x(w,"gaGF","aGG",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.iR,[B.cRF,B.cdZ,B.ce_,B.ce3,B.ce1])
w(B.EL,A.ak)
w(B.a08,A.ao)
x(A.mQ,[B.cdX,B.cdY,B.ce5,B.ce0])
x(A.lj,[B.ce2,B.ce4])})()
A.uj(b.typeUniverse,JSON.parse('{"EL":{"ak":[],"k":[]},"a08":{"ao":["EL"]}}'))
var y={s:A.a5("oG"),F:A.a5("F<kF>"),u:A.a5("F<k>"),c:A.a5("cx"),D:A.a5("w8"),w:A.a5("i"),e:A.a5("l"),v:A.a5("~")};(function constants(){D.alX=new A.ae(0,0,8,0)
D.amF=new A.ae(16,8,16,8)
D.amL=new A.ae(18,20,18,16)
D.bi3=new A.a(983841,"MaterialIcons",!1)})()};
(a=>{a["sggQa7apjjwi7H0CRQY2EfM2fSo="]=a.current})($__dart_deferred_initializers__);