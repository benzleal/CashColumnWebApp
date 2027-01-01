((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,B,C={
doR(d,e){var x=null
return A.fc(x,x,!0,x,x,new C.cVO(e),x,d,!0,!1,x,!0,!1,28,x,A.i("Steuerbelege exportieren",B.d),!0,y.v)},
cVO:function cVO(d){this.a=d},
F6:function F6(d,e){this.c=d
this.a=e},
a0P:function a0P(){var _=this
_.d=null
_.e=""
_.f=null
_.w=_.r=0
_.c=_.a=null},
chB:function chB(d,e){this.a=d
this.b=e},
chC:function chC(d,e,f){this.a=d
this.b=e
this.c=f},
chD:function chD(d){this.a=d},
chE:function chE(d){this.a=d},
chH:function chH(){},
chI:function chI(){},
chJ:function chJ(){},
chG:function chG(d,e){this.a=d
this.b=e},
chK:function chK(d,e){this.a=d
this.b=e},
chF:function chF(d,e){this.a=d
this.b=e}},D,E
A=c[0]
B=c[2]
C=a.updateHolder(c[4],C)
D=c[49]
E=c[22]
C.F6.prototype={
ah(){return new C.a0P()}}
C.a0P.prototype={
dl(){var x,w,v,u=this
u.f4()
if(u.d==null){x=u.c.aY(y.D).f.ga4h()
w=A.L(new A.a_(Date.now(),0,!1))
v=u.a.c
if(v==null)v=x.length===0||B.b.j(x,w)?w:B.b.gE(x)
u.d=v
u.FU()}},
FU(){return this.b_R()},
b_R(){var x=0,w=A.S(y.v),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$FU=A.O(function(d,e){if(d===1)return A.P(e,w)
for(;;)switch(x){case 0:i={}
h=u.c.aY(y.D).f
g=++u.w
f=u.d
f.toString
t=h.a4g(f)
s=h.atK(t)
r=h.bnf(t,s)
u.O(new C.chB(u,r))
if(t.length===0){x=1
break}q=A.i("Steuer-{0}",[u.d])
p=new E.AV(A.d([],y.F),A.D(y.w,y.e))
o=B.bg.cr("\ufeff"+r)
p.D(0,E.e4o(A.i("{0}/Steuerliste-{1}.csv",[q,u.d]),o))
i.a=0
f=t.length,n=0
case 3:if(!(n<t.length)){x=5
break}m=t[n].a
l=s.h(0,m)
if(l==null){x=4
break}x=6
return A.B(A.yW(m),$async$FU)
case 6:k=e
if(k!=null){m=new E.kQ(A.i("{0}/Belege/{1}",[q,l]),420,B.e.a6(Date.now(),1000),0,!0)
m.ax=new E.o1(k)
m.at=new E.o1(k)
m.ay=k.length
p.D(0,m)}else ++i.a
case 4:t.length===f||(0,A.p)(t),++n
x=3
break
case 5:j=new Uint8Array(A.e9(E.d3t().C5(p)))
if(u.c!=null&&g===u.w)u.O(new C.chC(i,u,j))
case 1:return A.Q(v,w)}})
return A.R($async$FU,w)},
b6U(){var x,w=this,v=w.f
if(v==null)return
A.eP()
A.aH(2)
x=A.i("CashColumn-Steuer-{0}.zip",[w.d])
A.d14(v,A.i("Steuerbelege sichern",B.d),x,"application/zip").dd(new C.chD(w),y.c).j4(new C.chE(w))},
aIm(){A.b6()
A.aH(0)
A.GA(new A.xH(this.e))
var x=this.c
x.toString
A.fk(x,A.i("Liste kopiert. F\xfcg sie in dein Steuerprogramm, Excel oder eine KI ein.",B.d),100,null)},
K(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=a0.J(y.s).f,f=a0.J(y.D).f,e=y.e,d=A.bv(f.ga4h(),e)
d.D(0,A.L(new A.a_(Date.now(),0,!1)))
x=A.x(d,A.G(d).c)
B.b.cf(x,new C.chH())
d=i.d
d.toString
w=f.a4g(d)
v=new A.o(w,new C.chI(),A.A(w).i("o<1>")).gt(0)
u=B.b.cd(w,0,new C.chJ(),e)
t=w.length===0
s=new C.chG(a0,g)
e=y.u
d=A.d([],e)
for(r=x.length,q=g.r,p=g.f,o=0;o<x.length;x.length===r||(0,A.p)(x),++o){n=x[o]
m=new A.bt(20,20)
l=new A.cR(n===i.d?p:q.T(0.4),1,B.al,-1)
k=n===i.d
j=k?p:q
k=k?B.C:B.Q
d.push(new A.ag(D.aoW,new A.dS(A.ca(h,A.J(""+n,h,h,h,h,h,new A.a6(!0,j,h,h,h,h,16,k,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h),h,h),B.A,h,h,new A.cx(h,h,new A.hH(l,l,l,l),new A.eN(m,m,m,m),h,h,B.aj),h,h,h,h,D.apF,h,h,h),new C.chK(i,n),h,26,1.03,h),h))}d=A.js(A.aI(d,B.l,h,B.k,B.m,h),B.t,h,h,h,!1,B.bG)
if(t)r=A.i("In {0} gibt es noch keine steuerrelevanten Buchungen. Beim Buchen tippst du auf den Notizzettel und dann auf \u201e\xa7 Steuer\u201c.",[i.d])
else{r=w.length
m=A.nM(r,A.i("Buchung",B.d),A.i("Buchungen",B.d))
k=u>0?"+":""
k=A.i("Summe {0}",[A.d2(k+A.cs(u,h),h)])
k=A.C(k," ","\xa0")
r=A.i("{0} {1}, {2} mit Beleg \xb7 {3}",[r,m,v,A.C(k,"-\u20ac","-\u2060\u20ac")])}p=A.d([d,B.d3,A.J(r,h,h,h,h,h,A.M(h,h,p,h,h,h,h,h,h,h,h,16,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e)
d=i.r
if(d>0)B.b.C(p,A.d([B.dc,A.J(A.i("Fehlende Fotos: {0}",[d]),h,h,h,h,h,A.M(h,h,g.go,h,h,h,h,h,h,h,h,16,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e))
d=!t
if(d)B.b.C(p,A.d([B.dc,A.J(A.i("Die Liste ist nach Datum und Uhrzeit sortiert, mit Notiz. Die Fotos hei\xdfen wie Datum und Buchung, z.\xa0B. 2026-03-14_15-32_Handwerker_45,00.jpg.",B.d),h,h,h,h,h,A.M(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e))
p.push(B.bw)
p.push(A.J(A.i("Das Foto dient dir als Nachweis. Es ersetzt keine Pflicht, Originale aufzubewahren, falls du eine hast.",B.d),h,h,h,h,h,A.M(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h))
r=A.av(p,B.af,h,B.k,B.E)
if(t)q=A.i("Als ZIP sichern",B.d)
else q=i.f==null?A.i("Wird vorbereitet \u2026",B.d):A.i("Als ZIP sichern (Liste + Fotos)",B.d)
q=s.$3(D.bl6,q,!d||i.f==null?h:i.gb6T())
p=A.i("Liste kopieren",B.d)
return A.av(A.d([new A.fW(r,28,D.apL,h),B.bw,new A.fW(A.av(A.d([q,B.mT,s.$3(B.I9,p,t?h:i.gaIl())],e),B.l,h,B.k,B.E),28,B.Y,h)],e),B.bZ,h,B.k,B.E)}}
var z=a.updateTypes(["~()","F6(N)"])
C.cVO.prototype={
$1(d){return new C.F6(this.a,null)},
$S:z+1}
C.chB.prototype={
$0(){var x=this.a
x.e=this.b
x.f=null
x.r=0},
$S:1}
C.chC.prototype={
$0(){var x=this.b
x.f=this.c
x.r=this.a.a},
$S:1}
C.chD.prototype={
$1(d){var x
if(d!=null&&this.a.c!=null){x=this.a.c
x.toString
A.fk(x,A.i("Steuerbelege gesichert.",B.d),100,null)}},
$S:244}
C.chE.prototype={
$1(d){var x=this.a.c
if(x!=null)A.fk(x,A.i("Speichern hat nicht geklappt.",B.d),100,null)},
$S:34}
C.chH.prototype={
$2(d,e){return B.e.bj(e,d)},
$S:20}
C.chI.prototype={
$1(d){return d.z},
$S:16}
C.chJ.prototype={
$2(d,e){return d+e.b},
$S:109}
C.chG.prototype={
$3(d,e,f){var x=null,w=A.e5(this.a),v=f==null,u=this.b,t=A.aA(d,v?u.r:u.f,x,x,x,x)
return new A.dS(new A.a7(x,w,A.aI(A.d([B.li,t,B.db,A.b5(A.J(e,x,x,x,x,x,A.M(x,x,v?u.r:u.f,x,x,x,x,x,x,x,x,17,x,x,B.C,x,x,!0,x,x,x,x,x,x,x,x),x,x),1,x)],y.u),B.l,x,B.k,B.m,x),x),f,x,26,1.03,x)},
$S:1222}
C.chK.prototype={
$0(){var x=this.b,w=this.a
if(x===w.d)return
A.b6()
A.aH(0)
w.O(new C.chF(w,x))
w.FU()},
$S:1}
C.chF.prototype={
$0(){return this.a.d=this.b},
$S:1};(function installTearOffs(){var x=a._instance_0u
var w
x(w=C.a0P.prototype,"gb6T","b6U",0)
x(w,"gaIl","aIm",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.j_,[C.cVO,C.chD,C.chE,C.chI,C.chG])
w(C.F6,A.ai)
w(C.a0P,A.ap)
x(A.mY,[C.chB,C.chC,C.chK,C.chF])
x(A.lt,[C.chH,C.chJ])})()
A.uw(b.typeUniverse,JSON.parse('{"F6":{"ai":[],"l":[]},"a0P":{"ap":["F6"]}}'))
var y={s:A.a4("oS"),F:A.a4("F<kQ>"),u:A.a4("F<l>"),c:A.a4("cG"),D:A.a4("wm"),w:A.a4("j"),e:A.a4("k"),v:A.a4("~")};(function constants(){D.aoW=new A.ae(0,0,8,0)
D.apF=new A.ae(16,8,16,8)
D.apL=new A.ae(18,20,18,16)
D.bl6=new A.a(983841,"MaterialIcons",!1)})()};
(a=>{a["3cit9lA691yAh0jKI3OhqZGOqZA="]=a.current})($__dart_deferred_initializers__);