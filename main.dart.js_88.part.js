((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,B,C={
dpY(d,e){var x=null
return A.f1(x,x,!0,x,x,new C.cWS(e),x,d,!0,!1,x,!0,!1,28,x,A.h("Steuerbelege exportieren",B.d),!0,y.v)},
cWS:function cWS(d){this.a=d},
Fh:function Fh(d,e){this.c=d
this.a=e},
a15:function a15(){var _=this
_.d=null
_.e=""
_.f=null
_.w=_.r=0
_.c=_.a=null},
ciy:function ciy(d,e){this.a=d
this.b=e},
ciz:function ciz(d,e,f){this.a=d
this.b=e
this.c=f},
ciA:function ciA(d){this.a=d},
ciB:function ciB(d){this.a=d},
ciE:function ciE(){},
ciF:function ciF(){},
ciG:function ciG(){},
ciD:function ciD(d,e){this.a=d
this.b=e},
ciH:function ciH(d,e){this.a=d
this.b=e},
ciC:function ciC(d,e){this.a=d
this.b=e}},D,E
A=c[0]
B=c[2]
C=a.updateHolder(c[4],C)
D=c[49]
E=c[22]
C.Fh.prototype={
aj(){return new C.a15()}}
C.a15.prototype={
dm(){var x,w,v,u=this
u.f4()
if(u.d==null){x=u.c.aZ(y.D).f.ga4H()
w=A.C(new A.Z(Date.now(),0,!1))
v=u.a.c
if(v==null)v=x.length===0||B.a.j(x,w)?w:B.a.gD(x)
u.d=v
u.G8()}},
G8(){return this.b0y()},
b0y(){var x=0,w=A.S(y.v),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$G8=A.O(function(d,e){if(d===1)return A.P(e,w)
for(;;)switch(x){case 0:i={}
h=u.c.aZ(y.D).f
g=++u.w
f=u.d
f.toString
t=h.a4G(f)
s=h.auh(t)
r=h.boc(t,s)
u.N(new C.ciy(u,r))
if(t.length===0){x=1
break}q=A.h("Steuer-{0}",[u.d])
p=new E.B2(A.d([],y.F),A.D(y.w,y.e))
o=B.be.cn("\ufeff"+r)
p.B(0,E.e5v(A.h("{0}/Steuerliste-{1}.csv",[q,u.d]),o))
i.a=0
f=t.length,n=0
case 3:if(!(n<t.length)){x=5
break}m=t[n].a
l=s.h(0,m)
if(l==null){x=4
break}x=6
return A.z(A.z2(m),$async$G8)
case 6:k=e
if(k!=null){m=new E.kS(A.h("{0}/Belege/{1}",[q,l]),420,B.e.a7(Date.now(),1000),0,!0)
m.ax=new E.o6(k)
m.at=new E.o6(k)
m.ay=k.length
p.B(0,m)}else ++i.a
case 4:t.length===f||(0,A.p)(t),++n
x=3
break
case 5:j=new Uint8Array(A.e1(E.d4y().Cj(p)))
if(u.c!=null&&g===u.w)u.N(new C.ciz(i,u,j))
case 1:return A.Q(v,w)}})
return A.R($async$G8,w)},
b7D(){var x,w=this,v=w.f
if(v==null)return
A.aH(3,A.il(),2)
x=A.h("CashColumn-Steuer-{0}.zip",[w.d])
A.d2a(v,A.h("Steuerbelege sichern",B.d),x,"application/zip").de(new C.ciA(w),y.c).j5(new C.ciB(w))},
aIQ(){A.aH(0,A.b8(),null)
A.GJ(new A.xM(this.e))
var x=this.c
x.toString
A.fY(x,A.h("Liste kopiert. F\xfcg sie in dein Steuerprogramm, Excel oder eine KI ein.",B.d),100,null)},
K(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=a0.H(y.s).f,f=a0.H(y.D).f,e=y.e,d=A.bt(f.ga4H(),e)
d.B(0,A.C(new A.Z(Date.now(),0,!1)))
x=A.y(d,A.J(d).c)
B.a.cb(x,new C.ciE())
d=i.d
d.toString
w=f.a4G(d)
v=new A.k(w,new C.ciF(),A.r(w).i("k<1>")).gC(0)
u=B.a.ca(w,0,new C.ciG(),e)
t=w.length===0
s=new C.ciD(a0,g)
e=y.u
d=A.d([],e)
for(r=x.length,q=g.r,p=g.f,o=0;o<x.length;x.length===r||(0,A.p)(x),++o){n=x[o]
m=new A.aY(20,20)
l=new A.cR(n===i.d?p:q.J(0.4),1,B.al,-1)
k=n===i.d
j=k?p:q
k=k?B.H:B.Q
d.push(new A.ae(D.aqG,new A.dR(A.c9(h,A.I(""+n,h,h,h,h,h,new A.a5(!0,j,h,h,h,h,16,k,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h),h,h),B.F,h,h,new A.cv(h,h,new A.hD(l,l,l,l),new A.eM(m,m,m,m),h,h,B.ak),h,h,h,h,D.arp,h,h,h),new C.ciH(i,n),h,26,1.03,h),h))}d=A.js(A.aJ(d,B.l,h,B.k,B.n,h),B.t,h,h,h,!1,B.bH)
if(t)r=A.h("In {0} gibt es noch keine steuerrelevanten Buchungen. Beim Buchen tippst du auf den Notizzettel und dann auf \u201e\xa7 Steuer\u201c.",[i.d])
else{r=w.length
m=A.mQ(r,A.h("Buchung",B.d),A.h("Buchungen",B.d))
k=u>0?"+":""
k=A.h("Summe {0}",[A.d2(k+A.cq(u,h),h)])
k=A.E(k," ","\xa0")
r=A.h("{0} {1}, {2} mit Beleg \xb7 {3}",[r,m,v,A.E(k,"-\u20ac","-\u2060\u20ac")])}p=A.d([d,B.d3,A.I(r,h,h,h,h,h,A.M(h,h,p,h,h,h,h,h,h,h,h,16,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e)
d=i.r
if(d>0)B.a.A(p,A.d([B.dc,A.I(A.h("Fehlende Fotos: {0}",[d]),h,h,h,h,h,A.M(h,h,g.go,h,h,h,h,h,h,h,h,16,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e))
d=!t
if(d)B.a.A(p,A.d([B.dc,A.I(A.h("Die Liste ist nach Datum und Uhrzeit sortiert, mit Notiz. Die Fotos hei\xdfen wie Datum und Buchung, z.\xa0B. 2026-03-14_15-32_Handwerker_45,00.jpg.",B.d),h,h,h,h,h,A.M(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e))
p.push(B.bo)
p.push(A.I(A.h("Das Foto dient dir als Nachweis. Es ersetzt keine Pflicht, Originale aufzubewahren, falls du eine hast.",B.d),h,h,h,h,h,A.M(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h))
r=A.as(p,B.ag,h,B.k,B.J)
if(t)q=A.h("Als ZIP sichern",B.d)
else q=i.f==null?A.h("Wird vorbereitet \u2026",B.d):A.h("Als ZIP sichern (Liste + Fotos)",B.d)
q=s.$3(D.bmQ,q,!d||i.f==null?h:i.gb7C())
p=A.h("Liste kopieren",B.d)
return A.as(A.d([new A.fs(r,28,D.arv,h),B.bo,new A.fs(A.as(A.d([q,B.mW,s.$3(B.Iv,p,t?h:i.gaIP())],e),B.l,h,B.k,B.J),28,B.a0,h)],e),B.c_,h,B.k,B.J)}}
var z=a.updateTypes(["~()","Fh(T)"])
C.cWS.prototype={
$1(d){return new C.Fh(this.a,null)},
$S:z+1}
C.ciy.prototype={
$0(){var x=this.a
x.e=this.b
x.f=null
x.r=0},
$S:1}
C.ciz.prototype={
$0(){var x=this.b
x.f=this.c
x.r=this.a.a},
$S:1}
C.ciA.prototype={
$1(d){var x
if(d!=null&&this.a.c!=null){x=this.a.c
x.toString
A.fY(x,A.h("Steuerbelege gesichert.",B.d),100,null)}},
$S:270}
C.ciB.prototype={
$1(d){var x=this.a.c
if(x!=null)A.fY(x,A.h("Speichern hat nicht geklappt.",B.d),100,null)},
$S:34}
C.ciE.prototype={
$2(d,e){return B.e.bi(e,d)},
$S:19}
C.ciF.prototype={
$1(d){return d.as},
$S:14}
C.ciG.prototype={
$2(d,e){return d+e.b},
$S:121}
C.ciD.prototype={
$3(d,e,f){var x=null,w=A.e3(this.a),v=f==null,u=this.b,t=A.aB(d,v?u.r:u.f,x,x,x,x)
return new A.dR(new A.a6(x,w,A.aJ(A.d([B.lm,t,B.db,A.b5(A.I(e,x,x,x,x,x,A.M(x,x,v?u.r:u.f,x,x,x,x,x,x,x,x,17,x,x,B.H,x,x,!0,x,x,x,x,x,x,x,x),x,x),1,x)],y.u),B.l,x,B.k,B.n,x),x),f,x,26,1.03,x)},
$S:1234}
C.ciH.prototype={
$0(){var x=this.b,w=this.a
if(x===w.d)return
A.aH(0,A.b8(),null)
w.N(new C.ciC(w,x))
w.G8()},
$S:1}
C.ciC.prototype={
$0(){return this.a.d=this.b},
$S:1};(function installTearOffs(){var x=a._instance_0u
var w
x(w=C.a15.prototype,"gb7C","b7D",0)
x(w,"gaIP","aIQ",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.j2,[C.cWS,C.ciA,C.ciB,C.ciF,C.ciD])
w(C.Fh,A.ah)
w(C.a15,A.ao)
x(A.n2,[C.ciy,C.ciz,C.ciH,C.ciC])
x(A.lu,[C.ciE,C.ciG])})()
A.uG(b.typeUniverse,JSON.parse('{"Fh":{"ah":[],"n":[]},"a15":{"ao":["Fh"]}}'))
var y={s:A.a3("oS"),F:A.a3("G<kS>"),u:A.a3("G<n>"),c:A.a3("cE"),D:A.a3("wt"),w:A.a3("j"),e:A.a3("m"),v:A.a3("~")};(function constants(){D.aqG=new A.ad(0,0,8,0)
D.arp=new A.ad(16,8,16,8)
D.arv=new A.ad(18,20,18,16)
D.bmQ=new A.a(983841,"MaterialIcons",!1)})()};
(a=>{a["CkaRpWZXNcoa96uMLCrw6U4V20o="]=a.current})($__dart_deferred_initializers__);