((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
dhr(d,e){var x=null
return A.fH(x,x,!0,x,x,new B.cPf(e),x,d,!0,!1,x,!0,!1,28,x,A.j("Steuerbelege exportieren",C.d),!0,y.v)},
cPf:function cPf(d){this.a=d},
Ew:function Ew(d,e){this.c=d
this.a=e},
a_N:function a_N(){var _=this
_.d=null
_.e=""
_.f=null
_.r=0
_.c=_.a=null},
cbX:function cbX(d,e){this.a=d
this.b=e},
cbY:function cbY(d,e){this.a=d
this.b=e},
cbZ:function cbZ(d){this.a=d},
cc_:function cc_(d){this.a=d},
cc2:function cc2(){},
cc3:function cc3(){},
cc4:function cc4(){},
cc1:function cc1(d,e){this.a=d
this.b=e},
cc5:function cc5(d,e){this.a=d
this.b=e},
cc0:function cc0(d,e){this.a=d
this.b=e}},D,E
A=c[0]
C=c[2]
B=a.updateHolder(c[4],B)
D=c[49]
E=c[22]
B.Ew.prototype={
ah(){return new B.a_N()}}
B.a_N.prototype={
dj(){var x,w,v,u=this
u.f_()
if(u.d==null){x=u.c.b6(y.D).f.ga34()
w=A.O(new A.a5(Date.now(),0,!1))
v=u.a.c
if(v==null)v=x.length===0||C.c.j(x,w)?w:C.c.gE(x)
u.d=v
u.F9()}},
F9(){var x=0,w=A.T(y.v),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$F9=A.P(function(d,e){if(d===1)return A.Q(e,w)
for(;;)switch(x){case 0:i=u.c.b6(y.D).f
h=++u.r
g=u.d
g.toString
t=i.a33(g)
s=i.arH(t)
r=i.bjR(t,s)
u.R(new B.cbX(u,r))
if(t.length===0){x=1
break}q=A.j("Steuer-{0}",[u.d])
p=new E.Au(A.c([],y.F),A.E(y.w,y.e))
o=C.by.cz("\ufeff"+r)
p.D(0,E.dXT(A.j("{0}/Steuerliste-{1}.csv",[q,u.d]),o))
g=t.length,n=0
case 3:if(!(n<t.length)){x=5
break}m=t[n].a
l=s.h(0,m)
if(l==null){x=4
break}x=6
return A.B(A.Cy(m),$async$F9)
case 6:k=e
if(k!=null){m=new E.kE(A.j("{0}/Belege/{1}",[q,l]),420,C.e.a7(Date.now(),1000),0,!0)
m.ax=new E.nS(k)
m.at=new E.nS(k)
m.ay=k.length
p.D(0,m)}case 4:t.length===g||(0,A.p)(t),++n
x=3
break
case 5:j=new Uint8Array(A.e2(E.cXx().Bv(p)))
if(u.c!=null&&h===u.r)u.R(new B.cbY(u,j))
case 1:return A.R(v,w)}})
return A.S($async$F9,w)},
b3S(){var x,w=this,v=w.f
if(v==null)return
A.f7()
A.aP(2)
x=A.j("CashColumn-Steuer-{0}.zip",[w.d])
A.d6G(v,A.j("Steuerbelege sichern",C.d),x,"application/zip").df(new B.cbZ(w),y.c).jb(new B.cc_(w))},
aG3(){A.bp()
A.aP(0)
A.G0(new A.xf(this.e))
var x=this.c
x.toString
A.fq(x,A.j("Liste kopiert. F\xfcg sie in dein Steuerprogramm, Excel oder eine KI ein.",C.d))},
K(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=a0.L(y.s).f,f=a0.L(y.D).f,e=y.e,d=A.bx(f.ga34(),e)
d.D(0,A.O(new A.a5(Date.now(),0,!1)))
x=A.x(d,A.G(d).c)
C.c.cq(x,new B.cc2())
d=i.d
d.toString
w=f.a33(d)
v=new A.n(w,new B.cc3(),A.z(w).i("n<1>")).gt(0)
u=C.c.cg(w,0,new B.cc4(),e)
t=w.length===0
s=new B.cc1(a0,g)
e=y.u
d=A.c([],e)
for(r=x.length,q=g.r,p=g.f,o=0;o<x.length;x.length===r||(0,A.p)(x),++o){n=x[o]
m=new A.br(20,20)
l=new A.cD(n===i.d?p:q.Z(0.4),1,C.aj,-1)
k=n===i.d
j=k?p:q
k=k?C.D:C.L
d.push(new A.ak(D.alD,new A.dR(A.cb(h,A.K(""+n,h,h,h,h,h,new A.a2(!0,j,h,h,h,h,16,k,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h),h,h),C.y,h,h,new A.ct(h,h,new A.hf(l,l,l,l),new A.eE(m,m,m,m),h,h,C.ak),h,h,h,h,D.aml,h,h,h),new B.cc5(i,n),26,1.03,h),h))}d=A.k3(A.aG(d,C.l,h,C.k,C.m),C.t,h,h,h,!1,C.bC)
if(t)r=A.j("In {0} gibt es noch keine steuerrelevanten Buchungen. Beim Buchen tippst du auf den Notizzettel und dann auf \u201e\xa7 Steuer\u201c.",[i.d])
else{r=w.length
m=A.re(r,A.j("Buchung",C.d),A.j("Buchungen",C.d))
k=u>0?"+":""
k=A.j("Summe {0}",[A.dL(k+A.cW(u,h),h)])
k=A.C(k," ","\xa0")
r=A.j("{0} {1}, {2} mit Beleg \xb7 {3}",[r,m,v,A.C(k,"-\u20ac","-\u2060\u20ac")])}p=A.c([d,C.d0,A.K(r,h,h,h,h,h,A.L(h,h,p,h,h,h,h,h,h,h,h,16,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e)
d=!t
if(d)C.c.C(p,A.c([C.d7,A.K(A.j("Die Liste ist nach Datum und Uhrzeit sortiert, mit Notiz. Die Fotos hei\xdfen wie Datum und Buchung, z.\xa0B. 2026-03-14_15-32_Handwerker_45,00.jpg.",C.d),h,h,h,h,h,A.L(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e))
p.push(C.bv)
p.push(A.K(A.j("Das Foto dient dir als Nachweis. Es ersetzt keine Pflicht, Originale aufzubewahren, falls du eine hast.",C.d),h,h,h,h,h,A.L(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h))
r=A.aw(p,C.ae,h,C.k,C.F)
if(t)q=A.j("Als ZIP sichern",C.d)
else q=i.f==null?A.j("Wird vorbereitet \u2026",C.d):A.j("Als ZIP sichern (Liste + Fotos)",C.d)
q=s.$3(D.bhL,q,!d||i.f==null?h:i.gb3R())
p=A.j("Liste kopieren",C.d)
return A.aw(A.c([new A.hl(r,28,D.amr,h),C.bv,new A.hl(A.aw(A.c([q,C.mK,s.$3(C.Hl,p,t?h:i.gaG2())],e),C.l,h,C.k,C.F),28,C.a0,h)],e),C.bU,h,C.k,C.F)}}
var z=a.updateTypes(["~()","Ew(M)"])
B.cPf.prototype={
$1(d){return new B.Ew(this.a,null)},
$S:z+1}
B.cbX.prototype={
$0(){var x=this.a
x.e=this.b
x.f=null},
$S:1}
B.cbY.prototype={
$0(){return this.a.f=this.b},
$S:1}
B.cbZ.prototype={
$1(d){var x
if(d!=null&&this.a.c!=null){x=this.a.c
x.toString
A.fq(x,A.j("Steuerbelege gesichert.",C.d))}},
$S:418}
B.cc_.prototype={
$1(d){var x=this.a.c
if(x!=null)A.fq(x,A.j("Speichern hat nicht geklappt.",C.d))},
$S:34}
B.cc2.prototype={
$2(d,e){return C.e.br(e,d)},
$S:23}
B.cc3.prototype={
$1(d){return d.z},
$S:17}
B.cc4.prototype={
$2(d,e){return d+e.b},
$S:113}
B.cc1.prototype={
$3(d,e,f){var x=null,w=A.eK(this.a),v=f==null,u=this.b,t=A.aB(d,v?u.r:u.f,x,x,x,x)
return new A.dR(new A.ab(x,w,A.aG(A.c([C.l6,t,C.dF,A.b5(A.K(e,x,x,x,x,x,A.L(x,x,v?u.r:u.f,x,x,x,x,x,x,x,x,17,x,x,C.D,x,x,!0,x,x,x,x,x,x,x,x),x,x),1,x)],y.u),C.l,x,C.k,C.m),x),f,26,1.03,x)},
$S:1168}
B.cc5.prototype={
$0(){var x=this.b,w=this.a
if(x===w.d)return
A.bp()
A.aP(0)
w.R(new B.cc0(w,x))
w.F9()},
$S:1}
B.cc0.prototype={
$0(){return this.a.d=this.b},
$S:1};(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.a_N.prototype,"gb3R","b3S",0)
x(w,"gaG2","aG3",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.iQ,[B.cPf,B.cbZ,B.cc_,B.cc3,B.cc1])
w(B.Ew,A.aj)
w(B.a_N,A.an)
x(A.mO,[B.cbX,B.cbY,B.cc5,B.cc0])
x(A.lh,[B.cc2,B.cc4])})()
A.u9(b.typeUniverse,JSON.parse('{"Ew":{"aj":[],"k":[]},"a_N":{"an":["Ew"]}}'))
var y={s:A.a6("oB"),F:A.a6("F<kE>"),u:A.a6("F<k>"),c:A.a6("cw"),D:A.a6("w0"),w:A.a6("i"),e:A.a6("l"),v:A.a6("~")};(function constants(){D.alD=new A.ae(0,0,8,0)
D.aml=new A.ae(16,8,16,8)
D.amr=new A.ae(18,20,18,16)
D.bhL=new A.a(983841,"MaterialIcons",!1)})()};
(a=>{a["yg/aaVSoymmsYMtnZ4a0WDN/qvk="]=a.current})($__dart_deferred_initializers__);