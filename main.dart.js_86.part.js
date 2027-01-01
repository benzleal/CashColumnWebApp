((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,B,C={
dp5(d,e){var x=null
return A.fc(x,x,!0,x,x,new C.cW0(e),x,d,!0,!1,x,!0,!1,28,x,A.i("Steuerbelege exportieren",B.d),!0,y.v)},
cW0:function cW0(d){this.a=d},
F9:function F9(d,e){this.c=d
this.a=e},
a0T:function a0T(){var _=this
_.d=null
_.e=""
_.f=null
_.w=_.r=0
_.c=_.a=null},
chO:function chO(d,e){this.a=d
this.b=e},
chP:function chP(d,e,f){this.a=d
this.b=e
this.c=f},
chQ:function chQ(d){this.a=d},
chR:function chR(d){this.a=d},
chU:function chU(){},
chV:function chV(){},
chW:function chW(){},
chT:function chT(d,e){this.a=d
this.b=e},
chX:function chX(d,e){this.a=d
this.b=e},
chS:function chS(d,e){this.a=d
this.b=e}},D,E
A=c[0]
B=c[2]
C=a.updateHolder(c[4],C)
D=c[49]
E=c[22]
C.F9.prototype={
aj(){return new C.a0T()}}
C.a0T.prototype={
dn(){var x,w,v,u=this
u.f7()
if(u.d==null){x=u.c.aZ(y.D).f.ga4i()
w=A.L(new A.Z(Date.now(),0,!1))
v=u.a.c
if(v==null)v=x.length===0||B.b.j(x,w)?w:B.b.gE(x)
u.d=v
u.FW()}},
FW(){return this.b_R()},
b_R(){var x=0,w=A.T(y.v),v,u=this,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f
var $async$FW=A.O(function(d,e){if(d===1)return A.Q(e,w)
for(;;)switch(x){case 0:i={}
h=u.c.aZ(y.D).f
g=++u.w
f=u.d
f.toString
t=h.a4h(f)
s=h.atL(t)
r=h.bnh(t,s)
u.P(new C.chO(u,r))
if(t.length===0){x=1
break}q=A.i("Steuer-{0}",[u.d])
p=new E.AY(A.d([],y.F),A.D(y.w,y.e))
o=B.bf.cr("\ufeff"+r)
p.D(0,E.e4D(A.i("{0}/Steuerliste-{1}.csv",[q,u.d]),o))
i.a=0
f=t.length,n=0
case 3:if(!(n<t.length)){x=5
break}m=t[n].a
l=s.h(0,m)
if(l==null){x=4
break}x=6
return A.B(A.yY(m),$async$FW)
case 6:k=e
if(k!=null){m=new E.kT(A.i("{0}/Belege/{1}",[q,l]),420,B.e.a8(Date.now(),1000),0,!0)
m.ax=new E.o3(k)
m.at=new E.o3(k)
m.ay=k.length
p.D(0,m)}else ++i.a
case 4:t.length===f||(0,A.p)(t),++n
x=3
break
case 5:j=new Uint8Array(A.e5(E.d3F().C7(p)))
if(u.c!=null&&g===u.w)u.P(new C.chP(i,u,j))
case 1:return A.R(v,w)}})
return A.S($async$FW,w)},
b6U(){var x,w=this,v=w.f
if(v==null)return
A.aJ(3,A.im(),2)
x=A.i("CashColumn-Steuer-{0}.zip",[w.d])
A.d1g(v,A.i("Steuerbelege sichern",B.d),x,"application/zip").df(new C.chQ(w),y.c).j5(new C.chR(w))},
aIl(){A.aJ(0,A.ba(),null)
A.GD(new A.xJ(this.e))
var x=this.c
x.toString
A.fl(x,A.i("Liste kopiert. F\xfcg sie in dein Steuerprogramm, Excel oder eine KI ein.",B.d),100,null)},
L(a0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=a0.J(y.s).f,f=a0.J(y.D).f,e=y.e,d=A.bv(f.ga4i(),e)
d.D(0,A.L(new A.Z(Date.now(),0,!1)))
x=A.x(d,A.G(d).c)
B.b.cf(x,new C.chU())
d=i.d
d.toString
w=f.a4h(d)
v=new A.o(w,new C.chV(),A.A(w).i("o<1>")).gu(0)
u=B.b.cd(w,0,new C.chW(),e)
t=w.length===0
s=new C.chT(a0,g)
e=y.u
d=A.d([],e)
for(r=x.length,q=g.r,p=g.f,o=0;o<x.length;x.length===r||(0,A.p)(x),++o){n=x[o]
m=new A.b0(20,20)
l=new A.cS(n===i.d?p:q.K(0.4),1,B.al,-1)
k=n===i.d
j=k?p:q
k=k?B.H:B.Q
d.push(new A.ag(D.aql,new A.dU(A.cb(h,A.J(""+n,h,h,h,h,h,new A.a6(!0,j,h,h,h,h,16,k,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h),h,h),B.F,h,h,new A.cy(h,h,new A.hF(l,l,l,l),new A.eP(m,m,m,m),h,h,B.ak),h,h,h,h,D.ar4,h,h,h),new C.chX(i,n),h,26,1.03,h),h))}d=A.jt(A.aM(d,B.l,h,B.k,B.n,h),B.t,h,h,h,!1,B.bH)
if(t)r=A.i("In {0} gibt es noch keine steuerrelevanten Buchungen. Beim Buchen tippst du auf den Notizzettel und dann auf \u201e\xa7 Steuer\u201c.",[i.d])
else{r=w.length
m=A.nO(r,A.i("Buchung",B.d),A.i("Buchungen",B.d))
k=u>0?"+":""
k=A.i("Summe {0}",[A.d3(k+A.ct(u,h),h)])
k=A.C(k," ","\xa0")
r=A.i("{0} {1}, {2} mit Beleg \xb7 {3}",[r,m,v,A.C(k,"-\u20ac","-\u2060\u20ac")])}p=A.d([d,B.d3,A.J(r,h,h,h,h,h,A.M(h,h,p,h,h,h,h,h,h,h,h,16,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e)
d=i.r
if(d>0)B.b.C(p,A.d([B.dc,A.J(A.i("Fehlende Fotos: {0}",[d]),h,h,h,h,h,A.M(h,h,g.go,h,h,h,h,h,h,h,h,16,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e))
d=!t
if(d)B.b.C(p,A.d([B.dc,A.J(A.i("Die Liste ist nach Datum und Uhrzeit sortiert, mit Notiz. Die Fotos hei\xdfen wie Datum und Buchung, z.\xa0B. 2026-03-14_15-32_Handwerker_45,00.jpg.",B.d),h,h,h,h,h,A.M(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h)],e))
p.push(B.bw)
p.push(A.J(A.i("Das Foto dient dir als Nachweis. Es ersetzt keine Pflicht, Originale aufzubewahren, falls du eine hast.",B.d),h,h,h,h,h,A.M(h,h,q,h,h,h,h,h,h,h,h,13,h,h,h,h,h,!0,h,h,h,h,h,h,h,h),h,h))
r=A.av(p,B.ag,h,B.k,B.K)
if(t)q=A.i("Als ZIP sichern",B.d)
else q=i.f==null?A.i("Wird vorbereitet \u2026",B.d):A.i("Als ZIP sichern (Liste + Fotos)",B.d)
q=s.$3(D.bmw,q,!d||i.f==null?h:i.gb6T())
p=A.i("Liste kopieren",B.d)
return A.av(A.d([new A.fW(r,28,D.ara,h),B.bw,new A.fW(A.av(A.d([q,B.mV,s.$3(B.Ii,p,t?h:i.gaIk())],e),B.l,h,B.k,B.K),28,B.a_,h)],e),B.c_,h,B.k,B.K)}}
var z=a.updateTypes(["~()","F9(N)"])
C.cW0.prototype={
$1(d){return new C.F9(this.a,null)},
$S:z+1}
C.chO.prototype={
$0(){var x=this.a
x.e=this.b
x.f=null
x.r=0},
$S:1}
C.chP.prototype={
$0(){var x=this.b
x.f=this.c
x.r=this.a.a},
$S:1}
C.chQ.prototype={
$1(d){var x
if(d!=null&&this.a.c!=null){x=this.a.c
x.toString
A.fl(x,A.i("Steuerbelege gesichert.",B.d),100,null)}},
$S:216}
C.chR.prototype={
$1(d){var x=this.a.c
if(x!=null)A.fl(x,A.i("Speichern hat nicht geklappt.",B.d),100,null)},
$S:34}
C.chU.prototype={
$2(d,e){return B.e.bl(e,d)},
$S:19}
C.chV.prototype={
$1(d){return d.z},
$S:15}
C.chW.prototype={
$2(d,e){return d+e.b},
$S:110}
C.chT.prototype={
$3(d,e,f){var x=null,w=A.e7(this.a),v=f==null,u=this.b,t=A.aC(d,v?u.r:u.f,x,x,x,x)
return new A.dU(new A.a7(x,w,A.aM(A.d([B.lj,t,B.db,A.b8(A.J(e,x,x,x,x,x,A.M(x,x,v?u.r:u.f,x,x,x,x,x,x,x,x,17,x,x,B.H,x,x,!0,x,x,x,x,x,x,x,x),x,x),1,x)],y.u),B.l,x,B.k,B.n,x),x),f,x,26,1.03,x)},
$S:1222}
C.chX.prototype={
$0(){var x=this.b,w=this.a
if(x===w.d)return
A.aJ(0,A.ba(),null)
w.P(new C.chS(w,x))
w.FW()},
$S:1}
C.chS.prototype={
$0(){return this.a.d=this.b},
$S:1};(function installTearOffs(){var x=a._instance_0u
var w
x(w=C.a0T.prototype,"gb6T","b6U",0)
x(w,"gaIk","aIl",0)})();(function inheritance(){var x=a.inheritMany,w=a.inherit
x(A.j0,[C.cW0,C.chQ,C.chR,C.chV,C.chT])
w(C.F9,A.ai)
w(C.a0T,A.ao)
x(A.n_,[C.chO,C.chP,C.chX,C.chS])
x(A.lv,[C.chU,C.chW])})()
A.uy(b.typeUniverse,JSON.parse('{"F9":{"ai":[],"l":[]},"a0T":{"ao":["F9"]}}'))
var y={s:A.a4("oU"),F:A.a4("F<kT>"),u:A.a4("F<l>"),c:A.a4("cG"),D:A.a4("wo"),w:A.a4("j"),e:A.a4("m"),v:A.a4("~")};(function constants(){D.aql=new A.ae(0,0,8,0)
D.ar4=new A.ae(16,8,16,8)
D.ara=new A.ae(18,20,18,16)
D.bmw=new A.a(983841,"MaterialIcons",!1)})()};
(a=>{a["6OrDLUJXnAXnNTXgBADFwjrgDG0="]=a.current})($__dart_deferred_initializers__);