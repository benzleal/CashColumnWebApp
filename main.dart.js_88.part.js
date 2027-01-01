((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,B,C={
dpt(d,e){var x=null
return A.fc(x,x,!0,x,x,new C.cWp(e),x,d,!0,!1,x,!0,!1,28,x,A.h("Steuerbelege exportieren",B.d),!0,y.v)},
cWp:function cWp(d){this.a=d},
Fe:function Fe(d,e){this.c=d
this.a=e},
a10:function a10(){var _=this
_.d=null
_.e=""
_.f=null
_.w=_.r=0
_.c=_.a=null},
cif:function cif(d,e){this.a=d
this.b=e},
cig:function cig(d,e,f){this.a=d
this.b=e
this.c=f},
cih:function cih(d){this.a=d},
cii:function cii(d){this.a=d},
cil:function cil(){},
cim:function cim(){},
cin:function cin(){},
cik:function cik(d,e){this.a=d
this.b=e},
cio:function cio(d,e){this.a=d
this.b=e},
cij:function cij(d,e){this.a=d
this.b=e}},D,E
A=c[0]
B=c[2]
C=a.updateHolder(c[4],C)
D=c[49]
E=c[22]
C.Fe.prototype={
aj(){return new C.a10()}}
C.a10.prototype={
dl(){var x,w,v,u=this
u.f7()
if(u.d==null){x=u.c.b_(y.D).f.ga4A()
w=A.M(new A.Z(Date.now(),0,!1))
v=u.a.c
if(v==null)v=x.length===0||B.b.j(x,w)?w:B.b.gE(x)
u.d=v
u.G4()}},
G4(){return this.b08()},
b08(){var x=0,w=A.R(y.v),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$G4=A.N(function(d,e){if(d===1)return A.O(e,w)
for(;;)switch(x){case 0:i={}
h=u.c.b_(y.D).f
g=++u.w
f=u.d
f.toString
t=h.a4z(f)
s=h.au3(t)
r=h.bnJ(t,s)
u.O(new C.cif(u,r))
if(t.length===0){x=1
break}q=A.h("Steuer-{0}",[u.d])
p=new E.AZ(A.d([],y.F),A.D(y.w,y.e))
o=B.bf.cp("\ufeff"+r)
p.D(0,E.e51(A.h("{0}/Steuerliste-{1}.csv",[q,u.d]),o))
i.a=0
f=t.length,n=0
case 3:if(!(n<t.length)){x=5
break}m=t[n].a
l=s.h(0,m)
if(l==null){x=4
break}x=6
return A.y(A.z0(m),$async$G4)
case 6:k=e
if(k!=null){m=new E.kW(A.h("{0}/Belege/{1}",[q,l]),420,B.e.a8(Date.now(),1000),0,!0)
m.ax=new E.o6(k)
m.at=new E.o6(k)
m.ay=k.length
p.D(0,m)}else ++i.a
case 4:t.length===f||(0,A.p)(t),++n
x=3
break
case 5:j=new Uint8Array(A.e5(E.d43().Cg(p)))
if(u.c!=null&&g===u.w)u.O(new C.cig(i,u,j))
case 1:return A.P(v,w)}})
return A.Q($async$G4,w)},
b7d(){var x,w=this,v=w.f
if(v==null)return
A.aK(3,A.io(),2)
x=A.h("CashColumn-Steuer-{0}.zip",[w.d])
A.d1F(v,A.h("Steuerbelege sichern",B.d),x,"application/zip").dd(new C.cih(w),y.c).j4(new C.cii(w))},
aIB(){A.aK(0,A.ba(),null)
A.GJ(new A.xM(this.e))
var x=this.c
x.toString
A.fI(x,A.h("Liste kopiert. F\xfcg sie in dein Steuerprogramm, Excel oder eine KI ein.",B.d),100,null)},
L(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=a0.I(y.s).f,f=a0.I(y.D).f,e=y.e,d=A.bv(f.ga4A(),e)
d.D(0,A.M(new A.Z(Date.now(),0,!1)))
x=A.x(d,A.G(d).c)
B.b.cf(x,new C.cil())
d=i.d
d.toString
w=f.a4z(d)
v=new A.o(w,new C.cim(),A.B(w).i("o<1>")).gu(0)
u=B.b.cd(w,0,new C.cin(),e)
t=w.length===0
s=new C.cik(a0,g)
e=y.u
d=A.d([],e)
for(r=x.length,q=g.r,p=g.f,o=0;o<x.length;x.length===r||(0,A.p)(x),++o){n=x[o]
m=new A.b0(20,20)
l=new A.cS(n===i.d?p:q.K(0.4),1,B.al,-1)
k=n===i.d
j=k?p:q
k=k?B.H:B.Q
d.push(new A.af(D.aqt,new A.dU(A.cb(h,A.H(""+n,h,h,h,h,h,new A.a6(!0,j,h,h,h,h,16,k,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h),h,h),B.F,h,h,new A.cy(h,h,new A.hF(l,l,l,l),new A.eQ(m,m,m,m),h,h,B.ak),h,h,h,h,D.arc,h,h,h),new C.cio(i,n),h,26,1.03,h),h))}d=A.ju(A.aL(d,B.l,h,B.k,B.n,h),B.t,h,h,h,!1,B.bH)
if(t)r=A.h("In {0} gibt es noch keine steuerrelevanten Buchungen. Beim Buchen tippst du auf den Notizzettel und dann auf \u201e\xa7 Steuer\u201c.",[i.d])
else{r=w.length
m=A.mR(r,A.h("Buchung",B.d),A.h("Buchungen",B.d))
k=u>0?"+":""
k=A.h("Summe {0}",[A.d3(k+A.ct(u,h),h)])
k=A.C(k," ","\xa0")
r=A.h("{0} {1}, {2} mit Beleg \xb7 {3}",[r,m,v,A.C(k,"-\u20ac","-\u2060\u20ac")])}p=A.d([d,B.d3,A.H(r,h,h,h,h,h,A.K(h,h,p,h,h,h,h,h,h,h,h,16,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e)
d=i.r
if(d>0)B.b.C(p,A.d([B.dc,A.H(A.h("Fehlende Fotos: {0}",[d]),h,h,h,h,h,A.K(h,h,g.go,h,h,h,h,h,h,h,h,16,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e))
d=!t
if(d)B.b.C(p,A.d([B.dc,A.H(A.h("Die Liste ist nach Datum und Uhrzeit sortiert, mit Notiz. Die Fotos hei\xdfen wie Datum und Buchung, z.\xa0B. 2026-03-14_15-32_Handwerker_45,00.jpg.",B.d),h,h,h,h,h,A.K(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e))
p.push(B.bp)
p.push(A.H(A.h("Das Foto dient dir als Nachweis. Es ersetzt keine Pflicht, Originale aufzubewahren, falls du eine hast.",B.d),h,h,h,h,h,A.K(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h))
r=A.av(p,B.ag,h,B.k,B.K)
if(t)q=A.h("Als ZIP sichern",B.d)
else q=i.f==null?A.h("Wird vorbereitet \u2026",B.d):A.h("Als ZIP sichern (Liste + Fotos)",B.d)
q=s.$3(D.bmD,q,!d||i.f==null?h:i.gb7c())
p=A.h("Liste kopieren",B.d)
return A.av(A.d([new A.fW(r,28,D.ari,h),B.bp,new A.fW(A.av(A.d([q,B.mX,s.$3(B.Iq,p,t?h:i.gaIA())],e),B.l,h,B.k,B.K),28,B.a0,h)],e),B.c_,h,B.k,B.K)}}
var z=a.updateTypes(["~()","Fe(S)"])
C.cWp.prototype={
$1(d){return new C.Fe(this.a,null)},
$S:z+1}
C.cif.prototype={
$0(){var x=this.a
x.e=this.b
x.f=null
x.r=0},
$S:1}
C.cig.prototype={
$0(){var x=this.b
x.f=this.c
x.r=this.a.a},
$S:1}
C.cih.prototype={
$1(d){var x
if(d!=null&&this.a.c!=null){x=this.a.c
x.toString
A.fI(x,A.h("Steuerbelege gesichert.",B.d),100,null)}},
$S:215}
C.cii.prototype={
$1(d){var x=this.a.c
if(x!=null)A.fI(x,A.h("Speichern hat nicht geklappt.",B.d),100,null)},
$S:35}
C.cil.prototype={
$2(d,e){return B.e.bl(e,d)},
$S:19}
C.cim.prototype={
$1(d){return d.z},
$S:14}
C.cin.prototype={
$2(d,e){return d+e.b},
$S:120}
C.cik.prototype={
$3(d,e,f){var x=null,w=A.e7(this.a),v=f==null,u=this.b,t=A.aC(d,v?u.r:u.f,x,x,x,x)
return new A.dU(new A.a7(x,w,A.aL(A.d([B.ll,t,B.db,A.b7(A.H(e,x,x,x,x,x,A.K(x,x,v?u.r:u.f,x,x,x,x,x,x,x,x,17,x,x,B.H,x,x,!0,x,x,x,x,x,x,x,x),x,x),1,x)],y.u),B.l,x,B.k,B.n,x),x),f,x,26,1.03,x)},
$S:1228}
C.cio.prototype={
$0(){var x=this.b,w=this.a
if(x===w.d)return
A.aK(0,A.ba(),null)
w.O(new C.cij(w,x))
w.G4()},
$S:1}
C.cij.prototype={
$0(){return this.a.d=this.b},
$S:1};(function installTearOffs(){var x=a._instance_0u
var w
x(w=C.a10.prototype,"gb7c","b7d",0)
x(w,"gaIA","aIB",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.j4,[C.cWp,C.cih,C.cii,C.cim,C.cik])
w(C.Fe,A.ai)
w(C.a10,A.ao)
x(A.n2,[C.cif,C.cig,C.cio,C.cij])
x(A.ly,[C.cil,C.cin])})()
A.uD(b.typeUniverse,JSON.parse('{"Fe":{"ai":[],"m":[]},"a10":{"ao":["Fe"]}}'))
var y={s:A.a3("oU"),F:A.a3("F<kW>"),u:A.a3("F<m>"),c:A.a3("cG"),D:A.a3("ws"),w:A.a3("j"),e:A.a3("l"),v:A.a3("~")};(function constants(){D.aqt=new A.ae(0,0,8,0)
D.arc=new A.ae(16,8,16,8)
D.ari=new A.ae(18,20,18,16)
D.bmD=new A.a(983841,"MaterialIcons",!1)})()};
(a=>{a["QsYP/rNKZJusdETw6pAAzNVHRac="]=a.current})($__dart_deferred_initializers__);