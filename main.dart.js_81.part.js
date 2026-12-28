((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
dez(d,e){var x=null
return A.fH(x,x,!0,x,x,new B.cMH(e),x,d,!0,!1,x,!0,!1,28,x,A.j("Steuerbelege exportieren",C.d),!0,y.v)},
cMH:function cMH(d){this.a=d},
Em:function Em(d,e){this.c=d
this.a=e},
a_y:function a_y(){var _=this
_.d=null
_.e=""
_.f=null
_.r=0
_.c=_.a=null},
c9z:function c9z(d,e){this.a=d
this.b=e},
c9A:function c9A(d,e){this.a=d
this.b=e},
c9B:function c9B(d){this.a=d},
c9C:function c9C(d){this.a=d},
c9F:function c9F(){},
c9G:function c9G(){},
c9H:function c9H(){},
c9E:function c9E(d,e){this.a=d
this.b=e},
c9I:function c9I(d,e){this.a=d
this.b=e},
c9D:function c9D(d,e){this.a=d
this.b=e}},D,E
A=c[0]
C=c[2]
B=a.updateHolder(c[4],B)
D=c[49]
E=c[22]
B.Em.prototype={
ag(){return new B.a_y()}}
B.a_y.prototype={
dg(){var x,w,v,u=this
u.f2()
if(u.d==null){x=u.c.b8(y.D).f.ga2T()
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
t=i.a2S(g)
s=i.arr(t)
r=i.bji(t,s)
u.R(new B.c9z(u,r))
if(t.length===0){x=1
break}q=A.j("Steuer-{0}",[u.d])
p=new E.Am(A.c([],y.F),A.D(y.w,y.e))
o=C.bw.cB("\ufeff"+r)
p.D(0,E.dTY(A.j("{0}/Steuerliste-{1}.csv",[q,u.d]),o))
g=t.length,n=0
case 3:if(!(n<t.length)){x=5
break}m=t[n].a
l=s.h(0,m)
if(l==null){x=4
break}x=6
return A.A(A.Cq(m),$async$F2)
case 6:k=e
if(k!=null){m=new E.kB(A.j("{0}/Belege/{1}",[q,l]),420,C.e.a7(Date.now(),1000),0,!0)
m.ax=new E.nN(k)
m.at=new E.nN(k)
m.ay=k.length
p.D(0,m)}case 4:t.length===g||(0,A.p)(t),++n
x=3
break
case 5:j=new Uint8Array(A.e_(E.cUS().Bn(p)))
if(u.c!=null&&h===u.r)u.R(new B.c9A(u,j))
case 1:return A.R(v,w)}})
return A.S($async$F2,w)},
b3l(){var x,w=this,v=w.f
if(v==null)return
A.f7()
A.aP(2)
x=A.j("CashColumn-Steuer-{0}.zip",[w.d])
A.d3Q(v,A.j("Steuerbelege sichern",C.d),x,"application/zip").d9(new B.c9B(w),y.c).j8(new B.c9C(w))},
aFK(){A.bq()
A.aP(0)
A.FR(new A.x8(this.e))
var x=this.c
x.toString
A.fo(x,A.j("Liste kopiert. F\xfcg sie in dein Steuerprogramm, Excel oder eine KI ein.",C.d))},
K(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=a0.L(y.s).f,f=a0.L(y.D).f,e=y.e,d=A.bv(f.ga2T(),e)
d.D(0,A.O(new A.a5(Date.now(),0,!1)))
x=A.w(d,A.G(d).c)
C.c.cz(x,new B.c9F())
d=i.d
d.toString
w=f.a2S(d)
v=new A.n(w,new B.c9G(),A.y(w).i("n<1>")).gt(0)
u=C.c.cj(w,0,new B.c9H(),e)
t=w.length===0
s=new B.c9E(a0,g)
e=y.u
d=A.c([],e)
for(r=x.length,q=g.r,p=g.f,o=0;o<x.length;x.length===r||(0,A.p)(x),++o){n=x[o]
m=new A.bo(20,20)
l=new A.cB(n===i.d?p:q.Z(0.4),1,C.ai,-1)
k=n===i.d
j=k?p:q
k=k?C.F:C.L
d.push(new A.ak(D.alx,new A.dH(A.cc(h,A.K(""+n,h,h,h,h,h,new A.a1(!0,j,h,h,h,h,16,k,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h),h,h),C.z,h,h,new A.cs(h,h,new A.hd(l,l,l,l),new A.eE(m,m,m,m),h,h,C.aj),h,h,h,h,D.ame,h,h,h),new B.c9I(i,n),26,1.03,h),h))}d=A.jy(A.aG(d,C.l,h,C.k,C.m),C.t,h,h,h,!1,C.bC)
if(t)r=A.j("In {0} gibt es noch keine steuerrelevanten Buchungen. Beim Buchen tippst du auf den Notizzettel und dann auf \u201e\xa7 Steuer\u201c.",[i.d])
else{r=w.length
m=A.r7(r,A.j("Buchung",C.d),A.j("Buchungen",C.d))
k=u>0?"+":""
k=A.j("Summe {0}",[A.dB(k+A.cO(u,h),h)])
k=A.E(k," ","\xa0")
r=A.j("{0} {1}, {2} mit Beleg \xb7 {3}",[r,m,v,A.E(k,"-\u20ac","-\u2060\u20ac")])}p=A.c([d,C.d0,A.K(r,h,h,h,h,h,A.L(h,h,p,h,h,h,h,h,h,h,h,16,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e)
d=!t
if(d)C.c.C(p,A.c([C.d7,A.K(A.j("Die Liste ist nach Datum und Uhrzeit sortiert, mit Notiz. Die Fotos hei\xdfen wie Datum und Buchung, z.\xa0B. 2026-03-14_15-32_Handwerker_45,00.jpg.",C.d),h,h,h,h,h,A.L(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e))
p.push(C.bh)
p.push(A.K(A.j("Das Foto dient dir als Nachweis. Es ersetzt keine Pflicht, Originale aufzubewahren, falls du eine hast.",C.d),h,h,h,h,h,A.L(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h))
r=A.av(p,C.af,h,C.k,C.D)
if(t)q=A.j("Als ZIP sichern",C.d)
else q=i.f==null?A.j("Wird vorbereitet \u2026",C.d):A.j("Als ZIP sichern (Liste + Fotos)",C.d)
q=s.$3(D.bhD,q,!d||i.f==null?h:i.gb3k())
p=A.j("Liste kopieren",C.d)
return A.av(A.c([new A.hj(r,28,D.amk,h),C.bh,new A.hj(A.av(A.c([q,C.mJ,s.$3(C.He,p,t?h:i.gaFJ())],e),C.l,h,C.k,C.D),28,C.a0,h)],e),C.bV,h,C.k,C.D)}}
var z=a.updateTypes(["~()","Em(M)"])
B.cMH.prototype={
$1(d){return new B.Em(this.a,null)},
$S:z+1}
B.c9z.prototype={
$0(){var x=this.a
x.e=this.b
x.f=null},
$S:1}
B.c9A.prototype={
$0(){return this.a.f=this.b},
$S:1}
B.c9B.prototype={
$1(d){var x
if(d!=null&&this.a.c!=null){x=this.a.c
x.toString
A.fo(x,A.j("Steuerbelege gesichert.",C.d))}},
$S:487}
B.c9C.prototype={
$1(d){var x=this.a.c
if(x!=null)A.fo(x,A.j("Speichern hat nicht geklappt.",C.d))},
$S:32}
B.c9F.prototype={
$2(d,e){return C.e.bu(e,d)},
$S:23}
B.c9G.prototype={
$1(d){return d.z},
$S:22}
B.c9H.prototype={
$2(d,e){return d+e.b},
$S:106}
B.c9E.prototype={
$3(d,e,f){var x=null,w=A.er(this.a),v=f==null,u=this.b,t=A.aB(d,v?u.r:u.f,x,x,x,x)
return new A.dH(new A.a8(x,w,A.aG(A.c([C.fb,t,C.d_,A.b1(A.K(e,x,x,x,x,x,A.L(x,x,v?u.r:u.f,x,x,x,x,x,x,x,x,17,x,x,C.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),1,x)],y.u),C.l,x,C.k,C.m),x),f,26,1.03,x)},
$S:1153}
B.c9I.prototype={
$0(){var x=this.b,w=this.a
if(x===w.d)return
A.bq()
A.aP(0)
w.R(new B.c9D(w,x))
w.F2()},
$S:1}
B.c9D.prototype={
$0(){return this.a.d=this.b},
$S:1};(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.a_y.prototype,"gb3k","b3l",0)
x(w,"gaFJ","aFK",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.iN,[B.cMH,B.c9B,B.c9C,B.c9G,B.c9E])
w(B.Em,A.aj)
w(B.a_y,A.ao)
x(A.mK,[B.c9z,B.c9A,B.c9I,B.c9D])
x(A.lc,[B.c9F,B.c9H])})()
A.u1(b.typeUniverse,JSON.parse('{"Em":{"aj":[],"k":[]},"a_y":{"ao":["Em"]}}'))
var y={s:A.a6("ow"),F:A.a6("F<kB>"),u:A.a6("F<k>"),c:A.a6("cu"),D:A.a6("vT"),w:A.a6("i"),e:A.a6("l"),v:A.a6("~")};(function constants(){D.alx=new A.ae(0,0,8,0)
D.ame=new A.ae(16,8,16,8)
D.amk=new A.ae(18,20,18,16)
D.bhD=new A.a(983841,"MaterialIcons",!1)})()};
(a=>{a["FIVph9Bm/MPtDRTrJuH7q5bDuxQ="]=a.current})($__dart_deferred_initializers__);