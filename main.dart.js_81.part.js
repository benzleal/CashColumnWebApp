((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
df3(d,e){var x=null
return A.fH(x,x,!0,x,x,new B.cN2(e),x,d,!0,!1,x,!0,!1,28,x,A.j("Steuerbelege exportieren",C.d),!0,y.v)},
cN2:function cN2(d){this.a=d},
Eo:function Eo(d,e){this.c=d
this.a=e},
a_A:function a_A(){var _=this
_.d=null
_.e=""
_.f=null
_.r=0
_.c=_.a=null},
c9K:function c9K(d,e){this.a=d
this.b=e},
c9L:function c9L(d,e){this.a=d
this.b=e},
c9M:function c9M(d){this.a=d},
c9N:function c9N(d){this.a=d},
c9Q:function c9Q(){},
c9R:function c9R(){},
c9S:function c9S(){},
c9P:function c9P(d,e){this.a=d
this.b=e},
c9T:function c9T(d,e){this.a=d
this.b=e},
c9O:function c9O(d,e){this.a=d
this.b=e}},D,E
A=c[0]
C=c[2]
B=a.updateHolder(c[4],B)
D=c[49]
E=c[22]
B.Eo.prototype={
ag(){return new B.a_A()}}
B.a_A.prototype={
df(){var x,w,v,u=this
u.f0()
if(u.d==null){x=u.c.b7(y.D).f.ga2T()
w=A.O(new A.a6(Date.now(),0,!1))
v=u.a.c
if(v==null)v=x.length===0||C.c.j(x,w)?w:C.c.gE(x)
u.d=v
u.F2()}},
F2(){var x=0,w=A.T(y.v),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$F2=A.P(function(d,e){if(d===1)return A.Q(e,w)
for(;;)switch(x){case 0:i=u.c.b7(y.D).f
h=++u.r
g=u.d
g.toString
t=i.a2S(g)
s=i.arq(t)
r=i.bjl(t,s)
u.R(new B.c9K(u,r))
if(t.length===0){x=1
break}q=A.j("Steuer-{0}",[u.d])
p=new E.An(A.c([],y.F),A.D(y.w,y.e))
o=C.bw.cA("\ufeff"+r)
p.D(0,E.dUQ(A.j("{0}/Steuerliste-{1}.csv",[q,u.d]),o))
g=t.length,n=0
case 3:if(!(n<t.length)){x=5
break}m=t[n].a
l=s.h(0,m)
if(l==null){x=4
break}x=6
return A.A(A.Cr(m),$async$F2)
case 6:k=e
if(k!=null){m=new E.kC(A.j("{0}/Belege/{1}",[q,l]),420,C.e.a6(Date.now(),1000),0,!0)
m.ax=new E.nO(k)
m.at=new E.nO(k)
m.ay=k.length
p.D(0,m)}case 4:t.length===g||(0,A.p)(t),++n
x=3
break
case 5:j=new Uint8Array(A.e_(E.cVe().Bo(p)))
if(u.c!=null&&h===u.r)u.R(new B.c9L(u,j))
case 1:return A.R(v,w)}})
return A.S($async$F2,w)},
b3o(){var x,w=this,v=w.f
if(v==null)return
A.f7()
A.aP(2)
x=A.j("CashColumn-Steuer-{0}.zip",[w.d])
A.d4k(v,A.j("Steuerbelege sichern",C.d),x,"application/zip").da(new B.c9M(w),y.c).jd(new B.c9N(w))},
aFK(){A.bo()
A.aP(0)
A.FT(new A.x9(this.e))
var x=this.c
x.toString
A.fo(x,A.j("Liste kopiert. F\xfcg sie in dein Steuerprogramm, Excel oder eine KI ein.",C.d))},
K(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=a0.L(y.s).f,f=a0.L(y.D).f,e=y.e,d=A.bv(f.ga2T(),e)
d.D(0,A.O(new A.a6(Date.now(),0,!1)))
x=A.w(d,A.G(d).c)
C.c.cw(x,new B.c9Q())
d=i.d
d.toString
w=f.a2S(d)
v=new A.n(w,new B.c9R(),A.y(w).i("n<1>")).gt(0)
u=C.c.cg(w,0,new B.c9S(),e)
t=w.length===0
s=new B.c9P(a0,g)
e=y.u
d=A.c([],e)
for(r=x.length,q=g.r,p=g.f,o=0;o<x.length;x.length===r||(0,A.p)(x),++o){n=x[o]
m=new A.bp(20,20)
l=new A.cB(n===i.d?p:q.Z(0.4),1,C.ai,-1)
k=n===i.d
j=k?p:q
k=k?C.F:C.L
d.push(new A.ak(D.alz,new A.dA(A.cc(h,A.K(""+n,h,h,h,h,h,new A.a1(!0,j,h,h,h,h,16,k,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h),h,h),C.y,h,h,new A.cs(h,h,new A.hd(l,l,l,l),new A.eE(m,m,m,m),h,h,C.aj),h,h,h,h,D.amg,h,h,h),new B.c9T(i,n),26,1.03,h),h))}d=A.jy(A.aG(d,C.l,h,C.k,C.m),C.t,h,h,h,!1,C.bC)
if(t)r=A.j("In {0} gibt es noch keine steuerrelevanten Buchungen. Beim Buchen tippst du auf den Notizzettel und dann auf \u201e\xa7 Steuer\u201c.",[i.d])
else{r=w.length
m=A.r9(r,A.j("Buchung",C.d),A.j("Buchungen",C.d))
k=u>0?"+":""
k=A.j("Summe {0}",[A.dC(k+A.cO(u,h),h)])
k=A.E(k," ","\xa0")
r=A.j("{0} {1}, {2} mit Beleg \xb7 {3}",[r,m,v,A.E(k,"-\u20ac","-\u2060\u20ac")])}p=A.c([d,C.d0,A.K(r,h,h,h,h,h,A.L(h,h,p,h,h,h,h,h,h,h,h,16,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e)
d=!t
if(d)C.c.C(p,A.c([C.d7,A.K(A.j("Die Liste ist nach Datum und Uhrzeit sortiert, mit Notiz. Die Fotos hei\xdfen wie Datum und Buchung, z.\xa0B. 2026-03-14_15-32_Handwerker_45,00.jpg.",C.d),h,h,h,h,h,A.L(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e))
p.push(C.bh)
p.push(A.K(A.j("Das Foto dient dir als Nachweis. Es ersetzt keine Pflicht, Originale aufzubewahren, falls du eine hast.",C.d),h,h,h,h,h,A.L(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h))
r=A.av(p,C.af,h,C.k,C.D)
if(t)q=A.j("Als ZIP sichern",C.d)
else q=i.f==null?A.j("Wird vorbereitet \u2026",C.d):A.j("Als ZIP sichern (Liste + Fotos)",C.d)
q=s.$3(D.bhE,q,!d||i.f==null?h:i.gb3n())
p=A.j("Liste kopieren",C.d)
return A.av(A.c([new A.hj(r,28,D.amm,h),C.bh,new A.hj(A.av(A.c([q,C.mJ,s.$3(C.Hh,p,t?h:i.gaFJ())],e),C.l,h,C.k,C.D),28,C.a0,h)],e),C.bV,h,C.k,C.D)}}
var z=a.updateTypes(["~()","Eo(M)"])
B.cN2.prototype={
$1(d){return new B.Eo(this.a,null)},
$S:z+1}
B.c9K.prototype={
$0(){var x=this.a
x.e=this.b
x.f=null},
$S:1}
B.c9L.prototype={
$0(){return this.a.f=this.b},
$S:1}
B.c9M.prototype={
$1(d){var x
if(d!=null&&this.a.c!=null){x=this.a.c
x.toString
A.fo(x,A.j("Steuerbelege gesichert.",C.d))}},
$S:487}
B.c9N.prototype={
$1(d){var x=this.a.c
if(x!=null)A.fo(x,A.j("Speichern hat nicht geklappt.",C.d))},
$S:34}
B.c9Q.prototype={
$2(d,e){return C.e.bs(e,d)},
$S:23}
B.c9R.prototype={
$1(d){return d.z},
$S:22}
B.c9S.prototype={
$2(d,e){return d+e.b},
$S:108}
B.c9P.prototype={
$3(d,e,f){var x=null,w=A.er(this.a),v=f==null,u=this.b,t=A.aB(d,v?u.r:u.f,x,x,x,x)
return new A.dA(new A.a9(x,w,A.aG(A.c([C.fb,t,C.d_,A.b1(A.K(e,x,x,x,x,x,A.L(x,x,v?u.r:u.f,x,x,x,x,x,x,x,x,17,x,x,C.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),1,x)],y.u),C.l,x,C.k,C.m),x),f,26,1.03,x)},
$S:1154}
B.c9T.prototype={
$0(){var x=this.b,w=this.a
if(x===w.d)return
A.bo()
A.aP(0)
w.R(new B.c9O(w,x))
w.F2()},
$S:1}
B.c9O.prototype={
$0(){return this.a.d=this.b},
$S:1};(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.a_A.prototype,"gb3n","b3o",0)
x(w,"gaFJ","aFK",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.iP,[B.cN2,B.c9M,B.c9N,B.c9R,B.c9P])
w(B.Eo,A.aj)
w(B.a_A,A.ao)
x(A.mL,[B.c9K,B.c9L,B.c9T,B.c9O])
x(A.ld,[B.c9Q,B.c9S])})()
A.u3(b.typeUniverse,JSON.parse('{"Eo":{"aj":[],"k":[]},"a_A":{"ao":["Eo"]}}'))
var y={s:A.a7("ox"),F:A.a7("F<kC>"),u:A.a7("F<k>"),c:A.a7("cu"),D:A.a7("vV"),w:A.a7("i"),e:A.a7("l"),v:A.a7("~")};(function constants(){D.alz=new A.ae(0,0,8,0)
D.amg=new A.ae(16,8,16,8)
D.amm=new A.ae(18,20,18,16)
D.bhE=new A.a(983841,"MaterialIcons",!1)})()};
(a=>{a["ZSTLkwoSHv+LVsyyrs0oDm8hQDU="]=a.current})($__dart_deferred_initializers__);