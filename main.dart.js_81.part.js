((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
dhJ(d,e){var x=null
return A.fH(x,x,!0,x,x,new B.cPt(e),x,d,!0,!1,x,!0,!1,28,x,A.j("Steuerbelege exportieren",C.d),!0,y.v)},
cPt:function cPt(d){this.a=d},
Ex:function Ex(d,e){this.c=d
this.a=e},
a_P:function a_P(){var _=this
_.d=null
_.e=""
_.f=null
_.r=0
_.c=_.a=null},
cc9:function cc9(d,e){this.a=d
this.b=e},
cca:function cca(d,e){this.a=d
this.b=e},
ccb:function ccb(d){this.a=d},
ccc:function ccc(d){this.a=d},
ccf:function ccf(){},
ccg:function ccg(){},
cch:function cch(){},
cce:function cce(d,e){this.a=d
this.b=e},
cci:function cci(d,e){this.a=d
this.b=e},
ccd:function ccd(d,e){this.a=d
this.b=e}},D,E
A=c[0]
C=c[2]
B=a.updateHolder(c[4],B)
D=c[49]
E=c[22]
B.Ex.prototype={
ah(){return new B.a_P()}}
B.a_P.prototype={
dj(){var x,w,v,u=this
u.f_()
if(u.d==null){x=u.c.b6(y.D).f.ga35()
w=A.O(new A.a5(Date.now(),0,!1))
v=u.a.c
if(v==null)v=x.length===0||C.c.j(x,w)?w:C.c.gE(x)
u.d=v
u.Fa()}},
Fa(){var x=0,w=A.T(y.v),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$Fa=A.P(function(d,e){if(d===1)return A.Q(e,w)
for(;;)switch(x){case 0:i=u.c.b6(y.D).f
h=++u.r
g=u.d
g.toString
t=i.a34(g)
s=i.arJ(t)
r=i.bjZ(t,s)
u.R(new B.cc9(u,r))
if(t.length===0){x=1
break}q=A.j("Steuer-{0}",[u.d])
p=new E.Av(A.c([],y.F),A.E(y.w,y.e))
o=C.by.cz("\ufeff"+r)
p.D(0,E.dYi(A.j("{0}/Steuerliste-{1}.csv",[q,u.d]),o))
g=t.length,n=0
case 3:if(!(n<t.length)){x=5
break}m=t[n].a
l=s.h(0,m)
if(l==null){x=4
break}x=6
return A.C(A.Cz(m),$async$Fa)
case 6:k=e
if(k!=null){m=new E.kE(A.j("{0}/Belege/{1}",[q,l]),420,C.e.a6(Date.now(),1000),0,!0)
m.ax=new E.nS(k)
m.at=new E.nS(k)
m.ay=k.length
p.D(0,m)}case 4:t.length===g||(0,A.p)(t),++n
x=3
break
case 5:j=new Uint8Array(A.e2(E.cXL().Bw(p)))
if(u.c!=null&&h===u.r)u.R(new B.cca(u,j))
case 1:return A.R(v,w)}})
return A.S($async$Fa,w)},
b3Y(){var x,w=this,v=w.f
if(v==null)return
A.f7()
A.aP(2)
x=A.j("CashColumn-Steuer-{0}.zip",[w.d])
A.d6Y(v,A.j("Steuerbelege sichern",C.d),x,"application/zip").df(new B.ccb(w),y.c).j9(new B.ccc(w))},
aG7(){A.bp()
A.aP(0)
A.G1(new A.xg(this.e))
var x=this.c
x.toString
A.fq(x,A.j("Liste kopiert. F\xfcg sie in dein Steuerprogramm, Excel oder eine KI ein.",C.d))},
K(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=a0.L(y.s).f,f=a0.L(y.D).f,e=y.e,d=A.bx(f.ga35(),e)
d.D(0,A.O(new A.a5(Date.now(),0,!1)))
x=A.x(d,A.G(d).c)
C.c.cq(x,new B.ccf())
d=i.d
d.toString
w=f.a34(d)
v=new A.n(w,new B.ccg(),A.z(w).i("n<1>")).gt(0)
u=C.c.ci(w,0,new B.cch(),e)
t=w.length===0
s=new B.cce(a0,g)
e=y.u
d=A.c([],e)
for(r=x.length,q=g.r,p=g.f,o=0;o<x.length;x.length===r||(0,A.p)(x),++o){n=x[o]
m=new A.br(20,20)
l=new A.cE(n===i.d?p:q.Z(0.4),1,C.aj,-1)
k=n===i.d
j=k?p:q
k=k?C.D:C.L
d.push(new A.ak(D.alD,new A.dR(A.cb(h,A.K(""+n,h,h,h,h,h,new A.a2(!0,j,h,h,h,h,16,k,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h),h,h),C.y,h,h,new A.ct(h,h,new A.hg(l,l,l,l),new A.eE(m,m,m,m),h,h,C.ak),h,h,h,h,D.aml,h,h,h),new B.cci(i,n),26,1.03,h),h))}d=A.k3(A.aG(d,C.l,h,C.k,C.m),C.t,h,h,h,!1,C.bC)
if(t)r=A.j("In {0} gibt es noch keine steuerrelevanten Buchungen. Beim Buchen tippst du auf den Notizzettel und dann auf \u201e\xa7 Steuer\u201c.",[i.d])
else{r=w.length
m=A.rf(r,A.j("Buchung",C.d),A.j("Buchungen",C.d))
k=u>0?"+":""
k=A.j("Summe {0}",[A.dL(k+A.cW(u,h),h)])
k=A.B(k," ","\xa0")
r=A.j("{0} {1}, {2} mit Beleg \xb7 {3}",[r,m,v,A.B(k,"-\u20ac","-\u2060\u20ac")])}p=A.c([d,C.d0,A.K(r,h,h,h,h,h,A.L(h,h,p,h,h,h,h,h,h,h,h,16,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e)
d=!t
if(d)C.c.C(p,A.c([C.d7,A.K(A.j("Die Liste ist nach Datum und Uhrzeit sortiert, mit Notiz. Die Fotos hei\xdfen wie Datum und Buchung, z.\xa0B. 2026-03-14_15-32_Handwerker_45,00.jpg.",C.d),h,h,h,h,h,A.L(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e))
p.push(C.bv)
p.push(A.K(A.j("Das Foto dient dir als Nachweis. Es ersetzt keine Pflicht, Originale aufzubewahren, falls du eine hast.",C.d),h,h,h,h,h,A.L(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h))
r=A.aw(p,C.ae,h,C.k,C.F)
if(t)q=A.j("Als ZIP sichern",C.d)
else q=i.f==null?A.j("Wird vorbereitet \u2026",C.d):A.j("Als ZIP sichern (Liste + Fotos)",C.d)
q=s.$3(D.bhL,q,!d||i.f==null?h:i.gb3X())
p=A.j("Liste kopieren",C.d)
return A.aw(A.c([new A.hn(r,28,D.amr,h),C.bv,new A.hn(A.aw(A.c([q,C.mK,s.$3(C.Hl,p,t?h:i.gaG6())],e),C.l,h,C.k,C.F),28,C.a0,h)],e),C.bU,h,C.k,C.F)}}
var z=a.updateTypes(["~()","Ex(M)"])
B.cPt.prototype={
$1(d){return new B.Ex(this.a,null)},
$S:z+1}
B.cc9.prototype={
$0(){var x=this.a
x.e=this.b
x.f=null},
$S:1}
B.cca.prototype={
$0(){return this.a.f=this.b},
$S:1}
B.ccb.prototype={
$1(d){var x
if(d!=null&&this.a.c!=null){x=this.a.c
x.toString
A.fq(x,A.j("Steuerbelege gesichert.",C.d))}},
$S:448}
B.ccc.prototype={
$1(d){var x=this.a.c
if(x!=null)A.fq(x,A.j("Speichern hat nicht geklappt.",C.d))},
$S:33}
B.ccf.prototype={
$2(d,e){return C.e.bs(e,d)},
$S:23}
B.ccg.prototype={
$1(d){return d.z},
$S:17}
B.cch.prototype={
$2(d,e){return d+e.b},
$S:111}
B.cce.prototype={
$3(d,e,f){var x=null,w=A.eK(this.a),v=f==null,u=this.b,t=A.aB(d,v?u.r:u.f,x,x,x,x)
return new A.dR(new A.ab(x,w,A.aG(A.c([C.l6,t,C.dF,A.b5(A.K(e,x,x,x,x,x,A.L(x,x,v?u.r:u.f,x,x,x,x,x,x,x,x,17,x,x,C.D,x,x,!0,x,x,x,x,x,x,x,x),x,x),1,x)],y.u),C.l,x,C.k,C.m),x),f,26,1.03,x)},
$S:1169}
B.cci.prototype={
$0(){var x=this.b,w=this.a
if(x===w.d)return
A.bp()
A.aP(0)
w.R(new B.ccd(w,x))
w.Fa()},
$S:1}
B.ccd.prototype={
$0(){return this.a.d=this.b},
$S:1};(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.a_P.prototype,"gb3X","b3Y",0)
x(w,"gaG6","aG7",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.iQ,[B.cPt,B.ccb,B.ccc,B.ccg,B.cce])
w(B.Ex,A.aj)
w(B.a_P,A.ao)
x(A.mO,[B.cc9,B.cca,B.cci,B.ccd])
x(A.lh,[B.ccf,B.cch])})()
A.ua(b.typeUniverse,JSON.parse('{"Ex":{"aj":[],"k":[]},"a_P":{"ao":["Ex"]}}'))
var y={s:A.a6("oB"),F:A.a6("F<kE>"),u:A.a6("F<k>"),c:A.a6("cw"),D:A.a6("w0"),w:A.a6("i"),e:A.a6("l"),v:A.a6("~")};(function constants(){D.alD=new A.af(0,0,8,0)
D.aml=new A.af(16,8,16,8)
D.amr=new A.af(18,20,18,16)
D.bhL=new A.a(983841,"MaterialIcons",!1)})()};
(a=>{a["n5qROm9/t5yjvLBVSHT7+Szzep0="]=a.current})($__dart_deferred_initializers__);