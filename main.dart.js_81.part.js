((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
deb(d,e){var x=null
return A.fG(x,x,!0,x,x,new B.cMo(e),x,d,!0,!1,x,!0,!1,28,x,A.j("Steuerbelege exportieren",C.d),!0,y.v)},
cMo:function cMo(d){this.a=d},
Ej:function Ej(d,e){this.c=d
this.a=e},
a_w:function a_w(){var _=this
_.d=null
_.e=""
_.f=null
_.r=0
_.c=_.a=null},
c9s:function c9s(d,e){this.a=d
this.b=e},
c9t:function c9t(d,e){this.a=d
this.b=e},
c9u:function c9u(d){this.a=d},
c9v:function c9v(d){this.a=d},
c9y:function c9y(){},
c9z:function c9z(){},
c9A:function c9A(){},
c9x:function c9x(d,e){this.a=d
this.b=e},
c9B:function c9B(d,e){this.a=d
this.b=e},
c9w:function c9w(d,e){this.a=d
this.b=e}},D,E
A=c[0]
C=c[2]
B=a.updateHolder(c[4],B)
D=c[49]
E=c[22]
B.Ej.prototype={
ag(){return new B.a_w()}}
B.a_w.prototype={
dh(){var x,w,v,u=this
u.f2()
if(u.d==null){x=u.c.b8(y.D).f.ga2P()
w=A.O(new A.a5(Date.now(),0,!1))
v=u.a.c
if(v==null)v=x.length===0||C.c.j(x,w)?w:C.c.gE(x)
u.d=v
u.F2()}},
F2(){var x=0,w=A.T(y.v),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$F2=A.P(function(d,e){if(d===1)return A.Q(e,w)
for(;;)switch(x){case 0:i=u.c.b8(y.D).f
h=++u.r
g=u.d
g.toString
t=i.a2O(g)
s=i.arm(t)
r=i.bj5(t,s)
u.R(new B.c9s(u,r))
if(t.length===0){x=1
break}q=A.j("Steuer-{0}",[u.d])
p=new E.Ai(A.c([],y.F),A.D(y.w,y.e))
o=C.bv.cB("\ufeff"+r)
p.D(0,E.dTv(A.j("{0}/Steuerliste-{1}.csv",[q,u.d]),o))
g=t.length,n=0
case 3:if(!(n<t.length)){x=5
break}m=t[n].a
l=s.h(0,m)
if(l==null){x=4
break}x=6
return A.A(A.Cn(m),$async$F2)
case 6:k=e
if(k!=null){m=new E.kB(A.j("{0}/Belege/{1}",[q,l]),420,C.e.a7(Date.now(),1000),0,!0)
m.ax=new E.nM(k)
m.at=new E.nM(k)
m.ay=k.length
p.D(0,m)}case 4:t.length===g||(0,A.p)(t),++n
x=3
break
case 5:j=new Uint8Array(A.e_(E.cUx().Bo(p)))
if(u.c!=null&&h===u.r)u.R(new B.c9t(u,j))
case 1:return A.R(v,w)}})
return A.S($async$F2,w)},
b37(){var x,w=this,v=w.f
if(v==null)return
A.f6()
A.aR(2)
x=A.j("CashColumn-Steuer-{0}.zip",[w.d])
A.d3v(v,A.j("Steuerbelege sichern",C.d),x,"application/zip").da(new B.c9u(w),y.c).j7(new B.c9v(w))},
aFC(){A.bu()
A.aR(0)
A.FQ(new A.x7(this.e))
var x=this.c
x.toString
A.fn(x,A.j("Liste kopiert. F\xfcg sie in dein Steuerprogramm, Excel oder eine KI ein.",C.d))},
K(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=a0.L(y.s).f,f=a0.L(y.D).f,e=y.e,d=A.bv(f.ga2P(),e)
d.D(0,A.O(new A.a5(Date.now(),0,!1)))
x=A.w(d,A.G(d).c)
C.c.cz(x,new B.c9y())
d=i.d
d.toString
w=f.a2O(d)
v=new A.n(w,new B.c9z(),A.y(w).i("n<1>")).gt(0)
u=C.c.cj(w,0,new B.c9A(),e)
t=w.length===0
s=new B.c9x(a0,g)
e=y.u
d=A.c([],e)
for(r=x.length,q=g.r,p=g.f,o=0;o<x.length;x.length===r||(0,A.p)(x),++o){n=x[o]
m=new A.bo(20,20)
l=new A.cB(n===i.d?p:q.Z(0.4),1,C.ai,-1)
k=n===i.d
j=k?p:q
k=k?C.F:C.L
d.push(new A.ak(D.alu,new A.dH(A.cc(h,A.K(""+n,h,h,h,h,h,new A.a0(!0,j,h,h,h,h,16,k,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h),h,h),C.z,h,h,new A.cr(h,h,new A.hc(l,l,l,l),new A.eE(m,m,m,m),h,h,C.aj),h,h,h,h,D.amb,h,h,h),new B.c9B(i,n),26,1.03,h),h))}d=A.jy(A.aG(d,C.l,h,C.k,C.m),C.t,h,h,h,!1,C.bA)
if(t)r=A.j("In {0} gibt es noch keine steuerrelevanten Buchungen. Beim Buchen tippst du auf den Notizzettel und dann auf \u201e\xa7 Steuer\u201c.",[i.d])
else{r=w.length
m=A.r6(r,A.j("Buchung",C.d),A.j("Buchungen",C.d))
k=u>0?"+":""
k=A.j("Summe {0}",[A.dv(k+A.cK(u,h),h)])
k=A.E(k," ","\xa0")
r=A.j("{0} {1}, {2} mit Beleg \xb7 {3}",[r,m,v,A.E(k,"-\u20ac","-\u2060\u20ac")])}p=A.c([d,C.d1,A.K(r,h,h,h,h,h,A.L(h,h,p,h,h,h,h,h,h,h,h,16,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e)
d=!t
if(d)C.c.C(p,A.c([C.d7,A.K(A.j("Die Liste ist nach Datum und Uhrzeit sortiert, mit Notiz. Die Fotos hei\xdfen wie Datum und Buchung, z.\xa0B. 2026-03-14_15-32_Handwerker_45,00.jpg.",C.d),h,h,h,h,h,A.L(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e))
p.push(C.bh)
p.push(A.K(A.j("Das Foto dient dir als Nachweis. Es ersetzt keine Pflicht, Originale aufzubewahren, falls du eine hast.",C.d),h,h,h,h,h,A.L(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h))
r=A.av(p,C.af,h,C.k,C.D)
if(t)q=A.j("Als ZIP sichern",C.d)
else q=i.f==null?A.j("Wird vorbereitet \u2026",C.d):A.j("Als ZIP sichern (Liste + Fotos)",C.d)
q=s.$3(D.bhB,q,!d||i.f==null?h:i.gb36())
p=A.j("Liste kopieren",C.d)
return A.av(A.c([new A.hj(r,28,D.amh,h),C.bh,new A.hj(A.av(A.c([q,C.mJ,s.$3(C.Hd,p,t?h:i.gaFB())],e),C.l,h,C.k,C.D),28,C.a0,h)],e),C.bP,h,C.k,C.D)}}
var z=a.updateTypes(["~()","Ej(N)"])
B.cMo.prototype={
$1(d){return new B.Ej(this.a,null)},
$S:z+1}
B.c9s.prototype={
$0(){var x=this.a
x.e=this.b
x.f=null},
$S:1}
B.c9t.prototype={
$0(){return this.a.f=this.b},
$S:1}
B.c9u.prototype={
$1(d){var x
if(d!=null&&this.a.c!=null){x=this.a.c
x.toString
A.fn(x,A.j("Steuerbelege gesichert.",C.d))}},
$S:417}
B.c9v.prototype={
$1(d){var x=this.a.c
if(x!=null)A.fn(x,A.j("Speichern hat nicht geklappt.",C.d))},
$S:32}
B.c9y.prototype={
$2(d,e){return C.e.bu(e,d)},
$S:23}
B.c9z.prototype={
$1(d){return d.z},
$S:22}
B.c9A.prototype={
$2(d,e){return d+e.b},
$S:113}
B.c9x.prototype={
$3(d,e,f){var x=null,w=A.es(this.a),v=f==null,u=this.b,t=A.aB(d,v?u.r:u.f,x,x,x,x)
return new A.dH(new A.a8(x,w,A.aG(A.c([C.fa,t,C.d0,A.b1(A.K(e,x,x,x,x,x,A.L(x,x,v?u.r:u.f,x,x,x,x,x,x,x,x,17,x,x,C.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),1,x)],y.u),C.l,x,C.k,C.m),x),f,26,1.03,x)},
$S:1149}
B.c9B.prototype={
$0(){var x=this.b,w=this.a
if(x===w.d)return
A.bu()
A.aR(0)
w.R(new B.c9w(w,x))
w.F2()},
$S:1}
B.c9w.prototype={
$0(){return this.a.d=this.b},
$S:1};(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.a_w.prototype,"gb36","b37",0)
x(w,"gaFB","aFC",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.iM,[B.cMo,B.c9u,B.c9v,B.c9z,B.c9x])
w(B.Ej,A.aj)
w(B.a_w,A.ao)
x(A.mK,[B.c9s,B.c9t,B.c9B,B.c9w])
x(A.ld,[B.c9y,B.c9A])})()
A.u1(b.typeUniverse,JSON.parse('{"Ej":{"aj":[],"k":[]},"a_w":{"ao":["Ej"]}}'))
var y={s:A.a7("ox"),F:A.a7("F<kB>"),u:A.a7("F<k>"),c:A.a7("cv"),D:A.a7("vT"),w:A.a7("i"),e:A.a7("l"),v:A.a7("~")};(function constants(){D.alu=new A.ae(0,0,8,0)
D.amb=new A.ae(16,8,16,8)
D.amh=new A.ae(18,20,18,16)
D.bhB=new A.a(983841,"MaterialIcons",!1)})()};
(a=>{a["znHfnGX92CgBDLwVRmAMfyTTGJA="]=a.current})($__dart_deferred_initializers__);