((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
dgL(d,e){var x=null
return A.fI(x,x,!0,x,x,new B.cOy(e),x,d,!0,!1,x,!0,!1,28,x,A.j("Steuerbelege exportieren",C.d),!0,y.v)},
cOy:function cOy(d){this.a=d},
Es:function Es(d,e){this.c=d
this.a=e},
a_F:function a_F(){var _=this
_.d=null
_.e=""
_.f=null
_.r=0
_.c=_.a=null},
cb9:function cb9(d,e){this.a=d
this.b=e},
cba:function cba(d,e){this.a=d
this.b=e},
cbb:function cbb(d){this.a=d},
cbc:function cbc(d){this.a=d},
cbf:function cbf(){},
cbg:function cbg(){},
cbh:function cbh(){},
cbe:function cbe(d,e){this.a=d
this.b=e},
cbi:function cbi(d,e){this.a=d
this.b=e},
cbd:function cbd(d,e){this.a=d
this.b=e}},D,E
A=c[0]
C=c[2]
B=a.updateHolder(c[4],B)
D=c[49]
E=c[22]
B.Es.prototype={
ai(){return new B.a_F()}}
B.a_F.prototype={
di(){var x,w,v,u=this
u.f2()
if(u.d==null){x=u.c.b7(y.D).f.ga2Z()
w=A.O(new A.a5(Date.now(),0,!1))
v=u.a.c
if(v==null)v=x.length===0||C.c.j(x,w)?w:C.c.gE(x)
u.d=v
u.F6()}},
F6(){var x=0,w=A.T(y.v),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$F6=A.P(function(d,e){if(d===1)return A.Q(e,w)
for(;;)switch(x){case 0:i=u.c.b7(y.D).f
h=++u.r
g=u.d
g.toString
t=i.a2Y(g)
s=i.arz(t)
r=i.bjz(t,s)
u.R(new B.cb9(u,r))
if(t.length===0){x=1
break}q=A.j("Steuer-{0}",[u.d])
p=new E.Ar(A.c([],y.F),A.E(y.w,y.e))
o=C.bx.cA("\ufeff"+r)
p.D(0,E.dXd(A.j("{0}/Steuerliste-{1}.csv",[q,u.d]),o))
g=t.length,n=0
case 3:if(!(n<t.length)){x=5
break}m=t[n].a
l=s.h(0,m)
if(l==null){x=4
break}x=6
return A.C(A.Cv(m),$async$F6)
case 6:k=e
if(k!=null){m=new E.kE(A.j("{0}/Belege/{1}",[q,l]),420,C.e.a7(Date.now(),1000),0,!0)
m.ax=new E.nR(k)
m.at=new E.nR(k)
m.ay=k.length
p.D(0,m)}case 4:t.length===g||(0,A.p)(t),++n
x=3
break
case 5:j=new Uint8Array(A.e3(E.cWN().Bs(p)))
if(u.c!=null&&h===u.r)u.R(new B.cba(u,j))
case 1:return A.R(v,w)}})
return A.S($async$F6,w)},
b3A(){var x,w=this,v=w.f
if(v==null)return
A.f8()
A.aP(2)
x=A.j("CashColumn-Steuer-{0}.zip",[w.d])
A.d5Y(v,A.j("Steuerbelege sichern",C.d),x,"application/zip").de(new B.cbb(w),y.c).ja(new B.cbc(w))},
aFU(){A.bq()
A.aP(0)
A.FX(new A.xd(this.e))
var x=this.c
x.toString
A.fp(x,A.j("Liste kopiert. F\xfcg sie in dein Steuerprogramm, Excel oder eine KI ein.",C.d))},
K(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=a0.L(y.s).f,f=a0.L(y.D).f,e=y.e,d=A.bx(f.ga2Z(),e)
d.D(0,A.O(new A.a5(Date.now(),0,!1)))
x=A.x(d,A.G(d).c)
C.c.cr(x,new B.cbf())
d=i.d
d.toString
w=f.a2Y(d)
v=new A.n(w,new B.cbg(),A.z(w).i("n<1>")).gt(0)
u=C.c.ci(w,0,new B.cbh(),e)
t=w.length===0
s=new B.cbe(a0,g)
e=y.u
d=A.c([],e)
for(r=x.length,q=g.r,p=g.f,o=0;o<x.length;x.length===r||(0,A.p)(x),++o){n=x[o]
m=new A.br(20,20)
l=new A.cC(n===i.d?p:q.Z(0.4),1,C.ai,-1)
k=n===i.d
j=k?p:q
k=k?C.F:C.L
d.push(new A.ak(D.alA,new A.dC(A.ce(h,A.K(""+n,h,h,h,h,h,new A.a2(!0,j,h,h,h,h,16,k,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h),h,h),C.y,h,h,new A.ct(h,h,new A.he(l,l,l,l),new A.eF(m,m,m,m),h,h,C.aj),h,h,h,h,D.amh,h,h,h),new B.cbi(i,n),26,1.03,h),h))}d=A.jA(A.aG(d,C.l,h,C.k,C.m),C.t,h,h,h,!1,C.bC)
if(t)r=A.j("In {0} gibt es noch keine steuerrelevanten Buchungen. Beim Buchen tippst du auf den Notizzettel und dann auf \u201e\xa7 Steuer\u201c.",[i.d])
else{r=w.length
m=A.rd(r,A.j("Buchung",C.d),A.j("Buchungen",C.d))
k=u>0?"+":""
k=A.j("Summe {0}",[A.dE(k+A.cR(u,h),h)])
k=A.B(k," ","\xa0")
r=A.j("{0} {1}, {2} mit Beleg \xb7 {3}",[r,m,v,A.B(k,"-\u20ac","-\u2060\u20ac")])}p=A.c([d,C.d1,A.K(r,h,h,h,h,h,A.L(h,h,p,h,h,h,h,h,h,h,h,16,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e)
d=!t
if(d)C.c.C(p,A.c([C.d8,A.K(A.j("Die Liste ist nach Datum und Uhrzeit sortiert, mit Notiz. Die Fotos hei\xdfen wie Datum und Buchung, z.\xa0B. 2026-03-14_15-32_Handwerker_45,00.jpg.",C.d),h,h,h,h,h,A.L(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e))
p.push(C.bh)
p.push(A.K(A.j("Das Foto dient dir als Nachweis. Es ersetzt keine Pflicht, Originale aufzubewahren, falls du eine hast.",C.d),h,h,h,h,h,A.L(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h))
r=A.av(p,C.af,h,C.k,C.D)
if(t)q=A.j("Als ZIP sichern",C.d)
else q=i.f==null?A.j("Wird vorbereitet \u2026",C.d):A.j("Als ZIP sichern (Liste + Fotos)",C.d)
q=s.$3(D.bhE,q,!d||i.f==null?h:i.gb3z())
p=A.j("Liste kopieren",C.d)
return A.av(A.c([new A.hk(r,28,D.amn,h),C.bh,new A.hk(A.av(A.c([q,C.mJ,s.$3(C.Hl,p,t?h:i.gaFT())],e),C.l,h,C.k,C.D),28,C.a0,h)],e),C.bV,h,C.k,C.D)}}
var z=a.updateTypes(["~()","Es(M)"])
B.cOy.prototype={
$1(d){return new B.Es(this.a,null)},
$S:z+1}
B.cb9.prototype={
$0(){var x=this.a
x.e=this.b
x.f=null},
$S:1}
B.cba.prototype={
$0(){return this.a.f=this.b},
$S:1}
B.cbb.prototype={
$1(d){var x
if(d!=null&&this.a.c!=null){x=this.a.c
x.toString
A.fp(x,A.j("Steuerbelege gesichert.",C.d))}},
$S:420}
B.cbc.prototype={
$1(d){var x=this.a.c
if(x!=null)A.fp(x,A.j("Speichern hat nicht geklappt.",C.d))},
$S:35}
B.cbf.prototype={
$2(d,e){return C.e.bq(e,d)},
$S:23}
B.cbg.prototype={
$1(d){return d.z},
$S:17}
B.cbh.prototype={
$2(d,e){return d+e.b},
$S:106}
B.cbe.prototype={
$3(d,e,f){var x=null,w=A.et(this.a),v=f==null,u=this.b,t=A.aB(d,v?u.r:u.f,x,x,x,x)
return new A.dC(new A.a8(x,w,A.aG(A.c([C.fb,t,C.d0,A.b2(A.K(e,x,x,x,x,x,A.L(x,x,v?u.r:u.f,x,x,x,x,x,x,x,x,17,x,x,C.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),1,x)],y.u),C.l,x,C.k,C.m),x),f,26,1.03,x)},
$S:1158}
B.cbi.prototype={
$0(){var x=this.b,w=this.a
if(x===w.d)return
A.bq()
A.aP(0)
w.R(new B.cbd(w,x))
w.F6()},
$S:1}
B.cbd.prototype={
$0(){return this.a.d=this.b},
$S:1};(function installTearOffs(){var x=a._instance_0u
var w
x(w=B.a_F.prototype,"gb3z","b3A",0)
x(w,"gaFT","aFU",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.iQ,[B.cOy,B.cbb,B.cbc,B.cbg,B.cbe])
w(B.Es,A.aj)
w(B.a_F,A.ao)
x(A.mN,[B.cb9,B.cba,B.cbi,B.cbd])
x(A.lg,[B.cbf,B.cbh])})()
A.u8(b.typeUniverse,JSON.parse('{"Es":{"aj":[],"k":[]},"a_F":{"ao":["Es"]}}'))
var y={s:A.a6("oA"),F:A.a6("F<kE>"),u:A.a6("F<k>"),c:A.a6("cv"),D:A.a6("w_"),w:A.a6("i"),e:A.a6("l"),v:A.a6("~")};(function constants(){D.alA=new A.af(0,0,8,0)
D.amh=new A.af(16,8,16,8)
D.amn=new A.af(18,20,18,16)
D.bhE=new A.a(983841,"MaterialIcons",!1)})()};
(a=>{a["G8Bl9wJv2l4L+WaUNpG4awePcIk="]=a.current})($__dart_deferred_initializers__);