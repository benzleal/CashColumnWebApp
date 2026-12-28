((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
dge(d,e){var x=null
return A.fH(x,x,!0,x,x,new B.cO4(e),x,d,!0,!1,x,!0,!1,28,x,A.j("Steuerbelege exportieren",C.d),!0,y.v)},
cO4:function cO4(d){this.a=d},
Eq:function Eq(d,e){this.c=d
this.a=e},
a_B:function a_B(){var _=this
_.d=null
_.e=""
_.f=null
_.r=0
_.c=_.a=null},
caM:function caM(d,e){this.a=d
this.b=e},
caN:function caN(d,e){this.a=d
this.b=e},
caO:function caO(d){this.a=d},
caP:function caP(d){this.a=d},
caS:function caS(){},
caT:function caT(){},
caU:function caU(){},
caR:function caR(d,e){this.a=d
this.b=e},
caV:function caV(d,e){this.a=d
this.b=e},
caQ:function caQ(d,e){this.a=d
this.b=e}},D,E
A=c[0]
C=c[2]
B=a.updateHolder(c[4],B)
D=c[49]
E=c[22]
B.Eq.prototype={
ah(){return new B.a_B()}}
B.a_B.prototype={
dh(){var x,w,v,u=this
u.f2()
if(u.d==null){x=u.c.b9(y.D).f.ga2W()
w=A.O(new A.a7(Date.now(),0,!1))
v=u.a.c
if(v==null)v=x.length===0||C.c.j(x,w)?w:C.c.gE(x)
u.d=v
u.F4()}},
F4(){var x=0,w=A.T(y.v),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$F4=A.P(function(d,e){if(d===1)return A.Q(e,w)
for(;;)switch(x){case 0:i=u.c.b9(y.D).f
h=++u.r
g=u.d
g.toString
t=i.a2V(g)
s=i.art(t)
r=i.bjq(t,s)
u.R(new B.caM(u,r))
if(t.length===0){x=1
break}q=A.j("Steuer-{0}",[u.d])
p=new E.Ap(A.c([],y.F),A.E(y.w,y.e))
o=C.bw.cB("\ufeff"+r)
p.D(0,E.dWv(A.j("{0}/Steuerliste-{1}.csv",[q,u.d]),o))
g=t.length,n=0
case 3:if(!(n<t.length)){x=5
break}m=t[n].a
l=s.h(0,m)
if(l==null){x=4
break}x=6
return A.B(A.Ct(m),$async$F4)
case 6:k=e
if(k!=null){m=new E.kD(A.j("{0}/Belege/{1}",[q,l]),420,C.e.a7(Date.now(),1000),0,!0)
m.ax=new E.nO(k)
m.at=new E.nO(k)
m.ay=k.length
p.D(0,m)}case 4:t.length===g||(0,A.p)(t),++n
x=3
break
case 5:j=new Uint8Array(A.e0(E.cWg().Bo(p)))
if(u.c!=null&&h===u.r)u.R(new B.caN(u,j))
case 1:return A.R(v,w)}})
return A.S($async$F4,w)},
b3s(){var x,w=this,v=w.f
if(v==null)return
A.f7()
A.aP(2)
x=A.j("CashColumn-Steuer-{0}.zip",[w.d])
A.d5r(v,A.j("Steuerbelege sichern",C.d),x,"application/zip").dc(new B.caO(w),y.c).ja(new B.caP(w))},
aFN(){A.bo()
A.aP(0)
A.FU(new A.xa(this.e))
var x=this.c
x.toString
A.fo(x,A.j("Liste kopiert. F\xfcg sie in dein Steuerprogramm, Excel oder eine KI ein.",C.d))},
K(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=a0.L(y.s).f,f=a0.L(y.D).f,e=y.e,d=A.bw(f.ga2W(),e)
d.D(0,A.O(new A.a7(Date.now(),0,!1)))
x=A.x(d,A.G(d).c)
C.c.cz(x,new B.caS())
d=i.d
d.toString
w=f.a2V(d)
v=new A.n(w,new B.caT(),A.z(w).i("n<1>")).gt(0)
u=C.c.ci(w,0,new B.caU(),e)
t=w.length===0
s=new B.caR(a0,g)
e=y.u
d=A.c([],e)
for(r=x.length,q=g.r,p=g.f,o=0;o<x.length;x.length===r||(0,A.p)(x),++o){n=x[o]
m=new A.bp(20,20)
l=new A.cB(n===i.d?p:q.Z(0.4),1,C.ai,-1)
k=n===i.d
j=k?p:q
k=k?C.F:C.L
d.push(new A.ak(D.alz,new A.dB(A.cc(h,A.K(""+n,h,h,h,h,h,new A.a2(!0,j,h,h,h,h,16,k,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h),h,h),C.y,h,h,new A.cs(h,h,new A.hd(l,l,l,l),new A.eE(m,m,m,m),h,h,C.aj),h,h,h,h,D.amg,h,h,h),new B.caV(i,n),26,1.03,h),h))}d=A.jy(A.aG(d,C.l,h,C.k,C.m),C.t,h,h,h,!1,C.bC)
if(t)r=A.j("In {0} gibt es noch keine steuerrelevanten Buchungen. Beim Buchen tippst du auf den Notizzettel und dann auf \u201e\xa7 Steuer\u201c.",[i.d])
else{r=w.length
m=A.ra(r,A.j("Buchung",C.d),A.j("Buchungen",C.d))
k=u>0?"+":""
k=A.j("Summe {0}",[A.dD(k+A.cO(u,h),h)])
k=A.C(k," ","\xa0")
r=A.j("{0} {1}, {2} mit Beleg \xb7 {3}",[r,m,v,A.C(k,"-\u20ac","-\u2060\u20ac")])}p=A.c([d,C.d1,A.K(r,h,h,h,h,h,A.L(h,h,p,h,h,h,h,h,h,h,h,16,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e)
d=!t
if(d)C.c.C(p,A.c([C.d8,A.K(A.j("Die Liste ist nach Datum und Uhrzeit sortiert, mit Notiz. Die Fotos hei\xdfen wie Datum und Buchung, z.\xa0B. 2026-03-14_15-32_Handwerker_45,00.jpg.",C.d),h,h,h,h,h,A.L(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e))
p.push(C.bh)
p.push(A.K(A.j("Das Foto dient dir als Nachweis. Es ersetzt keine Pflicht, Originale aufzubewahren, falls du eine hast.",C.d),h,h,h,h,h,A.L(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h))
r=A.av(p,C.af,h,C.k,C.D)
if(t)q=A.j("Als ZIP sichern",C.d)
else q=i.f==null?A.j("Wird vorbereitet \u2026",C.d):A.j("Als ZIP sichern (Liste + Fotos)",C.d)
q=s.$3(D.bhE,q,!d||i.f==null?h:i.gb3r())
p=A.j("Liste kopieren",C.d)
return A.av(A.c([new A.hj(r,28,D.amm,h),C.bh,new A.hj(A.av(A.c([q,C.mJ,s.$3(C.Hh,p,t?h:i.gaFM())],e),C.l,h,C.k,C.D),28,C.a0,h)],e),C.bV,h,C.k,C.D)}}
var z=a.updateTypes(["~()","Eq(M)"])
B.cO4.prototype={
$1(d){return new B.Eq(this.a,null)},
$S:z+1}
B.caM.prototype={
$0(){var x=this.a
x.e=this.b
x.f=null},
$S:1}
B.caN.prototype={
$0(){return this.a.f=this.b},
$S:1}
B.caO.prototype={
$1(d){var x
if(d!=null&&this.a.c!=null){x=this.a.c
x.toString
A.fo(x,A.j("Steuerbelege gesichert.",C.d))}},
$S:487}
B.caP.prototype={
$1(d){var x=this.a.c
if(x!=null)A.fo(x,A.j("Speichern hat nicht geklappt.",C.d))},
$S:34}
B.caS.prototype={
$2(d,e){return C.e.bs(e,d)},
$S:23}
B.caT.prototype={
$1(d){return d.z},
$S:22}
B.caU.prototype={
$2(d,e){return d+e.b},
$S:108}
B.caR.prototype={
$3(d,e,f){var x=null,w=A.es(this.a),v=f==null,u=this.b,t=A.aB(d,v?u.r:u.f,x,x,x,x)
return new A.dB(new A.a9(x,w,A.aG(A.c([C.fb,t,C.d0,A.b1(A.K(e,x,x,x,x,x,A.L(x,x,v?u.r:u.f,x,x,x,x,x,x,x,x,17,x,x,C.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),1,x)],y.u),C.l,x,C.k,C.m),x),f,26,1.03,x)},
$S:1154}
B.caV.prototype={
$0(){var x=this.b,w=this.a
if(x===w.d)return
A.bo()
A.aP(0)
w.R(new B.caQ(w,x))
w.F4()},
$S:1}
B.caQ.prototype={
$0(){return this.a.d=this.b},
$S:1};(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.a_B.prototype,"gb3r","b3s",0)
x(w,"gaFM","aFN",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.iP,[B.cO4,B.caO,B.caP,B.caT,B.caR])
w(B.Eq,A.aj)
w(B.a_B,A.ao)
x(A.mL,[B.caM,B.caN,B.caV,B.caQ])
x(A.lf,[B.caS,B.caU])})()
A.u5(b.typeUniverse,JSON.parse('{"Eq":{"aj":[],"k":[]},"a_B":{"ao":["Eq"]}}'))
var y={s:A.a6("oy"),F:A.a6("F<kD>"),u:A.a6("F<k>"),c:A.a6("cu"),D:A.a6("vX"),w:A.a6("i"),e:A.a6("l"),v:A.a6("~")};(function constants(){D.alz=new A.ae(0,0,8,0)
D.amg=new A.ae(16,8,16,8)
D.amm=new A.ae(18,20,18,16)
D.bhE=new A.a(983841,"MaterialIcons",!1)})()};
(a=>{a["V/WxsaSHexjNS6iRFYpK6vzsWn4="]=a.current})($__dart_deferred_initializers__);