((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={
Ap(d){var w,v,u,t=B.c("^\\d+",!0,!1,!1).q(d),s=d.split(" ")
if(s.length===2){w=B.as(s[0],null)
v=D.XZ.h(0,s[1])
return w+(v==null?0:v)}if(t==null)u=D.XZ.h(0,d)
else{w=t.b[0]
w.toString
u=B.as(w,null)}return u!=null&&u>=1&&u<=31?u:null},
ry(d,e,f){var w=B.ac(B.al(d,e+1,0,0,0,0,0))
return B.al(d,e,f>w?w:f,0,0,0,0)},
d6o(d,e){var w=B.al(B.M(d),B.V(d),B.ac(d),0,0,0,0),v=A.ry(B.M(d),B.V(d),e)
return v.dJ(w)?A.ry(B.M(d),B.V(d)+1,e):v},
epl(d,e){var w,v,u,t=B.c("(?<![^ ])(?:"+("(?:until|till|til|through|ends?(?: in| on)?|ending(?: in)?|stops(?: in)?|expires(?: in)?|runs out(?: in)?) (?:the end of )?(?:("+$.azE()+")(?: (20\\d\\d))?|(20\\d\\d))")+")(?![^ ])",!0,!1,!1).q(d)
if(t==null)return null
w=t.b
v=w[3]
if(v!=null){w=v
w.toString
return B.al(B.as(w,null),12,31,0,0,0,0)}v=D.hk.h(0,w[1])
v.toString
w=w[2]
u=B.b4(w==null?"":w,null)
if(u==null)u=v<B.V(e)?B.M(e)+1:B.M(e)
return B.al(u,v+1,0,0,0,0,0)},
a3r(d,e,f){var w,v,u,t,s=B.al(B.M(e),B.V(e),B.ac(e),0,0,0,0)
A.em5(d,s)
w=new A.cGU(s)
v=new A.cHk()
d.bZ(B.c("(?<![^ ])(?:(?:on )?(?:the )?day before yesterday|(?:the )?night before last|(?:the )?other day yesterday)(?![^ ])",!0,!1,!1),new A.cGV(v))
d.bZ(B.c("(?<![^ ])(?:(?:from |since )?yesterday(?:'s)?(?: (?:morning|afternoon|evening|night))?|last night(?:'s)?)(?![^ ])",!0,!1,!1),new A.cGW(v))
d.bZ(B.c("(?<![^ ])(?:(?:from )?today(?:'s)?|tonight(?:'s)?|this (?:morning|afternoon|evening)(?:'s)?|just now|right now|earlier today)(?![^ ])",!0,!1,!1),new A.cGX(v))
d.bZ(B.c("(?<![^ ])(?:(a couple of|a few|a|an|one|\\d{1,3}) (days?|weeks?|months?) ago)(?![^ ])",!0,!1,!1),new A.cH7(v,w,s))
d.bZ(B.c("(?<![^ ])(?:(\\d) ((?:mon|tues|wednes|thurs|fri|satur|sun)day)s ago)(?![^ ])",!0,!1,!1),new A.cHa(s,v))
d.bZ(B.c("(?<![^ ])(?:(?:(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?last month|last month (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))))(?![^ ])",!0,!1,!1),new A.cHb(v,w,s))
d.bZ(B.c("(?<![^ ])(?:(?:on )?(?:last week (?:on )?((?:mon|tues|wednes|thurs|fri|satur|sun)day)|((?:mon|tues|wednes|thurs|fri|satur|sun)day) last week))(?![^ ])",!0,!1,!1),new A.cHc(v,s))
d.bZ(B.c("(?<![^ ])(?:(?:some ?time )?last week)(?![^ ])",!0,!1,!1),new A.cHd(v))
d.bZ(B.c("(?<![^ ])(?:(?:the )?day after tomorrow)(?![^ ])",!0,!1,!1),new A.cHe(v))
d.bZ(B.c("(?<![^ ])(?:tomorrow(?: (?:morning|afternoon|evening|night))?)(?![^ ])",!0,!1,!1),new A.cHf(v))
d.bZ(B.c("(?<![^ ])(?:(?:on )?(?:next week (?:on )?((?:mon|tues|wednes|thurs|fri|satur|sun)day)|((?:mon|tues|wednes|thurs|fri|satur|sun)day) next week))(?![^ ])",!0,!1,!1),new A.cHg(v,s))
d.bZ(B.c("(?<![^ ])(?:(?:on )?next ((?:mon|tues|wednes|thurs|fri|satur|sun)day))(?![^ ])",!0,!1,!1),new A.cGY(s,v))
d.bZ(B.c("(?<![^ ])(?:(?:on )?next week)(?![^ ])",!0,!1,!1),new A.cGZ(v))
d.bZ(B.c("(?<![^ ])(?:(?:on )?next month)(?![^ ])",!0,!1,!1),new A.cH_(v))
if(!C.b.B(d.a,new A.cH0())){u=new A.cHj(d)
d.bZ(B.c("(?<![^ ])(?:(?:(?:from|in|sometime) )?last month)(?![^ ])",!0,!1,!1),new A.cH1(u,v,w,s))
d.bZ(B.c("(?<![^ ])(?:"+("(?:(?:in|at|from) )?(?:(?:the )?(early|beginning of|start of|mid|middle of|late|end of) |in )("+$.azE()+")(?! \\d| (?:(?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)))")+")(?![^ ])",!0,!1,!1),new A.cH2(s,w,u,v))}d.bZ(B.c("(?<![^ ])(?:in (a|\\d{1,2}) (days?|weeks?)(?! (?:trip|pass)))(?![^ ])",!0,!1,!1),new A.cH3(v))
d.bZ(B.c("(?<![^ ])(?:(?:on |from |back on )?(?:last |this |this past |past )?((?:mon|tues|wednes|thurs|fri|satur|sun)day)(?:'s)?(?: (?:morning|afternoon|evening|night|lunchtime))?(?! (?:paper|roast|market|league|special)))(?![^ ])",!0,!1,!1),new A.cH4(s,v))
u=new A.cHh(w,s,v)
t=$.azE()
d.bZ(B.c("(?<![^ ])(?:"+("(?:on |from )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?("+t+")(?: (20\\d\\d))?")+")(?![^ ])",!0,!1,!1),new A.cH5(u))
d.bZ(B.c("(?<![^ ])(?:"+("(?:on |from )?("+t+") (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)|\\d{1,2})(?: (20\\d\\d))?")+")(?![^ ])",!0,!1,!1),new A.cH6(u))
d.bZ(B.c("(?<![^ ])(?:"+("on (?:the )?(\\d{1,2}) (?:of )?("+t+")")+")(?![^ ])",!0,!1,!1),new A.cH8(u))
d.bZ(B.c("(?<![^ ])(?:(?:on|from) (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:one|entry|thing)))(?![^ ])",!0,!1,!1),new A.cH9(s,v,w))},
em5(d,e){var w,v=new A.cBs(e),u=new A.cBC(e),t=new A.cBI(e)
d.bZ(B.c("(?<![^ ])(?:(?:not|no|isn't|is not|don't make it|no longer|never) (?:a |an )?(?:recurring|repeating|monthly|weekly|regular|fixed|standing order|subscription|recurring one)(?: (?:one|expense|cost|payment|thing))?|(?:just|only) (?:the )?(?:once|one time|this once|one off|one-off)|one[ -]off|one time only|not every (?:month|week|year))(?![^ ])",!0,!1,!1),new A.czO())
w=new A.cBj(v,e)
d.bZ(B.c("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? month|(?:of|in) (?:every|each)(?: single)? month|monthly|of the month|(?:a|per) month)(?: ,)?(?: (?:starting|always|due|from))? (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:one|entry)))(?![^ ])",!0,!1,!1),new A.czP(w))
d.bZ(B.c("(?<![^ ])(?:(?:always |due )?(?:on |at )?the (?:last|end)(?: day)? (?:(?:every|each)(?: single)? month|(?:of|in) (?:every|each)(?: single)? month|monthly|of the month|(?:a|per) month))(?![^ ])",!0,!1,!1),new A.czQ(w))
d.bZ(B.c("(?<![^ ])(?:(?:always |due )?(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?: day)? (?:(?:every|each)(?: single)? month|(?:of|in) (?:every|each)(?: single)? month|monthly|of the month|(?:a|per) month))(?![^ ])",!0,!1,!1),new A.cA0(w))
d.bZ(B.c("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:every|each)(?: single)? ((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:week|month|year|day|monday|tuesday|wednesday|thursday|friday|saturday|sunday)))(?![^ ])",!0,!1,!1),new A.cAb(w))
d.bZ(B.c("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:every|each)(?: single)? (\\d{1,2}) months (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)))(?![^ ])",!0,!1,!1),new A.cAm(w))
w=$.azE()
d.bZ(B.c("(?<![^ ])(?:"+("(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year) (?:on |in )?(?:the )?("+w+")(?: (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)|\\d{1,2}))?")+")(?![^ ])",!0,!1,!1),new A.cAx(v,t))
d.bZ(B.c("(?<![^ ])(?:"+("(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year) (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?("+w+")|(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?("+w+") (?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year)|(?:on )?("+w+") (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)|\\d{1,2}) (?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year)")+")(?![^ ])",!0,!1,!1),new A.cAI(v,t))
d.bZ(B.c("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? (other|second|2|\\d) ?(?:weeks? )?(?:on )?|(biweekly|bi-weekly|fortnightly|(?:every|each)(?: single)? fortnight) (?:on )?|(?:(?:every|each)(?: single)? week|weekly|(?:every|each)(?: single)?) (?:on )?)((?:mon|tues|wednes|thurs|fri|satur|sun)day)s?)(?![^ ])",!0,!1,!1),new A.cAT(v,u))
d.bZ(B.c("(?<![^ ])(?:(?:on )?((?:mon|tues|wednes|thurs|fri|satur|sun)days)(?! ago))(?![^ ])",!0,!1,!1),new A.cB3(v,u))
d.bZ(B.c("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:every|each)(?: single)? (\\d{1,2}|other|second|third|couple of) (days?|weeks?|months?|years?))(?![^ ])",!0,!1,!1),new A.cBd(v,new A.cBB()))
D.dRp.aQ(0,new A.czR(d,"(?:repeats? |repeating |recurring |recurs )?",v))
d.bZ(B.c("(?<![^ ])(?:% (?:, )?(?:(?:starting|starts|from|always|due|beginning|and) )*(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:one|entry)))(?![^ ])",!0,!1,!1),new A.czS(e))
d.bZ(B.c("(?<![^ ])(?:%(?: (?:and )?%)+)(?![^ ])",!0,!1,!1),new A.czT())
v=new A.cBe()
d.bZ(B.c("(?<![^ ])(?:"+("% (?:, )?(?:until|till|til|through|ending|ends)(?: the end of)?(?: in)? ("+w+")(?: (20\\d\\d))?")+")(?![^ ])",!0,!1,!1),new A.czU(e,v))
d.bZ(B.c("(?<![^ ])(?:% (?:until|till|til|through) (?:the end of )?(20\\d\\d))(?![^ ])",!0,!1,!1),new A.czV(v))
d.bZ(B.c("(?<![^ ])(?:% for (?:the next )?(\\d{1,2}) (months|years|weeks))(?![^ ])",!0,!1,!1),new A.czW(e,v))},
cGU:function cGU(d){this.a=d},
cHk:function cHk(){},
cHl:function cHl(){},
cGV:function cGV(d){this.a=d},
cGW:function cGW(d){this.a=d},
cGX:function cGX(d){this.a=d},
cH7:function cH7(d,e,f){this.a=d
this.b=e
this.c=f},
cHa:function cHa(d,e){this.a=d
this.b=e},
cHb:function cHb(d,e,f){this.a=d
this.b=e
this.c=f},
cHc:function cHc(d,e){this.a=d
this.b=e},
cHd:function cHd(d){this.a=d},
cHe:function cHe(d){this.a=d},
cHf:function cHf(d){this.a=d},
cHg:function cHg(d,e){this.a=d
this.b=e},
cGY:function cGY(d,e){this.a=d
this.b=e},
cGZ:function cGZ(d){this.a=d},
cH_:function cH_(d){this.a=d},
cH0:function cH0(){},
cHj:function cHj(d){this.a=d},
cH1:function cH1(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cH2:function cH2(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cH3:function cH3(d){this.a=d},
cH4:function cH4(d,e){this.a=d
this.b=e},
cHh:function cHh(d,e,f){this.a=d
this.b=e
this.c=f},
cHi:function cHi(d){this.a=d},
cH5:function cH5(d){this.a=d},
cH6:function cH6(d){this.a=d},
cH8:function cH8(d){this.a=d},
cH9:function cH9(d,e,f){this.a=d
this.b=e
this.c=f},
cBs:function cBs(d){this.a=d},
cBx:function cBx(){},
cBC:function cBC(d){this.a=d},
cBI:function cBI(d){this.a=d},
czO:function czO(){},
czB:function czB(){},
cBj:function cBj(d,e){this.a=d
this.b=e},
czP:function czP(d){this.a=d},
czQ:function czQ(d){this.a=d},
cA0:function cA0(d){this.a=d},
cAb:function cAb(d){this.a=d},
cAm:function cAm(d){this.a=d},
cAx:function cAx(d,e){this.a=d
this.b=e},
cAI:function cAI(d,e){this.a=d
this.b=e},
cAT:function cAT(d,e){this.a=d
this.b=e},
cB3:function cB3(d,e){this.a=d
this.b=e},
cBB:function cBB(){},
cBd:function cBd(d,e){this.a=d
this.b=e},
czR:function czR(d,e,f){this.a=d
this.b=e
this.c=f},
czA:function czA(d,e){this.a=d
this.b=e},
czS:function czS(d){this.a=d},
czT:function czT(){},
czz:function czz(){},
cBe:function cBe(){},
czU:function czU(d,e){this.a=d
this.b=e},
czV:function czV(d){this.a=d},
czW:function czW(d,e){this.a=d
this.b=e},
dlP(d){return new B.iD(A.ejS(d),x.D)},
ejS(d){return function(){var w=d
var v=0,u=1,t=[],s
return function $async$dlP(e,f,g){if(f===1){t.push(g)
v=u}for(;;)switch(v){case 0:v=2
return e.b=w,1
case 2:v=C.c.bL(w,"'s")?3:4
break
case 3:v=5
return e.b=C.c.S(w,0,w.length-2),1
case 5:case 4:v=C.c.bL(w,"s'")?6:7
break
case 6:v=8
return e.b=C.c.S(w,0,w.length-1),1
case 8:case 7:s=w.length
v=s>3&&C.c.bL(w,"s")&&!C.c.bL(w,"ss")?9:11
break
case 9:v=12
return e.b=C.c.S(w,0,s-1),1
case 12:v=C.c.bL(w,"es")?13:14
break
case 13:v=15
return e.b=C.c.S(w,0,s-2),1
case 15:case 14:v=C.c.bL(w,"ies")?16:17
break
case 16:v=18
return e.b=C.c.S(w,0,s-3)+"y",1
case 18:case 17:v=10
break
case 11:v=s>2?19:20
break
case 19:v=21
return e.b=w+"s",1
case 21:case 20:case 10:return 0
case 1:return e.c=t.at(-1),3}}}},
MU(d){var w,v,u
for(w=new B.mJ(A.dlP(d).a());w.k();){v=w.b
u=$.FQ().h(0,v)
if(u!=null)return u}return null},
dk(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=B.d([],x.k)
for(w=0;v=a0.length,w<v;){if(a0[w].a!==D.an){++w
continue}u=Math.min($.e3s(),v-w)
v=w>0
t=w-1
s=w===0
r=w>1
q=w-2
p=w+2
o=w+1
n=null
for(;;){if(!(u>0&&n==null))break
A:{m=C.b.b7(a0,w,w+u)
if(C.b.B(m,new A.cHn()))break A
l=B.B(m).i("ar<1,j>")
k=new B.ar(m,new A.cHo(),l).ad(0," ")
j=v?a0[t].c:""
if(k==="tim")break A
if(k==="next"){i=B.c("^(?:at|from)$",!0,!1,!1)
h=!0
if(!i.b.test(j))if(!(s&&a0.length>1&&a0[1].a===D.a4))i=s&&a0.length===1
else i=h
else i=h}else i=!1
if(!i){g=!1
if(k==="card"){if(j==="a"){if(r){i=B.c("^(?:with|on|by|via)$",!0,!1,!1)
h=a0[q]
i=i.b.test(h.c)}else i=!1
i=!i}else i=g
g=i}}else g=!0
if(u===1){i=C.b.gE(m)
i=i.a===D.an&&$.jh().j(0,i.c)&&!g}else i=!1
if(i)break A
if(k==="card"){l=C.b.gE(m)
i=$.FQ().h(0,"birthday card")
i.toString
n=new A.qw(w,1,k,l.b,i)
break A}if(k==="boots"){i=B.c("^(?:new|of|for|winter|some|my|these|those|leather|rubber|snow|rain|work|cowboy|bought|got|two)$",!0,!1,!1)
i=!i.b.test(j)}else i=!1
if(i){l=C.b.gE(m)
i=$.FQ().h(0,"superdrug")
i.toString
n=new A.qw(w,1,k,l.b,i)
break A}i=B.c("^(?:pints?|bottles?|glass|glasses|bag|bowl|cup|pot|plate|shots?)$",!0,!1,!1)
if(i.b.test(k)&&p<a0.length&&a0[o].c==="of"&&A.MU(a0[p].c)!=null)break A
if(k==="top"&&o<a0.length&&a0[o].c==="up")break A
f=A.MU(k)
if(f==null)break A
e=new B.ar(m,new A.cHp(),l).ad(0," ")
l=B.c("^(?:the|a|an|my|our)\\s+",!1,!1,!1)
n=new A.qw(w,u,k,B.ha(e,l,"",0),f)}--u}if(n==null&&a0[w].c.length>=6)n=A.el9(a0[w],w)
if(n==null)w=o
else{d.push(n)
w+=n.b}}return d},
el9(d,e){var w,v
if(d.a===D.an&&$.jh().j(0,d.c))return null
w=d.c
v=$.elh.cM(w,new A.cuG(w))
return v==null?null:new A.qw(e,1,w,d.b,v)},
dmy(d,e){var w,v,u=d.length,t=e.length
if(u<t)return A.dmy(e,d)
w=0
for(;;){if(!(w<t&&d[w]===e[w]))break;++w}if(w===u)return!1
v=w+1
return u===t?C.c.aa(d,v)===C.c.aa(e,v):C.c.aa(d,v)===C.c.aa(e,w)},
nG(d,e,f){return new A.EB(d,B.c("^(?:"+e+")$",!0,!1,!1),B.c("\\b(?:"+e+"|"+f+")",!0,!1,!1))},
d1t(d){var w=B.C(d.toLowerCase(),"&","and"),v=B.c("[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",!0,!1,!1)
return C.c.Y(B.C(w,v," "))},
e7u(d){var w=d.length
return w>3&&C.c.bL(d,"s")&&!C.c.bL(d,"ss")?C.c.S(d,0,w-1):d},
y0(d){var w=C.c.c0(A.d1t(d),B.c("\\s+",!0,!1,!1))
return new B.ar(w,A.dnR(),B.B(w).i("ar<1,j>")).ad(0," ")},
H5(d,e){var w,v,u,t,s,r,q
if(d.length===0)return null
w=B.B(d).i("o<1>")
v=w.i("v.E")
u=B.x(new B.o(d,new A.aIR(),w),v)
t=B.x(new B.o(d,new A.aIS(),w),v)
w=new A.aIU()
v=new A.aIV()
if(t.length!==0){s=C.b.gE(t)
if(u.length===0)return s
r=A.dec(u)
if(v.$1(s))q=w.$1(r)||v.$1(r)
else q=!1
if(q)return s
if(w.$1(s)&&v.$1(r))return s
w=s.e.a
if(w.length!==0)w=C.b.gE(w)===B.a4(r.e.a)&&D.f_m.j(0,C.b.gE(w))||D.eZt.j(0,r.c)
else w=!1
if(w)return s
return r}r=A.dec(u)
if(v.$1(r))v=C.b.B(u,w)||C.b.B(e,new A.aIT())
else v=!1
if(v){w=B.a4(new B.o(u,w,B.B(u).i("o<1>")))
return w==null?r:w}return r},
dec(d){var w=B.B(d).i("o<1>"),v=new B.o(d,new A.aIL(),w)
if(!v.ga7(0))return v.gE(0)
w=B.a4(new B.o(d,new A.aIM(),w))
return w==null?C.b.gE(d):w},
qw:function qw(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cHn:function cHn(){},
cHo:function cHo(){},
cHp:function cHp(){},
cuG:function cuG(d){this.a=d},
EB:function EB(d,e,f){this.a=d
this.b=e
this.c=f},
aIJ:function aIJ(d){this.a=d
this.b=$},
aIK:function aIK(){},
aIW:function aIW(d){this.a=d},
aIX:function aIX(d){this.a=d},
aIY:function aIY(d){this.a=d},
aIN:function aIN(d,e){this.a=d
this.b=e},
aIO:function aIO(d){this.a=d},
aIP:function aIP(d){this.a=d},
aIQ:function aIQ(d){this.a=d},
aIR:function aIR(){},
aIS:function aIS(){},
aIU:function aIU(){},
aIV:function aIV(){},
aIT:function aIT(){},
aIL:function aIL(){},
aIM:function aIM(){},
emE(d){var w,v,u,t,s,r,q,p=d.h(0,2)
p.toString
w=B.as(p,null)
p=d.h(0,3)
p.toString
v=B.as(p,null)
u=d.h(0,1)
if(w===50&&v===50)return"in half"
if(u==null&&d.h(0,4)==null){if(w===7&&v===11)return"7-Eleven"
if(w===1&&v===2)return"half"
if(w<v&&v<=4){p=d.h(0,0)
p.toString
return p}}if(w<=12)t=$.dnP&&v<=12
else t=!0
s=t?v:w
r=t?w:v
if(s<1||s>12||r<1||r>31){p=d.h(0,0)
p.toString
return p}A:{if(1===r||21===r||31===r){p="st"
break A}if(2===r||22===r){p="nd"
break A}if(3===r||23===r){p="rd"
break A}p="th"
break A}q=d.h(0,4)==null?"":" 20"+B.e(d.h(0,4))
return"on "+C.ck[s-1]+" "+r+p+q},
dnQ(d){var w,v,u,t=null,s=B.aq(B.aq(d,$.e0a(),A.epm(),t),$.e1P(),new A.cHr(),t),r=$.dSd(),q=B.aq(B.aq(B.aq(B.C(s,r,"a hundred"),$.dVd(),new A.cHs(),t),$.dXP(),new A.cHt(),t),$.dYk(),new A.cHu(),t)
for(s=$.dRr(),r=s.length,w=0;w<s.length;s.length===r||(0,B.p)(s),++w){v=s[w]
q=B.C(q,v.a,v.b)}for(s=$.dZI(),r=s.length,w=0;w<s.length;s.length===r||(0,B.p)(s),++w){v={}
u=s[w]
v.a=null
v.a=u.b
q=B.aq(q,u.a,new A.cHv(v),t)}return q},
cHr:function cHr(){},
cHs:function cHs(){},
cHt:function cHt(){},
cHu:function cHu(){},
cHv:function cHv(d){this.a=d},
d1u(d){var w=J.Nt(d)
C.b.cf(w,new A.aJ_())
return new B.ar(w,B.ayf(),B.B(w).i("ar<1,j>")).ad(0,"|")},
y1(d){return B.c(d,!1,!1,!1)},
d1v(d){var w=B.c("\\s+",!0,!1,!1),v=B.C(d.toLowerCase(),w," ")
w=D.A_.h(0,v)
return w==null?$.ayY().h(0,v):w},
def(d){var w,v,u
if(d==null)return null
w=C.c.c0(d.toLowerCase(),B.c("[\\s-]",!0,!1,!1))
v=D.qI.h(0,C.b.gE(w))
v.toString
if(w.length<2)return v
u=D.qI.h(0,w[1])
u.toString
return v>=20&&u<10?v+u:null},
ded(d){var w=B.dp(C.c.F(B.C(d,",","")," ","."))
return C.h.a6((w==null?0:w)*100)},
e7w(d){var w,v,u,t=$.dqv().q(d)
if(t!=null){w=t.b[2]
w.toString
w=!E.FD(w)}else w=!0
if(w)return null
w=t.b
v=w[2]
v.toString
v=A.d1v(v)
v.toString
u=B.c("\\b(?:all|both|every)",!1,!1,!1)
w=w[1]
w.toString
return new B.ZW(u.b.test(w),v)},
dee(d,e){var w=C.e.T(d,100)===0&&!E.d6g(E.xl(e).a)?0:2
return C.h.az(d/100,w)+" dollars"},
e7x(d){var w,v,u,t=null,s={},r=B.d([],x.f),q=B.aq(d,$.dqB(),new A.aJ6(),t)
s.a=q
q=B.aq(q,$.dqw(),new A.aJ7(),t)
s.a=q
w=new A.aJd(r)
q=B.aq(B.aq(q,$.d7I(),new A.aJ8(w),t),$.dqu(),new A.aJ9(w),t)
s.a=q
q=B.aq(q,$.d7J(),new A.aJa(s,r),t)
s.a=q
q=B.aq(q,$.dqx(),new A.aJb(r),t)
s.a=q
v=$.dqy().q(q)
w=!1
if(r.length===0)if(v!=null){w=v.b[1]
w.toString
w=E.FD(w)}if(w){w=v.b
u=w[1]
u.toString
u=A.d1v(u)
u.toString
r.push(new B.b(0,u))
s.a="dollars "+B.e(w[2])}if(r.length===0)return t
if(C.b.aS(r,new A.aJc()))return t
return new A.aIZ(s.a,r)},
e7v(d,e){var w,v,u,t,s,r,q,p,o,n,m,l
for(w=e.a,v=x.a,u=B.bm(w,0,v),t=J.a_(u.a),u=u.b,s=new B.bT(t,u);s.k();){r=s.c
r=r>=0?new B.b(u+r,t.gv()):B.a5(B.b_())
q=r.a
p=r.b
if(p.ch!=null||q>=d.length)continue
o=d[q]
r=o.ch
if(r!=null&&o.c===p.c)p.ch=r}u=B.d([],x.m)
for(v=B.bm(d,0,v),t=J.a_(v.a),v=v.b,s=new B.bT(t,v),r=J.an(w);s.k();){n=s.c
n=n>=0?new B.b(v+n,t.gv()):B.a5(B.b_())
q=n.a
o=n.b
if(o.ch!=null&&q<r.gu(w)&&Math.abs(r.h(w,q).a)<Math.abs(o.a)){n=o.ch
n.toString
u.push(new B.b(n,Math.abs(o.a)-Math.abs(r.h(w,q).a)))}}if(u.length!==1)return
w=J.bQ(e.b,new A.aJ1())
m=B.x(w,w.$ti.i("v.E"))
if(C.b.cd(m,0,new A.aJ2(),x.S)===C.b.gZ(u).b)for(w=m.length,l=0;l<m.length;m.length===w||(0,B.p)(m),++l)m[l].ch=C.b.gZ(u).a},
aIZ:function aIZ(d,e){this.a=d
this.b=e},
aJ_:function aJ_(){},
aJ6:function aJ6(){},
aJ7:function aJ7(){},
aJd:function aJd(d){this.a=d},
aJ8:function aJ8(d){this.a=d},
aJ9:function aJ9(d){this.a=d},
aJa:function aJa(d,e){this.a=d
this.b=e},
aJb:function aJb(d){this.a=d},
aJc:function aJc(){},
aJ3:function aJ3(d){this.a=d},
aJ4:function aJ4(d){this.a=d},
aJ5:function aJ5(){},
aJ0:function aJ0(d){this.a=d},
aJ1:function aJ1(){},
aJ2:function aJ2(){},
Ab(d,e,f,g){return new A.asz(d,e,f,g,B.d([],x.R),B.I(x.a))},
Ac(d){return B.c(d,!1,!1,!1)},
egy(d,e){var w,v,u
for(w=e-1;w>=0;--w){v=d[w]
u=v.a
if(u===D.a4||u===D.c1||v.c==="and")return!1
if(u===D.an){v=$.jh().j(0,v.c)
v=!v}else v=!1
if(v)return!0}return!1},
d4O(d){return C.c.Y(new B.ar(B.d(d.b.split(" "),x.s),new A.c8T(),x.C).ad(0," "))},
MC(d){var w,v,u,t,s=d.c.toLowerCase(),r=B.I(x.N)
if(s.length!==0)r.D(0,s)
for(w=s.split(" "),v=w.length,u=0;u<v;++u){t=w[u]
if(t.length>2&&!$.jh().j(0,t))r.D(0,t)}w=d.y
if(w!=null)r.D(0,w.toLowerCase())
return r},
ef5(c4,c5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3=null
c5.bZ(B.c("(?<![^ ])(?:the (?:very )?(?:(top|bottom) one|one (?:at|on|right at) the (?:very )?(top|bottom)))(?![^ ])",!0,!1,!1),new A.bKz())
w=B.c("^(?:(?:no|please|and|,) )*(?:put|add|bring) (?:the )?(.+?) back(?: in)?(?: please)?$",!0,!1,!1).q(c5.gc6())
if(w!=null){v=B.aF(J.bQ(c4.b,new A.bKA(w)))
if(v!=null){v.e=!0
c4.r.D(0,v)
return!0}}u=c4.b
t=J.bQ(u,new A.bKB())
s=B.x(t,t.$ti.i("v.E"))
if(s.length===0)return!1
A.ef7(c4,c5,s)
t=c5.gc6()
r=B.c(" [.,](?= |$)",!0,!1,!1)
q=C.c.Y(C.c.F(B.C(t,r,""),$.dad(),""))
t=c5.a
r=B.B(t).i("o<1>")
p=B.x(new B.o(t,new A.bKM(),r),r.i("v.E"))
t=B.B(s).i("o<1>")
o=B.aF(new B.o(s,new A.bKU(),t))
if(o==null)o=C.b.gG(s)
r=c5.a
n=new A.zS(c4,u,r,"!!",!1)
m=new A.bL1(n)
l=new A.bL0(n,c4)
k=o.z
j=!1
if(k!=null)if(p.length===1)if(C.b.gG(r).a===D.an){r=B.c("\\$?\\d+ (?:too|also|as well)$",!0,!1,!1)
r=r.b.test(q)}else r=j
else r=j
else r=j
if(r){r=B.d([],x.U)
for(j=c5.a,i=j.length,h=0;h<j.length;j.length===i||(0,B.p)(j),++h){g=j[h]
if(g.a===D.an)r.push(g)}f=c4.a.pw(r).a
r=f==null
j=r?c3:f.a
if(j==o.b)if(r)r=o.c.length!==0&&A.dk(c5.a).length!==0
else r=!0
else r=!1
if(r){u=c5.a
e=B.d(u.slice(0),B.B(u))
e.pop()
C.b.cN(e,new A.bKV())
c4.aa0(e)
for(u=c4.f,t=u.length,h=0;h<t;++h){v=u[h]
v.z=k
v.d=o.d}return!0}}r=!1
if(p.length>1)if(!(o.x!=null&&o.w!=null)){r=B.c("^(?:make|split|turn|divide)\\b",!0,!1,!1)
r=r.b.test(q)}if(r){d=c4.fo(p[p.length-2],n.mw(o))
a0=c4.fo(C.b.gG(p),n.mw(o))
if(d+a0===Math.abs(o.a)){v=o.aY()
v.db=null
v.bw(a0)
c4.f.push(v)
return l.$2(B.d([o],x.R),new A.bKW(d))}}if(A.ef4(c4,c5.gc6(),q,p,o,n,l))return!0
r=p.length
if(r===0)return A.ef6(c4,q,c5,s,o,n,l)
j=!1
if(o.z!=null)if(r===1){r=B.c("^(?:(?:it|that|which|price|the price)(?:'s|'ll be| will be| is| goes)? )?(?:going |goes |go )?(?:(?:up|down) )?(?:to )?(?:be )?(?:\\$?\\d+ .*\\b(?:from|starting|as of|in|next)\\b|(?:from|starting|as of|in|next)\\b.* \\$?\\d+$)",!0,!1,!1)
if(r.b.test(q)){r=B.c("\\b(?:january|february|march|april|may|june|july|august|september|october|november|december|next (?:month|year))\\b",!0,!1,!1)
r=r.b.test(q)}else r=j}else r=j
else r=j
if(r)return!0
if(p.length===1){a1=C.b.gZ(p)
a2=new A.bL2(c4,a1,n)
t=B.c("^(?:(?:better|make|let's|say|call|take|i think|i guess|maybe|perhaps|probably|possibly|it|that|might|may|could|must|have|been|be|was|is|it's|more|like|closer|to|actually|rather) )+\\$?\\d+$",!0,!1,!1)
r=!1
if(t.b.test(q)){t=B.c("perhaps|say|call|take|have been|more like|closer to|better|maybe|might|probably|possibly",!0,!1,!1)
if(t.b.test(q))t=!(o.x!=null&&o.w!=null)
else t=r}else t=r
if(t)return l.$2(B.d([o],x.R),new A.bKX(a2))
t=B.c("^(?:i )?gave (?:them |him |her )?\\$?\\d+$|^\\$?\\d+ with (?:the )?tip$",!0,!1,!1)
a3=t.b.test(q)
if(!(o.x!=null&&o.w!=null))if(!a3){t=B.c("^(?:(?:(?:that's|that was) a )?typo(?: (?:it's|it was|should be))?|(?:i )?round(?:ed)?(?: it)?(?: up)? to|or(?: was it| maybe)?) \\$?\\d+$",!0,!1,!1)
t=t.b.test(q)}else t=!0
else t=!1
if(t){a4=a2.$1(o)
a5=Math.abs(o.a)
if(a3)u=a4<=a5||a4>a5*1.35
else u=!1
if(u)return a3&&a4>a5
return l.$2(B.d([o],x.R),new A.bKY(a3,a4,a5))}t=B.c("^\\$?\\d+ off(?: with (?:a |the |my )?(?:coupon|voucher|discount|code|app))?$",!0,!1,!1)
if(t.b.test(q)){a4=c4.fo(a1,D.ct)
if(a4<Math.abs(o.a))return l.$2(B.d([o],x.R),new A.bKZ(a4))}t=B.c("^(?:(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))?(?: (?:pays|paid|paying|covering|is paying|are paying|will pay|covers|covered|is covering|will cover|picks up|picked up|treated me to|takes|is taking|reimburses|is reimbursing|refunds)|(?:'s| is) chipping in)|(?:he|she|they)(?:'s|'re|'ll| is| are| will)? (?:giving|gives?|gave|paying|pays?|owes?|sending|sends?) me) \\$?\\d+(?: back)?(?: (?:of|for|towards) (?:it|that))?$",!0,!1,!1)
if(t.b.test(q))t=!(o.x!=null&&o.w!=null)
else t=!1
if(t){a4=c4.fo(a1,D.ct)
if(a4<Math.abs(o.a))return l.$2(B.d([o],x.R),new A.bL_(a4))}if(B.c("^\\$?\\d+ (?:(?:is|are|was|were) for|goes to|go to|is going to) (?:my |the )?([a-z]+)$",!0,!1,!1).q(q)!=null)t=!(o.x!=null&&o.w!=null)
else t=!1
if(t){a6=C.b.kZ(c5.a,new A.bKC())
a7=n.a_g("of that $1 for "+a6.c,o)
if(a7!=null){c4.r.C(0,a7.a)
u=B.d([],x.R)
for(t=a7.b,r=t.length,j=a6.b,i=j.length===0,h=0;h<t.length;t.length===r||(0,B.p)(t),++h){v=t[h]
v.c=i?j:j[0].toUpperCase()+C.c.aa(j,1)
if(v.b==null)v.b=o.b
u.push(v)}C.b.C(c4.f,u)
return!0}}a8=c4.fo(a1,D.ct)
t=B.c("^(?:(?:i|we|they|then|just) )*(?:(?:got|get|getting) \\$?\\d+ (?:back|refunded)|(?:gave|refunded) (?:me |us )?\\$?\\d+(?: back)?|\\$?\\d+ (?:was |were )?refunded)(?: (?:on|for|from) (?:it|that))?$",!0,!1,!1)
r=!1
if(t.b.test(q)){t=o.a
if(t<0)t=!(o.x!=null&&o.w!=null)&&a8<Math.abs(t)
else t=r}else t=r
if(t)return l.$2(B.d([o],x.R),new A.bKD(a8))
t=B.c("^(?:(?:they|it|that|those) )?(?:was |were |is |are )?(?:(?:originally|normally|usually|reduced from|down from|on sale from|marked down from|instead of) \\$?\\d+|\\$?\\d+ (?:originally|normally|usually|before(?: the sale)?))$",!0,!1,!1)
if(t.b.test(q))return!0
t=B.c("^(?:add|put|plus) (?:another )?\\$?\\d+ (?:more )?(?:on top|on it|on that|to it|to that)$",!0,!1,!1)
if(t.b.test(q)){a4=c4.fo(a1,D.ct)
return l.$2(B.d([o],x.R),new A.bKE(a4))}t=B.c("^i (?:only |just )+paid \\$?\\d+(?: of (?:it|that|them))?$",!0,!1,!1)
if(t.b.test(q)&&a2.$1(o)<Math.abs(o.a))return l.$2(B.d([o],x.R),new A.bKF(a2))
t=B.c("^(?:times|x) \\$?\\d+$",!0,!1,!1)
r=!1
if(t.b.test(q)){t=a1.e
j=t==null
if((j?0:t)>1)t=(j?0:t)<30
else t=r}else t=r
if(t)return l.$2(B.d([o],x.R),new A.bKG(a1))
t=B.c("^(?:minus|less) \\$?\\d+ (?:in |of |from )?(?:[a-z]+ )?(?:points|cash ?back|rewards?|bonus|voucher|coupon|discount|deposit)$",!0,!1,!1)
if(t.b.test(q)&&c4.fo(a1,D.ct)<Math.abs(o.a))return l.$2(B.d([o],x.R),new A.bKH(c4,a1))
a9=B.c("^(minus|less|plus|add|with) (?:a |an )?(\\d{1,2}) percent(?: (?:tip|extra|more|off|discount))?$",!0,!1,!1).q(q)
if(a9!=null)t=!(o.x!=null&&o.w!=null)
else t=!1
if(t){u=a9.b[2]
u.toString
b0=B.as(u,c3)
u=B.c("minus|less",!0,!1,!1)
u=u.b.test(q)
return l.$2(B.d([o],x.R),new A.bKI(b0,!u,q))}b1=B.c("(\\d{1,2}) percent (?:off|discount|less|cheaper|reduction)",!0,!1,!1).q(q)
if(b1!=null){u=b1.b
t=u[1]
t.toString
a9=B.as(t,c3)
u=m.$1(C.c.S(q,0,u.index))
return l.$2(B.d([u==null?o:u],x.R),new A.bKJ(a9))}b2=B.c("^(?:(?:that|it|there|they|those) (?:was|were)|i (?:had|got|bought)|make (?:that|it)) (\\d) of (?:them|those|these)$",!0,!1,!1).q(q)
if(b2!=null){u=b2.b[1]
u.toString
b0=B.as(u,c3)
return l.$2(B.d([o],x.R),new A.bKK(b0))}t=B.c("\\b(?:bank|receipt|statement|bill|app|email|invoice)(?: here)? (?:says|said|shows|showed|has|reads|is|was)\\b|\\b(?:receipt|statement)\\b",!0,!1,!1)
if(t.b.test(q)){v=m.$1(q)
return l.$2(B.d([v==null?o:v],x.R),new A.bKL(a2))}t=B.c("^(?:with|including|incl) (?:the |a )?tip(?: (?:it was|it's|that's|that was|it came to))? \\$?\\d+$",!0,!1,!1)
if(t.b.test(q)){a4=a2.$1(o)
if(a4>Math.abs(o.a))return l.$2(B.d([o],x.R),new A.bKN(a4))}b3=B.c("^(?!(?:i|we|you|it|that|this|they|and) )(?:(?:my|the|our) )?[a-z][^ ]* (?:pays|paid|is paying|will pay|covers|owes me|gives me|gave me|chipped in|is giving me) \\$?\\d+ (?:of|for|towards|toward|on) (.+)$",!0,!1,!1).q(q)
if(b3!=null){t=b3.b
r=t[1]
r.toString
if(new A.bL3().$1(r))v=o
else{t=t[1]
t.toString
v=m.$1(t)}a4=c4.fo(a1,D.ct)
if(v!=null&&a4<Math.abs(v.a))return l.$2(B.d([v],x.R),new A.bKO(a4))}t=B.c("^ref(?: also)? (?:included|includes|contained|contains|has|had)(?: also)? (.+)$",!0,!1,!1)
r=n.t_(q)
r=r==null?c3:r.b
if(t.q(r==null?"":r)!=null){t=m.$1(q)
t.toString
b4=A.MC(t)
r=B.d([a1,D.aqd,D.aqa],x.U)
for(j=c5.a,i=j.length,h=0;h<j.length;j.length===i||(0,B.p)(j),++h){g=j[h]
b5=!1
if(g.a===D.an){b6=g.c
if(!b4.j(0,b6)){b5=B.c("^(?:also|includ|contain|has|had)",!0,!1,!1)
b5=!b5.b.test(b6)}}if(b5)r.push(g)}a7=new A.zS(c4,u,r,"",!1).a_g(new A.qu(r).gc6(),t)
if(a7!=null){c4.r.C(0,a7.a)
C.b.C(c4.f,a7.b)
return!0}}return!1}r=B.c("^(?:(?:it (?:was|is) |it's )?not|(?:it|that) (?:wasn't|isn't)) \\$?\\d+ (?:earlier |before |though )?(?:but|it was|it's|that was) \\$?\\d+$",!0,!1,!1)
b7=r.b.test(q)
if(b7){v=B.aF(new B.o(s,new A.bKP(c4,p,n),t))
if(v!=null)return l.$2(B.d([v],x.R),new A.bKQ(c4,p,n))}r=!1
if(b7){j=p[0].e
if((j==null?999:j)<100){r=p[1].e
r=(r==null?999:r)<100}}if(r){v=B.aF(new B.o(s,new A.bKR(p),t))
if(v!=null)return l.$2(B.d([v],x.R),new A.bKS(p))}t=s.length
r=p.length
if(t===r){b8=B.D(x.a,x.F)
for(b9=0,h=0;h<p.length;p.length===r||(0,B.p)(p),++h){a1=p[h]
c0=C.b.br(c5.a,a1)
t=new A.qu(C.b.b7(c5.a,b9,c0)).gc6()
j=B.c("(?:^| )[.,](?= |$)",!0,!1,!1)
t=B.C(t,j,"")
j=$.dad()
c1=C.c.Y(B.ha(t,j,"",0))
c2=new A.zS(c4,u,c5.a,"!!",!1).t_(c1)
t=!0
if(c2!=null)if(c2.a.length===1){t=B.c("^ref(?: (?:was|is|were))?$",!0,!1,!1)
j=c2.b
t=!t.b.test(j)}if(t)return!1
b8.m(0,C.b.gZ(c2.a),a1)
b9=c0+1}if(b8.a!==s.length||b9!==c5.a.length)return!1
u=b8.$ti.i("be<1>")
u=B.x(new B.be(b8,u),u.i("v.E"))
return l.$2(u,new A.bKT(c4,b8,n))}return!1},
ef7(d,e,f){var w,v,u,t,s,r,q,p=new A.bLv(f)
e.bZ(B.c("(?<![^ ])(?:(?:the one (?:from|on|of) (?:the )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))|((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))'s(?: one)?))(?![^ ])",!0,!1,!1),new A.bLn(d,p))
e.bZ(B.c("(?<![^ ])(?:the (?:(cash|paypal|card) one|one (?:(?:i )?paid )?(?:in|with|by|from) (cash|paypal|card)))(?![^ ])",!0,!1,!1),new A.bLo(d,p))
w=B.B(f).i("o<1>")
v=B.x(new B.o(f,new A.bLp(),w),w.i("v.E"))
w=!1
if(v.length===1)if(C.b.gZ(v).c.length!==0){w=B.c("^(?:(?:and|but) )*the (?:others|other ones|rest|other \\d) [a-z^@]",!0,!1,!1)
u=e.gc6()
w=w.b.test(u)}if(w){t=C.b.dt(e.a,new A.bLq())+2
w=e.a[t]
if(w.c==="ones"||w.a===D.a4)++t
w=B.d([D.aqc],x.U)
C.b.C(w,C.b.dL(e.a,t))
w.push(D.GR)
for(u=C.b.gZ(v).c.split(" "),s=u.length,r=0;r<s;++r){q=u[r]
w.push(A.p7(q,q.toLowerCase()))}e.a=w}if(f.length>1)e.bZ(B.c("(?<![^ ])(?:(?:those|these|the) 2(?: of them)?(?= (?:was|were|are|in|with|by|on|from)|$))(?![^ ])",!0,!1,!1),new A.bLr(f))
e.bZ(B.c("(?<![^ ])(?:the (?:first|last) 2(?= |$))(?![^ ])",!0,!1,!1),new A.bLs())
e.bZ(B.c("(?<![^ ])(?:the one (?:right |just )?(before|after) (?:the |my )?([a-z][^ ]*))(?![^ ])",!0,!1,!1),new A.bLt(f))
e.bZ(B.c("(?<![^ ])(?:(?:everything|all) (?:but|except|apart from|besides)(?: for)? (?:the |my )?[a-z][^ ]*(?: [a-z][^ ]*)? (?:was|were) .+)(?![^ ])",!0,!1,!1),new A.bLu())},
ef4(a5,a6,a7,a8,a9,b0,b1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=new A.bKy(b0),a4=a8.length
if(a4===0){a4=B.c("(?:^|[ .,])no [a-z]",!0,!1,!1)
if(a4.b.test(a6)&&J.q(a3.$1(a7),a9))return b1.$2(B.d([a9],x.R),new A.bKh())
w=B.c("^round (?:up )?(.+?)(?: up)?$",!0,!1,!1).q(a7)
if(w!=null){v=a3.$1(w.b[1])
if(v==null)return!1
return b1.$2(B.d([v],x.R),new A.bKi())}u=B.c("^(.+?) (?:(?:got|was|is|were|has been) )?(?:cancell?ed|called off|postponed|can go|should go|has to go)$|^(?!(?:i|we|you|it|that|this|they|and) )(?:(?:my|the|our) )?[a-z][^ ]*(?:'s| is| will| are)? (?:paying|pays|pay|giving|gives) (?:me|it) back for (.+)$",!0,!1,!1).q(a7)
if(u!=null){a4=u.b
t=a4[1]
v=a3.$1(t==null?a4[2]:t)
if(v==null)return!1
return b1.$2(B.d([v],x.R),new A.bKj())}s=B.c("\\b(?:points|vouchers?|coupons?|discount)\\b.* (?:at|from|for|on) (.+)$",!0,!1,!1).q(a7)
if(s!=null){v=a3.$1(s.b[1])
if(v==null)return!1
for(a4=J.a_(a5.b);a4.k();){t=a4.gv()
t.dy=t===v}return!0}a4=B.c("^(.+?) (?:is|was|looks) (?:wrong|incorrect|not right|off)$|^(?:i'm |i am )?not sure about (.+)$",!0,!1,!1)
t=B.c("!+",!0,!1,!1)
r=a4.q(B.C(a7,t,"wrong"))
if(r!=null){a4=r.b
t=a4[1]
v=a3.$1(t==null?a4[2]:t)
if(v==null)return!1
for(a4=J.a_(a5.b);a4.k();){t=a4.gv()
t.dy=t===v}return!0}q=B.c("^(?:swap|switch) (.+?) (?:and|with) (.+)$|^(.+?) and (.+?) (?:are |were |got )?(?:swapped|switched|mixed up|the wrong way round)$",!0,!1,!1).q(a7)
if(q!=null){a4=q.b
t=a4[1]
p=a3.$1(t==null?a4[3]:t)
t=a4[2]
o=a3.$1(t==null?a4[4]:t)
if(p==null||o==null||p===o)return!1
a4=p.a
t=o.a
return b1.$2(B.d([p,o],x.R),new A.bKq(p,Math.abs(t),Math.abs(a4)))}return!1}if(a4===2){a4=B.c("^(?:(?:i'm|i am) )?not sure (?:if|whether) .*\\bor\\b",!0,!1,!1)
if(a4.b.test(a7)){for(a4=J.a_(a5.b);a4.k();){t=a4.gv()
t.dy=t===a9}return!0}a4=B.c("^(?:the )?\\$?\\d+ (?:was|were|is|should be|should have been) (?:actually |really )?\\$?\\d+$",!0,!1,!1)
if(!a4.b.test(a7))return!1
v=B.aF(J.bQ(a5.b,new A.bKr(a5,a8,b0)))
if(v==null)return!1
return b1.$2(B.d([v],x.R),new A.bKs(a5,a8,b0))}if(a4!==1)return!1
n=C.b.gZ(a8)
m=B.c("^(.+?) (?:was )?\\$?\\d+ (?:actually|instead|rather|sorry|not \\$?\\d+)$",!0,!1,!1).q(a7)
if(m!=null){v=a3.$1(m.b[1])
if(v==null)return!1
return b1.$2(B.d([v],x.R),new A.bKt(a5,n,b0))}a4=$.dK7()
if(a4.b.test(a7)&&a5.fo(n,D.ct)<Math.abs(a9.a))return!0
a4=J.bQ(a5.b,new A.bKu())
l=B.x(a4,a4.$ti.i("v.E"))
if(l.length>1){a4=B.c("\\b(?:total|makes|altogether|in all|all together|comes to|sum)\\b",!0,!1,!1)
a4=a4.b.test(a7)&&C.b.cd(l,0,new A.bKv(),x.S)===a5.fo(n,D.ct)}else a4=!1
if(a4)return!0
a4=B.c("^(?:(?:yeah|yes|yep|i think|i guess|it was|it's|was|that's right|right|correct) )+\\$?\\d+$",!0,!1,!1)
if(a4.b.test(a7)&&a5.fo(n,b0.mw(a9))===Math.abs(a9.a))return!0
a4=B.c("^(?:everyone|everybody|each of us|we each|we all|we) (?:paid|pays|put in|owes?|chipped in)\\b.*\\$?\\d+(?: each| per person| per head)?$",!0,!1,!1)
if(a4.b.test(a7)){a4=B.c("\\b(?:everyone|everybody|each)\\b",!0,!1,!1)
a4=a4.b.test(a7)}else a4=!1
if(a4){k=a5.fo(n,b0.mw(a9))
if(k<Math.abs(a9.a))return b1.$2(B.d([a9],x.R),new A.bKw(k))}a4=B.c("^(?:(?:per|a|each) (?:person|head)|each|apiece)\\b.* \\$?\\d+(?: of us| people)$",!0,!1,!1)
if(a4.b.test(a7)){j=n.e
if(j==null)j=0
if(j<2||j>30)return!1
return b1.$2(B.d([a9],x.R),new A.bKx(j))}a4=B.c("^(?:(?:add|put) )?\\$?\\d+ (?:more |extra )?(?:to|on|on top of|for) (?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)$|^(?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)(?: (?:was|were|is|are|cost|costs))? \\$?\\d+ (?:more|extra|more expensive|higher)$",!0,!1,!1)
w=a4.b.test(a7)
a4=B.c("^(?:take|knock) \\$?\\d+ (?:off|from)(?: of)? (?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)$|^(?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)(?: (?:was|were|is|are|cost|costs))? \\$?\\d+ (?:less|cheaper|lower)$",!0,!1,!1)
i=a4.b.test(a7)
if(w||i){k=a5.fo(n,D.ct)
if(i&&C.b.B(l,new A.bKk(k)))return!1
return b1.$2(l,new A.bKl(w,k))}a4=B.c("^(?:(?:there|we) (?:were|are) )?\\$?\\d+ of us\\b.*\\b(?:split|shared?|each|evenly|equally)\\b",!0,!1,!1)
if(a4.b.test(a7)){j=n.e
if(j==null)j=0
if(j<2||j>30)return!1
return b1.$2(B.d([a9],x.R),new A.bKm(j))}h=B.c("^(?:split|divide|share) (.+?) (?:(?:by|in|into|between|among) \\$?(\\d+)(?: ways| people)?|\\$?(\\d+) ways)$",!0,!1,!1).q(a7)
if(h!=null){v=a3.$1(h.b[1])
j=n.e
if(j==null)j=0
if(v==null||j<2||j>30)return!1
return b1.$2(B.d([v],x.R),new A.bKn(j))}g=B.c("^(.+?) with (?:the )?tip(?: was| is)? \\$?\\d+$",!0,!1,!1).q(a7)
if(g!=null){v=a3.$1(g.b[1])
if(v==null)return!1
k=a5.fo(n,b0.mw(v))
f=Math.abs(v.a)
if(k<=f||k>f*1.6)return!1
return b1.$2(B.d([v],x.R),new A.bKo(k,f))}k=a5.fo(n,D.ct)
e=B.c("^(?:(?:i|we|they) )?(?:got |get )?\\$?\\d+ back (?:from|on|for) (.+)$|^(.+?) (?:refunded|gave)(?: me)? \\$?\\d+(?: back)?$|^(?:take|knock|deduct) \\$?\\d+ (?:off|from)(?: of)? (.+)$|^(.+?) (?:minus|less) \\$?\\d+$|^(.+?) (?:was|is|were) \\$?\\d+ (?:less|cheaper)$",!0,!1,!1).q(a7)
d=B.c("^(?:add|put) (?:a |another |an extra )?\\$?\\d+ (?:more )?(?:(?:as a )?tip )?(?:to|on|on top of) (.+)$|^(.+?) plus \\$?\\d+$|^(.+?) (?:was|is|were) \\$?\\d+ (?:more|more expensive)$",!0,!1,!1).q(a7)
a4=e==null
a0=a4?d:e
if(a0==null)return!1
t=B.d([],x.q)
for(a1=a0.b,a2=1;a2<=a1.length-1;++a2)t.push(a1[a2])
v=a3.$1(B.a4(new B.i9(t,x.X)))
if(v!=null)a4=!a4&&k>=Math.abs(v.a)
else a4=!0
if(a4)return!1
return b1.$2(B.d([v],x.R),new A.bKp(a7,k,e))},
ef6(a1,a2,a3,a4,a5,a6,a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=B.c("^(?:both(?: of them)?|all(?: of (?:them|it|that))?|everything)(?: (?:is|are|was|were|as|for|count as|under|in))? ([a-z][a-z &]+)$",!0,!1,!1).q(a2)
if(a0==null)w=null
else{v=a1.a.gjc()
u=a0.b[1]
u.toString
w=v.nH(u)}if(w!=null)return a7.$2(new B.o(a4,new A.bL4(),B.B(a4).i("o<1>")),new A.bL5(w))
if(B.c("^(?:the )?same(?: (?:amount|price|thing|again))?(?: again)? (?:at|for|on|with) (.+)$",!0,!1,!1).q(a2)!=null){t=C.b.i0(a3.a,new A.bL6())
v=B.d([],x.U)
for(u=a3.a,u=B.bg(u,t+1,null,B.B(u).c),s=u.$ti,u=new B.b8(u,u.gu(0),s.i("b8<aP.E>")),s=s.i("aP.E");u.k();){r=u.d
if(r==null)r=s.a(r)
if(r.a===D.an)v.push(r)}q=a1.a.pw(v)
w=q.a
p=q.b
if(p.length!==0)v=!(a5.x!=null&&a5.w!=null)
else v=!1
if(v){o=a5.aY()
o.db=null
o.c=p
o.y=null
o.as=q.c
if(w!=null)o.fH(w.a)
else o.b=null
a1.f.push(o)
return!0}}v=B.c("\\bsame (?:price|amount|as (?:before|today))(?: again)?$",!0,!1,!1)
if(v.b.test(a2)){v=a6.t_(a2)
o=v==null?null:B.aF(v.a)
v=B.x(a3.a,x.F)
n=new A.qu(v)
v=a1.d
A.a3r(n,v,!1)
u=n.a
m=B.a4(new B.o(u,new A.bLa(),B.B(u).i("o<1>")))
if(o!=null&&m!=null){u=o.aY()
u.db=null
u.p8(m.w,v)
a1.f.push(u)
return!0}}v=B.c("^(?:(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))? (?:pays|paid|paying|covering|is paying|are paying|will pay|covers|covered|is covering|will cover|picks up|picked up|treated me to|takes|is taking)(?: for)?(?: (?:that|it|all of it|all of that|everything|the lot|the whole thing|the bill|them|those|both))?(?: for me)?|(?:(?:it|that|this|they|both)(?:'s| is| was| goes| went|'re| are| were)? )?(?:on|(?:paid|covered|paid for) by|being paid by) (?:(?:my|the|our) )?(?:company|boss|work|office|employer|firm|landlord|landlady|insurance|insurer|house|parents|mum|mom|dad|mother|father|sister|brother|girlfriend|boyfriend|wife|husband|partner|friend|roommate|flatmate|grandma|grandpa|aunt|uncle|family)|(?:(?:it|that|this)(?:'s| is| was) )?(?!(?:it|that|this) )[a-z]+'s treat)$",!0,!1,!1)
l=v.b.test(a2)
v=B.c("^(?:i )?(?:sent|returned|took) (?:it|that|them)(?: back)?$",!0,!1,!1)
if(v.b.test(a2))v=!(a5.x!=null&&a5.w!=null)
else v=!1
if(v)return a7.$2(B.d([a5],x.R),new A.bLb())
if(l)v=!(a5.x!=null&&a5.w!=null)
else v=!1
if(v){v=B.c("\\b(?:everything|both|them|those|they|the lot)\\b",!0,!1,!1)
v=v.b.test(a2)?new B.o(a4,new A.bLc(),B.B(a4).i("o<1>")):B.d([a5],x.R)
return a7.$2(v,new A.bLd())}k=B.c("^(.+?) (?:is |was |were |got )?(?:being )?(?:paid|paid for|covered) by (?:(?:my|the|our) )?(?:company|boss|work|office|employer|firm|landlord|landlady|insurance|insurer|house|parents|mum|mom|dad|mother|father|sister|brother|girlfriend|boyfriend|wife|husband|partner|friend|roommate|flatmate|grandma|grandpa|aunt|uncle|family)$",!0,!1,!1).q(a2)
if(k!=null){v=k.b[1]
v.toString
j=a6.t_(v)
if(j!=null&&j.b==="ref")return a7.$2(j.a,new A.bLe())}i=B.c("^(?!(?:i|we|you|it|that|this|they|and) )(?:(?:my|the|our) )?[a-z][^ ]* (?:pays|paid|is paying|will pay|covers|covered|is covering|got)(?: for)? (?:the |that |my )*(.+)$",!0,!1,!1).q(a2)
if(i!=null){v=i.b[1]
v.toString
j=a6.t_(v)
if(j!=null&&j.b==="ref")return a7.$2(j.a,new A.bLf())}v=a4.length
if(v<2)return!1
h=a4[v-2]
v=B.c("^(?:that one |that |same |it )?(?:too|also|as well)$",!0,!1,!1)
if(v.b.test(a2)&&h.z!=null&&C.b.gG(a4).z==null)return a7.$2(B.d([C.b.gG(a4)],x.R),new A.bLg(h))
g=B.c("^(?:(?:put|add|book|lump|count|log) (?:them|those|these|it|that|all|everything)(?: all)? together|(?:combine|merge|sum up) (?:them|those|these|it|that|all|everything)(?: all)?)(?: (?:as|into) (?:one )?(.+))?$",!0,!1,!1).q(a2)
if(g!=null&&C.b.aS(a4,new A.bLh())){f=C.b.cd(a4,0,new A.bL7(),x.S)
v=g.b[1]
if(v==null)v=""
return a7.$2(a4,new A.bL8(a4,f,C.c.F(v,B.c("^(?:one |the |a )?(?:entry|booking|expense|purchase|amount)$",!0,!1,!1),"")))}v=!1
if(!(a5.x!=null&&a5.w!=null)){u=B.c("^(?:(?:it|that)(?:'s| was| is) |(?:swap|switch) (?:them|those|the)(?: two| amounts)?|i (?:mixed|got) (?:them|those) (?:mixed )?up)?(?:the )?(?:(?:other way (?:a)?round|reversed?|vice versa|swapped|mixed up))?$",!0,!1,!1)
if(u.b.test(a2)){v=B.c("round|revers|versa|swap|switch|mix",!0,!1,!1)
v=v.b.test(a2)}}if(v){e=a4[a4.length-2]
d=C.b.gG(a4)
v=e.a
u=d.a
return a7.$2(B.d([e,d],x.R),new A.bL9(e,Math.abs(u),Math.abs(v)))}return!1},
ef8(d,e){var w,v,u=new A.bLN(),t=new A.bLO(d,e)
e.bZ(B.c("(?<![^ ])(?:(\\$?\\d+) (?:, )?(?:instead of|on sale from|reduced from|down from|marked down from) \\$?\\d+)(?![^ ])",!0,!1,!1),new A.bLB())
e.bZ(B.c("(?<![^ ])(?:(\\$?\\d+) (?:, )?(?:including|incl|inclusive of) (?:the |a )?(?:bottle )?(?:deposit|tax|vat|shipping|delivery|bags?|service)(?: of)? \\$?\\d+)(?![^ ])",!0,!1,!1),new A.bLC())
e.bZ(B.c("(?<![^ ])(?:(\\$?\\d+) (?:times|x) (\\d{1,2})(?= [a-z]|$))(?![^ ])",!0,!1,!1),new A.bLD(u,t))
e.bZ(B.c("(?<![^ ])(?:(\\$?\\d+) (minus|less|plus) (\\d{1,2}) percent(?: (?:tip|off|discount))?)(?![^ ])",!0,!1,!1),new A.bLF(t,u))
e.bZ(B.c("(?<![^ ])(?:(\\$?\\d+) (?:minus|less) (?:the |a )?(?:(?:bottle )?(?:deposit|discount|coupon|voucher) )?(\\$?\\d+)(?: (?:for )?(?:the )?(?:bottle )?(?:deposit|discount|coupon|voucher|refund))?)(?![^ ])",!0,!1,!1),new A.bLG(t,d,u))
e.bZ(B.c("(?<![^ ])(?:(\\$?\\d+) (?:per person|per head|a head|each|apiece) (?:for|times) (\\d{1,2})(?: (?:people|persons|of us|adults|kids|friends))?)(?![^ ])",!0,!1,!1),new A.bLH(u,t))
e.bZ(B.c("(?<![^ ])(?:(\\$?\\d+) (?:per|a|an|each|every) (km|kilometer|kilometre|mile|litre|liter|gallon|night|hour|day|kilo)(?: (?:,|for|and|times|at|it was))* (\\d{1,3}) (?:km|kilometer|kilometre|mile|litre|liter|gallon|night|hour|day|kilo)s?)(?![^ ])",!0,!1,!1),new A.bLI(u,d))
e.bZ(B.c("(?<![^ ])(?:(\\d{1,2}) ((?:[a-z][^ ]* ){1,4})at (\\$?\\d+)(?: each)?)(?![^ ])",!0,!1,!1),new A.bLJ(u,t))
w=e.a
if(new B.o(w,new A.bLK(),B.B(w).i("o<1>")).gu(0)===2){w=B.c("\\bfor (?:everyone|everybody|all of us|us all|the (?:whole )?(?:group|table))\\b",!0,!1,!1)
v=e.gc6()
w=w.b.test(v)}else w=!1
if(w){w={}
w.a=null
e.bZ(B.c("(?<![^ ])(?:(?:(?:,|and|but|so|then) )*(?:i|i'm|i am|we|we're|they|they'll|[a-z][^ ]*)(?: (?:will|get|getting|gets|give|gives|gave|pay|pays|paid|owe|owes|send|sends|sent))+(?: me)?(?: back)? (\\$?\\d+)(?: back)?)(?![^ ])",!0,!1,!1),new A.bLL(w))
w=w.a
if(w!=null){e.bZ(B.c("(?<![^ ])(?:\\$?\\d+)(?![^ ])",!0,!1,!1),new A.bLM(t,d,w,u))
e.bZ(B.c("(?<![^ ])(?:(?:i paid )?for (?:everyone|everybody|all of us|us all|the (?:whole )?(?:group|table)))(?![^ ])",!0,!1,!1),new A.bLE())}}},
e7G(d,e){var w=x.N,v=x.v
return new A.Hb(d,e,B.D(w,x.B),B.d([],x.s),C.j,B.D(w,v),B.D(w,v))},
lC(d){return d.length===0?d:d[0].toUpperCase()+C.c.aa(d,1)},
e7I(d){var w,v,u,t,s,r=A.d2(d)
A.a3r(r,new B.Z(Date.now(),0,!1),!1)
w=A.H5(A.dk(r.a),r.a)
if(w!=null)return B.d([C.c.F(w.c,B.c("^(?:the|a|an|my) ",!0,!1,!1),"")],x.s)
v=B.d([],x.s)
for(u=A.vh(r.a),t=u.length,s=0;s<u.length;u.length===t||(0,B.p)(u),++s)v.push(u[s].c)
return B.bg(v,0,B.d0(3,"count",x.S),x.N).dK(0)},
e7J(d){var w=A.d2(d).a,v=A.H5(A.dk(w),w),u=v==null?null:B.a4(v.e.a)
return u==null?"":$.AO().h(0,u).a},
d1y(d,e){if(e!=null&&A.y0(e.b)===A.y0(d.c))return""
return A.lC(B.C(d.d,"_"," "))},
vh(d){var w,v,u,t,s,r=B.d([],x.U)
for(w=d.length,v=0;v<d.length;d.length===w||(0,B.p)(d),++v){u=d[v]
if(u.a===D.an){t=u.c
s=$.jh().j(0,t)
t=!s&&t.length>1&&t!=="percent"}else t=!1
if(t)r.push(u)}return r},
e7H(d){var w=B.B(d).i("o<1>")
w=B.JG(new B.o(d,new A.aJN(),w),3,w.i("v.E"))
w=B.iy(w,new A.aJO(),B.G(w).i("v.E"),x.N).ad(0," ")
return A.lC(B.C(w,"_"," "))},
asz:function asz(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=$
_.f=h
_.r=i
_.x=_.w=null
_.y=!1},
caa:function caa(d){this.a=d},
ca8:function ca8(d){this.a=d},
ca9:function ca9(){},
cab:function cab(){},
ca4:function ca4(d){this.a=d},
ca5:function ca5(){},
ca3:function ca3(d,e){this.a=d
this.b=e},
ca1:function ca1(){},
ca6:function ca6(){},
ca7:function ca7(d){this.a=d},
ca2:function ca2(d){this.a=d},
caX:function caX(d){this.a=d},
caY:function caY(){},
caM:function caM(d){this.a=d},
caN:function caN(){},
caR:function caR(){},
caT:function caT(){},
caU:function caU(){},
c8R:function c8R(){},
c8S:function c8S(){},
cb_:function cb_(){},
cb0:function cb0(){},
cb1:function cb1(){},
cb2:function cb2(){},
cb3:function cb3(d){this.a=d},
c7I:function c7I(){},
c7J:function c7J(){},
c90:function c90(){},
c91:function c91(){},
c8Z:function c8Z(){},
c92:function c92(){},
c94:function c94(d){this.a=d},
c95:function c95(){},
c96:function c96(){},
c97:function c97(d){this.a=d},
c8U:function c8U(){},
c8V:function c8V(){},
c8W:function c8W(){},
c8X:function c8X(){},
c8Y:function c8Y(){},
c9y:function c9y(d,e,f){this.a=d
this.b=e
this.c=f},
c9w:function c9w(d){this.a=d},
c9X:function c9X(d){this.a=d},
c9V:function c9V(){},
c9W:function c9W(){},
c9Y:function c9Y(){},
c9Z:function c9Z(d){this.a=d},
c9U:function c9U(){},
ca_:function ca_(){},
ca0:function ca0(){},
c9j:function c9j(){},
c9k:function c9k(){},
c9c:function c9c(){},
c9d:function c9d(){},
c9l:function c9l(){},
c9s:function c9s(){},
c9u:function c9u(){},
c9f:function c9f(){},
c9h:function c9h(d,e,f){this.a=d
this.b=e
this.c=f},
c9i:function c9i(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
c9m:function c9m(d){this.a=d},
c9n:function c9n(){},
c9o:function c9o(){},
c8J:function c8J(){},
c8K:function c8K(){},
c8I:function c8I(){},
c8L:function c8L(){},
c8H:function c8H(){},
c8M:function c8M(){},
c8G:function c8G(){},
c8_:function c8_(d){this.a=d},
c80:function c80(){},
c81:function c81(d){this.a=d},
c8c:function c8c(){},
c8d:function c8d(){},
c8e:function c8e(){},
c8f:function c8f(){},
c8h:function c8h(d){this.a=d},
c7Z:function c7Z(){},
c8g:function c8g(){},
c8i:function c8i(){},
c9J:function c9J(){},
c9K:function c9K(){},
c9L:function c9L(){},
c9M:function c9M(){},
c7M:function c7M(d){this.a=d},
c7N:function c7N(){},
c7O:function c7O(){},
c7Q:function c7Q(){},
c7R:function c7R(d){this.a=d},
c8T:function c8T(){},
cao:function cao(){},
cap:function cap(){},
caq:function caq(){},
cad:function cad(d){this.a=d},
cae:function cae(d){this.a=d},
caf:function caf(){},
cam:function cam(){},
can:function can(){},
cag:function cag(){},
cah:function cah(){},
cai:function cai(){},
caj:function caj(){},
cak:function cak(){},
cal:function cal(){},
cac:function cac(d){this.a=d},
c7Y:function c7Y(d){this.a=d},
c8r:function c8r(){},
c8s:function c8s(){},
c8t:function c8t(){},
c8y:function c8y(){},
c8z:function c8z(){},
c8A:function c8A(){},
c8B:function c8B(d){this.a=d},
c8C:function c8C(){},
cau:function cau(){},
cav:function cav(){},
c9H:function c9H(){},
caH:function caH(d){this.a=d},
caI:function caI(d,e,f){this.a=d
this.b=e
this.c=f},
caK:function caK(d){this.a=d},
caw:function caw(){},
cax:function cax(d){this.a=d},
cay:function cay(d){this.a=d},
caz:function caz(d){this.a=d},
caA:function caA(d){this.a=d},
kM:function kM(d,e){this.a=d
this.b=e},
zS:function zS(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=$},
bI9:function bI9(){},
bHx:function bHx(){},
bHy:function bHy(d){this.a=d},
bHz:function bHz(){},
bHA:function bHA(){},
bHB:function bHB(d){this.a=d},
bHC:function bHC(){},
bHO:function bHO(){},
bHP:function bHP(){},
bHQ:function bHQ(){},
bI0:function bI0(){},
bI1:function bI1(){},
bI2:function bI2(){},
bI3:function bI3(){},
bI4:function bI4(d){this.a=d},
bI5:function bI5(d){this.a=d},
bI6:function bI6(d){this.a=d},
bI7:function bI7(){},
bHR:function bHR(){},
bHw:function bHw(){},
bHa:function bHa(){},
bHb:function bHb(){},
bHc:function bHc(){},
bHm:function bHm(){},
bHn:function bHn(){},
bHo:function bHo(){},
bHp:function bHp(){},
bHq:function bHq(){},
bHr:function bHr(){},
bHs:function bHs(){},
bHK:function bHK(){},
bHL:function bHL(){},
bKz:function bKz(){},
bKA:function bKA(d){this.a=d},
bKB:function bKB(){},
bKM:function bKM(){},
bKU:function bKU(){},
bL1:function bL1(d){this.a=d},
bL3:function bL3(){},
bL0:function bL0(d,e){this.a=d
this.b=e},
bKV:function bKV(){},
bKW:function bKW(d){this.a=d},
bL2:function bL2(d,e,f){this.a=d
this.b=e
this.c=f},
bKX:function bKX(d){this.a=d},
bKY:function bKY(d,e,f){this.a=d
this.b=e
this.c=f},
bKZ:function bKZ(d){this.a=d},
bL_:function bL_(d){this.a=d},
bKC:function bKC(){},
bKD:function bKD(d){this.a=d},
bKE:function bKE(d){this.a=d},
bKF:function bKF(d){this.a=d},
bKG:function bKG(d){this.a=d},
bKH:function bKH(d,e){this.a=d
this.b=e},
bKI:function bKI(d,e,f){this.a=d
this.b=e
this.c=f},
bKJ:function bKJ(d){this.a=d},
bKK:function bKK(d){this.a=d},
bKL:function bKL(d){this.a=d},
bKN:function bKN(d){this.a=d},
bKO:function bKO(d){this.a=d},
bKP:function bKP(d,e,f){this.a=d
this.b=e
this.c=f},
bKQ:function bKQ(d,e,f){this.a=d
this.b=e
this.c=f},
bKR:function bKR(d){this.a=d},
bKS:function bKS(d){this.a=d},
bKT:function bKT(d,e,f){this.a=d
this.b=e
this.c=f},
bLv:function bLv(d){this.a=d},
bLn:function bLn(d,e){this.a=d
this.b=e},
bLl:function bLl(){},
bLm:function bLm(d,e){this.a=d
this.b=e},
bLo:function bLo(d,e){this.a=d
this.b=e},
bLk:function bLk(d){this.a=d},
bLp:function bLp(){},
bLq:function bLq(){},
bLr:function bLr(d){this.a=d},
bLs:function bLs(){},
bLt:function bLt(d){this.a=d},
bLj:function bLj(d){this.a=d},
bLu:function bLu(){},
bLi:function bLi(){},
bKy:function bKy(d){this.a=d},
bKh:function bKh(){},
bKi:function bKi(){},
bKj:function bKj(){},
bKq:function bKq(d,e,f){this.a=d
this.b=e
this.c=f},
bKr:function bKr(d,e,f){this.a=d
this.b=e
this.c=f},
bKs:function bKs(d,e,f){this.a=d
this.b=e
this.c=f},
bKt:function bKt(d,e,f){this.a=d
this.b=e
this.c=f},
bKu:function bKu(){},
bKv:function bKv(){},
bKw:function bKw(d){this.a=d},
bKx:function bKx(d){this.a=d},
bKk:function bKk(d){this.a=d},
bKl:function bKl(d,e){this.a=d
this.b=e},
bKm:function bKm(d){this.a=d},
bKn:function bKn(d){this.a=d},
bKo:function bKo(d,e){this.a=d
this.b=e},
bKp:function bKp(d,e,f){this.a=d
this.b=e
this.c=f},
bL4:function bL4(){},
bL5:function bL5(d){this.a=d},
bL6:function bL6(){},
bLa:function bLa(){},
bLb:function bLb(){},
bLc:function bLc(){},
bLd:function bLd(){},
bLe:function bLe(){},
bLf:function bLf(){},
bLg:function bLg(d){this.a=d},
bLh:function bLh(){},
bL7:function bL7(){},
bL8:function bL8(d,e,f){this.a=d
this.b=e
this.c=f},
bL9:function bL9(d,e,f){this.a=d
this.b=e
this.c=f},
bLN:function bLN(){},
bLO:function bLO(d,e){this.a=d
this.b=e},
bLP:function bLP(){},
bLB:function bLB(){},
bLC:function bLC(){},
bLD:function bLD(d,e){this.a=d
this.b=e},
bLF:function bLF(d,e){this.a=d
this.b=e},
bLG:function bLG(d,e,f){this.a=d
this.b=e
this.c=f},
bLA:function bLA(){},
bLH:function bLH(d,e){this.a=d
this.b=e},
bLz:function bLz(){},
bLI:function bLI(d,e){this.a=d
this.b=e},
bLy:function bLy(){},
bLJ:function bLJ(d,e){this.a=d
this.b=e},
bLx:function bLx(){},
bLK:function bLK(){},
bLL:function bLL(d){this.a=d},
bLw:function bLw(){},
bLM:function bLM(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bLE:function bLE(){},
Hb:function Hb(d,e,f,g,h,i,j){var _=this
_.CW=_.ch=$
_.a=d
_.b=e
_.c=$
_.d=f
_.x=_.w=_.r=_.f=_.e=!1
_.y=g
_.z=!1
_.Q=h
_.as=$
_.at=i
_.ax=j},
aJY:function aJY(){},
aJZ:function aJZ(){},
aK4:function aK4(){},
aJS:function aJS(d){this.a=d},
aJT:function aJT(d,e){this.a=d
this.b=e},
aJQ:function aJQ(d){this.a=d},
aJP:function aJP(d){this.a=d},
aJR:function aJR(){},
aK_:function aK_(){},
aK0:function aK0(){},
aJU:function aJU(){},
aK5:function aK5(){},
aK6:function aK6(){},
aK2:function aK2(d){this.a=d},
aK3:function aK3(d,e){this.a=d
this.b=e},
aK1:function aK1(){},
aJV:function aJV(){},
aJW:function aJW(){},
aJX:function aJX(d){this.a=d},
aJN:function aJN(){},
aJO:function aJO(){},
bXg(d,e){var w,v,u=A.dk(A.d2(d).a),t=A.dk(A.d2(e).a),s=B.c("\\b(?:bottles|cans|empties)\\b",!1,!1,!1)
if(s.b.test(e))return!0
if(t.length===0||u.length===0)return!0
s=B.I(x.N)
for(w=u.length,v=0;v<u.length;u.length===w||(0,B.p)(u),++v)s.C(0,u[v].e.a)
if(!C.b.B(t,new A.bXh(s)))s=s.j(0,"home")&&C.b.B(t,new A.bXi())
else s=!0
return s},
efG(d){var w=B.c("\\d",!1,!1,!1)
return w.b.test(d)&&C.b.B(A.dk(A.d2(d).a),new A.bXd())},
djD(d){var w
if(d==null)w=null
else if(d.e&&d.a<0){w=d.c
if(w.length===0)w=d.r}else w=""
return w},
efI(d,e){var w,v,u,t=B.C(d.toLowerCase(),"\u2019","'")
if(t.length<=80){w=B.c("\\d",!1,!1,!1)
w=w.b.test(t)}else w=!0
if(w)return!1
w=$.dam()
if(w.b.test(t)){if(e!=null){w=B.c("\\b(?:the|my|a|of)\\W*$",!1,!1,!1)
w=w.b.test(t)}else w=!0
return w}w=$.dKo()
if(w.b.test(t))return e!=null
w=$.dal()
if(w.b.test(t)){w=$.azs()
w=w.b.test(t)}else w=!0
if(w)return!1
v=A.d4z(t)
u=A.djD(e)
w=!1
if(v!=null)if(A.dk(A.d2(v).a).length!==0)w=u==null||u.length===0||!A.bXg(u,v)
return w},
efH(d,e){var w=d.toLowerCase(),v=e.toLowerCase(),u=$.dam()
if(u.b.test(w))return A.efG(v)?null:d+" "+e
u=B.c("\\b(?:to|the|my|from|for|and|a)\\W*$",!1,!1,!1)
if(!u.b.test(w)){u=B.c("^\\W*(?:to|from|and (?:got|they)|they|got)\\b",!1,!1,!1)
u=u.b.test(v)}else u=!0
if(u)return d+" "+e
u=B.c("\\d",!1,!1,!1)
if(u.b.test(v)){u=B.c("(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)",!1,!1,!1)
u=A.dk(A.d2(B.C(v,u," ")).a).length!==0}else u=!0
if(u)return null
return d+", "+e},
djE(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=B.C(d.toLowerCase(),"\u2019","'")
if(g.length>160)return h
w=$.dKl().q(g).b[0]
v=w.length
if(v!==0){u=A.djE(C.c.aa(g,v))
return u==null?h:w+u}t=$.d4A
if(t==="")t=h
v=!1
if($.djF){s=$.azr()
if(s.b.test(g)){v=$.azs()
v=!v.b.test(g)}}if(v){r=$.dKk().q(g)
if(r!=null)return"minus "+B.e(r.b[1])}v=B.c("\\d",!1,!1,!1)
if(!v.b.test(g))return h
v=$.dKt()
s=C.c.F(g,v," ")
q=B.c("\\byet\\b(?=.*\\d)",!1,!1,!1)
p=C.c.F(s,q,C.c.j(g,v)?" ":"yet")
for(v=$.dKs(),o=0;o<39;++o){s={}
q=v[o]
s.a=null
s.a=q.b
n=$.dKp()
if(B.ez(p,n,0))break
p=B.AG(p,q.a,new A.bY7(s),0)}if(p!==g){v=B.c("\\s+",!1,!1,!1)
return C.c.Y(B.C(p,v," "))}v=$.dKj()
if(v.b.test(p))return h
v=t!=null
s=!1
if(v)if(t.length!==0){s=B.c("\\b(?:bottles|cans|empties)\\b",!1,!1,!1)
s=s.b.test(p)}if(s)return h
m=$.dKn().q(p)
if(m!=null){s=m.b
q=s[2]
q.toString
q=A.bx(q)
s=s[3]
s.toString
s=q>A.bx(s)}else s=!1
if(s){v=m.b
s=v[2]
s.toString
s=A.bx(s)
q=v[3]
q.toString
q=A.bx(q)
return B.e(v[1])+C.h.az(s-q,2)}for(s=$.dKr(),o=0;o<51;++o){q=s[o]
r=q.a.q(p)
if(r!=null){n=$.azs()
n=n.b.test(p)}else n=!0
if(n)continue
u=q.b.$1(r)
if(u.length!==0&&u!==r.b[0])return u}l=C.c.c0(p,B.c("(?<=\\d),? (?:and|then|also|plus) (?=(?:i |we )?(?:then )?[a-z])|(?<=\\d), (?!minus|less|after|but)(?=(?:i |we )?[a-z])",!1,!1,!1))
s=l.length
if(s>1&&s<5&&C.b.aS(l,new A.bY8())){for(k=1;k<l.length;++k){v=B.c("^(?:the|my) ",!1,!1,!1)
s=l[k]
if(v.b.test(s)&&A.ap3(l[k])==null&&A.ap3(l[k-1])!=null)l[k]="returned "+l[k]}v=B.d([],x.u)
for(s=l.length,o=0;o<l.length;l.length===s||(0,B.p)(l),++o)v.push(A.ap3(l[o])!=null)
for(k=1;k<l.length;++k){if(v[k]){s=k-1
s=!v[s]&&A.bXg(l[s],l[k])}else s=!1
if(s)return h}v=B.d([],x.s)
for(s=l.length,o=0;o<l.length;l.length===s||(0,B.p)(l),++o){j=l[o]
q=A.ap3(j)
v.push(q==null?j:q)}return C.b.ad(v,", ")===C.b.ad(l,", ")?h:C.b.ad(v,", ")}i=A.ap3(p)
if(i!=null&&v&&A.bXg(t,i))return h
return i},
ap3(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=$.azs(),h=B.c("\\b(?:didn't|did not|never) (?:fit|arrive|arrived|come|came|work|show up|showed up|like|suit)\\b",!1,!1,!1)
h=B.C(d,h," ")
if(i.b.test(h))return j
i=$.dal()
w=i.b.test(d)
i=$.dKu()
v=i.b.test(d)
i=$.dKf()
u=i.b.test(d)
i=!w
if(i)h=!(v&&u)
else h=!1
if(h)return j
h=!1
if(i){t=B.c("\\b(?:fee|bill|payment due|charged)\\b",!1,!1,!1)
if(t.b.test(d)){h=B.c("\\bback\\b|refund|reimburs",!1,!1,!1)
h=!h.b.test(d)}}if(h)return j
h=!1
if(i){i=B.c("\\bgot \\D?\\d",!1,!1,!1)
if(i.b.test(d)){i=B.c("\\bback\\b|refund|reimburs|return",!1,!1,!1)
i=!i.b.test(d)}else i=h}else i=h
if(i)return j
i=B.c("\\breturns? (?:shipping|postage|label|fee|ticket|flight|trip|train|bus|journey|fare|ferry)\\b|\\bway back\\b",!1,!1,!1)
if(i.b.test(d)){i=B.c("\\d.*\\d",!1,!1,!1)
i=!i.b.test(d)}else i=!1
if(i)return j
d=C.c.A(C.c.F(C.c.F(d,B.c("\\b(?:one|two|three|four|\\d) (?:of|out of) (?:the |my )?(?:two|three|four|five|\\d) (?=[a-z])",!1,!1,!1),""),B.c("\\b(?:free return|free shipping|shipping was free|return was free)\\b",!1,!1,!1),""),$.dKh(),new A.bXe())
i=new A.bXf()
s=$.dKq().q(d)
h=!1
if(s!=null){t=$.azr()
r=s.b[0]
r.toString
h=t.b.test(r)
q=s}else q=j
if(h){h=q.b
i=i.$1(h[1])
t=h[3]
t.toString
p=i*(100-B.as(t,j))/100
o=C.c.di(d,h.index,q.gbp()," ")}else{n=$.dKm().q(d)
h=!1
if(n!=null){h=$.azr()
t=n.b
r=t[3]
m=t[5]
h=h.b.test(B.e(r)+" "+B.e(m))&&i.$1(t[4])<i.$1(t[1])
q=n}else q=j
if(h){h=q.b
p=i.$1(h[1])-i.$1(h[4])
o=C.c.di(d,h.index,q.gbp()," "+B.e(h[2])+" ")}else{h=$.d_R().bb(0,d)
l=B.x(h,B.G(h).i("v.E"))
if(l.length!==1)return j
q=C.b.gZ(l)
h=q.b
t=h.index
if(A.dk(A.d2(C.c.S(d,0,t)).a).length!==0&&A.dk(A.d2(C.c.aa(d,q.gbp())).a).length!==0)return j
p=i.$1(h[0])
o=C.c.di(d,t,q.gbp()," ")
if(p===C.h.hO(p)){i=h[0]
i.toString
i=!C.c.j(i,".")}else i=!1
if(i){k=A.d4z(o)
return k==null?j:"refund "+k+" "+B.e(h[0])}}}k=A.d4z(o)
return k==null?j:"refund "+k+" "+C.h.az(p,2)},
d4z(d){var w,v=$.dKg(),u=v.q(d),t=u==null?null:u.b[0]
if(t==null)t=""
v=B.C(d,v," ")
u=$.dKv()
v=B.C(v,u," ")
u=B.c("[^a-z&' -]",!1,!1,!1)
v=B.C(v,u," ")
u=B.c("\\s+",!1,!1,!1)
w=C.c.Y(B.C(v,u," "))
return w.split(" ").length>5?null:C.c.Y(w+" "+t)},
efJ(d){var w,v=null,u=$.dKA().bb(0,d),t=B.x(u,B.G(u).i("v.E"))
if(t.length===1){u=$.dKz()
u=u.b.test(d)}else u=!1
if(u)return C.b.gZ(t).b[0]
if(t.length===1){u=$.dKy()
u=u.b.test(d)}else u=!0
if(u)return v
u=$.dKx().q(d)
if(u==null)w=v
else{u=u.b[1]
w=u==null?v:u.toLowerCase()}if(w!=null&&$.FQ().ag(w))return v
u=$.dKB()
if(!u.b.test(d)&&A.dk(A.d2(d).a).length!==0)return v
return A.djH(C.c.di(d,C.b.gZ(t).b.index,C.b.gZ(t).gbp()," "))?C.b.gZ(t).b[0]:v},
djH(d){var w,v,u,t,s,r=B.d([],x.s)
for(w=B.c("[a-z'\u2019]+",!1,!1,!1).bb(0,d),w=new B.dF(w.a,w.b,w.c),v=x.d;w.k();){u=w.d
t=(u==null?v.a(u):u).b[0].toLowerCase()
r.push(B.C(t,"\u2019","'"))}w=r.length
if(w===0)return!1
s=w>1&&D.f0L.j(0,r[1])?1:0
r=B.bg(r,s,null,x.N)
w=$.dKC()
return r.aS(0,w.gbc(w))},
efX(d){var w,v,u,t,s,r,q=d.b,p=q[1]
p.toString
w=C.c.c0(p,B.c("\\s*,\\s*(?:and )?|\\s+and\\s+",!1,!1,!1))
p=x.s
v=B.d([],p)
u=B.c("[$\xa3\u20ac]?\\d+(?:\\.\\d+)?",!1,!1,!1)
t=q[2]
t.toString
t=u.bb(0,t)
t=new B.dF(t.a,t.b,t.c)
u=x.d
while(t.k()){s=t.d
r=(s==null?u.a(s):s).b[0]
r.toString
v.push(r)}if(w.length<v.length)w=B.d(C.b.ad(w," ").split(" "),p)
if(w.length===2){u=B.c("\\d \\d",!1,!1,!1)
t=q[2]
t.toString
u=u.b.test(t)}else u=!1
if(u){q=q[0]
q.toString
return q}if(w.length!==v.length||!C.b.aS(w,A.epn())){q=q[0]
q.toString
return q}q=B.d([],p)
for(p=B.bm(w,0,x.N),u=J.a_(p.a),p=p.b,t=new B.bT(u,p);t.k();){r=t.c
r=r>=0?new B.b(p+r,u.gv()):B.a5(B.b_())
q.push(r.b+" "+v[r.a])}return C.b.ad(q,", ")},
djR(d){var w,v=d.b,u=v[2].toLowerCase(),t=D.XW.h(0,C.c.S(u,0,2))
if(t==null){w=D.XW.h(0,u[0])
w.toString
t=w}v=D.dOY.h(0,v[1].toLowerCase())
return(v==null?1:v)/t},
efY(d,e){var w,v=$.dM6().q(e)
if(v==null)w=null
else{v=v.b[1]
w=v==null?null:v.toLowerCase()}return w!=null&&!D.eYK.j(0,w)&&J.a4o(d,new A.c1z(w))},
djP(d,e){return C.b.B(d.a,new A.c1h(e))},
djQ(d){var w,v=d.toLowerCase()
A:{if("five"===v||"fiver"===v){w=5
break A}if("ten"===v||"tenner"===v){w=10
break A}if("twenty"===v){w=20
break A}if("fifty"===v){w=50
break A}if("hundred"===v){w=100
break A}w=A.bx(v)
break A}return w},
bx(d){var w=B.c("[^\\d.]",!1,!1,!1)
w=B.dp(B.C(d,w,""))
return w==null?0:w},
eg_(d,e){var w=new A.c2u(),v=new A.c2t(w),u=d+" "+e,t=$.dat(),s=!1
if(t.b.test(u)){t=$.lu()
if(!t.b.test(u)){t=$.dMl()
if(!t.b.test(d)){t=B.c("^\\W*and\\b",!1,!1,!1)
t=t.b.test(e)}else t=!0}else t=s}else t=s
if(t)return!0
t=$.lu()
return t.b.test(u)&&J.q(v.$1(d),w.$1(d))&&J.q(v.$1(e),w.$1(e))&&A.eg0(d,e,u,w,v)},
eg0(d,e,f,g,h){var w=$.dNN()
if(w.b.test(d)){w=$.dO7()
w=!w.b.test(e)}else w=!1
$.uv=w
try{w=J.q(h.$1(f),g.$1(f))
return!w}finally{$.uv=!1}},
efZ(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=new A.c2s(),j=$.dLw().q(d)
if(j!=null){k=j.b[1]
k.toString
return k}w=$.dLu().q(d)
if(w!=null){v=B.c("each|apiece|head|person",!1,!1,!1)
u=w.b
t=u[5]
t.toString
if(!v.b.test(t)){v=B.c("\\b(?:each|all)\\b",!1,!1,!1)
t=u[2]
s=t
s.toString
t=C.c.aa(d,C.c.br(d,s)+t.length)
r=v.b.test(t)}else r=!0
v=u[3]
if(v.toLowerCase()==="both")q=2
else{v=v
v.toString
q=A.iY(v)}v=u[4]
v.toString
v=A.bx(v)
return k.$2(w,v*(r?q:1))}p=$.dLU().q(d)
if(p!=null){v=p.b[2]
v.toString
return k.$2(p,A.bx(v)/2)}o=$.dMt().q(d)
if(o!=null){v=B.c(",|\\band\\b",!1,!1,!1)
u=o.b
t=u[3]
t.toString
q=v.bb(0,B.C(t,", and"," and")).gu(0)
v=u[4]
v.toString
return k.$2(o,A.bx(v)*(q+1))}n=$.dNx().q(d)
if(n!=null){v=n.b
u=v[3]
if(u==null){v=v[4]
v.toString}else v=u
return k.$2(n,A.bx(v))}m=$.dL9().q(d)
if(m!=null){v=m.b[3]
v.toString
return k.$2(m,A.bx(v))}l=$.dLA().q(d)
if(l!=null){k=l.b
v=k[3]
v.toString
v=A.bx(v)
k=k[2]
k.toString
k=v<A.bx(k)}else k=!1
if(k){k=l.b
return B.e(k[1])+B.e(k[3])}return d},
djT(d,e){var w,v,u,t,s=B.aF(d),r=s==null||!s.e?null:$.dNm().q(e)
if(r==null)return e
w=Math.abs(s.a)
v=r.b
u=v[2]
u.toString
t=B.as(u,null)*100
return C.e.T(w,100)===0&&t*2>=w&&t<=w*2&&w>=1e4?C.c.di(e,0,r.gbp(),B.e(v[1])+B.e(v[2])+".00"):e},
EM(d){var w,v,u,t,s,r,q
d=C.c.A(C.c.A(C.c.A(C.c.A(d,$.dOe(),new A.c1A()),$.dKX(),new A.c1B()),$.dKM(),new A.c1C()),$.dLG(),new A.c1D())
w=$.uv?null:A.djE(d)
if(w!=null)return w
v=$.uv?null:A.F4(d)
u=A.djS(v==null?d:v)
if(u!==d)return u
t=$.d7K().q(d)
s=t==null?null:t.b[0]
if(s==null)return u
r=C.c.aa(d,s.length)
q=A.djS(r)
return q===r?u:s+q},
djS(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=C.c.auU(C.c.A(C.c.A(C.c.A(C.c.A(C.c.F(C.c.A(C.c.A(C.c.F(C.c.A(C.c.F(C.c.F(C.c.A(C.c.A(C.c.A(C.c.F(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.F(C.c.A(C.c.F(C.c.F(C.c.A(A.dnQ(d),$.dLf(),new A.c1E()),$.dLc(),""),$.dKY(),""),$.dKU(),new A.c1F()),$.dMk(),""),$.dO3(),new A.c1G()),$.dO6(),new A.c1R()),$.dLS(),new A.c21()),$.dMv(),new A.c2c()),$.dNk(),new A.c2n()),$.dNZ(),new A.c2o()),$.dNn(),new A.c2p()),$.dL2(),new A.c2q()),$.dLL(),new A.c2r()),$.dO1(),new A.c1H()),$.dLy(),new A.c1I()),$.dMd(),""),$.dKZ(),new A.c1J()),$.dNS(),new A.c1K()),$.dO5(),new A.c1L()),$.dM0(),""),$.dO2(),""),$.dLJ(),new A.c1M()),$.dM3(),""),$.dNg(),new A.c1N()),$.dOd(),new A.c1O()),$.dMn(),"create it"),$.dLk(),new A.c1P()),$.dNF(),new A.c1Q()),$.dMN(),new A.c1S()),$.dO4(),new A.c1T())),j=$.dLb().q(k)
if(j!=null){w=j.b[2]
if(w==null)w=""
k=B.C("make those "+w+" into one","  "," ")}k=C.c.A(k,$.dLN(),new A.c1U())
v=$.dOs().q(k)
if(v!=null){w=v.b[1]
w.toString
w=A.dk(A.d2(w).a).length!==0}else w=!1
if(w){w=v.b
u=w[2]
u.toString
u=A.djQ(u)
t=w[3]
t.toString
s=u-A.bx(t)
if(s>0)k=B.e(w[1])+" "+C.h.az(s,2)}r=$.dNP().q(k)
if(r!=null){w=r.b
u=w[1]
k=B.e(u)+" "+B.e(w[2])+", "+B.e(u)+" "+B.e(w[3])}q=$.dNo().q(k)
if(q!=null){w=q.b[3]
w.toString
w=A.dk(A.d2(w).a).length!==0}else w=!1
if(w){w=q.b
k=B.e(w[1])+", "+B.e(w[3])+" "+B.e(w[2])}p=$.dLn().q(k)
if(p!=null)k="for "+B.e(p.b[1])
w=C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.F(C.c.F(A.efZ(C.c.A(k,$.dLK(),new A.c1V())),$.dME(),""),$.dLF(),"on the 1st"),$.dNz(),new A.c1W()),$.dN8(),new A.c1X()),$.dM5(),new A.c1Y()),$.dN1(),new A.c1Z()),$.dLl(),new A.c2_()),$.dMf(),new A.c20()),$.dOt(),new A.c22()),$.dNc(),new A.c23()),$.dMI(),new A.c24()),$.dOh(),new A.c25()),$.dMp(),new A.c26())
u=$.dMi()
w=C.c.A(C.c.A(C.c.A(B.aq(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.F(C.c.A(C.c.F(C.c.F(C.c.A(B.aq(C.c.F(C.c.F(C.c.A(B.C(w,u,""),$.dOm(),new A.c27()),$.dKS(),""),$.dNe(),"gas "),$.dMF(),new A.c28(),null),$.dMe(),new A.c29()),$.dNH(),"split it "),$.dL3(),"between "),$.dNB(),new A.c2a()),$.dLz(),"split it in half"),$.dM2(),new A.c2b()),$.dMu(),A.epo()),$.dLv(),new A.c2d()),$.dKO(),new A.c2e()),$.dLd(),new A.c2f()),$.dLV(),new A.c2g(),null),$.dNG(),new A.c2h()),$.dO_(),new A.c2i()),$.dNW(),new A.c2j())
u=$.dOl()
w=B.C(w,u,"last Saturday")
u=$.dOk()
k=C.c.A(C.c.A(C.c.F(C.c.A(C.c.F(C.c.F(B.C(w,u,"weekly shop"),$.dL1(),"refund for bottles"),$.dMb(),"every month on the 31st"),$.dMV(),new A.c2k()),$.dL6(),"cashback"),$.dLQ(),new A.c2l()),$.dNI(),new A.c2m())
if(!$.uv)k=A.aq_(k)
o=$.dMA().q(k)
if(o!=null){w=o.b
k=w[1]
if(k==null){w=w[2]
w.toString
k=w}}n=$.dL0().q(k)
if(n!=null){w=n.b
u=w[1]
k=B.e(u)+" "+B.e(w[2])+", "+B.e(u)+" "+B.e(w[3])}m=$.dNr().q(k)
if(m!=null){w=m.b[3]
w.toString
w=A.dk(A.d2(w).a).length!==0}else w=!1
if(w){w=m.b
u=w[1]
t=w[3]
l=w[2]
l.toString
if(w[4]==null)w=l
else w=C.h.az(A.bx(l)/2,2)
k=B.e(u)+", "+B.e(t)+" "+w}return k},
aq_(b4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=new A.c1y(),b3=$.dN_().q(b4)
if(b3==null)b3=$.dMQ().q(b4)
if(b3!=null){w=b3.b[1]
w.toString
w=A.dk(A.d2(w).a).length!==0}else w=!1
if(w){w=b3.b
v=w[1]
v.toString
u=w[3]
u.toString
t=A.jy(v,u)
v=w[1]
v.toString
u=w[2]
u.toString
if(t<A.jy(v,u)){w=w[1]
w.toString
return b2.$2(w,t)}}s=$.dLt().q(b4)
if(s!=null){w=s.b[1]
w.toString
w=A.dk(A.d2(w).a).length!==0}else w=!1
if(w){w=s.b
v=w[1]
u=v
u.toString
v=v
v.toString
w=w[2]
w.toString
return b2.$2(u,A.jy(v,w)/2)}r=$.dNA().q(b4)
if(r!=null){w=r.b
v=w[1]
u=v
u.toString
v=v
v.toString
q=w[2]
q.toString
q=A.jy(v,q)
w=w[3]
w.toString
return b2.$2(u,q/A.iY(w))}p=$.dN5().q(b4)
if(p!=null){w=p.b
v=w[1]
u=v
u.toString
v=v
v.toString
q=w[2]
q.toString
q=A.jy(v,q)
w=w[3]
w.toString
return b2.$2(u,q*(100-A.apZ(w))/100)}o=$.dN7().q(b4)
if(o!=null){w=o.b
v=w[1]
u=v
u.toString
v=v
v.toString
q=w[2]
q.toString
q=A.jy(v,q)
w=w[3]
w.toString
return b2.$2(u,q*(100+A.apZ(w))/100)}n=$.dL5().q(b4)
if(n!=null){w=n.b
v=w[2]
v.toString
v=A.bx(v)
u=w[1]
u.toString
t=v-A.bx(u)
if(t>0){w=w[3]
w.toString
return b2.$2(w,t)}}m=$.dLY().q(b4)
if(m!=null){w=m.b
v=w[1]
v.toString
v=A.bx(v)
u=w[3]
u.toString
t=v-A.bx(u)
if(t>0){w=w[2]
w.toString
return b2.$2(w,t)}}l=$.dMY().q(b4)
if(l!=null){w=l.b
v=w[3]
v.toString
t=A.bx(v)
v=t>0?t:A.apZ(v)
u=w[1]
u.toString
w=w[2]
w.toString
w=v>=A.jy(u,w)}else w=!1
if(w){w=l.b
v=w[1]
u=v
u.toString
v=v
v.toString
w=w[2]
w.toString
return b2.$2(u,A.jy(v,w))}k=$.dNy().q(b4)
if(k!=null){w=k.b
return B.e(w[1])+" "+B.e(w[2])}j=$.dLR().q(b4)
if(j!=null){w=j.b
v=w[1]
v.toString
v=A.bx(v)
u=w[2]
u.toString
t=v-A.bx(u)
if(t>0){w=w[3]
w.toString
return b2.$2(w,t)}}i=$.dL7().q(b4)
if(i!=null){w=i.b
v=w[1]
v.toString
v=A.bx(v)
u=w[3]
u.toString
t=v-A.bx(u)
if(t>0){w=w[2]
w.toString
return b2.$2(w,t)}}h=$.dNt().q(b4)
if(h!=null){w=h.b
return B.e(w[1])+" "+B.e(w[2])}g=$.dLW().q(b4)
if(g!=null){w=g.b
return"refund from "+B.e(w[2])+" "+B.e(w[1])}f=$.dNJ().q(b4)
if(f!=null){w=f.b
v=w[2]
u=v
u.toString
v=v
v.toString
q=w[1]
q.toString
q=A.jy(v,q)
w=w[3]
w.toString
return b2.$2(u,q/A.iY(w))}e=$.dLH().q(b4)
if(e!=null){w=e.b
v=w[1]
v.toString
u=w[3]
u.toString
t=A.jy(v,u)
v=w[1]
v.toString
u=w[2]
u.toString
if(t<A.jy(v,u)){w=w[1]
w.toString
return b2.$2(w,t)}}d=$.dLX().q(b4)
if(d!=null){w=d.b
v=w[2]
u=v
u.toString
v=v
v.toString
w=w[1]
w.toString
return b2.$2(u,A.jy(v,w)/2)}a0=$.dMW().q(b4)
if(a0!=null){w=a0.b
v=w[1]
u=v
u.toString
v=v
v.toString
q=w[2]
q.toString
q=A.jy(v,q)
w=D.kP.h(0,w[3].toLowerCase())
w.toString
return b2.$2(u,q/w)}a1=$.dMJ().q(b4)
if(a1!=null){w=a1.b
v=w[3]
v.toString
u=w[2]
u.toString
a2=A.jy(v,u)
u=w[3]
u.toString
w=w[1]
w.toString
return b2.$2(u,a2*(100-A.apZ(w))/100)}a3=$.dMK().q(b4)
if(a3!=null){w=a3.b
v=w[2]
v.toString
u=w[3]
u.toString
a2=A.jy(v,u)
u=w[2]
u.toString
w=w[1]
w.toString
return b2.$2(u,a2*(100-A.apZ(w))/100)}a4=$.dMG().q(b4)
if(a4!=null){w=a4.b
v=w[2]
v.toString
u=w[1]
u.toString
u=A.jy(v,u)
v=w[2]
v.toString
q=w[3]
q.toString
t=u-A.jy(v,q)
if(t>0){w=w[2]
w.toString
return b2.$2(w,t)}}for(w=$.dN0(),v=w.length,a5=0;a5<w.length;w.length===v||(0,B.p)(w),++a5){u=w[a5]
a6=u.a.q(b4)
if(a6==null)continue
a7=new A.c1x(a6)
q=a7.$1("n")
q.toString
a8=a7.$1("s")
a8.toString
a2=A.jy(q,a8)
if(a7.$1("v")==null)t=0
else{a8=a7.$1("v")
a8.toString
t=A.jy(q,a8)}if(a7.$1("k")==null)a9=0
else{a8=a7.$1("k")
a8.toString
b0=B.b4(a8,null)
a8=b0==null?D.XQ.h(0,a8.toLowerCase()):b0
a9=a8==null?0:a8}switch(u.b){case"part":u=t<a2?t:0
break
case"minus":u=a2-t
break
case"half":u=a2/2
break
case"div":u=a9>1?a2/a9:0
break
case"frac":u=D.kP.h(0,a7.$1("f").toLowerCase())
u.toString
u=a2/u
break
case"was":u=t>a2?a2:0
break
default:u=t>a2&&D.f_Z.j(0,t)?a2:0
break}if(u>0)return b2.$2(q,u)}b1=$.dMH().q(b4)
if(b1!=null){w=b1.b[4]
w.toString
w=A.dk(A.d2(w).a).length===0}else w=!1
if(w){w=b1.b
v=w[1]
v.toString
u=w[2]
u.toString
u=A.jy(v,u)
v=w[1]
v.toString
q=w[3]
q.toString
t=u-A.jy(v,q)
if(t>0){w=w[1]
w.toString
return b2.$2(w,t)}}w=A.F4(b4)
return w==null?b4:w},
ZF(d){var w,v,u,t,s=B.I(x.V)
for(w=B.c("\\d+(?:\\.\\d+)?",!1,!1,!1).bb(0,d),w=new B.dF(w.a,w.b,w.c),v=x.d;w.k();){u=w.d
t=(u==null?v.a(u):u).b[0]
t.toString
s.D(0,B.cJ(t))}return s},
c2v(d,e){var w,v,u,t,s,r,q=$.dKi()
if(q.b.test(d)){q=$.d_R()
q=q.b.test(e)&&A.dk(A.d2(e).a).length!==0}else q=!1
if(q)return!1
w=$.uv
$.d4S=$.uv=!0
q=d+" "+e
v=A.EM(q)
u=A.aq_(v)
t=A.aq_(A.EM(d))
s=A.aq_(A.EM(e))
$.uv=w
$.d4S=!1
if(u!==v&&u!==t+" "+e)return!0
if(A.egN(d,e))return!0
r=A.ZF(q)
return r.Pj(A.ZF(t))&&r.Pj(A.ZF(s))&&!r.Pj(A.ZF(u))},
apZ(d){var w=B.b4(d,null)
if(w==null)w=D.dQt.h(0,d.toLowerCase())
return w==null?0:w},
jy(d,e){var w=A.bx(e),v=A.dk(A.d2(d).a),u=B.c("^\\D*\\d{3,4}\\D*$",!1,!1,!1)
return u.b.test(e)&&v.length!==0&&w>C.b.gG(v).e.b*12?w/100:w},
efV(d){return A.dk(A.d2(d).a).length!==0},
efW(l0,l1,l2,l3,l4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1,h2,h3,h4,h5,h6,h7,h8,h9,i0,i1,i2,i3,i4,i5,i6,i7,i8,i9,j0,j1,j2,j3,j4,j5,j6,j7,j8,j9,k0,k1,k2,k3,k4=null,k5="same again",k6="delete that",k7="swap them",k8=$.dat().q(l3),k9=k8==null?k4:k8.b[1]
if(k9!=null){k8=C.c.c0(k9,B.c("\\s*,\\s*(?:and )?|\\s+and\\s+",!1,!1,!1))
w=B.B(k8).i("o<1>")
v=B.x(new B.o(k8,new A.c1i(),w),w.i("v.E"))
if(v.length>1){u=B.d([],x.R)
for(k8=v.length,w=x.a,t=l2,s=0;s<v.length;v.length===k8||(0,B.p)(v),++s,t=q){r=l1.b1(C.j,"create a category "+v[s],l4)
q=B.x(t,w)
p=r.b
C.b.C(q,p)
C.b.C(u,p)}l0.bX=l0.b0=l0.bD=""
return new B.J(t,u,F.aQ)}}k8=B.d([],x.R)
for(w=J.b1(l2),q=w.gH(l2);q.k();){p=q.gv()
if(p.e)o=!(p.x!=null&&p.w!=null)&&!p.at
else o=!1
if(o)k8.push(p)}n=new A.c1w(l0,l2)
m=$.dNd().q(l3)
l=m==null?k4:l1.ra("move 1 to "+B.e(m.b[1]))
if(l!=null){q=w.b4(l2,new A.c1j())
k=B.aF(new B.o(q,new A.c1k(l),q.$ti.i("o<v.E>")))
if(k!=null){k8=m.b[2]
k8.toString
return n.$2(k,C.h.a6(A.bx(k8)*100))}}q=$.dM7()
if(q.b.test(l3)){j=B.aF(w.b4(l2,new A.c1m()))
if(j==null)return new B.J(l2,C.j,B.I(x.a))
j.e=!0
j.db=null
l0.bX=l0.b0=l0.bD=""
return new B.J(l2,C.j,B.aO([j],x.a))}i=B.aF(l2)
h=B.aF(l0.mO)
q=!1
if(i!=null)if(h!=null)if(i.e)if(h.e)if(w.gu(l2)===l0.mO.length)if(i.a===h.a){p=i.c
o=h.c
if(p!==o)if(o.length!==0){p=B.c("\\d",!0,!1,!1)
o=l0.i7
if(!p.b.test(o)){q=$.dKT()
q=q.b.test(l3)}}}if(q){i.db=null
i.db=i.aY()
i.c=h.c
i.b=h.b
l0.bX=l0.b0=l0.bD=""
return new B.J(l2,C.j,B.aO([i],x.a))}g=B.aF(l2)
q=!1
if(g!=null){if(g.e)q=!(g.x!=null&&g.w!=null)
k=g}else k=k4
if(q){f=$.dMc().q(l3)
if(f==null)f=$.dap().q(l3)
if(f!=null){q=k.a
p=f.b[1]
p.toString
p=Math.abs(q)>A.bx(p)*100
q=p}else q=!1
if(q)l0.bJ="minus "+B.e(f.b[1])
q=$.dNV().q(l3)
e=q==null?k4:q.b[1]
if(e!=null){q=$.dO8()
p=k.c
q=q.b.test(p)}else q=!1
if(q)l0.bJ="and water bill "+e}q=$.dKL().q(l3)
d=q==null?k4:q.b[1]
if(d!=null&&w.gaJ(l2))l0.bJ="make it "+d
q=$.dNL()
if(q.b.test(l3)){q=B.aF(l2)
q=(q==null?k4:q.z)==null}else q=!1
if(q)l0.bJ="monthly"
a0=B.aF(l2)
q=!1
if(a0!=null){if(a0.e)q=!(a0.x!=null&&a0.w!=null)
k=a0}else k=k4
if(q){a1=$.dLC().q(l3)
q=$.dN2().q(l3)
a2=q==null?k4:q.b[1]
q=$.dKF().q(l3)
a3=q==null?k4:q.b[1]
a4=A.d2(l3).a
if(a4.length===1&&C.b.gZ(a4).a===D.a4){q=C.b.gZ(a4).e
if((q==null?0:q)>=100){q=C.b.gZ(a4).e
q.toString
a5=q}else{q=C.b.gZ(a4).d
a5=q}}else a5=0
a6=$.dKN().q(l3)
q=$.dLe().q(l3)
if(q==null)a7=k4
else{q=q.b[1]
a7=q==null?k4:q.toLowerCase()}q=$.dMP()
if(q.b.test(l3))l0.bJ="twice"
q=$.dMM()
if(q.b.test(l3))l0.bJ=k5
q=$.dNl().q(l3)
a8=q==null?k4:q.b[1]
if(a8!=null)l0.bJ="another "+a8
if(a1!=null){q=a1.b
p=q[1]
if(p==null){q=q[2]
q.toString}else q=p
a9=C.h.a6(A.bx(q)*100)
q=Math.abs(k.a)
if(a9<q)return n.$2(k,q+a9)}q=$.dax().q(l3)
b0=q==null?k4:q.b[1]
if(b0!=null&&A.bx(b0)*100>Math.abs(k.a))l0.bJ="make it "+b0
q=$.dNj().q(l3)
b1=q==null?k4:q.b[1]
if(b1!=null&&k.a<0&&A.bx(b1)*100<Math.abs(k.a))l0.bJ="minus "+b1
q=$.dNE().q(l3)
b2=q==null?k4:q.b[1]
if(b2!=null)return n.$2(k,Math.abs(k.a)*A.iY(b2))
b3=$.dN9().q(l3)
if(b3!=null){k8=b3.b
w=k8[1]
w.toString
w=A.iY(w)
k8=k8[2]
k8.toString
a9=w*C.h.a6(A.bx(k8)*100)
return a9===Math.abs(k.a)?new B.J(l2,C.j,B.I(x.a)):n.$2(k,a9)}b4=$.dNf().q(l3)
q=!1
if(b4!=null){p=b4.b
o=p[2]
o.toString
if(A.djP(l1,o)){q=p[2]
q.toString
q=!C.c.ae(q,"saving")}b5=b4}else b5=k4
if(q){q=b5.b
l0.bJ="another booking, "+B.e(q[2])+" "+B.e(q[1])}q=$.dNU().q(l3)
b6=q==null?k4:q.b[1]
if(b6!=null)l0.bJ="delete "+b6
q=$.dMw().q(l3)
b7=q==null?k4:q.b[1]
if(b7!=null){q=A.djP(l1,b7)
b8=b7}else{b8=k4
q=!1}if(q)l0.bJ="put it under "+B.e(b8)
if(a2!=null&&A.bx(a2)*100<Math.abs(k.a))l0.bJ="make it "+a2
if(a3!=null&&A.bx(a3)*150<Math.abs(k.a)){n.$2(k,C.h.a6(A.bx(a3)*100))
l0.bJ="monthly"}q=!1
if(a6!=null)if(k.a>0){q=$.dM9()
p=l0.i7
q=q.b.test(p)&&!l0.mP}if(q){q=a6.b
l0.bJ=B.e(q[1])+" gave me "+B.e(q[2])}if(C.e.T(a5,100)!==0){q=Math.abs(k.a)
q=C.e.T(q,100)===0&&C.e.a8(a5,100)===C.e.a8(q,100)}else q=!1
if(q)l0.bJ="make it "+C.h.az(a5/100,2)
q=$.dKR()
if(q.b.test(l3)&&w.gu(l2)>1&&l0.mO.length===0)l0.bJ="put it together"
q=$.dMT().q(l3)
b9=q==null?k4:q.b[1]
if(b9!=null&&C.c.bL(k.c.toLowerCase()," bill")){k.db=null
k.db=k.aY()
k.c=A.lC(b9)
return new B.J(l2,C.j,B.aO([k],x.a))}if(!(a7!=null&&C.b.B(B.d(k.c.toLowerCase().split(" "),x.s),new A.c1n(a7)))){q=$.dLP()
q=q.b.test(l3)}else q=!0
if(q)return new B.J(l2,C.j,B.I(x.a))}c0=$.dNv().q(l3)
if(c0!=null)l0.bJ="scrap that, "+B.e(c0.b[1])
c1=$.dar().q(l3)
if(c1!=null){q=c1.b
l0.bJ=B.e(q[2])+" of that was "+B.e(q[1])}q=!1
if(w.gu(l2)>1)if(l0.mO.length===0){q=$.day().q(l3)
q=(q==null?k4:q.b[1])!=null}if(q)l0.bJ="all "+B.e($.day().q(l3).b[1])
if(w.gaJ(l2)){q=$.dKW()
q=q.b.test(l3)}else q=!1
if(q)return new B.J(l2,C.j,B.I(x.a))
q=$.dM_().q(l3)
c2=q==null?k4:q.b[1]
if(c2!=null&&w.gaJ(l2))l0.bJ="no "+c2
q=$.dLr()
if(q.b.test(l3)){q=$.dao()
p=l0.i7
q=!q.b.test(p)}else q=!1
if(q)l0.bJ=k6
q=$.dN6().q(l3)
c3=q==null?k4:q.b[1]
if(c3!=null){q=$.daw()
p=l0.i7
q=q.b.test(p)}else q=!1
if(q)l0.bJ=c3+" percent off"
q=$.daw()
if(q.b.test(l3))return new B.J(l2,C.j,B.I(x.a))
c4=B.aF(l2)
if(c4!=null&&c4.e&&c4.x!=null&&c4.w!=null){q=$.dMR().q(l3)
c5=q==null?k4:q.b[1]
if(c5!=null)return n.$2(c4,C.h.a6(A.bx(c5)*100))
q=$.dNb().q(l3)
c6=q==null?k4:q.b[1]
if(c6!=null)return n.$2(c4,Math.abs(c4.a)+C.h.a6(A.bx(c6)*100))}if(k8.length===0)return k4
c7=C.b.gG(k8)
q=$.dLg()
if(q.b.test(l3)){q=B.d([],x.t)
for(p=B.c("\\d",!1,!1,!1).bb(0,l3),p=new B.dF(p.a,p.b,p.c),o=x.d;p.k();){b5=p.d
c8=(b5==null?o.a(b5):b5).b[0]
c8.toString
q.push(B.as(c8,k4))}if(B.bm(q,0,x.S).aS(0,new A.c1o(q)))return new B.J(l2,C.j,B.I(x.a))}q=$.dNT()
if(q.b.test(l3)&&k8.length>1){k=k8[k8.length-2]
c9=Math.abs(k.a)-Math.abs(c7.a)
if(c9>0)return n.$2(k,c9)}q=$.dMS()
p=l0.i7
if(q.b.test(p)){q=$.d7P()
q=q.b.test(l3)}else q=!1
if(q)return new B.J(l2,C.j,B.I(x.a))
q=$.dOp().q(l3)
d0=q==null?k4:q.b[1]
if(d0!=null&&C.h.a6(A.bx(d0)*100)===Math.abs(c7.a))return new B.J(l2,C.j,B.I(x.a))
q=$.dNh().q(l3)
d1=q==null?k4:q.b[1]
if(d1!=null)l0.bJ="no it was "+d1
q=$.dKV().q(l3)
d2=q==null?k4:q.b[1]
if(d2!=null)l0.bJ="put that in a new category "+d2
d3=$.dLT().q(l3)
if(d3!=null)if(d3.b[1]==null){q=B.c("already",!1,!1,!1)
q=q.b.test(l3)}else q=!0
else q=!1
if(q)l0.bJ=k6
d4=$.dOa().q(l3)
if(d4!=null){q=d4.b
d5=q[2]
if(d5==null){p=q[3]
p.toString
d5=p}d6=q[1]
if(d6==null){q=q[4]
q.toString
d6=q}if(A.bx(d5)*100<Math.abs(c7.a))l0.bJ=d5+" of that was "+d6}q=$.dLp().q(l3)
d7=q==null?k4:q.b[1]
if(d7!=null){q=B.c("\\b(?:back|return|refund)",!1,!1,!1)
q=q.b.test(l3)}else q=!1
if(q)l0.bJ="minus "+d7
q=$.dLa().q(l3)
d8=q==null?k4:q.b[1]
if(d8!=null){q=B.c("^(?:that|it|this|the last one)$",!1,!1,!1)
l0.bJ=q.b.test(d8)?k6:"delete "+d8}if(c7===w.gG(l2))for(q=$.dMh(),s=0;s<31;++s){p=q[s]
d9=p.b
b5=p.a.q(l3)
if(b5==null)continue
q=b5.b
if(q.length-1>0){p=q[1]
p.toString}else p=""
p=B.ha(d9,"{1}",p,0)
if(q.length-1>1){q=q[2]
q.toString}else q=""
l0.bJ=B.ha(p,"{2}",q,0)
break}q=$.dM4().q(l3)
e0=q==null?k4:q.b[1]
if(!(C.b.B($.dL8(),new A.c1p(l3))&&l1.ra(l3)==null))q=e0!=null&&C.h.a6(A.bx(e0)*100)===Math.abs(c7.a)
else q=!0
if(q)return new B.J(l2,C.j,B.I(x.a))
q=$.dM8()
if(!q.b.test(l3)){q=$.dOj()
if(q.b.test(l3)){q=$.dN3()
p=l0.i7
q=!q.b.test(p)}else q=!1}else q=!0
if(q)return new B.J(l2,C.j,B.I(x.a))
e1=$.dMm().q(l3)
e2=$.dNX().q(l3)
if(c7===w.gG(l2))q=(e1==null?e2:e1)!=null
else q=!1
if(q){if(e1!=null)e3=A.djR(e1)
else{e2.toString
e3=1-A.djR(e2)}if(e3>0&&e3<1)return n.$2(c7,C.h.a6(Math.abs(c7.a)*e3))}q=$.dMD().q(l3)
e4=q==null?k4:q.b[1]
if(e4!=null)l0.bJ="add a note "+e4
q=$.dNs()
if(q.b.test(l3))l0.bJ=k5
e5=new A.c1u(k8)
e6=$.dNM().q(l3)
e7=$.dLZ().q(l0.i7)
q=!1
if(e6!=null)if(e7!=null){q=e6.b[1]
q.toString
q=C.h.a6(A.bx(q)*100)
p=e7.b[1]
p.toString
p=q*A.iY(p)===Math.abs(c7.a)
q=p}if(q)return new B.J(l2,C.j,B.I(x.a))
e8=$.dND().q(l3)
if(e8!=null){q=e8.b[1]
q.toString
a9=C.h.a6(A.bx(q)*100)
if(a9>0&&a9<Math.abs(c7.a))return n.$2(c7,a9)}e9=$.daq().q(l3)
if(e9!=null){q=e9.b[1]
q.toString
q=e5.$1(q)!=null}else q=!1
if(q)l0.bJ="delete "+B.e(e9.b[1])
f0=$.dLI().q(l3)
if(f0!=null){q=f0.b[1]
q.toString
q=e5.$1(q)!=null}else q=!1
if(q)return new B.J(l2,C.j,B.I(x.a))
f1=$.dLj().q(l3)
if(f1!=null){q=f1.b[1]
q.toString
f2=e5.$1(q)
if(f2!=null){f2.db=null
f2.db=f2.aY()
k8=f2.d
f2.d=B.al(B.M(k8),B.V(k8),B.ac(k8)-1,0,0,0,0)
l0.bX=l0.b0=l0.bD=""
return new B.J(l2,C.j,B.aO([f2],x.a))}}f3=$.dMs().q(l3)
if(f3!=null){q=f3.b
p=q[1]
p.toString
k=e5.$1(p)
p=q[3]
p.toString
a9=C.h.a6(A.bx(p)*100)
if(k!=null){p=k.a
q=q[2]
q.toString
q=Math.abs(p)===C.h.a6(A.bx(q)*100)}else q=!1
if(q)return n.$2(k,a9)}f4=$.dNO().q(l3)
if(f4!=null){q=f4.b
p=q[2]
p.toString
f5=new B.o(k8,new A.c1q(C.h.a6(A.bx(p)*100)),x.i)
if(f5.gu(0)===1){k8=f5.gZ(0)
q=q[1]
q.toString
return n.$2(k8,C.h.a6(A.bx(q)*100))}}f6=$.dOc().q(l3)
if(f6!=null){q=f6.b
p=q[1]
p.toString
k=e5.$1(p)
if(k!=null){k8=q[2]
k8.toString
return n.$2(k,C.h.a6(A.bx(k8)*100))}}f7=$.dNY().q(l3)
if(f7!=null){q=f7.b
p=q[2]
p.toString
k=e5.$1(p)
if(k!=null){k8=k.a
q=q[1]
q.toString
return n.$2(k,Math.abs(k8)+C.h.a6(A.bx(q)*100))}}if(k8.length===2){q=$.dOg()
q=q.b.test(l3)}else q=!1
if(q)l0.bJ=k7
f8=$.dLq().q(l3)
if(f8!=null){q=f8.b[1]
q.toString
q=e5.$1(q)!=null
b5=f8}else{b5=k4
q=!1}if(q)l0.bJ="delete "+B.e(b5.b[1])
f9=$.dLo().q(l3)
q=!1
if(f9!=null){p=f9.b
o=p[1]
o.toString
if(e5.$1(o)!=null){q=p[2]
q.toString
q=A.dk(A.d2(q).a).length!==0}b5=f9}else b5=k4
if(q){q=b5.b
l0.bJ="delete "+B.e(q[1])+", "+B.e(q[2])}q=$.dOi().q(l3)
g0=q==null?k4:q.b[1]
q=c7.db
g1=q==null?k4:Math.abs(q.a)
if(g0!=null&&g1!=null&&C.h.a6(g1/2)===Math.abs(c7.a))return n.$2(c7,C.h.a6(g1/A.iY(g0)))
g2=B.a4(new B.o(k8,new A.c1r(),x.i))
if(g2!=null){q=$.dKH()
q=q.b.test(l3)}else q=!1
if(q){for(w=k8.length,s=0;s<w;++s){k=k8[s]
k.b=g2.b
k.f=g2.f
k.as=null
k.y=g2.y}l0.bX=l0.b0=l0.bD=""
return new B.J(l2,C.j,B.bv(k8,x.a))}g3=$.dMq().q(l3)
if(g3!=null){q=g3.b
p=q[1]
p.toString
k=e5.$1(p)
if(k!=null){p=k.a
o=q[3]
o.toString
o=Math.abs(p)===C.h.a6(A.bx(o)*100)
p=o}else p=!1
if(p){k8=q[2]
k8.toString
return n.$2(k,C.h.a6(A.bx(k8)*100))}}g4=$.dMr().q(l3)
if(g4!=null){q=g4.b
p=q[1]
p.toString
g5=e5.$1(p)
if(g5!=null){k8=g5.a
q=q[2]
q.toString
return n.$2(g5,Math.abs(k8)+C.h.a6(A.bx(q)*100))}}g6=$.dNQ().q(l3)
if(g6!=null){q=g6.b
p=q[2]
p.toString
g7=e5.$1(p)
p=q[4]
p.toString
g8=e5.$1(p)
if(g7!=null&&g8!=null&&g7!==g8){k8=q[1]
k8.toString
n.$2(g7,C.h.a6(A.bx(k8)*100))
q=q[3]
q.toString
n.$2(g8,C.h.a6(A.bx(q)*100))
return new B.J(l2,C.j,B.aO([g7,g8],x.a))}}g9=$.dMo().q(l3)
if(g9!=null){q=g9.b
p=q[1]
p.toString
g7=e5.$1(p)
q=q[2]
q.toString
g8=e5.$1(q)
if(g7!=null&&g8!=null&&g7!==g8){k8=g7.a
n.$2(g7,Math.abs(g8.a))
n.$2(g8,Math.abs(k8))
return new B.J(l2,C.j,B.aO([g7,g8],x.a))}}h0=$.dMz().q(l3)
if(h0!=null){q=h0.b
p=q[1]
if(p==null)p=q[2]
q=p==null?q[3]:p
q.toString
if(e5.$1(q)!=null)l0.bJ=k8.length===1?k6:"delete "+q}if(k8.length>1){q=$.dL_()
q=q.b.test(l3)}else q=!1
if(q)return new B.J(l2,C.j,B.I(x.a))
q=$.dO9().q(l3)
h1=q==null?k4:q.b[1]
if(h1!=null)if(k8.length===1&&e5.$1(h1)!=null)l0.bJ=k6
if(k8.length>1){h2=$.dMB().q(l3)
q=h2==null
h3=q?k4:h2.b[1]
if(h3==null)h3=q?k4:h2.b[2]
if(h3!=null&&e5.$1(h3)!=null)l0.bJ="delete "+h3
f=$.dLB().q(l3)
if(f!=null){q=f.b[1]
q.toString
q=e5.$1(q)!=null}else q=!1
if(q){q=f.b
l0.bJ="everything except "+B.e(q[1])+" was "+B.e(q[2])}h4=$.dLE().q(l3)
if(h4!=null&&C.b.gE(k8).c.length!==0)l0.bJ=(C.b.gE(k8).c+" and "+c7.c+" "+B.e(h4.b[1])).toLowerCase()}h5=$.dOf().q(l3)
if(h5!=null){q=h5.b
p=q[1]
p.toString
h6=e5.$1(p)
if(h6!=null){p=q[2]
p.toString
p=A.dk(A.d2(p).a).length!==0
k=h6}else{k=k4
p=!1}if(p){k.db=null
k.db=k.aY()
k8=q[2]
k8.toString
k.c=A.lC(k8)
l0.bX=l0.b0=l0.bD=""
return new B.J(l2,C.j,B.aO([k],x.a))}}b0=$.dMj().q(l3)
if(b0!=null){q=b0.b
p=q[1]
p.toString
g7=e5.$1(p)
q=q[2]
q.toString
g8=e5.$1(q)
if(g7!=null&&g8!=null&&g7!==g8&&g7.d.l(0,g8.d)){k8=g7.a
q=g8.a
w.W(l2,g8)
return n.$2(g7,Math.abs(k8)+Math.abs(q))}}h7=$.dO0().q(l3)
if(h7==null)h8=k4
else{q=h7.b
p=q[1]
if(p==null){q=q[2]
q.toString}else q=p
h8=e5.$1(q)}if(h8!=null)return n.$2(h8,Math.abs(h8.a)*2)
h9=$.dNi().q(l3)
if(h9==null)i0=k4
else{q=h9.b[1]
q.toString
i0=e5.$1(q)}if(i0!=null){i0.db=null
i0.db=i0.aY()
k8=h9.b[2]
k8.toString
i0.c=A.lC(k8)
l0.bX=l0.b0=l0.bD=""
return new B.J(l2,C.j,B.aO([i0],x.a))}if(c7===w.gG(l2)){i1=Math.abs(c7.a)
q=$.dOv()
if(q.b.test(l3)&&i1>=1000)return n.$2(c7,C.e.a8(i1,10))
q=$.dOu()
if(q.b.test(l3))return n.$2(c7,i1*10)
q=$.dOn()
if(q.b.test(l3))return n.$2(c7,i1*2)
q=$.dOr().q(l3)
d5=q==null?k4:q.b[1]
if(d5==null){q=$.dNC().q(l3)
d5=q==null?k4:q.b[1]}a9=d5==null?0:C.h.a6(A.bx(d5)*100)
if(a9>i1&&a9<=i1*2)return n.$2(c7,a9)}i2=$.dOb().q(l3)
if(i2!=null){q=i2.b
p=q[1]
p.toString
p=e5.$1(p)
p=p==null?k4:Math.abs(p.a)
q=q[2]
q.toString
q=p===C.h.a6(A.bx(q)*100)}else q=!1
if(q)return new B.J(l2,C.j,B.I(x.a))
q=$.dMx()
if(q.b.test(l3)){c7.db=null
c7.db=c7.aY()
c7.y=null
c7.Q=!1
c7.b=c7.as=null
l0.bX=l0.b0=l0.bD=""
return new B.J(l2,C.j,B.aO([c7],x.a))}i3=$.dKK().q(l3)
if(i3!=null){q=x.X
l=B.a4(new B.o(new B.i9(w.jr(l2,new A.c1s(),x.T),q),new A.c1t(i3),q.i("o<v.E>")))
if(l!=null)l0.bJ=B.e(i3.b[1])+" in a new category "+l}q=$.dLO().q(l3)
i4=q==null?k4:q.b[1]
if(i4!=null){a9=C.h.a6(A.bx(i4)*100)
i1=Math.abs(c7.a)
if(a9>i1&&a9<=i1*3/2)return n.$2(c7,a9)}q=$.dKP().q(l3)
i5=q==null?k4:q.b[1]
if(i5!=null){q=$.dao()
p=l0.i7
q=q.b.test(p)}else q=!1
if(q)l0.bJ="delete "+i5
q=$.dMU()
if(q.b.test(l3)){q=B.c("\\bhalf\\b",!1,!1,!1)
p=l0.i7
q=q.b.test(p)}else q=!1
if(q)return new B.J(l2,C.j,B.I(x.a))
q=$.dM1()
if(q.b.test(l3)&&k8.length>1)return new B.J(l2,C.j,B.I(x.a))
q=$.dMg().q(l3)
i6=q==null?k4:q.b[1]
if(i6!=null&&k8.length>1&&C.h.a6(A.bx(i6)*100)===C.b.cd(k8,0,new A.c1l(),x.S))return new B.J(l2,C.j,B.I(x.a))
q=$.dKJ().q(l0.i7)
i7=q==null?k4:q.b[1]
if(i7!=null){q=$.dKQ()
q=q.b.test(l3)}else q=!1
if(q)l0.bJ=l3+" "+i7
q=$.dNR()
if(q.b.test(l3)&&k8.length>1)l0.bJ=k7
k8=$.dL4().q(l3)
d6=k8==null?k4:k8.b[1]
if(d6!=null&&!c7.Q&&c7.y==null&&!C.c.ae(d6.toLowerCase(),"a ")){c7.db=null
c7.db=c7.aY()
c7.c=A.lC(d6)
l0.bX=l0.b0=l0.bD=""
return new B.J(l2,C.j,B.aO([c7],x.a))}k8=$.dLh().q(l3)
i8=k8==null?k4:k8.b[1]
if(i8!=null)l0.bJ="that was "+(C.c.ae(i8,"the ")?"on ":"")+i8
k8=$.dLi()
if(k8.b.test(l3)){i9=c7.d
c7.db=null
c7.db=c7.aY()
c7.d=B.al(B.M(i9),B.V(i9),B.ac(i9)-1,0,0,0,0)
l0.bX=l0.b0=l0.bD=""
return new B.J(l2,C.j,B.aO([c7],x.a))}k8=$.dNa().q(l3)
j0=k8==null?k4:k8.b[1]
if(j0!=null)return n.$2(c7,Math.abs(c7.a)+C.h.a6(A.bx(j0)*100))
k8=$.dMZ().q(l3)
k8=k8==null?k4:k8.b[1]
j1=A.iY(k8==null?"":k8)
if(j1>1)return n.$2(c7,Math.abs(c7.a)*j1)
k8=$.dOo()
if(k8.b.test(l3))return new B.J(l2,C.j,B.I(x.a))
k8=$.dLs()
if(k8.b.test(l3))l0.bJ=k6
j2=$.dMa().q(l3)
if(j2!=null){k8=j2.b
q=k8[1]
l0.bJ="minus "+B.e(q==null?k8[2]:q)}k8=$.dNw()
if(k8.b.test(l3))l0.bJ="start over"
k8=$.dMX().q(l3)
j3=k8==null?k4:k8.b[1]
if(j3!=null){a9=C.h.a6(A.bx(j3)*100)
i1=Math.abs(c7.a)
if(C.e.T(i1,100)===0&&a9>i1&&a9<i1+100)return n.$2(c7,a9)}j4=$.dNu().q(l3)
k8=j4==null
j5=k8?k4:j4.b[1]
if(j5==null)j5=k8?k4:j4.b[2]
if(j5!=null)l0.bJ="no it was "+j5
k8=$.dKG()
q=l0.i7
j6=k8.b.test(q)&&c7===w.gG(l2)?$.dNK().q(l3):k4
k8=$.dN4().q(l3)
if(k8==null)k8=j6
k8=k8==null?k4:k8.b[1]
j7=A.iY(k8==null?"":k8)
if(j7>1)return n.$2(c7,Math.abs(c7.a)*j7)
j8=$.dOq().q(l3)
if(j8!=null){k8=j8.b
w=k8[2]
if(w==null){k8=k8[3]
k8.toString}else k8=w
a9=C.h.a6(A.bx(k8)*100)
i1=Math.abs(c7.a)
if(a9>i1&&a9<i1*2)return n.$2(c7,a9)}j9=$.dML().q(l3)
if(j9!=null){k8=j9.b
l0.bJ="plus "+B.e(k8[1])+" "+B.e(k8[2])}k8=$.dLD()
if(k8.b.test(l3)){a9=l0.jH
return a9>Math.abs(c7.a)?n.$2(c7,a9):new B.J(l2,C.j,B.I(x.a))}if(c7.z!=null){k8=$.dMO()
k8=k8.b.test(l3)}else k8=!1
if(k8)l0.bJ="not monthly"
if(c7.z==null)k0=k4
else{k8=$.dLM().q(l3)
k0=k8==null?k4:k8.b[1]}if(k0!=null)return n.$2(c7,C.h.a6(A.bx(k0)*100))
k8=$.dMy()
if(k8.b.test(l3))return new B.J(l2,C.j,B.I(x.a))
k8=$.dLx().q(l3)
if(k8==null)k1=k4
else{k8=k8.b[1]
k1=k8==null?k4:k8.toLowerCase()}if(k1!=null){switch(k1){case"third":k8=3
break
case"quarter":k8=4
break
default:k8=2
break}return n.$2(c7,C.h.a6(Math.abs(c7.a)/k8))}k8=$.dNp().q(l3)
k2=k8==null?k4:k8.b[1]
if(k2!=null&&A.dk(A.d2(k2).a).length!==0)l0.bJ=k2+" "+C.h.az(Math.abs(c7.a)/100,2)
k3=$.dNq().q(l3)
if(k3!=null){k8=k3.b[1]
k8.toString
k8=A.dk(A.d2(k8).a).length!==0}else k8=!1
if(k8){a9=C.h.az(Math.abs(c7.a)/100,2)
k8=k3.b
w=k8[1]
k8=k8[2]==null?a9:C.h.az(A.bx(a9)/2,2)
l0.bJ=B.e(w)+" "+k8}return k4},
w(d){return B.c(d,!1,!1,!1)},
iY(d){var w=B.b4(d,null)
if(w==null)w=D.XQ.h(0,d.toLowerCase())
return w==null?0:w},
d4H(d,e,f){var w,v,u,t,s,r,q=d.length
if(q===0||q+e.length>200)return!1
q=$.dP_()
if(q.b.test(e)){q=$.dP6()
q=q.b.test(d)}else q=!1
if(q)return!1
q=$.dQ_()
if(q.b.test(e)){w=$.uv
$.uv=!0
v=A.aq_(A.EM(d))
$.uv=w
q=!A.ZF(d).Pj(A.ZF(v))}else q=!1
if(q)return!1
q=C.c.Y(d)
u=C.c.Y(e)
t=q+" # "+u
if(f){s=$.dP1()
s=s.b.test(t)}else s=!1
if(s)return!0
if(C.b.B($.dPU(),new A.c39(t))&&!A.egc(d,e))return!0
if(A.eg_(q,u))return!0
q=B.c("^\\W*(?:(?:i|we|and|but|then|so)\\W+)*(?:gave|paid|pay|handed|(?:got )?(?:another )?\\D?\\d\\S*(?: \\w+)? off|got \\D?\\d\\S* )",!1,!1,!1)
if(!q.b.test(e)&&A.c2v(d,e))return!0
q=$.qd()
if(!q.b.test(e))return!1
q=$.dPB().q(d)
r=q==null?null:q.b[1]
if(r!=null){q=B.c("\\b(?:and|other|today|back|third|second|fourth)\\b",!1,!1,!1)
q=q.b.test(r)&&A.dk(A.d2(r).a).length!==0}else q=!1
return q},
egc(d,e){var w,v,u=$.dPV()
if(u.b.test(d)){u=B.c("[a-z] (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$",!1,!1,!1)
u=!u.b.test(e)}else u=!0
if(u)return!1
w=A.dk(A.d2(d).a)
v=A.dk(A.d2(e).a)
return w.length!==0&&v.length!==0&&C.b.gE(C.b.gG(w).e.a)!==C.b.gE(C.b.gG(v).e.a)},
ega(d,e,f,g,h){var w,v,u,t,s,r,q,p=C.c.F(h,B.c("\\btwice\\b",!1,!1,!1),"2 times"),o=g.b,n=J.an(o)
if(n.gu(o)===1){w=$.daF()
w=w.b.test(p)}else w=!1
if(w)d.kt=p
w=g.a
v=J.an(w)
if(v.gu(w)===f.length){u=$.dQ2()
u=u.b.test(h)}else u=!1
if(u){u=B.bm(w,0,x.a)
t=B.G(u)
d.mS=new B.eu(new B.o(u,new A.c3i(f),t.i("o<v.E>")),new A.c3j(),t.i("eu<v.E,l>")).cd(0,-1,new A.c3k(),x.S)}u=!1
if(n.ga7(o)){t=g.c
if(t.gu(t)===1){t=$.a4e()
if(t.b.test(h)){u=$.qd()
u=!u.b.test(h)}}}if(u)d.dE=v.br(w,g.c.gZ(0))
if(n.gu(o)===1){o=$.dOT()
o=o.b.test(h)}else o=!1
if(o)d.jF=!0
s=d.eh
d.eh=""
if(s.length!==0){d.lE=s
return}o=!0
if(f.length!==0)if(!d.fs)if(v.gu(w)===f.length){n=$.dQ5()
if(!n.b.test(h)){o=$.az_()
o=o.b.test(h)||!e.f3(h)}}if(o)return
o=B.d([],x.t)
for(n=B.bm(w,0,x.a),u=J.a_(n.a),n=n.b,t=new B.bT(u,n);t.k();){r=t.c
r=r>=0?new B.b(n+r,u.gv()):B.a5(B.b_())
q=r.a
if(!A.BD(r.b,f[q]))o.push(q)}n=o.length
if(n>1)return
n=n!==0&&f[C.b.gZ(o)].c.length!==0&&v.h(w,C.b.gZ(o)).c!==f[C.b.gZ(o)].c&&v.h(w,C.b.gZ(o)).a===f[C.b.gZ(o)].a
d.nx=n
if(o.length!==0&&!n)return
d.lE=h
d.kW=f},
eg7(d,e,f){var w,v,u,t,s,r,q,p,o,n,m=null,l=d.f0.length===0?m:$.dQ4().q(f)
if(l!=null){w=l.b
d.bJ=B.e(w[1])+"."+B.e(w[2])}w=$.a4e()
if(w.b.test(f))return!1
v=$.dOO().q(f)
u=$.dON().q(f)
w=v==null
t=w?m:v.b[1]
if(t==null)t=u==null?m:u.b[2]
if(t!=null){w=w?m:v.b[2]
if(w==null){w=u.b[1]
w.toString}s=A.d1z(e,w)
if(s.length<2)return!1
w=B.d([],x.s)
for(r=s.length,q=t+" ",p=0;p<s.length;s.length===r||(0,B.p)(s),++p)w.push(q+s[p])
d.f0=w
d.bX=d.b0=d.bD=""
return!0}w=$.daz().q(f)
o=w==null?m:w.b[1]
if(o==null||!e.f3(o))return!1
n=C.c.F(d.bD,". ","")
if(d.f0.length===0&&n.length===0)return!1
w=B.d([],x.s)
r=d.f0
if(r.length===0)w.push(n)
else C.b.C(w,r)
w.push(o)
s=A.d1z(e,C.b.ad(w," and "))
if(s.length<2)return!1
d.f0=s
d.bX=d.b0=d.bD=""
return!0},
EN(d,e){var w,v=A.d2(e).a,u=B.a4(new B.o(v,new A.c2z(),B.B(v).i("o<1>")))
if(u==null)return 0
if(u.f)return u.d
w=u.e
if(w==null)w=0
if(w>99){v=Math.abs(d.a)
v=Math.abs(w-v)<Math.abs(w*100-v)}else v=!1
return v?w:w*100},
eg2(d5,d6,d7,d8,d9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3=null,d4=$.dP0().q(d8)
if((d4==null?d3:d4.b[5])!=null){w=new A.c2V()
v=d4.b
u=v[1]
u.toString
u=w.$1(u)
t=v[3]
t.toString
s=u-w.$1(t)
if(s>0){d5.bJ=B.e(v[5])+" "+C.h.az(s,2)
return d3}}r=d5.oE
q=d5.ny
p=d5.iV
d5.oE=null
d5.ny=!1
d5.iV=""
w=J.b1(d7)
o=B.aF(w.b4(d7,new A.c2C()))
if(o==null)return d3
if(r!=null&&r.a<w.gu(d7)){v=$.dPq()
if(v.b.test(d8)){n=w.h(d7,r.a)
n.bw(r.b)
d5.bX=d5.b0=d5.bD=""
return new B.J(d7,C.j,B.aO([n],x.a))}v=$.dQf()
if(v.b.test(d8))return new B.J(d7,C.j,B.I(x.a))}m=$.dQg().q(d8)
if(m==null)m=$.dPX().q(d8)
l=$.dPg().q(d8)
k=m==null?l:m
if(k!=null){j=Math.abs(o.a)
v=k.b[1]
v.toString
s=A.EN(o,v)
if(s===j)return new B.J(d7,C.j,B.I(x.a))
if(s>0&&Math.abs(s-j)*2<=j){if(l!=null)d5.oE=new B.b(w.br(d7,o),j)
o.db=null
o.db=o.aY()
o.bw(s)
d5.bX=d5.b0=d5.bD=""
return new B.J(d7,C.j,B.aO([o],x.a))}}if(q){v=$.dP3()
v=v.b.test(d8)}else v=!1
if(v){d5.ny=!0
return new B.J(d7,C.j,B.I(x.a))}i=$.dP8().q(d8)
if(i!=null){v=i.b
u=v[1]
if(u==null){h=v[3].toLowerCase()
A:{if("five"===h||"fiver"===h){v=500
break A}if("ten"===h||"tenner"===h){v=1000
break A}if("twenty"===h){v=2000
break A}if("fifty"===h){v=5000
break A}v=1e4
break A}s=v}else{v=u
v.toString
s=A.EN(o,v)}v=B.c("\\b(?:them|him|her|with|over|handed)\\b",!1,!1,!1)
g=v.b.test(d8)
v=o.a
u=g?1:1.35
if(s>Math.abs(v)*u&&C.e.T(s,500)===0){d5.ny=!0
d5.jH=s
d5.bX=d5.b0=d5.bD=""
return new B.J(d7,C.j,B.I(x.a))}}f=d5.i8
v=!1
if(f!=null)if(d5.fK.length!==0)if(f<w.gu(d7))if(C.b.aS(d5.fK,new A.c2D(d7))){v=$.daG()
v=v.b.test(d8)}if(v){n=w.h(d7,f)
v=B.d([],x.R)
for(u=d5.fK,t=u.length,e=0;e<u.length;u.length===t||(0,B.p)(u),++e)v.push(w.h(d7,u[e]))
n.bw(C.b.cd(v,Math.abs(n.a),new A.c2E(),x.S))
for(w=v.length,e=0;e<w;++e){d=v[e]
d.db=null
d.e=!1}d5.fK=B.d([],x.t)
d5.i8=null
d5.mP=!1
d5.bX=d5.b0=d5.bD=""
w=B.aO([n],x.a)
w.C(0,v)
return new B.J(d7,C.j,w)}a0=d5.dE
a1=d5.bx
a2=d5.e_
d5.dE=-1
d5.bx=!1
d5.e_=""
a3=$.dPm().q(d8)
if(a3!=null&&o===w.gG(d7)&&o.c.toLowerCase()===a3.b[1].toLowerCase()){v=a3.b[2]
v.toString
s=A.EN(o,v)
j=Math.abs(o.a)
if(s!==j&&Math.abs(s-j)*5<=j){o.db=null
o.db=o.aY()
o.bw(s)
d5.bX=d5.b0=d5.bD=""
return new B.J(d7,C.j,B.aO([o],x.a))}}a4=d5.iw
d5.iw=""
if(a4.length!==0){s=$.d_T().q(d8)
if(s!=null){v=s.b[1]
v.toString
v=A.EN(o,v)<Math.abs(o.a)}else v=!1
if(v){d5.bX=d5.b0=d5.bD=""
d5.bJ=B.e(s.b[1])+" of that was "+a4
return d3}}v=$.dQ8().q(d8)
a5=v==null?d3:v.b[1]
if(a5!=null&&d6.f3(a5)){d5.iw=a5
return new B.J(d7,C.j,B.I(x.a))}a6=d5.kt
d5.kt=""
a7=a6.length===0?d3:$.dPp().q(d8)
if(a7!=null){v=$.daF().q(a6).b
u=v.index
v=v[1].length
t=a7.b[1]
t.toString
a8=C.c.di(a6,u,u+v,t)
s=E.pe(d6.b1(C.j,a8,d9).b)
if(s!=null){o.db=null
o.db=o.aY()
o.bw(Math.abs(s.a))
d5.kt=a8
d5.bX=d5.b0=d5.bD=""
return new B.J(d7,C.j,B.aO([o],x.a))}}a9=$.dOI().q(d8)
if(a9!=null){v=a9.b
u=v[2]
u.toString
b0=d6.vC(u,"")
b1=v[1].toLowerCase()
if(b0!=null&&w.B(d7,new A.c2N(b1))){v=B.d([],x.R)
for(w=w.gH(d7);w.k();){u=w.gv()
if(u.e)t=!(u.x!=null&&u.w!=null)&&!u.at&&u.c.toLowerCase()!==b1
else t=!1
if(t)v.push(u)}for(w=v.length,e=0;e<v.length;v.length===w||(0,B.p)(v),++e){n=v[e]
n.db=null
n.db=n.aY()
n.b=b0
n.y=null
n.f=n.Q=!1
n.as=null}d5.bX=d5.b0=d5.bD=""
return new B.J(d7,C.j,B.bv(v,x.a))}}v=$.dOL()
if(v.b.test(d8)){d5.bx=!0
return new B.J(d7,C.j,B.I(x.a))}if(a1){v=$.dPy()
v=v.b.test(d8)}else v=!1
if(v)return new B.J(d7,C.j,B.I(x.a))
b2=$.dOw().q(d8)
if(b2!=null){v=b2.b[1]
v.toString
s=A.EN(o,v)
b3=Math.abs(o.a)
if(s>0&&s<b3&&C.e.T(b3,s)===0&&C.e.fb(b3,s)<32)return new B.J(d7,C.j,B.I(x.a))}b4=$.dQ6().q(d8)
if(b4!=null)d5.bJ="rounded up to "+B.e(b4.b[1])
b5=new A.c2A(d7)
b6=new A.c2B(d5,d7)
if(a0<0||a0>=w.gu(d7))b7=d3
else{v=$.dOC().q(d8)
b7=v==null?d3:v.b[1]}if(b7!=null){v=B.a4(d6.b1(C.j,"lunch 1 "+b7,d9).b)
b8=v==null?d3:v.d
if(b8!=null)return b6.$2(B.d([w.h(d7,a0)],x.R),new A.c2O(b8))}b9=$.dPi().q(d8)
if(b9!=null){c0=w.b4(d7,new A.c2P()).gu(0)
if(c0!==2)v=c0>2&&b9.b[1]!=="two"
else v=!0
if(v){d5.bX=d5.b0=d5.bD=""
return d6.b1(d7,"put them together",d9)}}v=p.length!==0
if(v){c1=$.dPI().q(d8)
if(c1==null)b0=d3
else{u=c1.b[2]
u.toString
b0=d6.vC(C.c.F(u,B.c("^ (?:in|into|under|to) (?:the )?",!1,!1,!1),""),"")}if(b0!=null)return b6.$2(b5.$1(p),new A.c2Q(b0))
u=$.daA()
if(u.b.test(d8))return b6.$2(b5.$1(p),new A.c2R())}u=$.dPP()
if(u.b.test(d8)){if(v)c2=b5.$1(p)
else{v=d5.lC
if(v.length===0){v=B.d([],x.R)
c2=v}else{v=A.djV(v)
u=B.B(v).i("iN<1,aR>")
v=B.x(new B.iN(v,b5,u),u.i("v.E"))
c2=v}}if(J.aG(c2)!==0){d5.lC=""
return b6.$2(c2,new A.c2S())}}v=$.a4e()
u=!1
if(!v.b.test(d8)){v=$.dOZ()
if(v.b.test(d8)){v=$.dPz()
if(!v.b.test(d8))if(d6.f3(d8)){v=$.dQ0()
v=v.b.test(d8)}else v=!0
else v=u}else v=u}else v=u
if(v)return new B.J(d7,C.j,B.I(x.a))
c3=d5.hJ
d5.hJ=!1
if(c3){v=$.qd()
v=v.b.test(d8)}else v=!1
if(v){s=$.d_T().q(d8)
if(s!=null){v=s.b[1]
v.toString
c0=A.EN(o,v)
if(c0>0)return b6.$2(B.d([o],x.R),new A.c2T(c0))}}v=$.dQ9()
if(v.b.test(d8)){d5.hJ=!0
return new B.J(d7,C.j,B.I(x.a))}c4=new A.c2W()
v=o.db
j=v==null?d3:Math.abs(v.a)
v=$.dOS().b
if(v.test(d8)&&j!=null&&j!==Math.abs(o.a)&&J.q(c4.$1(j),c4.$1(Math.abs(o.a))))return new B.J(d7,C.j,B.I(x.a))
if(v.test(d8)){d5.hJ=!0
c0=Math.abs(o.a)
f=C.e.a8(c0,100)
if(f<11||f>99||C.e.T(f,10)===0||C.e.T(f,11)===0)return new B.J(d7,C.j,B.I(x.a))
return b6.$2(B.d([o],x.R),new A.c2U(f,c0))}v=$.dOG()
if(v.b.test(d8))return b6.$2(B.d([o],x.R),new A.c2F())
c5=$.dPr().q(d8)
if(c5!=null){v=c5.b[1]
v.toString
v=d6.vC(v,"")==o.b}else v=!1
if(v){v=c5.b[2]
v.toString
b0=d6.vC(v,"")
v=b0==null
if(!v&&b0!==o.b)return b6.$2(B.d([o],x.R),new A.c2G(b0))
if(v)return b6.$2(B.d([o],x.R),new A.c2H(c5))}v=$.dPD()
if(v.b.test(d8)){v=B.d([],x.R)
for(w=w.gH(d7);w.k();){u=w.gv()
if(u.e)t=!(u.x!=null&&u.w!=null)&&!u.at
else t=!1
if(t)v.push(u)}return b6.$2(v,new A.c2I())}c6=$.dPQ().q(d8)
v=B.d([],x.R)
for(u=w.gH(d7);u.k();){t=u.gv()
if(t.e)c7=!(t.x!=null&&t.w!=null)&&!t.at
else c7=!1
if(c7)v.push(t)}u=!1
if(c6!=null)if(v.length===2)if(C.b.aS(v,new A.c2J())){u=v[0]
t=u.c
c7=v[1]
u=t!==c7.c&&Math.abs(u.a)!==Math.abs(c7.a)}if(u){u=v[0].a
t=v[1].a
c7=c6.b
n=v[Math.abs(u)>Math.abs(t)===(c7[1]!=null)?0:1]
d8=C.c.di(d8,c7.index,c6.gbp(),"the "+n.c)
d5.bJ=d8}c8=$.dQb().q(d8)
if(c8!=null){n=B.aF(w.b4(d7,new A.c2K(c8)))
if(n!=null){d8=C.c.di(d8,c8.b.index,c8.gbp(),"the "+n.c)
d5.bJ=d8}}v=$.dOY().q(d8)
if(v==null)c9=d3
else{v=v.b[1]
c9=v==null?d3:v.toLowerCase()}if(c9!=null){d0=w.dt(d7,new A.c2L(c9))
v=B.d([],x.s)
u=w.e3(d7,d0<0?w.gu(d7):d0)
t=u.$ti
u=new B.b8(u,u.gu(0),t.i("b8<aP.E>"))
t=t.i("aP.E")
while(u.k()){c7=u.d
if(c7==null)c7=t.a(c7)
if(c7.e&&c7.c.length!==0)v.push(c7.c)}if(v.length===1)d5.iV=C.b.gZ(v).toLowerCase()
if(v.length>1)d5.lC=C.b.ad(v," and ")
if(v.length!==0)return new B.J(d7,C.j,B.I(x.a))}d1=w.gu(d7)<2?d3:$.dPx().q(d8)
if(d1!=null){w=d1.b[1]
w.toString
d5.e_=w
return new B.J(d7,C.j,B.I(x.a))}v=$.dPw().q(d8)
if(v==null)d2=d3
else{v=v.b[1]
d2=v==null?d3:v.toLowerCase()}if(d2!=null&&w.B(d7,new A.c2M(d2))){if(a2.length!==0){d5.bJ="the "+d2+" "+a2
return d3}d5.iV=d2}return d3},
egb(c6,c7,c8,c9,d0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=null,c5=$.dPo()
if(c5.b.test(c9))c6.bJ="new category"
w=A.efW(c6,c7,c8,c9,d0)
if(w!=null)return w
c5=x.R
v=B.d([],c5)
for(u=J.b1(c8),t=u.gH(c8);t.k();){s=t.gv()
if(s.e)r=!(s.x!=null&&s.w!=null)&&!s.at
else r=!1
if(r)v.push(s)}q=new A.c3n(v)
if(v.length!==0){p=$.dP5().q(c9)
if(p!=null){t=p.b
s=t[1]
o=("all "+B.e(s==null?t[2]:s)).toLowerCase()}else{t=$.dP4().q(c9)
if(t==null)o=c4
else{t=t.b[1]
t=t==null?c4:t.toLowerCase()
o=t}}if(o!=null){n=o==="both"?2:A.iY(C.b.gG(o.split(" ")))
m=n===0?v:B.bg(v,v.length-n,c4,x.a)
if(n<=v.length&&J.aG(m)>1){for(c5=J.a_(m);c5.k();){v=c5.gv()
v.db=null
v.db=v.aY()
u=v.a
t=Math.abs(C.h.a6(Math.abs(u)/2))
v.a=u<0?-t:t}c6.bX=c6.b0=c6.bD=""
return new B.J(c8,C.j,B.bv(m,x.a))}}l=$.dOM().q(c9)
t=l==null
k=t?c4:l.b[1]
if(k==null)k=t?c4:l.b[2]
if(k!=null&&q.$1(k))c6.bJ=k+" was "+B.e(l.b[3])
t=$.dPb().q(c9)
j=t==null?c4:t.b[1]
if(j!=null)c6.bJ="that was "+C.b.gG(j.split(" "))+"'s treat"
i=$.dPu().q(c9)
if(i!=null){t=i.b
s=t[1]
s.toString
if(q.$1(s))c6.bJ="delete "+B.e(t[1])
else{s=B.c("^(?:it|that|this)$",!1,!1,!1)
r=t[1]
r.toString
if(s.b.test(r))c6.bJ="that was "+B.e(t[2])+"'s treat"}}h=$.dPh().q(c9)
if(h!=null){t=h.b[2]
t.toString
t=q.$1(t)}else t=!1
if(t){t=h.b
c6.bJ="I meant "+B.e(t[1])+" instead of "+B.e(t[2])}t=$.dPf().q(c9)
g=t==null?c4:t.b[1]
if(g!=null)c6.bJ="no it was "+g
f=$.dPE().q(c9)
t=f==null
e=t?c4:f.b[1]
if(e==null)e=t?c4:f.b[2]
if(e!=null&&q.$1(e))c6.bJ="delete "+e
t=$.dOD().q(c9)
d=t==null?c4:t.b[1]
t=$.dPM().q(c6.i7)
a0=t==null?c4:t.b[1]
if(d!=null&&a0!=null)c6.bJ=a0+" "+d
a1=C.b.gG(v)
a2=$.dPS().q(c9)
if(a2!=null&&a1===u.gG(c8)){v=a2.b[1]
v.toString
a3=A.EN(a1,v)
a4=Math.abs(a1.a)
if(a4>0&&a3>a4&&C.e.T(a3,a4)===0&&a3<=a4*6){a1.db=null
a1.db=a1.aY()
a1.bw(a3)
c6.bX=c6.b0=c6.bD=""
return new B.J(c8,C.j,B.aO([a1],x.a))}}}a5=B.aF(c8)
v=!1
if(a5!=null)if(a5.e)if(a5.at)if(a5.y!=null){v=$.dPl()
v=v.b.test(c9)}if(v){a1=E.pe(c7.b1(C.j,c9,d0).b)
if(a1!=null)v=!(a1.x!=null&&a1.w!=null)&&a1.b==null&&a1.y==null&&a1.c.length!==0
else v=!1
if(v){a1.y=a5.y
c6.bX=c6.b0=c6.bD=""
v=B.x(u.fF(c8,u.gu(c8)-1),x.a)
v.push(a1)
return new B.J(v,B.d([a1],c5),F.aQ)}}if(u.ga7(c8)){v=$.daI()
v=v.b.test(c9)}else v=!1
if(v)return new B.J(c8,C.j,B.I(x.a))
v=$.daI().q(c9)
if(v==null)a6=c4
else{v=v.b[1]
a6=v==null?c4:v.toLowerCase()}if(a6!=null&&u.B(c8,new A.c3l(a6)))c6.bJ="delete "+a6
a7=c6.mT
c6.mT=-1
v=!1
if(a7>=0)if(a7<u.gu(c8)){v=$.qd()
v=v.b.test(c9)}if(v){a1=u.h(c8,a7)
a3=c7.b1(C.j,"lunch "+c9,d0).b
v=J.an(a3)
if(v.gu(a3)===1){a1.bw(Math.abs(v.gZ(a3).a))
c6.bX=c6.b0=c6.bD=""
return new B.J(c8,C.j,B.aO([a1],x.a))}}a8=$.dQ1().q(c9)
if(a8!=null)c6.bJ="the "+B.e(a8.b[1])+" one is wrong"
a9=$.dOJ().q(c9)
if(a9!=null){v=a9.b
if(v[4]==null){t=v[3]
t.toString
b0=t}else{t=v[3]
t.toString
t=B.dp(t)
b0=C.h.az((t==null?0:t)/100,2)}t=B.c("increase|raise",!1,!1,!1)
s=v[1]
s.toString
if(t.b.test(s)){v=v[2]
if(v==null)v="that"
v="add "+b0+" to "+v}else{v=v[2]
if(v==null)v="that"
v="take "+b0+" off "+v}c6.bJ=v}b1=c6.pD
c6.pD=C.q0
v=$.dQa()
if(v.b.test(c9)){v=B.d([],x.u)
for(t=u.gH(c8);t.k();)v.push(t.gv().e)
c6.pD=v}v=$.dOH().q(c9)
if(v==null)b2=c4
else{v=v.b[1]
b2=v==null?c4:v.toLowerCase()}if(b1.length===u.gu(c8)&&b2!=null){v=x.a
t=B.I(v)
for(v=B.bm(c8,0,v),s=J.a_(v.a),v=v.b,r=new B.bT(s,v);r.k();){b3=r.c
b3=b3>=0?new B.b(v+b3,s.gv()):B.a5(B.b_())
a1=b3.b
if(b1[b3.a]&&!a1.e&&a1.c.toLowerCase()===b2)t.D(0,a1)}for(v=B.c6(t,t.r,t.$ti.c),s=v.$ti.c;v.k();){r=v.d
if(r==null)r=s.a(r)
r.e=!0
r.db=null}if(t.a!==0){c6.bX=c6.b0=c6.bD=""
return new B.J(c8,C.j,t)}}b4=B.aF(u.b4(c8,new A.c3m()))
v=$.dPN().q(c9)
if(v==null)v=$.dOR().q(c9)
b5=v==null?c4:v.b[1]
b6=$.dP7().q(c9)
v=b4==null
if(!v&&b6!=null){t=b6.b
s=t[1]
s.toString
b7=c7.vC(s,"")
s=t[2]
s.toString
b8=c7.vC(s,"")
s=b7==null
if(!((!s||b8!=null)&&b7!=b8)){r=!1
if(s)if(b8==null){b3=t[1]
b3.toString
if(c7.f3(b3)){r=t[2]
r.toString
r=c7.f3(r)}}}else r=!0
if(r){o=Math.abs(b4.a)
b9=C.e.a8(o,2)
c0=b4.aY()
c0.db=null
c0.bw(b9)
v=b8==null
if(v){u=t[2]
u.toString
u=A.lC(u)}else u=""
c0.c=u
if(v)c0.b=null
else c0.fH(b8)
b4.db=null
b4.db=b4.aY()
b4.bw(o-b9)
if(s){b4.b=null
v=t[1]
v.toString
b4.c=A.lC(v)}else b4.fH(b7)
c6.bX=c6.b0=c6.bD=""
v=x.a
u=B.x(c8,v)
u.push(c0)
return new B.J(u,B.d([c0],c5),B.aO([b4],v))}}t=b5==null
if(t){s=$.dOA().q(c9)
c1=s==null?c4:s.b[1]}else c1=b5
if(c1!=null)v=!t&&v
else v=!0
if(v)return c4
v=B.a4(c7.b1(C.j,"lunch 1 on "+c1,d0).b)
c2=v==null?c4:v.d
if(c2==null)return c4
if(!t){a1=b4.aY()
a1.db=null
a1.d=c2
c6.bX=c6.b0=c6.bD=""
c6.mT=u.gu(c8)
v=x.a
u=B.x(c8,v)
u.push(a1)
return new B.J(u,B.d([a1],c5),B.I(v))}c5=B.d([],c5)
for(v=u.gH(c8);v.k();){u=v.gv()
if(u.e){t=u.d
t=B.M(t)===B.M(c2)&&B.V(t)===B.V(c2)&&B.ac(t)===B.ac(c2)}else t=!1
if(t)c5.push(u)}for(v=c5.length,c3=0;c3<c5.length;c5.length===v||(0,B.p)(c5),++c3){a1=c5[c3]
a1.db=null
a1.db=a1.aY()
a1.e=!1}c6.bX=c6.b0=c6.bD=""
return new B.J(c8,C.j,B.bv(c5,x.a))},
eg9(d,a0,a1,a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null
d.bJ=C.c.A(a2,B.c("\\b(delete|remove) (?:all|everything) (?:but|apart from|besides)\\b",!1,!1,!1),new A.c3e())
w=$.dOF()
if(w.b.test(a2)){w=$.daG()
w=!w.b.test(a2)}else w=!1
if(!w)if(J.dn(a1)){w=$.dOE()
w=w.b.test(a2)}else w=!1
else w=!0
if(w)return new B.J(a1,C.j,B.I(x.a))
w=$.az0()
if(w.b.test(a2))return d.f0.length===0?e:new B.J(a1,C.j,B.I(x.a))
w=J.b1(a1)
v=!1
if(w.B(a1,new A.c3f())){u=B.c("[$\xa3\u20ac]",!1,!1,!1)
if(!u.b.test(a2)){u=$.dOK()
if(u.b.test(a2)){v=B.c("\\bfloor\\W*$",!1,!1,!1)
v=v.b.test(a2)||!C.b.B(A.dk(A.d2(a2).a),new A.c3g())}}}if(v)return new B.J(a1,C.j,B.I(x.a))
t=A.eg2(d,a0,a1,a2,a3)
if(t!=null)return t
a2=d.bJ
s=d.oD
d.oD=""
if(s.length!==0){v=B.c("^\\W*[a-z]",!1,!1,!1)
v=v.b.test(a2)}else v=!1
if(v){d.bJ="of that "+s+" "+a2
return e}r=$.dOU().q(a2)
if(r!=null){w=r.b
v=w[2]
v.toString
d.oD=v
w=w[1]
w.toString
d.bJ=w
return e}if(A.eg7(d,a0,a2))return new B.J(a1,C.j,B.I(x.a))
q=A.egb(d,a0,a1,a2,a3)
if(q!=null)return q
p=d.oB
v=$.dOV()
d.oB=v.b.test(a2)
if(p){v=$.dPv()
v=v.b.test(a2)}else v=!1
if(v)return new B.J(a1,C.j,B.I(x.a))
v=w.b4(a1,new A.c3h())
o=B.x(v,v.$ti.i("v.E"))
n=B.aF(o)
m=d.jG
v=$.dOQ()
d.jG=v.b.test(a2)
l=d.oC
v=$.dOz().q(a2)
v=v==null?e:v.b[1]
d.oC=v==null?"":v
k=d.mS
d.mS=-1
j=$.dPA().q(a2)
if(j!=null&&k>=0&&k<w.gu(a1)){i=w.h(a1,k)
h=Math.abs(i.a)
switch(j.b[1].toLowerCase()){case"third":w=3
break
case"quarter":w=4
break
default:w=2
break}i.e=!0
i.db=null
i.bw(h-C.h.a6(h/w))
d.bX=d.b0=d.bD=""
return new B.J(a1,C.j,B.aO([i],x.a))}w=n!=null
if(w){g=l.length===0?e:$.dOy().q(a2)
if(g!=null)d.bJ="no, "+B.e(g.b[1])+" "+l+" ago"
v=$.dQe()
if(!v.b.test(a2)){v=$.dPO()
v=v.b.test(a2)}else v=!0
if(v){d.bX=d.b0=d.bD=""
return new B.J(a1,C.j,B.I(x.a))}v=$.dQd()
if(v.b.test(a2))d.bJ="add a note"
f=m?$.dOP().q(a2):e
if(f!=null)d.bJ="no, on the "+B.e(f.b[1])}v=A.eg6(d,a0,a1,a2,a3)
if(v==null)v=A.eg3(d,a0,a1,a2,a3)
if(v==null)v=A.eg1(d,a0,a1,o,a2,a3)
if(v==null)v=A.eg4(d,a0,a1,a2,a3)
if(v==null){if(w)w=n.x!=null&&n.w!=null
else w=!0
w=w?e:A.eg5(d,a0,a1,n,a2,a3)}else w=v
return w},
eg3(d,e,a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=d.lB
d.lB=null
w=d.lE
d.lE=""
v=$.dPL()
if(v.b.test(a1)){d.lB=D.ecn
d.bX=d.b0=d.bD=""
return new B.J(a0,C.j,B.I(x.a))}v=J.an(a0)
if(v.ga7(a0)&&f==null)return g
u=f!=null
if(u){t=$.dQc()
t=t.b.test(a1)}else t=!1
if(t){d.lB=f
return new B.J(a0,C.j,B.I(x.a))}if(u){s=f.a
w=f.b
v=$.daB()
if(v.b.test(a1)){v=e.b1(C.j,w+" "+a1+" "+s,a2).b
if(J.dl(v)){d.bX=d.b0=d.bD=""
u=x.a
t=B.x(a0,u)
C.b.C(t,v)
return new B.J(t,v,B.I(u))}return g}v=$.d_S().q(a1)
r=v==null?g:v.b[1]
if(r==null)r=a1
v=$.d7N()
u=!0
if(!v.b.test("and "+r)){v=$.daC()
if(!v.b.test(r)){v=B.c("^\\W*on the (?:\\d+(?:st|nd|rd|th)|first|second|third|fourth|fifth|tenth|fifteenth|twentieth|last(?: day)?)\\W*$",!1,!1,!1)
v=v.b.test(r)}else v=u}else v=u
if(v){d.lB=new B.b(s+" "+r,w)
return new B.J(a0,C.j,B.I(x.a))}v=$.daH().q(r)
q=v==null?g:v.b[1]
if(q==null)q=C.c.F(r,B.c("^\\W*(?:(?:i|we) )?(?:(?:was|were|went) )?(?:(?:at|to|in) )?(?:the )?",!1,!1,!1),"")
if(e.f3(q)){d.lB=new B.b(s,q)
return new B.J(a0,C.j,B.I(x.a))}return g}u=$.a3P()
t=d.bD
if(u.b.test(t)){u=$.daB()
u=!u.b.test(a1)&&e.f3(a1)}else u=!1
if(u){d.lB=new B.b(C.c.F(d.bD,B.c("^\\W*(?:and|then)\\W+(?:then\\W+)?",!1,!1,!1),""),a1)
d.bX=d.b0=d.bD=""
return new B.J(a0,C.j,B.I(x.a))}p=$.dPc().q(a1)
if(p!=null){v=p.b[1]
v.toString
d.lB=new B.b(v,"")
d.bX=d.b0=d.bD=""
return new B.J(a0,C.j,B.I(x.a))}if(w.length!==0&&d.kW.length===v.gu(a0)){u=new A.c2X(a0,d)
o=$.daC().q(a1)
if(o!=null){v=o.b[1]
v.toString
d.lB=new B.b(v,w)
d.bX=d.b0=d.bD=""
return new B.J(u.$0(),C.j,B.I(x.a))}t=$.d_S().q(a1)
n=t==null?g:t.b[1]
if(d.nx&&n!=null&&e.f3(n))d.eh=n
t=$.qd()
if(t.b.test(a1))t=d.nx||A.eg8(w,a0,a1)
else t=!1
if(t){t=e.b1(C.j,w+" "+a1,a2).b
if(J.dl(t)){d.bX=d.b0=d.bD=""
v=x.a
u=B.x(u.$0(),v)
C.b.C(u,t)
return new B.J(u,t,B.I(v))}}}u=$.daz().q(a1)
m=u==null?g:u.b[1]
u=!1
if(m!=null)if(!C.c.j(m.toLowerCase(),"categor"))if(e.f3(m)){u=$.az_()
u=!u.b.test(m)&&!v.B(a0,new A.c2Y(m))}if(u){d.lB=new B.b("",m)
d.bX=d.b0=d.bD=""
return new B.J(a0,C.j,B.I(x.a))}l=B.aF(v.b4(a0,new A.c2Z()))
if(l!=null)u=!(l.x!=null&&l.w!=null)
else u=!1
if(u){u=$.dPn().q(a1)
k=u==null?g:u.b[1]
u=$.dOX().q(a1)
j=u==null?g:u.b[1]
i=e.d0("present")
u=!1
if(k!=null)if(e.f3(k))if(!v.B(a0,new A.c3_(k))){v=$.az_()
v=!v.b.test(k)}else v=u
else v=u
else v=u
if(v)f=new B.b("",k)
else{if(j!=null)if(!(i!=null&&i===l.b)){v=$.dP2()
u=l.c
v=v.b.test(u)}else v=!0
else v=!1
f=v?new B.b("","present for "+j):g}if(f!=null){d.lB=f
d.bX=d.b0=d.bD=""
return new B.J(a0,C.j,B.I(x.a))}}h=$.daH().q(a1)
if(h!=null){v=h.b[1]
v.toString
v=e.f3(v)}else v=!1
if(v){v=h.b[1]
v.toString
d.lB=new B.b("",v)
d.bX=d.b0=d.bD=""
return new B.J(a0,C.j,B.I(x.a))}return g},
eg8(d,e,f){var w,v,u,t=C.c.c0(d.toLowerCase(),B.c("[^a-z&]+",!1,!1,!1)),s=B.B(t).i("o<1>"),r=B.bv(new B.o(t,new A.c3a(),s),s.i("v.E"))
t=r.pH(D.eYT)
if(!t.gaJ(t)){t=B.c("[a-z] and [a-z]",!1,!1,!1)
s=C.c.F(d,B.c("^\\W*(?:(?:oh|then|also|so|well)\\W+)+",!1,!1,!1),"")
t=t.b.test(s)||J.dm(e,new A.c3b(r))}else t=!0
if(t)return!1
t=B.c("^\\W*[a-z]",!1,!1,!1)
if(t.b.test(f))return!0
t=A.d2(f).a
w=B.a4(new B.o(t,new A.c3c(),B.B(t).i("o<1>")))
t=B.aF(J.bQ(e,new A.c3d()))
v=t==null?null:Math.abs(t.a)
if(v==null)v=0
if(w==null)u=0
else if(w.f){t=w.d
u=t}else{t=w.e
t=(t==null?0:t)*100
u=t}return u!==0&&Math.abs(v-u)*4<=v},
djV(d){var w=B.c("[^a-z& ,-]",!1,!1,!1)
w=C.c.c0(B.C(d.toLowerCase(),w,""),B.c("\\s*(?:,|\\band\\b)\\s*",!1,!1,!1))
w=new B.ar(w,new A.c37(),B.B(w).i("ar<1,j>")).n9(0,new A.c38())
w=B.x(w,w.$ti.i("v.E"))
return w},
djU(d,e){var w=A.djV(e)
return w.length>1&&C.b.aS(w,new A.c36(d))},
eg1(d,e,f,g,h,i){var w,v,u,t,s,r,q=null,p=d.lC
d.lC=""
if(p.length!==0){w=C.c.F(C.c.F(C.c.F(p,B.c("^all (?:three|four)$",!1,!1,!1),"all of them"),B.c("^all\\b(?! of)",!1,!1,!1),"everything"),B.c("\\b(?:but|apart from|besides)\\b",!1,!1,!1),"except")
v=$.daA()
if(v.b.test(h)){d.bX=d.b0=d.bD=""
return e.b1(f,"delete "+w,i)}u=C.c.F(h,$.dPa(),"were ")
v=$.dOx()
if(v.b.test(u)){v=$.daD()
v=!v.b.test(p)}else v=!1
if(v){d.bX=d.b0=d.bD=""
v=B.c("^\\W*(?:was|were|are|is)\\b",!1,!1,!1)
return e.b1(f,v.b.test(u)?w+" "+u:w+" were "+u,i)}v=$.a4e()
if(v.b.test(h)&&A.djU(g,p))d.bJ=p+" "+h}if(g.length>1&&A.djU(g,h)){d.lC=C.c.Y(h)
return new B.J(f,C.j,B.I(x.a))}if(g.length<2)t=q
else{v=$.dPT()
s=$.d_S().q(h)
s=s==null?q:s.b[1]
t=v.q(s==null?h:s)}v=t==null
r=!v||g.length<2?q:$.daD().q(h)
if(r!=null){d.lC="the "+B.e(r.b[1])
return q}if(!v){v=$.dQ7()
s=t.b[1]
s.toString
v=v.b.test(s)}else v=!0
if(v)return q
v=t.b[1]
v.toString
d.lC=v
return new B.J(f,C.j,B.I(x.a))},
eg6(d,e,f,g,h){var w,v,u,t,s,r,q,p=null,o=$.dPj().q(g)
if(o!=null){w=o.b[2]
d.mQ=B.d([w==null?"":w,"","",""],x.s)
w=B.d([],x.R)
for(v=J.a_(f);v.k();)w.push(v.gv().aY())
d.vR=w
return p}u=d.mQ
if(u.length===0)return p
d.mQ=C.p
t=$.dPR().q(g)
s=B.c("^\\W*([a-z]+) (?:and |to )?([a-z]+)\\W*$",!1,!1,!1).q(g)
w=t==null
v=!1
if(w)if(s!=null)if(u[0].length!==0){v=s.b
v=e.ra("move 1 to "+B.e(v[1]))!=null&&e.ra("move 1 to "+B.e(v[2]))!=null}if(v){w=u[0]
v=s.b
r=v[1]
r.toString
v=v[2]
v.toString
d.mQ=B.d([w,r,v,"fixed"],x.s)
return A.d4G(d,e,f,h)}v=!1
if(w)if(u[2].length===0){v=$.a4e()
v=!v.b.test(g)&&e.ra("move 1 to "+g)!=null}if(v){q=u[1].length===0?1:2
w=B.x(u,x.N)
w[q]=C.c.Y(g)
w[3]="fixed"
d.mQ=w
if(q===1||u[0].length===0)return new B.J(f,C.j,B.I(x.a))
return A.d4G(d,e,f,h)}if(!w){w=t.b
v=w[3]
w=v!=null&&e.ra("move 1 "+B.e(w[2])+" "+B.e(v))==null}else w=!0
if(w)return p
w=t.b
if(w[4]!=null)q=0
else q=w[2].toLowerCase()==="from"?1:2
v=B.x(u,x.N)
if(v[q].length!==0||v[3].length!==0)v[3]="fixed"
if(v[q].length!==0&&w[1].length===0)return p
r=w[4]
if(r==null){w=w[3]
w.toString}else w=r
v[q]=w
d.mQ=v
if(v[3].length===0||v[0].length===0)return p
if(v[1].length===0&&v[2].length===0)return p
return A.d4G(d,e,f,h)},
d4G(d,e,f,g){var w,v,u,t=d.mQ,s=B.d([],x.R)
for(w=d.vR,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u)s.push(w[u].aY())
w=B.d(["transfer "+t[0]],x.s)
v=t[1]
if(v.length!==0)w.push("from "+v)
v=t[2]
if(v.length!==0)w.push("to "+v)
s=e.b1(s,C.b.ad(w," "),g).b
if(J.dn(s))return null
d.bX=d.b0=d.bD=""
w=x.a
v=B.x(J.FS(f,d.vR.length),w)
C.b.C(v,s)
return new B.J(v,s,B.I(w))},
eg4(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l,k=d.lD
d.lD=null
w=Date.now()
w=new A.c31(new B.Z(w,0,!1))
if(k!=null&&k.a<J.aG(f)){v=J.ck(f,k.a)
u=$.d7Q().q(C.c.F(g,B.c(" (?:installments?|instalments?|payments)\\W*$",!1,!1,!1),""))
if(u==null)t=0
else{s=u.b[1]
s.toString
t=A.iY(s)}if(t>1&&t<=60){w.$3(v,k.b,t)
d.lD=k
d.bX=d.b0=d.bD=""
return new B.J(f,C.j,B.aO([v],x.a))}s=$.d_3()
if(s.b.test(g)){v.bw(k.b)
v.z=null
d.bX=d.b0=d.bD=""
return new B.J(f,C.j,B.aO([v],x.a))}}r=$.dPK().q(g)
if(r==null)t=0
else{s=r.b
q=s[1]
if(q==null){s=s[2]
s.toString}else s=q
t=A.iY(s)}if(t<2||t>60)return null
p=C.c.Y(C.c.di(g,r.b.index,r.gbp(),""))
s=B.c("[a-z0-9]",!1,!1,!1)
o=s.b.test(p)?d.Nz(e,f,p,h):new B.J(f,C.j,B.I(x.a))
s=o.b
q=J.an(s)
n=o.a
m=q.gaJ(s)?J.a4p(n,q.gG(s)):J.e4x(n,new A.c30())
if(m<0)return null
v=J.ck(n,m)
l=Math.abs(v.a)
if(v.z!=null)w.$3(v,l*t,t)
else{w.$3(v,l,t)
d.lD=new B.b(m,l)}d.bX=d.b0=d.bD=""
w=B.bv(o.c,x.a)
if(!q.j(s,v))w.D(0,v)
return new B.J(n,s,w)},
eg5(a4,a5,a6,a7,a8,a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2=new A.c34(a7,a4,a6),a3=a4.jF
a4.jF=!1
if(a3){w=$.dP9().q(a8)
w=w==null?a1:w.b[1]
v=A.iY(w==null?"":w)
if(v>1&&v<30)return a2.$1(v)}if(a4.bD.length===0&&a7.c.length!==0){w=$.dPk().q(a8)
w=w==null?a1:w.b[1]
u=A.iY(w==null?"":w)
if(u>1&&a7===J.hE(a6))return a2.$1(u)
a2=$.dPF()
if(a2.b.test(a8)){a4.jF=!0
return new B.J(a6,C.j,B.I(x.a))}if(a4.mR===0){a2=$.dOW()
a2=a2.b.test(a8)}else a2=!1
if(a2)return new B.J(a6,C.j,B.I(x.a))}t=$.dPY().q(a8)
if(t!=null){a4.bJ=B.e(t.b[1])+" percent off"
return a1}s=$.dPZ().q(a8)
a2=!1
if((s==null?a1:s.b[3])!=null){w=B.c("['\u2019]",!1,!1,!1)
r=s.b
q=r[3]
q.toString
if(!w.b.test(q)){a2=r[3]
a2.toString
a2=a5.f3(a2)}}if(a2)s=a1
p=a4.mR
a4.mR=0
a2=$.daq().q(a8)
if(a2==null)o=a1
else{a2=a2.b[1]
o=a2==null?a1:a2.toLowerCase()}if(o!=null&&J.dm(a6,new A.c32(o))){a4.bJ="delete "+o
return a1}n=$.dPe().q(a8)
if(n==null)n=s
m=$.dPG().q(a8)
a2=n==null
if((a2?a1:n.b[1])!=null)l=n
else if((m==null?a1:m.b[1])!=null)l=m
else{w=p!==0?$.d_T().q(a8):a1
l=w}if(a7.a<0)w=l!=null||!a2||m!=null
else w=!1
if(w){if(l==null){a4.mR=!a2?-1:1
a4.bX=a4.b0=a4.bD=""
return new B.J(a6,C.j,B.I(x.a))}if(a2)k=m!=null||p>0
else k=!1
a2=l.b
w=a2[1]
w.toString
w=A.d2(w).a
j=B.a4(new B.o(w,new A.c33(),B.B(w).i("o<1>")))
i=Math.abs(a7.a)
if(j==null)h=0
else if(a2[2]!=null){w=j.e
w=C.h.a6(i*(w==null?0:w)/100)
h=w}else{if(j.f)w=j.d
else{w=j.e
w=(w==null?0:w)*100}h=w}if(h>0)w=k||h<i
else w=!1
if(w){a7.db=null
a7.db=a7.aY()
a7.bw(k?i+h:i-h)
w=a4.bX=a4.b0=a4.bD=""
r=J.a4p(a6,a7)
q=k?"plus":"minus"
g=a2[1]
a2=a2[2]
if(a2==null)a2=w
a4.oA=new B.az(r,i,q+" "+B.e(g)+a2)
return new B.J(a6,C.j,B.aO([a7],x.a))}}u=a7.z
if(u==null)return a1
f=$.dPd().q(a8)
if(f!=null){a2=f.b
w=a2[1]
w.toString
w=A.iY(w)
a2=a2[2]
a2.toString
a2=C.c.ae(a2,"y")?12:1
e=u.c
a7.z=new B.fh(u.a,u.b,e,B.al(B.M(e),B.V(e)+w*a2,B.ac(e)-1,0,0,0,0),u.e)
a4.bX=a4.b0=a4.bD=""
return new B.J(a6,C.j,B.aO([a7],x.a))}a2=$.dPt().q(a8)
a2=a2==null?a1:a2.b[1]
d=B.b4(a2==null?"":a2,a1)
if(d==null)d=0
a2=u.d
if(a2!=null&&!u.e&&u.a===C.aA&&d>0&&d<32){w=Date.now()
e=A.d6o(new B.Z(w,0,!1),d)
a7.z=new B.fh(u.a,u.b,e,a2,!0)
a4.bX=a4.b0=a4.bD=""
return new B.J(a6,C.j,B.aO([a7],x.a))}a0=$.dPJ().q(a8)
if(a0!=null)a4.bJ="until "+B.e(a0.b[1])
return a1},
F4(d){var w,v,u,t,s,r,q,p,o,n=null,m=y.c,l={},k=!0
if(!$.d4S){w=$.dQI()
if(!w.b.test(d)){w=$.azt()
if(!(!w.b.test(d)&&B.c(m,!1,!1,!1).bb(0,d).gu(0)<2)){k=$.daL()
k=k.b.test(d)||d.length>140}}}if(k)return n
k=$.dQJ().q(d)
v=k==null?n:k.b[0]
if(v!=null&&v.length<d.length){u=A.F4(C.c.aa(d,v.length))
return u==null?n:v+u}k=B.c("\\b(?:black friday|cyber monday)\\b",!1,!1,!1)
k=B.C(d.toLowerCase(),k,"")
w=B.c("\\ba tenner\\b",!1,!1,!1)
k=B.C(k,w,"10")
w=B.c("\\ba fiver\\b",!1,!1,!1)
t=B.C(k,w,"5")
s=$.dQN().q(t)
r=$.dQM().q(t)
k=!1
if(s!=null){w=s.b
q=w[2]
q.toString
if(A.dke(q)){k=$.azt()
w=w[1]
w.toString
k=k.b.test(w)}}if(k){k=s.b
w=k[1]
w.toString
u=A.F4(w)
if(u!=null)return u+", "+B.e(k[2])}k=!1
if(r!=null){w=r.b
q=w[1]
q.toString
if(A.dke(q)){k=$.azt()
w=w[2]
w.toString
k=k.b.test(w)}}if(k){k=r.b
w=k[2]
w.toString
u=A.F4(w)
if(u!=null)return B.e(k[1])+", "+u}k=$.dQK()
t=C.c.A(t,k,new A.ccZ())
p=$.dQG().q(t)
if(p!=null){l=p.b
return B.e(l[2])+" "+B.e(l[1])}o=k.q(d)
if(o!=null&&B.c(m,!1,!1,!1).bb(0,d).gu(0)===1){l=o.b
return C.c.di(d,l.index,o.gbp(),B.e(l[2])+" "+B.e(l[3]))}l.a=""
k=" "+B.aq(t,$.dQP(),new A.cd_(l),n)+" "
u=new A.cc_(k,k).aLh()
return u==null?n:u+l.a},
egN(d,e){var w,v=$.daL()
if(!v.b.test(e)){v=B.c("\\d",!1,!1,!1)
v=!v.b.test(d)||A.F4(d+" "+e)==null}else v=!0
if(v)return!1
v=$.dQD()
if(v.b.test(e)){v=$.dQO()
return v.b.test(d)}v=$.dQH()
w=!1
if(v.b.test(d))if(A.F4(d)==null)if(A.F4(e)==null){v=$.dQF()
v=!v.b.test(e)&&A.dk(A.d2(e).a).length===0}else v=w
else v=w
else v=w
return v},
dke(d){var w=$.azt()
if(!w.b.test(d)){w=B.c("^(?:i|my|we|he|she|they|it|that)\\b",!1,!1,!1)
w=!w.b.test(d)&&A.dk(A.d2(d).a).length!==0}else w=!1
return w},
a8U(){var w=x.s,v=x.R
return new A.PM(B.d([],w),B.d([],v),B.d([],v),B.d([],v),B.d([],v),B.d([],v),B.d([],x.t),C.p,B.d([],v),B.d([],v),C.q0,B.d([],w),B.d([],v),B.d([],v),C.j,F.q4,C.j,C.p,C.p)},
e7K(d){return C.b.aS(d,new A.aK8())},
d1z(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=$.lu()
if(h.b.test(e))return C.p
w=A.d2(e).a
v=A.dk(w)
h=v.length
if(h<2||h>5)return C.p
for(u=0,t=0;t<v.length;v.length===h||(0,B.p)(v),++t){s=v[t]
for(r=s.a,q=C.b.b7(w,u,r),p=q.length,o=0;o<q.length;q.length===p||(0,B.p)(q),++o){n=q[o]
if(n.a!==D.c1){m=B.c("^(?:and|then|um|uh|er|&)$",!0,!1,!1)
m=!m.b.test(n.c)}else m=!1
if(m)return C.p}u=r+s.b}if(u<w.length)return C.p
h=B.d([],x.s)
for(r=v.length,t=0;t<v.length;v.length===r||(0,B.p)(v),++t){s=v[t]
q=s.a
q=C.b.b7(w,q,q+s.b)
h.push(new B.ar(q,new A.aKj(),B.B(q).i("ar<1,j>")).ad(0," "))}r=B.I(x.T)
for(q=B.bm(h,0,x.N),p=J.a_(q.a),q=q.b,m=new B.bT(p,q);m.k();){l=m.c
l=l>=0?new B.b(q+l,p.gv()):B.a5(B.b_())
k=d.d0(l.b)
r.D(0,k==null?B.a4(v[l.a].e.a):k)}j=new B.o(v,new A.aKk(),B.B(v).i("o<1>")).gu(0)
i=w.length>C.b.cd(v,0,new A.aKl(),x.H)
if(r.a>1)r=j!==1||v.length>2||i
else r=!1
return r||j>1?h:C.p},
dek(d){var w=A.d2(d).a,v=A.H5(A.dk(w),w)
return $.e7L.j(0,v==null?null:B.a4(v.e.a))},
e7M(d,e,f){var w,v,u,t=null,s=$.drk().q(e)
if(s!=null){w=s.b[3]
w.toString
w=!d.f3(w)}else w=!0
if(w)return t
w=s.b
v=w[3]
v.toString
if(d.ra(v)!=null)return t
w=w[1]
w.toString
u=B.aF(d.b1(C.j,w,f).b)
if(u!=null)w=u.x!=null&&u.w!=null||u.c.length===0
else w=!0
if(w)return t
if(u.c.toLowerCase()===v.toLowerCase())w=t
else w=v
return w},
PN(d,e){var w=d.c
return w.length>1&&C.c.j(e.toLowerCase(),w.toLowerCase())},
BD(d,e){var w,v,u=null,t=!1
if(d.a===e.a)if(d.c===e.c)if(d.e===e.e)if(d.w==e.w)if(d.x==e.x)if(d.ax==e.ax)if(d.y==e.y){w=d.z
w=w==null?u:w.gc6()
v=e.z
if(w==(v==null?u:v.gc6())){w=d.z
w=w==null?u:w.d
v=e.z
if(J.q(w,v==null?u:v.d)){w=d.d
v=e.d
if(B.M(w)===B.M(v))if(B.V(w)===B.V(v))if(B.ac(w)===B.ac(v)){t=d.b
w=e.b
if(t!=w)if(!(d.f&&w==null))t=e.f&&t==null
else t=!0
else t=!0}}}}return t},
e7N(d,e){var w,v=B.aF(e)
if(v==null||A.cHm(d))return!0
if(v.x!=null&&v.w!=null||v.at||v.y!=null)return!1
if(v.c.length===0)w=v.b==null||v.f
else w=!1
return w},
dej(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l,k,j
for(w=e.a,v=J.b1(w),u=v.gH(w),t=0,s=0;u.k();){r=u.gv()
if(r.e)q=r.x!=null&&r.w!=null||r.y!=null
else q=!0
if(q)continue
if(r.at||r.as!=null)continue
q=!1
if(r.b==null){p=r.c
if(p.length!==0){q=$.d7R()
q=!q.b.test(p)&&A.dk(A.d2(r.c).a).length!==0}}if(q){s=0.25
continue}if(r.b==null||r.f)t+=r.c.length===0?3:1}t+=s
if(g.length===0)return t
u=$.dqJ().q(g)
u=u==null?null:u.b[1]
o=B.b4(u==null?"":u,null)
n=(g+" "+f).toLowerCase()
for(u=B.bm(w,0,x.a),r=J.a_(u.a),u=u.b,q=new B.bT(r,u),p=o!=null;q.k();){m=q.c
m=m>=0?new B.b(u+m,r.gv()):B.a5(B.b_())
l=m.a
k=m.b
if(!k.e)continue
if(p){m=$.lu()
m=m.b.test(f)&&Math.abs(k.a)===o*100}else m=!1
if(m)t+=1.5
j=k.c.toLowerCase()
m=!1
if(l>0)if(j.length>1){m=l-1
m=v.h(w,m).e&&v.h(w,m).c.toLowerCase()===j&&v.h(w,m).a!==k.a&&C.c.bb(j,n).gu(0)===1}if(m)t+=3}if(J.dn(e.b)){w=e.c
w=w.ga7(w)&&C.b.B(A.d2(f).a,new A.aK7())}else w=!1
if(w)++t
return A.cHm(g)?t+1:t},
epj(d){var w=A.d2(d)
A.a3r(w,new B.Z(Date.now(),0,!1),!1)
if(!C.b.B(w.a,new A.cHw()))return!0
return A.cHm(d)},
cHm(d){var w=B.c("[\\s.,!?]+$",!0,!1,!1),v=C.c.Y(B.C(d.toLowerCase(),w,""))
w=B.c("(?<![a-z'])(?:forget|delete|remove|cancel|scratch|of that|both|minus|less|about|around|new|and|um|uh|er|erm|hmm|then|plus|with|from|of|for|at|on|in|to|into|by|also|no|nope|wait|sorry|actually|every|each|until|till|the|a|an|my|some|called|named|i mean|it was|that was|they were|hang on|hold on|oh|or|but|i|was|new category)$",!0,!1,!1)
return w.b.test(v)},
epe(d){var w=B.c("\\bon (?:the )?\\d{1,2}(?:st|nd|rd|th)\\W*$",!1,!1,!1)
return w.b.test(d)},
epi(d){var w=B.c("\\b(?:from|with|by|via|on|using|out of)\\s+(?:the\\s+|my\\s+|our\\s+)?(paypal|venmo|cash app|zelle|revolut|klarna|monzo|starling|chase|amex|wise|n26|apple cash|piggy bank|wallet|purse|[a-z]{3,} (?:account|card))\\b",!1,!1,!1).q(d)
return w==null?null:w.b[1]},
epf(d){var w=$.d7L()
return w.b.test(d)},
eph(d){var w=$.qd(),v=!0
if(!w.b.test(d)){w=$.d7S().b
if(!w.test(d))w=w.test("for "+d)
else w=v}else w=v
return w},
epg(d){var w=$.d7I()
if(!w.b.test(d)){w=$.d7J()
w=w.b.test(d)}else w=!0
if(!w){w=B.c("\\b(?:spent|paid|lent|loaned|borrowed|donated|won)\\b.*\\d|\\b(?:the (?:second|other|third|next|first|last) (?:time|one|night|day|round)|twice|again(?: later)?|for me|mine)[\\s,]+(?:it )?(?:was |were )?\\d|[$\xa3\u20ac]\\s*\\d|\\b(?:bucks|quid|fiver|tenner|pounds?|dollars?|euros?)\\b",!1,!1,!1)
w=w.b.test(d)}else w=!0
return w},
bXj:function bXj(){},
bXk:function bXk(){},
bXl:function bXl(){},
bXw:function bXw(){},
bXH:function bXH(){},
bXS:function bXS(){},
bY2:function bY2(){},
bY3:function bY3(){},
bY4:function bY4(){},
bY5:function bY5(){},
bY6:function bY6(){},
bXm:function bXm(){},
bXn:function bXn(){},
bXo:function bXo(){},
bXp:function bXp(){},
bXq:function bXq(){},
bXr:function bXr(){},
bXs:function bXs(){},
bXt:function bXt(){},
bXu:function bXu(){},
bXv:function bXv(){},
bXx:function bXx(){},
bXy:function bXy(){},
bXz:function bXz(){},
bXA:function bXA(){},
bXB:function bXB(){},
bXC:function bXC(){},
bXD:function bXD(){},
bXE:function bXE(){},
bXF:function bXF(){},
bXG:function bXG(){},
bXI:function bXI(){},
bXJ:function bXJ(){},
bXK:function bXK(){},
bXL:function bXL(){},
bXM:function bXM(){},
bXN:function bXN(){},
bXO:function bXO(){},
bXP:function bXP(){},
bXQ:function bXQ(){},
bXR:function bXR(){},
bXT:function bXT(){},
bXU:function bXU(){},
bXV:function bXV(){},
bXW:function bXW(){},
bXX:function bXX(){},
bXY:function bXY(){},
bXZ:function bXZ(){},
bY_:function bY_(){},
bY0:function bY0(){},
bY1:function bY1(){},
bXh:function bXh(d){this.a=d},
bXi:function bXi(){},
bXd:function bXd(){},
bY7:function bY7(d){this.a=d},
bY8:function bY8(){},
bXe:function bXe(){},
bXf:function bXf(){},
bZs:function bZs(){},
c1z:function c1z(d){this.a=d},
c1h:function c1h(d){this.a=d},
c2u:function c2u(){},
c2t:function c2t(d){this.a=d},
c2s:function c2s(){},
c1A:function c1A(){},
c1B:function c1B(){},
c1C:function c1C(){},
c1D:function c1D(){},
c1E:function c1E(){},
c1F:function c1F(){},
c1G:function c1G(){},
c1R:function c1R(){},
c21:function c21(){},
c2c:function c2c(){},
c2n:function c2n(){},
c2o:function c2o(){},
c2p:function c2p(){},
c2q:function c2q(){},
c2r:function c2r(){},
c1H:function c1H(){},
c1I:function c1I(){},
c1J:function c1J(){},
c1K:function c1K(){},
c1L:function c1L(){},
c1M:function c1M(){},
c1N:function c1N(){},
c1O:function c1O(){},
c1P:function c1P(){},
c1Q:function c1Q(){},
c1S:function c1S(){},
c1T:function c1T(){},
c1U:function c1U(){},
c1V:function c1V(){},
c1W:function c1W(){},
c1X:function c1X(){},
c1Y:function c1Y(){},
c1Z:function c1Z(){},
c2_:function c2_(){},
c20:function c20(){},
c22:function c22(){},
c23:function c23(){},
c24:function c24(){},
c25:function c25(){},
c26:function c26(){},
c27:function c27(){},
c28:function c28(){},
c29:function c29(){},
c2a:function c2a(){},
c2b:function c2b(){},
c2d:function c2d(){},
c2e:function c2e(){},
c2f:function c2f(){},
c2g:function c2g(){},
c2h:function c2h(){},
c2i:function c2i(){},
c2j:function c2j(){},
c2k:function c2k(){},
c2l:function c2l(){},
c2m:function c2m(){},
c1y:function c1y(){},
c1x:function c1x(d){this.a=d},
c1i:function c1i(){},
c1w:function c1w(d,e){this.a=d
this.b=e},
c1j:function c1j(){},
c1k:function c1k(d){this.a=d},
c1m:function c1m(){},
c1n:function c1n(d){this.a=d},
c1o:function c1o(d){this.a=d},
c1p:function c1p(d){this.a=d},
c1u:function c1u(d){this.a=d},
c1v:function c1v(d){this.a=d},
c1q:function c1q(d){this.a=d},
c1r:function c1r(){},
c1s:function c1s(){},
c1t:function c1t(d){this.a=d},
c1l:function c1l(){},
c39:function c39(d){this.a=d},
c3i:function c3i(d){this.a=d},
c3j:function c3j(){},
c3k:function c3k(){},
c2z:function c2z(){},
c2V:function c2V(){},
c2C:function c2C(){},
c2D:function c2D(d){this.a=d},
c2E:function c2E(){},
c2N:function c2N(d){this.a=d},
c2A:function c2A(d){this.a=d},
c2B:function c2B(d,e){this.a=d
this.b=e},
c2O:function c2O(d){this.a=d},
c2P:function c2P(){},
c2Q:function c2Q(d){this.a=d},
c2R:function c2R(){},
c2S:function c2S(){},
c2T:function c2T(d){this.a=d},
c2W:function c2W(){},
c2U:function c2U(d,e){this.a=d
this.b=e},
c2F:function c2F(){},
c2G:function c2G(d){this.a=d},
c2H:function c2H(d){this.a=d},
c2I:function c2I(){},
c2J:function c2J(){},
c2K:function c2K(d){this.a=d},
c2L:function c2L(d){this.a=d},
c2M:function c2M(d){this.a=d},
c3n:function c3n(d){this.a=d},
c3o:function c3o(d){this.a=d},
c3l:function c3l(d){this.a=d},
c3m:function c3m(){},
c3e:function c3e(){},
c3f:function c3f(){},
c3g:function c3g(){},
c3h:function c3h(){},
c2X:function c2X(d,e){this.a=d
this.b=e},
c2Y:function c2Y(d){this.a=d},
c2Z:function c2Z(){},
c3_:function c3_(d){this.a=d},
c3a:function c3a(){},
c3b:function c3b(d){this.a=d},
c3c:function c3c(){},
c3d:function c3d(){},
c37:function c37(){},
c38:function c38(){},
c36:function c36(d){this.a=d},
c35:function c35(d){this.a=d},
c31:function c31(d){this.a=d},
c30:function c30(){},
c34:function c34(d,e,f){this.a=d
this.b=e
this.c=f},
c32:function c32(d){this.a=d},
c33:function c33(){},
cc_:function cc_(d,e){var _=this
_.a=d
_.b=e
_.f=_.e=_.d=_.c=null
_.x=_.w=_.r=0
_.y=1
_.z=0
_.ay=_.ax=_.at=_.as=_.Q=!1
_.ch=0
_.cx=_.CW=null},
ccZ:function ccZ(){},
cd_:function cd_(d){this.a=d},
cc1:function cc1(d){this.a=d},
cc2:function cc2(d){this.a=d},
cc3:function cc3(d){this.a=d},
cce:function cce(d){this.a=d},
ccp:function ccp(d){this.a=d},
ccA:function ccA(d){this.a=d},
ccL:function ccL(d){this.a=d},
ccU:function ccU(d){this.a=d},
ccV:function ccV(d){this.a=d},
ccW:function ccW(d){this.a=d},
ccX:function ccX(d){this.a=d},
cc4:function cc4(){},
cc5:function cc5(d){this.a=d},
cc6:function cc6(d){this.a=d},
cc7:function cc7(d){this.a=d},
cc8:function cc8(d){this.a=d},
cc9:function cc9(d){this.a=d},
cca:function cca(d){this.a=d},
ccb:function ccb(d){this.a=d},
ccc:function ccc(d){this.a=d},
ccd:function ccd(d){this.a=d},
ccf:function ccf(d){this.a=d},
ccg:function ccg(d){this.a=d},
cch:function cch(d){this.a=d},
cci:function cci(d){this.a=d},
ccj:function ccj(d){this.a=d},
cck:function cck(d,e){this.a=d
this.b=e},
ccl:function ccl(){},
ccm:function ccm(d){this.a=d},
ccn:function ccn(d){this.a=d},
cco:function cco(d){this.a=d},
ccq:function ccq(d){this.a=d},
ccr:function ccr(){},
ccs:function ccs(){},
cct:function cct(){},
ccu:function ccu(d){this.a=d},
ccv:function ccv(){},
ccw:function ccw(d){this.a=d},
ccx:function ccx(d){this.a=d},
ccy:function ccy(d){this.a=d},
ccz:function ccz(d){this.a=d},
ccB:function ccB(d){this.a=d},
ccC:function ccC(d){this.a=d},
ccD:function ccD(d){this.a=d},
ccE:function ccE(d){this.a=d},
ccF:function ccF(d){this.a=d},
ccG:function ccG(d){this.a=d},
cc0:function cc0(){},
ccH:function ccH(d){this.a=d},
ccI:function ccI(d){this.a=d},
ccJ:function ccJ(d){this.a=d},
ccK:function ccK(d){this.a=d},
ccM:function ccM(d){this.a=d},
ccN:function ccN(d){this.a=d},
ccO:function ccO(d){this.a=d},
ccP:function ccP(d){this.a=d},
ccQ:function ccQ(d){this.a=d},
ccR:function ccR(d){this.a=d},
ccS:function ccS(){},
ccT:function ccT(){},
ccY:function ccY(d){this.a=d},
PM:function PM(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v){var _=this
_.h7=_.bD=""
_.fU=null
_.fs=!1
_.f0=d
_.hm=""
_.er=!1
_.hY=null
_.dg=0
_.dc=_.dD=!1
_.b0=""
_.ds=e
_.ey=f
_.bX=""
_.f8=g
_.i7=_.fC=_.dv=""
_.j8=h
_.jm=null
_.nw=""
_.mO=i
_.i8=_.oA=_.pC=null
_.fK=j
_.mP=!1
_.lB=null
_.lC=""
_.mQ=k
_.vR=l
_.lD=null
_.jF=!1
_.lE=""
_.kW=m
_.nx=!1
_.eh=""
_.oB=!1
_.mR=0
_.jG=!1
_.oC=""
_.mS=-1
_.pD=n
_.oD=""
_.mT=-1
_.oE=null
_.ny=!1
_.jH=0
_.iV=""
_.dE=-1
_.bx=!1
_.kt=_.iw=_.e_=""
_.hJ=!1
_.tF=_.bJ=""
_.oF=!1
_.Cj=null
_.a=""
_.b=!1
_.c=null
_.d=""
_.e=null
_.f=""
_.r=o
_.w=null
_.y=_.x=""
_.z=p
_.Q=q
_.as=null
_.at=!1
_.ax=null
_.CW=_.ch=_.ay=!1
_.cx=null
_.cy=r
_.db=!1
_.dx=!0
_.fr=_.dy=!1
_.fx=null
_.fy=s
_.go=t
_.k2=_.k1=_.id=!1
_.k3=""
_.p3=_.p2=_.p1=_.ok=_.k4=!1
_.p4=null
_.R8=!1
_.RG=0
_.x2=_.x1=_.to=_.ry=_.rx=!1
_.xr=""
_.y1=0
_.y2=!1
_.aH=""
_.bi=!1
_.ah=_.M=""
_.ab=0
_.ap=""
_.am=!1
_.aU=0
_.aq=_.aF=_.aD=null
_.ar=!1
_.aT=null
_.cS=_.cH=_.bf=""
_.cC=!1
_.cK=_.b2=_.bg=_.cG=""
_.dn=!1
_.dN=_.dU=_.eq=_.dz=_.aZ=_.cL=""
_.R=!1
_.P=_.dV=""
_.by=_.a0=_.af=!1
_.d6=_.cF=_.bz=""
_.ez=null
_.fL=""
_.fV=!1
_.ej=_.dq=""
_.es=null
_.f1=""
_.j9=!1
_.jZ=""
_.d2=null
_.kX=""
_.ek=u
_.f9=v
_.jI=""},
aK8:function aK8(){},
aKj:function aKj(){},
aKk:function aKk(){},
aKl:function aKl(){},
aL5:function aL5(){},
aL6:function aL6(){},
aL7:function aL7(d){this.a=d},
aKI:function aKI(){},
aKJ:function aKJ(d){this.a=d},
aKL:function aKL(d){this.a=d},
aKM:function aKM(d){this.a=d},
aKK:function aKK(d){this.a=d},
aKN:function aKN(d){this.a=d},
aKm:function aKm(d){this.a=d},
aKn:function aKn(d){this.a=d},
aKo:function aKo(){},
aKp:function aKp(){},
aKq:function aKq(){},
aKP:function aKP(d,e){this.a=d
this.b=e},
aL1:function aL1(d,e){this.a=d
this.b=e},
aKQ:function aKQ(){},
aKR:function aKR(){},
aL2:function aL2(){},
aL3:function aL3(){},
aL4:function aL4(){},
aKU:function aKU(d){this.a=d},
aKV:function aKV(d){this.a=d},
aKW:function aKW(){},
aKX:function aKX(d){this.a=d},
aKY:function aKY(){},
aKO:function aKO(d){this.a=d},
aKZ:function aKZ(){},
aL_:function aL_(){},
aL0:function aL0(d){this.a=d},
aKS:function aKS(d){this.a=d},
aKT:function aKT(d){this.a=d},
aK9:function aK9(d){this.a=d},
aKa:function aKa(d){this.a=d},
aKb:function aKb(d){this.a=d},
aKc:function aKc(){},
aKd:function aKd(){},
aKe:function aKe(){},
aKf:function aKf(){},
aKg:function aKg(){},
aKh:function aKh(d){this.a=d},
aKi:function aKi(d){this.a=d},
aK7:function aK7(){},
aKs:function aKs(){},
aKt:function aKt(){},
aKu:function aKu(){},
aKA:function aKA(){},
aKB:function aKB(){},
aKC:function aKC(){},
aKD:function aKD(){},
aKE:function aKE(){},
aKr:function aKr(d){this.a=d},
aKF:function aKF(){},
aKG:function aKG(){},
aKH:function aKH(d){this.a=d},
aKv:function aKv(){},
aKw:function aKw(){},
aKx:function aKx(){},
aKy:function aKy(){},
aKz:function aKz(){},
cHw:function cHw(){},
p7(d,e){return new A.bD(D.an,d,e,0,null,!1,!1,0,null,!1,null,!1)},
emJ(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j={}
j.a=e
w=new A.cDz(j,d)
j.b=!1
v=new A.cDy(j,d,w).$0()
if(v==null)return null
u=j.a
t=u+2
s=d.length
if(t<s&&d[u]==="and"&&d[u+1]==="a"&&d[t]==="half")return new B.am([u+3-e,v*100+50,null,!0])
t=u+1
r=!1
if(t<s)if(d[u]==="point"){u=d[t]
u=D.fG.ag(u)||D.zW.ag(u)}else u=r
else u=r
if(u){++j.a
u=w.$0()
u.toString
if(u>=10)return new B.am([j.a-e,v*100+u,null,!0])
t=j.a
if(t<d.length){t=D.fG.h(0,d[t])
t=(t==null?10:t)<10}else t=!1
if(t){t=D.fG.h(0,d[j.a++])
t.toString
q=t}else q=0
return new B.am([j.a-e,v*100+u*10+q,null,!0])}u=!1
if(j.a+1<d.length){t=B.c("^(?:oh|o|zero)$",!0,!1,!1)
s=d[j.a]
if(t.b.test(s)){u=D.fG.h(0,d[j.a+1])
u=(u==null?10:u)<10}}if(u){u=D.fG.h(0,d[j.a+1])
u.toString
return new B.am([j.a+2-e,v*100+u,null,!0])}if(v<10&&!j.b){p=e
o=""
for(;;){if(p<d.length){u=D.fG.h(0,d[p])
u=(u==null?10:u)<10}else u=!1
if(!u)break
n=p+1
o+=B.e(D.fG.h(0,d[p]))
p=n}if(o.length>=3)return new B.am([p-e,0,B.as(o,null),!1])}m=j.a
l=j.b
k=w.$0()
u=!1
if(k!=null)if(k>=10)if(v>0)u=v<100||l
if(u){if(j.a<d.length){u=B.c("^(?:hundred|thousand|grand|percent)$",!0,!1,!1)
t=d[j.a]
u=u.b.test(t)}else u=!1
if(!u){u=v*100+k
t=j.a-e
return l?new B.am([t,u,null,!0]):new B.am([t,0,u,!1])}}j.a=m
return new B.am([m-e,0,v,l])},
d2(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=null,a1={},a2=B.c("[\u2018\u2019\xb4`]",!0,!1,!1)
a2=A.dnQ(B.C(a3,a2,"'"))
w=B.c("[\u2018\u2019\xb4`]",!0,!1,!1)
a2=B.C(a2,w,"'")
w=B.c('[\u201c\u201d"\u2013\u2014()]',!0,!1,!1)
a2=B.C(a2,w," ")
w=B.c("\\be\\.on\\b",!1,!1,!1)
v=B.C(a2,w,"eon")
a1.a=v
a2=B.c("\\b(?:(?:at|around|by|about|from|until|til)\\s+)?(?:\\d{1,2}(?:[:.]\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)\\s*(?:am\\b|pm\\b|a\\.m\\.?|p\\.m\\.?|o'?clock\\b)(?:\\s+in\\s+the\\s+(?:morning|afternoon|evening))?",!1,!1,!1)
a2=B.C(v,a2," ")
w=B.c("\\b(?:at\\s+)?(?:half|quarter)\\s+(?:past|to)\\s+\\w+\\b",!1,!1,!1)
v=a1.a=B.C(a2,w," ")
u=C.c.F(v,B.c("\\b(?:at|around)\\s+\\d{1,2}:\\d\\d\\b",!1,!1,!1)," ")
if(u!==v){a2=B.c("\\d",!0,!1,!1)
a2=a2.b.test(u)}else a2=!1
if(a2)a1.a=u
$.e3t().aQ(0,new A.cHA(a1))
t=B.d([],x.U)
for(a2=$.dZz().bb(0,a1.a),a2=new B.dF(a2.a,a2.b,a2.c),w=x.s,s=x.d;a2.k();){r=a2.d
q=(r==null?s.a(r):r).b
p=q[0]
p.toString
o=C.c.Y(p)
p=q[2]
if(p!=null){p=p
p.toString
n=q[4]
m=n==null?a0:n.toLowerCase()
if(m==="%"){t.push(A.p7("%","percent"))
continue}if(m!=null&&m.length===2){t.push(A.p7(o,o.toLowerCase()))
continue}l=q[1]!=null||q[3]!=null
q=B.c("^\\d{1,3}(?:,\\d{3})+",!0,!1,!1)
k=q.b.test(p)
if(k)j=B.C(p,",","")
else{q=B.c("[,:]",!0,!1,!1)
j=B.C(p,q,".")}i=B.cJ(j)
if(m==="k")t.push(new A.bD(D.a4,o,"",C.h.a6(i*1e5),a0,!0,!0,0,a0,!1,a0,!1))
else if(m==="p"||m==="c"||m==="\xa2")t.push(new A.bD(D.a4,o,"",C.h.a6(i),a0,!0,!0,0,a0,!1,a0,!1))
else if(B.ez(j,".",0)||k)t.push(new A.bD(D.a4,o,"",C.h.a6(i*100),a0,!0,!0,0,a0,!1,a0,!1))
else if(j.length>7)t.push(A.p7(o,"long_number"))
else{h=B.as(j,a0)
t.push(new A.bD(D.a4,o,"",h*100,h,l,!1,0,a0,!1,a0,!1))}continue}q=B.c("^[.,;:!?]$",!0,!1,!1)
if(q.b.test(o)){if(o===":")q=","
else q=o===","?",":"."
t.push(new A.bD(D.c1,o,q,0,a0,!1,!1,0,a0,!1,a0,!1))
continue}g=o.toLowerCase()
f=B.d(g.split("-"),w)
if(f.length>1&&C.b.aS(f,new A.cHB()))for(q=f.length,e=0;e<f.length;f.length===q||(0,B.p)(f),++e){d=f[e]
t.push(A.p7(d,d))}else t.push(A.p7(o,g))}return new A.qu(A.enD(A.enJ(t)))},
enJ(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=B.d([],x.U)
for(w=x.s,v=0;v<d.length;++v){u=d[v]
if(u.a!==D.an){e.push(u)
continue}t=u.c
s=t==="fiver"
if(s||t==="tenner"){t=B.aF(e)
if((t==null?f:t.c)==="a")e.pop()
t=s?5:10
e.push(new A.cEO(u).$1(t))
continue}s=B.c("^(?:grand|thousand|hundred|k)$",!0,!1,!1)
if(s.b.test(t)){s=B.aF(e)
s=s==null?f:s.a===D.a4
s=s===!0}else s=!1
if(s){r=e.pop()
t=t==="hundred"?100:1000
e.push(new A.bD(D.a4,r.b+" "+u.b,"",r.d*t,f,!0,!0,0,f,!1,f,!1))
continue}q=B.d([],w)
p=v
for(;;){if(!(p<d.length&&d[p].a===D.an))break
q.push(d[p].c);++p}o=A.emJ(q,0)
if(o==null){e.push(u)
continue}s=o.a
n=s[0]
m=s[1]
l=s[2]
k=s[3]
s=v+n
j=s<d.length?d[s].c:""
i=!1
if(n===1)if(t==="one"){t=$.a4i()
if(!t.b.test(j)){t=$.d_Y()
t=!t.b.test(j)}else t=i}else t=i
else t=i
if(t){e.push(u)
continue}t=B.d([],w)
for(h=v;h<s;++h)t.push(d[h].b)
g=C.b.ad(t," ")
e.push(l==null?new A.bD(D.a4,g,"",m,f,!0,!0,0,f,!1,f,!1):new A.bD(D.a4,g,"",l*100,l,!1,k,0,f,!1,f,!1))
v+=n-1}return e},
enD(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=B.d([],x.U),a0=new A.cEz(a2),a1=new A.cEI(a2)
for(w=B.B(a2),v=w.c,w=w.i("co<1>"),u=0;u<a2.length;++u){t=a2[u]
s=t.a
r=s===D.an
q=!1
if(r){p=$.a4i()
o=t.c
if(p.b.test(o)){p=u-1
if(!a1.$1(p))if(!J.q(a0.$1(p),"a")){p=u+1
if(a1.$1(p)){q=a2[p].e
q=(q==null?0:q)>=10&&o==="buck"}}else q=!0}}if(q){s=B.aF(d)
if((s==null?e:s.c)==="a")d.pop()
t=new A.bD(D.a4,t.b,"",100,1,!0,!0,0,e,!1,e,!1)}else{q=!1
if(r)if(t.c==="couple"){r=$.a4i()
p=u+1
o=a0.$1(p)
r=r.b
if(!r.test(o))if(J.q(a0.$1(p),"of")){q=a0.$1(u+2)
r=r.test(q)}else r=q
else r=!0}else r=q
else r=q
if(r){s=B.aF(d)
if((s==null?e:s.c)==="a")d.pop()
u+=J.q(a0.$1(u+1),"of")?2:1
d.push(new A.bD(D.a4,"couple","",200,2,!0,!0,0,e,!1,e,!1))
continue}else if(s!==D.a4){d.push(t)
continue}else{s=$.a4i()
n=u+1
r=a0.$1(n)
if(s.b.test(r)){s=!1
if(J.azQ(a0.$1(n),"pound"))if(J.q(a0.$1(u+2),"of"))if(!B.ez(t.b,"\xa3",0)){s=u+3
r=new B.co(a2,s,e,w)
r.ei(a2,s,e,v)
r=r.B(0,new A.cEy())
s=r}if(s){u=n
continue}t=new A.bD(D.a4,t.b,"",t.d,t.e,!0,t.r,0,e,!1,e,!1)
u=n}else{s=$.d_Y()
r=a0.$1(n)
if(s.b.test(r)&&t.e!=null){s=t.e
s.toString
d.push(new A.bD(D.a4,t.b,"",s,e,!0,!0,0,e,!1,e,!1))
u=n
continue}}}}s=t.e
if(s!=null){m=u+1
l=m
for(;;){r=B.c("^(?:and|um|uh|er|erm|like)$",!0,!1,!1)
q=a0.$1(l)
if(!r.b.test(q))break;++l}if(a1.$1(l)&&a2[l].e!=null){r=a2[l].e
r.toString
q=$.d_Y()
n=l+1
p=a0.$1(n)
k=q.b.test(p)
q=B.c("^\\d\\d$",!0,!1,!1)
p=a2[l]
j=q.b.test(p.b)||r>=10
i=A.ele(a2,u)
q=B.c("^(?:for|at|on|from|to|in|of|and|into)$",!0,!1,!1)
p=a0.$1(n)
h=q.b.test(p)
g=l===m||!J.q(a0.$1(m),"and")
q=r<100
f=!1
if(q)if(j){if(!J.q(a0.$1(u-1),"not")){p=!1
if(t.a===D.a4){o=B.c("^[a-z]",!0,!1,!1)
if(o.b.test(t.b)){p=B.c("^\\d",!0,!1,!1)
o=a2[l]
p=p.b.test(o.b)}}if(!p)if(g)if(!a2[l].f){p=$.a4i()
o=a0.$1(n)
if(!p.b.test(o)){p=B.c("^(?:am|pm|more|less|percent|minutes?|hours?|days?|weeks?|miles?|people|years?|months?)$",!0,!1,!1)
o=a0.$1(n)
if(!p.b.test(o))if(s<1000)if(!h||!i||t.f){p=!1
if(i)if(!A.emX(a2,n))if(n<a2.length){o=a2[n]
if(o.a===D.an){p=$.jh().j(0,o.c)
p=!p&&!t.f}}p=!p}else p=f
else p=f
else p=f}else p=f}else p=f
else p=f
else p=f}else p=f
f=p}if(k&&q||f){d.push(new A.bD(D.a4,t.b+" "+a2[l].b,"",s*100+r,e,!0,!0,0,e,!1,e,!1))
u=k?n:l
continue}}}d.push(t)}return d},
emX(d,e){var w=d.length,v=e
for(;;){if(!(v<w&&d[v].a!==D.c1))break
if(d[v].a===D.a4)return!0;++v}return!1},
ele(d,e){var w,v,u
for(w=e-1;w>=0;--w){v=d[w]
u=v.a
if(u===D.a4||u===D.c1)return!1
if(u===D.an){v=$.jh().j(0,v.c)
v=!v}else v=!1
if(v)return!0}return!1},
ty:function ty(d,e){this.a=d
this.b=e},
bD:function bD(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n
_.Q=o},
qu:function qu(d){this.a=d},
aHF:function aHF(){},
aHD:function aHD(d){this.a=d},
aHE:function aHE(){},
cDz:function cDz(d,e){this.a=d
this.b=e},
cDy:function cDy(d,e,f){this.a=d
this.b=e
this.c=f},
cHA:function cHA(d){this.a=d},
cHB:function cHB(){},
cEO:function cEO(d){this.a=d},
cEz:function cEz(d){this.a=d},
cEI:function cEI(d){this.a=d},
cEy:function cEy(){},
p8:function p8(d,e,f){this.a=d
this.b=e
this.c=f},
cHy:function cHy(){},
cHz:function cHz(d){this.a=d},
cHx:function cHx(d){this.a=d},
cHq:function cHq(){},
esO(d){return $.dnP=d},
epk(d){return d instanceof A.PM&&d.bD.length!==0}},D,E,F,G,I,H,K
J=c[1]
B=c[0]
C=c[2]
A=a.updateHolder(c[15],A)
D=c[36]
E=c[20]
F=c[35]
G=c[38]
I=c[34]
H=c[24]
K=c[37]
A.qw.prototype={}
A.EB.prototype={}
A.aIJ.prototype={
gEx(){var w,v,u,t,s,r,q,p=this,o=p.b
if(o===$){w=x.N
w=B.D(w,w)
for(v=p.a,u=v.length,t=0;t<v.length;v.length===u||(0,B.p)(v),++t){s=v[t]
r=s.b
r=B.C(r.toLowerCase(),"&","and")
q=B.c("[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",!0,!1,!1)
r=C.c.c0(C.c.Y(B.C(r,q," ")),B.c("\\s+",!0,!1,!1))
w.m(0,s.a,new B.ar(r,A.dnR(),B.B(r).i("ar<1,j>")).ad(0," "))}p.b!==$&&B.aD()
p.b=w
o=w}return o},
guM(){var w=this.a
return new B.o(w,new A.aIK(),B.B(w).i("o<1>"))},
nH(d){var w,v,u,t,s,r,q,p=this,o=A.y0(d),n=o.length
if(n===0)return null
for(w=p.a,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u){t=w[u]
if(p.gEx().h(0,t.a)===o)return t}if(n>=4)for(n=p.guM(),w=J.a_(n.a),n=new B.cs(w,n.b),v=x.s;n.k();){s=w.gv()
r=B.d(p.gEx().h(0,s.a).split(" "),v)
if(r.length>1&&C.b.j(r,o)&&!$.jh().j(0,o))return s}for(n=$.AO(),n=new B.cD(n,B.G(n).i("cD<1,2>")).gH(0);n.k();){q=n.d
if(q.b.b.B(0,new A.aIW(o))){t=p.w9(q.a)
if(t!=null)return t}}return null},
w9(d){var w,v,u,t,s,r=this,q=$.AO().h(0,d)
q.toString
for(w=r.guM(),v=J.a_(w.a),w=new B.cs(v,w.b),u=q.b;w.k();){t=v.gv()
s=r.gEx().h(0,t.a)
s.toString
if(u.B(0,new A.aIX(s)))return t}for(w=r.guM(),v=J.a_(w.a),w=new B.cs(v,w.b);w.k();){t=v.gv()
if(u.B(0,new A.aIY(" "+B.e(r.gEx().h(0,t.a))+" ")))return t}for(w=r.guM(),v=J.a_(w.a),w=new B.cs(v,w.b),q=q.c;w.k();){u=v.gv()
if(q.j(0,u.c))return u}return null},
HX(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=" "+A.d1t(d)+" "
for(w=this.a,v=w.length,u=null,t=0,s=0;s<w.length;w.length===v||(0,B.p)(w),++s){r=w[s]
for(q=r.w,p=q.length,o=0;o<q.length;q.length===p||(0,B.p)(q),++o){n=q[o]
m=n.length
if(m>t){l=B.C(n.toLowerCase(),"&","and")
k=B.c("[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",!0,!1,!1)
l=C.c.Y(B.C(l,k," "))
l=B.ez(j," "+l+" ",0)}else l=!1
if(l){t=m
u=r}}}return u},
a2q(a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3="[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",a4=a1.guM(),a5=B.a4(new B.o(a4,new A.aIN(a1,a6),a4.$ti.i("o<v.E>")))
if(a5!=null)return new B.b(a5,a2)
for(a4=a6.e.a,w=a4.length,v=a6.c,u=0;t=a4.length,u<t;a4.length===w||(0,B.p)(a4),++u){s=a4[u]
r=a1.w9(s)
t=r!=null
if(t&&s==="pets"){q=$.d00().h(0,s)
q.toString
p=new A.aIO(a6)
o=new B.o(q,p,B.B(q).i("o<1>"))
for(q=C.b.gH(q),p=new B.cs(q,p);p.k();){n=q.gv()
for(m=a1.guM(),l=J.a_(m.a),m=new B.cs(l,m.b),n=n.b;m.k();){k=l.gv()
j=k.b
j=B.C(j.toLowerCase(),"&","and")
i=B.c(a3,!0,!1,!1)
j=C.c.Y(B.C(j,i," "))
if(n.b.test(j))return new B.b(k,a2)}}q=$.d00().h(0,s)
q.toString
if(C.b.B(q,new A.aIP(r))&&!o.ga7(0)){h=o.gH(0)
if(!h.k())B.a5(B.b_())
return new B.b(r,h.gv().a)}}if(t)return new B.b(r,s==="fuel"&&C.b.gE(a4)!=="fuel"?"Car":a2)
g=$.d00().h(0,s)
if(g==null)continue
for(t=g.length,f=a2,e=0;e<g.length;g.length===t||(0,B.p)(g),++e){d=g[e]
for(q=a1.guM(),p=J.a_(q.a),q=new B.cs(p,q.b),n=d.c.b,m=d.b;q.k();){l=p.gv()
k=l.b
k=B.C(k.toLowerCase(),"&","and")
j=B.c(a3,!0,!1,!1)
k=C.c.Y(B.C(k,j," "))
if(!m.b.test(k))continue
if(n.test(v))return new B.b(l,a2)
if(f==null)f=new B.b(l,d)}}if(f!=null){a0=B.a4(new B.o(g,new A.aIQ(a6),B.B(g).i("o<1>")))
a4=f.a
w=a0==null?a2:a0.a
return new B.b(a4,w==null?$.AO().h(0,s).a:w)}}if(t===0||!F.a3p.j(0,C.b.gE(a4)))for(a4=a1.guM(),w=J.a_(a4.a),a4=new B.cs(w,a4.b);a4.k();){v=w.gv()
t=B.c("^(?:online )?shopping$|^purchases?$|^einkaufen$",!0,!1,!1)
q=v.b
q=B.C(q.toLowerCase(),"&","and")
p=B.c(a3,!0,!1,!1)
q=C.c.Y(B.C(q,p," "))
if(t.b.test(q))return new B.b(v,a2)}return F.ra}}
A.aIZ.prototype={
Rg(d,e){var w,v,u,t,s,r,q,p,o=B.I(x.N)
for(w=this.b,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u)o.D(0,w[u].b)
for(v=J.a_(e),t=B.B(w),s=t.i("o<1>"),t=t.i("eu<1,j>");v.k();){r=v.gv()
if(r.at||r.a===0)continue
if(C.b.B(d,new A.aJ3(r)))continue
if(this.aFw(Math.abs(r.a)))continue
q=o.a===1?o.gZ(0):B.a4(new B.eu(new B.o(w,new A.aJ4(r),s),new A.aJ5(),t))
if(q!=null){p=E.xl(q)
r.ch=p.a
if(!p.b)r.f=!0}}},
aFw(d){var w=!1
if(C.e.T(d,100)===0)if(!C.b.B(this.b,new A.aJ0(d))){w=B.c("(?<!\\d)"+C.e.a8(d,100)+"\\.00(?!\\s*(?:dollars|\\d))",!0,!1,!1)
w=w.b.test(this.a)}return w}}
A.asz.prototype={
grk(){var w,v,u=this,t=u.e
if(t===$){w=u.d
v=B.al(B.M(w),B.V(w),B.ac(w),0,0,0,0)
u.e!==$&&B.aD()
u.e=v
t=v}return t},
gjC(){var w=B.x(this.b,x.a)
C.b.C(w,this.f)
return w},
b1A(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=new A.caa(j),h=new A.ca8(j),g=new A.cab(),f=new A.ca3(j,new A.ca4(j)),e=j.c,d=$.dQy().q(e)
if(d==null)d=$.dQv().q(e)
if(d!=null){e=d.b
w=e[1]
w.toString
v=i.$1(w)
w=v.b
u=B.aF(w)
if(u==null)return v
t=B.d([],x.R)
e=e[2]
e.toString
f.$3(u,e,t)
e=x.a
s=B.x(v.a,e)
C.b.C(s,t)
e=B.x(w,e)
C.b.C(e,t)
return new B.J(s,e,v.c)}d=$.dQj().q(e)
r=B.aF(J.bQ(j.b,new A.ca1()))
if(d!=null&&r!=null){e=d.b[1]
e.toString
w=j.f
f.$3(r,e,w)
return new B.J(j.gjC(),w,B.I(x.a))}q=new A.ca6()
d=$.dQr().q(e)
w=!1
if(d!=null){s=d.b
p=s[2]
p.toString
if(q.$1(p)){w=s[3]
w.toString
w=q.$1(w)}}if(w){e=B.c("\\b(?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\b",!1,!1,!1)
w=d.b
s=w[1]
s.toString
s=e.q(s)
o=s==null?null:s.b[0]
if(o==null)o=""
return i.$1(C.c.Y(o+" "+B.e(w[2])+" "+B.e(w[4])+", "+o+" "+B.e(w[3])+" "+B.e(w[5])))}d=$.dQt().q(e)
if(d!=null){w=d.b
s=w[1]
s.toString
s=h.$1(s)
w=w[2]
w.toString
w=s>h.$1(w)}else w=!1
if(w){e=d.b
w=e[3]
s=e[2]
p=e[4]
n=e[1]
n.toString
n=h.$1(n)
e=e[2]
e.toString
return i.$1(B.e(w)+" "+B.e(s)+", "+B.e(p)+" "+B.e(g.$1(n-h.$1(e))))}d=$.dQm().q(e)
if(d!=null){w=d.b
s=w[2]
s.toString
s=h.$1(s)
w=w[4]
w.toString
w=s>h.$1(w)}else w=!1
if(w){e=d.b
w=e[1]
s=e[2]
s.toString
s=h.$1(s)
p=e[4]
p.toString
return i.$1(B.e(w)+" "+B.e(g.$1(s-h.$1(p)))+", "+B.e(e[3])+" "+B.e(e[4]))}d=$.dQo().q(e)
if(d!=null){w=d.b
s=w[1]
s.toString
s=h.$1(s)
w=w[3]
w.toString
w=s>h.$1(w)}else w=!1
if(w){e=d.b
v=i.$1(B.e(e[2])+" "+B.e(e[1]))
m=A.Ab(j.a,v.a,B.e(e[3])+" "+B.e(e[4]),j.d).j1()
e=B.x(v.b,x.a)
C.b.C(e,m.b)
return new B.J(m.a,e,v.c)}d=$.dQs().q(e)
if(d!=null){e=d.b[3]
e.toString
return i.$1(e)}d=$.dQl().q(e)
if(d!=null){e=d.b[1]
e.toString
v=i.$1(e)
l=j.a.gjc().w9("gifts")
e=v.b
w=J.an(e)
if(w.gu(e)>1&&l!=null)for(e=w.gH(e),w=l.a;e.k();){s=e.gv()
if(!(s.x!=null&&s.w!=null)&&s.y==null){s.b=w
s.y=null
s.f=s.Q=!1
s.as=null}}return v}d=B.c("^(.*\\d.*\\d)[\\s,.]+(?:no|sorry|wait)[\\s,]+(.*\\d.*\\d.*)$",!1,!1,!1).q(e)
if(d!=null){e=new A.ca7(j)
w=d.b
s=w[1]
s.toString
k=e.$1(s)
s=w[2]
s.toString
m=e.$1(s)
e=J.an(k)
if(e.gu(k)>1&&J.aG(m)>=e.gu(k)&&B.bm(k,0,x.N).aS(0,new A.ca2(m))){e=w[2]
e.toString
return i.$1(e)}}return null},
baE(){var w,v,u,t,s,r,q,p,o,n=this,m=n.b1A()
if(m!=null)return m
w=n.c
v=$.dQw().q(w)
if(v!=null){w=n.a
u=v.b
t=u[1]
t.toString
s=n.d
r=A.Ab(w,n.b,t,s).j1()
q=A.Ab(w,r.a,"make it "+B.e(u[2]),s).j1()
s=r.b
u=x.a
w=B.x(s,u)
C.b.C(w,q.b)
u=B.bv(r.c,u)
u.C(0,q.c)
return new B.J(q.a,w,u.du(J.e4H(s)))}p=$.dQp().q(w)
if(p==null)return null
w=new A.caX(n)
u=p.b
t=u[2]
t.toString
t=w.$1(t)
s=u[4]
s.toString
o=t-w.$1(s)
if(o<=0)return null
return A.Ab(n.a,n.b,B.e(u[1])+C.h.az(o/100,2)+", "+B.e(u[3])+" "+B.e(u[4]),n.d).j1()},
b9C(){var w,v,u,t,s=this,r=B.c("\\b(?:of (?:that|which|it)|from that)\\b",!0,!1,!1),q=B.x(s.gjC(),x.a),p=q.length,o=s.c,n=r.b,m=s.f,l=B.B(m).i("o<1>"),k=0
for(;k<q.length;q.length===p||(0,B.p)(q),++k){w=q[k]
v=!0
if(w.e){u=w.db
if(u!=null)if(u.a!==w.a){v=w.dx
if(v==null)v=""
v=!n.test(v)}}if(v)continue
t=B.aF(new B.o(m,new A.caM(w),l))
if(t==null||t.a!==w.a)continue
if(n.test(o.toLowerCase()))v=m.length<2
else{v=B.c("^\\W*and\\b",!0,!1,!1)
v=!v.b.test(o)}if(v)continue
if(!C.b.W(m,w)){w.e=!1
s.r.D(0,w)}return}},
baw(){var w,v,u,t,s,r,q,p,o=this,n=o.c,m=$.dQx().q(n)
if(m==null)return null
w=m.b
v=C.c.S(n,0,w.index)
w=w[1]
w.toString
w=A.d2(w).a
u=B.a4(new B.o(w,new A.caN(),B.B(w).i("o<1>")))
if(u!=null){n=B.c("\\d.*\\d",!0,!1,!1)
n=!n.b.test(v)}else n=!0
if(n)return null
t=o.fo(u,D.ct)
s=new A.caR()
n=o.a
w=B.d([],x.R)
for(r=o.b,q=J.a_(r);q.k();)w.push(q.gv().aY())
q=o.d
p=A.Ab(n,w,v,q).j1()
w=p.b
if(J.aG(w)>=2)w=!J.q(s.$1(w),t)&&!J.q(s.$1(p.a),t)
else w=!0
if(w)return null
return A.Ab(n,r,v,q).j1()},
aSp(){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.c,i=$.dQu().q(j)
if(i==null||!C.c.j(C.c.S(j,0,i.b.index),B.c("[a-zA-Z]",!0,!1,!1)))return null
w=C.c.A(C.c.A(C.c.F(C.c.aa(j,i.gbp()),B.c("^or .*i think(?: it was)? (?=\\S*\\d\\W*$)",!1,!1,!1),"or "),B.c("\\b(them|those|the) two\\b",!1,!1,!1),new A.c8R()),B.c("^both ([a-z ]+?) and (yesterday|today|paypal|cash|card)\\W*$",!1,!1,!1),new A.c8S())
v=B.c("^(?:forget|scratch|delete|cancel) (?:that|it)\\b[\\s,.]*(?=[a-z].*\\d)",!1,!1,!1).q(w)
j=B.d([C.c.S(j,0,i.b.index)],x.s)
u=v==null
if(!u){t=v.b[0]
t.toString
j.push(t)}u=u?null:v.gbp()
j.push(C.c.aa(w,u==null?0:u))
s=k.b
u=x.R
r=B.d([],u)
t=x.a
q=B.I(t)
for(p=j.length,o=k.a,n=k.d,m=0;m<j.length;j.length===p||(0,B.p)(j),++m){l=new A.asz(o,s,j[m],n,B.d([],u),B.I(t)).j1()
s=l.a
C.b.C(r,l.b)
q.C(0,l.c)}return new B.J(s,r,q.du(B.el(r,t)))},
j1(){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.baE(),j=k==null?l.baw():k
if(j==null)j=l.aSp()
if(j!=null)return j
k=l.c
w=C.c.F(k,B.c("(?<=\\d.*\\b(?:month|monthly|year|yearly|week|weekly)\\b.*)[\\s,]+(?:and\\s+)?(?:from|starting|as of)\\s+(?:january|february|march|april|may|june|july|august|september|october|november|december)\\s+[$\xa3\u20ac]?(?:3[2-9]|[4-9]\\d|\\d{3}|\\d+[.,]\\d\\d)\\W*$",!1,!1,!1),"")
v=B.c("[\\s,.]*\\b(?:(?:and\\s+)?(?:with|add|make)\\s+(?:a\\s+|the\\s+)?)?(?:note|memo)(?:\\s*:|\\s+(?:that\\s+says|saying|down))?\\s+(?!pad|book)(.+)$",!1,!1,!1).q(w)
if(v!=null)if(!J.dm(l.b,new A.cb_())){u=B.c("\\d|\\b(?:note|memo)\\s*:",!0,!1,!1)
u=u.b.test(w)}else u=!0
else u=!1
if(u){u=v.b
t=u[1]
t.toString
t=C.c.Y(t)
s=B.c("[.,;!?\\s]+$",!0,!1,!1)
l.w=A.lC(B.C(t,s,""))
w=C.c.S(w,0,u.index)}r=A.d2(C.c.A(C.c.F(B.aq(w,B.c("(\\d (?:in )?(?:cash|paypal)) (?=(?!(?:from|to|into|onto|for|and|at|in|on|out|back|account|payment|then|machine)\\b)[a-z][^\\d,]* [$\xa3\u20ac]?\\d)",!1,!1,!1),new A.cb0(),null),B.c("(?<=\\d[\\s,.]+)(?:fifty[ -]fifty|50[ /-]50)(?=\\s+with\\b|\\W*$)",!1,!1,!1),", split in half"),B.c("^(.*?)\\b(?:every month|monthly)\\b(.*\\d.*?)[\\s,]+on the (\\d{1,2}(?:st|nd|rd|th))\\W*$",!1,!1,!1),new A.cb1()))
if(A.ef5(l,r))return new B.J(l.gjC(),l.f,l.r)
A.ef8(l,r)
l.aUQ(r)
if(!l.aFV(r))l.aa0(r.a)
if(l.w!=null){u=l.f
q=B.aF(u)
if(q==null)q=B.aF(J.bQ(l.b,new A.cb2()))
if(q!=null){if(!C.b.j(u,q))l.r.D(0,q)
u=l.w
u.toString
q.c=u}}for(u=l.b,t=J.b1(u),s=t.gH(u),p=l.f,o=l.r;s.k();){n=s.gv()
if(n.e&&n.at&&n.y!=null&&C.b.B(p,new A.cb3(n))){n.e=!1
o.D(0,n)}}for(s=p.length,m=0;n=p.length,m<n;p.length===s||(0,B.p)(p),++m){q=p[m]
q.k1=k
q.Qm()}if(n!==0){l.b9C()
for(k=t.gH(u);k.k();)k.gv().dy=!1}return new B.J(l.gjC(),p,o)},
aFV(d){var w,v,u,t,s,r,q,p,o,n,m=J.bQ(this.b,new A.c7I()),l=B.x(m,m.$ti.i("v.E"))
m=d.a
w=B.B(m).i("o<1>")
v=B.x(new B.o(m,new A.c7J(),w),w.i("v.E"))
m=l.length
w=!0
if(m>=2)if(v.length===m){m=B.c("^(?:!!? )?(?:(?:no|they|they're|are|were|it's) )*(?:both|all)\\b.*(?:\\bwrong\\b|\\bshould\\b|\\bincorrect\\b|\\bnot right\\b|!!)",!0,!1,!1)
w=d.gc6()
m=!m.b.test(w)}else m=w
else m=w
if(m)return!1
for(m=this.r,w=x.U,u=0;u<l.length;++u){t=l[u]
s=t.aY()
s.db=null
t.db=s
s=v[u]
r=B.d([],w)
for(q=t.c.toLowerCase().split(" "),p=q.length,o=0;o<p;++o){n=q[o]
if(n.length!==0)r.push(A.p7(n,n))}s=Math.abs(this.fo(s,r))
t.a=t.a<0?-s:s
m.D(0,t)}return!0},
aUQ(d){var w,v,u,t,s,r,q,p=this
d.bZ(B.c("(?<![^ ])(?:(?:in |for |about |after )?\\$?\\d+ (?:minutes?|mins?|hours?|hrs?|miles?|km|kilometers?|kilometres?|kg|kilos?|grams?|g|lbs?|oz|ounces?|gallons?|liters?|litres?|ml|nights?|degrees?|inch(?:es)?|feet|gb|tb|calories|steps|points|stops)(?: of)?)(?![^ ])",!0,!1,!1),new A.c90())
d.bZ(B.c("(?<![^ ])(?:(?:somewhere |something )?between (\\$?\\d+) and (\\$?\\d+)(?:(?: ,)?(?: so| well)? (?:let's say|say|call it|let's go with|put) (\\$?\\d+))?)(?![^ ])",!0,!1,!1),new A.c91())
d.bZ(B.c("(?<![^ ])(?:\\$?\\d+ percent(?: (?:off|discount|tip))?)(?![^ ])",!0,!1,!1),new A.c92())
d.bZ(B.c("(?<![^ ])(?:(?:me and |us |all )?(?:for |of |with )?\\d{1,2} (?:people|persons|adults|friends|guys|of us|of them|co-?workers|colleagues|kids(?= .*\\d)|children(?= .*\\d)))(?![^ ])",!0,!1,!1),new A.c94(d))
A.a3r(d,p.d,!1)
for(w=d.a.length-2,v=x.F;w>0;--w){u=d.a
t=!1
if(u[w].x!=null)if(u[w-1].a===D.a4){s=u[w+1]
if(s.a===D.an){t=$.jh().j(0,s.c)
t=!t}}if(t){t=w+1
s=B.B(u)
r=s.c
s=s.i("co<1>")
q=new B.co(u,0,t,s)
q.ei(u,0,t,r)
q=B.x(q,v)
q.push(D.GO)
s=new B.co(u,t,null,s)
s.ei(u,t,null,r)
C.b.C(q,s)
d.a=q}}d.bZ(B.c("(?<![^ ])(?:in (?:the next )?(?:\\d{1,2}|a|a few) (?:days?|weeks?|months?|years?))(?![^ ])",!0,!1,!1),new A.c95())
if(A.dk(d.a).length===0)d.bZ(B.c("(?<![^ ])(?:(?:at|by|around|until|till) (\\d{1,2})(?=$| [,.]| and| tomorrow| \\^))(?![^ ])",!0,!1,!1),new A.c96())
d.bZ(B.c("(?<![^ ])(?:(?:line|number|gate|platform|iphone|ipad|ps|playstation|galaxy|pixel|room|route|bus|terminal|flight|episode|season|part|volume|chapter|version|windows|table|highway|interstate|exit|aisle|pump|section|zone|size|level|year|grade|unit|apartment|fifa|formula|bay|kiosk number|register|lane|spot|page|chapter) (\\d{1,4}))(?![^ ])",!0,!1,!1),new A.c97(d))
p.b0s(d)
p.aVY(d)
p.a.I7(d)
p.aWj(d)
p.aMC(d)},
aWj(d){var w,v,u,t=B.I(x.N)
for(w=J.a_(this.b);w.k();){v=w.gv()
if(v.e)t.C(0,A.MC(v))}for(w=A.vh(d.a),v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u)t.D(0,w[u].c)
d.bZ(B.c("(?<![^ ])(?:(?:, )?(?:it was |that was )?(?:not|wasn't) (?:at |the |from |for )*([a-z][^ ]*)(?: (?:,|but|it was|that was))*)(?![^ ])",!0,!1,!1),new A.c9y(this,t,d))},
b0s(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h
d.bZ(B.c("(?<![^ ])(?:(\\d{1,2}) ((?:[a-z][^ ]* ){0,4}?)(?:(?:at|for|,) )?(\\$?\\d+) (?:each|apiece|a piece|a pop|per (?:person|piece|ticket|item|head)|a head))(?![^ ])",!0,!1,!1),new A.c9X(this))
d.bZ(B.c("(?<![^ ])(?:(\\$?\\d+) (?:each|apiece)(?: for)?)(?![^ ])",!0,!1,!1),new A.c9Y())
d.bZ(B.c("(?<![^ ])(?:(\\d{1,2}) x (\\$?\\d+)|(\\d{1,2}) times (\\$?\\d+))(?![^ ])",!0,!1,!1),new A.c9Z(this))
w=d.a
v=B.I(x.S)
for(u=w.length-2;u>=0;--u){t=w[u]
s=!0
if(t.a===D.a4)if(!t.f){s=t.e
s=(s==null?99:s)>30}if(s)continue
r=u+1
q=w[r]
s=!1
if(u>0)if(w[u-1].c==="for"){p=t.e
p.toString
if(p>1)if(p<13)if(q.a!==D.a4){if(q.c===","){s=u+2
s=s<w.length&&w[s].a===D.a4}}else s=!0}if(s){o=q.a===D.a4?u+2:u+3
if(o<w.length){s=w[o]
s=s.a!==D.an||s.c==="and"}else s=!0
if(s)v.D(0,u)
continue}if(q.a!==D.an)continue
s=q.c
p=!1
if(s==="for"){n=u+2
if(n<w.length)if(w[n].a===D.a4){p=t.e
p=(p==null?0:p)<13}}if(p){v.D(0,u)
continue}p=$.jh().j(0,s)
if(!p){p=B.c("^(?:groceries|clothes|dollars?)$",!0,!1,!1)
s=p.b.test(s)}else s=!0
if(s)continue
m=r
for(;;){if(m<w.length)s=(w[m].a!==D.a4||v.j(0,m))&&w[m].a!==D.c1
else s=!1
if(!s)break;++m}s=w.length
if(m>=s||w[m].a!==D.a4||m-u>10)continue
p=m+1
l=p<s?w[p]:null
k=C.b.B(C.b.b7(w,r,Math.min(m,u+4)),new A.ca_())||C.b.B(A.dk(C.b.b7(w,r,m)),new A.ca0())
s=B.c("^(?:for|at|were|was|came|cost|to|is|of)$",!0,!1,!1)
p=w[m-1]
j=s.b.test(p.c)
i=!0
if(l!=null)if(l.a===D.an){s=$.jh()
p=l.c
s=s.j(0,p)
if(s){s=B.c("^(?:for|on|at|and)$",!0,!1,!1)
s=!s.b.test(p)}else s=!1
s=s||p==="and"||p==="at"||p==="on"
i=s}h=A.egy(w,u)
s=!1
if(k){p=!j
if(!p||i)s=!(h&&p)}if(s)v.D(0,u)}if(v.a===0)return
s=B.d([],x.U)
for(u=0;u<w.length;++u)if(!v.j(0,u))s.push(w[u])
d.a=s},
aVY(d){var w,v,u=B.aF(J.bQ(this.b,new A.c9j()))
if(u!=null&&u.at&&u.y!=null)d.bZ(B.c("(?<![^ ])(?:^(?:and |also |then )+(?:a |another |one |another one |maybe )*(?:called |named |for |category (?:called |named )?)?([a-z][^ ]+(?: (?:and |& )?[a-z][^ ]+)?)$)(?![^ ])",!0,!1,!1),new A.c9k())
if(!C.c.j(d.gc6(),"categor"))return
d.bZ(B.c("(?<![^ ])(?:(?:in |into |under )?(?:the |that )?same category(?: too| as well)?)(?![^ ])",!0,!1,!1),new A.c9l())
w=new A.c9s()
v=new A.c9h(d,new A.c9f(),w)
v.$2(B.c("(?<![^ ])(?:((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}) (?:as|is) (?:a |its |my )?(?:new |own |separate )?category)(?![^ ])",!0,!1,!1),1)
v.$2(B.c("(?<![^ ])(?:(?:(?:(?:i(?:'d| would)? (?:want|need|like|love)(?: to)?|can you|could you|would you|please|let's|just|go ahead and|and|then|also|to) )*(?:create|make|add|start|open|set up|have|need|want|like|get|do)(?: me| us)? |in |into |under |to |with |as |put (?:it|that|this|them) (?:in|into|under) )*(?:a |an |the |its |it's |their |some |one |another )*(?:brand )?(?:new|separate|own|extra|additional) categor(?:y|ies)(?: please)?(?: for (?:it|that|this))?(?: (?:called|named|name it|call it|titled|labeled|labelled|for|which is called|that's called|and call it|and name it|is|,|:|should be called|with the name))*(?: ((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}))?)(?![^ ])",!0,!1,!1),1)
v.$2(B.c("(?<![^ ])(?:(?:(?:put|file|move) (?:it|that|this|them) )?(?:in|into|under|to) (?:a |an |the )?category (?:called|named) ((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}))(?![^ ])",!0,!1,!1),1)
v.$2(B.c("(?<![^ ])(?:(?:(?:i(?:'d| would)? (?:want|need|like|love)(?: to)?|can you|could you|would you|please|let's|just|go ahead and|and|then|also|to) )*(?:create|make|add|start|open|set up|have|need|want|like|get|do)(?: me| us)? (?:a |an |the |another )?categor(?:y|ies)(?: (?:called|named|name it|call it|titled|labeled|labelled|for|which is called|that's called|and call it|and name it|is|,|:|should be called|with the name))*(?: ((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}))?)(?![^ ])",!0,!1,!1),1)
v.$2(B.c("(?<![^ ])(?:(?:(?:i(?:'d| would)? (?:want|need|like|love)(?: to)?|can you|could you|would you|please|let's|just|go ahead and|and|then|also|to) )*(?:create|make|add|start|open|set up|have|need|want|like|get|do)(?: me| us)? (?:a |an |the |another )?((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}) category)(?![^ ])",!0,!1,!1),1)
d.bZ(B.c("(?<![^ ])(?:(?:put (?:it|that|this|them) )?(?:(?:in|into|under|to|as|for) )?(?:the |my )?category (?:is |should be |called |to |, )?((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3})|(?:(?:in|into|under|to|as) )(?:the |my )?((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}) category)(?![^ ])",!0,!1,!1),new A.c9m(w))
d.bZ(B.c("(?<![^ ])(?:\\* (?:for (?:it|that|this|them)|and put (?:it|that|this|them) (?:in (?:there|it)|there)|please))(?![^ ])",!0,!1,!1),new A.c9n())
d.bZ(B.c("(?<![^ ])(?:(?:in(?:to)?|under) (?:there|it))(?![^ ])",!0,!1,!1),new A.c9o())},
aMC(d){d.bZ(B.c("(?<![^ ])(?:(?:that|it|this|they)(?:'s| was| is| were) (?:actually|really|well))(?![^ ])",!0,!1,!1),new A.c8J())
d.bZ(B.c("(?<![^ ])(?:(?:(?:(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)|, |\\.|um|uh|but|and|ah) )*(?:no(?! (?:idea|problem|problems|more|longer|one|thanks|thank|worries|wonder|clue|matter|way|name|frills|nothing|big|joke|kidding|money|cash|fixed|recurring))|nope|sorry|i mean|i meant|correction|scratch that(?= .*\\d)|oops|my bad|my mistake|or rather|rather|i misspoke|that's wrong|that was wrong|that's not right|wrong)(?: (?:(?:no(?! (?:idea|problem|problems|more|longer|one|thanks|thank|worries|wonder|clue|matter|way|name|frills|nothing|big|joke|kidding|money|cash|fixed|recurring))|nope|sorry|i mean|i meant|correction|scratch that(?= .*\\d)|oops|my bad|my mistake|or rather|rather|i misspoke|that's wrong|that was wrong|that's not right|wrong)|(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)|,|um|uh|it was|that was)(?=.))*)(?![^ ])",!0,!1,!1),new A.c8K())
d.bZ(B.c("(?<![^ ])(?:(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)(?: (?:(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)|,|um|uh))*)(?![^ ])",!0,!1,!1),new A.c8L())
d.bZ(B.c("(?<![^ ])(?:!{1,2}(?: (?:, )?!{1,2})+)(?![^ ])",!0,!1,!1),new A.c8M())},
aa0(b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8=B.aO([0],x.S),a9=B.I(x.N)
for(w=a6.b,v=J.b1(w),u=v.gH(w);u.k();){t=u.gv()
if(t.e)a9.C(0,A.MC(t))}for(u=a9.$ti,t=u.i("il<1>"),u=u.c,s=B.B(b0),r=s.c,s=s.i("co<1>"),q=0;q<b0.length;++q){p=b0[q]
o=p.a
if(o===D.fz)a8.D(0,q)
if(o===D.c1&&q+1<b0.length)a8.D(0,q)
n=q>0
if(n){m=p.c
m=m==="and"||m==="then"||m==="but"}else m=!1
if(m){l=C.b.b7(b0,a8.e9(0,I.hL),q)
k=A.vh(l)
if(!(C.b.B(k,new A.c8_(a9))&&C.b.aS(l,new A.c80())&&C.b.aS(k,new A.c81(a9))))a8.D(0,q)}m=!1
if(n)if(o!==D.an)if(o===D.a4){n=q+1
if(n<b0.length){m=B.c("^(?:of|more|less|extra)$",!0,!1,!1)
n=b0[n]
n=m.b.test(n.c)}else n=m}else n=m
else n=!0
else n=m
if(n){n=new B.co(b0,q,a7,s)
n.ei(b0,q,a7,r)
n=n.fF(0,9)
j=new B.ar(n,new A.c8c(),n.$ti.i("ar<aP.E,j>")).ad(0," ")+" "
n=$.dQq()
m=!1
if(n.b.test(j)){n=q-1
i=b0[n].a
if(i!==D.fz){h=!1
if(i===D.a4)if(p.c==="of"){i=B.c("^of (?:that|which) (?!was|is|for|went|goes)(?:[a-z][^ ]* ){0,2}\\$?\\d",!0,!1,!1)
i=!i.b.test(j)}else i=h
else i=h
if(!i){m=B.c("^(?:of|delete|remove|cancel|keep|change|make|put|move|the|for|scratch|undo|forget|is|was|split|half|except|but|set|add|swap|on|at|in|clear|erase|drop|correct|scrap|wipe|all|some|most|me|pays|owes|pay)$",!0,!1,!1)
n=b0[n]
n=!m.b.test(n.c)}else n=m}else n=m}else n=m
if(n)a8.D(0,q)
for(n=new B.il(a9,a9.r,t),n.c=a9.e,m=q-1;n.k();){i=n.d
i=B.c("^(?:the |my )?"+B.fb(i==null?u.a(i):i)+"(?:'s)?(?: one)? (?:was|were|is|should|came|cost)(?: |$)",!0,!1,!1)
if(i.b.test(j)){g=b0[m].c
i=B.c("^(?:except|but|of|not)$",!0,!1,!1)
if(!i.b.test(g))i=g!=="and"||a8.j(0,m)
else i=!1
if(i)a8.D(0,q)}}}if(o===D.an){o=$.jh().j(0,p.c)
o=!o}else o=!1
if(o)a9.D(0,p.c)}f=B.x(a8,a8.$ti.c)
C.b.he(f)
a9=x.U
e=B.d([],a9)
for(u=x.F,t=a6.f,s=x.a,r=a6.r,d=0;o=f.length,d<o;){n=f[d];++d
a0=C.b.b7(b0,n,d<o?f[d]:b0.length)
o=B.a4(a0)
a1=(o==null?a7:o.a)===D.fz?C.b.gE(a0).c:""
o=B.d([],a9)
for(n=a0.length,a2=0;a2<a0.length;a0.length===n||(0,B.p)(a0),++a2){p=a0[a2]
if(p.a!==D.fz)o.push(p)}a3=a6.aZW(e)
n=a1==="!!"
if(n&&a3.length!==0){if(C.b.aS(a3,new A.c8d())&&!C.b.B(o,new A.c8e())){a4=a6.ac4(e)
if(a4.length===0)a5=a7
else{n=B.x(w,s)
C.b.C(n,t)
n=B.x(n,s)
C.b.C(n,a4)
a5=new A.zS(a6,n,o,a1,!0).j1()}if(a5!=null){o=B.x(a4,s)
C.b.C(o,a5.b)
C.b.C(t,o)
e=B.d([],a9)
continue}}if(A.dk(a3).length===0){n=B.x(w,s)
C.b.C(n,t)
if(n.length===0)a5=a7
else{n=B.x(w,s)
C.b.C(n,t)
a5=new A.zS(a6,n,o,a1,a6.y).j1()}if(a5!=null){C.b.C(t,a5.b)
o=a5.a
r.C(0,new B.o(o,v.gbc(w),B.G(o).i("o<1>")))
e=B.d([],a9)
a6.y=!0
continue}}if(A.vh(o).length!==0||C.b.B(o,new A.c8f())){n=B.B(a3).i("o<1>")
m=B.x(C.b.b7(e,0,e.length-a3.length),u)
C.b.C(m,B.JG(new B.o(a3,new A.c8g(),n),1,n.i("v.E")))
C.b.C(m,new B.o(a3,new A.c8h(o),n))
C.b.C(m,o)
e=m}else{n=B.x(e,u)
C.b.C(n,o)
e=n}continue}if(a3.length===0||n){a4=a6.ac4(e)
n=B.x(w,s)
C.b.C(n,t)
n=B.x(n,s)
C.b.C(n,a4)
if(n.length!==0){a5=new A.zS(a6,n,o,a1,a6.y).j1()
if(a5!=null){C.b.C(t,a4)
C.b.C(t,a5.b)
o=a5.a
r.C(0,new B.o(o,v.gbc(w),B.G(o).i("o<1>")))
e=B.d([],a9)
a6.y=!0
continue}}}a6.y=!1
n=B.x(e,u)
if(a1.length!==0)n.push(D.GO)
C.b.C(n,o)
e=n}C.b.C(t,a6.ac5(e,!0))
C.b.cN(t,new A.c8i())},
aZW(d){var w,v,u,t=C.b.i0(d,new A.c9J())
if(t<0){w=A.vh(d)
return!new B.o(w,new A.c9K(),B.B(w).i("o<1>")).gH(0).k()&&!C.b.B(d,new A.c9L())?D.ct:d}v=C.b.k5(d,new A.c9M(),t)
if(v<0)return D.ct
u=C.b.dL(d,v)
return A.vh(u).length===0?D.ct:u},
ac5(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
if(d.length===0)return B.d([],x.R)
w=B.d([],x.U)
for(v=d.length,u=0;u<d.length;d.length===v||(0,B.p)(d),++u){t=d[u]
if(t.a===D.e1&&t.Q)w.push(t)}s=B.d([],x.R)
v=B.B(d).i("o<1>")
r=B.x(new B.o(d,new A.c7M(w),v),v.i("v.E"))
v=B.d([],x.t)
for(q=0;q<r.length;++q)if(r[q].a===D.a4)v.push(q)
if(v.length===0)for(v=C.b.gH(r),p=new B.cs(v,new A.c7N()),o=g.b,n=J.an(o);p.k();){m=v.gv()
if(n.ga7(o)||e)w.push(m)}else{l=g.b3x(r,v)
g.x=null
p=B.B(r).i("mu<1>")
k=B.a4(new B.o(new B.mu(r,new A.c7O(),p),new A.c7Q(),p.i("o<v.E>")))
if(k!=null&&l.length>1)g.x=k.w
for(j=null,q=0;q<l.length;++q){i=g.aLA(l[q],r[v[q]],j)
if(i==null)continue
p=!1
if(j!=null)if(i.c==="Tip")p=!(i.x!=null&&i.w!=null)
if(p){p=j.a
o=Math.abs(Math.abs(p)+Math.abs(i.a))
j.a=p<0?-o:o
j.go=Math.abs(i.a)
continue}s.push(i)
j=i}if(s.length!==0){p=B.c("\\band (?:then )?(?:once )?(?:again|the same again)(?: (?:in the (?:morning|afternoon|evening)|at (?:lunch|night|noon)|later|tonight|after lunch))?(?: [,.])*$",!0,!1,!1)
v=new A.qu(C.b.dL(r,C.b.gG(v))).gc6()
v=p.b.test(v)}else v=!1
if(v)s.push(C.b.gG(s).aY())
g.b4v(r,s)}for(v=w.length,p=g.d,o=g.a,u=0;u<w.length;w.length===v||(0,B.p)(w),++u){h=w[u]
if(h.b.length!==0&&C.b.B(o.gjc().a,new A.c7R(h)))continue
s.push(E.bdo(A.d4O(h),p))}return s},
ac4(d){return this.ac5(d,!1)},
b4v(d,e){var w,v,u,t,s,r,q,p,o,n,m,l
if(e.length<2)return
w=new A.qu(d).gc6()
v=B.c("(?:^| )(?:both|all(?: (?:of (?:it|them|that)|three|four|together))?|everything)(?: (?:was|were|in|with|on|by|from|paid|bought|went))* [\\^@%]",!0,!1,!1)
if(!v.b.test(w))return
v=B.B(d).i("o<1>")
u=B.aF(new B.o(d,new A.cao(),v))
t=B.aF(new B.o(d,new A.cap(),v))
s=t==null?null:t.z
v=B.aF(new B.o(d,new A.caq(),v))
r=v==null?null:v.x
for(v=e.length,t=s!=null,q=u!=null,p=r!=null,o=this.d,n=0;n<e.length;e.length===v||(0,B.p)(e),++n){m=e[n]
if(p&&!m.at){m.z=r
m.d=this.Wr(r,0)}if(q){l=u.w
m.d=l===0?o:B.al(B.M(o),B.V(o),B.ac(o)-l,12,0,0,0)}if(t)l=!(m.x!=null&&m.w!=null)
else l=!1
if(l)m.ax=s.a}},
b3x(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
if(a2.length===1)return B.d([a1],x.g)
w=new A.caf()
v=new A.cac(new A.cad(A.dk(a1)))
u=a2.length
t=x.g
s=B.d([],t)
for(r=0;q=r+1,q<u;r=q)s.push(C.b.b7(a1,a2[r]+1,a2[q]))
p=x.c
o=B.d([],p)
for(n=x.t,m=0;m<=s[0].length;++m)o.push(new B.b(w.$2(C.b.b7(a1,0,a2[0]),C.b.b7(s[0],0,m))+v.$3(s[0],a2[0]+1,m),B.d([m],n)))
for(n=u-1,l=x.S,r=1;r<n;++r,o=k){k=B.d([],p)
for(j=r-1,m=0;i=s[r],m<=i.length;++m){h=v.$3(i,a2[r]+1,m)
for(g=null,f=0;i=s[j],f<=i.length;++f){e=o[f].a+w.$2(C.b.dL(i,f),C.b.b7(s[r],0,m))+h
if(g==null||e<g.a-1e-9){i=B.x(o[f].b,l)
i.push(m)
g=new B.b(e,i)}}g.toString
k.push(g)}}for(d=null,f=0;f<o.length;++f){e=o[f].a+w.$2(C.b.dL(C.b.gG(s),f),C.b.dL(a1,C.b.gG(a2)+1))
if(d==null||e<d.a-1e-9)d=new B.b(e,o[f].b)}a0=d.b
t=B.d([],t)
for(r=0;r<u;++r){if(r===0)s=0
else{s=r-1
s=a2[s]+1+a0[s]}t.push(C.b.b7(a1,s,r===n?a1.length:a2[r]+1+a0[r]))}return t},
Vs(d,e,f){var w,v,u,t,s,r,q=d.e
if(q==null||d.r||q<100)return d.d
w=A.H5(A.dk(e),e)
v=f==null
if(v){u=w==null?null:w.e.b
t=u}else t=f
if(t==null)t=25
u=w==null?null:w.e.a.length===0
if(u!==!1&&v&&d.f)return q*100
v=new A.c7Y(t)
u=C.e.T(q,100)
s=v.$1(q)
r=d.f?1:0
u=u===0?1.2:0
return v.$1(q/100)-0.3<s-r-u?q:q*100},
fo(d,e){return this.Vs(d,e,null)},
aLA(a9,b0,b1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=this,a5=null,a6=new A.qu(a9).gc6(),a7=B.c(" ?[.,]",!0,!1,!1),a8=B.C(a6,a7,"")
a7=B.B(a9)
w=a7.i("o<1>")
v=B.x(new B.o(a9,new A.c8r(),w),w.i("v.E"))
u=B.a4(new B.o(a9,new A.c8s(),w))
a7=a7.i("eu<1,fh>")
t=new B.eu(new B.o(a9,new A.c8t(),w),new A.c8y(),a7)
s=B.a4(new B.o(t,new A.c8z(),a7.i("o<v.E>")))
if(s==null)s=B.a4(t)
r=B.a4(new B.o(a9,new A.c8A(),w))
a7=u==null
w=a7?a5:u.w
if(w==null)w=a4.x
q=a4.Wr(s,w==null?0:w)
w=b1!=null
p=!1
if(w)if(!(b1.x!=null&&b1.w!=null)){o=B.c("^(?:and |plus )*(?:the )?(?:bottle |can )?deposit \\$?\\d+$",!0,!1,!1)
n=C.c.Y(a8)
o=o.b.test(n)
p=o}m=p?a5:a4.aLg(a9,b0,a8)
if(m!=null){a7=new E.aR(a4.Vs(b0,D.ct,300),a5,"",q,a4.Wq(a9),m.a,m.b,a5,!1,!1,a5)
a7.z=s
return a7}o=B.c("\\b(?:almost bought|nearly bought|didn't (?:buy|get|pay|spend)|did not (?:buy|get|pay)|(?:should|would|could) have (?:cost|been|paid)|instead of paying|reduced from|down from|was originally|originally|normally|usually costs?|used to (?:cost|be))\\b",!0,!1,!1)
if(o.b.test(a6))return a5
o=a4.a
l=o.pw(v)
k=l.a
j=l.b
i=l.c
h=A.dk(v)
g=A.H5(h,v)
n=B.c("(?:^| )(?:tip|tips|gratuity)(?: |$)",!0,!1,!1)
if(n.b.test(a6)&&h.length===0&&w)j="Tip"
f=a4.aT8(a8,g)
n=a5
if(f){if(!J.q(g==null?a5:B.a4(g.e.a),"income")){n=B.c("\\bsold\\b.*\\b(?:car|van|truck|boat|motorbike|motorcycle|camper)\\b",!0,!1,!1)
if(n.b.test(a8))n=4000
else{n=B.c("\\b(?:got|was|been) paid\\b(?! back)|\\bpaid me\\b(?! back)|\\bfrom (?:my |the )?(?:work|job|boss|employer|client|customer|insurance|landlord|inheritance)\\b",!0,!1,!1)
if(n.b.test(a8))n=1500
else{n=B.c("\\btax\\b",!0,!1,!1)
n=n.b.test(a8)?600:100}}}}else if((s==null?a5:s.a)===C.bv){n=g==null?a5:g.e.b
n=(n==null?15:n)*10}e=a4.Vs(b0,v,n)
if(e===0)return a5
if(f&&g!=null&&!g.e.c&&g.c==="tips from work")j="Tips"
n=!1
if(f)if(g==null){n=B.c("\\b(?:got|was|been) paid\\b(?! back)",!0,!1,!1)
n=n.b.test(a8)}if(n)k=k==null?o.gjc().w9("income"):k
d=B.c("(?:^| )(?:under|in|into|as|to|for) (?:the |my )?([a-z][a-z &]+)$",!0,!1,!1).q(a8)
if(d!=null){o=o.a
a0=B.a4(new B.o(o,new A.c8B(d),B.B(o).i("o<1>")))
if(a0!=null){i=a5
k=a0}}o=f?e:-e
n=k==null
a1=n?a5:k.a
a2=new E.aR(o,a1,j,q,a4.Wq(a9),a5,a5,a5,!1,!1,a4.aZU(a9,a8,g))
a2.z=s
if(i!=null)a2.as=i
if(s==null&&C.b.B(a9,new A.c8C()))a2.z=null
if(p)a2.b=b1.b
o=!1
if(w)if(n)if(r==null)if(h.length===0){a1=B.c("^(?:and )?\\$?\\d+ for (?:my |the )?[a-z][^ ]*$",!0,!1,!1)
a3=C.c.Y(a8)
if(a1.b.test(a3)){o=B.c("\\d for ",!0,!1,!1)
a1=b1.r
o=o.b.test(a1)}}if(o)a2.b=b1.b
o=!1
if(w)if(n)if(j.length===0)if(r==null)if(!(b1.x!=null&&b1.w!=null))if(a7){a7=B.c("\\b(?:again|another)\\b",!0,!1,!1)
a7=a7.b.test(a6)}else a7=!0
else a7=o
else a7=o
else a7=o
else a7=o
else a7=o
if(a7){a2.b=b1.b
a2.c=b1.c}if(r!=null)a4.a_B(a2,r)
if(C.c.j(a6,"same_category")&&w){a2.b=b1.b
a2.y=b1.y
a2.as=null
if(h.length===0)a2.c=""}return a2},
Wr(d,e){var w
if(d!=null)w=d.e?d.c:this.d
else{w=this.d
w=e===0?w:B.al(B.M(w),B.V(w),B.ac(w)-e,12,0,0,0)}return w},
Wq(d){var w=B.B(d)
w=new B.eu(new B.o(d,new A.cau(),w.i("o<1>")),new A.cav(),w.i("eu<1,j>")).ad(0," ")
return B.C(w,"_"," ")},
a_B(d,e){var w,v
if(e.b.length===0){d.y=d.b=null
d.Q=!0
d.as=null
return}w=e.c
v=this.a.gjc().nH(w)
if(v!=null)d.fH(v.a)
else{d.b=null
d.y=A.d4O(e)
d.Q=!1
d.as=null}if(d.c.toLowerCase()===w.toLowerCase())d.c=""},
aT8(d,e){var w,v,u,t=$.e3u()
if(t.b.test(d))return!1
t=e==null
if(J.q(t?null:B.a4(e.e.a),"income")){t=B.c("\\bspent\\b",!0,!1,!1)
return!t.b.test(d)}w=B.c("\\b(?:fine|ticket|bill|charged)\\b",!0,!1,!1)
if(w.b.test(d)){w=B.c("\\b(?:refund|sold|back|reimburse)",!0,!1,!1)
w=!w.b.test(d)}else w=!1
if(w)return!1
w=$.e3r()
v=B.c("\\$?(\\d+)",!0,!1,!1)
v=B.C(d,v,"1")
if(w.b.test(v))return!0
w=B.c("\\b(?:found|made) \\$?\\d|\\b(?:get|getting|gets) \\$?\\d+ back\\b",!0,!1,!1)
if(w.b.test(d))return!0
w=B.c("\\bfrom (?:my |our |the )?(?:mom|mum|mommy|mummy|mother|dad|daddy|father|parents|grandma|grandpa|granny|gran|nan|nana|grandad|granddad|grandparents|aunt|auntie|uncle|brother|sister|sis|wife|husband|partner|boyfriend|girlfriend|friend|boss|roommate|flatmate|neighbor|neighbour|tenant|client|customer|work|son|daughter|cousin|in-laws|insurance|landlord|government|tax office|irs|hmrc)\\b",!0,!1,!1)
if(w.b.test(d)){w=B.c("\\b(?:bought|gift|present)\\b",!0,!1,!1)
w=!w.b.test(d)}else w=!1
if(w)return!0
u=B.c("\\b(?:got|get|had) (?:another )?\\$?\\d+ from ([a-z]+) for\\b",!0,!1,!1).q(d)
if(u!=null){w=u.b[1]
if(w!=="tim"){w=w
w.toString
w=A.MU(w)==null}else w=!0}else w=!1
if(w)return!0
if(t){t=B.c("\\b(?:got|get|had) (?:another )?\\$?\\d+ (?:from \\w+|for (?:my|our) birthday|for christmas)",!0,!1,!1)
t=t.b.test(d)}else t=!1
if(t)return!0
t=B.c("^(?:plus|\\+) \\$?\\d+",!0,!1,!1)
return t.b.test(d)&&J.dn(this.b)&&this.f.length===0},
aZU(d,e,f){var w=B.aF(new B.o(d,new A.c9H(),B.B(d).i("o<1>"))),v=w==null?null:w.z
if(v==null)return null
if(!v.d&&f!=null)return null
return v.a},
aLg(a4,a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="from|out of",a1="to|into|onto",a2={},a3=this.a
if(a3.b.length<2)return d
w=B.d([],x.O)
for(v=a4.length,u=0;u<a4.length;a4.length===v||(0,B.p)(a4),++u){t=a4[u].z
if(t!=null)w.push(t)}s=a3.ga3w().a
v=a3.gbcy()
r=v==null?d:v.a
v=new A.caI(a6,w,new A.caH(a6))
t=new A.caK(a6)
q=v.$1("from|out of|off|off of|leaving")
a2.a=v.$1("to|into|onto|towards|toward|over to")
p=v.$1("in")
if(p!=r)if(a2.a==null)a2.a=p
v=B.B(a4).i("o<1>")
v=B.x(new B.o(a4,new A.caw(),v),v.i("v.E"))
o=A.H5(A.dk(v),a4)
n=!1
if(o!=null)if(!D.eZf.j(0,B.a4(o.e.a))){v=B.c("^(?:security )?deposit$|^atm",!0,!1,!1)
m=o.c
if(!v.b.test(m)){v=B.c("(?:revolut|monzo|starling|venmo|cash app|cashapp|zelle|wise|chase|n26|barclays|hsbc|lloyds|natwest|santander|halifax|nationwide|citi|citibank|wells fargo|capital one|bank of america|bofa|chime|ally|marcus|paypal|pay pal|klarna|apple pay|apple cash|google pay|skrill|bunq|vivid|piggy bank|[a-z]+ (?:account|card|fund)|savings|savings account|checking|credit card|cash)",!0,!1,!1)
v=!v.b.test(m)}else v=n
n=v}v=$.dQn()
l=!0
if(!v.b.test(a6)){v=$.daK()
if(!v.b.test(a6)){v=$.daJ()
v=v.b.test(a6)
l=v}}v=q==null
m=!v
if(m){k=a2.a
k=k!=null&&q!==k}else k=!1
if(k)return new B.b(q,a2.a)
if(w.length>=2&&w[0].a!==w[1].a&&!n){if(m)return new B.b(q,C.b.iX(w,new A.cax(q)).a)
if(a2.a!=null)return new B.b(C.b.iX(w,new A.cay(a2)).a,a2.a)
return new B.b(w[0].a,w[1].a)}k=$.dQz()
if(k.b.test(a6)&&!n&&r!=null){a3=!1
if(m)if(q!==s){a3=B.c("atm|withdr|cash",!0,!1,!1)
a3=!a3.b.test(a6)}if(a3)return new B.b(q,s)
if(v){a3=B.a4(new B.o(w,new A.caz(r),x.p))
a3=a3==null?d:a3.a
j=a3}else j=q
if(j==null)j=s
return j===r?d:new B.b(j,r)}if(n)return d
k=$.daJ().b
if(k.test(a6)){i=a2.a
if(i==null){h=B.a4(new B.o(w,new A.caA(r),x.p))
i=h==null?d:h.a}if(r!=null)h=i==null||i===s
else h=!1
if(h)return new B.b(r,s)
if(i!=null)return new B.b(s,i)}h=$.daK()
if(h.b.test(a6)&&w.length!==0){i=C.b.gE(w).a
if(i===s)a3=d
else a3=new B.b(v?s:q,i)
return a3}if(a2.a!=null){g=t.$1(a0)
if(g!=null)return new B.b(g,a2.a)
a3=B.c("(?:^| )(?:to|into|onto|over to|towards) @",!0,!1,!1)
w=!0
if(!a3.b.test(a6)){if(l){a3=B.c("\\bin @",!0,!1,!1)
a3=!a3.b.test(a6)}else a3=!1
if(!a3)a3=l&&a2.a!==r
else a3=w}else a3=w
if(a3){a3=a2.a
if(a3===s){if(r!=null)a3=k.test(a6)
else a3=!1
a3=a3?r:""
a3=new B.b(a3,a2.a)}else a3=new B.b(s,a3)
return a3}return d}if(m){g=t.$1(a1)
if(g!=null)return new B.b(q,g)
if(C.b.gE(w).d)if(l){a3=B.c("\\b(?:move|transfer|took|take|pull)",!0,!1,!1)
a3=a3.b.test(a6)}else a3=!1
else a3=!0
if(a3)return q===s?d:new B.b(q,s)
return d}w=$.dQk()
if(w.b.test(a6)&&A.vh(a4).length<3){i=a3.gTK()
if(i!=null&&i.a!==s)return new B.b(s,i.a)}if(!l){a3=B.c("\\bfrom\\b.*\\bto\\b",!0,!1,!1)
a3=a3.b.test(a6)}else a3=!0
if(a3){f=t.$1(a0)
e=t.$1(a1)
if(f!=null&&e!=null)return new B.b(f,e)}return d}}
A.kM.prototype={}
A.zS.prototype={
gwc(){var w,v,u=this,t=u.f
if(t===$){w=J.bQ(u.b,new A.bI9())
v=B.x(w,w.$ti.i("v.E"))
u.f!==$&&B.aD()
u.f=v
t=v}return t},
t_(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=this.gwc()
if(e.length===0)return f
w=B.c("(?:^| )the (first|second|third|fourth|last|latest|middle|previous|other|cheapest|most expensive|biggest|smallest|one before(?: that)?)(?: (?:one|entry|expense|amount|thing|item|two|2|purchase))?(?= |$)|(?:^| )(first|second|third|last)(?: one)?(?= (?:was|is|should|\\$?\\d))",!0,!1,!1).q(d)
if(w!=null){v=w.b
u=v[1]
if(u==null){t=v[2]
t.toString
u=t}t=B.x(e,x.a)
C.b.cf(t,new A.bHx())
A:{if("first"===u){t=C.b.gE(e)
break A}if("second"===u){t=B.qD(e,1)
break A}if("third"===u){t=B.qD(e,2)
break A}if("fourth"===u){t=B.qD(e,3)
break A}if("middle"===u){t=e[e.length/2|0]
break A}if("previous"===u||"other"===u||"one before"===u||"one before that"===u){t=e.length
t=t<2?f:e[t-2]
break A}if("cheapest"===u||"smallest"===u){t=C.b.gE(t)
break A}if("most expensive"===u||"biggest"===u){t=C.b.gG(t)
break A}t=C.b.gG(e)
break A}if(t!=null){s=v[0]
r=s
r.toString
if(!C.c.bL(r," two")){s=s
s.toString
s=C.c.bL(s," 2")}else s=!0
if(!(s&&e.length>1))q=B.d([t],x.R)
else{t=B.B(e).c
q=u==="first"?B.bg(e,0,B.d0(2,"count",x.S),t).dK(0):B.bg(e,e.length-2,f,t).dK(0)}return new B.b(q,C.c.Y(C.c.di(d,v.index,w.gbp()," ref")))}}v=$.azq()
p=B.c(v.b.test(d)?"(?:^| )(?:the |that )?(\\$?)(\\d+)(?: (?:one|entry))?(?= |$)":"(?:^| )the (\\$?)(\\d+)(?: (?:one|entry))(?= |$)",!0,!1,!1).q(d)
if(p!=null){v=p.b
t=v[2]
t.toString
o=B.aF(new B.o(e,new A.bHy(B.as(t,f)),B.B(e).i("o<1>")))
if(o!=null)return new B.b(B.d([o],x.R),C.c.Y(C.c.di(d,v.index,p.gbp()," ref")))}v=B.c("(?:^| )the transfer(?= |$)",!0,!1,!1)
if(v.b.test(d)){o=B.aF(new B.o(e,new A.bHz(),B.B(e).i("o<1>")))
if(o!=null)return new B.b(B.d([o],x.R),C.c.F(d,"the transfer","ref"))}n=B.d([],x.A)
for(v=B.B(e).i("d9<1>"),e=new B.d9(e,v),e=new B.b8(e,e.gu(0),v.i("b8<aP.E>")),t=this.a.a.a,s=B.B(t).i("o<1>"),v=v.i("aP.E"),m=d;e.k();){r=e.d
if(r==null)r=v.a(r)
l=A.MC(r)
k=B.x(l,B.G(l).c)
C.b.cf(k,new A.bHA())
j=B.a4(new B.o(t,new A.bHB(r),s))
if(j!=null)k.push(j.b.toLowerCase())
for(l=k.length,i=0;i<k.length;k.length===l||(0,B.p)(k),++i){h=k[i]
w=B.c("(?<![^ ])(?:the |my |that |at |from )*"+B.fb(h)+"(?:s|'s)?(?: (?:one|entry|expense|thing))?(?![^ ])",!0,!1,!1).q(m)
if(w==null)continue
l=w.b
g=l[0]
g.toString
n.push(new B.az(C.c.br(d,g),h.length,r))
r=l.index
l=l[0].length
g=C.c.blI(" ref ",3)
o=B.fL(r,r+l,m.length,f,f)
m=m.substring(0,r)+g+m.substring(o)
break}}if(n.length===0)return f
C.b.cf(n,new A.bHC())
e=B.d([],x.R)
for(v=n.length,i=0;i<n.length;n.length===v||(0,B.p)(n),++i)e.push(n[i].c)
v=B.c("\\s+",!0,!1,!1)
return new B.b(e,C.c.Y(B.C(m,v," ")))},
pl(d){var w,v,u,t
for(w=J.b1(d),v=w.gH(d);v.k();){u=v.gv()
t=u.aY()
t.db=null
u.db=t}for(v=J.a_(this.b),u=this.c;v.k();){t=v.gv()
t.dx=w.j(d,t)?new A.qu(u).gc6():null}},
j1(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=this,b6=null,b7=" ",b8=b5.c
if(C.b.B(b8,new A.bHO()))return b6
w=new A.qu(b8).gc6()
v=B.c("(?<![^ ])[.,](?![^ ])",!0,!1,!1)
w=B.C(w,v,b7)
v=B.c("\\s+",!0,!1,!1)
u=C.c.F(C.c.F(C.c.Y(B.C(w,v,b7)),B.c("^(?:(?:and|but|so|then|also|um|uh|please|okay|ok|yeah|yes|can you|could you|ah) )+",!0,!1,!1),""),B.c("^(?:the )?(?:shop|store|place|amount|price|total|sum|date|day|category)(?: (?:was|is|should be|should have been)|(?= \\$?\\d))",!0,!1,!1),"it was")
if(u.length===0)return b6
w=b5.gwc()
v=B.B(w).i("o<1>")
t=B.aF(new B.o(w,new A.bHP(),v))
if(t==null)t=B.aF(w)
s=B.c("^(?:undo(?: (?:that|it|this))?|bring (?:it|that|them) back|(?:no )?don't|don't delete (?:it|that)|keep (?:it|that|them)|(?:put|add) (?:it|that) back(?: in)?|as (?:it was )?before|leave it(?: as it was)?|the way it was|go back|(?:it|that) (?:wasn't|isn't|was not|is not)|(?:i )?changed my mind)$",!0,!1,!1)
if(s.b.test(u)){b8=J.bQ(b5.b,new A.bHQ())
r=B.x(b8,b8.$ti.i("v.E"))
b8=r.length
if(b8===0)return C.c.ae(u,"undo")&&t!=null?b5.uN(B.d([t],x.R)):b6
for(q=0;q<r.length;r.length===b8||(0,B.p)(r),++q){p=r[q]
w=p.db
w.toString
b5.ac6(p,w)}return new A.kM(B.el(r,B.B(r).c),C.j)}if(t==null)return b6
if(t.Q||t.y!=null){o=B.c("^(?:(?:call|name) (?:it|that) |(?:it's|it is|that's) (?:called )?|(?:called|named) |it should be (?:called )?|rename (?:it|that) (?:to )?|let's (?:say|call it) |maybe )?((?:[a-z][^ ]+)(?: (?:and |& )?[a-z][^ ]+)?)$",!0,!1,!1).q(u)
n=o==null?b6:o.b[1]
if(n==null)n=""
s=n.length
m=!1
if(s!==0)if(t.Q||b5.d==="!!"||o.b[0].length>s)if(!$.jh().j(0,n)){s=$.azq()
s=!s.b.test(u)&&b5.Ey(n).length!==0}else s=m
else s=m
else s=m
if(s){l=n.split(b7).length
b5.pl(B.d([t],x.R))
w=B.B(b8).i("o<1>")
k=B.x(new B.o(b8,new A.bI0(),w),w.i("v.E"))
b8=B.bg(k,k.length-l,b6,B.B(k).c)
j=new A.bD(D.e1,new B.ar(b8,new A.bI1(),b8.$ti.i("ar<aP.E,j>")).ad(0,b7),n,0,b6,!1,!1,0,b6,!1,b6,!1)
if(t.at){t.y=A.d4O(j)
t.Q=!1}else b5.a.a_B(t,j)
return new A.kM(B.aO([t],x.a),C.j)}}i=b5.a_g(u,t)
if(i!=null)return i
if(t.x!=null&&t.w!=null){s=B.c("^(?:it was |that was )?(?:the )?(?:other way (?:a)?round|reverse(?:d)?|opposite|backwards|vice versa|swapped)$",!0,!1,!1)
s=s.b.test(u)}else s=!1
if(s){b5.pl(B.d([t],x.R))
h=t.w
t.w=t.x
t.x=h
return new A.kM(B.aO([t],x.a),C.j)}s=$.dK0()
g=s.q(u)
f=b5.t_(u)
e=B.aF(new B.o(w,new A.bI2(),v))
m=!1
if(e!=null){d=f==null
if(!d||g!=null)if(!C.b.B(b8,new A.bI3())){m=B.c("^(?:ref ?)+(?:was |were )?(?:too|also|as well|the same)$",!0,!1,!1)
d=d?b6:f.b
if(d==null)d=C.c.F(u,s,"ref")
m=m.b.test(d)}}if(m){m=f==null?b6:f.a
if(m==null)m=w
d=B.B(m).i("o<1>")
a0=B.x(new B.o(m,new A.bI4(e),d),d.i("v.E"))
m=e.db
m.toString
if(a0.length===0)return b6
d=e.d.l(0,m.d)
a1=!d
a2=e.ax==m.ax
a3=!a2
j=e.b!=m.b||e.y!=m.y
a4=e.e!==m.e
if(!d||!a2||j||a4){b5.pl(a0)
for(b8=a0.length,q=0;q<b8;++q){p=a0[q]
if(a1)p.d=e.d
if(a3)p.ax=e.ax
if(j){p.b=e.b
p.y=e.y}if(a4)p.e=e.e}return new A.kM(B.el(a0,B.B(a0).c),C.j)}}a5=B.c("(?: |^)(?:except|but|apart from|besides|other than)(?: for)? (.+)$",!0,!1,!1).q(u)
a6=B.c("^(?:only|just) (?:keep |book |the |save )|^keep only |^keep (?!it)",!0,!1,!1).q(u)
m=f==null
d=!m
if(d&&a5!=null&&g!=null){b8=a5.b
m=b8[1]
m.toString
m=b5.t_(m)
a7=m==null?b6:m.a
if(a7==null)a7=C.j
if(a7.length===0)return b6
a0=B.x(new B.o(w,new A.bI5(a7),v),v.i("v.E"))
w=$.azq()
if(w.b.test(u))return b5.uN(a0)
return b5.a9E(a0,C.c.Y(C.c.F(C.c.S(u,0,b8.index),s,b7)),!0,!0)}a2=!1
if(d)if(a6!=null){a2=B.c("\\d",!0,!1,!1)
a2=!a2.b.test(u)}if(a2){b8=B.x(new B.o(w,new A.bI6(f),v),v.i("v.E"))
return b5.uN(b8)}v=$.azq()
if(v.b.test(u)){a2=B.c("\\d",!0,!1,!1)
a8=m?b6:f.b
if(a8==null)a8=u
a2=!a2.b.test(a8)}else a2=!1
if(a2){if(g==null){b8=B.c("\\bstart over\\b",!0,!1,!1)
b8=b8.b.test(u)}else b8=!0
if(b8)return b5.uN(w)
if(d)return b5.uN(f.a)
return b5.Ey(C.c.F(u,v,b7)).length===0?b5.uN(B.d([t],x.R)):b6}v=B.c("^(?:start (?:over|again|from scratch)|delete everything|clear (?:it|all|everything))$",!0,!1,!1)
if(v.b.test(u))return b5.uN(w)
if(g!=null&&m)return b5.a9E(w,C.c.Y(C.c.F(u,s,b7)),!0,!0)
if(d){a0=f.a
a9=f.b
w=b5.b
v=J.b1(w)
b0=B.aF(v.b4(w,new A.bI7()))
s=b5.d
if(s==="!!"&&a9==="ref"&&b0!=null){b8=b0.db
b8.toString
b5.ac6(b0,b8)
b8=B.aO([b0],x.a)
b8.C(0,b5.uN(a0).a)
return new A.kM(b8,C.j)}b1=C.c.ae(a9,"ref")||C.c.j(a9," ref")
m=B.c("\\bref (?:(?:actually|really|also|only|should|too) )*(?:was|were|is|are|be|came|cost|costs|goes|belongs|wasn't|isn't|has|had|needs)\\b|^(?:change|make|move|put|set|update|switch|correct|edit|mark) ",!0,!1,!1)
m=!m.b.test(a9)
b2=!0
if(m)if(s.length===0){if(!b5.e){s=B.c("^(?:the |)(?:first|second|third|last)",!0,!1,!1)
s=s.b.test(u)}else s=b2
b2=s}b3=new B.o(b8,new A.bHR(),B.B(b8).i("o<1>")).gu(0)
if(b1)b8=b3>0&&!b2
else b8=!0
if(b8)return b6
b8=B.c("\\b(?:another|again|also got)\\b",!0,!1,!1)
if(b8.b.test(u)&&b3>0)return b6
b8=B.c("\\bref\\b",!0,!1,!1)
b8=B.C(a9,b8,b7)
s=B.c("\\s+",!0,!1,!1)
b8=C.c.Y(B.C(b8,s,b7))
b4=b5.aH5(a0,b8,!m||b2,!0)
if(b4!=null)return b4
if(b3===0)b8=b5.Ey(B.C(a9,"ref",b7)).length===0&&v.gu(w)>1
else b8=!1
if(b8){for(b8=v.gH(w);b8.k();)b8.gv().dy=!1
C.b.gG(a0).dy=!0
return new A.kM(B.I(x.a),C.j)}return b6}return b5.aH4(B.d([t],x.R),u,!1)},
ac6(d,e){d.a=e.a
d.b=e.b
d.c=e.c
d.d=e.d
d.e=e.e
d.f=e.f
d.w=e.w
d.x=e.x
d.ax=e.ax
d.y=e.y
d.Q=e.Q
d.as=e.as
d.z=e.z
d.go=e.go
d.db=null},
uN(d){var w,v,u
this.pl(d)
for(w=d.length,v=0;v<w;++v){u=d[v]
u.dy=u.e=!1}return new A.kM(B.el(d,B.B(d).c),C.j)},
Ey(d){var w,v,u,t,s,r=B.d([],x.U)
for(w=d.split(" "),v=w.length,u=0;u<v;++u){t=w[u]
s=B.c("^[a-z\xe0-\xff]",!0,!1,!1)
if(s.b.test(t))r.push(A.p7(t,t))}r=A.vh(r)
w=B.B(r).i("o<1>")
r=B.x(new B.o(r,new A.bHw(),w),w.i("v.E"))
return r},
Vu(e3,e4,e5,e6,e7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0=this,e1=null,e2=" "
if(e3.length===0)return e1
w=B.c("(?<![^ ])(?:that|it|this|they|those|these|them)(?:'s|'re)?(?![^ ])",!0,!1,!1)
v=!e7
u=!0
if(v)if(!e6){t=B.c("^(?:(?:that|it|this|they|those|these)(?:'s|'re| was| is| were| are| should| came| cost| actually| only| goes| belongs| counts| wasn't| isn't| has| had| did)|(?:change|correct|make|put|move|set|mark|update|switch|book|log|pay) (?:that|it|this|them|those)|should be|was|were|is)(?= |$)",!0,!1,!1)
t=t.b.test(e4)
u=t}t=e0.c
s=B.B(t).i("o<1>")
r=s.i("v.E")
q=B.x(new B.o(t,new A.bHa(),s),r)
p=B.aF(new B.o(t,new A.bHb(),s))
o=B.x(new B.o(t,new A.bHc(),s),r)
if(o.length>1){r=B.c("\\bnot (?:\\w+ )?@.*@",!0,!1,!1)
r=r.b.test(e4)}else r=!1
if(r)n=o[1].z
else{r=B.a4(o)
n=r==null?e1:r.z}m=C.b.gG(e3).z!=null&&!C.b.B(t,new A.bHm())?A.epl(e4,e0.a.grk()):e1
l=B.aF(new B.o(t,new A.bHn(),s))
k=B.a4(new B.o(t,new A.bHo(),s))
s=m==null
r=s?e4:C.c.F(e4,B.c("\\b(?:until|till|til|through|ends?|ending|stops|expires|runs out) .*",!0,!1,!1),e2)
r=B.C(r,w,e2)
j=B.c("[\\^@%*]|\\$?\\d+(?![a-z\\d])",!0,!1,!1)
i=B.C(r,j,e2)
h=C.b.gG(e3)
g=B.c("\\b(?:split|shared?|divid(?:e|ed))\\b(?:.* (?:by|in|into|between|among) (two|three|four|\\d+)| (\\d+|two|three|four) ways)?|\\bhalf\\b",!0,!1,!1).q(e4)
if(g!=null){r=q.length
if(r!==0)if(r===1){r=B.c("\\b(?:by|in|into|between|among)\\b\\D{0,3}\\d|\\bways\\b",!0,!1,!1)
r=r.b.test(e4)}else r=!1
else r=!0
r=r&&!C.b.B(e3,new A.bHp())}else r=!1
if(r){r=g.b
f=r[1]
if(f==null)f=r[2]
r=D.dRC.h(0,f)
if(r==null)r=B.b4(f==null?"":f,e1)
if(r==null){r=B.a4(q)
r=r==null?e1:r.e
e=r}else e=r
if(e==null)e=2
if(e>=2&&e<30){e0.pl(e3)
for(v=e3.length,d=0;d<v;++d){a0=e3[d]
t=a0.a
s=Math.abs(C.h.a6(Math.abs(t)/e))
a0.a=t<0?-s:s}return new A.kM(B.el(e3,B.B(e3).c),C.j)}}r=B.c("^(?:(?:and|the|it was|that was|make it|make that|add) )*(?:twice|two of (?:those|them)|same (?:thing )?again|(?:it |that |this )?again|once more|another one|one more)$",!0,!1,!1)
if(r.b.test(e4)&&q.length===0&&e4.split(e2).length<6&&e0.Ey(i).length===0){a1=C.b.gG(e3).aY()
a1.db=null
if(p!=null)a1.p8(p.w,e0.a.d)
return new A.kM(B.I(x.a),B.d([a1],x.R))}a2=e0.Ey(i)
r=q.length===0
a3=!r
a4=0
a5=0
if(a3){e=C.b.gG(q)
j=q.length
if(j===2){j=B.c("^[^\\d$]*\\$?\\d+ (?:and )?(?:not|instead of) ",!0,!1,!1)
if(j.b.test(e4))e=C.b.gE(q)
else{j=B.c("\\bnot (?:for )?\\$?\\d+|from \\$?\\d+ to|\\d+ to \\$?\\d+",!0,!1,!1)
if(!j.b.test(e4)){if(e6&&e3.length===2&&a2.length===0){e0.pl(e3)
for(v=e0.a,a6=0;a6<2;++a6){t=e3[a6]
s=Math.abs(v.fo(q[a6],e0.mw(t)))
t.a=t.a<0?-s:s}return new A.kM(B.el(e3,B.B(e3).c),C.j)}return e1}}}else if(j>2)return e1
a7=e0.a.fo(e,e0.mw(h))
j=!1
if(q.length===1)if(a2.length===0)if(a7===Math.abs(h.a)){j=B.c("\\b(?:said|not|wrote|have|isn't|wasn't)\\b",!0,!1,!1)
j=j.b.test(e4)}if(j)return new A.kM(B.I(x.a),C.j)
j=B.c("\\d (?:more|extra|on top|higher)\\b|\\b(?:plus|add) (?:another |an extra )?\\$?\\d+|\\d tip\\b|tip (?:of|was) ",!0,!1,!1)
if(j.b.test(e4)){j=B.c("\\b(?:including|included|with) ",!0,!1,!1)
j=!j.b.test(e4)}else j=!1
if(j)a5=a7
else{j=B.c("\\d (?:less|lower|cheaper|off|discount|dollar coupon|(?:pound |euro )?(?:coupon|voucher|discount))\\b|\\b(?:minus|less|take off|knock off) \\$?\\d+",!0,!1,!1)
if(j.b.test(e4))a5=-a7
else a4=a7}if(e6&&a5===0)return e1
a8=!0
if(e0.d.length===0)if(!e0.e){if(!u)if(!e5)if(q.length!==2){j=!1
if(a5!==0)if(a2.length===0){j=B.c("more|tip|less|extra|off|top|minus|add|coupon|voucher|discount",!0,!1,!1)
j=j.b.test(e4)}if(!j){j=B.c("\\b(?:flat|even|make|exactly|should be)\\b",!0,!1,!1)
j=j.b.test(e4)}else j=a8}else j=a8
else j=a8
else j=a8
a8=j}if(!a8)return e1}j=e0.d
a9=j==="!!"
b0=!1
if(a9)if(a2.length===1)if(C.b.gZ(a2).c.length>3)if(e4===C.b.gZ(a2).c)if(q.length===0)if(A.dk(a2).length===0)if(e0.a.a.gjc().nH(e4)==null){b1=B.c("^(?:perfect|cool|fine|okay|stop|done|exactly|really|never|please|thanks|cancel|leave|listen|enough|finished|everything|nothing|great|good|sure|later|continue|help|hello|honey)$",!0,!1,!1)
if(!b1.b.test(e4))b0=!(h.x!=null&&h.w!=null)&&!h.at}if(b0){e0.pl(B.d([h],x.R))
h.c=A.lC(C.b.gZ(a2).b)
h.as=h.y=h.b=null
return new A.kM(B.aO([h],x.a),C.j)}b2=e1
b3=e1
if(a2.length!==0){b0=x.U
b1=B.d([],b0)
for(b4=t.length,d=0;d<t.length;t.length===b4||(0,B.p)(t),++d){b5=t[d]
if(b5.a===D.an)b1.push(b5)}b6=A.dk(b1)
b1=e0.a.a
b4=b1.gjc()
b7=B.B(a2).i("ar<1,j>")
b8=b4.nH(new B.ar(a2,new A.bHq(),b7).ad(0,e2))
b9=B.c("^ *(?:(?:put|move|file|log|book|goes|belongs|belong|count|should|be|go|change|set|is|was|are|were) +)*(?:in|into|under|to|as)\\b",!0,!1,!1)
c0=b9.b.test(i)
b9=B.c("^in .*\\b(?:we|i)\\b",!0,!1,!1)
if(b9.b.test(e4)&&!u)return e1
b9=!u
c1=!0
if(b9)if(!e5){if(!a9)c2=c0&&q.length===0
else c2=c1
c1=c2}if(!c1)return e1
if(a3&&b9&&!a9&&!e5)return e1
a9=!1
if(a3)if(j==="!")if(v){v=B.c("^(?:that|it)",!0,!1,!1)
v=!v.b.test(e4)}else v=a9
else v=a9
else v=a9
if(v)return e1
v=B.d([],b0)
for(a9=t.length,d=0;d<t.length;t.length===a9||(0,B.p)(t),++d){b5=t[d]
if(b5.a===D.an){b0=$.d_P()
b0=!b0.b.test(b5.c)}else b0=!1
if(b0)v.push(b5)}c3=b1.pw(v)
c4=c3.a
c5=c3.b
c6=c3.c
if(b8!=null&&!C.b.B(b6,new A.bHr()))b2=b8
else if(b6.length!==0||b4.HX(i)!=null){if(c6!=null)h.as=c6
b3=c5
b2=c4}else if(c0&&q.length===0&&u&&a2.length<4){e0.pl(e3)
for(v=e3.length,d=0;d<e3.length;e3.length===v||(0,B.p)(e3),++d)e3[d].as=new B.ar(a2,new A.bHs(),b7).ad(0,e2)
return new A.kM(B.el(e3,B.B(e3).c),C.j)}else{v=B.c("\\b(?:for|at|from|with) [a-z]",!0,!1,!1)
if(v.b.test(i)&&u&&r)if(h.c.length!==0){if(p==null&&n==null&&l==null)return e1}else b3=c5
else if(p==null&&n==null&&l==null&&r&&k==null)return e1}}c7=e1
if(h.z!=null&&l==null&&r){c8=B.c("(?<![^ ])(?:(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)))(?![^ ])",!0,!1,!1).q(e4)
if(!(c8==null)){v=c8.b[1]
v.toString
v=A.Ap(v)
c7=v}}v=B.c("\\b(?:income|money in|i got that|i received that|a refund|refunded)\\b",!0,!1,!1)
c9=v.b.test(e4)&&u
v=B.c("\\b(?:an? expense|money out|i spent that)\\b",!0,!1,!1)
d0=v.b.test(e4)&&u
v=B.c("\\bround(?:ed)?(?: (?:it|that))?(?: up)?$",!0,!1,!1)
d1=v.b.test(e4)
if(!(!r||p!=null||n!=null||l!=null||k!=null||b2!=null||b3!=null||c9||d0||d1||c7!=null||!s))return e1
if(a2.length!==0&&b2==null&&b3==null&&!u&&j.length===0&&k==null)return e1
e0.pl(e3)
for(v=e3.length,t=k==null,j=!t,a9=n!=null,b0=l!=null,b1=p!=null,b4=c7!=null,s=!s,b7=Math.abs(a4),b9=a5!==0,c2=-b7,d2=e0.a,d3=d2.d,d4=b3!=null,d5=b2==null,d6=!d5,d=0;d<e3.length;e3.length===v||(0,B.p)(e3),++d){a0=e3[d]
if(a3)if(b9){d7=a0.a
a7=Math.abs(d7)+a5
if(a7<=0)a0.e=!1
else{d8=Math.abs(a7)
a0.a=d7<0?-d8:d8}d7=B.c("\\btip\\b",!0,!1,!1)
if(d7.b.test(e4))a0.go=a5}else a0.a=a0.a<0?c2:b7
if(s&&a0.z!=null){d9=a0.z
a0.z=new B.fh(d9.a,d9.b,d9.c,m,d9.e)}if(b4&&a0.z!=null){d7=a0.z
d7.toString
d7=d7.RF(B.al(2024,1,c7,0,0,0,0),d2.grk())
a0.z=d7
a0.d=d7.c}if(d1&&r){d7=Math.abs(C.h.eC(Math.abs(a0.a)/100)*100)
a0.a=a0.a<0?-d7:d7}if(a0.at)continue
if(b1){d7=p.w
d7=d7===0?d3:B.al(B.M(d3),B.V(d3),B.ac(d3)-d7,12,0,0,0)
a0.d=d7
d8=a0.z
if(d8!=null)a0.z=d8.RF(d7,d2.grk())}if(b0)if(l.y){a0.z=null
a0.d=d3}else{d7=l.x
a0.z=d7
a0.d=d2.Wr(d7,0)}if(a9)if(a0.x!=null&&a0.w!=null){d7=B.c("\\b(?:from|out of) @",!0,!1,!1)
if(d7.b.test(e4)||n.a===a0.x){d7=n.a
if(d7===a0.x)a0.x=a0.w
a0.w=d7}else{d7=n.a
if(d7===a0.w)a0.w=a0.x
a0.x=d7}}else a0.ax=n.a
if(j)d2.a_B(a0,k)
if(!(a0.x!=null&&a0.w!=null)){if(d6){a0.b=b2.a
a0.y=null
a0.f=a0.Q=!1
a0.as=null}if(d4&&b3.length!==0)a0.c=b3
if(d4&&d5&&a0.y==null&&t&&A.dk(a2).length!==0)a0.b=null}if(c9)a0.a=Math.abs(a0.a)
if(d0)a0.a=-Math.abs(a0.a)}return new A.kM(B.el(e3,B.B(e3).c),C.j)},
a9E(d,e,f,g){return this.Vu(d,e,f,g,!1)},
aH5(d,e,f,g){return this.Vu(d,e,f,!1,g)},
aH4(d,e,f){return this.Vu(d,e,f,!1,!1)},
mw(d){var w,v,u,t=B.d([],x.U),s=d.z
if((s==null?null:s.a)!==C.bv)for(s=d.c.toLowerCase().split(" "),w=s.length,v=0;v<w;++v){u=s[v]
if(u.length!==0)t.push(A.p7(u,u))}return t},
a_g(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null
if(B.c("^(?:(?:of (?:that|which|it)|including|that includes|which includes|it included|from that) (?:about )?\\$?\\d+|\\$?\\d+ (?:of (?:that|which|it|those)|from that)) ?(?:(?:was|were|is|went|goes|for|on|to|a|the) )*(.+)$",!0,!1,!1).q(d)==null){w=B.c("^of (?:that|which|it) (?:[a-z][^ ]* ){1,3}\\$?\\d+$",!0,!1,!1)
w=!w.b.test(d)}else w=!1
if(!w)w=e.x!=null&&e.w!=null
else w=!0
if(w)return j
w=this.c
v=B.B(w).i("o<1>")
u=B.a4(new B.o(w,new A.bHK(),v))
if(u==null||new B.o(w,new A.bHL(),v).gu(0)>1)return j
v=B.d([],x.U)
for(t=w.length,s=0;s<w.length;w.length===t||(0,B.p)(w),++s){r=w[s]
if(r.a===D.an)v.push(r)}w=this.a
q=w.fo(u,v)
if(q<=0||q>=Math.abs(e.a))return j
t=B.c("\\btips?\\b",!0,!1,!1)
if(t.b.test(d)){e.go=q
return new A.kM(B.aO([e],x.a),C.j)}p=w.a.pw(v)
o=p.a
n=p.b
t=o==null
if(t&&n.length===0)return j
m=x.R
this.pl(B.d([e],m))
e.bw(Math.abs(e.a)-q)
l=e.a<0?-q:q
t=t?j:o.a
k=new E.aR(l,t,n,e.d,w.Wq(v),j,j,j,!1,!1,e.ax)
k.as=p.c
return new A.kM(B.aO([e],x.a),B.d([k],m))}}
A.Hb.prototype={
gjc(){var w=this.ch
return w===$?this.ch=new A.aIJ(this.a):w},
b1(d,e,f){return A.Ab(this,d,e,f==null?new B.Z(Date.now(),0,!1):f).j1()},
Gs(d,e){return this.b1(d,e,null)},
CB(d,e){var w,v,u
if(d.length===0)return!1
w=B.d([],x.R)
for(v=d.length,u=0;u<d.length;d.length===v||(0,B.p)(d),++u)w.push(d[u].aY())
w=this.Gs(w,e).c
return w.gaJ(w)},
f3(d){var w=A.d2(d).a
if(C.b.B(w,new A.aJY())||new B.o(w,new A.aJZ(),B.B(w).i("o<1>")).gu(0)>=9)return!1
return A.dk(w).length!==0||this.k7(d).a!=null},
d0(d){return this.k7(d).a},
k7(d){var w=this.pw(A.d2(d).a),v=w.a,u=w.b,t=v==null?null:v.a
return new B.b(t,u.length===0?null:u.toLowerCase())},
vC(d,e){var w=this.gjc().nH(d)
w=w==null?null:w.a
return w==null?this.k7(d+" "+e).a:w},
ra(d){var w,v=A.d2(d)
this.I7(v)
w=v.a
w=B.a4(new B.o(w,new A.aK4(),B.B(w).i("o<1>")))
return w==null?null:w.z.a},
gZa(){var w,v=this,u=v.CW
if(u===$){w=new A.aJS(v).$0()
v.CW!==$&&B.aD()
v.CW=w
u=w}return u},
ga3w(){var w,v,u=this.b
if(u.length===0)u=null
else{w=B.B(u).i("o<1>")
v=B.a4(new B.o(u,new A.aK_(),w))
w=v==null?B.a4(new B.o(u,new A.aK0(),w)):v
u=w==null?C.b.gE(u):w}return u},
gbcy(){var w=B.a4(J.bQ(this.gZa(),new A.aJU()))
return w==null?null:w.b},
gTK(){var w=B.a4(J.bQ(this.gZa(),new A.aK5()))
w=w==null?null:w.b
if(w==null){w=this.b
w=B.a4(new B.o(w,new A.aK6(),B.B(w).i("o<1>")))}return w},
I7(d){var w,v,u,t,s,r,q=this.b
if(q.length===0)return
for(w=J.a_(this.gZa());w.k();){v={}
u=w.gv()
v.a=v.b=null
t=v.b=u.a
v.a=u.b
s=B.fb(t)
u=B.c("^(?:cash|paypal|pay pal|savings account|checking|checking account|current account|credit card)$",!0,!1,!1)
r=u.b.test(t)||C.b.B(q,new A.aK2(v))?B.c("(?<![^ ])(?:"+("(?:my |the |our |a )?"+s)+")(?![^ ])",!0,!1,!1):B.c("(?<=(?:^| )(?:with|by|in|from|to|into|onto|on|via|using|through|out of|off|of|and|between|paid|was|is|it|not|both|all|them|actually|rather|then|,|\\.|!|@|^) (?:my |the |our |a )?)"+s+"(?= |$)",!0,!1,!1)
d.bZ(r,new A.aK3(v,d))}},
pw(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=B.B(d),h=new B.eu(new B.o(d,new A.aJV(),i.i("o<1>")),new A.aJW(),i.i("eu<1,j>")).ad(0," "),g=A.H5(A.dk(d),d),f=A.vh(d),e=A.e7H(f)
i=this.gjc()
w=i.HX(h)
if(w!=null)return new B.az(w,g==null?e:A.d1y(g,w),j)
for(v=f.length,u=this.a,t=B.B(u).i("o<1>"),s=g==null,r=!s,q=0;q<f.length;f.length===v||(0,B.p)(f),++q){p=f[q]
o=B.a4(new B.o(u,new A.aJX(p),t))
if(o!=null)n=!r||g.c===p.c
else n=!1
if(n)return new B.az(o,!r||f.length===1?"":A.d1y(g,o),j)}for(v=u.length,t=" "+h+" ",q=0;q<u.length;u.length===v||(0,B.p)(u),++q){o=u[q]
m=o.b.toLowerCase()
n=!1
if(!o.r)if(B.ez(m," ",0))n=B.ez(t," "+m+" ",0)
if(n){if(r){i=g.c
i=B.ez(m,i,0)}else i=!0
l=i?"":g.d
i=B.C(l,"_"," ")
return new B.az(o,i.length===0?i:i[0].toUpperCase()+C.c.aa(i,1),j)}}if(s)return new B.az(j,e,j)
k=i.a2q(g)
o=k.a
return new B.az(o,A.d1y(g,o),k.b)}}
A.cc_.prototype={
dC(d,e){var w,v,u=this,t=$.dkd.h(0,d)
if(t==null){t=B.c(d,!1,!1,!1)
$.dkd.m(0,d,t)}w=t.q(u.b)
if(w==null)return!1
e.$1(w)
t=C.c.di(u.b,w.b.index,w.gbp()," , ")
v=B.c("\\s+",!1,!1,!1)
u.b=B.C(t,v," ");++u.ch
return!0},
aLh(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0="^\\W*(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) paid (?:for )?(?:the |a )?",a1="\\b(?:my |the )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) (?:other )?(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them)) and (?:i|me)\\b",a2=y.c,a3="[.,]+$"
e.dC("\\b(?:(?:which |it )?(?:was |were |is |are )?(?:normally|originally|usually|regularly)(?: (?:costs?|was|were|priced at))?|reduced from|marked down from|down from|instead of|list price|full price)(?: (?:the )?(?:normal|usual|original|regular))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.cc1(e))
if(e.c==null)e.dC("([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:normally|originally|usually|full price|before)\\b",new A.cc2(e))
e.dC("\\b(?:it was )?buy (?:one|two|three|\\d) get (?:one|two|\\d) free(?: on)?",new A.cc3(e))
w=B.c("^[^\\d]*\\d.*(?:sale|make it|(?:got|bought) (?:it|them) for)",!1,!1,!1)
v=e.b
if(w.b.test(v))e.dC("\\b(?:(?:it|is|was|but|now|and|got|i) )*(?:on sale (?:for|at)|(?:told|asked) (?:him|her|them) to make it|(?:got|bought) (?:it|them) for) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.cce(e))
e.dC("\\b(?:(?:with|got|get|at|and|for|on|had|minus|less|a|an|the|i|another|extra) )*(\\d{1,2}) ?(?:percent|%) (?:(?!(?:tip|tax|each|of)\\b)[a-z]+ ){0,2}?(?:off|discount|code|card|coupon|voucher|reduction|cheaper|less|reduced)(?: (?:with|for|on|of|from)(?: (?:it|that|the code|the app|the sale))?)?",new A.ccp(e))
e.dC("\\b(?:(?:with|got|and|at|a|it was|was) )*(?:minus|less|discounted|reduced|discount(?: of)?|cut|knocked down)(?: by)? (\\d{1,2}) ?(?:percent|%)",new A.ccA(e))
e.dC("\\b(?:(?:for|at|was|were|got|it) )*half (?:price|off)(?: (?:on|for))?",new A.ccL(e))
e.dC("\\b(?:(?:plus|with|and|a|gave|added|left|i) )*(\\d{1,2}) ?(?:percent|%) tip",new A.ccU(e))
e.dC("\\b(?:(?:with|at|for|got|and|a|one) )*((?:half|third|quarter|fifth)) off(?: (?:on|of))?",new A.ccV(e))
e.dC("\\b(?:i )?(?:paid )?two thirds(?: of(?: (?:it|that))?)?",new A.ccW(e))
w=B.c("\\d.*\\d",!1,!1,!1)
v=e.b
if(w.b.test(v))e.dC("\\b(?:(?:and|plus|with|then|i|another|extra|a|added|gave|left|paid) )*(?:tipped(?: (?:him|her|them))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))|([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:for |of |in )?(?:the )?(?:tip|delivery(?: fee)?|shipping|postage|service(?: (?:charge|fee))?|booking fee|fees))",new A.ccX(e))
e.dC("\\b(?:and |but |so )?i only had (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: so)?",new A.cc4())
if(!e.dC("\\b(?:(?:with|used|using|had|have|got|and|minus|less|a|an|my|the|i|we|there was) )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:in |of |worth of |(?:student|member|staff|family|loyalty) )?(?:gift card|voucher|coupon|discount|rebate|(?:store )?credit|promo code|credit note)(?!(?: (?:for|of|worth|saved me|took off|took|covered|paid|was))+ \\D?\\d)(?: (?:on|for|off|from|at)(?= ))?",new A.cc5(e)))if(!e.dC("\\b(?:(?:with|used|using|had|have|got|and|minus|less|a|an|my|the|i|we|there was) )*(?:gift card|voucher|coupon|discount|rebate|(?:store )?credit|promo code|credit note)(?: (?:for|of|over|worth|saved me|took off|took|covered|paid|was))* ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: off)?(?: (?:on|for|off|from)(?= ))?",new A.cc6(e)))e.dC("\\b(?:(?:with|got|and|minus|less|a|i|we|they|knocked|took) )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:off|cheaper|knocked off|taken off|cash ?back)(?: (?:it|that|the price|with [a-z ]+))?",new A.cc7(e))
e.dC("\\b(?:and |my |the )*change from (?:a |the )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) was ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.cc8(e))
e.dC("\\b(?:(?:and|i|got|with|had|received|they|gave|me|the|was) )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:back|change|in change|as change)(?: from (?:them|the cashier))?(?= |,)",new A.cc9(e))
if(e.f==null)e.dC("\\b(?:(?:and|i|with|the|my) )*(?:got back|change(?: was| of)?) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.cca(e))
if(e.f!=null)if(!(e.dC("\\bfrom (?:the |a |my )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:note|bill))?(?: (?:that )?i gave(?: them)?)?(?: (?:at|for|in))?",new A.ccb(e))||e.dC("\\b(?:(?:and|i|we) )*(?:gave|paid with|handed(?: over)?|paid|put down)(?: (?:them|him|her|the cashier|the driver))?(?: with)?(?: a)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:note|bill))?(?: (?:for|at|on))?",new A.ccc(e))))return d
w=B.c("^[^\\d]*\\d.*(?:returned|(?:sent|brought|took) back)",!1,!1,!1)
v=e.b
if(w.b.test(v))e.dC("\\b(?:(?:and|but|then|i|we) )*(?:returned|(?:sent|brought|took) back) (?:the |a |an |one |my |some )*[a-z]+(?: [a-z]+)? (?:for|worth|at) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.ccd(e))
w=B.c("^[^\\d]*\\d",!1,!1,!1)
v=e.b
if(w.b.test(v))e.dC("\\b(?:(?:and|but|then|i|we) )*(?:returned|sent|brought|took|gave) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: worth)? of (?:it|that)(?: back)?",new A.ccf(e))
e.dC("\\b(?:and |but )?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:pa(?:id|ys?|ying)|is paying|cover(?:ed|s)|chipped in|takes|took|reimburse[sd]|gave|gives?|(?:is |are )?giving)(?: me)?(?: back)? (?:a |one )?((?:half|third|quarter|fifth))(?: (?:of (?:it|that)|back))*(?= |,)",new A.ccg(e))
e.dC("\\b(?:and |but )?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:pa(?:id|ys?|ying)|cover(?:ed|s)?|reimburses?|reimbursed) (\\d{1,2}) ?(?:percent|%)(?: of (?:it|that))?",new A.cch(e))
e.dC("\\b(?:and |but )?i(?: only)? (?:paid|pay|cover|covered) (\\d{1,2}) ?(?:percent|%)(?: of (?:it|that))?",new A.cci(e))
e.dC("\\b(?:and |but )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: of (?:it|that))? (?:was|is|were|are) for (?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?)[ ,]+(?:(?:and|but|who) )?(?:she |he |they )?(?:will )?(?:pa(?:id|ys?)|gave|gives?|owes?)(?: (?:me|it|that))*(?: back)?",new A.ccj(e))
u=B.c("\\b(?:there were )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) of them\\b",!1,!1,!1).q(e.b)
if(u!=null){e.dC("\\b(?:and |but )?(?:they )?each(?: of them)? (?:gave|paid|sent|gives|pays|owes?|owe) me (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: back)?",new A.cck(e,u))
if(e.ax)e.dC("\\b(?:there were )?(?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) of them\\b",new A.ccl())}e.dC("\\b(?:and |but )?(?:my )?[a-z]+(?:'s|\u2019s) (?:half|share|part|third|portion) (?:is|was|came to|comes to) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.ccm(e))
e.dC("\\b(?:and |but )?(?:my )?(?!(?:i|we|it|that|and)\\b)[a-z]+ and (?:my )?(?!(?:i|me|it)\\b)[a-z]+ (?:(?:both |each )(?:ow(?:e|ed)|gave|paid|pay|give|sent)(?: me)? (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:each|apiece|back))*|(?:ow(?:e|ed)|gave|paid|pay|give|sent) me (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:each|apiece))(?= |,)",new A.ccn(e))
w=B.c("^[^\\d]*\\d.*\\bsold\\b",!1,!1,!1)
v=e.b
if(w.b.test(v))e.dC("\\b(?:and |but |then |i )*sold (?:one|a|the|my|two)(?: [a-z]+){0,3} for ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.cco(e))
for(t=0;t<3;++t)if(!e.dC("\\b(?:(?:and|but|with|then) )*(?:(my |our |the )?(?:other )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)|each)(?: of)? ?(?:my |other )?(?:(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them)) )?|(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) |(?<=, *)[a-z]+ and [a-z]+ (?:(?:each|both) )?)(?:(?:is|are|will|has|have|already|both|each|all|then) )*(?:pa(?:id|ys?|ying)|cover(?:ed|s|ing)?|g[ai]v(?:es?|ing)|sent|sends|chip(?:s|ped)? in|chipping in|ow(?:es?|ed)|puts? in|threw in|throws in|contribut(?:ed|es?)|venmoed|transferred|took(?: over)?|takes|got|had)(?: me)?(?: back)?(?: (?:for|her|his|their))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))((?: (?:back|each|apiece|of it|of that|himself|herself|themselves|towards it|for (?:it|that|his|hers|theirs|her|their part)|back to me|(?:in |by |on )?(?:cash|paypal|venmo)))*)(?= |,)",new A.ccq(e)))break
e.dC("\\b(?:and |but )?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:pa(?:id|ys?)|cover(?:ed|s)?|g[ao]t|takes|took) the (?:rest|other half|remainder|difference)",new A.ccr())
e.dC("\\b(?:and |but )?(?:my )?(?!i\\b)[a-z]+ the rest(?= |,)",new A.ccs())
e.dC("\\b(?:and |but )?(?:the rest|the other half) (?:is|was|are|were)? ?(?:paid by|covered by|on|for|from)? ?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?)$",new A.cct())
w=B.c(a0,!1,!1,!1)
v=e.b
if(w.b.test(v))if(e.dC("\\b(?:and |but |so )?i (?:gave|paid|sent|owe) (?:her|him|them)(?: back)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: back)?",new A.ccu(e)))e.dC(a0,new A.ccv())
e.dC("\\b(?:i )?(?:only )?(?:paid|owe|covered) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) of (?:the |a |that )(?=[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.ccw(e))
if(!e.dC("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?\\bmy (?:own )?(?:share|part|portion|bit|cut|half|third|quarter|fifth)(?: of (?:it|that|the (?:bill|total)))?(?: (?:is|was|came to|comes to|of|only|just|about))* ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.ccx(e)))if(!e.dC("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:of (?:it|that|them) )?(?:(?:is|was|were|are) )?(?:mine|for me|my (?:share|part|half|portion|bit|cut))\\b",new A.ccy(e)))if(!e.dC("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?\\bi(?:'m| am)? (?:(?:only|just|then|actually) )*(?:ow(?:ed?|ing)|pay(?:ing)?|paid|cover(?:ed|ing)?|put in|chipped in|contributed|had to pay)(?: (?:only|just))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:of (?:it|that)|for (?:it|mine)|towards it|for my (?:part|share)))?(?= ,|,| of the| $)",new A.ccz(e)))e.dC("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:each|apiece|a head|per head|a person|per person|for each(?: of us)?)\\b",new A.ccB(e))
if(e.d==null){w=B.c("\\b(?:dutch|split|own)\\b",!1,!1,!1)
v=e.b
w=w.b.test(v)}else w=!1
if(w)e.dC("\\bmy (?:own )?(?!share|part|half)[a-z]+ (?:was |is )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?= |,)",new A.ccC(e))
if(e.d==null)e.dC("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?(?:\\b(?:i(?:'m| am)? (?:(?:only|just) )*(?:pa(?:id|y|ying)|cover(?:ed|ing)?|ow(?:e|ed)|had) )?(?:my |a |one |the |only )*(?<!(?:every|each|per|the|1) )((?:half|third|quarter|fifth))(?! (?:an?|past|hour|price|time|day|one|month|week|pounds?|kilos?|liters?|dozen|bottle|groceries)\\b)(?: (?:of (?:it|that)|(?:is|was) mine|each|for me|is me|was me|of (?:the|that|a|this|our)(?= )))?(?= |,)|\\bwent halves(?: on)?)",new A.ccD(e))
e.dC(a1,new A.ccE(e))
e.dC("(?:^|,)[ ,]*(?:my )?(?!i\\b)[a-z]+,? (?:my )?[a-z]+,? and i(?= (?:split|shared?|halved|are s))",new A.ccF(e))
e.dC("\\b(?:split |shared )?(?:between|among) (?!(?:the )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)\\b)((?:(?:me|us|my|[a-z]+),? (?:and )?){2,5})(?= ,|$)",new A.ccG(e))
e.dC("\\b(?:and |but )?(?:(?:just|only) my (?:share|part|half)|i (?:only |just )?paid for (?:me|myself)(?: only)?|(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:already )?(?:paid|pays|will pay|gave|sent)(?: me)?(?: back)? (?:hers|his|theirs|(?:his|her|their) (?:share|part|half)))(?= |,)",new A.ccH(e))
for(w=["\\b(?:for |by |between |among |with )?(?:the |all )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) of us(?: (?:went|were there|shared(?: it)?|split(?: it)?|had|ate|got))?","\\b(?:split|divided?|shared?)?(?: it| that)?(?: (?:evenly|equally))? ?(?:between|among|by|across|into) (?:the )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))(?! and)(?: (?:ways|parts|(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))))?\\b","\\b(?:split|divided?|shared?)?(?: it| that)? ?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))[ -]ways?\\b","\\b(?:and )?(?:we were|there were|we are) ((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))(?: (?:people|persons|there))?(?: (?:at|for)(?= ))?"],v=w.length,s=0;s<v;++s)if(e.dC(w[s],new A.ccI(e)))break
e.dC("\\b(?:(?:and|we|i|i'm|we're|are|will|were|was|went|go|going|together|it|that) )*(?:split(?:ting)?|shar(?:ed?|ing)|halved?|halving|divided?|dutch|fifty fifty|50 50|50/50|in half|halves|went in(?= on)|going in|together(?= with))\\b(?: (?:it|that|the bill|the cost|this|on(?= )))?(?: (?:evenly|equally|fairly|in half|down the middle|fifty fifty|50 50|50/50))?",new A.ccJ(e))
w=e.CW
if(w!=null&&e.z>2){e.x=e.x+w*(e.z-2)
e.z=0
e.as=!0}e.dC("(?:^|,|(?<=\\d ))[ ,]*((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) (?:players|(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))(?:,? (?:equal shares|equally|each the same)))(?= |,)",new A.ccK(e))
if(e.Q){e.dC("\\bfor ((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))(?: (?:people|persons))?(?= (?:was|is|came|cost)|,| ,)",new A.ccM(e))
if(!e.dC("\\b(?:with|between) (?:my |the |our )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) (?:other |of my )?(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))",new A.ccN(e)))if(!e.dC("\\b(?:with|between) (?:me,? )?(?:my )?(?!(?:paypal|card|cash|credit|debit|a|an|the)\\b)[a-z]+(?:,? (?:and )?(?:my |me\\b)?(?!(?:paypal|card|cash)\\b)[a-z]*)?(?= ,|,| $| the | a | an )",new A.ccO(e)))if(!e.dC(a1,new A.ccP(e)))if(!e.dC("(?:^|,)[ ,]*(?:my )?[a-z]+ and (?:i|me)\\b",new A.ccQ(e)))e.dC("(?:^|,)[ ,]*(?:my )?[a-z]+,? (?:my )?[a-z]+,? and (?:i|me)\\b",new A.ccR(e))
if(e.z===0&&!e.as)e.z=2}if(e.ch===0)return d
w=!1
if(e.y<1)if(e.c==null)if(!e.as){w=$.dQL()
w=w.b.test(e.a)}if(w)return d
if(e.as||e.d!=null)e.dC("\\bfor (?:the )?(?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)|both)(?: of us| people)?(?= |,)",new A.ccS())
w=B.c(a2,!1,!1,!1).bb(0,e.b)
r=B.x(w,B.G(w).i("v.E"))
if(r.length<=1){w=B.c("\\d ?(?:percent|%)",!1,!1,!1)
v=e.b
w=w.b.test(v)}else w=!0
if(w)return d
w=e.b
v=B.c(a2,!1,!1,!1)
w=B.C(w,v," ")
v=$.dQE()
w=B.C(w,v," ")
v=B.c("[^a-z&\\x27\u2019 -]",!1,!1,!1)
w=B.C(w,v," ")
v=B.c("\\s+",!1,!1,!1)
q=C.c.Y(B.C(w,v," "))
if(q.length===0||q.split(" ").length>5)return d
p=A.dk(A.d2(q).a)
if(p.length===0||new B.o(p,new A.ccT(),B.B(p).i("o<1>")).gu(0)>1)return d
if(e.at){w=B.c("^\\W*(?:\\d+ |two |three |four )?[a-z ]+? (?:at |for )?[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)) (?:each|apiece)",!1,!1,!1)
w=w.b.test(e.a.toLowerCase())&&r.length!==0}else w=!1
if(w)return d
if(r.length===0)o=C.p
else{w=B.d([],x.s)
for(v=[C.c.S(e.b,0,C.b.gZ(r).b.index),C.c.aa(e.b,C.b.gZ(r).gbp())],n=v.length,s=0;s<n;++s){m=B.a4(A.dk(A.d2(v[s]).a))
m=m==null?d:B.a4(m.e.a)
if(m!=null)w.push(m)}o=w}if(o.length>1&&o[0]!==o[1])return d
w=new A.ccY(q)
l=!1
if(r.length!==0){v=B.c("[a-z]",!1,!1,!1)
n=C.b.gZ(r).b[0]
n.toString
if(v.b.test(n)){v=C.b.gZ(r).b[0]
v.toString
v=C.h.T(A.bx(C.c.F(v,B.c(a3,!1,!1,!1),"")),100)===0
l=v}}if(r.length===0)k=d
else if(l){v=C.b.gZ(r).b[0]
v.toString
v=A.bx(C.c.F(v,B.c(a3,!1,!1,!1),""))
k=v}else{v=C.b.gZ(r).b[0]
v.toString
v=w.$1(A.bx(C.c.F(v,B.c(a3,!1,!1,!1),"")))
k=v}v=e.e
if(v!=null&&e.f!=null){n=e.f
n.toString
j=v-n}else j=d
v=k==null
i=v?j:k
if(i==null){n=e.c
i=n==null?d:w.$1(n)}n=i==null
if(n)m=e.d==null||e.at
else m=!1
if(m)return d
v=!v
if(v){m=e.c
m=m!=null&&k<w.$1(m)}else m=!1
if(m)e.y=1
m=e.d
if(m!=null){h=w.$1(m)
if(!n&&h>i)return d}else{i.toString
h=i*e.y-e.r-e.x+e.w
w=e.z
if(w>1&&!e.as)h/=w}if(h<=0)return d
g=e.cx
if(g!=null&&v)h=g
w=!1
if(v)if(Math.abs(h-k)<0.005)if(!e.ay)w=e.f==null||B.c(a2,!1,!1,!1).bb(0,e.a).gu(0)<2
if(w)return d
f=h>=70&&h<=250?C.c.F(q,B.c("^(?:pair )?boots$",!1,!1,!1),"pair of boots"):q
return f+" "+C.h.az(h,2)}}
A.PM.prototype={
b2i(d,e,f,g){var w,v,u,t,s,r=null,q=B.aF(e),p=!0
if(q!=null)if(q.e)p=q.x!=null&&q.w!=null||q.z!=null
if(p)return r
w=$.dr5().q(f)
p=!0
if(w!=null)if(A.dek(q.c)){p=w.b[2]
p.toString
p=A.dek(p)}if(p)return r
p=w.b
v=p[1]
v.toString
u=d.b1(e,v,g)
v=u.a
t=B.aF(v)
if((t==null?r:t.z)==null)return r
p=p[2]
p.toString
s=this.Mx(d,v,p,g)
p=B.bv(u.c,x.a)
p.C(0,s.c)
return new B.J(s.a,s.b,p)},
b8l(d,e,f){var w,v,u,t,s,r,q=this
if(q.ds.length===0){w=$.lu()
v=q.b0
w=w.b.test(v)||J.aG(e.b)!==1}else w=!0
if(w)return!1
w=B.c("^\\W*[a-z]",!1,!1,!1)
if(!w.b.test(f))return!1
u=A.d2(q.b0).a
t=A.d2(f).a
w=!0
if(C.b.B(A.dk(u),new A.aL5()))if(C.b.B(A.dk(t),new A.aL6())){w=B.x(u,x.F)
C.b.C(w,t)
w=C.b.B(A.dk(w),new A.aL7(u))}if(w)return!1
s=d.f3(q.b0)?d.d0(q.b0):null
r=J.uQ(e.b)
w=!1
if(s!=null){v=r.b
if(v!=null)if(r.c.length!==0)w=!(r.x!=null&&r.w!=null)&&s!==v}return w},
eV(){var w=this,v=A.a8U()
v.L2(w)
v.dv=w.dv
v.j8=w.j8
v.jm=w.jm
v.nw=w.nw
v.mO=w.mO
v.pC=w.pC
return v},
L2(d){var w,v,u,t,s=this
s.bD=d.bD
s.h7=d.h7
s.tF=d.tF
s.fU=d.fU
s.fs=d.fs
s.dD=d.dD
s.oA=d.oA
s.i8=d.i8
w=B.x(d.fK,x.S)
s.fK=w
s.mP=d.mP
s.lB=d.lB
s.lC=d.lC
s.mQ=d.mQ
s.vR=d.vR
s.lD=d.lD
s.jF=d.jF
s.lE=d.lE
s.kW=d.kW
s.nx=d.nx
s.oB=d.oB
s.mR=d.mR
s.hJ=d.hJ
s.iw=d.iw
s.kt=d.kt
s.dE=d.dE
s.bx=d.bx
s.e_=d.e_
s.oE=d.oE
s.ny=d.ny
s.iV=d.iV
s.mT=d.mT
s.oD=d.oD
s.pD=d.pD
s.oC=d.oC
s.mS=d.mS
s.jG=d.jG
s.bX=d.bX
w=B.d([],x.R)
for(v=d.f8,u=v.length,t=0;t<v.length;v.length===u||(0,B.p)(v),++t)w.push(v[t].aY())
s.f8=w
w=B.x(d.f0,x.N)
s.f0=w
s.hm=d.hm
s.er=d.er
s.hY=d.hY
s.dg=d.dg
s.dc=d.dc
s.oF=d.oF
s.Cj=d.Cj
s.b0=d.b0
s.ds=d.ds
s.ey=d.ey
s.i7=d.i7
s.fC=d.fC
s.jH=d.jH},
alO(d){var w,v,u,t=this
if(t.pC==null||t.nw.length===0||t.dv.length===0)return!1
w=t.nw+" "+t.dv
if(w.length+d.length>160)return!1
if(A.c2v(w,d))return!0
v=$.lu()
u=t.nw
v=v.b
if(v.test(u)){u=t.dv
v=v.test(u+" "+d)}else v=!1
if(v)return!1
return A.d4H(w,d,t.mO.length===0)},
dQ(d,e,f,g){var w,v,u,t,s=this.aW8(d,e,f,g),r=C.c.Y(this.tF+" "+f),q=B.d([],x.R)
for(w=J.a_(s.a);w.k();){v=w.gv()
if(v.e&&v.fr.length===0)q.push(v)}for(w=q.length,v=w===1,u=0;u<w;++u){t=q[u]
t.fr=t.a>0||v?r:" "}if(w===0){q=s.c
q=q.ga7(q)}else q=!1
this.tF=q?r:""
return s},
Ik(d,e,f){return this.dQ(d,e,f,null)},
aW8(a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0=$.drl().q(a3)
if(a0==null)w=d
else{a0=a0.b[1]
w=a0==null?d:a0.toLowerCase()}if(w!=null){a0=B.I(x.a)
for(v=J.a_(a2);v.k();){u=v.gv()
t=!1
if(u.e)if(u.y==null){t=u.as
t=(t==null?d:t.toLowerCase())===w}if(t)a0.D(0,u)}if(a0.a!==0){for(v=B.c6(a0,a0.r,a0.$ti.c),u=v.$ti.c;v.k();){t=v.d
if(t==null)t=u.a(t)
t.y=t.as
t.b=t.as=null
t.f=!1}return new B.J(a2,C.j,a0)}}s=A.e7w(a3)
a0=x.R
v=B.d([],a0)
for(u=J.b1(a2),t=u.gH(a2);t.k();){r=t.gv()
if(r.e&&r.a!==0)v.push(r)}if(s!=null&&v.length!==0){q=s.a?v:B.d([C.b.gG(v)],a0)
for(a0=q.length,v=s.b,p=0;p<q.length;q.length===a0||(0,B.p)(q),++p){o=q[p]
n=E.xl(v)
u=o.ch=n.a
if(!n.b)o.f=!0
m=Math.abs(o.a)
if(m<1e4)if(!C.em.ag(u)){u=C.bo.h(0,u)
u=C.bZ.j(0,u==null?"":u)}else u=!0
else u=!1
if(u){u=Math.abs(m*100)
o.a=o.a<0?-u:u}}return new B.J(a2,C.j,B.bv(q,x.a))}if(e.h7.length!==0){v=$.az0()
if(v.b.test(a3))return new B.J(a2,C.j,B.I(x.a))
l=A.efH(e.h7,a3)
e.h7=""
if(l!=null){v=$.lu()
if(!v.b.test(l)){e.h7=l
return new B.J(a2,C.j,B.I(x.a))}a3=l}}if(A.efI(a3,B.aF(a2))){e.h7=a3
return new B.J(a2,C.j,B.I(x.a))}k=A.e7x(a3)
a0=B.d([],a0)
for(v=u.gH(a2);v.k();)a0.push(v.gv().aY())
v=k==null
j=v?d:k.a
if(j==null)j=a3
i=$.dKE().q(j)
t=!1
if(u.gaJ(a2))if(i!=null){r=i.b
if(r[1].length!==0||C.c.j(r[2].toLowerCase()," and ")){t=r[2]
r=t
r.toString
t=C.c.j(r," ")&&$.FQ().ag(t.toLowerCase())}}if(t)j="then "+B.e(i.b[2])
if(u.gaJ(a2)){u=$.dKD()
u=u.b.test(j)}else u=!1
if(u)return new B.J(a2,C.j,B.I(x.a))
h=B.aF(a2)
$.d4A=A.djD(h)
$.djF=h!=null&&h.e&&h.a>0
g=A.efJ(j)
if(g!=null&&e.aXL(a1,a2,j,g,a4))j="make it "+g
f=e.ajx(a1,a2,j,a4)
if(f==null)f=e.Ez(a1,a2,j,a4)
if(!v)k.Rg(a0,f.a)
A.e7v(a0,f)
return f},
aXL(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n=this,m=B.aF(e),l=!0
if(m!=null)if(m.e)if(!(m.x!=null&&m.w!=null))if(!n.mP){l=$.lu()
w=n.dv
if(!l.b.test(w)){l=n.dv
w=B.c("\\d",!1,!1,!1)
l=!(!w.b.test(l)&&A.djH(l))}else l=!1}if(l)return!1
v=A.bx(g)*100
u=Math.abs(m.a)
if(v*3<u||v>u*3)return!1
l=J.b1(e)
t=l.cd(e,0,new A.aKI(),x.S)
if(l.gu(e)>1&&Math.abs(v-t)<t*0.03)return!1
s=n.eV()
w=B.d([],x.R)
for(r=l.gH(e);r.k();)w.push(r.gv().aY())
q=s.ajx(d,w,f,h)
if(q==null)q=s.Ez(d,w,f,h)
r=q.b
p=J.an(r)
if(p.ga7(r)){o=q.c
o=o.gu(o)===1}else o=!1
if(o){r=q.c
return r.gZ(0)===C.b.gG(w)&&Math.abs(r.gZ(0).a)===C.h.a6(v)&&r.gZ(0).c!==m.c&&J.aG(q.a)===l.gu(e)}return p.gu(r)===1&&q.c.aS(0,new A.aKJ(w))&&J.aG(q.a)===l.gu(e)+1},
ajx(d,e,f,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=!0
if(d instanceof A.Hb){w=J.an(e)
if(!w.ga7(e))if(w.gG(e).e)if(!i.mP)if(i.fK.length===0)if(!(w.gG(e).c.length===0&&w.gG(e).b==null))if(!w.gG(e).Q)if(!C.b.B($.dau(),new A.aKL(f))){w=$.dap()
if(!w.b.test(f)){w=$.dar()
if(!w.b.test(f)){w=$.dax()
if(!w.b.test(f)){w=$.dav()
if(!w.b.test(f)){w=$.dra()
if(!w.b.test(f)){w=$.d7M()
w=!w.b.test(f)}else w=!1
if(!w){w=$.lu()
v=i.dv
w=w.b
u=!1
if(!w.test(v)){v=$.dr2()
t=i.dv
if(!v.b.test(t)){v=$.dr3()
u=i.dv
v=!v.b.test(u)}else v=u}else v=u
if(!v)if(!A.d4H(i.dv,f,i.j8.length===0))if(!i.alO(f)){if(!w.test(f)){w=$.d_1()
w=!w.b.test(f)}else w=!1
if(!w){g=$.drc()
w=C.c.F(C.c.F(C.c.F(C.c.F(C.c.F(C.c.F(C.c.F(C.c.F(A.EM(f),$.dqN(),""),$.dqQ(),""),$.drn(),""),$.d_0(),"bill "),$.dqU(),""),$.drm()," "),$.dqV(),""),$.dqS(),"")
g=g.b.test(w)}}}}}}}}}if(g)return h
g=i.eV()
w=x.R
v=B.d([],w)
for(u=J.b1(e),t=u.gH(e);t.k();)v.push(t.gv().aY())
s=g.Ez(d,v,f,a0)
r=u.aS(e,new A.aKM(s))
q=C.c.Y(A.EM(f))!==C.c.Y(f)
p=J.aG(s.a)-u.gu(e)
g=!1
if(r)if(p>0)g=!(q&&p>1)
if(g)return h
o=A.a8U()
n=o.Ez(d,C.j,C.c.F(f,$.d7K(),""),a0).a
g=J.an(n)
if(g.gu(n)!==1)return h
m=g.gZ(n)
l=B.el(B.d(m.c.toLowerCase().split(" "),x.s),x.N)
g=$.d7M()
k=g.b.test(f)
g=!1
if(r)if(p===0){g=$.lu()
g=!g.b.test(f)||A.dk(A.d2(f).a).length===0}if(g)return h
if(m.a>0){g=$.dro()
j=g.b.test(f)}else j=!1
g=m.c
if(g.length===0){if(!j)v=(k||q)&&m.b!=null
else v=!0
v=!v}else v=!1
t=!0
if(!v){v=m.a
if(v!==0)if(!(m.x!=null&&m.w!=null))if(!m.at){t=!1
if(m.b==null)if(v<0){v=$.d7R()
if(v.b.test(g)){g=$.d_0()
g=!g.b.test(f)}else g=!1
if(!g)if(A.dk(A.d2(f).a).length===0){g=$.d_0()
if(!g.b.test(f)){g=$.dqE()
g=!g.b.test(f)}else g=t}else g=t
else g=!0}else g=t
else g=t
g=g||u.B(e,new A.aKN(l))}else g=t
else g=t
else g=t}else g=t
if(g)return h
i.L2(o)
i.dv=f
i.jm=null
g=B.x(e,x.a)
g.push(m)
return new B.J(g,B.d([m],w),F.aQ)},
Ez(a2,a3,a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1={}
a1.a=a4
w=d.dv
v=d.jm
u=v!=null
t=!1
if(u)if(A.d4H(w,a4,d.j8.length===0)){if(d.pC!=null){s=d.nw
s=s.length!==0&&A.c2v(s+" "+w,a4)&&!A.c2v(w,a4)}else s=!1
s=!s
t=s}if(u)u=t||d.alO(a4)
else u=!1
if(u){r=d.j8
if(!t){w=d.nw+" "+w
u=d.pC
u.toString
r=d.mO
v=u}d.pC=null
u=x.R
s=B.d([],u)
for(q=r.length,p=0;p<r.length;r.length===q||(0,B.p)(r),++p)s.push(r[p].aY())
d.L2(v)
d.jm=null
o=d.Ez(a2,s,w+" "+A.djT(a3,a1.a),a5)
s=B.d([],u)
for(q=J.a_(o.a),n=J.an(a3);q.k();){m=q.gv()
l=B.a4(n.b4(a3,new A.aKm(m)))
s.push(l==null?m:l)}u=B.d([],u)
for(q=s.length,p=0;p<s.length;s.length===q||(0,B.p)(s),++p){k=s[p]
if(!n.j(a3,k))u.push(k)}return new B.J(s,u,F.aQ)}d.pC=d.jm
d.nw=w
d.mO=d.j8
u=A.a8U()
u.L2(d)
d.jm=u
d.i7=w
d.dv=a4
u=x.R
s=B.d([],u)
for(q=J.b1(a3),n=q.gH(a3);n.k();)s.push(n.gv().aY())
d.j8=s
if(q.gaJ(a3)){s=$.dPC()
n=a1.a
s=s.b.test(n)}else s=!1
n=!0
if(!s)if(!C.b.B($.dau(),new A.aKn(a1)))s=q.gaJ(a3)&&A.efY(a3,a1.a)
else s=n
else s=n
if(s)return new B.J(a3,C.j,B.I(x.a))
s=$.drf()
if(s.b.test(w)){s=$.dqR()
n=a1.a
s=s.b.test(n)}else s=!1
if(s)return new B.J(a3,C.j,B.I(x.a))
a1.a=C.c.A(a1.a,$.d7S(),new A.aKo())
s=!1
if(q.gaJ(a3)){n=$.das()
m=q.gG(a3).c
if(!n.b.test(m)){s=$.dr_()
n=a1.a
s=s.b.test(n)}}if(s)a1.a="and "+a1.a
a4=C.c.A(C.c.A(C.c.F(C.c.F(C.c.F(a1.a,$.dPH(),""),$.dPs(),""),$.dQ3(),"two times "),$.dPW(),new A.aKp()),$.dOB(),new A.aKq())
a1.a=a4
s=$.dav().q(a4)
j=s==null?a0:s.b[1]
s=B.aF(a3)
i=s==null?a0:Math.abs(s.a)
if(i==null)i=0
if(j!=null&&A.bx(j)*200>i&&A.bx(j)*100<i)a1.a="make it "+j
a4=A.djT(a3,A.EM(a1.a))
a1.a=a4
h=C.c.F(a4,$.daE(),"")
if(h.length===0&&q.gaJ(a3))return new B.J(a3,C.j,B.I(x.a))
s=$.lu()
if(s.b.test(h))a1.a=h
if(q.ga7(a3)){s=$.dKI().q(a1.a)
s=s==null?a0:s.b[1]
d.fC=s==null?d.fC:s}else{s=$.dLm()
n=a1.a
if(s.b.test(n))d.fC=""}s=a1.a
g=$.dMC().q(s)
k=B.aF(a3)
s=!1
if(g!=null)if(k!=null)if(k.e){s=g.b
n=s[1]
n.toString
n=A.djQ(n)
s=s[2]
s.toString
s=C.h.a6((n-A.bx(s))*100)===Math.abs(k.a)}if(s)return new B.J(a3,C.j,B.I(x.a))
f=d.jH
o=A.eg9(d,a2,a3,a1.a,a5)
if(o==null){u=B.d([],u)
for(s=q.gH(a3);s.k();)u.push(s.gv().aY())
o=d.Nz(a2,a3,d.bJ,a5)
A.ega(d,a2,u,o,d.bJ)}if(d.jH===f)d.jH=0
if(d.fC.length!==0&&J.dl(o.b)){u=B.a4(a2.b1(C.j,"lunch 1 on "+d.fC,a5).b)
e=u==null?a0:u.d
for(u=J.a_(o.b),s=e!=null;u.k();){q=u.gv()
if(s&&q.z==null)q.d=e}}return o},
Nz(b8,b9,c0,c1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=this,b5=J.an(b9),b6=b5.gu(b9),b7=b4.oA
b4.oA=null
if(b7!=null&&b7.a>=b6)b7=null
w=b4.i8
if(w!=null)w=w>=b6||C.b.B(b4.fK,new A.aKP(b6,b9))
else w=!1
if(w){b4.i8=null
b4.fK=B.d([],x.t)
b4.mP=!1}v=new A.aL1(b4,b9)
if(b6>1){w=$.dr6()
w=w.b.test(c0)}else w=!1
if(w){u=b8.b1(b9,"put them together",c1)
b4.b0=""
return u}t=$.dqO().q(c0)
w=b7!=null
if(w&&t!=null&&C.c.j(b7.c.toLowerCase(),"half")){switch(t.b[1].toLowerCase()){case"third":w=3
break
case"quarter":w=4
break
default:w=2
break}s=b5.h(b9,b7.a)
b5=b7.b
s.bw(b5-C.h.a6(b5/w))
b4.oA=b7
return v.$1(B.aO([s],x.a))}r=$.dqF().q(c0)
q=!1
if(r!=null){p=$.d_2()
o=b4.bX
if(!p.b.test(o)){p=r.b[2]
if(!C.c.ae(p.toLowerCase(),"and")){q=p
q.toString
q=!C.b.B(A.dk(A.d2(q).a),new A.aKQ())&&b5.B(b9,new A.aKR())}}}if(q){b5=r.b
n=b4.Nz(b8,b9,B.e(b5[1])+" of that was "+B.e(b5[2]),c1)
if(b4.i8!=null){m=b4.Nz(b8,n.a,"the rest was "+B.e(b5[3]),c1)
b5=B.bv(n.c,x.a)
b5.C(0,m.c)
return new B.J(m.a,n.b,b5)}return n}if(w){l=b7.a
k=b7.b
j=b7.c
s=b5.h(b9,l)
w=$.d_3()
if(w.b.test(c0)){s.bw(k)
s.go=0
return v.$1(B.aO([s],x.a))}i=$.d7Q().q(c0)
h=B.c("[$\xa3\u20ac]?\\d[\\d.,]*|\\b(?:two|three|four|five|six|seven|eight|nine|ten)\\b",!1,!1,!1).q(j)
if(i!=null&&h!=null){g=new A.aL2()
w=h.b
q=w[0]
q.toString
n=g.$1(q)
q=i.b
p=q[1]
p.toString
m=g.$1(p)
f=n!=null&&m!=null&&m>n*4&&m*100>k*0.6
if(m!=null&&!f){s.bw(k)
s.go=0
p=h.gbp()
q=q[1]
q.toString
e=C.c.di(j,w.index,p,q)
for(w=b5.gH(b9);w.k();){q=w.gv()
q.dy=q===s}u=b8.b1(b9,e,c1)
for(w=b5.gH(b9);w.k();)w.gv().dy=!1
if(J.dn(u.b)){w=u.c
w=w.gu(w)===1}else w=!1
if(w){b4.oA=new B.az(l,k,e)
return v.$1(B.aO([s],x.a))}}}}f=b4.i8
w=f!=null
if(w){s=b5.h(b9,f)
if(b4.fK.length!==0){q=$.d_3()
q=q.b.test(c0)}else q=!1
if(q){t=b5.h(b9,C.b.nO(b4.fK))
s.bw(Math.abs(s.a)+Math.abs(t.a))
t.db=null
t.db=t.aY()
t.e=!1
return v.$1(B.aO([s,t],x.a))}d=$.drd().q(c0)
if(d!=null){b5=d.b
w=b5[1]
w.toString
a0=b8.k7(w)
a1=a0.a
a2=a0.b
w=a1!=null
if(w&&a1===s.b)return v.$1(B.I(x.a))
s.db=null
s.db=s.aY()
s.as=s.y=null
if(a2==null){b5=b5[1]
b5.toString}else b5=a2
s.c=A.lC(b5)
if(w)s.fH(a1)
else s.b=null
return v.$1(B.aO([s],x.a))}a3=$.dr0().q(c0)
if(a3!=null){q=b4.fK
a4=B.a4(new B.ar(q,new A.aKU(b9),B.B(q).i("ar<1,aR>")).n9(0,new A.aKV(a3)))
if(a4!=null){a4.db=null
a4.db=a4.aY()
a4.e=!1
return v.$1(B.aO([a4],x.a))}}q=$.d7O()
if(q.b.test(c0)&&b4.fK.length!==0){q=A.d2(c0).a
p=B.B(q).i("o<1>")
a5=B.x(new B.o(q,new A.aKW(),p),p.i("v.E"))
if(a5.length!==1)a6=0
else{q=b4.fK
if(C.b.gZ(a5).f)p=C.b.gZ(a5).d
else{p=C.b.gZ(a5).e
p=(p==null?0:p)*100}a6=C.b.cd(q,p,new A.aKX(b9),x.S)}if(a6>0){s.db=null
s.db=s.aY()
s.bw(a6)
return v.$1(B.aO([s],x.a))}}q=$.d_2()
if(q.b.test(c0)){q=$.lu()
q=q.b.test(c0)}else q=!1
if(q)for(q=b5.gH(b9);q.k();){p=q.gv()
p.dy=p===s}}a7=b5.i0(b9,new A.aKY())
if(a7>=0){q=$.drg()
q=q.b.test(c0)}else q=!1
if(q){b4.i8=a7
b4.fK=B.d([],x.t)
b4.mP=!0
return v.$1(B.I(x.a))}q=x.t
p=B.d([],q)
for(b5=b5.gH(b9);b5.k();)p.push(Math.abs(b5.gv().a))
u=b4.aRE(b8,b9,c0,c1)
a8=new A.aKO(u)
b5=B.d([],q)
o=u.a
a9=J.an(o)
l=0
for(;;){if(!(l<b6&&l<a9.gu(o)))break
if(!J.q(a8.$1(l),p[l]))b5.push(l);++l}b0=B.d([],q)
for(b1=u.b,b2=J.an(b1),l=0;l<a9.gu(o);++l)if(b2.j(b1,a9.h(o,l)))b0.push(l)
b3=C.b.B(A.d2(c0).a,new A.aKZ())
if(b4.mP&&w){b2=!1
if(b0.length===1)if(C.b.gZ(b0)>=b6)if(b5.length===0){b2=a9.h(o,C.b.gZ(b0))
b2=!(b2.x!=null&&b2.w!=null)&&a8.$1(C.b.gZ(b0))<a8.$1(f)&&!C.b.B(A.dk(A.d2(c0).a),new A.aL_())}if(b2){a9.h(o,f).bw(a8.$1(f)-a8.$1(C.b.gZ(b0)))
C.b.D(b4.fK,C.b.gZ(b0))
b5=B.bv(u.c,x.a)
b5.D(0,a9.h(o,f))
return new B.J(o,b1,b5)}if(b3&&b0.length!==0)b4.mP=!1}if(w&&b0.length===0&&b5.length===1){l=C.b.gZ(b5)
if(C.b.j(b4.fK,l)&&a9.h(o,l).e){a6=a8.$1(f)+p[l]-a8.$1(l)
if(a6>0)a9.h(o,f).bw(a6)
b5=B.bv(u.c,x.a)
b5.D(0,a9.h(o,f))
return new B.J(o,b1,b5)}if(l===f){w=$.d7O()
w=w.b.test(c0)}else w=!1
if(w){a6=C.b.cd(b4.fK,a8.$1(l),new A.aL0(a8),x.S)
if(a6>0)a9.h(o,l).bw(a6)
return u}}w=$.d_2()
if(w.b.test(c0)&&b0.length!==0)if(b5.length===1&&p[C.b.gZ(b5)]-a8.$1(C.b.gZ(b5))===C.b.cd(b0,0,new A.aKS(a8),x.S)){if(b4.i8!==C.b.gZ(b5))b4.fK=B.d([],q)
b4.i8=C.b.gZ(b5)
w=B.x(b4.fK,x.S)
C.b.C(w,b0)
b4.fK=w}else if(b5.length===0&&b0.length>1){b4.i8=C.b.gE(b0)
w=x.S
q=b4.fK=B.bg(b0,1,null,w).dK(0)
a6=B.bg(q,1,null,B.B(q).c).cd(0,a8.$1(C.b.gE(b0)),new A.aKT(a8),w)
w=$.dr4()
if(w.b.test(c0)&&a6>0)a9.h(o,C.b.gE(b0)).bw(a6)}w=!b3
if(w){q=B.c("\\bhalf\\b",!1,!1,!1)
q=q.b.test(c0)}else q=!0
b1=!1
if(q)if(b0.length===0)if(b5.length===1)if(a9.h(o,C.b.gZ(b5)).e){q=$.dqG()
w=q.b.test(c0)||w}else w=b1
else w=b1
else w=b1
else w=b1
if(w)b4.oA=new B.az(C.b.gZ(b5),p[C.b.gZ(b5)],c0)
return u},
aRE(a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=$.d7L()
if(!a0.b.test(a3)){a0=!1
if(J.dl(a2)){w=$.lu()
if(!w.b.test(a3))if(!C.c.j(a3.toLowerCase(),"categor")){a0=$.dqI()
a0=a0.b.test(a3)}}}else a0=!0
if(a0)return new B.J(a2,C.j,B.I(x.a))
a0=x.R
w=B.d([],a0)
for(v=J.b1(a2),u=v.gH(a2);u.k();)w.push(u.gv().aY())
if(d.bX.length!==0&&v.gaJ(a2)&&d.ey.length!==v.gu(a2)&&d.f8.length===v.gu(a2)&&B.bm(a2,0,x.a).aS(0,new A.aK9(d))){d.b0=d.bX
d.ey=d.ds=w}t=$.dr8().q(a3)
if(t!=null&&C.c.Y(d.bX).toLowerCase()===t.b[2].toLowerCase()&&d.f8.length===v.gu(a2)&&v.gu(a2)>1){for(a0=B.bm(a2,0,x.a),w=J.a_(a0.a),a0=a0.b,v=new B.bT(w,a0);v.k();){u=v.c
u=u>=0?new B.b(a0+u,w.gv()):B.a5(B.b_())
u.b.d=d.f8[u.a].d}d.b0=d.bX=""
a0=t.b
return d.Mx(a1,a2,B.e(a0[1])+" was "+B.e(a0[2]),a4)}u=$.drb()
if(u.b.test(a3)){u=B.c("\\d\\W*$",!0,!1,!1)
s=d.bX
u=u.b.test(s)}else u=!1
if(u){r=d.bX+" "+a3
w=B.d([],a0)
for(u=d.f8,s=u.length,q=0;q<u.length;u.length===s||(0,B.p)(u),++q)w.push(u[q].aY())
p=a1.b1(w,r,a4)
w=B.d([],a0)
for(u=J.a_(p.a);u.k();){s=u.gv()
o=B.a4(v.b4(a2,new A.aKa(s)))
w.push(o==null?s:o)}d.bX=r
d.b0=""
a0=B.d([],a0)
for(u=w.length,q=0;q<w.length;w.length===u||(0,B.p)(w),++q){n=w[q]
if(!v.j(a2,n))a0.push(n)}return new B.J(w,a0,B.I(x.a))}d.bX=a3
d.f8=w
m=d.b0.length!==0&&d.ey.length===v.gu(a2)&&B.bm(a2,0,x.a).aS(0,new A.aKb(d))
l=!0
if(!d.dc)if(!d.oF){if(d.Cj==null){u=$.lu()
if(!(u.b.test(a3)&&v.B(a2,new A.aKc())))if(d.fU==null)if(d.f0.length===0)if(d.hm.length===0)if(!d.er)if(!d.dD)if(!d.fs){u=$.a3P()
s=d.bD
u=u.b.test(s)||C.c.ae(d.bD,"add ")||v.B(a2,new A.aKd())}else u=l
else u=l
else u=l
else u=l
else u=l
else u=l
else u=l}else u=l
l=u}p=d.Mx(a1,a2,a3,a4)
u=!1
if(m)if(!l)if(!d.b8l(a1,p,a3))if(!(d.fK.length!==0&&J.dm(p.b,new A.aKe())))if(d.f0.length===0)if(d.hm.length===0)if(!d.er)if(!v.B(a2,new A.aKf())){if(v.gaJ(a2)){v=$.a3P()
v=v.b.test(a3)}else v=!1
if(!v){v=d.b0
if(v.length+a3.length<300){s=B.c("\\d\\W*$",!0,!1,!1)
if(s.b.test(v)){v=B.c("^\\W*\\d",!0,!1,!1)
v=v.b.test(a3)}else v=!1
if(!v){v=B.c("^\\W*(?:(?:no|nope|sorry|wait|actually|oops|scratch|delete|remove|undo)\\b|the (?:first|last) (?:two|three|2|3|one)\\b)",!1,!1,!1)
v=!v.b.test(a3)}else v=u}else v=u}else v=u}else v=u
else v=u
else v=u
else v=u
else v=u
else v=u
else v=u
else v=u
if(v){v=B.d([],a0)
for(u=d.ds,s=u.length,q=0;q<u.length;u.length===s||(0,B.p)(u),++q)v.push(u[q].aY())
k=a1.b1(v,d.b0+" "+a3,a4)
j=A.e7N(d.b0,w)
i=A.dej(w,p,a3,d.b0,j)
h=A.dej(d.ds,k,d.b0+" "+a3,"",!1)
v=p.b
u=J.an(v)
if(u.ga7(v)){s=p.c
g=s.gaJ(s)&&C.b.B(A.d2(a3).a,new A.aKg())}else g=!1
if(!j){f=!1
if(!g){s=$.dqX()
s=s.b.test(a3)}else s=!1
if(!s){s=$.lu()
if(!s.b.test(a3))if(u.ga7(v)){v=p.c
if(!v.ga7(v)){v=C.b.gG(w)
v=v.x!=null&&v.w!=null}else v=!0
if(v){v=$.az_()
v=!v.b.test(a3)&&!C.b.B(w,new A.aKh(a3))}else v=f}else v=f
else v=f
f=v}else f=!0}else f=!0
if(!(h<i))v=h===i&&f
else v=!0
if(v){d.bD=""
d.b0=d.b0+" "+a3
v=B.d([],a0)
for(u=k.a,s=J.b1(u),o=s.gH(u);o.k();)v.push(o.gv().aY())
d.ey=v
v=B.d([],a0)
for(u=s.gH(u),s=x.i;u.k();){o=u.gv()
e=B.a4(new B.o(w,new A.aKi(o),s))
v.push(e==null?o:e)}a0=B.d([],a0)
for(u=v.length,q=0;q<v.length;v.length===u||(0,B.p)(v),++q){n=v[q]
if(!C.b.j(w,n))a0.push(n)}return new B.J(v,a0,B.I(x.a))}}if(m){v=p.c
v=v.gaJ(v)&&J.dn(p.b)}else v=!0
if(v){d.b0=w.length===0?a3:""
d.ds=w}else if(d.b0.length===0||J.dl(p.b)){d.b0=a3
d.ds=w}else{w=p.c
v=!1
if(w.ga7(w))if(A.cHm(a3)||a3.split(" ").length<4){w=$.az0()
w=!w.b.test(a3)}else w=v
else w=v
if(w)d.b0=d.b0+" "+a3}a0=B.d([],a0)
for(w=J.a_(p.a);w.k();)a0.push(w.gv().aY())
d.ey=a0
return p},
Mx(d2,d3,d4,d5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9=this,d0=null,d1=c9.b2i(d2,d3,d4,d5)
if(d1!=null)return d1
w=c9.dg
v=$.dre()
if(v.b.test(d4))v=2
else{v=$.dqM()
v=v.b.test(d4)?1:0}c9.dg=v
if(c9.f0.length!==0){u=A.d2(d4).a
v=x.s
t=B.d([],v)
for(s=$.dri().bb(0,d4),s=new B.dF(s.a,s.b,s.c),r=x.d;s.k();){q=s.d
p=(q==null?r.a(q):q).b[0]
p.toString
t.push(p)}s=new B.o(u,new A.aKs(),B.B(u).i("o<1>")).gu(0)
o=t.length===c9.f0.length
if((s===1||o)&&C.b.aS(u,new A.aKt())){n=o?t:B.d([d4],v)
m=B.d([],x.R)
for(v=n.length,l=d3,k=0;k<n.length;n.length===v||(0,B.p)(n),++k){j=n[k]
i=d2.b1(l,C.b.e0(c9.f0,0)+" "+j,d5)
l=i.a
C.b.C(m,i.b)}c9.dg=0
return new B.J(l,m,B.I(x.a))}if(!A.e7K(u))c9.f0=B.d([],v)}h=A.d1z(d2,d4)
if(h.length>1){c9.f0=h
return new B.J(d3,C.j,B.I(x.a))}v=c9.hm
if(v.length!==0){o=v+" "+d4
v=B.c("^\\W*(?:not|of (?:which|that|it))\\W+\\S*\\d\\S*(?:\\W+(?:but|it was))?\\W*$",!1,!1,!1)
if(v.b.test(o)){c9.hm=o
return new B.J(d3,C.j,B.I(x.a))}c9.hm=""
return d2.b1(d3,o,d5)}v=J.b1(d3)
if(v.B(d3,new A.aKu())){t=B.c("^\\W*(?:not|of (?:which|that|it))\\W*$",!1,!1,!1)
t=t.b.test(d4)}else t=!1
if(t){c9.hm=d4
return new B.J(d3,C.j,B.I(x.a))}g=B.aF(v.b4(d3,new A.aKA()))
if(g!=null&&g.Q){q=B.c("^\\W*([a-z]+(?: [a-z]+)?)(?:,| and| then)+ (.*\\d.*)$",!1,!1,!1).q(d4)
if(q!=null){t=q.b[1]
t.toString
t=C.b.aS(A.dk(A.d2(t).a),new A.aKB())}else t=!1
if(t){v=q.b
t=v[1]
t.toString
f=d2.b1(d3,t,d5)
v=v[2]
v.toString
e=d2.b1(f.a,v,d5)
v=B.bv(f.c,x.a)
v.C(0,e.c)
return new B.J(e.a,e.b,v)}}if(c9.er){c9.er=!1
return d2.b1(d3,"make that two, "+d4,d5)}if(v.B(d3,new A.aKC())){t=$.dqY()
t=t.b.test(d4)}else t=!1
if(t){c9.er=!0
return new B.J(d3,C.j,B.I(x.a))}d=B.aF(v.b4(d3,new A.aKD()))
a0=c9.hY
if(a0!=null&&d!=null){t=$.dqZ()
if(t.b.test(d4))return new B.J(d3,C.j,B.I(x.a))
c9.hY=null
t=$.dqK()
if(t.b.test(d4)){v=a0.a
i=d2.b1(d3,"put that in a new category "+v,d5)
t=d.c
if(t.toLowerCase()===v.toLowerCase()||t.length===0)d.c=a0.b
return i}}if(d!=null)t=d.x!=null&&d.w!=null
else t=!0
a1=t?d0:$.dqT().q(d4)
if(a1!=null){t=a1.b[1]
t.toString
c9.hY=new B.b(t,d.c)}a2=B.aF(d3)
t=!1
if(w>0)if(a2!=null)if(a2.e)if(!(a2.x!=null&&a2.w!=null))if(!v.B(d3,new A.aKE()))if(C.e.T(a2.a,100)===0){t=B.c("^\\W*\\d\\d\\W*$",!0,!1,!1)
t=t.b.test(d4)}if(t){t=B.c("\\d+",!0,!1,!1).q(d4).b[0]
t.toString
a3=B.as(t,d0)
f=Math.abs(a2.a)
if(w===2||Math.abs(a3*100-f)*4>f){a2.bw(f+a3)
return new B.J(d3,C.j,B.aO([a2],x.a))}}a4=c9.fU
a5=c9.fs
a6=c9.dD
c9.fU=null
c9.dD=c9.fs=!1
if(v.gaJ(d3)){t=$.dr7()
t=t.b.test(d4)}else t=!1
if(t){t=B.d([],x.u)
for(v=v.gH(d3);v.k();)t.push(v.gv().e)
i=d2.b1(d3,d4,d5)
c9.fU=t
return i}t=!1
if(a4!=null)if(a4.length===v.gu(d3)){s=$.lu()
if(!s.b.test(d4)){t=$.dqP()
t=!t.b.test(d4)}}if(t){a7=new A.aKr(a4)
t=B.d([],x.R)
for(s=v.gH(d3);s.k();)t.push(s.gv().aY())
s="delete "+d4
i=d2.b1(a7.$1(t),s,d5)
t=i.c
if(t.gaJ(t)&&J.dn(i.b))return d2.b1(a7.$1(d3),s,d5)}if(a6){t=$.d7P()
t=t.b.test(d4)}else t=!1
if(t)return new B.J(d3,C.j,B.I(x.a))
if(v.gaJ(d3)){t=$.drh()
t=t.b.test(d4)}else t=!1
c9.dD=t
if(a5||v.B(d3,new A.aKF())){t=$.qd()
t=t.b.test(d4)}else t=!1
if(t)return d2.b1(d3,"no, "+d4,d5)
a8=c9.oF
c9.oF=!1
a9=c9.Cj
c9.Cj=null
if(v.B(d3,new A.aKG())){t=$.dr1()
if(t.b.test(d4)){c9.oF=!0
return new B.J(d3,C.j,B.I(x.a))}if(a8){t=$.dqH()
t=t.b.test(d4)}else t=!1
if(t)return new B.J(d3,C.j,B.I(x.a))
b0=$.dr9().q(d4)
if(b0!=null){v=b0.b
t=v[1]
t.toString
v=v[2]
v.toString
c9.Cj=new B.b(t,v)
return new B.J(d3,C.j,B.I(x.a))}if(a9!=null){n=d4.toLowerCase()
b1=a9.a
f=C.c.j(n,b1.toLowerCase())
b2=a9.b
e=C.c.j(n,b2.toLowerCase())
b1=f?b1:b2
b3=B.aF(v.b4(d3,new A.aKH(a9)))
t=!1
if(f!==e)if(b3!=null){t=$.lu()
t=!t.b.test(d4)}if(t){if(A.PN(b3,b1))return new B.J(d3,C.j,B.I(x.a))
b4=d2.k7(b1)
b5=b4.a
b6=b4.b
b3.db=null
b3.db=b3.aY()
b3.c=A.lC(b6==null?b1:b6)
if(b5!=null)b3.fH(b5)
return new B.J(d3,C.j,B.aO([b3],x.a))}}}if(v.gaJ(d3)){t=$.a3P()
t=t.b.test(d4)}else t=!1
if(t){c9.bD=d4
return new B.J(d3,C.j,B.I(x.a))}b7=c9.bD
c9.bD=""
t=b7.length!==0
if(t){s=$.az0()
s=s.b.test(d4)}else s=!1
if(s){c9.bD=b7
return new B.J(d3,C.j,B.I(x.a))}s=$.a3P()
if(s.b.test(b7)){s=$.qd()
s=s.b.test(d4)&&v.gG(d3).c.length!==0}else s=!1
if(s){i=d2.b1(C.j,v.gG(d3).c+" "+d4+" "+C.c.F(b7,B.c("and|then",!0,!1,!1),""),d5)
v=x.a
t=B.x(d3,v)
s=i.b
C.b.C(t,s)
return new B.J(t,s,B.I(v))}b8=c9.dc
s=B.c("^\\W*(?:(?:no|nope|sorry|oh|wait|oops|hm+|that's|that was|it's|that is|is|was|the amount|the category|the price|the shop|not right|wrong|not correct|incorrect)\\W*)+$",!1,!1,!1)
c9.dc=s.b.test(d4)&&v.gaJ(d3)
b9=A.d2(d4)
if(b8){s=$.qd()
s=s.b.test(d4)}else s=!1
if(s)return d2.b1(d3,"no, "+d4,d5)
if(b8&&!C.b.B(b9.a,new A.aKv())&&d2.f3(d4)){c9.fs=!0
return d2.b1(d3,"no, "+d4,d5)}c0=$.dqL().q(d4)
if(c0!=null){v=c0.b
t=v[1]
t.toString
i=d2.b1(d3,t,d5)
v=v[2]
v.toString
c9.bD=v
return i}s=$.d7N()
if(s.b.test(b7)){s=B.c("^\\W*[$\xa3\u20ac]?\\d",!0,!1,!1)
s=s.b.test(d4)}else s=!1
if(s){i=d2.b1(d3,b7+" "+d4,d5)
c1=B.aF(d3)
for(v=J.a_(i.b),t=c1!=null;v.k();){s=v.gv()
r=!1
if(t){p=c1.d
c2=s.d
c3=p.a
c4=c2.a
if(c3<=c4)p=c3===c4&&p.b>c2.b
else p=!0
if(p){r=Date.now()
r=B.dI(c2)===B.dI(new B.Z(r,0,!1))}}if(r){r=Date.now()
s.d=new B.Z(r,0,!1)}}return i}if(t)if(!v.B(d3,new A.aKw())){t=$.qd()
s=!0
if(!t.b.test(d4)){t=$.drj()
if(!t.b.test(d4))t=C.b.B(b9.a,new A.aKx())&&C.b.aS(b9.a,new A.aKy())
else t=s}else t=s}else t=!1
else t=!1
if(t)return d2.b1(d3,b7+" "+d4,d5)
if(v.gaJ(d3)){q=$.dqW().q(d4)
if(q!=null){v=q.b[1]
v.toString
return d2.b1(d3,"no, "+C.c.Y(v),d5)}}c5=B.aF(d3)
t=c5!=null
s=!1
if(t)if(c5.e){r=c5.db
if(r!=null)if(r.a!==c5.a){r=$.qd()
if(r.b.test(d4)){s=E.pe(d2.b1(C.j,d4,d5).b)
s=s==null?d0:Math.abs(s.a)
s=s===Math.abs(c5.a)}}}if(s)return new B.J(d3,C.j,B.I(x.a))
s=!1
if(t)if(c5.e)if(!(c5.x!=null&&c5.w!=null))if(c5.c.length!==0){t=$.qd()
if(t.b.test(d4)){t=B.c("^\\W*(?:and|for)\\b",!1,!1,!1)
t=!t.b.test(d4)}else t=s}else t=s
else t=s
else t=s
else t=s
if(t){c6=E.pe(d2.b1(C.j,d4,d5).b)
f=Math.abs(c5.a)
e=c6==null?d0:Math.abs(c6.a)
if(e==null)e=0
if(e!==0&&e!==f&&Math.abs(f-e)*4<=f)return d2.b1(d3,"no, "+d4,d5)}c7=$.drp().q(d4)
if(c7!=null){v=c7.b
t=v[1]
t.toString
f=c9.Mx(d2,d3,t,d5)
v=v[2]
v.toString
e=d2.b1(f.a,v,d5)
v=B.bv(f.c,x.a)
v.C(0,e.c)
return new B.J(e.a,f.b,v)}c8=A.e7M(d2,d4,d5)
i=d2.b1(d3,d4,d5)
if(c8!=null){c9.bD=". "+c8
return i}if(b8){t=i.c
t=t.gaJ(t)&&!C.b.B(b9.a,new A.aKz())}else t=!1
if(t)c9.fs=!0
t=!1
if(v.gaJ(d3))if(J.dn(i.b)){s=i.c
if(s.ga7(s)){t=B.c("^\\W*(?:and |plus |with )*(?:a |the )?tip\\W*$",!1,!1,!1)
t=t.b.test(d4)}}if(t)c9.bD="add a tip of"
else{if(J.dn(i.b)){t=i.c
t=t.ga7(t)&&d2.f3(d4)}else t=!1
if(t)c9.bD=v.ga7(d3)?d4:". "+d4}return i}}
A.ty.prototype={
a2(){return"K."+this.b}}
A.bD.prototype={
glR(){var w,v=this,u=v.a
A:{if(D.an===u||D.c1===u||D.fz===u){w=v.c
break A}if(D.a4===u){w=v.e
w=w!=null&&!v.f?B.e(w):"$"+v.d
break A}if(D.e0===u){w="^"
break A}if(D.j6===u){w="%"
break A}if(D.yQ===u){w="@"
break A}if(D.e1===u){w="*"
break A}w=null}return w}}
A.qu.prototype={
gc6(){var w=this.a
return new B.ar(w,new A.aHF(),B.B(w).i("ar<1,j>")).ad(0," ")},
bZ(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
for(w=x.F,v=x.t,u=x.S,t=0;;){s=B.d([],v)
for(r=g.a,q=r.length,p=0,o="";p<r.length;r.length===q||(0,B.p)(r),++p){n=r[p]
if(o.length!==0)o+=" "
s.push(o.length)
o+=n.glR()}m=o.charCodeAt(0)==0?o:o
l=m.length
if(t>l)return
k=B.a4(d.tb(0,m,t))
if(k==null)return
r=k.b
q=r.index
t=q+r[0].length
if(t===q){++t
continue}j=C.b.dt(s,new A.aHD(k))
if(j<0)return
r=g.a
q=r.length
i=j
for(;;){if(!(i<q&&s[i]<t))break;++i}h=j===i?null:e.$2(k,C.b.b7(r,j,i))
if(h==null)continue
r=B.x(C.b.b7(g.a,0,j),w)
C.b.C(r,h)
C.b.C(r,C.b.dL(g.a,i))
g.a=r
t=j<s.length?s[j]+J.rK(h,0,new A.aHE(),u):l}}}
A.p8.prototype={}
var z=a.updateTypes(["t(bD)","A<bD>(cM,A<bD>)","A<bD>?(cM,A<bD>)","t(qw)","j(bD)","t(EB)","j(e4)","A<bD>(l,A<bD>)","t(A<bD>)","A<bD>?(l,l,A<bD>[l?])","A<bD>(eg,l,A<bD>{start:Z?})","A<bD>?(j,A<bD>[l])","l(bD,bD)","A<bD>?(bD,Z)","p8?()","bD?(cM,A<bD>,j?{own!t})","r(A<bD>,A<bD>)","r(A<bD>)","r(A<bD>,l,l)","fh(bD)","A<bD>?(t(aR))","bD(bD,l)","l(bD)","j?(j)","ey(ey,qw)","r(bD)","l(l,bD)","bD(l)","bP<j,p8>()","p8()","j(j)","t(j)"])
A.cGU.prototype={
$1(d){var w=this.a
return C.e.a8(B.eo(B.M(w),B.V(w),B.ac(w),0,0,0,0,0).du(B.eo(B.M(d),B.V(d),B.ac(d),0,0,0,0,0)).a,864e8)},
$S:94}
A.cHk.prototype={
$2(d,e){return B.d([new A.bD(D.e0,new B.ar(e,new A.cHl(),B.B(e).i("ar<1,j>")).ad(0," "),"",0,null,!1,!1,d,null,!1,null,!1)],x.U)},
$S:z+7}
A.cHl.prototype={
$1(d){return d.b},
$S:z+4}
A.cGV.prototype={
$2(d,e){return this.a.$2(2,e)},
$S:z+1}
A.cGW.prototype={
$2(d,e){return this.a.$2(1,e)},
$S:z+1}
A.cGX.prototype={
$2(d,e){return this.a.$2(0,e)},
$S:z+1}
A.cH7.prototype={
$2(d,e){var w,v=this,u=d.b,t=u[1]
if(t==="a few")return v.a.$2(0,e)
t=t
t.toString
t=B.b4(t,null)
w=t==null?D.XJ.h(0,u[1]):t
if(w==null)w=1
u=u[2]
t=u
t.toString
if(C.c.ae(t,"month")){u=v.c
return v.a.$2(v.b.$1(A.ry(B.M(u),B.V(u)-w,B.ac(u))),e)}u=u
u.toString
u=C.c.ae(u,"week")?w*7:w
return v.a.$2(u,e)},
$S:z+1}
A.cHa.prototype={
$2(d,e){var w,v,u=d.b,t=D.kS.h(0,u[2])
t.toString
w=C.e.T(B.dI(this.a)-t,7)
u=u[1]
u.toString
v=B.as(u,null)
u=w===0?7:w
return this.b.$2(u+(v-1)*7,e)},
$S:z+1}
A.cHb.prototype={
$2(d,e){var w,v=d.b,u=v[1]
if(u==null){v=v[2]
v.toString}else v=u
w=A.Ap(v)
if(w==null)v=null
else{v=this.c
v=this.a.$2(this.b.$1(A.ry(B.M(v),B.V(v)-1,w)),e)}return v},
$S:z+2}
A.cHc.prototype={
$2(d,e){var w=d.b,v=w[1]
w=D.kS.h(0,v==null?w[2]:v)
w.toString
return this.a.$2(B.dI(this.b)-w+7,e)},
$S:z+1}
A.cHd.prototype={
$2(d,e){return this.a.$2(7,e)},
$S:z+1}
A.cHe.prototype={
$2(d,e){return this.a.$2(-2,e)},
$S:z+1}
A.cHf.prototype={
$2(d,e){return this.a.$2(-1,e)},
$S:z+1}
A.cHg.prototype={
$2(d,e){var w=d.b,v=w[1]
w=D.kS.h(0,v==null?w[2]:v)
w.toString
return this.a.$2(B.dI(this.b)-w-7,e)},
$S:z+1}
A.cGY.prototype={
$2(d,e){var w,v=D.kS.h(0,d.b[1])
v.toString
w=C.e.T(v-B.dI(this.a),7)
v=w===0?-7:-w
return this.b.$2(v,e)},
$S:z+1}
A.cGZ.prototype={
$2(d,e){return this.a.$2(-7,e)},
$S:z+1}
A.cH_.prototype={
$2(d,e){return this.a.$2(0,e)},
$S:z+1}
A.cH0.prototype={
$1(d){return d.x!=null},
$S:z+0}
A.cHj.prototype={
$1(d){var w=this.a,v=C.b.br(w.a,C.b.gE(d))
return v<1||!D.f15.j(0,w.a[v-1].c)},
$S:z+8}
A.cH1.prototype={
$2(d,e){var w,v=this
if(v.a.$1(e)){w=v.d
w=v.b.$2(v.c.$1(A.ry(B.M(w),B.V(w)-1,B.ac(w))),e)}else w=null
return w},
$S:z+2}
A.cH2.prototype={
$2(d,e){var w,v,u,t,s,r=this,q=d.b,p=D.hk.h(0,q[2])
p.toString
w=r.a
v=p>B.V(w)?1:0
u=B.M(w)-v
q=q[1]
v=q
t=v==null?null:v[0]
A:{if("m"===t){q=B.al(u,p,15,0,0,0,0)
break A}if(("l"===t||"e"===t)&&q!=="early"){q=B.al(u,p+1,0,0,0,0,0)
break A}q=B.al(u,p,1,0,0,0,0)
break A}s=r.b.$1(q)
return r.c.$1(e)&&s>=0&&s<92?r.d.$2(s,e):null},
$S:z+2}
A.cH3.prototype={
$2(d,e){var w=d.b,v=w[1]
v.toString
v=B.b4(v,null)
if(v==null)v=1
w=w[2]
w.toString
w=C.c.ae(w,"w")?7:1
return this.a.$2(-v*w,e)},
$S:z+1}
A.cH4.prototype={
$2(d,e){var w,v=D.kS.h(0,d.b[1])
v.toString
w=C.e.T(B.dI(this.a)-v,7)
v=w===0?7:w
return this.b.$2(v,e)},
$S:z+1}
A.cHh.prototype={
$4(d,e,f,g){var w,v,u,t,s,r=this
if(d<1||d>31||e<1||e>12)return null
w=r.a
v=new A.cHi(w)
u=g==null
t=A.ry(u?B.M(r.b):g,e,d)
if(u){u=r.b
s=A.ry(B.M(u)+1,e,d)
if(v.$1(s)<=31)t=s
else if(v.$1(t)>60)t=A.ry(B.M(u)-1,e,d)}return r.c.$2(w.$1(t),f)},
$3(d,e,f){return this.$4(d,e,f,null)},
$S:z+9}
A.cHi.prototype={
$1(d){return J.a4m(this.a.$1(d))},
$S:94}
A.cH5.prototype={
$2(d,e){var w,v=d.b,u=v[1]
u.toString
w=A.Ap(u)
if(w==null)v=null
else{u=D.hk.h(0,v[2])
u.toString
v=v[3]
v=this.a.$4(w,u,e,B.b4(v==null?"":v,null))}return v},
$S:z+2}
A.cH6.prototype={
$2(d,e){var w,v=d.b,u=v[2]
u.toString
w=A.Ap(u)
if(w==null)v=null
else{u=D.hk.h(0,v[1])
u.toString
v=v[3]
v=this.a.$4(w,u,e,B.b4(v==null?"":v,null))}return v},
$S:z+2}
A.cH8.prototype={
$2(d,e){var w=d.b,v=w[1]
v.toString
v=B.as(v,null)
w=D.hk.h(0,w[2])
w.toString
return this.a.$3(v,w,e)},
$S:z+2}
A.cH9.prototype={
$2(d,e){var w,v,u=d.b[1]
u.toString
w=A.Ap(u)
if(w==null)return null
u=this.a
v=A.ry(B.M(u),B.V(u),w)
if(v.e7(u))v=A.ry(B.M(u),B.V(u)-1,w)
return this.b.$2(this.c.$1(v),e)},
$S:z+2}
A.cBs.prototype={
$4$start(d,e,f,g){var w=new B.ar(f,new A.cBx(),B.B(f).i("ar<1,j>")).ad(0," "),v=g==null,u=v?this.a:g
return B.d([new A.bD(D.j6,w,"",0,null,!1,!1,0,new B.fh(d,e,u,null,!v),!1,null,!1)],x.U)},
$3(d,e,f){return this.$4$start(d,e,f,null)},
$S:z+10}
A.cBx.prototype={
$1(d){return d.b},
$S:z+4}
A.cBC.prototype={
$1(d){var w=this.a,v=D.kS.h(0,C.c.F(d,B.c("s$",!0,!1,!1),""))
v.toString
return w.fn(B.cu(C.e.T(v-B.dI(w),7),0,0,0,0,0).a)},
$S:150}
A.cBI.prototype={
$2(d,e){var w=this.a,v=A.ry(B.M(w),d,e)
return v.dJ(w)?A.ry(B.M(w)+1,d,e):v},
$S:493}
A.czO.prototype={
$2(d,e){return B.d([new A.bD(D.j6,new B.ar(e,new A.czB(),B.B(e).i("ar<1,j>")).ad(0," "),"",0,null,!1,!1,0,null,!0,null,!1)],x.U)},
$S:z+1}
A.czB.prototype={
$1(d){return d.b},
$S:z+4}
A.cBj.prototype={
$3(d,e,f){var w=A.Ap(d)
return w==null?null:this.a.$4$start(C.aA,f,e,A.d6o(this.b,w))},
$2(d,e){return this.$3(d,e,1)},
$S:z+11}
A.czP.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$2(w,e)},
$S:z+2}
A.czQ.prototype={
$2(d,e){return this.a.$2("31",e)},
$S:z+2}
A.cA0.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$2(w,e)},
$S:z+2}
A.cAb.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$2(w,e)},
$S:z+2}
A.cAm.prototype={
$2(d,e){var w=d.b,v=w[2]
v.toString
w=w[1]
w.toString
return this.a.$3(v,e,B.as(w,null))},
$S:z+2}
A.cAx.prototype={
$2(d,e){var w=d.b,v=D.hk.h(0,w[1])
v.toString
w=w[2]
if(w==null)w=1
else{w=w
w.toString
w=A.Ap(w)
if(w==null)w=1}return this.a.$4$start(C.bv,1,e,this.b.$2(v,w))},
$S:z+1}
A.cAI.prototype={
$2(d,e){var w,v=d.b,u=v[2]
if(u==null)u=v[4]
u=D.hk.h(0,u==null?v[5]:u)
u.toString
w=v[1]
if(w==null)w=v[3]
if(w==null){v=v[6]
v.toString}else v=w
v=A.Ap(v)
if(v==null)v=1
return this.a.$4$start(C.bv,1,e,this.b.$2(u,v))},
$S:z+1}
A.cAT.prototype={
$2(d,e){var w,v,u=d.b
if(u[2]!=null)w=2
else{v=u[1]
if(v==null)w=1
else{v=v
v.toString
v=B.b4(v,null)
if(v==null)v=2
w=v}}u=u[3]
u.toString
return this.a.$4$start(C.aP,w,e,this.b.$1(u))},
$S:z+1}
A.cB3.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$4$start(C.aP,1,e,this.b.$1(w))},
$S:z+1}
A.cBB.prototype={
$1(d){var w
switch(d[0]){case"d":w=C.ea
break
case"w":w=C.aP
break
case"m":w=C.aA
break
default:w=C.bv
break}return w},
$S:1327}
A.cBd.prototype={
$2(d,e){var w,v=d.b,u=v[2]
u.toString
u=this.b.$1(u)
w=v[1]
w.toString
w=B.b4(w,null)
if(w==null){v=D.XJ.h(0,v[1])
v.toString}else v=w
return this.a.$3(u,v,e)},
$S:z+1}
A.czR.prototype={
$2(d,e){this.a.bZ(B.c("(?<![^ ])(?:"+(this.b+"(?:"+d+")")+")(?![^ ])",!0,!1,!1),new A.czA(this.c,e))},
$S:151}
A.czA.prototype={
$2(d,e){var w=this.b
return this.a.$3(w.a,w.b,e)},
$S:z+1}
A.czS.prototype={
$2(d,e){var w,v,u=null,t=d.b[1]
t.toString
w=A.Ap(t)
v=C.b.gE(e).x
if(w==null||v==null||v.e)return u
return B.d([new A.bD(D.j6,C.b.gE(e).b,"",0,u,!1,!1,0,new B.fh(v.a,v.b,A.d6o(this.a,w),u,!0),!1,u,!1)],x.U)},
$S:z+2}
A.czT.prototype={
$2(d,e){var w,v,u,t=x.U,s=B.d([],t)
for(w=e.length,v=0;v<e.length;e.length===w||(0,B.p)(e),++v){u=e[v]
if(u.x!=null)s.push(u)}if(s.length===0)return B.d([C.b.gE(e)],t)
C.b.cf(s,new A.czz())
return B.d([C.b.gE(s)],t)},
$S:z+1}
A.czz.prototype={
$2(d,e){var w=e.x.e?1:0
return w-(d.x.e?1:0)},
$S:z+12}
A.cBe.prototype={
$2(d,e){var w=d.x
if(w==null)return null
return B.d([new A.bD(D.j6,d.b,"",0,null,!1,!1,0,new B.fh(w.a,w.b,w.c,e,w.e),!1,null,!1)],x.U)},
$S:z+13}
A.czU.prototype={
$2(d,e){var w,v=d.b,u=D.hk.h(0,v[1])
u.toString
v=v[2]
w=B.b4(v==null?"":v,null)
if(w==null){v=this.a
w=u<B.V(v)?B.M(v)+1:B.M(v)}return this.b.$2(C.b.gE(e),B.al(w,u+1,0,0,0,0,0))},
$S:z+2}
A.czV.prototype={
$2(d,e){var w=C.b.gE(e),v=d.b[1]
v.toString
return this.a.$2(w,B.al(B.as(v,null),12,31,0,0,0,0))},
$S:z+2}
A.czW.prototype={
$2(d,e){var w,v,u=d.b,t=u[1]
t.toString
w=B.as(t,null)
t=C.b.gE(e).x
v=t==null?null:t.c
if(v==null)v=this.a
t=C.b.gE(e)
switch(u[2]){case"weeks":u=v.fn(B.cu(7*w-1,0,0,0,0,0).a)
break
case"years":u=B.al(B.M(v)+w,B.V(v),B.ac(v)-1,0,0,0,0)
break
default:u=B.al(B.M(v),B.V(v)+w,B.ac(v)-1,0,0,0,0)
break}return this.b.$2(t,u)},
$S:z+2}
A.cHn.prototype={
$1(d){return d.a!==D.an},
$S:z+0}
A.cHo.prototype={
$1(d){return d.c},
$S:z+4}
A.cHp.prototype={
$1(d){return d.b},
$S:z+4}
A.cuG.prototype={
$0(){var w,v,u,t,s,r,q
for(w=$.dX0(),v=w.length,u=this.a,t=u.length,s=0;s<w.length;w.length===v||(0,B.p)(w),++s){r=w[s]
q=r.a
if(Math.abs(q.length-t)<=1&&q[0]===u[0]&&A.dmy(q,u))return r.b}return null},
$S:z+14}
A.aIK.prototype={
$1(d){return!d.r},
$S:6}
A.aIW.prototype={
$1(d){return A.y0(d)===this.a},
$S:3}
A.aIX.prototype={
$1(d){return A.y0(d)===this.a},
$S:3}
A.aIY.prototype={
$1(d){return d.length>3&&C.c.j(this.a," "+A.y0(d)+" ")},
$S:3}
A.aIN.prototype={
$1(d){return this.a.gEx().h(0,d.a)===A.y0(this.b.c)},
$S:6}
A.aIO.prototype={
$1(d){return d.c.b.test(this.a.c)},
$S:z+5}
A.aIP.prototype={
$1(d){var w=A.d1t(this.a.b)
return d.b.b.test(w)},
$S:z+5}
A.aIQ.prototype={
$1(d){return d.c.b.test(this.a.c)},
$S:z+5}
A.aIR.prototype={
$1(d){return!d.e.c},
$S:z+3}
A.aIS.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aIU.prototype={
$1(d){return J.q(B.a4(d.e.a),"eat")},
$S:z+3}
A.aIV.prototype={
$1(d){return J.q(B.a4(d.e.a),"food")},
$S:z+3}
A.aIT.prototype={
$1(d){return d.a===D.an&&$.e3q().j(0,d.c)},
$S:z+0}
A.aIL.prototype={
$1(d){return J.q(B.a4(d.e.a),"gifts")},
$S:z+3}
A.aIM.prototype={
$1(d){var w=d.c
return!D.f0S.j(0,w)&&!D.f_B.j(0,w)},
$S:z+3}
A.cHr.prototype={
$1(d){var w,v=B.d([],x.t)
for(w=1;w<=d.ga63();++w)v.push(w)
return new B.i9(d.a64(v),x.X).ha(0)},
$S:0}
A.cHs.prototype={
$1(d){return B.e(d.h(0,1))+B.e(d.h(0,2))},
$S:0}
A.cHt.prototype={
$1(d){return"0."+B.e(d.h(0,1))},
$S:0}
A.cHu.prototype={
$1(d){return B.e(d.h(0,1))+".0"+B.e(d.h(0,2))},
$S:0}
A.cHv.prototype={
$1(d){return B.e(d.h(0,1))+this.a.a},
$S:0}
A.aJ_.prototype={
$2(d,e){return e.length-d.length},
$S:61}
A.aJ6.prototype={
$1(d){var w,v,u,t,s
if(d.h(0,2)==null&&d.h(0,3)==null){w=d.h(0,0)
w.toString
return w}if($.ayY().h(0,d.h(0,4).toLowerCase())!=null){w=d.h(0,4)
w.toString
w=!E.FD(w)}else w=!0
if(w){w=d.h(0,0)
w.toString
return w}v=d.h(0,3)==null?0:A.def(d.h(0,3))
u=d.h(0,5)==null?0:A.def(d.h(0,5))
if(v==null||u==null){w=d.h(0,0)
w.toString
return w}if(d.h(0,2)==null)t=0
else if(d.h(0,1).toLowerCase()==="a")t=1
else{w=D.qI.h(0,d.h(0,1).toLowerCase())
w.toString
t=w}s=u===0?"":" "+C.c.bK(B.e(u),2,"0")
return""+(t*100+v)+" "+B.e(d.h(0,4))+s},
$S:0}
A.aJ7.prototype={
$1(d){return B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.aJd.prototype={
$3(d,e,f){var w,v,u=$.ayZ().h(0,f.toLowerCase())
u.toString
w=A.ded(e)
this.a.push(new B.b(w,u))
v=$.dqz()
if(v.b.test(f)){u=d.h(0,0)
u.toString}else u=A.dee(w,u)
return u},
$S:1329}
A.aJ8.prototype={
$1(d){var w,v=d.h(0,2)
v.toString
w=d.h(0,1)
w.toString
return this.a.$3(d,v,w)},
$S:0}
A.aJ9.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
w=d.h(0,2)
w.toString
return this.a.$3(d,v,w)},
$S:0}
A.aJa.prototype={
$1(d){var w,v,u,t=d.h(0,2).toLowerCase(),s=A.d1v(t)
s.toString
if(!E.FD(t)){s=d.h(0,0)
s.toString
return s}w=!1
if(s==="GBP")if(C.c.ae(t,"pound")){w=$.dqA()
v=C.c.aa(this.a.a,d.gbp())
w=w.b.test(v)}if(w){s=d.h(0,0)
s.toString
return s}w=d.h(0,1)
w.toString
w=A.ded(w)
v=d.h(0,3)
v=B.b4(v==null?"":v,null)
u=w+(v==null?0:v)
this.b.push(new B.b(u,s))
if($.ayY().ag(t)||d.h(0,3)!=null)s=A.dee(u,s)
else{s=d.h(0,0)
s.toString}return s},
$S:0}
A.aJb.prototype={
$1(d){var w=d.h(0,1)
w.toString
this.a.push(new B.b(B.as(w,null),"CHF"))
return B.e(d.h(0,1))+" cents"},
$S:0}
A.aJc.prototype={
$1(d){var w=E.xl(d.b),v=$.o3
if(v.length===0)v=$.hp
return w.a===v},
$S:116}
A.aJ3.prototype={
$1(d){var w=this.a
return d.a===w.a&&d.c===w.c&&d.x==w.x},
$S:2}
A.aJ4.prototype={
$1(d){return d.a===Math.abs(this.a.a)},
$S:116}
A.aJ5.prototype={
$1(d){return d.b},
$S:1330}
A.aJ0.prototype={
$1(d){return d.a===this.a},
$S:116}
A.aJ1.prototype={
$1(d){return d.ch==null},
$S:2}
A.aJ2.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:37}
A.caa.prototype={
$1(d){var w=this.a
return A.Ab(w.a,w.b,d,w.d).j1()},
$S:1331}
A.ca8.prototype={
$1(d){return this.a.fo(C.b.iX(A.d2(d).a,new A.ca9()),D.ct)},
$S:71}
A.ca9.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.cab.prototype={
$1(d){return C.h.az(d/100,2)},
$S:38}
A.ca4.prototype={
$1(d){var w,v=A.d2(d)
A.a3r(v,this.a.d,!1)
w=v.a
w=B.a4(new B.o(w,new A.ca5(),B.B(w).i("o<1>")))
return w==null?null:w.w},
$S:218}
A.ca5.prototype={
$1(d){return d.a===D.e0},
$S:z+0}
A.ca3.prototype={
$3(d,e,f){var w,v,u,t,s=this.b.$1(e)
if(s==null)s=0
w=this.a
v=w.grk()
u=d.d
t=C.e.a8(v.du(B.al(B.M(u),B.V(u),B.ac(u),0,0,0,0)).a,864e8)
if(s===7&&t>0&&t<7)s=0
v=d.aY()
v.db=null
v.p8(s,w.d)
f.push(v)},
$S:1332}
A.ca1.prototype={
$1(d){return d.e},
$S:2}
A.ca6.prototype={
$1(d){return A.dk(A.d2(d).a).length!==0},
$S:3}
A.ca7.prototype={
$1(d){var w,v=B.d([],x.s)
for(w=this.a,w=J.a_(A.Ab(w.a,B.d([],x.R),d,w.d).j1().b);w.k();)v.push(w.gv().c)
return v},
$S:259}
A.ca2.prototype={
$1(d){var w=d.b
return w.length!==0&&this.a[d.a]===w},
$S:116}
A.caX.prototype={
$1(d){return this.a.fo(C.b.iX(A.d2(d).a,new A.caY()),D.ct)},
$S:71}
A.caY.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.caM.prototype={
$1(d){return d!==this.a&&d.e},
$S:2}
A.caN.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.caR.prototype={
$1(d){return J.bQ(d,new A.caT()).cd(0,0,new A.caU(),x.S)},
$S:111}
A.caT.prototype={
$1(d){return d.e},
$S:2}
A.caU.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:37}
A.c8R.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.c8S.prototype={
$1(d){var w=d.b
return"both "+B.e(w[1])+", both "+B.e(w[2])},
$S:0}
A.cb_.prototype={
$1(d){return d.e},
$S:2}
A.cb0.prototype={
$1(d){return B.e(d.h(0,1))+", "},
$S:0}
A.cb1.prototype={
$1(d){var w=d.b
return B.e(w[1])+B.e(w[2])+" on the "+B.e(w[3])+" of every month"},
$S:0}
A.cb2.prototype={
$1(d){return d.e},
$S:2}
A.cb3.prototype={
$1(d){return!d.at&&d.y==this.a.y},
$S:2}
A.c7I.prototype={
$1(d){return d.e},
$S:2}
A.c7J.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.c90.prototype={
$2(d,e){return B.d([],x.U)},
$S:z+1}
A.c91.prototype={
$2(d,e){return B.d([C.b.kZ(e,new A.c8Z())],x.U)},
$S:z+1}
A.c8Z.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.c92.prototype={
$2(d,e){return B.d([],x.U)},
$S:z+1}
A.c94.prototype={
$2(d,e){var w=B.c("\\b(?:between|by|into|among)$",!0,!1,!1),v=C.c.Y(C.c.S(this.a.gc6(),0,d.b.index))
return w.b.test(v)?null:B.d([],x.U)},
$S:z+2}
A.c95.prototype={
$2(d,e){return B.d([],x.U)},
$S:z+1}
A.c96.prototype={
$2(d,e){var w
if(!C.b.gG(e).f){w=d.b[1]
w.toString
w=B.as(w,null)>12}else w=!0
return w?null:B.d([],x.U)},
$S:z+2}
A.c97.prototype={
$2(d,e){var w,v,u,t=null,s=this.a,r=s.a
if(new B.o(r,new A.c8U(),B.B(r).i("o<1>")).gu(0)<=1||C.b.gG(e).f||C.b.gG(e).a!==D.a4)return t
r=s.a
if(!B.bg(r,C.b.br(r,C.b.gG(e))+1,t,B.B(r).c).B(0,new A.c8V())){r=C.b.gG(e).e
r=(r==null?0:r)>99}else r=!1
if(r)return t
if(C.b.gE(e).c==="bus"||C.b.gE(e).c==="flight"){r=s.a
r=B.bg(r,C.b.br(r,C.b.gG(e))+1,t,B.B(r).c).a7o(0,new A.c8W())
w=B.x(r,r.$ti.i("v.E"))
if(C.b.B(w,new A.c8X())||A.dk(w).length!==0)return t
v=C.b.br(s.a,C.b.gE(e))
u=v>0?s.a[v-1]:t
if(u!=null){s=u.a
s=s===D.a4||s===D.c1||u.c==="and"}else s=!1
if(s)return t}s=new B.ar(e,new A.c8Y(),B.B(e).i("ar<1,j>")).ad(0," ")
if(A.MU(C.b.gE(e).c)!=null||C.b.gE(e).c==="iphone"||C.b.gE(e).c==="ps"||C.b.gE(e).c==="galaxy"||C.b.gE(e).c==="ipad")r=C.b.gE(e).c==="ps"?"playstation":C.b.gE(e).c
else r="number_name"
return B.d([A.p7(s,r)],x.U)},
$S:z+2}
A.c8U.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.c8V.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.c8W.prototype={
$1(d){return d.a!==D.a4},
$S:z+0}
A.c8X.prototype={
$1(d){return d.a===D.c1||d.c==="and"},
$S:z+0}
A.c8Y.prototype={
$1(d){return d.b},
$S:z+4}
A.c9y.prototype={
$2(d,e){var w,v,u=d.b,t=u[1]
t.toString
if($.jh().j(0,t)||!this.b.j(0,t))return null
if(!(J.dm(this.a.b,new A.c9w(t))||A.MU(t)!=null))return null
t=this.c
w=C.c.Y(C.c.aa(t.gc6(),d.gbp()))
v=C.c.Y(C.c.S(t.gc6(),0,u.index))
u=w.length===0
if(u&&v.length===0)return null
t=B.d([],x.U)
if(!u)t.push(D.aqb)
return t},
$S:z+2}
A.c9w.prototype={
$1(d){return d.e&&A.MC(d).j(0,this.a)},
$S:2}
A.c9X.prototype={
$2(d,e){var w,v,u,t,s,r,q=null,p=d.b[1]
p.toString
w=B.as(p,q)
v=C.b.kZ(e,new A.c9V())
if(w<2||w>30)return q
p=B.B(e).i("o<1>")
p=B.x(new B.o(e,new A.c9W(),p),p.i("v.E"))
p=B.d([new A.bD(D.a4,v.b,"",this.a.fo(v,p)*w,q,!0,!0,0,q,!1,q,!1)],x.U)
for(u=e.length,t=0;t<e.length;e.length===u||(0,B.p)(e),++t){s=e[t]
if(s.a===D.an){r=B.c("^(?:at|for|each|apiece)$",!0,!1,!1)
r=!r.b.test(s.c)}else r=!1
if(r)p.push(s)}return p},
$S:z+2}
A.c9V.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.c9W.prototype={
$1(d){return d.a===D.an},
$S:z+0}
A.c9Y.prototype={
$2(d,e){return B.d([C.b.gE(e)],x.U)},
$S:z+1}
A.c9Z.prototype={
$2(d,e){var w,v,u=null,t=d.b,s=t[1]
if(s==null){t=t[3]
t.toString}else t=s
w=B.as(t,u)
v=C.b.kZ(e,new A.c9U())
return B.d([new A.bD(D.a4,v.b,"",this.a.fo(v,D.ct)*w,u,!0,!0,0,u,!1,u,!1)],x.U)},
$S:z+1}
A.c9U.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.ca_.prototype={
$1(d){var w,v
if(d.a===D.an){w=d.c
v=$.jh().j(0,w)
w=!v&&C.c.bL(w,"s")}else w=!1
return w},
$S:z+0}
A.ca0.prototype={
$1(d){return J.q(B.a4(d.e.a),"eat")},
$S:z+3}
A.c9j.prototype={
$1(d){return d.e},
$S:2}
A.c9k.prototype={
$2(d,e){var w=null,v=d.b,u=B.bg(e,e.length-v[1].split(" ").length,w,B.B(e).c),t=new B.ar(u,new A.c9c(),u.$ti.i("ar<aP.E,j>")).ad(0," ")
if($.jh().j(0,v[1])||C.b.B(e,new A.c9d()))v=w
else{v=v[1]
v.toString
v=B.d([new A.bD(D.e1,t,v,0,w,!1,!1,0,w,!1,w,!0)],x.U)}return v},
$S:z+2}
A.c9c.prototype={
$1(d){return d.b},
$S:z+4}
A.c9d.prototype={
$1(d){return d.a!==D.an},
$S:z+0}
A.c9l.prototype={
$2(d,e){return B.d([D.aq8],x.U)},
$S:z+1}
A.c9s.prototype={
$4$own(d,e,f,g){var w,v,u=null,t=C.c.F(C.c.Y(f==null?"":f),B.c("^(?:a|an|the|my|our|new) ",!0,!1,!1),""),s=B.c("^(?:a|an|the|my|this|that|one)$",!0,!1,!1)
if(s.b.test(t))return u
w=new B.ar(e,new A.c9u(),B.B(e).i("ar<1,j>")).ad(0," ")
s=t.length
if(s!==0){v=C.c.nF(w.toLowerCase(),t)
if(v>=0)t=C.c.S(w,v,v+s)}return new A.bD(D.e1,t,t,0,u,!1,!1,0,u,!1,u,g)},
$S:z+15}
A.c9u.prototype={
$1(d){return d.b},
$S:z+4}
A.c9f.prototype={
$2(d,e){var w,v,u,t=d.b,s=C.c.p_(C.c.S(e,0,t.index)),r=C.c.aa(e,d.gbp()),q=B.c("\\d",!0,!1,!1),p=q.b.test(s)
q=B.c("\\b(?:and|also|then|\\.|please)$",!0,!1,!1)
if(!q.b.test(s)){q=B.c("^(?:and|also|then|i|can|could|please|create|make|add)\\b",!0,!1,!1)
w=t[0]
w.toString
v=q.b.test(w)}else v=!0
q=!1
if(p)if(v){w=B.c("\\d",!0,!1,!1)
if(!w.b.test(r)){w=B.c("^ (?:for (?:it|that|this|them)|and put)",!0,!1,!1)
if(!w.b.test(r)){w=B.c(" for (?:it|that|this|them)\\b",!0,!1,!1)
u=t[0]
u.toString
if(!w.b.test(u)){q=B.c("^(?:in|into|under|to|with|as)\\b",!0,!1,!1)
t=t[0]
t.toString
t=!q.b.test(t)}else t=q}else t=q}else t=q}else t=q
else t=q
return t},
$S:496}
A.c9h.prototype={
$2(d,e){var w=this.a
return w.bZ(d,new A.c9i(w,e,this.b,this.c))},
$S:1334}
A.c9i.prototype={
$2(d,e){var w,v,u,t=this,s=null,r=t.a.gc6(),q=d.b,p=q[t.b],o=t.c.$2(d,r),n=p==null?s:B.d(C.c.Y(p).split(" "),x.s)
if(n==null)n=C.p
w=!1
if(n.length===2){v=d.gbp()
u=q.index
q=q[0]
if(v===u+q.length){q=q
q.toString
q=C.c.p_(q)
p.toString
if(C.c.bL(q,C.c.Y(p)))if(A.MU(n[1])!=null){q=B.c("\\d",!0,!1,!1)
u=C.c.S(r,0,u)
if(q.b.test(u)){q=B.c("^ ?\\$?\\d",!0,!1,!1)
w=C.c.aa(r,d.gbp())
q=q.b.test(w)}else q=w}else q=w
else q=w}else q=w}else q=w
if(q)return B.d([new A.bD(D.e1,e[e.length-2].b,n[0],0,s,!1,!1,0,s,!1,s,!1),C.b.gG(e)],x.U)
q=B.d([],x.U)
w=t.d.$4$own(d,e,p,o)
if(w!=null)q.push(w)
return q},
$S:z+1}
A.c9m.prototype={
$2(d,e){var w=B.d([],x.U),v=d.b,u=v[1]
v=u==null?v[2]:u
v=this.a.$4$own(d,e,v,!1)
if(v!=null)w.push(v)
return w},
$S:z+1}
A.c9n.prototype={
$2(d,e){return B.d([new A.bD(D.e1,C.b.gE(e).b,C.b.gE(e).c,0,null,!1,!1,0,null,!1,null,!1)],x.U)},
$S:z+1}
A.c9o.prototype={
$2(d,e){return B.d([],x.U)},
$S:z+1}
A.c8J.prototype={
$2(d,e){return C.b.b7(e,0,e.length-1)},
$S:z+1}
A.c8K.prototype={
$2(d,e){var w,v,u=null,t=e.length
for(;;){if(t>0){w=B.c("^(?:it|was|that)$",!0,!1,!1)
v=e[t-1]
w=w.b.test(v.c)}else w=!1
if(!w)break;--t}if(t===0)return u
w=B.B(e).c
v=B.bg(e,0,B.d0(t,"count",x.S),w)
v=B.d([new A.bD(D.fz,new B.ar(v,new A.c8I(),v.$ti.i("ar<aP.E,j>")).ad(0," "),"!!",0,u,!1,!1,0,u,!1,u,!1)],x.U)
C.b.C(v,B.bg(e,t,u,w))
return v},
$S:z+2}
A.c8I.prototype={
$1(d){return d.b},
$S:z+4}
A.c8L.prototype={
$2(d,e){return B.d([new A.bD(D.fz,new B.ar(e,new A.c8H(),B.B(e).i("ar<1,j>")).ad(0," "),"!",0,null,!1,!1,0,null,!1,null,!1)],x.U)},
$S:z+1}
A.c8H.prototype={
$1(d){return d.b},
$S:z+4}
A.c8M.prototype={
$2(d,e){return B.d([new A.bD(D.fz,"",C.b.B(e,new A.c8G())?"!!":"!",0,null,!1,!1,0,null,!1,null,!1)],x.U)},
$S:z+1}
A.c8G.prototype={
$1(d){return d.c==="!!"},
$S:z+0}
A.c8_.prototype={
$1(d){var w,v=d.c
if(this.a.j(0,v)){w=B.c("^(?:delete|remove|cancel|keep)$",!0,!1,!1)
v=!w.b.test(v)}else v=!1
return v},
$S:z+0}
A.c80.prototype={
$1(d){var w=d.a
return w===D.an||w===D.fz},
$S:z+0}
A.c81.prototype={
$1(d){var w,v=d.c
if(!this.a.j(0,v)){w=B.c("^(?:delete|remove|cancel|keep)$",!0,!1,!1)
v=w.b.test(v)}else v=!0
return v},
$S:z+0}
A.c8c.prototype={
$1(d){return d.glR()},
$S:z+4}
A.c8d.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.e1)if(w!==D.c1)w=w===D.an&&$.jh().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.c8e.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.c8f.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.c8h.prototype={
$1(d){var w=d.a
if(w!==D.e0)w=w===D.yQ&&!C.b.B(this.a,new A.c7Z())
else w=!0
return w},
$S:z+0}
A.c7Z.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.c8g.prototype={
$1(d){return d.a===D.c1},
$S:z+0}
A.c8i.prototype={
$1(d){return!d.e},
$S:2}
A.c9J.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.c9K.prototype={
$1(d){var w=$.d_P()
return!w.b.test(d.c)},
$S:z+0}
A.c9L.prototype={
$1(d){return d.z!=null||d.a===D.e1},
$S:z+0}
A.c9M.prototype={
$1(d){var w
if(d.a!==D.c1){w=d.c
w=w==="and"||w==="then"}else w=!0
return w},
$S:z+0}
A.c7M.prototype={
$1(d){return!C.b.j(this.a,d)},
$S:z+0}
A.c7N.prototype={
$1(d){return d.a===D.e1},
$S:z+0}
A.c7O.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.e0)if(w!==D.c1)w=w===D.an&&$.jh().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.c7Q.prototype={
$1(d){return d.a===D.e0},
$S:z+0}
A.c7R.prototype={
$1(d){return d.b.toLowerCase()===this.a.c},
$S:6}
A.c8T.prototype={
$1(d){return d==="and"||d==="&"?d:A.lC(d)},
$S:21}
A.cao.prototype={
$1(d){return d.a===D.e0},
$S:z+0}
A.cap.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.caq.prototype={
$1(d){return d.x!=null},
$S:z+0}
A.cad.prototype={
$1(d){return C.b.B(this.a,new A.cae(d))},
$S:18}
A.cae.prototype={
$1(d){var w=this.a,v=d.a
return w>v&&w<v+d.b},
$S:z+3}
A.caf.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=new A.cam(),j=k.$1(d),i=k.$1(e)
if(j+i===0)w=0+(C.b.B(d,new A.cag())||C.b.B(e,new A.cah())?2.5:4)
else w=0
v=A.dk(d)
u=A.dk(e)
if(v.length!==0&&u.length!==0){if(e.length!==0){t=$.a4f()
s=C.b.gE(e)
r=t.b.test(s.c)}else r=!1
t=C.b.B(v,new A.cai())
s=C.b.B(u,new A.caj())
if(r)t=t!==s?0.4:1.5
else t=3
w+=t}else if(j>0&&i>0){if(e.length!==0){t=$.a4f()
s=C.b.gE(e)
t=t.b.test(s.c)}else t=!1
w+=t?0.3:1.2}for(t=[v,u],s=t.length,q=0;q<s;++q)if(C.b.b4(t[q],new A.cak()).gu(0)>1)w+=1.5
for(t=[d,e],s=t.length,q=0;q<s;++q){p=t[q]
for(o=0;o<p.length;++o){n=p[o]
if(n.a!==D.c1){n=n.c
m=n==="and"||n==="then"}else m=!0
if(m&&k.$1(C.b.b7(p,0,o))>0&&k.$1(C.b.dL(p,o))>0){n=p[o].c
if(n===".")n=2
else n=n===","?0.9:0.7
w+=n}}}l=B.aF(new B.o(d,new A.cal(),B.B(d).i("o<1>")))
if(l!=null){t=$.d_W()
s=l.c
t=t.b.test(s)&&j===0&&i===0}else t=!1
return t?w+1:w},
$S:z+16}
A.cam.prototype={
$1(d){var w=A.vh(d).length
return w+(J.dm(d,new A.can())?1:0)},
$S:z+17}
A.can.prototype={
$1(d){return d.z!=null||d.a===D.e1},
$S:z+0}
A.cag.prototype={
$1(d){return d.a===D.e0},
$S:z+0}
A.cah.prototype={
$1(d){return d.a===D.e0},
$S:z+0}
A.cai.prototype={
$1(d){return d.e.c},
$S:z+3}
A.caj.prototype={
$1(d){return d.e.c},
$S:z+3}
A.cak.prototype={
$1(d){return d.e.c},
$S:z+3}
A.cal.prototype={
$1(d){return d.a!==D.c1},
$S:z+0}
A.cac.prototype={
$3(d,e,f){var w,v,u,t=this.a.$1(e+f)?6:0,s=f<d.length?d[f]:null,r=f>0,q=r?d[f-1]:null,p=s!=null
if(p)if(s.a!==D.c1){w=s.c
w=w==="and"||w==="then"||w==="also"||w==="plus"}else w=!0
else w=!1
if(w){w=s.c
if(w===".")w=2.5
else w=w===","?1.6:1.3
t-=w}w=!1
if(p)if(s.a===D.e1)w=(q==null?null:q.a)!==D.c1
if(w)t+=3
w=q!=null
if(w)v=q.a===D.c1||q.c==="and"
else v=!1
if(v)t+=0.4
if(p){v=B.c("^(?:i|we|then|got|bought|spent|paid|another)$",!0,!1,!1)
u=s.c
v=v.b.test(u)}else v=!1
if(v)t-=0.5
v=!1
if(f===0)if(d.length!==0){v=$.a4f()
u=C.b.gE(d)
v=v.b.test(u.c)}if(v)t+=2.5
if(w){v=$.a4f()
u=q.c
v=v.b.test(u)}else v=!1
if(v)t+=f===d.length?6:2
v=!1
if(r)if(w)if(q.a===D.an){w=B.c("^(?:a|an|the|my|some)$",!0,!1,!1)
v=q.c
w=w.b.test(v)}else w=v
else w=v
else w=v
if(w)t+=1.5
w=!1
if(p)if(r){w=$.a4f()
v=s.c
w=w.b.test(v)&&v!=="on"}if(w)t+=0.6
if(r&&p&&s.a===D.e0&&q.a!==D.c1)t+=0.5
r=d.length
w=!1
if(r!==0)if(f===r){r=$.d_W()
w=C.b.gG(d)
r=r.b.test(w.c)}else r=w
else r=w
if(r)t+=2.5
if(p){r=$.d_W()
p=s.c
r=r.b.test(p)&&f===d.length-1}else r=!1
return r?t+2.5:t},
$S:z+18}
A.c7Y.prototype={
$1(d){return Math.abs(Math.log(d/this.a)/2.302585092994046)},
$S:205}
A.c8r.prototype={
$1(d){return d.a===D.an},
$S:z+0}
A.c8s.prototype={
$1(d){return d.a===D.e0},
$S:z+0}
A.c8t.prototype={
$1(d){return d.x!=null},
$S:z+0}
A.c8y.prototype={
$1(d){var w=d.x
w.toString
return w},
$S:z+19}
A.c8z.prototype={
$1(d){return d.e},
$S:497}
A.c8A.prototype={
$1(d){return d.a===D.e1},
$S:z+0}
A.c8B.prototype={
$1(d){var w,v
if(!d.r){w=d.b
v=this.a.b[1]
v.toString
v=w.toLowerCase()===C.c.Y(v)
w=v}else w=!1
return w},
$S:6}
A.c8C.prototype={
$1(d){return d.y},
$S:z+0}
A.cau.prototype={
$1(d){return d.a!==D.c1},
$S:z+0}
A.cav.prototype={
$1(d){return d.b},
$S:z+4}
A.c9H.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.caH.prototype={
$1(d){return C.c.bb("@",C.c.S(this.a,0,d)).gu(0)},
$S:26}
A.caI.prototype={
$1(d){var w=B.c("(?:^| )(?:"+d+") @",!0,!1,!1).q(this.a)
return w==null?null:this.b[this.c.$1(w.gbp()-1)].a},
$S:80}
A.caK.prototype={
$1(d){var w,v=B.c("(?:^| )(?:"+d+") (?:my |the )?((?:revolut|monzo|starling|venmo|cash app|cashapp|zelle|wise|chase|n26|barclays|hsbc|lloyds|natwest|santander|halifax|nationwide|citi|citibank|wells fargo|capital one|bank of america|bofa|chime|ally|marcus|paypal|pay pal|klarna|apple pay|apple cash|google pay|skrill|bunq|vivid|piggy bank|[a-z]+ (?:account|card|fund)|savings|savings account|checking|credit card|cash))(?= |$)",!0,!1,!1).q(this.a)
if(v==null)w=null
else{w=v.b[1]
w.toString
w="missing:"+A.lC(w)}return w},
$S:80}
A.caw.prototype={
$1(d){return d.a===D.an},
$S:z+0}
A.cax.prototype={
$1(d){return d.a!==this.a},
$S:12}
A.cay.prototype={
$1(d){return d.a!==this.a.a},
$S:12}
A.caz.prototype={
$1(d){return d.a!==this.a},
$S:12}
A.caA.prototype={
$1(d){return d.a!==this.a},
$S:12}
A.bI9.prototype={
$1(d){return d.e},
$S:2}
A.bHx.prototype={
$2(d,e){return C.e.bl(Math.abs(d.a),Math.abs(e.a))},
$S:165}
A.bHy.prototype={
$1(d){var w=Math.abs(d.a),v=this.a
return w===v||C.e.a8(w,100)===v},
$S:2}
A.bHz.prototype={
$1(d){return d.x!=null&&d.w!=null},
$S:2}
A.bHA.prototype={
$2(d,e){return C.e.bl(e.length,d.length)},
$S:61}
A.bHB.prototype={
$1(d){return d.a===this.a.b&&!d.r},
$S:6}
A.bHC.prototype={
$2(d,e){return C.e.bl(d.a,e.a)},
$S:1336}
A.bHO.prototype={
$1(d){return d.Q},
$S:z+0}
A.bHP.prototype={
$1(d){return d.dy},
$S:2}
A.bHQ.prototype={
$1(d){return d.db!=null},
$S:2}
A.bI0.prototype={
$1(d){return d.a===D.an},
$S:z+0}
A.bI1.prototype={
$1(d){return d.b},
$S:z+4}
A.bI2.prototype={
$1(d){return d.db!=null&&d.dx!=null},
$S:2}
A.bI3.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.bI4.prototype={
$1(d){return d!==this.a},
$S:2}
A.bI5.prototype={
$1(d){return!C.b.j(this.a,d)},
$S:2}
A.bI6.prototype={
$1(d){return!C.b.j(this.a.a,d)},
$S:2}
A.bI7.prototype={
$1(d){return!d.e&&d.db!=null&&d.dx!=null},
$S:2}
A.bHR.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.bHw.prototype={
$1(d){var w=$.d_P()
return!w.b.test(d.c)},
$S:z+0}
A.bHa.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.bHb.prototype={
$1(d){return d.a===D.e0},
$S:z+0}
A.bHc.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.bHm.prototype={
$1(d){return d.a===D.j6},
$S:z+0}
A.bHn.prototype={
$1(d){return d.a===D.j6},
$S:z+0}
A.bHo.prototype={
$1(d){return d.a===D.e1},
$S:z+0}
A.bHp.prototype={
$1(d){return d.at},
$S:2}
A.bHq.prototype={
$1(d){return d.c},
$S:z+4}
A.bHr.prototype={
$1(d){return d.e.c},
$S:z+3}
A.bHs.prototype={
$1(d){return A.lC(d.c)},
$S:z+4}
A.bHK.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.bHL.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.bKz.prototype={
$2(d,e){var w,v=B.d([],x.U),u=d.b,t=u[1],s=["the",(t==null?u[2]:t)==="top"?"first":"last","one"],r=s.length,q=0
for(;q<r;++q){w=s[q]
v.push(A.p7(w,w))}return v},
$S:z+1}
A.bKA.prototype={
$1(d){return!d.e&&A.MC(d).j(0,this.a.b[1])},
$S:2}
A.bKB.prototype={
$1(d){return d.e},
$S:2}
A.bKM.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.bKU.prototype={
$1(d){return d.dy},
$S:2}
A.bL1.prototype={
$1(d){var w=this.a.t_(d)
return w==null?null:B.aF(w.a)},
$S:162}
A.bL3.prototype={
$1(d){var w=B.c("^(?:that|it|this|them|those)?$",!0,!1,!1),v=C.c.Y(d)
return w.b.test(v)},
$S:3}
A.bL0.prototype={
$2(d,e){this.a.pl(d)
J.rL(d,e)
this.b.r.C(0,d)
return!0},
$S:1337}
A.bKV.prototype={
$1(d){return d.c==="as"},
$S:z+0}
A.bKW.prototype={
$1(d){return d.bw(this.a)},
$S:9}
A.bL2.prototype={
$1(d){return this.a.fo(this.b,this.c.mw(d))},
$S:1338}
A.bKX.prototype={
$1(d){return d.bw(this.a.$1(d))},
$S:9}
A.bKY.prototype={
$1(d){var w=this
if(w.a)d.go=w.b-w.c
d.bw(w.b)},
$S:9}
A.bKZ.prototype={
$1(d){return d.bw(Math.abs(d.a)-this.a)},
$S:9}
A.bL_.prototype={
$1(d){return d.bw(Math.abs(d.a)-this.a)},
$S:9}
A.bKC.prototype={
$1(d){return d.a===D.an},
$S:z+0}
A.bKD.prototype={
$1(d){return d.bw(Math.abs(d.a)-this.a)},
$S:9}
A.bKE.prototype={
$1(d){return d.bw(Math.abs(d.a)+this.a)},
$S:9}
A.bKF.prototype={
$1(d){return d.bw(this.a.$1(d))},
$S:9}
A.bKG.prototype={
$1(d){var w=d.a,v=this.a.e
v.toString
return d.bw(Math.abs(w)*v)},
$S:9}
A.bKH.prototype={
$1(d){return d.bw(Math.abs(d.a)-this.a.fo(this.b,D.ct))},
$S:9}
A.bKI.prototype={
$1(d){var w=Math.abs(d.a),v=C.h.a6(w*this.a/100),u=this.b
if(u&&C.c.j(this.c,"tip"))d.go=v
d.bw(w+(u?v:-v))},
$S:9}
A.bKJ.prototype={
$1(d){return d.bw(C.h.a6(Math.abs(d.a)*(100-this.a)/100))},
$S:9}
A.bKK.prototype={
$1(d){return d.bw(Math.abs(d.a)*this.a)},
$S:9}
A.bKL.prototype={
$1(d){return d.bw(this.a.$1(d))},
$S:9}
A.bKN.prototype={
$1(d){var w=this.a
d.go=w-Math.abs(d.a)
d.bw(w)},
$S:9}
A.bKO.prototype={
$1(d){return d.bw(Math.abs(d.a)-this.a)},
$S:9}
A.bKP.prototype={
$1(d){return Math.abs(d.a)===this.a.fo(this.b[0],this.c.mw(d))},
$S:2}
A.bKQ.prototype={
$1(d){return d.bw(this.a.fo(this.b[1],this.c.mw(d)))},
$S:9}
A.bKR.prototype={
$1(d){return C.e.a8(Math.abs(d.a),100)===this.a[0].e},
$S:2}
A.bKS.prototype={
$1(d){var w=this.a[1].e
w.toString
return d.bw(w*100+C.e.T(Math.abs(d.a),100))},
$S:9}
A.bKT.prototype={
$1(d){var w=this.b.h(0,d)
w.toString
return d.bw(this.a.fo(w,this.c.mw(d)))},
$S:9}
A.bLv.prototype={
$1(d){var w,v=C.b.i0(this.a,d)
if(v<0||v>3)return null
w=D.PK[v]
return B.d([D.vo,A.p7(w,w),D.GQ],x.U)},
$S:z+20}
A.bLn.prototype={
$2(d,e){var w,v,u=d.b,t=u[1]
if(t==null){u=u[2]
u.toString}else u=t
w=A.d2(u)
u=this.a
A.a3r(w,u.d,!1)
t=w.a
t=B.a4(new B.o(t,new A.bLl(),B.B(t).i("o<1>")))
v=t==null?null:t.w
if(v==null)return null
return this.b.$1(new A.bLm(u,v))},
$S:z+2}
A.bLl.prototype={
$1(d){return d.a===D.e0},
$S:z+0}
A.bLm.prototype={
$1(d){var w=this.a.grk(),v=d.d
return C.e.a8(w.du(B.al(B.M(v),B.V(v),B.ac(v),0,0,0,0)).a,864e8)===this.b},
$S:2}
A.bLo.prototype={
$2(d,e){var w,v=d.b,u=v[1]
if(u==null){v=v[2]
v.toString}else v=u
w=this.a.a.ra(v)
return w==null?null:this.b.$1(new A.bLk(w))},
$S:z+2}
A.bLk.prototype={
$1(d){return d.ax===this.a},
$S:2}
A.bLp.prototype={
$1(d){return d.dx!=null},
$S:2}
A.bLq.prototype={
$1(d){return d.c==="the"},
$S:z+0}
A.bLr.prototype={
$2(d,e){return this.a.length===2?D.dlR:D.cNU},
$S:z+1}
A.bLs.prototype={
$2(d,e){return B.d([e[0],e[1],D.GP],x.U)},
$S:z+1}
A.bLt.prototype={
$2(d,e){var w=this.a,v=C.b.i0(w,new A.bLj(d)),u=v+(d.b[1]==="before"?-1:1)
if(v<0||u<0||u>=w.length||u>3)return null
w=D.PK[u]
return B.d([D.vo,A.p7(w,w),D.GQ],x.U)},
$S:z+2}
A.bLj.prototype={
$1(d){return A.MC(d).j(0,this.a.b[2])},
$S:2}
A.bLu.prototype={
$2(d,e){var w=C.b.i0(e,new A.bLi()),v=B.d([C.b.gE(e)],x.U)
C.b.C(v,C.b.dL(e,w))
v.push(D.GR)
C.b.C(v,C.b.b7(e,2,w))
return v},
$S:z+1}
A.bLi.prototype={
$1(d){var w=d.c
return w==="was"||w==="were"},
$S:z+0}
A.bKy.prototype={
$1(d){var w,v=d==null?null:this.a.t_(d),u=!1
if(v!=null)if(v.b==="ref"){w=v.a
if(w.length===1){u=C.b.gZ(w)
u=!(u.x!=null&&u.w!=null)}}return u?C.b.gZ(v.a):null},
$S:1339}
A.bKh.prototype={
$1(d){return d.e=!1},
$S:9}
A.bKi.prototype={
$1(d){return d.bw(C.h.eC(Math.abs(d.a)/100)*100)},
$S:9}
A.bKj.prototype={
$1(d){return d.e=!1},
$S:9}
A.bKq.prototype={
$1(d){return d.bw(d===this.a?this.b:this.c)},
$S:9}
A.bKr.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)&&Math.abs(d.a)===this.a.fo(this.b[0],this.c.mw(d))
else w=!1
return w},
$S:2}
A.bKs.prototype={
$1(d){return d.bw(this.a.fo(this.b[1],this.c.mw(d)))},
$S:9}
A.bKt.prototype={
$1(d){return d.bw(this.a.fo(this.b,this.c.mw(d)))},
$S:9}
A.bKu.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.bKv.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:37}
A.bKw.prototype={
$1(d){return d.bw(this.a)},
$S:9}
A.bKx.prototype={
$1(d){return d.bw(Math.abs(d.a)*this.a)},
$S:9}
A.bKk.prototype={
$1(d){return Math.abs(d.a)<=this.a},
$S:2}
A.bKl.prototype={
$1(d){var w=d.a,v=this.b
v=this.a?v:-v
return d.bw(Math.abs(w)+v)},
$S:9}
A.bKm.prototype={
$1(d){return d.bw(C.h.a6(Math.abs(d.a)/this.a))},
$S:9}
A.bKn.prototype={
$1(d){return d.bw(C.h.a6(Math.abs(d.a)/this.a))},
$S:9}
A.bKo.prototype={
$1(d){var w=this.a
d.go=w-this.b
d.bw(w)},
$S:9}
A.bKp.prototype={
$1(d){var w,v=this,u=B.c("\\btip\\b",!0,!1,!1)
if(u.b.test(v.a))d.go=v.b
u=d.a
w=v.b
if(v.c!=null)w=-w
d.bw(Math.abs(u)+w)},
$S:9}
A.bL4.prototype={
$1(d){return!(d.x!=null&&d.w!=null)},
$S:2}
A.bL5.prototype={
$1(d){d.fH(this.a.a)
d.y=null
return d},
$S:9}
A.bL6.prototype={
$1(d){var w=B.c("^(?:at|for|on|with)$",!0,!1,!1)
return w.b.test(d.c)},
$S:z+0}
A.bLa.prototype={
$1(d){return d.a===D.e0},
$S:z+0}
A.bLb.prototype={
$1(d){return d.e=!1},
$S:9}
A.bLc.prototype={
$1(d){return!(d.x!=null&&d.w!=null)},
$S:2}
A.bLd.prototype={
$1(d){return d.e=!1},
$S:9}
A.bLe.prototype={
$1(d){return d.e=!1},
$S:9}
A.bLf.prototype={
$1(d){return d.e=!1},
$S:9}
A.bLg.prototype={
$1(d){var w=this.a
d.z=w.z
d.d=w.d},
$S:9}
A.bLh.prototype={
$1(d){return!(d.x!=null&&d.w!=null)&&!d.at},
$S:2}
A.bL7.prototype={
$2(d,e){return d+e.a},
$S:37}
A.bL8.prototype={
$1(d){var w
if(d!==C.b.gE(this.a))d.e=!1
else{d.a=this.b
w=this.c
if(w.length!==0)d.c=A.lC(w)}},
$S:9}
A.bL9.prototype={
$1(d){return d.bw(d===this.a?this.b:this.c)},
$S:9}
A.bLN.prototype={
$2(d,e){return new A.bD(D.a4,d.b,"",e,null,!0,!0,0,null,!1,null,!1)},
$S:z+21}
A.bLO.prototype={
$1(d){var w=this.b.a,v=B.B(w).i("o<1>")
w=B.x(new B.o(w,new A.bLP(),v),v.i("v.E"))
return this.a.fo(d,w)},
$S:z+22}
A.bLP.prototype={
$1(d){return d.a===D.an},
$S:z+0}
A.bLB.prototype={
$2(d,e){return B.d([C.b.gE(e)],x.U)},
$S:z+1}
A.bLC.prototype={
$2(d,e){return B.d([C.b.gE(e)],x.U)},
$S:z+1}
A.bLD.prototype={
$2(d,e){var w,v=d.b[2]
v.toString
w=B.as(v,null)
return w>1&&!C.b.gG(e).f?B.d([this.a.$2(C.b.gE(e),this.b.$1(C.b.gE(e))*w)],x.U):null},
$S:z+2}
A.bLF.prototype={
$2(d,e){var w,v=this.a.$1(C.b.gE(e)),u=d.b,t=u[3]
t.toString
w=B.as(t,null)
t=C.b.gE(e)
return B.d([this.b.$2(t,C.h.a6(v*(u[2]==="plus"?100+w:100-w)/100))],x.U)},
$S:z+1}
A.bLG.prototype={
$2(d,e){var w=B.B(e).i("o<1>"),v=B.x(new B.o(e,new A.bLA(),w),w.i("v.E")),u=this.a.$1(C.b.gE(v))-this.b.fo(C.b.gG(v),D.ct)
return u>0?B.d([this.c.$2(C.b.gE(v),u)],x.U):null},
$S:z+2}
A.bLA.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.bLH.prototype={
$2(d,e){var w,v=B.B(e).i("o<1>"),u=B.x(new B.o(e,new A.bLz(),v),v.i("v.E"))
v=d.b[2]
v.toString
w=B.as(v,null)
return w>1?B.d([this.a.$2(C.b.gE(u),this.b.$1(C.b.gE(u))*w)],x.U):null},
$S:z+2}
A.bLz.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.bLI.prototype={
$2(d,e){var w=C.b.kZ(e,new A.bLy()),v=C.b.gE(e),u=this.b.fo(C.b.gE(e),D.ct),t=d.b[3]
t.toString
t=B.d([this.a.$2(v,u*B.as(t,null))],x.U)
if(w===C.b.gE(e))t.push(w)
return t},
$S:z+1}
A.bLy.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.bLJ.prototype={
$2(d,e){var w,v,u,t,s,r,q=d.b,p=q[1]
p.toString
w=B.as(p,null)
p=!0
if(w>=2)if(!C.b.gE(e).f){p=B.c("s ",!0,!1,!1)
v=q[2]
v.toString
p=!p.b.test(v)}if(p)return null
u=C.b.kZ(e,new A.bLx())
if(u!==C.b.gE(e)){p=B.c("\\b(?:and|for|from)\\b",!0,!1,!1)
q=q[2]
q.toString
q=p.b.test(q)}else q=!0
if(q)return null
q=B.d([],x.U)
for(p=C.b.b7(e,1,e.length-1),v=p.length,t=0;t<p.length;p.length===v||(0,B.p)(p),++t){s=p[t]
if(s.a===D.an){r=s.c
r=r!=="at"&&r!=="each"}else r=!1
if(r)q.push(s)}q.push(this.a.$2(u,this.b.$1(u)*w))
return q},
$S:z+2}
A.bLx.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.bLK.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.bLL.prototype={
$2(d,e){var w=B.c("\\bback\\b|\\bowes? me\\b",!0,!1,!1),v=d.b[0]
v.toString
if(!w.b.test(v))return null
this.a.a=C.b.kZ(e,new A.bLw())
return B.d([],x.U)},
$S:z+2}
A.bLw.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.bLM.prototype={
$2(d,e){var w=this,v=w.a.$1(C.b.gE(e))-w.b.fo(w.c,D.ct)
return v>0?B.d([w.d.$2(C.b.gE(e),v)],x.U):null},
$S:z+2}
A.bLE.prototype={
$2(d,e){return B.d([],x.U)},
$S:z+1}
A.aJY.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.aJZ.prototype={
$1(d){return d.a===D.an},
$S:z+0}
A.aK4.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.aJS.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m,l,k=B.d([],x.o),j=new A.aJT(B.I(x.N),k)
for(w=this.a.b,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u){t=w[u]
s=C.c.Y(t.b.toLowerCase())
j.$2(s,t)
j.$2(s+" account",t)
j.$2(s+" pot",t)
j.$2(s+" fund",t)
if(C.c.bL(s," account"))j.$2(C.c.S(s,0,s.length-8),t)
r=C.b.gE(s.split(" "))
if(B.ez(s," ",0)&&r.length>4)j.$2(r,t)
if(!B.ez(s," ",0)&&s.length>6)j.$2(C.c.S(s,0,3)+" "+C.c.aa(s,3),t)}for(u=0;u<6;++u){q={}
v=D.cEz[u]
q.a=null
p=v.a
q.a=v.b
for(o=w.length,n=p!=="",m=0;m<w.length;w.length===o||(0,B.p)(w),++m){t=w[m]
l=C.c.c0(t.b.toLowerCase(),B.c("[^\\w\xe4\xf6\xfc\xdf]+",!0,!1,!1))
if(n&&t.c===p||C.b.B(l,new A.aJQ(q))){for(o=J.a_(v.c);o.k();)j.$2(o.gv(),t)
break}}}C.b.cf(k,new A.aJR())
return k},
$S:498}
A.aJT.prototype={
$2(d,e){if(d.length>1&&this.a.D(0,d))this.b.push(new B.b(d,e))},
$S:272}
A.aJQ.prototype={
$1(d){return J.dm(this.a.a,new A.aJP(d))},
$S:3}
A.aJP.prototype={
$1(d){var w=this.a
return d.length<4?w===d:C.c.ae(w,d)},
$S:3}
A.aJR.prototype={
$2(d,e){return C.e.bl(e.a.length,d.a.length)},
$S:499}
A.aK_.prototype={
$1(d){return d.a==="konto"},
$S:12}
A.aK0.prototype={
$1(d){return d.d},
$S:12}
A.aJU.prototype={
$1(d){return d.a==="cash"},
$S:500}
A.aK5.prototype={
$1(d){return d.a==="savings"},
$S:500}
A.aK6.prototype={
$1(d){return!d.d},
$S:12}
A.aK2.prototype={
$1(d){var w=d.b,v=this.a.b
return w.toLowerCase()===v&&v.length>3},
$S:12}
A.aK3.prototype={
$2(d,e){var w,v=null,u=this.a,t=A.MU(u.b)!=null&&!D.f0Y.j(0,u.b),s=this.b,r=C.c.p_(C.c.S(s.gc6(),0,d.b.index))
if(t){w=B.c("(?:from|to|into|onto|out of|in|with|in my|to my|from my|the|for)$",!0,!1,!1)
w=!w.b.test(r)}else w=!1
if(w)return v
if(u.b==="account"){w=B.c("^ (?:fee|fees)",!0,!1,!1)
s=C.c.aa(s.gc6(),d.gbp())
s=w.b.test(s)}else s=!1
if(s)return v
return B.d([new A.bD(D.yQ,new B.ar(e,new A.aK1(),B.B(e).i("ar<1,j>")).ad(0," "),"",0,v,!1,!1,0,v,!1,u.a,!1)],x.U)},
$S:z+2}
A.aK1.prototype={
$1(d){return d.b},
$S:z+4}
A.aJV.prototype={
$1(d){return d.a===D.an},
$S:z+0}
A.aJW.prototype={
$1(d){return d.c},
$S:z+4}
A.aJX.prototype={
$1(d){return!d.r&&A.y0(d.b)===A.y0(this.a.c)},
$S:6}
A.aJN.prototype={
$1(d){var w=$.dqD()
return!w.b.test(d.c)},
$S:z+0}
A.aJO.prototype={
$1(d){return d.b},
$S:z+4}
A.bXj.prototype={
$1(d){var w=d.h(0,2)
if(w==null)w="loan"
return"paid back "+w+" "+B.e(d.h(0,1))},
$S:0}
A.bXk.prototype={
$1(d){return B.e(d.h(0,1))+" paid me back "+B.e(d.h(0,2))},
$S:0}
A.bXl.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bXw.prototype={
$1(d){return"refund bottles "+B.e(d.h(0,1))},
$S:0}
A.bXH.prototype={
$1(d){return"refund water bill "+B.e(d.h(0,1))},
$S:0}
A.bXS.prototype={
$1(d){return"earned "+B.e(d.h(0,1))+" babysitting"},
$S:0}
A.bY2.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bY3.prototype={
$1(d){var w=d.h(0,1)
w.toString
return A.dk(A.d2(w).a).length!==0?"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2)):""},
$S:0}
A.bY4.prototype={
$1(d){var w,v=$.d4A
if(v!=null)if(v!==""){w=d.h(0,2)
w.toString
w=!A.bXg(v,w)
v=w}else v=!1
else v=!0
return v?"refund "+B.e(d.h(0,2))+" "+B.e(d.h(0,1)):""},
$S:0}
A.bY5.prototype={
$1(d){return"refund "+B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.bY6.prototype={
$1(d){var w=d.h(0,1)==="class action"?"settlement":d.h(0,1)
return"refund from "+B.e(w)+" "+B.e(d.h(0,2))},
$S:0}
A.bXm.prototype={
$1(d){return"refund "+B.e(d.h(0,2))+" "+B.e(d.h(0,3))},
$S:0}
A.bXn.prototype={
$1(d){return"refund expenses "+B.e(d.h(0,1))},
$S:0}
A.bXo.prototype={
$1(d){var w=d.h(0,1)
if(w==null)w=d.h(0,3)
if(w==null)w=""
return"refund "+w+" "+B.e(d.h(0,2))},
$S:0}
A.bXp.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bXq.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bXr.prototype={
$1(d){return"cashback "+B.e(d.h(0,1))},
$S:0}
A.bXs.prototype={
$1(d){return"made "+B.e(d.h(0,1))+" in tips"},
$S:0}
A.bXt.prototype={
$1(d){return"earned "+B.e(d.h(0,2))},
$S:0}
A.bXu.prototype={
$1(d){return"sold "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bXv.prototype={
$1(d){return"sold "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bXx.prototype={
$1(d){return"sold "+B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.bXy.prototype={
$1(d){return B.e(d.h(0,1))+" gave me "+B.e(d.h(0,2))},
$S:0}
A.bXz.prototype={
$1(d){return"refund found "+B.e(d.h(0,1))},
$S:0}
A.bXA.prototype={
$1(d){var w,v=d.h(0,1)
if(v==null)v=d.h(0,3)
w=d.h(0,2)
if(w==null)w=d.h(0,4)
return"gave "+B.e(v)+" "+B.e(w)},
$S:0}
A.bXB.prototype={
$1(d){return"refund tax "+B.e(d.h(0,1))},
$S:0}
A.bXC.prototype={
$1(d){return"earned "+B.e(d.h(0,2))+" from "+B.e(d.h(0,1))},
$S:0}
A.bXD.prototype={
$1(d){return"earned "+B.e(d.h(0,2))+" from "+B.e(d.h(0,1))},
$S:0}
A.bXE.prototype={
$1(d){return"earned "+B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.bXF.prototype={
$1(d){return"sold "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bXG.prototype={
$1(d){return"refund "+B.e(d.h(0,2))+" "+B.e(d.h(0,3))},
$S:0}
A.bXI.prototype={
$1(d){return B.e(d.h(0,1))+" gave me "+B.e(d.h(0,2))},
$S:0}
A.bXJ.prototype={
$1(d){return B.e(d.h(0,2))+" gave me "+B.e(d.h(0,1))},
$S:0}
A.bXK.prototype={
$1(d){return"got "+B.e(d.h(0,1))+" for my birthday"},
$S:0}
A.bXL.prototype={
$1(d){return"received "+B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.bXM.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bXN.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
v=A.bx(v)
if(d.h(0,2)==null)w=0
else{w=d.h(0,2)
w.toString
w=A.bx(w)}return"refund rent deposit "+C.h.az(v-w,2)},
$S:0}
A.bXO.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bXP.prototype={
$1(d){var w,v=$.azr(),u=d.h(0,0)
u.toString
if(v.b.test(u)){v=d.h(0,2)
v.toString
v=A.bx(v)
u=d.h(0,3)
u.toString
u=v>A.bx(u)
v=u}else v=!1
if(v){v=d.h(0,1)
u=d.h(0,2)
u.toString
u=A.bx(u)
w=d.h(0,3)
w.toString
w=B.e(v)+" "+C.h.az(u-A.bx(w),2)
v=w}else{v=d.h(0,0)
v.toString}return v},
$S:0}
A.bXQ.prototype={
$1(d){var w=d.h(0,3)
if(w==null)w=d.h(0,1)
return"refund from "+B.e(w)+" "+B.e(d.h(0,2))},
$S:0}
A.bXR.prototype={
$1(d){var w=d.h(0,1)
w.toString
return"refund "+C.c.F(w,B.c(" (?:company|provider)",!1,!1,!1)," bill")+" "+B.e(d.h(0,2))},
$S:0}
A.bXT.prototype={
$1(d){return"received "+B.e(d.h(0,2))+" for "+B.e(d.h(0,1))},
$S:0}
A.bXU.prototype={
$1(d){return B.e(d.h(0,2))+" gave me "+B.e(d.h(0,1))},
$S:0}
A.bXV.prototype={
$1(d){return B.e(d.h(0,1))+" paid me back "+B.e(d.h(0,2))},
$S:0}
A.bXW.prototype={
$1(d){return"made "+B.e(d.h(0,1))+" in tips"},
$S:0}
A.bXX.prototype={
$1(d){return"earned "+B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.bXY.prototype={
$1(d){return"refund bottles "+B.e(d.h(0,1))},
$S:0}
A.bXZ.prototype={
$1(d){var w=d.h(0,2)
if(w==null)w=""
return"refund "+w+" "+B.e(d.h(0,1))},
$S:0}
A.bY_.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bY0.prototype={
$1(d){var w=B.c("\\b(?:back|returned|refunded|gave|sent)\\b",!1,!1,!1),v=d.h(0,0)
v.toString
if(w.b.test(v)){w=d.h(0,1)
w.toString
w=C.c.j(w,"down")?"payment":"rent deposit"
w="refund "+w+" "+B.e(d.h(0,2))}else{w=d.h(0,0)
w.toString}return w},
$S:0}
A.bY1.prototype={
$1(d){return B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bXh.prototype={
$1(d){var w=this.a
return C.b.B(d.e.a,w.gbc(w))},
$S:z+3}
A.bXi.prototype={
$1(d){return C.b.j(d.e.a,"tools")},
$S:z+3}
A.bXd.prototype={
$1(d){var w=B.aO(["food","eat","groceries"],x.N)
return C.b.B(d.e.a,w.gbc(w))},
$S:z+3}
A.bY7.prototype={
$1(d){var w,v=this.a.a
switch(v){case"$1 repair":v=B.e(d.b[1])+" repair"
break
case"$1|$2":v=d.b
w=v[2]
v=w==null?"":B.e(v[1])+" "+B.e(w)+" "
break
default:break}return v},
$S:0}
A.bY8.prototype={
$1(d){var w=$.d_R()
return w.b.test(d)&&A.dk(A.d2(d).a).length!==0},
$S:3}
A.bXe.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[3])+" minus "+B.e(w[2])},
$S:0}
A.bXf.prototype={
$1(d){d.toString
return A.bx(d)},
$S:1343}
A.bZs.prototype={
$1(d){return d.length!==0},
$S:3}
A.c1z.prototype={
$1(d){return!C.c.j(d.c.toLowerCase(),this.a)},
$S:2}
A.c1h.prototype={
$1(d){return d.b.toLowerCase()===this.a.toLowerCase()},
$S:6}
A.c2u.prototype={
$1(d){var w=B.c("[\\s,.]+",!1,!1,!1)
return C.c.Y(B.C(d,w," "))},
$S:21}
A.c2t.prototype={
$1(d){return this.a.$1(C.c.F(A.EM(d),$.daE(),""))},
$S:21}
A.c2s.prototype={
$2(d,e){var w,v=d.b,u=v[2]
u.toString
w=A.bx(u)-e
if(w>0&&e>0)v=B.e(v[1])+C.h.az(w,2)
else{v=v[0]
v.toString}return v},
$S:1344}
A.c1A.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.c1B.prototype={
$1(d){return B.e(d.b[1])+"water bill "},
$S:0}
A.c1C.prototype={
$1(d){var w=d.b
return B.e(w[1])+", "+B.e(w[2])+" "+B.e(w[3])},
$S:0}
A.c1D.prototype={
$1(d){var w=d.b,v=w[1]
if(v==null)v=""
return"birthday gift "+v+" "+B.e(w[2])},
$S:0}
A.c1E.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.c1F.prototype={
$1(d){return"I "+B.e(d.b[1])+" "},
$S:0}
A.c1G.prototype={
$1(d){var w=d.b
return"got "+B.e(w[1])+" from "+B.e(w[2])+", got "+B.e(w[3])+" from "+B.e(w[4])},
$S:0}
A.c1R.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])+", "+B.e(w[3])+" "+B.e(w[4])},
$S:0}
A.c21.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.c2c.prototype={
$1(d){var w=$.das(),v=d.b,u=v[1]
u.toString
if(w.b.test(u)){w=v[0]
w.toString}else w=B.e(v[1])+", "+B.e(v[2])
return w},
$S:0}
A.c2n.prototype={
$1(d){var w=d.b
return"refund from "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.c2o.prototype={
$1(d){var w=d.b
return"refund from "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.c2p.prototype={
$1(d){var w=d.b
return"paid "+B.e(w[2])+" for "+B.e(w[1])},
$S:0}
A.c2q.prototype={
$1(d){var w=d.b
return"refund "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.c2r.prototype={
$1(d){var w=d.b
return"got "+B.e(w[2])+" from "+B.e(w[1])},
$S:0}
A.c1H.prototype={
$1(d){var w=d.b
return B.e(w[1])+", "+B.e(w[2])},
$S:0}
A.c1I.prototype={
$1(d){var w=d.b
return"earned "+B.e(w[2])+" for "+B.e(w[1])},
$S:0}
A.c1J.prototype={
$1(d){var w=d.b,v=w[1]
if(v==null){v=w[2]
v.toString}if(A.bx(v)>=70){v=w[1]
if(v==null){v=w[2]
v.toString}v=A.bx(v)<=250}else v=!1
if(v){w=w[0]
w.toString
w=C.c.F(w,B.c("boots",!1,!1,!1),"pair of boots")}else{w=w[0]
w.toString}return w},
$S:0}
A.c1K.prototype={
$1(d){var w=d.b,v=w[1]
return"took "+B.e(v==null?w[2]:v)+" out of "},
$S:0}
A.c1L.prototype={
$1(d){var w=d.b
return B.e(w[1])+", "+B.e(w[2])},
$S:0}
A.c1M.prototype={
$1(d){var w,v=d.b,u=v[1]
u.toString
u=A.bx(u)
w=v[2]
w.toString
if(u>A.iY(w)){v=v[1]
v.toString}else{v=v[0]
v.toString}return v},
$S:0}
A.c1N.prototype={
$1(d){var w,v=d.b,u=v[2]
u.toString
u=A.bx(u)
w=v[1]
w.toString
if(u<A.bx(w))v=" "+B.e(v[2])
else{v=v[0]
v.toString}return v},
$S:0}
A.c1O.prototype={
$1(d){var w,v=d.b,u=v[2]
u.toString
u=A.bx(u)
w=v[1]
w.toString
if(u<A.bx(w))v=" "+B.e(v[2])
else{v=v[0]
v.toString}return v},
$S:0}
A.c1P.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.c1Q.prototype={
$1(d){var w=d.b
return"sold "+B.e(w[1])+" for "+B.e(w[2])},
$S:0}
A.c1S.prototype={
$1(d){var w=d.b,v=w[3]
return B.e(v)+" "+B.e(w[1])+", "+B.e(v)+" "+B.e(w[2])},
$S:0}
A.c1T.prototype={
$1(d){var w=d.b,v=w[1]
v.toString
if(A.dk(A.d2(v).a).length!==0){v=w[2]
v.toString
v=A.dk(A.d2(v).a).length!==0}else v=!1
if(v)w=B.e(w[1])+" "+B.e(w[3])+", "+B.e(w[2])+" "+B.e(w[4])
else{w=w[0]
w.toString}return w},
$S:0}
A.c1U.prototype={
$1(d){return"paid "+B.e(d.b[1])+" with tip"},
$S:0}
A.c1V.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.c1W.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.c1X.prototype={
$1(d){var w=d.b
return B.e(w[1])+" each for "+B.e(w[2])},
$S:0}
A.c1Y.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.c1Z.prototype={
$1(d){var w=d.b
return B.e(w[2])+" payment "+B.e(w[1])},
$S:0}
A.c2_.prototype={
$1(d){return"and "+B.e(d.b[1])+" too"},
$S:0}
A.c20.prototype={
$1(d){var w=d.b,v=w[1]
return B.e(v)+" "+B.e(w[2])+" in a new category "+B.e(v)},
$S:0}
A.c22.prototype={
$1(d){var w=d.b
return B.e(w[1])+" minus "+B.e(w[2])},
$S:0}
A.c23.prototype={
$1(d){var w,v=d.b,u=v[2]
u.toString
u=A.bx(u)
w=v[1]
w.toString
if(u>A.bx(w)){v=v[2]
v.toString}else{v=v[0]
v.toString}return v},
$S:0}
A.c24.prototype={
$1(d){return B.e(d.b[1])+" "},
$S:0}
A.c25.prototype={
$1(d){return"split it between "+B.e(d.b[1])},
$S:0}
A.c26.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.c27.prototype={
$1(d){var w=d.b[1]
return w==null?"":w},
$S:0}
A.c28.prototype={
$1(d){var w=d.h(0,1)
w.toString
return w},
$S:0}
A.c29.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.c2a.prototype={
$1(d){return B.e(d.b[1])+"at "},
$S:0}
A.c2b.prototype={
$1(d){return"that's "+B.e(d.b[1])},
$S:0}
A.c2d.prototype={
$1(d){var w=d.b,v=w[2],u=w[1]
return"gift for "+B.e(v)+" "+B.e(u)+", gift for "+B.e(w[3])+" "+B.e(u)},
$S:0}
A.c2e.prototype={
$1(d){var w=d.b,v=w[1]
return B.e(v)+" "+B.e(w[2])+", "+B.e(v)+" "+B.e(w[3])},
$S:0}
A.c2f.prototype={
$1(d){var w=d.b,v=w[1]
return B.e(v)+" "+B.e(w[2])+", "+B.e(v)+" "+B.e(w[3])},
$S:0}
A.c2g.prototype={
$1(d){var w=d.h(0,1)
w.toString
return C.h.az(A.bx(w)/2,2)},
$S:0}
A.c2h.prototype={
$1(d){return" "+B.e(d.b[1])},
$S:0}
A.c2i.prototype={
$1(d){var w=d.b[2]
w.toString
return w},
$S:0}
A.c2j.prototype={
$1(d){return"on "+B.e(d.b[1])+" "},
$S:0}
A.c2k.prototype={
$1(d){var w=d.b
return B.e(w[1])+" me back "+B.e(w[2])},
$S:0}
A.c2l.prototype={
$1(d){var w=d.b
return"refund for "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.c2m.prototype={
$1(d){var w=d.b,v=w[2]
w=w[1]
w.toString
return B.e(v)+" "+C.h.az(A.bx(w)/2,2)},
$S:0}
A.c1y.prototype={
$2(d,e){return d+" "+C.h.az(e,2)},
$S:1345}
A.c1x.prototype={
$1(d){var w=this.a
return w.gTI().j(0,d)?w.jd(d):null},
$S:80}
A.c1i.prototype={
$1(d){return C.c.Y(d).length!==0},
$S:3}
A.c1w.prototype={
$2(d,e){var w
d.db=null
d.db=d.aY()
d.bw(e)
w=this.a
w.bX=w.b0=w.bD=""
return new B.J(this.b,C.j,B.aO([d],x.a))},
$S:1346}
A.c1j.prototype={
$1(d){return d.e&&d.x!=null&&d.w!=null},
$S:2}
A.c1k.prototype={
$1(d){var w=this.a
return d.x===w||d.w===w},
$S:2}
A.c1m.prototype={
$1(d){return!d.e},
$S:2}
A.c1n.prototype={
$1(d){var w
if(d.length>2){w=this.a
w=d===w||d+"s"===w}else w=!1
return w},
$S:3}
A.c1o.prototype={
$1(d){return d.b===C.b.gE(this.a)+d.a},
$S:489}
A.c1p.prototype={
$1(d){return d.b.test(this.a)},
$S:88}
A.c1u.prototype={
$1(d){var w=this.a
return B.aF(new B.o(w,new A.c1v(C.c.Y(d).toLowerCase()),B.B(w).i("o<1>")))},
$S:162}
A.c1v.prototype={
$1(d){var w=d.c,v=this.a
return w.toLowerCase()===v||C.b.j(B.d(w.toLowerCase().split(" "),x.s),v)},
$S:2}
A.c1q.prototype={
$1(d){return Math.abs(d.a)===this.a},
$S:2}
A.c1r.prototype={
$1(d){return d.y!=null},
$S:2}
A.c1s.prototype={
$1(d){return d.y},
$S:451}
A.c1t.prototype={
$1(d){return d.toLowerCase()===this.a.b[2].toLowerCase()},
$S:3}
A.c1l.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:37}
A.c39.prototype={
$1(d){return d.b.test(this.a)},
$S:88}
A.c3i.prototype={
$1(d){return this.a[d.a].e&&!d.b.e},
$S:28}
A.c3j.prototype={
$1(d){return d.a},
$S:1347}
A.c3k.prototype={
$2(d,e){return e},
$S:19}
A.c2z.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.c2V.prototype={
$1(d){var w=B.c("[^\\d.]",!1,!1,!1)
w=B.dp(B.C(d,w,""))
return w==null?0:w},
$S:65}
A.c2C.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)&&!d.at
else w=!1
return w},
$S:2}
A.c2D.prototype={
$1(d){return d<J.aG(this.a)},
$S:18}
A.c2E.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:37}
A.c2N.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.c2A.prototype={
$1(d){var w,v,u,t=B.d([],x.R)
for(w=J.a_(this.a);w.k();){v=w.gv()
if(v.e)u=!(v.x!=null&&v.w!=null)&&v.c.toLowerCase()===d
else u=!1
if(u)t.push(v)}return t},
$S:1348}
A.c2B.prototype={
$2(d,e){var w,v,u
for(w=d.length,v=0;v<d.length;d.length===w||(0,B.p)(d),++v){u=d[v]
u.db=null
u.db=u.aY()
e.$1(u)}w=this.a
w.bX=w.b0=w.bD=""
return new B.J(this.b,C.j,B.bv(d,x.a))},
$S:1349}
A.c2O.prototype={
$1(d){return d.d=this.a},
$S:9}
A.c2P.prototype={
$1(d){return d.e},
$S:2}
A.c2Q.prototype={
$1(d){return d.fH(this.a)},
$S:9}
A.c2R.prototype={
$1(d){return d.e=!1},
$S:9}
A.c2S.prototype={
$1(d){return d.bw(C.h.a6(Math.abs(d.a)/2))},
$S:9}
A.c2T.prototype={
$1(d){return d.bw(this.a)},
$S:9}
A.c2W.prototype={
$1(d){var w=B.d((""+d).split(""),x.s)
C.b.he(w)
return C.b.ha(w)},
$S:38}
A.c2U.prototype={
$1(d){var w=this.a
return d.bw((C.e.T(w,10)*10+C.e.a8(w,10))*100+C.e.T(this.b,100))},
$S:9}
A.c2F.prototype={
$1(d){return d.bw(C.h.a6(Math.abs(d.a)/2))},
$S:9}
A.c2G.prototype={
$1(d){return d.fH(this.a)},
$S:9}
A.c2H.prototype={
$1(d){var w=this.a.b[2]
w.toString
return d.as=A.lC(w)},
$S:9}
A.c2I.prototype={
$1(d){return d.e=!1},
$S:9}
A.c2J.prototype={
$1(d){return d.c.length!==0},
$S:2}
A.c2K.prototype={
$1(d){var w=!1
if(d.e)if(d.c.length!==0){w=this.a.b[1]
w.toString
w=A.EN(d,w)===Math.abs(d.a)}return w},
$S:2}
A.c2L.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.c2M.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.c3n.prototype={
$1(d){return C.b.B(this.a,new A.c3o(d))},
$S:3}
A.c3o.prototype={
$1(d){return d.c.toLowerCase()===this.a.toLowerCase()},
$S:2}
A.c3l.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.c3m.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.c3e.prototype={
$1(d){return B.e(d.b[1])+" everything except"},
$S:0}
A.c3f.prototype={
$1(d){return d.e},
$S:2}
A.c3g.prototype={
$1(d){return d.a===0},
$S:z+3}
A.c3h.prototype={
$1(d){return d.e},
$S:2}
A.c2X.prototype={
$0(){var w,v,u,t,s,r,q,p=B.d([],x.R)
for(w=B.bm(this.a,0,x.a),v=J.a_(w.a),w=w.b,u=new B.bT(v,w),t=this.b;u.k();){s=u.c
s=s>=0?new B.b(w+s,v.gv()):B.a5(B.b_())
r=s.a
q=s.b
p.push(A.BD(q,t.kW[r])?q:t.kW[r])}return p},
$S:241}
A.c2Y.prototype={
$1(d){return A.PN(d,this.a)},
$S:2}
A.c2Z.prototype={
$1(d){return d.e},
$S:2}
A.c3_.prototype={
$1(d){return A.PN(d,this.a)},
$S:2}
A.c3a.prototype={
$1(d){return d.length>2},
$S:3}
A.c3b.prototype={
$1(d){var w=this.a
return C.b.B(C.c.c0(d.c.toLowerCase(),B.c("[^a-z&]+",!1,!1,!1)),w.gbc(w))},
$S:2}
A.c3c.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.c3d.prototype={
$1(d){return d.e},
$S:2}
A.c37.prototype={
$1(d){return C.c.Y(C.c.F(d,B.c("^(?:the|my) ",!1,!1,!1),""))},
$S:21}
A.c38.prototype={
$1(d){return d.length!==0},
$S:3}
A.c36.prototype={
$1(d){return C.b.B(this.a,new A.c35(d))},
$S:3}
A.c35.prototype={
$1(d){return d.c.toLowerCase()===this.a},
$S:2}
A.c31.prototype={
$3(d,e,f){var w,v=d.z,u=v==null?null:v.c
if(u==null){v=this.a
u=B.al(B.M(v),B.V(v),B.ac(v),0,0,0,0)}d.bw(C.h.a6(e/f))
v=B.al(B.M(u),B.V(u)+f,B.ac(u)-1,0,0,0,0)
w=d.z
w=w==null?null:w.e
d.z=new B.fh(C.aA,1,u,v,w===!0)},
$S:1350}
A.c30.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.c34.prototype={
$1(d){var w,v=this.a
v.db=null
v.db=v.aY()
v.bw(Math.abs(v.a)*d)
w=this.b
w.bX=w.b0=w.bD=""
return new B.J(this.c,C.j,B.aO([v],x.a))},
$S:471}
A.c32.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.c33.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.ccZ.prototype={
$1(d){var w=d.b
return B.e(w[2])+" my share is "+B.e(w[3])},
$S:0}
A.cd_.prototype={
$1(d){var w=this.a,v=w.a,u=d.h(0,0)
u.toString
w.a=v+(" "+C.c.Y(u))
return" "},
$S:0}
A.cc1.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.c=A.bx(C.c.F(w,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cc2.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.c=A.bx(C.c.F(w,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cc3.prototype={
$1(d){return this.a.ay=!0},
$S:10}
A.cce.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.cx=A.bx(C.c.F(w,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.ccp.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
return w.y=v*(1-A.bx(C.c.F(u,B.c("[.,]+$",!1,!1,!1),""))/100)},
$S:10}
A.ccA.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
return w.y=v*(1-A.bx(C.c.F(u,B.c("[.,]+$",!1,!1,!1),""))/100)},
$S:10}
A.ccL.prototype={
$1(d){var w,v,u=this.a
if(u.c==null){w=d.b
v=w[0]
v.toString
if(C.c.bL(v,"off")){v=B.c("\\d",!1,!1,!1)
w=C.c.S(u.b,0,w.index)
w=v.b.test(w)}else w=!1}else w=!0
if(w)u.y*=0.5},
$S:10}
A.ccU.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
return w.y=v*(1+A.bx(C.c.F(u,B.c("[.,]+$",!1,!1,!1),""))/100)},
$S:10}
A.ccV.prototype={
$1(d){var w=this.a,v=w.y,u=D.kP.h(0,d.b[1])
u.toString
w.y=v*(1-1/u)},
$S:10}
A.ccW.prototype={
$1(d){var w=this.a
w.y*=0.6666666666666666
w.as=!0},
$S:10}
A.ccX.prototype={
$1(d){var w=this.a,v=w.w,u=d.b,t=u[1]
u=t==null?u[2]:t
u.toString
return w.w=v+A.bx(C.c.F(u,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cc4.prototype={
$1(d){},
$S:10}
A.cc5.prototype={
$1(d){var w=this.a,v=w.r,u=d.b[1]
u.toString
return w.r=v+A.bx(C.c.F(u,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cc6.prototype={
$1(d){var w=this.a,v=w.r,u=d.b[1]
u.toString
return w.r=v+A.bx(C.c.F(u,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cc7.prototype={
$1(d){var w=this.a,v=w.r,u=d.b[1]
u.toString
return w.r=v+A.bx(C.c.F(u,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cc8.prototype={
$1(d){var w=this.a,v=d.b,u=v[1]
u.toString
w.e=A.bx(C.c.F(u,B.c("[.,]+$",!1,!1,!1),""))
v=v[2]
v.toString
w.f=A.bx(C.c.F(v,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cc9.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.f=A.bx(C.c.F(w,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cca.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.f=A.bx(C.c.F(w,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.ccb.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.e=A.bx(C.c.F(w,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.ccc.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.e=A.bx(C.c.F(w,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.ccd.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bx(C.c.F(u,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.ccf.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bx(C.c.F(u,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.ccg.prototype={
$1(d){var w,v=B.c("^(?:and |but )?every",!1,!1,!1),u=d.b,t=u[0]
t.toString
w=v.b.test(t)
v=this.a
t=v.y
if(w){u=D.kP.h(0,u[1])
u.toString
u=1/u}else{u=D.kP.h(0,u[1])
u.toString
u=1-1/u}v.y=t*u
v.as=!0},
$S:10}
A.cch.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
w.y=v*(1-A.bx(C.c.F(u,B.c("[.,]+$",!1,!1,!1),""))/100)
w.as=!0},
$S:10}
A.cci.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
w.y=v*(A.bx(C.c.F(u,B.c("[.,]+$",!1,!1,!1),""))/100)
w.as=!0},
$S:10}
A.ccj.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bx(C.c.F(u,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cck.prototype={
$1(d){var w,v=this.a,u=v.x,t=this.b.b[1]
t.toString
t=A.iY(C.c.Y(t))
w=d.b[1]
w.toString
v.x=u+t*A.bx(C.c.F(w,B.c("[.,]+$",!1,!1,!1),""))
v.ax=!0},
$S:10}
A.ccl.prototype={
$1(d){},
$S:10}
A.ccm.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bx(C.c.F(u,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.ccn.prototype={
$1(d){var w=this.a,v=w.x,u=d.b,t=u[1]
u=t==null?u[2]:t
u.toString
return w.x=v+2*A.bx(C.c.F(u,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cco.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bx(C.c.F(u,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.ccq.prototype={
$1(d){var w,v,u,t=this,s="[.,]+$",r=d.b,q=r[2]
if(q==null||q==="each")w=1
else{q=q
q.toString
w=A.iY(C.c.Y(q))}if(r[2]==="each"){q=r[3]
q.toString
t.a.d=A.bx(C.c.F(q,B.c(s,!1,!1,!1),""))
w=0}else{q=!1
if(w>1){v=r[4]
u=v
u.toString
if(!C.c.j(u,"each")){q=v
q.toString
q=!C.c.j(q,"apiece")}}if(q)w=1}q=B.c("^\\W*(?:and |but )?every\\w+(?: else)? (?:paid|pays)(?! me)",!1,!1,!1)
v=r[0]
v.toString
if(q.b.test(v)){r=r[3]
r.toString
t.a.d=A.bx(C.c.F(r,B.c(s,!1,!1,!1),""))
return}q=B.c("^\\W*(?:and |but )?every",!1,!1,!1)
v=r[0]
v.toString
if(q.b.test(v)){q=r[3]
q.toString
t.a.CW=A.bx(C.c.F(q,B.c(s,!1,!1,!1),""))}q=t.a
v=q.x
r=r[3]
r.toString
q.x=v+w*A.bx(C.c.F(r,B.c(s,!1,!1,!1),""))},
$S:10}
A.ccr.prototype={
$1(d){},
$S:10}
A.ccs.prototype={
$1(d){},
$S:10}
A.cct.prototype={
$1(d){},
$S:10}
A.ccu.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bx(C.c.F(w,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.ccv.prototype={
$1(d){},
$S:10}
A.ccw.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bx(C.c.F(w,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.ccx.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bx(C.c.F(w,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.ccy.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bx(C.c.F(w,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.ccz.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bx(C.c.F(w,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.ccB.prototype={
$1(d){var w=this.a,v=d.b[1]
v.toString
w.d=A.bx(C.c.F(v,B.c("[.,]+$",!1,!1,!1),""))
w.at=!0},
$S:10}
A.ccC.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bx(C.c.F(w,B.c("[.,]+$",!1,!1,!1),""))},
$S:10}
A.ccD.prototype={
$1(d){var w,v,u,t=d.b[1]
if(t==null)t="half"
w=this.a
v=w.y
u=D.kP.h(0,t)
u.toString
w.y=v/u
w.as=!0},
$S:10}
A.ccE.prototype={
$1(d){var w=this.a,v=d.b[1]
v.toString
w.z=A.iY(C.c.Y(v))+1
w.Q=!0},
$S:10}
A.ccF.prototype={
$1(d){var w=this.a
if(w.z===0)w.z=3
w.Q=!0},
$S:10}
A.ccG.prototype={
$1(d){var w,v=d.b,u=v[1]
u.toString
u=C.c.c0(u,B.c("[ ,]+",!1,!1,!1))
w=new B.o(u,new A.cc0(),B.B(u).i("o<1>")).gu(0)
if(w>1){u=B.c("(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)",!1,!1,!1)
v=v[1]
v.toString
v=!u.b.test(v)}else v=!1
if(v)this.a.z=w},
$S:10}
A.cc0.prototype={
$1(d){return!D.eYH.j(0,d)},
$S:3}
A.ccH.prototype={
$1(d){return this.a.Q=!0},
$S:10}
A.ccI.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.z=A.iY(C.c.Y(w))},
$S:10}
A.ccJ.prototype={
$1(d){return this.a.Q=!0},
$S:10}
A.ccK.prototype={
$1(d){var w,v=this.a
if(v.z===0){w=d.b[1]
w.toString
v.z=A.iY(C.c.Y(w))}},
$S:10}
A.ccM.prototype={
$1(d){var w,v=this.a
if(v.z===0){w=d.b[1]
w.toString
v.z=A.iY(C.c.Y(w))}},
$S:10}
A.ccN.prototype={
$1(d){var w=this.a,v=w.z
if(!(v>0)){v=d.b[1]
v.toString
v=A.iY(C.c.Y(v))+1}return w.z=v},
$S:10}
A.ccO.prototype={
$1(d){var w,v=this.a,u=v.z
if(!(u>0)){u=B.c("\\band\\b(?! (?:i|me)\\b)|,",!1,!1,!1)
w=d.b[0]
w.toString
u=u.b.test(w)?3:2}return v.z=u},
$S:10}
A.ccP.prototype={
$1(d){var w=this.a,v=w.z
if(!(v>0)){v=d.b[1]
v.toString
v=A.iY(C.c.Y(v))+1}return w.z=v},
$S:10}
A.ccQ.prototype={
$1(d){var w=this.a,v=w.z
return w.z=v>0?v:2},
$S:10}
A.ccR.prototype={
$1(d){var w=this.a,v=w.z
return w.z=v>0?v:3},
$S:10}
A.ccS.prototype={
$1(d){},
$S:10}
A.ccT.prototype={
$1(d){return d.e.c},
$S:z+3}
A.ccY.prototype={
$1(d){return A.jy(this.a,C.h.az(d,d===C.h.hO(d)?0:2))},
$S:4}
A.aK8.prototype={
$1(d){var w=d.a
if(w!==D.c1)w=w===D.an&&$.jh().j(0,d.c)&&w!==D.a4
else w=!0
return w},
$S:z+0}
A.aKj.prototype={
$1(d){return d.b},
$S:z+4}
A.aKk.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aKl.prototype={
$2(d,e){return d+e.b},
$S:z+24}
A.aL5.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aL6.prototype={
$1(d){return d.a===0},
$S:z+3}
A.aL7.prototype={
$1(d){var w=d.a,v=this.a.length
return w<v&&w+d.b>v},
$S:z+3}
A.aKI.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:37}
A.aKJ.prototype={
$1(d){return d===C.b.gG(this.a)&&!d.e},
$S:2}
A.aKL.prototype={
$1(d){return d.b.test(this.a)},
$S:88}
A.aKM.prototype={
$1(d){return J.dm(this.a.a,new A.aKK(d))},
$S:2}
A.aKK.prototype={
$1(d){return A.BD(this.a,d)},
$S:2}
A.aKN.prototype={
$1(d){var w=this.a
return C.b.B(B.d(d.c.toLowerCase().split(" "),x.s),w.gbc(w))},
$S:2}
A.aKm.prototype={
$1(d){return A.BD(d,this.a)},
$S:2}
A.aKn.prototype={
$1(d){var w=this.a.a
return d.b.test(w)},
$S:88}
A.aKo.prototype={
$1(d){var w,v,u=d.b,t=u[2]
t.toString
w=A.d2(t).a
if(w.length!==1||C.b.gZ(w).a!==D.a4){u=u[0]
u.toString
return u}v=C.b.gZ(w)
u=u[1]
return B.e(u)+B.e(v.f?C.h.az(v.d/100,2):v.e)},
$S:0}
A.aKp.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[3])+" "+B.e(w[2])},
$S:0}
A.aKq.prototype={
$1(d){return B.e(d.b[1])+" divided by two"},
$S:0}
A.aKP.prototype={
$1(d){return d>=this.a||!J.ck(this.b,d).e},
$S:18}
A.aL1.prototype={
$1(d){var w=this.a
w.bX=w.b0=""
return new B.J(this.b,C.j,d)},
$S:1352}
A.aKQ.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aKR.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.aL2.prototype={
$1(d){var w=A.d2(d).a,v=B.B(w)
return B.a4(new B.eu(new B.o(w,new A.aL3(),v.i("o<1>")),new A.aL4(),v.i("eu<1,r>")))},
$S:257}
A.aL3.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.aL4.prototype={
$1(d){var w
if(d.f)w=d.d
else{w=d.e
w=(w==null?0:w)*100}return w/100},
$S:z+25}
A.aKU.prototype={
$1(d){return J.ck(this.a,d)},
$S:1353}
A.aKV.prototype={
$1(d){return d.c.toLowerCase()===this.a.b[1].toLowerCase()},
$S:2}
A.aKW.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.aKX.prototype={
$2(d,e){return d-Math.abs(J.ck(this.a,e).a)},
$S:19}
A.aKY.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.aKO.prototype={
$1(d){return Math.abs(J.ck(this.a.a,d).a)},
$S:26}
A.aKZ.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.aL_.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aL0.prototype={
$2(d,e){return d-this.a.$1(e)},
$S:19}
A.aKS.prototype={
$2(d,e){return d+this.a.$1(e)},
$S:19}
A.aKT.prototype={
$2(d,e){return d-this.a.$1(e)},
$S:19}
A.aK9.prototype={
$1(d){return A.BD(d.b,this.a.f8[d.a])},
$S:28}
A.aKa.prototype={
$1(d){return A.BD(d,this.a)},
$S:2}
A.aKb.prototype={
$1(d){return A.BD(d.b,this.a.ey[d.a])},
$S:28}
A.aKc.prototype={
$1(d){return d.e&&d.Q},
$S:2}
A.aKd.prototype={
$1(d){return d.dy},
$S:2}
A.aKe.prototype={
$1(d){return d.c.length!==0},
$S:2}
A.aKf.prototype={
$1(d){return d.dy},
$S:2}
A.aKg.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.aKh.prototype={
$1(d){return A.PN(d,this.a)},
$S:2}
A.aKi.prototype={
$1(d){return A.BD(d,this.a)},
$S:2}
A.aK7.prototype={
$1(d){var w
if(d.a===D.an){w=$.jh().j(0,d.c)
w=!w}else w=!1
return w},
$S:z+0}
A.aKs.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.aKt.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.a4)if(w!==D.c1)w=w===D.an&&$.jh().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.aKu.prototype={
$1(d){return d.e},
$S:2}
A.aKA.prototype={
$1(d){return d.e},
$S:2}
A.aKB.prototype={
$1(d){return!d.e.c},
$S:z+3}
A.aKC.prototype={
$1(d){return d.e},
$S:2}
A.aKD.prototype={
$1(d){return d.e},
$S:2}
A.aKE.prototype={
$1(d){return d.dy},
$S:2}
A.aKr.prototype={
$1(d){var w,v,u,t,s,r
for(w=B.bm(d,0,x.a),v=J.a_(w.a),w=w.b,u=new B.bT(v,w),t=this.a;u.k();){s=u.c
s=s>=0?new B.b(w+s,v.gv()):B.a5(B.b_())
r=s.b
if(t[s.a]&&!r.e){r.e=!0
r.db=null}}return d},
$S:139}
A.aKF.prototype={
$1(d){return d.e&&d.dy},
$S:2}
A.aKG.prototype={
$1(d){return d.e},
$S:2}
A.aKH.prototype={
$1(d){var w
if(d.e){w=this.a
w=A.PN(d,w.a)||A.PN(d,w.b)}else w=!1
return w},
$S:2}
A.aKv.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.aKw.prototype={
$1(d){return d.e&&d.dy},
$S:2}
A.aKx.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.aKy.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.a4)if(w!==D.c1)w=w===D.an&&$.jh().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.aKz.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.cHw.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.aHF.prototype={
$1(d){return d.glR()},
$S:z+4}
A.aHD.prototype={
$1(d){return d>=this.a.b.index},
$S:18}
A.aHE.prototype={
$2(d,e){return d+e.glR().length+1},
$S:z+26}
A.cDz.prototype={
$0(){var w,v,u=this.a,t=u.a,s=this.b
if(t>=s.length)return null
w=D.zW.h(0,s[t])
if(w!=null){t=++u.a
v=t<s.length?D.fG.h(0,s[t]):null
if(v!=null&&v>0&&v<10){++u.a
return w+v}return w}v=D.fG.h(0,s[u.a])
if(v!=null)++u.a
return v},
$S:502}
A.cDy.prototype={
$0(){var w,v,u,t,s,r,q,p=this,o="^(?:hundred|thousand|grand)$",n=p.a,m=n.a,l=p.b,k=!1
if(m+1<l.length)if(l[m]==="a"){k=B.c(o,!0,!1,!1)
w=l[n.a+1]
k=k.b.test(w)}if(k){++n.a
v=1}else v=p.c.$0()
if(v==null){n.a=m
return null}k=p.c
u=0
t=!1
for(;;){if(n.a<l.length){w=B.c(o,!0,!1,!1)
s=l[n.a]
w=w.b.test(s)}else w=!1
if(!w)break
w=n.a
s=l[w]
r=n.a=w+1
u=s==="hundred"?u+v*100:(u+v)*1000
if(r<l.length&&l[r]==="and")n.a=r+1
q=k.$0()
if(q==null){n.a=r
v=0
t=!0
break}v=q
t=!0}if(t)n.b=!0
return t?u+v:v},
$S:502}
A.cHA.prototype={
$2(d,e){var w=this.a,v=w.a
return w.a=B.C(v,d,e)},
$S:179}
A.cHB.prototype={
$1(d){return D.fG.ag(d)||D.zW.ag(d)||d==="hundred"},
$S:3}
A.cEO.prototype={
$1(d){return new A.bD(D.a4,this.a.b,"",d*100,d,!0,!0,0,null,!1,null,!1)},
$S:z+27}
A.cEz.prototype={
$1(d){return d>=0&&d<this.a.length?this.a[d].c:""},
$S:38}
A.cEI.prototype={
$1(d){var w
if(d>=0){w=this.a
w=d<w.length&&w[d].a===D.a4}else w=!1
return w},
$S:18}
A.cEy.prototype={
$1(d){return d.a===D.a4},
$S:z+0}
A.cHy.prototype={
$0(){var w=B.D(x.N,x.e),v=new A.cHz(w)
v.$2("eat =4: coffee, coffees, latte, lattes, cappuccino, espresso, americano, flat white, macchiato, mocha, cold brew, iced coffee, frappuccino, matcha, chai, hot chocolate, cup of tea, cup of coffee, bubble tea, boba, smoothie, milkshake, ice cream, gelato, frozen yogurt, froyo, bagel, muffin, donut, donuts, doughnut, doughnuts, croissant, pastry, pastries, cookie, brownie, slice of cake, scone\neat =9: hotel breakfast, dessert, desserts, starter, starters, appetizer, appetizers, side dish, main course, beer, beers, pint, pints, glass of wine, wine at the bar, cocktail, cocktails, shots, round of drinks, drinks, drink, cider, ciders, aperol, gin and tonic, margarita, margaritas, soft drink, happy hour\neat =6: mulled wine, eggnog, roasted chestnuts, hot toddy\nfun eat =15: christmas market, christmas fair, winter market\neat =13: burger, burgers, cheeseburger, hamburger, pizza, pizzas, slice of pizza, kebab, doner, d\xf6ner, gyros, falafel, shawarma, burrito, burritos, taco, tacos, nachos, quesadilla, hot dog, hot dogs, hotdog, sandwich, sarnie, sarnies, butty, sandwiches, wrap, sub, fries, chips and dip, fish and chips, chicken wings, wings, chicken nuggets, nuggets, ramen, pho, noodles, pad thai, curry, sushi, poke bowl, poke, dumplings, dim sum, tapas, soup, bento, paella, fast food, street food, snack bar, food truck, food court, breakfast, brunch, lunch, canteen, cafeteria, meal deal, pub lunch, work lunch\neat =35: dinner, supper, restaurant, takeaway, takeout, take out, take away, food delivery, steakhouse, steak dinner, sushi place, pizza place, pizzeria, burger place, meal, meal out, eating out, eat out, dining out, dinner out, bistro, diner, date night, room service, italian place, chinese place, indian place, thai place, mexican place, the italian, the chinese, the indian, the thai, a chinese, an indian, chinese food, indian food, thai food, italian food, mexican food, sunday roast, barbecue place, buffet\neat =9: cafe, caf\xe9, coffee shop, coffee place, ice cream parlor, ice cream parlour, ice cream place, tea room, juice bar\neat fun =18: night out, evening out, date night, pub, bar, wine bar, beer garden, brewery, bar tab\neat =10: ate, eaten\nfood =35: food, groceries, grocery, grocery shopping, grocery run, grocery store, supermarket, weekly shop, food shop, food shopping, corner shop, corner store, convenience store, farmers market, farmer's market, market, big shop, shopping for food, bodega, off licence, off license, liquor store, wine shop, deli, greengrocer, greengrocers, fishmonger, produce, food for the week, health food store, organic store\nfood =4: milk, bread, loaf of bread, eggs, egg, butter, cheese, yogurt, yoghurt, cream, flour, sugar, salt, pepper, rice, pasta, spaghetti, cereal, oats, oatmeal, granola, honey, jam, peanut butter, ketchup, mayo, mayonnaise, mustard, olive oil, oil, vinegar, spices, tofu, hummus, tortillas, beans, lentils, tomatoes, tomato, potatoes, onions, onion, garlic, carrots, cucumber, lettuce, salad, spinach, broccoli, mushrooms, peppers, avocado, avocados, corn, zucchini, courgette, eggplant, aubergine, fruit, fruits, veg, veggies, vegetables, apples, apple, bananas, banana, oranges, lemons, limes, berries, strawberries, blueberries, raspberries, grapes, melon, watermelon, pineapple, mango, mangoes, pears, peaches, cherries, nuts, almonds, peanuts, raisins, soda, coke, cola, pepsi, sprite, lemonade, juice, orange juice, apple juice, water, bottled water, bottle of water, sparkling water, energy drink, energy drinks, red bull, monster energy, tea, tea bags, coffee beans, ground coffee, instant coffee, coffee pods, oat milk, almond milk, chocolate, chocolate bar, candy, sweets, gummy bears, gum, chewing gum, chips, crisps, popcorn, pretzels, crackers, cookies, biscuits, snack, snacks, cake, pie, buns, rolls, baguette, frozen pizza, frozen food, ready meal, ready meals, soup cans, protein bar, protein bars, ice cubes, ice, baby corn, maple syrup, dip, salsa\nfood =12: meat, beef, ground beef, mince, chicken, chicken breast, pork, bacon, ham, sausages, sausage, turkey, salmon, tuna, fish, shrimp, prawns, seafood, steaks, steak, wine, bottle of wine, red wine, white wine, prosecco, champagne, vodka, whiskey, whisky, gin, rum, tequila, liquor, booze, alcohol, six pack, case of beer, crate of beer, butcher, butchers, butcher's, bakery, bakers, baker's, baker, birthday cake\ncare =10: shampoo, conditioner, shower gel, body wash, soap, hand soap, toothpaste, toothbrush, tooth brush, floss, dental floss, mouthwash, deodorant, razor, razors, razor blades, shaving cream, shaving foam, aftershave, lotion, body lotion, moisturizer, moisturiser, face cream, hand cream, sunscreen, sun cream, suncream, lip balm, chapstick, cotton pads, cotton buds, q-tips, qtips, tampons, pads, sanitary towels, tissues, kleenex, wet wipes, hair gel, hair spray, hairspray, hair dye, hair ties, hairbrush, comb, tweezers, nail clippers, nail file, nail scissors, toiletries, condoms, hand sanitizer, hand sanitiser, face mask, face wash, cleanser, dry shampoo, bubble bath, bath bomb, makeup remover\ncare =22: makeup, make up, make-up, lipstick, mascara, foundation, concealer, eyeliner, nail polish, nail varnish, perfume, cologne, cosmetics, skincare, skin care, serum, hair straightener, hair dryer, hairdryer, curling iron, electric toothbrush, drugstore, beauty products\nhair care =38: haircut, hair cut, hairdresser, hairdressers, hairdresser's, barber, barbers, barber's, hair salon, salon, highlights, blow dry, beard trim, getting my hair done, hair done\ncare =45: manicure, pedicure, nails done, nails, nail salon, waxing, facial, massage, spa, sauna, tanning, tattoo, piercing, eyebrows, lashes, beauty salon\nclothes =35: shirt, shirts, t-shirt, t-shirts, tshirt, tshirts, tee shirt, polo, blouse, top, tops, tank top, sweater, sweaters, jumper, jumpers, hoodie, hoodies, sweatshirt, cardigan, jeans, pants, trousers, shorts, leggings, sweatpants, joggers, skirt, dress, dresses, suit, blazer, jacket, jackets, coat, raincoat, winter coat, parka, vest, tie, belt, scarf, gloves, hat, cap, beanie, swimsuit, bikini, swim trunks, swimming trunks, pajamas, pyjamas, robe, uniform, clothes, clothing, outfit, new outfit, kids clothes, costume, tuxedo, maternity clothes, work clothes, sportswear\nclothes =14: socks, sock, underwear, boxers, panties, knickers, bra, bras, tights, pantyhose, stockings, dry cleaning, dry cleaner, dry cleaners, dry cleaner's, tailor, alterations\nclothes jewelry =45: handbag, purse, bag, tote bag, wallet, sunglasses, umbrella, backpack, rucksack\nshoes clothes =75: shoes, shoe, sneakers, trainers, boots, ankle boots, snow boots, winter boots, hiking boots, rain boots, work boots, leather boots, cowboy boots, walking boots, riding boots, chelsea boots, sandals, heels, high heels, flip flops, flip-flops, slippers, running shoes, loafers, wellies, shoe repair, cobbler, insoles, shoelaces, hiking boots, football boots, pair of shoes, pair of boots, pair of trainers, pair of sneakers\njewelry clothes gifts =70: watch, necklace, earrings, bracelet, ring, jewelry, jewellery, brooch, cufflinks\ntech =25: phone charger, charger, charging cable, cable, usb cable, hdmi cable, adapter, power bank, powerbank, usb stick, flash drive, memory card, sd card, mouse, mouse pad, mousepad, phone case, screen protector, extension cord, extension lead, power strip, batteries, battery, ink, ink cartridges, printer ink, toner, router, webcam, light bulb smart\ntech =120: headphones, earphones, earbuds, airpods, headset, keyboard, speaker, bluetooth speaker, hard drive, ssd, external drive, monitor, printer, scanner, smartwatch, apple watch, fitness tracker, fitbit, kindle, e-reader, alexa, echo dot, smart plug, projector, soundbar, remote control, graphics card, gpu, electronics, drone, dash cam, dashcam, screen repair, phone repair, phone screen, laptop repair\ntech =750: laptop, laptops, computer, pc, macbook, imac, desktop, tablet, ipad, iphone, phone, smartphone, new phone, samsung galaxy, tv, television, camera\ntech gaming =35: gaming mouse, controller, gamepad\ngaming fun tech =350: playstation, xbox, nintendo switch, nintendo, game console, console, steam deck\ngaming fun =35: video game, video games, computer game, game, games, pc game, steam, skins, v-bucks, robux, dlc, in-app purchase, in app purchase, app store\nmusic fun tech =30: guitar strings, vinyl, record, records, cd, cds, sheet music, drumsticks, guitar picks\nmusic fun hobby =250: guitar, piano, ukulele, violin, drums, synthesizer, microphone, amp\nmusic kids school fun =40: guitar lesson, guitar lessons, piano lesson, piano lessons, music lesson, music lessons, singing lessons, violin lessons, drum lessons\noffice school =8: pen, pens, pencil, pencils, notebook, notebooks, notepad, paper, printer paper, envelopes, stapler, staples, folder, folders, binder, highlighter, highlighters, eraser, ruler, post-its, sticky notes, calculator, planner, calendar, diary, stationery, office supplies, marker, markers, glue stick, scotch tape, photocopies, copies, printing, print shop\nschool office =40: school supplies, textbook, textbooks, tutoring, tutor, language course, online course, course, class, classes, evening class, workshop, seminar, exam fee, school trip, udemy, coursera, school lunch, school books, college books\nschool =900: tuition, tuition fees, school fees, student loan\nbooks fun school =14: kindle book, kindle books, book, books, novel, comic, comics, manga, cookbook, ebook, e-book, audiobook, audiobooks, bookstore, bookshop, puzzle book, crossword book\nbooks fun subs =5: magazine, magazines, newspaper, newspapers, sunday paper, paper this morning, newsstand, newsagent, newsagents\nhome care =9: toilet paper, cleaning stuff, loo roll, toilet roll, paper towels, kitchen roll, paper towel, napkins, dish soap, washing up liquid, dishwasher tablets, dishwasher tabs, dishwasher pods, detergent, laundry detergent, washing powder, fabric softener, bleach, cleaning supplies, cleaning products, cleaner spray, sponges, sponge, trash bags, garbage bags, bin bags, bin liners, foil, tin foil, aluminum foil, cling film, plastic wrap, saran wrap, baking paper, parchment paper, ziploc bags, zip lock bags, freezer bags, broom, mop, bucket, duster, rubber gloves, air freshener, insect spray, bug spray, lightbulb, lightbulbs, matches, lighter fluid, limescale remover, drain cleaner, stain remover, laundry basket, clothes pegs, hangers, coat hangers, ironing board, trash can, bin, household stuff, household items\nhome clothes =8: laundry, laundromat, launderette, laundrette, washing\nkitchen home furniture =22: pan, frying pan, pot, pots, pots and pans, saucepan, plates, plate, bowl, bowls, mug, mugs, cups, glasses set, wine glasses, cutlery, silverware, forks, spoons, knife, knives, kitchen knife, cutting board, chopping board, baking tray, baking tin, corkscrew, can opener, tin opener, bottle opener, tupperware, dishes, crockery, tea towels, dish towels, oven gloves, oven mitts, kitchen scale, kitchen scales, water filter, brita filter, peeler, grater, whisk, colander, rolling pin, lunch box, lunchbox\nkitchen home tech =70: toaster, kettle, blender, mixer, hand mixer, coffee maker, coffee machine, espresso machine, microwave, air fryer, slow cooker, instant pot, rice cooker, waffle iron, sandwich maker, food processor, juicer\nfuel car transit =8000: new car, used car, second hand car, secondhand car, campervan\ntransit fun =900: new bike, used bike, second hand bike, secondhand bike, e-bike, ebike, electric bike\nhome furniture housing =6000: new kitchen, kitchen renovation, bathroom renovation, renovation\njewelry clothes gifts =900: wedding ring, wedding rings, engagement ring\ngov housing =800: tax bill, back taxes\nhome housing tools =300: handyman, plumber, electrician, locksmith, painter, carpenter, roofer, contractor, contractors, builder, builders, plasterer, tiler, invoice\nhome tech furniture =300: vacuum, vacuum cleaner, hoover, washing machine, washer, dryer, tumble dryer, fridge, refrigerator, freezer, dishwasher, oven, stove, iron, fan, heater, space heater, air conditioner, dehumidifier, humidifier, robot vacuum, sewing machine, smoke detector, smoke alarm\nhome housing =80: cleaner, cleaning lady, house cleaning, window cleaner, housekeeper, maid, babysitting supplies\ndecor furniture home =35: light bulb, light bulbs, lightbulb, lightbulbs, bulb, bulbs, houseplant, houseplants, whiteboard, candle, candles, scented candle, vase, picture frame, frame, picture frames, poster, posters, painting, mirror, rug, carpet, curtains, blinds, pillow, pillows, cushion, cushions, blanket, blankets, throw, duvet, comforter, bedding, sheets, bed sheets, pillowcase, pillowcases, towels, towel, bath mat, doormat, shower curtain, tablecloth, lamp, lamps, floor lamp, desk lamp, fairy lights, clock, alarm clock, storage box, storage boxes, basket, decorations, decor, home decor, christmas tree, christmas decorations, christmas lights, wallpaper, coat rack, hooks\nfurniture =280: sofa, couch, armchair, chair, chairs, table, coffee table, dining table, desk, office chair, desk chair, bookshelf, shelf, shelves, bookcase, wardrobe, closet, dresser, chest of drawers, cabinet, nightstand, bedside table, bed, bed frame, mattress, futon, stool, bar stools, tv stand, furniture, cot, crib\ntools home =22: screwdriver, screws, screw, nails and screws, hammer, drill bits, wrench, spanner, pliers, saw, tape measure, ladder, toolbox, sandpaper, paint, paint brushes, paintbrush, paint roller, wall paint, primer, varnish, plaster, filler, silicone, caulk, super glue, superglue, glue, duct tape, gaffer tape, tape, masking tape, wood, lumber, timber, plywood, planks, tiles, tap, faucet, shower head, showerhead, hinges, bolts, wall plugs, padlock, lock, spare key, spare keys, keys cut, key cut, key copy, extension ladder, hardware, tools\ntools home housing =120: drill, power drill, cordless drill, repairs, repair, home repair, boiler repair\ngarden home =18: plant, plants, houseplant, house plant, seeds, soil, potting soil, compost, fertilizer, fertiliser, flower pot, flower pots, plant pot, plant pots, garden hose, hose, watering can, shovel, spade, rake, weed killer, garden center, garden centre, gardening, garden supplies, bulbs, charcoal, bbq coal, lawn seed, grass seed, mulch\ngarden home furniture =200: lawn mower, lawnmower, grill, bbq, barbecue, garden furniture, patio furniture, hedge trimmer, gardener, landscaper, lawn care, parasol\ncrafts hobby fun =14: yarn, wool, fabric, thread, needles, knitting needles, beads, canvas, watercolors, watercolours, acrylics, acrylic paint, paints, crayons, colored pencils, coloured pencils, colouring book, coloring book, sketchbook, craft supplies, art supplies, stickers, glitter, wrapping supplies, clay, embroidery\nhobby fun =45: model kit, model train, model trains, warhammer, miniatures, lego set, trading cards, pokemon cards, collectibles, dice, telescope, pottery class, painting class, cooking class, dance class, dance classes, dance lessons\nfun =16: pool entrance, entrance pool, pool, pool ticket, aquarium ticket, aquarium tickets, movie, movies, movie ticket, movie tickets, movie night, cinema, cinema ticket, cinema tickets, film, films, pictures, theater, theatre, theatre tickets, theater tickets, play tickets, museum, gallery, exhibition, art gallery, zoo, aquarium tickets, theme park, amusement park, water park, fair, funfair, carnival, rides, circus, bowling, mini golf, minigolf, crazy golf, laser tag, escape room, karaoke, arcade, pool hall, billiards, ice skating, ice rink, roller skating, go karting, go-karting, go karts, trampoline park, climbing wall, paintball, swimming pool, comedy club, comedy show, comedy night, sightseeing, guided tour, city tour, boat trip, lottery, lottery ticket, lottery tickets, lotto, scratch card, scratch cards, scratcher, scratchers, casino, poker, betting, bet, board game, board games, card game, puzzle, puzzles, deck of cards, day out\nfun party =60: concert, concerts, concert ticket, concert tickets, gig, festival, festival ticket, festival tickets, show, opera, ballet, musical, event ticket, event tickets, tickets, ticket, club, nightclub, night club, cover charge, club entry, night out, ticketmaster, eventbrite, stubhub, football match, football game, baseball game, basketball game, hockey game, soccer game, match tickets\nparty fun home =20: balloons, party supplies, party decorations, fireworks, sparklers, paper plates, birthday party, halloween costume, halloween\nsport fun =38: gym, gym membership, fitness studio, fitness class, yoga, yoga class, pilates, spin class, personal trainer, swimming, swimming lessons, swim lessons, swimming lesson, climbing, bouldering, tennis, tennis lesson, tennis lessons, tennis court, badminton, squash, golf, green fee, green fees, driving range, football club, soccer club, sports club, martial arts, karate, judo, boxing, ballet class, horse riding, horseback riding, riding lesson, riding lessons, skiing, ski pass, lift pass, ski lift, snowboarding, surfing, surf lesson, surf lessons, race entry, marathon entry, crossfit\nsport fun =30: ball, football, soccer ball, basketball, tennis balls, tennis racket, tennis racquet, golf balls, dumbbells, weights, kettlebell, yoga mat, jump rope, skipping rope, resistance bands, foam roller, swimming goggles, goggles, protein powder, protein, whey, creatine, water bottle, gym bag, skateboard, roller skates, ice skates, skis, snowboard, treadmill, exercise bike, running gear, sports gear, football shirt, jersey\noutdoor sport travel fun =50: tent, sleeping bag, camping stove, camping gear, hiking gear, flashlight, torch, headlamp, cooler, cool box, campsite, camping, campground, fishing rod, fishing gear, fishing license, bait, national park, kayak rental\nbike transit sport car =30: bike, bicycle, bike repair, bike shop, inner tube, bike lock, bike helmet, helmet, bike lights, bike light, bike pump, bike tire, bike tyre, bike chain, bike service, bike tune-up, e-bike, ebike\nfuel car transit =50: gas, gasoline, petrol, diesel, fuel, gas station, petrol station, filling station, service station, filled up, fill up, filled up the car, filled the tank, tank of gas, tank of petrol, full tank, tank, tanked, unleaded, topped up the car, fill-up, refuel, refueled, refuelled, gas for the car, gassed up\nfuel car transit =18: ev charging, charging the car, charging station, car charging, charged the car, supercharger, electric charging, charge point\nparking car fuel transit =6: parking, parking garage, car park, parking meter, parking lot, parked, parking ticket machine, parking space, parking app, multi-storey\ncar fuel transit =12: car wash, toll, tolls, toll road, bridge toll, congestion charge, screenwash, windshield washer fluid, air freshener for the car, vignette, washer fluid, ulez\ncar fuel transit =180: car, mechanic, garage, car repair, car repairs, car service, oil change, tires, tyres, tire, tyre, new tires, new tyres, winter tires, brakes, brake pads, mot, car inspection, inspection, windshield, windscreen, wiper blades, wipers, car battery, motor oil, engine oil, tire change, car part, car parts, car payment, car lease, car loan, car tax, road tax, registration, car registration, dmv, driving lesson, driving lessons, driving test, driver's license, driving licence, tow truck, towing, body shop, jump starter, motorbike, motorcycle\ncar fuel transit gov =50: parking ticket, parking fine, speeding ticket, speeding fine, traffic ticket, fine, parking violation\ninsurance car housing =90: car insurance, auto insurance\ntransit =12: bus, bus ticket, bus fare, bus pass, season ticket, railcard, train ticket, train tickets, train, train fare, subway ticket, subway pass, subway card, subway fare, monthly pass, weekly pass, metro pass, transit pass, metro, metro ticket, metro card, metrocard, tube, underground, tram, tram ticket, light rail, ferry, monthly pass, day pass, travel card, travelcard, oyster, oyster card, oyster top up, rail, railcard, commute, ticket home, e-scooter, scooter, scooter ride, bike rental, bike share, clipper card\ntransit =18: taxi, cab, cab ride, taxi ride, minicab, ride home, ride to the airport, rideshare, car sharing, car share, shuttle, airport shuttle, airport transfer\ntravel transit fun =220: flight, flights, plane ticket, plane tickets, airfare, airline ticket, hotel, hotel room, hostel, motel, bed and breakfast, holiday, vacation, trip, weekend away, weekend trip, cruise, holiday home, vacation rental, resort, rental car, car rental, car hire, hire car, travel insurance, package holiday\ntravel transit fun =40: luggage fee, baggage fee, checked bag, luggage, suitcase, carry-on, travel adapter, travel pillow, visa, passport photos, esim, tourist tax, seat reservation, airport lounge, locker\nkids care =18: diapers, diaper, nappies, wipes, baby wipes, wet wipes, nappy, baby wipes, baby food, baby formula, formula, pacifier, dummy, baby bottle, baby bottles, baby clothes, baby lotion, baby stuff, bib, bibs, baby\nkids =150: stroller, pram, pushchair, buggy, car seat, high chair, baby monitor, baby carrier, daycare, day care, childcare, nursery, kindergarten, preschool, babysitter, nanny, child support, summer camp, after school club, after-school club, playgroup, child minder, childminder\nkids fun =10: soft play, playground\nkids gifts =10: pocket money, allowance for the kids\ntoys kids fun gifts =22: toy, toys, lego, legos, doll, dolls, barbie, teddy, teddy bear, stuffed animal, playmobil, hot wheels, toy car, play-doh, play dough, action figure, nerf gun, kite, bubbles, water gun\npets =25: dog food, cat food, pet food, bird food, bird seed, fish food, goldfish, goldfish food, guppies, guppy, koi, aquarium pump, aquarium filter, water plants, guinea pig, guinea pigs, rabbit food, gerbil, terrarium, horseshoes, horseshoe, hamster food, cat litter, litter, kitty litter, dog treats, cat treats, treats, leash, dog lead, dog leash, collar, dog collar, dog toy, dog toys, cat toy, cat toys, poop bags, poo bags, dog bed, cat tree, scratching post, pet store, pet shop, hay, flea treatment, aquarium, fish tank, pet supplies, dog, cat, puppy, kitten, hamster, rabbit, horse feed, saddle, horse, farrier, hoof trimmer, birdcage\npets health =90: vet, vets, vet's, vet bill, vet visit, veterinarian, dog groomer, dog grooming, groomer, dog walker, dog sitter, dog training, dog school, kennel, kennels, cattery, pet insurance, pet sitter, dog tax, puppy school, worming tablets\nhealth care =14: medicine, medication, meds, prescription, prescriptions, painkillers, pain killers, aspirin, ibuprofen, paracetamol, tylenol, advil, cough syrup, cough drops, throat lozenges, nasal spray, nose spray, eye drops, band-aids, band aids, bandaids, plasters, bandage, bandages, vitamins, vitamin d, supplements, antibiotics, thermometer, cold medicine, allergy pills, hay fever tablets, antihistamines, pills, pharmacy, chemist, chemists, chemist's, first aid kit, pregnancy test, covid test, contact lens solution, ointment, earplugs, inhaler, magnesium\nhealth =80: doctor, doctors, doctor's, doctor's appointment, doctor visit, doctor's visit, gp, hospital, dentist, dentist's, dental, dental cleaning, teeth cleaning, filling at the dentist, crown, orthodontist, braces, copay, co-pay, co pay, therapy, therapist, physical therapy, physio, physiotherapy, physiotherapist, physiotherapist's, chiropractor, dermatologist, optician, optician's, opticians, optometrist, eye exam, eye test, contacts, contact lenses, x-ray, xray, mri, blood test, vaccination, vaccine, flu shot, flu jab, jab, surgery, urgent care, emergency room, ambulance, specialist, hearing aid, acupuncture, osteopath, checkup, check-up, psychologist, crutches, medical bill\nhealth =180: glasses, reading glasses, prescription glasses, new glasses\nsubs =13: subscription, streaming, music streaming, cloud storage, vpn, newspaper subscription, magazine subscription, app subscription, membership, patreon, onlyfans, twitch sub, web hosting, domain\nphone subs housing =25: phone bill, cell phone bill, mobile bill, phone plan, cell phone plan, mobile contract, phone contract, sim card, sim only, prepaid card, phone top up, phone credit, data plan, mobile data, cell phone\nsubs housing tech =40: internet, internet bill, wifi, wi-fi, broadband, cable tv, cable bill, landline\nhousing =900: rent, mortgage, mortgage payment, apartment, flat, security deposit, rental deposit, down payment\npower housing =80: electricity, electricity bill, electric bill, electric, power bill, gas bill, gas and electric, heating, heating bill, heating oil, utilities, utility bill, utility bills\nhousing =80: water bill, council tax, property tax, trash service, garbage collection, tv licence, tv license, service charge, hoa, hoa fee, hoa fees, ground rent, storage unit, moving van, movers, moving boxes, energy bill, bills, sewage, rubbish collection, home security\ninsurance housing =60: insurance, home insurance, house insurance, renters insurance, renter's insurance, contents insurance, life insurance, liability insurance, legal insurance\ninsurance health =120: health insurance, dental insurance, medical insurance\ngifts =30: gift, gifts, present, presents, birthday present, birthday presents, birthday gift, birthday gifts, christmas present, christmas presents, christmas gift, christmas gifts, wedding gift, wedding present, housewarming gift, baby shower gift, gift card, gift cards, gift voucher, voucher, secret santa, stocking stuffers, stocking fillers, leaving present, leaving gift, farewell gift, thank you gift, valentine's gift, mother's day gift, father's day gift, teacher's gift, souvenir, souvenirs, wedding registry\ngifts home =25: flowers, bouquet, bunch of flowers, roses, tulips, florist, florists, flower shop\ngifts =5: birthday card, birthday cards, greeting card, greeting cards, christmas card, christmas cards, gift wrap, wrapping paper, gift bag, postcard, postcards, thank you card\ngifts gov =25: donation, donations, donated, charity, church collection, church, red cross, fundraiser, gofundme, go fund me, homeless guy, homeless person, busker, tithe\nsmoke food fun =10: cigarettes, cigarette, pack of cigarettes, pack of smokes, smokes, cigs, fags, tobacco, rolling papers, rolling tobacco, filters, lighter, vape, vapes, vape juice, e-cigarette, cigar, cigars, hookah, shisha, weed, dispensary, snus, nicotine gum\npost office home =9: stamp, stamps, postage, parcel, package, shipping, shipping costs, post office, sending a package, sending a parcel, mailing a package, courier, returns postage\ngov housing =60: taxes, tax, income tax, tax return, tax advisor, accountant, lawyer, solicitor, attorney, notary, passport, passport renewal, id card, birth certificate, bank fee, bank fees, atm fee, atm fees, atm charge, credit card interest, loan interest, overdraft interest, account fee, overdraft fee, overdraft, atm fee, atm fees, late fee, admin fee, legal fees, interest charge, foreign transaction fee, application fee, court fee, library fine, union dues, credit card fee\nsavings =100: etf, etfs, stocks, shares, crypto, bitcoin, pension, retirement, 401k, ira, roth ira, isa, index fund, gold bar\nfood =11: bbq meat, barbecue meat, charcoal, sourdough, picnic, picnic food, vending machine, trail mix, protein bar, protein bars, energy drink, energy drinks\neat =6: delivery fee, delivery charge, corkage\nhome care =7: toilet cleaner, mouse trap, mouse traps, ant spray, bug spray, fly swatter, fly spray, moth balls, drain cleaner, limescale remover\ncare =30: wig, hair extensions, beard oil\nhealth =140: teeth whitening, filling, root canal, tooth extraction, dental work, retainer, mouth guard, orthodontist\nhealth =25: hospital tv, blood pressure monitor, heating pad\ncar fuel transit =60: roadside assistance, breakdown cover, breakdown service, antifreeze, jump leads, jumper cables, lease payment, car lease, truck stop, headlight bulb\ntravel transit fun =60: excess baggage, seat upgrade, seat reservation, interrail, coach ticket, coach tickets, city pass, travel visa\nfun =18: entrance fee, admission fee, audio guide, audioguide, safari, sunbed, sun lounger, darts, season pass, swimming pool ticket, petting zoo, corn maze, haunted house, wine tasting, brewery tour, cooking class, ghost tour\nsport fun =55: scuba diving, snorkeling, horse riding, riding lesson, sailing, kayak rental, bike tour, paddle board, archery\ntoys fun =25: chess set, playing cards, card game, binoculars\nsubs tech =30: roaming, prepaid sim, antivirus, microsoft office, dating app, domain name, web hosting\ntech =70: doorbell, video doorbell, sat nav, gps, smart plug, smart watch\nhome housing =90: pest control, exterminator, house key, estate agent, letting agent, storage unit, storage locker, skip hire\ngarden home =25: garden centre, garden center, hot tub chemicals, pool chemicals, weed killer, lawn seed, garden waste\nhousing gov =40: union fee, union dues, alimony, child support, student loan payment, loan payment, loan repayment\ngifts =5: tooth fairy\nincome =2200: severance, severance pay, salary, paycheck, pay check, wages, wage, payday, pay day, payroll, pension payment, my pay, pay came in, monthly pay\nincome =250: back pay, bonus, freelance, freelance work, side job, side gig, side hustle, commission, unemployment benefits, child benefit, housing benefit, social security, stipend, scholarship, dividends, dividend, royalties, overtime, tips from work, honorarium, babysitting money\n",!1)
v.$2("food =38: migros, denner, volg, carrefour, biedronka, zabka, \u017cabka, albert heijn, jumbo, mercadona, auchan, monoprix, franprix, billa, ica, esselunga, conad, delhaize, colruyt, tesco, tesco express, tesco extra, sainsbury's, sainsburys, sainsbury, asda, morrisons, waitrose, aldi, lidl, co-op, coop, the co-op, iceland, ocado, spar, budgens, londis, m&s food, m and s food, marks and spencer food, booths, costcutter, nisa, whole foods, trader joe's, trader joes, trader joe, kroger, safeway, publix, wegmans, albertsons, food lion, giant eagle, stop and shop, stop & shop, shoprite, shop rite, h-e-b, heb, heb grocery, meijer, hy-vee, hyvee, winn-dixie, winn dixie, piggly wiggly, sprouts, ralphs, vons, harris teeter, hannaford, winco, winco foods, food 4 less, save-a-lot, aldis, instacart, amazon fresh, fresh direct, gopuff, getir, gorillas, h mart, 99 ranch, loblaws, no frills, sobeys, metro grocery, woolworths, coles, woolies, iga, countdown, dunnes, supervalu, centra, rewe, edeka, penny, netto, kaufland, bjs wholesale, smart and final, grocery outlet, hellofresh, hello fresh, blue apron, gousto, farmfoods, hema, total wine, bevmo, majestic wine\nfood =9: seven_eleven, wawa, sheetz, circle k, quiktrip, buc-ee's, buc-ees, bucees, casey's, greggs bakery\nfood home clothes =75: walmart, wal-mart, target, costco, sam's club, sams club, kmart, big w, bj's\neat =7: starbucks, costa, costa coffee, caffe nero, cafe nero, caff\xe8 nero, nero, pret, pret a manger, dunkin, dunkin donuts, dunkin' donuts, dunkin', tim hortons, tim horton's, tims, peet's, peets, dutch bros, blue bottle, philz, caribou coffee, black sheep coffee, gail's, gails, greggs, krispy kreme, dairy queen, baskin robbins, ben and jerry's scoop shop, cold stone, jamba juice, jamba, einstein bagels, cinnabon, auntie anne's, auntie annes, insomnia cookies, crumbl\neat =14: mcdonald's, mcdonalds, mcdonald, mickey d's, maccies, mcd's, maccas, burger king, wendy's, wendys, kfc, popeyes, chick-fil-a, chick fil a, chickfila, taco bell, chipotle, qdoba, subway, jimmy john's, jimmy johns, jersey mike's, jersey mikes, five_guys, in-n-out, in n out, in and out burger, shake shack, whataburger, sonic, arby's, arbys, jack in the box, hardee's, hardees, carl's jr, carls jr, raising cane's, raising canes, wingstop, zaxby's, culver's, culvers, white castle, panda express, panera, panera bread, sweetgreen, cava, itsu, wasabi, leon, tortilla, burrito bowl, domino's, dominos, pizza hut, papa john's, papa johns, papa john, little caesars, little caesar's, pizza express, pizzaexpress, franco manca, wagamama, wagamamas, nando's, nandos, yo sushi, honest burgers, five below burger\neat =32: uber eats, ubereats, doordash, door dash, grubhub, grub hub, deliveroo, just eat, justeat, postmates, seamless, menulog, wolt, lieferando, foodora, olive garden, applebee's, applebees, chili's, ihop, denny's, dennys, waffle house, cracker barrel, cheesecake factory, the cheesecake factory, texas roadhouse, outback, outback steakhouse, red lobster, buffalo wild wings, bdubs, red robin, tgi fridays, tgi friday's, hooters, zizzi, prezzo, ask italian, bella italia, dishoom, toby carvery, harvester, wetherspoons, wetherspoon, spoons, wetherspoon's, benihana, pf chang's, pf changs, hard rock cafe, vapiano\ncare =22: boots, superdrug, cvs, walgreens, walgreen's, rite aid, duane reade, sephora, ulta, lush, bath and body works, bath & body works, the body shop, body shop, glossier, dm, rossmann, savers, space nk, dollar shave club, harry's, l'occitane, mac cosmetics\nclothes =50: h&m, h and m, h & m, hm, zara, primark, uniqlo, gap, the gap, old navy, forever_21, tk maxx, tkmaxx, tj maxx, tjmaxx, t.j. maxx, marshalls, ross, burlington, nordstrom, nordstrom rack, macy's, macys, bloomingdale's, kohl's, kohls, jcpenney, jc penney, banana republic, j crew, j. crew, urban outfitters, anthropologie, asos, shein, boohoo, next, new look, topshop, river island, marks and spencer, marks & spencer, m&s, m and s, matalan, peacocks, monki, cos, mango store, bershka, pull and bear, pull & bear, weekday, levi's, levis, lululemon, victoria's secret, victorias secret, abercrombie, hollister, american eagle, patagonia, north face, the north face, tommy hilfiger, ralph lauren, calvin klein, vinted, depop, poshmark, thredup, thrift store, thrift shop, charity shop, goodwill, second hand shop, carhartt, zalando, c&a, debenhams, john lewis fashion, burberry, gucci, prada, everlane, aritzia, zappos clothing\nshoes clothes =75: foot locker, footlocker, clarks, schuh, dr martens, doc martens, dsw, vans, converse, birkenstock, crocs, timberland, zappos, office shoes, famous footwear\nsport clothes fun =60: nike, adidas, puma, under armour, gymshark, decathlon, sports direct, jd sports, dick's sporting goods, dicks sporting goods, dick's, academy sports, rei, go outdoors, foot asylum, intersport\ntech =90: best buy, currys, curry's, apple store, the apple store, micro center, microcenter, newegg, gamestop electronics, mediamarkt, media markt, saturn, jb hi-fi, b and h, radio shack, samsung, dell, logitech, anker, belkin, bose, sonos\ngaming fun tech =45: gamestop, game stop, playstation store, xbox live, xbox game pass, game pass, playstation plus, ps plus, nintendo online, epic games, blizzard, riot games, nintendo eshop, eshop\nhome furniture =35: homegoods, home goods, home bargains, b&m, b and m, dunelm, wilko, the range, robert dyas, homebase, lakeland, container store, the container store, bed bath and beyond, bed bath & beyond, tiger, flying tiger, big lots, crate and barrel, crate & barrel, williams sonoma, sur la table, tupperware party\nhome food =12: dollar_tree, dollar_general, family_dollar, dollar_store, poundland, poundstretcher, poundworld, pound_shop, five_below, ninety-nine_cent_store, action, tedi\nfurniture home =90: ikea, wayfair, west elm, pottery barn, made.com, dfs, habitat, cb2, article furniture, ashley furniture, rooms to go, john lewis, oak furnitureland, sofology, maisons du monde, laura ashley, mattress firm, casper\ntools home garden =45: home depot, the home depot, lowe's, lowes, ace hardware, b&q, b and q, screwfix, toolstation, wickes, menards, harbor freight, true value, bunnings, hardware store, diy store, travis perkins, sherwin williams\ncrafts hobby fun =22: michaels, michael's, hobby lobby, joann, jo-ann, joann fabrics, hobbycraft, blick, the works\noffice school =22: staples store, office depot, office max, ryman, rymans, wh smith, whsmith, kinko's, fedex office, paperchase\nbooks fun school =18: barnes and noble, barnes & noble, waterstones, blackwell's, foyles, half price books, audible credit, thriftbooks\nfuel car transit =48: shell, bp, esso, exxon, exxonmobil, exxon mobil, mobil, chevron, texaco, sunoco, arco, valero, marathon, conoco, phillips 66, citgo, gulf, sinclair, speedway, love's, pilot, total energies, jet, aral, tesla supercharger, gridserve, instavolt, pod point, chargepoint, electrify america, electrify, ionity, evgo, murphy usa\ncar =60: autozone, auto zone, advance auto parts, advance auto, o'reilly, o'reilly's, oreilly auto parts, napa, pep boys, jiffy lube, midas, halfords, kwik fit, kwikfit, discount tire, firestone, goodyear, valvoline, safelite, carglass, autoglass, euro car parts, aaa, the aa, rac\ntransit =16: sbb, sncf, trenitalia, renfe, eurostar, uber, lyft, bolt, ola, free now, freenow, curb, via, waymo, addison lee, zipcar, lime, bird scooter, citi bike, citibike, santander bike, tfl, mta, bart, caltrain, amtrak, greyhound, megabus, flixbus, national express, trainline, the trainline, national rail, lner, gwr, avanti, eurostar, northern rail, scotrail, septa, wmata, metro north, lirr, nj transit, translink, stagecoach, first bus, arriva, gett, blablacar, deutsche bahn\ntravel transit fun =190: airbnb, cabin, air bnb, booking.com, booking dot com, expedia, hotels.com, vrbo, hostelworld, marriott, hilton, hyatt, holiday inn, best western, premier inn, travelodge, ibis, motel_6, super_8, days inn, hampton inn, four seasons, ryanair, easyjet, easy jet, british airways, jet2, wizz air, delta, united airlines, united, american airlines, southwest, southwest airlines, jetblue, jet blue, spirit airlines, frontier airlines, alaska airlines, lufthansa, air canada, qantas, emirates, klm, air france, hertz, enterprise, avis, budget rental, sixt, europcar, turo, kayak, skyscanner, tui, center parcs, butlins\nkids clothes =35: carter's, carters, oshkosh, buy buy baby, mothercare, mamas and papas, the children's place, gymboree\ntoys kids fun gifts =30: toys r us, smyths, smyths toys, the entertainer, hamleys, build-a-bear, build a bear, lego store, disney store\npets =40: petsmart, pet smart, petco, chewy, pets at home, petco grooming, barkbox, bark box, butternut box, pet supplies plus, jollyes, zooplus\nhealth =30: cvs pharmacy, walgreens pharmacy, boots pharmacy, lloyds pharmacy, specsavers, vision express, lenscrafters, warby parker, bupa, kaiser, kaiser permanente, cvs minute clinic, gnc, holland and barrett, holland & barrett, vitamin shoppe, betterhelp, better help, nhs, labcorp, quest diagnostics\nsubs fun =13: netflix, spotify, disney plus, disney+, disney, hulu, hbo, hbo max, max subscription, amazon prime, prime video, prime, prime membership, apple music, apple tv, apple tv plus, apple tv+, apple one, icloud, i cloud, icloud storage, google one, google storage, google drive, dropbox, youtube premium, youtube tv, youtube music, youtube, paramount plus, paramount+, peacock, espn plus, espn+, sling, crunchyroll, now tv, sky, dazn, audible, kindle unlimited, tidal, deezer, soundcloud, pandora, siriusxm, sirius xm, sirius, new york times, ny times, nyt, the times, wall street journal, washington post, the guardian, the economist, economist, substack, medium, chatgpt, chat gpt, claude, openai, midjourney, github, adobe, photoshop, creative cloud, microsoft 365, office 365, canva, notion, linkedin premium, tinder, bumble, hinge, duolingo, headspace, calm, strava, nordvpn, expressvpn, onepassword, twitch, britbox, starz, showtime, mubi, itunes, evernote, grammarly, zoom\nsport fun =38: planet fitness, puregym, pure gym, la fitness, equinox, orangetheory, orange theory, 24_hour_fitness, gold's gym, golds gym, anytime fitness, the gym group, david lloyd, virgin active, ymca, the y, lifetime fitness, crunch fitness, crunch, peloton, soulcycle, classpass, fitness first, mcfit\nphone subs housing =45: verizon, at&t, att, at and t, t-mobile, t mobile, tmobile, sprint, mint mobile, cricket wireless, cricket, metro pcs, boost mobile, google fi, visible, vodafone, o2, ee, three_mobile, giffgaff, giff gaff, sky mobile, tesco mobile, lebara, voxi, smarty, telstra, optus, rogers, bell canada\nsubs housing tech =55: comcast, xfinity, spectrum, cox, virgin media, bt, talktalk, talk talk, plusnet, hyperoptic, community fibre, fios, verizon fios, centurylink, directv, dish network\nhousing =90: british gas, octopus energy, octopus, edf, eon, e.on, scottish power, ovo, ovo energy, bulb, thames water, severn trent, con ed, coned, con edison, pg&e, pge, pg and e, duke energy, national grid, dominion energy, southern california edison, public storage, u-haul, uhaul, tv licensing\ninsurance car housing =95: geico, state farm, progressive, allstate, liberty mutual, farmers insurance, usaa, nationwide, direct line, aviva, admiral, churchill, axa, lemonade insurance, esurance, allianz\ninsurance health =150: blue cross, blue cross blue shield, aetna, cigna, united healthcare, humana\npost office home =12: ups, usps, fedex, fed ex, dhl, royal mail, evri, hermes, dpd, parcelforce, the ups store\ngifts gov =30: unicef, oxfam, salvation army, red cross, british heart foundation, cancer research, doctors without borders, wwf, greenpeace, save the children, wikipedia\ngifts =25: hallmark, card factory, clintons, moonpig, 1-800-flowers, interflora, bloom and wild, bloom & wild, etsy, yankee candle, not on the high street, funky pigeon, patch plants\nfun =16: amc, regal, regal cinemas, cineworld, odeon, vue, vue cinema, imax, cinemark, alamo drafthouse, everyman, dave and buster's, dave & buster's, dave and busters, topgolf, top golf, chuck e cheese, disneyland, disney world, legoland, six flags, universal studios, seaworld, alton towers, thorpe park, madame tussauds, national trust, tate modern, live nation, fandango, seatgeek, seat geek\nsavings =100: vanguard, fidelity, robinhood, charles schwab, schwab, coinbase, trading_212, etoro, trade republic, freetrade, hargreaves lansdown, moneybox, acorns, wealthfront, betterment, scalable capital\n? =30: amazon, ebay, e-bay, facebook marketplace, craigslist, gumtree, temu, aliexpress, ali express, wish, argos, paypal purchase, klarna, qvc, groupon, selfridges, harrods, john lewis partnership, department store, mall, shopping mall, shopping centre, shopping center, online, flea market, car boot sale, yard sale, garage sale, shopping, stuff, things, bits and pieces, bits and bobs, misc, miscellaneous\n",!0)
return w},
$S:z+28}
A.cHz.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j
for(w=C.c.Y(d).split("\n"),v=w.length,u=this.a,t=x.s,s=0;s<w.length;w.length===v||(0,B.p)(w),++s){r=w[s]
q=C.c.br(r,":")
p=C.c.S(r,0,q).split("=")
o=B.d([],t)
for(n=C.c.Y(p[0]).split(" "),m=n.length,l=0;l<m;++l){k=n[l]
if(k!=="?")o.push(k)}j=new A.p8(o,B.cJ(C.c.Y(p[1])),e)
for(o=C.c.aa(r,q+1).split(","),n=o.length,l=0;l<n;++l){m=C.c.Y(o[l])
if(m.length!==0)u.cM(m,new A.cHx(j))}}},
$S:444}
A.cHx.prototype={
$0(){return this.a},
$S:z+29}
A.cHq.prototype={
$2(d,e){return C.c.bb(" ",e).gu(0)+1>d?C.c.bb(" ",e).gu(0)+1:d},
$S:198};(function installTearOffs(){var w=a._static_1,v=a._instance_1u
w(A,"dnR","e7u",30)
w(A,"epm","emE",6)
v(A.Hb.prototype,"gI9","d0",23)
w(A,"epo","efX",6)
w(A,"epn","efV",31)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(B.j4,[A.cGU,A.cHl,A.cH0,A.cHj,A.cHh,A.cHi,A.cBs,A.cBx,A.cBC,A.czB,A.cBj,A.cBB,A.cHn,A.cHo,A.cHp,A.aIK,A.aIW,A.aIX,A.aIY,A.aIN,A.aIO,A.aIP,A.aIQ,A.aIR,A.aIS,A.aIU,A.aIV,A.aIT,A.aIL,A.aIM,A.cHr,A.cHs,A.cHt,A.cHu,A.cHv,A.aJ6,A.aJ7,A.aJd,A.aJ8,A.aJ9,A.aJa,A.aJb,A.aJc,A.aJ3,A.aJ4,A.aJ5,A.aJ0,A.aJ1,A.caa,A.ca8,A.ca9,A.cab,A.ca4,A.ca5,A.ca3,A.ca1,A.ca6,A.ca7,A.ca2,A.caX,A.caY,A.caM,A.caN,A.caR,A.caT,A.c8R,A.c8S,A.cb_,A.cb0,A.cb1,A.cb2,A.cb3,A.c7I,A.c7J,A.c8Z,A.c8U,A.c8V,A.c8W,A.c8X,A.c8Y,A.c9w,A.c9V,A.c9W,A.c9U,A.ca_,A.ca0,A.c9j,A.c9c,A.c9d,A.c9s,A.c9u,A.c8I,A.c8H,A.c8G,A.c8_,A.c80,A.c81,A.c8c,A.c8d,A.c8e,A.c8f,A.c8h,A.c7Z,A.c8g,A.c8i,A.c9J,A.c9K,A.c9L,A.c9M,A.c7M,A.c7N,A.c7O,A.c7Q,A.c7R,A.c8T,A.cao,A.cap,A.caq,A.cad,A.cae,A.cam,A.can,A.cag,A.cah,A.cai,A.caj,A.cak,A.cal,A.cac,A.c7Y,A.c8r,A.c8s,A.c8t,A.c8y,A.c8z,A.c8A,A.c8B,A.c8C,A.cau,A.cav,A.c9H,A.caH,A.caI,A.caK,A.caw,A.cax,A.cay,A.caz,A.caA,A.bI9,A.bHy,A.bHz,A.bHB,A.bHO,A.bHP,A.bHQ,A.bI0,A.bI1,A.bI2,A.bI3,A.bI4,A.bI5,A.bI6,A.bI7,A.bHR,A.bHw,A.bHa,A.bHb,A.bHc,A.bHm,A.bHn,A.bHo,A.bHp,A.bHq,A.bHr,A.bHs,A.bHK,A.bHL,A.bKA,A.bKB,A.bKM,A.bKU,A.bL1,A.bL3,A.bKV,A.bKW,A.bL2,A.bKX,A.bKY,A.bKZ,A.bL_,A.bKC,A.bKD,A.bKE,A.bKF,A.bKG,A.bKH,A.bKI,A.bKJ,A.bKK,A.bKL,A.bKN,A.bKO,A.bKP,A.bKQ,A.bKR,A.bKS,A.bKT,A.bLv,A.bLl,A.bLm,A.bLk,A.bLp,A.bLq,A.bLj,A.bLi,A.bKy,A.bKh,A.bKi,A.bKj,A.bKq,A.bKr,A.bKs,A.bKt,A.bKu,A.bKw,A.bKx,A.bKk,A.bKl,A.bKm,A.bKn,A.bKo,A.bKp,A.bL4,A.bL5,A.bL6,A.bLa,A.bLb,A.bLc,A.bLd,A.bLe,A.bLf,A.bLg,A.bLh,A.bL8,A.bL9,A.bLO,A.bLP,A.bLA,A.bLz,A.bLy,A.bLx,A.bLK,A.bLw,A.aJY,A.aJZ,A.aK4,A.aJQ,A.aJP,A.aK_,A.aK0,A.aJU,A.aK5,A.aK6,A.aK2,A.aK1,A.aJV,A.aJW,A.aJX,A.aJN,A.aJO,A.bXj,A.bXk,A.bXl,A.bXw,A.bXH,A.bXS,A.bY2,A.bY3,A.bY4,A.bY5,A.bY6,A.bXm,A.bXn,A.bXo,A.bXp,A.bXq,A.bXr,A.bXs,A.bXt,A.bXu,A.bXv,A.bXx,A.bXy,A.bXz,A.bXA,A.bXB,A.bXC,A.bXD,A.bXE,A.bXF,A.bXG,A.bXI,A.bXJ,A.bXK,A.bXL,A.bXM,A.bXN,A.bXO,A.bXP,A.bXQ,A.bXR,A.bXT,A.bXU,A.bXV,A.bXW,A.bXX,A.bXY,A.bXZ,A.bY_,A.bY0,A.bY1,A.bXh,A.bXi,A.bXd,A.bY7,A.bY8,A.bXe,A.bXf,A.bZs,A.c1z,A.c1h,A.c2u,A.c2t,A.c1A,A.c1B,A.c1C,A.c1D,A.c1E,A.c1F,A.c1G,A.c1R,A.c21,A.c2c,A.c2n,A.c2o,A.c2p,A.c2q,A.c2r,A.c1H,A.c1I,A.c1J,A.c1K,A.c1L,A.c1M,A.c1N,A.c1O,A.c1P,A.c1Q,A.c1S,A.c1T,A.c1U,A.c1V,A.c1W,A.c1X,A.c1Y,A.c1Z,A.c2_,A.c20,A.c22,A.c23,A.c24,A.c25,A.c26,A.c27,A.c28,A.c29,A.c2a,A.c2b,A.c2d,A.c2e,A.c2f,A.c2g,A.c2h,A.c2i,A.c2j,A.c2k,A.c2l,A.c2m,A.c1x,A.c1i,A.c1j,A.c1k,A.c1m,A.c1n,A.c1o,A.c1p,A.c1u,A.c1v,A.c1q,A.c1r,A.c1s,A.c1t,A.c39,A.c3i,A.c3j,A.c2z,A.c2V,A.c2C,A.c2D,A.c2N,A.c2A,A.c2O,A.c2P,A.c2Q,A.c2R,A.c2S,A.c2T,A.c2W,A.c2U,A.c2F,A.c2G,A.c2H,A.c2I,A.c2J,A.c2K,A.c2L,A.c2M,A.c3n,A.c3o,A.c3l,A.c3m,A.c3e,A.c3f,A.c3g,A.c3h,A.c2Y,A.c2Z,A.c3_,A.c3a,A.c3b,A.c3c,A.c3d,A.c37,A.c38,A.c36,A.c35,A.c31,A.c30,A.c34,A.c32,A.c33,A.ccZ,A.cd_,A.cc1,A.cc2,A.cc3,A.cce,A.ccp,A.ccA,A.ccL,A.ccU,A.ccV,A.ccW,A.ccX,A.cc4,A.cc5,A.cc6,A.cc7,A.cc8,A.cc9,A.cca,A.ccb,A.ccc,A.ccd,A.ccf,A.ccg,A.cch,A.cci,A.ccj,A.cck,A.ccl,A.ccm,A.ccn,A.cco,A.ccq,A.ccr,A.ccs,A.cct,A.ccu,A.ccv,A.ccw,A.ccx,A.ccy,A.ccz,A.ccB,A.ccC,A.ccD,A.ccE,A.ccF,A.ccG,A.cc0,A.ccH,A.ccI,A.ccJ,A.ccK,A.ccM,A.ccN,A.ccO,A.ccP,A.ccQ,A.ccR,A.ccS,A.ccT,A.ccY,A.aK8,A.aKj,A.aKk,A.aL5,A.aL6,A.aL7,A.aKJ,A.aKL,A.aKM,A.aKK,A.aKN,A.aKm,A.aKn,A.aKo,A.aKp,A.aKq,A.aKP,A.aL1,A.aKQ,A.aKR,A.aL2,A.aL3,A.aL4,A.aKU,A.aKV,A.aKW,A.aKY,A.aKO,A.aKZ,A.aL_,A.aK9,A.aKa,A.aKb,A.aKc,A.aKd,A.aKe,A.aKf,A.aKg,A.aKh,A.aKi,A.aK7,A.aKs,A.aKt,A.aKu,A.aKA,A.aKB,A.aKC,A.aKD,A.aKE,A.aKr,A.aKF,A.aKG,A.aKH,A.aKv,A.aKw,A.aKx,A.aKy,A.aKz,A.cHw,A.aHF,A.aHD,A.cHB,A.cEO,A.cEz,A.cEI,A.cEy])
w(B.ly,[A.cHk,A.cGV,A.cGW,A.cGX,A.cH7,A.cHa,A.cHb,A.cHc,A.cHd,A.cHe,A.cHf,A.cHg,A.cGY,A.cGZ,A.cH_,A.cH1,A.cH2,A.cH3,A.cH4,A.cH5,A.cH6,A.cH8,A.cH9,A.cBI,A.czO,A.czP,A.czQ,A.cA0,A.cAb,A.cAm,A.cAx,A.cAI,A.cAT,A.cB3,A.cBd,A.czR,A.czA,A.czS,A.czT,A.czz,A.cBe,A.czU,A.czV,A.czW,A.aJ_,A.aJ2,A.caU,A.c90,A.c91,A.c92,A.c94,A.c95,A.c96,A.c97,A.c9y,A.c9X,A.c9Y,A.c9Z,A.c9k,A.c9l,A.c9f,A.c9h,A.c9i,A.c9m,A.c9n,A.c9o,A.c8J,A.c8K,A.c8L,A.c8M,A.caf,A.bHx,A.bHA,A.bHC,A.bKz,A.bL0,A.bLn,A.bLo,A.bLr,A.bLs,A.bLt,A.bLu,A.bKv,A.bL7,A.bLN,A.bLB,A.bLC,A.bLD,A.bLF,A.bLG,A.bLH,A.bLI,A.bLJ,A.bLL,A.bLM,A.bLE,A.aJT,A.aJR,A.aK3,A.c2s,A.c1y,A.c1w,A.c1l,A.c3k,A.c2E,A.c2B,A.aKl,A.aKI,A.aKX,A.aL0,A.aKS,A.aKT,A.aHE,A.cHA,A.cHz,A.cHq])
w(B.aw,[A.qw,A.EB,A.aIJ,A.aIZ,A.asz,A.kM,A.zS,A.cc_,A.bD,A.qu,A.p8])
w(B.n2,[A.cuG,A.aJS,A.c2X,A.cDz,A.cDy,A.cHy,A.cHx])
v(A.Hb,E.qJ)
v(A.PM,E.pF)
v(A.ty,B.wP)})()
B.uD(b.typeUniverse,JSON.parse('{"Hb":{"qJ":[]},"PM":{"pF":[]}}'))
var y={c:"[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))",a:"^\\W*(?:my )?[a-z]+ (?:paid|gave|sent) me (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back)? for (?:the |my )?([a-z][a-z' -]*?)\\W*$"}
var x=(function rtii(){var w=B.a3
return{l:w("Y<j,j>"),I:w("Y<j,l>"),M:w("a2<j>"),F:w("bD"),e:w("p8"),U:w("F<bD>"),k:w("F<qw>"),g:w("F<A<bD>>"),R:w("F<aR>"),O:w("F<cq>"),w:w("F<+(d_,j)>"),o:w("F<+(j,cq)>"),m:w("F<+(j,l)>"),c:w("F<+(r,A<l>)>"),f:w("F<+(l,j)>"),A:w("F<+(l,l,aR)>"),s:w("F<j>"),u:w("F<t>"),t:w("F<l>"),q:w("F<j?>"),B:w("qJ"),v:w("bP<j,wS>"),C:w("ar<j,j>"),X:w("i9<j>"),a:w("aR"),d:w("cM"),N:w("j"),i:w("o<aR>"),p:w("o<cq>"),D:w("iD<j>"),V:w("r"),S:w("l"),T:w("j?"),H:w("ey")}})();(function constants(){var w=a.makeConstList
D.an=new A.ty(0,"word")
D.aq8=new A.bD(D.an,"","same_category",0,null,!1,!1,0,null,!1,null,!1)
D.c1=new A.ty(2,"sep")
D.GO=new A.bD(D.c1,",",",",0,null,!1,!1,0,null,!1,null,!1)
D.vo=new A.bD(D.an,"the","the",0,null,!1,!1,0,null,!1,null,!1)
D.GP=new A.bD(D.an,"two","two",0,null,!1,!1,0,null,!1,null,!1)
D.aqa=new A.bD(D.an,"that","that",0,null,!1,!1,0,null,!1,null,!1)
D.fz=new A.ty(3,"fix")
D.aqb=new A.bD(D.fz,"not","!!",0,null,!1,!1,0,null,!1,null,!1)
D.GQ=new A.bD(D.an,"one","one",0,null,!1,!1,0,null,!1,null,!1)
D.aqc=new A.bD(D.an,"everything","everything",0,null,!1,!1,0,null,!1,null,!1)
D.GR=new A.bD(D.an,"except","except",0,null,!1,!1,0,null,!1,null,!1)
D.aqd=new A.bD(D.an,"of","of",0,null,!1,!1,0,null,!1,null,!1)
D.a4=new A.ty(1,"num")
D.e0=new A.ty(4,"date")
D.j6=new A.ty(5,"rhythm")
D.yQ=new A.ty(6,"pot")
D.e1=new A.ty(7,"cat")
D.cUp=w(["konto","giro","account","checking","current account","bank"],x.s)
D.cRt=w(["checking account","checkings account","checking","checkings","chequing account","chequing","current account","bank account","main account","normal account","regular account","debit card","debit","bank","the bank","account","current"],x.s)
D.eRk=new B.az("account_balance_rounded",D.cUp,D.cRt)
D.d75=w(["bargeld","bar","cash","wallet"],x.s)
D.cHn=w(["cash","wallet","cash wallet","in hand"],x.s)
D.eSU=new B.az("mdi_cash",D.d75,D.cHn)
D.d9s=w(["tagesgeld","spar","saving","rainy","notgroschen"],x.s)
D.d_p=w(["savings account","saving account","saving accounts","savings","savings pot","saving","my savings","high yield savings","high-yield savings","high yield savings account"],x.s)
D.eSf=new B.az("",D.d9s,D.d_p)
D.d6J=w(["paypal","pay pal","paypal account","pay pal account"],x.s)
D.eR9=new B.az("",K.mC,D.d6J)
D.cEi=w(["kredit","credit","visa","mastercard","amex"],x.s)
D.cz8=w(["credit card","credit","visa","visa card","mastercard","amex","american express"],x.s)
D.eS3=new B.az("",D.cEi,D.cz8)
D.dmn=w(["depot","broker","stock","aktien","invest","trade","etf"],x.s)
D.d1f=w(["brokerage account","brokerage","broker","investment account","investments","stocks","portfolio","stock account","depot","investing account"],x.s)
D.eSt=new B.az("",D.dmn,D.d1f)
D.cEz=w([D.eRk,D.eSU,D.eSf,D.eR9,D.eS3,D.eSt],B.a3("F<+(j,A<j>,A<j>)>"))
D.aq9=new A.bD(D.an,"last","last",0,null,!1,!1,0,null,!1,null,!1)
D.cNU=w([D.vo,D.aq9,D.GP],x.U)
D.ct=w([],x.U)
D.PK=w(["first","second","third","fourth"],x.s)
D.aqe=new A.bD(D.an,"both","both",0,null,!1,!1,0,null,!1,null,!1)
D.dlR=w([D.aqe],x.U)
D.dWC={half:0,third:1,quarter:2,fifth:3}
D.kP=new B.Y(D.dWC,[2,3,4,5],x.I)
D.dZO={"wall?[\\s-]mart|wal[\\s-]mart|wallmart|warm\\s?art|all\\s?mart":0,"trader\\s+(?:joes|jose|joe|jo's|joseph)|trade\\s+or\\s+joe'?s|traitor\\s+joe'?s":1,"cost\\s?co|costa\\s+co|cosco|cost\\s+go":2,"star\\s+(?:bucks|bux|box|books)|starbux|starbacks":3,"(?:mc|mac|mick|make)\\s+(?:donald'?s?|donnells?)|macdonald'?s?|mick\\s?d'?s":4,"wall?\\s+(?:greens?|grins?)|walgreen|wallgreens":5,"tess?\\s+co|tescos|test\\s+co|tesko":6,"al\\s?di|all\\s+d|all\\s+dee|aldy|old\\s+e|oldie|audi\\s+store":7,"sains?\\s+(?:berr?y'?s?|berries|burys?)|sainsberr?ys?|sands?\\s?burys?":8,"net\\s?(?:flicks|flix|fix|flex)(?<!netflix)":9,"spot\\s+(?:if\\s+(?:i|y|eye)|a\\s+fy|ify|of\\s+i|fi)|sporty\\s?fy|spotifi":10,"(?:i|eye|ai)\\s+(?:key\\s?a|kea|kia|kiya)|ik[iy]ea?|ikeya|akia":11,"home\\s+(?:depo|deepo|dee\\s?po|deport)|homedepot":12,"chick[\\s-]?(?:fill?[ae]t?|fil|full|flay|for\\s+lay|phil)(?:[\\s-](?:a|et|la|lay))?|chic\\s+fil\\s+a":13,"chip\\s?(?:oatley|oltay|poultry|ole?y|otle)|chipoltay|chipolte|chi\\s?potle(?<!chipotle)":14,"five\\s+(?:guise|gize|guy|guides)|5\\s+guys":15,"dunk\\s+in(?:'?\\s+donuts)?|duncan(?:\\s+donuts)":16,"whole\\s+food|hole\\s+foods?|wholefoods":17,"tee?\\s?j\\s?ma(?:x|xx|cks)|tj\\s+max":18,"best\\s+(?:by|bye)":19,"safe\\s+way":20,"(?:pub\\s?licks|public\\s?s|pub\\s+lix)":21,"weg\\s?(?:mens|man)s?(?<!wegmans)":22,"door\\s+(?:dash|dashed)":23,"(?:deliver|deliber)\\s+roo|delivery\\s?roo":24,"(?:pre\\s?mark|prime\\s?ark|pry\\s?mark)":25,"(?:h|age)\\s+(?:and|n|&)\\s+m":26,"wait\\s+rose|weight\\s?rose":27,"more(?:is|\\s+is)\\s?ons?|morrison|morisons":28,"greg'?s|gregs|greggs'":29,"(?:c|see)\\s+v\\s+s":30,"cofee|coffe|coffie|cofffee|kofi":31,"restaraunt|restaurante?|resturant|restarant":32,"grocerys|grocerie|grossery|groseries":33,"a\\.\\s?t\\.\\s?m\\.?|a\\s+t\\s+m":34}
D.dNX=new B.Y(D.dZO,["Walmart","Trader Joe's","Costco","Starbucks","McDonald's","Walgreens","Tesco","Aldi","Sainsbury's","Netflix","Spotify","IKEA","Home Depot","Chick-fil-A","Chipotle","Five Guys","Dunkin","Whole Foods","TJ Maxx","Best Buy","Safeway","Publix","Wegmans","DoorDash","Deliveroo","Primark","H&M","Waitrose","Morrisons","Greggs","CVS","coffee","restaurant","groceries","ATM"],x.l)
D.dVQ={zero:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,seventeen:17,eighteen:18,nineteen:19}
D.fG=new B.Y(D.dVQ,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19],x.I)
D.dXQ={"(?:7|seven)[\\s-]*(?:11|eleven)":0,"(?:5|five)\\s+guys?":1,"(?:5|five)\\s+below":2,"forever\\s+(?:21|twenty[\\s-]*one)":3,"motel\\s+(?:6|six)":4,"super\\s+(?:8|eight)":5,"(?:24|twenty[\\s-]*four)\\s+hour\\s+fitness":6,"trading\\s+(?:212|two\\s+one\\s+two)":7,"dollar\\s+tree":8,"dollar\\s+general":9,"family\\s+dollar":10,"dollar\\s+(?:store|shop)":11,"(?:pound|\xa31|1\\s+pound|one\\s+pound|euro)\\s+shop":12,"(?:99|ninety[\\s-]*nine)\\s*(?:cents?|p)?\\s+(?:only\\s+)?stores?":13,"(?:3|three)\\s+mobile":14,"(?:7|seven)[\\s-]*up":15,"wd[\\s-]*(?:40|forty)":16,"1[\\s-]?password|one\\s?password":17,"o\\s?two(?=\\s+(?:bill|contract|phone))":18,"401\\s?\\(?k\\)?|four\\s+oh\\s+one\\s?k":19,"(?:microsoft|office)\\s+(?:365|three\\s+sixty[\\s-]*five)":20,"(?:six|6)[\\s-]?pack":21,"(?:1|one)[\\s-]?way\\s+ticket":22}
D.dOJ=new B.Y(D.dXQ,["Seven_Eleven","Five_Guys","Five_Below","Forever_21","Motel_6","Super_8","24_Hour_Fitness","Trading_212","Dollar_Tree","Dollar_General","Family_Dollar","Dollar_Store","Pound_Shop","Ninety-Nine_Cent_Store","Three_Mobile","soda","tools","OnePassword","O2","pension","subscription","case of beer","train ticket"],x.l)
D.e_h={january:0,february:1,march:2,april:3,may:4,june:5,july:6,august:7,september:8,october:9,november:10,december:11,jan:12,feb:13,mar:14,apr:15,jun:16,jul:17,aug:18,sept:19,sep:20,oct:21,nov:22,dec:23}
D.hk=new B.Y(D.e_h,[1,2,3,4,5,6,7,8,9,10,11,12,1,2,3,4,6,7,8,9,9,10,11,12],x.I)
D.dVL={twenty:0,thirty:1,forty:2,fourty:3,fifty:4,sixty:5,seventy:6,eighty:7,ninety:8}
D.zW=new B.Y(D.dVL,[20,30,40,40,50,60,70,80,90],x.I)
D.dZC={two:0,three:1}
D.dOY=new B.Y(D.dZC,[2,3],x.I)
D.dVG={ten:0,fifteen:1,twenty:2,thirty:3,forty:4,fifty:5,tenner:6,fiver:7,hundred:8}
D.dQt=new B.Y(D.dVG,[10,15,20,30,40,50,10,5,100],x.I)
D.dYt={one:0,a:1,an:2,"couple of":3,"a couple of":4,other:5,second:6,third:7,fourth:8,few:9}
D.XJ=new B.Y(D.dYt,[1,1,1,2,2,2,2,3,4,3],x.I)
D.dUO={"little|lid\\s?ll?|leedle|lidel|lyddle":0,"tar\\s+get|targets":1,shall:2,"subs?\\s+way":3,"as\\s+the\\s+(?=\\$?\\d)|as\\s+da|azda":4}
D.dQS=new B.Y(D.dUO,["Lidl","Target","Shell","Subway","Asda"],x.l)
D.dYG={two:0,three:1,four:2,five:3,six:4,seven:5,eight:6,nine:7,ten:8,twelve:9}
D.XQ=new B.Y(D.dYG,[2,3,4,5,6,7,8,9,10,12],x.I)
D.dW2={dollars:0,dollar:1,"us dollars":2,"american dollars":3,usd:4,pounds:5,pound:6,quid:7,gbp:8,euros:9,euro:10,eur:11}
D.A_=new B.Y(D.dW2,["dollar","dollar","USD","USD","USD","GBP","GBP","GBP","GBP","EUR","EUR","EUR"],x.l)
D.dUa={monday:0,tuesday:1,wednesday:2,thursday:3,friday:4,saturday:5,sunday:6}
D.kS=new B.Y(D.dUa,[1,2,3,4,5,6,7],x.I)
D.dUJ={one:0,two:1,three:2,four:3,five:4,six:5,seven:6,eight:7,nine:8,ten:9,eleven:10,twelve:11,thirteen:12,fourteen:13,fifteen:14,sixteen:15,seventeen:16,eighteen:17,nineteen:18,twenty:19,thirty:20,forty:21,fifty:22,sixty:23,seventy:24,eighty:25,ninety:26}
D.qI=new B.Y(D.dUJ,[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,30,40,50,60,70,80,90],x.I)
D.dZb={h:0,t:1,q:2,fo:3,fi:4}
D.XW=new B.Y(D.dZb,[2,3,4,4,5],x.I)
D.dWh={"(?:every|each) quarter|quarterly|(?:a|per) quarter":0,"(?:every|each) half year|half[ -]yearly|twice a year|semi-?annually":1,"(?:every|each) fortnight|fortnightly|biweekly|bi-weekly|a fortnight":2,"(?:every|each)(?: single)? month|monthly|(?:once )?(?:a|per) month(?! ago)":3,"(?:every|each)(?: single)? week|weekly(?! (?:shop|shopping|groceries))|(?:once )?(?:a|per) week(?! ago)":4,"(?:every|each)(?: single)? day|daily|(?:a|per) day(?! (?:ago|trip|pass|out))":5,"(?:every|each)(?: single)? year|yearly|annually|annual|(?:once )?(?:a|per) year(?! ago)":6,"(?:as |by |via |it's |that's )?(?:a |my )?(?:recurring|standing order|direct debit|repeating|fixed (?:cost|expense|payment)|regular (?:cost|expense|payment|bill))(?: (?:one|expense|cost|payment|bill|thing))?|on repeat":7}
D.dRp=new B.Y(D.dWh,[G.lb,G.lc,G.la,G.ff,G.l9,G.l8,G.ld,G.ff],B.a3("Y<j,+(eg,l)>"))
D.dVM={first:0,second:1,third:2,fourth:3,fifth:4,sixth:5,seventh:6,eighth:7,ninth:8,tenth:9,eleventh:10,twelfth:11,thirteenth:12,fourteenth:13,fifteenth:14,sixteenth:15,seventeenth:16,eighteenth:17,nineteenth:18,twentieth:19,thirtieth:20}
D.XZ=new B.Y(D.dVM,[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,30],x.I)
D.dXx={two:0,three:1,four:2}
D.dRC=new B.Y(D.dXx,[2,3,4],x.I)
D.ecn=new B.b("every month","")
D.ecy=new B.b("(?:i )?(?:gave|handed) (?:them |him |her )?(?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","note")
D.ejV=new B.b("(?:(?:i )?paid with |(?:i )?gave (?:them )?)(?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: note| bill)?[\\s,]+(?:(?:and|got|with)\\W+)*(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) (?:back|change|in change)","note")
D.emi=new B.b("(?:with |minus |less )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:from|by|paid by) (?:my )?(?!(?:me|savings|cash|the|checking|paypal)\\b)[a-z]+","minus")
D.emr=new B.b("(?:were|down from|normally|usually) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: before)?","was")
D.eog=new B.b("(?:the )?change from (?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) was (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)","note")
D.ep8=new B.b("(?:for (?:the )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) of us[\\s,]+)?(?:(?:so|that is) )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:a head|per head|a person|per person|apiece)","part")
D.epx=new B.b("of which (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:was|is|were) (?:for )?[a-z]+(?:'s|\u2019s)","minus")
D.et8=new B.b("divided by (?<k>\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)","div")
D.euy=new B.b("(?:(?:was|got|it was) )?(?:marked down|reduced|knocked down|cut|discounted) to (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","part")
D.eyb=new B.b("(?:i'm|i am|i) (?:(?:only|just) )?(?:paying|pay|paid|covering|cover|covered) (?:a |one )?(?<f>half|third|quarter|fifth)(?: of (?:it|that))?","frac")
D.eyg=new B.b("(?:with|minus|less|using) (?:a |my |the )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:voucher|coupon|gift card|discount|rebate)","minus")
D.ezo=new B.b("(?:my )?[a-z]+ (?:gives|gave|pays|paid|is giving|will give|owes) me (?:back )?half(?: (?:back|of (?:it|that)))?","half")
D.ezs=new B.b("(?:of which )?(?!(?:it|that|he|she)\\b)[a-z]+(?:'s|\u2019s) (?:was|is|part was|part is|share was|half was) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","minus")
D.eBs=new B.b("(?:(?:with|minus|and got|got) )?(?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) off","minus")
D.eBR=new B.b("(?:i'm|i am|i) (?:(?:only|just) )?(?:paying|pay|covering|cover)(?: (?:only|just))? (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: of (?:it|that))?","part")
D.eCH=new B.b("between (?<k>\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?","div")
D.eDy=new B.b("(?:i |we )?(?:only kept|kept only) the (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) [a-z ]+","part")
D.eI1=new B.b("(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) of us[\\s,]+(?:(?:so|that is) )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) each","part")
D.eOC=new B.b("(?:for (?:two|both)(?: of us)?[\\s,]+)?my half","half")
D.ePO=new B.b("[a-z]+ (?:pays|paid|is paying|covers|covered) (?:his|her|their)(?: own)? (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:himself|herself|themselves|of it|of that))?","minus")
D.dY3={"":0,and:1,my:2,the:3}
D.eYH=new B.a2(D.dY3,4,x.M)
D.dZj={it:0,that:1,this:2,one:3,first:4,second:5}
D.eYK=new B.a2(D.dZj,6,x.M)
D.dYn={one:0,ones:1,other:2,first:3,second:4,third:5,last:6,both:7,cheaper:8,bigger:9,smaller:10,with:11,about:12,from:13}
D.eYT=new B.a2(D.dYn,14,B.a3("a2<aw?>"))
D.dZp={savings:0,gov:1}
D.eZf=new B.a2(D.dZp,2,x.M)
D.dW1={subscription:0,membership:1,ticket:2,tickets:3,app:4,bill:5,game:6,games:7,class:8,classes:9,package:10}
D.eZt=new B.a2(D.dW1,11,x.M)
D.dWc={subs:0,insurance:1,phone:2,transit:3,travel:4,housing:5,sport:6}
D.f_m=new B.a2(D.dWc,7,x.M)
D.dVB={tank:0,top:1,fine:2,club:3,show:4,lock:5,paint:6,iron:7,fan:8,pot:9,bin:10,ring:11,watch:12,tie:13,suit:14,dip:15,ice:16,max:17,bolt:18,next:19,gap:20,boots:21,target:22,via:23,ola:24,curb:25,stuff:26,things:27,calm:28,medium:29,action:30,wish:31,crown:32,filling:33,pay:34}
D.f_B=new B.a2(D.dVB,35,x.M)
D.f_Z=new B.eR([5,10,20,50,100,200],B.a3("eR<l>"))
D.dVj={says:0,said:1,thinks:2,remembers:3}
D.f0L=new B.a2(D.dVj,4,x.M)
D.dUU={trip:0,holiday:1,vacation:2,car:3,bar:4,ate:5,market:6,ticket:7,tickets:8,baby:9,dog:10,cat:11,flat:12,apartment:13,game:14,nails:15,phone:16,garden:17,table:18,bag:19,copies:20,printing:21,tank:22,gardening:23,horse:24,show:25,club:26,course:27,class:28,meal:29}
D.f0S=new B.a2(D.dUU,30,x.M)
D.dZV={cash:0,paypal:1,savings:2}
D.f0Y=new B.a2(D.dZV,3,x.M)
D.dZn={since:0,until:1,till:2,from:3,starting:4,starts:5,ends:6,ending:7,runs:8,cancelled:9,canceled:10}
D.f15=new B.a2(D.dZn,11,x.M)})();(function staticFields(){$.elh=B.D(x.N,B.a3("p8?"))
$.dnP=!1
$.d4A=null
$.djF=!1
$.uv=!1
$.d4S=!1
$.dkd=B.D(x.N,B.a3("d_"))
$.e7L=B.aO(["subs","housing","power","insurance","phone"],x.N)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"f7X","azE",()=>{var v=D.hk.gci()
return"(?:"+v.ad(v,"|")+")"})
w($,"f7x","dX0",()=>{var v,u,t,s=B.d([],B.a3("F<bA<j,p8>>"))
for(v=$.FQ().gdr(),v=v.gH(v);v.k();){u=v.gv()
t=u.a
if(t.length>=6&&!C.c.j(t," "))s.push(u)}return s})
w($,"f4q","d00",()=>{var v=B.a3("F<EB>")
return B.bq(["pets",B.d([A.nG("Dog","dogs?|puppy|hunde?","dog|puppy|leash|kennel|poop bag|poo bag"),A.nG("Cat","cats?|kitten|katzen?","cat |cat$|kitten|kitty|litter|cattery|scratching"),A.nG("Horse","horses?|riding|pferde?","horse|farrier|hoof|saddle|hay"),A.nG("Birds","birds?|v\xf6gel","bird"),A.nG("Aquarium","fish|fishes|aquari[a-z]*|fish ?tank|fische|terrari[a-z]*","fish|goldfish|guppy|guppies|koi|aquari|terrari|water plants?"),A.nG("Small pets","small (?:pets|animals)|hamsters?|rabbits?|bunny|bunnies|guinea pigs?","hamster|rabbit|bunny|guinea pig|gerbil|hay")],v),"car",B.d([A.nG("Car","car|vehicle|auto","car|tire|tyre|mechanic|garage|oil change|brake|mot|wiper|toll|parking|fine|speeding|driving"),A.nG("Bike","bike|bicycle|cycling|fahrrad","bike|bicycle|inner tube|helmet"),A.nG("Motorbike","motorbike|motorcycle|motorrad","motorbike|motorcycle"),A.nG("Parking","parking|parken","park")],v),"transit",B.d([A.nG("Bus & train","bus|train|trains|metro|subway|bahn","bus|train|subway|metro|tube|tram|rail|oyster|pass"),A.nG("Taxi","taxis?|uber|cabs?","taxi|cab|uber|lyft|bolt|ride")],v),"health",B.d([A.nG("Dentist","dentist|teeth|dental|zahnarzt","dent|teeth|braces|crown|filling|orthodon"),A.nG("Doctor","doctors?|arzt","doctor|gp|specialist|dermat|hospital|physio|therap|surgery|checkup"),A.nG("Pharmacy","pharmacy|medicine|medication|apotheke","medic|meds|pharm|chemist|pill|prescription|painkiller|vitamin|aspirin|ibuprofen")],v)],x.N,B.a3("A<EB>"))})
w($,"f11","dRr",()=>{var v,u,t=B.d([],x.w)
for(v=D.dNX.gdr(),v=v.gH(v);v.k();){u=v.gv()
t.push(new B.b(B.c("(?<![\\w'])(?:"+u.a+")(?![\\w'])",!1,!1,!1),u.b))}return t})
w($,"faC","dZI",()=>{var v,u,t=B.d([],x.w)
for(v=D.dQS.gdr(),v=v.gH(v);v.k();){u=v.gv()
t.push(new B.b(B.c("(^\\W*|\\b(?:at|from|to|in|and|then)\\s+)(?:"+u.a+")(?=\\s+(?:(?:was|for|it was|spent)\\s+)?[$\xa3\u20ac]?\\d)",!1,!1,!1),u.b))}return t})
w($,"fcg","e0a",()=>B.c("(\\b(?:on|from|since|dated|date) (?:the )?)?(?<![\\d.,/])(\\d{1,2})/(\\d{1,2})(?:/(?:20)?(\\d\\d))?(?![\\d/])",!1,!1,!1))
w($,"fe4","e1P",()=>B.c("\\b(?:(tooth) (paste|brush(?:es)?)|(sun) (screen|glasses)|(key) (boards?)|(back) (packs?)|(under) (wear)|(mouth) (wash)|(wash) (cloths?)|(sand) (wich(?:es)?)|(smooth) (ies?)|(break) (fast)|(head) (sets?|phones)|(air) (fare)|(skate|snow|white) (boards?)|(motor|bi) (cycles?)|(drug) (stores?)|(house) (plants?)|(note) (books?)|(super) (markets?)|(den) (tists?)|(super) (glue)|(phar) (macy)|(ham|cheese) (burgers?)|(pan) (cakes?)|(lap) (tops?)|(sweat) (shirts?|pants)|(dish) (washers?))\\b(?!\\s+off)",!1,!1,!1))
w($,"f1S","dSd",()=>B.c("(?<![\\w-])(?<!(?:\\b(?:a|an|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|the|few|couple|couple of|several|many|half|[a-z]+teen|[a-z]+ty)|\\d)[ -])hundred(?![\\w-])(?! percent| ?%| times)",!1,!1,!1))
w($,"f5m","dVd",()=>B.c("(?<![\\d.,])([1-9]\\d{0,2})\\.(\\d{3})(?![\\d.,])(?! (?:a|per|the) )",!0,!1,!1))
w($,"f8A","dXP",()=>B.c("(?<![\\w.,])\\.(\\d\\d)(?![\\d.])",!0,!1,!1))
w($,"f98","dYk",()=>B.c("(?<![\\d.,])(\\d{1,3}) (?:oh|o) ([1-9])(?![\\d.,])",!1,!1,!1))
w($,"evk","ayY",()=>{var v,u,t,s="CHF",r=x.N
r=B.D(r,r)
for(v=$.dc2().gdr().gH(0);v.k();){u=v.gv()
t=u.a
if(!$.ayZ().ag(t)&&!D.A_.ag(t)&&t!=="bucks")r.m(0,t,u.b)}r.m(0,"franc",s)
r.m(0,"swiss franc",s)
r.m(0,"swiss franks",s)
r.m(0,"franken",s)
r.m(0,"zlotties","PLN")
r.m(0,"z\u0142","PLN")
r.m(0,"korunas","CZK")
r.m(0,"koruny","CZK")
r.m(0,"k\u010d","CZK")
r.m(0,"norwegian kroner","NOK")
r.m(0,"swedish kroner","SEK")
r.m(0,"kronor","SEK")
r.m(0,"krona","SEK")
r.m(0,"crowns","kr")
r.m(0,"kr","kr")
return r})
w($,"evo","ayZ",()=>{var v,u,t,s=x.N
s=B.D(s,s)
for(v=$.dc2().gdr().gH(0);v.k();){u=v.gv()
t=u.a
if(C.c.j(t,B.c("[$\xa3\u20ac\xa5\u20a9\u20ba\u20b9\u20aa\u20b1]",!0,!1,!1)))s.m(0,t,u.b)}return s})
w($,"evg","ayX",()=>{var v=B.dfD(D.A_.gci(),!0,x.N)
C.b.C(v,$.ayY().gci())
return A.d1u(v)})
w($,"evn","d7I",()=>A.y1("(?<![a-z])("+A.d1u($.ayZ().gci())+")\\s?(\\d[\\d,]*(?:\\.\\d+)?)"))
w($,"evf","dqu",()=>A.y1("(\\d[\\d,]*(?:\\.\\d+)?)\\s?("+A.d1u($.ayZ().gci())+")(?!\\d)"))
w($,"evm","dqz",()=>B.c("^[$\xa3\u20ac]$",!0,!1,!1))
w($,"evp","d7J",()=>{var v=$.ayX()
return A.y1("(?<![\\d.,])(\\d[\\d,]*(?:\\.\\d+)?(?: \\d\\d)?)\\s*("+v+")(?![\\w])(?:(?:\\s+and)?\\s+(\\d{1,2})(?:\\s*(?:rappen|cents?|pence|centimes|ore|\xf8re)(?![\\w])|(?![\\d.,]|\\s*(?:%|percent|"+v+"|for |times ))))?")})
w($,"evi","dqw",()=>A.y1("(?<![\\w])(chf|usd|gbp|eur|pln|czk|dkk|nok|sek|aud|cad|hkd|nzd|sgd|jpy|cny|krw|inr|thb|brl|mxn|zar|idr|ils|huf|isk|myr|ron)\\s(\\d[\\d,]*(?:\\.\\d+)?)"))
w($,"evj","dqx",()=>A.y1("(\\d{1,2})\\s(rappen|centimes)(?![\\w])"))
w($,"evq","dqA",()=>A.y1("^\\s+(?:of\\s)"))
w($,"evh","dqv",()=>A.y1("^\\W*((?:(?:no|nope|sorry|oh|wait|actually|i mean|i meant|that|it|they|those|was|were|is|are|that's|it's|in|but|and|yes|not|all|both|everything|of them|of course|the|prices?|amounts?|euros but|dollars but|pounds but|not euros|not dollars|not pounds)[\\s,.]+)*)("+$.ayX()+")(?:[\\s,]+(?:not (?:euros|dollars|pounds)|instead(?: of (?:euros|dollars|pounds))?|please|though|actually|of course|sorry|by the way|i mean|i think))?\\W*$"))
w($,"evl","dqy",()=>A.y1("^\\W*("+$.ayX()+")\\s(\\d\\d)\\W*$"))
w($,"evs","dqC",()=>{var v=D.qI.gci()
return v.ad(v,"|")})
w($,"evr","dqB",()=>{var v=$.dqC()
return A.y1("(?<![\\w-])(?:(a|"+v+")\\s(hundred)(?:\\sand)?\\s?)?((?:"+v+")(?:[\\s-](?:"+v+"))?)?\\s("+$.ayX()+")(?![\\w])(?:\\s((?:"+v+")(?:[\\s-](?:"+v+"))?)(?![\\w-]))?")})
w($,"f_R","dQu",()=>B.c("(?<=\\d(?: with [a-z]+)?)[\\s,.]+(?:(?:and|but|so|oh|um|uh|of which)\\s+)*(?=(?:(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))? (?:pays|paid|paying|covering|is paying|are paying|will pay|covers|covered|is covering|will cover|picks up|picked up|treated me to|takes|is taking|reimburses|is reimbursing|refunds) (?:half|(?:for )?(?:that|it|all of it|both|the [a-z]+)|[$\xa3\u20ac]?\\d[\\d.,]*(?: of (?:that|it))?)\\W*$|(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))?(?:'s| is) chipping in [$\xa3\u20ac]?\\d[\\d.,]*|(?:he|she|they)(?:'s|'re|'ll| is| are| will| gave| pays) .*me [$\xa3\u20ac]?\\d[\\d.,]*|[$\xa3\u20ac]?\\d[\\d.,]* (?:of (?:that|it|which) )?(?:i'm|i am|i'll be|i will be|i'll|i) (?:getting|get) back|[$\xa3\u20ac]?\\d[\\d.,]* with (?:the )?tip\\W*$|[$\xa3\u20ac]?\\d[\\d.,]* (?:is|are|was|were) for [a-z]+\\W*$|[$\xa3\u20ac]?\\d[\\d.,]* (?:dollars? |bucks |pounds? |quid |euros? )?off with\\b|(?:i )?got [$\xa3\u20ac]?\\d[\\d.,]* back\\W*$|(?:i )?gave (?:them |him |her )?[$\xa3\u20ac]?\\d[\\d.,]*\\W*$|(?:i )?round(?:ed)?(?: it)?(?: up)? to [$\xa3\u20ac]?\\d[\\d.,]*\\W*$|(?:or was it|or) [$\xa3\u20ac]?\\d[\\d.,]*\\W*(?:$|i think)|(?:(?:that's|that was) a )?typo\\b|(?:i )?(?:sent|returned|took) (?:it|that|them) (?:back|yesterday|today)?\\W*$|(?:split|divide|turn|make) (?:it|that) (?:in|into|to) \\S*\\d\\S* and \\S*\\d\\S*$|(?:swap|switch) (?:them|those|the)\\b|i (?:mixed|got) (?:them|those) (?:mixed )?up|both (?:in |on |by |with )?(?:cash|card|paypal|yesterday|today)\\b|(?:better make (?:it|that)|better) [$\xa3\u20ac]?\\d[\\d.,]*|(?:forget|scratch|delete|cancel) (?:that|it)\\b))",!1,!1,!1))
w($,"f_V","dQx",()=>B.c("[\\s,.]+(?:(?:and|so) )*(?:(?:that makes|that's|makes|that comes to|comes to|total(?: was| is|ling)?|altogether|in total|in all|so)[\\s,]+)+([$\xa3\u20ac]?\\d[\\d.,]*)(?: (?:in total|altogether|total|in all|all together))?\\W*$",!1,!1,!1))
w($,"f_T","dQw",()=>B.c("^(.*\\d.*?)[\\s,]+or\\s+[$\xa3\u20ac]?\\d[\\d.,]*[\\s,]+(?:let's say|say|make it|call it|take|i'd say|let's go with)\\s+([$\xa3\u20ac]?\\d[\\d.,]*)\\W*$",!1,!1,!1))
w($,"f_L","dQp",()=>B.c("^(.*?)([$\xa3\u20ac]?\\d[\\d.,]*) and ([a-z][^\\d,]*?),? (?:where|of which|whereas|with) (?:the )?\\3 (?:was|being|is|were) ([$\xa3\u20ac]?\\d[\\d.,]*)\\W*$",!1,!1,!1))
w($,"f_W","dQy",()=>A.Ac("^(.*\\d.*\\b(?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))[\\s,]+and (?:then )?(?:again )?(?:on )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"f_S","dQv",()=>A.Ac("^(.*\\d\\S*?)[\\s,]+(?:and )?(?:the )?(?:again|same(?: again)?) (?:on )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"f_D","dQj",()=>A.Ac("^\\W*(?:and )?(?:then )?again (?:on )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"f_N","dQr",()=>A.Ac("^(.*?)\\b(?:at|to|in) ([a-z&' ]+?) and ([a-z&' ]+?)[\\s,]+(?:and )?(?:it was|that was|it cost|for|paid|spent) ([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) and ([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)\\W*$"))
w($,"f_Q","dQt",()=>A.Ac("^(?:altogether|in total|total|all together)[\\s,]+([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)[\\s,]+(?:of (?:that|which)[\\s,]+)?([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) (?:at |for |was )?([a-z][^\\d,]*?)[\\s,]+(?:and )?(?:the )?rest (?:at |for |was )?([a-z][^\\d]*?)\\W*$"))
w($,"f_I","dQm",()=>A.Ac("^([a-z][^\\d,]*?) (?:was |were )?([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)[\\s,]+(?:the |a )?([a-z][^\\d,]*?) (?:was )?([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)[\\s,]+(?:and )?the rest (?:was )?[a-z][^\\d]*$"))
w($,"f_K","dQo",()=>A.Ac("^\\W*(?:out )?of the ([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) (?:at|from|for) ([a-z][^\\d,]*?)[\\s,]+([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) (.+)$"))
w($,"f_O","dQs",()=>A.Ac("^\\D*\\b(?:if|whether|was it|either)\\b\\D*([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)\\W+or\\W+([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)\\W+(?:it was |was it )?(?:take|let's say|say|make it|go with|let's take)\\s+(.*\\d.*)$"))
w($,"f_G","dQl",()=>A.Ac("^\\W*(?:(?:christmas|xmas|birthday) )?(?:presents|gifts)(?: for)?[\\s:,]+(.*\\d.*[a-z].*\\d.*)$"))
w($,"f_M","dQq",()=>B.c("^(?:(?:and|but|so|then|that|now) )*(?:(?:that|it|this|they|those|these)(?:'s| was| is| were| are|'re) |both |all of |all (?:three|two|four|yesterday|\\^|@)|everything |(?:the )?same (?:thing )?again $|\\d+ (?:more|less|extra) $|get rid of |ditch (?:that|it) |drop (?:that|it) |delete |remove |cancel (?:that|it|the) |scratch (?:that|it|the) |undo |never ?mind |nevermind |forget (?:it|that|about|the) |make (?:that|it) |(?:first|second|third|last) one \\$?\\d|correct (?:it|that|this) |change |split \\d (?:ways|between|by)|split (?:it|that|with|in|by|between)|half of (?:it|that)|(?:put|move) (?:that|it|them|both) |the (?:first|second|third|fourth|last|middle|previous|other) (?:one|was|is)|\\d+ (?:of (?:that|it|which))|of (?:that|which) )",!0,!1,!1))
w($,"f_P","a4f",()=>B.c("^(?:at|for|on|from|in|of|to|with|by|into)$",!0,!1,!1))
w($,"f_H","d_W",()=>B.c("^(?:for|was|were|cost|is|at|about|around|spent|paid|to|came|of|like|only|roughly|just)$",!0,!1,!1))
w($,"f_X","dQz",()=>B.c("(?<![\\w'])(?:withdrew|withdraw|withdrawal|withdrawn|atm(?! (?:fees?|charges?))|cash ?machine|cash ?point|cashpoint|cashed out|(?:took|taken|pulled|got|drew) (?:\\$?\\d+ )?(?:out|@ out|@ from)|(?:took|pulled|got) out|got \\$?\\d+ @|\\$?\\d+ out)(?!\\w)",!0,!1,!1))
w($,"f_F","daJ",()=>B.c("(?<!security |rental )\\b(?:deposit(?:ed)?|paid in|banked)\\b(?! back)",!0,!1,!1))
w($,"f_U","daK",()=>B.c("\\b(?:top(?:ped|ping)? up|load(?:ed)?|reload(?:ed)?|refilled|charged up)\\b",!0,!1,!1))
w($,"f_J","dQn",()=>B.c("\\b(?:mov(?:e|ed|ing)|transfer(?:red|ring|s)?|shift(?:ed)?|send|sent|put|stash(?:ed)?|sav(?:e|ed|ing)|add(?:ed)?|push(?:ed)?|swap(?:ped)?|convert(?:ed)?|wire[d]?|took|take|pull(?:ed)?|invest(?:ed)?|set aside|go(?:es)?|went|switch(?:ed)?)\\b",!0,!1,!1))
w($,"f_E","dQk",()=>B.c("\\b(?:(?:set|put|laid) (?:\\$?\\d+ )?(?:aside|away|by|to the side)|stashed(?: away)?|saved(?: up)?|tucked away|squirreled away)\\b",!0,!1,!1))
w($,"eTC","dK0",()=>B.c("(?:^| )(?:both(?: of (?:them|those|these))?|all of (?:them|it|those|these|that)|all (?:three|four|five|two|entries)|all(?= (?:\\^|@|was|were|in|with|from|wrong|on))|everything|the lot|them all|all)(?= |$)",!0,!1,!1))
w($,"eTD","azq",()=>B.c("(?:^| )(?:delete|remove|cancel|drop|scrap|scratch(?= (?:that|it|the))|erase|get rid of|take (?:out|off|away)|forget(?: about)?|ditch|leave out|skip|never ?mind|clear|lose|don't (?:count|add|book|log|want)|doesn't count|didn't (?:buy|get|happen|pay)|wasn't (?:me|mine)|already (?:have|logged|entered|added|booked|there|in there)|i take (?:that|it) back|not mine)(?= |$)",!0,!1,!1))
w($,"eTE","d_P",()=>B.c("^(?:minus|plus|book|wrong|right|correct|change|changed|correct|corrected|update|edit|edited|should|supposed|recurring|instead|rather|mistake|mistaken|flat|even|fact|entry|entries|category|move|switch|mark|set|under|goes|belongs|counts|count|split|half|divide|divided|round|rounded|tip|discount|off|coupon|voucher|income|expense|deposit|also|half|twice|double|same|again|happened|refund|refunded|misheard|misread|looked|look|see|says|said|checked|reads|incl|including|included|tax|dollar|great|nice|good|fun|everything|expensive|cheap)$",!0,!1,!1))
w($,"eTL","dad",()=>B.c("^(?:(?:and|but|so|then|also|actually|oh|um|uh|well|ah|okay|ok|yeah|please|no|,|\\.) )+",!0,!1,!1))
w($,"eTM","dK7",()=>B.c("^(?:including|incl|inclusive of|with) (?:the |a )?(?:bottle )?(?:deposit|tax|vat|shipping|delivery|bags?|service)(?: of)? \\$?\\d+$",!0,!1,!1))
w($,"evw","dqD",()=>B.c("^(?:gave|give|sent|send|borrowed|lent|loaned|owed|received|receive|earned|sold|won|found|refund(?:ed)?|venmoed|zelled|reimbursed|visited|visit|stopped|met|saw|watched|fixed|got|returned|with|random|called|tip|tipped|charged|extra|own)$",!0,!1,!1))
w($,"eUc","azs",()=>A.w("\\b(?:not|never|hasn't|haven't|didn't|did not|won't|wouldn't|can't|cannot|couldn't|refused|have to|has to|need to|needs to|must|should|might|may|maybe|want to|wanted to|going to|gonna|will|i'll|planning to|plan to|forgot to|still|yet|unless|if|try to|trying to|until|before)\\b"))
w($,"eUj","dKs",()=>{var v=" ",u="tax bill",t="rent deposit",s="rent broker fee"
return B.d([new B.b(A.w("^\\W*(?:i was |while |when |on )?(?:returning|coming back|heading back|driving back) (?:home |back )?(?:from|to) [a-z ]+? (?=(?:i|we) (?:got|grabbed|had|bought|picked up|stopped|paid|ate)\\b)"),""),new B.b(A.w("\\bsold (?:me )?on (?:the|this|that) idea\\b"),v),new B.b(A.w("\\bincome protection\\b"),"life"),new B.b(A.w("\\b(?:received|got) (?:an?|the|my) (?:invoice|bill) (?:from|for) (?:the |my )?(?=[a-z])"),""),new B.b(A.w("\\bwithin \\d+ (?:days|weeks|months)\\b"),v),new B.b(A.w("\\b(?:spent|used|spending|using|blew) (?:all |some |part )?(?:of )?(?:my|the|our) (?:[a-z]+ )?(?:refund|bonus|paycheck|salary|winnings|tips|cashback) (?:on|for|to buy|at) "),""),new B.b(A.w("\\bsalary (?=negotiation|book|calculator|app)"),""),new B.b(A.w("\\bincome tax(?:es)?\\b(?!.*\\b(?:return|refund|back)\\b)"),u),new B.b(A.w("\\breceived (?:my|the|our|an) (?:order|package|delivery|parcel)\\b[\\s,]*(?:from |with |of )?"),""),new B.b(A.w("\\bchang(?:ed|ing) (?:the |my )?oil\\b"),"oil change"),new B.b(A.w("\\bsigned (?:a |the |my )?(?:new )?lease\\b"),"rent"),new B.b(A.w("[\\s,]*\\b(?:and |but )?(?:(?:(?:my|the) )?[a-z]+(?: will|'ll| is going to| should| might| has to| promised to| still has to)|i(?:'ll| will| should| might)) (?:probably |hopefully )?(?:pay me back|reimburse(?: me)?|refund(?: me| it)?|get (?:it|that|this|them|the money|my money)(?: all)? (?:back|refunded|reimbursed)|be reimbursed|pay (?:it|that) back|give (?:it|me) (?:back|half))(?: (?:later|tomorrow|next week|for it|soon))?\\b[\\s,]*"),v),new B.b(A.w("[\\s,]*\\b(?:the |my )?insurance (?:didn't|did not|doesn't|does not|won't|will not|refused to) (?:pay|cover|reimburse)(?: (?:it|for it|that|anything|me))?\\b[\\s,]*"),v),new B.b(A.w("\\b(?:got|came|went|just|drove|walked|headed) back (?:from|to) (?:the |my |a )?(?!(?:the|my|a)\\b)[a-z]+(?: (?:for|and (?:got|bought|had|ordered))\\b|,|(?= [a-z]+ \\d)) ?(?=[a-z])"),""),new B.b(A.w("\\b(?:got|picked up) (?:my |the |our )?([a-z]+(?: [a-z]+)?) back from (?:the |my )?(?:repairs?|repair shop|shop|mechanic|garage|tailor)\\b"),"$1 repair"),new B.b(A.w("\\b(?:returned|gave back|dropped off|brought back) (?:the |my |our )?(rental car|rental|hire car|rental van|moving van|scooter|u-?haul|library books?)[\\s,]+(?:and )?(?=[a-z])(?!got\\b|minus\\b|deposit\\b|less\\b)(?:(paid|cost|was)\\b)?"),"$1|$2"),new B.b(A.w("\\b(?:won|earned) (?:me )?(?:a|the|my) (?:treat|reward|break)\\b"),v),new B.b(A.w("^\\D*\\b(?:won|earned|returned|sold)\\b\\D*? (?:but|and) (?:i |we |still )*(?:paid|had to pay|spent|bought) (?=\\D*[a-z]{3,}\\D*\\d+(?:\\.\\d+)?\\W*$)"),""),new B.b(A.w("\\b(?:freelance|overtime) (?=[a-z]*(?:sitter|designer|writer|editor|artist|developer|photographer|cleaner|nanny)\\b)"),""),new B.b(A.w("\\b(?:i )?(?:used|with|using) (?:my |a |the )?gift card(?: (?:for|on|at)\\b|,)? ?(?!(?:for|of|worth) \\D?\\d)(?=[a-z])"),""),new B.b(A.w("\\bpaid (?:the|a|my|our) deposit (?:for|on) (?:the |a |my |our )?"),"paid for "),new B.b(A.w("\\b(?:to |for )?celebrat(?:e|ed|ing) (?:my |the |our )?(?:bonus|raise|refund|promotion|salary)\\b"),v),new B.b(A.w("\\bbonus (?=(?:dinner|lunch|drinks|party)\\b)"),""),new B.b(A.w("\\binterest[ -]free\\b"),v),new B.b(A.w("\\b(?:because|since|as|after) (?:i |we )?(?:had )?(?:returned|sent back|took back) (?:the |my )?(?:old |other |first )(?:ones?|pair|[a-z]+)\\b"),v),new B.b(A.w("\\b(?:still )?waiting (?:for|on) (?:my|the|a) (?:refund|money|reimbursement)(?: back)?(?: from| for)?\\b|\\brefund (?:is )?still pending\\b"),v),new B.b(A.w("^\\W*(?:i |we )?(?:paid|sent|owed)(?: my| the| back)? (?:taxes|tax|irs|taxman|tax office)\\b"),u),new B.b(A.w("\\bkey deposit\\b"),t),new B.b(A.w("\\b(?:it was |they were |was |were )?sold out(?: so)?\\b"),v),new B.b(A.w("\\b(?:from|with|out of|off) (?:my|the) (?:[a-z]+ )?(?:bonus|salary|paycheck|refund|winnings|tips)\\b"),v),new B.b(A.w("\\b(?:broker|agent|agency|estate agent|realtor)(?:s|.s)? commission\\b"),s),new B.b(A.w("\\bcommission (?:for|to) the (?:broker|agent|realtor)\\b"),s),new B.b(A.w("\\bbonus (?=cards?\\b|points\\b|pack\\b|track\\b)"),""),new B.b(A.w("\\bovertime (?=parking\\b)"),""),new B.b(A.w("\\b(?:refund|return) (?=policy\\b|protection\\b|insurance\\b)"),""),new B.b(A.w(",? (?:and|but) [a-z]+ (?:gave|paid|sent) me nothing(?: back)?\\b"),""),new B.b(A.w("\\bpaid(?: the| my| some)? interest\\b"),"paid loan interest"),new B.b(A.w("\\b(?:owed|owe|paid) the irs\\b"),u),new B.b(A.w("^\\W*(?:i |we )?(?:paid|put down|pay)(?: the| a| my| our)? (?:security |rent |rental )?deposit\\b(?! for| on)"),t)],x.w)})
w($,"eUm","dKt",()=>A.w("\\b(?:(?:they|he|she|it|store|shop) )?(?:not|never|hasn't|haven't|has not|have not|still (?:haven't|hasn't)|didn't|did not|won't|refused to)(?: (?:been|be|get|got|gotten|yet|a|me|my))* (?:refund(?:ed)?|reimbursed?|returned?|credited|received?|paid me(?: back)?|sold)(?: (?:me|yet))*(?: for)?\\b|\\b(?:refund|reimbursement) (?:pending|is pending|not here yet|still missing)\\b"))
w($,"eUh","dal",()=>A.w("\\b(?:returned (?!from\\b|home\\b|to\\b|the (?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))|(?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:to|i)\\b|(?:his|her|their|my) (?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))))|returning |return of |returns? (?:from|at|to)\\b|(?:sent|took|brought|shipped|mailed|gave|sending|taking|bringing) back (?!to\\b)(?![$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))|(?:sent|took|brought|shipped|mailed|sending|taking|bringing) (?!me\\b|him\\b|her\\b|us\\b)(?:[a-z][a-z' -]*?) back\\b(?! (?:home|to (?:work|school|the (?:office|airport|hotel|station)))\\b)|(?:amazon|zara|zalando|ikea|h&m|online) returns?\\b|(?<!^\\W*)returned\\b|return (?:went through|came through|was processed|is through|got processed)\\b|(?:went|gone|goes|going|is|are) back(?= *(?:,|\\d|\\W*$|to the (?:store|shop)))|(?<!\\b(?:deposit|tax|train|flight|bus|plane|ferry|day|open|happy|first|rail) )return(?=,? (?:of |for )?(?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))))"))
w($,"eU3","dKf",()=>A.w("\\b(?:(?:got|get|getting|received|have|had) (?:my |the )?(?:[a-z][a-z' -]*? )?(?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:of it )?(?:back|refunded|returned|reimbursed)|got (?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))|refund(?:ed|s)?|reimburse(?:d|ment)|money back|cash back|(?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:back|refunded|returned|credited|refund)|credited(?: me)?|chargeback|charge back)\\b"))
w($,"eUn","dKu",()=>A.w("\\b(?:exchanged|cancel(?:l?ed|lation|ed)|called off|backed out|pulled out|withdrew from|contract|warranty|broken|defective|damaged|faulty|never (?:arrived|came|showed)|didn't (?:arrive|come|fit|work)|overcharged|double charged|charged twice|wrong|recalled|complained|deposit|down payment|tax|taxes|irs|for the|package|order|parcel|return|insurance)\\b"))
w($,"eUb","dKm",()=>A.w("([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))([a-z\\s,.']*?)[\\s,.]+((?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*(?:(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)[\\s,]+)?(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*)([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))((?:[\\s,]+(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)|(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)|myself))*)\\W*$"))
w($,"eU5","dKh",()=>A.w("^(.*?)[\\s,]+(?:minus|less|after) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: (?:for|in|of))?(?: (?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps))?[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"))
w($,"eU7","azr",()=>A.w("\\b(?:minus|less|after|kept|keeps?|charged|deducted|withheld|(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps))\\b"))
w($,"eUg","dKq",()=>A.w("([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))[\\s,.]+((?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*)(\\d{1,2}) ?(?:%|percent)((?:[\\s,]+(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)|(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)|restocking|cancellation|cancelation|handling|fee))*)\\W*$"))
w($,"eUf","dKp",()=>A.w("\\d (?:of (?:it|that|them|which)|is for|was for)\\b"))
w($,"eUi","dKr",()=>B.d([new B.b(A.w("^\\W*(?:i |we )?gave back (?:the )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:that )?i (?:had )?borrowed(?: from ([a-z]+))?\\W*$"),new A.bXj()),new B.b(A.w("^\\W*(?:my )?([a-z]+) paid back (?:the )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:that )?i (?:had )?(?:lent|loaned|gave)(?: (?:him|her|them))?\\W*$"),new A.bXk()),new B.b(A.w("^\\W*(?:my |the )?([a-z][a-z' -]*?) overcharged me and (?:sent|gave|paid)(?: me)?(?: back)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back)?\\W*$"),new A.bXl()),new B.b(A.w("^\\W*(?:i )?(?:got|received) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:back )?for (?:the |my )?(?:empty |empties|bottles|cans| )+\\W*$"),new A.bXw()),new B.b(A.w("^\\W*(?:i )?(?:got )?money back from the water company[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bXH()),new B.b(A.w("^\\W*(?:i )?babysat[a-z ]*[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bXS()),new B.b(A.w("^\\W*(?:my |the )?insurance (?:paid|pays|covered) for (?:the |my )?([a-z][a-z' -]*?)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bY2()),new B.b(A.w("^\\W*(?:the )?([a-z][a-z' -]*?) paid me back ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bY3()),new B.b(A.w(y.a),new A.bY4()),new B.b(A.w("^\\W*(?:i |we )?got back ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:from|for|at) (?:the |my )?([a-z][a-z' -]*?)\\W*$"),new A.bY5()),new B.b(A.w("^\\W*(?:my |the )?((?:[a-z]+ )?insurance|class action|settlement|lawsuit)(?: thing| case| company)? (?:finally )?(?:came through|came in|(?<!insurance )paid|(?<!insurance )paid out)(?: with)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bY6()),new B.b(A.w("^\\W*(?:i )?(?:got )?(?:the )?money from (?:my )?([a-z]+) for (?:the |my )?([a-z][a-z' -]*?)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bXm()),new B.b(A.w("^\\W*(?:my |the )?(?:expenses?(?: report)?|reimbursement)(?: money)? (?:came|went|got|was|were|has been|is) (?:through|in|back|paid(?: out)?|approved|reimbursed|refunded)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bXn()),new B.b(A.w("^\\W*(?:got )?(?:a )?price (?:adjustment|match|protection)(?: (?:from|at) ([a-z' ]+?))?[\\s,]+(?:i )?(?:got )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back)?(?: from ([a-z' ]+?))?\\W*$"),new A.bXo()),new B.b(A.w("^\\W*(?:i |we )?(?:got|get|received) (?:half|some|part|most|all) (?:of )?(?:my |the |our )?money back (?:from|for|on) (?:the |my )?([a-z][a-z' -]*?)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bXp()),new B.b(A.w("^\\W*(?:i |we )?(?:returned|sent back|took back|brought back) (?:the |my |a )?([a-z][a-z' -]*?)[\\s,]+.*\\b(?:refund|refunded|got back)(?: was| is| of| came to)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bXq()),new B.b(A.w("^\\W*(?:got )?cash ?back (?:from|on|for) (?:the |my )?(?:credit |debit )?(?:card|[a-z]+)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bXr()),new B.b(A.w("^\\W*(?:i )?(?:got|had|earned|received) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:in|of) tips\\W*$"),new A.bXs()),new B.b(A.w("^\\W*(?:i |we )?((?:walked|washed|cleaned|helped|painted|fixed|moved|watched) [a-z' ]+?)[\\s,]+(?:and )?(?:i )?(?:got|earned|made|received)(?: paid)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: for (?:it|that))?\\W*$"),new A.bXt()),new B.b(A.w("^\\W*(?:somebody|someone|(?:the|a|my|our) (?:guy|girl|man|woman|lady|stranger|student|buyer|neighbou?r)) (?:bought|took) (?:my |our )([a-z][a-z' -]*?)(?: for)?[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bXu()),new B.b(A.w("^\\W*(?:my )?(?:vinted|ebay|depop|poshmark|etsy|facebook|craigslist) sale[\\s,]+(?:of )?(?:the |my )?([a-z][a-z' -]*?)[\\s,]+(?:for )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bXv()),new B.b(A.w("^\\W*(?:i )?(?:got|made) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) for (?:my|the|our) old ([a-z][a-z' -]*?)\\W*$"),new A.bXx()),new B.b(A.w("^\\W*(?:my )?([a-z]+) (?:slipped|handed|tipped) me (?:a )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bXy()),new B.b(A.w("^\\W*(?:i )?found (?:a )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: bill| note)? (?:on|in|under|at) [a-z ]+\\W*$"),new A.bXz()),new B.b(A.w("^\\W*(?:i |we )?(?:gave|paid) (?:my )?([a-z]+) (?:his|her|their|the) (?:money )?back[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$|^\\W*(?:i |we )?gave (?:my )?([a-z]+) (?:his|her|their) money back[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bXA()),new B.b(A.w("^\\W*(?:the )?(?:irs|tax office|taxman|hmrc) (?:sent|gave|paid|owed)(?: me| us)(?: back)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bXB()),new B.b(A.w("^\\W*(?:my |the |a )?([a-z ]*?(?:client|customer|job|gig|shift)) paid(?: me| us)?(?: the invoice| his invoice| her invoice)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bXC()),new B.b(A.w("^\\W*(?:my |the )?invoice (?:was |got )?paid by (?:the |my |a )?([a-z]+) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bXD()),new B.b(A.w("^\\W*(?:the |our |my )?(garage sale|yard sale|flea market|bake sale|lemonade stand) (?:made|brought|got|earned)(?: in)?(?: me| us)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bXE()),new B.b(A.w("^\\W*(?:my )?[a-z]+ (?:bought|took) (?:my |the )([a-z][a-z' -]*?) (?:off|from) (?:of )?(?:me|us)(?: for)?[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bXF()),new B.b(A.w("^\\W*(?:my )?([a-z]+) (?:gave|paid|sent|venmoed) me (?:back )?(?:(?:his|her|their) (?:half|share|part|third) (?:of|for)|for) (?:the |my |our )?([a-z][a-z' -]*?)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bXG()),new B.b(A.w("^\\W*(?:my )?([a-z]+) (?:is|are) (?:giving|sending|paying) (?:me|us) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bXI()),new B.b(A.w("^\\W*(?:i )?(?:got|received) (?:a )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:cash )?(?:gift|present) from (?:my )?([a-z ]+?)\\W*$"),new A.bXJ()),new B.b(A.w("^\\W*(?:i )?(?:got|received) (?:some )?(?:money|cash) for my birthday[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bXK()),new B.b(A.w("^\\W*(?:the |my )?(child support|alimony|benefits?|stipend|pension|allowance|disability)(?: check| payment| money)? (?:came|arrived|is here|came in|landed|hit)(?: in| through)?[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bXL()),new B.b(A.w("^\\W*(?:got )?(?:my |the )?deposit (?:for|on) (?:the |my )?([a-z][a-z' -]*?) (?:came )?back[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bXM()),new B.b(A.w("^(?!.*\\b(?:bottles?|cans?|key)\\b).*\\bdeposit (?:came )?back[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?:[\\s,]+(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: for (?:the )?[a-z]+| [a-z]+)?)?\\W*$"),new A.bXN()),new B.b(A.w("^\\W*(?:the )?([a-z]+) kept [$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))[\\s,]+(?:and |but |so )?(?:i )?got ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) back\\W*$"),new A.bXO()),new B.b(A.w("^\\W*((?:i |we )?sold [a-z][a-z' -]*?(?: for)?) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))[\\s,]+(?:but |and )?(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?:[\\s,]+(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)|(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)))*\\W*$"),new A.bXP()),new B.b(A.w("\\b((?:[a-z]+ )?insurance)(?: company)? (?:paid|pays|covered|gave|sent)(?: out| me| us| back)+ ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: (?:for|on) (?:the |my )?([a-z][a-z' -]*?))?\\W*$"),new A.bXQ()),new B.b(A.w("^\\W*(?:the |my )?((?:electric|electricity|gas|water|power|phone|utility|internet)(?: bill| company| provider)?) (?:credited me|credited|(?<=bill )credit|gave me|sent me)(?: back)?(?: of)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back)?\\W*$"),new A.bXR()),new B.b(A.w("^\\W*(?:i |we )?(?:sublet|subletting|rented out|renting out)(?: (?:my|the|our|a))? ([a-z][a-z' -]*?)(?: to [a-z]+)?(?: for)?[\\s,]+(?:got |for )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bXT()),new B.b(A.w("^\\W*(?:i |we )?borrowed ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:from|off) (?:my )?([a-z]+)\\W*$"),new A.bXU()),new B.b(A.w("^\\W*(?:my )?([a-z]+) (?:returned|gave back|gave me back|repaid)(?: me)? (?:the |his |her |my )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: (?:that )?i (?:lent|loaned|gave)(?: (?:him|her|them))?)?\\W*$"),new A.bXV()),new B.b(A.w("^\\W*(?:i )?(?:got|received|had|collected) (?:my |some )?tips?[\\s,]+(?:of |for )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bXW()),new B.b(A.w("^\\W*(?:i |we )?((?:babysat|babysitting|dog ?sitting|dog sat|tutoring|tutored|pet ?sitting|house ?sitting|cat ?sitting|mowed|mowing|shoveled|raked|donated (?:plasma|blood))[a-z ]*?)[\\s,]+(?:and )?(?:i )?(?:got|earned|made|received)(?: paid)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: for (?:it|that))?\\W*$"),new A.bXX()),new B.b(A.w("^\\W*(?:i |we )?(?:returned|took back|brought back|dropped off|cashed in)(?: the| my| some| our)? (?:empty |empties|bottles|cans|bottles and cans)+[\\s,]+(?:and )?(?:got |for |back )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back)?\\W*$"),new A.bXY()),new B.b(A.w("^\\W*(?:i |we )?(?:got|received) (?:a )?(?:store credit|credit|voucher|gift card)(?: of| for| worth)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:for|from) (?:the |my )?return(?:ing)?(?: (?:of )?(?:the |my )?([a-z][a-z' -]*?))?\\W*$"),new A.bXZ()),new B.b(A.w("^\\W*(?:a )?charge ?back[\\s,]+(?:of |for |from )?(.*?)([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bY_()),new B.b(A.w("^\\W*(?:(?:i|we|the|my|our|landlord|landlady|got|get|has|have|finally) )*(?:returned |refunded |gave (?:me|us)(?: back)? |sent (?:me|us)(?: back)? |paid (?:me |us )?back )?(?:(?:the|my|our) )?((?:security |rental |rent |apartment )?deposit|down ?payment)(?: (?:was|is|came|got|has been))* ?(?:returned|refunded|back|paid back|sent back)?[\\s,]+(?:of |for )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back| returned| refunded)?\\W*$"),new A.bY0()),new B.b(A.w("^\\W*(?:i |we )?exchanged (?:the |my |a )?([a-z][a-z' -]*?)[\\s,]+(?:and |but )?(?:i )?(?:had to )?(?:paid|pay|added|cost|costs)(?: me)?(?: another| an extra)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: more| extra| on top)?\\W*$"),new A.bY1())],B.a3("F<+(d_,j(e4))>")))
w($,"eUo","dKv",()=>A.w("\\b(?:i|i've|we|we've|it|its|it's|that|they|them|he|she|the|a|an|my|our|some|something|stuff|things|one|two|three|of|to|at|from|for|in|on|and|but|so|then|just|finally|already|now|also|was|were|is|are|been|has|have|had|be|got|get|getting|gets|received|gave|give|sent|send|sending|took|taking|brought|bringing|shipped|mailed|went|goes|going|gone|back|returned|returning|returns?|refund|refunded|refunds|reimbursed|reimbursement|money|cash|credited|me|us|again|worth|cost|price|didn't|doesn't|don't|did not|fit|arrive|arrived|come|came|never|work|broken|broke|defective|damaged|faulty|wrong|size|too|big|small|cancel|canceled|cancelled|cancellation|backed|pulled|out|withdrew|called|off|which|exchanged|because|store|shop|online|amount|full|all|everything|paid|well|okay|oh|um|uh|total|return|by)\\b"))
w($,"eU9","dKk",()=>A.w("^\\W*(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*(?:(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)[\\s,]+)?(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))|\\d{1,2} ?(?:%|percent))((?:[\\s,]+(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)|(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)|(?<=for )[a-z]+))*)\\W*$"))
w($,"eU8","dKj",()=>A.w("\\d.*\\b(?:returned|returning|sent|took|brought|shipped|gave|sending|taking) (?:(?:half|some|part|most|all|one|two) of )?(?:it|them|that|those|these|half|everything)\\b|\\b(?:reimbursed|refunded|covered|paid) (?:half|a third|a quarter)\\b"))
w($,"eUd","dKn",()=>A.w("^(\\D*(?:\\d \\D*)?)([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))[\\s,]+(?:and |but )?one (?:of them |of those )?(?:is going|went|goes|has gone) back[\\s,]+(?:for |that.s )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"))
w($,"eUk","dam",()=>A.w("^\\W*(?:(?:oh|and|then|so|um|uh|also|okay|yesterday|today)\\W+)*(?:(?:i|we) )?(?:just |finally |also )?(?:returned|sent back|took back|brought back|(?:amazon|zara|zalando|ikea|target|h&m|online) returns?|[a-z&]+ refunded(?: me)?(?: for)?(?: the| my)?|(?:sent|took|brought|returned|sent back|took back|brought back) (?:the|my|a|two of|one of)|sold (?:the|my|a)|sent|brought)\\W*$"))
w($,"eUe","dKo",()=>A.w("^\\W*(?:(?:oh|and|then|so|um|uh|also)\\W+)*(?:my )?([a-z]+) (?:just |finally )?(?:paid me|gave me|sent me) back\\W*$"))
w($,"eUa","dKl",()=>A.w("^\\W*(?:(?:oh|and|then|also|so|um|uh|okay|ok|well)\\b\\W*)*"))
w($,"eU6","dKi",()=>A.w(y.a))
w($,"eUl","d_R",()=>A.w("[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))"))
w($,"eU4","dKg",()=>A.w("\\b(?:yesterday|today|(?:on |last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day|last week)\\b"))
w($,"eUw","dKC",()=>C.b.b4(C.c.c0("i you he she it we they me him her us them the a an this that these those my\nyour his our their there here on in at of to for from by with as so or but and\nif when because well oh boy ah um uh hmm hm okay ok yeah yes yep right alright\nsorry wait hold sec second moment let look looking looked see saw seen check\nchecked checking just now actually really exactly precisely precise basically\nprobably maybe perhaps apparently obviously honestly honest anyway though\nstill only even about around roughly approximately almost nearly close closer\nsomewhere something like more think thought guess believe remember remembered\nrecall correctly mean meant know knew sure say says said saying told tell tells\nread reading misread misheard mistake mistaken wrong correct incorrect error\ntypo oops whoops figure number price prices amount sum total bill receipt slip\napp bank card statement account screen display website site online email\nconfirmation invoice check tag label sign register till cashier waiter\nwaitress driver clerk guy lady man woman wife husband friend mom mum dad\nbrother sister boyfriend girlfriend partner is was were are be been being am\nhas had have having do did does done came come comes coming ended up end\nfinally final eventually out turned turns turn went go going got get gets paid\npay cost costs costing charged charge charges charging asked wanted wants took\ntakes shows showed showing shown stands stood listed written wrote put typed\nentered should could would must might may will can not no isn't wasn't don't\ndidn't than all everything altogether overall whole full what where how which\nwho then before earlier too also very quite bit little lot\n's 're 've 'd it's that's i'm i've i'd they're should've must've could've\nwould've there's let's what's paypal reality fact truth memory head\nrounded dollars rang ring rung ringing giving given handed billed billing\nlooks look like booking confirmation reservation menu cheaper cheap expensive\npricier higher lower dearer raised upped increased reduced dropped went going\napps phone computer website page order receipts bills machine terminal reader\ncharge fee tax included including inclusive everybody someone somebody staff\nserver barista bartender boss owner seller shop store place lady guys folks\nreckons reckon figured figure calculated counted recounted added adding math\nmaths swear bet promise pretty certain positive believed forgot forget\nremembering noticed notice realized realised heard hear read quoted quote\nestimate estimated agreed settled negotiated haggled bargained new real true\nproper official officially supposedly allegedly weird funny strange crazy wow\ndamn shoot geez gosh god man dude anyways basically literally simply after\nwhile since until yet ever never once now today's whatever anyway alas sadly\nunfortunately luckily thankfully mine ours pen note clue idea double printed brought off remembers prices these days sticker found paying down stopped being such thing things dollar bucks pounds euros quid\n",B.c("\\s+",!0,!1,!1)),new A.bZs()).iD(0))
w($,"eUs","dKy",()=>A.w("\\b(?:instead|of (?:that|it)|(?:and|the) (?:mom|mum|dad|brother|sister|friend|husband|wife) \\D?\\d\\S*|again|later|with (?:a |an )?\\D?\\d\\S*|to me|gave|back|left|minus|plus|more than|less than|each|every|tip|(?<!up |down |looking )at \\D?\\d\\S*|(?<!\\b(?:it|is|was|them) )for \\D?\\d\\S*|(?:not|wasn't|isn't|no) \\D?\\d\\S*|(?:i|we) (?:have|had|got) \\D?\\d\\S*|could(?:n't)? have|would have|was going to|thought (?:it|that)|and \\D?\\d\\S*|or \\D?\\d\\S*)(?!\\w)|\\d ?(?:%|percent|am|pm|minutes?|hours?|days?|people|years?)|\\d:\\d"))
w($,"eUr","dKx",()=>A.w("^\\W*(?:(?:oh|and|also|then)\\W+)*([a-z][a-z'. -]*?) (?:for )?\\D?\\d\\S*\\W*$"))
w($,"eUy","dKE",()=>A.w("^\\W*((?:(?:oh|and|also|then)\\W+)*)([a-z][a-z'. -]*?)\\W*$"))
w($,"eUv","dKB",()=>A.w("\\b(?:is|was|were|be|been|being|it's|that's|says?|said|shows?|showed|paid|pay|cost|costs|came|comes|come|got|get|took|take|want(?:s|ed)|charged?|billed|turns|turned|ended|gave|told|look(?:s|ed|ing)?|saw|see|check(?:ed|ing)|read|misread|rang|made|make|found|swear|bet it|think|guess|believe|remembers?)\\b"))
w($,"eUu","dKA",()=>A.w("[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?![\\d%])"))
w($,"eUt","dKz",()=>A.w("^\\W*(?!.*\\b(?:clock|weather|temperature|scale|score|thermometer)\\b)[a-z' ]{2,40} (?:says?|said|shows?|showed|reads|stopped at|is for|was for)(?: that)?(?: it(?:'s| is| was))? \\D?\\d+(?:[.,]\\d+)?\\W*$|\\bgave it to me for \\D?\\d+(?:[.,]\\d+)?\\W*$"))
w($,"eUx","dKD",()=>A.w("^\\W*[a-z' ]*\\b(?:is|live|lives|are) (?:at|on) (?:number|floor) \\d+\\W*$|^\\W*(?:i|we)(?: still)?(?: have|'ve got| got) \\D?\\d+\\S* left\\b[^\\d]*$|^\\W*(?:the |my )?next (?:visit|appointment|time|game|show|class) is\\b.*$"))
w($,"eV9","dLf",()=>A.w("\\b(payment|installment|instalment|rate|part|lottery|lotto|numbers?)[\\s,]+(?:number )?\\d{1,2}(?:st|nd|rd|th)? (?:out )?of \\d{1,3}\\b(?=.*\\d)"))
w($,"eXj","dNg",()=>A.w("[\\s,]+(?:(?:they|it|that|which|and|but)\\W+)*(?:(?:was|were|is|are|got)\\W+)?(?:(?:reduced|marked down|on sale|discounted|on offer|down)[\\s,]+)+(?:and )?(?:they |it )?(?:went )?(?:down )?from ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:down )?to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eUV","dL0",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(.*?[a-z]) (?:there|out|one way|to get there|on the way there|outbound) (?:was |for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:(?:the way |on the way |the )?back|home|return(?: (?:flight|trip|ticket|journey|ride))?) (?:was |for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eVF","dLJ",()=>A.w("(?<=[a-z] )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:the )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?=\\W*$|,| and )"))
w($,"eY7","dO2",()=>A.w("\\b(?:two|2|three|3) for (?:one|1|two|2)\\b(?: (?:deal|offer))?(?=.*\\d)"))
w($,"eV6","dLc",()=>A.w("^\\W*(?:(?:i have|i got|we have|just|okay)\\W+)*(?:two|three|four|five|six|[2-6]) (?:things|items|expenses|entries|bookings)\\b[\\s,:]+(?=[a-z])"))
w($,"eW1","dM3",()=>A.w("[\\s,]+(?:including|incl\\.?|inclusive of|which includes|that includes)(?: (?:a|the))? (?:(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) (?:of |for )?(?:a )?)(?:deposit|tax|vat|shipping|delivery|postage|service)(?: (?:fee|charge|costs?))?\\b"))
w($,"eWB","dMA",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:more than (.+? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?:,)? i (?:didn't|did not|haven't) sp(?:end|ent)|i (?:didn't|did not|haven't) sp(?:end|ent) more than (.+? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)))(?: today)?\\W*$"))
w($,"eXv","dNr",()=>A.w("^(.*[a-z].*?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)))[\\s,]+(?:and )?(?:at )?([a-z][a-z'\u2019& -]*?) (?:was |is |cost )?(?:exactly |just )?(?:the same|the same amount|just as much|as much|(half) (?:of that|as much|that))\\W*$"))
w($,"eXu","dNq",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:at )?([a-z][a-z'\u2019& -]*?) (?:was |is |cost )?(?:exactly |just )?(?:the same|the same amount|just as much|(half) (?:of that|as much|that))\\W*$"))
w($,"eUP","dKV",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so)\\W+)*(?:(?:that|it|this) )?(?:belongs?|goes|should go|put (?:that|it)) (?:to|in|into|under|with) (?:the )?([a-z][a-z' ]*?)[\\s,]+(?:(?:and|so|but)\\W+)*(?:please )?(?:create|make|add|set up) (?:that|it|one|this)(?: (?:please|for me))?\\W*$"))
w($,"eVQ","dLT",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|sorry|actually)\\W+)*(?:i|we)(?:'ve| have| had)? (?:already )?(?:had|have|got|entered|added|booked|logged|noted|recorded|put in|said) (?:that|it|this)(?: one)?( already| before| earlier| in there)?\\W*$"))
w($,"eYf","dOa",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|also)\\W+)*(?:there (?:was|were)|(?:that|it) (?:also )?(?:included|had|has|includes)) (?:also )?(?:(?:some|a|an|the) )?(?:([a-z][a-z' -]*?) (?:for|worth|at) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:of |worth of |for )?([a-z][a-z' -]*?))(?: (?:in|on) (?:there|it|that))(?: too| as well| also)?\\W*$"))
w($,"eXX","dNT",()=>A.w("^\\W*(?:please )?(?:subtract|deduct|take)(?: (?:off|away))? (?:that|it)(?: (?:off|away))?(?: (?:from|off)(?: of)? (?:it|that|the first(?: one)?|the other(?: one)?))?(?: again| please)?\\W*$"))
w($,"eVk","dLp",()=>A.w("^\\W*(?:(?:and|but|oh)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:that|it|which) (?:was|were|is) (?:(?:a|the|my) )?(?:deposit|refund)\\b.*$"))
w($,"eVa","dLg",()=>A.w("^\\W*(?:\\d\\W+){2,}\\d\\W*$"))
w($,"eWg","dat",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:please|can you|i want|i need|let's)\\W+)*(?:create|make|add|set up|new) (?:me )?(?:(?:two|three|four|2|3|4) )?(?:new )?categories(?: (?:called|named|for))?[\\s,:]+([a-z][a-z' ,&-]*?)\\W*$"))
w($,"eXg","dNd",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?(?:(?:one|transfer|money|amount)? ?(?:to|into|for) )?(?:the |my )?([a-z][a-z ]*?)(?: (?:one|transfer|deposit|amount))? was (?:actually |only )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eYi","dOd",()=>A.w("[\\s,]*\\b(?:was|were|originally|used to be) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|it's|is|are)\\W+)*now (?:only )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eXk","dNh",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:it|that|they) (?:was |were |is |got )?)?(?:reduced to|down to|marked down to|on sale for|now(?: only)?|more precisely|more exactly|to be (?:exact|precise)|exactly) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eWn","dMn",()=>A.w("^\\W*(?:(?:it|that|which)\\W+)?(?:doesn't|does not|didn't) exist(?: yet)?[\\s,]+(?:(?:so|and|then|please)\\W+)*(?:make|create|add) (?:it|that|one)\\W*$"))
w($,"eYu","dOp",()=>A.w("^\\W*that(?:'ll| will| would|'d) be \\D?(\\d[\\d.,]*)"))
w($,"eY9","dO4",()=>A.w("^\\W*(?:first(?: at| to)? )?([a-z][a-z' &-]*?)[\\s,]+(?:and )?then (?:(?:at|to) )?([a-z][a-z' &-]*?)[\\s,]+((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:then )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eWQ","dMN",()=>A.w("^\\W*(?:the )?(?:one|first)(?: one)? (?:was |cost )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:the )?(?:other|second)(?: one)? (?:was |cost )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:at|for|from) (.+?)\\W*$"))
w($,"eVe","dLk",()=>A.w("\\b((?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)),? (?:and )?not (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$"))
w($,"eVh","dLn",()=>A.w("^\\W*(?:(?:okay|so|now|the|my)\\W+)*((?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day))['\u2019]?s (?:expenses|spending|purchases|receipts|entries)\\W*$"))
w($,"eVG","dLK",()=>A.w("\\bfrom (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) down to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eXT","dNP",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(.*?[a-z]) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:there|out|one way)[\\s,]+(?:and )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:for )?the way )?(?:back|home|return)\\W*$"))
w($,"eXs","dNo",()=>A.w("^(.*[a-z].*?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)))[\\s,]+(?:and )?(?:the )?same(?: amount)?(?: again)? (?:at|for) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eXt","dNp",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?same(?: amount)?(?: again)? (?:at|for) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eVs","dLx",()=>A.w("^\\W*(?:(?:and|so)\\W+)*(?:each(?: one)?(?: of us)?|everyone|everybody|every person) (?:pays|paid|is paying|gets|takes|covers)?\\s*(?:(?:a|one|their|his|her) )?(half|third|quarter)\\W*$"))
w($,"eWy","dMy",()=>A.w("^\\W*(?:(?:and|but|so)\\W+)*(?:i|we) (?:didn't|did not|haven't|have not) (?:spend|spent|buy|bought|have|had|pay|paid)(?: (?:for|on))? (?:any ?thing )?(?:more|else)(?: (?:today|yesterday|than that))?\\W*$"))
w($,"eW5","dM7",()=>A.w("^\\W*(?:(?:oh|and|but|no|nope|wait|actually|sorry|well|yeah)\\W+)*(?:i did|i paid(?: (?:for )?(?:it|that|this))?(?: myself)?|it was me|that was me|i got (?:it|that|this)(?: one)?|(?:just )?(?:kidding|joking)|i'm (?:just )?(?:kidding|joking)|(?!(?:i|we) )(?:he|she|they|[a-z]+) (?:didn't|did not)(?: pay)?(?: (?:for )?(?:it|that))?)(?: (?:actually|after all|though|myself))*\\W*$"))
w($,"eVy","dLD",()=>A.w("^\\W*(?:(?:and|so|okay|no|but)\\W+)*(?:(?:that's|that is|it's|is) (?:fine|okay|ok|good|alright|all right)(?: (?:like that|that way|as is))?|keep (?:it|the rest|the change)|(?:the )?rest is (?:the )?tip|no change)\\W*$"))
w($,"eXy","dNu",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the (?:pump|till|register|terminal|display|screen|meter|app|bill|cashier) (?:says|said|shows|showed) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|(?:it's |it was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:it says(?: here| on the receipt)?|says here|is what it says(?: here)?|according to the receipt|to be (?:exact|precise)|exactly|on the dot))\\W*$"))
w($,"eX7","dN4",()=>A.w("^\\W*(?:(?:that was|that is|it was|and|so)\\W+)*(?:per|a|each) (?:night|day|week)[\\s,]+(?:(?:and|we|i|it|was|were|stayed|there|for|had)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:nights?|days?|weeks?)\\W*$"))
w($,"eYv","dOq",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:with|including|incl\\.?) (?:the )?([a-z]+)(?: it was| it's| that's)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|(?:i |we )?(?:paid |gave )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:with|including|incl\\.?) (?:the )?([a-z]+))\\W*$"))
w($,"eYt","dOo",()=>A.w("^\\W*(?:(?:and|but|oh)\\W+)*(?:that|it|those|they|there) (?:was|were) (?:for )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?!times|nights|days|hours|weeks|people|persons|of us|dollars|bucks|pounds|euros|quid|cents)[a-z]+s\\W*$"))
w($,"eVn","dLs",()=>A.w("^\\W*(?:(?:oh|no|wait|actually|and)\\W+)*(?:i )?(?:(?:don't|do not) (?:need|want) (?:that|it|this)(?: (?:one|anymore|after all))?|(?:that|it|this)(?: one)? (?:can|should|has to|needs to) (?:go|be (?:deleted|removed)))\\W*$"))
w($,"eW8","dMa",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:knock|shave|cut|drop) (?:off (?:another )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) off)(?: (?:of )?(?:that|it))?\\W*$"))
w($,"eY4","dO_",()=>A.w("(?<![\\d.,$\xa3\u20ac])(\\d{1,3}) (\\1\\.\\d\\d)(?!\\d)"))
w($,"eWu","dMu",()=>A.w("^\\W*([a-z][a-z'&. -]*?(?:, [a-z][a-z'&. -]*?)*,? and [a-z][a-z'&. -]*?),? ([$\xa3\u20ac]?\\d[\\d.]*(?:(?:, | |,? and )[$\xa3\u20ac]?\\d[\\d.]*)+)\\W*$"))
w($,"eVq","dLv",()=>A.w("^\\W*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) each for ([a-z]+)(?:'s)? and ([a-z]+?)(?:'s|s)? (?:gifts?|presents?)\\W*$"))
w($,"eUI","dKO",()=>A.w("\\b(?:an?|one) ([a-z]+(?: [a-z]+)?) for ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) and (?:another )?(?:one|another) for ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eV7","dLd",()=>A.w("^\\W*(?:two|2) ([a-z]+(?: [a-z]+)?)[\\s,]+(?:for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) and ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eVS","dLV",()=>A.w("\\bhalf (?:of )?(?:my|our) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?= [a-z]+ and\\b)"))
w($,"eXK","dNG",()=>A.w(",? (?:\\d+|two|three|four|five|six|seven|eight|nine|ten|\\w+ty) something,? (?:(?:like|say|maybe|make it|call it|i think|probably) )+(\\D?\\d[\\d.]*)"))
w($,"eXF","dNB",()=>A.w("^(\\W*(?:(?:and|then|so|yesterday|today|i|we)\\W+)*)(?:(?:did|do|went|gone|was|were) )?(?:(?:my|the|our|some|a bit of|a little) )?(?:shopping|shop) (?:at|in) (?=[a-z])"))
w($,"eVu","dLz",()=>A.w("^\\W*(?:(?:we|i|let\\x27s|and|oh)\\W+)*(?:(?:split (?:it|that|this|the bill)|go|went|did|do|going) (?:fifty[ -]fifty|50[ -]50|in half)|(?:go|went|going) halves)(?: on (?:it|that|this))?\\W*$"))
w($,"eWi","dMi",()=>A.w("\\b\\d{1,4}[ -]?(?:watt|volt|amp|mah|gb|tb|megabyte|gigabyte)s? (?=[a-z][^\\d]*\\d)"))
w($,"eYr","dOm",()=>A.w("^(\\W*(?:for )?)(?:an?|one|two|three|four|\\d{1,2}) (?:day|week|month|year)(?:s|\\x27s|s\\x27)?(?: worth)? of (?=[a-z][^\\d]*\\d)"))
w($,"eUM","dKS",()=>A.w("^\\W*(?:at|around) (?:\\d{1,2}|nine|ten|eleven|twelve|noon)(?: (?:am|pm|a\\.m\\.|p\\.m\\.|o\\x27clock))?[\\s,]+(?=(?:i|we) [^\\d]*\\d)"))
w($,"eXh","dNe",()=>A.w("^\\W*pump (?:number )?\\d{1,2}[\\s,]+(?=\\D?\\d)"))
w($,"eWH","dMF",()=>A.w("\\b((?:gate|studio|platform|route|terminal|aisle|exit) )\\d{1,3} (?!(?:and|also|then|oh|for|bucks|dollars|on|at)\\b)(?=[a-z][^\\d]*\\d)"))
w($,"eWc","dMe",()=>A.w("^(\\W*(?:bus|line|tram|train|subway) )(?:number )?\\d{1,3}, (?=\\D?\\d+\\.\\d\\d\\W*$)"))
w($,"eUY","dL3",()=>A.w("(?<=\\b(?:split|divide|share)(?: (?:it|that|this|them|the bill))?(?: up)? )(?:by|into|in|among|amongst) (?=(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: ways| people| parts| of us)?\\W*$)"))
w($,"eXL","dNH",()=>A.w("^\\W*(?:and |we )?(?:split|divided?) (?=(?:by|between|among|into) )"))
w($,"eWK","dMI",()=>A.w("\\b((?:split|divided?|shared?)(?: (?:it|that|this))? (?:up )?(?:between|among|amongst|by)) (?:the |all )(?=(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) of us)"))
w($,"eYm","dOh",()=>A.w("^\\W*(?:(?:it was|that was|a|and|oh)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)[ -]?way split\\W*$"))
w($,"eWp","dMp",()=>A.w("^(\\W*[a-z][a-z ]*?) (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:(?:but|and) )?my (?:share|part|half) (?:was|is|came to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eWm","dMm",()=>A.w("^\\W*(?:(?:oh|and|but|so|well)\\W+)*(?=.*\\b(?:only|just|mine|my|me|each|i|everyone|everybody)\\b)(?:(?:only|just|i|everyone|everybody|pays|paid|pay|my share is|my share was|my part is|owe)\\W+)*(an?|one|two|three) (half|halves|thirds?|quarters?|fourths?|fifths?)(?: of (?:that|it|this))?(?: (?:is|was))?(?: (?:mine|for me|on me|my share|each))?\\W*$"))
w($,"eY0","dNX",()=>A.w("^\\W*(?:(?:oh|and|but|so|well)\\W+)*(?!(?:i|we|only|just|my|everyone|everybody|and|then|also|that|it)\\b)[a-z]+ (?:pays?|paid|covers?|covered|takes?|took|owes(?: me)?|chips in|is paying) (an?|one|two|three) (half|halves|thirds?|quarters?|fourths?|fifths?)(?: of (?:that|it|this))?\\W*$"))
w($,"eYy","dOt",()=>A.w("((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:with|at|and got|but got) (?:a )?(\\d{1,2} ?(?:percent|%)) (?:off|discount)\\b"))
w($,"eXf","dNc",()=>A.w("((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:plus|with) (?:the )?tip[\\s,]+((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?=\\W*$)"))
w($,"eWe","dMf",()=>A.w("^\\W*([a-z][a-z ]*?) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?make (?:that|it|this) a (?:new )?category\\W*$"))
w($,"eVf","dLl",()=>A.w("^\\W*and (yesterday|today|(?:on )?(?:mon|tues|wednes|thurs|fri|satur|sun)day) (?:the )?same(?: again)?\\W*$"))
w($,"eW3","dM5",()=>A.w("\\b(invoice|bill|rent|fine|ticket|loan) (?:is |was )?(?:paid|came in at|came to|came out at|ran to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eX4","dN1",()=>A.w("\\b(?:pay|paid|paying|put) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:off|towards?|onto|down on) (?:the |my |our )?(credit card|loan|mortgage|debt|car loan|student loan)\\b"))
w($,"eXb","dN8",()=>A.w("((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:per person|per head|a head|each|apiece)[\\s,]+(?:and )?(?:we were|there were|we are|we're|for) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?(?=\\W*$)"))
w($,"eXD","dNz",()=>A.w("^\\W*my (?:share|part|half) of (?:the |our )?([a-z][a-z ]*?) (?:was|is|came to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?=\\W*$)"))
w($,"eVB","dLF",()=>A.w("^\\W*(?:(?:it was|that was|on|no)\\W+)*the first of (?:the|this) month\\W*$"))
w($,"eWF","dME",()=>A.w("^\\W*(?:(?:please|hey|oh|and|can you|could you)\\W+)*(?:note to self|(?:make|take) a note(?: of| that| for)?|(?:take )?note(?: down| that)?|remember|reminder|for the record)[\\s,:]+(?=\\D?\\d)"))
w($,"eW0","dM2",()=>A.w("^\\W*(?:(?:oh|and|but)\\W+)*(in (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|an?|one) (?:days?|weeks?))\\W*$"))
w($,"eY_","dNW",()=>A.w("^\\W*(?:(?:and|oh|so)\\W+)*(the \\d{1,2}(?:st|nd|rd|th))[\\s,]+(?!(?:of|was|is|every|each|one|entry|thing|and|to|birthday|time)\\b)(?=[a-z])"))
w($,"eYq","dOl",()=>A.w("\\b(?:(?:last|this past|the past|over the) weekend)(?:'s)?\\b"))
w($,"eYp","dOk",()=>A.w("\\b(?:this |the )?week(?:'s|s|ly) shopping\\b"))
w($,"eUW","dL1",()=>A.w("\\bbottle (?:deposit )?(?:returns?|refund)\\b"))
w($,"eW9","dMb",()=>A.w("\\b(?:every month|monthly|each month) on the last day(?: of (?:the|every|each) month)?\\b|\\bon the last day of (?:every|each) month\\b"))
w($,"eWh","dMh",()=>{var v="no it was {1}",u="minus {1}",t="delete that",s="plus {1} tip",r="put that in a new category {1}",q="{2} of that was {1}"
return B.d([new B.b(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:it|that|they) )?(?:(?:was|were|got) )?(?:marked down|knocked down|discounted|down) to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.b(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it (?:was|is|should be) |make (?:it|that) )?(?:double(?: (?:it|that|the (?:price|amount)))?|twice (?:as much|that|the (?:price|amount)))\\W*$"),"times two"),new B.b(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:returned|took|sent|brought) (?:it|them|that)(?: back)?[\\s,]+(?:and )?(?:i )?got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) back\\W*$"),u),new B.b(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:returned (?:it|them|that)|(?:took|sent|brought) (?:it|them|that) back)(?: (?:again|already))?\\W*$"),t),new B.b(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:instead of|rather than) (?:the )?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"),v),new B.b(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:let's )?say |call it |make it )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:to round (?:it )?(?:up|off)|to be safe|to be on the safe side|to keep it simple)\\W*$"),v),new B.b(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:it|that|this|they) )?(?:(?:was|got|is|has been|is getting) )?cancell?ed(?: (?:it|that|on us))?\\W*$"),t),new B.b(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i|we) )?(?:got upgraded|upgraded|had to pay|added [a-z]+|extended it) (?:for )?(?:another )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:more|extra|on top)\\W*$"),s),new B.b(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it |the price |that )?(?:went|goes|has gone|is|was) (?:up|down) to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: now)?\\W*$"),v),new B.b(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:got |paid |it was |was |only )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:in the end|after all|this (?:time|month|week|year))\\W*$"),v),new B.b(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*it's ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) this (?:time|month|week|year)\\W*$"),v),new B.b(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it was |that's |that is )?without (?:the |my )?[a-z]+[\\s,]+(?:it was |it's |that's )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.b(A.w("^\\W*(?:into |in |under )?(?!(?:and |oh )?(?:that|it|a|the|make|new|create|add|start)\\b)([a-z][a-z ]*?),? (?:that's |it's |as |that is )?(?:a )?new(?: (?:one|category))?\\W*$"),r),new B.b(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:create|make|add) (?!a\\b|the\\b|that\\b|it\\b|an\\b)([a-z][a-z ]*?) for (?:that|it|this)\\W*$"),r),new B.b(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:write|jot down|put down) (?!that\\b|it\\b)([a-z][a-z ]*)\\W*$"),"add a note {1}"),new B.b(A.w("^\\W*no,? (?:just|only|rather|simply) ([a-z][a-z ]*)\\W*$"),"no {1}"),new B.b(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:a )?(\\d{1,2}) ?(?:percent|%) tip\\W*$"),"with a {1} percent tip"),new B.b(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?tipped (?:him |her |them )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),s),new B.b(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:paid|used|covered) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:of (?:it|that) )?(?:with|from|by|on) (?:a |my |the )?(?:gift card|voucher|coupon|store credit|points)\\W*$"),u),new B.b(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:a |the |my |with )?(?:[a-z]+ )?(?:discount|voucher|coupon|rebate) (?:of |for |was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),u),new B.b(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i (?:only |just )?owe|(?:my|mine) (?:(?:share|part|half) )?(?:is|was|came to)) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.b(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?!(?:i|we|you|and|then|just|only|also|had|have|that|it) )[a-z]+ (?:covers|covered|pays for|paid for) (?:the |his |her |their )?[a-z ]+?[\\s,]+((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),u),new B.b(A.w("^\\W*((?:both|all|each)(?: of them)?) (?:split )?in half\\W*$"),"split both in half"),new B.b(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:that|it|this|which) (?:includes|included|contains|has) (?:the |an? |some )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ([a-z][a-z ]*?)\\W*$"),"{1} of that was {2}"),new B.b(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z][a-z ]*?) (?:was|were|is|cost) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:that|it|this)\\W*$"),q),new B.b(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z][a-z ]*?) alone (?:was|were|cost) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),q),new B.b(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:a (?:bit|little|touch) |slightly )(?:less|more|cheaper|higher|lower)[\\s,]+(?:it was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.b(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:nights|days|of them|people|times|weeks|months)[\\s,]+so ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.b(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:minus|less) (?:the|my|a) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:deposit|discount|voucher|coupon|credit|refund|cashback)\\W*$"),u),new B.b(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:we were|there were) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?[\\s,]+(?:and|so) (?:we )?(?:split|shared) (?:it|that|the bill)\\W*$"),"split that between {1}"),new B.b(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?!(?:i|we|you|just|only|and|then|also|that) )[a-z]+ (?:paid|gave me|chipped in|put in) (?:his|her|their) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),u)],x.w)})
w($,"eW6","dM8",()=>A.w("^\\W*(?:(?:oh|and|but|well|so)\\W+)*(?:(?:(?:that's|that is|that was|it's|it was|which is|just|only|already)\\W+)*my (?:share|part|portion|half)|(?:(?:i|we) )?(?:paid|used|covered) (?:it|that|all of it|it all|everything) (?:all )?(?:with|from|on) (?:a |my |the )?(?:gift card|voucher|store credit|points)|no split(?:ting)?(?:[\\s,]+(?:it's |it was )?(?:all|just|only) (?:me|mine))?|(?:he|she|they|[a-z]+)(?:'ll| will|'s going to| is going to|'re going to) (?:pay me back|give (?:it|that) back(?: to me)?|venmo me|settle up)(?: (?:later|soon|tomorrow|next week))?|(?:a bit |much |way |even )?(?:less|more|cheaper) than (?:last|the last|usual|normal|expected|i thought)(?: (?:month|week|time|year|one))?)\\W*$"))
w($,"eW4","dM6",()=>A.w("^\\W*(?:(?:and|but|oh|so)\\W+)*(?:the |my |our )?([a-z]+) (?:is|starts|begins) on the \\d{1,2}(?:st|nd|rd|th)\\W*$"))
w($,"eWz","dau",()=>B.d([A.w("^\\W*(?:look[\\s,]+)?(?:\\d|two|three|four|five|six) (?:pigeons|squirrels|geese|seagulls|crows|cows|sheep|bikes|trucks|cyclists|police cars|minutes|miles|floors|stairs|steps)\\W*$"),A.w("^\\W*(?:look[\\s,]+)?(?:\\d|two|three|four|five|six) (?:dogs|cats|cars|birds|kids|people|buses|cops|ducks|horses|guys|girls|boys)\\W*$"),A.w("^\\W*(?:row|seat|table|gate|floor|aisle) \\d{1,3}[a-z]? (?:and )?(?:row|seat|table|gate|floor|aisle) \\d{1,3}[a-z]?\\W*$"),A.w("^\\W*(?:the |my |our )?(?:kids|children|boys|girls|twins) (?:are|were) \\d{1,2}(?: and \\d{1,2})?\\W*$"),A.w("^\\W*(?:i'll|we'll|i will|let me) (?:take|have) (?:one|two|three|four|\\d)(?: of (?:them|those|these))?(?: please)?\\W*$"),A.w("\\b(?:(?<!smoke |fire )alarm|timer|limit|temperature|thermostat|(?<!\\ban )oven|volume) (?:is |was |set |goes off )*(?:is|set|at|to) \\d{1,3}\\b[^\\d]*$|\\b(?:alarm|timer|oven) (?:is |was )?set (?:at|for|to) \\d|\\btimer for \\d"),A.w("^\\W*turn (?:it|that|this|the [a-z]+) (?:up|down) to \\d{1,3}\\W*$"),A.w("\\b\\d (?:nil|to nothing|all)\\W*$"),A.w("^\\W*(?:(?:just|please|okay|ok|oh|wait|hang on|hold on|yeah|give (?:me|us)|in|about|for)\\W+)*(?:(?:a|one|two|a few|a couple of|half a|half an|five|ten) (?:more )?(?:seconds?|secs?|minutes?|mins?|moments?|hours?|ticks?))(?: please)?\\W*$"),A.w("^\\W*(?:is|are|was|were|does|do) (?:the |it |that |they )?(?:[a-z]+ )*(?:open|closed|until|till) .*\\d\\W*$"),A.w("\\b\\d{1,3} (?:years?|months?|weeks?|days?) old\\W*$"),A.w("^[^\\d]*\\b(?:has|have|had|with|got) \\d{1,4} (?:rooms|floors|people|kids|children|seats|tables|pages|stars|followers|likes|messages|emails|points|legs|wheels|employees)\\b[^\\d]*$"),A.w("^\\W*(?:it's|it is|they're|that's|they have)? ?(?:two|2) for (?:one|1)(?: [^\\d]*)?$"),A.w("\\bis at (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)? (?:in the (?:morning|evening|afternoon)|at night|tonight|today|tomorrow)\\W*$"),A.w("\\b(?:password|pass ?code|pin|pin code|zip code|post ?code|score|address|extension|room number|phone number) (?:is|was) .*\\d\\W*$"),A.w("^[^\\d]*\\b\\d{1,2}(?:st|nd|rd|th) (?:floor|street|avenue|place|birthday|time|row|class|grade)\\b[^\\d]*$"),A.w("^\\W*(?:(?:and|but|oh|so)\\W+)*(?:the |my |our )?[a-z]+(?: [a-z]+)? (?:is|starts|begins) (?:(?:coming|leaving|starting|opening|closing|arriving|landing|back|over|here|only) )?at (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.w("\\btomorrow (?:at|around|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.w("^[^\\d]*\\b(?:in|since|from|of) (?:19|20)\\d\\d\\b[^\\d]*$"),A.w("^\\W*(?:(?:testing|test|and|ok|okay|check)\\W+)*(?:one|1)\\W+(?:two|2)\\W*(?:three|3)?\\b[^\\d]*$|^\\W*test(?:ing)?\\W+(?:123|12)\\W*$"),A.w("^\\W*(?:is|was) (?:it|that) \\d+ or \\d+\\W*$"),A.w("^\\W*(?:(?:and|oh|it's|that's|this is|we're on|i'm on|on|the|take|read|watch)\\W+)*(?:(?:bus|train|line|route|flight|tram) (?:number )?\\d{1,4} (?:is|was|goes|leaves|comes|just|has)\\b[^\\d]*|(?:(?:bus|line|route|flight|tram) number|channel|version|chapter|page|episode|season|step|question|lesson|round|act|scene|volume) \\d{1,4}\\b[^\\d]*)$"),A.w("^\\W*(?:(?:and|oh)\\W+)*(?:my|our|his|her) (?:son|daughter|kid|boy|girl|baby|dog|cat|brother|sister|mum|mom|dad|grandma|grandpa|nephew|niece|friend|wife|husband) (?:is|was|turned|turns|will be) \\d{1,3}(?: [^\\d]*)?$"),A.w("^\\W*(?:(?:ok|okay|so|and|then)\\W+)*(?:let's|we|i|we'll|i'll|we should|we can) (?:meet|leave|left|go|start|eat|be there|talk|finish|wake up|got up)(?: up| there| again| today| tomorrow)* (?:at|by|around) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.w("\\b(?:ran|run|running|walked|walk|cycled|biked|swam|hiked|weighs?|weighed|jogged|rowed) (?:about |like |only )?\\d[\\d.,]* ?(?:k|km|kilometers?|kilometres?|miles?|steps|meters?|metres?|laps|lengths|kilos?|kg|pounds|stone|minutes|hours?)\\b[^\\d]*$"),A.w("^\\W*(?:please )?(?:press|dial|call|push) (?:the )?\\d+\\b[^\\d]*$"),A.w("^\\W*(?:[a-z]+ )?(?:can|could|may) (?:i|we) (?:please )?(?:have|borrow|get)\\b.*$"),A.w("^\\W*(?:(?:it is|it's|at|about|around|oh|ok|okay|so|it was)\\W+)*(?:five|ten|quarter|a quarter|twenty|twenty five|half|\\d{1,2})(?: minutes)? (?:past|to|till|after) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.w("\\b(?:leaves|leave|arrives|arrive|departs|opens|closes|starts|ends|boards|comes|gets here|get here|get there) (?:at|in|around|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?(?: minutes| mins| hours?)?\\W*$"),A.w("^\\W*(?:(?:i|we|he|she|they|you)(?:'ll|'m| will| am|'re| are) )?(?:be )?(?:(?:right )?(?:there|back|home|done|ready|with you|over)) (?:in|at|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?(?: minutes| mins| hours?)?\\W*$"),A.w("^\\W*(?:a )?table for (?:\\d{1,2}|one|two|three|four|five|six|seven|eight)(?: people)?(?:,? please)?\\W*$"),A.w("^\\W*(?:(?:ok|okay|so|alright|bye|yeah)\\W+)*(?:see|meet|catch|call|text|pick) (?:you|me|you up|me up)(?: (?:on|again))? .*(?:at|around|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.w("^\\W*(?:(?:and|oh)\\W+)*(?:he|she|they|[a-z]+)(?:'s| is|'re| are|'ll be| turns| turned) \\d{1,2}(?: (?:now|today|already|soon|years old|this year|next year|next month))+\\W*$"),A.w("^\\W*(?:(?:it's|its|my number is)\\W+)*\\+?\\d{3,4}[ -]\\d{3,4}(?:[ -]\\d{2,4})*\\W*$"),A.w("^\\W*(?:(?:on|at|it's|go to|we're|i'm|from|the)\\W+)*(?:floor|level|platform|gate|terminal|seat|row|aisle|room|exit|track|door|order number|number|lane|bay) \\d{1,4}[a-z]?\\W*$"),A.w("^\\W*(?:can|could|would|will) you (?:please )?(?:grab|get|bring|pass|hand|give|buy) (?:me |us |him |her )?(?:one|two|three|four|five|a couple|some|\\d)(?: more)? of (?:those|these|them)\\b.*$")],B.a3("F<d_>")))
w($,"eV2","dL8",()=>B.d([A.w("^\\W*(?:but |and )?no [a-z]+ (?:this time|today|though|included)\\W*$"),A.w("^\\W*(?:and\\W+)?(?:(?:runs|goes)\\W+)?(?:until|till) (?:(?:i|we) (?:cancel|stop|quit|end|say)(?: (?:it|that|so|otherwise))?|further notice|whenever)\\W*$"),A.w("^\\W*(?:(?:ok|okay|yes|yeah|yep|alright|right|so|now|please|and|then)\\W+)*(?:book|save|log|submit|enter|store|record) (?:it|that|this|them|those|all of (?:it|them)|everything)(?: (?:please|now|all|down|like that))*\\W*$"),A.w("\\b(?:phone|doorbell|bell|alarm|baby|dog)(?:'s| is) (?:ringing|crying|barking|going off)\\b(?!.*\\d)"),A.w("^\\W*(?:(?:and|but|oh|well)\\W+)*(?:it's|it is|today is|today's) (?:only|already|just|still) (?:mon|tues|wednes|thurs|fri|satur|sun)day\\W*$"),A.w("^\\W*(?:(?:the|about|that|and|it was|roughly|exactly)\\W+)*same as (?:last (?:week|month|time|year)|yesterday|always|usual|ever|every (?:week|month|time))\\W*$"),A.w("^\\W*(?:(?:it was|somewhere|something)\\W+)*between (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) and (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"),A.w("^\\W*(?:(?:i'm|i am|but)\\W+)*not (?:quite |really |entirely )?sure (?:if|whether|about)? ?(?:it was |it's )?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) or (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"),A.w("^\\W*(?:that|it|this)(?: was|\\x27s) (?:right |just |shortly )?(?:before|after) (?:the |my )?[a-z]+\\W*$"),A.w("^\\W*(?:(?:no|oh|and|but)\\W+)*(?:that|it|this)(?: was|\\x27s| is) (?:already )?(?:with|including|incl) (?:the |my )?[a-z]+(?: already| included)?\\W*$")],B.a3("F<d_>")))
w($,"eW2","dM4",()=>A.w("^\\W*(?:(?:no|oh|and|but)\\W+)*(?:that|it|this)(?: was|'s| is) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:with|including) (?:the |my )?[a-z]+\\W*$"))
w($,"eWU","dMR",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:only|just|rather|actually|make it|make that) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eXe","dNb",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:plus|add|another|and another)(?: another)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: more)?\\W*$"))
w($,"eYo","dOj",()=>A.w("^\\W*(?:(?:oh|and|but|so)\\W+)*(?:we're|we were|we are|there were) (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?\\W*$"))
w($,"eX6","dN3",()=>A.w("\\b(?:each|per|a head|apiece)\\b"))
w($,"eVL","dLO",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i |we )?(?:told (?:him|her|them) to )?keep the change[\\s,]+|(?:i |we )?gave (?:him|her|them|the driver|the waiter|the waitress) )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eWx","dMx",()=>A.w("^\\W*(?:(?:oh|and|but|please|actually)\\W+)*(?:no|without(?: a| any)?|forget|never ?mind|remove|take out|delete|drop|clear) (?:the |a |any )?category\\W*$|^\\W*uncategori[sz]ed\\W*$"))
w($,"eUE","dKK",()=>A.w("^\\W*(?:and )?([a-z][a-z ]*? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:is |goes )?(?:also|too) )?(?:(?:in|into|under|to) )?(?:the )?([a-z]+)(?: too| as well| also)?\\W*$"))
w($,"eWj","dMj",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:merge|combine|join|add up|put together) (?:the )?([a-z]+) (?:and|with) (?:the )?([a-z]+)(?: together| into one)?\\W*$"))
w($,"eY5","dO0",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:double (?:the )?([a-z]+)|([a-z]+) (?:times two|twice|was double))\\W*$"))
w($,"eXl","dNi",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:rename|call|relabel) (?:the )?([a-z]+)(?: to| as|) ([a-z][a-z ']*?)(?: instead)?\\W*$"))
w($,"eYg","dOb",()=>A.w("^\\W*(?:was|is|did|were) (?:the |my )?([a-z]+) (?:really |cost )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eYA","dOv",()=>A.w("\\b(?:one|a|an extra|1) (?:zero|nought|oh)s? too (?:many|much)\\b|\\b(?:drop|remove|delete|minus) (?:a|one|the last) zero\\b|\\bextra zero\\b"))
w($,"eYz","dOu",()=>A.w("\\b(?:one|a|1) (?:zero|nought)s? (?:too few|short|missing)\\b|\\b(?:add|missing|forgot|missed) (?:a|one|another) zero\\b|\\ba zero is missing\\b"))
w($,"eYs","dOn",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:went|did (?:it|that)|bought (?:it|that)|was there) twice(?:[\\s,]+(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) each(?: time)?)?\\W*$"))
w($,"eYw","dOr",()=>A.w("^\\W*(?:(?:and|so|but|oh)\\W+)*with (?:the |my |our |all )?[a-z][a-z ]*?[\\s,]+(?:it was |it's |that's )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eXG","dNC",()=>A.w("^\\W*(?:(?:and|oh)\\W+)*so ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for (?:both|all|the two|the three|everyone|us)|in total|altogether|total)\\b[a-z ]*\\W*$"))
w($,"eXQ","dNM",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:at|for|it was|that is|that's) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:each|apiece|per (?:night|day|person|piece)|a (?:night|day|piece))\\W*$"))
w($,"eVX","dLZ",()=>A.w("\\b(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z]+\\W*$"))
w($,"eXH","dND",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:that's|that is|that was|makes|only|just) )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for me|(?:is|was) mine|for my part)\\W*$"))
w($,"eVJ","daq",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:returned|took back|sent back|brought back) (?:the |my )([a-z]+)(?: (?:again|already|though))?\\W*$"))
w($,"eVE","dLI",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was|is|were) for (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: people| of us)?\\W*$"))
w($,"eVd","dLj",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was|were) (?:the day before|a day earlier)\\W*$"))
w($,"eWs","dMs",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:was|is) (?:wrong|not right|incorrect|a mistake)[\\s,]+(?:it (?:was|is) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eXS","dNO",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it (?:was|is) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:instead of|not|rather than) (?:the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eYh","dOc",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:wasn't|was not|isn't|is not|wasnt) (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:(?:but|it was|it's|it is|that was)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eY2","dNY",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:tipped|left a tip of|gave a tip of) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for|at|on) (?:the )?([a-z]+)\\W*$"))
w($,"eYl","dOg",()=>A.w("^\\W*(?:(?:oh|no|wait|it's|its|it is|that's|they're|the|sorry)\\W+)*(?:other|wrong) way (?:a)?round\\W*$"))
w($,"eVl","dLq",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i|we) (?:didn't|did not|never|didnt) (?:take|have|buy|get|go to|took|had|bought|got|went to|pay for|paid for) (?:an? |the |any )?([a-z]+)\\W*$"))
w($,"eVi","dLo",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:delete|remove|cancel) (?:the )?([a-z]+)(?: and| then)? ([a-z][a-z ]* (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eYn","dOi",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) ways\\W*$"))
w($,"eUB","dKH",()=>A.w("^\\W*(?:(?:and|so|put)\\W+)*(?:both|all|everything|all of (?:them|it)|they both|they all)(?: (?:go|goes|belong|belongs))? in(?:to)? (?:there|it|that(?: one)?)\\W*$"))
w($,"eWq","dMq",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was |is )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:instead of|not|rather than) (?:the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eWr","dMr",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) plus ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:for )?(?:the )?tip)?\\W*$"))
w($,"eXU","dNQ",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:was|is) (?:for )?(?:the )?([a-z]+)[\\s,]+(?:and )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:was|is) )?(?:for )?(?:the )?([a-z]+)\\W*$"))
w($,"eWo","dMo",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i|we) )?(?:mixed up|confused|swapped|switched|swap|switch) (?:the )?([a-z]+) (?:and|with) (?:the )?([a-z]+)\\W*$"))
w($,"eUF","dKL",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:please )?(?:change|set|correct|update|put) (?:the )?(?:amount|price|sum|total) to|(?:i )?(?:exchanged|swapped|traded) (?:it|them|that|those) for|(?:(?:it|that) )?(?:could|might|may) (?:be|have been)|i think(?: it was| it's)?|was it \\d\\S*[\\s,?]+(?:yeah|yes|no|yep)|did i say \\d\\S*[\\s,?]+(?:it was|i meant|it's)|(?:(?:i have |i've )?no idea|(?:i'm )?not (?:so |really |quite )?sure)[a-z' ]*[, ]+(?:let's )?(?:say|make it|call it)) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: ones?| pair)?(?:[\\s,]+(?:(?:i'm )?not sure|actually))?\\W*$"))
w($,"eXP","dNL",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:that|it)(?:'s| is) (?:a|my) (?:(?:monthly|running) )?subscription\\W*$"))
w($,"eWW","dMT",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i mean(?:t)? |it was )?(?:the )?((?:gas|electric|electricity|water|power|phone|internet|heating) bill)\\W*$"))
w($,"eXo","dax",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:there and back|return(?: ticket)?|round trip|both ways)[\\s,]+(?:it was |so |was |for |is )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eXm","dNj",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?!(?:i|we|they)\\b)(?:my )?[a-z]+ (?:has )?(?:already )?(?:paid|gave|sent) me ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eXI","dNE",()=>A.w("^\\W*(?:(?:and|but|that was|i had that|i did that)\\W+)*(two|three|four|five|six|[2-6]) times (?:this|last|a) (?:week|month)\\W*$"))
w($,"eXc","dN9",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it was|that was|those were|they were) (\\d|two|three|four|five|six) [a-z]+ (?:at|for) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: each)?\\W*$"))
w($,"eXi","dNf",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:please )?(?:put|book|add) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:in|into|under|to|on) (?:the )?([a-z]+)\\W*$"))
w($,"eXY","dNU",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:please )?(?:take|leave|kick) (?:the |my )?([a-z]+) out(?: again| of (?:it|that|there))?\\W*$"))
w($,"eWw","dMw",()=>A.w("^\\W*(?:no|nope|wait|rather)\\W+([a-z]+)\\W*$"))
w($,"eWS","dMP",()=>A.w("^\\W*(?:(?:and|but|oh)\\W+)*(?:that's|that is|that was|it's|it was)? ?(?:just |only )?one way[\\s,]+(?:so |and )?(?:times (?:two|2)|twice|both ways|double)\\W*$"))
w($,"eWP","dMM",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:one|another|another one) for (?:my )?[a-z]+[\\s,]+(?:for )?(?:the )?same(?: price| amount| again)?(?: too)?\\W*$"))
w($,"eXp","dNl",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?(?:ride|trip|way|journey|return) (?:back|home) (?:was|cost|is|came to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eVx","dLC",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it was delivered|delivery|shipping|(?:they|it) (?:charged|cost))[\\s,]+(?:for )?(?:me )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) extra\\W*$|^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:plus )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:extra |more )?for (?:the )?(?:delivery|shipping|postage)\\W*$"))
w($,"eX5","dN2",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?first (?:payment|installment|instalment|part)(?: of (?:\\d|two|three|four|five|six|ten|twelve))?[\\s,]+(?:is |was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eUz","dKF",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )(?:only )?pay ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:a|per|every|each) month\\W*$"))
w($,"eUH","dKN",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:mum|mom|dad|grandma|grandpa|granny|nan|aunt [a-z]+|uncle [a-z]+|my (?:brother|sister|aunt|uncle|parents))) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eW7","dM9",()=>A.w("\\b(?:mum|mom|dad|grandma|grandpa|granny|nan|aunt [a-z]+|uncle [a-z]+|my (?:brother|sister|aunt|uncle|parents))\\b.*\\bgave me\\b|\\bfrom (?:mum|mom|dad|grandma|grandpa|granny|nan|aunt [a-z]+|uncle [a-z]+|my (?:brother|sister|aunt|uncle|parents))\\b"))
w($,"eV8","dLe",()=>A.w("^\\W*(?:(?:and|no|it was|that was)\\W+)*(?:\\d|two|three|four|five|six) ([a-z]+)(?: actually| in fact)?\\W*$"))
w($,"eUL","dKR",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:make (?:it|that|them) (?:one|just one)|as one)\\W*$"))
w($,"eVM","dLP",()=>A.w("^\\W*(?:(?:and|but|oh)\\W+)*(?:i'll|i will|we'll|i should|i might) get (?:that|it|this|some of (?:it|that)) back\\b[^\\d]*$"))
w($,"eXz","dNv",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:scrap|cancel|delete|scratch) (?:that|it) ([a-z][a-z ]* (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eVW","dar",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:that|it) (?:also )?(?:includes?|included|has|had) (?:the |a |an |some )?([a-z][a-z ]*?),? (?:which|that|and that) (?:was|is|cost) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eY1","day",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:those|these|they) (?:were|are) (?:all |both )?(?:from )?(yesterday|(?:(?:on|last) )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$"))
w($,"eUQ","dKW",()=>A.w("^\\W*(?:(?:and|so|it was|that was)\\W+)*(?:(?:all|both|everything) (?:from|at) (?!(?:the|my|our) (?:card|account))[a-z][a-z ]*|(?:\\d|two|three|four|five|six) (?:bottles|cans|tickets|people|adults|liters|litres|gallons|packs|slices|bags|boxes)|(?:at|for) \\D?\\d\\S*(?: \\w+)? (?:a|per) (?:liter|litre|gallon|kilo|pound)|\\d+ (?:liters|litres|gallons)|(?:it is |it.s )?due (?:on )?the (?:first|last|fifteenth|\\d+\\w\\w))\\W*$"))
w($,"eUN","dKT",()=>A.w("^\\W*(?:(?:oh|no|nope|wait|sorry)\\W*)+$|^\\W*(?:(?:oh|no|wait)\\W+)*(?:undo(?: that| it)?|go back|change (?:it|that) back|leave it|as it was)\\W*$"))
w($,"eWa","dMc",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:take|knock) (?:off )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: off)? for (?:the |my )?(?:empties|empty |bottles?|cans?|deposit|coupon|voucher|discount)\\b.*$"))
w($,"eVz","dap",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the |my )?(?:insurance|insurer|company|employer|boss|work|office) (?:(?:will|already|always) )?(?:pays?|paid|covers|covered|reimburse[sd]) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: of (?:it|that))?\\W*$"))
w($,"eWA","dMz",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:not (?:the |my )?([a-z]+) after all|(?:i|we) (?:didn't|did not) (?:keep|take|buy|get) (?:the |my )?([a-z]+)(?: after all| in the end)?|no ([a-z]+) (?:actually|after all))\\W*$"))
w($,"eUU","dL_",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:both|all|they|it)(?: of them)? (?:together|altogether|combined)(?: (?:was|were|is|came to|cost|are))? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eYe","dO9",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was|were|is) (?:free|on the house|for free|complimentary|included)\\W*$"))
w($,"eXZ","dNV",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?water (?:was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eYd","dO8",()=>A.w("^(?:electric|gas|heating|power|energy)"))
w($,"eUG","dKM",()=>A.w("^(.*\\b(uber|lyft|taxi|cab|train|bus|flight|ferry)\\b[^\\d]*(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)),? and (?:the )?(?:way |ride |trip )?back(?: home)?(?: was| for)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eVC","dLG",()=>A.w("^\\W*(?:i )?(?:gave|sent) (?:my )?([a-z]+ )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:his|her|their) birthday\\W*$"))
w($,"eWG","dav",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i|they|we) )?(?:(?:got|had|gave me|gave us|there was) )?(?:a )?(?:\\d+ ?(?:percent|%) (?:off|discount)|discount)[\\s,]+(?:so |now |it was |that makes |makes |paid )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eYj","dOe",()=>A.w("^\\W*[a-z][a-z ]*? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:oh )?(?:no|wait|sorry)[\\s,]+(?:(?:wait|hang on|hold on|sorry|no)[\\s,]+)*(?:that|it) was (?:the|a) ([a-z]+(?: [a-z]+)? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eUR","dKX",()=>A.w("\\b((?:electric(?:ity)?|heating|power|energy)(?: bill)? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:and |plus )?(?:the )?)water (?=(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eWC","dMB",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:(?:was|were|is) (?:free|on the house|for free|complimentary|included|gone|out)|gone|away)\\W*$|^\\W*no ([a-z]+)\\W*$"))
w($,"eVw","dLB",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:except|besides|apart from) (?:the |for )?([a-z]+)[\\s,]+(?:it (?:was|is) all|everything (?:was|is)|all (?:was|were)|they (?:were|are) all) (.+?)\\W*$"))
w($,"eVA","dLE",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?first (?:one )?and (?:the )?last(?: one)? ((?:was|were) .+?)\\W*$"))
w($,"eYk","dOf",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) was (?:actually|really|in fact) (?:an? )?(?!(?:on|in|at|with|for|from|by|only|just|yesterday|today|last|free|cash|paypal|card)\\b)([a-z][a-z ]*?)\\W*$"))
w($,"eWE","dMD",()=>A.w("^\\W*(?:(?:oh|and|no)\\W+)*(?:the |make the )(?:note|text|description)(?: should)? (?:say|says|be|read|is) (.+?)\\W*$"))
w($,"eVY","dM_",()=>A.w("^\\W*((?:(?:to|from) )?[a-z][a-z' -]*?),? (?:i mean|i meant|that is)\\W*$"))
w($,"eXw","dNs",()=>A.w("^\\W*(?:and )?(?:the )?(?:same (?:(?:(?:on|for) )?(?:the )?way )?(?:back|home)|on the way (?:back|home))(?: again| too)?\\W*$"))
w($,"eVm","dLr",()=>A.w("^\\W*(?:(?:oh|no|wait|actually)\\W+)+(?:don't|do not)(?: do (?:that|it))?\\W*$"))
w($,"eX9","dN6",()=>A.w("^\\W*(?:(?:and|like|about)\\W+)*(\\d{1,2}) ?(?:percent|%)\\W*$"))
w($,"eWN","daw",()=>A.w("^\\W*(?:(?:oh|and|but)\\W+)*(?:they|it|those|that)(?: were| was| is| are|\\x27s|\\x27re) (?:in|on|at) (?:the |a |my )?(?:sale|discount|offer|special)\\W*$"))
w($,"eWf","dMg",()=>A.w("^\\W*(?:(?:so|and|ok|okay)\\W+)*(?:that makes|that's|that is|makes|which makes) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:in total|altogether|together|total))?\\W*$"))
w($,"eUD","dKJ",()=>A.w("^\\W*(?:everything|all) ((?:with|by|in|from) (?:my )?[a-z]+(?: (?:card|account))?)[, ]"))
w($,"eUK","dKQ",()=>A.w("^\\W*and [a-z][a-z' ]* (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eWX","dMU",()=>A.w("\\bthe other half\\W*$|\\bthe rest\\W*$"))
w($,"eW_","dM1",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:in total|altogether|all together|total|the total)(?: (?:was|is|that is))? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eUJ","dKP",()=>A.w("^\\W*and (?:also )?(the (?:first|second|third|last|other)(?: one)?)\\W*$"))
w($,"eVj","dao",()=>A.w("\\b(?:delete|remove|drop|scratch|cancel|get rid of)\\b"))
w($,"eXV","dNR",()=>A.w("^\\W*(?:(?:no|oh|please|wait|actually|sorry)\\W+)*(?:switch|swap|flip|reverse) (?:them|those|these|the two|both|it)(?: (?:around|round|over))?\\W*$"))
w($,"eUZ","dL4",()=>A.w("^\\W*(?:(?:no|oh|please|actually|and|just)\\W+)*(?:call|name|label|rename) (?:it|that|this)(?: to)? (?!off\\b)([a-z][a-z' &-]*?)\\W*$"))
w($,"eVb","dLh",()=>A.w("^\\W*(?:(?:no|oh|and|actually|the)\\W+)*(?:date|day) (?:was|is|should be) (.+?)\\W*$"))
w($,"eVc","dLi",()=>A.w("^\\W*(?:(?:no|oh|and|actually|wait)\\W+)*(?:(?:that|it) was )?(?:the day before|a day earlier|one day earlier)(?: that)?\\W*$"))
w($,"eXd","dNa",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:plus|with|add) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for )?(?:shipping|postage|delivery|deposit|tax|vat|service|booking fee)\\W*$"))
w($,"eX1","dMZ",()=>A.w("^\\W*(?:(?:and|but|oh)\\W+)*(?:i|we) (?:got|bought|took|had|have) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: (?:pairs|of (?:them|those|these)|packs|bottles|tickets|pieces|boxes|bags))? (?:at that price|for that price each|each|at that price each)\\W*$"))
w($,"eX_","dMX",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:paid|it was|that was|was|spent) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eWR","dMO",()=>A.w("^\\W*(?:(?:no|wait|actually|it's|that's|just|only|not monthly|but)\\W+)*(?:one time|once|one[ -]off|a one[ -]off|one time only)\\W*$"))
w($,"eVI","dLM",()=>A.w("^\\W*(?:(?:and|but)\\W+)*(?:from|starting|as of) (?:next (?:month|year|week)|(?:january|february|march|april|may|june|july|august|september|october|november|december))(?: on)?[\\s,]+(?:(?:it|it's|will|be|is|goes|up|to)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eVK","dLN",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:gave|handed|paid)(?: (?:him|her|them))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:(?:that was|that's|said|told (?:him|her|them)|it was) )?(?:fine(?: like that)?|okay|keep the change|(?:to )?keep the rest|the rest (?:was|is) (?:a |the )?tip)\\W*$"))
w($,"eYx","dOs",()=>A.w("^\\W*(?:(?:at|in|from) )?([^\\d]+?),? (?:i |we )(?:gave|paid with|paid) (?:(?:him|her|them) )?(?:a )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)|five|ten|twenty|fifty|hundred|fiver|tenner)(?: (?:bill|note|dollar bill|euro note|pound note))?[\\s,]+(?:and )?(?:i |we )?(?:got|received) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|in change|change)\\W*$"))
w($,"eWD","dMC",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:gave|paid with|paid) (?:(?:him|her|them) )?(?:a )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)|five|ten|twenty|fifty|hundred|fiver|tenner)(?: (?:bill|note))?[\\s,]+(?:and )?(?:i |we )?(?:got|received) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|in change|change)\\W*$"))
w($,"eXO","dNK",()=>A.w("^\\W*(?:(?:and|we|i)\\W+)*(?:stayed|were there|slept there|booked)(?: there)?(?: for)? (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:nights|days|weeks)\\W*$"))
w($,"eUA","dKG",()=>A.w("\\b(?:per|a|each) (?:night|day|week)\\W*$"))
w($,"eWO","dML",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (tip|deposit|shipping|delivery|service|tax) (?:on top|extra|came on top|was added)\\W*$"))
w($,"eV5","dLb",()=>A.w("^\\W*(?:please |can you )?(?:combine|merge|join|sum up|add(?= .*\\b(?:up|together)\\b)|add up|lump) (?:(all|the|those|these)(?: (two|three|four))|(?:them|those|these)(?: all)?|both|all of (?:them|those|these)|it all|everything)(?: together| up)?\\W*$"))
w($,"eVg","dLm",()=>A.w("\\b(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\b|\\bago\\b"))
w($,"eXJ","dNF",()=>A.w("^\\W*(?:(?:the|my|an?) )?([a-z][a-z' -]*?) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) sold\\W*$"))
w($,"eWV","dMS",()=>A.w("^\\W*(?:or|maybe|but|hm+)\\W*$"))
w($,"eUC","dKI",()=>A.w("^\\W*(?:(?:okay|so|now|these|this|the|all|my)\\W+)*(?:(?:expenses|spending|purchases|entries|stuff|things|everything|receipts|is|are)\\W+)*(?:for|from|of) ((?:last )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eWl","dMl",()=>A.w("^\\W*(?:please )?(?:create|make|add|set up|new|two new|(?:create|make|add) (?:two|three) new)\\W*$|\\b(?:and|categories)\\W*$|,\\s*$"))
w($,"eXR","dNN",()=>A.w("[a-z].*(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eYc","dO7",()=>A.w("^\\W*(?:back|each|apiece|percent|%|less than|a head|per (?:head|person)|normally|of (?:it|that)|[a-z]+\\W*$)"))
w($,"eWY","dMV",()=>A.w("^(\\W*(?:(?:oh|and|so)\\W+)*(?!(?:i|we|you) )(?:my )?[a-z]+ (?:paid|gave|sent)) back (?:the |my )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?=\\W*$)"))
w($,"eVN","dLQ",()=>A.w("^\\W*(?:i |we )?(?:returned|took back|sent back|brought back) (?:the |my |an? )?(?!(?:it|them|that|those)\\b)([a-z][a-z ]*?)[\\s,]+(?:and )?(?:got )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) back\\W*$"))
w($,"eXM","dNI",()=>A.w("^\\W*(?:(?:i|we|please)\\W+)?(?:split (?:the|a|that) |half (?:of )?(?:the|that|a) )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ((?!.*\\bways\\b)[a-z][a-z ]*?)(?: (?:with|between) [a-z ]+| in half)?\\W*$"))
w($,"eV0","dL6",()=>A.w("\\bcash back(?=\\W+(?:of |was |for )?\\D?\\d)"))
w($,"eVp","dLu",()=>A.w("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?:my )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|both)(?: other)? (?:friends|people|guys|others|buddies|roommates|flatmates|colleagues|coworkers|persons|of (?:them|us|my friends)) (?:are |is |will |each |all |have )*(?:giv(?:e|ing)|gave|paid|pay|paying|sent|send|sending|ow(?:e|ing))(?: me)?(?: back)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))((?: (?:back|each|apiece|a head|per person))*)\\W*$"))
w($,"eVr","dLw",()=>A.w("^(.*?[a-z].*?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?:my )?(?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|both|some|the|two|three|four|five|six|seven|eight)(?: other)? )?(?:friends|people|guys|others|buddies|roommates|flatmates|colleagues|coworkers|persons|of (?:them|us|my friends)) (?:are |is |will |each |all |have )*(?:giv(?:e|ing)|gave|paid|pay|paying|sent|send|sending|ow(?:e|ing)) me(?: back)?\\W*$"))
w($,"eWt","dMt",()=>A.w("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?([a-z]+(?:, [a-z]+)*,? and [a-z]+) (?:each|both) (?:gave|give|paid|pay|sent|owe|are giving)(?: me)?(?: back)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eXB","dNx",()=>A.w("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|i|we|then)\\W+)*(?:sent|returned|took|brought|gave) (?:back )?(?:((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:worth )?of (?:it|that))?(?: back)?|(?:one thing|something|one item|one of them|an item|part of it)(?: back)? (?:for|worth) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?)\\W*$"))
w($,"eVR","dLU",()=>A.w("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?!(?:i|we) )(?:my )?[a-z]+ (?:is |will )?(?:pays?|gives?|paid|gave|paying|giving) me (?:back )?half(?: back)?(?: of (?:it|that))?\\W*$"))
w($,"eV3","dL9",()=>A.w("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?!(?:i|we|everyone|everybody|person) )(?:my )?[a-z]+ (?:chips in|chipped in|threw in|is chipping in|contributed|contributes|puts in|put in|throws in) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eVv","dLA",()=>A.w("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:everyone|everybody|each of us|we each|each person|we all) (?:put in|paid|pays|chipped in|threw in|puts in) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: each)?\\W*$"))
w($,"eV4","dLa",()=>A.w("^\\W*(?:(?:and|no|please|actually|you can|just)\\W+)*(?:toss|chuck|ditch|throw|kick|scrap|lose|bin)(?: out| away)? (?:the )?([a-z][a-z ]*?)(?: out| away)?(?: please)?\\W*$"))
w($,"eXA","dNw",()=>A.w("^\\W*(?:(?:okay|ok|no|let's|let me|please|wait|i want to|can we|sorry)\\W+)*(?:start|begin|do it)(?: (?:all|it all))?(?: (?:over|again))? (?:from (?:scratch|the (?:beginning|start|top))|over(?: again)?)\\W*$"))
w($,"eXq","dNm",()=>A.w("^(\\W*(?:(?:oh|and|but|no|nope|wait|sorry|so|actually|only|just|rather|make|made|it|it's|its|that|that's|was|is|were|i|meant|mean|think|paid|got|to|change|should|be|more|like|about)\\W+)*\\D?)(\\d{3,4})(?= (?:this|in the end|after all|now|instead|not)\\b|\\W*$)"))
w($,"eY8","dO3",()=>A.w("^\\W*(?:i )?(?:got )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from ((?:my )?(?:mom|mum|dad|mother|father|grandma|grandpa|granny|gran|nana|nan|grandad|granddad|aunt|auntie|uncle|sister|brother|godmother|godfather)),? and ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from ((?:my )?(?:mom|mum|dad|mother|father|grandma|grandpa|granny|gran|nana|nan|grandad|granddad|aunt|auntie|uncle|sister|brother|godmother|godfather))\\W*$"))
w($,"eYb","dO6",()=>A.w("^\\W*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from ([a-z]+(?: (?!and )[a-z]+)?),? and ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from (?!it\\b|that\\b|the\\b|my\\b)([a-z]+(?: [a-z]+)?)\\W*$"))
w($,"eWv","dMv",()=>A.w("^(.*[a-z]\\W+(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ((?:and )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) nights at (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eWd","das",()=>A.w("\\b(?:hotel|motel|hostel|airbnb|apartment|cabin|resort|room|camping|campsite|inn|lodge|b&b)\\b"))
w($,"eXn","dNk",()=>A.w("^\\W*(?:an? )?returns? (?:from|at|to) ([a-z][a-z'\u2019& ]*?),? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eY3","dNZ",()=>A.w("^\\W*(?:i |we )?(?:returned|(?:took|brought|sent) back) (?:a|an|the|my) [a-z]+(?: [a-z]+)? to ([a-z][a-z'\u2019& ]*?)[\\s,]+(?:and )?(?:i )?got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eXr","dNn",()=>A.w("^\\W*(?:i |we )?rounded (?:the |my )?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) ([a-z][a-z ]*?) up to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eUX","dL2",()=>A.w("^\\W*(?:i |we )?(?:returned|took back|sent back|brought back) (?:a|an|my) ([a-z]+(?: [a-z]+)?) for ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eVH","dLL",()=>A.w("^\\W*(?:(?:and|also|then|oh|so)\\W+)*((?:my )?(?:mom|mum|dad|mother|father|parents|grandma|grandpa|granny|gran|nana|nan|grandad|granddad|grandparents)) gave me ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eVP","dLS",()=>A.w("\\b(tour guide|bellhop|bellboy|porter|valet|(?:taxi |cab |delivery )?driver|delivery guy|housekeeping|housekeeper|concierge)(?:.s)? tip\\b(?= \\D?\\d)"))
w($,"eX2","dN_",()=>A.w("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|so)\\W+)*(?:(?:we were|there were|split between) (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us)?[\\s,]+(?:(?:so|that's|makes)\\W+)*|my (?:half|third|quarter|share|part|bit)(?: (?:is|was|came to|comes to))? )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:each|apiece|per person))?\\W*$"))
w($,"eWT","dMQ",()=>A.w("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|so)\\W+)*i (?:only|just) (?:covered|paid|put in|chipped in|paid for) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:of it|of that))?\\W*$"))
w($,"eVo","dLt",()=>A.w("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: for (?:the )?(?:two|both) of us)?[\\s,]+(?:(?:and|but|so)\\W+)*(?:we )?(?:went|going|go) (?:dutch|halves|fifty fifty|50 50|50/50)\\W*$"))
w($,"eXE","dNA",()=>A.w("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:we )?(?:shared|split) (?:by|among|amongst) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us)?\\W*$"))
w($,"eX8","dN5",()=>A.w("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|with|at|minus|i|got|a|an)\\W+)*(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) (?:off|discount|reduction)\\W*$"))
w($,"eXa","dN7",()=>A.w("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|with|plus|a|an)\\W+)+(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) tip\\W*$"))
w($,"eV_","dL5",()=>A.w("^\\W*(?:i |we )?used (?:a |my |the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:gift card|voucher|coupon) (?:on|for) (?:a |the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:at|for|of) ([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eVV","dLY",()=>A.w("^\\W*(?:i |we )?(?:handed over|handed|paid|gave) (?:a )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for|at) (?:the )?([a-z][a-z'\u2019& -]*?)[\\s,]+(?:and )?(?:i )?got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|change|in change)\\W*$"))
w($,"eX0","dMY",()=>A.w("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:i )?paid with (?:a |an )?(tenner|fiver|twenty|fifty|hundred|(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:note|bill))?\\W*$"))
w($,"eXC","dNy",()=>A.w("^\\W*(?:just |only )?my (?:share|part|portion|bit) (?:of|for) (?:the |our )?([a-z][a-z ]*?)[\\s,]+(?:(?:was|is|came to)\\W+)?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eVO","dLR",()=>A.w("^\\W*(?:(?:and|also|then|i|we)\\W+)*(?:gave|paid with|paid)(?: (?:them|a))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|i|but)\\W+)*got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|change|in change) (?:at|from|in) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eV1","dL7",()=>A.w("^\\W*(?:i |we )?gave (?:the |him |her |them )?(?:cashier|guy|lady|waiter|driver)?\\W*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:the )?([a-z][a-z'\u2019& -]*?)[\\s,]+(?:and )?got back ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eXx","dNt",()=>A.w("^\\W*(?:i |we )?saved (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) on (?:the |a |my )?([a-z][a-z ]*?)[\\s,]+(?:(?:and|so|i|only|just)\\W+)*paid ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eVT","dLW",()=>A.w("^\\W*(?:i |we )?(?:returned|sent back) (?:half|some|part|most) (?:of )?(?:the|my) order[\\s,]+(?:and )?(?:got )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) back from ([a-z][a-z'\u2019& ]*?)\\W*$"))
w($,"eX3","dN0",()=>{var v,u,t,s,r,q,p,o,n="half",m=B.d([],x.w)
for(v=["^\\W*(?:(?:and|the|our|my|a|an|then|also|so|i|we|paid|bought)\\W+)*(?<n>[a-z][a-z'\u2019& -]*?)(?: (?:was|were|is|are|for|cost|costs|came to|originally|was originally))? (?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","^\\W*(?:(?:and|i|we|paid|spent|then|also|so)\\W+)*(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:for|on|at) )?(?:(?:the|a|an|my|our) )?(?<n>[a-z][a-z'\u2019& -]*?)"],u=v.length,t=0;t<u;++t)for(s=[D.emi,D.eI1,D.ezs,D.epx,D.ejV,D.emr,D.et8,D.eOC,D.ezo,D.eCH,D.ePO,D.eBR,D.eyb,D.ep8,D.eBs,D.eyg,D.euy,D.ecy,D.eog,D.eDy],r=s.length,q=v[t]+"[\\s,]+(?:(?:and|but|so)\\W+)*",p=0;p<r;++p){o=s[p]
m.push(new B.b(A.w(q+o.a+"\\W*$"),o.b))}m.push(new B.b(A.w("^\\W*(?:the |a |my )?(?<n>[a-z][a-z ]*?) (?:was |is )?(?:originally|normally|usually) (?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:but|and|i|we|now|only|just|got it)\\W+)*(?:paid|for|got it for) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),"part"))
m.push(new B.b(A.w("^\\W*(?:i paid |paid )?half (?:of )?(?:the )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for|on) (?:the )?(?<n>[a-z][a-z ]*?)\\W*$"),n))
m.push(new B.b(A.w("^\\W*(?:the )?(?<k>\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) of us (?:had|shared|got|split) (?:the |a )?(?<n>[a-z][a-z ]*?) (?:for )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?:[\\s,]+(?:and )?(?:we )?split(?: it)?(?: evenly| equally)?)?\\W*$"),"div"))
m.push(new B.b(A.w("^\\W*(?:my )?[a-z]+ paid (?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:the |a )?(?<n>[a-z][a-z ]*?)[\\s,]+(?:(?:and|so|but)\\W+)*i owe (?:him|her|them) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),"part"))
m.push(new B.b(A.w("^\\W*(?:i |we )?(?:went|going|go) (?:halves|dutch|fifty fifty|50 50) on (?:a |the |that )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?<n>[a-z][a-z ]*?)\\W*$"),n))
m.push(new B.b(A.w("^\\W*(?:my )?[a-z]+ (?:covered|paid|pays|covers|is paying) half (?:of )?(?:the |a |that )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for (?:the )?)?(?<n>[a-z][a-z ]*?)\\W*$"),n))
m.push(new B.b(A.w("^\\W*(?:my )?[a-z]+ and (?:i|me) (?:split|halved|shared) (?:the )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for (?:the |a )?)?(?<n>[a-z][a-z ]*?)\\W*$"),n))
m.push(new B.b(A.w("^\\W*(?:(?:i|we|the|a|my)\\W+)?(?:got|(?:coupon|voucher|discount|app|code) (?:took|saved me|knocked)) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) off (?:of )?(?:the |my |a |our )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?<n>[a-z][a-z ]*?)\\W*$"),"minus"))
m.push(new B.b(A.w("^\\W*(?:i |we )?(?:gave|handed over|paid)(?: with)? (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:a |the )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?<n>[a-z][a-z ]*?)\\W*$"),"note"))
return m})
w($,"eXN","dNJ",()=>A.w("^\\W*(?:(?:i|we)\\W+)?split (?:a|the|that|our) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ([a-z][a-z ]*?) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) ways\\W*$"))
w($,"eVD","dLH",()=>A.w("^\\W*(?:i |we )?(?:shared|split) (?:a|an|the) ([a-z][a-z ]*?)(?: with [a-z]+)? (?:for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:so|and|that is|that's)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for me|each|for my part)\\W*$"))
w($,"eVU","dLX",()=>A.w("^\\W*(?:(?:my )?[a-z]+ and (?:i|me) |we |i )?(?:halved|split|shared) the ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:the |a |an )?([a-z][a-z ]*?)\\W*$"))
w($,"eWZ","dMW",()=>A.w("^\\W*(?:the |a |our )?([a-z][a-z ]*?) (?:(?:was|is|came to|cost) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?:i|my part was|i only) (?:paid |covered |only paid )?(?:a |one )?(half|third|quarter|fifth)(?: of (?:it|that))?\\W*$"))
w($,"eWL","dMJ",()=>A.w("^\\W*(?:(?:i )?got )?(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) off (?:a |an |the |my )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ([a-z][a-z ]*?)\\W*$"))
w($,"eWM","dMK",()=>A.w("^\\W*(?:(?:i )?got )?(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) off (?:a |an |the |my )?([a-z][a-z ]*?)[\\s,]+(?=.*(?:was|normally|originally|usually|before|full price))(?:(?:was|normally|originally|usually)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:normally|originally|usually|before|full price))?\\W*$"))
w($,"eWI","dMG",()=>A.w("^\\W*(?:i |we )?(?:paid|spent) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for|on) (?:the )?([a-z][a-z ]*?)[\\s,]+(?:and )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:it|that|which) (?:was |is )?for (?:my )?[a-z]+(?:,? (?:who|they|he|she)(?:'ll| will)? .*pay.* back)\\W*$"))
w($,"eVZ","dM0",()=>A.w("(?<=\\bfound .*) (?:in|inside) (?:my|the|an?) (?:old )?(?:jeans|pants|trousers|pocket|coat(?: pocket)?|jacket(?: pocket)?|bag|purse)\\b"))
w($,"eYa","dO5",()=>A.w("(\\b[a-z]+ (?:with|by|in|on) (?:paypal|card|cash|credit|debit)) ((?:and )?(?:the )?[a-z]+ (?:(?:with|by|in|on) )?(?:paypal|card|cash|credit|debit)\\W*$)"))
w($,"eXW","dNS",()=>A.w("\\b(?:take ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) out (?:of|from) |(?:take|took|taking) out ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:from|of) )(?=(?:my |the |our )?(?:savings?|cash|account|checking|paypal|pot|piggy)\\b)"))
w($,"eUT","dKZ",()=>A.w("(?<!pair of )\\bboots (?:(?:for (?:my |the )(?:kids?|son|daughter|boys?|girls?) |was |for )?)(?:(?:was|were|for|reduced from) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for |on )?(?:the |my |new )*boots\\b"))
w($,"eWb","dMd",()=>A.w("(?<=\\d\\S*)[\\s,]+(?:that's|that is|which is|so) (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) (?:less|more|cheaper) than (?:usual|normal|normally|before|last (?:time|week|month|year))\\b"))
w($,"eVt","dLy",()=>A.w("^\\W*(?:i )?((?:babysat|dog sat|house sat|tutored|mowed|cleaned|helped|walked)\\b[a-z ]*?)[\\s,]+(?:and )?(?:got|earned|made|they gave me|they paid me) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: for (?:it|that))?\\W*$"))
w($,"eY6","dO1",()=>A.w("^(\\W*[a-z]+ (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)) ((?:and )?[a-z]+ (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*)$"))
w($,"eWk","dMk",()=>A.w("\\b(?:i |we )?(?:met|meeting|meet|saw|collected) (?:up with |with )?(?:my )?[a-z]+(?: and [a-z]+)? at \\d{1,2}(?::\\d\\d)?(?: ?[ap]\\.?m\\.?)?[\\s,]+(?:and )?(?=[a-z].*\\d)"))
w($,"eUO","dKU",()=>A.w("^\\W*(?:(?:and|also|then|oh)\\W+)*(won|found|earned|received|inherited) (?=\\D?\\d)"))
w($,"eUS","dKY",()=>A.w("\\bblack friday(?: (?:deal|sale|offer))?,?"))
w($,"eWJ","dMH",()=>A.w("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:that|it|those|which) (?:is|was|were|are) ([a-z]+)['\u2019]?s\\W*$"))
w($,"eYL","dOF",()=>A.w("^\\W*(?:(?:and|so|hi|hello|excuse me|sorry)\\W+)*(?:(?:do|did|would|have|are) you|can i|could i|shall i|should i|do we|anything else)\\b(?!.*\\b(?:add|put|book|delete|remove|change|make|split|undo|move|create|note|write|jot|enter|log|record|track)\\b)[^\\d]*$"))
w($,"f_h","daH",()=>A.w("^\\W*(?:(?:and|but|so|oh)\\W+)*(?:(?:then|after that|afterwards|after|later(?: on)?|next)\\W+(?:(?:i|we)(?:'d|'ve| have| had)?(?: also)? )|(?:i|we)(?: also| then) |(?:i|we) (?=.*\\b(?:too|as well)\\W*$))(?:(?:went|was|were|popped|stopped|headed|drove)(?: over| off| in| out)? (?:to|at|in|by|into)|bought|got|needed|had(?: to pay for)?|paid(?: for)?|ordered|picked up) (?:(?:the|a|an|some|my|our) )?([a-z][a-z'\u2019& -]*?)(?: too| as well)?\\W*$"))
w($,"eZl","dPc",()=>A.w("^\\W*(?:(?:and|oh|also|then)\\W+)*(?:something|(?:one|another)(?: more)?(?: one| thing)?)(?: else)? (?:from|on|for) (yesterday|today|(?:last |on )?[a-z]+day|the day before yesterday)\\W*$"))
w($,"eZC","daC",()=>A.w("^\\W*(?:(?:and|it|it's|that's|is|goes|out|comes|that|every time)\\W+)*((?:every|each|a|per) (?:month|week|year|quarter)|monthly|weekly|yearly|annually|quarterly)\\W*$"))
w($,"eZs","daB",()=>A.w("\\d(?!\\d*(?:st|nd|rd|th)\\b)"))
w($,"eZ4","d_S",()=>A.w("^\\W*(?:no|nope|sorry|wait|i mean)\\W+(.+)$"))
w($,"f_n","dQ5",()=>A.w("^\\W*(?:no|nope|sorry|wait|undo|keep)\\b"))
w($,"eZ1","dOV",()=>A.w("^\\W*(?:(?:okay|ok|so|yeah|and)\\W+)*(?:that's|that was|that is) (?:it|all|everything)\\W*$"))
w($,"eZG","dPv",()=>A.w("^\\W*(?:(?:oh|ah|no|wait|actually|and|yes|sorry)\\W+)*(?:one|something) (?:more|else)(?: thing)?\\W*$"))
w($,"f_6","dPT",()=>A.w("^\\W*(?:and )?(the (?:last|first) (?:two|three|2|3)(?: ones)?|all of (?:them|those|these)|all three|all four|(?:all|everything)(?: of (?:them|it))? (?:except|but|apart from|besides)(?: for)? (?:(?:the|my) )?[a-z][^\\d]*?)\\W*$"))
w($,"f_p","dQ7",()=>A.w("\\b(?:was|were|is|are|delete|remove|gone|in|with|by|cash|cancel|yesterday|today)\\b"))
w($,"eZb","daA",()=>A.w("^\\W*(?:please )?(?:delete|remove|cancel|gone|away|out|get rid of|can go|should go|scrap|drop)(?: (?:them|those|it|that))?(?: please)?\\W*$"))
w($,"eYC","dOx",()=>A.w("^\\W*(?:was|were|are|is|in|with|from|by|on|cash|card|paypal|yesterday|today|half)\\b"))
w($,"eZS","dPF",()=>A.w("^\\W*(?:(?:that was|that is|it was) )?(?:per|a|each) (?:person|head)\\W*$"))
w($,"eZi","dP9",()=>A.w("^\\W*(?:(?:and|there|we|it|was|were|are|for|the)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people| persons| friends)?\\W*$"))
w($,"eZ2","dOW",()=>A.w("^\\W*for (?:the )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?\\W*$"))
w($,"eZt","dPj",()=>A.w("^\\W*(?:(?:please|can you|i want to|let's|i)\\W+)*(move|moved|transfer|transferred|shift|shifted)(?: ([$\xa3\u20ac]?\\d[\\d.,]*)(?: (?:dollars?|bucks|quid|pounds?|euros?))?)?\\W*$"))
w($,"f_4","dPR",()=>A.w("^\\W*((?:(?:no|sorry|wait|actually|not|i mean)\\W+)*)(?:(from|to|into|onto) (?:(?:the|my|our) )?([a-z][a-z ]*?)|([$\xa3\u20ac]?\\d[\\d.,]*)(?: (?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eZn","dPe",()=>A.w("^\\W*(?:(?:and|but|oh|then|so|also|still|there was)\\W+)*(?:(?:(?:i|we)(?:'d|'ve)? )?(?:(?:still|also|even|just) )?(?:had|have|used|redeemed|got|with|there was|they gave (?:me|us)|gave (?:me|us)) (?:still )?(?:(?:a|an|my|some|the) )?(?:[a-z]+ )?(?:voucher|coupon|discount|cash ?back|points|refund)(?: (?:left|for (?:it|that)))?|(?:(?:i|we)(?:'d|'ve)? )?(?:used|redeemed|paid part with) (?:(?:a|an|my) )?gift card|(?:(?:i|we)(?: also)? )?(?:gave|took|brought|sent) (?:something|one thing|one|some of it) back|(?:(?:i|we)(?: also)? )?(?:returned|took back|gave back|sent back|brought back) (?:something|one thing|one|some of it)|(?:one |the |a |an |my )?[a-z][a-z' -]*? (?:is|are|was|were|went|goes|has to go|will go|have to go)(?: going| sent)? back|(?:(?:i'm|i am|we're|i'll|i|we) )?(?:returning|returned|return|sent back|sending back|took back|taking back) (?:one|the|a|an|my|some) [a-z][a-z' -]*?|(?:(?:i|we) )?(?:took|sent|brought|gave) (?:one|the|a|an|my) [a-z][a-z' -]*? back|(?!(?:i|we|they|it|that) )(?:my )?[a-z]+ (?:gave|gives|is giving|owes|sent|is paying|paid) (?:me|us)(?: back)?|(?:a |the )?(?:discount|deduction)|(?:minus|less) (?:the |a )?(?:deposit|voucher|coupon|discount))(?:\\W+(?:(?:for|of|was|it was|about|worth|minus)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?|\\W+(?:of|for|was))?\\W*$"))
w($,"eZI","daD",()=>A.w("^\\W*(?:the )?((?:second to last|second last|last|first|second|third|top|bottom)(?: one)?|one before last)\\W*$"))
w($,"f_i","dQ1",()=>A.w("^\\W*(?:(?:no|but|oh)\\W+)*(?:the )?(last|first|second|third) (?:amount|price|sum|number) (?:is|was) (?:too (?:high|low|much|little)|wrong|off|not right)\\W*$"))
w($,"eYP","dOJ",()=>A.w("^\\W*(?:please )?(increase|raise|reduce|lower|decrease)(?: (?:the )?([a-z][a-z'\u2019& -]*?))? by ([$\xa3\u20ac]?\\d[\\d.,]*)( cents?| pence)?(?: ?(?:dollars?|pounds?|euros?))?\\W*$"))
w($,"eZg","dP7",()=>A.w("^\\W*half ([a-z][a-z ]*?),? (?:and )?half ([a-z][a-z ]*?)\\W*$"))
w($,"eZY","dPL",()=>A.w("^\\W*(?:(?:please|add|create|a|the|make|set up)\\W+)*(?:new )?(?:(?:recurring|fixed|regular|monthly) (?:payment|cost|expense|one|entry|booking)|standing order|direct debit)\\W*$"))
w($,"eZ_","dOT",()=>A.w("\\d.* (?:each|per person|per head|a head|a person|each person|apiece)\\W*$"))
w($,"f_s","dQa",()=>A.w("^\\W*(?:please )?(?:(?:delete|remove|clear) (?:everything|all|all of (?:it|them))|(?:everything|all) (?:gone|away))\\W*$"))
w($,"eYN","dOH",()=>A.w("^\\W*(?:(?:just|but|only|except|apart from|keep|not)\\W+)+(?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eZv","dPl",()=>A.w("^\\W*(?!(?:and|then|also) )[a-z][a-z' ]*? [$\xa3\u20ac]?\\d[\\d.,]*\\W*$"))
w($,"eYT","dON",()=>A.w("^\\W*(.+?) ((?:on )?(?:yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"f_u","dQc",()=>A.w("^\\W*(?:what|how much|where|when|let me|i think it|i don't)\\b[^\\d]*$"))
w($,"eZa","dP2",()=>A.w("\\b(?:presents?|gifts?|flowers|bouquet)\\b"))
w($,"eZ0","dOU",()=>A.w("^(.*[a-z].*\\d.*?)[\\s,]+of (?:that|which|it) ([$\xa3\u20ac]?\\d[\\d.,]*)\\W*$"))
w($,"eZp","dPg",()=>A.w("^\\W*(?:(?:or|hm+|but|oh|wait)\\W+)*(?:wasn['\u2019]?t (?:it|that)|was(?:n['\u2019]?t)? (?:it|that)(?: not)?|(?:maybe|perhaps) (?:it was|that was)?|it (?:might|could|may)(?: also| well| even)* (?:have been|be)|(?:might|could|may)(?: also| well| even)* (?:have been|be)|could it (?:be|have been)) ?(?:more like )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: too| as well| also)?\\W*$"))
w($,"f_y","dQg",()=>A.w("^\\W*(?:(?:yes|yeah|yep|yup|right|correct|exactly)\\W+)+(?:(?:it was|that was|it is)\\W+)?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"f_x","dQf",()=>A.w("^\\W*(?:(?:yes|yeah|yep|yup|right|correct|exactly|it was|it did|that's it|that's right)\\W*)+$"))
w($,"eZA","dPq",()=>A.w("^\\W*(?:(?:no|nope|nah|not|actually|it's fine|it is fine|that's fine|it wasn't|leave it|it was right|was right|it's right|that's right|as it was|all good|never ?mind)\\W*)+$"))
w($,"eZh","dP8",()=>A.w("^\\W*(?:(?:and|i|we|so)\\W+)*(?:(?:gave|handed)(?: (?:them|him|her|over))?|paid with)(?: (?:a|an))? (?:([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?|(five|ten|twenty|fifty|hundred|fiver|tenner))(?: (?:bill|note))?\\W*$"))
w($,"eZc","dP3",()=>A.w("\\b(?:back|change)\\b|^\\W*[$\xa3\u20ac]?\\d[\\d.,]*\\W*$"))
w($,"f_g","daG",()=>A.w("^\\W*(?:(?:oh|no|actually|ah|wait|nah|just|please)\\W+)*(?:(?:leave|keep|put) (?:it|that|them|everything)(?: all)?(?: back)? (?:together|as one|whole|in one)|don['\u2019]?t split (?:it|that)(?: up)?|no split)\\W*$"))
w($,"eZV","dPI",()=>A.w("^\\W*(?:(?:no|please|can you)\\W+)*(put|move|book|change) (?:that|it)( (?:in|into|under|to) .+)$"))
w($,"eZH","dPw",()=>A.w("^\\W*(?:(?:and|oh|about|with|regarding|for|no|wait|i mean)\\W+)*(?:the |my )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eZj","dPa",()=>A.w("^\\W*(?:i|we) paid(?: (?:for )?(?:it|that|them|those))? (?=in|with|by|from|cash|yesterday|on)"))
w($,"f_2","dPP",()=>A.w("^\\W*(?:(?:i|we|i'm|i am|we're|we are|are|were|will|i'll|was|is|and)\\W+)*(?:splitting|split|sharing|share|shared)(?: (?:it|that|them|those|both|this))?(?: (?:with|between) [a-z ]+| in half| equally| half and half)\\W*$"))
w($,"eZ5","dOY",()=>A.w("^\\W*(?:everything|all)(?: of (?:it|them))? (?:from|since|starting (?:with|from)) (?:the |my )?([a-z][a-z'\u2019& -]*?)(?: on| onwards?| down)\\W*$"))
w($,"f_t","dQb",()=>A.w("\\bthe one (?:with|for|that was|that cost) (?:the )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"))
w($,"eZJ","dPx",()=>A.w("^\\W*(?:(?:and|but|oh)\\W+)*one of (?:them|those|these) ((?:was|were|is) .+?)\\W*$"))
w($,"eYH","dOC",()=>A.w("^\\W*and (?:(?:that|it) was )?((?:on )?(?:yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eZr","dPi",()=>A.w("^\\W*(?:please )?(?:make|merge|combine|join|turn|put) (?:those|these|the|them|all|both)(?: (two|three|of (?:them|those)))? (?:into |in |as )?(?:one|a single(?: one)?)(?: (?:entry|booking|purchase|thing))?\\W*$"))
w($,"eZ8","dP0",()=>A.w("^\\W*(?:(?:i|we|and|so)\\W+)*(?:gave|paid with|handed over)(?: (?:them|him|her))?(?: a)? ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?:,| and| then)+(?: (?:i|we))?(?: (?:got|received))? ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:back|in change|change)(?: (?:at|from|in) (?:the )?([a-z].*?))?\\W*$"))
w($,"eYR","dOL",()=>A.w("^\\W*(?:(?:by|with|in)\\W+)?(?:card or cash|cash or card)\\W*$"))
w($,"eZK","dPy",()=>A.w("^\\W*(?:(?:by|with|in|the)\\W+)?card(?: please)?\\W*$"))
w($,"eYB","dOw",()=>A.w("^\\W*(?:(?:that's|that is|so|which is|it's|or|that was)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:a|per|each) (?:night|day|week|month|person|head|ticket|piece)\\W*$"))
w($,"f_o","dQ6",()=>A.w("^\\W*up to ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eZU","dPH",()=>A.w("(?<=[a-z0-9])[\\s,.!]+(?:please|thanks|thank you|cheers)(?:[\\s,.!]+(?:please|thanks|thank you))*[\\s,.!]*$"))
w($,"eZD","dPs",()=>A.w("^\\W*(?:(?:okay|ok|alright|so|well)[\\s,.]+)+(?=[a-z]{3,}.*\\d)"))
w($,"eZw","dPm",()=>A.w("^\\W*([a-z][a-z'\u2019& -]*?) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"f_a","dPX",()=>A.w("^\\W*(?:(?:yes|yeah|yep|okay|ok|just|then|no)\\W+)*(?:(?:i'll|i will|we'll|let me|let's|i'd) )?(?:take|go with|use|put down|let's say|let's take|make it) (?:the )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: then)?\\W*$"))
w($,"f_q","dQ8",()=>A.w("^\\W*(?:(?:and|oh|but|also)\\W+)*(?:(?:some|part) of (?:it|that) (?:was|were)|(?:that|it|this) (?:also )?(?:included|includes|had|contained)|there (?:was|were) (?:also )?(?=.*\\b(?:in|on) (?:there|it|that)\\b)) ?(?:(?:some|a|an|the|also) )*([a-z][a-z'\u2019& -]*?)(?: (?:in|on) (?:there|it|that))?(?: too| as well| also)?\\W*$"))
w($,"f_e","daF",()=>A.w("\\b(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?:(?: times| x) (?=.*\\d)| [a-z]+s at (?=\\D?\\d))"))
w($,"eZz","dPp",()=>A.w("^\\W*(?:(?:no|sorry|wait|actually|i mean)\\W+)+(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: times)?\\W*$"))
w($,"eYO","dOI",()=>A.w("^\\W*(?:(?:everything|all)(?: of (?:it|them))? (?:except|but|apart from)|except|apart from)(?: for)? (?:the |my )?([a-z][a-z'\u2019& -]*?),? (?:(?:those|these|they|the others|the rest|everything|all of (?:it|them))(?: is| are| was| were|'re|'s)|is|are|was|were|goes in|goes under|belongs? in) (?:all )?(?:(?:in|under) )?([a-z][a-z ]*?)\\W*$"))
w($,"eYQ","dOK",()=>A.w("\\b(?:\\d+|one|two|five|ten|fifteen|twenty) (?:more )?(?:minutes?|mins?|hours?|seconds?|degrees)\\b(?=.*\\b(?:left|until|till|then|more|to go|away|late|early|outside|ago)\\b)|^(?!\\W*(?:that|it)(?:'s| is| was)?\\b)[^\\d]*\\bin (?:\\d+|a|two|three|a few) (?:days?|weeks?|months?)\\b|\\b(?:in|for|another) \\d+ (?:more )?(?:minutes?|mins?|hours?|seconds?)\\b|\\b(?:\\d+|one|two|five|ten|fifteen|twenty) more (?:minutes?|mins?|hours?|seconds?)\\b|\\b(?:in|after|turn|left|right|straight)\\b.*\\b\\d+ (?:meters?|metres?|feet|yards?|blocks?|miles?|kilometers?|km)\\b|^\\W*(?:(?:he|she|it|they|tim|lisa) (?:turns|is turning)|channel) \\d+\\b|\\b(?:is|starts|leaves|opens|closes|ends) at \\d{1,2}\\W*$|\\b(?:first|second|third|fourth|ground) floor\\b|\\b(?:code|pin|password|number) is \\d+\\W*$|\\b(?:won|lost|win|lose|leading|losing|winning|score|it's|drew|playing)\\b.*\\b\\d+ (?:to|nil|all|zero|:|-) ?\\d*\\b|\\b(?:call|dial) (?:\\d{3}|\\d{2} \\d)\\W*$|\\b(?:ring|phone) (?:911|999|112|101|111)\\W*$|\\b\\d+ (?:percent|%) (?:battery|left)\\b"))
w($,"f_3","dPQ",()=>A.w("\\bthe (?:(bigger|larger|higher|more expensive|pricier)|(smaller|lower|cheaper|less expensive))(?: one| amount| entry)?\\b(?! than)"))
w($,"eZQ","dPD",()=>A.w("^\\W*(?!(?:i|we|they|that) )(?:(?:and|oh|but)\\W+)*(?:my )?[a-z]+ (?:paid|pays|is paying|covered|covers) (?:for )?(?:all|everything|both|the whole thing|the lot)(?: of (?:it|that|them|those))?\\W*$"))
w($,"eZP","dPC",()=>A.w("^\\W*(?:(?:and|so|another)\\W+)*(?:\\d|1[0-2]|one|two|three|four|five|six) (?!dollars|bucks|pounds|euros|cents|quid)(?:more )?(?:[a-z]+ )?[a-z]+s,? please\\W*$"))
w($,"eZ9","dP1",()=>A.w("^\\W*(?:(?:i|we) )?(?:gave|paid(?: with| # with))\\b(?=.*#).*\\d.*\\bback\\b(?!.*[a-z].* #)"))
w($,"f_7","dPU",()=>B.d([A.w("(?:(?<![\\d.,])\\d|\\b(?:one|two|three|four|five|six|seven|eight|nine|eleven|twelve|[a-z]+teen)) # hundred\\b"),A.w("\\d # (?:a|per) head\\W*$"),A.w("^\\W*(?:i |we )?got ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # off (?:the|my|a|our) "),A.w("^\\W*(?:i |we )?gave ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # for (?:the|my|an?) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? [a-z]"),A.w("\\d # (?:divided |split )?between (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)\\W*$"),A.w("\\bgift card on ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # (?:at|for|in) "),A.w("\\bfound .* in # my "),A.w("\\d\\S* # (?:i )?(?:only kept|kept only) the "),A.w("^\\W*(?:i )?paid (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:payments|installments) # of "),A.w("\\bsplit .*\\d.* # (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) ways\\W*$"),A.w("\\b(?:shared|split) .*\\d.*\\d\\S* # for me\\W*$"),A.w("\\bfound (?:an? )?(?:\\D?\\d\\S*|tenner|fiver|twenty|fifty) # in (?:my|the|an?) "),A.w("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:movie|cinema|concert|theater|theatre) # tickets "),A.w("^\\W*(?:i )?won \\D?\\d\\S* # (?:on|in|at|from) "),A.w("^[^\\d]*[a-z] and [a-z]+ # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?,? (?:and )?[a-z]+ ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.w("\\bice # cream\\b|^\\W*paid # with \\d"),A.w("\\b\\d+ [a-z]+ and \\d+ # [a-z]+ for ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.w("\\bnew category # [a-z]+, [a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.w("\\bnew category [a-z]+, # [a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.w("\\b(?:first|second|third) class # ticket\\b"),A.w("([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:on|for|at) (?:an?|the|my) # [a-z][a-z ]*\\W*$"),A.w("\\b(?:to|from|into) (?:my |the )?savings # account\\b"),A.w("^\\W*(?:an? |the )?escape # room\\b|^\\W*(?:at )?five # guys\\b"),A.w("^\\W*(?:a |the )?new category # [a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.w("\\bfrom \\D?\\d\\S* (?:down )?to # \\D?\\d\\S*\\W*$"),A.w("\\bless than # (?:usual|normal|before)\\W*$"),A.w("\\bblack # friday\\b"),A.w("\\band (?:one|another|another one) # (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.w("\\band # (?:one|another|another one) (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.w("^\\W*(?:at )?five guys,? # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.w("^\\W*[a-z][a-z ]* # \\d+(?:\\.\\d+)? (?:thousand|grand|k)\\W*$"),A.w("^\\W*(?:1/2|half an?|an?|\\d) (?:pounds?|kilos?|pints?|gallons?|dozen)(?: of)? [a-z][a-z ]* # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.w("^\\W*(?:an? |the )?table for (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.w("\\b(?:originally|normally|usually|was|were) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?,? # (?:i |but )?(?:paid|now) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.w("\\b(?:reduced|down|marked down) from ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # to ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.w("[a-z] ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?,? # (?:and )?i(?: only)? (?:pay|paid|owe) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? of (?:it|that)\\W*$"),A.w("^\\W*size \\d+ # [a-z]"),A.w("\\b(?:piano|guitar|swimming|driving|riding|tennis|music) # lessons?\\b"),A.w("\\bschool # trip\\b|\\b(?:split|cut) in # half\\b|\\bhalf # of (?:it|that)\\b"),A.w("\\b(?:returned|sent|brought|took) .*\\bgot # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? back\\W*$"),A.w("\\blast (?:night|week|weekend)'?s # [a-z]"),A.w("^\\W*\\d{1,3} # [1-9]\\d (?:at |from )?(?!of\\b|for\\b|and\\b|dollars?\\b|bucks\\b|percent\\b|euros?\\b|pounds?\\b|cents?\\b|each\\b|minutes\\b|more\\b)[a-z][a-z ]*\\W*$"),A.w("\\bthe night # before last\\b|\\bthe night before # last\\b"),A.w("\\bthe day # before yesterday\\b|\\bthe day before # yesterday\\b"),A.w("\\b(?:a|\\d+|two|three) (?:days?|weeks?|months?) # ago\\b"),A.w("\\b(?:dog|cat|pet|bird|fish|baby) # (?:food|litter|toys?|treats)\\b"),A.w("^\\W*[a-z][a-z ]* # deposit ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.w("^\\W*[a-z]+ # [a-z]+ deposit ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.w("\\bthe (?:other|second|first) time # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.w("\\bthe day after # tomorrow\\b"),A.w("\\b(?:hours|hrs) # at ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.w("\\bnew category for # (?:it|that|this|them)\\W*$"),A.w("(?:\\d|\\b(?:two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|[a-z]+teen|[a-z]+ty)) # and a half(?: (?:dollars?|bucks|pounds?|euros?|quid))?\\W*$"),A.w("(?:\\d|\\b(?:two|three|four|five|six|seven|eight|nine|ten)) # (?:oh|o) (?:[1-9]|one|two|three|four|five|six|seven|eight|nine)\\W*$"),A.w("(?:,|\\band) (?:today|yesterday|(?:on )?(?:mon|tues|wednes|thurs|fri|satur|sun)day) # (?!and\\b)[a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.w("\\b(?:all|both)(?: of (?:them|those))? # (?:monthly|weekly|yearly|every (?:month|week|year)|yesterday)\\b"),A.w("\\b(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) # of (?:us|them)\\b"),A.w("\\b(?:move|moved|transfer|transferred|withdrew) # (?:an? hundred\\b|(?:an? )?\\D?\\d)"),A.w("\\b(?:on )?the \\d{1,2}(?:st|nd|rd|th) # (?:of )?(?:each|every) month\\b"),A.w("^\\W*(?:(?:i|we)\\W+)?(?:sold|bought|got) (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: [a-z]+){1,2} # (?:[a-z]+ )?for ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.w("\\b(?:move|moved|transfer|transferred|put|took|shifted) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # back (?:from|to|into)\\b"),A.w("^[^\\d]*[a-z] # (?:for )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:at|in) (?:the )?(?:airport|station|train station|office|beach|park|mall|hotel|city|town|downtown|stadium|zoo|school|work|market|gate|bar|pool)\\W*$"),A.w("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ # and (?:an?|one|some|\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ (?:for )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.w("\\d.*\\b(?:give|gives|gave|pay|pays|paid|paying|sent|sending|owe)\\b.* # (?:back )?(?:each|apiece)\\W*$"),A.w("\\d.*\\b(?:me|us) back # (?:a )?(?:half|third|quarter)\\b"),A.w("\\b(?:reduced|on sale|marked down|on offer) # (?:down )?from \\D?\\d"),A.w("[a-z] (?:there|out|one way) (?:# )?\\D?\\d[\\d.,]*(?: #)?,? (?:# )?(?:and )?(?:the way )?back(?: #)? \\D?\\d[\\d.,]*\\W*$"),A.w("\\b(?:lottery|lotto|payment|installment) # \\d{1,2} (?:out )?of \\d"),A.w("^\\W*for (?:the|my) [a-z]+ # [a-z]+ ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.w("^[^\\d]*[a-z] (?:twice|(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) times) # (?:(?:for|at) )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: each)?\\W*$"),A.w("\\d.*\\b(?:in|over|into)(?: (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))? # (?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|\\d{1,2}) )?(?:monthly )?(?:installments?|instalments?|payments|months)\\b"),A.w("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ # (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.w("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ # [a-z ]+ (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.w("\\d # over \\d{1,2} months\\b|\\d # (?:litres?|liters?|gallons?|miles|km)\\W*$"),A.w("\\d.*\\bnext # (?:week|month|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\b|\\bday # after tomorrow\\b"),A.w("\\bpump \\d+ # (?:for|at) \\D?\\d"),A.w("\\d.* [a-z]+ # paid (?:for )?(?:both|all|that|it|the|everything)\\b(?!.*\\d)"),A.w("\\d.* [a-z]+ paid(?: for)?(?: the)? # (?:for|the|both|all|that|it|[a-z]+\\W*$)"),A.w("\\d.* (?:it|that) # (?:wasn'?t|was not) \\D?\\d"),A.w("\\d.* (?:it|that) (?:wasn'?t|was not) # \\D?\\d"),A.w("\\d.* (?:it|that) (?:wasn'?t|was not) \\D?\\d[\\d.,]* # (?:earlier |before )?it was \\D?\\d"),A.w("\\d.*\\b(?:mixed|mix|swap|switch) # (?:them|those|the|these)\\b"),A.w("\\boff # with (?:a |the |my )?(?:coupon|voucher|discount|code)\\b"),A.w("\\bfrom [a-z]+ # (?:is|are|has|have|came|just|finally)\\b.*\\b(?:here|in|arrived|there)\\b"),A.w("\\b(?:sent|gave|paid|owes|transferred) (?:me|us) # \\D?\\d(?!.*\\bback\\b)"),A.w("\\b(?:january|february|march|april|may|june|july|august|september|october|november|december) # (?:the )?\\d{1,2}(?:st|nd|rd|th)\\b"),A.w("^\\W*half (?:of )?(?:the )?# "),A.w("\\bcategory for # (?:it|that)\\W*$"),A.w("\\d (?:dollars?|euros?|pounds?|bucks)(?: and)? # \\d{1,2} ?(?:cents?|pence)\\b"),A.w("\\bspent \\d{1,3} # \\d\\d (?:at|in|on|for)\\b"),A.w("\\d.* and (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day) # [a-z].*\\d"),A.w("\\bon(?: the)? # (?:the )?(?:\\d{1,2}(?:st|nd|rd|th)|first|last)\\b")],B.a3("F<d_>")))
w($,"eZO","dPB",()=>A.w("^.*[a-z].*\\d\\S*?((?: (?:dollars?|euros?|pounds?|bucks))?[\\s,.]+[^\\d]*[a-z][^\\d]*)$"))
w($,"eZ7","dP_",()=>A.w("^\\W*(?:(?:and|then|oh|also)\\W+)*(?:my )?[a-z]+ (?:gave|paid|sent) me (?:the )?\\D?\\d\\S* back\\W*$"))
w($,"f_d","dQ_",()=>A.w("^\\W*(?:(?:and|then|oh|also)\\W+)*(?!(?:i|we|he|she|they|so|that|it|no|not|for|at|with|of|got|paid|gave|split|each|minus|plus)\\b)[a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eZf","dP6",()=>A.w("\\b(?:split|halved|shared) (?:it )?(?:in half|in two|evenly|equally|with [a-z]+)\\W*$"))
w($,"f_8","dPV",()=>A.w("^\\W*\\d+ [a-z]+\\W*$"))
w($,"eZB","dPr",()=>A.w("^\\W*(?:(?:no|that|it|is|was|that's|it's)\\W+)*not (?:in |under )?([a-z][a-z ]*?),? but (?:rather |in |under )?([a-z][a-z ]*?)\\W*$"))
w($,"f_r","dQ9",()=>A.w("^\\W*(?:(?:no|oh|wait|actually|but|and|now)\\W+)*(?:(?:that|it|this|the price)(?:'s| has| is)? )(?:just |now |recently )?(?:went up|gone up|went down|gone down|more expensive now|cheaper now|changed|costs (?:more|less) now|more now|less now)\\W*$"))
w($,"eYZ","dOS",()=>A.w("^\\W*(?:(?:oh|oops|sorry|no|wait|there's|that's|i|got|have|a|the)\\W+)*(?:typo|(?:digits|numbers) (?:mixed up|swapped|reversed|the wrong way round|are swapped|are mixed up)|(?:mixed up|swapped) the (?:digits|numbers)|wrong digits)\\W*$"))
w($,"eYM","dOG",()=>A.w("^\\W*(?:(?:i'm|i am|we're|we are|i'll|i|we)\\W+)?(?:paying|pay|paid|split|splitting|sharing|share)(?: for)? (?:that|it|this) together(?: with [a-z ]+)?\\W*$|^\\W*(?:my )?[a-z]+ and (?:i|me) (?:are |will |both )?(?:split|splitting|share|sharing|shared|pay|paying|paid)(?: for)? (?:that|it|this)(?: together| half and half)?\\W*$"))
w($,"eZ6","dOZ",()=>A.w("\\b(?:tomorrow|next (?:week|month|year|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\b"))
w($,"eZL","dPz",()=>A.w("^\\W*(?:(?:and|but|oh|no|that's|that is|it's|it is|that|it|was|will be|is|not|until|only|just|on|for|due|again|same|the|thing|as well|too|charged|paid|goes out|comes off|the day after|day after)\\W+)*(?:tomorrow|next (?:week(?: (?:on )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)?|month|year|(?:mon|tues|wednes|thurs|fri|satur|sun)day))(?: (?:again|too|as well|morning|evening|afternoon|night))*\\W*$"))
w($,"f_f","dQ0",()=>A.w("^\\W*(?:(?:i|we|you|and|oh)\\W+)*(?:pay|buy|get|call|pick up|remember|don't forget|need to|have to|must|should|gotta|got to|will|going to)\\b"))
w($,"eZd","dP4",()=>A.w("^\\W*(?:(?:i|we|i'm|we're|please|and|let's)\\W+)*(?:halve|half|split|splitting|sharing|share|shared|go halves on|only half (?:of|for)|half (?:of|for)|each(?: one)? of (?=.* half)|half (?:of )?(?=each))(?: of| for)? ?(both|all(?: (?:two|three|four|five))?|everything|each(?: one)?|them|those)(?: of (?:them|those|these|it))?(?: (?:with [a-z ]+|half|in half|in two|equally|half and half))?\\W*$"))
w($,"eZe","dP5",()=>A.w("^\\W*(?:the )?last (two|three) (?:(?:i|we) )?(?:(?:am|are|were) )?(?:split|splitting|share|shared|sharing|halved|half)(?: (?:with [a-z ]+|in half|in two))?\\W*$|^\\W*(?:(?:i|we) )?(?:split|share|shared|halve|halved)(?: the)? last (two|three)(?: (?:with [a-z ]+|in half|in two))?\\W*$"))
w($,"eYS","dOM",()=>A.w("^\\W*(?:(?:i|and|just|oh|no|wait)\\W+)*(?:(?:checked|looked at|looked up|double checked)(?: the| my)? ([a-z][a-z'\u2019& -]*?)(?: receipt| bill)?(?: again)?|([a-z][a-z'\u2019& -]*?) (?:checked|looked)(?: it)?(?: up)? again)\\W+(?:(?:it|that|was|is|says|it's|actually)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eZk","dPb",()=>A.w("^\\W*(?:(?:oh|but|and|no|wait|actually)\\W+)*(?!(?:i|we|it|that|they|you) )((?:my )?[a-z]+) (?:(?:invited|treated) (?:me|us)(?: (?:to|for) (?:it|that))?|(?:got|picked up|took care of|took) (?:the (?:bill|tab|check)|that one))\\W*$"))
w($,"eZR","dPE",()=>A.w("^\\W*(?:(?:oh|but|and|no|wait|actually)\\W+)*(?!(?:i|we|it|that|you) )(?:my )?[a-z]+ (?:pays|paid|is paying|will pay|covers|covered)(?: for)? (?:(?:the|her|his|their) (?:own )?([a-z][a-z'\u2019& -]*?) (?:herself|himself|themselves|on (?:her|his|their) own)|(?:her|his|their) own ([a-z][a-z'\u2019& -]*?))\\W*$"))
w($,"eZF","dPu",()=>A.w("^\\W*(?:(?:oh|but|and|no|wait|actually)\\W+)*(?:the |my )?([a-z][a-z'\u2019& -]*?)(?: is| was|'s| goes| went) on (?:my )?(?!(?:me|us|it|that|the|a|my|our|sale|offer|card|cash|credit|debit|paypal|visa|amex|today|yesterday|tomorrow|holiday|vacation|top|hold|time|[a-z]+day|january|february|march|april|may|june|july|august|september|october|november|december)\\b)([a-z]+)\\W*$"))
w($,"eZq","dPh",()=>A.w("^\\W*(?:(?:oh|no|sorry|wait)\\W+)*(?:i meant|i mean|it was|that was) ([a-z][a-z'\u2019& -]*?),? (?:and )?not ([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eZo","dPf",()=>A.w("^\\W*(?:(?:i|just|and|oh|so|have|i've)\\W+)*(?:looked (?:it )?up|checked(?: (?:it|that|the receipt))?|looked again|checked again)(?: again)?\\W+(?:(?:it|that|was|is|says|it's|actually)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eZu","dPk",()=>A.w("^\\W*(?:(?:and|that|it|was|but)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) times\\W*$"))
w($,"f_k","dQ3",()=>A.w("(?<!\\b(?:went|there) )\\btwice (?=[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid))?(?: each)?\\W*$)"))
w($,"f_9","dPW",()=>A.w("^([^\\d]*[a-z]) ([$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid))?),? ((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) times)\\W*$"))
w($,"eYG","dOB",()=>A.w("(?<=\\d.*)\\b(both|all (?:of them|three|four)|everything) (?:split|shared|halved)(?: (?:in half|in two|with [a-z ]+|equally|half and half))?\\W*$"))
w($,"f_0","daE",()=>A.w("[\\s,.]*(?:(?:and|but|i|we|so)\\W+)*(?:\\bsaved (?:me |us )?[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid|percent|%))?(?: (?:with|thanks to|using|from|because of|through) (?:(?:a|the|my|an) )?(?:[a-z]+ )?(?:vouchers?|coupons?|discount|offer|sale|deal|clubcard|loyalty card|points|code|app|card)| (?:on|in) (?:the|a) (?:sale|offer))|^\\W*you saved \\D?\\d[\\d.,]*.*|\\b(?:with|using|had) (?:(?:a|the|my) )?(?:[a-z]+ )?(?:vouchers?|coupons?|discount|offer|code|deal)[\\s,]+(?:(?:and|i|we|that|which)\\W+)*saved (?:me |us )?[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid))?)\\W*$"))
w($,"f_5","dPS",()=>A.w("^\\W*(?:(?:and|well|okay)\\W+)*(?:(?:so|that makes|makes|which makes|that's|so that's|so that makes|so it's)|(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:bottles|packs|boxes|tickets|pieces|of them)(?: for)?) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: (?:for (?:both|two|three|four|us|both of us|all of us|the (?:two|three|four) of us)|together|altogether|in total|total|then|all in all))*\\W*$"))
w($,"eYJ","dOD",()=>A.w("^\\W*(?:and|also)\\W+(?:also )?((?:with|by|in|from|on) [a-z ]+?|yesterday|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)(?: too| as well)?\\W*$"))
w($,"eZZ","dPM",()=>A.w("^\\W*(both|all (?:three|four|of them|of those)|everything) (?:was|were|is|are|in|with|by|on|from)\\b"))
w($,"eYY","a4e",()=>B.c("\\d",!0,!1,!1))
w($,"f_l","dQ4",()=>A.w("^\\W*(?:and\\W+)?(\\d{1,3}) (\\d\\d)\\W*$"))
w($,"eYU","dOO",()=>A.w("^\\W*((?:on )?(?:yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W+(?:(?:i|we) (?:was|were|went) (?:at|to) )?(.+)$"))
w($,"eYI","daz",()=>A.w("^\\W*(?:and|then|and then) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eZy","dPo",()=>A.w("^\\W*(?:(?:please|i want to|let me|can you)\\W+)*(?:create|make|add|set up)(?: me)? (?:something new|a new one|one new)\\W*$"))
w($,"f_m","daI",()=>A.w("^\\W*undo (?:the )?([a-z][a-z'\u2019& -]*?)(?: please)?\\W*$"))
w($,"eYF","dOA",()=>A.w("^\\W*(?:please )?(?:delete|remove) (?:everything|all|all of it|the ones?|all the ones) (?:from|on|of) ((?:last )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"f_c","dPZ",()=>A.w("^\\W*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? of (?:it|that|this) (?:(?:is|was|are) (?:my )?([a-z]+['\u2019]?s)|(?!(?:i|we|is|was|for) )(?:my )?[a-z]+ (?:pays|paid|is paying|covers|will pay|owes me))\\W*$"))
w($,"f_b","dPY",()=>A.w("^\\W*(?:(?:oh|and|but|i|we|had|have|got|used|with|there was|a|my|the)\\W+)+(\\d{1,2}|\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|fifteen|twenty|thirty|fifty) ?(?:percent|%) (?:off )?(?:coupon|voucher|discount)\\W*$"))
w($,"eYK","dOE",()=>A.w("^\\W*(?:(?:can|could|would) you|please)\\b[^\\d]*\\b(?:note|write|jot|enter|log|record|track)(?: (?:that|this|it|something))?(?: down)?(?: for me| please)*\\W*$"))
w($,"eZT","dPG",()=>A.w("^\\W*(?:and )?(?:(?:plus|and|with) (?:the |a )?(?:deposit|shipping|delivery|postage|tax|service charge|booking fee)|(?:the )?(?:shipping|delivery|postage)(?: (?:fee|costs?|charge))?(?: (?:was|is|cost))?)(?:\\W+(?:(?:of|was|it was)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?)?\\W*$"))
w($,"eZN","d_T",()=>A.w("^\\W*(?:(?:it|was|that|for|worth|minus|about|of|were)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: (?:back|off|less|of (?:it|that)))?\\W*$"))
w($,"eYX","dOR",()=>A.w("^\\W*(?:(?:and|then|also)\\W+)*(?:on )?(yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)(?: (?:as well|too|again|also))+\\W*$"))
w($,"f__","dPN",()=>A.w("^\\W*(?:and )?(?:(?:exactly |just )?(?:the )?same(?: thing)?(?: again)?|again),? (?:(?:on|for) )?(yesterday|today|tomorrow|(?:last |next )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$"))
w($,"eYE","dOz",()=>A.w("\\b(?:a|one|two|three|four|five|six|\\d+) (days?|weeks?) ago\\W*$"))
w($,"eYD","dOy",()=>A.w("^\\W*(?:no|sorry|wait|actually)\\W+(one|\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)\\W*$"))
w($,"f_1","dPO",()=>A.w("^\\W*(?!(?:i|we|they) )(?:my )?[a-z]+ (?:already )?(?:gave|paid) me (?:that|it|the money)(?: back)?(?: already)?\\W*$"))
w($,"f_j","dQ2",()=>A.w("\\b(?:is paying|pays|paid|covers|is covering)(?: (?:for )?(?:it|that))?\\W*$"))
w($,"eZM","dPA",()=>A.w("^\\W*(?:(?:no|only|just|but|well)\\W+)*(?:a )?(half|third|quarter)(?: of (?:it|that))?\\W*$"))
w($,"eZx","dPn",()=>A.w("^\\W*(?:(?:and|then|also)\\W+)*(?:(?:at|to|for) )?(?:the )?([a-z][a-z'\u2019& -]*?) (?:as well|too|also)\\W*$"))
w($,"eZ3","dOX",()=>A.w("^\\W*(?:(?:and|also|then)\\W+)*(?:(?:one|another|another one|something|a present|a gift) )?for ((?:my )?[a-z]+?)(?: too| as well| also)?\\W*$"))
w($,"f_w","dQe",()=>A.w("^\\W*(?:(?:no|oh|wait|that's|that was|the)\\W+)*(?:wrong (?:date|day)|(?:date|day) (?:is|was) wrong)\\W*$"))
w($,"f_v","dQd",()=>A.w("^\\W*(?:please )?(?:(?:write|jot|put|note) (?:(?:it|that|this) )?down|(?:write|put) (?:in )?(?:the )?note|note|memo)\\W*$"))
w($,"eYV","dOP",()=>A.w("^\\W*(?:no|sorry|wait|actually)\\W+(?:on )?(?:the )?(\\d{1,2}(?:st|nd|rd|th))\\W*$"))
w($,"eYW","dOQ",()=>A.w("\\bthe \\d{1,2}(?:st|nd|rd|th)\\W*$"))
w($,"eZX","dPK",()=>A.w("[\\s,]*\\b(?:(?:(?:i'm|i am|we're|i'll|i|we)\\W+)?(?:paid|paying|pay|to pay|payable|spread|split)\\W+(?:(?:it|that)\\W+)?)?(?:(?:in|over|on|into|across) )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|\\d{1,2}) (?:monthly |equal )?(?:installments?|instalments?|payments|rates)\\b(?! of)|[\\s,]+(?:paid )?over (\\d{1,2}) months\\b"))
w($,"eZm","dPd",()=>A.w("^\\W*(?:(?:and|but|for|it|runs|still)\\W+)*(?:(?:another|the next)\\W+)?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|\\d{1,2}) (?:more )?(months?|years?)(?: (?:to go|left|more))?\\W*$"))
w($,"eZE","dPt",()=>A.w("^\\W*(?:(?:and|always|starting|starts|due|from|it|is|goes out)\\W+)*(?:on )?the (\\d{1,2})(?:st|nd|rd|th)\\W*$"))
w($,"eZW","dPJ",()=>A.w("^\\W*(?:(?:and|but|it|it's|i|i'm|i've|is|have|already|was|we|we're)\\W+)*(?:cancell?ed|cancell?ing|cancel)(?: (?:it|that))? (?:(?:for|in|from|by|at|as of|to|the|end of|until)\\W+)+([a-z]+(?: 20\\d\\d)?)\\W*$"))
w($,"f03","azt",()=>A.w("\\b(?:together with|ways|cash ?back|on sale|make it|knocked off|sold|hers|pays his|paid his|pay his|going in|paid for (?:me|myself)|siblings|players|we (?:were|are)|equal shares|each|get (?:one|two) free|credit|insurance|trade[ -]in|treated|fifty fifty|50 50|went in on|(?:paid|pay|pays|gave|gives|give) me|(?:took|had|gave me|paid|was for|put in) .*\\d|split|splitting|shared?|sharing|half|halves|halved|third|quarter|dutch|divided?|between|among|each|of us|apiece|a head|per (?:person|head)|off|discount|coupon|voucher|gift card|rebate|percent|cheaper|normally|originally|usually|instead|down from|reduced|back|change|covered|covers?|chipped|chips|owes?|owed|mine|(?:my|our) (?:part|share|portion|bit|cut)|the rest|for me|i (?:only |just )?(?:paid|pay|put in))\\b|%"))
w($,"f0f","dQO",()=>A.w("\\b(?:split|shared?|divided|halves|together)\\b[^|]{0,25}$"))
w($,"f07","dQH",()=>A.w("\\b(?:a|an|the|my|our|for|to|of|with|by|between|among|and|got|gave|gives|was|is|were|i|he|she|they|me|two|three|four|insurance|discount|marked|knocked|paid|pays|owes?|off|split)\\W*$"))
w($,"f02","dQD",()=>A.w("^\\W*(?:(?:by|between|among|across|into|in|with|for|all) )*(?:the )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: (?:ways|of us|other|(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))))*\\W*$"))
w($,"f05","dQF",()=>A.w("^\\W*(?:(?:and|but|so|minus|with|less|plus|at|per|each) )*(?:\\D?\\d\\S*(?: (?:percent|%))?(?: (?:off|each|back|tip|discount))?|per person|each)\\W*$"))
w($,"f08","dQI",()=>A.w("\\b(?:car|bike|ride|scooter)[ -]?shar(?:e|ing)\\b"))
w($,"f09","dQJ",()=>A.w("^\\W*(?:(?:oh|and|then|also|so|but|plus|now)\\b\\W*)+(?=[a-z])"))
w($,"f0e","dQN",()=>A.w("^(.*\\d.*?)(?:,| and| then| also| plus)+ ((?:an? |the )?[a-z][a-z ]* (?:for |was )?[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))\\W*$"))
w($,"f0d","dQM",()=>A.w("^\\W*((?:an? |the )?[a-z][a-z ]* (?:for |was )?[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?:,| and| then| also| plus)+ ([a-z].*\\d.*)$"))
w($,"f0a","dQK",()=>A.w("\\b(?:my|our) (share|part|portion|bit|cut|half|third|quarter) of (?:the |our )?((?!it\\b|that\\b)[a-z][a-z ]*?),?(?: (?:is|was|came to|comes to))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))"))
w($,"f06","dQG",()=>A.w("^\\W*(?:i |we )?(?:paid )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:for|on) my (?:share|part|portion|bit) of (?:the |our )?([a-z][a-z ]*?)\\W*$"))
w($,"f0g","dQP",()=>A.w("\\b(?:yesterday|today|this morning|last night|(?:on |last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day|(?:every|a|per) (?:month|week|year)|monthly|weekly|yearly|(?:with|by|in|on) (?:my )?(?:paypal|(?:credit |debit )?card|cash|credit|debit))\\b"))
w($,"f0b","daL",()=>A.w("\\b(?:and i paid the|no|not|don't|both(?! of us)|(?<!of )them|up|each of|instead of splitting)\\b"))
w($,"f0c","dQL",()=>A.w("^\\W*(?:i |we )?paid \\D?\\d\\S* for .*(?:percent|%)|^\\W*(?:(?:i|got|with|at|a|had) )*\\d+ ?(?:percent|%) (?:off|discount)\\b(?! (?:on )?(?:the|a|an|my) \\D?\\d)"))
w($,"f04","dQE",()=>A.w("\\b(?:i|we|it|that|was|were|is|are|cost|costs|came to|for|on|at|of|the|a|an|my|our|and|but|so|paid|pay|spent|bought|got|had|only|just|now|total|altogether|in total|in all|then|also|with|to|used|bought the round|round|together|me|everyone|all|which|this|from|out|there|normal|money|in)\\b"))
w($,"evA","qd",()=>B.c("^\\W*(?:(?:um|uh|so|and|that|it|was|were|for|that's|it's|about|like|cost|came to)\\W+)*[$\xa3\u20ac]?\\d[\\d.,\\s]*(?:dollars?|bucks|quid|pounds?|euros?|[$\xa3\u20ac])?(?:\\s*please)?\\W*$",!1,!1,!1))
w($,"ewz","az0",()=>B.c("^\\W*(?:(?:um|uh|er|erm|hm+|wait|hang on|hold on|let me (?:see|think|check)|one sec|a second|so|well|what was it|how much was it)\\W*)+$",!1,!1,!1))
w($,"ewr","drj",()=>B.c("^\\W*(?:(?:um|uh|so|that|it|was|were|for|that's|it's|about)\\W+)*\\d[\\d.,]*\\s*(?:dollars?|bucks|quid|pounds?|euros?)?[\\s,.]+(?:and|then|also|plus)\\s",!1,!1,!1))
w($,"evY","dqW",()=>B.c("^\\W*(\\d[\\d.,]*\\s*(?:dollars?|bucks|quid|pounds?|euros?)?)[\\s,]+(?:sorry|i mean|i meant|oops|actually|rather|my bad)\\W*$",!1,!1,!1))
w($,"ewA","drp",()=>B.c("^(.*\\d.*?)[\\s,.]+((?:it|that) (?:wasn't|isn't) \\D{0,3}\\d.*\\b(?:it|that) was \\D{0,3}\\d[\\d.]*)\\W*$",!1,!1,!1))
w($,"ewm","dre",()=>B.c("^\\W*\\d{1,3}\\W*$",!0,!1,!1))
w($,"evN","dqM",()=>B.c("(?:^|\\s)\\d{1,3}$",!0,!1,!1))
w($,"ewq","dri",()=>B.c("[$\xa3\u20ac]?\\d+(?:[.,]\\d{1,2})?",!0,!1,!1))
w($,"evL","d7N",()=>B.c("^and (?:on )?(?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day)$",!1,!1,!1))
w($,"ewd","dr8",()=>B.c("^\\W*(?:no|nope|sorry|wait)\\W+(?:only |just )?(.+?) (?:was|were) (yesterday|(?:on |last )?[a-z]+day)\\W*$",!1,!1,!1))
w($,"ewh","drb",()=>B.c("^\\W*percent\\b",!1,!1,!1))
w($,"ew_","dqY",()=>B.c("^\\W*(?:please )?(?:make (?:that|it) (?:two|2)|make (?:two|2) (?:out )?of (?:it|that|them))\\W*$",!1,!1,!1))
w($,"evV","dqT",()=>B.c("^\\W*(?:(?:put|book|file) (?:it|that) )?(?:in|into|under|category|to category) (?:the )?([a-z]{3,}(?: [a-z]{3,})?)\\W*$",!1,!1,!1))
w($,"ew0","dqZ",()=>B.c("^\\W*(?:oh |but |that |it |which )*(?:(?:doesn't|does not|didn't) exist|isn't there|there (?:isn't|is no|is not)(?: one)?|not there|i don't have (?:that|it|one))(?: yet)?\\W*$",!1,!1,!1))
w($,"evI","dqK",()=>B.c("^\\W*(?:then |so |please |just |well )*(?:create|make|add|set up)(?: (?:it|one|that|a new one))?(?: then| please)?\\W*$",!1,!1,!1))
w($,"evK","dqL",()=>B.c("^(\\W*(?:on )?(?:today|yesterday|[a-z]+day)\\b.*\\d.*?)[\\s,]+(and (?:on )?(?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$",!1,!1,!1))
w($,"ewc","dr7",()=>B.c("^\\W*(?:please )?(?:delete|remove|cancel)\\W*$",!1,!1,!1))
w($,"evQ","dqP",()=>B.c("^\\W*(?:and|no|then|also|undo|keep)\\b",!1,!1,!1))
w($,"ew1","d7P",()=>B.c("^\\W*(?:oh |no |ah )*(?:never ?mind|forget it|nothing)\\W*$",!1,!1,!1))
w($,"ewp","drh",()=>B.c("^\\W*(?:(?:and|oh|also|then|the rest)\\W*)+$",!1,!1,!1))
w($,"ewf","a3P",()=>B.c("^\\W*(?:and|then)\\s+(?:then\\s+)?(?:today|yesterday|(?:on\\s+)?(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$",!1,!1,!1))
w($,"ewt","drk",()=>B.c("^(.*\\d\\S*?)((?:[\\s,.]+(?:and|then|also|plus|dollars?|bucks|pounds?|quid|euros?|cents?|pence|[$\xa3\u20ac]))*)[\\s,.]+(?:(?:at|for|the|a|an|some|my)\\s+)*([a-z][a-z&'\u2019 -]+?)\\W*$",!1,!1,!1))
w($,"ewa","dr5",()=>B.c("^\\W*((?:and\\s+)?(?:on\\s+the\\s+\\d{1,2}(?:st|nd|rd|th)?\\s+)?(?:(?:of\\s+)?(?:every|each)\\s+month|monthly|a\\s+month|per\\s+month)(?:\\s+on\\s+the\\s+\\d{1,2}(?:st|nd|rd|th))?)[\\s,]+(.*\\d.*)$",!1,!1,!1))
w($,"ewu","drl",()=>B.c("^(?=.*\\b(?:yes|yeah|yep|sure|create|make|add|new|category)\\b)\\W*(?:(?:yes|yeah|yep|sure|ok|okay|good|right|and|then|please|go ahead and|can you|create|make|add|set up|me|for (?:it|that)|a|an|the|new|category|called|named)[\\s,]+)*([a-z]{3,}(?: (?!(?:please|new|category|then|for)\\b)[a-z]{3,})?)(?:[\\s,]+(?:please|as|a|new|category|then|for (?:it|that|those)))*\\W*$",!1,!1,!1))
w($,"ewj","drc",()=>B.c("\\b(?:no|nope|not|wait|actually|sorry|oops|meant|mean|instead|rather|wrong|that|that's|it|it's|its|those|them|this(?! (?:time|month|week|year|morning|afternoon|evening))|these|one|ones|both|all|everything|half(?! an? )|third|split|share|shared|each|back|refund|refunded|minus|less|off|discount|tip|tipped|coupon|voucher|deposit|gave|give|owes?|owed|delete|remove|cancel|change|make|same|another|more|total|altogether|first|second|last|other|should|include[sd]?|including|from (?:it|that|them|cash|paypal|savings|checking|my)|of (?:it|that|them|those|which|course)|top|add|covers?|covered|gift card|without|alone|there|down to)\\b",!1,!1,!1))
w($,"ewg","dra",()=>B.c("^\\W*(?:(?:oh|and|then|also|so|well)\\W+)*(?!(?:with|for|on|in|at|by|every|monthly|weekly|yearly|daily|or|plus|minus|only|just|like|about)\\b)[a-z]",!1,!1,!1))
w($,"evJ","d7M",()=>B.c("^\\W*(?:(?:oh|and|then|also|so|well)\\W+)*(?:yesterday|today|(?:on |last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day|on (?:the )?\\d[\\d/]*(?:st|nd|rd|th)?)(?: (?:morning|evening|night|afternoon))?,? (?!(?:and|not|it|was|for|at|with|by|or|too|as|every|each|of|only)\\b)(?:(?:i|we|a|an|the|my) (?:had |bought |got |paid )?)?[a-z]{3}",!1,!1,!1))
w($,"evR","dqQ",()=>B.c("\\bhalf (?=(?:the|my|our) [a-z]+[\\s,]+\\D?\\d|price\\b)",!1,!1,!1))
w($,"evO","dqN",()=>B.c("\\b(?:on )?the (?:first|second|third|last)(?: day)? of (?:every|each|the|january|february|march|april|may|june|july|august|september|october|november|december)\\b",!1,!1,!1))
w($,"evB","d_0",()=>B.c("\\bwe split the (?:bill|check|tab)[\\s,]+(?:and )?my (?:half|part|share) (?:was|is|came to) (?=\\D?\\d)",!1,!1,!1))
w($,"eww","drn",()=>B.c("(?<=[a-z]{3}\\W+\\D?\\d[\\d.]*) (?:with|including) (?:the |a )?tip\\W*$",!1,!1,!1))
w($,"evy","dqE",()=>B.c("^\\W*(?:(?:oh|and|well)\\W+)*(?:also|then)\\b.*[a-z]{3}\\D*\\d[\\d.]*\\W*$",!1,!1,!1))
w($,"evU","dqS",()=>B.c("(?<=[a-z]{3} (?:for )?\\D?\\d[\\d.]*) (?:instead of|down from|reduced from) \\D?\\d[\\d.]*\\W*$",!1,!1,!1))
w($,"ewy","dro",()=>B.c("\\b(?:got|been|get|was) paid\\b|\\b(?:salary|wages?|paycheck|payday|pay ?day)\\b",!1,!1,!1))
w($,"evX","dqV",()=>B.c("\\blast (?=(?:mon|tues|wednes|thurs|fri|satur|sun)day)",!1,!1,!1))
w($,"evW","dqU",()=>B.c("^\\W*(?:(?:oh|and|then|also|so|well|i think|i guess|i believe)\\W+)*(?:it|that) was (?=(?:(?:about|around|like|roughly|maybe) )*(?:\\D?\\d[\\d.]*|(?:(?:a|and|[a-z]+teen|[a-z]+ty|hundred|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve) ?){1,5}) (?:at|for) )",!1,!1,!1))
w($,"ewv","drm",()=>B.c("(?<=[a-z]{3}),? (?:that|it) (?:was|came to|cost) (?=\\D?\\d[\\d.]*\\W*$)",!1,!1,!1))
w($,"evx","d7K",()=>B.c("^\\W*(?:(?:oh|and|then|also|so|well)\\W+)+",!1,!1,!1))
w($,"ew7","d_1",()=>B.c("\\b(?:one|two|three|four|five|six|seven|eight|nine|ten|[a-z]+teen|(?:twen|thir|for|fif|six|seven|eigh|nine)ty|hundred|fiver|tenner)\\b",!1,!1,!1))
w($,"ew6","dr3",()=>B.c("^\\W*(?:(?:a|an|another) )?"+$.d_1().a+"(?: \\w+)? (?:for|on|at) (?!.*\\b(?:the|an?|my|for|our)\\W*$)",!1,!1,!1))
w($,"ew5","dr2",()=>B.c($.d_1().a+"\\W*$",!1,!1,!1))
w($,"ewn","drf",()=>A.w("^\\W*(?:(?:and|i|we|then)\\W+)*(?:split|splitting|halved?|shared?)(?: (?:it|that|this))?\\W*$"))
w($,"evT","dqR",()=>A.w("^\\W*(?:in half|in two|half and half|fifty[ -]fifty|50[ /-]50|evenly|equally|down the middle)\\W*$"))
w($,"ews","d7S",()=>A.w("^(\\W*(?:for|at|(?:that|it) was|was) )((?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|[a-z]+teen|[a-z]+ty|hundred)(?:[ -](?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|[a-z]+teen|[a-z]+ty|hundred))*)\\W*$"))
w($,"ew2","dr_",()=>A.w("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten) nights at \\D?\\d"))
w($,"evC","dqG",()=>A.w("\\b(?:minus|less|off|plus|tip|percent|split|times|more|add|discount|divided?|cheaper|knock|take)\\b"))
w($,"ewi","d7Q",()=>A.w("^\\W*(?:(?:no|nope|sorry|wait|make it|actually|oh|oops|i mean|it was|by|rather)\\W+)+([$\xa3\u20ac]?\\d[\\d.,]*|two|three|four|five|six|seven|eight|nine|ten)( percent)?(?: ways)?\\W*$"))
w($,"ewx","d_3",()=>A.w("^\\W*(?:(?:oh|ah|wait|no)\\W+)*(?:never ?mind(?: that)?|actually no(?:t)?|no don't|not after all|actually don't|forget (?:it|that)|no,? (?:leave|scrap) (?:it|that)|scrap that|leave it)\\W*$"))
w($,"ewo","drg",()=>A.w("^\\W*(?:(?:i|we|have|need|must|got|to|please|let me|can you)\\W+)*(?:split|divide|break) (?:that|it|this) (?:up|down)\\W*$"))
w($,"ewk","drd",()=>A.w("^\\W*(?:and |but )?(?:the )?rest (?:was|is|were|went on|goes to|for)(?: for)? (?:the |some |my )?([a-z][a-z' &-]*?)\\W*$"))
w($,"ewb","dr6",()=>A.w("^\\W*(?:that's|that is|that was|it's|they're) (?:all )?(?:one|a single)(?: thing| entry| purchase| booking| receipt)?\\W*$"))
w($,"evP","dqO",()=>A.w("^\\W*(?:(?:no|sorry|wait|actually|only|just)\\W+)+(?:(?:a|one) )?(third|quarter|half)\\W*$"))
w($,"evz","dqF",()=>A.w("^\\W*([$\xa3\u20ac]?\\d[\\d.,]*) ([a-z][a-z' ]*?)[\\s,]+(?:and )?(?:the )?rest (?:was |is |for )?([a-z][a-z' ]*?)\\W*$"))
w($,"ew3","dr0",()=>A.w("^\\W*(?:not|no|without)(?: the)? ([a-z][a-z' ]*?)(?: after all)?\\W*$"))
w($,"ew9","dr4",()=>A.w("\\b(?:of (?:that|which|it)|from that)\\W+[$\xa3\u20ac]?\\d.*\\band\\W+[$\xa3\u20ac]?\\d"))
w($,"ew8","d_2",()=>A.w("\\b(?:of (?:that|which|it)|from (?:that|it))\\b"))
w($,"evS","d7O",()=>A.w("\\b(?:altogether|in total|total|all in all|in all|the whole (?:thing|lot|shop))\\b"))
w($,"ew4","dr1",()=>B.c("^\\W*(?:(?:and|i|we|so)\\s+)*(?:paid|pay|gave (?:them|him|her))\\s+(?:with\\s+)?(?:a|an)\\s+(?:five|ten|twenty|fifty|hundred|fiver|tenner|5|10|20|50|100)(?:\\s+(?:dollar|pound|euro)?\\s*(?:bill|note))?\\W*$",!1,!1,!1))
w($,"evD","dqH",()=>B.c("^\\W*(?:(?:and|i|we|so|then)\\s+)*(?:got\\s+)?[$\xa3\u20ac]?\\d[\\d.,]*\\s*(?:dollars?|bucks|pounds?|quid|euros?)?\\s*(?:back|change|in change)(?:\\s+in change)?\\W*$",!1,!1,!1))
w($,"ewe","dr9",()=>B.c("^\\W*(?:(?:wait|hm+|oh|um)\\W+)*(?:was|is)\\s+(?:that|it|this)\\s+(?:at\\s+)?([a-z][a-z&'-]+)\\s+or\\s+(?:at\\s+)?([a-z][a-z&'-]+)\\W*$",!1,!1,!1))
w($,"evG","d7L",()=>B.c("^\\W*(?:(?:at|by|around|about|until|before|after|it's|like)\\s+)?(?:at \\d{1,2}(?::\\d\\d)?(?: ?(?:am|pm|o'clock))? with [a-z]+|\\d{1,2}(?:[: ]\\d\\d)? ?(?:am|pm|a\\.m\\.|p\\.m\\.|o'?clock))\\W*$",!1,!1,!1))
w($,"evF","dqI",()=>B.c("\\b(?:called(?= me| again|\\W*$)|calling|texted|rang|at the door|what time|what's the time|hungry|hello|love you|be right back|coming home|on my way|how are you|see you|good morning|good night|ready yet)\\b",!1,!1,!1))
w($,"evM","lu",()=>B.c("\\d",!0,!1,!1))
w($,"evE","az_",()=>B.c("\\b(?:that|that's|it|it's|was|were|is|not|make|change|put|both|all|everything|them|those|forget|cancel|split|half|double|twice|again|same|instead|wrong|first|second|third|last|other|round|undo|only|just)\\b",!1,!1,!1))
w($,"evH","dqJ",()=>B.c("(?:^|\\s)(\\d{1,2})\\s+[a-z]+\\W*$",!1,!1,!1))
w($,"evZ","dqX",()=>B.c("^\\W*(?:(?:and|but)\\s+)?(?:for|at|from|with|by|of|on|in|to|per|each|every|a\\s+(?:month|week|year|piece)|dollars?|bucks|quid|pounds?|euros?|cents?|pence|back|percent|off)\\b",!1,!1,!1))
w($,"ewl","d7R",()=>B.c("^(?:split|share|shared|halve|half|each)\\b",!1,!1,!1))
w($,"f7W","a4i",()=>B.c("^(?:dollars?|bucks?|quid|pounds?|euros?|usd|gbp|eur|dollarydoos)$",!0,!1,!1))
w($,"f2y","d_Y",()=>B.c("^(?:cents?|pence|penny|pennies|p|ct)$",!0,!1,!1))
w($,"fat","dZz",()=>B.c("([$\xa3\u20ac])?\\s?(\\d{1,3}(?:,\\d{3})+(?:\\.\\d{1,2})?|\\d+(?:[.,:]\\d{1,2})?(?![\\d]))\\s?([$\xa3\u20ac])?(k\\b|p\\b|c\\b|\xa2|%|st\\b|nd\\b|rd\\b|th\\b)?|[a-z\xe0-\xf6\xf8-\xff][\\w\xe0-\xf6\xf8-\xff'&+-]*(?:\\.(?:com|ca|on|made)\\b)?|&|[.,;:!?]|\\+",!1,!1,!1))
w($,"fgg","FQ",()=>new A.cHy().$0())
w($,"fgd","e3s",()=>{var v=$.FQ().gci()
return v.cd(v,0,new A.cHq(),x.S)})
w($,"fge","e3t",()=>{var v,u,t=B.D(B.a3("d_"),x.N)
for(v=D.dOJ.gdr(),v=v.gH(v);v.k();){u=v.gv()
t.m(0,B.c("(?<![\\w'])(?:"+u.a+")(?![\\w])",!1,!1,!1),u.b)}return t})
w($,"fga","e3q",()=>H.d67("restaurant cafe caf\xe9 diner bistro canteen cafeteria pub bar italian chinese indian thai mexican greek pizzeria steakhouse takeaway takeout buffet starbucks\n"))
w($,"fgb","jh",()=>H.d67("i i'm im i've ive i'd id i'll me my mine myself we we've we're us our you your he she his her him they them their it it's its this that these those there here\na an the some any another one ones\nam is are was were be been being isn't wasn't weren't do does did didn't done doing have has had having haven't hadn't can could will would should shall may might must\nspent spend spending paid pay paying payed cost costs costing bought buy buying purchase purchased purchasing got get getting gotten grabbed grab picked pick went go going gone took take taking came come had made make making ordered order used use using left dropped drop blew blown splurged treated treat set back shelled forked coughed ran run needed need wanted want put log logged add added record note enter track booked charge charged charges\nfor at in on to from of by with without into onto over under out up off down through about around near between per as via until till since after before during along next\nand or but so then than also plus too again still just only really very quite pretty actually basically literally like well now later earlier first second last finally afterwards afterward\num uh er erm ah oh hmm hm okay ok yeah yes yep yup no nope hey hi hello please thanks thank hey alright right cool great\ntoday yesterday tonight tomorrow morning afternoon evening night noon midnight week weekend month year day days weeks months years ago monday tuesday wednesday thursday friday saturday sunday\njanuary february march april may june july august september october november december\ndollar dollars buck bucks cent cents pound pounds quid pence euro euros penny pennies usd gbp eur worth total totaling altogether approximately approx roughly almost nearly exactly bit\nnew old good nice big small little cheap expensive delicious quick\nwho what when where why how which because if not don't all both each every total sum amount price bill receipt expense expenses transaction entry purchase something thing somewhere anything everything else more less\nplace shop store\nthink guess believe maybe probably say said forgot remember know let's lets\nonce twice time times\nwife husband girlfriend boyfriend\nnothing bad damn shit sorry wait actually mean meant\npeople person persons\ncard debit credit\n"))
w($,"fgc","e3r",()=>B.c("(?<![\\w'])(?:salary|paycheck|pay check|wages?|payday|refund(?:ed|s)?|reimburse(?:d|ment)?|cash ?back|rebate|(?<!(?:card|loan|mortgage|overdraft|debt|credit|financing) )interest(?! (?:on|for|of) (?:my |the |our )?(?:loan|mortgage|credit|debt|car)|[a-z -]*(?:charge|payment|fee))|bonus|dividends?|earned|made (?=\\d)|received(?! an? (?:package|parcel|bill|invoice|fine|letter|ticket|order|delivery))|receive|income|incoming|earnings|won(?!'t)|winnings|compensation|settlement|severance|back pay|sold|inherited|inheritance|found (?=\\d|money|some)|got paid|was paid|been paid|i got paid|got my pay|(?:pays?|paid|gave|gives?|sent|venmoed|zelled|paypaled|lent|loaned|transferred|wired|owed) (?:me|us)|from [a-z]+ (?:is here|are here|(?:has |have )?arrived|came in|came through|has come in)|[a-z]+'s \\S*\\d\\S* (?:(?:has )?arrived|came in|came through|is here)|gave (?:everyone|everybody|each of us|all of us|us all)|(?:i'm|i am|i'll be) getting back|i(?:'ll| will)? get back from|(?:got|get) \\S+(?: \\S+)? back(?! home| from (?:the )?(?:store|shop|gym|work))|(?:gave|give|giving|given) (?:me )?(?:\\S+ )?back|returned (?!from|home|to)|stipend|scholarship|child benefit|social security|unemployment|tax return|money back|deposit back|credited|plus side)(?![\\w])",!0,!1,!1))
w($,"fgf","e3u",()=>B.c("(?<![\\w'])(?:i|we) (?:gave|give|sent|lent|loaned|paid back|venmoed|zelled|donated|tipped)(?! (?:me|us)\\b)|(?<![\\w'])(?:accountant|filing) .*tax return|tax return (?:help|prep|preparation|software|fee)|(?:for|paid) (?:my|the) tax return",!0,!1,!1))
w($,"fgi","dc2",()=>{var v,u="kr",t=x.N
t=B.iw($.dbG(),t,t)
t.m(0,"us$","USD")
t.m(0,"bucks","dollar")
t.m(0,"us dollars","USD")
t.m(0,"francs","CHF")
t.m(0,"swiss francs","CHF")
t.m(0,"kroner",u)
t.m(0,"kronor",u)
t.m(0,"krona",u)
t.m(0,"krone",u)
t.m(0,"koruna","CZK")
t.m(0,"rupee","INR")
t.m(0,"rupees","INR")
t.m(0,"shekels","ILS")
t.m(0,"liras","TRY")
t.m(0,"quid","GBP")
t.m(0,"british pounds","GBP")
t.m(0,"pounds sterling","GBP")
v=x.s
t.C(0,E.dG("USD",B.d(["american"],v),F.ek,C.bu))
t.C(0,E.dG("AUD",B.d(["australian","aussie"],v),F.ek,C.bu))
t.C(0,E.dG("CAD",B.d(["canadian"],v),F.ek,C.bu))
t.C(0,E.dG("HKD",B.d(["hong kong"],v),F.ek,C.bu))
t.C(0,E.dG("NZD",B.d(["new zealand","kiwi"],v),F.ek,C.bu))
t.C(0,E.dG("SGD",B.d(["singapore"],v),F.ek,C.bu))
t.C(0,E.dG("CZK",B.d(["czech"],v),B.d(["crowns","koruna"],v),C.bu))
t.C(0,E.dG("DKK",B.d(["danish"],v),B.d(["crowns","kroner","krone"],v),C.bu))
t.C(0,E.dG("NOK",B.d(["norwegian"],v),B.d(["crowns","kroner","krone"],v),C.bu))
t.C(0,E.dG("SEK",B.d(["swedish"],v),B.d(["crowns","kronor","krona"],v),C.bu))
t.C(0,E.dG("ISK",B.d(["icelandic"],v),B.d(["crowns","krona","kr\xf3na","kr\xf3nur"],v),C.bu))
t.C(0,E.dG("PLN",B.d(["polish"],v),B.d(["zloty","zlotys","z\u0142oty"],v),C.bu))
t.C(0,E.dG("BRL",B.d(["brazilian"],v),B.d(["real","reais","reals"],v),C.bu))
t.C(0,E.dG("CNY",B.d(["chinese"],v),B.d(["yuan"],v),C.bu))
t.C(0,E.dG("HUF",B.d(["hungarian"],v),B.d(["forint","forints"],v),C.bu))
t.C(0,E.dG("IDR",B.d(["indonesian"],v),B.d(["rupiah","rupiahs"],v),C.bu))
t.C(0,E.dG("ILS",B.d(["israeli"],v),B.d(["shekel","shekels"],v),C.bu))
t.C(0,E.dG("INR",B.d(["indian"],v),B.d(["rupee","rupees"],v),C.bu))
t.C(0,E.dG("JPY",B.d(["japanese"],v),B.d(["yen"],v),C.bu))
t.C(0,E.dG("KRW",B.d(["korean","south korean"],v),B.d(["won"],v),C.bu))
t.C(0,E.dG("MXN",B.d(["mexican"],v),B.d(["peso","pesos"],v),C.bu))
t.C(0,E.dG("PHP",B.d(["philippine","filipino"],v),B.d(["peso","pesos"],v),C.bu))
t.C(0,E.dG("MYR",B.d(["malaysian"],v),B.d(["ringgit","ringgits"],v),C.bu))
t.C(0,E.dG("RON",B.d(["romanian"],v),B.d(["lei","leu"],v),C.bu))
t.C(0,E.dG("THB",B.d(["thai"],v),B.d(["baht"],v),C.bu))
t.C(0,E.dG("TRY",B.d(["turkish"],v),B.d(["lira","liras"],v),C.bu))
t.C(0,E.dG("ZAR",B.d(["south african"],v),B.d(["rand"],v),C.bu))
t.m(0,"euro","EUR")
t.m(0,"euros","EUR")
t.m(0,"\u20ac","EUR")
return t})})()};
(a=>{a["jGwl1OITfHTmg/IMQGwj8zrvoaY="]=a.current})($__dart_deferred_initializers__);