((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,B,C={
dqY(d,e){var x=null
return A.f2(x,x,!0,x,x,new C.cXK(e),x,d,!0,!1,x,!0,!1,28,x,A.h("Steuerbelege exportieren",B.d),!0,y.v)},
cXK:function cXK(d){this.a=d},
Fm:function Fm(d,e){this.c=d
this.a=e},
a1n:function a1n(){var _=this
_.d=null
_.e=""
_.f=null
_.w=_.r=0
_.c=_.a=null},
cjl:function cjl(d,e){this.a=d
this.b=e},
cjm:function cjm(d,e,f){this.a=d
this.b=e
this.c=f},
cjn:function cjn(d){this.a=d},
cjo:function cjo(d){this.a=d},
cjr:function cjr(){},
cjs:function cjs(){},
cjt:function cjt(){},
cjq:function cjq(d,e){this.a=d
this.b=e},
cju:function cju(d,e){this.a=d
this.b=e},
cjp:function cjp(d,e){this.a=d
this.b=e}},D,E
A=c[0]
B=c[2]
C=a.updateHolder(c[4],C)
D=c[49]
E=c[22]
C.Fm.prototype={
ah(){return new C.a1n()}}
C.a1n.prototype={
di(){var x,w,v,u=this
u.eO()
if(u.d==null){x=u.c.aW(y.D).f.ga4M()
w=A.C(new A.Z(Date.now(),0,!1))
v=u.a.c
if(v==null)v=x.length===0||B.a.j(x,w)?w:B.a.gD(x)
u.d=v
u.G9()}},
G9(){return this.b0Y()},
b0Y(){var x=0,w=A.S(y.v),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$G9=A.O(function(d,e){if(d===1)return A.P(e,w)
for(;;)switch(x){case 0:i={}
h=u.c.aW(y.D).f
g=++u.w
f=u.d
f.toString
t=h.a4L(f)
s=h.auD(t)
r=h.boD(t,s)
u.N(new C.cjl(u,r))
if(t.length===0){x=1
break}q=A.h("Steuer-{0}",[u.d])
p=new E.B6(A.d([],y.F),A.E(y.w,y.e))
o=B.be.co("\ufeff"+r)
p.B(0,E.e6v(A.h("{0}/Steuerliste-{1}.csv",[q,u.d]),o))
i.a=0
f=t.length,n=0
case 3:if(!(n<t.length)){x=5
break}m=t[n].a
l=s.h(0,m)
if(l==null){x=4
break}x=6
return A.z(A.z4(m),$async$G9)
case 6:k=e
if(k!=null){m=new E.kU(A.h("{0}/Belege/{1}",[q,l]),420,B.e.a7(Date.now(),1000),0,!0)
m.ax=new E.o9(k)
m.at=new E.o9(k)
m.ay=k.length
p.B(0,m)}else ++i.a
case 4:t.length===f||(0,A.p)(t),++n
x=3
break
case 5:j=new Uint8Array(A.e3(E.d5t().Ci(p)))
if(u.c!=null&&g===u.w)u.N(new C.cjm(i,u,j))
case 1:return A.Q(v,w)}})
return A.R($async$G9,w)},
b81(){var x,w=this,v=w.f
if(v==null)return
A.aJ(3,A.ik(),2)
x=A.h("CashColumn-Steuer-{0}.zip",[w.d])
A.d33(v,A.h("Steuerbelege sichern",B.d),x,"application/zip").de(new C.cjn(w),y.c).j6(new C.cjo(w))},
aJd(){A.aJ(0,A.b8(),null)
A.GP(new A.xO(this.e))
var x=this.c
x.toString
A.fY(x,A.h("Liste kopiert. F\xfcg sie in dein Steuerprogramm, Excel oder eine KI ein.",B.d),100,null)},
J(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=a0.I(y.s).f,f=a0.I(y.D).f,e=y.e,d=A.bu(f.ga4M(),e)
d.B(0,A.C(new A.Z(Date.now(),0,!1)))
x=A.y(d,A.J(d).c)
B.a.cc(x,new C.cjr())
d=i.d
d.toString
w=f.a4L(d)
v=new A.k(w,new C.cjs(),A.r(w).i("k<1>")).gC(0)
u=B.a.ca(w,0,new C.cjt(),e)
t=w.length===0
s=new C.cjq(a0,g)
e=y.u
d=A.d([],e)
for(r=x.length,q=g.r,p=g.f,o=0;o<x.length;x.length===r||(0,A.p)(x),++o){n=x[o]
m=new A.b_(20,20)
l=new A.cR(n===i.d?p:q.L(0.4),1,B.am,-1)
k=n===i.d
j=k?p:q
k=k?B.H:B.Q
d.push(new A.ae(D.aqJ,new A.dS(A.c8(h,A.H(""+n,h,h,h,h,h,new A.a5(!0,j,h,h,h,h,16,k,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h),h,h),B.F,h,h,new A.ct(h,h,new A.hc(l,l,l,l),new A.eI(m,m,m,m),h,h,B.aj),h,h,h,h,D.arv,h,h,h),new C.cju(i,n),h,26,1.03,h),h))}d=A.jr(A.aI(d,B.l,h,B.k,B.m,h),B.t,h,h,h,!1,B.bH)
if(t)r=A.h("In {0} gibt es noch keine steuerrelevanten Buchungen. Beim Buchen tippst du auf den Notizzettel und dann auf \u201e\xa7 Steuer\u201c.",[i.d])
else{r=w.length
m=A.mQ(r,A.h("Buchung",B.d),A.h("Buchungen",B.d))
k=u>0?"+":""
k=A.h("Summe {0}",[A.cY(k+A.cp(u,h),h)])
k=A.D(k," ","\xa0")
r=A.h("{0} {1}, {2} mit Beleg \xb7 {3}",[r,m,v,A.D(k,"-\u20ac","-\u2060\u20ac")])}p=A.d([d,B.d3,A.H(r,h,h,h,h,h,A.N(h,h,p,h,h,h,h,h,h,h,h,16,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e)
d=i.r
if(d>0)B.a.A(p,A.d([B.d4,A.H(A.h("Fehlende Fotos: {0}",[d]),h,h,h,h,h,A.N(h,h,g.fy,h,h,h,h,h,h,h,h,16,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e))
d=!t
if(d)B.a.A(p,A.d([B.d4,A.H(A.h("Die Liste ist nach Datum und Uhrzeit sortiert, mit Notiz. Die Fotos hei\xdfen wie Datum und Buchung, z.\xa0B. 2026-03-14_15-32_Handwerker_45,00.jpg.",B.d),h,h,h,h,h,A.N(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e))
p.push(B.bq)
p.push(A.H(A.h("Das Foto dient dir als Nachweis. Es ersetzt keine Pflicht, Originale aufzubewahren, falls du eine hast.",B.d),h,h,h,h,h,A.N(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h))
r=A.as(p,B.af,h,B.k,B.I)
if(t)q=A.h("Als ZIP sichern",B.d)
else q=i.f==null?A.h("Wird vorbereitet \u2026",B.d):A.h("Als ZIP sichern (Liste + Fotos)",B.d)
q=s.$3(D.bmW,q,!d||i.f==null?h:i.gb80())
p=A.h("Liste kopieren",B.d)
return A.as(A.d([new A.fs(r,28,D.arC,h),B.bq,new A.fs(A.as(A.d([q,B.mZ,s.$3(B.Iz,p,t?h:i.gaJc())],e),B.l,h,B.k,B.I),28,B.a1,h)],e),B.c0,h,B.k,B.I)}}
var z=a.updateTypes(["~()","Fm(T)"])
C.cXK.prototype={
$1(d){return new C.Fm(this.a,null)},
$S:z+1}
C.cjl.prototype={
$0(){var x=this.a
x.e=this.b
x.f=null
x.r=0},
$S:1}
C.cjm.prototype={
$0(){var x=this.b
x.f=this.c
x.r=this.a.a},
$S:1}
C.cjn.prototype={
$1(d){var x
if(d!=null&&this.a.c!=null){x=this.a.c
x.toString
A.fY(x,A.h("Steuerbelege gesichert.",B.d),100,null)}},
$S:248}
C.cjo.prototype={
$1(d){var x=this.a.c
if(x!=null)A.fY(x,A.h("Speichern hat nicht geklappt.",B.d),100,null)},
$S:35}
C.cjr.prototype={
$2(d,e){return B.e.bh(e,d)},
$S:20}
C.cjs.prototype={
$1(d){return d.as},
$S:14}
C.cjt.prototype={
$2(d,e){return d+e.b},
$S:123}
C.cjq.prototype={
$3(d,e,f){var x=null,w=A.e5(this.a),v=f==null,u=this.b,t=A.aA(d,v?u.r:u.f,x,x,x,x)
return new A.dS(new A.a6(x,w,A.aI(A.d([B.ln,t,B.dd,A.b7(A.H(e,x,x,x,x,x,A.N(x,x,v?u.r:u.f,x,x,x,x,x,x,x,x,17,x,x,B.H,x,x,!0,x,x,x,x,x,x,x,x),x,x),1,x)],y.u),B.l,x,B.k,B.m,x),x),f,x,26,1.03,x)},
$S:1238}
C.cju.prototype={
$0(){var x=this.b,w=this.a
if(x===w.d)return
A.aJ(0,A.b8(),null)
w.N(new C.cjp(w,x))
w.G9()},
$S:1}
C.cjp.prototype={
$0(){return this.a.d=this.b},
$S:1};(function installTearOffs(){var x=a._instance_0u
var w
x(w=C.a1n.prototype,"gb80","b81",0)
x(w,"gaJc","aJd",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.j3,[C.cXK,C.cjn,C.cjo,C.cjs,C.cjq])
w(C.Fm,A.ag)
w(C.a1n,A.ao)
x(A.n2,[C.cjl,C.cjm,C.cju,C.cjp])
x(A.lw,[C.cjr,C.cjt])})()
A.uH(b.typeUniverse,JSON.parse('{"Fm":{"ag":[],"n":[]},"a1n":{"ao":["Fm"]}}'))
var y={s:A.a3("oX"),F:A.a3("G<kU>"),u:A.a3("G<n>"),c:A.a3("cF"),D:A.a3("wu"),w:A.a3("j"),e:A.a3("m"),v:A.a3("~")};(function constants(){D.aqJ=new A.ad(0,0,8,0)
D.arv=new A.ad(16,8,16,8)
D.arC=new A.ad(18,20,18,16)
D.bmW=new A.a(983841,"MaterialIcons",!1)})()};
(a=>{a["DNU/b8UcZrjogVc0whX0dMsQ42w="]=a.current})($__dart_deferred_initializers__);