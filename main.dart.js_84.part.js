((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
dkk(d,e){var x=null
return A.fj(x,x,!0,x,x,new B.cRL(e),x,d,!0,!1,x,!0,!1,28,x,A.j("Steuerbelege exportieren",C.d),!0,y.v)},
cRL:function cRL(d){this.a=d},
EM:function EM(d,e){this.c=d
this.a=e},
a09:function a09(){var _=this
_.d=null
_.e=""
_.f=null
_.r=0
_.c=_.a=null},
ce0:function ce0(d,e){this.a=d
this.b=e},
ce1:function ce1(d,e){this.a=d
this.b=e},
ce2:function ce2(d){this.a=d},
ce3:function ce3(d){this.a=d},
ce6:function ce6(){},
ce7:function ce7(){},
ce8:function ce8(){},
ce5:function ce5(d,e){this.a=d
this.b=e},
ce9:function ce9(d,e){this.a=d
this.b=e},
ce4:function ce4(d,e){this.a=d
this.b=e}},D,E
A=c[0]
C=c[2]
B=a.updateHolder(c[4],B)
D=c[49]
E=c[22]
B.EM.prototype={
ag(){return new B.a09()}}
B.a09.prototype={
dk(){var x,w,v,u=this
u.f5()
if(u.d==null){x=u.c.aY(y.D).f.ga3s()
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
t=i.a3r(g)
s=i.asf(t)
r=i.bkN(t,s)
u.O(new B.ce0(u,r))
if(t.length===0){x=1
break}q=A.j("Steuer-{0}",[u.d])
p=new E.AG(A.c([],y.F),A.D(y.w,y.e))
o=C.bA.cA("\ufeff"+r)
p.D(0,E.e_W(A.j("{0}/Steuerliste-{1}.csv",[q,u.d]),o))
g=t.length,n=0
case 3:if(!(n<t.length)){x=5
break}m=t[n].a
l=s.h(0,m)
if(l==null){x=4
break}x=6
return A.B(A.CK(m),$async$Fm)
case 6:k=e
if(k!=null){m=new E.kG(A.j("{0}/Belege/{1}",[q,l]),420,C.e.a7(Date.now(),1000),0,!0)
m.ax=new E.nS(k)
m.at=new E.nS(k)
m.ay=k.length
p.D(0,m)}case 4:t.length===g||(0,A.p)(t),++n
x=3
break
case 5:j=new Uint8Array(A.e5(E.d_c().BC(p)))
if(u.c!=null&&h===u.r)u.O(new B.ce1(u,j))
case 1:return A.R(v,w)}})
return A.S($async$Fm,w)},
b4L(){var x,w=this,v=w.f
if(v==null)return
A.eT()
A.aM(2)
x=A.j("CashColumn-Steuer-{0}.zip",[w.d])
A.d9v(v,A.j("Steuerbelege sichern",C.d),x,"application/zip").df(new B.ce2(w),y.c).ja(new B.ce3(w))},
aGG(){A.bh()
A.aM(0)
A.Gf(new A.xq(this.e))
var x=this.c
x.toString
A.ft(x,A.j("Liste kopiert. F\xfcg sie in dein Steuerprogramm, Excel oder eine KI ein.",C.d))},
K(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=a0.L(y.s).f,f=a0.L(y.D).f,e=y.e,d=A.bx(f.ga3s(),e)
d.D(0,A.M(new A.a_(Date.now(),0,!1)))
x=A.x(d,A.G(d).c)
C.b.cl(x,new B.ce6())
d=i.d
d.toString
w=f.a3r(d)
v=new A.n(w,new B.ce7(),A.z(w).i("n<1>")).gt(0)
u=C.b.cb(w,0,new B.ce8(),e)
t=w.length===0
s=new B.ce5(a0,g)
e=y.u
d=A.c([],e)
for(r=x.length,q=g.r,p=g.f,o=0;o<x.length;x.length===r||(0,A.p)(x),++o){n=x[o]
m=new A.br(20,20)
l=new A.cJ(n===i.d?p:q.Z(0.4),1,C.ak,-1)
k=n===i.d
j=k?p:q
k=k?C.D:C.L
d.push(new A.ah(D.alX,new A.dT(A.cf(h,A.K(""+n,h,h,h,h,h,new A.a4(!0,j,h,h,h,h,16,k,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h),h,h),C.A,h,h,new A.ct(h,h,new A.hz(l,l,l,l),new A.eF(m,m,m,m),h,h,C.aj),h,h,h,h,D.amF,h,h,h),new B.ce9(i,n),26,1.03,h),h))}d=A.jn(A.aG(d,C.l,h,C.k,C.m),C.t,h,h,h,!1,C.bE)
if(t)r=A.j("In {0} gibt es noch keine steuerrelevanten Buchungen. Beim Buchen tippst du auf den Notizzettel und dann auf \u201e\xa7 Steuer\u201c.",[i.d])
else{r=w.length
m=A.pS(r,A.j("Buchung",C.d),A.j("Buchungen",C.d))
k=u>0?"+":""
k=A.j("Summe {0}",[A.dq(k+A.cG(u,h),h)])
k=A.C(k," ","\xa0")
r=A.j("{0} {1}, {2} mit Beleg \xb7 {3}",[r,m,v,A.C(k,"-\u20ac","-\u2060\u20ac")])}p=A.c([d,C.d3,A.K(r,h,h,h,h,h,A.L(h,h,p,h,h,h,h,h,h,h,h,16,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e)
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
var z=a.updateTypes(["~()","EM(N)"])
B.cRL.prototype={
$1(d){return new B.EM(this.a,null)},
$S:z+1}
B.ce0.prototype={
$0(){var x=this.a
x.e=this.b
x.f=null},
$S:1}
B.ce1.prototype={
$0(){return this.a.f=this.b},
$S:1}
B.ce2.prototype={
$1(d){var x
if(d!=null&&this.a.c!=null){x=this.a.c
x.toString
A.ft(x,A.j("Steuerbelege gesichert.",C.d))}},
$S:424}
B.ce3.prototype={
$1(d){var x=this.a.c
if(x!=null)A.ft(x,A.j("Speichern hat nicht geklappt.",C.d))},
$S:33}
B.ce6.prototype={
$2(d,e){return C.e.bn(e,d)},
$S:24}
B.ce7.prototype={
$1(d){return d.z},
$S:17}
B.ce8.prototype={
$2(d,e){return d+e.b},
$S:112}
B.ce5.prototype={
$3(d,e,f){var x=null,w=A.e2(this.a),v=f==null,u=this.b,t=A.aA(d,v?u.r:u.f,x,x,x,x)
return new A.dT(new A.aa(x,w,A.aG(A.c([C.lc,t,C.dG,A.b4(A.K(e,x,x,x,x,x,A.L(x,x,v?u.r:u.f,x,x,x,x,x,x,x,x,17,x,x,C.D,x,x,!0,x,x,x,x,x,x,x,x),x,x),1,x)],y.u),C.l,x,C.k,C.m),x),f,26,1.03,x)},
$S:1191}
B.ce9.prototype={
$0(){var x=this.b,w=this.a
if(x===w.d)return
A.bh()
A.aM(0)
w.O(new B.ce4(w,x))
w.Fm()},
$S:1}
B.ce4.prototype={
$0(){return this.a.d=this.b},
$S:1};(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.a09.prototype,"gb4K","b4L",0)
x(w,"gaGF","aGG",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.iR,[B.cRL,B.ce2,B.ce3,B.ce7,B.ce5])
w(B.EM,A.ak)
w(B.a09,A.ao)
x(A.mP,[B.ce0,B.ce1,B.ce9,B.ce4])
x(A.lj,[B.ce6,B.ce8])})()
A.uj(b.typeUniverse,JSON.parse('{"EM":{"ak":[],"k":[]},"a09":{"ao":["EM"]}}'))
var y={s:A.a5("oF"),F:A.a5("F<kG>"),u:A.a5("F<k>"),c:A.a5("cx"),D:A.a5("w8"),w:A.a5("i"),e:A.a5("l"),v:A.a5("~")};(function constants(){D.alX=new A.ae(0,0,8,0)
D.amF=new A.ae(16,8,16,8)
D.amL=new A.ae(18,20,18,16)
D.bi3=new A.a(983841,"MaterialIcons",!1)})()};
(a=>{a["hwT2g1veJgSkxIJl3aRSgfOSJUI="]=a.current})($__dart_deferred_initializers__);