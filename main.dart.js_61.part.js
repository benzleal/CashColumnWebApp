((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={
Ak(d){var w,v,u,t=B.b("^\\d+",!0,!1,!1).q(d),s=d.split(" ")
if(s.length===2){w=B.as(s[0],null)
v=D.XG.h(0,s[1])
return w+(v==null?0:v)}if(t==null)u=D.XG.h(0,d)
else{w=t.b[0]
w.toString
u=B.as(w,null)}return u!=null&&u>=1&&u<=31?u:null},
rq(d,e,f){var w=B.ac(B.al(d,e+1,0,0,0,0,0))
return B.al(d,e,f>w?w:f,0,0,0,0)},
d5G(d,e){var w=B.al(B.L(d),B.U(d),B.ac(d),0,0,0,0),v=A.rq(B.L(d),B.U(d),e)
return v.dD(w)?A.rq(B.L(d),B.U(d)+1,e):v},
eon(d,e){var w,v,u,t=B.b("(?<![^ ])(?:"+("(?:until|till|til|through|ends?(?: in| on)?|ending(?: in)?|stops(?: in)?|expires(?: in)?|runs out(?: in)?) (?:the end of )?(?:("+$.azh()+")(?: (20\\d\\d))?|(20\\d\\d))")+")(?![^ ])",!0,!1,!1).q(d)
if(t==null)return null
w=t.b
v=w[3]
if(v!=null){w=v
w.toString
return B.al(B.as(w,null),12,31,0,0,0,0)}v=D.hj.h(0,w[1])
v.toString
w=w[2]
u=B.b_(w==null?"":w,null)
if(u==null)u=v<B.U(e)?B.L(e)+1:B.L(e)
return B.al(u,v+1,0,0,0,0,0)},
a3d(d,e,f){var w,v,u,t,s=B.al(B.L(e),B.U(e),B.ac(e),0,0,0,0)
A.el9(d,s)
w=new A.cGg(s)
v=new A.cGH()
d.bY(B.b("(?<![^ ])(?:(?:on )?(?:the )?day before yesterday|(?:the )?night before last|(?:the )?other day yesterday)(?![^ ])",!0,!1,!1),new A.cGh(v))
d.bY(B.b("(?<![^ ])(?:(?:from |since )?yesterday(?:'s)?(?: (?:morning|afternoon|evening|night))?|last night(?:'s)?)(?![^ ])",!0,!1,!1),new A.cGi(v))
d.bY(B.b("(?<![^ ])(?:(?:from )?today(?:'s)?|tonight(?:'s)?|this (?:morning|afternoon|evening)(?:'s)?|just now|right now|earlier today)(?![^ ])",!0,!1,!1),new A.cGj(v))
d.bY(B.b("(?<![^ ])(?:(a couple of|a few|a|an|one|\\d{1,3}) (days?|weeks?|months?) ago)(?![^ ])",!0,!1,!1),new A.cGu(v,w,s))
d.bY(B.b("(?<![^ ])(?:(\\d) ((?:mon|tues|wednes|thurs|fri|satur|sun)day)s ago)(?![^ ])",!0,!1,!1),new A.cGx(s,v))
d.bY(B.b("(?<![^ ])(?:(?:(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?last month|last month (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))))(?![^ ])",!0,!1,!1),new A.cGy(v,w,s))
d.bY(B.b("(?<![^ ])(?:(?:on )?(?:last week (?:on )?((?:mon|tues|wednes|thurs|fri|satur|sun)day)|((?:mon|tues|wednes|thurs|fri|satur|sun)day) last week))(?![^ ])",!0,!1,!1),new A.cGz(v,s))
d.bY(B.b("(?<![^ ])(?:(?:some ?time )?last week)(?![^ ])",!0,!1,!1),new A.cGA(v))
d.bY(B.b("(?<![^ ])(?:(?:the )?day after tomorrow)(?![^ ])",!0,!1,!1),new A.cGB(v))
d.bY(B.b("(?<![^ ])(?:tomorrow(?: (?:morning|afternoon|evening|night))?)(?![^ ])",!0,!1,!1),new A.cGC(v))
d.bY(B.b("(?<![^ ])(?:(?:on )?(?:next week (?:on )?((?:mon|tues|wednes|thurs|fri|satur|sun)day)|((?:mon|tues|wednes|thurs|fri|satur|sun)day) next week))(?![^ ])",!0,!1,!1),new A.cGD(v,s))
d.bY(B.b("(?<![^ ])(?:(?:on )?next ((?:mon|tues|wednes|thurs|fri|satur|sun)day))(?![^ ])",!0,!1,!1),new A.cGk(s,v))
d.bY(B.b("(?<![^ ])(?:(?:on )?next week)(?![^ ])",!0,!1,!1),new A.cGl(v))
d.bY(B.b("(?<![^ ])(?:(?:on )?next month)(?![^ ])",!0,!1,!1),new A.cGm(v))
if(!C.b.B(d.a,new A.cGn())){u=new A.cGG(d)
d.bY(B.b("(?<![^ ])(?:(?:(?:from|in|sometime) )?last month)(?![^ ])",!0,!1,!1),new A.cGo(u,v,w,s))
d.bY(B.b("(?<![^ ])(?:"+("(?:(?:in|at|from) )?(?:(?:the )?(early|beginning of|start of|mid|middle of|late|end of) |in )("+$.azh()+")(?! \\d| (?:(?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)))")+")(?![^ ])",!0,!1,!1),new A.cGp(s,w,u,v))}d.bY(B.b("(?<![^ ])(?:in (a|\\d{1,2}) (days?|weeks?)(?! (?:trip|pass)))(?![^ ])",!0,!1,!1),new A.cGq(v))
d.bY(B.b("(?<![^ ])(?:(?:on |from |back on )?(?:last |this |this past |past )?((?:mon|tues|wednes|thurs|fri|satur|sun)day)(?:'s)?(?: (?:morning|afternoon|evening|night|lunchtime))?(?! (?:paper|roast|market|league|special)))(?![^ ])",!0,!1,!1),new A.cGr(s,v))
u=new A.cGE(w,s,v)
t=$.azh()
d.bY(B.b("(?<![^ ])(?:"+("(?:on |from )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?("+t+")(?: (20\\d\\d))?")+")(?![^ ])",!0,!1,!1),new A.cGs(u))
d.bY(B.b("(?<![^ ])(?:"+("(?:on |from )?("+t+") (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)|\\d{1,2})(?: (20\\d\\d))?")+")(?![^ ])",!0,!1,!1),new A.cGt(u))
d.bY(B.b("(?<![^ ])(?:"+("on (?:the )?(\\d{1,2}) (?:of )?("+t+")")+")(?![^ ])",!0,!1,!1),new A.cGv(u))
d.bY(B.b("(?<![^ ])(?:(?:on|from) (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:one|entry|thing)))(?![^ ])",!0,!1,!1),new A.cGw(s,v,w))},
el9(d,e){var w,v=new A.cAG(e),u=new A.cAQ(e),t=new A.cAW(e)
d.bY(B.b("(?<![^ ])(?:(?:not|no|isn't|is not|don't make it|no longer|never) (?:a |an )?(?:recurring|repeating|monthly|weekly|regular|fixed|standing order|subscription|recurring one)(?: (?:one|expense|cost|payment|thing))?|(?:just|only) (?:the )?(?:once|one time|this once|one off|one-off)|one[ -]off|one time only|not every (?:month|week|year))(?![^ ])",!0,!1,!1),new A.cz1())
w=new A.cAx(v,e)
d.bY(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? month|(?:of|in) (?:every|each)(?: single)? month|monthly|of the month|(?:a|per) month)(?: ,)?(?: (?:starting|always|due|from))? (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:one|entry)))(?![^ ])",!0,!1,!1),new A.cz2(w))
d.bY(B.b("(?<![^ ])(?:(?:always |due )?(?:on |at )?the (?:last|end)(?: day)? (?:(?:every|each)(?: single)? month|(?:of|in) (?:every|each)(?: single)? month|monthly|of the month|(?:a|per) month))(?![^ ])",!0,!1,!1),new A.cz3(w))
d.bY(B.b("(?<![^ ])(?:(?:always |due )?(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?: day)? (?:(?:every|each)(?: single)? month|(?:of|in) (?:every|each)(?: single)? month|monthly|of the month|(?:a|per) month))(?![^ ])",!0,!1,!1),new A.cze(w))
d.bY(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:every|each)(?: single)? ((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:week|month|year|day|monday|tuesday|wednesday|thursday|friday|saturday|sunday)))(?![^ ])",!0,!1,!1),new A.czp(w))
d.bY(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:every|each)(?: single)? (\\d{1,2}) months (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)))(?![^ ])",!0,!1,!1),new A.czA(w))
w=$.azh()
d.bY(B.b("(?<![^ ])(?:"+("(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year) (?:on |in )?(?:the )?("+w+")(?: (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)|\\d{1,2}))?")+")(?![^ ])",!0,!1,!1),new A.czL(v,t))
d.bY(B.b("(?<![^ ])(?:"+("(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year) (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?("+w+")|(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?("+w+") (?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year)|(?:on )?("+w+") (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)|\\d{1,2}) (?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year)")+")(?![^ ])",!0,!1,!1),new A.czW(v,t))
d.bY(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? (other|second|2|\\d) ?(?:weeks? )?(?:on )?|(biweekly|bi-weekly|fortnightly|(?:every|each)(?: single)? fortnight) (?:on )?|(?:(?:every|each)(?: single)? week|weekly|(?:every|each)(?: single)?) (?:on )?)((?:mon|tues|wednes|thurs|fri|satur|sun)day)s?)(?![^ ])",!0,!1,!1),new A.cA6(v,u))
d.bY(B.b("(?<![^ ])(?:(?:on )?((?:mon|tues|wednes|thurs|fri|satur|sun)days)(?! ago))(?![^ ])",!0,!1,!1),new A.cAh(v,u))
d.bY(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:every|each)(?: single)? (\\d{1,2}|other|second|third|couple of) (days?|weeks?|months?|years?))(?![^ ])",!0,!1,!1),new A.cAr(v,new A.cAP()))
D.dPq.aO(0,new A.cz4(d,"(?:repeats? |repeating |recurring |recurs )?",v))
d.bY(B.b("(?<![^ ])(?:% (?:, )?(?:(?:starting|starts|from|always|due|beginning|and) )*(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:one|entry)))(?![^ ])",!0,!1,!1),new A.cz5(e))
d.bY(B.b("(?<![^ ])(?:%(?: (?:and )?%)+)(?![^ ])",!0,!1,!1),new A.cz6())
v=new A.cAs()
d.bY(B.b("(?<![^ ])(?:"+("% (?:, )?(?:until|till|til|through|ending|ends)(?: the end of)?(?: in)? ("+w+")(?: (20\\d\\d))?")+")(?![^ ])",!0,!1,!1),new A.cz7(e,v))
d.bY(B.b("(?<![^ ])(?:% (?:until|till|til|through) (?:the end of )?(20\\d\\d))(?![^ ])",!0,!1,!1),new A.cz8(v))
d.bY(B.b("(?<![^ ])(?:% for (?:the next )?(\\d{1,2}) (months|years|weeks))(?![^ ])",!0,!1,!1),new A.cz9(e,v))},
cGg:function cGg(d){this.a=d},
cGH:function cGH(){},
cGI:function cGI(){},
cGh:function cGh(d){this.a=d},
cGi:function cGi(d){this.a=d},
cGj:function cGj(d){this.a=d},
cGu:function cGu(d,e,f){this.a=d
this.b=e
this.c=f},
cGx:function cGx(d,e){this.a=d
this.b=e},
cGy:function cGy(d,e,f){this.a=d
this.b=e
this.c=f},
cGz:function cGz(d,e){this.a=d
this.b=e},
cGA:function cGA(d){this.a=d},
cGB:function cGB(d){this.a=d},
cGC:function cGC(d){this.a=d},
cGD:function cGD(d,e){this.a=d
this.b=e},
cGk:function cGk(d,e){this.a=d
this.b=e},
cGl:function cGl(d){this.a=d},
cGm:function cGm(d){this.a=d},
cGn:function cGn(){},
cGG:function cGG(d){this.a=d},
cGo:function cGo(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cGp:function cGp(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cGq:function cGq(d){this.a=d},
cGr:function cGr(d,e){this.a=d
this.b=e},
cGE:function cGE(d,e,f){this.a=d
this.b=e
this.c=f},
cGF:function cGF(d){this.a=d},
cGs:function cGs(d){this.a=d},
cGt:function cGt(d){this.a=d},
cGv:function cGv(d){this.a=d},
cGw:function cGw(d,e,f){this.a=d
this.b=e
this.c=f},
cAG:function cAG(d){this.a=d},
cAL:function cAL(){},
cAQ:function cAQ(d){this.a=d},
cAW:function cAW(d){this.a=d},
cz1:function cz1(){},
cyP:function cyP(){},
cAx:function cAx(d,e){this.a=d
this.b=e},
cz2:function cz2(d){this.a=d},
cz3:function cz3(d){this.a=d},
cze:function cze(d){this.a=d},
czp:function czp(d){this.a=d},
czA:function czA(d){this.a=d},
czL:function czL(d,e){this.a=d
this.b=e},
czW:function czW(d,e){this.a=d
this.b=e},
cA6:function cA6(d,e){this.a=d
this.b=e},
cAh:function cAh(d,e){this.a=d
this.b=e},
cAP:function cAP(){},
cAr:function cAr(d,e){this.a=d
this.b=e},
cz4:function cz4(d,e,f){this.a=d
this.b=e
this.c=f},
cyO:function cyO(d,e){this.a=d
this.b=e},
cz5:function cz5(d){this.a=d},
cz6:function cz6(){},
cyN:function cyN(){},
cAs:function cAs(){},
cz7:function cz7(d,e){this.a=d
this.b=e},
cz8:function cz8(d){this.a=d},
cz9:function cz9(d,e){this.a=d
this.b=e},
dl2(d){return new B.iz(A.eiW(d),x.D)},
eiW(d){return function(){var w=d
var v=0,u=1,t=[],s
return function $async$dl2(e,f,g){if(f===1){t.push(g)
v=u}for(;;)switch(v){case 0:v=2
return e.b=w,1
case 2:v=C.c.bJ(w,"'s")?3:4
break
case 3:v=5
return e.b=C.c.R(w,0,w.length-2),1
case 5:case 4:v=C.c.bJ(w,"s'")?6:7
break
case 6:v=8
return e.b=C.c.R(w,0,w.length-1),1
case 8:case 7:s=w.length
v=s>3&&C.c.bJ(w,"s")&&!C.c.bJ(w,"ss")?9:11
break
case 9:v=12
return e.b=C.c.R(w,0,s-1),1
case 12:v=C.c.bJ(w,"es")?13:14
break
case 13:v=15
return e.b=C.c.R(w,0,s-2),1
case 15:case 14:v=C.c.bJ(w,"ies")?16:17
break
case 16:v=18
return e.b=C.c.R(w,0,s-3)+"y",1
case 18:case 17:v=10
break
case 11:v=s>2?19:20
break
case 19:v=21
return e.b=w+"s",1
case 21:case 20:case 10:return 0
case 1:return e.c=t.at(-1),3}}}},
MI(d){var w,v,u
for(w=new B.mF(A.dl2(d).a());w.k();){v=w.b
u=$.FG().h(0,v)
if(u!=null)return u}return null},
dj(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=B.d([],x.k)
for(w=0;v=a0.length,w<v;){if(a0[w].a!==D.am){++w
continue}u=Math.min($.e2G(),v-w)
v=w>0
t=w-1
s=w===0
r=w>1
q=w-2
p=w+2
o=w+1
n=null
for(;;){if(!(u>0&&n==null))break
A:{m=C.b.b3(a0,w,w+u)
if(C.b.B(m,new A.cGK()))break A
l=B.A(m).i("ar<1,j>")
k=new B.ar(m,new A.cGL(),l).aa(0," ")
j=v?a0[t].c:""
if(k==="tim")break A
if(k==="next"){i=B.b("^(?:at|from)$",!0,!1,!1)
h=!0
if(!i.b.test(j))if(!(s&&a0.length>1&&a0[1].a===D.a3))i=s&&a0.length===1
else i=h
else i=h}else i=!1
if(!i){g=!1
if(k==="card"){if(j==="a"){if(r){i=B.b("^(?:with|on|by|via)$",!0,!1,!1)
h=a0[q]
i=i.b.test(h.c)}else i=!1
i=!i}else i=g
g=i}}else g=!0
if(u===1){i=C.b.gE(m)
i=i.a===D.am&&$.jd().j(0,i.c)&&!g}else i=!1
if(i)break A
if(k==="card"){l=C.b.gE(m)
i=$.FG().h(0,"birthday card")
i.toString
n=new A.qp(w,1,k,l.b,i)
break A}if(k==="boots"){i=B.b("^(?:new|of|for|winter|some|my|these|those|leather|rubber|snow|rain|work|cowboy|bought|got|two)$",!0,!1,!1)
i=!i.b.test(j)}else i=!1
if(i){l=C.b.gE(m)
i=$.FG().h(0,"superdrug")
i.toString
n=new A.qp(w,1,k,l.b,i)
break A}i=B.b("^(?:pints?|bottles?|glass|glasses|bag|bowl|cup|pot|plate|shots?)$",!0,!1,!1)
if(i.b.test(k)&&p<a0.length&&a0[o].c==="of"&&A.MI(a0[p].c)!=null)break A
if(k==="top"&&o<a0.length&&a0[o].c==="up")break A
f=A.MI(k)
if(f==null)break A
e=new B.ar(m,new A.cGM(),l).aa(0," ")
l=B.b("^(?:the|a|an|my|our)\\s+",!1,!1,!1)
n=new A.qp(w,u,k,B.h9(e,l,"",0),f)}--u}if(n==null&&a0[w].c.length>=6)n=A.ekd(a0[w],w)
if(n==null)w=o
else{d.push(n)
w+=n.b}}return d},
ekd(d,e){var w,v
if(d.a===D.am&&$.jd().j(0,d.c))return null
w=d.c
v=$.ekl.cL(w,new A.ctU(w))
return v==null?null:new A.qp(e,1,w,d.b,v)},
dlM(d,e){var w,v,u=d.length,t=e.length
if(u<t)return A.dlM(e,d)
w=0
for(;;){if(!(w<t&&d[w]===e[w]))break;++w}if(w===u)return!1
v=w+1
return u===t?C.c.a8(d,v)===C.c.a8(e,v):C.c.a8(d,v)===C.c.a8(e,w)},
nB(d,e,f){return new A.Et(d,B.b("^(?:"+e+")$",!0,!1,!1),B.b("\\b(?:"+e+"|"+f+")",!0,!1,!1))},
d0L(d){var w=B.C(d.toLowerCase(),"&","and"),v=B.b("[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",!0,!1,!1)
return C.c.W(B.C(w,v," "))},
e6G(d){var w=d.length
return w>3&&C.c.bJ(d,"s")&&!C.c.bJ(d,"ss")?C.c.R(d,0,w-1):d},
xW(d){var w=C.c.c0(A.d0L(d),B.b("\\s+",!0,!1,!1))
return new B.ar(w,A.dn4(),B.A(w).i("ar<1,j>")).aa(0," ")},
GV(d,e){var w,v,u,t,s,r,q
if(d.length===0)return null
w=B.A(d).i("o<1>")
v=w.i("v.E")
u=B.x(new B.o(d,new A.aIs(),w),v)
t=B.x(new B.o(d,new A.aIt(),w),v)
w=new A.aIv()
v=new A.aIw()
if(t.length!==0){s=C.b.gE(t)
if(u.length===0)return s
r=A.ddt(u)
if(v.$1(s))q=w.$1(r)||v.$1(r)
else q=!1
if(q)return s
if(w.$1(s)&&v.$1(r))return s
w=s.e.a
if(w.length!==0)w=C.b.gE(w)===B.a3(r.e.a)&&D.eSX.j(0,C.b.gE(w))||D.eS3.j(0,r.c)
else w=!1
if(w)return s
return r}r=A.ddt(u)
if(v.$1(r))v=C.b.B(u,w)||C.b.B(e,new A.aIu())
else v=!1
if(v){w=B.a3(new B.o(u,w,B.A(u).i("o<1>")))
return w==null?r:w}return r},
ddt(d){var w=B.A(d).i("o<1>"),v=new B.o(d,new A.aIm(),w)
if(!v.ga3(0))return v.gE(0)
w=B.a3(new B.o(d,new A.aIn(),w))
return w==null?C.b.gE(d):w},
qp:function qp(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cGK:function cGK(){},
cGL:function cGL(){},
cGM:function cGM(){},
ctU:function ctU(d){this.a=d},
Et:function Et(d,e,f){this.a=d
this.b=e
this.c=f},
aIk:function aIk(d){this.a=d
this.b=$},
aIl:function aIl(){},
aIx:function aIx(d){this.a=d},
aIy:function aIy(d){this.a=d},
aIz:function aIz(d){this.a=d},
aIo:function aIo(d,e){this.a=d
this.b=e},
aIp:function aIp(d){this.a=d},
aIq:function aIq(d){this.a=d},
aIr:function aIr(d){this.a=d},
aIs:function aIs(){},
aIt:function aIt(){},
aIv:function aIv(){},
aIw:function aIw(){},
aIu:function aIu(){},
aIm:function aIm(){},
aIn:function aIn(){},
elI(d){var w,v,u,t,s,r,q,p=d.h(0,2)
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
return p}}if(w<=12)t=$.dn2&&v<=12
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
dn3(d){var w,v,u,t=null,s=B.aq(B.aq(d,$.e_o(),A.eoo(),t),$.e12(),new A.cGO(),t),r=$.dRr(),q=B.aq(B.aq(B.aq(B.C(s,r,"a hundred"),$.dUr(),new A.cGP(),t),$.dX2(),new A.cGQ(),t),$.dXy(),new A.cGR(),t)
for(s=$.dQF(),r=s.length,w=0;w<s.length;s.length===r||(0,B.p)(s),++w){v=s[w]
q=B.C(q,v.a,v.b)}for(s=$.dYW(),r=s.length,w=0;w<s.length;s.length===r||(0,B.p)(s),++w){v={}
u=s[w]
v.a=null
v.a=u.b
q=B.aq(q,u.a,new A.cGS(v),t)}return q},
cGO:function cGO(){},
cGP:function cGP(){},
cGQ:function cGQ(){},
cGR:function cGR(){},
cGS:function cGS(d){this.a=d},
d0M(d){var w=J.Ni(d)
C.b.cf(w,new A.aIB())
return new B.ar(w,B.axS(),B.A(w).i("ar<1,j>")).aa(0,"|")},
xX(d){return B.b(d,!1,!1,!1)},
d0N(d){var w=B.b("\\s+",!0,!1,!1),v=B.C(d.toLowerCase(),w," ")
w=D.zP.h(0,v)
return w==null?$.ayA().h(0,v):w},
ddw(d){var w,v,u
if(d==null)return null
w=C.c.c0(d.toLowerCase(),B.b("[\\s-]",!0,!1,!1))
v=D.qG.h(0,C.b.gE(w))
v.toString
if(w.length<2)return v
u=D.qG.h(0,w[1])
u.toString
return v>=20&&u<10?v+u:null},
ddu(d){var w=B.dn(C.c.F(B.C(d,",","")," ","."))
return C.h.a4((w==null?0:w)*100)},
e6I(d){var w,v,u,t=$.dpJ().q(d)
if(t!=null){w=t.b[2]
w.toString
w=!E.Ft(w)}else w=!0
if(w)return null
w=t.b
v=w[2]
v.toString
v=A.d0N(v)
v.toString
u=B.b("\\b(?:all|both|every)",!1,!1,!1)
w=w[1]
w.toString
return new B.ZJ(u.b.test(w),v)},
ddv(d,e){var w=C.e.S(d,100)===0&&!E.d5y(E.xf(e).a)?0:2
return C.h.ar(d/100,w)+" dollars"},
e6J(d){var w,v,u,t=null,s={},r=B.d([],x.f),q=B.aq(d,$.dpP(),new A.aII(),t)
s.a=q
q=B.aq(q,$.dpK(),new A.aIJ(),t)
s.a=q
w=new A.aIP(r)
q=B.aq(B.aq(q,$.d6Y(),new A.aIK(w),t),$.dpI(),new A.aIL(w),t)
s.a=q
q=B.aq(q,$.d6Z(),new A.aIM(s,r),t)
s.a=q
q=B.aq(q,$.dpL(),new A.aIN(r),t)
s.a=q
v=$.dpM().q(q)
w=!1
if(r.length===0)if(v!=null){w=v.b[1]
w.toString
w=E.Ft(w)}if(w){w=v.b
u=w[1]
u.toString
u=A.d0N(u)
u.toString
r.push(new B.c(0,u))
s.a="dollars "+B.e(w[2])}if(r.length===0)return t
if(C.b.aQ(r,new A.aIO()))return t
return new A.aIA(s.a,r)},
e6H(d,e){var w,v,u,t,s,r,q,p,o,n,m,l
for(w=e.a,v=x.a,u=B.bl(w,0,v),t=J.a0(u.a),u=u.b,s=new B.bR(t,u);s.k();){r=s.c
r=r>=0?new B.c(u+r,t.gu()):B.a5(B.aW())
q=r.a
p=r.b
if(p.ch!=null||q>=d.length)continue
o=d[q]
r=o.ch
if(r!=null&&o.c===p.c)p.ch=r}u=B.d([],x.m)
for(v=B.bl(d,0,v),t=J.a0(v.a),v=v.b,s=new B.bR(t,v),r=J.am(w);s.k();){n=s.c
n=n>=0?new B.c(v+n,t.gu()):B.a5(B.aW())
q=n.a
o=n.b
if(o.ch!=null&&q<r.gt(w)&&Math.abs(r.h(w,q).a)<Math.abs(o.a)){n=o.ch
n.toString
u.push(new B.c(n,Math.abs(o.a)-Math.abs(r.h(w,q).a)))}}if(u.length!==1)return
w=J.bO(e.b,new A.aID())
m=B.x(w,w.$ti.i("v.E"))
if(C.b.cd(m,0,new A.aIE(),x.S)===C.b.gX(u).b)for(w=m.length,l=0;l<m.length;m.length===w||(0,B.p)(m),++l)m[l].ch=C.b.gX(u).a},
aIA:function aIA(d,e){this.a=d
this.b=e},
aIB:function aIB(){},
aII:function aII(){},
aIJ:function aIJ(){},
aIP:function aIP(d){this.a=d},
aIK:function aIK(d){this.a=d},
aIL:function aIL(d){this.a=d},
aIM:function aIM(d,e){this.a=d
this.b=e},
aIN:function aIN(d){this.a=d},
aIO:function aIO(){},
aIF:function aIF(d){this.a=d},
aIG:function aIG(d){this.a=d},
aIH:function aIH(){},
aIC:function aIC(d){this.a=d},
aID:function aID(){},
aIE:function aIE(){},
A6(d,e,f,g){return new A.asc(d,e,f,g,B.d([],x.R),B.H(x.a))},
A7(d){return B.b(d,!1,!1,!1)},
efC(d,e){var w,v,u
for(w=e-1;w>=0;--w){v=d[w]
u=v.a
if(u===D.a3||u===D.c0||v.c==="and")return!1
if(u===D.am){v=$.jd().j(0,v.c)
v=!v}else v=!1
if(v)return!0}return!1},
d45(d){return C.c.W(new B.ar(B.d(d.b.split(" "),x.s),new A.c86(),x.C).aa(0," "))},
Mq(d){var w,v,u,t,s=d.c.toLowerCase(),r=B.H(x.N)
if(s.length!==0)r.D(0,s)
for(w=s.split(" "),v=w.length,u=0;u<v;++u){t=w[u]
if(t.length>2&&!$.jd().j(0,t))r.D(0,t)}w=d.y
if(w!=null)r.D(0,w.toLowerCase())
return r},
eef(c4,c5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3=null
c5.bY(B.b("(?<![^ ])(?:the (?:very )?(?:(top|bottom) one|one (?:at|on|right at) the (?:very )?(top|bottom)))(?![^ ])",!0,!1,!1),new A.bJQ())
w=B.b("^(?:(?:no|please|and|,) )*(?:put|add|bring) (?:the )?(.+?) back(?: in)?(?: please)?$",!0,!1,!1).q(c5.gc5())
if(w!=null){v=B.aD(J.bO(c4.b,new A.bJR(w)))
if(v!=null){v.e=!0
c4.r.D(0,v)
return!0}}u=c4.b
t=J.bO(u,new A.bJS())
s=B.x(t,t.$ti.i("v.E"))
if(s.length===0)return!1
A.eeh(c4,c5,s)
t=c5.gc5()
r=B.b(" [.,](?= |$)",!0,!1,!1)
q=C.c.W(C.c.F(B.C(t,r,""),$.d9t(),""))
t=c5.a
r=B.A(t).i("o<1>")
p=B.x(new B.o(t,new A.bK2(),r),r.i("v.E"))
t=B.A(s).i("o<1>")
o=B.aD(new B.o(s,new A.bKa(),t))
if(o==null)o=C.b.gG(s)
r=c5.a
n=new A.zO(c4,u,r,"!!",!1)
m=new A.bKi(n)
l=new A.bKh(n,c4)
k=o.z
j=!1
if(k!=null)if(p.length===1)if(C.b.gG(r).a===D.am){r=B.b("\\$?\\d+ (?:too|also|as well)$",!0,!1,!1)
r=r.b.test(q)}else r=j
else r=j
else r=j
if(r){r=B.d([],x.U)
for(j=c5.a,i=j.length,h=0;h<j.length;j.length===i||(0,B.p)(j),++h){g=j[h]
if(g.a===D.am)r.push(g)}f=c4.a.pw(r).a
r=f==null
j=r?c3:f.a
if(j==o.b)if(r)r=o.c.length!==0&&A.dj(c5.a).length!==0
else r=!0
else r=!1
if(r){u=c5.a
e=B.d(u.slice(0),B.A(u))
e.pop()
C.b.cM(e,new A.bKb())
c4.a9I(e)
for(u=c4.f,t=u.length,h=0;h<t;++h){v=u[h]
v.z=k
v.d=o.d}return!0}}r=!1
if(p.length>1)if(!(o.x!=null&&o.w!=null)){r=B.b("^(?:make|split|turn|divide)\\b",!0,!1,!1)
r=r.b.test(q)}if(r){d=c4.fk(p[p.length-2],n.mt(o))
a0=c4.fk(C.b.gG(p),n.mt(o))
if(d+a0===Math.abs(o.a)){v=o.aX()
v.db=null
v.bu(a0)
c4.f.push(v)
return l.$2(B.d([o],x.R),new A.bKc(d))}}if(A.eee(c4,c5.gc5(),q,p,o,n,l))return!0
r=p.length
if(r===0)return A.eeg(c4,q,c5,s,o,n,l)
j=!1
if(o.z!=null)if(r===1){r=B.b("^(?:(?:it|that|which|price|the price)(?:'s|'ll be| will be| is| goes)? )?(?:going |goes |go )?(?:(?:up|down) )?(?:to )?(?:be )?(?:\\$?\\d+ .*\\b(?:from|starting|as of|in|next)\\b|(?:from|starting|as of|in|next)\\b.* \\$?\\d+$)",!0,!1,!1)
if(r.b.test(q)){r=B.b("\\b(?:january|february|march|april|may|june|july|august|september|october|november|december|next (?:month|year))\\b",!0,!1,!1)
r=r.b.test(q)}else r=j}else r=j
else r=j
if(r)return!0
if(p.length===1){a1=C.b.gX(p)
a2=new A.bKj(c4,a1,n)
t=B.b("^(?:(?:better|make|let's|say|call|take|i think|i guess|maybe|perhaps|probably|possibly|it|that|might|may|could|must|have|been|be|was|is|it's|more|like|closer|to|actually|rather) )+\\$?\\d+$",!0,!1,!1)
r=!1
if(t.b.test(q)){t=B.b("perhaps|say|call|take|have been|more like|closer to|better|maybe|might|probably|possibly",!0,!1,!1)
if(t.b.test(q))t=!(o.x!=null&&o.w!=null)
else t=r}else t=r
if(t)return l.$2(B.d([o],x.R),new A.bKd(a2))
t=B.b("^(?:i )?gave (?:them |him |her )?\\$?\\d+$|^\\$?\\d+ with (?:the )?tip$",!0,!1,!1)
a3=t.b.test(q)
if(!(o.x!=null&&o.w!=null))if(!a3){t=B.b("^(?:(?:(?:that's|that was) a )?typo(?: (?:it's|it was|should be))?|(?:i )?round(?:ed)?(?: it)?(?: up)? to|or(?: was it| maybe)?) \\$?\\d+$",!0,!1,!1)
t=t.b.test(q)}else t=!0
else t=!1
if(t){a4=a2.$1(o)
a5=Math.abs(o.a)
if(a3)u=a4<=a5||a4>a5*1.35
else u=!1
if(u)return a3&&a4>a5
return l.$2(B.d([o],x.R),new A.bKe(a3,a4,a5))}t=B.b("^\\$?\\d+ off(?: with (?:a |the |my )?(?:coupon|voucher|discount|code|app))?$",!0,!1,!1)
if(t.b.test(q)){a4=c4.fk(a1,D.ct)
if(a4<Math.abs(o.a))return l.$2(B.d([o],x.R),new A.bKf(a4))}t=B.b("^(?:(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))?(?: (?:pays|paid|paying|covering|is paying|are paying|will pay|covers|covered|is covering|will cover|picks up|picked up|treated me to|takes|is taking|reimburses|is reimbursing|refunds)|(?:'s| is) chipping in)|(?:he|she|they)(?:'s|'re|'ll| is| are| will)? (?:giving|gives?|gave|paying|pays?|owes?|sending|sends?) me) \\$?\\d+(?: back)?(?: (?:of|for|towards) (?:it|that))?$",!0,!1,!1)
if(t.b.test(q))t=!(o.x!=null&&o.w!=null)
else t=!1
if(t){a4=c4.fk(a1,D.ct)
if(a4<Math.abs(o.a))return l.$2(B.d([o],x.R),new A.bKg(a4))}if(B.b("^\\$?\\d+ (?:(?:is|are|was|were) for|goes to|go to|is going to) (?:my |the )?([a-z]+)$",!0,!1,!1).q(q)!=null)t=!(o.x!=null&&o.w!=null)
else t=!1
if(t){a6=C.b.kX(c5.a,new A.bJT())
a7=n.a__("of that $1 for "+a6.c,o)
if(a7!=null){c4.r.C(0,a7.a)
u=B.d([],x.R)
for(t=a7.b,r=t.length,j=a6.b,i=j.length===0,h=0;h<t.length;t.length===r||(0,B.p)(t),++h){v=t[h]
v.c=i?j:j[0].toUpperCase()+C.c.a8(j,1)
if(v.b==null)v.b=o.b
u.push(v)}C.b.C(c4.f,u)
return!0}}a8=c4.fk(a1,D.ct)
t=B.b("^(?:(?:i|we|they|then|just) )*(?:(?:got|get|getting) \\$?\\d+ (?:back|refunded)|(?:gave|refunded) (?:me |us )?\\$?\\d+(?: back)?|\\$?\\d+ (?:was |were )?refunded)(?: (?:on|for|from) (?:it|that))?$",!0,!1,!1)
r=!1
if(t.b.test(q)){t=o.a
if(t<0)t=!(o.x!=null&&o.w!=null)&&a8<Math.abs(t)
else t=r}else t=r
if(t)return l.$2(B.d([o],x.R),new A.bJU(a8))
t=B.b("^(?:(?:they|it|that|those) )?(?:was |were |is |are )?(?:(?:originally|normally|usually|reduced from|down from|on sale from|marked down from|instead of) \\$?\\d+|\\$?\\d+ (?:originally|normally|usually|before(?: the sale)?))$",!0,!1,!1)
if(t.b.test(q))return!0
t=B.b("^(?:add|put|plus) (?:another )?\\$?\\d+ (?:more )?(?:on top|on it|on that|to it|to that)$",!0,!1,!1)
if(t.b.test(q)){a4=c4.fk(a1,D.ct)
return l.$2(B.d([o],x.R),new A.bJV(a4))}t=B.b("^i (?:only |just )+paid \\$?\\d+(?: of (?:it|that|them))?$",!0,!1,!1)
if(t.b.test(q)&&a2.$1(o)<Math.abs(o.a))return l.$2(B.d([o],x.R),new A.bJW(a2))
t=B.b("^(?:times|x) \\$?\\d+$",!0,!1,!1)
r=!1
if(t.b.test(q)){t=a1.e
j=t==null
if((j?0:t)>1)t=(j?0:t)<30
else t=r}else t=r
if(t)return l.$2(B.d([o],x.R),new A.bJX(a1))
t=B.b("^(?:minus|less) \\$?\\d+ (?:in |of |from )?(?:[a-z]+ )?(?:points|cash ?back|rewards?|bonus|voucher|coupon|discount|deposit)$",!0,!1,!1)
if(t.b.test(q)&&c4.fk(a1,D.ct)<Math.abs(o.a))return l.$2(B.d([o],x.R),new A.bJY(c4,a1))
a9=B.b("^(minus|less|plus|add|with) (?:a |an )?(\\d{1,2}) percent(?: (?:tip|extra|more|off|discount))?$",!0,!1,!1).q(q)
if(a9!=null)t=!(o.x!=null&&o.w!=null)
else t=!1
if(t){u=a9.b[2]
u.toString
b0=B.as(u,c3)
u=B.b("minus|less",!0,!1,!1)
u=u.b.test(q)
return l.$2(B.d([o],x.R),new A.bJZ(b0,!u,q))}b1=B.b("(\\d{1,2}) percent (?:off|discount|less|cheaper|reduction)",!0,!1,!1).q(q)
if(b1!=null){u=b1.b
t=u[1]
t.toString
a9=B.as(t,c3)
u=m.$1(C.c.R(q,0,u.index))
return l.$2(B.d([u==null?o:u],x.R),new A.bK_(a9))}b2=B.b("^(?:(?:that|it|there|they|those) (?:was|were)|i (?:had|got|bought)|make (?:that|it)) (\\d) of (?:them|those|these)$",!0,!1,!1).q(q)
if(b2!=null){u=b2.b[1]
u.toString
b0=B.as(u,c3)
return l.$2(B.d([o],x.R),new A.bK0(b0))}t=B.b("\\b(?:bank|receipt|statement|bill|app|email|invoice)(?: here)? (?:says|said|shows|showed|has|reads|is|was)\\b|\\b(?:receipt|statement)\\b",!0,!1,!1)
if(t.b.test(q)){v=m.$1(q)
return l.$2(B.d([v==null?o:v],x.R),new A.bK1(a2))}t=B.b("^(?:with|including|incl) (?:the |a )?tip(?: (?:it was|it's|that's|that was|it came to))? \\$?\\d+$",!0,!1,!1)
if(t.b.test(q)){a4=a2.$1(o)
if(a4>Math.abs(o.a))return l.$2(B.d([o],x.R),new A.bK3(a4))}b3=B.b("^(?!(?:i|we|you|it|that|this|they|and) )(?:(?:my|the|our) )?[a-z][^ ]* (?:pays|paid|is paying|will pay|covers|owes me|gives me|gave me|chipped in|is giving me) \\$?\\d+ (?:of|for|towards|toward|on) (.+)$",!0,!1,!1).q(q)
if(b3!=null){t=b3.b
r=t[1]
r.toString
if(new A.bKk().$1(r))v=o
else{t=t[1]
t.toString
v=m.$1(t)}a4=c4.fk(a1,D.ct)
if(v!=null&&a4<Math.abs(v.a))return l.$2(B.d([v],x.R),new A.bK4(a4))}t=B.b("^ref(?: also)? (?:included|includes|contained|contains|has|had)(?: also)? (.+)$",!0,!1,!1)
r=n.t0(q)
r=r==null?c3:r.b
if(t.q(r==null?"":r)!=null){t=m.$1(q)
t.toString
b4=A.Mq(t)
r=B.d([a1,D.aoz,D.aow],x.U)
for(j=c5.a,i=j.length,h=0;h<j.length;j.length===i||(0,B.p)(j),++h){g=j[h]
b5=!1
if(g.a===D.am){b6=g.c
if(!b4.j(0,b6)){b5=B.b("^(?:also|includ|contain|has|had)",!0,!1,!1)
b5=!b5.b.test(b6)}}if(b5)r.push(g)}a7=new A.zO(c4,u,r,"",!1).a__(new A.qn(r).gc5(),t)
if(a7!=null){c4.r.C(0,a7.a)
C.b.C(c4.f,a7.b)
return!0}}return!1}r=B.b("^(?:(?:it (?:was|is) |it's )?not|(?:it|that) (?:wasn't|isn't)) \\$?\\d+ (?:earlier |before |though )?(?:but|it was|it's|that was) \\$?\\d+$",!0,!1,!1)
b7=r.b.test(q)
if(b7){v=B.aD(new B.o(s,new A.bK5(c4,p,n),t))
if(v!=null)return l.$2(B.d([v],x.R),new A.bK6(c4,p,n))}r=!1
if(b7){j=p[0].e
if((j==null?999:j)<100){r=p[1].e
r=(r==null?999:r)<100}}if(r){v=B.aD(new B.o(s,new A.bK7(p),t))
if(v!=null)return l.$2(B.d([v],x.R),new A.bK8(p))}t=s.length
r=p.length
if(t===r){b8=B.D(x.a,x.F)
for(b9=0,h=0;h<p.length;p.length===r||(0,B.p)(p),++h){a1=p[h]
c0=C.b.bq(c5.a,a1)
t=new A.qn(C.b.b3(c5.a,b9,c0)).gc5()
j=B.b("(?:^| )[.,](?= |$)",!0,!1,!1)
t=B.C(t,j,"")
j=$.d9t()
c1=C.c.W(B.h9(t,j,"",0))
c2=new A.zO(c4,u,c5.a,"!!",!1).t0(c1)
t=!0
if(c2!=null)if(c2.a.length===1){t=B.b("^ref(?: (?:was|is|were))?$",!0,!1,!1)
j=c2.b
t=!t.b.test(j)}if(t)return!1
b8.n(0,C.b.gX(c2.a),a1)
b9=c0+1}if(b8.a!==s.length||b9!==c5.a.length)return!1
u=b8.$ti.i("bd<1>")
u=B.x(new B.bd(b8,u),u.i("v.E"))
return l.$2(u,new A.bK9(c4,b8,n))}return!1},
eeh(d,e,f){var w,v,u,t,s,r,q,p=new A.bKM(f)
e.bY(B.b("(?<![^ ])(?:(?:the one (?:from|on|of) (?:the )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))|((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))'s(?: one)?))(?![^ ])",!0,!1,!1),new A.bKE(d,p))
e.bY(B.b("(?<![^ ])(?:the (?:(cash|paypal|card) one|one (?:(?:i )?paid )?(?:in|with|by|from) (cash|paypal|card)))(?![^ ])",!0,!1,!1),new A.bKF(d,p))
w=B.A(f).i("o<1>")
v=B.x(new B.o(f,new A.bKG(),w),w.i("v.E"))
w=!1
if(v.length===1)if(C.b.gX(v).c.length!==0){w=B.b("^(?:(?:and|but) )*the (?:others|other ones|rest|other \\d) [a-z^@]",!0,!1,!1)
u=e.gc5()
w=w.b.test(u)}if(w){t=C.b.dr(e.a,new A.bKH())+2
w=e.a[t]
if(w.c==="ones"||w.a===D.a3)++t
w=B.d([D.aoy],x.U)
C.b.C(w,C.b.dG(e.a,t))
w.push(D.Gy)
for(u=C.b.gX(v).c.split(" "),s=u.length,r=0;r<s;++r){q=u[r]
w.push(A.p5(q,q.toLowerCase()))}e.a=w}if(f.length>1)e.bY(B.b("(?<![^ ])(?:(?:those|these|the) 2(?: of them)?(?= (?:was|were|are|in|with|by|on|from)|$))(?![^ ])",!0,!1,!1),new A.bKI(f))
e.bY(B.b("(?<![^ ])(?:the (?:first|last) 2(?= |$))(?![^ ])",!0,!1,!1),new A.bKJ())
e.bY(B.b("(?<![^ ])(?:the one (?:right |just )?(before|after) (?:the |my )?([a-z][^ ]*))(?![^ ])",!0,!1,!1),new A.bKK(f))
e.bY(B.b("(?<![^ ])(?:(?:everything|all) (?:but|except|apart from|besides)(?: for)? (?:the |my )?[a-z][^ ]*(?: [a-z][^ ]*)? (?:was|were) .+)(?![^ ])",!0,!1,!1),new A.bKL())},
eee(a5,a6,a7,a8,a9,b0,b1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=new A.bJP(b0),a4=a8.length
if(a4===0){a4=B.b("(?:^|[ .,])no [a-z]",!0,!1,!1)
if(a4.b.test(a6)&&J.q(a3.$1(a7),a9))return b1.$2(B.d([a9],x.R),new A.bJy())
w=B.b("^round (?:up )?(.+?)(?: up)?$",!0,!1,!1).q(a7)
if(w!=null){v=a3.$1(w.b[1])
if(v==null)return!1
return b1.$2(B.d([v],x.R),new A.bJz())}u=B.b("^(.+?) (?:(?:got|was|is|were|has been) )?(?:cancell?ed|called off|postponed|can go|should go|has to go)$|^(?!(?:i|we|you|it|that|this|they|and) )(?:(?:my|the|our) )?[a-z][^ ]*(?:'s| is| will| are)? (?:paying|pays|pay|giving|gives) (?:me|it) back for (.+)$",!0,!1,!1).q(a7)
if(u!=null){a4=u.b
t=a4[1]
v=a3.$1(t==null?a4[2]:t)
if(v==null)return!1
return b1.$2(B.d([v],x.R),new A.bJA())}s=B.b("\\b(?:points|vouchers?|coupons?|discount)\\b.* (?:at|from|for|on) (.+)$",!0,!1,!1).q(a7)
if(s!=null){v=a3.$1(s.b[1])
if(v==null)return!1
for(a4=J.a0(a5.b);a4.k();){t=a4.gu()
t.dy=t===v}return!0}a4=B.b("^(.+?) (?:is|was|looks) (?:wrong|incorrect|not right|off)$|^(?:i'm |i am )?not sure about (.+)$",!0,!1,!1)
t=B.b("!+",!0,!1,!1)
r=a4.q(B.C(a7,t,"wrong"))
if(r!=null){a4=r.b
t=a4[1]
v=a3.$1(t==null?a4[2]:t)
if(v==null)return!1
for(a4=J.a0(a5.b);a4.k();){t=a4.gu()
t.dy=t===v}return!0}q=B.b("^(?:swap|switch) (.+?) (?:and|with) (.+)$|^(.+?) and (.+?) (?:are |were |got )?(?:swapped|switched|mixed up|the wrong way round)$",!0,!1,!1).q(a7)
if(q!=null){a4=q.b
t=a4[1]
p=a3.$1(t==null?a4[3]:t)
t=a4[2]
o=a3.$1(t==null?a4[4]:t)
if(p==null||o==null||p===o)return!1
a4=p.a
t=o.a
return b1.$2(B.d([p,o],x.R),new A.bJH(p,Math.abs(t),Math.abs(a4)))}return!1}if(a4===2){a4=B.b("^(?:(?:i'm|i am) )?not sure (?:if|whether) .*\\bor\\b",!0,!1,!1)
if(a4.b.test(a7)){for(a4=J.a0(a5.b);a4.k();){t=a4.gu()
t.dy=t===a9}return!0}a4=B.b("^(?:the )?\\$?\\d+ (?:was|were|is|should be|should have been) (?:actually |really )?\\$?\\d+$",!0,!1,!1)
if(!a4.b.test(a7))return!1
v=B.aD(J.bO(a5.b,new A.bJI(a5,a8,b0)))
if(v==null)return!1
return b1.$2(B.d([v],x.R),new A.bJJ(a5,a8,b0))}if(a4!==1)return!1
n=C.b.gX(a8)
m=B.b("^(.+?) (?:was )?\\$?\\d+ (?:actually|instead|rather|sorry|not \\$?\\d+)$",!0,!1,!1).q(a7)
if(m!=null){v=a3.$1(m.b[1])
if(v==null)return!1
return b1.$2(B.d([v],x.R),new A.bJK(a5,n,b0))}a4=$.dJl()
if(a4.b.test(a7)&&a5.fk(n,D.ct)<Math.abs(a9.a))return!0
a4=J.bO(a5.b,new A.bJL())
l=B.x(a4,a4.$ti.i("v.E"))
if(l.length>1){a4=B.b("\\b(?:total|makes|altogether|in all|all together|comes to|sum)\\b",!0,!1,!1)
a4=a4.b.test(a7)&&C.b.cd(l,0,new A.bJM(),x.S)===a5.fk(n,D.ct)}else a4=!1
if(a4)return!0
a4=B.b("^(?:(?:yeah|yes|yep|i think|i guess|it was|it's|was|that's right|right|correct) )+\\$?\\d+$",!0,!1,!1)
if(a4.b.test(a7)&&a5.fk(n,b0.mt(a9))===Math.abs(a9.a))return!0
a4=B.b("^(?:everyone|everybody|each of us|we each|we all|we) (?:paid|pays|put in|owes?|chipped in)\\b.*\\$?\\d+(?: each| per person| per head)?$",!0,!1,!1)
if(a4.b.test(a7)){a4=B.b("\\b(?:everyone|everybody|each)\\b",!0,!1,!1)
a4=a4.b.test(a7)}else a4=!1
if(a4){k=a5.fk(n,b0.mt(a9))
if(k<Math.abs(a9.a))return b1.$2(B.d([a9],x.R),new A.bJN(k))}a4=B.b("^(?:(?:per|a|each) (?:person|head)|each|apiece)\\b.* \\$?\\d+(?: of us| people)$",!0,!1,!1)
if(a4.b.test(a7)){j=n.e
if(j==null)j=0
if(j<2||j>30)return!1
return b1.$2(B.d([a9],x.R),new A.bJO(j))}a4=B.b("^(?:(?:add|put) )?\\$?\\d+ (?:more |extra )?(?:to|on|on top of|for) (?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)$|^(?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)(?: (?:was|were|is|are|cost|costs))? \\$?\\d+ (?:more|extra|more expensive|higher)$",!0,!1,!1)
w=a4.b.test(a7)
a4=B.b("^(?:take|knock) \\$?\\d+ (?:off|from)(?: of)? (?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)$|^(?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)(?: (?:was|were|is|are|cost|costs))? \\$?\\d+ (?:less|cheaper|lower)$",!0,!1,!1)
i=a4.b.test(a7)
if(w||i){k=a5.fk(n,D.ct)
if(i&&C.b.B(l,new A.bJB(k)))return!1
return b1.$2(l,new A.bJC(w,k))}a4=B.b("^(?:(?:there|we) (?:were|are) )?\\$?\\d+ of us\\b.*\\b(?:split|shared?|each|evenly|equally)\\b",!0,!1,!1)
if(a4.b.test(a7)){j=n.e
if(j==null)j=0
if(j<2||j>30)return!1
return b1.$2(B.d([a9],x.R),new A.bJD(j))}h=B.b("^(?:split|divide|share) (.+?) (?:(?:by|in|into|between|among) \\$?(\\d+)(?: ways| people)?|\\$?(\\d+) ways)$",!0,!1,!1).q(a7)
if(h!=null){v=a3.$1(h.b[1])
j=n.e
if(j==null)j=0
if(v==null||j<2||j>30)return!1
return b1.$2(B.d([v],x.R),new A.bJE(j))}g=B.b("^(.+?) with (?:the )?tip(?: was| is)? \\$?\\d+$",!0,!1,!1).q(a7)
if(g!=null){v=a3.$1(g.b[1])
if(v==null)return!1
k=a5.fk(n,b0.mt(v))
f=Math.abs(v.a)
if(k<=f||k>f*1.6)return!1
return b1.$2(B.d([v],x.R),new A.bJF(k,f))}k=a5.fk(n,D.ct)
e=B.b("^(?:(?:i|we|they) )?(?:got |get )?\\$?\\d+ back (?:from|on|for) (.+)$|^(.+?) (?:refunded|gave)(?: me)? \\$?\\d+(?: back)?$|^(?:take|knock|deduct) \\$?\\d+ (?:off|from)(?: of)? (.+)$|^(.+?) (?:minus|less) \\$?\\d+$|^(.+?) (?:was|is|were) \\$?\\d+ (?:less|cheaper)$",!0,!1,!1).q(a7)
d=B.b("^(?:add|put) (?:a |another |an extra )?\\$?\\d+ (?:more )?(?:(?:as a )?tip )?(?:to|on|on top of) (.+)$|^(.+?) plus \\$?\\d+$|^(.+?) (?:was|is|were) \\$?\\d+ (?:more|more expensive)$",!0,!1,!1).q(a7)
a4=e==null
a0=a4?d:e
if(a0==null)return!1
t=B.d([],x.q)
for(a1=a0.b,a2=1;a2<=a1.length-1;++a2)t.push(a1[a2])
v=a3.$1(B.a3(new B.i9(t,x.X)))
if(v!=null)a4=!a4&&k>=Math.abs(v.a)
else a4=!0
if(a4)return!1
return b1.$2(B.d([v],x.R),new A.bJG(a7,k,e))},
eeg(a1,a2,a3,a4,a5,a6,a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=B.b("^(?:both(?: of them)?|all(?: of (?:them|it|that))?|everything)(?: (?:is|are|was|were|as|for|count as|under|in))? ([a-z][a-z &]+)$",!0,!1,!1).q(a2)
if(a0==null)w=null
else{v=a1.a.gja()
u=a0.b[1]
u.toString
w=v.nC(u)}if(w!=null)return a7.$2(new B.o(a4,new A.bKl(),B.A(a4).i("o<1>")),new A.bKm(w))
if(B.b("^(?:the )?same(?: (?:amount|price|thing|again))?(?: again)? (?:at|for|on|with) (.+)$",!0,!1,!1).q(a2)!=null){t=C.b.hZ(a3.a,new A.bKn())
v=B.d([],x.U)
for(u=a3.a,u=B.bf(u,t+1,null,B.A(u).c),s=u.$ti,u=new B.b2(u,u.gt(0),s.i("b2<aN.E>")),s=s.i("aN.E");u.k();){r=u.d
if(r==null)r=s.a(r)
if(r.a===D.am)v.push(r)}q=a1.a.pw(v)
w=q.a
p=q.b
if(p.length!==0)v=!(a5.x!=null&&a5.w!=null)
else v=!1
if(v){o=a5.aX()
o.db=null
o.c=p
o.y=null
o.as=q.c
if(w!=null)o.fE(w.a)
else o.b=null
a1.f.push(o)
return!0}}v=B.b("\\bsame (?:price|amount|as (?:before|today))(?: again)?$",!0,!1,!1)
if(v.b.test(a2)){v=a6.t0(a2)
o=v==null?null:B.aD(v.a)
v=B.x(a3.a,x.F)
n=new A.qn(v)
v=a1.d
A.a3d(n,v,!1)
u=n.a
m=B.a3(new B.o(u,new A.bKr(),B.A(u).i("o<1>")))
if(o!=null&&m!=null){u=o.aX()
u.db=null
u.p9(m.w,v)
a1.f.push(u)
return!0}}v=B.b("^(?:(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))? (?:pays|paid|paying|covering|is paying|are paying|will pay|covers|covered|is covering|will cover|picks up|picked up|treated me to|takes|is taking)(?: for)?(?: (?:that|it|all of it|all of that|everything|the lot|the whole thing|the bill|them|those|both))?(?: for me)?|(?:(?:it|that|this|they|both)(?:'s| is| was| goes| went|'re| are| were)? )?(?:on|(?:paid|covered|paid for) by|being paid by) (?:(?:my|the|our) )?(?:company|boss|work|office|employer|firm|landlord|landlady|insurance|insurer|house|parents|mum|mom|dad|mother|father|sister|brother|girlfriend|boyfriend|wife|husband|partner|friend|roommate|flatmate|grandma|grandpa|aunt|uncle|family)|(?:(?:it|that|this)(?:'s| is| was) )?(?!(?:it|that|this) )[a-z]+'s treat)$",!0,!1,!1)
l=v.b.test(a2)
v=B.b("^(?:i )?(?:sent|returned|took) (?:it|that|them)(?: back)?$",!0,!1,!1)
if(v.b.test(a2))v=!(a5.x!=null&&a5.w!=null)
else v=!1
if(v)return a7.$2(B.d([a5],x.R),new A.bKs())
if(l)v=!(a5.x!=null&&a5.w!=null)
else v=!1
if(v){v=B.b("\\b(?:everything|both|them|those|they|the lot)\\b",!0,!1,!1)
v=v.b.test(a2)?new B.o(a4,new A.bKt(),B.A(a4).i("o<1>")):B.d([a5],x.R)
return a7.$2(v,new A.bKu())}k=B.b("^(.+?) (?:is |was |were |got )?(?:being )?(?:paid|paid for|covered) by (?:(?:my|the|our) )?(?:company|boss|work|office|employer|firm|landlord|landlady|insurance|insurer|house|parents|mum|mom|dad|mother|father|sister|brother|girlfriend|boyfriend|wife|husband|partner|friend|roommate|flatmate|grandma|grandpa|aunt|uncle|family)$",!0,!1,!1).q(a2)
if(k!=null){v=k.b[1]
v.toString
j=a6.t0(v)
if(j!=null&&j.b==="ref")return a7.$2(j.a,new A.bKv())}i=B.b("^(?!(?:i|we|you|it|that|this|they|and) )(?:(?:my|the|our) )?[a-z][^ ]* (?:pays|paid|is paying|will pay|covers|covered|is covering|got)(?: for)? (?:the |that |my )*(.+)$",!0,!1,!1).q(a2)
if(i!=null){v=i.b[1]
v.toString
j=a6.t0(v)
if(j!=null&&j.b==="ref")return a7.$2(j.a,new A.bKw())}v=a4.length
if(v<2)return!1
h=a4[v-2]
v=B.b("^(?:that one |that |same |it )?(?:too|also|as well)$",!0,!1,!1)
if(v.b.test(a2)&&h.z!=null&&C.b.gG(a4).z==null)return a7.$2(B.d([C.b.gG(a4)],x.R),new A.bKx(h))
g=B.b("^(?:(?:put|add|book|lump|count|log) (?:them|those|these|it|that|all|everything)(?: all)? together|(?:combine|merge|sum up) (?:them|those|these|it|that|all|everything)(?: all)?)(?: (?:as|into) (?:one )?(.+))?$",!0,!1,!1).q(a2)
if(g!=null&&C.b.aQ(a4,new A.bKy())){f=C.b.cd(a4,0,new A.bKo(),x.S)
v=g.b[1]
if(v==null)v=""
return a7.$2(a4,new A.bKp(a4,f,C.c.F(v,B.b("^(?:one |the |a )?(?:entry|booking|expense|purchase|amount)$",!0,!1,!1),"")))}v=!1
if(!(a5.x!=null&&a5.w!=null)){u=B.b("^(?:(?:it|that)(?:'s| was| is) |(?:swap|switch) (?:them|those|the)(?: two| amounts)?|i (?:mixed|got) (?:them|those) (?:mixed )?up)?(?:the )?(?:(?:other way (?:a)?round|reversed?|vice versa|swapped|mixed up))?$",!0,!1,!1)
if(u.b.test(a2)){v=B.b("round|revers|versa|swap|switch|mix",!0,!1,!1)
v=v.b.test(a2)}}if(v){e=a4[a4.length-2]
d=C.b.gG(a4)
v=e.a
u=d.a
return a7.$2(B.d([e,d],x.R),new A.bKq(e,Math.abs(u),Math.abs(v)))}return!1},
eei(d,e){var w,v,u=new A.bL3(),t=new A.bL4(d,e)
e.bY(B.b("(?<![^ ])(?:(\\$?\\d+) (?:, )?(?:instead of|on sale from|reduced from|down from|marked down from) \\$?\\d+)(?![^ ])",!0,!1,!1),new A.bKS())
e.bY(B.b("(?<![^ ])(?:(\\$?\\d+) (?:, )?(?:including|incl|inclusive of) (?:the |a )?(?:bottle )?(?:deposit|tax|vat|shipping|delivery|bags?|service)(?: of)? \\$?\\d+)(?![^ ])",!0,!1,!1),new A.bKT())
e.bY(B.b("(?<![^ ])(?:(\\$?\\d+) (?:times|x) (\\d{1,2})(?= [a-z]|$))(?![^ ])",!0,!1,!1),new A.bKU(u,t))
e.bY(B.b("(?<![^ ])(?:(\\$?\\d+) (minus|less|plus) (\\d{1,2}) percent(?: (?:tip|off|discount))?)(?![^ ])",!0,!1,!1),new A.bKW(t,u))
e.bY(B.b("(?<![^ ])(?:(\\$?\\d+) (?:minus|less) (?:the |a )?(?:(?:bottle )?(?:deposit|discount|coupon|voucher) )?(\\$?\\d+)(?: (?:for )?(?:the )?(?:bottle )?(?:deposit|discount|coupon|voucher|refund))?)(?![^ ])",!0,!1,!1),new A.bKX(t,d,u))
e.bY(B.b("(?<![^ ])(?:(\\$?\\d+) (?:per person|per head|a head|each|apiece) (?:for|times) (\\d{1,2})(?: (?:people|persons|of us|adults|kids|friends))?)(?![^ ])",!0,!1,!1),new A.bKY(u,t))
e.bY(B.b("(?<![^ ])(?:(\\$?\\d+) (?:per|a|an|each|every) (km|kilometer|kilometre|mile|litre|liter|gallon|night|hour|day|kilo)(?: (?:,|for|and|times|at|it was))* (\\d{1,3}) (?:km|kilometer|kilometre|mile|litre|liter|gallon|night|hour|day|kilo)s?)(?![^ ])",!0,!1,!1),new A.bKZ(u,d))
e.bY(B.b("(?<![^ ])(?:(\\d{1,2}) ((?:[a-z][^ ]* ){1,4})at (\\$?\\d+)(?: each)?)(?![^ ])",!0,!1,!1),new A.bL_(u,t))
w=e.a
if(new B.o(w,new A.bL0(),B.A(w).i("o<1>")).gt(0)===2){w=B.b("\\bfor (?:everyone|everybody|all of us|us all|the (?:whole )?(?:group|table))\\b",!0,!1,!1)
v=e.gc5()
w=w.b.test(v)}else w=!1
if(w){w={}
w.a=null
e.bY(B.b("(?<![^ ])(?:(?:(?:,|and|but|so|then) )*(?:i|i'm|i am|we|we're|they|they'll|[a-z][^ ]*)(?: (?:will|get|getting|gets|give|gives|gave|pay|pays|paid|owe|owes|send|sends|sent))+(?: me)?(?: back)? (\\$?\\d+)(?: back)?)(?![^ ])",!0,!1,!1),new A.bL1(w))
w=w.a
if(w!=null){e.bY(B.b("(?<![^ ])(?:\\$?\\d+)(?![^ ])",!0,!1,!1),new A.bL2(t,d,w,u))
e.bY(B.b("(?<![^ ])(?:(?:i paid )?for (?:everyone|everybody|all of us|us all|the (?:whole )?(?:group|table)))(?![^ ])",!0,!1,!1),new A.bKV())}}},
e6S(d,e){var w=x.N,v=x.v
return new A.H0(d,e,B.D(w,x.B),B.d([],x.s),C.j,B.D(w,v),B.D(w,v))},
lw(d){return d.length===0?d:d[0].toUpperCase()+C.c.a8(d,1)},
e6U(d){var w,v,u,t,s,r=A.d1(d)
A.a3d(r,new B.a_(Date.now(),0,!1),!1)
w=A.GV(A.dj(r.a),r.a)
if(w!=null)return B.d([C.c.F(w.c,B.b("^(?:the|a|an|my) ",!0,!1,!1),"")],x.s)
v=B.d([],x.s)
for(u=A.v9(r.a),t=u.length,s=0;s<u.length;u.length===t||(0,B.p)(u),++s)v.push(u[s].c)
return B.bf(v,0,B.d_(3,"count",x.S),x.N).dE(0)},
e6V(d){var w=A.d1(d).a,v=A.GV(A.dj(w),w),u=v==null?null:B.a3(v.e.a)
return u==null?"":$.AK().h(0,u).a},
d0Q(d,e){if(e!=null&&A.xW(e.b)===A.xW(d.c))return""
return A.lw(B.C(d.d,"_"," "))},
v9(d){var w,v,u,t,s,r=B.d([],x.U)
for(w=d.length,v=0;v<d.length;d.length===w||(0,B.p)(d),++v){u=d[v]
if(u.a===D.am){t=u.c
s=$.jd().j(0,t)
t=!s&&t.length>1&&t!=="percent"}else t=!1
if(t)r.push(u)}return r},
e6T(d){var w=B.A(d).i("o<1>")
w=B.Jv(new B.o(d,new A.aJo(),w),3,w.i("v.E"))
w=B.iu(w,new A.aJp(),B.G(w).i("v.E"),x.N).aa(0," ")
return A.lw(B.C(w,"_"," "))},
asc:function asc(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=$
_.f=h
_.r=i
_.x=_.w=null
_.y=!1},
c9o:function c9o(d){this.a=d},
c9m:function c9m(d){this.a=d},
c9n:function c9n(){},
c9p:function c9p(){},
c9i:function c9i(d){this.a=d},
c9j:function c9j(){},
c9h:function c9h(d,e){this.a=d
this.b=e},
c9f:function c9f(){},
c9k:function c9k(){},
c9l:function c9l(d){this.a=d},
c9g:function c9g(d){this.a=d},
caa:function caa(d){this.a=d},
cab:function cab(){},
ca_:function ca_(d){this.a=d},
ca0:function ca0(){},
ca4:function ca4(){},
ca6:function ca6(){},
ca7:function ca7(){},
c84:function c84(){},
c85:function c85(){},
cad:function cad(){},
cae:function cae(){},
caf:function caf(){},
cag:function cag(){},
cah:function cah(d){this.a=d},
c6W:function c6W(){},
c6X:function c6X(){},
c8e:function c8e(){},
c8f:function c8f(){},
c8c:function c8c(){},
c8g:function c8g(){},
c8i:function c8i(d){this.a=d},
c8j:function c8j(){},
c8k:function c8k(){},
c8l:function c8l(d){this.a=d},
c87:function c87(){},
c88:function c88(){},
c89:function c89(){},
c8a:function c8a(){},
c8b:function c8b(){},
c8M:function c8M(d,e,f){this.a=d
this.b=e
this.c=f},
c8K:function c8K(d){this.a=d},
c9a:function c9a(d){this.a=d},
c98:function c98(){},
c99:function c99(){},
c9b:function c9b(){},
c9c:function c9c(d){this.a=d},
c97:function c97(){},
c9d:function c9d(){},
c9e:function c9e(){},
c8x:function c8x(){},
c8y:function c8y(){},
c8q:function c8q(){},
c8r:function c8r(){},
c8z:function c8z(){},
c8G:function c8G(){},
c8I:function c8I(){},
c8t:function c8t(){},
c8v:function c8v(d,e,f){this.a=d
this.b=e
this.c=f},
c8w:function c8w(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
c8A:function c8A(d){this.a=d},
c8B:function c8B(){},
c8C:function c8C(){},
c7X:function c7X(){},
c7Y:function c7Y(){},
c7W:function c7W(){},
c7Z:function c7Z(){},
c7V:function c7V(){},
c8_:function c8_(){},
c7U:function c7U(){},
c7d:function c7d(d){this.a=d},
c7e:function c7e(){},
c7f:function c7f(d){this.a=d},
c7q:function c7q(){},
c7r:function c7r(){},
c7s:function c7s(){},
c7t:function c7t(){},
c7v:function c7v(d){this.a=d},
c7c:function c7c(){},
c7u:function c7u(){},
c7w:function c7w(){},
c8X:function c8X(){},
c8Y:function c8Y(){},
c8Z:function c8Z(){},
c9_:function c9_(){},
c7_:function c7_(d){this.a=d},
c70:function c70(){},
c71:function c71(){},
c73:function c73(){},
c74:function c74(d){this.a=d},
c86:function c86(){},
c9C:function c9C(){},
c9D:function c9D(){},
c9E:function c9E(){},
c9r:function c9r(d){this.a=d},
c9s:function c9s(d){this.a=d},
c9t:function c9t(){},
c9A:function c9A(){},
c9B:function c9B(){},
c9u:function c9u(){},
c9v:function c9v(){},
c9w:function c9w(){},
c9x:function c9x(){},
c9y:function c9y(){},
c9z:function c9z(){},
c9q:function c9q(d){this.a=d},
c7b:function c7b(d){this.a=d},
c7F:function c7F(){},
c7G:function c7G(){},
c7H:function c7H(){},
c7M:function c7M(){},
c7N:function c7N(){},
c7O:function c7O(){},
c7P:function c7P(d){this.a=d},
c7Q:function c7Q(){},
c9I:function c9I(){},
c9J:function c9J(){},
c8V:function c8V(){},
c9V:function c9V(d){this.a=d},
c9W:function c9W(d,e,f){this.a=d
this.b=e
this.c=f},
c9Y:function c9Y(d){this.a=d},
c9K:function c9K(){},
c9L:function c9L(d){this.a=d},
c9M:function c9M(d){this.a=d},
c9N:function c9N(d){this.a=d},
c9O:function c9O(d){this.a=d},
kF:function kF(d,e){this.a=d
this.b=e},
zO:function zO(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=$},
bHy:function bHy(){},
bGW:function bGW(){},
bGX:function bGX(d){this.a=d},
bGY:function bGY(){},
bGZ:function bGZ(){},
bH_:function bH_(d){this.a=d},
bH0:function bH0(){},
bHc:function bHc(){},
bHd:function bHd(){},
bHe:function bHe(){},
bHp:function bHp(){},
bHq:function bHq(){},
bHr:function bHr(){},
bHs:function bHs(){},
bHt:function bHt(d){this.a=d},
bHu:function bHu(d){this.a=d},
bHv:function bHv(d){this.a=d},
bHw:function bHw(){},
bHf:function bHf(){},
bGV:function bGV(){},
bGz:function bGz(){},
bGA:function bGA(){},
bGB:function bGB(){},
bGL:function bGL(){},
bGM:function bGM(){},
bGN:function bGN(){},
bGO:function bGO(){},
bGP:function bGP(){},
bGQ:function bGQ(){},
bGR:function bGR(){},
bH8:function bH8(){},
bH9:function bH9(){},
bJQ:function bJQ(){},
bJR:function bJR(d){this.a=d},
bJS:function bJS(){},
bK2:function bK2(){},
bKa:function bKa(){},
bKi:function bKi(d){this.a=d},
bKk:function bKk(){},
bKh:function bKh(d,e){this.a=d
this.b=e},
bKb:function bKb(){},
bKc:function bKc(d){this.a=d},
bKj:function bKj(d,e,f){this.a=d
this.b=e
this.c=f},
bKd:function bKd(d){this.a=d},
bKe:function bKe(d,e,f){this.a=d
this.b=e
this.c=f},
bKf:function bKf(d){this.a=d},
bKg:function bKg(d){this.a=d},
bJT:function bJT(){},
bJU:function bJU(d){this.a=d},
bJV:function bJV(d){this.a=d},
bJW:function bJW(d){this.a=d},
bJX:function bJX(d){this.a=d},
bJY:function bJY(d,e){this.a=d
this.b=e},
bJZ:function bJZ(d,e,f){this.a=d
this.b=e
this.c=f},
bK_:function bK_(d){this.a=d},
bK0:function bK0(d){this.a=d},
bK1:function bK1(d){this.a=d},
bK3:function bK3(d){this.a=d},
bK4:function bK4(d){this.a=d},
bK5:function bK5(d,e,f){this.a=d
this.b=e
this.c=f},
bK6:function bK6(d,e,f){this.a=d
this.b=e
this.c=f},
bK7:function bK7(d){this.a=d},
bK8:function bK8(d){this.a=d},
bK9:function bK9(d,e,f){this.a=d
this.b=e
this.c=f},
bKM:function bKM(d){this.a=d},
bKE:function bKE(d,e){this.a=d
this.b=e},
bKC:function bKC(){},
bKD:function bKD(d,e){this.a=d
this.b=e},
bKF:function bKF(d,e){this.a=d
this.b=e},
bKB:function bKB(d){this.a=d},
bKG:function bKG(){},
bKH:function bKH(){},
bKI:function bKI(d){this.a=d},
bKJ:function bKJ(){},
bKK:function bKK(d){this.a=d},
bKA:function bKA(d){this.a=d},
bKL:function bKL(){},
bKz:function bKz(){},
bJP:function bJP(d){this.a=d},
bJy:function bJy(){},
bJz:function bJz(){},
bJA:function bJA(){},
bJH:function bJH(d,e,f){this.a=d
this.b=e
this.c=f},
bJI:function bJI(d,e,f){this.a=d
this.b=e
this.c=f},
bJJ:function bJJ(d,e,f){this.a=d
this.b=e
this.c=f},
bJK:function bJK(d,e,f){this.a=d
this.b=e
this.c=f},
bJL:function bJL(){},
bJM:function bJM(){},
bJN:function bJN(d){this.a=d},
bJO:function bJO(d){this.a=d},
bJB:function bJB(d){this.a=d},
bJC:function bJC(d,e){this.a=d
this.b=e},
bJD:function bJD(d){this.a=d},
bJE:function bJE(d){this.a=d},
bJF:function bJF(d,e){this.a=d
this.b=e},
bJG:function bJG(d,e,f){this.a=d
this.b=e
this.c=f},
bKl:function bKl(){},
bKm:function bKm(d){this.a=d},
bKn:function bKn(){},
bKr:function bKr(){},
bKs:function bKs(){},
bKt:function bKt(){},
bKu:function bKu(){},
bKv:function bKv(){},
bKw:function bKw(){},
bKx:function bKx(d){this.a=d},
bKy:function bKy(){},
bKo:function bKo(){},
bKp:function bKp(d,e,f){this.a=d
this.b=e
this.c=f},
bKq:function bKq(d,e,f){this.a=d
this.b=e
this.c=f},
bL3:function bL3(){},
bL4:function bL4(d,e){this.a=d
this.b=e},
bL5:function bL5(){},
bKS:function bKS(){},
bKT:function bKT(){},
bKU:function bKU(d,e){this.a=d
this.b=e},
bKW:function bKW(d,e){this.a=d
this.b=e},
bKX:function bKX(d,e,f){this.a=d
this.b=e
this.c=f},
bKR:function bKR(){},
bKY:function bKY(d,e){this.a=d
this.b=e},
bKQ:function bKQ(){},
bKZ:function bKZ(d,e){this.a=d
this.b=e},
bKP:function bKP(){},
bL_:function bL_(d,e){this.a=d
this.b=e},
bKO:function bKO(){},
bL0:function bL0(){},
bL1:function bL1(d){this.a=d},
bKN:function bKN(){},
bL2:function bL2(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bKV:function bKV(){},
H0:function H0(d,e,f,g,h,i,j){var _=this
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
aJz:function aJz(){},
aJA:function aJA(){},
aJG:function aJG(){},
aJt:function aJt(d){this.a=d},
aJu:function aJu(d,e){this.a=d
this.b=e},
aJr:function aJr(d){this.a=d},
aJq:function aJq(d){this.a=d},
aJs:function aJs(){},
aJB:function aJB(){},
aJC:function aJC(){},
aJv:function aJv(){},
aJH:function aJH(){},
aJI:function aJI(){},
aJE:function aJE(d){this.a=d},
aJF:function aJF(d,e){this.a=d
this.b=e},
aJD:function aJD(){},
aJw:function aJw(){},
aJx:function aJx(){},
aJy:function aJy(d){this.a=d},
aJo:function aJo(){},
aJp:function aJp(){},
bWv(d,e){var w,v,u=A.dj(A.d1(d).a),t=A.dj(A.d1(e).a),s=B.b("\\b(?:bottles|cans|empties)\\b",!1,!1,!1)
if(s.b.test(e))return!0
if(t.length===0||u.length===0)return!0
s=B.H(x.N)
for(w=u.length,v=0;v<u.length;u.length===w||(0,B.p)(u),++v)s.C(0,u[v].e.a)
if(!C.b.B(t,new A.bWw(s)))s=s.j(0,"home")&&C.b.B(t,new A.bWx())
else s=!0
return s},
eeK(d){var w=B.b("\\d",!1,!1,!1)
return w.b.test(d)&&C.b.B(A.dj(A.d1(d).a),new A.bWs())},
diR(d){var w
if(d==null)w=null
else if(d.e&&d.a<0){w=d.c
if(w.length===0)w=d.r}else w=""
return w},
eeM(d,e){var w,v,u,t=B.C(d.toLowerCase(),"\u2019","'")
if(t.length<=80){w=B.b("\\d",!1,!1,!1)
w=w.b.test(t)}else w=!0
if(w)return!1
w=$.d9C()
if(w.b.test(t)){if(e!=null){w=B.b("\\b(?:the|my|a|of)\\W*$",!1,!1,!1)
w=w.b.test(t)}else w=!0
return w}w=$.dJC()
if(w.b.test(t))return e!=null
w=$.d9B()
if(w.b.test(t)){w=$.az5()
w=w.b.test(t)}else w=!0
if(w)return!1
v=A.d3R(t)
u=A.diR(e)
w=!1
if(v!=null)if(A.dj(A.d1(v).a).length!==0)w=u==null||u.length===0||!A.bWv(u,v)
return w},
eeL(d,e){var w=d.toLowerCase(),v=e.toLowerCase(),u=$.d9C()
if(u.b.test(w))return A.eeK(v)?null:d+" "+e
u=B.b("\\b(?:to|the|my|from|for|and|a)\\W*$",!1,!1,!1)
if(!u.b.test(w)){u=B.b("^\\W*(?:to|from|and (?:got|they)|they|got)\\b",!1,!1,!1)
u=u.b.test(v)}else u=!0
if(u)return d+" "+e
u=B.b("\\d",!1,!1,!1)
if(u.b.test(v)){u=B.b("(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)",!1,!1,!1)
u=A.dj(A.d1(B.C(v,u," ")).a).length!==0}else u=!0
if(u)return null
return d+", "+e},
diS(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=null,g=B.C(d.toLowerCase(),"\u2019","'")
if(g.length>160)return h
w=$.dJz().q(g).b[0]
v=w.length
if(v!==0){u=A.diS(C.c.a8(g,v))
return u==null?h:w+u}t=$.d3S
if(t==="")t=h
v=!1
if($.diT){s=$.az4()
if(s.b.test(g)){v=$.az5()
v=!v.b.test(g)}}if(v){r=$.dJy().q(g)
if(r!=null)return"minus "+B.e(r.b[1])}v=B.b("\\d",!1,!1,!1)
if(!v.b.test(g))return h
v=$.dJH()
s=C.c.F(g,v," ")
q=B.b("\\byet\\b(?=.*\\d)",!1,!1,!1)
p=C.c.F(s,q,C.c.j(g,v)?" ":"yet")
for(v=$.dJG(),o=0;o<39;++o){s={}
q=v[o]
s.a=null
s.a=q.b
n=$.dJD()
if(B.ew(p,n,0))break
p=B.AC(p,q.a,new A.bXm(s),0)}if(p!==g){v=B.b("\\s+",!1,!1,!1)
return C.c.W(B.C(p,v," "))}v=$.dJx()
if(v.b.test(p))return h
v=t!=null
s=!1
if(v)if(t.length!==0){s=B.b("\\b(?:bottles|cans|empties)\\b",!1,!1,!1)
s=s.b.test(p)}if(s)return h
m=$.dJB().q(p)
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
return B.e(v[1])+C.h.ar(s-q,2)}for(s=$.dJF(),o=0;o<51;++o){q=s[o]
r=q.a.q(p)
if(r!=null){n=$.az5()
n=n.b.test(p)}else n=!0
if(n)continue
u=q.b.$1(r)
if(u.length!==0&&u!==r.b[0])return u}l=C.c.c0(p,B.b("(?<=\\d),? (?:and|then|also|plus) (?=(?:i |we )?(?:then )?[a-z])|(?<=\\d), (?!minus|less|after|but)(?=(?:i |we )?[a-z])",!1,!1,!1))
s=l.length
if(s>1&&s<5&&C.b.aQ(l,new A.bXn())){for(k=1;k<l.length;++k){v=B.b("^(?:the|my) ",!1,!1,!1)
s=l[k]
if(v.b.test(s)&&A.aoJ(l[k])==null&&A.aoJ(l[k-1])!=null)l[k]="returned "+l[k]}v=B.d([],x.u)
for(s=l.length,o=0;o<l.length;l.length===s||(0,B.p)(l),++o)v.push(A.aoJ(l[o])!=null)
for(k=1;k<l.length;++k){if(v[k]){s=k-1
s=!v[s]&&A.bWv(l[s],l[k])}else s=!1
if(s)return h}v=B.d([],x.s)
for(s=l.length,o=0;o<l.length;l.length===s||(0,B.p)(l),++o){j=l[o]
q=A.aoJ(j)
v.push(q==null?j:q)}return C.b.aa(v,", ")===C.b.aa(l,", ")?h:C.b.aa(v,", ")}i=A.aoJ(p)
if(i!=null&&v&&A.bWv(t,i))return h
return i},
aoJ(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=$.az5(),h=B.b("\\b(?:didn't|did not|never) (?:fit|arrive|arrived|come|came|work|show up|showed up|like|suit)\\b",!1,!1,!1)
h=B.C(d,h," ")
if(i.b.test(h))return j
i=$.d9B()
w=i.b.test(d)
i=$.dJI()
v=i.b.test(d)
i=$.dJt()
u=i.b.test(d)
i=!w
if(i)h=!(v&&u)
else h=!1
if(h)return j
h=!1
if(i){t=B.b("\\b(?:fee|bill|payment due|charged)\\b",!1,!1,!1)
if(t.b.test(d)){h=B.b("\\bback\\b|refund|reimburs",!1,!1,!1)
h=!h.b.test(d)}}if(h)return j
h=!1
if(i){i=B.b("\\bgot \\D?\\d",!1,!1,!1)
if(i.b.test(d)){i=B.b("\\bback\\b|refund|reimburs|return",!1,!1,!1)
i=!i.b.test(d)}else i=h}else i=h
if(i)return j
i=B.b("\\breturns? (?:shipping|postage|label|fee|ticket|flight|trip|train|bus|journey|fare|ferry)\\b|\\bway back\\b",!1,!1,!1)
if(i.b.test(d)){i=B.b("\\d.*\\d",!1,!1,!1)
i=!i.b.test(d)}else i=!1
if(i)return j
d=C.c.A(C.c.F(C.c.F(d,B.b("\\b(?:one|two|three|four|\\d) (?:of|out of) (?:the |my )?(?:two|three|four|five|\\d) (?=[a-z])",!1,!1,!1),""),B.b("\\b(?:free return|free shipping|shipping was free|return was free)\\b",!1,!1,!1),""),$.dJv(),new A.bWt())
i=new A.bWu()
s=$.dJE().q(d)
h=!1
if(s!=null){t=$.az4()
r=s.b[0]
r.toString
h=t.b.test(r)
q=s}else q=j
if(h){h=q.b
i=i.$1(h[1])
t=h[3]
t.toString
p=i*(100-B.as(t,j))/100
o=C.c.di(d,h.index,q.gbn()," ")}else{n=$.dJA().q(d)
h=!1
if(n!=null){h=$.az4()
t=n.b
r=t[3]
m=t[5]
h=h.b.test(B.e(r)+" "+B.e(m))&&i.$1(t[4])<i.$1(t[1])
q=n}else q=j
if(h){h=q.b
p=i.$1(h[1])-i.$1(h[4])
o=C.c.di(d,h.index,q.gbn()," "+B.e(h[2])+" ")}else{h=$.d_7().b6(0,d)
l=B.x(h,B.G(h).i("v.E"))
if(l.length!==1)return j
q=C.b.gX(l)
h=q.b
t=h.index
if(A.dj(A.d1(C.c.R(d,0,t)).a).length!==0&&A.dj(A.d1(C.c.a8(d,q.gbn())).a).length!==0)return j
p=i.$1(h[0])
o=C.c.di(d,t,q.gbn()," ")
if(p===C.h.hM(p)){i=h[0]
i.toString
i=!C.c.j(i,".")}else i=!1
if(i){k=A.d3R(o)
return k==null?j:"refund "+k+" "+B.e(h[0])}}}k=A.d3R(o)
return k==null?j:"refund "+k+" "+C.h.ar(p,2)},
d3R(d){var w,v=$.dJu(),u=v.q(d),t=u==null?null:u.b[0]
if(t==null)t=""
v=B.C(d,v," ")
u=$.dJJ()
v=B.C(v,u," ")
u=B.b("[^a-z&' -]",!1,!1,!1)
v=B.C(v,u," ")
u=B.b("\\s+",!1,!1,!1)
w=C.c.W(B.C(v,u," "))
return w.split(" ").length>5?null:C.c.W(w+" "+t)},
eeN(d){var w,v=null,u=$.dJO().b6(0,d),t=B.x(u,B.G(u).i("v.E"))
if(t.length===1){u=$.dJN()
u=u.b.test(d)}else u=!1
if(u)return C.b.gX(t).b[0]
if(t.length===1){u=$.dJM()
u=u.b.test(d)}else u=!0
if(u)return v
u=$.dJL().q(d)
if(u==null)w=v
else{u=u.b[1]
w=u==null?v:u.toLowerCase()}if(w!=null&&$.FG().ad(w))return v
u=$.dJP()
if(!u.b.test(d)&&A.dj(A.d1(d).a).length!==0)return v
return A.diV(C.c.di(d,C.b.gX(t).b.index,C.b.gX(t).gbn()," "))?C.b.gX(t).b[0]:v},
diV(d){var w,v,u,t,s,r=B.d([],x.s)
for(w=B.b("[a-z'\u2019]+",!1,!1,!1).b6(0,d),w=new B.dE(w.a,w.b,w.c),v=x.d;w.k();){u=w.d
t=(u==null?v.a(u):u).b[0].toLowerCase()
r.push(B.C(t,"\u2019","'"))}w=r.length
if(w===0)return!1
s=w>1&&D.eUj.j(0,r[1])?1:0
r=B.bf(r,s,null,x.N)
w=$.dJQ()
return r.aQ(0,w.gb8(w))},
ef0(d){var w,v,u,t,s,r,q=d.b,p=q[1]
p.toString
w=C.c.c0(p,B.b("\\s*,\\s*(?:and )?|\\s+and\\s+",!1,!1,!1))
p=x.s
v=B.d([],p)
u=B.b("[$\xa3\u20ac]?\\d+(?:\\.\\d+)?",!1,!1,!1)
t=q[2]
t.toString
t=u.b6(0,t)
t=new B.dE(t.a,t.b,t.c)
u=x.d
while(t.k()){s=t.d
r=(s==null?u.a(s):s).b[0]
r.toString
v.push(r)}if(w.length<v.length)w=B.d(C.b.aa(w," ").split(" "),p)
if(w.length===2){u=B.b("\\d \\d",!1,!1,!1)
t=q[2]
t.toString
u=u.b.test(t)}else u=!1
if(u){q=q[0]
q.toString
return q}if(w.length!==v.length||!C.b.aQ(w,A.eop())){q=q[0]
q.toString
return q}q=B.d([],p)
for(p=B.bl(w,0,x.N),u=J.a0(p.a),p=p.b,t=new B.bR(u,p);t.k();){r=t.c
r=r>=0?new B.c(p+r,u.gu()):B.a5(B.aW())
q.push(r.b+" "+v[r.a])}return C.b.aa(q,", ")},
dj4(d){var w,v=d.b,u=v[2].toLowerCase(),t=D.XD.h(0,C.c.R(u,0,2))
if(t==null){w=D.XD.h(0,u[0])
w.toString
t=w}v=D.dMX.h(0,v[1].toLowerCase())
return(v==null?1:v)/t},
ef1(d,e){var w,v=$.dLk().q(e)
if(v==null)w=null
else{v=v.b[1]
w=v==null?null:v.toLowerCase()}return w!=null&&!D.eRi.j(0,w)&&J.a49(d,new A.c0N(w))},
dj2(d,e){return C.b.B(d.a,new A.c0v(e))},
dj3(d){var w,v=d.toLowerCase()
A:{if("five"===v||"fiver"===v){w=5
break A}if("ten"===v||"tenner"===v){w=10
break A}if("twenty"===v){w=20
break A}if("fifty"===v){w=50
break A}if("hundred"===v){w=100
break A}w=A.bx(v)
break A}return w},
bx(d){var w=B.b("[^\\d.]",!1,!1,!1)
w=B.dn(B.C(d,w,""))
return w==null?0:w},
ef3(d,e){var w=new A.c1I(),v=new A.c1H(w),u=d+" "+e,t=$.d9J(),s=!1
if(t.b.test(u)){t=$.ln()
if(!t.b.test(u)){t=$.dLz()
if(!t.b.test(d)){t=B.b("^\\W*and\\b",!1,!1,!1)
t=t.b.test(e)}else t=!0}else t=s}else t=s
if(t)return!0
t=$.ln()
return t.b.test(u)&&J.q(v.$1(d),w.$1(d))&&J.q(v.$1(e),w.$1(e))&&A.ef4(d,e,u,w,v)},
ef4(d,e,f,g,h){var w=$.dN0()
if(w.b.test(d)){w=$.dNl()
w=!w.b.test(e)}else w=!1
$.un=w
try{w=J.q(h.$1(f),g.$1(f))
return!w}finally{$.un=!1}},
ef2(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=new A.c1G(),j=$.dKK().q(d)
if(j!=null){k=j.b[1]
k.toString
return k}w=$.dKI().q(d)
if(w!=null){v=B.b("each|apiece|head|person",!1,!1,!1)
u=w.b
t=u[5]
t.toString
if(!v.b.test(t)){v=B.b("\\b(?:each|all)\\b",!1,!1,!1)
t=u[2]
s=t
s.toString
t=C.c.a8(d,C.c.bq(d,s)+t.length)
r=v.b.test(t)}else r=!0
v=u[3]
if(v.toLowerCase()==="both")q=2
else{v=v
v.toString
q=A.iT(v)}v=u[4]
v.toString
v=A.bx(v)
return k.$2(w,v*(r?q:1))}p=$.dL7().q(d)
if(p!=null){v=p.b[2]
v.toString
return k.$2(p,A.bx(v)/2)}o=$.dLH().q(d)
if(o!=null){v=B.b(",|\\band\\b",!1,!1,!1)
u=o.b
t=u[3]
t.toString
q=v.b6(0,B.C(t,", and"," and")).gt(0)
v=u[4]
v.toString
return k.$2(o,A.bx(v)*(q+1))}n=$.dML().q(d)
if(n!=null){v=n.b
u=v[3]
if(u==null){v=v[4]
v.toString}else v=u
return k.$2(n,A.bx(v))}m=$.dKn().q(d)
if(m!=null){v=m.b[3]
v.toString
return k.$2(m,A.bx(v))}l=$.dKO().q(d)
if(l!=null){k=l.b
v=k[3]
v.toString
v=A.bx(v)
k=k[2]
k.toString
k=v<A.bx(k)}else k=!1
if(k){k=l.b
return B.e(k[1])+B.e(k[3])}return d},
dj6(d,e){var w,v,u,t,s=B.aD(d),r=s==null||!s.e?null:$.dMA().q(e)
if(r==null)return e
w=Math.abs(s.a)
v=r.b
u=v[2]
u.toString
t=B.as(u,null)*100
return C.e.S(w,100)===0&&t*2>=w&&t<=w*2&&w>=1e4?C.c.di(e,0,r.gbn(),B.e(v[1])+B.e(v[2])+".00"):e},
EE(d){var w,v,u,t,s,r,q
d=C.c.A(C.c.A(C.c.A(C.c.A(d,$.dNs(),new A.c0O()),$.dKa(),new A.c0P()),$.dK_(),new A.c0Q()),$.dKU(),new A.c0R())
w=$.un?null:A.diS(d)
if(w!=null)return w
v=$.un?null:A.EW(d)
u=A.dj5(v==null?d:v)
if(u!==d)return u
t=$.d7_().q(d)
s=t==null?null:t.b[0]
if(s==null)return u
r=C.c.a8(d,s.length)
q=A.dj5(r)
return q===r?u:s+q},
dj5(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=C.c.auA(C.c.A(C.c.A(C.c.A(C.c.A(C.c.F(C.c.A(C.c.A(C.c.F(C.c.A(C.c.F(C.c.F(C.c.A(C.c.A(C.c.A(C.c.F(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.F(C.c.A(C.c.F(C.c.F(C.c.A(A.dn3(d),$.dKt(),new A.c0S()),$.dKq(),""),$.dKb(),""),$.dK7(),new A.c0T()),$.dLy(),""),$.dNh(),new A.c0U()),$.dNk(),new A.c14()),$.dL5(),new A.c1f()),$.dLJ(),new A.c1q()),$.dMy(),new A.c1B()),$.dNc(),new A.c1C()),$.dMB(),new A.c1D()),$.dKg(),new A.c1E()),$.dKZ(),new A.c1F()),$.dNf(),new A.c0V()),$.dKM(),new A.c0W()),$.dLr(),""),$.dKc(),new A.c0X()),$.dN5(),new A.c0Y()),$.dNj(),new A.c0Z()),$.dLe(),""),$.dNg(),""),$.dKX(),new A.c1_()),$.dLh(),""),$.dMu(),new A.c10()),$.dNr(),new A.c11()),$.dLB(),"create it"),$.dKy(),new A.c12()),$.dMT(),new A.c13()),$.dM0(),new A.c15()),$.dNi(),new A.c16())),j=$.dKp().q(k)
if(j!=null){w=j.b[2]
if(w==null)w=""
k=B.C("make those "+w+" into one","  "," ")}k=C.c.A(k,$.dL0(),new A.c17())
v=$.dNG().q(k)
if(v!=null){w=v.b[1]
w.toString
w=A.dj(A.d1(w).a).length!==0}else w=!1
if(w){w=v.b
u=w[2]
u.toString
u=A.dj3(u)
t=w[3]
t.toString
s=u-A.bx(t)
if(s>0)k=B.e(w[1])+" "+C.h.ar(s,2)}r=$.dN2().q(k)
if(r!=null){w=r.b
u=w[1]
k=B.e(u)+" "+B.e(w[2])+", "+B.e(u)+" "+B.e(w[3])}q=$.dMC().q(k)
if(q!=null){w=q.b[3]
w.toString
w=A.dj(A.d1(w).a).length!==0}else w=!1
if(w){w=q.b
k=B.e(w[1])+", "+B.e(w[3])+" "+B.e(w[2])}p=$.dKB().q(k)
if(p!=null)k="for "+B.e(p.b[1])
w=C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.F(C.c.F(A.ef2(C.c.A(k,$.dKY(),new A.c18())),$.dLS(),""),$.dKT(),"on the 1st"),$.dMN(),new A.c19()),$.dMm(),new A.c1a()),$.dLj(),new A.c1b()),$.dMf(),new A.c1c()),$.dKz(),new A.c1d()),$.dLt(),new A.c1e()),$.dNH(),new A.c1g()),$.dMq(),new A.c1h()),$.dLW(),new A.c1i()),$.dNv(),new A.c1j()),$.dLD(),new A.c1k())
u=$.dLw()
w=C.c.A(C.c.A(C.c.A(B.aq(C.c.A(C.c.A(C.c.A(C.c.A(C.c.A(C.c.F(C.c.A(C.c.F(C.c.F(C.c.A(B.aq(C.c.F(C.c.F(C.c.A(B.C(w,u,""),$.dNA(),new A.c1l()),$.dK5(),""),$.dMs(),"gas "),$.dLT(),new A.c1m(),null),$.dLs(),new A.c1n()),$.dMV(),"split it "),$.dKh(),"between "),$.dMP(),new A.c1o()),$.dKN(),"split it in half"),$.dLg(),new A.c1p()),$.dLI(),A.eoq()),$.dKJ(),new A.c1r()),$.dK1(),new A.c1s()),$.dKr(),new A.c1t()),$.dL8(),new A.c1u(),null),$.dMU(),new A.c1v()),$.dNd(),new A.c1w()),$.dN9(),new A.c1x())
u=$.dNz()
w=B.C(w,u,"last Saturday")
u=$.dNy()
k=C.c.A(C.c.A(C.c.F(C.c.A(C.c.F(C.c.F(B.C(w,u,"weekly shop"),$.dKf(),"refund for bottles"),$.dLp(),"every month on the 31st"),$.dM8(),new A.c1y()),$.dKk(),"cashback"),$.dL3(),new A.c1z()),$.dMW(),new A.c1A())
if(!$.un)k=A.apF(k)
o=$.dLO().q(k)
if(o!=null){w=o.b
k=w[1]
if(k==null){w=w[2]
w.toString
k=w}}n=$.dKe().q(k)
if(n!=null){w=n.b
u=w[1]
k=B.e(u)+" "+B.e(w[2])+", "+B.e(u)+" "+B.e(w[3])}m=$.dMF().q(k)
if(m!=null){w=m.b[3]
w.toString
w=A.dj(A.d1(w).a).length!==0}else w=!1
if(w){w=m.b
u=w[1]
t=w[3]
l=w[2]
l.toString
if(w[4]==null)w=l
else w=C.h.ar(A.bx(l)/2,2)
k=B.e(u)+", "+B.e(t)+" "+w}return k},
apF(b4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=new A.c0M(),b3=$.dMd().q(b4)
if(b3==null)b3=$.dM3().q(b4)
if(b3!=null){w=b3.b[1]
w.toString
w=A.dj(A.d1(w).a).length!==0}else w=!1
if(w){w=b3.b
v=w[1]
v.toString
u=w[3]
u.toString
t=A.jw(v,u)
v=w[1]
v.toString
u=w[2]
u.toString
if(t<A.jw(v,u)){w=w[1]
w.toString
return b2.$2(w,t)}}s=$.dKH().q(b4)
if(s!=null){w=s.b[1]
w.toString
w=A.dj(A.d1(w).a).length!==0}else w=!1
if(w){w=s.b
v=w[1]
u=v
u.toString
v=v
v.toString
w=w[2]
w.toString
return b2.$2(u,A.jw(v,w)/2)}r=$.dMO().q(b4)
if(r!=null){w=r.b
v=w[1]
u=v
u.toString
v=v
v.toString
q=w[2]
q.toString
q=A.jw(v,q)
w=w[3]
w.toString
return b2.$2(u,q/A.iT(w))}p=$.dMj().q(b4)
if(p!=null){w=p.b
v=w[1]
u=v
u.toString
v=v
v.toString
q=w[2]
q.toString
q=A.jw(v,q)
w=w[3]
w.toString
return b2.$2(u,q*(100-A.apE(w))/100)}o=$.dMl().q(b4)
if(o!=null){w=o.b
v=w[1]
u=v
u.toString
v=v
v.toString
q=w[2]
q.toString
q=A.jw(v,q)
w=w[3]
w.toString
return b2.$2(u,q*(100+A.apE(w))/100)}n=$.dKj().q(b4)
if(n!=null){w=n.b
v=w[2]
v.toString
v=A.bx(v)
u=w[1]
u.toString
t=v-A.bx(u)
if(t>0){w=w[3]
w.toString
return b2.$2(w,t)}}m=$.dLb().q(b4)
if(m!=null){w=m.b
v=w[1]
v.toString
v=A.bx(v)
u=w[3]
u.toString
t=v-A.bx(u)
if(t>0){w=w[2]
w.toString
return b2.$2(w,t)}}l=$.dMb().q(b4)
if(l!=null){w=l.b
v=w[3]
v.toString
t=A.bx(v)
v=t>0?t:A.apE(v)
u=w[1]
u.toString
w=w[2]
w.toString
w=v>=A.jw(u,w)}else w=!1
if(w){w=l.b
v=w[1]
u=v
u.toString
v=v
v.toString
w=w[2]
w.toString
return b2.$2(u,A.jw(v,w))}k=$.dMM().q(b4)
if(k!=null){w=k.b
return B.e(w[1])+" "+B.e(w[2])}j=$.dL4().q(b4)
if(j!=null){w=j.b
v=w[1]
v.toString
v=A.bx(v)
u=w[2]
u.toString
t=v-A.bx(u)
if(t>0){w=w[3]
w.toString
return b2.$2(w,t)}}i=$.dKl().q(b4)
if(i!=null){w=i.b
v=w[1]
v.toString
v=A.bx(v)
u=w[3]
u.toString
t=v-A.bx(u)
if(t>0){w=w[2]
w.toString
return b2.$2(w,t)}}h=$.dMH().q(b4)
if(h!=null){w=h.b
return B.e(w[1])+" "+B.e(w[2])}g=$.dL9().q(b4)
if(g!=null){w=g.b
return"refund from "+B.e(w[2])+" "+B.e(w[1])}f=$.dMX().q(b4)
if(f!=null){w=f.b
v=w[2]
u=v
u.toString
v=v
v.toString
q=w[1]
q.toString
q=A.jw(v,q)
w=w[3]
w.toString
return b2.$2(u,q/A.iT(w))}e=$.dKV().q(b4)
if(e!=null){w=e.b
v=w[1]
v.toString
u=w[3]
u.toString
t=A.jw(v,u)
v=w[1]
v.toString
u=w[2]
u.toString
if(t<A.jw(v,u)){w=w[1]
w.toString
return b2.$2(w,t)}}d=$.dLa().q(b4)
if(d!=null){w=d.b
v=w[2]
u=v
u.toString
v=v
v.toString
w=w[1]
w.toString
return b2.$2(u,A.jw(v,w)/2)}a0=$.dM9().q(b4)
if(a0!=null){w=a0.b
v=w[1]
u=v
u.toString
v=v
v.toString
q=w[2]
q.toString
q=A.jw(v,q)
w=D.kL.h(0,w[3].toLowerCase())
w.toString
return b2.$2(u,q/w)}a1=$.dLX().q(b4)
if(a1!=null){w=a1.b
v=w[3]
v.toString
u=w[2]
u.toString
a2=A.jw(v,u)
u=w[3]
u.toString
w=w[1]
w.toString
return b2.$2(u,a2*(100-A.apE(w))/100)}a3=$.dLY().q(b4)
if(a3!=null){w=a3.b
v=w[2]
v.toString
u=w[3]
u.toString
a2=A.jw(v,u)
u=w[2]
u.toString
w=w[1]
w.toString
return b2.$2(u,a2*(100-A.apE(w))/100)}a4=$.dLU().q(b4)
if(a4!=null){w=a4.b
v=w[2]
v.toString
u=w[1]
u.toString
u=A.jw(v,u)
v=w[2]
v.toString
q=w[3]
q.toString
t=u-A.jw(v,q)
if(t>0){w=w[2]
w.toString
return b2.$2(w,t)}}for(w=$.dMe(),v=w.length,a5=0;a5<w.length;w.length===v||(0,B.p)(w),++a5){u=w[a5]
a6=u.a.q(b4)
if(a6==null)continue
a7=new A.c0L(a6)
q=a7.$1("n")
q.toString
a8=a7.$1("s")
a8.toString
a2=A.jw(q,a8)
if(a7.$1("v")==null)t=0
else{a8=a7.$1("v")
a8.toString
t=A.jw(q,a8)}if(a7.$1("k")==null)a9=0
else{a8=a7.$1("k")
a8.toString
b0=B.b_(a8,null)
a8=b0==null?D.Xx.h(0,a8.toLowerCase()):b0
a9=a8==null?0:a8}switch(u.b){case"part":u=t<a2?t:0
break
case"minus":u=a2-t
break
case"half":u=a2/2
break
case"div":u=a9>1?a2/a9:0
break
case"frac":u=D.kL.h(0,a7.$1("f").toLowerCase())
u.toString
u=a2/u
break
case"was":u=t>a2?a2:0
break
default:u=t>a2&&D.eTz.j(0,t)?a2:0
break}if(u>0)return b2.$2(q,u)}b1=$.dLV().q(b4)
if(b1!=null){w=b1.b[4]
w.toString
w=A.dj(A.d1(w).a).length===0}else w=!1
if(w){w=b1.b
v=w[1]
v.toString
u=w[2]
u.toString
u=A.jw(v,u)
v=w[1]
v.toString
q=w[3]
q.toString
t=u-A.jw(v,q)
if(t>0){w=w[1]
w.toString
return b2.$2(w,t)}}w=A.EW(b4)
return w==null?b4:w},
Zr(d){var w,v,u,t,s=B.H(x.V)
for(w=B.b("\\d+(?:\\.\\d+)?",!1,!1,!1).b6(0,d),w=new B.dE(w.a,w.b,w.c),v=x.d;w.k();){u=w.d
t=(u==null?v.a(u):u).b[0]
t.toString
s.D(0,B.cI(t))}return s},
c1J(d,e){var w,v,u,t,s,r,q=$.dJw()
if(q.b.test(d)){q=$.d_7()
q=q.b.test(e)&&A.dj(A.d1(e).a).length!==0}else q=!1
if(q)return!1
w=$.un
$.d49=$.un=!0
q=d+" "+e
v=A.EE(q)
u=A.apF(v)
t=A.apF(A.EE(d))
s=A.apF(A.EE(e))
$.un=w
$.d49=!1
if(u!==v&&u!==t+" "+e)return!0
if(A.efR(d,e))return!0
r=A.Zr(q)
return r.P4(A.Zr(t))&&r.P4(A.Zr(s))&&!r.P4(A.Zr(u))},
apE(d){var w=B.b_(d,null)
if(w==null)w=D.dOu.h(0,d.toLowerCase())
return w==null?0:w},
jw(d,e){var w=A.bx(e),v=A.dj(A.d1(d).a),u=B.b("^\\D*\\d{3,4}\\D*$",!1,!1,!1)
return u.b.test(e)&&v.length!==0&&w>C.b.gG(v).e.b*12?w/100:w},
eeZ(d){return A.dj(A.d1(d).a).length!==0},
ef_(l0,l1,l2,l3,l4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1,h2,h3,h4,h5,h6,h7,h8,h9,i0,i1,i2,i3,i4,i5,i6,i7,i8,i9,j0,j1,j2,j3,j4,j5,j6,j7,j8,j9,k0,k1,k2,k3,k4=null,k5="same again",k6="delete that",k7="swap them",k8=$.d9J().q(l3),k9=k8==null?k4:k8.b[1]
if(k9!=null){k8=C.c.c0(k9,B.b("\\s*,\\s*(?:and )?|\\s+and\\s+",!1,!1,!1))
w=B.A(k8).i("o<1>")
v=B.x(new B.o(k8,new A.c0w(),w),w.i("v.E"))
if(v.length>1){u=B.d([],x.R)
for(k8=v.length,w=x.a,t=l2,s=0;s<v.length;v.length===k8||(0,B.p)(v),++s,t=q){r=l1.b_(C.j,"create a category "+v[s],l4)
q=B.x(t,w)
p=r.b
C.b.C(q,p)
C.b.C(u,p)}l0.bQ=l0.bf=l0.bA=""
return new B.I(t,u,F.aQ)}}k8=B.d([],x.R)
for(w=J.aY(l2),q=w.gH(l2);q.k();){p=q.gu()
if(p.e)o=!(p.x!=null&&p.w!=null)&&!p.at
else o=!1
if(o)k8.push(p)}n=new A.c0K(l0,l2)
m=$.dMr().q(l3)
l=m==null?k4:l1.ra("move 1 to "+B.e(m.b[1]))
if(l!=null){q=w.b0(l2,new A.c0x())
k=B.aD(new B.o(q,new A.c0y(l),q.$ti.i("o<v.E>")))
if(k!=null){k8=m.b[2]
k8.toString
return n.$2(k,C.h.a4(A.bx(k8)*100))}}q=$.dLl()
if(q.b.test(l3)){j=B.aD(w.b0(l2,new A.c0A()))
if(j==null)return new B.I(l2,C.j,B.H(x.a))
j.e=!0
j.db=null
l0.bQ=l0.bf=l0.bA=""
return new B.I(l2,C.j,B.aM([j],x.a))}i=B.aD(l2)
h=B.aD(l0.np)
q=!1
if(i!=null)if(h!=null)if(i.e)if(h.e)if(w.gt(l2)===l0.np.length)if(i.a===h.a){p=i.c
o=h.c
if(p!==o)if(o.length!==0){p=B.b("\\d",!0,!1,!1)
o=l0.hG
if(!p.b.test(o)){q=$.dK6()
q=q.b.test(l3)}}}if(q){i.db=null
i.db=i.aX()
i.c=h.c
i.b=h.b
l0.bQ=l0.bf=l0.bA=""
return new B.I(l2,C.j,B.aM([i],x.a))}g=B.aD(l2)
q=!1
if(g!=null){if(g.e)q=!(g.x!=null&&g.w!=null)
k=g}else k=k4
if(q){f=$.dLq().q(l3)
if(f==null)f=$.d9F().q(l3)
if(f!=null){q=k.a
p=f.b[1]
p.toString
p=Math.abs(q)>A.bx(p)*100
q=p}else q=!1
if(q)l0.bR="minus "+B.e(f.b[1])
q=$.dN8().q(l3)
e=q==null?k4:q.b[1]
if(e!=null){q=$.dNm()
p=k.c
q=q.b.test(p)}else q=!1
if(q)l0.bR="and water bill "+e}q=$.dJZ().q(l3)
d=q==null?k4:q.b[1]
if(d!=null&&w.gaI(l2))l0.bR="make it "+d
q=$.dMZ()
if(q.b.test(l3)){q=B.aD(l2)
q=(q==null?k4:q.z)==null}else q=!1
if(q)l0.bR="monthly"
a0=B.aD(l2)
q=!1
if(a0!=null){if(a0.e)q=!(a0.x!=null&&a0.w!=null)
k=a0}else k=k4
if(q){a1=$.dKQ().q(l3)
q=$.dMg().q(l3)
a2=q==null?k4:q.b[1]
q=$.dJT().q(l3)
a3=q==null?k4:q.b[1]
a4=A.d1(l3).a
if(a4.length===1&&C.b.gX(a4).a===D.a3){q=C.b.gX(a4).e
if((q==null?0:q)>=100){q=C.b.gX(a4).e
q.toString
a5=q}else{q=C.b.gX(a4).d
a5=q}}else a5=0
a6=$.dK0().q(l3)
q=$.dKs().q(l3)
if(q==null)a7=k4
else{q=q.b[1]
a7=q==null?k4:q.toLowerCase()}q=$.dM2()
if(q.b.test(l3))l0.bR="twice"
q=$.dM_()
if(q.b.test(l3))l0.bR=k5
q=$.dMz().q(l3)
a8=q==null?k4:q.b[1]
if(a8!=null)l0.bR="another "+a8
if(a1!=null){q=a1.b
p=q[1]
if(p==null){q=q[2]
q.toString}else q=p
a9=C.h.a4(A.bx(q)*100)
q=Math.abs(k.a)
if(a9<q)return n.$2(k,q+a9)}q=$.d9N().q(l3)
b0=q==null?k4:q.b[1]
if(b0!=null&&A.bx(b0)*100>Math.abs(k.a))l0.bR="make it "+b0
q=$.dMx().q(l3)
b1=q==null?k4:q.b[1]
if(b1!=null&&k.a<0&&A.bx(b1)*100<Math.abs(k.a))l0.bR="minus "+b1
q=$.dMS().q(l3)
b2=q==null?k4:q.b[1]
if(b2!=null)return n.$2(k,Math.abs(k.a)*A.iT(b2))
b3=$.dMn().q(l3)
if(b3!=null){k8=b3.b
w=k8[1]
w.toString
w=A.iT(w)
k8=k8[2]
k8.toString
a9=w*C.h.a4(A.bx(k8)*100)
return a9===Math.abs(k.a)?new B.I(l2,C.j,B.H(x.a)):n.$2(k,a9)}b4=$.dMt().q(l3)
q=!1
if(b4!=null){p=b4.b
o=p[2]
o.toString
if(A.dj2(l1,o)){q=p[2]
q.toString
q=!C.c.ab(q,"saving")}b5=b4}else b5=k4
if(q){q=b5.b
l0.bR="another booking, "+B.e(q[2])+" "+B.e(q[1])}q=$.dN7().q(l3)
b6=q==null?k4:q.b[1]
if(b6!=null)l0.bR="delete "+b6
q=$.dLK().q(l3)
b7=q==null?k4:q.b[1]
if(b7!=null){q=A.dj2(l1,b7)
b8=b7}else{b8=k4
q=!1}if(q)l0.bR="put it under "+B.e(b8)
if(a2!=null&&A.bx(a2)*100<Math.abs(k.a))l0.bR="make it "+a2
if(a3!=null&&A.bx(a3)*150<Math.abs(k.a)){n.$2(k,C.h.a4(A.bx(a3)*100))
l0.bR="monthly"}q=!1
if(a6!=null)if(k.a>0){q=$.dLn()
p=l0.hG
q=q.b.test(p)&&!l0.ox}if(q){q=a6.b
l0.bR=B.e(q[1])+" gave me "+B.e(q[2])}if(C.e.S(a5,100)!==0){q=Math.abs(k.a)
q=C.e.S(q,100)===0&&C.e.a5(a5,100)===C.e.a5(q,100)}else q=!1
if(q)l0.bR="make it "+C.h.ar(a5/100,2)
q=$.dK4()
if(q.b.test(l3)&&w.gt(l2)>1&&l0.np.length===0)l0.bR="put it together"
q=$.dM6().q(l3)
b9=q==null?k4:q.b[1]
if(b9!=null&&C.c.bJ(k.c.toLowerCase()," bill")){k.db=null
k.db=k.aX()
k.c=A.lw(b9)
return new B.I(l2,C.j,B.aM([k],x.a))}if(!(a7!=null&&C.b.B(B.d(k.c.toLowerCase().split(" "),x.s),new A.c0B(a7)))){q=$.dL2()
q=q.b.test(l3)}else q=!0
if(q)return new B.I(l2,C.j,B.H(x.a))}c0=$.dMJ().q(l3)
if(c0!=null)l0.bR="scrap that, "+B.e(c0.b[1])
c1=$.d9H().q(l3)
if(c1!=null){q=c1.b
l0.bR=B.e(q[2])+" of that was "+B.e(q[1])}q=!1
if(w.gt(l2)>1)if(l0.np.length===0){q=$.d9O().q(l3)
q=(q==null?k4:q.b[1])!=null}if(q)l0.bR="all "+B.e($.d9O().q(l3).b[1])
if(w.gaI(l2)){q=$.dK9()
q=q.b.test(l3)}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dLd().q(l3)
c2=q==null?k4:q.b[1]
if(c2!=null&&w.gaI(l2))l0.bR="no "+c2
q=$.dKF()
if(q.b.test(l3)){q=$.d9E()
p=l0.hG
q=!q.b.test(p)}else q=!1
if(q)l0.bR=k6
q=$.dMk().q(l3)
c3=q==null?k4:q.b[1]
if(c3!=null){q=$.d9M()
p=l0.hG
q=q.b.test(p)}else q=!1
if(q)l0.bR=c3+" percent off"
q=$.d9M()
if(q.b.test(l3))return new B.I(l2,C.j,B.H(x.a))
c4=B.aD(l2)
if(c4!=null&&c4.e&&c4.x!=null&&c4.w!=null){q=$.dM4().q(l3)
c5=q==null?k4:q.b[1]
if(c5!=null)return n.$2(c4,C.h.a4(A.bx(c5)*100))
q=$.dMp().q(l3)
c6=q==null?k4:q.b[1]
if(c6!=null)return n.$2(c4,Math.abs(c4.a)+C.h.a4(A.bx(c6)*100))}if(k8.length===0)return k4
c7=C.b.gG(k8)
q=$.dKu()
if(q.b.test(l3)){q=B.d([],x.t)
for(p=B.b("\\d",!1,!1,!1).b6(0,l3),p=new B.dE(p.a,p.b,p.c),o=x.d;p.k();){b5=p.d
c8=(b5==null?o.a(b5):b5).b[0]
c8.toString
q.push(B.as(c8,k4))}if(B.bl(q,0,x.S).aQ(0,new A.c0C(q)))return new B.I(l2,C.j,B.H(x.a))}q=$.dN6()
if(q.b.test(l3)&&k8.length>1){k=k8[k8.length-2]
c9=Math.abs(k.a)-Math.abs(c7.a)
if(c9>0)return n.$2(k,c9)}q=$.dM5()
p=l0.hG
if(q.b.test(p)){q=$.d74()
q=q.b.test(l3)}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dND().q(l3)
d0=q==null?k4:q.b[1]
if(d0!=null&&C.h.a4(A.bx(d0)*100)===Math.abs(c7.a))return new B.I(l2,C.j,B.H(x.a))
q=$.dMv().q(l3)
d1=q==null?k4:q.b[1]
if(d1!=null)l0.bR="no it was "+d1
q=$.dK8().q(l3)
d2=q==null?k4:q.b[1]
if(d2!=null)l0.bR="put that in a new category "+d2
d3=$.dL6().q(l3)
if(d3!=null)if(d3.b[1]==null){q=B.b("already",!1,!1,!1)
q=q.b.test(l3)}else q=!0
else q=!1
if(q)l0.bR=k6
d4=$.dNo().q(l3)
if(d4!=null){q=d4.b
d5=q[2]
if(d5==null){p=q[3]
p.toString
d5=p}d6=q[1]
if(d6==null){q=q[4]
q.toString
d6=q}if(A.bx(d5)*100<Math.abs(c7.a))l0.bR=d5+" of that was "+d6}q=$.dKD().q(l3)
d7=q==null?k4:q.b[1]
if(d7!=null){q=B.b("\\b(?:back|return|refund)",!1,!1,!1)
q=q.b.test(l3)}else q=!1
if(q)l0.bR="minus "+d7
q=$.dKo().q(l3)
d8=q==null?k4:q.b[1]
if(d8!=null){q=B.b("^(?:that|it|this|the last one)$",!1,!1,!1)
l0.bR=q.b.test(d8)?k6:"delete "+d8}if(c7===w.gG(l2))for(q=$.dLv(),s=0;s<31;++s){p=q[s]
d9=p.b
b5=p.a.q(l3)
if(b5==null)continue
q=b5.b
if(q.length-1>0){p=q[1]
p.toString}else p=""
p=B.h9(d9,"{1}",p,0)
if(q.length-1>1){q=q[2]
q.toString}else q=""
l0.bR=B.h9(p,"{2}",q,0)
break}q=$.dLi().q(l3)
e0=q==null?k4:q.b[1]
if(!(C.b.B($.dKm(),new A.c0D(l3))&&l1.ra(l3)==null))q=e0!=null&&C.h.a4(A.bx(e0)*100)===Math.abs(c7.a)
else q=!0
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dLm()
if(!q.b.test(l3)){q=$.dNx()
if(q.b.test(l3)){q=$.dMh()
p=l0.hG
q=!q.b.test(p)}else q=!1}else q=!0
if(q)return new B.I(l2,C.j,B.H(x.a))
e1=$.dLA().q(l3)
e2=$.dNa().q(l3)
if(c7===w.gG(l2))q=(e1==null?e2:e1)!=null
else q=!1
if(q){if(e1!=null)e3=A.dj4(e1)
else{e2.toString
e3=1-A.dj4(e2)}if(e3>0&&e3<1)return n.$2(c7,C.h.a4(Math.abs(c7.a)*e3))}q=$.dLR().q(l3)
e4=q==null?k4:q.b[1]
if(e4!=null)l0.bR="add a note "+e4
q=$.dMG()
if(q.b.test(l3))l0.bR=k5
e5=new A.c0I(k8)
e6=$.dN_().q(l3)
e7=$.dLc().q(l0.hG)
q=!1
if(e6!=null)if(e7!=null){q=e6.b[1]
q.toString
q=C.h.a4(A.bx(q)*100)
p=e7.b[1]
p.toString
p=q*A.iT(p)===Math.abs(c7.a)
q=p}if(q)return new B.I(l2,C.j,B.H(x.a))
e8=$.dMR().q(l3)
if(e8!=null){q=e8.b[1]
q.toString
a9=C.h.a4(A.bx(q)*100)
if(a9>0&&a9<Math.abs(c7.a))return n.$2(c7,a9)}e9=$.d9G().q(l3)
if(e9!=null){q=e9.b[1]
q.toString
q=e5.$1(q)!=null}else q=!1
if(q)l0.bR="delete "+B.e(e9.b[1])
f0=$.dKW().q(l3)
if(f0!=null){q=f0.b[1]
q.toString
q=e5.$1(q)!=null}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
f1=$.dKx().q(l3)
if(f1!=null){q=f1.b[1]
q.toString
f2=e5.$1(q)
if(f2!=null){f2.db=null
f2.db=f2.aX()
k8=f2.d
f2.d=B.al(B.L(k8),B.U(k8),B.ac(k8)-1,0,0,0,0)
l0.bQ=l0.bf=l0.bA=""
return new B.I(l2,C.j,B.aM([f2],x.a))}}f3=$.dLG().q(l3)
if(f3!=null){q=f3.b
p=q[1]
p.toString
k=e5.$1(p)
p=q[3]
p.toString
a9=C.h.a4(A.bx(p)*100)
if(k!=null){p=k.a
q=q[2]
q.toString
q=Math.abs(p)===C.h.a4(A.bx(q)*100)}else q=!1
if(q)return n.$2(k,a9)}f4=$.dN1().q(l3)
if(f4!=null){q=f4.b
p=q[2]
p.toString
f5=new B.o(k8,new A.c0E(C.h.a4(A.bx(p)*100)),x.i)
if(f5.gt(0)===1){k8=f5.gX(0)
q=q[1]
q.toString
return n.$2(k8,C.h.a4(A.bx(q)*100))}}f6=$.dNq().q(l3)
if(f6!=null){q=f6.b
p=q[1]
p.toString
k=e5.$1(p)
if(k!=null){k8=q[2]
k8.toString
return n.$2(k,C.h.a4(A.bx(k8)*100))}}f7=$.dNb().q(l3)
if(f7!=null){q=f7.b
p=q[2]
p.toString
k=e5.$1(p)
if(k!=null){k8=k.a
q=q[1]
q.toString
return n.$2(k,Math.abs(k8)+C.h.a4(A.bx(q)*100))}}if(k8.length===2){q=$.dNu()
q=q.b.test(l3)}else q=!1
if(q)l0.bR=k7
f8=$.dKE().q(l3)
if(f8!=null){q=f8.b[1]
q.toString
q=e5.$1(q)!=null
b5=f8}else{b5=k4
q=!1}if(q)l0.bR="delete "+B.e(b5.b[1])
f9=$.dKC().q(l3)
q=!1
if(f9!=null){p=f9.b
o=p[1]
o.toString
if(e5.$1(o)!=null){q=p[2]
q.toString
q=A.dj(A.d1(q).a).length!==0}b5=f9}else b5=k4
if(q){q=b5.b
l0.bR="delete "+B.e(q[1])+", "+B.e(q[2])}q=$.dNw().q(l3)
g0=q==null?k4:q.b[1]
q=c7.db
g1=q==null?k4:Math.abs(q.a)
if(g0!=null&&g1!=null&&C.h.a4(g1/2)===Math.abs(c7.a))return n.$2(c7,C.h.a4(g1/A.iT(g0)))
g2=B.a3(new B.o(k8,new A.c0F(),x.i))
if(g2!=null){q=$.dJV()
q=q.b.test(l3)}else q=!1
if(q){for(w=k8.length,s=0;s<w;++s){k=k8[s]
k.b=g2.b
k.f=g2.f
k.as=null
k.y=g2.y}l0.bQ=l0.bf=l0.bA=""
return new B.I(l2,C.j,B.bv(k8,x.a))}g3=$.dLE().q(l3)
if(g3!=null){q=g3.b
p=q[1]
p.toString
k=e5.$1(p)
if(k!=null){p=k.a
o=q[3]
o.toString
o=Math.abs(p)===C.h.a4(A.bx(o)*100)
p=o}else p=!1
if(p){k8=q[2]
k8.toString
return n.$2(k,C.h.a4(A.bx(k8)*100))}}g4=$.dLF().q(l3)
if(g4!=null){q=g4.b
p=q[1]
p.toString
g5=e5.$1(p)
if(g5!=null){k8=g5.a
q=q[2]
q.toString
return n.$2(g5,Math.abs(k8)+C.h.a4(A.bx(q)*100))}}g6=$.dN3().q(l3)
if(g6!=null){q=g6.b
p=q[2]
p.toString
g7=e5.$1(p)
p=q[4]
p.toString
g8=e5.$1(p)
if(g7!=null&&g8!=null&&g7!==g8){k8=q[1]
k8.toString
n.$2(g7,C.h.a4(A.bx(k8)*100))
q=q[3]
q.toString
n.$2(g8,C.h.a4(A.bx(q)*100))
return new B.I(l2,C.j,B.aM([g7,g8],x.a))}}g9=$.dLC().q(l3)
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
return new B.I(l2,C.j,B.aM([g7,g8],x.a))}}h0=$.dLN().q(l3)
if(h0!=null){q=h0.b
p=q[1]
if(p==null)p=q[2]
q=p==null?q[3]:p
q.toString
if(e5.$1(q)!=null)l0.bR=k8.length===1?k6:"delete "+q}if(k8.length>1){q=$.dKd()
q=q.b.test(l3)}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dNn().q(l3)
h1=q==null?k4:q.b[1]
if(h1!=null)if(k8.length===1&&e5.$1(h1)!=null)l0.bR=k6
if(k8.length>1){h2=$.dLP().q(l3)
q=h2==null
h3=q?k4:h2.b[1]
if(h3==null)h3=q?k4:h2.b[2]
if(h3!=null&&e5.$1(h3)!=null)l0.bR="delete "+h3
f=$.dKP().q(l3)
if(f!=null){q=f.b[1]
q.toString
q=e5.$1(q)!=null}else q=!1
if(q){q=f.b
l0.bR="everything except "+B.e(q[1])+" was "+B.e(q[2])}h4=$.dKS().q(l3)
if(h4!=null&&C.b.gE(k8).c.length!==0)l0.bR=(C.b.gE(k8).c+" and "+c7.c+" "+B.e(h4.b[1])).toLowerCase()}h5=$.dNt().q(l3)
if(h5!=null){q=h5.b
p=q[1]
p.toString
h6=e5.$1(p)
if(h6!=null){p=q[2]
p.toString
p=A.dj(A.d1(p).a).length!==0
k=h6}else{k=k4
p=!1}if(p){k.db=null
k.db=k.aX()
k8=q[2]
k8.toString
k.c=A.lw(k8)
l0.bQ=l0.bf=l0.bA=""
return new B.I(l2,C.j,B.aM([k],x.a))}}b0=$.dLx().q(l3)
if(b0!=null){q=b0.b
p=q[1]
p.toString
g7=e5.$1(p)
q=q[2]
q.toString
g8=e5.$1(q)
if(g7!=null&&g8!=null&&g7!==g8&&g7.d.l(0,g8.d)){k8=g7.a
q=g8.a
w.V(l2,g8)
return n.$2(g7,Math.abs(k8)+Math.abs(q))}}h7=$.dNe().q(l3)
if(h7==null)h8=k4
else{q=h7.b
p=q[1]
if(p==null){q=q[2]
q.toString}else q=p
h8=e5.$1(q)}if(h8!=null)return n.$2(h8,Math.abs(h8.a)*2)
h9=$.dMw().q(l3)
if(h9==null)i0=k4
else{q=h9.b[1]
q.toString
i0=e5.$1(q)}if(i0!=null){i0.db=null
i0.db=i0.aX()
k8=h9.b[2]
k8.toString
i0.c=A.lw(k8)
l0.bQ=l0.bf=l0.bA=""
return new B.I(l2,C.j,B.aM([i0],x.a))}if(c7===w.gG(l2)){i1=Math.abs(c7.a)
q=$.dNJ()
if(q.b.test(l3)&&i1>=1000)return n.$2(c7,C.e.a5(i1,10))
q=$.dNI()
if(q.b.test(l3))return n.$2(c7,i1*10)
q=$.dNB()
if(q.b.test(l3))return n.$2(c7,i1*2)
q=$.dNF().q(l3)
d5=q==null?k4:q.b[1]
if(d5==null){q=$.dMQ().q(l3)
d5=q==null?k4:q.b[1]}a9=d5==null?0:C.h.a4(A.bx(d5)*100)
if(a9>i1&&a9<=i1*2)return n.$2(c7,a9)}i2=$.dNp().q(l3)
if(i2!=null){q=i2.b
p=q[1]
p.toString
p=e5.$1(p)
p=p==null?k4:Math.abs(p.a)
q=q[2]
q.toString
q=p===C.h.a4(A.bx(q)*100)}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dLL()
if(q.b.test(l3)){c7.db=null
c7.db=c7.aX()
c7.y=null
c7.Q=!1
c7.b=c7.as=null
l0.bQ=l0.bf=l0.bA=""
return new B.I(l2,C.j,B.aM([c7],x.a))}i3=$.dJY().q(l3)
if(i3!=null){q=x.X
l=B.a3(new B.o(new B.i9(w.jp(l2,new A.c0G(),x.T),q),new A.c0H(i3),q.i("o<v.E>")))
if(l!=null)l0.bR=B.e(i3.b[1])+" in a new category "+l}q=$.dL1().q(l3)
i4=q==null?k4:q.b[1]
if(i4!=null){a9=C.h.a4(A.bx(i4)*100)
i1=Math.abs(c7.a)
if(a9>i1&&a9<=i1*3/2)return n.$2(c7,a9)}q=$.dK2().q(l3)
i5=q==null?k4:q.b[1]
if(i5!=null){q=$.d9E()
p=l0.hG
q=q.b.test(p)}else q=!1
if(q)l0.bR="delete "+i5
q=$.dM7()
if(q.b.test(l3)){q=B.b("\\bhalf\\b",!1,!1,!1)
p=l0.hG
q=q.b.test(p)}else q=!1
if(q)return new B.I(l2,C.j,B.H(x.a))
q=$.dLf()
if(q.b.test(l3)&&k8.length>1)return new B.I(l2,C.j,B.H(x.a))
q=$.dLu().q(l3)
i6=q==null?k4:q.b[1]
if(i6!=null&&k8.length>1&&C.h.a4(A.bx(i6)*100)===C.b.cd(k8,0,new A.c0z(),x.S))return new B.I(l2,C.j,B.H(x.a))
q=$.dJX().q(l0.hG)
i7=q==null?k4:q.b[1]
if(i7!=null){q=$.dK3()
q=q.b.test(l3)}else q=!1
if(q)l0.bR=l3+" "+i7
q=$.dN4()
if(q.b.test(l3)&&k8.length>1)l0.bR=k7
k8=$.dKi().q(l3)
d6=k8==null?k4:k8.b[1]
if(d6!=null&&!c7.Q&&c7.y==null&&!C.c.ab(d6.toLowerCase(),"a ")){c7.db=null
c7.db=c7.aX()
c7.c=A.lw(d6)
l0.bQ=l0.bf=l0.bA=""
return new B.I(l2,C.j,B.aM([c7],x.a))}k8=$.dKv().q(l3)
i8=k8==null?k4:k8.b[1]
if(i8!=null)l0.bR="that was "+(C.c.ab(i8,"the ")?"on ":"")+i8
k8=$.dKw()
if(k8.b.test(l3)){i9=c7.d
c7.db=null
c7.db=c7.aX()
c7.d=B.al(B.L(i9),B.U(i9),B.ac(i9)-1,0,0,0,0)
l0.bQ=l0.bf=l0.bA=""
return new B.I(l2,C.j,B.aM([c7],x.a))}k8=$.dMo().q(l3)
j0=k8==null?k4:k8.b[1]
if(j0!=null)return n.$2(c7,Math.abs(c7.a)+C.h.a4(A.bx(j0)*100))
k8=$.dMc().q(l3)
k8=k8==null?k4:k8.b[1]
j1=A.iT(k8==null?"":k8)
if(j1>1)return n.$2(c7,Math.abs(c7.a)*j1)
k8=$.dNC()
if(k8.b.test(l3))return new B.I(l2,C.j,B.H(x.a))
k8=$.dKG()
if(k8.b.test(l3))l0.bR=k6
j2=$.dLo().q(l3)
if(j2!=null){k8=j2.b
q=k8[1]
l0.bR="minus "+B.e(q==null?k8[2]:q)}k8=$.dMK()
if(k8.b.test(l3))l0.bR="start over"
k8=$.dMa().q(l3)
j3=k8==null?k4:k8.b[1]
if(j3!=null){a9=C.h.a4(A.bx(j3)*100)
i1=Math.abs(c7.a)
if(C.e.S(i1,100)===0&&a9>i1&&a9<i1+100)return n.$2(c7,a9)}j4=$.dMI().q(l3)
k8=j4==null
j5=k8?k4:j4.b[1]
if(j5==null)j5=k8?k4:j4.b[2]
if(j5!=null)l0.bR="no it was "+j5
k8=$.dJU()
q=l0.hG
j6=k8.b.test(q)&&c7===w.gG(l2)?$.dMY().q(l3):k4
k8=$.dMi().q(l3)
if(k8==null)k8=j6
k8=k8==null?k4:k8.b[1]
j7=A.iT(k8==null?"":k8)
if(j7>1)return n.$2(c7,Math.abs(c7.a)*j7)
j8=$.dNE().q(l3)
if(j8!=null){k8=j8.b
w=k8[2]
if(w==null){k8=k8[3]
k8.toString}else k8=w
a9=C.h.a4(A.bx(k8)*100)
i1=Math.abs(c7.a)
if(a9>i1&&a9<i1*2)return n.$2(c7,a9)}j9=$.dLZ().q(l3)
if(j9!=null){k8=j9.b
l0.bR="plus "+B.e(k8[1])+" "+B.e(k8[2])}k8=$.dKR()
if(k8.b.test(l3)){a9=l0.jk
return a9>Math.abs(c7.a)?n.$2(c7,a9):new B.I(l2,C.j,B.H(x.a))}if(c7.z!=null){k8=$.dM1()
k8=k8.b.test(l3)}else k8=!1
if(k8)l0.bR="not monthly"
if(c7.z==null)k0=k4
else{k8=$.dL_().q(l3)
k0=k8==null?k4:k8.b[1]}if(k0!=null)return n.$2(c7,C.h.a4(A.bx(k0)*100))
k8=$.dLM()
if(k8.b.test(l3))return new B.I(l2,C.j,B.H(x.a))
k8=$.dKL().q(l3)
if(k8==null)k1=k4
else{k8=k8.b[1]
k1=k8==null?k4:k8.toLowerCase()}if(k1!=null){switch(k1){case"third":k8=3
break
case"quarter":k8=4
break
default:k8=2
break}return n.$2(c7,C.h.a4(Math.abs(c7.a)/k8))}k8=$.dMD().q(l3)
k2=k8==null?k4:k8.b[1]
if(k2!=null&&A.dj(A.d1(k2).a).length!==0)l0.bR=k2+" "+C.h.ar(Math.abs(c7.a)/100,2)
k3=$.dME().q(l3)
if(k3!=null){k8=k3.b[1]
k8.toString
k8=A.dj(A.d1(k8).a).length!==0}else k8=!1
if(k8){a9=C.h.ar(Math.abs(c7.a)/100,2)
k8=k3.b
w=k8[1]
k8=k8[2]==null?a9:C.h.ar(A.bx(a9)/2,2)
l0.bR=B.e(w)+" "+k8}return k4},
w(d){return B.b(d,!1,!1,!1)},
iT(d){var w=B.b_(d,null)
if(w==null)w=D.Xx.h(0,d.toLowerCase())
return w==null?0:w},
d3Z(d,e,f){var w,v,u,t,s,r,q=d.length
if(q===0||q+e.length>200)return!1
q=$.dOd()
if(q.b.test(e)){q=$.dOk()
q=q.b.test(d)}else q=!1
if(q)return!1
q=$.dPd()
if(q.b.test(e)){w=$.un
$.un=!0
v=A.apF(A.EE(d))
$.un=w
q=!A.Zr(d).P4(A.Zr(v))}else q=!1
if(q)return!1
q=C.c.W(d)
u=C.c.W(e)
t=q+" # "+u
if(f){s=$.dOf()
s=s.b.test(t)}else s=!1
if(s)return!0
if(C.b.B($.dP7(),new A.c2n(t))&&!A.efg(d,e))return!0
if(A.ef3(q,u))return!0
q=B.b("^\\W*(?:(?:i|we|and|but|then|so)\\W+)*(?:gave|paid|pay|handed|(?:got )?(?:another )?\\D?\\d\\S*(?: \\w+)? off|got \\D?\\d\\S* )",!1,!1,!1)
if(!q.b.test(e)&&A.c1J(d,e))return!0
q=$.q8()
if(!q.b.test(e))return!1
q=$.dOP().q(d)
r=q==null?null:q.b[1]
if(r!=null){q=B.b("\\b(?:and|other|today|back|third|second|fourth)\\b",!1,!1,!1)
q=q.b.test(r)&&A.dj(A.d1(r).a).length!==0}else q=!1
return q},
efg(d,e){var w,v,u=$.dP8()
if(u.b.test(d)){u=B.b("[a-z] (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$",!1,!1,!1)
u=!u.b.test(e)}else u=!0
if(u)return!1
w=A.dj(A.d1(d).a)
v=A.dj(A.d1(e).a)
return w.length!==0&&v.length!==0&&C.b.gE(C.b.gG(w).e.a)!==C.b.gE(C.b.gG(v).e.a)},
efe(d,e,f,g,h){var w,v,u,t,s,r,q,p=C.c.F(h,B.b("\\btwice\\b",!1,!1,!1),"2 times"),o=g.b,n=J.am(o)
if(n.gt(o)===1){w=$.d9V()
w=w.b.test(p)}else w=!1
if(w)d.lB=p
w=g.a
v=J.am(w)
if(v.gt(w)===f.length){u=$.dPg()
u=u.b.test(h)}else u=!1
if(u){u=B.bl(w,0,x.a)
t=B.G(u)
d.ns=new B.es(new B.o(u,new A.c2w(f),t.i("o<v.E>")),new A.c2x(),t.i("es<v.E,k>")).cd(0,-1,new A.c2y(),x.S)}u=!1
if(n.ga3(o)){t=g.c
if(t.gt(t)===1){t=$.a4_()
if(t.b.test(h)){u=$.q8()
u=!u.b.test(h)}}}if(u)d.dT=v.bq(w,g.c.gX(0))
if(n.gt(o)===1){o=$.dO6()
o=o.b.test(h)}else o=!1
if(o)d.kr=!0
s=d.eg
d.eg=""
if(s.length!==0){d.lA=s
return}o=!0
if(f.length!==0)if(!d.fn)if(v.gt(w)===f.length){n=$.dPj()
if(!n.b.test(h)){o=$.ayC()
o=o.b.test(h)||!e.f1(h)}}if(o)return
o=B.d([],x.t)
for(n=B.bl(w,0,x.a),u=J.a0(n.a),n=n.b,t=new B.bR(u,n);t.k();){r=t.c
r=r>=0?new B.c(n+r,u.gu()):B.a5(B.aW())
q=r.a
if(!A.Bx(r.b,f[q]))o.push(q)}n=o.length
if(n>1)return
n=n!==0&&f[C.b.gX(o)].c.length!==0&&v.h(w,C.b.gX(o)).c!==f[C.b.gX(o)].c&&v.h(w,C.b.gX(o)).a===f[C.b.gX(o)].a
d.nq=n
if(o.length!==0&&!n)return
d.lA=h
d.mL=f},
efb(d,e,f){var w,v,u,t,s,r,q,p,o,n,m=null,l=d.eZ.length===0?m:$.dPi().q(f)
if(l!=null){w=l.b
d.bR=B.e(w[1])+"."+B.e(w[2])}w=$.a4_()
if(w.b.test(f))return!1
v=$.dO1().q(f)
u=$.dO0().q(f)
w=v==null
t=w?m:v.b[1]
if(t==null)t=u==null?m:u.b[2]
if(t!=null){w=w?m:v.b[2]
if(w==null){w=u.b[1]
w.toString}s=A.d0R(e,w)
if(s.length<2)return!1
w=B.d([],x.s)
for(r=s.length,q=t+" ",p=0;p<s.length;s.length===r||(0,B.p)(s),++p)w.push(q+s[p])
d.eZ=w
d.bQ=d.bf=d.bA=""
return!0}w=$.d9P().q(f)
o=w==null?m:w.b[1]
if(o==null||!e.f1(o))return!1
n=C.c.F(d.bA,". ","")
if(d.eZ.length===0&&n.length===0)return!1
w=B.d([],x.s)
r=d.eZ
if(r.length===0)w.push(n)
else C.b.C(w,r)
w.push(o)
s=A.d0R(e,C.b.aa(w," and "))
if(s.length<2)return!1
d.eZ=s
d.bQ=d.bf=d.bA=""
return!0},
EF(d,e){var w,v=A.d1(e).a,u=B.a3(new B.o(v,new A.c1N(),B.A(v).i("o<1>")))
if(u==null)return 0
if(u.f)return u.d
w=u.e
if(w==null)w=0
if(w>99){v=Math.abs(d.a)
v=Math.abs(w-v)<Math.abs(w*100-v)}else v=!1
return v?w:w*100},
ef6(d5,d6,d7,d8,d9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3=null,d4=$.dOe().q(d8)
if((d4==null?d3:d4.b[5])!=null){w=new A.c28()
v=d4.b
u=v[1]
u.toString
u=w.$1(u)
t=v[3]
t.toString
s=u-w.$1(t)
if(s>0){d5.bR=B.e(v[5])+" "+C.h.ar(s,2)
return d3}}r=d5.oE
q=d5.nt
p=d5.hH
d5.oE=null
d5.nt=!1
d5.hH=""
w=J.aY(d7)
o=B.aD(w.b0(d7,new A.c1Q()))
if(o==null)return d3
if(r!=null&&r.a<w.gt(d7)){v=$.dOE()
if(v.b.test(d8)){n=w.h(d7,r.a)
n.bu(r.b)
d5.bQ=d5.bf=d5.bA=""
return new B.I(d7,C.j,B.aM([n],x.a))}v=$.dPt()
if(v.b.test(d8))return new B.I(d7,C.j,B.H(x.a))}m=$.dPu().q(d8)
if(m==null)m=$.dPa().q(d8)
l=$.dOu().q(d8)
k=m==null?l:m
if(k!=null){j=Math.abs(o.a)
v=k.b[1]
v.toString
s=A.EF(o,v)
if(s===j)return new B.I(d7,C.j,B.H(x.a))
if(s>0&&Math.abs(s-j)*2<=j){if(l!=null)d5.oE=new B.c(w.bq(d7,o),j)
o.db=null
o.db=o.aX()
o.bu(s)
d5.bQ=d5.bf=d5.bA=""
return new B.I(d7,C.j,B.aM([o],x.a))}}if(q){v=$.dOh()
v=v.b.test(d8)}else v=!1
if(v){d5.nt=!0
return new B.I(d7,C.j,B.H(x.a))}i=$.dOm().q(d8)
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
s=A.EF(o,v)}v=B.b("\\b(?:them|him|her|with|over|handed)\\b",!1,!1,!1)
g=v.b.test(d8)
v=o.a
u=g?1:1.35
if(s>Math.abs(v)*u&&C.e.S(s,500)===0){d5.nt=!0
d5.jk=s
d5.bQ=d5.bf=d5.bA=""
return new B.I(d7,C.j,B.H(x.a))}}f=d5.iV
v=!1
if(f!=null)if(d5.i5.length!==0)if(f<w.gt(d7))if(C.b.aQ(d5.i5,new A.c1R(d7))){v=$.d9W()
v=v.b.test(d8)}if(v){n=w.h(d7,f)
v=B.d([],x.R)
for(u=d5.i5,t=u.length,e=0;e<u.length;u.length===t||(0,B.p)(u),++e)v.push(w.h(d7,u[e]))
n.bu(C.b.cd(v,Math.abs(n.a),new A.c1S(),x.S))
for(w=v.length,e=0;e<w;++e){d=v[e]
d.db=null
d.e=!1}d5.i5=B.d([],x.t)
d5.iV=null
d5.ox=!1
d5.bQ=d5.bf=d5.bA=""
w=B.aM([n],x.a)
w.C(0,v)
return new B.I(d7,C.j,w)}a0=d5.dT
a1=d5.bv
a2=d5.dU
d5.dT=-1
d5.bv=!1
d5.dU=""
a3=$.dOA().q(d8)
if(a3!=null&&o===w.gG(d7)&&o.c.toLowerCase()===a3.b[1].toLowerCase()){v=a3.b[2]
v.toString
s=A.EF(o,v)
j=Math.abs(o.a)
if(s!==j&&Math.abs(s-j)*5<=j){o.db=null
o.db=o.aX()
o.bu(s)
d5.bQ=d5.bf=d5.bA=""
return new B.I(d7,C.j,B.aM([o],x.a))}}a4=d5.ij
d5.ij=""
if(a4.length!==0){s=$.d_9().q(d8)
if(s!=null){v=s.b[1]
v.toString
v=A.EF(o,v)<Math.abs(o.a)}else v=!1
if(v){d5.bQ=d5.bf=d5.bA=""
d5.bR=B.e(s.b[1])+" of that was "+a4
return d3}}v=$.dPm().q(d8)
a5=v==null?d3:v.b[1]
if(a5!=null&&d6.f1(a5)){d5.ij=a5
return new B.I(d7,C.j,B.H(x.a))}a6=d5.lB
d5.lB=""
a7=a6.length===0?d3:$.dOD().q(d8)
if(a7!=null){v=$.d9V().q(a6).b
u=v.index
v=v[1].length
t=a7.b[1]
t.toString
a8=C.c.di(a6,u,u+v,t)
s=E.pc(d6.b_(C.j,a8,d9).b)
if(s!=null){o.db=null
o.db=o.aX()
o.bu(Math.abs(s.a))
d5.lB=a8
d5.bQ=d5.bf=d5.bA=""
return new B.I(d7,C.j,B.aM([o],x.a))}}a9=$.dNW().q(d8)
if(a9!=null){v=a9.b
u=v[2]
u.toString
b0=d6.vA(u,"")
b1=v[1].toLowerCase()
if(b0!=null&&w.B(d7,new A.c20(b1))){v=B.d([],x.R)
for(w=w.gH(d7);w.k();){u=w.gu()
if(u.e)t=!(u.x!=null&&u.w!=null)&&!u.at&&u.c.toLowerCase()!==b1
else t=!1
if(t)v.push(u)}for(w=v.length,e=0;e<v.length;v.length===w||(0,B.p)(v),++e){n=v[e]
n.db=null
n.db=n.aX()
n.b=b0
n.y=null
n.f=n.Q=!1
n.as=null}d5.bQ=d5.bf=d5.bA=""
return new B.I(d7,C.j,B.bv(v,x.a))}}v=$.dNZ()
if(v.b.test(d8)){d5.bv=!0
return new B.I(d7,C.j,B.H(x.a))}if(a1){v=$.dOM()
v=v.b.test(d8)}else v=!1
if(v)return new B.I(d7,C.j,B.H(x.a))
b2=$.dNK().q(d8)
if(b2!=null){v=b2.b[1]
v.toString
s=A.EF(o,v)
b3=Math.abs(o.a)
if(s>0&&s<b3&&C.e.S(b3,s)===0&&C.e.f9(b3,s)<32)return new B.I(d7,C.j,B.H(x.a))}b4=$.dPk().q(d8)
if(b4!=null)d5.bR="rounded up to "+B.e(b4.b[1])
b5=new A.c1O(d7)
b6=new A.c1P(d5,d7)
if(a0<0||a0>=w.gt(d7))b7=d3
else{v=$.dNQ().q(d8)
b7=v==null?d3:v.b[1]}if(b7!=null){v=B.a3(d6.b_(C.j,"lunch 1 "+b7,d9).b)
b8=v==null?d3:v.d
if(b8!=null)return b6.$2(B.d([w.h(d7,a0)],x.R),new A.c21(b8))}b9=$.dOw().q(d8)
if(b9!=null){c0=w.b0(d7,new A.c22()).gt(0)
if(c0!==2)v=c0>2&&b9.b[1]!=="two"
else v=!0
if(v){d5.bQ=d5.bf=d5.bA=""
return d6.b_(d7,"put them together",d9)}}v=p.length!==0
if(v){c1=$.dOW().q(d8)
if(c1==null)b0=d3
else{u=c1.b[2]
u.toString
b0=d6.vA(C.c.F(u,B.b("^ (?:in|into|under|to) (?:the )?",!1,!1,!1),""),"")}if(b0!=null)return b6.$2(b5.$1(p),new A.c23(b0))
u=$.d9Q()
if(u.b.test(d8))return b6.$2(b5.$1(p),new A.c24())}u=$.dP2()
if(u.b.test(d8)){if(v)c2=b5.$1(p)
else{v=d5.m0
if(v.length===0){v=B.d([],x.R)
c2=v}else{v=A.dj8(v)
u=B.A(v).i("iJ<1,aP>")
v=B.x(new B.iJ(v,b5,u),u.i("v.E"))
c2=v}}if(J.aE(c2)!==0){d5.m0=""
return b6.$2(c2,new A.c25())}}v=$.a4_()
u=!1
if(!v.b.test(d8)){v=$.dOc()
if(v.b.test(d8)){v=$.dON()
if(!v.b.test(d8))if(d6.f1(d8)){v=$.dPe()
v=v.b.test(d8)}else v=!0
else v=u}else v=u}else v=u
if(v)return new B.I(d7,C.j,B.H(x.a))
c3=d5.fQ
d5.fQ=!1
if(c3){v=$.q8()
v=v.b.test(d8)}else v=!1
if(v){s=$.d_9().q(d8)
if(s!=null){v=s.b[1]
v.toString
c0=A.EF(o,v)
if(c0>0)return b6.$2(B.d([o],x.R),new A.c26(c0))}}v=$.dPn()
if(v.b.test(d8)){d5.fQ=!0
return new B.I(d7,C.j,B.H(x.a))}c4=new A.c29()
v=o.db
j=v==null?d3:Math.abs(v.a)
v=$.dO5().b
if(v.test(d8)&&j!=null&&j!==Math.abs(o.a)&&J.q(c4.$1(j),c4.$1(Math.abs(o.a))))return new B.I(d7,C.j,B.H(x.a))
if(v.test(d8)){d5.fQ=!0
c0=Math.abs(o.a)
f=C.e.a5(c0,100)
if(f<11||f>99||C.e.S(f,10)===0||C.e.S(f,11)===0)return new B.I(d7,C.j,B.H(x.a))
return b6.$2(B.d([o],x.R),new A.c27(f,c0))}v=$.dNU()
if(v.b.test(d8))return b6.$2(B.d([o],x.R),new A.c1T())
c5=$.dOF().q(d8)
if(c5!=null){v=c5.b[1]
v.toString
v=d6.vA(v,"")==o.b}else v=!1
if(v){v=c5.b[2]
v.toString
b0=d6.vA(v,"")
v=b0==null
if(!v&&b0!==o.b)return b6.$2(B.d([o],x.R),new A.c1U(b0))
if(v)return b6.$2(B.d([o],x.R),new A.c1V(c5))}v=$.dOR()
if(v.b.test(d8)){v=B.d([],x.R)
for(w=w.gH(d7);w.k();){u=w.gu()
if(u.e)t=!(u.x!=null&&u.w!=null)&&!u.at
else t=!1
if(t)v.push(u)}return b6.$2(v,new A.c1W())}c6=$.dP3().q(d8)
v=B.d([],x.R)
for(u=w.gH(d7);u.k();){t=u.gu()
if(t.e)c7=!(t.x!=null&&t.w!=null)&&!t.at
else c7=!1
if(c7)v.push(t)}u=!1
if(c6!=null)if(v.length===2)if(C.b.aQ(v,new A.c1X())){u=v[0]
t=u.c
c7=v[1]
u=t!==c7.c&&Math.abs(u.a)!==Math.abs(c7.a)}if(u){u=v[0].a
t=v[1].a
c7=c6.b
n=v[Math.abs(u)>Math.abs(t)===(c7[1]!=null)?0:1]
d8=C.c.di(d8,c7.index,c6.gbn(),"the "+n.c)
d5.bR=d8}c8=$.dPp().q(d8)
if(c8!=null){n=B.aD(w.b0(d7,new A.c1Y(c8)))
if(n!=null){d8=C.c.di(d8,c8.b.index,c8.gbn(),"the "+n.c)
d5.bR=d8}}v=$.dOb().q(d8)
if(v==null)c9=d3
else{v=v.b[1]
c9=v==null?d3:v.toLowerCase()}if(c9!=null){d0=w.dr(d7,new A.c1Z(c9))
v=B.d([],x.s)
u=w.dY(d7,d0<0?w.gt(d7):d0)
t=u.$ti
u=new B.b2(u,u.gt(0),t.i("b2<aN.E>"))
t=t.i("aN.E")
while(u.k()){c7=u.d
if(c7==null)c7=t.a(c7)
if(c7.e&&c7.c.length!==0)v.push(c7.c)}if(v.length===1)d5.hH=C.b.gX(v).toLowerCase()
if(v.length>1)d5.m0=C.b.aa(v," and ")
if(v.length!==0)return new B.I(d7,C.j,B.H(x.a))}d1=w.gt(d7)<2?d3:$.dOL().q(d8)
if(d1!=null){w=d1.b[1]
w.toString
d5.dU=w
return new B.I(d7,C.j,B.H(x.a))}v=$.dOK().q(d8)
if(v==null)d2=d3
else{v=v.b[1]
d2=v==null?d3:v.toLowerCase()}if(d2!=null&&w.B(d7,new A.c2_(d2))){if(a2.length!==0){d5.bR="the "+d2+" "+a2
return d3}d5.hH=d2}return d3},
eff(c6,c7,c8,c9,d0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=null,c5=$.dOC()
if(c5.b.test(c9))c6.bR="new category"
w=A.ef_(c6,c7,c8,c9,d0)
if(w!=null)return w
c5=x.R
v=B.d([],c5)
for(u=J.aY(c8),t=u.gH(c8);t.k();){s=t.gu()
if(s.e)r=!(s.x!=null&&s.w!=null)&&!s.at
else r=!1
if(r)v.push(s)}q=new A.c2B(v)
if(v.length!==0){p=$.dOj().q(c9)
if(p!=null){t=p.b
s=t[1]
o=("all "+B.e(s==null?t[2]:s)).toLowerCase()}else{t=$.dOi().q(c9)
if(t==null)o=c4
else{t=t.b[1]
t=t==null?c4:t.toLowerCase()
o=t}}if(o!=null){n=o==="both"?2:A.iT(C.b.gG(o.split(" ")))
m=n===0?v:B.bf(v,v.length-n,c4,x.a)
if(n<=v.length&&J.aE(m)>1){for(c5=J.a0(m);c5.k();){v=c5.gu()
v.db=null
v.db=v.aX()
u=v.a
t=Math.abs(C.h.a4(Math.abs(u)/2))
v.a=u<0?-t:t}c6.bQ=c6.bf=c6.bA=""
return new B.I(c8,C.j,B.bv(m,x.a))}}l=$.dO_().q(c9)
t=l==null
k=t?c4:l.b[1]
if(k==null)k=t?c4:l.b[2]
if(k!=null&&q.$1(k))c6.bR=k+" was "+B.e(l.b[3])
t=$.dOp().q(c9)
j=t==null?c4:t.b[1]
if(j!=null)c6.bR="that was "+C.b.gG(j.split(" "))+"'s treat"
i=$.dOI().q(c9)
if(i!=null){t=i.b
s=t[1]
s.toString
if(q.$1(s))c6.bR="delete "+B.e(t[1])
else{s=B.b("^(?:it|that|this)$",!1,!1,!1)
r=t[1]
r.toString
if(s.b.test(r))c6.bR="that was "+B.e(t[2])+"'s treat"}}h=$.dOv().q(c9)
if(h!=null){t=h.b[2]
t.toString
t=q.$1(t)}else t=!1
if(t){t=h.b
c6.bR="I meant "+B.e(t[1])+" instead of "+B.e(t[2])}t=$.dOt().q(c9)
g=t==null?c4:t.b[1]
if(g!=null)c6.bR="no it was "+g
f=$.dOS().q(c9)
t=f==null
e=t?c4:f.b[1]
if(e==null)e=t?c4:f.b[2]
if(e!=null&&q.$1(e))c6.bR="delete "+e
t=$.dNR().q(c9)
d=t==null?c4:t.b[1]
t=$.dP_().q(c6.hG)
a0=t==null?c4:t.b[1]
if(d!=null&&a0!=null)c6.bR=a0+" "+d
a1=C.b.gG(v)
a2=$.dP5().q(c9)
if(a2!=null&&a1===u.gG(c8)){v=a2.b[1]
v.toString
a3=A.EF(a1,v)
a4=Math.abs(a1.a)
if(a4>0&&a3>a4&&C.e.S(a3,a4)===0&&a3<=a4*6){a1.db=null
a1.db=a1.aX()
a1.bu(a3)
c6.bQ=c6.bf=c6.bA=""
return new B.I(c8,C.j,B.aM([a1],x.a))}}}a5=B.aD(c8)
v=!1
if(a5!=null)if(a5.e)if(a5.at)if(a5.y!=null){v=$.dOz()
v=v.b.test(c9)}if(v){a1=E.pc(c7.b_(C.j,c9,d0).b)
if(a1!=null)v=!(a1.x!=null&&a1.w!=null)&&a1.b==null&&a1.y==null&&a1.c.length!==0
else v=!1
if(v){a1.y=a5.y
c6.bQ=c6.bf=c6.bA=""
v=B.x(u.fC(c8,u.gt(c8)-1),x.a)
v.push(a1)
return new B.I(v,B.d([a1],c5),F.aQ)}}if(u.ga3(c8)){v=$.d9Y()
v=v.b.test(c9)}else v=!1
if(v)return new B.I(c8,C.j,B.H(x.a))
v=$.d9Y().q(c9)
if(v==null)a6=c4
else{v=v.b[1]
a6=v==null?c4:v.toLowerCase()}if(a6!=null&&u.B(c8,new A.c2z(a6)))c6.bR="delete "+a6
a7=c6.oD
c6.oD=-1
v=!1
if(a7>=0)if(a7<u.gt(c8)){v=$.q8()
v=v.b.test(c9)}if(v){a1=u.h(c8,a7)
a3=c7.b_(C.j,"lunch "+c9,d0).b
v=J.am(a3)
if(v.gt(a3)===1){a1.bu(Math.abs(v.gX(a3).a))
c6.bQ=c6.bf=c6.bA=""
return new B.I(c8,C.j,B.aM([a1],x.a))}}a8=$.dPf().q(c9)
if(a8!=null)c6.bR="the "+B.e(a8.b[1])+" one is wrong"
a9=$.dNX().q(c9)
if(a9!=null){v=a9.b
if(v[4]==null){t=v[3]
t.toString
b0=t}else{t=v[3]
t.toString
t=B.dn(t)
b0=C.h.ar((t==null?0:t)/100,2)}t=B.b("increase|raise",!1,!1,!1)
s=v[1]
s.toString
if(t.b.test(s)){v=v[2]
if(v==null)v="that"
v="add "+b0+" to "+v}else{v=v[2]
if(v==null)v="that"
v="take "+b0+" off "+v}c6.bR=v}b1=c6.oC
c6.oC=C.pX
v=$.dPo()
if(v.b.test(c9)){v=B.d([],x.u)
for(t=u.gH(c8);t.k();)v.push(t.gu().e)
c6.oC=v}v=$.dNV().q(c9)
if(v==null)b2=c4
else{v=v.b[1]
b2=v==null?c4:v.toLowerCase()}if(b1.length===u.gt(c8)&&b2!=null){v=x.a
t=B.H(v)
for(v=B.bl(c8,0,v),s=J.a0(v.a),v=v.b,r=new B.bR(s,v);r.k();){b3=r.c
b3=b3>=0?new B.c(v+b3,s.gu()):B.a5(B.aW())
a1=b3.b
if(b1[b3.a]&&!a1.e&&a1.c.toLowerCase()===b2)t.D(0,a1)}for(v=B.c6(t,t.r,t.$ti.c),s=v.$ti.c;v.k();){r=v.d
if(r==null)r=s.a(r)
r.e=!0
r.db=null}if(t.a!==0){c6.bQ=c6.bf=c6.bA=""
return new B.I(c8,C.j,t)}}b4=B.aD(u.b0(c8,new A.c2A()))
v=$.dP0().q(c9)
if(v==null)v=$.dO4().q(c9)
b5=v==null?c4:v.b[1]
b6=$.dOl().q(c9)
v=b4==null
if(!v&&b6!=null){t=b6.b
s=t[1]
s.toString
b7=c7.vA(s,"")
s=t[2]
s.toString
b8=c7.vA(s,"")
s=b7==null
if(!((!s||b8!=null)&&b7!=b8)){r=!1
if(s)if(b8==null){b3=t[1]
b3.toString
if(c7.f1(b3)){r=t[2]
r.toString
r=c7.f1(r)}}}else r=!0
if(r){o=Math.abs(b4.a)
b9=C.e.a5(o,2)
c0=b4.aX()
c0.db=null
c0.bu(b9)
v=b8==null
if(v){u=t[2]
u.toString
u=A.lw(u)}else u=""
c0.c=u
if(v)c0.b=null
else c0.fE(b8)
b4.db=null
b4.db=b4.aX()
b4.bu(o-b9)
if(s){b4.b=null
v=t[1]
v.toString
b4.c=A.lw(v)}else b4.fE(b7)
c6.bQ=c6.bf=c6.bA=""
v=x.a
u=B.x(c8,v)
u.push(c0)
return new B.I(u,B.d([c0],c5),B.aM([b4],v))}}t=b5==null
if(t){s=$.dNO().q(c9)
c1=s==null?c4:s.b[1]}else c1=b5
if(c1!=null)v=!t&&v
else v=!0
if(v)return c4
v=B.a3(c7.b_(C.j,"lunch 1 on "+c1,d0).b)
c2=v==null?c4:v.d
if(c2==null)return c4
if(!t){a1=b4.aX()
a1.db=null
a1.d=c2
c6.bQ=c6.bf=c6.bA=""
c6.oD=u.gt(c8)
v=x.a
u=B.x(c8,v)
u.push(a1)
return new B.I(u,B.d([a1],c5),B.H(v))}c5=B.d([],c5)
for(v=u.gH(c8);v.k();){u=v.gu()
if(u.e){t=u.d
t=B.L(t)===B.L(c2)&&B.U(t)===B.U(c2)&&B.ac(t)===B.ac(c2)}else t=!1
if(t)c5.push(u)}for(v=c5.length,c3=0;c3<c5.length;c5.length===v||(0,B.p)(c5),++c3){a1=c5[c3]
a1.db=null
a1.db=a1.aX()
a1.e=!1}c6.bQ=c6.bf=c6.bA=""
return new B.I(c8,C.j,B.bv(c5,x.a))},
efd(d,a0,a1,a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null
d.bR=C.c.A(a2,B.b("\\b(delete|remove) (?:all|everything) (?:but|apart from|besides)\\b",!1,!1,!1),new A.c2s())
w=$.dNT()
if(w.b.test(a2)){w=$.d9W()
w=!w.b.test(a2)}else w=!1
if(!w)if(J.dq(a1)){w=$.dNS()
w=w.b.test(a2)}else w=!1
else w=!0
if(w)return new B.I(a1,C.j,B.H(x.a))
w=$.ayD()
if(w.b.test(a2))return d.eZ.length===0?e:new B.I(a1,C.j,B.H(x.a))
w=J.aY(a1)
v=!1
if(w.B(a1,new A.c2t())){u=B.b("[$\xa3\u20ac]",!1,!1,!1)
if(!u.b.test(a2)){u=$.dNY()
if(u.b.test(a2)){v=B.b("\\bfloor\\W*$",!1,!1,!1)
v=v.b.test(a2)||!C.b.B(A.dj(A.d1(a2).a),new A.c2u())}}}if(v)return new B.I(a1,C.j,B.H(x.a))
t=A.ef6(d,a0,a1,a2,a3)
if(t!=null)return t
a2=d.bR
s=d.mM
d.mM=""
if(s.length!==0){v=B.b("^\\W*[a-z]",!1,!1,!1)
v=v.b.test(a2)}else v=!1
if(v){d.bR="of that "+s+" "+a2
return e}r=$.dO7().q(a2)
if(r!=null){w=r.b
v=w[2]
v.toString
d.mM=v
w=w[1]
w.toString
d.bR=w
return e}if(A.efb(d,a0,a2))return new B.I(a1,C.j,B.H(x.a))
q=A.eff(d,a0,a1,a2,a3)
if(q!=null)return q
p=d.oA
v=$.dO8()
d.oA=v.b.test(a2)
if(p){v=$.dOJ()
v=v.b.test(a2)}else v=!1
if(v)return new B.I(a1,C.j,B.H(x.a))
v=w.b0(a1,new A.c2v())
o=B.x(v,v.$ti.i("v.E"))
n=B.aD(o)
m=d.oB
v=$.dO3()
d.oB=v.b.test(a2)
l=d.nr
v=$.dNN().q(a2)
v=v==null?e:v.b[1]
d.nr=v==null?"":v
k=d.ns
d.ns=-1
j=$.dOO().q(a2)
if(j!=null&&k>=0&&k<w.gt(a1)){i=w.h(a1,k)
h=Math.abs(i.a)
switch(j.b[1].toLowerCase()){case"third":w=3
break
case"quarter":w=4
break
default:w=2
break}i.e=!0
i.db=null
i.bu(h-C.h.a4(h/w))
d.bQ=d.bf=d.bA=""
return new B.I(a1,C.j,B.aM([i],x.a))}w=n!=null
if(w){g=l.length===0?e:$.dNM().q(a2)
if(g!=null)d.bR="no, "+B.e(g.b[1])+" "+l+" ago"
v=$.dPs()
if(!v.b.test(a2)){v=$.dP1()
v=v.b.test(a2)}else v=!0
if(v){d.bQ=d.bf=d.bA=""
return new B.I(a1,C.j,B.H(x.a))}v=$.dPr()
if(v.b.test(a2))d.bR="add a note"
f=m?$.dO2().q(a2):e
if(f!=null)d.bR="no, on the "+B.e(f.b[1])}v=A.efa(d,a0,a1,a2,a3)
if(v==null)v=A.ef7(d,a0,a1,a2,a3)
if(v==null)v=A.ef5(d,a0,a1,o,a2,a3)
if(v==null)v=A.ef8(d,a0,a1,a2,a3)
if(v==null){if(w)w=n.x!=null&&n.w!=null
else w=!0
w=w?e:A.ef9(d,a0,a1,n,a2,a3)}else w=v
return w},
ef7(d,e,a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=d.jH
d.jH=null
w=d.lA
d.lA=""
v=$.dOZ()
if(v.b.test(a1)){d.jH=D.e9y
d.bQ=d.bf=d.bA=""
return new B.I(a0,C.j,B.H(x.a))}v=J.am(a0)
if(v.ga3(a0)&&f==null)return g
u=f!=null
if(u){t=$.dPq()
t=t.b.test(a1)}else t=!1
if(t){d.jH=f
return new B.I(a0,C.j,B.H(x.a))}if(u){s=f.a
w=f.b
v=$.d9R()
if(v.b.test(a1)){v=e.b_(C.j,w+" "+a1+" "+s,a2).b
if(J.dl(v)){d.bQ=d.bf=d.bA=""
u=x.a
t=B.x(a0,u)
C.b.C(t,v)
return new B.I(t,v,B.H(u))}return g}v=$.d_8().q(a1)
r=v==null?g:v.b[1]
if(r==null)r=a1
v=$.d72()
u=!0
if(!v.b.test("and "+r)){v=$.d9S()
if(!v.b.test(r)){v=B.b("^\\W*on the (?:\\d+(?:st|nd|rd|th)|first|second|third|fourth|fifth|tenth|fifteenth|twentieth|last(?: day)?)\\W*$",!1,!1,!1)
v=v.b.test(r)}else v=u}else v=u
if(v){d.jH=new B.c(s+" "+r,w)
return new B.I(a0,C.j,B.H(x.a))}v=$.d9X().q(r)
q=v==null?g:v.b[1]
if(q==null)q=C.c.F(r,B.b("^\\W*(?:(?:i|we) )?(?:(?:was|were|went) )?(?:(?:at|to|in) )?(?:the )?",!1,!1,!1),"")
if(e.f1(q)){d.jH=new B.c(s,q)
return new B.I(a0,C.j,B.H(x.a))}return g}u=$.a3B()
t=d.bA
if(u.b.test(t)){u=$.d9R()
u=!u.b.test(a1)&&e.f1(a1)}else u=!1
if(u){d.jH=new B.c(C.c.F(d.bA,B.b("^\\W*(?:and|then)\\W+(?:then\\W+)?",!1,!1,!1),""),a1)
d.bQ=d.bf=d.bA=""
return new B.I(a0,C.j,B.H(x.a))}p=$.dOq().q(a1)
if(p!=null){v=p.b[1]
v.toString
d.jH=new B.c(v,"")
d.bQ=d.bf=d.bA=""
return new B.I(a0,C.j,B.H(x.a))}if(w.length!==0&&d.mL.length===v.gt(a0)){u=new A.c2a(a0,d)
o=$.d9S().q(a1)
if(o!=null){v=o.b[1]
v.toString
d.jH=new B.c(v,w)
d.bQ=d.bf=d.bA=""
return new B.I(u.$0(),C.j,B.H(x.a))}t=$.d_8().q(a1)
n=t==null?g:t.b[1]
if(d.nq&&n!=null&&e.f1(n))d.eg=n
t=$.q8()
if(t.b.test(a1))t=d.nq||A.efc(w,a0,a1)
else t=!1
if(t){t=e.b_(C.j,w+" "+a1,a2).b
if(J.dl(t)){d.bQ=d.bf=d.bA=""
v=x.a
u=B.x(u.$0(),v)
C.b.C(u,t)
return new B.I(u,t,B.H(v))}}}u=$.d9P().q(a1)
m=u==null?g:u.b[1]
u=!1
if(m!=null)if(!C.c.j(m.toLowerCase(),"categor"))if(e.f1(m)){u=$.ayC()
u=!u.b.test(m)&&!v.B(a0,new A.c2b(m))}if(u){d.jH=new B.c("",m)
d.bQ=d.bf=d.bA=""
return new B.I(a0,C.j,B.H(x.a))}l=B.aD(v.b0(a0,new A.c2c()))
if(l!=null)u=!(l.x!=null&&l.w!=null)
else u=!1
if(u){u=$.dOB().q(a1)
k=u==null?g:u.b[1]
u=$.dOa().q(a1)
j=u==null?g:u.b[1]
i=e.d1("present")
u=!1
if(k!=null)if(e.f1(k))if(!v.B(a0,new A.c2d(k))){v=$.ayC()
v=!v.b.test(k)}else v=u
else v=u
else v=u
if(v)f=new B.c("",k)
else{if(j!=null)if(!(i!=null&&i===l.b)){v=$.dOg()
u=l.c
v=v.b.test(u)}else v=!0
else v=!1
f=v?new B.c("","present for "+j):g}if(f!=null){d.jH=f
d.bQ=d.bf=d.bA=""
return new B.I(a0,C.j,B.H(x.a))}}h=$.d9X().q(a1)
if(h!=null){v=h.b[1]
v.toString
v=e.f1(v)}else v=!1
if(v){v=h.b[1]
v.toString
d.jH=new B.c("",v)
d.bQ=d.bf=d.bA=""
return new B.I(a0,C.j,B.H(x.a))}return g},
efc(d,e,f){var w,v,u,t=C.c.c0(d.toLowerCase(),B.b("[^a-z&]+",!1,!1,!1)),s=B.A(t).i("o<1>"),r=B.bv(new B.o(t,new A.c2o(),s),s.i("v.E"))
t=r.pG(D.eRr)
if(!t.gaI(t)){t=B.b("[a-z] and [a-z]",!1,!1,!1)
s=C.c.F(d,B.b("^\\W*(?:(?:oh|then|also|so|well)\\W+)+",!1,!1,!1),"")
t=t.b.test(s)||J.dm(e,new A.c2p(r))}else t=!0
if(t)return!1
t=B.b("^\\W*[a-z]",!1,!1,!1)
if(t.b.test(f))return!0
t=A.d1(f).a
w=B.a3(new B.o(t,new A.c2q(),B.A(t).i("o<1>")))
t=B.aD(J.bO(e,new A.c2r()))
v=t==null?null:Math.abs(t.a)
if(v==null)v=0
if(w==null)u=0
else if(w.f){t=w.d
u=t}else{t=w.e
t=(t==null?0:t)*100
u=t}return u!==0&&Math.abs(v-u)*4<=v},
dj8(d){var w=B.b("[^a-z& ,-]",!1,!1,!1)
w=C.c.c0(B.C(d.toLowerCase(),w,""),B.b("\\s*(?:,|\\band\\b)\\s*",!1,!1,!1))
w=new B.ar(w,new A.c2l(),B.A(w).i("ar<1,j>")).n2(0,new A.c2m())
w=B.x(w,w.$ti.i("v.E"))
return w},
dj7(d,e){var w=A.dj8(e)
return w.length>1&&C.b.aQ(w,new A.c2k(d))},
ef5(d,e,f,g,h,i){var w,v,u,t,s,r,q=null,p=d.m0
d.m0=""
if(p.length!==0){w=C.c.F(C.c.F(C.c.F(p,B.b("^all (?:three|four)$",!1,!1,!1),"all of them"),B.b("^all\\b(?! of)",!1,!1,!1),"everything"),B.b("\\b(?:but|apart from|besides)\\b",!1,!1,!1),"except")
v=$.d9Q()
if(v.b.test(h)){d.bQ=d.bf=d.bA=""
return e.b_(f,"delete "+w,i)}u=C.c.F(h,$.dOo(),"were ")
v=$.dNL()
if(v.b.test(u)){v=$.d9T()
v=!v.b.test(p)}else v=!1
if(v){d.bQ=d.bf=d.bA=""
v=B.b("^\\W*(?:was|were|are|is)\\b",!1,!1,!1)
return e.b_(f,v.b.test(u)?w+" "+u:w+" were "+u,i)}v=$.a4_()
if(v.b.test(h)&&A.dj7(g,p))d.bR=p+" "+h}if(g.length>1&&A.dj7(g,h)){d.m0=C.c.W(h)
return new B.I(f,C.j,B.H(x.a))}if(g.length<2)t=q
else{v=$.dP6()
s=$.d_8().q(h)
s=s==null?q:s.b[1]
t=v.q(s==null?h:s)}v=t==null
r=!v||g.length<2?q:$.d9T().q(h)
if(r!=null){d.m0="the "+B.e(r.b[1])
return q}if(!v){v=$.dPl()
s=t.b[1]
s.toString
v=v.b.test(s)}else v=!0
if(v)return q
v=t.b[1]
v.toString
d.m0=v
return new B.I(f,C.j,B.H(x.a))},
efa(d,e,f,g,h){var w,v,u,t,s,r,q,p=null,o=$.dOx().q(g)
if(o!=null){w=o.b[2]
d.oy=B.d([w==null?"":w,"","",""],x.s)
w=B.d([],x.R)
for(v=J.a0(f);v.k();)w.push(v.gu().aX())
d.oz=w
return p}u=d.oy
if(u.length===0)return p
d.oy=C.p
t=$.dP4().q(g)
s=B.b("^\\W*([a-z]+) (?:and |to )?([a-z]+)\\W*$",!1,!1,!1).q(g)
w=t==null
v=!1
if(w)if(s!=null)if(u[0].length!==0){v=s.b
v=e.ra("move 1 to "+B.e(v[1]))!=null&&e.ra("move 1 to "+B.e(v[2]))!=null}if(v){w=u[0]
v=s.b
r=v[1]
r.toString
v=v[2]
v.toString
d.oy=B.d([w,r,v,"fixed"],x.s)
return A.d3Y(d,e,f,h)}v=!1
if(w)if(u[2].length===0){v=$.a4_()
v=!v.b.test(g)&&e.ra("move 1 to "+g)!=null}if(v){q=u[1].length===0?1:2
w=B.x(u,x.N)
w[q]=C.c.W(g)
w[3]="fixed"
d.oy=w
if(q===1||u[0].length===0)return new B.I(f,C.j,B.H(x.a))
return A.d3Y(d,e,f,h)}if(!w){w=t.b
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
d.oy=v
if(v[3].length===0||v[0].length===0)return p
if(v[1].length===0&&v[2].length===0)return p
return A.d3Y(d,e,f,h)},
d3Y(d,e,f,g){var w,v,u,t=d.oy,s=B.d([],x.R)
for(w=d.oz,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u)s.push(w[u].aX())
w=B.d(["transfer "+t[0]],x.s)
v=t[1]
if(v.length!==0)w.push("from "+v)
v=t[2]
if(v.length!==0)w.push("to "+v)
s=e.b_(s,C.b.aa(w," "),g).b
if(J.dq(s))return null
d.bQ=d.bf=d.bA=""
w=x.a
v=B.x(J.FI(f,d.oz.length),w)
C.b.C(v,s)
return new B.I(v,s,B.H(w))},
ef8(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l,k=d.kU
d.kU=null
w=Date.now()
w=new A.c2f(new B.a_(w,0,!1))
if(k!=null&&k.a<J.aE(f)){v=J.cn(f,k.a)
u=$.d75().q(C.c.F(g,B.b(" (?:installments?|instalments?|payments)\\W*$",!1,!1,!1),""))
if(u==null)t=0
else{s=u.b[1]
s.toString
t=A.iT(s)}if(t>1&&t<=60){w.$3(v,k.b,t)
d.kU=k
d.bQ=d.bf=d.bA=""
return new B.I(f,C.j,B.aM([v],x.a))}s=$.cZk()
if(s.b.test(g)){v.bu(k.b)
v.z=null
d.bQ=d.bf=d.bA=""
return new B.I(f,C.j,B.aM([v],x.a))}}r=$.dOY().q(g)
if(r==null)t=0
else{s=r.b
q=s[1]
if(q==null){s=s[2]
s.toString}else s=q
t=A.iT(s)}if(t<2||t>60)return null
p=C.c.W(C.c.di(g,r.b.index,r.gbn(),""))
s=B.b("[a-z0-9]",!1,!1,!1)
o=s.b.test(p)?d.Nk(e,f,p,h):new B.I(f,C.j,B.H(x.a))
s=o.b
q=J.am(s)
n=o.a
m=q.gaI(s)?J.a4a(n,q.gG(s)):J.e3L(n,new A.c2e())
if(m<0)return null
v=J.cn(n,m)
l=Math.abs(v.a)
if(v.z!=null)w.$3(v,l*t,t)
else{w.$3(v,l,t)
d.kU=new B.c(m,l)}d.bQ=d.bf=d.bA=""
w=B.bv(o.c,x.a)
if(!q.j(s,v))w.D(0,v)
return new B.I(n,s,w)},
ef9(a4,a5,a6,a7,a8,a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2=new A.c2i(a7,a4,a6),a3=a4.kr
a4.kr=!1
if(a3){w=$.dOn().q(a8)
w=w==null?a1:w.b[1]
v=A.iT(w==null?"":w)
if(v>1&&v<30)return a2.$1(v)}if(a4.bA.length===0&&a7.c.length!==0){w=$.dOy().q(a8)
w=w==null?a1:w.b[1]
u=A.iT(w==null?"":w)
if(u>1&&a7===J.hG(a6))return a2.$1(u)
a2=$.dOT()
if(a2.b.test(a8)){a4.kr=!0
return new B.I(a6,C.j,B.H(x.a))}if(a4.j7===0){a2=$.dO9()
a2=a2.b.test(a8)}else a2=!1
if(a2)return new B.I(a6,C.j,B.H(x.a))}t=$.dPb().q(a8)
if(t!=null){a4.bR=B.e(t.b[1])+" percent off"
return a1}s=$.dPc().q(a8)
a2=!1
if((s==null?a1:s.b[3])!=null){w=B.b("['\u2019]",!1,!1,!1)
r=s.b
q=r[3]
q.toString
if(!w.b.test(q)){a2=r[3]
a2.toString
a2=a5.f1(a2)}}if(a2)s=a1
p=a4.j7
a4.j7=0
a2=$.d9G().q(a8)
if(a2==null)o=a1
else{a2=a2.b[1]
o=a2==null?a1:a2.toLowerCase()}if(o!=null&&J.dm(a6,new A.c2g(o))){a4.bR="delete "+o
return a1}n=$.dOs().q(a8)
if(n==null)n=s
m=$.dOU().q(a8)
a2=n==null
if((a2?a1:n.b[1])!=null)l=n
else if((m==null?a1:m.b[1])!=null)l=m
else{w=p!==0?$.d_9().q(a8):a1
l=w}if(a7.a<0)w=l!=null||!a2||m!=null
else w=!1
if(w){if(l==null){a4.j7=!a2?-1:1
a4.bQ=a4.bf=a4.bA=""
return new B.I(a6,C.j,B.H(x.a))}if(a2)k=m!=null||p>0
else k=!1
a2=l.b
w=a2[1]
w.toString
w=A.d1(w).a
j=B.a3(new B.o(w,new A.c2h(),B.A(w).i("o<1>")))
i=Math.abs(a7.a)
if(j==null)h=0
else if(a2[2]!=null){w=j.e
w=C.h.a4(i*(w==null?0:w)/100)
h=w}else{if(j.f)w=j.d
else{w=j.e
w=(w==null?0:w)*100}h=w}if(h>0)w=k||h<i
else w=!1
if(w){a7.db=null
a7.db=a7.aX()
a7.bu(k?i+h:i-h)
w=a4.bQ=a4.bf=a4.bA=""
r=J.a4a(a6,a7)
q=k?"plus":"minus"
g=a2[1]
a2=a2[2]
if(a2==null)a2=w
a4.iU=new B.aJ(r,i,q+" "+B.e(g)+a2)
return new B.I(a6,C.j,B.aM([a7],x.a))}}u=a7.z
if(u==null)return a1
f=$.dOr().q(a8)
if(f!=null){a2=f.b
w=a2[1]
w.toString
w=A.iT(w)
a2=a2[2]
a2.toString
a2=C.c.ab(a2,"y")?12:1
e=u.c
a7.z=new B.fg(u.a,u.b,e,B.al(B.L(e),B.U(e)+w*a2,B.ac(e)-1,0,0,0,0),u.e)
a4.bQ=a4.bf=a4.bA=""
return new B.I(a6,C.j,B.aM([a7],x.a))}a2=$.dOH().q(a8)
a2=a2==null?a1:a2.b[1]
d=B.b_(a2==null?"":a2,a1)
if(d==null)d=0
a2=u.d
if(a2!=null&&!u.e&&u.a===C.aA&&d>0&&d<32){w=Date.now()
e=A.d5G(new B.a_(w,0,!1),d)
a7.z=new B.fg(u.a,u.b,e,a2,!0)
a4.bQ=a4.bf=a4.bA=""
return new B.I(a6,C.j,B.aM([a7],x.a))}a0=$.dOX().q(a8)
if(a0!=null)a4.bR="until "+B.e(a0.b[1])
return a1},
EW(d){var w,v,u,t,s,r,q,p,o,n=null,m=y.c,l={},k=!0
if(!$.d49){w=$.dPW()
if(!w.b.test(d)){w=$.az6()
if(!(!w.b.test(d)&&B.b(m,!1,!1,!1).b6(0,d).gt(0)<2)){k=$.da0()
k=k.b.test(d)||d.length>140}}}if(k)return n
k=$.dPX().q(d)
v=k==null?n:k.b[0]
if(v!=null&&v.length<d.length){u=A.EW(C.c.a8(d,v.length))
return u==null?n:v+u}k=B.b("\\b(?:black friday|cyber monday)\\b",!1,!1,!1)
k=B.C(d.toLowerCase(),k,"")
w=B.b("\\ba tenner\\b",!1,!1,!1)
k=B.C(k,w,"10")
w=B.b("\\ba fiver\\b",!1,!1,!1)
t=B.C(k,w,"5")
s=$.dQ0().q(t)
r=$.dQ_().q(t)
k=!1
if(s!=null){w=s.b
q=w[2]
q.toString
if(A.djs(q)){k=$.az6()
w=w[1]
w.toString
k=k.b.test(w)}}if(k){k=s.b
w=k[1]
w.toString
u=A.EW(w)
if(u!=null)return u+", "+B.e(k[2])}k=!1
if(r!=null){w=r.b
q=w[1]
q.toString
if(A.djs(q)){k=$.az6()
w=w[2]
w.toString
k=k.b.test(w)}}if(k){k=r.b
w=k[2]
w.toString
u=A.EW(w)
if(u!=null)return B.e(k[1])+", "+u}k=$.dPY()
t=C.c.A(t,k,new A.ccc())
p=$.dPU().q(t)
if(p!=null){l=p.b
return B.e(l[2])+" "+B.e(l[1])}o=k.q(d)
if(o!=null&&B.b(m,!1,!1,!1).b6(0,d).gt(0)===1){l=o.b
return C.c.di(d,l.index,o.gbn(),B.e(l[2])+" "+B.e(l[3]))}l.a=""
k=" "+B.aq(t,$.dQ2(),new A.ccd(l),n)+" "
u=new A.cbd(k,k).aL2()
return u==null?n:u+l.a},
efR(d,e){var w,v=$.da0()
if(!v.b.test(e)){v=B.b("\\d",!1,!1,!1)
v=!v.b.test(d)||A.EW(d+" "+e)==null}else v=!0
if(v)return!1
v=$.dPR()
if(v.b.test(e)){v=$.dQ1()
return v.b.test(d)}v=$.dPV()
w=!1
if(v.b.test(d))if(A.EW(d)==null)if(A.EW(e)==null){v=$.dPT()
v=!v.b.test(e)&&A.dj(A.d1(e).a).length===0}else v=w
else v=w
else v=w
return v},
djs(d){var w=$.az6()
if(!w.b.test(d)){w=B.b("^(?:i|my|we|he|she|they|it|that)\\b",!1,!1,!1)
w=!w.b.test(d)&&A.dj(A.d1(d).a).length!==0}else w=!1
return w},
a8C(){var w=x.s,v=x.R
return new A.PA(B.d([],w),B.d([],v),B.d([],v),B.d([],v),B.d([],v),B.d([],v),B.d([],x.t),C.p,B.d([],v),B.d([],v),C.pX,B.d([],w),B.d([],v),B.d([],v),C.j,F.q0,C.j,C.p,C.p)},
e6W(d){return C.b.aQ(d,new A.aJK())},
d0R(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=$.ln()
if(h.b.test(e))return C.p
w=A.d1(e).a
v=A.dj(w)
h=v.length
if(h<2||h>5)return C.p
for(u=0,t=0;t<v.length;v.length===h||(0,B.p)(v),++t){s=v[t]
for(r=s.a,q=C.b.b3(w,u,r),p=q.length,o=0;o<q.length;q.length===p||(0,B.p)(q),++o){n=q[o]
if(n.a!==D.c0){m=B.b("^(?:and|then|um|uh|er|&)$",!0,!1,!1)
m=!m.b.test(n.c)}else m=!1
if(m)return C.p}u=r+s.b}if(u<w.length)return C.p
h=B.d([],x.s)
for(r=v.length,t=0;t<v.length;v.length===r||(0,B.p)(v),++t){s=v[t]
q=s.a
q=C.b.b3(w,q,q+s.b)
h.push(new B.ar(q,new A.aJV(),B.A(q).i("ar<1,j>")).aa(0," "))}r=B.H(x.T)
for(q=B.bl(h,0,x.N),p=J.a0(q.a),q=q.b,m=new B.bR(p,q);m.k();){l=m.c
l=l>=0?new B.c(q+l,p.gu()):B.a5(B.aW())
k=d.d1(l.b)
r.D(0,k==null?B.a3(v[l.a].e.a):k)}j=new B.o(v,new A.aJW(),B.A(v).i("o<1>")).gt(0)
i=w.length>C.b.cd(v,0,new A.aJX(),x.H)
if(r.a>1)r=j!==1||v.length>2||i
else r=!1
return r||j>1?h:C.p},
ddB(d){var w=A.d1(d).a,v=A.GV(A.dj(w),w)
return $.e6X.j(0,v==null?null:B.a3(v.e.a))},
e6Y(d,e,f){var w,v,u,t=null,s=$.dqy().q(e)
if(s!=null){w=s.b[3]
w.toString
w=!d.f1(w)}else w=!0
if(w)return t
w=s.b
v=w[3]
v.toString
if(d.ra(v)!=null)return t
w=w[1]
w.toString
u=B.aD(d.b_(C.j,w,f).b)
if(u!=null)w=u.x!=null&&u.w!=null||u.c.length===0
else w=!0
if(w)return t
if(u.c.toLowerCase()===v.toLowerCase())w=t
else w=v
return w},
PB(d,e){var w=d.c
return w.length>1&&C.c.j(e.toLowerCase(),w.toLowerCase())},
Bx(d,e){var w,v,u=null,t=!1
if(d.a===e.a)if(d.c===e.c)if(d.e===e.e)if(d.w==e.w)if(d.x==e.x)if(d.ax==e.ax)if(d.y==e.y){w=d.z
w=w==null?u:w.gc5()
v=e.z
if(w==(v==null?u:v.gc5())){w=d.z
w=w==null?u:w.d
v=e.z
if(J.q(w,v==null?u:v.d)){w=d.d
v=e.d
if(B.L(w)===B.L(v))if(B.U(w)===B.U(v))if(B.ac(w)===B.ac(v)){t=d.b
w=e.b
if(t!=w)if(!(d.f&&w==null))t=e.f&&t==null
else t=!0
else t=!0}}}}return t},
e6Z(d,e){var w,v=B.aD(e)
if(v==null||A.cGJ(d))return!0
if(v.x!=null&&v.w!=null||v.at||v.y!=null)return!1
if(v.c.length===0)w=v.b==null||v.f
else w=!1
return w},
ddA(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l,k,j
for(w=e.a,v=J.aY(w),u=v.gH(w),t=0,s=0;u.k();){r=u.gu()
if(r.e)q=r.x!=null&&r.w!=null||r.y!=null
else q=!0
if(q)continue
if(r.at||r.as!=null)continue
q=!1
if(r.b==null){p=r.c
if(p.length!==0){q=$.d76()
q=!q.b.test(p)&&A.dj(A.d1(r.c).a).length!==0}}if(q){s=0.25
continue}if(r.b==null||r.f)t+=r.c.length===0?3:1}t+=s
if(g.length===0)return t
u=$.dpX().q(g)
u=u==null?null:u.b[1]
o=B.b_(u==null?"":u,null)
n=(g+" "+f).toLowerCase()
for(u=B.bl(w,0,x.a),r=J.a0(u.a),u=u.b,q=new B.bR(r,u),p=o!=null;q.k();){m=q.c
m=m>=0?new B.c(u+m,r.gu()):B.a5(B.aW())
l=m.a
k=m.b
if(!k.e)continue
if(p){m=$.ln()
m=m.b.test(f)&&Math.abs(k.a)===o*100}else m=!1
if(m)t+=1.5
j=k.c.toLowerCase()
m=!1
if(l>0)if(j.length>1){m=l-1
m=v.h(w,m).e&&v.h(w,m).c.toLowerCase()===j&&v.h(w,m).a!==k.a&&C.c.b6(j,n).gt(0)===1}if(m)t+=3}if(J.dq(e.b)){w=e.c
w=w.ga3(w)&&C.b.B(A.d1(f).a,new A.aJJ())}else w=!1
if(w)++t
return A.cGJ(g)?t+1:t},
eol(d){var w=A.d1(d)
A.a3d(w,new B.a_(Date.now(),0,!1),!1)
if(!C.b.B(w.a,new A.cGT()))return!0
return A.cGJ(d)},
cGJ(d){var w=B.b("[\\s.,!?]+$",!0,!1,!1),v=C.c.W(B.C(d.toLowerCase(),w,""))
w=B.b("(?<![a-z'])(?:forget|delete|remove|cancel|scratch|of that|both|minus|less|about|around|new|and|um|uh|er|erm|hmm|then|plus|with|from|of|for|at|on|in|to|into|by|also|no|nope|wait|sorry|actually|every|each|until|till|the|a|an|my|some|called|named|i mean|it was|that was|they were|hang on|hold on|oh|or|but|i|was|new category)$",!0,!1,!1)
return w.b.test(v)},
eog(d){var w=B.b("\\bon (?:the )?\\d{1,2}(?:st|nd|rd|th)\\W*$",!1,!1,!1)
return w.b.test(d)},
eok(d){var w=B.b("\\b(?:from|with|by|via|on|using|out of)\\s+(?:the\\s+|my\\s+|our\\s+)?(paypal|venmo|cash app|zelle|revolut|klarna|monzo|starling|chase|amex|wise|n26|apple cash|piggy bank|wallet|purse|[a-z]{3,} (?:account|card))\\b",!1,!1,!1).q(d)
return w==null?null:w.b[1]},
eoh(d){var w=$.d70()
return w.b.test(d)},
eoj(d){var w=$.q8(),v=!0
if(!w.b.test(d)){w=$.d77().b
if(!w.test(d))w=w.test("for "+d)
else w=v}else w=v
return w},
eoi(d){var w=$.d6Y()
if(!w.b.test(d)){w=$.d6Z()
w=w.b.test(d)}else w=!0
if(!w){w=B.b("\\b(?:spent|paid|lent|loaned|borrowed|donated|won)\\b.*\\d|\\b(?:the (?:second|other|third|next|first|last) (?:time|one|night|day|round)|twice|again(?: later)?|for me|mine)[\\s,]+(?:it )?(?:was |were )?\\d|[$\xa3\u20ac]\\s*\\d|\\b(?:bucks|quid|fiver|tenner|pounds?|dollars?|euros?)\\b",!1,!1,!1)
w=w.b.test(d)}else w=!0
return w},
bWy:function bWy(){},
bWz:function bWz(){},
bWA:function bWA(){},
bWL:function bWL(){},
bWW:function bWW(){},
bX6:function bX6(){},
bXh:function bXh(){},
bXi:function bXi(){},
bXj:function bXj(){},
bXk:function bXk(){},
bXl:function bXl(){},
bWB:function bWB(){},
bWC:function bWC(){},
bWD:function bWD(){},
bWE:function bWE(){},
bWF:function bWF(){},
bWG:function bWG(){},
bWH:function bWH(){},
bWI:function bWI(){},
bWJ:function bWJ(){},
bWK:function bWK(){},
bWM:function bWM(){},
bWN:function bWN(){},
bWO:function bWO(){},
bWP:function bWP(){},
bWQ:function bWQ(){},
bWR:function bWR(){},
bWS:function bWS(){},
bWT:function bWT(){},
bWU:function bWU(){},
bWV:function bWV(){},
bWX:function bWX(){},
bWY:function bWY(){},
bWZ:function bWZ(){},
bX_:function bX_(){},
bX0:function bX0(){},
bX1:function bX1(){},
bX2:function bX2(){},
bX3:function bX3(){},
bX4:function bX4(){},
bX5:function bX5(){},
bX7:function bX7(){},
bX8:function bX8(){},
bX9:function bX9(){},
bXa:function bXa(){},
bXb:function bXb(){},
bXc:function bXc(){},
bXd:function bXd(){},
bXe:function bXe(){},
bXf:function bXf(){},
bXg:function bXg(){},
bWw:function bWw(d){this.a=d},
bWx:function bWx(){},
bWs:function bWs(){},
bXm:function bXm(d){this.a=d},
bXn:function bXn(){},
bWt:function bWt(){},
bWu:function bWu(){},
bYG:function bYG(){},
c0N:function c0N(d){this.a=d},
c0v:function c0v(d){this.a=d},
c1I:function c1I(){},
c1H:function c1H(d){this.a=d},
c1G:function c1G(){},
c0O:function c0O(){},
c0P:function c0P(){},
c0Q:function c0Q(){},
c0R:function c0R(){},
c0S:function c0S(){},
c0T:function c0T(){},
c0U:function c0U(){},
c14:function c14(){},
c1f:function c1f(){},
c1q:function c1q(){},
c1B:function c1B(){},
c1C:function c1C(){},
c1D:function c1D(){},
c1E:function c1E(){},
c1F:function c1F(){},
c0V:function c0V(){},
c0W:function c0W(){},
c0X:function c0X(){},
c0Y:function c0Y(){},
c0Z:function c0Z(){},
c1_:function c1_(){},
c10:function c10(){},
c11:function c11(){},
c12:function c12(){},
c13:function c13(){},
c15:function c15(){},
c16:function c16(){},
c17:function c17(){},
c18:function c18(){},
c19:function c19(){},
c1a:function c1a(){},
c1b:function c1b(){},
c1c:function c1c(){},
c1d:function c1d(){},
c1e:function c1e(){},
c1g:function c1g(){},
c1h:function c1h(){},
c1i:function c1i(){},
c1j:function c1j(){},
c1k:function c1k(){},
c1l:function c1l(){},
c1m:function c1m(){},
c1n:function c1n(){},
c1o:function c1o(){},
c1p:function c1p(){},
c1r:function c1r(){},
c1s:function c1s(){},
c1t:function c1t(){},
c1u:function c1u(){},
c1v:function c1v(){},
c1w:function c1w(){},
c1x:function c1x(){},
c1y:function c1y(){},
c1z:function c1z(){},
c1A:function c1A(){},
c0M:function c0M(){},
c0L:function c0L(d){this.a=d},
c0w:function c0w(){},
c0K:function c0K(d,e){this.a=d
this.b=e},
c0x:function c0x(){},
c0y:function c0y(d){this.a=d},
c0A:function c0A(){},
c0B:function c0B(d){this.a=d},
c0C:function c0C(d){this.a=d},
c0D:function c0D(d){this.a=d},
c0I:function c0I(d){this.a=d},
c0J:function c0J(d){this.a=d},
c0E:function c0E(d){this.a=d},
c0F:function c0F(){},
c0G:function c0G(){},
c0H:function c0H(d){this.a=d},
c0z:function c0z(){},
c2n:function c2n(d){this.a=d},
c2w:function c2w(d){this.a=d},
c2x:function c2x(){},
c2y:function c2y(){},
c1N:function c1N(){},
c28:function c28(){},
c1Q:function c1Q(){},
c1R:function c1R(d){this.a=d},
c1S:function c1S(){},
c20:function c20(d){this.a=d},
c1O:function c1O(d){this.a=d},
c1P:function c1P(d,e){this.a=d
this.b=e},
c21:function c21(d){this.a=d},
c22:function c22(){},
c23:function c23(d){this.a=d},
c24:function c24(){},
c25:function c25(){},
c26:function c26(d){this.a=d},
c29:function c29(){},
c27:function c27(d,e){this.a=d
this.b=e},
c1T:function c1T(){},
c1U:function c1U(d){this.a=d},
c1V:function c1V(d){this.a=d},
c1W:function c1W(){},
c1X:function c1X(){},
c1Y:function c1Y(d){this.a=d},
c1Z:function c1Z(d){this.a=d},
c2_:function c2_(d){this.a=d},
c2B:function c2B(d){this.a=d},
c2C:function c2C(d){this.a=d},
c2z:function c2z(d){this.a=d},
c2A:function c2A(){},
c2s:function c2s(){},
c2t:function c2t(){},
c2u:function c2u(){},
c2v:function c2v(){},
c2a:function c2a(d,e){this.a=d
this.b=e},
c2b:function c2b(d){this.a=d},
c2c:function c2c(){},
c2d:function c2d(d){this.a=d},
c2o:function c2o(){},
c2p:function c2p(d){this.a=d},
c2q:function c2q(){},
c2r:function c2r(){},
c2l:function c2l(){},
c2m:function c2m(){},
c2k:function c2k(d){this.a=d},
c2j:function c2j(d){this.a=d},
c2f:function c2f(d){this.a=d},
c2e:function c2e(){},
c2i:function c2i(d,e,f){this.a=d
this.b=e
this.c=f},
c2g:function c2g(d){this.a=d},
c2h:function c2h(){},
cbd:function cbd(d,e){var _=this
_.a=d
_.b=e
_.f=_.e=_.d=_.c=null
_.x=_.w=_.r=0
_.y=1
_.z=0
_.ay=_.ax=_.at=_.as=_.Q=!1
_.ch=0
_.cx=_.CW=null},
ccc:function ccc(){},
ccd:function ccd(d){this.a=d},
cbf:function cbf(d){this.a=d},
cbg:function cbg(d){this.a=d},
cbh:function cbh(d){this.a=d},
cbs:function cbs(d){this.a=d},
cbD:function cbD(d){this.a=d},
cbO:function cbO(d){this.a=d},
cbZ:function cbZ(d){this.a=d},
cc7:function cc7(d){this.a=d},
cc8:function cc8(d){this.a=d},
cc9:function cc9(d){this.a=d},
cca:function cca(d){this.a=d},
cbi:function cbi(){},
cbj:function cbj(d){this.a=d},
cbk:function cbk(d){this.a=d},
cbl:function cbl(d){this.a=d},
cbm:function cbm(d){this.a=d},
cbn:function cbn(d){this.a=d},
cbo:function cbo(d){this.a=d},
cbp:function cbp(d){this.a=d},
cbq:function cbq(d){this.a=d},
cbr:function cbr(d){this.a=d},
cbt:function cbt(d){this.a=d},
cbu:function cbu(d){this.a=d},
cbv:function cbv(d){this.a=d},
cbw:function cbw(d){this.a=d},
cbx:function cbx(d){this.a=d},
cby:function cby(d,e){this.a=d
this.b=e},
cbz:function cbz(){},
cbA:function cbA(d){this.a=d},
cbB:function cbB(d){this.a=d},
cbC:function cbC(d){this.a=d},
cbE:function cbE(d){this.a=d},
cbF:function cbF(){},
cbG:function cbG(){},
cbH:function cbH(){},
cbI:function cbI(d){this.a=d},
cbJ:function cbJ(){},
cbK:function cbK(d){this.a=d},
cbL:function cbL(d){this.a=d},
cbM:function cbM(d){this.a=d},
cbN:function cbN(d){this.a=d},
cbP:function cbP(d){this.a=d},
cbQ:function cbQ(d){this.a=d},
cbR:function cbR(d){this.a=d},
cbS:function cbS(d){this.a=d},
cbT:function cbT(d){this.a=d},
cbU:function cbU(d){this.a=d},
cbe:function cbe(){},
cbV:function cbV(d){this.a=d},
cbW:function cbW(d){this.a=d},
cbX:function cbX(d){this.a=d},
cbY:function cbY(d){this.a=d},
cc_:function cc_(d){this.a=d},
cc0:function cc0(d){this.a=d},
cc1:function cc1(d){this.a=d},
cc2:function cc2(d){this.a=d},
cc3:function cc3(d){this.a=d},
cc4:function cc4(d){this.a=d},
cc5:function cc5(){},
cc6:function cc6(){},
ccb:function ccb(d){this.a=d},
PA:function PA(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v){var _=this
_.h4=_.bA=""
_.fP=null
_.fn=!1
_.eZ=d
_.ea=""
_.h3=!1
_.ih=null
_.cJ=0
_.cF=_.eq=!1
_.bf=""
_.d6=e
_.e5=f
_.bQ=""
_.eb=g
_.hG=_.ii=_.e6=""
_.jj=h
_.jG=null
_.no=""
_.np=i
_.iV=_.iU=_.pD=null
_.i5=j
_.ox=!1
_.jH=null
_.m0=""
_.oy=k
_.oz=l
_.kU=null
_.kr=!1
_.lA=""
_.mL=m
_.nq=!1
_.eg=""
_.oA=!1
_.j7=0
_.oB=!1
_.nr=""
_.ns=-1
_.oC=n
_.mM=""
_.oD=-1
_.oE=null
_.nt=!1
_.jk=0
_.hH=""
_.dT=-1
_.bv=!1
_.lB=_.ij=_.dU=""
_.fQ=!1
_.qU=_.bR=""
_.C8=!1
_.C9=null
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
_.aF=""
_.bd=!1
_.af=_.L=""
_.a9=0
_.an=""
_.ak=!1
_.aS=0
_.ao=_.aD=_.aB=null
_.ap=!1
_.aR=null
_.cT=_.cH=_.ba=""
_.cC=!1
_.cO=_.aV=_.bb=_.cG=""
_.dn=!1
_.dJ=_.dO=_.er=_.dc=_.aZ=_.d5=""
_.P=!1
_.N=_.eK=""
_.by=_.Z=_.ac=!1
_.dg=_.cP=_.bz=""
_.ey=null
_.fH=""
_.fR=!1
_.ei=_.dq=""
_.es=null
_.f_=""
_.j8=!1
_.jX=""
_.d7=null
_.kV=""
_.ej=u
_.f6=v
_.jI=""},
aJK:function aJK(){},
aJV:function aJV(){},
aJW:function aJW(){},
aJX:function aJX(){},
aKH:function aKH(){},
aKI:function aKI(){},
aKJ:function aKJ(d){this.a=d},
aKj:function aKj(){},
aKk:function aKk(d){this.a=d},
aKm:function aKm(d){this.a=d},
aKn:function aKn(d){this.a=d},
aKl:function aKl(d){this.a=d},
aKo:function aKo(d){this.a=d},
aJY:function aJY(d){this.a=d},
aJZ:function aJZ(d){this.a=d},
aK_:function aK_(){},
aK0:function aK0(){},
aK1:function aK1(){},
aKq:function aKq(d,e){this.a=d
this.b=e},
aKD:function aKD(d,e){this.a=d
this.b=e},
aKr:function aKr(){},
aKs:function aKs(){},
aKE:function aKE(){},
aKF:function aKF(){},
aKG:function aKG(){},
aKv:function aKv(d){this.a=d},
aKw:function aKw(d){this.a=d},
aKx:function aKx(){},
aKy:function aKy(d){this.a=d},
aKz:function aKz(){},
aKp:function aKp(d){this.a=d},
aKA:function aKA(){},
aKB:function aKB(){},
aKC:function aKC(d){this.a=d},
aKt:function aKt(d){this.a=d},
aKu:function aKu(d){this.a=d},
aJL:function aJL(d){this.a=d},
aJM:function aJM(d){this.a=d},
aJN:function aJN(d){this.a=d},
aJO:function aJO(){},
aJP:function aJP(){},
aJQ:function aJQ(){},
aJR:function aJR(){},
aJS:function aJS(){},
aJT:function aJT(d){this.a=d},
aJU:function aJU(d){this.a=d},
aJJ:function aJJ(){},
aK3:function aK3(){},
aK4:function aK4(){},
aK5:function aK5(){},
aKb:function aKb(){},
aKc:function aKc(){},
aKd:function aKd(){},
aKe:function aKe(){},
aKf:function aKf(){},
aK2:function aK2(d){this.a=d},
aKg:function aKg(){},
aKh:function aKh(){},
aKi:function aKi(d){this.a=d},
aK6:function aK6(){},
aK7:function aK7(){},
aK8:function aK8(){},
aK9:function aK9(){},
aKa:function aKa(){},
cGT:function cGT(){},
p5(d,e){return new A.bD(D.am,d,e,0,null,!1,!1,0,null,!1,null,!1)},
elN(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j={}
j.a=e
w=new A.cCN(j,d)
j.b=!1
v=new A.cCM(j,d,w).$0()
if(v==null)return null
u=j.a
t=u+2
s=d.length
if(t<s&&d[u]==="and"&&d[u+1]==="a"&&d[t]==="half")return new B.an([u+3-e,v*100+50,null,!0])
t=u+1
r=!1
if(t<s)if(d[u]==="point"){u=d[t]
u=D.fG.ad(u)||D.zL.ad(u)}else u=r
else u=r
if(u){++j.a
u=w.$0()
u.toString
if(u>=10)return new B.an([j.a-e,v*100+u,null,!0])
t=j.a
if(t<d.length){t=D.fG.h(0,d[t])
t=(t==null?10:t)<10}else t=!1
if(t){t=D.fG.h(0,d[j.a++])
t.toString
q=t}else q=0
return new B.an([j.a-e,v*100+u*10+q,null,!0])}u=!1
if(j.a+1<d.length){t=B.b("^(?:oh|o|zero)$",!0,!1,!1)
s=d[j.a]
if(t.b.test(s)){u=D.fG.h(0,d[j.a+1])
u=(u==null?10:u)<10}}if(u){u=D.fG.h(0,d[j.a+1])
u.toString
return new B.an([j.a+2-e,v*100+u,null,!0])}if(v<10&&!j.b){p=e
o=""
for(;;){if(p<d.length){u=D.fG.h(0,d[p])
u=(u==null?10:u)<10}else u=!1
if(!u)break
n=p+1
o+=B.e(D.fG.h(0,d[p]))
p=n}if(o.length>=3)return new B.an([p-e,0,B.as(o,null),!1])}m=j.a
l=j.b
k=w.$0()
u=!1
if(k!=null)if(k>=10)if(v>0)u=v<100||l
if(u){if(j.a<d.length){u=B.b("^(?:hundred|thousand|grand|percent)$",!0,!1,!1)
t=d[j.a]
u=u.b.test(t)}else u=!1
if(!u){u=v*100+k
t=j.a-e
return l?new B.an([t,u,null,!0]):new B.an([t,0,u,!1])}}j.a=m
return new B.an([m-e,0,v,l])},
d1(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=null,a1={},a2=B.b("[\u2018\u2019\xb4`]",!0,!1,!1)
a2=A.dn3(B.C(a3,a2,"'"))
w=B.b("[\u2018\u2019\xb4`]",!0,!1,!1)
a2=B.C(a2,w,"'")
w=B.b('[\u201c\u201d"\u2013\u2014()]',!0,!1,!1)
a2=B.C(a2,w," ")
w=B.b("\\be\\.on\\b",!1,!1,!1)
v=B.C(a2,w,"eon")
a1.a=v
a2=B.b("\\b(?:(?:at|around|by|about|from|until|til)\\s+)?(?:\\d{1,2}(?:[:.]\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)\\s*(?:am\\b|pm\\b|a\\.m\\.?|p\\.m\\.?|o'?clock\\b)(?:\\s+in\\s+the\\s+(?:morning|afternoon|evening))?",!1,!1,!1)
a2=B.C(v,a2," ")
w=B.b("\\b(?:at\\s+)?(?:half|quarter)\\s+(?:past|to)\\s+\\w+\\b",!1,!1,!1)
v=a1.a=B.C(a2,w," ")
u=C.c.F(v,B.b("\\b(?:at|around)\\s+\\d{1,2}:\\d\\d\\b",!1,!1,!1)," ")
if(u!==v){a2=B.b("\\d",!0,!1,!1)
a2=a2.b.test(u)}else a2=!1
if(a2)a1.a=u
$.e2H().aO(0,new A.cGX(a1))
t=B.d([],x.U)
for(a2=$.dYN().b6(0,a1.a),a2=new B.dE(a2.a,a2.b,a2.c),w=x.s,s=x.d;a2.k();){r=a2.d
q=(r==null?s.a(r):r).b
p=q[0]
p.toString
o=C.c.W(p)
p=q[2]
if(p!=null){p=p
p.toString
n=q[4]
m=n==null?a0:n.toLowerCase()
if(m==="%"){t.push(A.p5("%","percent"))
continue}if(m!=null&&m.length===2){t.push(A.p5(o,o.toLowerCase()))
continue}l=q[1]!=null||q[3]!=null
q=B.b("^\\d{1,3}(?:,\\d{3})+",!0,!1,!1)
k=q.b.test(p)
if(k)j=B.C(p,",","")
else{q=B.b("[,:]",!0,!1,!1)
j=B.C(p,q,".")}i=B.cI(j)
if(m==="k")t.push(new A.bD(D.a3,o,"",C.h.a4(i*1e5),a0,!0,!0,0,a0,!1,a0,!1))
else if(m==="p"||m==="c"||m==="\xa2")t.push(new A.bD(D.a3,o,"",C.h.a4(i),a0,!0,!0,0,a0,!1,a0,!1))
else if(B.ew(j,".",0)||k)t.push(new A.bD(D.a3,o,"",C.h.a4(i*100),a0,!0,!0,0,a0,!1,a0,!1))
else if(j.length>7)t.push(A.p5(o,"long_number"))
else{h=B.as(j,a0)
t.push(new A.bD(D.a3,o,"",h*100,h,l,!1,0,a0,!1,a0,!1))}continue}q=B.b("^[.,;:!?]$",!0,!1,!1)
if(q.b.test(o)){if(o===":")q=","
else q=o===","?",":"."
t.push(new A.bD(D.c0,o,q,0,a0,!1,!1,0,a0,!1,a0,!1))
continue}g=o.toLowerCase()
f=B.d(g.split("-"),w)
if(f.length>1&&C.b.aQ(f,new A.cGY()))for(q=f.length,e=0;e<f.length;f.length===q||(0,B.p)(f),++e){d=f[e]
t.push(A.p5(d,d))}else t.push(A.p5(o,g))}return new A.qn(A.emG(A.emM(t)))},
emM(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=B.d([],x.U)
for(w=x.s,v=0;v<d.length;++v){u=d[v]
if(u.a!==D.am){e.push(u)
continue}t=u.c
s=t==="fiver"
if(s||t==="tenner"){t=B.aD(e)
if((t==null?f:t.c)==="a")e.pop()
t=s?5:10
e.push(new A.cE1(u).$1(t))
continue}s=B.b("^(?:grand|thousand|hundred|k)$",!0,!1,!1)
if(s.b.test(t)){s=B.aD(e)
s=s==null?f:s.a===D.a3
s=s===!0}else s=!1
if(s){r=e.pop()
t=t==="hundred"?100:1000
e.push(new A.bD(D.a3,r.b+" "+u.b,"",r.d*t,f,!0,!0,0,f,!1,f,!1))
continue}q=B.d([],w)
p=v
for(;;){if(!(p<d.length&&d[p].a===D.am))break
q.push(d[p].c);++p}o=A.elN(q,0)
if(o==null){e.push(u)
continue}s=o.a
n=s[0]
m=s[1]
l=s[2]
k=s[3]
s=v+n
j=s<d.length?d[s].c:""
i=!1
if(n===1)if(t==="one"){t=$.a43()
if(!t.b.test(j)){t=$.d_e()
t=!t.b.test(j)}else t=i}else t=i
else t=i
if(t){e.push(u)
continue}t=B.d([],w)
for(h=v;h<s;++h)t.push(d[h].b)
g=C.b.aa(t," ")
e.push(l==null?new A.bD(D.a3,g,"",m,f,!0,!0,0,f,!1,f,!1):new A.bD(D.a3,g,"",l*100,l,!1,k,0,f,!1,f,!1))
v+=n-1}return e},
emG(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=B.d([],x.U),a0=new A.cDN(a2),a1=new A.cDW(a2)
for(w=B.A(a2),v=w.c,w=w.i("cl<1>"),u=0;u<a2.length;++u){t=a2[u]
s=t.a
r=s===D.am
q=!1
if(r){p=$.a43()
o=t.c
if(p.b.test(o)){p=u-1
if(!a1.$1(p))if(!J.q(a0.$1(p),"a")){p=u+1
if(a1.$1(p)){q=a2[p].e
q=(q==null?0:q)>=10&&o==="buck"}}else q=!0}}if(q){s=B.aD(d)
if((s==null?e:s.c)==="a")d.pop()
t=new A.bD(D.a3,t.b,"",100,1,!0,!0,0,e,!1,e,!1)}else{q=!1
if(r)if(t.c==="couple"){r=$.a43()
p=u+1
o=a0.$1(p)
r=r.b
if(!r.test(o))if(J.q(a0.$1(p),"of")){q=a0.$1(u+2)
r=r.test(q)}else r=q
else r=!0}else r=q
else r=q
if(r){s=B.aD(d)
if((s==null?e:s.c)==="a")d.pop()
u+=J.q(a0.$1(u+1),"of")?2:1
d.push(new A.bD(D.a3,"couple","",200,2,!0,!0,0,e,!1,e,!1))
continue}else if(s!==D.a3){d.push(t)
continue}else{s=$.a43()
n=u+1
r=a0.$1(n)
if(s.b.test(r)){s=!1
if(J.d_S(a0.$1(n),"pound"))if(J.q(a0.$1(u+2),"of"))if(!B.ew(t.b,"\xa3",0)){s=u+3
r=new B.cl(a2,s,e,w)
r.eh(a2,s,e,v)
r=r.B(0,new A.cDM())
s=r}if(s){u=n
continue}t=new A.bD(D.a3,t.b,"",t.d,t.e,!0,t.r,0,e,!1,e,!1)
u=n}else{s=$.d_e()
r=a0.$1(n)
if(s.b.test(r)&&t.e!=null){s=t.e
s.toString
d.push(new A.bD(D.a3,t.b,"",s,e,!0,!0,0,e,!1,e,!1))
u=n
continue}}}}s=t.e
if(s!=null){m=u+1
l=m
for(;;){r=B.b("^(?:and|um|uh|er|erm|like)$",!0,!1,!1)
q=a0.$1(l)
if(!r.b.test(q))break;++l}if(a1.$1(l)&&a2[l].e!=null){r=a2[l].e
r.toString
q=$.d_e()
n=l+1
p=a0.$1(n)
k=q.b.test(p)
q=B.b("^\\d\\d$",!0,!1,!1)
p=a2[l]
j=q.b.test(p.b)||r>=10
i=A.eki(a2,u)
q=B.b("^(?:for|at|on|from|to|in|of|and|into)$",!0,!1,!1)
p=a0.$1(n)
h=q.b.test(p)
g=l===m||!J.q(a0.$1(m),"and")
q=r<100
f=!1
if(q)if(j){if(!J.q(a0.$1(u-1),"not")){p=!1
if(t.a===D.a3){o=B.b("^[a-z]",!0,!1,!1)
if(o.b.test(t.b)){p=B.b("^\\d",!0,!1,!1)
o=a2[l]
p=p.b.test(o.b)}}if(!p)if(g)if(!a2[l].f){p=$.a43()
o=a0.$1(n)
if(!p.b.test(o)){p=B.b("^(?:am|pm|more|less|percent|minutes?|hours?|days?|weeks?|miles?|people|years?|months?)$",!0,!1,!1)
o=a0.$1(n)
if(!p.b.test(o))if(s<1000)if(!h||!i||t.f){p=!1
if(i)if(!A.em0(a2,n))if(n<a2.length){o=a2[n]
if(o.a===D.am){p=$.jd().j(0,o.c)
p=!p&&!t.f}}p=!p}else p=f
else p=f
else p=f}else p=f}else p=f
else p=f
else p=f}else p=f
f=p}if(k&&q||f){d.push(new A.bD(D.a3,t.b+" "+a2[l].b,"",s*100+r,e,!0,!0,0,e,!1,e,!1))
u=k?n:l
continue}}}d.push(t)}return d},
em0(d,e){var w=d.length,v=e
for(;;){if(!(v<w&&d[v].a!==D.c0))break
if(d[v].a===D.a3)return!0;++v}return!1},
eki(d,e){var w,v,u
for(w=e-1;w>=0;--w){v=d[w]
u=v.a
if(u===D.a3||u===D.c0)return!1
if(u===D.am){v=$.jd().j(0,v.c)
v=!v}else v=!1
if(v)return!0}return!1},
tq:function tq(d,e){this.a=d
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
qn:function qn(d){this.a=d},
aHg:function aHg(){},
aHe:function aHe(d){this.a=d},
aHf:function aHf(){},
cCN:function cCN(d,e){this.a=d
this.b=e},
cCM:function cCM(d,e,f){this.a=d
this.b=e
this.c=f},
cGX:function cGX(d){this.a=d},
cGY:function cGY(){},
cE1:function cE1(d){this.a=d},
cDN:function cDN(d){this.a=d},
cDW:function cDW(d){this.a=d},
cDM:function cDM(){},
p6:function p6(d,e,f){this.a=d
this.b=e
this.c=f},
cGV:function cGV(){},
cGW:function cGW(d){this.a=d},
cGU:function cGU(d){this.a=d},
cGN:function cGN(){},
erQ(d){return $.dn2=d},
eom(d){return d instanceof A.PA&&d.bA.length!==0}},D,E,F,G,I,H,K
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
A.qp.prototype={}
A.Et.prototype={}
A.aIk.prototype={
gEo(){var w,v,u,t,s,r,q,p=this,o=p.b
if(o===$){w=x.N
w=B.D(w,w)
for(v=p.a,u=v.length,t=0;t<v.length;v.length===u||(0,B.p)(v),++t){s=v[t]
r=s.b
r=B.C(r.toLowerCase(),"&","and")
q=B.b("[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",!0,!1,!1)
r=C.c.c0(C.c.W(B.C(r,q," ")),B.b("\\s+",!0,!1,!1))
w.n(0,s.a,new B.ar(r,A.dn4(),B.A(r).i("ar<1,j>")).aa(0," "))}p.b!==$&&B.aB()
p.b=w
o=w}return o},
guL(){var w=this.a
return new B.o(w,new A.aIl(),B.A(w).i("o<1>"))},
nC(d){var w,v,u,t,s,r,q,p=this,o=A.xW(d),n=o.length
if(n===0)return null
for(w=p.a,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u){t=w[u]
if(p.gEo().h(0,t.a)===o)return t}if(n>=4)for(n=p.guL(),w=J.a0(n.a),n=new B.cr(w,n.b),v=x.s;n.k();){s=w.gu()
r=B.d(p.gEo().h(0,s.a).split(" "),v)
if(r.length>1&&C.b.j(r,o)&&!$.jd().j(0,o))return s}for(n=$.AK(),n=new B.cD(n,B.G(n).i("cD<1,2>")).gH(0);n.k();){q=n.d
if(q.b.b.B(0,new A.aIx(o))){t=p.w6(q.a)
if(t!=null)return t}}return null},
w6(d){var w,v,u,t,s,r=this,q=$.AK().h(0,d)
q.toString
for(w=r.guL(),v=J.a0(w.a),w=new B.cr(v,w.b),u=q.b;w.k();){t=v.gu()
s=r.gEo().h(0,t.a)
s.toString
if(u.B(0,new A.aIy(s)))return t}for(w=r.guL(),v=J.a0(w.a),w=new B.cr(v,w.b);w.k();){t=v.gu()
if(u.B(0,new A.aIz(" "+B.e(r.gEo().h(0,t.a))+" ")))return t}for(w=r.guL(),v=J.a0(w.a),w=new B.cr(v,w.b),q=q.c;w.k();){u=v.gu()
if(q.j(0,u.c))return u}return null},
HK(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=" "+A.d0L(d)+" "
for(w=this.a,v=w.length,u=null,t=0,s=0;s<w.length;w.length===v||(0,B.p)(w),++s){r=w[s]
for(q=r.w,p=q.length,o=0;o<q.length;q.length===p||(0,B.p)(q),++o){n=q[o]
m=n.length
if(m>t){l=B.C(n.toLowerCase(),"&","and")
k=B.b("[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",!0,!1,!1)
l=C.c.W(B.C(l,k," "))
l=B.ew(j," "+l+" ",0)}else l=!1
if(l){t=m
u=r}}}return u},
a27(a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=this,a2=null,a3="[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",a4=a1.guL(),a5=B.a3(new B.o(a4,new A.aIo(a1,a6),a4.$ti.i("o<v.E>")))
if(a5!=null)return new B.c(a5,a2)
for(a4=a6.e.a,w=a4.length,v=a6.c,u=0;t=a4.length,u<t;a4.length===w||(0,B.p)(a4),++u){s=a4[u]
r=a1.w6(s)
t=r!=null
if(t&&s==="pets"){q=$.d_h().h(0,s)
q.toString
p=new A.aIp(a6)
o=new B.o(q,p,B.A(q).i("o<1>"))
for(q=C.b.gH(q),p=new B.cr(q,p);p.k();){n=q.gu()
for(m=a1.guL(),l=J.a0(m.a),m=new B.cr(l,m.b),n=n.b;m.k();){k=l.gu()
j=k.b
j=B.C(j.toLowerCase(),"&","and")
i=B.b(a3,!0,!1,!1)
j=C.c.W(B.C(j,i," "))
if(n.b.test(j))return new B.c(k,a2)}}q=$.d_h().h(0,s)
q.toString
if(C.b.B(q,new A.aIq(r))&&!o.ga3(0)){h=o.gH(0)
if(!h.k())B.a5(B.aW())
return new B.c(r,h.gu().a)}}if(t)return new B.c(r,s==="fuel"&&C.b.gE(a4)!=="fuel"?"Car":a2)
g=$.d_h().h(0,s)
if(g==null)continue
for(t=g.length,f=a2,e=0;e<g.length;g.length===t||(0,B.p)(g),++e){d=g[e]
for(q=a1.guL(),p=J.a0(q.a),q=new B.cr(p,q.b),n=d.c.b,m=d.b;q.k();){l=p.gu()
k=l.b
k=B.C(k.toLowerCase(),"&","and")
j=B.b(a3,!0,!1,!1)
k=C.c.W(B.C(k,j," "))
if(!m.b.test(k))continue
if(n.test(v))return new B.c(l,a2)
if(f==null)f=new B.c(l,d)}}if(f!=null){a0=B.a3(new B.o(g,new A.aIr(a6),B.A(g).i("o<1>")))
a4=f.a
w=a0==null?a2:a0.a
return new B.c(a4,w==null?$.AK().h(0,s).a:w)}}if(t===0||!F.a2Q.j(0,C.b.gE(a4)))for(a4=a1.guL(),w=J.a0(a4.a),a4=new B.cr(w,a4.b);a4.k();){v=w.gu()
t=B.b("^(?:online )?shopping$|^purchases?$|^einkaufen$",!0,!1,!1)
q=v.b
q=B.C(q.toLowerCase(),"&","and")
p=B.b(a3,!0,!1,!1)
q=C.c.W(B.C(q,p," "))
if(t.b.test(q))return new B.c(v,a2)}return F.r8}}
A.aIA.prototype={
R0(d,e){var w,v,u,t,s,r,q,p,o=B.H(x.N)
for(w=this.b,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u)o.D(0,w[u].b)
for(v=J.a0(e),t=B.A(w),s=t.i("o<1>"),t=t.i("es<1,j>");v.k();){r=v.gu()
if(r.at||r.a===0)continue
if(C.b.B(d,new A.aIF(r)))continue
if(this.aFf(Math.abs(r.a)))continue
q=o.a===1?o.gX(0):B.a3(new B.es(new B.o(w,new A.aIG(r),s),new A.aIH(),t))
if(q!=null){p=E.xf(q)
r.ch=p.a
if(!p.b)r.f=!0}}},
aFf(d){var w=!1
if(C.e.S(d,100)===0)if(!C.b.B(this.b,new A.aIC(d))){w=B.b("(?<!\\d)"+C.e.a5(d,100)+"\\.00(?!\\s*(?:dollars|\\d))",!0,!1,!1)
w=w.b.test(this.a)}return w}}
A.asc.prototype={
grk(){var w,v,u=this,t=u.e
if(t===$){w=u.d
v=B.al(B.L(w),B.U(w),B.ac(w),0,0,0,0)
u.e!==$&&B.aB()
u.e=v
t=v}return t},
gjC(){var w=B.x(this.b,x.a)
C.b.C(w,this.f)
return w},
b1i(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=new A.c9o(j),h=new A.c9m(j),g=new A.c9p(),f=new A.c9h(j,new A.c9i(j)),e=j.c,d=$.dPM().q(e)
if(d==null)d=$.dPJ().q(e)
if(d!=null){e=d.b
w=e[1]
w.toString
v=i.$1(w)
w=v.b
u=B.aD(w)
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
return new B.I(s,e,v.c)}d=$.dPx().q(e)
r=B.aD(J.bO(j.b,new A.c9f()))
if(d!=null&&r!=null){e=d.b[1]
e.toString
w=j.f
f.$3(r,e,w)
return new B.I(j.gjC(),w,B.H(x.a))}q=new A.c9k()
d=$.dPF().q(e)
w=!1
if(d!=null){s=d.b
p=s[2]
p.toString
if(q.$1(p)){w=s[3]
w.toString
w=q.$1(w)}}if(w){e=B.b("\\b(?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\b",!1,!1,!1)
w=d.b
s=w[1]
s.toString
s=e.q(s)
o=s==null?null:s.b[0]
if(o==null)o=""
return i.$1(C.c.W(o+" "+B.e(w[2])+" "+B.e(w[4])+", "+o+" "+B.e(w[3])+" "+B.e(w[5])))}d=$.dPH().q(e)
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
return i.$1(B.e(w)+" "+B.e(s)+", "+B.e(p)+" "+B.e(g.$1(n-h.$1(e))))}d=$.dPA().q(e)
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
return i.$1(B.e(w)+" "+B.e(g.$1(s-h.$1(p)))+", "+B.e(e[3])+" "+B.e(e[4]))}d=$.dPC().q(e)
if(d!=null){w=d.b
s=w[1]
s.toString
s=h.$1(s)
w=w[3]
w.toString
w=s>h.$1(w)}else w=!1
if(w){e=d.b
v=i.$1(B.e(e[2])+" "+B.e(e[1]))
m=A.A6(j.a,v.a,B.e(e[3])+" "+B.e(e[4]),j.d).j1()
e=B.x(v.b,x.a)
C.b.C(e,m.b)
return new B.I(m.a,e,v.c)}d=$.dPG().q(e)
if(d!=null){e=d.b[3]
e.toString
return i.$1(e)}d=$.dPz().q(e)
if(d!=null){e=d.b[1]
e.toString
v=i.$1(e)
l=j.a.gja().w6("gifts")
e=v.b
w=J.am(e)
if(w.gt(e)>1&&l!=null)for(e=w.gH(e),w=l.a;e.k();){s=e.gu()
if(!(s.x!=null&&s.w!=null)&&s.y==null){s.b=w
s.y=null
s.f=s.Q=!1
s.as=null}}return v}d=B.b("^(.*\\d.*\\d)[\\s,.]+(?:no|sorry|wait)[\\s,]+(.*\\d.*\\d.*)$",!1,!1,!1).q(e)
if(d!=null){e=new A.c9l(j)
w=d.b
s=w[1]
s.toString
k=e.$1(s)
s=w[2]
s.toString
m=e.$1(s)
e=J.am(k)
if(e.gt(k)>1&&J.aE(m)>=e.gt(k)&&B.bl(k,0,x.N).aQ(0,new A.c9g(m))){e=w[2]
e.toString
return i.$1(e)}}return null},
bai(){var w,v,u,t,s,r,q,p,o,n=this,m=n.b1i()
if(m!=null)return m
w=n.c
v=$.dPK().q(w)
if(v!=null){w=n.a
u=v.b
t=u[1]
t.toString
s=n.d
r=A.A6(w,n.b,t,s).j1()
q=A.A6(w,r.a,"make it "+B.e(u[2]),s).j1()
s=r.b
u=x.a
w=B.x(s,u)
C.b.C(w,q.b)
u=B.bv(r.c,u)
u.C(0,q.c)
return new B.I(q.a,w,u.ds(J.e3V(s)))}p=$.dPD().q(w)
if(p==null)return null
w=new A.caa(n)
u=p.b
t=u[2]
t.toString
t=w.$1(t)
s=u[4]
s.toString
o=t-w.$1(s)
if(o<=0)return null
return A.A6(n.a,n.b,B.e(u[1])+C.h.ar(o/100,2)+", "+B.e(u[3])+" "+B.e(u[4]),n.d).j1()},
b9i(){var w,v,u,t,s=this,r=B.b("\\b(?:of (?:that|which|it)|from that)\\b",!0,!1,!1),q=B.x(s.gjC(),x.a),p=q.length,o=s.c,n=r.b,m=s.f,l=B.A(m).i("o<1>"),k=0
for(;k<q.length;q.length===p||(0,B.p)(q),++k){w=q[k]
v=!0
if(w.e){u=w.db
if(u!=null)if(u.a!==w.a){v=w.dx
if(v==null)v=""
v=!n.test(v)}}if(v)continue
t=B.aD(new B.o(m,new A.ca_(w),l))
if(t==null||t.a!==w.a)continue
if(n.test(o.toLowerCase()))v=m.length<2
else{v=B.b("^\\W*and\\b",!0,!1,!1)
v=!v.b.test(o)}if(v)continue
if(!C.b.V(m,w)){w.e=!1
s.r.D(0,w)}return}},
baa(){var w,v,u,t,s,r,q,p,o=this,n=o.c,m=$.dPL().q(n)
if(m==null)return null
w=m.b
v=C.c.R(n,0,w.index)
w=w[1]
w.toString
w=A.d1(w).a
u=B.a3(new B.o(w,new A.ca0(),B.A(w).i("o<1>")))
if(u!=null){n=B.b("\\d.*\\d",!0,!1,!1)
n=!n.b.test(v)}else n=!0
if(n)return null
t=o.fk(u,D.ct)
s=new A.ca4()
n=o.a
w=B.d([],x.R)
for(r=o.b,q=J.a0(r);q.k();)w.push(q.gu().aX())
q=o.d
p=A.A6(n,w,v,q).j1()
w=p.b
if(J.aE(w)>=2)w=!J.q(s.$1(w),t)&&!J.q(s.$1(p.a),t)
else w=!0
if(w)return null
return A.A6(n,r,v,q).j1()},
aSa(){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.c,i=$.dPI().q(j)
if(i==null||!C.c.j(C.c.R(j,0,i.b.index),B.b("[a-zA-Z]",!0,!1,!1)))return null
w=C.c.A(C.c.A(C.c.F(C.c.a8(j,i.gbn()),B.b("^or .*i think(?: it was)? (?=\\S*\\d\\W*$)",!1,!1,!1),"or "),B.b("\\b(them|those|the) two\\b",!1,!1,!1),new A.c84()),B.b("^both ([a-z ]+?) and (yesterday|today|paypal|cash|card)\\W*$",!1,!1,!1),new A.c85())
v=B.b("^(?:forget|scratch|delete|cancel) (?:that|it)\\b[\\s,.]*(?=[a-z].*\\d)",!1,!1,!1).q(w)
j=B.d([C.c.R(j,0,i.b.index)],x.s)
u=v==null
if(!u){t=v.b[0]
t.toString
j.push(t)}u=u?null:v.gbn()
j.push(C.c.a8(w,u==null?0:u))
s=k.b
u=x.R
r=B.d([],u)
t=x.a
q=B.H(t)
for(p=j.length,o=k.a,n=k.d,m=0;m<j.length;j.length===p||(0,B.p)(j),++m){l=new A.asc(o,s,j[m],n,B.d([],u),B.H(t)).j1()
s=l.a
C.b.C(r,l.b)
q.C(0,l.c)}return new B.I(s,r,q.ds(B.ek(r,t)))},
j1(){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.bai(),j=k==null?l.baa():k
if(j==null)j=l.aSa()
if(j!=null)return j
k=l.c
w=C.c.F(k,B.b("(?<=\\d.*\\b(?:month|monthly|year|yearly|week|weekly)\\b.*)[\\s,]+(?:and\\s+)?(?:from|starting|as of)\\s+(?:january|february|march|april|may|june|july|august|september|october|november|december)\\s+[$\xa3\u20ac]?(?:3[2-9]|[4-9]\\d|\\d{3}|\\d+[.,]\\d\\d)\\W*$",!1,!1,!1),"")
v=B.b("[\\s,.]*\\b(?:(?:and\\s+)?(?:with|add|make)\\s+(?:a\\s+|the\\s+)?)?(?:note|memo)(?:\\s*:|\\s+(?:that\\s+says|saying|down))?\\s+(?!pad|book)(.+)$",!1,!1,!1).q(w)
if(v!=null)if(!J.dm(l.b,new A.cad())){u=B.b("\\d|\\b(?:note|memo)\\s*:",!0,!1,!1)
u=u.b.test(w)}else u=!0
else u=!1
if(u){u=v.b
t=u[1]
t.toString
t=C.c.W(t)
s=B.b("[.,;!?\\s]+$",!0,!1,!1)
l.w=A.lw(B.C(t,s,""))
w=C.c.R(w,0,u.index)}r=A.d1(C.c.A(C.c.F(B.aq(w,B.b("(\\d (?:in )?(?:cash|paypal)) (?=(?!(?:from|to|into|onto|for|and|at|in|on|out|back|account|payment|then|machine)\\b)[a-z][^\\d,]* [$\xa3\u20ac]?\\d)",!1,!1,!1),new A.cae(),null),B.b("(?<=\\d[\\s,.]+)(?:fifty[ -]fifty|50[ /-]50)(?=\\s+with\\b|\\W*$)",!1,!1,!1),", split in half"),B.b("^(.*?)\\b(?:every month|monthly)\\b(.*\\d.*?)[\\s,]+on the (\\d{1,2}(?:st|nd|rd|th))\\W*$",!1,!1,!1),new A.caf()))
if(A.eef(l,r))return new B.I(l.gjC(),l.f,l.r)
A.eei(l,r)
l.aUA(r)
if(!l.aFE(r))l.a9I(r.a)
if(l.w!=null){u=l.f
q=B.aD(u)
if(q==null)q=B.aD(J.bO(l.b,new A.cag()))
if(q!=null){if(!C.b.j(u,q))l.r.D(0,q)
u=l.w
u.toString
q.c=u}}for(u=l.b,t=J.aY(u),s=t.gH(u),p=l.f,o=l.r;s.k();){n=s.gu()
if(n.e&&n.at&&n.y!=null&&C.b.B(p,new A.cah(n))){n.e=!1
o.D(0,n)}}for(s=p.length,m=0;n=p.length,m<n;p.length===s||(0,B.p)(p),++m){q=p[m]
q.k1=k
q.Q7()}if(n!==0){l.b9i()
for(k=t.gH(u);k.k();)k.gu().dy=!1}return new B.I(l.gjC(),p,o)},
aFE(d){var w,v,u,t,s,r,q,p,o,n,m=J.bO(this.b,new A.c6W()),l=B.x(m,m.$ti.i("v.E"))
m=d.a
w=B.A(m).i("o<1>")
v=B.x(new B.o(m,new A.c6X(),w),w.i("v.E"))
m=l.length
w=!0
if(m>=2)if(v.length===m){m=B.b("^(?:!!? )?(?:(?:no|they|they're|are|were|it's) )*(?:both|all)\\b.*(?:\\bwrong\\b|\\bshould\\b|\\bincorrect\\b|\\bnot right\\b|!!)",!0,!1,!1)
w=d.gc5()
m=!m.b.test(w)}else m=w
else m=w
if(m)return!1
for(m=this.r,w=x.U,u=0;u<l.length;++u){t=l[u]
s=t.aX()
s.db=null
t.db=s
s=v[u]
r=B.d([],w)
for(q=t.c.toLowerCase().split(" "),p=q.length,o=0;o<p;++o){n=q[o]
if(n.length!==0)r.push(A.p5(n,n))}s=Math.abs(this.fk(s,r))
t.a=t.a<0?-s:s
m.D(0,t)}return!0},
aUA(d){var w,v,u,t,s,r,q,p=this
d.bY(B.b("(?<![^ ])(?:(?:in |for |about |after )?\\$?\\d+ (?:minutes?|mins?|hours?|hrs?|miles?|km|kilometers?|kilometres?|kg|kilos?|grams?|g|lbs?|oz|ounces?|gallons?|liters?|litres?|ml|nights?|degrees?|inch(?:es)?|feet|gb|tb|calories|steps|points|stops)(?: of)?)(?![^ ])",!0,!1,!1),new A.c8e())
d.bY(B.b("(?<![^ ])(?:(?:somewhere |something )?between (\\$?\\d+) and (\\$?\\d+)(?:(?: ,)?(?: so| well)? (?:let's say|say|call it|let's go with|put) (\\$?\\d+))?)(?![^ ])",!0,!1,!1),new A.c8f())
d.bY(B.b("(?<![^ ])(?:\\$?\\d+ percent(?: (?:off|discount|tip))?)(?![^ ])",!0,!1,!1),new A.c8g())
d.bY(B.b("(?<![^ ])(?:(?:me and |us |all )?(?:for |of |with )?\\d{1,2} (?:people|persons|adults|friends|guys|of us|of them|co-?workers|colleagues|kids(?= .*\\d)|children(?= .*\\d)))(?![^ ])",!0,!1,!1),new A.c8i(d))
A.a3d(d,p.d,!1)
for(w=d.a.length-2,v=x.F;w>0;--w){u=d.a
t=!1
if(u[w].x!=null)if(u[w-1].a===D.a3){s=u[w+1]
if(s.a===D.am){t=$.jd().j(0,s.c)
t=!t}}if(t){t=w+1
s=B.A(u)
r=s.c
s=s.i("cl<1>")
q=new B.cl(u,0,t,s)
q.eh(u,0,t,r)
q=B.x(q,v)
q.push(D.Gv)
s=new B.cl(u,t,null,s)
s.eh(u,t,null,r)
C.b.C(q,s)
d.a=q}}d.bY(B.b("(?<![^ ])(?:in (?:the next )?(?:\\d{1,2}|a|a few) (?:days?|weeks?|months?|years?))(?![^ ])",!0,!1,!1),new A.c8j())
if(A.dj(d.a).length===0)d.bY(B.b("(?<![^ ])(?:(?:at|by|around|until|till) (\\d{1,2})(?=$| [,.]| and| tomorrow| \\^))(?![^ ])",!0,!1,!1),new A.c8k())
d.bY(B.b("(?<![^ ])(?:(?:line|number|gate|platform|iphone|ipad|ps|playstation|galaxy|pixel|room|route|bus|terminal|flight|episode|season|part|volume|chapter|version|windows|table|highway|interstate|exit|aisle|pump|section|zone|size|level|year|grade|unit|apartment|fifa|formula|bay|kiosk number|register|lane|spot|page|chapter) (\\d{1,4}))(?![^ ])",!0,!1,!1),new A.c8l(d))
p.b0a(d)
p.aVI(d)
p.a.HU(d)
p.aW3(d)
p.aMn(d)},
aW3(d){var w,v,u,t=B.H(x.N)
for(w=J.a0(this.b);w.k();){v=w.gu()
if(v.e)t.C(0,A.Mq(v))}for(w=A.v9(d.a),v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u)t.D(0,w[u].c)
d.bY(B.b("(?<![^ ])(?:(?:, )?(?:it was |that was )?(?:not|wasn't) (?:at |the |from |for )*([a-z][^ ]*)(?: (?:,|but|it was|that was))*)(?![^ ])",!0,!1,!1),new A.c8M(this,t,d))},
b0a(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h
d.bY(B.b("(?<![^ ])(?:(\\d{1,2}) ((?:[a-z][^ ]* ){0,4}?)(?:(?:at|for|,) )?(\\$?\\d+) (?:each|apiece|a piece|a pop|per (?:person|piece|ticket|item|head)|a head))(?![^ ])",!0,!1,!1),new A.c9a(this))
d.bY(B.b("(?<![^ ])(?:(\\$?\\d+) (?:each|apiece)(?: for)?)(?![^ ])",!0,!1,!1),new A.c9b())
d.bY(B.b("(?<![^ ])(?:(\\d{1,2}) x (\\$?\\d+)|(\\d{1,2}) times (\\$?\\d+))(?![^ ])",!0,!1,!1),new A.c9c(this))
w=d.a
v=B.H(x.S)
for(u=w.length-2;u>=0;--u){t=w[u]
s=!0
if(t.a===D.a3)if(!t.f){s=t.e
s=(s==null?99:s)>30}if(s)continue
r=u+1
q=w[r]
s=!1
if(u>0)if(w[u-1].c==="for"){p=t.e
p.toString
if(p>1)if(p<13)if(q.a!==D.a3){if(q.c===","){s=u+2
s=s<w.length&&w[s].a===D.a3}}else s=!0}if(s){o=q.a===D.a3?u+2:u+3
if(o<w.length){s=w[o]
s=s.a!==D.am||s.c==="and"}else s=!0
if(s)v.D(0,u)
continue}if(q.a!==D.am)continue
s=q.c
p=!1
if(s==="for"){n=u+2
if(n<w.length)if(w[n].a===D.a3){p=t.e
p=(p==null?0:p)<13}}if(p){v.D(0,u)
continue}p=$.jd().j(0,s)
if(!p){p=B.b("^(?:groceries|clothes|dollars?)$",!0,!1,!1)
s=p.b.test(s)}else s=!0
if(s)continue
m=r
for(;;){if(m<w.length)s=(w[m].a!==D.a3||v.j(0,m))&&w[m].a!==D.c0
else s=!1
if(!s)break;++m}s=w.length
if(m>=s||w[m].a!==D.a3||m-u>10)continue
p=m+1
l=p<s?w[p]:null
k=C.b.B(C.b.b3(w,r,Math.min(m,u+4)),new A.c9d())||C.b.B(A.dj(C.b.b3(w,r,m)),new A.c9e())
s=B.b("^(?:for|at|were|was|came|cost|to|is|of)$",!0,!1,!1)
p=w[m-1]
j=s.b.test(p.c)
i=!0
if(l!=null)if(l.a===D.am){s=$.jd()
p=l.c
s=s.j(0,p)
if(s){s=B.b("^(?:for|on|at|and)$",!0,!1,!1)
s=!s.b.test(p)}else s=!1
s=s||p==="and"||p==="at"||p==="on"
i=s}h=A.efC(w,u)
s=!1
if(k){p=!j
if(!p||i)s=!(h&&p)}if(s)v.D(0,u)}if(v.a===0)return
s=B.d([],x.U)
for(u=0;u<w.length;++u)if(!v.j(0,u))s.push(w[u])
d.a=s},
aVI(d){var w,v,u=B.aD(J.bO(this.b,new A.c8x()))
if(u!=null&&u.at&&u.y!=null)d.bY(B.b("(?<![^ ])(?:^(?:and |also |then )+(?:a |another |one |another one |maybe )*(?:called |named |for |category (?:called |named )?)?([a-z][^ ]+(?: (?:and |& )?[a-z][^ ]+)?)$)(?![^ ])",!0,!1,!1),new A.c8y())
if(!C.c.j(d.gc5(),"categor"))return
d.bY(B.b("(?<![^ ])(?:(?:in |into |under )?(?:the |that )?same category(?: too| as well)?)(?![^ ])",!0,!1,!1),new A.c8z())
w=new A.c8G()
v=new A.c8v(d,new A.c8t(),w)
v.$2(B.b("(?<![^ ])(?:((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}) (?:as|is) (?:a |its |my )?(?:new |own |separate )?category)(?![^ ])",!0,!1,!1),1)
v.$2(B.b("(?<![^ ])(?:(?:(?:(?:i(?:'d| would)? (?:want|need|like|love)(?: to)?|can you|could you|would you|please|let's|just|go ahead and|and|then|also|to) )*(?:create|make|add|start|open|set up|have|need|want|like|get|do)(?: me| us)? |in |into |under |to |with |as |put (?:it|that|this|them) (?:in|into|under) )*(?:a |an |the |its |it's |their |some |one |another )*(?:brand )?(?:new|separate|own|extra|additional) categor(?:y|ies)(?: please)?(?: for (?:it|that|this))?(?: (?:called|named|name it|call it|titled|labeled|labelled|for|which is called|that's called|and call it|and name it|is|,|:|should be called|with the name))*(?: ((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}))?)(?![^ ])",!0,!1,!1),1)
v.$2(B.b("(?<![^ ])(?:(?:(?:put|file|move) (?:it|that|this|them) )?(?:in|into|under|to) (?:a |an |the )?category (?:called|named) ((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}))(?![^ ])",!0,!1,!1),1)
v.$2(B.b("(?<![^ ])(?:(?:(?:i(?:'d| would)? (?:want|need|like|love)(?: to)?|can you|could you|would you|please|let's|just|go ahead and|and|then|also|to) )*(?:create|make|add|start|open|set up|have|need|want|like|get|do)(?: me| us)? (?:a |an |the |another )?categor(?:y|ies)(?: (?:called|named|name it|call it|titled|labeled|labelled|for|which is called|that's called|and call it|and name it|is|,|:|should be called|with the name))*(?: ((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}))?)(?![^ ])",!0,!1,!1),1)
v.$2(B.b("(?<![^ ])(?:(?:(?:i(?:'d| would)? (?:want|need|like|love)(?: to)?|can you|could you|would you|please|let's|just|go ahead and|and|then|also|to) )*(?:create|make|add|start|open|set up|have|need|want|like|get|do)(?: me| us)? (?:a |an |the |another )?((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}) category)(?![^ ])",!0,!1,!1),1)
d.bY(B.b("(?<![^ ])(?:(?:put (?:it|that|this|them) )?(?:(?:in|into|under|to|as|for) )?(?:the |my )?category (?:is |should be |called |to |, )?((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3})|(?:(?:in|into|under|to|as) )(?:the |my )?((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}) category)(?![^ ])",!0,!1,!1),new A.c8A(w))
d.bY(B.b("(?<![^ ])(?:\\* (?:for (?:it|that|this|them)|and put (?:it|that|this|them) (?:in (?:there|it)|there)|please))(?![^ ])",!0,!1,!1),new A.c8B())
d.bY(B.b("(?<![^ ])(?:(?:in(?:to)?|under) (?:there|it))(?![^ ])",!0,!1,!1),new A.c8C())},
aMn(d){d.bY(B.b("(?<![^ ])(?:(?:that|it|this|they)(?:'s| was| is| were) (?:actually|really|well))(?![^ ])",!0,!1,!1),new A.c7X())
d.bY(B.b("(?<![^ ])(?:(?:(?:(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)|, |\\.|um|uh|but|and|ah) )*(?:no(?! (?:idea|problem|problems|more|longer|one|thanks|thank|worries|wonder|clue|matter|way|name|frills|nothing|big|joke|kidding|money|cash|fixed|recurring))|nope|sorry|i mean|i meant|correction|scratch that(?= .*\\d)|oops|my bad|my mistake|or rather|rather|i misspoke|that's wrong|that was wrong|that's not right|wrong)(?: (?:(?:no(?! (?:idea|problem|problems|more|longer|one|thanks|thank|worries|wonder|clue|matter|way|name|frills|nothing|big|joke|kidding|money|cash|fixed|recurring))|nope|sorry|i mean|i meant|correction|scratch that(?= .*\\d)|oops|my bad|my mistake|or rather|rather|i misspoke|that's wrong|that was wrong|that's not right|wrong)|(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)|,|um|uh|it was|that was)(?=.))*)(?![^ ])",!0,!1,!1),new A.c7Y())
d.bY(B.b("(?<![^ ])(?:(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)(?: (?:(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)|,|um|uh))*)(?![^ ])",!0,!1,!1),new A.c7Z())
d.bY(B.b("(?<![^ ])(?:!{1,2}(?: (?:, )?!{1,2})+)(?![^ ])",!0,!1,!1),new A.c8_())},
a9I(b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8=B.aM([0],x.S),a9=B.H(x.N)
for(w=a6.b,v=J.aY(w),u=v.gH(w);u.k();){t=u.gu()
if(t.e)a9.C(0,A.Mq(t))}for(u=a9.$ti,t=u.i("ik<1>"),u=u.c,s=B.A(b0),r=s.c,s=s.i("cl<1>"),q=0;q<b0.length;++q){p=b0[q]
o=p.a
if(o===D.fz)a8.D(0,q)
if(o===D.c0&&q+1<b0.length)a8.D(0,q)
n=q>0
if(n){m=p.c
m=m==="and"||m==="then"||m==="but"}else m=!1
if(m){l=C.b.b3(b0,a8.e4(0,I.hL),q)
k=A.v9(l)
if(!(C.b.B(k,new A.c7d(a9))&&C.b.aQ(l,new A.c7e())&&C.b.aQ(k,new A.c7f(a9))))a8.D(0,q)}m=!1
if(n)if(o!==D.am)if(o===D.a3){n=q+1
if(n<b0.length){m=B.b("^(?:of|more|less|extra)$",!0,!1,!1)
n=b0[n]
n=m.b.test(n.c)}else n=m}else n=m
else n=!0
else n=m
if(n){n=new B.cl(b0,q,a7,s)
n.eh(b0,q,a7,r)
n=n.fC(0,9)
j=new B.ar(n,new A.c7q(),n.$ti.i("ar<aN.E,j>")).aa(0," ")+" "
n=$.dPE()
m=!1
if(n.b.test(j)){n=q-1
i=b0[n].a
if(i!==D.fz){h=!1
if(i===D.a3)if(p.c==="of"){i=B.b("^of (?:that|which) (?!was|is|for|went|goes)(?:[a-z][^ ]* ){0,2}\\$?\\d",!0,!1,!1)
i=!i.b.test(j)}else i=h
else i=h
if(!i){m=B.b("^(?:of|delete|remove|cancel|keep|change|make|put|move|the|for|scratch|undo|forget|is|was|split|half|except|but|set|add|swap|on|at|in|clear|erase|drop|correct|scrap|wipe|all|some|most|me|pays|owes|pay)$",!0,!1,!1)
n=b0[n]
n=!m.b.test(n.c)}else n=m}else n=m}else n=m
if(n)a8.D(0,q)
for(n=new B.ik(a9,a9.r,t),n.c=a9.e,m=q-1;n.k();){i=n.d
i=B.b("^(?:the |my )?"+B.fb(i==null?u.a(i):i)+"(?:'s)?(?: one)? (?:was|were|is|should|came|cost)(?: |$)",!0,!1,!1)
if(i.b.test(j)){g=b0[m].c
i=B.b("^(?:except|but|of|not)$",!0,!1,!1)
if(!i.b.test(g))i=g!=="and"||a8.j(0,m)
else i=!1
if(i)a8.D(0,q)}}}if(o===D.am){o=$.jd().j(0,p.c)
o=!o}else o=!1
if(o)a9.D(0,p.c)}f=B.x(a8,a8.$ti.c)
C.b.ha(f)
a9=x.U
e=B.d([],a9)
for(u=x.F,t=a6.f,s=x.a,r=a6.r,d=0;o=f.length,d<o;){n=f[d];++d
a0=C.b.b3(b0,n,d<o?f[d]:b0.length)
o=B.a3(a0)
a1=(o==null?a7:o.a)===D.fz?C.b.gE(a0).c:""
o=B.d([],a9)
for(n=a0.length,a2=0;a2<a0.length;a0.length===n||(0,B.p)(a0),++a2){p=a0[a2]
if(p.a!==D.fz)o.push(p)}a3=a6.aZF(e)
n=a1==="!!"
if(n&&a3.length!==0){if(C.b.aQ(a3,new A.c7r())&&!C.b.B(o,new A.c7s())){a4=a6.abM(e)
if(a4.length===0)a5=a7
else{n=B.x(w,s)
C.b.C(n,t)
n=B.x(n,s)
C.b.C(n,a4)
a5=new A.zO(a6,n,o,a1,!0).j1()}if(a5!=null){o=B.x(a4,s)
C.b.C(o,a5.b)
C.b.C(t,o)
e=B.d([],a9)
continue}}if(A.dj(a3).length===0){n=B.x(w,s)
C.b.C(n,t)
if(n.length===0)a5=a7
else{n=B.x(w,s)
C.b.C(n,t)
a5=new A.zO(a6,n,o,a1,a6.y).j1()}if(a5!=null){C.b.C(t,a5.b)
o=a5.a
r.C(0,new B.o(o,v.gb8(w),B.G(o).i("o<1>")))
e=B.d([],a9)
a6.y=!0
continue}}if(A.v9(o).length!==0||C.b.B(o,new A.c7t())){n=B.A(a3).i("o<1>")
m=B.x(C.b.b3(e,0,e.length-a3.length),u)
C.b.C(m,B.Jv(new B.o(a3,new A.c7u(),n),1,n.i("v.E")))
C.b.C(m,new B.o(a3,new A.c7v(o),n))
C.b.C(m,o)
e=m}else{n=B.x(e,u)
C.b.C(n,o)
e=n}continue}if(a3.length===0||n){a4=a6.abM(e)
n=B.x(w,s)
C.b.C(n,t)
n=B.x(n,s)
C.b.C(n,a4)
if(n.length!==0){a5=new A.zO(a6,n,o,a1,a6.y).j1()
if(a5!=null){C.b.C(t,a4)
C.b.C(t,a5.b)
o=a5.a
r.C(0,new B.o(o,v.gb8(w),B.G(o).i("o<1>")))
e=B.d([],a9)
a6.y=!0
continue}}}a6.y=!1
n=B.x(e,u)
if(a1.length!==0)n.push(D.Gv)
C.b.C(n,o)
e=n}C.b.C(t,a6.abN(e,!0))
C.b.cM(t,new A.c7w())},
aZF(d){var w,v,u,t=C.b.hZ(d,new A.c8X())
if(t<0){w=A.v9(d)
return!new B.o(w,new A.c8Y(),B.A(w).i("o<1>")).gH(0).k()&&!C.b.B(d,new A.c8Z())?D.ct:d}v=C.b.k_(d,new A.c9_(),t)
if(v<0)return D.ct
u=C.b.dG(d,v)
return A.v9(u).length===0?D.ct:u},
abN(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
if(d.length===0)return B.d([],x.R)
w=B.d([],x.U)
for(v=d.length,u=0;u<d.length;d.length===v||(0,B.p)(d),++u){t=d[u]
if(t.a===D.e0&&t.Q)w.push(t)}s=B.d([],x.R)
v=B.A(d).i("o<1>")
r=B.x(new B.o(d,new A.c7_(w),v),v.i("v.E"))
v=B.d([],x.t)
for(q=0;q<r.length;++q)if(r[q].a===D.a3)v.push(q)
if(v.length===0)for(v=C.b.gH(r),p=new B.cr(v,new A.c70()),o=g.b,n=J.am(o);p.k();){m=v.gu()
if(n.ga3(o)||e)w.push(m)}else{l=g.b3e(r,v)
g.x=null
p=B.A(r).i("mq<1>")
k=B.a3(new B.o(new B.mq(r,new A.c71(),p),new A.c73(),p.i("o<v.E>")))
if(k!=null&&l.length>1)g.x=k.w
for(j=null,q=0;q<l.length;++q){i=g.aLl(l[q],r[v[q]],j)
if(i==null)continue
p=!1
if(j!=null)if(i.c==="Tip")p=!(i.x!=null&&i.w!=null)
if(p){p=j.a
o=Math.abs(Math.abs(p)+Math.abs(i.a))
j.a=p<0?-o:o
j.go=Math.abs(i.a)
continue}s.push(i)
j=i}if(s.length!==0){p=B.b("\\band (?:then )?(?:once )?(?:again|the same again)(?: (?:in the (?:morning|afternoon|evening)|at (?:lunch|night|noon)|later|tonight|after lunch))?(?: [,.])*$",!0,!1,!1)
v=new A.qn(C.b.dG(r,C.b.gG(v))).gc5()
v=p.b.test(v)}else v=!1
if(v)s.push(C.b.gG(s).aX())
g.b4c(r,s)}for(v=w.length,p=g.d,o=g.a,u=0;u<w.length;w.length===v||(0,B.p)(w),++u){h=w[u]
if(h.b.length!==0&&C.b.B(o.gja().a,new A.c74(h)))continue
s.push(E.bcY(A.d45(h),p))}return s},
abM(d){return this.abN(d,!1)},
b4c(d,e){var w,v,u,t,s,r,q,p,o,n,m,l
if(e.length<2)return
w=new A.qn(d).gc5()
v=B.b("(?:^| )(?:both|all(?: (?:of (?:it|them|that)|three|four|together))?|everything)(?: (?:was|were|in|with|on|by|from|paid|bought|went))* [\\^@%]",!0,!1,!1)
if(!v.b.test(w))return
v=B.A(d).i("o<1>")
u=B.aD(new B.o(d,new A.c9C(),v))
t=B.aD(new B.o(d,new A.c9D(),v))
s=t==null?null:t.z
v=B.aD(new B.o(d,new A.c9E(),v))
r=v==null?null:v.x
for(v=e.length,t=s!=null,q=u!=null,p=r!=null,o=this.d,n=0;n<e.length;e.length===v||(0,B.p)(e),++n){m=e[n]
if(p&&!m.at){m.z=r
m.d=this.W9(r,0)}if(q){l=u.w
m.d=l===0?o:B.al(B.L(o),B.U(o),B.ac(o)-l,12,0,0,0)}if(t)l=!(m.x!=null&&m.w!=null)
else l=!1
if(l)m.ax=s.a}},
b3e(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
if(a2.length===1)return B.d([a1],x.g)
w=new A.c9t()
v=new A.c9q(new A.c9r(A.dj(a1)))
u=a2.length
t=x.g
s=B.d([],t)
for(r=0;q=r+1,q<u;r=q)s.push(C.b.b3(a1,a2[r]+1,a2[q]))
p=x.c
o=B.d([],p)
for(n=x.t,m=0;m<=s[0].length;++m)o.push(new B.c(w.$2(C.b.b3(a1,0,a2[0]),C.b.b3(s[0],0,m))+v.$3(s[0],a2[0]+1,m),B.d([m],n)))
for(n=u-1,l=x.S,r=1;r<n;++r,o=k){k=B.d([],p)
for(j=r-1,m=0;i=s[r],m<=i.length;++m){h=v.$3(i,a2[r]+1,m)
for(g=null,f=0;i=s[j],f<=i.length;++f){e=o[f].a+w.$2(C.b.dG(i,f),C.b.b3(s[r],0,m))+h
if(g==null||e<g.a-1e-9){i=B.x(o[f].b,l)
i.push(m)
g=new B.c(e,i)}}g.toString
k.push(g)}}for(d=null,f=0;f<o.length;++f){e=o[f].a+w.$2(C.b.dG(C.b.gG(s),f),C.b.dG(a1,C.b.gG(a2)+1))
if(d==null||e<d.a-1e-9)d=new B.c(e,o[f].b)}a0=d.b
t=B.d([],t)
for(r=0;r<u;++r){if(r===0)s=0
else{s=r-1
s=a2[s]+1+a0[s]}t.push(C.b.b3(a1,s,r===n?a1.length:a2[r]+1+a0[r]))}return t},
Va(d,e,f){var w,v,u,t,s,r,q=d.e
if(q==null||d.r||q<100)return d.d
w=A.GV(A.dj(e),e)
v=f==null
if(v){u=w==null?null:w.e.b
t=u}else t=f
if(t==null)t=25
u=w==null?null:w.e.a.length===0
if(u!==!1&&v&&d.f)return q*100
v=new A.c7b(t)
u=C.e.S(q,100)
s=v.$1(q)
r=d.f?1:0
u=u===0?1.2:0
return v.$1(q/100)-0.3<s-r-u?q:q*100},
fk(d,e){return this.Va(d,e,null)},
aLl(a9,b0,b1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=this,a5=null,a6=new A.qn(a9).gc5(),a7=B.b(" ?[.,]",!0,!1,!1),a8=B.C(a6,a7,"")
a7=B.A(a9)
w=a7.i("o<1>")
v=B.x(new B.o(a9,new A.c7F(),w),w.i("v.E"))
u=B.a3(new B.o(a9,new A.c7G(),w))
a7=a7.i("es<1,fg>")
t=new B.es(new B.o(a9,new A.c7H(),w),new A.c7M(),a7)
s=B.a3(new B.o(t,new A.c7N(),a7.i("o<v.E>")))
if(s==null)s=B.a3(t)
r=B.a3(new B.o(a9,new A.c7O(),w))
a7=u==null
w=a7?a5:u.w
if(w==null)w=a4.x
q=a4.W9(s,w==null?0:w)
w=b1!=null
p=!1
if(w)if(!(b1.x!=null&&b1.w!=null)){o=B.b("^(?:and |plus )*(?:the )?(?:bottle |can )?deposit \\$?\\d+$",!0,!1,!1)
n=C.c.W(a8)
o=o.b.test(n)
p=o}m=p?a5:a4.aL1(a9,b0,a8)
if(m!=null){a7=new E.aP(a4.Va(b0,D.ct,300),a5,"",q,a4.W8(a9),m.a,m.b,a5,!1,!1,a5)
a7.z=s
return a7}o=B.b("\\b(?:almost bought|nearly bought|didn't (?:buy|get|pay|spend)|did not (?:buy|get|pay)|(?:should|would|could) have (?:cost|been|paid)|instead of paying|reduced from|down from|was originally|originally|normally|usually costs?|used to (?:cost|be))\\b",!0,!1,!1)
if(o.b.test(a6))return a5
o=a4.a
l=o.pw(v)
k=l.a
j=l.b
i=l.c
h=A.dj(v)
g=A.GV(h,v)
n=B.b("(?:^| )(?:tip|tips|gratuity)(?: |$)",!0,!1,!1)
if(n.b.test(a6)&&h.length===0&&w)j="Tip"
f=a4.aSU(a8,g)
n=a5
if(f){if(!J.q(g==null?a5:B.a3(g.e.a),"income")){n=B.b("\\bsold\\b.*\\b(?:car|van|truck|boat|motorbike|motorcycle|camper)\\b",!0,!1,!1)
if(n.b.test(a8))n=4000
else{n=B.b("\\b(?:got|was|been) paid\\b(?! back)|\\bpaid me\\b(?! back)|\\bfrom (?:my |the )?(?:work|job|boss|employer|client|customer|insurance|landlord|inheritance)\\b",!0,!1,!1)
if(n.b.test(a8))n=1500
else{n=B.b("\\btax\\b",!0,!1,!1)
n=n.b.test(a8)?600:100}}}}else if((s==null?a5:s.a)===C.bu){n=g==null?a5:g.e.b
n=(n==null?15:n)*10}e=a4.Va(b0,v,n)
if(e===0)return a5
if(f&&g!=null&&!g.e.c&&g.c==="tips from work")j="Tips"
n=!1
if(f)if(g==null){n=B.b("\\b(?:got|was|been) paid\\b(?! back)",!0,!1,!1)
n=n.b.test(a8)}if(n)k=k==null?o.gja().w6("income"):k
d=B.b("(?:^| )(?:under|in|into|as|to|for) (?:the |my )?([a-z][a-z &]+)$",!0,!1,!1).q(a8)
if(d!=null){o=o.a
a0=B.a3(new B.o(o,new A.c7P(d),B.A(o).i("o<1>")))
if(a0!=null){i=a5
k=a0}}o=f?e:-e
n=k==null
a1=n?a5:k.a
a2=new E.aP(o,a1,j,q,a4.W8(a9),a5,a5,a5,!1,!1,a4.aZD(a9,a8,g))
a2.z=s
if(i!=null)a2.as=i
if(s==null&&C.b.B(a9,new A.c7Q()))a2.z=null
if(p)a2.b=b1.b
o=!1
if(w)if(n)if(r==null)if(h.length===0){a1=B.b("^(?:and )?\\$?\\d+ for (?:my |the )?[a-z][^ ]*$",!0,!1,!1)
a3=C.c.W(a8)
if(a1.b.test(a3)){o=B.b("\\d for ",!0,!1,!1)
a1=b1.r
o=o.b.test(a1)}}if(o)a2.b=b1.b
o=!1
if(w)if(n)if(j.length===0)if(r==null)if(!(b1.x!=null&&b1.w!=null))if(a7){a7=B.b("\\b(?:again|another)\\b",!0,!1,!1)
a7=a7.b.test(a6)}else a7=!0
else a7=o
else a7=o
else a7=o
else a7=o
else a7=o
if(a7){a2.b=b1.b
a2.c=b1.c}if(r!=null)a4.a_k(a2,r)
if(C.c.j(a6,"same_category")&&w){a2.b=b1.b
a2.y=b1.y
a2.as=null
if(h.length===0)a2.c=""}return a2},
W9(d,e){var w
if(d!=null)w=d.e?d.c:this.d
else{w=this.d
w=e===0?w:B.al(B.L(w),B.U(w),B.ac(w)-e,12,0,0,0)}return w},
W8(d){var w=B.A(d)
w=new B.es(new B.o(d,new A.c9I(),w.i("o<1>")),new A.c9J(),w.i("es<1,j>")).aa(0," ")
return B.C(w,"_"," ")},
a_k(d,e){var w,v
if(e.b.length===0){d.y=d.b=null
d.Q=!0
d.as=null
return}w=e.c
v=this.a.gja().nC(w)
if(v!=null)d.fE(v.a)
else{d.b=null
d.y=A.d45(e)
d.Q=!1
d.as=null}if(d.c.toLowerCase()===w.toLowerCase())d.c=""},
aSU(d,e){var w,v,u,t=$.e2I()
if(t.b.test(d))return!1
t=e==null
if(J.q(t?null:B.a3(e.e.a),"income")){t=B.b("\\bspent\\b",!0,!1,!1)
return!t.b.test(d)}w=B.b("\\b(?:fine|ticket|bill|charged)\\b",!0,!1,!1)
if(w.b.test(d)){w=B.b("\\b(?:refund|sold|back|reimburse)",!0,!1,!1)
w=!w.b.test(d)}else w=!1
if(w)return!1
w=$.e2F()
v=B.b("\\$?(\\d+)",!0,!1,!1)
v=B.C(d,v,"1")
if(w.b.test(v))return!0
w=B.b("\\b(?:found|made) \\$?\\d|\\b(?:get|getting|gets) \\$?\\d+ back\\b",!0,!1,!1)
if(w.b.test(d))return!0
w=B.b("\\bfrom (?:my |our |the )?(?:mom|mum|mommy|mummy|mother|dad|daddy|father|parents|grandma|grandpa|granny|gran|nan|nana|grandad|granddad|grandparents|aunt|auntie|uncle|brother|sister|sis|wife|husband|partner|boyfriend|girlfriend|friend|boss|roommate|flatmate|neighbor|neighbour|tenant|client|customer|work|son|daughter|cousin|in-laws|insurance|landlord|government|tax office|irs|hmrc)\\b",!0,!1,!1)
if(w.b.test(d)){w=B.b("\\b(?:bought|gift|present)\\b",!0,!1,!1)
w=!w.b.test(d)}else w=!1
if(w)return!0
u=B.b("\\b(?:got|get|had) (?:another )?\\$?\\d+ from ([a-z]+) for\\b",!0,!1,!1).q(d)
if(u!=null){w=u.b[1]
if(w!=="tim"){w=w
w.toString
w=A.MI(w)==null}else w=!0}else w=!1
if(w)return!0
if(t){t=B.b("\\b(?:got|get|had) (?:another )?\\$?\\d+ (?:from \\w+|for (?:my|our) birthday|for christmas)",!0,!1,!1)
t=t.b.test(d)}else t=!1
if(t)return!0
t=B.b("^(?:plus|\\+) \\$?\\d+",!0,!1,!1)
return t.b.test(d)&&J.dq(this.b)&&this.f.length===0},
aZD(d,e,f){var w=B.aD(new B.o(d,new A.c8V(),B.A(d).i("o<1>"))),v=w==null?null:w.z
if(v==null)return null
if(!v.d&&f!=null)return null
return v.a},
aL1(a4,a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="from|out of",a1="to|into|onto",a2={},a3=this.a
if(a3.b.length<2)return d
w=B.d([],x.O)
for(v=a4.length,u=0;u<a4.length;a4.length===v||(0,B.p)(a4),++u){t=a4[u].z
if(t!=null)w.push(t)}s=a3.ga3d().a
v=a3.gbcb()
r=v==null?d:v.a
v=new A.c9W(a6,w,new A.c9V(a6))
t=new A.c9Y(a6)
q=v.$1("from|out of|off|off of|leaving")
a2.a=v.$1("to|into|onto|towards|toward|over to")
p=v.$1("in")
if(p!=r)if(a2.a==null)a2.a=p
v=B.A(a4).i("o<1>")
v=B.x(new B.o(a4,new A.c9K(),v),v.i("v.E"))
o=A.GV(A.dj(v),a4)
n=!1
if(o!=null)if(!D.eRQ.j(0,B.a3(o.e.a))){v=B.b("^(?:security )?deposit$|^atm",!0,!1,!1)
m=o.c
if(!v.b.test(m)){v=B.b("(?:revolut|monzo|starling|venmo|cash app|cashapp|zelle|wise|chase|n26|barclays|hsbc|lloyds|natwest|santander|halifax|nationwide|citi|citibank|wells fargo|capital one|bank of america|bofa|chime|ally|marcus|paypal|pay pal|klarna|apple pay|apple cash|google pay|skrill|bunq|vivid|piggy bank|[a-z]+ (?:account|card|fund)|savings|savings account|checking|credit card|cash)",!0,!1,!1)
v=!v.b.test(m)}else v=n
n=v}v=$.dPB()
l=!0
if(!v.b.test(a6)){v=$.da_()
if(!v.b.test(a6)){v=$.d9Z()
v=v.b.test(a6)
l=v}}v=q==null
m=!v
if(m){k=a2.a
k=k!=null&&q!==k}else k=!1
if(k)return new B.c(q,a2.a)
if(w.length>=2&&w[0].a!==w[1].a&&!n){if(m)return new B.c(q,C.b.iX(w,new A.c9L(q)).a)
if(a2.a!=null)return new B.c(C.b.iX(w,new A.c9M(a2)).a,a2.a)
return new B.c(w[0].a,w[1].a)}k=$.dPN()
if(k.b.test(a6)&&!n&&r!=null){a3=!1
if(m)if(q!==s){a3=B.b("atm|withdr|cash",!0,!1,!1)
a3=!a3.b.test(a6)}if(a3)return new B.c(q,s)
if(v){a3=B.a3(new B.o(w,new A.c9N(r),x.p))
a3=a3==null?d:a3.a
j=a3}else j=q
if(j==null)j=s
return j===r?d:new B.c(j,r)}if(n)return d
k=$.d9Z().b
if(k.test(a6)){i=a2.a
if(i==null){h=B.a3(new B.o(w,new A.c9O(r),x.p))
i=h==null?d:h.a}if(r!=null)h=i==null||i===s
else h=!1
if(h)return new B.c(r,s)
if(i!=null)return new B.c(s,i)}h=$.da_()
if(h.b.test(a6)&&w.length!==0){i=C.b.gE(w).a
if(i===s)a3=d
else a3=new B.c(v?s:q,i)
return a3}if(a2.a!=null){g=t.$1(a0)
if(g!=null)return new B.c(g,a2.a)
a3=B.b("(?:^| )(?:to|into|onto|over to|towards) @",!0,!1,!1)
w=!0
if(!a3.b.test(a6)){if(l){a3=B.b("\\bin @",!0,!1,!1)
a3=!a3.b.test(a6)}else a3=!1
if(!a3)a3=l&&a2.a!==r
else a3=w}else a3=w
if(a3){a3=a2.a
if(a3===s){if(r!=null)a3=k.test(a6)
else a3=!1
a3=a3?r:""
a3=new B.c(a3,a2.a)}else a3=new B.c(s,a3)
return a3}return d}if(m){g=t.$1(a1)
if(g!=null)return new B.c(q,g)
if(C.b.gE(w).d)if(l){a3=B.b("\\b(?:move|transfer|took|take|pull)",!0,!1,!1)
a3=a3.b.test(a6)}else a3=!1
else a3=!0
if(a3)return q===s?d:new B.c(q,s)
return d}w=$.dPy()
if(w.b.test(a6)&&A.v9(a4).length<3){i=a3.gTt()
if(i!=null&&i.a!==s)return new B.c(s,i.a)}if(!l){a3=B.b("\\bfrom\\b.*\\bto\\b",!0,!1,!1)
a3=a3.b.test(a6)}else a3=!0
if(a3){f=t.$1(a0)
e=t.$1(a1)
if(f!=null&&e!=null)return new B.c(f,e)}return d}}
A.kF.prototype={}
A.zO.prototype={
gw9(){var w,v,u=this,t=u.f
if(t===$){w=J.bO(u.b,new A.bHy())
v=B.x(w,w.$ti.i("v.E"))
u.f!==$&&B.aB()
u.f=v
t=v}return t},
t0(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=this.gw9()
if(e.length===0)return f
w=B.b("(?:^| )the (first|second|third|fourth|last|latest|middle|previous|other|cheapest|most expensive|biggest|smallest|one before(?: that)?)(?: (?:one|entry|expense|amount|thing|item|two|2|purchase))?(?= |$)|(?:^| )(first|second|third|last)(?: one)?(?= (?:was|is|should|\\$?\\d))",!0,!1,!1).q(d)
if(w!=null){v=w.b
u=v[1]
if(u==null){t=v[2]
t.toString
u=t}t=B.x(e,x.a)
C.b.cf(t,new A.bGW())
A:{if("first"===u){t=C.b.gE(e)
break A}if("second"===u){t=B.qw(e,1)
break A}if("third"===u){t=B.qw(e,2)
break A}if("fourth"===u){t=B.qw(e,3)
break A}if("middle"===u){t=e[e.length/2|0]
break A}if("previous"===u||"other"===u||"one before"===u||"one before that"===u){t=e.length
t=t<2?f:e[t-2]
break A}if("cheapest"===u||"smallest"===u){t=C.b.gE(t)
break A}if("most expensive"===u||"biggest"===u){t=C.b.gG(t)
break A}t=C.b.gG(e)
break A}if(t!=null){s=v[0]
r=s
r.toString
if(!C.c.bJ(r," two")){s=s
s.toString
s=C.c.bJ(s," 2")}else s=!0
if(!(s&&e.length>1))q=B.d([t],x.R)
else{t=B.A(e).c
q=u==="first"?B.bf(e,0,B.d_(2,"count",x.S),t).dE(0):B.bf(e,e.length-2,f,t).dE(0)}return new B.c(q,C.c.W(C.c.di(d,v.index,w.gbn()," ref")))}}v=$.az3()
p=B.b(v.b.test(d)?"(?:^| )(?:the |that )?(\\$?)(\\d+)(?: (?:one|entry))?(?= |$)":"(?:^| )the (\\$?)(\\d+)(?: (?:one|entry))(?= |$)",!0,!1,!1).q(d)
if(p!=null){v=p.b
t=v[2]
t.toString
o=B.aD(new B.o(e,new A.bGX(B.as(t,f)),B.A(e).i("o<1>")))
if(o!=null)return new B.c(B.d([o],x.R),C.c.W(C.c.di(d,v.index,p.gbn()," ref")))}v=B.b("(?:^| )the transfer(?= |$)",!0,!1,!1)
if(v.b.test(d)){o=B.aD(new B.o(e,new A.bGY(),B.A(e).i("o<1>")))
if(o!=null)return new B.c(B.d([o],x.R),C.c.F(d,"the transfer","ref"))}n=B.d([],x.A)
for(v=B.A(e).i("d8<1>"),e=new B.d8(e,v),e=new B.b2(e,e.gt(0),v.i("b2<aN.E>")),t=this.a.a.a,s=B.A(t).i("o<1>"),v=v.i("aN.E"),m=d;e.k();){r=e.d
if(r==null)r=v.a(r)
l=A.Mq(r)
k=B.x(l,B.G(l).c)
C.b.cf(k,new A.bGZ())
j=B.a3(new B.o(t,new A.bH_(r),s))
if(j!=null)k.push(j.b.toLowerCase())
for(l=k.length,i=0;i<k.length;k.length===l||(0,B.p)(k),++i){h=k[i]
w=B.b("(?<![^ ])(?:the |my |that |at |from )*"+B.fb(h)+"(?:s|'s)?(?: (?:one|entry|expense|thing))?(?![^ ])",!0,!1,!1).q(m)
if(w==null)continue
l=w.b
g=l[0]
g.toString
n.push(new B.aJ(C.c.bq(d,g),h.length,r))
r=l.index
l=l[0].length
g=C.c.ble(" ref ",3)
o=B.fK(r,r+l,m.length,f,f)
m=m.substring(0,r)+g+m.substring(o)
break}}if(n.length===0)return f
C.b.cf(n,new A.bH0())
e=B.d([],x.R)
for(v=n.length,i=0;i<n.length;n.length===v||(0,B.p)(n),++i)e.push(n[i].c)
v=B.b("\\s+",!0,!1,!1)
return new B.c(e,C.c.W(B.C(m,v," ")))},
pm(d){var w,v,u,t
for(w=J.aY(d),v=w.gH(d);v.k();){u=v.gu()
t=u.aX()
t.db=null
u.db=t}for(v=J.a0(this.b),u=this.c;v.k();){t=v.gu()
t.dx=w.j(d,t)?new A.qn(u).gc5():null}},
j1(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=this,b6=null,b7=" ",b8=b5.c
if(C.b.B(b8,new A.bHc()))return b6
w=new A.qn(b8).gc5()
v=B.b("(?<![^ ])[.,](?![^ ])",!0,!1,!1)
w=B.C(w,v,b7)
v=B.b("\\s+",!0,!1,!1)
u=C.c.F(C.c.F(C.c.W(B.C(w,v,b7)),B.b("^(?:(?:and|but|so|then|also|um|uh|please|okay|ok|yeah|yes|can you|could you|ah) )+",!0,!1,!1),""),B.b("^(?:the )?(?:shop|store|place|amount|price|total|sum|date|day|category)(?: (?:was|is|should be|should have been)|(?= \\$?\\d))",!0,!1,!1),"it was")
if(u.length===0)return b6
w=b5.gw9()
v=B.A(w).i("o<1>")
t=B.aD(new B.o(w,new A.bHd(),v))
if(t==null)t=B.aD(w)
s=B.b("^(?:undo(?: (?:that|it|this))?|bring (?:it|that|them) back|(?:no )?don't|don't delete (?:it|that)|keep (?:it|that|them)|(?:put|add) (?:it|that) back(?: in)?|as (?:it was )?before|leave it(?: as it was)?|the way it was|go back|(?:it|that) (?:wasn't|isn't|was not|is not)|(?:i )?changed my mind)$",!0,!1,!1)
if(s.b.test(u)){b8=J.bO(b5.b,new A.bHe())
r=B.x(b8,b8.$ti.i("v.E"))
b8=r.length
if(b8===0)return C.c.ab(u,"undo")&&t!=null?b5.uM(B.d([t],x.R)):b6
for(q=0;q<r.length;r.length===b8||(0,B.p)(r),++q){p=r[q]
w=p.db
w.toString
b5.abO(p,w)}return new A.kF(B.ek(r,B.A(r).c),C.j)}if(t==null)return b6
if(t.Q||t.y!=null){o=B.b("^(?:(?:call|name) (?:it|that) |(?:it's|it is|that's) (?:called )?|(?:called|named) |it should be (?:called )?|rename (?:it|that) (?:to )?|let's (?:say|call it) |maybe )?((?:[a-z][^ ]+)(?: (?:and |& )?[a-z][^ ]+)?)$",!0,!1,!1).q(u)
n=o==null?b6:o.b[1]
if(n==null)n=""
s=n.length
m=!1
if(s!==0)if(t.Q||b5.d==="!!"||o.b[0].length>s)if(!$.jd().j(0,n)){s=$.az3()
s=!s.b.test(u)&&b5.Ep(n).length!==0}else s=m
else s=m
else s=m
if(s){l=n.split(b7).length
b5.pm(B.d([t],x.R))
w=B.A(b8).i("o<1>")
k=B.x(new B.o(b8,new A.bHp(),w),w.i("v.E"))
b8=B.bf(k,k.length-l,b6,B.A(k).c)
j=new A.bD(D.e0,new B.ar(b8,new A.bHq(),b8.$ti.i("ar<aN.E,j>")).aa(0,b7),n,0,b6,!1,!1,0,b6,!1,b6,!1)
if(t.at){t.y=A.d45(j)
t.Q=!1}else b5.a.a_k(t,j)
return new A.kF(B.aM([t],x.a),C.j)}}i=b5.a__(u,t)
if(i!=null)return i
if(t.x!=null&&t.w!=null){s=B.b("^(?:it was |that was )?(?:the )?(?:other way (?:a)?round|reverse(?:d)?|opposite|backwards|vice versa|swapped)$",!0,!1,!1)
s=s.b.test(u)}else s=!1
if(s){b5.pm(B.d([t],x.R))
h=t.w
t.w=t.x
t.x=h
return new A.kF(B.aM([t],x.a),C.j)}s=$.dJe()
g=s.q(u)
f=b5.t0(u)
e=B.aD(new B.o(w,new A.bHr(),v))
m=!1
if(e!=null){d=f==null
if(!d||g!=null)if(!C.b.B(b8,new A.bHs())){m=B.b("^(?:ref ?)+(?:was |were )?(?:too|also|as well|the same)$",!0,!1,!1)
d=d?b6:f.b
if(d==null)d=C.c.F(u,s,"ref")
m=m.b.test(d)}}if(m){m=f==null?b6:f.a
if(m==null)m=w
d=B.A(m).i("o<1>")
a0=B.x(new B.o(m,new A.bHt(e),d),d.i("v.E"))
m=e.db
m.toString
if(a0.length===0)return b6
d=e.d.l(0,m.d)
a1=!d
a2=e.ax==m.ax
a3=!a2
j=e.b!=m.b||e.y!=m.y
a4=e.e!==m.e
if(!d||!a2||j||a4){b5.pm(a0)
for(b8=a0.length,q=0;q<b8;++q){p=a0[q]
if(a1)p.d=e.d
if(a3)p.ax=e.ax
if(j){p.b=e.b
p.y=e.y}if(a4)p.e=e.e}return new A.kF(B.ek(a0,B.A(a0).c),C.j)}}a5=B.b("(?: |^)(?:except|but|apart from|besides|other than)(?: for)? (.+)$",!0,!1,!1).q(u)
a6=B.b("^(?:only|just) (?:keep |book |the |save )|^keep only |^keep (?!it)",!0,!1,!1).q(u)
m=f==null
d=!m
if(d&&a5!=null&&g!=null){b8=a5.b
m=b8[1]
m.toString
m=b5.t0(m)
a7=m==null?b6:m.a
if(a7==null)a7=C.j
if(a7.length===0)return b6
a0=B.x(new B.o(w,new A.bHu(a7),v),v.i("v.E"))
w=$.az3()
if(w.b.test(u))return b5.uM(a0)
return b5.a9l(a0,C.c.W(C.c.F(C.c.R(u,0,b8.index),s,b7)),!0,!0)}a2=!1
if(d)if(a6!=null){a2=B.b("\\d",!0,!1,!1)
a2=!a2.b.test(u)}if(a2){b8=B.x(new B.o(w,new A.bHv(f),v),v.i("v.E"))
return b5.uM(b8)}v=$.az3()
if(v.b.test(u)){a2=B.b("\\d",!0,!1,!1)
a8=m?b6:f.b
if(a8==null)a8=u
a2=!a2.b.test(a8)}else a2=!1
if(a2){if(g==null){b8=B.b("\\bstart over\\b",!0,!1,!1)
b8=b8.b.test(u)}else b8=!0
if(b8)return b5.uM(w)
if(d)return b5.uM(f.a)
return b5.Ep(C.c.F(u,v,b7)).length===0?b5.uM(B.d([t],x.R)):b6}v=B.b("^(?:start (?:over|again|from scratch)|delete everything|clear (?:it|all|everything))$",!0,!1,!1)
if(v.b.test(u))return b5.uM(w)
if(g!=null&&m)return b5.a9l(w,C.c.W(C.c.F(u,s,b7)),!0,!0)
if(d){a0=f.a
a9=f.b
w=b5.b
v=J.aY(w)
b0=B.aD(v.b0(w,new A.bHw()))
s=b5.d
if(s==="!!"&&a9==="ref"&&b0!=null){b8=b0.db
b8.toString
b5.abO(b0,b8)
b8=B.aM([b0],x.a)
b8.C(0,b5.uM(a0).a)
return new A.kF(b8,C.j)}b1=C.c.ab(a9,"ref")||C.c.j(a9," ref")
m=B.b("\\bref (?:(?:actually|really|also|only|should|too) )*(?:was|were|is|are|be|came|cost|costs|goes|belongs|wasn't|isn't|has|had|needs)\\b|^(?:change|make|move|put|set|update|switch|correct|edit|mark) ",!0,!1,!1)
m=!m.b.test(a9)
b2=!0
if(m)if(s.length===0){if(!b5.e){s=B.b("^(?:the |)(?:first|second|third|last)",!0,!1,!1)
s=s.b.test(u)}else s=b2
b2=s}b3=new B.o(b8,new A.bHf(),B.A(b8).i("o<1>")).gt(0)
if(b1)b8=b3>0&&!b2
else b8=!0
if(b8)return b6
b8=B.b("\\b(?:another|again|also got)\\b",!0,!1,!1)
if(b8.b.test(u)&&b3>0)return b6
b8=B.b("\\bref\\b",!0,!1,!1)
b8=B.C(a9,b8,b7)
s=B.b("\\s+",!0,!1,!1)
b8=C.c.W(B.C(b8,s,b7))
b4=b5.aGP(a0,b8,!m||b2,!0)
if(b4!=null)return b4
if(b3===0)b8=b5.Ep(B.C(a9,"ref",b7)).length===0&&v.gt(w)>1
else b8=!1
if(b8){for(b8=v.gH(w);b8.k();)b8.gu().dy=!1
C.b.gG(a0).dy=!0
return new A.kF(B.H(x.a),C.j)}return b6}return b5.aGO(B.d([t],x.R),u,!1)},
abO(d,e){d.a=e.a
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
uM(d){var w,v,u
this.pm(d)
for(w=d.length,v=0;v<w;++v){u=d[v]
u.dy=u.e=!1}return new A.kF(B.ek(d,B.A(d).c),C.j)},
Ep(d){var w,v,u,t,s,r=B.d([],x.U)
for(w=d.split(" "),v=w.length,u=0;u<v;++u){t=w[u]
s=B.b("^[a-z\xe0-\xff]",!0,!1,!1)
if(s.b.test(t))r.push(A.p5(t,t))}r=A.v9(r)
w=B.A(r).i("o<1>")
r=B.x(new B.o(r,new A.bGV(),w),w.i("v.E"))
return r},
Vc(e3,e4,e5,e6,e7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0=this,e1=null,e2=" "
if(e3.length===0)return e1
w=B.b("(?<![^ ])(?:that|it|this|they|those|these|them)(?:'s|'re)?(?![^ ])",!0,!1,!1)
v=!e7
u=!0
if(v)if(!e6){t=B.b("^(?:(?:that|it|this|they|those|these)(?:'s|'re| was| is| were| are| should| came| cost| actually| only| goes| belongs| counts| wasn't| isn't| has| had| did)|(?:change|correct|make|put|move|set|mark|update|switch|book|log|pay) (?:that|it|this|them|those)|should be|was|were|is)(?= |$)",!0,!1,!1)
t=t.b.test(e4)
u=t}t=e0.c
s=B.A(t).i("o<1>")
r=s.i("v.E")
q=B.x(new B.o(t,new A.bGz(),s),r)
p=B.aD(new B.o(t,new A.bGA(),s))
o=B.x(new B.o(t,new A.bGB(),s),r)
if(o.length>1){r=B.b("\\bnot (?:\\w+ )?@.*@",!0,!1,!1)
r=r.b.test(e4)}else r=!1
if(r)n=o[1].z
else{r=B.a3(o)
n=r==null?e1:r.z}m=C.b.gG(e3).z!=null&&!C.b.B(t,new A.bGL())?A.eon(e4,e0.a.grk()):e1
l=B.aD(new B.o(t,new A.bGM(),s))
k=B.a3(new B.o(t,new A.bGN(),s))
s=m==null
r=s?e4:C.c.F(e4,B.b("\\b(?:until|till|til|through|ends?|ending|stops|expires|runs out) .*",!0,!1,!1),e2)
r=B.C(r,w,e2)
j=B.b("[\\^@%*]|\\$?\\d+(?![a-z\\d])",!0,!1,!1)
i=B.C(r,j,e2)
h=C.b.gG(e3)
g=B.b("\\b(?:split|shared?|divid(?:e|ed))\\b(?:.* (?:by|in|into|between|among) (two|three|four|\\d+)| (\\d+|two|three|four) ways)?|\\bhalf\\b",!0,!1,!1).q(e4)
if(g!=null){r=q.length
if(r!==0)if(r===1){r=B.b("\\b(?:by|in|into|between|among)\\b\\D{0,3}\\d|\\bways\\b",!0,!1,!1)
r=r.b.test(e4)}else r=!1
else r=!0
r=r&&!C.b.B(e3,new A.bGO())}else r=!1
if(r){r=g.b
f=r[1]
if(f==null)f=r[2]
r=D.dPB.h(0,f)
if(r==null)r=B.b_(f==null?"":f,e1)
if(r==null){r=B.a3(q)
r=r==null?e1:r.e
e=r}else e=r
if(e==null)e=2
if(e>=2&&e<30){e0.pm(e3)
for(v=e3.length,d=0;d<v;++d){a0=e3[d]
t=a0.a
s=Math.abs(C.h.a4(Math.abs(t)/e))
a0.a=t<0?-s:s}return new A.kF(B.ek(e3,B.A(e3).c),C.j)}}r=B.b("^(?:(?:and|the|it was|that was|make it|make that|add) )*(?:twice|two of (?:those|them)|same (?:thing )?again|(?:it |that |this )?again|once more|another one|one more)$",!0,!1,!1)
if(r.b.test(e4)&&q.length===0&&e4.split(e2).length<6&&e0.Ep(i).length===0){a1=C.b.gG(e3).aX()
a1.db=null
if(p!=null)a1.p9(p.w,e0.a.d)
return new A.kF(B.H(x.a),B.d([a1],x.R))}a2=e0.Ep(i)
r=q.length===0
a3=!r
a4=0
a5=0
if(a3){e=C.b.gG(q)
j=q.length
if(j===2){j=B.b("^[^\\d$]*\\$?\\d+ (?:and )?(?:not|instead of) ",!0,!1,!1)
if(j.b.test(e4))e=C.b.gE(q)
else{j=B.b("\\bnot (?:for )?\\$?\\d+|from \\$?\\d+ to|\\d+ to \\$?\\d+",!0,!1,!1)
if(!j.b.test(e4)){if(e6&&e3.length===2&&a2.length===0){e0.pm(e3)
for(v=e0.a,a6=0;a6<2;++a6){t=e3[a6]
s=Math.abs(v.fk(q[a6],e0.mt(t)))
t.a=t.a<0?-s:s}return new A.kF(B.ek(e3,B.A(e3).c),C.j)}return e1}}}else if(j>2)return e1
a7=e0.a.fk(e,e0.mt(h))
j=!1
if(q.length===1)if(a2.length===0)if(a7===Math.abs(h.a)){j=B.b("\\b(?:said|not|wrote|have|isn't|wasn't)\\b",!0,!1,!1)
j=j.b.test(e4)}if(j)return new A.kF(B.H(x.a),C.j)
j=B.b("\\d (?:more|extra|on top|higher)\\b|\\b(?:plus|add) (?:another |an extra )?\\$?\\d+|\\d tip\\b|tip (?:of|was) ",!0,!1,!1)
if(j.b.test(e4)){j=B.b("\\b(?:including|included|with) ",!0,!1,!1)
j=!j.b.test(e4)}else j=!1
if(j)a5=a7
else{j=B.b("\\d (?:less|lower|cheaper|off|discount|dollar coupon|(?:pound |euro )?(?:coupon|voucher|discount))\\b|\\b(?:minus|less|take off|knock off) \\$?\\d+",!0,!1,!1)
if(j.b.test(e4))a5=-a7
else a4=a7}if(e6&&a5===0)return e1
a8=!0
if(e0.d.length===0)if(!e0.e){if(!u)if(!e5)if(q.length!==2){j=!1
if(a5!==0)if(a2.length===0){j=B.b("more|tip|less|extra|off|top|minus|add|coupon|voucher|discount",!0,!1,!1)
j=j.b.test(e4)}if(!j){j=B.b("\\b(?:flat|even|make|exactly|should be)\\b",!0,!1,!1)
j=j.b.test(e4)}else j=a8}else j=a8
else j=a8
else j=a8
a8=j}if(!a8)return e1}j=e0.d
a9=j==="!!"
b0=!1
if(a9)if(a2.length===1)if(C.b.gX(a2).c.length>3)if(e4===C.b.gX(a2).c)if(q.length===0)if(A.dj(a2).length===0)if(e0.a.a.gja().nC(e4)==null){b1=B.b("^(?:perfect|cool|fine|okay|stop|done|exactly|really|never|please|thanks|cancel|leave|listen|enough|finished|everything|nothing|great|good|sure|later|continue|help|hello|honey)$",!0,!1,!1)
if(!b1.b.test(e4))b0=!(h.x!=null&&h.w!=null)&&!h.at}if(b0){e0.pm(B.d([h],x.R))
h.c=A.lw(C.b.gX(a2).b)
h.as=h.y=h.b=null
return new A.kF(B.aM([h],x.a),C.j)}b2=e1
b3=e1
if(a2.length!==0){b0=x.U
b1=B.d([],b0)
for(b4=t.length,d=0;d<t.length;t.length===b4||(0,B.p)(t),++d){b5=t[d]
if(b5.a===D.am)b1.push(b5)}b6=A.dj(b1)
b1=e0.a.a
b4=b1.gja()
b7=B.A(a2).i("ar<1,j>")
b8=b4.nC(new B.ar(a2,new A.bGP(),b7).aa(0,e2))
b9=B.b("^ *(?:(?:put|move|file|log|book|goes|belongs|belong|count|should|be|go|change|set|is|was|are|were) +)*(?:in|into|under|to|as)\\b",!0,!1,!1)
c0=b9.b.test(i)
b9=B.b("^in .*\\b(?:we|i)\\b",!0,!1,!1)
if(b9.b.test(e4)&&!u)return e1
b9=!u
c1=!0
if(b9)if(!e5){if(!a9)c2=c0&&q.length===0
else c2=c1
c1=c2}if(!c1)return e1
if(a3&&b9&&!a9&&!e5)return e1
a9=!1
if(a3)if(j==="!")if(v){v=B.b("^(?:that|it)",!0,!1,!1)
v=!v.b.test(e4)}else v=a9
else v=a9
else v=a9
if(v)return e1
v=B.d([],b0)
for(a9=t.length,d=0;d<t.length;t.length===a9||(0,B.p)(t),++d){b5=t[d]
if(b5.a===D.am){b0=$.d_5()
b0=!b0.b.test(b5.c)}else b0=!1
if(b0)v.push(b5)}c3=b1.pw(v)
c4=c3.a
c5=c3.b
c6=c3.c
if(b8!=null&&!C.b.B(b6,new A.bGQ()))b2=b8
else if(b6.length!==0||b4.HK(i)!=null){if(c6!=null)h.as=c6
b3=c5
b2=c4}else if(c0&&q.length===0&&u&&a2.length<4){e0.pm(e3)
for(v=e3.length,d=0;d<e3.length;e3.length===v||(0,B.p)(e3),++d)e3[d].as=new B.ar(a2,new A.bGR(),b7).aa(0,e2)
return new A.kF(B.ek(e3,B.A(e3).c),C.j)}else{v=B.b("\\b(?:for|at|from|with) [a-z]",!0,!1,!1)
if(v.b.test(i)&&u&&r)if(h.c.length!==0){if(p==null&&n==null&&l==null)return e1}else b3=c5
else if(p==null&&n==null&&l==null&&r&&k==null)return e1}}c7=e1
if(h.z!=null&&l==null&&r){c8=B.b("(?<![^ ])(?:(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)))(?![^ ])",!0,!1,!1).q(e4)
if(!(c8==null)){v=c8.b[1]
v.toString
v=A.Ak(v)
c7=v}}v=B.b("\\b(?:income|money in|i got that|i received that|a refund|refunded)\\b",!0,!1,!1)
c9=v.b.test(e4)&&u
v=B.b("\\b(?:an? expense|money out|i spent that)\\b",!0,!1,!1)
d0=v.b.test(e4)&&u
v=B.b("\\bround(?:ed)?(?: (?:it|that))?(?: up)?$",!0,!1,!1)
d1=v.b.test(e4)
if(!(!r||p!=null||n!=null||l!=null||k!=null||b2!=null||b3!=null||c9||d0||d1||c7!=null||!s))return e1
if(a2.length!==0&&b2==null&&b3==null&&!u&&j.length===0&&k==null)return e1
e0.pm(e3)
for(v=e3.length,t=k==null,j=!t,a9=n!=null,b0=l!=null,b1=p!=null,b4=c7!=null,s=!s,b7=Math.abs(a4),b9=a5!==0,c2=-b7,d2=e0.a,d3=d2.d,d4=b3!=null,d5=b2==null,d6=!d5,d=0;d<e3.length;e3.length===v||(0,B.p)(e3),++d){a0=e3[d]
if(a3)if(b9){d7=a0.a
a7=Math.abs(d7)+a5
if(a7<=0)a0.e=!1
else{d8=Math.abs(a7)
a0.a=d7<0?-d8:d8}d7=B.b("\\btip\\b",!0,!1,!1)
if(d7.b.test(e4))a0.go=a5}else a0.a=a0.a<0?c2:b7
if(s&&a0.z!=null){d9=a0.z
a0.z=new B.fg(d9.a,d9.b,d9.c,m,d9.e)}if(b4&&a0.z!=null){d7=a0.z
d7.toString
d7=d7.Rq(B.al(2024,1,c7,0,0,0,0),d2.grk())
a0.z=d7
a0.d=d7.c}if(d1&&r){d7=Math.abs(C.h.eB(Math.abs(a0.a)/100)*100)
a0.a=a0.a<0?-d7:d7}if(a0.at)continue
if(b1){d7=p.w
d7=d7===0?d3:B.al(B.L(d3),B.U(d3),B.ac(d3)-d7,12,0,0,0)
a0.d=d7
d8=a0.z
if(d8!=null)a0.z=d8.Rq(d7,d2.grk())}if(b0)if(l.y){a0.z=null
a0.d=d3}else{d7=l.x
a0.z=d7
a0.d=d2.W9(d7,0)}if(a9)if(a0.x!=null&&a0.w!=null){d7=B.b("\\b(?:from|out of) @",!0,!1,!1)
if(d7.b.test(e4)||n.a===a0.x){d7=n.a
if(d7===a0.x)a0.x=a0.w
a0.w=d7}else{d7=n.a
if(d7===a0.w)a0.w=a0.x
a0.x=d7}}else a0.ax=n.a
if(j)d2.a_k(a0,k)
if(!(a0.x!=null&&a0.w!=null)){if(d6){a0.b=b2.a
a0.y=null
a0.f=a0.Q=!1
a0.as=null}if(d4&&b3.length!==0)a0.c=b3
if(d4&&d5&&a0.y==null&&t&&A.dj(a2).length!==0)a0.b=null}if(c9)a0.a=Math.abs(a0.a)
if(d0)a0.a=-Math.abs(a0.a)}return new A.kF(B.ek(e3,B.A(e3).c),C.j)},
a9l(d,e,f,g){return this.Vc(d,e,f,g,!1)},
aGP(d,e,f,g){return this.Vc(d,e,f,!1,g)},
aGO(d,e,f){return this.Vc(d,e,f,!1,!1)},
mt(d){var w,v,u,t=B.d([],x.U),s=d.z
if((s==null?null:s.a)!==C.bu)for(s=d.c.toLowerCase().split(" "),w=s.length,v=0;v<w;++v){u=s[v]
if(u.length!==0)t.push(A.p5(u,u))}return t},
a__(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null
if(B.b("^(?:(?:of (?:that|which|it)|including|that includes|which includes|it included|from that) (?:about )?\\$?\\d+|\\$?\\d+ (?:of (?:that|which|it|those)|from that)) ?(?:(?:was|were|is|went|goes|for|on|to|a|the) )*(.+)$",!0,!1,!1).q(d)==null){w=B.b("^of (?:that|which|it) (?:[a-z][^ ]* ){1,3}\\$?\\d+$",!0,!1,!1)
w=!w.b.test(d)}else w=!1
if(!w)w=e.x!=null&&e.w!=null
else w=!0
if(w)return j
w=this.c
v=B.A(w).i("o<1>")
u=B.a3(new B.o(w,new A.bH8(),v))
if(u==null||new B.o(w,new A.bH9(),v).gt(0)>1)return j
v=B.d([],x.U)
for(t=w.length,s=0;s<w.length;w.length===t||(0,B.p)(w),++s){r=w[s]
if(r.a===D.am)v.push(r)}w=this.a
q=w.fk(u,v)
if(q<=0||q>=Math.abs(e.a))return j
t=B.b("\\btips?\\b",!0,!1,!1)
if(t.b.test(d)){e.go=q
return new A.kF(B.aM([e],x.a),C.j)}p=w.a.pw(v)
o=p.a
n=p.b
t=o==null
if(t&&n.length===0)return j
m=x.R
this.pm(B.d([e],m))
e.bu(Math.abs(e.a)-q)
l=e.a<0?-q:q
t=t?j:o.a
k=new E.aP(l,t,n,e.d,w.W8(v),j,j,j,!1,!1,e.ax)
k.as=p.c
return new A.kF(B.aM([e],x.a),B.d([k],m))}}
A.H0.prototype={
gja(){var w=this.ch
return w===$?this.ch=new A.aIk(this.a):w},
b_(d,e,f){return A.A6(this,d,e,f==null?new B.a_(Date.now(),0,!1):f).j1()},
Gh(d,e){return this.b_(d,e,null)},
Cr(d,e){var w,v,u
if(d.length===0)return!1
w=B.d([],x.R)
for(v=d.length,u=0;u<d.length;d.length===v||(0,B.p)(d),++u)w.push(d[u].aX())
w=this.Gh(w,e).c
return w.gaI(w)},
f1(d){var w=A.d1(d).a
if(C.b.B(w,new A.aJz())||new B.o(w,new A.aJA(),B.A(w).i("o<1>")).gt(0)>=9)return!1
return A.dj(w).length!==0||this.k5(d).a!=null},
d1(d){return this.k5(d).a},
k5(d){var w=this.pw(A.d1(d).a),v=w.a,u=w.b,t=v==null?null:v.a
return new B.c(t,u.length===0?null:u.toLowerCase())},
vA(d,e){var w=this.gja().nC(d)
w=w==null?null:w.a
return w==null?this.k5(d+" "+e).a:w},
ra(d){var w,v=A.d1(d)
this.HU(v)
w=v.a
w=B.a3(new B.o(w,new A.aJG(),B.A(w).i("o<1>")))
return w==null?null:w.z.a},
gYU(){var w,v=this,u=v.CW
if(u===$){w=new A.aJt(v).$0()
v.CW!==$&&B.aB()
v.CW=w
u=w}return u},
ga3d(){var w,v,u=this.b
if(u.length===0)u=null
else{w=B.A(u).i("o<1>")
v=B.a3(new B.o(u,new A.aJB(),w))
w=v==null?B.a3(new B.o(u,new A.aJC(),w)):v
u=w==null?C.b.gE(u):w}return u},
gbcb(){var w=B.a3(J.bO(this.gYU(),new A.aJv()))
return w==null?null:w.b},
gTt(){var w=B.a3(J.bO(this.gYU(),new A.aJH()))
w=w==null?null:w.b
if(w==null){w=this.b
w=B.a3(new B.o(w,new A.aJI(),B.A(w).i("o<1>")))}return w},
HU(d){var w,v,u,t,s,r,q=this.b
if(q.length===0)return
for(w=J.a0(this.gYU());w.k();){v={}
u=w.gu()
v.a=v.b=null
t=v.b=u.a
v.a=u.b
s=B.fb(t)
u=B.b("^(?:cash|paypal|pay pal|savings account|checking|checking account|current account|credit card)$",!0,!1,!1)
r=u.b.test(t)||C.b.B(q,new A.aJE(v))?B.b("(?<![^ ])(?:"+("(?:my |the |our |a )?"+s)+")(?![^ ])",!0,!1,!1):B.b("(?<=(?:^| )(?:with|by|in|from|to|into|onto|on|via|using|through|out of|off|of|and|between|paid|was|is|it|not|both|all|them|actually|rather|then|,|\\.|!|@|^) (?:my |the |our |a )?)"+s+"(?= |$)",!0,!1,!1)
d.bY(r,new A.aJF(v,d))}},
pw(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=B.A(d),h=new B.es(new B.o(d,new A.aJw(),i.i("o<1>")),new A.aJx(),i.i("es<1,j>")).aa(0," "),g=A.GV(A.dj(d),d),f=A.v9(d),e=A.e6T(f)
i=this.gja()
w=i.HK(h)
if(w!=null)return new B.aJ(w,g==null?e:A.d0Q(g,w),j)
for(v=f.length,u=this.a,t=B.A(u).i("o<1>"),s=g==null,r=!s,q=0;q<f.length;f.length===v||(0,B.p)(f),++q){p=f[q]
o=B.a3(new B.o(u,new A.aJy(p),t))
if(o!=null)n=!r||g.c===p.c
else n=!1
if(n)return new B.aJ(o,!r||f.length===1?"":A.d0Q(g,o),j)}for(v=u.length,t=" "+h+" ",q=0;q<u.length;u.length===v||(0,B.p)(u),++q){o=u[q]
m=o.b.toLowerCase()
n=!1
if(!o.r)if(B.ew(m," ",0))n=B.ew(t," "+m+" ",0)
if(n){if(r){i=g.c
i=B.ew(m,i,0)}else i=!0
l=i?"":g.d
i=B.C(l,"_"," ")
return new B.aJ(o,i.length===0?i:i[0].toUpperCase()+C.c.a8(i,1),j)}}if(s)return new B.aJ(j,e,j)
k=i.a27(g)
o=k.a
return new B.aJ(o,A.d0Q(g,o),k.b)}}
A.cbd.prototype={
dz(d,e){var w,v,u=this,t=$.djr.h(0,d)
if(t==null){t=B.b(d,!1,!1,!1)
$.djr.n(0,d,t)}w=t.q(u.b)
if(w==null)return!1
e.$1(w)
t=C.c.di(u.b,w.b.index,w.gbn()," , ")
v=B.b("\\s+",!1,!1,!1)
u.b=B.C(t,v," ");++u.ch
return!0},
aL2(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0="^\\W*(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) paid (?:for )?(?:the |a )?",a1="\\b(?:my |the )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) (?:other )?(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them)) and (?:i|me)\\b",a2=y.c,a3="[.,]+$"
e.dz("\\b(?:(?:which |it )?(?:was |were |is |are )?(?:normally|originally|usually|regularly)(?: (?:costs?|was|were|priced at))?|reduced from|marked down from|down from|instead of|list price|full price)(?: (?:the )?(?:normal|usual|original|regular))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.cbf(e))
if(e.c==null)e.dz("([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:normally|originally|usually|full price|before)\\b",new A.cbg(e))
e.dz("\\b(?:it was )?buy (?:one|two|three|\\d) get (?:one|two|\\d) free(?: on)?",new A.cbh(e))
w=B.b("^[^\\d]*\\d.*(?:sale|make it|(?:got|bought) (?:it|them) for)",!1,!1,!1)
v=e.b
if(w.b.test(v))e.dz("\\b(?:(?:it|is|was|but|now|and|got|i) )*(?:on sale (?:for|at)|(?:told|asked) (?:him|her|them) to make it|(?:got|bought) (?:it|them) for) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.cbs(e))
e.dz("\\b(?:(?:with|got|get|at|and|for|on|had|minus|less|a|an|the|i|another|extra) )*(\\d{1,2}) ?(?:percent|%) (?:(?!(?:tip|tax|each|of)\\b)[a-z]+ ){0,2}?(?:off|discount|code|card|coupon|voucher|reduction|cheaper|less|reduced)(?: (?:with|for|on|of|from)(?: (?:it|that|the code|the app|the sale))?)?",new A.cbD(e))
e.dz("\\b(?:(?:with|got|and|at|a|it was|was) )*(?:minus|less|discounted|reduced|discount(?: of)?|cut|knocked down)(?: by)? (\\d{1,2}) ?(?:percent|%)",new A.cbO(e))
e.dz("\\b(?:(?:for|at|was|were|got|it) )*half (?:price|off)(?: (?:on|for))?",new A.cbZ(e))
e.dz("\\b(?:(?:plus|with|and|a|gave|added|left|i) )*(\\d{1,2}) ?(?:percent|%) tip",new A.cc7(e))
e.dz("\\b(?:(?:with|at|for|got|and|a|one) )*((?:half|third|quarter|fifth)) off(?: (?:on|of))?",new A.cc8(e))
e.dz("\\b(?:i )?(?:paid )?two thirds(?: of(?: (?:it|that))?)?",new A.cc9(e))
w=B.b("\\d.*\\d",!1,!1,!1)
v=e.b
if(w.b.test(v))e.dz("\\b(?:(?:and|plus|with|then|i|another|extra|a|added|gave|left|paid) )*(?:tipped(?: (?:him|her|them))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))|([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:for |of |in )?(?:the )?(?:tip|delivery(?: fee)?|shipping|postage|service(?: (?:charge|fee))?|booking fee|fees))",new A.cca(e))
e.dz("\\b(?:and |but |so )?i only had (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: so)?",new A.cbi())
if(!e.dz("\\b(?:(?:with|used|using|had|have|got|and|minus|less|a|an|my|the|i|we|there was) )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:in |of |worth of |(?:student|member|staff|family|loyalty) )?(?:gift card|voucher|coupon|discount|rebate|(?:store )?credit|promo code|credit note)(?!(?: (?:for|of|worth|saved me|took off|took|covered|paid|was))+ \\D?\\d)(?: (?:on|for|off|from|at)(?= ))?",new A.cbj(e)))if(!e.dz("\\b(?:(?:with|used|using|had|have|got|and|minus|less|a|an|my|the|i|we|there was) )*(?:gift card|voucher|coupon|discount|rebate|(?:store )?credit|promo code|credit note)(?: (?:for|of|over|worth|saved me|took off|took|covered|paid|was))* ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: off)?(?: (?:on|for|off|from)(?= ))?",new A.cbk(e)))e.dz("\\b(?:(?:with|got|and|minus|less|a|i|we|they|knocked|took) )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:off|cheaper|knocked off|taken off|cash ?back)(?: (?:it|that|the price|with [a-z ]+))?",new A.cbl(e))
e.dz("\\b(?:and |my |the )*change from (?:a |the )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) was ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.cbm(e))
e.dz("\\b(?:(?:and|i|got|with|had|received|they|gave|me|the|was) )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:back|change|in change|as change)(?: from (?:them|the cashier))?(?= |,)",new A.cbn(e))
if(e.f==null)e.dz("\\b(?:(?:and|i|with|the|my) )*(?:got back|change(?: was| of)?) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.cbo(e))
if(e.f!=null)if(!(e.dz("\\bfrom (?:the |a |my )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:note|bill))?(?: (?:that )?i gave(?: them)?)?(?: (?:at|for|in))?",new A.cbp(e))||e.dz("\\b(?:(?:and|i|we) )*(?:gave|paid with|handed(?: over)?|paid|put down)(?: (?:them|him|her|the cashier|the driver))?(?: with)?(?: a)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:note|bill))?(?: (?:for|at|on))?",new A.cbq(e))))return d
w=B.b("^[^\\d]*\\d.*(?:returned|(?:sent|brought|took) back)",!1,!1,!1)
v=e.b
if(w.b.test(v))e.dz("\\b(?:(?:and|but|then|i|we) )*(?:returned|(?:sent|brought|took) back) (?:the |a |an |one |my |some )*[a-z]+(?: [a-z]+)? (?:for|worth|at) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.cbr(e))
w=B.b("^[^\\d]*\\d",!1,!1,!1)
v=e.b
if(w.b.test(v))e.dz("\\b(?:(?:and|but|then|i|we) )*(?:returned|sent|brought|took|gave) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: worth)? of (?:it|that)(?: back)?",new A.cbt(e))
e.dz("\\b(?:and |but )?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:pa(?:id|ys?|ying)|is paying|cover(?:ed|s)|chipped in|takes|took|reimburse[sd]|gave|gives?|(?:is |are )?giving)(?: me)?(?: back)? (?:a |one )?((?:half|third|quarter|fifth))(?: (?:of (?:it|that)|back))*(?= |,)",new A.cbu(e))
e.dz("\\b(?:and |but )?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:pa(?:id|ys?|ying)|cover(?:ed|s)?|reimburses?|reimbursed) (\\d{1,2}) ?(?:percent|%)(?: of (?:it|that))?",new A.cbv(e))
e.dz("\\b(?:and |but )?i(?: only)? (?:paid|pay|cover|covered) (\\d{1,2}) ?(?:percent|%)(?: of (?:it|that))?",new A.cbw(e))
e.dz("\\b(?:and |but )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: of (?:it|that))? (?:was|is|were|are) for (?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?)[ ,]+(?:(?:and|but|who) )?(?:she |he |they )?(?:will )?(?:pa(?:id|ys?)|gave|gives?|owes?)(?: (?:me|it|that))*(?: back)?",new A.cbx(e))
u=B.b("\\b(?:there were )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) of them\\b",!1,!1,!1).q(e.b)
if(u!=null){e.dz("\\b(?:and |but )?(?:they )?each(?: of them)? (?:gave|paid|sent|gives|pays|owes?|owe) me (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: back)?",new A.cby(e,u))
if(e.ax)e.dz("\\b(?:there were )?(?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) of them\\b",new A.cbz())}e.dz("\\b(?:and |but )?(?:my )?[a-z]+(?:'s|\u2019s) (?:half|share|part|third|portion) (?:is|was|came to|comes to) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.cbA(e))
e.dz("\\b(?:and |but )?(?:my )?(?!(?:i|we|it|that|and)\\b)[a-z]+ and (?:my )?(?!(?:i|me|it)\\b)[a-z]+ (?:(?:both |each )(?:ow(?:e|ed)|gave|paid|pay|give|sent)(?: me)? (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:each|apiece|back))*|(?:ow(?:e|ed)|gave|paid|pay|give|sent) me (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:each|apiece))(?= |,)",new A.cbB(e))
w=B.b("^[^\\d]*\\d.*\\bsold\\b",!1,!1,!1)
v=e.b
if(w.b.test(v))e.dz("\\b(?:and |but |then |i )*sold (?:one|a|the|my|two)(?: [a-z]+){0,3} for ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.cbC(e))
for(t=0;t<3;++t)if(!e.dz("\\b(?:(?:and|but|with|then) )*(?:(my |our |the )?(?:other )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)|each)(?: of)? ?(?:my |other )?(?:(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them)) )?|(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) |(?<=, *)[a-z]+ and [a-z]+ (?:(?:each|both) )?)(?:(?:is|are|will|has|have|already|both|each|all|then) )*(?:pa(?:id|ys?|ying)|cover(?:ed|s|ing)?|g[ai]v(?:es?|ing)|sent|sends|chip(?:s|ped)? in|chipping in|ow(?:es?|ed)|puts? in|threw in|throws in|contribut(?:ed|es?)|venmoed|transferred|took(?: over)?|takes|got|had)(?: me)?(?: back)?(?: (?:for|her|his|their))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))((?: (?:back|each|apiece|of it|of that|himself|herself|themselves|towards it|for (?:it|that|his|hers|theirs|her|their part)|back to me|(?:in |by |on )?(?:cash|paypal|venmo)))*)(?= |,)",new A.cbE(e)))break
e.dz("\\b(?:and |but )?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:pa(?:id|ys?)|cover(?:ed|s)?|g[ao]t|takes|took) the (?:rest|other half|remainder|difference)",new A.cbF())
e.dz("\\b(?:and |but )?(?:my )?(?!i\\b)[a-z]+ the rest(?= |,)",new A.cbG())
e.dz("\\b(?:and |but )?(?:the rest|the other half) (?:is|was|are|were)? ?(?:paid by|covered by|on|for|from)? ?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?)$",new A.cbH())
w=B.b(a0,!1,!1,!1)
v=e.b
if(w.b.test(v))if(e.dz("\\b(?:and |but |so )?i (?:gave|paid|sent|owe) (?:her|him|them)(?: back)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: back)?",new A.cbI(e)))e.dz(a0,new A.cbJ())
e.dz("\\b(?:i )?(?:only )?(?:paid|owe|covered) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) of (?:the |a |that )(?=[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.cbK(e))
if(!e.dz("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?\\bmy (?:own )?(?:share|part|portion|bit|cut|half|third|quarter|fifth)(?: of (?:it|that|the (?:bill|total)))?(?: (?:is|was|came to|comes to|of|only|just|about))* ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.cbL(e)))if(!e.dz("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:of (?:it|that|them) )?(?:(?:is|was|were|are) )?(?:mine|for me|my (?:share|part|half|portion|bit|cut))\\b",new A.cbM(e)))if(!e.dz("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?\\bi(?:'m| am)? (?:(?:only|just|then|actually) )*(?:ow(?:ed?|ing)|pay(?:ing)?|paid|cover(?:ed|ing)?|put in|chipped in|contributed|had to pay)(?: (?:only|just))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:of (?:it|that)|for (?:it|mine)|towards it|for my (?:part|share)))?(?= ,|,| of the| $)",new A.cbN(e)))e.dz("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:each|apiece|a head|per head|a person|per person|for each(?: of us)?)\\b",new A.cbP(e))
if(e.d==null){w=B.b("\\b(?:dutch|split|own)\\b",!1,!1,!1)
v=e.b
w=w.b.test(v)}else w=!1
if(w)e.dz("\\bmy (?:own )?(?!share|part|half)[a-z]+ (?:was |is )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?= |,)",new A.cbQ(e))
if(e.d==null)e.dz("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?(?:\\b(?:i(?:'m| am)? (?:(?:only|just) )*(?:pa(?:id|y|ying)|cover(?:ed|ing)?|ow(?:e|ed)|had) )?(?:my |a |one |the |only )*(?<!(?:every|each|per|the|1) )((?:half|third|quarter|fifth))(?! (?:an?|past|hour|price|time|day|one|month|week|pounds?|kilos?|liters?|dozen|bottle|groceries)\\b)(?: (?:of (?:it|that)|(?:is|was) mine|each|for me|is me|was me|of (?:the|that|a|this|our)(?= )))?(?= |,)|\\bwent halves(?: on)?)",new A.cbR(e))
e.dz(a1,new A.cbS(e))
e.dz("(?:^|,)[ ,]*(?:my )?(?!i\\b)[a-z]+,? (?:my )?[a-z]+,? and i(?= (?:split|shared?|halved|are s))",new A.cbT(e))
e.dz("\\b(?:split |shared )?(?:between|among) (?!(?:the )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)\\b)((?:(?:me|us|my|[a-z]+),? (?:and )?){2,5})(?= ,|$)",new A.cbU(e))
e.dz("\\b(?:and |but )?(?:(?:just|only) my (?:share|part|half)|i (?:only |just )?paid for (?:me|myself)(?: only)?|(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:already )?(?:paid|pays|will pay|gave|sent)(?: me)?(?: back)? (?:hers|his|theirs|(?:his|her|their) (?:share|part|half)))(?= |,)",new A.cbV(e))
for(w=["\\b(?:for |by |between |among |with )?(?:the |all )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) of us(?: (?:went|were there|shared(?: it)?|split(?: it)?|had|ate|got))?","\\b(?:split|divided?|shared?)?(?: it| that)?(?: (?:evenly|equally))? ?(?:between|among|by|across|into) (?:the )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))(?! and)(?: (?:ways|parts|(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))))?\\b","\\b(?:split|divided?|shared?)?(?: it| that)? ?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))[ -]ways?\\b","\\b(?:and )?(?:we were|there were|we are) ((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))(?: (?:people|persons|there))?(?: (?:at|for)(?= ))?"],v=w.length,s=0;s<v;++s)if(e.dz(w[s],new A.cbW(e)))break
e.dz("\\b(?:(?:and|we|i|i'm|we're|are|will|were|was|went|go|going|together|it|that) )*(?:split(?:ting)?|shar(?:ed?|ing)|halved?|halving|divided?|dutch|fifty fifty|50 50|50/50|in half|halves|went in(?= on)|going in|together(?= with))\\b(?: (?:it|that|the bill|the cost|this|on(?= )))?(?: (?:evenly|equally|fairly|in half|down the middle|fifty fifty|50 50|50/50))?",new A.cbX(e))
w=e.CW
if(w!=null&&e.z>2){e.x=e.x+w*(e.z-2)
e.z=0
e.as=!0}e.dz("(?:^|,|(?<=\\d ))[ ,]*((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) (?:players|(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))(?:,? (?:equal shares|equally|each the same)))(?= |,)",new A.cbY(e))
if(e.Q){e.dz("\\bfor ((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))(?: (?:people|persons))?(?= (?:was|is|came|cost)|,| ,)",new A.cc_(e))
if(!e.dz("\\b(?:with|between) (?:my |the |our )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) (?:other |of my )?(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))",new A.cc0(e)))if(!e.dz("\\b(?:with|between) (?:me,? )?(?:my )?(?!(?:paypal|card|cash|credit|debit|a|an|the)\\b)[a-z]+(?:,? (?:and )?(?:my |me\\b)?(?!(?:paypal|card|cash)\\b)[a-z]*)?(?= ,|,| $| the | a | an )",new A.cc1(e)))if(!e.dz(a1,new A.cc2(e)))if(!e.dz("(?:^|,)[ ,]*(?:my )?[a-z]+ and (?:i|me)\\b",new A.cc3(e)))e.dz("(?:^|,)[ ,]*(?:my )?[a-z]+,? (?:my )?[a-z]+,? and (?:i|me)\\b",new A.cc4(e))
if(e.z===0&&!e.as)e.z=2}if(e.ch===0)return d
w=!1
if(e.y<1)if(e.c==null)if(!e.as){w=$.dPZ()
w=w.b.test(e.a)}if(w)return d
if(e.as||e.d!=null)e.dz("\\bfor (?:the )?(?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)|both)(?: of us| people)?(?= |,)",new A.cc5())
w=B.b(a2,!1,!1,!1).b6(0,e.b)
r=B.x(w,B.G(w).i("v.E"))
if(r.length<=1){w=B.b("\\d ?(?:percent|%)",!1,!1,!1)
v=e.b
w=w.b.test(v)}else w=!0
if(w)return d
w=e.b
v=B.b(a2,!1,!1,!1)
w=B.C(w,v," ")
v=$.dPS()
w=B.C(w,v," ")
v=B.b("[^a-z&\\x27\u2019 -]",!1,!1,!1)
w=B.C(w,v," ")
v=B.b("\\s+",!1,!1,!1)
q=C.c.W(B.C(w,v," "))
if(q.length===0||q.split(" ").length>5)return d
p=A.dj(A.d1(q).a)
if(p.length===0||new B.o(p,new A.cc6(),B.A(p).i("o<1>")).gt(0)>1)return d
if(e.at){w=B.b("^\\W*(?:\\d+ |two |three |four )?[a-z ]+? (?:at |for )?[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)) (?:each|apiece)",!1,!1,!1)
w=w.b.test(e.a.toLowerCase())&&r.length!==0}else w=!1
if(w)return d
if(r.length===0)o=C.p
else{w=B.d([],x.s)
for(v=[C.c.R(e.b,0,C.b.gX(r).b.index),C.c.a8(e.b,C.b.gX(r).gbn())],n=v.length,s=0;s<n;++s){m=B.a3(A.dj(A.d1(v[s]).a))
m=m==null?d:B.a3(m.e.a)
if(m!=null)w.push(m)}o=w}if(o.length>1&&o[0]!==o[1])return d
w=new A.ccb(q)
l=!1
if(r.length!==0){v=B.b("[a-z]",!1,!1,!1)
n=C.b.gX(r).b[0]
n.toString
if(v.b.test(n)){v=C.b.gX(r).b[0]
v.toString
v=C.h.S(A.bx(C.c.F(v,B.b(a3,!1,!1,!1),"")),100)===0
l=v}}if(r.length===0)k=d
else if(l){v=C.b.gX(r).b[0]
v.toString
v=A.bx(C.c.F(v,B.b(a3,!1,!1,!1),""))
k=v}else{v=C.b.gX(r).b[0]
v.toString
v=w.$1(A.bx(C.c.F(v,B.b(a3,!1,!1,!1),"")))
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
if(v)if(Math.abs(h-k)<0.005)if(!e.ay)w=e.f==null||B.b(a2,!1,!1,!1).b6(0,e.a).gt(0)<2
if(w)return d
f=h>=70&&h<=250?C.c.F(q,B.b("^(?:pair )?boots$",!1,!1,!1),"pair of boots"):q
return f+" "+C.h.ar(h,2)}}
A.PA.prototype={
b2_(d,e,f,g){var w,v,u,t,s,r=null,q=B.aD(e),p=!0
if(q!=null)if(q.e)p=q.x!=null&&q.w!=null||q.z!=null
if(p)return r
w=$.dqj().q(f)
p=!0
if(w!=null)if(A.ddB(q.c)){p=w.b[2]
p.toString
p=A.ddB(p)}if(p)return r
p=w.b
v=p[1]
v.toString
u=d.b_(e,v,g)
v=u.a
t=B.aD(v)
if((t==null?r:t.z)==null)return r
p=p[2]
p.toString
s=this.Mi(d,v,p,g)
p=B.bv(u.c,x.a)
p.C(0,s.c)
return new B.I(s.a,s.b,p)},
b81(d,e,f){var w,v,u,t,s,r,q=this
if(q.d6.length===0){w=$.ln()
v=q.bf
w=w.b.test(v)||J.aE(e.b)!==1}else w=!0
if(w)return!1
w=B.b("^\\W*[a-z]",!1,!1,!1)
if(!w.b.test(f))return!1
u=A.d1(q.bf).a
t=A.d1(f).a
w=!0
if(C.b.B(A.dj(u),new A.aKH()))if(C.b.B(A.dj(t),new A.aKI())){w=B.x(u,x.F)
C.b.C(w,t)
w=C.b.B(A.dj(w),new A.aKJ(u))}if(w)return!1
s=d.f1(q.bf)?d.d1(q.bf):null
r=J.uH(e.b)
w=!1
if(s!=null){v=r.b
if(v!=null)if(r.c.length!==0)w=!(r.x!=null&&r.w!=null)&&s!==v}return w},
eU(){var w=this,v=A.a8C()
v.KO(w)
v.e6=w.e6
v.jj=w.jj
v.jG=w.jG
v.no=w.no
v.np=w.np
v.pD=w.pD
return v},
KO(d){var w,v,u,t,s=this
s.bA=d.bA
s.h4=d.h4
s.qU=d.qU
s.fP=d.fP
s.fn=d.fn
s.eq=d.eq
s.iU=d.iU
s.iV=d.iV
w=B.x(d.i5,x.S)
s.i5=w
s.ox=d.ox
s.jH=d.jH
s.m0=d.m0
s.oy=d.oy
s.oz=d.oz
s.kU=d.kU
s.kr=d.kr
s.lA=d.lA
s.mL=d.mL
s.nq=d.nq
s.oA=d.oA
s.j7=d.j7
s.fQ=d.fQ
s.ij=d.ij
s.lB=d.lB
s.dT=d.dT
s.bv=d.bv
s.dU=d.dU
s.oE=d.oE
s.nt=d.nt
s.hH=d.hH
s.oD=d.oD
s.mM=d.mM
s.oC=d.oC
s.nr=d.nr
s.ns=d.ns
s.oB=d.oB
s.bQ=d.bQ
w=B.d([],x.R)
for(v=d.eb,u=v.length,t=0;t<v.length;v.length===u||(0,B.p)(v),++t)w.push(v[t].aX())
s.eb=w
w=B.x(d.eZ,x.N)
s.eZ=w
s.ea=d.ea
s.h3=d.h3
s.ih=d.ih
s.cJ=d.cJ
s.cF=d.cF
s.C8=d.C8
s.C9=d.C9
s.bf=d.bf
s.d6=d.d6
s.e5=d.e5
s.hG=d.hG
s.ii=d.ii
s.jk=d.jk},
alx(d){var w,v,u,t=this
if(t.pD==null||t.no.length===0||t.e6.length===0)return!1
w=t.no+" "+t.e6
if(w.length+d.length>160)return!1
if(A.c1J(w,d))return!0
v=$.ln()
u=t.no
v=v.b
if(v.test(u)){u=t.e6
v=v.test(u+" "+d)}else v=!1
if(v)return!1
return A.d3Z(w,d,t.np.length===0)},
dK(d,e,f,g){var w,v,u,t,s=this.aVT(d,e,f,g),r=C.c.W(this.qU+" "+f),q=B.d([],x.R)
for(w=J.a0(s.a);w.k();){v=w.gu()
if(v.e&&v.fr.length===0)q.push(v)}for(w=q.length,v=w===1,u=0;u<w;++u){t=q[u]
t.fr=t.a>0||v?r:" "}if(w===0){q=s.c
q=q.ga3(q)}else q=!1
this.qU=q?r:""
return s},
I6(d,e,f){return this.dK(d,e,f,null)},
aVT(a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0=$.dqz().q(a3)
if(a0==null)w=d
else{a0=a0.b[1]
w=a0==null?d:a0.toLowerCase()}if(w!=null){a0=B.H(x.a)
for(v=J.a0(a2);v.k();){u=v.gu()
t=!1
if(u.e)if(u.y==null){t=u.as
t=(t==null?d:t.toLowerCase())===w}if(t)a0.D(0,u)}if(a0.a!==0){for(v=B.c6(a0,a0.r,a0.$ti.c),u=v.$ti.c;v.k();){t=v.d
if(t==null)t=u.a(t)
t.y=t.as
t.b=t.as=null
t.f=!1}return new B.I(a2,C.j,a0)}}s=A.e6I(a3)
a0=x.R
v=B.d([],a0)
for(u=J.aY(a2),t=u.gH(a2);t.k();){r=t.gu()
if(r.e&&r.a!==0)v.push(r)}if(s!=null&&v.length!==0){q=s.a?v:B.d([C.b.gG(v)],a0)
for(a0=q.length,v=s.b,p=0;p<q.length;q.length===a0||(0,B.p)(q),++p){o=q[p]
n=E.xf(v)
u=o.ch=n.a
if(!n.b)o.f=!0
m=Math.abs(o.a)
if(m<1e4)if(!C.em.ad(u)){u=C.bo.h(0,u)
u=C.bX.j(0,u==null?"":u)}else u=!0
else u=!1
if(u){u=Math.abs(m*100)
o.a=o.a<0?-u:u}}return new B.I(a2,C.j,B.bv(q,x.a))}if(e.h4.length!==0){v=$.ayD()
if(v.b.test(a3))return new B.I(a2,C.j,B.H(x.a))
l=A.eeL(e.h4,a3)
e.h4=""
if(l!=null){v=$.ln()
if(!v.b.test(l)){e.h4=l
return new B.I(a2,C.j,B.H(x.a))}a3=l}}if(A.eeM(a3,B.aD(a2))){e.h4=a3
return new B.I(a2,C.j,B.H(x.a))}k=A.e6J(a3)
a0=B.d([],a0)
for(v=u.gH(a2);v.k();)a0.push(v.gu().aX())
v=k==null
j=v?d:k.a
if(j==null)j=a3
i=$.dJS().q(j)
t=!1
if(u.gaI(a2))if(i!=null){r=i.b
if(r[1].length!==0||C.c.j(r[2].toLowerCase()," and ")){t=r[2]
r=t
r.toString
t=C.c.j(r," ")&&$.FG().ad(t.toLowerCase())}}if(t)j="then "+B.e(i.b[2])
if(u.gaI(a2)){u=$.dJR()
u=u.b.test(j)}else u=!1
if(u)return new B.I(a2,C.j,B.H(x.a))
h=B.aD(a2)
$.d3S=A.diR(h)
$.diT=h!=null&&h.e&&h.a>0
g=A.eeN(j)
if(g!=null&&e.aXv(a1,a2,j,g,a4))j="make it "+g
f=e.ajf(a1,a2,j,a4)
if(f==null)f=e.Eq(a1,a2,j,a4)
if(!v)k.R0(a0,f.a)
A.e6H(a0,f)
return f},
aXv(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n=this,m=B.aD(e),l=!0
if(m!=null)if(m.e)if(!(m.x!=null&&m.w!=null))if(!n.ox){l=$.ln()
w=n.e6
if(!l.b.test(w)){l=n.e6
w=B.b("\\d",!1,!1,!1)
l=!(!w.b.test(l)&&A.diV(l))}else l=!1}if(l)return!1
v=A.bx(g)*100
u=Math.abs(m.a)
if(v*3<u||v>u*3)return!1
l=J.aY(e)
t=l.cd(e,0,new A.aKj(),x.S)
if(l.gt(e)>1&&Math.abs(v-t)<t*0.03)return!1
s=n.eU()
w=B.d([],x.R)
for(r=l.gH(e);r.k();)w.push(r.gu().aX())
q=s.ajf(d,w,f,h)
if(q==null)q=s.Eq(d,w,f,h)
r=q.b
p=J.am(r)
if(p.ga3(r)){o=q.c
o=o.gt(o)===1}else o=!1
if(o){r=q.c
return r.gX(0)===C.b.gG(w)&&Math.abs(r.gX(0).a)===C.h.a4(v)&&r.gX(0).c!==m.c&&J.aE(q.a)===l.gt(e)}return p.gt(r)===1&&q.c.aQ(0,new A.aKk(w))&&J.aE(q.a)===l.gt(e)+1},
ajf(d,e,f,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=!0
if(d instanceof A.H0){w=J.am(e)
if(!w.ga3(e))if(w.gG(e).e)if(!i.ox)if(i.i5.length===0)if(!(w.gG(e).c.length===0&&w.gG(e).b==null))if(!w.gG(e).Q)if(!C.b.B($.d9K(),new A.aKm(f))){w=$.d9F()
if(!w.b.test(f)){w=$.d9H()
if(!w.b.test(f)){w=$.d9N()
if(!w.b.test(f)){w=$.d9L()
if(!w.b.test(f)){w=$.dqo()
if(!w.b.test(f)){w=$.d71()
w=!w.b.test(f)}else w=!1
if(!w){w=$.ln()
v=i.e6
w=w.b
u=!1
if(!w.test(v)){v=$.dqg()
t=i.e6
if(!v.b.test(t)){v=$.dqh()
u=i.e6
v=!v.b.test(u)}else v=u}else v=u
if(!v)if(!A.d3Z(i.e6,f,i.jj.length===0))if(!i.alx(f)){if(!w.test(f)){w=$.cZi()
w=!w.b.test(f)}else w=!1
if(!w){g=$.dqq()
w=C.c.F(C.c.F(C.c.F(C.c.F(C.c.F(C.c.F(C.c.F(C.c.F(A.EE(f),$.dq0(),""),$.dq3(),""),$.dqB(),""),$.cZh(),"bill "),$.dq7(),""),$.dqA()," "),$.dq8(),""),$.dq5(),"")
g=g.b.test(w)}}}}}}}}}if(g)return h
g=i.eU()
w=x.R
v=B.d([],w)
for(u=J.aY(e),t=u.gH(e);t.k();)v.push(t.gu().aX())
s=g.Eq(d,v,f,a0)
r=u.aQ(e,new A.aKn(s))
q=C.c.W(A.EE(f))!==C.c.W(f)
p=J.aE(s.a)-u.gt(e)
g=!1
if(r)if(p>0)g=!(q&&p>1)
if(g)return h
o=A.a8C()
n=o.Eq(d,C.j,C.c.F(f,$.d7_(),""),a0).a
g=J.am(n)
if(g.gt(n)!==1)return h
m=g.gX(n)
l=B.ek(B.d(m.c.toLowerCase().split(" "),x.s),x.N)
g=$.d71()
k=g.b.test(f)
g=!1
if(r)if(p===0){g=$.ln()
g=!g.b.test(f)||A.dj(A.d1(f).a).length===0}if(g)return h
if(m.a>0){g=$.dqC()
j=g.b.test(f)}else j=!1
g=m.c
if(g.length===0){if(!j)v=(k||q)&&m.b!=null
else v=!0
v=!v}else v=!1
t=!0
if(!v){v=m.a
if(v!==0)if(!(m.x!=null&&m.w!=null))if(!m.at){t=!1
if(m.b==null)if(v<0){v=$.d76()
if(v.b.test(g)){g=$.cZh()
g=!g.b.test(f)}else g=!1
if(!g)if(A.dj(A.d1(f).a).length===0){g=$.cZh()
if(!g.b.test(f)){g=$.dpS()
g=!g.b.test(f)}else g=t}else g=t
else g=!0}else g=t
else g=t
g=g||u.B(e,new A.aKo(l))}else g=t
else g=t
else g=t}else g=t
if(g)return h
i.KO(o)
i.e6=f
i.jG=null
g=B.x(e,x.a)
g.push(m)
return new B.I(g,B.d([m],w),F.aQ)},
Eq(a2,a3,a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1={}
a1.a=a4
w=d.e6
v=d.jG
u=v!=null
t=!1
if(u)if(A.d3Z(w,a4,d.jj.length===0)){if(d.pD!=null){s=d.no
s=s.length!==0&&A.c1J(s+" "+w,a4)&&!A.c1J(w,a4)}else s=!1
s=!s
t=s}if(u)u=t||d.alx(a4)
else u=!1
if(u){r=d.jj
if(!t){w=d.no+" "+w
u=d.pD
u.toString
r=d.np
v=u}d.pD=null
u=x.R
s=B.d([],u)
for(q=r.length,p=0;p<r.length;r.length===q||(0,B.p)(r),++p)s.push(r[p].aX())
d.KO(v)
d.jG=null
o=d.Eq(a2,s,w+" "+A.dj6(a3,a1.a),a5)
s=B.d([],u)
for(q=J.a0(o.a),n=J.am(a3);q.k();){m=q.gu()
l=B.a3(n.b0(a3,new A.aJY(m)))
s.push(l==null?m:l)}u=B.d([],u)
for(q=s.length,p=0;p<s.length;s.length===q||(0,B.p)(s),++p){k=s[p]
if(!n.j(a3,k))u.push(k)}return new B.I(s,u,F.aQ)}d.pD=d.jG
d.no=w
d.np=d.jj
u=A.a8C()
u.KO(d)
d.jG=u
d.hG=w
d.e6=a4
u=x.R
s=B.d([],u)
for(q=J.aY(a3),n=q.gH(a3);n.k();)s.push(n.gu().aX())
d.jj=s
if(q.gaI(a3)){s=$.dOQ()
n=a1.a
s=s.b.test(n)}else s=!1
n=!0
if(!s)if(!C.b.B($.d9K(),new A.aJZ(a1)))s=q.gaI(a3)&&A.ef1(a3,a1.a)
else s=n
else s=n
if(s)return new B.I(a3,C.j,B.H(x.a))
s=$.dqt()
if(s.b.test(w)){s=$.dq4()
n=a1.a
s=s.b.test(n)}else s=!1
if(s)return new B.I(a3,C.j,B.H(x.a))
a1.a=C.c.A(a1.a,$.d77(),new A.aK_())
s=!1
if(q.gaI(a3)){n=$.d9I()
m=q.gG(a3).c
if(!n.b.test(m)){s=$.dqd()
n=a1.a
s=s.b.test(n)}}if(s)a1.a="and "+a1.a
a4=C.c.A(C.c.A(C.c.F(C.c.F(C.c.F(a1.a,$.dOV(),""),$.dOG(),""),$.dPh(),"two times "),$.dP9(),new A.aK0()),$.dNP(),new A.aK1())
a1.a=a4
s=$.d9L().q(a4)
j=s==null?a0:s.b[1]
s=B.aD(a3)
i=s==null?a0:Math.abs(s.a)
if(i==null)i=0
if(j!=null&&A.bx(j)*200>i&&A.bx(j)*100<i)a1.a="make it "+j
a4=A.dj6(a3,A.EE(a1.a))
a1.a=a4
h=C.c.F(a4,$.d9U(),"")
if(h.length===0&&q.gaI(a3))return new B.I(a3,C.j,B.H(x.a))
s=$.ln()
if(s.b.test(h))a1.a=h
if(q.ga3(a3)){s=$.dJW().q(a1.a)
s=s==null?a0:s.b[1]
d.ii=s==null?d.ii:s}else{s=$.dKA()
n=a1.a
if(s.b.test(n))d.ii=""}s=a1.a
g=$.dLQ().q(s)
k=B.aD(a3)
s=!1
if(g!=null)if(k!=null)if(k.e){s=g.b
n=s[1]
n.toString
n=A.dj3(n)
s=s[2]
s.toString
s=C.h.a4((n-A.bx(s))*100)===Math.abs(k.a)}if(s)return new B.I(a3,C.j,B.H(x.a))
f=d.jk
o=A.efd(d,a2,a3,a1.a,a5)
if(o==null){u=B.d([],u)
for(s=q.gH(a3);s.k();)u.push(s.gu().aX())
o=d.Nk(a2,a3,d.bR,a5)
A.efe(d,a2,u,o,d.bR)}if(d.jk===f)d.jk=0
if(d.ii.length!==0&&J.dl(o.b)){u=B.a3(a2.b_(C.j,"lunch 1 on "+d.ii,a5).b)
e=u==null?a0:u.d
for(u=J.a0(o.b),s=e!=null;u.k();){q=u.gu()
if(s&&q.z==null)q.d=e}}return o},
Nk(b8,b9,c0,c1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=this,b5=J.am(b9),b6=b5.gt(b9),b7=b4.iU
b4.iU=null
if(b7!=null&&b7.a>=b6)b7=null
w=b4.iV
if(w!=null)w=w>=b6||C.b.B(b4.i5,new A.aKq(b6,b9))
else w=!1
if(w){b4.iV=null
b4.i5=B.d([],x.t)
b4.ox=!1}v=new A.aKD(b4,b9)
if(b6>1){w=$.dqk()
w=w.b.test(c0)}else w=!1
if(w){u=b8.b_(b9,"put them together",c1)
b4.bf=""
return u}t=$.dq1().q(c0)
w=b7!=null
if(w&&t!=null&&C.c.j(b7.c.toLowerCase(),"half")){switch(t.b[1].toLowerCase()){case"third":w=3
break
case"quarter":w=4
break
default:w=2
break}s=b5.h(b9,b7.a)
b5=b7.b
s.bu(b5-C.h.a4(b5/w))
b4.iU=b7
return v.$1(B.aM([s],x.a))}r=$.dpT().q(c0)
q=!1
if(r!=null){p=$.cZj()
o=b4.bQ
if(!p.b.test(o)){p=r.b[2]
if(!C.c.ab(p.toLowerCase(),"and")){q=p
q.toString
q=!C.b.B(A.dj(A.d1(q).a),new A.aKr())&&b5.B(b9,new A.aKs())}}}if(q){b5=r.b
n=b4.Nk(b8,b9,B.e(b5[1])+" of that was "+B.e(b5[2]),c1)
if(b4.iV!=null){m=b4.Nk(b8,n.a,"the rest was "+B.e(b5[3]),c1)
b5=B.bv(n.c,x.a)
b5.C(0,m.c)
return new B.I(m.a,n.b,b5)}return n}if(w){l=b7.a
k=b7.b
j=b7.c
s=b5.h(b9,l)
w=$.cZk()
if(w.b.test(c0)){s.bu(k)
s.go=0
return v.$1(B.aM([s],x.a))}i=$.d75().q(c0)
h=B.b("[$\xa3\u20ac]?\\d[\\d.,]*|\\b(?:two|three|four|five|six|seven|eight|nine|ten)\\b",!1,!1,!1).q(j)
if(i!=null&&h!=null){g=new A.aKE()
w=h.b
q=w[0]
q.toString
n=g.$1(q)
q=i.b
p=q[1]
p.toString
m=g.$1(p)
f=n!=null&&m!=null&&m>n*4&&m*100>k*0.6
if(m!=null&&!f){s.bu(k)
s.go=0
p=h.gbn()
q=q[1]
q.toString
e=C.c.di(j,w.index,p,q)
for(w=b5.gH(b9);w.k();){q=w.gu()
q.dy=q===s}u=b8.b_(b9,e,c1)
for(w=b5.gH(b9);w.k();)w.gu().dy=!1
if(J.dq(u.b)){w=u.c
w=w.gt(w)===1}else w=!1
if(w){b4.iU=new B.aJ(l,k,e)
return v.$1(B.aM([s],x.a))}}}}f=b4.iV
w=f!=null
if(w){s=b5.h(b9,f)
if(b4.i5.length!==0){q=$.cZk()
q=q.b.test(c0)}else q=!1
if(q){t=b5.h(b9,C.b.nJ(b4.i5))
s.bu(Math.abs(s.a)+Math.abs(t.a))
t.db=null
t.db=t.aX()
t.e=!1
return v.$1(B.aM([s,t],x.a))}d=$.dqr().q(c0)
if(d!=null){b5=d.b
w=b5[1]
w.toString
a0=b8.k5(w)
a1=a0.a
a2=a0.b
w=a1!=null
if(w&&a1===s.b)return v.$1(B.H(x.a))
s.db=null
s.db=s.aX()
s.as=s.y=null
if(a2==null){b5=b5[1]
b5.toString}else b5=a2
s.c=A.lw(b5)
if(w)s.fE(a1)
else s.b=null
return v.$1(B.aM([s],x.a))}a3=$.dqe().q(c0)
if(a3!=null){q=b4.i5
a4=B.a3(new B.ar(q,new A.aKv(b9),B.A(q).i("ar<1,aP>")).n2(0,new A.aKw(a3)))
if(a4!=null){a4.db=null
a4.db=a4.aX()
a4.e=!1
return v.$1(B.aM([a4],x.a))}}q=$.d73()
if(q.b.test(c0)&&b4.i5.length!==0){q=A.d1(c0).a
p=B.A(q).i("o<1>")
a5=B.x(new B.o(q,new A.aKx(),p),p.i("v.E"))
if(a5.length!==1)a6=0
else{q=b4.i5
if(C.b.gX(a5).f)p=C.b.gX(a5).d
else{p=C.b.gX(a5).e
p=(p==null?0:p)*100}a6=C.b.cd(q,p,new A.aKy(b9),x.S)}if(a6>0){s.db=null
s.db=s.aX()
s.bu(a6)
return v.$1(B.aM([s],x.a))}}q=$.cZj()
if(q.b.test(c0)){q=$.ln()
q=q.b.test(c0)}else q=!1
if(q)for(q=b5.gH(b9);q.k();){p=q.gu()
p.dy=p===s}}a7=b5.hZ(b9,new A.aKz())
if(a7>=0){q=$.dqu()
q=q.b.test(c0)}else q=!1
if(q){b4.iV=a7
b4.i5=B.d([],x.t)
b4.ox=!0
return v.$1(B.H(x.a))}q=x.t
p=B.d([],q)
for(b5=b5.gH(b9);b5.k();)p.push(Math.abs(b5.gu().a))
u=b4.aRp(b8,b9,c0,c1)
a8=new A.aKp(u)
b5=B.d([],q)
o=u.a
a9=J.am(o)
l=0
for(;;){if(!(l<b6&&l<a9.gt(o)))break
if(!J.q(a8.$1(l),p[l]))b5.push(l);++l}b0=B.d([],q)
for(b1=u.b,b2=J.am(b1),l=0;l<a9.gt(o);++l)if(b2.j(b1,a9.h(o,l)))b0.push(l)
b3=C.b.B(A.d1(c0).a,new A.aKA())
if(b4.ox&&w){b2=!1
if(b0.length===1)if(C.b.gX(b0)>=b6)if(b5.length===0){b2=a9.h(o,C.b.gX(b0))
b2=!(b2.x!=null&&b2.w!=null)&&a8.$1(C.b.gX(b0))<a8.$1(f)&&!C.b.B(A.dj(A.d1(c0).a),new A.aKB())}if(b2){a9.h(o,f).bu(a8.$1(f)-a8.$1(C.b.gX(b0)))
C.b.D(b4.i5,C.b.gX(b0))
b5=B.bv(u.c,x.a)
b5.D(0,a9.h(o,f))
return new B.I(o,b1,b5)}if(b3&&b0.length!==0)b4.ox=!1}if(w&&b0.length===0&&b5.length===1){l=C.b.gX(b5)
if(C.b.j(b4.i5,l)&&a9.h(o,l).e){a6=a8.$1(f)+p[l]-a8.$1(l)
if(a6>0)a9.h(o,f).bu(a6)
b5=B.bv(u.c,x.a)
b5.D(0,a9.h(o,f))
return new B.I(o,b1,b5)}if(l===f){w=$.d73()
w=w.b.test(c0)}else w=!1
if(w){a6=C.b.cd(b4.i5,a8.$1(l),new A.aKC(a8),x.S)
if(a6>0)a9.h(o,l).bu(a6)
return u}}w=$.cZj()
if(w.b.test(c0)&&b0.length!==0)if(b5.length===1&&p[C.b.gX(b5)]-a8.$1(C.b.gX(b5))===C.b.cd(b0,0,new A.aKt(a8),x.S)){if(b4.iV!==C.b.gX(b5))b4.i5=B.d([],q)
b4.iV=C.b.gX(b5)
w=B.x(b4.i5,x.S)
C.b.C(w,b0)
b4.i5=w}else if(b5.length===0&&b0.length>1){b4.iV=C.b.gE(b0)
w=x.S
q=b4.i5=B.bf(b0,1,null,w).dE(0)
a6=B.bf(q,1,null,B.A(q).c).cd(0,a8.$1(C.b.gE(b0)),new A.aKu(a8),w)
w=$.dqi()
if(w.b.test(c0)&&a6>0)a9.h(o,C.b.gE(b0)).bu(a6)}w=!b3
if(w){q=B.b("\\bhalf\\b",!1,!1,!1)
q=q.b.test(c0)}else q=!0
b1=!1
if(q)if(b0.length===0)if(b5.length===1)if(a9.h(o,C.b.gX(b5)).e){q=$.dpU()
w=q.b.test(c0)||w}else w=b1
else w=b1
else w=b1
else w=b1
if(w)b4.iU=new B.aJ(C.b.gX(b5),p[C.b.gX(b5)],c0)
return u},
aRp(a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=$.d70()
if(!a0.b.test(a3)){a0=!1
if(J.dl(a2)){w=$.ln()
if(!w.b.test(a3))if(!C.c.j(a3.toLowerCase(),"categor")){a0=$.dpW()
a0=a0.b.test(a3)}}}else a0=!0
if(a0)return new B.I(a2,C.j,B.H(x.a))
a0=x.R
w=B.d([],a0)
for(v=J.aY(a2),u=v.gH(a2);u.k();)w.push(u.gu().aX())
if(d.bQ.length!==0&&v.gaI(a2)&&d.e5.length!==v.gt(a2)&&d.eb.length===v.gt(a2)&&B.bl(a2,0,x.a).aQ(0,new A.aJL(d))){d.bf=d.bQ
d.e5=d.d6=w}t=$.dqm().q(a3)
if(t!=null&&C.c.W(d.bQ).toLowerCase()===t.b[2].toLowerCase()&&d.eb.length===v.gt(a2)&&v.gt(a2)>1){for(a0=B.bl(a2,0,x.a),w=J.a0(a0.a),a0=a0.b,v=new B.bR(w,a0);v.k();){u=v.c
u=u>=0?new B.c(a0+u,w.gu()):B.a5(B.aW())
u.b.d=d.eb[u.a].d}d.bf=d.bQ=""
a0=t.b
return d.Mi(a1,a2,B.e(a0[1])+" was "+B.e(a0[2]),a4)}u=$.dqp()
if(u.b.test(a3)){u=B.b("\\d\\W*$",!0,!1,!1)
s=d.bQ
u=u.b.test(s)}else u=!1
if(u){r=d.bQ+" "+a3
w=B.d([],a0)
for(u=d.eb,s=u.length,q=0;q<u.length;u.length===s||(0,B.p)(u),++q)w.push(u[q].aX())
p=a1.b_(w,r,a4)
w=B.d([],a0)
for(u=J.a0(p.a);u.k();){s=u.gu()
o=B.a3(v.b0(a2,new A.aJM(s)))
w.push(o==null?s:o)}d.bQ=r
d.bf=""
a0=B.d([],a0)
for(u=w.length,q=0;q<w.length;w.length===u||(0,B.p)(w),++q){n=w[q]
if(!v.j(a2,n))a0.push(n)}return new B.I(w,a0,B.H(x.a))}d.bQ=a3
d.eb=w
m=d.bf.length!==0&&d.e5.length===v.gt(a2)&&B.bl(a2,0,x.a).aQ(0,new A.aJN(d))
l=!0
if(!d.cF)if(!d.C8){if(d.C9==null){u=$.ln()
if(!(u.b.test(a3)&&v.B(a2,new A.aJO())))if(d.fP==null)if(d.eZ.length===0)if(d.ea.length===0)if(!d.h3)if(!d.eq)if(!d.fn){u=$.a3B()
s=d.bA
u=u.b.test(s)||C.c.ab(d.bA,"add ")||v.B(a2,new A.aJP())}else u=l
else u=l
else u=l
else u=l
else u=l
else u=l
else u=l}else u=l
l=u}p=d.Mi(a1,a2,a3,a4)
u=!1
if(m)if(!l)if(!d.b81(a1,p,a3))if(!(d.i5.length!==0&&J.dm(p.b,new A.aJQ())))if(d.eZ.length===0)if(d.ea.length===0)if(!d.h3)if(!v.B(a2,new A.aJR())){if(v.gaI(a2)){v=$.a3B()
v=v.b.test(a3)}else v=!1
if(!v){v=d.bf
if(v.length+a3.length<300){s=B.b("\\d\\W*$",!0,!1,!1)
if(s.b.test(v)){v=B.b("^\\W*\\d",!0,!1,!1)
v=v.b.test(a3)}else v=!1
if(!v){v=B.b("^\\W*(?:(?:no|nope|sorry|wait|actually|oops|scratch|delete|remove|undo)\\b|the (?:first|last) (?:two|three|2|3|one)\\b)",!1,!1,!1)
v=!v.b.test(a3)}else v=u}else v=u}else v=u}else v=u
else v=u
else v=u
else v=u
else v=u
else v=u
else v=u
else v=u
if(v){v=B.d([],a0)
for(u=d.d6,s=u.length,q=0;q<u.length;u.length===s||(0,B.p)(u),++q)v.push(u[q].aX())
k=a1.b_(v,d.bf+" "+a3,a4)
j=A.e6Z(d.bf,w)
i=A.ddA(w,p,a3,d.bf,j)
h=A.ddA(d.d6,k,d.bf+" "+a3,"",!1)
v=p.b
u=J.am(v)
if(u.ga3(v)){s=p.c
g=s.gaI(s)&&C.b.B(A.d1(a3).a,new A.aJS())}else g=!1
if(!j){f=!1
if(!g){s=$.dqa()
s=s.b.test(a3)}else s=!1
if(!s){s=$.ln()
if(!s.b.test(a3))if(u.ga3(v)){v=p.c
if(!v.ga3(v)){v=C.b.gG(w)
v=v.x!=null&&v.w!=null}else v=!0
if(v){v=$.ayC()
v=!v.b.test(a3)&&!C.b.B(w,new A.aJT(a3))}else v=f}else v=f
else v=f
f=v}else f=!0}else f=!0
if(!(h<i))v=h===i&&f
else v=!0
if(v){d.bA=""
d.bf=d.bf+" "+a3
v=B.d([],a0)
for(u=k.a,s=J.aY(u),o=s.gH(u);o.k();)v.push(o.gu().aX())
d.e5=v
v=B.d([],a0)
for(u=s.gH(u),s=x.i;u.k();){o=u.gu()
e=B.a3(new B.o(w,new A.aJU(o),s))
v.push(e==null?o:e)}a0=B.d([],a0)
for(u=v.length,q=0;q<v.length;v.length===u||(0,B.p)(v),++q){n=v[q]
if(!C.b.j(w,n))a0.push(n)}return new B.I(v,a0,B.H(x.a))}}if(m){v=p.c
v=v.gaI(v)&&J.dq(p.b)}else v=!0
if(v){d.bf=w.length===0?a3:""
d.d6=w}else if(d.bf.length===0||J.dl(p.b)){d.bf=a3
d.d6=w}else{w=p.c
v=!1
if(w.ga3(w))if(A.cGJ(a3)||a3.split(" ").length<4){w=$.ayD()
w=!w.b.test(a3)}else w=v
else w=v
if(w)d.bf=d.bf+" "+a3}a0=B.d([],a0)
for(w=J.a0(p.a);w.k();)a0.push(w.gu().aX())
d.e5=a0
return p},
Mi(d2,d3,d4,d5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9=this,d0=null,d1=c9.b2_(d2,d3,d4,d5)
if(d1!=null)return d1
w=c9.cJ
v=$.dqs()
if(v.b.test(d4))v=2
else{v=$.dq_()
v=v.b.test(d4)?1:0}c9.cJ=v
if(c9.eZ.length!==0){u=A.d1(d4).a
v=x.s
t=B.d([],v)
for(s=$.dqw().b6(0,d4),s=new B.dE(s.a,s.b,s.c),r=x.d;s.k();){q=s.d
p=(q==null?r.a(q):q).b[0]
p.toString
t.push(p)}s=new B.o(u,new A.aK3(),B.A(u).i("o<1>")).gt(0)
o=t.length===c9.eZ.length
if((s===1||o)&&C.b.aQ(u,new A.aK4())){n=o?t:B.d([d4],v)
m=B.d([],x.R)
for(v=n.length,l=d3,k=0;k<n.length;n.length===v||(0,B.p)(n),++k){j=n[k]
i=d2.b_(l,C.b.dV(c9.eZ,0)+" "+j,d5)
l=i.a
C.b.C(m,i.b)}c9.cJ=0
return new B.I(l,m,B.H(x.a))}if(!A.e6W(u))c9.eZ=B.d([],v)}h=A.d0R(d2,d4)
if(h.length>1){c9.eZ=h
return new B.I(d3,C.j,B.H(x.a))}v=c9.ea
if(v.length!==0){o=v+" "+d4
v=B.b("^\\W*(?:not|of (?:which|that|it))\\W+\\S*\\d\\S*(?:\\W+(?:but|it was))?\\W*$",!1,!1,!1)
if(v.b.test(o)){c9.ea=o
return new B.I(d3,C.j,B.H(x.a))}c9.ea=""
return d2.b_(d3,o,d5)}v=J.aY(d3)
if(v.B(d3,new A.aK5())){t=B.b("^\\W*(?:not|of (?:which|that|it))\\W*$",!1,!1,!1)
t=t.b.test(d4)}else t=!1
if(t){c9.ea=d4
return new B.I(d3,C.j,B.H(x.a))}g=B.aD(v.b0(d3,new A.aKb()))
if(g!=null&&g.Q){q=B.b("^\\W*([a-z]+(?: [a-z]+)?)(?:,| and| then)+ (.*\\d.*)$",!1,!1,!1).q(d4)
if(q!=null){t=q.b[1]
t.toString
t=C.b.aQ(A.dj(A.d1(t).a),new A.aKc())}else t=!1
if(t){v=q.b
t=v[1]
t.toString
f=d2.b_(d3,t,d5)
v=v[2]
v.toString
e=d2.b_(f.a,v,d5)
v=B.bv(f.c,x.a)
v.C(0,e.c)
return new B.I(e.a,e.b,v)}}if(c9.h3){c9.h3=!1
return d2.b_(d3,"make that two, "+d4,d5)}if(v.B(d3,new A.aKd())){t=$.dqb()
t=t.b.test(d4)}else t=!1
if(t){c9.h3=!0
return new B.I(d3,C.j,B.H(x.a))}d=B.aD(v.b0(d3,new A.aKe()))
a0=c9.ih
if(a0!=null&&d!=null){t=$.dqc()
if(t.b.test(d4))return new B.I(d3,C.j,B.H(x.a))
c9.ih=null
t=$.dpY()
if(t.b.test(d4)){v=a0.a
i=d2.b_(d3,"put that in a new category "+v,d5)
t=d.c
if(t.toLowerCase()===v.toLowerCase()||t.length===0)d.c=a0.b
return i}}if(d!=null)t=d.x!=null&&d.w!=null
else t=!0
a1=t?d0:$.dq6().q(d4)
if(a1!=null){t=a1.b[1]
t.toString
c9.ih=new B.c(t,d.c)}a2=B.aD(d3)
t=!1
if(w>0)if(a2!=null)if(a2.e)if(!(a2.x!=null&&a2.w!=null))if(!v.B(d3,new A.aKf()))if(C.e.S(a2.a,100)===0){t=B.b("^\\W*\\d\\d\\W*$",!0,!1,!1)
t=t.b.test(d4)}if(t){t=B.b("\\d+",!0,!1,!1).q(d4).b[0]
t.toString
a3=B.as(t,d0)
f=Math.abs(a2.a)
if(w===2||Math.abs(a3*100-f)*4>f){a2.bu(f+a3)
return new B.I(d3,C.j,B.aM([a2],x.a))}}a4=c9.fP
a5=c9.fn
a6=c9.eq
c9.fP=null
c9.eq=c9.fn=!1
if(v.gaI(d3)){t=$.dql()
t=t.b.test(d4)}else t=!1
if(t){t=B.d([],x.u)
for(v=v.gH(d3);v.k();)t.push(v.gu().e)
i=d2.b_(d3,d4,d5)
c9.fP=t
return i}t=!1
if(a4!=null)if(a4.length===v.gt(d3)){s=$.ln()
if(!s.b.test(d4)){t=$.dq2()
t=!t.b.test(d4)}}if(t){a7=new A.aK2(a4)
t=B.d([],x.R)
for(s=v.gH(d3);s.k();)t.push(s.gu().aX())
s="delete "+d4
i=d2.b_(a7.$1(t),s,d5)
t=i.c
if(t.gaI(t)&&J.dq(i.b))return d2.b_(a7.$1(d3),s,d5)}if(a6){t=$.d74()
t=t.b.test(d4)}else t=!1
if(t)return new B.I(d3,C.j,B.H(x.a))
if(v.gaI(d3)){t=$.dqv()
t=t.b.test(d4)}else t=!1
c9.eq=t
if(a5||v.B(d3,new A.aKg())){t=$.q8()
t=t.b.test(d4)}else t=!1
if(t)return d2.b_(d3,"no, "+d4,d5)
a8=c9.C8
c9.C8=!1
a9=c9.C9
c9.C9=null
if(v.B(d3,new A.aKh())){t=$.dqf()
if(t.b.test(d4)){c9.C8=!0
return new B.I(d3,C.j,B.H(x.a))}if(a8){t=$.dpV()
t=t.b.test(d4)}else t=!1
if(t)return new B.I(d3,C.j,B.H(x.a))
b0=$.dqn().q(d4)
if(b0!=null){v=b0.b
t=v[1]
t.toString
v=v[2]
v.toString
c9.C9=new B.c(t,v)
return new B.I(d3,C.j,B.H(x.a))}if(a9!=null){n=d4.toLowerCase()
b1=a9.a
f=C.c.j(n,b1.toLowerCase())
b2=a9.b
e=C.c.j(n,b2.toLowerCase())
b1=f?b1:b2
b3=B.aD(v.b0(d3,new A.aKi(a9)))
t=!1
if(f!==e)if(b3!=null){t=$.ln()
t=!t.b.test(d4)}if(t){if(A.PB(b3,b1))return new B.I(d3,C.j,B.H(x.a))
b4=d2.k5(b1)
b5=b4.a
b6=b4.b
b3.db=null
b3.db=b3.aX()
b3.c=A.lw(b6==null?b1:b6)
if(b5!=null)b3.fE(b5)
return new B.I(d3,C.j,B.aM([b3],x.a))}}}if(v.gaI(d3)){t=$.a3B()
t=t.b.test(d4)}else t=!1
if(t){c9.bA=d4
return new B.I(d3,C.j,B.H(x.a))}b7=c9.bA
c9.bA=""
t=b7.length!==0
if(t){s=$.ayD()
s=s.b.test(d4)}else s=!1
if(s){c9.bA=b7
return new B.I(d3,C.j,B.H(x.a))}s=$.a3B()
if(s.b.test(b7)){s=$.q8()
s=s.b.test(d4)&&v.gG(d3).c.length!==0}else s=!1
if(s){i=d2.b_(C.j,v.gG(d3).c+" "+d4+" "+C.c.F(b7,B.b("and|then",!0,!1,!1),""),d5)
v=x.a
t=B.x(d3,v)
s=i.b
C.b.C(t,s)
return new B.I(t,s,B.H(v))}b8=c9.cF
s=B.b("^\\W*(?:(?:no|nope|sorry|oh|wait|oops|hm+|that's|that was|it's|that is|is|was|the amount|the category|the price|the shop|not right|wrong|not correct|incorrect)\\W*)+$",!1,!1,!1)
c9.cF=s.b.test(d4)&&v.gaI(d3)
b9=A.d1(d4)
if(b8){s=$.q8()
s=s.b.test(d4)}else s=!1
if(s)return d2.b_(d3,"no, "+d4,d5)
if(b8&&!C.b.B(b9.a,new A.aK6())&&d2.f1(d4)){c9.fn=!0
return d2.b_(d3,"no, "+d4,d5)}c0=$.dpZ().q(d4)
if(c0!=null){v=c0.b
t=v[1]
t.toString
i=d2.b_(d3,t,d5)
v=v[2]
v.toString
c9.bA=v
return i}s=$.d72()
if(s.b.test(b7)){s=B.b("^\\W*[$\xa3\u20ac]?\\d",!0,!1,!1)
s=s.b.test(d4)}else s=!1
if(s){i=d2.b_(d3,b7+" "+d4,d5)
c1=B.aD(d3)
for(v=J.a0(i.b),t=c1!=null;v.k();){s=v.gu()
r=!1
if(t){p=c1.d
c2=s.d
c3=p.a
c4=c2.a
if(c3<=c4)p=c3===c4&&p.b>c2.b
else p=!0
if(p){r=Date.now()
r=B.dH(c2)===B.dH(new B.a_(r,0,!1))}}if(r){r=Date.now()
s.d=new B.a_(r,0,!1)}}return i}if(t)if(!v.B(d3,new A.aK7())){t=$.q8()
s=!0
if(!t.b.test(d4)){t=$.dqx()
if(!t.b.test(d4))t=C.b.B(b9.a,new A.aK8())&&C.b.aQ(b9.a,new A.aK9())
else t=s}else t=s}else t=!1
else t=!1
if(t)return d2.b_(d3,b7+" "+d4,d5)
if(v.gaI(d3)){q=$.dq9().q(d4)
if(q!=null){v=q.b[1]
v.toString
return d2.b_(d3,"no, "+C.c.W(v),d5)}}c5=B.aD(d3)
t=c5!=null
s=!1
if(t)if(c5.e){r=c5.db
if(r!=null)if(r.a!==c5.a){r=$.q8()
if(r.b.test(d4)){s=E.pc(d2.b_(C.j,d4,d5).b)
s=s==null?d0:Math.abs(s.a)
s=s===Math.abs(c5.a)}}}if(s)return new B.I(d3,C.j,B.H(x.a))
s=!1
if(t)if(c5.e)if(!(c5.x!=null&&c5.w!=null))if(c5.c.length!==0){t=$.q8()
if(t.b.test(d4)){t=B.b("^\\W*(?:and|for)\\b",!1,!1,!1)
t=!t.b.test(d4)}else t=s}else t=s
else t=s
else t=s
else t=s
if(t){c6=E.pc(d2.b_(C.j,d4,d5).b)
f=Math.abs(c5.a)
e=c6==null?d0:Math.abs(c6.a)
if(e==null)e=0
if(e!==0&&e!==f&&Math.abs(f-e)*4<=f)return d2.b_(d3,"no, "+d4,d5)}c7=$.dqD().q(d4)
if(c7!=null){v=c7.b
t=v[1]
t.toString
f=c9.Mi(d2,d3,t,d5)
v=v[2]
v.toString
e=d2.b_(f.a,v,d5)
v=B.bv(f.c,x.a)
v.C(0,e.c)
return new B.I(e.a,f.b,v)}c8=A.e6Y(d2,d4,d5)
i=d2.b_(d3,d4,d5)
if(c8!=null){c9.bA=". "+c8
return i}if(b8){t=i.c
t=t.gaI(t)&&!C.b.B(b9.a,new A.aKa())}else t=!1
if(t)c9.fn=!0
t=!1
if(v.gaI(d3))if(J.dq(i.b)){s=i.c
if(s.ga3(s)){t=B.b("^\\W*(?:and |plus |with )*(?:a |the )?tip\\W*$",!1,!1,!1)
t=t.b.test(d4)}}if(t)c9.bA="add a tip of"
else{if(J.dq(i.b)){t=i.c
t=t.ga3(t)&&d2.f1(d4)}else t=!1
if(t)c9.bA=v.ga3(d3)?d4:". "+d4}return i}}
A.tq.prototype={
a0(){return"K."+this.b}}
A.bD.prototype={
glO(){var w,v=this,u=v.a
A:{if(D.am===u||D.c0===u||D.fz===u){w=v.c
break A}if(D.a3===u){w=v.e
w=w!=null&&!v.f?B.e(w):"$"+v.d
break A}if(D.e_===u){w="^"
break A}if(D.j4===u){w="%"
break A}if(D.yG===u){w="@"
break A}if(D.e0===u){w="*"
break A}w=null}return w}}
A.qn.prototype={
gc5(){var w=this.a
return new B.ar(w,new A.aHg(),B.A(w).i("ar<1,j>")).aa(0," ")},
bY(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
for(w=x.F,v=x.t,u=x.S,t=0;;){s=B.d([],v)
for(r=g.a,q=r.length,p=0,o="";p<r.length;r.length===q||(0,B.p)(r),++p){n=r[p]
if(o.length!==0)o+=" "
s.push(o.length)
o+=n.glO()}m=o.charCodeAt(0)==0?o:o
l=m.length
if(t>l)return
k=B.a3(d.tc(0,m,t))
if(k==null)return
r=k.b
q=r.index
t=q+r[0].length
if(t===q){++t
continue}j=C.b.dr(s,new A.aHe(k))
if(j<0)return
r=g.a
q=r.length
i=j
for(;;){if(!(i<q&&s[i]<t))break;++i}h=j===i?null:e.$2(k,C.b.b3(r,j,i))
if(h==null)continue
r=B.x(C.b.b3(g.a,0,j),w)
C.b.C(r,h)
C.b.C(r,C.b.dG(g.a,i))
g.a=r
t=j<s.length?s[j]+J.rD(h,0,new A.aHf(),u):l}}}
A.p6.prototype={}
var z=a.updateTypes(["r(bD)","z<bD>(cL,z<bD>)","z<bD>?(cL,z<bD>)","r(qp)","j(bD)","r(Et)","j(e2)","z<bD>(k,z<bD>)","r(z<bD>)","z<bD>?(k,k,z<bD>[k?])","z<bD>(ee,k,z<bD>{start:a_?})","z<bD>?(j,z<bD>[k])","k(bD,bD)","z<bD>?(bD,a_)","p6?()","bD?(cL,z<bD>,j?{own!r})","t(z<bD>,z<bD>)","t(z<bD>)","t(z<bD>,k,k)","fg(bD)","z<bD>?(r(aP))","bD(bD,k)","k(bD)","j?(j)","ev(ev,qp)","t(bD)","k(k,bD)","bD(k)","bN<j,p6>()","p6()","j(j)","r(j)"])
A.cGg.prototype={
$1(d){var w=this.a
return C.e.a5(B.er(B.L(w),B.U(w),B.ac(w),0,0,0,0,0).ds(B.er(B.L(d),B.U(d),B.ac(d),0,0,0,0,0)).a,864e8)},
$S:92}
A.cGH.prototype={
$2(d,e){return B.d([new A.bD(D.e_,new B.ar(e,new A.cGI(),B.A(e).i("ar<1,j>")).aa(0," "),"",0,null,!1,!1,d,null,!1,null,!1)],x.U)},
$S:z+7}
A.cGI.prototype={
$1(d){return d.b},
$S:z+4}
A.cGh.prototype={
$2(d,e){return this.a.$2(2,e)},
$S:z+1}
A.cGi.prototype={
$2(d,e){return this.a.$2(1,e)},
$S:z+1}
A.cGj.prototype={
$2(d,e){return this.a.$2(0,e)},
$S:z+1}
A.cGu.prototype={
$2(d,e){var w,v=this,u=d.b,t=u[1]
if(t==="a few")return v.a.$2(0,e)
t=t
t.toString
t=B.b_(t,null)
w=t==null?D.Xq.h(0,u[1]):t
if(w==null)w=1
u=u[2]
t=u
t.toString
if(C.c.ab(t,"month")){u=v.c
return v.a.$2(v.b.$1(A.rq(B.L(u),B.U(u)-w,B.ac(u))),e)}u=u
u.toString
u=C.c.ab(u,"week")?w*7:w
return v.a.$2(u,e)},
$S:z+1}
A.cGx.prototype={
$2(d,e){var w,v,u=d.b,t=D.kP.h(0,u[2])
t.toString
w=C.e.S(B.dH(this.a)-t,7)
u=u[1]
u.toString
v=B.as(u,null)
u=w===0?7:w
return this.b.$2(u+(v-1)*7,e)},
$S:z+1}
A.cGy.prototype={
$2(d,e){var w,v=d.b,u=v[1]
if(u==null){v=v[2]
v.toString}else v=u
w=A.Ak(v)
if(w==null)v=null
else{v=this.c
v=this.a.$2(this.b.$1(A.rq(B.L(v),B.U(v)-1,w)),e)}return v},
$S:z+2}
A.cGz.prototype={
$2(d,e){var w=d.b,v=w[1]
w=D.kP.h(0,v==null?w[2]:v)
w.toString
return this.a.$2(B.dH(this.b)-w+7,e)},
$S:z+1}
A.cGA.prototype={
$2(d,e){return this.a.$2(7,e)},
$S:z+1}
A.cGB.prototype={
$2(d,e){return this.a.$2(-2,e)},
$S:z+1}
A.cGC.prototype={
$2(d,e){return this.a.$2(-1,e)},
$S:z+1}
A.cGD.prototype={
$2(d,e){var w=d.b,v=w[1]
w=D.kP.h(0,v==null?w[2]:v)
w.toString
return this.a.$2(B.dH(this.b)-w-7,e)},
$S:z+1}
A.cGk.prototype={
$2(d,e){var w,v=D.kP.h(0,d.b[1])
v.toString
w=C.e.S(v-B.dH(this.a),7)
v=w===0?-7:-w
return this.b.$2(v,e)},
$S:z+1}
A.cGl.prototype={
$2(d,e){return this.a.$2(-7,e)},
$S:z+1}
A.cGm.prototype={
$2(d,e){return this.a.$2(0,e)},
$S:z+1}
A.cGn.prototype={
$1(d){return d.x!=null},
$S:z+0}
A.cGG.prototype={
$1(d){var w=this.a,v=C.b.bq(w.a,C.b.gE(d))
return v<1||!D.eUD.j(0,w.a[v-1].c)},
$S:z+8}
A.cGo.prototype={
$2(d,e){var w,v=this
if(v.a.$1(e)){w=v.d
w=v.b.$2(v.c.$1(A.rq(B.L(w),B.U(w)-1,B.ac(w))),e)}else w=null
return w},
$S:z+2}
A.cGp.prototype={
$2(d,e){var w,v,u,t,s,r=this,q=d.b,p=D.hj.h(0,q[2])
p.toString
w=r.a
v=p>B.U(w)?1:0
u=B.L(w)-v
q=q[1]
v=q
t=v==null?null:v[0]
A:{if("m"===t){q=B.al(u,p,15,0,0,0,0)
break A}if(("l"===t||"e"===t)&&q!=="early"){q=B.al(u,p+1,0,0,0,0,0)
break A}q=B.al(u,p,1,0,0,0,0)
break A}s=r.b.$1(q)
return r.c.$1(e)&&s>=0&&s<92?r.d.$2(s,e):null},
$S:z+2}
A.cGq.prototype={
$2(d,e){var w=d.b,v=w[1]
v.toString
v=B.b_(v,null)
if(v==null)v=1
w=w[2]
w.toString
w=C.c.ab(w,"w")?7:1
return this.a.$2(-v*w,e)},
$S:z+1}
A.cGr.prototype={
$2(d,e){var w,v=D.kP.h(0,d.b[1])
v.toString
w=C.e.S(B.dH(this.a)-v,7)
v=w===0?7:w
return this.b.$2(v,e)},
$S:z+1}
A.cGE.prototype={
$4(d,e,f,g){var w,v,u,t,s,r=this
if(d<1||d>31||e<1||e>12)return null
w=r.a
v=new A.cGF(w)
u=g==null
t=A.rq(u?B.L(r.b):g,e,d)
if(u){u=r.b
s=A.rq(B.L(u)+1,e,d)
if(v.$1(s)<=31)t=s
else if(v.$1(t)>60)t=A.rq(B.L(u)-1,e,d)}return r.c.$2(w.$1(t),f)},
$3(d,e,f){return this.$4(d,e,f,null)},
$S:z+9}
A.cGF.prototype={
$1(d){return J.a47(this.a.$1(d))},
$S:92}
A.cGs.prototype={
$2(d,e){var w,v=d.b,u=v[1]
u.toString
w=A.Ak(u)
if(w==null)v=null
else{u=D.hj.h(0,v[2])
u.toString
v=v[3]
v=this.a.$4(w,u,e,B.b_(v==null?"":v,null))}return v},
$S:z+2}
A.cGt.prototype={
$2(d,e){var w,v=d.b,u=v[2]
u.toString
w=A.Ak(u)
if(w==null)v=null
else{u=D.hj.h(0,v[1])
u.toString
v=v[3]
v=this.a.$4(w,u,e,B.b_(v==null?"":v,null))}return v},
$S:z+2}
A.cGv.prototype={
$2(d,e){var w=d.b,v=w[1]
v.toString
v=B.as(v,null)
w=D.hj.h(0,w[2])
w.toString
return this.a.$3(v,w,e)},
$S:z+2}
A.cGw.prototype={
$2(d,e){var w,v,u=d.b[1]
u.toString
w=A.Ak(u)
if(w==null)return null
u=this.a
v=A.rq(B.L(u),B.U(u),w)
if(v.e2(u))v=A.rq(B.L(u),B.U(u)-1,w)
return this.b.$2(this.c.$1(v),e)},
$S:z+2}
A.cAG.prototype={
$4$start(d,e,f,g){var w=new B.ar(f,new A.cAL(),B.A(f).i("ar<1,j>")).aa(0," "),v=g==null,u=v?this.a:g
return B.d([new A.bD(D.j4,w,"",0,null,!1,!1,0,new B.fg(d,e,u,null,!v),!1,null,!1)],x.U)},
$3(d,e,f){return this.$4$start(d,e,f,null)},
$S:z+10}
A.cAL.prototype={
$1(d){return d.b},
$S:z+4}
A.cAQ.prototype={
$1(d){var w=this.a,v=D.kP.h(0,C.c.F(d,B.b("s$",!0,!1,!1),""))
v.toString
return w.fj(B.cu(C.e.S(v-B.dH(w),7),0,0,0,0,0).a)},
$S:169}
A.cAW.prototype={
$2(d,e){var w=this.a,v=A.rq(B.L(w),d,e)
return v.dD(w)?A.rq(B.L(w)+1,d,e):v},
$S:496}
A.cz1.prototype={
$2(d,e){return B.d([new A.bD(D.j4,new B.ar(e,new A.cyP(),B.A(e).i("ar<1,j>")).aa(0," "),"",0,null,!1,!1,0,null,!0,null,!1)],x.U)},
$S:z+1}
A.cyP.prototype={
$1(d){return d.b},
$S:z+4}
A.cAx.prototype={
$3(d,e,f){var w=A.Ak(d)
return w==null?null:this.a.$4$start(C.aA,f,e,A.d5G(this.b,w))},
$2(d,e){return this.$3(d,e,1)},
$S:z+11}
A.cz2.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$2(w,e)},
$S:z+2}
A.cz3.prototype={
$2(d,e){return this.a.$2("31",e)},
$S:z+2}
A.cze.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$2(w,e)},
$S:z+2}
A.czp.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$2(w,e)},
$S:z+2}
A.czA.prototype={
$2(d,e){var w=d.b,v=w[2]
v.toString
w=w[1]
w.toString
return this.a.$3(v,e,B.as(w,null))},
$S:z+2}
A.czL.prototype={
$2(d,e){var w=d.b,v=D.hj.h(0,w[1])
v.toString
w=w[2]
if(w==null)w=1
else{w=w
w.toString
w=A.Ak(w)
if(w==null)w=1}return this.a.$4$start(C.bu,1,e,this.b.$2(v,w))},
$S:z+1}
A.czW.prototype={
$2(d,e){var w,v=d.b,u=v[2]
if(u==null)u=v[4]
u=D.hj.h(0,u==null?v[5]:u)
u.toString
w=v[1]
if(w==null)w=v[3]
if(w==null){v=v[6]
v.toString}else v=w
v=A.Ak(v)
if(v==null)v=1
return this.a.$4$start(C.bu,1,e,this.b.$2(u,v))},
$S:z+1}
A.cA6.prototype={
$2(d,e){var w,v,u=d.b
if(u[2]!=null)w=2
else{v=u[1]
if(v==null)w=1
else{v=v
v.toString
v=B.b_(v,null)
if(v==null)v=2
w=v}}u=u[3]
u.toString
return this.a.$4$start(C.aP,w,e,this.b.$1(u))},
$S:z+1}
A.cAh.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$4$start(C.aP,1,e,this.b.$1(w))},
$S:z+1}
A.cAP.prototype={
$1(d){var w
switch(d[0]){case"d":w=C.e9
break
case"w":w=C.aP
break
case"m":w=C.aA
break
default:w=C.bu
break}return w},
$S:1317}
A.cAr.prototype={
$2(d,e){var w,v=d.b,u=v[2]
u.toString
u=this.b.$1(u)
w=v[1]
w.toString
w=B.b_(w,null)
if(w==null){v=D.Xq.h(0,v[1])
v.toString}else v=w
return this.a.$3(u,v,e)},
$S:z+1}
A.cz4.prototype={
$2(d,e){this.a.bY(B.b("(?<![^ ])(?:"+(this.b+"(?:"+d+")")+")(?![^ ])",!0,!1,!1),new A.cyO(this.c,e))},
$S:147}
A.cyO.prototype={
$2(d,e){var w=this.b
return this.a.$3(w.a,w.b,e)},
$S:z+1}
A.cz5.prototype={
$2(d,e){var w,v,u=null,t=d.b[1]
t.toString
w=A.Ak(t)
v=C.b.gE(e).x
if(w==null||v==null||v.e)return u
return B.d([new A.bD(D.j4,C.b.gE(e).b,"",0,u,!1,!1,0,new B.fg(v.a,v.b,A.d5G(this.a,w),u,!0),!1,u,!1)],x.U)},
$S:z+2}
A.cz6.prototype={
$2(d,e){var w,v,u,t=x.U,s=B.d([],t)
for(w=e.length,v=0;v<e.length;e.length===w||(0,B.p)(e),++v){u=e[v]
if(u.x!=null)s.push(u)}if(s.length===0)return B.d([C.b.gE(e)],t)
C.b.cf(s,new A.cyN())
return B.d([C.b.gE(s)],t)},
$S:z+1}
A.cyN.prototype={
$2(d,e){var w=e.x.e?1:0
return w-(d.x.e?1:0)},
$S:z+12}
A.cAs.prototype={
$2(d,e){var w=d.x
if(w==null)return null
return B.d([new A.bD(D.j4,d.b,"",0,null,!1,!1,0,new B.fg(w.a,w.b,w.c,e,w.e),!1,null,!1)],x.U)},
$S:z+13}
A.cz7.prototype={
$2(d,e){var w,v=d.b,u=D.hj.h(0,v[1])
u.toString
v=v[2]
w=B.b_(v==null?"":v,null)
if(w==null){v=this.a
w=u<B.U(v)?B.L(v)+1:B.L(v)}return this.b.$2(C.b.gE(e),B.al(w,u+1,0,0,0,0,0))},
$S:z+2}
A.cz8.prototype={
$2(d,e){var w=C.b.gE(e),v=d.b[1]
v.toString
return this.a.$2(w,B.al(B.as(v,null),12,31,0,0,0,0))},
$S:z+2}
A.cz9.prototype={
$2(d,e){var w,v,u=d.b,t=u[1]
t.toString
w=B.as(t,null)
t=C.b.gE(e).x
v=t==null?null:t.c
if(v==null)v=this.a
t=C.b.gE(e)
switch(u[2]){case"weeks":u=v.fj(B.cu(7*w-1,0,0,0,0,0).a)
break
case"years":u=B.al(B.L(v)+w,B.U(v),B.ac(v)-1,0,0,0,0)
break
default:u=B.al(B.L(v),B.U(v)+w,B.ac(v)-1,0,0,0,0)
break}return this.b.$2(t,u)},
$S:z+2}
A.cGK.prototype={
$1(d){return d.a!==D.am},
$S:z+0}
A.cGL.prototype={
$1(d){return d.c},
$S:z+4}
A.cGM.prototype={
$1(d){return d.b},
$S:z+4}
A.ctU.prototype={
$0(){var w,v,u,t,s,r,q
for(w=$.dWe(),v=w.length,u=this.a,t=u.length,s=0;s<w.length;w.length===v||(0,B.p)(w),++s){r=w[s]
q=r.a
if(Math.abs(q.length-t)<=1&&q[0]===u[0]&&A.dlM(q,u))return r.b}return null},
$S:z+14}
A.aIl.prototype={
$1(d){return!d.r},
$S:6}
A.aIx.prototype={
$1(d){return A.xW(d)===this.a},
$S:3}
A.aIy.prototype={
$1(d){return A.xW(d)===this.a},
$S:3}
A.aIz.prototype={
$1(d){return d.length>3&&C.c.j(this.a," "+A.xW(d)+" ")},
$S:3}
A.aIo.prototype={
$1(d){return this.a.gEo().h(0,d.a)===A.xW(this.b.c)},
$S:6}
A.aIp.prototype={
$1(d){return d.c.b.test(this.a.c)},
$S:z+5}
A.aIq.prototype={
$1(d){var w=A.d0L(this.a.b)
return d.b.b.test(w)},
$S:z+5}
A.aIr.prototype={
$1(d){return d.c.b.test(this.a.c)},
$S:z+5}
A.aIs.prototype={
$1(d){return!d.e.c},
$S:z+3}
A.aIt.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aIv.prototype={
$1(d){return J.q(B.a3(d.e.a),"eat")},
$S:z+3}
A.aIw.prototype={
$1(d){return J.q(B.a3(d.e.a),"food")},
$S:z+3}
A.aIu.prototype={
$1(d){return d.a===D.am&&$.e2E().j(0,d.c)},
$S:z+0}
A.aIm.prototype={
$1(d){return J.q(B.a3(d.e.a),"gifts")},
$S:z+3}
A.aIn.prototype={
$1(d){var w=d.c
return!D.eUq.j(0,w)&&!D.eTb.j(0,w)},
$S:z+3}
A.cGO.prototype={
$1(d){var w,v=B.d([],x.t)
for(w=1;w<=d.ga5K();++w)v.push(w)
return new B.i9(d.a5L(v),x.X).h6(0)},
$S:0}
A.cGP.prototype={
$1(d){return B.e(d.h(0,1))+B.e(d.h(0,2))},
$S:0}
A.cGQ.prototype={
$1(d){return"0."+B.e(d.h(0,1))},
$S:0}
A.cGR.prototype={
$1(d){return B.e(d.h(0,1))+".0"+B.e(d.h(0,2))},
$S:0}
A.cGS.prototype={
$1(d){return B.e(d.h(0,1))+this.a.a},
$S:0}
A.aIB.prototype={
$2(d,e){return e.length-d.length},
$S:62}
A.aII.prototype={
$1(d){var w,v,u,t,s
if(d.h(0,2)==null&&d.h(0,3)==null){w=d.h(0,0)
w.toString
return w}if($.ayA().h(0,d.h(0,4).toLowerCase())!=null){w=d.h(0,4)
w.toString
w=!E.Ft(w)}else w=!0
if(w){w=d.h(0,0)
w.toString
return w}v=d.h(0,3)==null?0:A.ddw(d.h(0,3))
u=d.h(0,5)==null?0:A.ddw(d.h(0,5))
if(v==null||u==null){w=d.h(0,0)
w.toString
return w}if(d.h(0,2)==null)t=0
else if(d.h(0,1).toLowerCase()==="a")t=1
else{w=D.qG.h(0,d.h(0,1).toLowerCase())
w.toString
t=w}s=u===0?"":" "+C.c.bW(B.e(u),2,"0")
return""+(t*100+v)+" "+B.e(d.h(0,4))+s},
$S:0}
A.aIJ.prototype={
$1(d){return B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.aIP.prototype={
$3(d,e,f){var w,v,u=$.ayB().h(0,f.toLowerCase())
u.toString
w=A.ddu(e)
this.a.push(new B.c(w,u))
v=$.dpN()
if(v.b.test(f)){u=d.h(0,0)
u.toString}else u=A.ddv(w,u)
return u},
$S:1319}
A.aIK.prototype={
$1(d){var w,v=d.h(0,2)
v.toString
w=d.h(0,1)
w.toString
return this.a.$3(d,v,w)},
$S:0}
A.aIL.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
w=d.h(0,2)
w.toString
return this.a.$3(d,v,w)},
$S:0}
A.aIM.prototype={
$1(d){var w,v,u,t=d.h(0,2).toLowerCase(),s=A.d0N(t)
s.toString
if(!E.Ft(t)){s=d.h(0,0)
s.toString
return s}w=!1
if(s==="GBP")if(C.c.ab(t,"pound")){w=$.dpO()
v=C.c.a8(this.a.a,d.gbn())
w=w.b.test(v)}if(w){s=d.h(0,0)
s.toString
return s}w=d.h(0,1)
w.toString
w=A.ddu(w)
v=d.h(0,3)
v=B.b_(v==null?"":v,null)
u=w+(v==null?0:v)
this.b.push(new B.c(u,s))
if($.ayA().ad(t)||d.h(0,3)!=null)s=A.ddv(u,s)
else{s=d.h(0,0)
s.toString}return s},
$S:0}
A.aIN.prototype={
$1(d){var w=d.h(0,1)
w.toString
this.a.push(new B.c(B.as(w,null),"CHF"))
return B.e(d.h(0,1))+" cents"},
$S:0}
A.aIO.prototype={
$1(d){var w=E.xf(d.b),v=$.nZ
if(v.length===0)v=$.hp
return w.a===v},
$S:122}
A.aIF.prototype={
$1(d){var w=this.a
return d.a===w.a&&d.c===w.c&&d.x==w.x},
$S:2}
A.aIG.prototype={
$1(d){return d.a===Math.abs(this.a.a)},
$S:122}
A.aIH.prototype={
$1(d){return d.b},
$S:1320}
A.aIC.prototype={
$1(d){return d.a===this.a},
$S:122}
A.aID.prototype={
$1(d){return d.ch==null},
$S:2}
A.aIE.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:36}
A.c9o.prototype={
$1(d){var w=this.a
return A.A6(w.a,w.b,d,w.d).j1()},
$S:1321}
A.c9m.prototype={
$1(d){return this.a.fk(C.b.iX(A.d1(d).a,new A.c9n()),D.ct)},
$S:71}
A.c9n.prototype={
$1(d){return d.a===D.a3},
$S:z+0}
A.c9p.prototype={
$1(d){return C.h.ar(d/100,2)},
$S:38}
A.c9i.prototype={
$1(d){var w,v=A.d1(d)
A.a3d(v,this.a.d,!1)
w=v.a
w=B.a3(new B.o(w,new A.c9j(),B.A(w).i("o<1>")))
return w==null?null:w.w},
$S:277}
A.c9j.prototype={
$1(d){return d.a===D.e_},
$S:z+0}
A.c9h.prototype={
$3(d,e,f){var w,v,u,t,s=this.b.$1(e)
if(s==null)s=0
w=this.a
v=w.grk()
u=d.d
t=C.e.a5(v.ds(B.al(B.L(u),B.U(u),B.ac(u),0,0,0,0)).a,864e8)
if(s===7&&t>0&&t<7)s=0
v=d.aX()
v.db=null
v.p9(s,w.d)
f.push(v)},
$S:1322}
A.c9f.prototype={
$1(d){return d.e},
$S:2}
A.c9k.prototype={
$1(d){return A.dj(A.d1(d).a).length!==0},
$S:3}
A.c9l.prototype={
$1(d){var w,v=B.d([],x.s)
for(w=this.a,w=J.a0(A.A6(w.a,B.d([],x.R),d,w.d).j1().b);w.k();)v.push(w.gu().c)
return v},
$S:261}
A.c9g.prototype={
$1(d){var w=d.b
return w.length!==0&&this.a[d.a]===w},
$S:122}
A.caa.prototype={
$1(d){return this.a.fk(C.b.iX(A.d1(d).a,new A.cab()),D.ct)},
$S:71}
A.cab.prototype={
$1(d){return d.a===D.a3},
$S:z+0}
A.ca_.prototype={
$1(d){return d!==this.a&&d.e},
$S:2}
A.ca0.prototype={
$1(d){return d.a===D.a3},
$S:z+0}
A.ca4.prototype={
$1(d){return J.bO(d,new A.ca6()).cd(0,0,new A.ca7(),x.S)},
$S:119}
A.ca6.prototype={
$1(d){return d.e},
$S:2}
A.ca7.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:36}
A.c84.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.c85.prototype={
$1(d){var w=d.b
return"both "+B.e(w[1])+", both "+B.e(w[2])},
$S:0}
A.cad.prototype={
$1(d){return d.e},
$S:2}
A.cae.prototype={
$1(d){return B.e(d.h(0,1))+", "},
$S:0}
A.caf.prototype={
$1(d){var w=d.b
return B.e(w[1])+B.e(w[2])+" on the "+B.e(w[3])+" of every month"},
$S:0}
A.cag.prototype={
$1(d){return d.e},
$S:2}
A.cah.prototype={
$1(d){return!d.at&&d.y==this.a.y},
$S:2}
A.c6W.prototype={
$1(d){return d.e},
$S:2}
A.c6X.prototype={
$1(d){return d.a===D.a3},
$S:z+0}
A.c8e.prototype={
$2(d,e){return B.d([],x.U)},
$S:z+1}
A.c8f.prototype={
$2(d,e){return B.d([C.b.kX(e,new A.c8c())],x.U)},
$S:z+1}
A.c8c.prototype={
$1(d){return d.a===D.a3},
$S:z+0}
A.c8g.prototype={
$2(d,e){return B.d([],x.U)},
$S:z+1}
A.c8i.prototype={
$2(d,e){var w=B.b("\\b(?:between|by|into|among)$",!0,!1,!1),v=C.c.W(C.c.R(this.a.gc5(),0,d.b.index))
return w.b.test(v)?null:B.d([],x.U)},
$S:z+2}
A.c8j.prototype={
$2(d,e){return B.d([],x.U)},
$S:z+1}
A.c8k.prototype={
$2(d,e){var w
if(!C.b.gG(e).f){w=d.b[1]
w.toString
w=B.as(w,null)>12}else w=!0
return w?null:B.d([],x.U)},
$S:z+2}
A.c8l.prototype={
$2(d,e){var w,v,u,t=null,s=this.a,r=s.a
if(new B.o(r,new A.c87(),B.A(r).i("o<1>")).gt(0)<=1||C.b.gG(e).f||C.b.gG(e).a!==D.a3)return t
r=s.a
if(!B.bf(r,C.b.bq(r,C.b.gG(e))+1,t,B.A(r).c).B(0,new A.c88())){r=C.b.gG(e).e
r=(r==null?0:r)>99}else r=!1
if(r)return t
if(C.b.gE(e).c==="bus"||C.b.gE(e).c==="flight"){r=s.a
r=B.bf(r,C.b.bq(r,C.b.gG(e))+1,t,B.A(r).c).a75(0,new A.c89())
w=B.x(r,r.$ti.i("v.E"))
if(C.b.B(w,new A.c8a())||A.dj(w).length!==0)return t
v=C.b.bq(s.a,C.b.gE(e))
u=v>0?s.a[v-1]:t
if(u!=null){s=u.a
s=s===D.a3||s===D.c0||u.c==="and"}else s=!1
if(s)return t}s=new B.ar(e,new A.c8b(),B.A(e).i("ar<1,j>")).aa(0," ")
if(A.MI(C.b.gE(e).c)!=null||C.b.gE(e).c==="iphone"||C.b.gE(e).c==="ps"||C.b.gE(e).c==="galaxy"||C.b.gE(e).c==="ipad")r=C.b.gE(e).c==="ps"?"playstation":C.b.gE(e).c
else r="number_name"
return B.d([A.p5(s,r)],x.U)},
$S:z+2}
A.c87.prototype={
$1(d){return d.a===D.a3},
$S:z+0}
A.c88.prototype={
$1(d){return d.a===D.a3},
$S:z+0}
A.c89.prototype={
$1(d){return d.a!==D.a3},
$S:z+0}
A.c8a.prototype={
$1(d){return d.a===D.c0||d.c==="and"},
$S:z+0}
A.c8b.prototype={
$1(d){return d.b},
$S:z+4}
A.c8M.prototype={
$2(d,e){var w,v,u=d.b,t=u[1]
t.toString
if($.jd().j(0,t)||!this.b.j(0,t))return null
if(!(J.dm(this.a.b,new A.c8K(t))||A.MI(t)!=null))return null
t=this.c
w=C.c.W(C.c.a8(t.gc5(),d.gbn()))
v=C.c.W(C.c.R(t.gc5(),0,u.index))
u=w.length===0
if(u&&v.length===0)return null
t=B.d([],x.U)
if(!u)t.push(D.aox)
return t},
$S:z+2}
A.c8K.prototype={
$1(d){return d.e&&A.Mq(d).j(0,this.a)},
$S:2}
A.c9a.prototype={
$2(d,e){var w,v,u,t,s,r,q=null,p=d.b[1]
p.toString
w=B.as(p,q)
v=C.b.kX(e,new A.c98())
if(w<2||w>30)return q
p=B.A(e).i("o<1>")
p=B.x(new B.o(e,new A.c99(),p),p.i("v.E"))
p=B.d([new A.bD(D.a3,v.b,"",this.a.fk(v,p)*w,q,!0,!0,0,q,!1,q,!1)],x.U)
for(u=e.length,t=0;t<e.length;e.length===u||(0,B.p)(e),++t){s=e[t]
if(s.a===D.am){r=B.b("^(?:at|for|each|apiece)$",!0,!1,!1)
r=!r.b.test(s.c)}else r=!1
if(r)p.push(s)}return p},
$S:z+2}
A.c98.prototype={
$1(d){return d.a===D.a3},
$S:z+0}
A.c99.prototype={
$1(d){return d.a===D.am},
$S:z+0}
A.c9b.prototype={
$2(d,e){return B.d([C.b.gE(e)],x.U)},
$S:z+1}
A.c9c.prototype={
$2(d,e){var w,v,u=null,t=d.b,s=t[1]
if(s==null){t=t[3]
t.toString}else t=s
w=B.as(t,u)
v=C.b.kX(e,new A.c97())
return B.d([new A.bD(D.a3,v.b,"",this.a.fk(v,D.ct)*w,u,!0,!0,0,u,!1,u,!1)],x.U)},
$S:z+1}
A.c97.prototype={
$1(d){return d.a===D.a3},
$S:z+0}
A.c9d.prototype={
$1(d){var w,v
if(d.a===D.am){w=d.c
v=$.jd().j(0,w)
w=!v&&C.c.bJ(w,"s")}else w=!1
return w},
$S:z+0}
A.c9e.prototype={
$1(d){return J.q(B.a3(d.e.a),"eat")},
$S:z+3}
A.c8x.prototype={
$1(d){return d.e},
$S:2}
A.c8y.prototype={
$2(d,e){var w=null,v=d.b,u=B.bf(e,e.length-v[1].split(" ").length,w,B.A(e).c),t=new B.ar(u,new A.c8q(),u.$ti.i("ar<aN.E,j>")).aa(0," ")
if($.jd().j(0,v[1])||C.b.B(e,new A.c8r()))v=w
else{v=v[1]
v.toString
v=B.d([new A.bD(D.e0,t,v,0,w,!1,!1,0,w,!1,w,!0)],x.U)}return v},
$S:z+2}
A.c8q.prototype={
$1(d){return d.b},
$S:z+4}
A.c8r.prototype={
$1(d){return d.a!==D.am},
$S:z+0}
A.c8z.prototype={
$2(d,e){return B.d([D.aou],x.U)},
$S:z+1}
A.c8G.prototype={
$4$own(d,e,f,g){var w,v,u=null,t=C.c.F(C.c.W(f==null?"":f),B.b("^(?:a|an|the|my|our|new) ",!0,!1,!1),""),s=B.b("^(?:a|an|the|my|this|that|one)$",!0,!1,!1)
if(s.b.test(t))return u
w=new B.ar(e,new A.c8I(),B.A(e).i("ar<1,j>")).aa(0," ")
s=t.length
if(s!==0){v=C.c.nA(w.toLowerCase(),t)
if(v>=0)t=C.c.R(w,v,v+s)}return new A.bD(D.e0,t,t,0,u,!1,!1,0,u,!1,u,g)},
$S:z+15}
A.c8I.prototype={
$1(d){return d.b},
$S:z+4}
A.c8t.prototype={
$2(d,e){var w,v,u,t=d.b,s=C.c.p0(C.c.R(e,0,t.index)),r=C.c.a8(e,d.gbn()),q=B.b("\\d",!0,!1,!1),p=q.b.test(s)
q=B.b("\\b(?:and|also|then|\\.|please)$",!0,!1,!1)
if(!q.b.test(s)){q=B.b("^(?:and|also|then|i|can|could|please|create|make|add)\\b",!0,!1,!1)
w=t[0]
w.toString
v=q.b.test(w)}else v=!0
q=!1
if(p)if(v){w=B.b("\\d",!0,!1,!1)
if(!w.b.test(r)){w=B.b("^ (?:for (?:it|that|this|them)|and put)",!0,!1,!1)
if(!w.b.test(r)){w=B.b(" for (?:it|that|this|them)\\b",!0,!1,!1)
u=t[0]
u.toString
if(!w.b.test(u)){q=B.b("^(?:in|into|under|to|with|as)\\b",!0,!1,!1)
t=t[0]
t.toString
t=!q.b.test(t)}else t=q}else t=q}else t=q}else t=q
else t=q
return t},
$S:498}
A.c8v.prototype={
$2(d,e){var w=this.a
return w.bY(d,new A.c8w(w,e,this.b,this.c))},
$S:1324}
A.c8w.prototype={
$2(d,e){var w,v,u,t=this,s=null,r=t.a.gc5(),q=d.b,p=q[t.b],o=t.c.$2(d,r),n=p==null?s:B.d(C.c.W(p).split(" "),x.s)
if(n==null)n=C.p
w=!1
if(n.length===2){v=d.gbn()
u=q.index
q=q[0]
if(v===u+q.length){q=q
q.toString
q=C.c.p0(q)
p.toString
if(C.c.bJ(q,C.c.W(p)))if(A.MI(n[1])!=null){q=B.b("\\d",!0,!1,!1)
u=C.c.R(r,0,u)
if(q.b.test(u)){q=B.b("^ ?\\$?\\d",!0,!1,!1)
w=C.c.a8(r,d.gbn())
q=q.b.test(w)}else q=w}else q=w
else q=w}else q=w}else q=w
if(q)return B.d([new A.bD(D.e0,e[e.length-2].b,n[0],0,s,!1,!1,0,s,!1,s,!1),C.b.gG(e)],x.U)
q=B.d([],x.U)
w=t.d.$4$own(d,e,p,o)
if(w!=null)q.push(w)
return q},
$S:z+1}
A.c8A.prototype={
$2(d,e){var w=B.d([],x.U),v=d.b,u=v[1]
v=u==null?v[2]:u
v=this.a.$4$own(d,e,v,!1)
if(v!=null)w.push(v)
return w},
$S:z+1}
A.c8B.prototype={
$2(d,e){return B.d([new A.bD(D.e0,C.b.gE(e).b,C.b.gE(e).c,0,null,!1,!1,0,null,!1,null,!1)],x.U)},
$S:z+1}
A.c8C.prototype={
$2(d,e){return B.d([],x.U)},
$S:z+1}
A.c7X.prototype={
$2(d,e){return C.b.b3(e,0,e.length-1)},
$S:z+1}
A.c7Y.prototype={
$2(d,e){var w,v,u=null,t=e.length
for(;;){if(t>0){w=B.b("^(?:it|was|that)$",!0,!1,!1)
v=e[t-1]
w=w.b.test(v.c)}else w=!1
if(!w)break;--t}if(t===0)return u
w=B.A(e).c
v=B.bf(e,0,B.d_(t,"count",x.S),w)
v=B.d([new A.bD(D.fz,new B.ar(v,new A.c7W(),v.$ti.i("ar<aN.E,j>")).aa(0," "),"!!",0,u,!1,!1,0,u,!1,u,!1)],x.U)
C.b.C(v,B.bf(e,t,u,w))
return v},
$S:z+2}
A.c7W.prototype={
$1(d){return d.b},
$S:z+4}
A.c7Z.prototype={
$2(d,e){return B.d([new A.bD(D.fz,new B.ar(e,new A.c7V(),B.A(e).i("ar<1,j>")).aa(0," "),"!",0,null,!1,!1,0,null,!1,null,!1)],x.U)},
$S:z+1}
A.c7V.prototype={
$1(d){return d.b},
$S:z+4}
A.c8_.prototype={
$2(d,e){return B.d([new A.bD(D.fz,"",C.b.B(e,new A.c7U())?"!!":"!",0,null,!1,!1,0,null,!1,null,!1)],x.U)},
$S:z+1}
A.c7U.prototype={
$1(d){return d.c==="!!"},
$S:z+0}
A.c7d.prototype={
$1(d){var w,v=d.c
if(this.a.j(0,v)){w=B.b("^(?:delete|remove|cancel|keep)$",!0,!1,!1)
v=!w.b.test(v)}else v=!1
return v},
$S:z+0}
A.c7e.prototype={
$1(d){var w=d.a
return w===D.am||w===D.fz},
$S:z+0}
A.c7f.prototype={
$1(d){var w,v=d.c
if(!this.a.j(0,v)){w=B.b("^(?:delete|remove|cancel|keep)$",!0,!1,!1)
v=w.b.test(v)}else v=!0
return v},
$S:z+0}
A.c7q.prototype={
$1(d){return d.glO()},
$S:z+4}
A.c7r.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.e0)if(w!==D.c0)w=w===D.am&&$.jd().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.c7s.prototype={
$1(d){return d.a===D.a3},
$S:z+0}
A.c7t.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.c7v.prototype={
$1(d){var w=d.a
if(w!==D.e_)w=w===D.yG&&!C.b.B(this.a,new A.c7c())
else w=!0
return w},
$S:z+0}
A.c7c.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.c7u.prototype={
$1(d){return d.a===D.c0},
$S:z+0}
A.c7w.prototype={
$1(d){return!d.e},
$S:2}
A.c8X.prototype={
$1(d){return d.a===D.a3},
$S:z+0}
A.c8Y.prototype={
$1(d){var w=$.d_5()
return!w.b.test(d.c)},
$S:z+0}
A.c8Z.prototype={
$1(d){return d.z!=null||d.a===D.e0},
$S:z+0}
A.c9_.prototype={
$1(d){var w
if(d.a!==D.c0){w=d.c
w=w==="and"||w==="then"}else w=!0
return w},
$S:z+0}
A.c7_.prototype={
$1(d){return!C.b.j(this.a,d)},
$S:z+0}
A.c70.prototype={
$1(d){return d.a===D.e0},
$S:z+0}
A.c71.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.e_)if(w!==D.c0)w=w===D.am&&$.jd().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.c73.prototype={
$1(d){return d.a===D.e_},
$S:z+0}
A.c74.prototype={
$1(d){return d.b.toLowerCase()===this.a.c},
$S:6}
A.c86.prototype={
$1(d){return d==="and"||d==="&"?d:A.lw(d)},
$S:22}
A.c9C.prototype={
$1(d){return d.a===D.e_},
$S:z+0}
A.c9D.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.c9E.prototype={
$1(d){return d.x!=null},
$S:z+0}
A.c9r.prototype={
$1(d){return C.b.B(this.a,new A.c9s(d))},
$S:18}
A.c9s.prototype={
$1(d){var w=this.a,v=d.a
return w>v&&w<v+d.b},
$S:z+3}
A.c9t.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=new A.c9A(),j=k.$1(d),i=k.$1(e)
if(j+i===0)w=0+(C.b.B(d,new A.c9u())||C.b.B(e,new A.c9v())?2.5:4)
else w=0
v=A.dj(d)
u=A.dj(e)
if(v.length!==0&&u.length!==0){if(e.length!==0){t=$.a40()
s=C.b.gE(e)
r=t.b.test(s.c)}else r=!1
t=C.b.B(v,new A.c9w())
s=C.b.B(u,new A.c9x())
if(r)t=t!==s?0.4:1.5
else t=3
w+=t}else if(j>0&&i>0){if(e.length!==0){t=$.a40()
s=C.b.gE(e)
t=t.b.test(s.c)}else t=!1
w+=t?0.3:1.2}for(t=[v,u],s=t.length,q=0;q<s;++q)if(C.b.b0(t[q],new A.c9y()).gt(0)>1)w+=1.5
for(t=[d,e],s=t.length,q=0;q<s;++q){p=t[q]
for(o=0;o<p.length;++o){n=p[o]
if(n.a!==D.c0){n=n.c
m=n==="and"||n==="then"}else m=!0
if(m&&k.$1(C.b.b3(p,0,o))>0&&k.$1(C.b.dG(p,o))>0){n=p[o].c
if(n===".")n=2
else n=n===","?0.9:0.7
w+=n}}}l=B.aD(new B.o(d,new A.c9z(),B.A(d).i("o<1>")))
if(l!=null){t=$.d_c()
s=l.c
t=t.b.test(s)&&j===0&&i===0}else t=!1
return t?w+1:w},
$S:z+16}
A.c9A.prototype={
$1(d){var w=A.v9(d).length
return w+(J.dm(d,new A.c9B())?1:0)},
$S:z+17}
A.c9B.prototype={
$1(d){return d.z!=null||d.a===D.e0},
$S:z+0}
A.c9u.prototype={
$1(d){return d.a===D.e_},
$S:z+0}
A.c9v.prototype={
$1(d){return d.a===D.e_},
$S:z+0}
A.c9w.prototype={
$1(d){return d.e.c},
$S:z+3}
A.c9x.prototype={
$1(d){return d.e.c},
$S:z+3}
A.c9y.prototype={
$1(d){return d.e.c},
$S:z+3}
A.c9z.prototype={
$1(d){return d.a!==D.c0},
$S:z+0}
A.c9q.prototype={
$3(d,e,f){var w,v,u,t=this.a.$1(e+f)?6:0,s=f<d.length?d[f]:null,r=f>0,q=r?d[f-1]:null,p=s!=null
if(p)if(s.a!==D.c0){w=s.c
w=w==="and"||w==="then"||w==="also"||w==="plus"}else w=!0
else w=!1
if(w){w=s.c
if(w===".")w=2.5
else w=w===","?1.6:1.3
t-=w}w=!1
if(p)if(s.a===D.e0)w=(q==null?null:q.a)!==D.c0
if(w)t+=3
w=q!=null
if(w)v=q.a===D.c0||q.c==="and"
else v=!1
if(v)t+=0.4
if(p){v=B.b("^(?:i|we|then|got|bought|spent|paid|another)$",!0,!1,!1)
u=s.c
v=v.b.test(u)}else v=!1
if(v)t-=0.5
v=!1
if(f===0)if(d.length!==0){v=$.a40()
u=C.b.gE(d)
v=v.b.test(u.c)}if(v)t+=2.5
if(w){v=$.a40()
u=q.c
v=v.b.test(u)}else v=!1
if(v)t+=f===d.length?6:2
v=!1
if(r)if(w)if(q.a===D.am){w=B.b("^(?:a|an|the|my|some)$",!0,!1,!1)
v=q.c
w=w.b.test(v)}else w=v
else w=v
else w=v
if(w)t+=1.5
w=!1
if(p)if(r){w=$.a40()
v=s.c
w=w.b.test(v)&&v!=="on"}if(w)t+=0.6
if(r&&p&&s.a===D.e_&&q.a!==D.c0)t+=0.5
r=d.length
w=!1
if(r!==0)if(f===r){r=$.d_c()
w=C.b.gG(d)
r=r.b.test(w.c)}else r=w
else r=w
if(r)t+=2.5
if(p){r=$.d_c()
p=s.c
r=r.b.test(p)&&f===d.length-1}else r=!1
return r?t+2.5:t},
$S:z+18}
A.c7b.prototype={
$1(d){return Math.abs(Math.log(d/this.a)/2.302585092994046)},
$S:198}
A.c7F.prototype={
$1(d){return d.a===D.am},
$S:z+0}
A.c7G.prototype={
$1(d){return d.a===D.e_},
$S:z+0}
A.c7H.prototype={
$1(d){return d.x!=null},
$S:z+0}
A.c7M.prototype={
$1(d){var w=d.x
w.toString
return w},
$S:z+19}
A.c7N.prototype={
$1(d){return d.e},
$S:499}
A.c7O.prototype={
$1(d){return d.a===D.e0},
$S:z+0}
A.c7P.prototype={
$1(d){var w,v
if(!d.r){w=d.b
v=this.a.b[1]
v.toString
v=w.toLowerCase()===C.c.W(v)
w=v}else w=!1
return w},
$S:6}
A.c7Q.prototype={
$1(d){return d.y},
$S:z+0}
A.c9I.prototype={
$1(d){return d.a!==D.c0},
$S:z+0}
A.c9J.prototype={
$1(d){return d.b},
$S:z+4}
A.c8V.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.c9V.prototype={
$1(d){return C.c.b6("@",C.c.R(this.a,0,d)).gt(0)},
$S:26}
A.c9W.prototype={
$1(d){var w=B.b("(?:^| )(?:"+d+") @",!0,!1,!1).q(this.a)
return w==null?null:this.b[this.c.$1(w.gbn()-1)].a},
$S:76}
A.c9Y.prototype={
$1(d){var w,v=B.b("(?:^| )(?:"+d+") (?:my |the )?((?:revolut|monzo|starling|venmo|cash app|cashapp|zelle|wise|chase|n26|barclays|hsbc|lloyds|natwest|santander|halifax|nationwide|citi|citibank|wells fargo|capital one|bank of america|bofa|chime|ally|marcus|paypal|pay pal|klarna|apple pay|apple cash|google pay|skrill|bunq|vivid|piggy bank|[a-z]+ (?:account|card|fund)|savings|savings account|checking|credit card|cash))(?= |$)",!0,!1,!1).q(this.a)
if(v==null)w=null
else{w=v.b[1]
w.toString
w="missing:"+A.lw(w)}return w},
$S:76}
A.c9K.prototype={
$1(d){return d.a===D.am},
$S:z+0}
A.c9L.prototype={
$1(d){return d.a!==this.a},
$S:12}
A.c9M.prototype={
$1(d){return d.a!==this.a.a},
$S:12}
A.c9N.prototype={
$1(d){return d.a!==this.a},
$S:12}
A.c9O.prototype={
$1(d){return d.a!==this.a},
$S:12}
A.bHy.prototype={
$1(d){return d.e},
$S:2}
A.bGW.prototype={
$2(d,e){return C.e.bj(Math.abs(d.a),Math.abs(e.a))},
$S:148}
A.bGX.prototype={
$1(d){var w=Math.abs(d.a),v=this.a
return w===v||C.e.a5(w,100)===v},
$S:2}
A.bGY.prototype={
$1(d){return d.x!=null&&d.w!=null},
$S:2}
A.bGZ.prototype={
$2(d,e){return C.e.bj(e.length,d.length)},
$S:62}
A.bH_.prototype={
$1(d){return d.a===this.a.b&&!d.r},
$S:6}
A.bH0.prototype={
$2(d,e){return C.e.bj(d.a,e.a)},
$S:1326}
A.bHc.prototype={
$1(d){return d.Q},
$S:z+0}
A.bHd.prototype={
$1(d){return d.dy},
$S:2}
A.bHe.prototype={
$1(d){return d.db!=null},
$S:2}
A.bHp.prototype={
$1(d){return d.a===D.am},
$S:z+0}
A.bHq.prototype={
$1(d){return d.b},
$S:z+4}
A.bHr.prototype={
$1(d){return d.db!=null&&d.dx!=null},
$S:2}
A.bHs.prototype={
$1(d){return d.a===D.a3},
$S:z+0}
A.bHt.prototype={
$1(d){return d!==this.a},
$S:2}
A.bHu.prototype={
$1(d){return!C.b.j(this.a,d)},
$S:2}
A.bHv.prototype={
$1(d){return!C.b.j(this.a.a,d)},
$S:2}
A.bHw.prototype={
$1(d){return!d.e&&d.db!=null&&d.dx!=null},
$S:2}
A.bHf.prototype={
$1(d){return d.a===D.a3},
$S:z+0}
A.bGV.prototype={
$1(d){var w=$.d_5()
return!w.b.test(d.c)},
$S:z+0}
A.bGz.prototype={
$1(d){return d.a===D.a3},
$S:z+0}
A.bGA.prototype={
$1(d){return d.a===D.e_},
$S:z+0}
A.bGB.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.bGL.prototype={
$1(d){return d.a===D.j4},
$S:z+0}
A.bGM.prototype={
$1(d){return d.a===D.j4},
$S:z+0}
A.bGN.prototype={
$1(d){return d.a===D.e0},
$S:z+0}
A.bGO.prototype={
$1(d){return d.at},
$S:2}
A.bGP.prototype={
$1(d){return d.c},
$S:z+4}
A.bGQ.prototype={
$1(d){return d.e.c},
$S:z+3}
A.bGR.prototype={
$1(d){return A.lw(d.c)},
$S:z+4}
A.bH8.prototype={
$1(d){return d.a===D.a3},
$S:z+0}
A.bH9.prototype={
$1(d){return d.a===D.a3},
$S:z+0}
A.bJQ.prototype={
$2(d,e){var w,v=B.d([],x.U),u=d.b,t=u[1],s=["the",(t==null?u[2]:t)==="top"?"first":"last","one"],r=s.length,q=0
for(;q<r;++q){w=s[q]
v.push(A.p5(w,w))}return v},
$S:z+1}
A.bJR.prototype={
$1(d){return!d.e&&A.Mq(d).j(0,this.a.b[1])},
$S:2}
A.bJS.prototype={
$1(d){return d.e},
$S:2}
A.bK2.prototype={
$1(d){return d.a===D.a3},
$S:z+0}
A.bKa.prototype={
$1(d){return d.dy},
$S:2}
A.bKi.prototype={
$1(d){var w=this.a.t0(d)
return w==null?null:B.aD(w.a)},
$S:144}
A.bKk.prototype={
$1(d){var w=B.b("^(?:that|it|this|them|those)?$",!0,!1,!1),v=C.c.W(d)
return w.b.test(v)},
$S:3}
A.bKh.prototype={
$2(d,e){this.a.pm(d)
J.rE(d,e)
this.b.r.C(0,d)
return!0},
$S:1327}
A.bKb.prototype={
$1(d){return d.c==="as"},
$S:z+0}
A.bKc.prototype={
$1(d){return d.bu(this.a)},
$S:9}
A.bKj.prototype={
$1(d){return this.a.fk(this.b,this.c.mt(d))},
$S:1328}
A.bKd.prototype={
$1(d){return d.bu(this.a.$1(d))},
$S:9}
A.bKe.prototype={
$1(d){var w=this
if(w.a)d.go=w.b-w.c
d.bu(w.b)},
$S:9}
A.bKf.prototype={
$1(d){return d.bu(Math.abs(d.a)-this.a)},
$S:9}
A.bKg.prototype={
$1(d){return d.bu(Math.abs(d.a)-this.a)},
$S:9}
A.bJT.prototype={
$1(d){return d.a===D.am},
$S:z+0}
A.bJU.prototype={
$1(d){return d.bu(Math.abs(d.a)-this.a)},
$S:9}
A.bJV.prototype={
$1(d){return d.bu(Math.abs(d.a)+this.a)},
$S:9}
A.bJW.prototype={
$1(d){return d.bu(this.a.$1(d))},
$S:9}
A.bJX.prototype={
$1(d){var w=d.a,v=this.a.e
v.toString
return d.bu(Math.abs(w)*v)},
$S:9}
A.bJY.prototype={
$1(d){return d.bu(Math.abs(d.a)-this.a.fk(this.b,D.ct))},
$S:9}
A.bJZ.prototype={
$1(d){var w=Math.abs(d.a),v=C.h.a4(w*this.a/100),u=this.b
if(u&&C.c.j(this.c,"tip"))d.go=v
d.bu(w+(u?v:-v))},
$S:9}
A.bK_.prototype={
$1(d){return d.bu(C.h.a4(Math.abs(d.a)*(100-this.a)/100))},
$S:9}
A.bK0.prototype={
$1(d){return d.bu(Math.abs(d.a)*this.a)},
$S:9}
A.bK1.prototype={
$1(d){return d.bu(this.a.$1(d))},
$S:9}
A.bK3.prototype={
$1(d){var w=this.a
d.go=w-Math.abs(d.a)
d.bu(w)},
$S:9}
A.bK4.prototype={
$1(d){return d.bu(Math.abs(d.a)-this.a)},
$S:9}
A.bK5.prototype={
$1(d){return Math.abs(d.a)===this.a.fk(this.b[0],this.c.mt(d))},
$S:2}
A.bK6.prototype={
$1(d){return d.bu(this.a.fk(this.b[1],this.c.mt(d)))},
$S:9}
A.bK7.prototype={
$1(d){return C.e.a5(Math.abs(d.a),100)===this.a[0].e},
$S:2}
A.bK8.prototype={
$1(d){var w=this.a[1].e
w.toString
return d.bu(w*100+C.e.S(Math.abs(d.a),100))},
$S:9}
A.bK9.prototype={
$1(d){var w=this.b.h(0,d)
w.toString
return d.bu(this.a.fk(w,this.c.mt(d)))},
$S:9}
A.bKM.prototype={
$1(d){var w,v=C.b.hZ(this.a,d)
if(v<0||v>3)return null
w=D.Pt[v]
return B.d([D.vf,A.p5(w,w),D.Gx],x.U)},
$S:z+20}
A.bKE.prototype={
$2(d,e){var w,v,u=d.b,t=u[1]
if(t==null){u=u[2]
u.toString}else u=t
w=A.d1(u)
u=this.a
A.a3d(w,u.d,!1)
t=w.a
t=B.a3(new B.o(t,new A.bKC(),B.A(t).i("o<1>")))
v=t==null?null:t.w
if(v==null)return null
return this.b.$1(new A.bKD(u,v))},
$S:z+2}
A.bKC.prototype={
$1(d){return d.a===D.e_},
$S:z+0}
A.bKD.prototype={
$1(d){var w=this.a.grk(),v=d.d
return C.e.a5(w.ds(B.al(B.L(v),B.U(v),B.ac(v),0,0,0,0)).a,864e8)===this.b},
$S:2}
A.bKF.prototype={
$2(d,e){var w,v=d.b,u=v[1]
if(u==null){v=v[2]
v.toString}else v=u
w=this.a.a.ra(v)
return w==null?null:this.b.$1(new A.bKB(w))},
$S:z+2}
A.bKB.prototype={
$1(d){return d.ax===this.a},
$S:2}
A.bKG.prototype={
$1(d){return d.dx!=null},
$S:2}
A.bKH.prototype={
$1(d){return d.c==="the"},
$S:z+0}
A.bKI.prototype={
$2(d,e){return this.a.length===2?D.djT:D.cM7},
$S:z+1}
A.bKJ.prototype={
$2(d,e){return B.d([e[0],e[1],D.Gw],x.U)},
$S:z+1}
A.bKK.prototype={
$2(d,e){var w=this.a,v=C.b.hZ(w,new A.bKA(d)),u=v+(d.b[1]==="before"?-1:1)
if(v<0||u<0||u>=w.length||u>3)return null
w=D.Pt[u]
return B.d([D.vf,A.p5(w,w),D.Gx],x.U)},
$S:z+2}
A.bKA.prototype={
$1(d){return A.Mq(d).j(0,this.a.b[2])},
$S:2}
A.bKL.prototype={
$2(d,e){var w=C.b.hZ(e,new A.bKz()),v=B.d([C.b.gE(e)],x.U)
C.b.C(v,C.b.dG(e,w))
v.push(D.Gy)
C.b.C(v,C.b.b3(e,2,w))
return v},
$S:z+1}
A.bKz.prototype={
$1(d){var w=d.c
return w==="was"||w==="were"},
$S:z+0}
A.bJP.prototype={
$1(d){var w,v=d==null?null:this.a.t0(d),u=!1
if(v!=null)if(v.b==="ref"){w=v.a
if(w.length===1){u=C.b.gX(w)
u=!(u.x!=null&&u.w!=null)}}return u?C.b.gX(v.a):null},
$S:1329}
A.bJy.prototype={
$1(d){return d.e=!1},
$S:9}
A.bJz.prototype={
$1(d){return d.bu(C.h.eB(Math.abs(d.a)/100)*100)},
$S:9}
A.bJA.prototype={
$1(d){return d.e=!1},
$S:9}
A.bJH.prototype={
$1(d){return d.bu(d===this.a?this.b:this.c)},
$S:9}
A.bJI.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)&&Math.abs(d.a)===this.a.fk(this.b[0],this.c.mt(d))
else w=!1
return w},
$S:2}
A.bJJ.prototype={
$1(d){return d.bu(this.a.fk(this.b[1],this.c.mt(d)))},
$S:9}
A.bJK.prototype={
$1(d){return d.bu(this.a.fk(this.b,this.c.mt(d)))},
$S:9}
A.bJL.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.bJM.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:36}
A.bJN.prototype={
$1(d){return d.bu(this.a)},
$S:9}
A.bJO.prototype={
$1(d){return d.bu(Math.abs(d.a)*this.a)},
$S:9}
A.bJB.prototype={
$1(d){return Math.abs(d.a)<=this.a},
$S:2}
A.bJC.prototype={
$1(d){var w=d.a,v=this.b
v=this.a?v:-v
return d.bu(Math.abs(w)+v)},
$S:9}
A.bJD.prototype={
$1(d){return d.bu(C.h.a4(Math.abs(d.a)/this.a))},
$S:9}
A.bJE.prototype={
$1(d){return d.bu(C.h.a4(Math.abs(d.a)/this.a))},
$S:9}
A.bJF.prototype={
$1(d){var w=this.a
d.go=w-this.b
d.bu(w)},
$S:9}
A.bJG.prototype={
$1(d){var w,v=this,u=B.b("\\btip\\b",!0,!1,!1)
if(u.b.test(v.a))d.go=v.b
u=d.a
w=v.b
if(v.c!=null)w=-w
d.bu(Math.abs(u)+w)},
$S:9}
A.bKl.prototype={
$1(d){return!(d.x!=null&&d.w!=null)},
$S:2}
A.bKm.prototype={
$1(d){d.fE(this.a.a)
d.y=null
return d},
$S:9}
A.bKn.prototype={
$1(d){var w=B.b("^(?:at|for|on|with)$",!0,!1,!1)
return w.b.test(d.c)},
$S:z+0}
A.bKr.prototype={
$1(d){return d.a===D.e_},
$S:z+0}
A.bKs.prototype={
$1(d){return d.e=!1},
$S:9}
A.bKt.prototype={
$1(d){return!(d.x!=null&&d.w!=null)},
$S:2}
A.bKu.prototype={
$1(d){return d.e=!1},
$S:9}
A.bKv.prototype={
$1(d){return d.e=!1},
$S:9}
A.bKw.prototype={
$1(d){return d.e=!1},
$S:9}
A.bKx.prototype={
$1(d){var w=this.a
d.z=w.z
d.d=w.d},
$S:9}
A.bKy.prototype={
$1(d){return!(d.x!=null&&d.w!=null)&&!d.at},
$S:2}
A.bKo.prototype={
$2(d,e){return d+e.a},
$S:36}
A.bKp.prototype={
$1(d){var w
if(d!==C.b.gE(this.a))d.e=!1
else{d.a=this.b
w=this.c
if(w.length!==0)d.c=A.lw(w)}},
$S:9}
A.bKq.prototype={
$1(d){return d.bu(d===this.a?this.b:this.c)},
$S:9}
A.bL3.prototype={
$2(d,e){return new A.bD(D.a3,d.b,"",e,null,!0,!0,0,null,!1,null,!1)},
$S:z+21}
A.bL4.prototype={
$1(d){var w=this.b.a,v=B.A(w).i("o<1>")
w=B.x(new B.o(w,new A.bL5(),v),v.i("v.E"))
return this.a.fk(d,w)},
$S:z+22}
A.bL5.prototype={
$1(d){return d.a===D.am},
$S:z+0}
A.bKS.prototype={
$2(d,e){return B.d([C.b.gE(e)],x.U)},
$S:z+1}
A.bKT.prototype={
$2(d,e){return B.d([C.b.gE(e)],x.U)},
$S:z+1}
A.bKU.prototype={
$2(d,e){var w,v=d.b[2]
v.toString
w=B.as(v,null)
return w>1&&!C.b.gG(e).f?B.d([this.a.$2(C.b.gE(e),this.b.$1(C.b.gE(e))*w)],x.U):null},
$S:z+2}
A.bKW.prototype={
$2(d,e){var w,v=this.a.$1(C.b.gE(e)),u=d.b,t=u[3]
t.toString
w=B.as(t,null)
t=C.b.gE(e)
return B.d([this.b.$2(t,C.h.a4(v*(u[2]==="plus"?100+w:100-w)/100))],x.U)},
$S:z+1}
A.bKX.prototype={
$2(d,e){var w=B.A(e).i("o<1>"),v=B.x(new B.o(e,new A.bKR(),w),w.i("v.E")),u=this.a.$1(C.b.gE(v))-this.b.fk(C.b.gG(v),D.ct)
return u>0?B.d([this.c.$2(C.b.gE(v),u)],x.U):null},
$S:z+2}
A.bKR.prototype={
$1(d){return d.a===D.a3},
$S:z+0}
A.bKY.prototype={
$2(d,e){var w,v=B.A(e).i("o<1>"),u=B.x(new B.o(e,new A.bKQ(),v),v.i("v.E"))
v=d.b[2]
v.toString
w=B.as(v,null)
return w>1?B.d([this.a.$2(C.b.gE(u),this.b.$1(C.b.gE(u))*w)],x.U):null},
$S:z+2}
A.bKQ.prototype={
$1(d){return d.a===D.a3},
$S:z+0}
A.bKZ.prototype={
$2(d,e){var w=C.b.kX(e,new A.bKP()),v=C.b.gE(e),u=this.b.fk(C.b.gE(e),D.ct),t=d.b[3]
t.toString
t=B.d([this.a.$2(v,u*B.as(t,null))],x.U)
if(w===C.b.gE(e))t.push(w)
return t},
$S:z+1}
A.bKP.prototype={
$1(d){return d.a===D.a3},
$S:z+0}
A.bL_.prototype={
$2(d,e){var w,v,u,t,s,r,q=d.b,p=q[1]
p.toString
w=B.as(p,null)
p=!0
if(w>=2)if(!C.b.gE(e).f){p=B.b("s ",!0,!1,!1)
v=q[2]
v.toString
p=!p.b.test(v)}if(p)return null
u=C.b.kX(e,new A.bKO())
if(u!==C.b.gE(e)){p=B.b("\\b(?:and|for|from)\\b",!0,!1,!1)
q=q[2]
q.toString
q=p.b.test(q)}else q=!0
if(q)return null
q=B.d([],x.U)
for(p=C.b.b3(e,1,e.length-1),v=p.length,t=0;t<p.length;p.length===v||(0,B.p)(p),++t){s=p[t]
if(s.a===D.am){r=s.c
r=r!=="at"&&r!=="each"}else r=!1
if(r)q.push(s)}q.push(this.a.$2(u,this.b.$1(u)*w))
return q},
$S:z+2}
A.bKO.prototype={
$1(d){return d.a===D.a3},
$S:z+0}
A.bL0.prototype={
$1(d){return d.a===D.a3},
$S:z+0}
A.bL1.prototype={
$2(d,e){var w=B.b("\\bback\\b|\\bowes? me\\b",!0,!1,!1),v=d.b[0]
v.toString
if(!w.b.test(v))return null
this.a.a=C.b.kX(e,new A.bKN())
return B.d([],x.U)},
$S:z+2}
A.bKN.prototype={
$1(d){return d.a===D.a3},
$S:z+0}
A.bL2.prototype={
$2(d,e){var w=this,v=w.a.$1(C.b.gE(e))-w.b.fk(w.c,D.ct)
return v>0?B.d([w.d.$2(C.b.gE(e),v)],x.U):null},
$S:z+2}
A.bKV.prototype={
$2(d,e){return B.d([],x.U)},
$S:z+1}
A.aJz.prototype={
$1(d){return d.a===D.a3},
$S:z+0}
A.aJA.prototype={
$1(d){return d.a===D.am},
$S:z+0}
A.aJG.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.aJt.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m,l,k=B.d([],x.o),j=new A.aJu(B.H(x.N),k)
for(w=this.a.b,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u){t=w[u]
s=C.c.W(t.b.toLowerCase())
j.$2(s,t)
j.$2(s+" account",t)
j.$2(s+" pot",t)
j.$2(s+" fund",t)
if(C.c.bJ(s," account"))j.$2(C.c.R(s,0,s.length-8),t)
r=C.b.gE(s.split(" "))
if(B.ew(s," ",0)&&r.length>4)j.$2(r,t)
if(!B.ew(s," ",0)&&s.length>6)j.$2(C.c.R(s,0,3)+" "+C.c.a8(s,3),t)}for(u=0;u<6;++u){q={}
v=D.cCS[u]
q.a=null
p=v.a
q.a=v.b
for(o=w.length,n=p!=="",m=0;m<w.length;w.length===o||(0,B.p)(w),++m){t=w[m]
l=C.c.c0(t.b.toLowerCase(),B.b("[^\\w\xe4\xf6\xfc\xdf]+",!0,!1,!1))
if(n&&t.c===p||C.b.B(l,new A.aJr(q))){for(o=J.a0(v.c);o.k();)j.$2(o.gu(),t)
break}}}C.b.cf(k,new A.aJs())
return k},
$S:500}
A.aJu.prototype={
$2(d,e){if(d.length>1&&this.a.D(0,d))this.b.push(new B.c(d,e))},
$S:283}
A.aJr.prototype={
$1(d){return J.dm(this.a.a,new A.aJq(d))},
$S:3}
A.aJq.prototype={
$1(d){var w=this.a
return d.length<4?w===d:C.c.ab(w,d)},
$S:3}
A.aJs.prototype={
$2(d,e){return C.e.bj(e.a.length,d.a.length)},
$S:501}
A.aJB.prototype={
$1(d){return d.a==="konto"},
$S:12}
A.aJC.prototype={
$1(d){return d.d},
$S:12}
A.aJv.prototype={
$1(d){return d.a==="cash"},
$S:502}
A.aJH.prototype={
$1(d){return d.a==="savings"},
$S:502}
A.aJI.prototype={
$1(d){return!d.d},
$S:12}
A.aJE.prototype={
$1(d){var w=d.b,v=this.a.b
return w.toLowerCase()===v&&v.length>3},
$S:12}
A.aJF.prototype={
$2(d,e){var w,v=null,u=this.a,t=A.MI(u.b)!=null&&!D.eUw.j(0,u.b),s=this.b,r=C.c.p0(C.c.R(s.gc5(),0,d.b.index))
if(t){w=B.b("(?:from|to|into|onto|out of|in|with|in my|to my|from my|the|for)$",!0,!1,!1)
w=!w.b.test(r)}else w=!1
if(w)return v
if(u.b==="account"){w=B.b("^ (?:fee|fees)",!0,!1,!1)
s=C.c.a8(s.gc5(),d.gbn())
s=w.b.test(s)}else s=!1
if(s)return v
return B.d([new A.bD(D.yG,new B.ar(e,new A.aJD(),B.A(e).i("ar<1,j>")).aa(0," "),"",0,v,!1,!1,0,v,!1,u.a,!1)],x.U)},
$S:z+2}
A.aJD.prototype={
$1(d){return d.b},
$S:z+4}
A.aJw.prototype={
$1(d){return d.a===D.am},
$S:z+0}
A.aJx.prototype={
$1(d){return d.c},
$S:z+4}
A.aJy.prototype={
$1(d){return!d.r&&A.xW(d.b)===A.xW(this.a.c)},
$S:6}
A.aJo.prototype={
$1(d){var w=$.dpR()
return!w.b.test(d.c)},
$S:z+0}
A.aJp.prototype={
$1(d){return d.b},
$S:z+4}
A.bWy.prototype={
$1(d){var w=d.h(0,2)
if(w==null)w="loan"
return"paid back "+w+" "+B.e(d.h(0,1))},
$S:0}
A.bWz.prototype={
$1(d){return B.e(d.h(0,1))+" paid me back "+B.e(d.h(0,2))},
$S:0}
A.bWA.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bWL.prototype={
$1(d){return"refund bottles "+B.e(d.h(0,1))},
$S:0}
A.bWW.prototype={
$1(d){return"refund water bill "+B.e(d.h(0,1))},
$S:0}
A.bX6.prototype={
$1(d){return"earned "+B.e(d.h(0,1))+" babysitting"},
$S:0}
A.bXh.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bXi.prototype={
$1(d){var w=d.h(0,1)
w.toString
return A.dj(A.d1(w).a).length!==0?"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2)):""},
$S:0}
A.bXj.prototype={
$1(d){var w,v=$.d3S
if(v!=null)if(v!==""){w=d.h(0,2)
w.toString
w=!A.bWv(v,w)
v=w}else v=!1
else v=!0
return v?"refund "+B.e(d.h(0,2))+" "+B.e(d.h(0,1)):""},
$S:0}
A.bXk.prototype={
$1(d){return"refund "+B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.bXl.prototype={
$1(d){var w=d.h(0,1)==="class action"?"settlement":d.h(0,1)
return"refund from "+B.e(w)+" "+B.e(d.h(0,2))},
$S:0}
A.bWB.prototype={
$1(d){return"refund "+B.e(d.h(0,2))+" "+B.e(d.h(0,3))},
$S:0}
A.bWC.prototype={
$1(d){return"refund expenses "+B.e(d.h(0,1))},
$S:0}
A.bWD.prototype={
$1(d){var w=d.h(0,1)
if(w==null)w=d.h(0,3)
if(w==null)w=""
return"refund "+w+" "+B.e(d.h(0,2))},
$S:0}
A.bWE.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bWF.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bWG.prototype={
$1(d){return"cashback "+B.e(d.h(0,1))},
$S:0}
A.bWH.prototype={
$1(d){return"made "+B.e(d.h(0,1))+" in tips"},
$S:0}
A.bWI.prototype={
$1(d){return"earned "+B.e(d.h(0,2))},
$S:0}
A.bWJ.prototype={
$1(d){return"sold "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bWK.prototype={
$1(d){return"sold "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bWM.prototype={
$1(d){return"sold "+B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.bWN.prototype={
$1(d){return B.e(d.h(0,1))+" gave me "+B.e(d.h(0,2))},
$S:0}
A.bWO.prototype={
$1(d){return"refund found "+B.e(d.h(0,1))},
$S:0}
A.bWP.prototype={
$1(d){var w,v=d.h(0,1)
if(v==null)v=d.h(0,3)
w=d.h(0,2)
if(w==null)w=d.h(0,4)
return"gave "+B.e(v)+" "+B.e(w)},
$S:0}
A.bWQ.prototype={
$1(d){return"refund tax "+B.e(d.h(0,1))},
$S:0}
A.bWR.prototype={
$1(d){return"earned "+B.e(d.h(0,2))+" from "+B.e(d.h(0,1))},
$S:0}
A.bWS.prototype={
$1(d){return"earned "+B.e(d.h(0,2))+" from "+B.e(d.h(0,1))},
$S:0}
A.bWT.prototype={
$1(d){return"earned "+B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.bWU.prototype={
$1(d){return"sold "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bWV.prototype={
$1(d){return"refund "+B.e(d.h(0,2))+" "+B.e(d.h(0,3))},
$S:0}
A.bWX.prototype={
$1(d){return B.e(d.h(0,1))+" gave me "+B.e(d.h(0,2))},
$S:0}
A.bWY.prototype={
$1(d){return B.e(d.h(0,2))+" gave me "+B.e(d.h(0,1))},
$S:0}
A.bWZ.prototype={
$1(d){return"got "+B.e(d.h(0,1))+" for my birthday"},
$S:0}
A.bX_.prototype={
$1(d){return"received "+B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.bX0.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bX1.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
v=A.bx(v)
if(d.h(0,2)==null)w=0
else{w=d.h(0,2)
w.toString
w=A.bx(w)}return"refund rent deposit "+C.h.ar(v-w,2)},
$S:0}
A.bX2.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bX3.prototype={
$1(d){var w,v=$.az4(),u=d.h(0,0)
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
w=B.e(v)+" "+C.h.ar(u-A.bx(w),2)
v=w}else{v=d.h(0,0)
v.toString}return v},
$S:0}
A.bX4.prototype={
$1(d){var w=d.h(0,3)
if(w==null)w=d.h(0,1)
return"refund from "+B.e(w)+" "+B.e(d.h(0,2))},
$S:0}
A.bX5.prototype={
$1(d){var w=d.h(0,1)
w.toString
return"refund "+C.c.F(w,B.b(" (?:company|provider)",!1,!1,!1)," bill")+" "+B.e(d.h(0,2))},
$S:0}
A.bX7.prototype={
$1(d){return"received "+B.e(d.h(0,2))+" for "+B.e(d.h(0,1))},
$S:0}
A.bX8.prototype={
$1(d){return B.e(d.h(0,2))+" gave me "+B.e(d.h(0,1))},
$S:0}
A.bX9.prototype={
$1(d){return B.e(d.h(0,1))+" paid me back "+B.e(d.h(0,2))},
$S:0}
A.bXa.prototype={
$1(d){return"made "+B.e(d.h(0,1))+" in tips"},
$S:0}
A.bXb.prototype={
$1(d){return"earned "+B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.bXc.prototype={
$1(d){return"refund bottles "+B.e(d.h(0,1))},
$S:0}
A.bXd.prototype={
$1(d){var w=d.h(0,2)
if(w==null)w=""
return"refund "+w+" "+B.e(d.h(0,1))},
$S:0}
A.bXe.prototype={
$1(d){return"refund "+B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bXf.prototype={
$1(d){var w=B.b("\\b(?:back|returned|refunded|gave|sent)\\b",!1,!1,!1),v=d.h(0,0)
v.toString
if(w.b.test(v)){w=d.h(0,1)
w.toString
w=C.c.j(w,"down")?"payment":"rent deposit"
w="refund "+w+" "+B.e(d.h(0,2))}else{w=d.h(0,0)
w.toString}return w},
$S:0}
A.bXg.prototype={
$1(d){return B.e(d.h(0,1))+" "+B.e(d.h(0,2))},
$S:0}
A.bWw.prototype={
$1(d){var w=this.a
return C.b.B(d.e.a,w.gb8(w))},
$S:z+3}
A.bWx.prototype={
$1(d){return C.b.j(d.e.a,"tools")},
$S:z+3}
A.bWs.prototype={
$1(d){var w=B.aM(["food","eat","groceries"],x.N)
return C.b.B(d.e.a,w.gb8(w))},
$S:z+3}
A.bXm.prototype={
$1(d){var w,v=this.a.a
switch(v){case"$1 repair":v=B.e(d.b[1])+" repair"
break
case"$1|$2":v=d.b
w=v[2]
v=w==null?"":B.e(v[1])+" "+B.e(w)+" "
break
default:break}return v},
$S:0}
A.bXn.prototype={
$1(d){var w=$.d_7()
return w.b.test(d)&&A.dj(A.d1(d).a).length!==0},
$S:3}
A.bWt.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[3])+" minus "+B.e(w[2])},
$S:0}
A.bWu.prototype={
$1(d){d.toString
return A.bx(d)},
$S:1333}
A.bYG.prototype={
$1(d){return d.length!==0},
$S:3}
A.c0N.prototype={
$1(d){return!C.c.j(d.c.toLowerCase(),this.a)},
$S:2}
A.c0v.prototype={
$1(d){return d.b.toLowerCase()===this.a.toLowerCase()},
$S:6}
A.c1I.prototype={
$1(d){var w=B.b("[\\s,.]+",!1,!1,!1)
return C.c.W(B.C(d,w," "))},
$S:22}
A.c1H.prototype={
$1(d){return this.a.$1(C.c.F(A.EE(d),$.d9U(),""))},
$S:22}
A.c1G.prototype={
$2(d,e){var w,v=d.b,u=v[2]
u.toString
w=A.bx(u)-e
if(w>0&&e>0)v=B.e(v[1])+C.h.ar(w,2)
else{v=v[0]
v.toString}return v},
$S:1334}
A.c0O.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.c0P.prototype={
$1(d){return B.e(d.b[1])+"water bill "},
$S:0}
A.c0Q.prototype={
$1(d){var w=d.b
return B.e(w[1])+", "+B.e(w[2])+" "+B.e(w[3])},
$S:0}
A.c0R.prototype={
$1(d){var w=d.b,v=w[1]
if(v==null)v=""
return"birthday gift "+v+" "+B.e(w[2])},
$S:0}
A.c0S.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.c0T.prototype={
$1(d){return"I "+B.e(d.b[1])+" "},
$S:0}
A.c0U.prototype={
$1(d){var w=d.b
return"got "+B.e(w[1])+" from "+B.e(w[2])+", got "+B.e(w[3])+" from "+B.e(w[4])},
$S:0}
A.c14.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])+", "+B.e(w[3])+" "+B.e(w[4])},
$S:0}
A.c1f.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.c1q.prototype={
$1(d){var w=$.d9I(),v=d.b,u=v[1]
u.toString
if(w.b.test(u)){w=v[0]
w.toString}else w=B.e(v[1])+", "+B.e(v[2])
return w},
$S:0}
A.c1B.prototype={
$1(d){var w=d.b
return"refund from "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.c1C.prototype={
$1(d){var w=d.b
return"refund from "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.c1D.prototype={
$1(d){var w=d.b
return"paid "+B.e(w[2])+" for "+B.e(w[1])},
$S:0}
A.c1E.prototype={
$1(d){var w=d.b
return"refund "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.c1F.prototype={
$1(d){var w=d.b
return"got "+B.e(w[2])+" from "+B.e(w[1])},
$S:0}
A.c0V.prototype={
$1(d){var w=d.b
return B.e(w[1])+", "+B.e(w[2])},
$S:0}
A.c0W.prototype={
$1(d){var w=d.b
return"earned "+B.e(w[2])+" for "+B.e(w[1])},
$S:0}
A.c0X.prototype={
$1(d){var w=d.b,v=w[1]
if(v==null){v=w[2]
v.toString}if(A.bx(v)>=70){v=w[1]
if(v==null){v=w[2]
v.toString}v=A.bx(v)<=250}else v=!1
if(v){w=w[0]
w.toString
w=C.c.F(w,B.b("boots",!1,!1,!1),"pair of boots")}else{w=w[0]
w.toString}return w},
$S:0}
A.c0Y.prototype={
$1(d){var w=d.b,v=w[1]
return"took "+B.e(v==null?w[2]:v)+" out of "},
$S:0}
A.c0Z.prototype={
$1(d){var w=d.b
return B.e(w[1])+", "+B.e(w[2])},
$S:0}
A.c1_.prototype={
$1(d){var w,v=d.b,u=v[1]
u.toString
u=A.bx(u)
w=v[2]
w.toString
if(u>A.iT(w)){v=v[1]
v.toString}else{v=v[0]
v.toString}return v},
$S:0}
A.c10.prototype={
$1(d){var w,v=d.b,u=v[2]
u.toString
u=A.bx(u)
w=v[1]
w.toString
if(u<A.bx(w))v=" "+B.e(v[2])
else{v=v[0]
v.toString}return v},
$S:0}
A.c11.prototype={
$1(d){var w,v=d.b,u=v[2]
u.toString
u=A.bx(u)
w=v[1]
w.toString
if(u<A.bx(w))v=" "+B.e(v[2])
else{v=v[0]
v.toString}return v},
$S:0}
A.c12.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.c13.prototype={
$1(d){var w=d.b
return"sold "+B.e(w[1])+" for "+B.e(w[2])},
$S:0}
A.c15.prototype={
$1(d){var w=d.b,v=w[3]
return B.e(v)+" "+B.e(w[1])+", "+B.e(v)+" "+B.e(w[2])},
$S:0}
A.c16.prototype={
$1(d){var w=d.b,v=w[1]
v.toString
if(A.dj(A.d1(v).a).length!==0){v=w[2]
v.toString
v=A.dj(A.d1(v).a).length!==0}else v=!1
if(v)w=B.e(w[1])+" "+B.e(w[3])+", "+B.e(w[2])+" "+B.e(w[4])
else{w=w[0]
w.toString}return w},
$S:0}
A.c17.prototype={
$1(d){return"paid "+B.e(d.b[1])+" with tip"},
$S:0}
A.c18.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.c19.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.c1a.prototype={
$1(d){var w=d.b
return B.e(w[1])+" each for "+B.e(w[2])},
$S:0}
A.c1b.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.c1c.prototype={
$1(d){var w=d.b
return B.e(w[2])+" payment "+B.e(w[1])},
$S:0}
A.c1d.prototype={
$1(d){return"and "+B.e(d.b[1])+" too"},
$S:0}
A.c1e.prototype={
$1(d){var w=d.b,v=w[1]
return B.e(v)+" "+B.e(w[2])+" in a new category "+B.e(v)},
$S:0}
A.c1g.prototype={
$1(d){var w=d.b
return B.e(w[1])+" minus "+B.e(w[2])},
$S:0}
A.c1h.prototype={
$1(d){var w,v=d.b,u=v[2]
u.toString
u=A.bx(u)
w=v[1]
w.toString
if(u>A.bx(w)){v=v[2]
v.toString}else{v=v[0]
v.toString}return v},
$S:0}
A.c1i.prototype={
$1(d){return B.e(d.b[1])+" "},
$S:0}
A.c1j.prototype={
$1(d){return"split it between "+B.e(d.b[1])},
$S:0}
A.c1k.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.c1l.prototype={
$1(d){var w=d.b[1]
return w==null?"":w},
$S:0}
A.c1m.prototype={
$1(d){var w=d.h(0,1)
w.toString
return w},
$S:0}
A.c1n.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.c1o.prototype={
$1(d){return B.e(d.b[1])+"at "},
$S:0}
A.c1p.prototype={
$1(d){return"that's "+B.e(d.b[1])},
$S:0}
A.c1r.prototype={
$1(d){var w=d.b,v=w[2],u=w[1]
return"gift for "+B.e(v)+" "+B.e(u)+", gift for "+B.e(w[3])+" "+B.e(u)},
$S:0}
A.c1s.prototype={
$1(d){var w=d.b,v=w[1]
return B.e(v)+" "+B.e(w[2])+", "+B.e(v)+" "+B.e(w[3])},
$S:0}
A.c1t.prototype={
$1(d){var w=d.b,v=w[1]
return B.e(v)+" "+B.e(w[2])+", "+B.e(v)+" "+B.e(w[3])},
$S:0}
A.c1u.prototype={
$1(d){var w=d.h(0,1)
w.toString
return C.h.ar(A.bx(w)/2,2)},
$S:0}
A.c1v.prototype={
$1(d){return" "+B.e(d.b[1])},
$S:0}
A.c1w.prototype={
$1(d){var w=d.b[2]
w.toString
return w},
$S:0}
A.c1x.prototype={
$1(d){return"on "+B.e(d.b[1])+" "},
$S:0}
A.c1y.prototype={
$1(d){var w=d.b
return B.e(w[1])+" me back "+B.e(w[2])},
$S:0}
A.c1z.prototype={
$1(d){var w=d.b
return"refund for "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.c1A.prototype={
$1(d){var w=d.b,v=w[2]
w=w[1]
w.toString
return B.e(v)+" "+C.h.ar(A.bx(w)/2,2)},
$S:0}
A.c0M.prototype={
$2(d,e){return d+" "+C.h.ar(e,2)},
$S:1335}
A.c0L.prototype={
$1(d){var w=this.a
return w.gTr().j(0,d)?w.jb(d):null},
$S:76}
A.c0w.prototype={
$1(d){return C.c.W(d).length!==0},
$S:3}
A.c0K.prototype={
$2(d,e){var w
d.db=null
d.db=d.aX()
d.bu(e)
w=this.a
w.bQ=w.bf=w.bA=""
return new B.I(this.b,C.j,B.aM([d],x.a))},
$S:1336}
A.c0x.prototype={
$1(d){return d.e&&d.x!=null&&d.w!=null},
$S:2}
A.c0y.prototype={
$1(d){var w=this.a
return d.x===w||d.w===w},
$S:2}
A.c0A.prototype={
$1(d){return!d.e},
$S:2}
A.c0B.prototype={
$1(d){var w
if(d.length>2){w=this.a
w=d===w||d+"s"===w}else w=!1
return w},
$S:3}
A.c0C.prototype={
$1(d){return d.b===C.b.gE(this.a)+d.a},
$S:493}
A.c0D.prototype={
$1(d){return d.b.test(this.a)},
$S:87}
A.c0I.prototype={
$1(d){var w=this.a
return B.aD(new B.o(w,new A.c0J(C.c.W(d).toLowerCase()),B.A(w).i("o<1>")))},
$S:144}
A.c0J.prototype={
$1(d){var w=d.c,v=this.a
return w.toLowerCase()===v||C.b.j(B.d(w.toLowerCase().split(" "),x.s),v)},
$S:2}
A.c0E.prototype={
$1(d){return Math.abs(d.a)===this.a},
$S:2}
A.c0F.prototype={
$1(d){return d.y!=null},
$S:2}
A.c0G.prototype={
$1(d){return d.y},
$S:477}
A.c0H.prototype={
$1(d){return d.toLowerCase()===this.a.b[2].toLowerCase()},
$S:3}
A.c0z.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:36}
A.c2n.prototype={
$1(d){return d.b.test(this.a)},
$S:87}
A.c2w.prototype={
$1(d){return this.a[d.a].e&&!d.b.e},
$S:28}
A.c2x.prototype={
$1(d){return d.a},
$S:1337}
A.c2y.prototype={
$2(d,e){return e},
$S:19}
A.c1N.prototype={
$1(d){return d.a===D.a3},
$S:z+0}
A.c28.prototype={
$1(d){var w=B.b("[^\\d.]",!1,!1,!1)
w=B.dn(B.C(d,w,""))
return w==null?0:w},
$S:66}
A.c1Q.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)&&!d.at
else w=!1
return w},
$S:2}
A.c1R.prototype={
$1(d){return d<J.aE(this.a)},
$S:18}
A.c1S.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:36}
A.c20.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.c1O.prototype={
$1(d){var w,v,u,t=B.d([],x.R)
for(w=J.a0(this.a);w.k();){v=w.gu()
if(v.e)u=!(v.x!=null&&v.w!=null)&&v.c.toLowerCase()===d
else u=!1
if(u)t.push(v)}return t},
$S:1338}
A.c1P.prototype={
$2(d,e){var w,v,u
for(w=d.length,v=0;v<d.length;d.length===w||(0,B.p)(d),++v){u=d[v]
u.db=null
u.db=u.aX()
e.$1(u)}w=this.a
w.bQ=w.bf=w.bA=""
return new B.I(this.b,C.j,B.bv(d,x.a))},
$S:1339}
A.c21.prototype={
$1(d){return d.d=this.a},
$S:9}
A.c22.prototype={
$1(d){return d.e},
$S:2}
A.c23.prototype={
$1(d){return d.fE(this.a)},
$S:9}
A.c24.prototype={
$1(d){return d.e=!1},
$S:9}
A.c25.prototype={
$1(d){return d.bu(C.h.a4(Math.abs(d.a)/2))},
$S:9}
A.c26.prototype={
$1(d){return d.bu(this.a)},
$S:9}
A.c29.prototype={
$1(d){var w=B.d((""+d).split(""),x.s)
C.b.ha(w)
return C.b.h6(w)},
$S:38}
A.c27.prototype={
$1(d){var w=this.a
return d.bu((C.e.S(w,10)*10+C.e.a5(w,10))*100+C.e.S(this.b,100))},
$S:9}
A.c1T.prototype={
$1(d){return d.bu(C.h.a4(Math.abs(d.a)/2))},
$S:9}
A.c1U.prototype={
$1(d){return d.fE(this.a)},
$S:9}
A.c1V.prototype={
$1(d){var w=this.a.b[2]
w.toString
return d.as=A.lw(w)},
$S:9}
A.c1W.prototype={
$1(d){return d.e=!1},
$S:9}
A.c1X.prototype={
$1(d){return d.c.length!==0},
$S:2}
A.c1Y.prototype={
$1(d){var w=!1
if(d.e)if(d.c.length!==0){w=this.a.b[1]
w.toString
w=A.EF(d,w)===Math.abs(d.a)}return w},
$S:2}
A.c1Z.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.c2_.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.c2B.prototype={
$1(d){return C.b.B(this.a,new A.c2C(d))},
$S:3}
A.c2C.prototype={
$1(d){return d.c.toLowerCase()===this.a.toLowerCase()},
$S:2}
A.c2z.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.c2A.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.c2s.prototype={
$1(d){return B.e(d.b[1])+" everything except"},
$S:0}
A.c2t.prototype={
$1(d){return d.e},
$S:2}
A.c2u.prototype={
$1(d){return d.a===0},
$S:z+3}
A.c2v.prototype={
$1(d){return d.e},
$S:2}
A.c2a.prototype={
$0(){var w,v,u,t,s,r,q,p=B.d([],x.R)
for(w=B.bl(this.a,0,x.a),v=J.a0(w.a),w=w.b,u=new B.bR(v,w),t=this.b;u.k();){s=u.c
s=s>=0?new B.c(w+s,v.gu()):B.a5(B.aW())
r=s.a
q=s.b
p.push(A.Bx(q,t.mL[r])?q:t.mL[r])}return p},
$S:208}
A.c2b.prototype={
$1(d){return A.PB(d,this.a)},
$S:2}
A.c2c.prototype={
$1(d){return d.e},
$S:2}
A.c2d.prototype={
$1(d){return A.PB(d,this.a)},
$S:2}
A.c2o.prototype={
$1(d){return d.length>2},
$S:3}
A.c2p.prototype={
$1(d){var w=this.a
return C.b.B(C.c.c0(d.c.toLowerCase(),B.b("[^a-z&]+",!1,!1,!1)),w.gb8(w))},
$S:2}
A.c2q.prototype={
$1(d){return d.a===D.a3},
$S:z+0}
A.c2r.prototype={
$1(d){return d.e},
$S:2}
A.c2l.prototype={
$1(d){return C.c.W(C.c.F(d,B.b("^(?:the|my) ",!1,!1,!1),""))},
$S:22}
A.c2m.prototype={
$1(d){return d.length!==0},
$S:3}
A.c2k.prototype={
$1(d){return C.b.B(this.a,new A.c2j(d))},
$S:3}
A.c2j.prototype={
$1(d){return d.c.toLowerCase()===this.a},
$S:2}
A.c2f.prototype={
$3(d,e,f){var w,v=d.z,u=v==null?null:v.c
if(u==null){v=this.a
u=B.al(B.L(v),B.U(v),B.ac(v),0,0,0,0)}d.bu(C.h.a4(e/f))
v=B.al(B.L(u),B.U(u)+f,B.ac(u)-1,0,0,0,0)
w=d.z
w=w==null?null:w.e
d.z=new B.fg(C.aA,1,u,v,w===!0)},
$S:1340}
A.c2e.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.c2i.prototype={
$1(d){var w,v=this.a
v.db=null
v.db=v.aX()
v.bu(Math.abs(v.a)*d)
w=this.b
w.bQ=w.bf=w.bA=""
return new B.I(this.c,C.j,B.aM([v],x.a))},
$S:484}
A.c2g.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.c2h.prototype={
$1(d){return d.a===D.a3},
$S:z+0}
A.ccc.prototype={
$1(d){var w=d.b
return B.e(w[2])+" my share is "+B.e(w[3])},
$S:0}
A.ccd.prototype={
$1(d){var w=this.a,v=w.a,u=d.h(0,0)
u.toString
w.a=v+(" "+C.c.W(u))
return" "},
$S:0}
A.cbf.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.c=A.bx(C.c.F(w,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cbg.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.c=A.bx(C.c.F(w,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cbh.prototype={
$1(d){return this.a.ay=!0},
$S:10}
A.cbs.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.cx=A.bx(C.c.F(w,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cbD.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
return w.y=v*(1-A.bx(C.c.F(u,B.b("[.,]+$",!1,!1,!1),""))/100)},
$S:10}
A.cbO.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
return w.y=v*(1-A.bx(C.c.F(u,B.b("[.,]+$",!1,!1,!1),""))/100)},
$S:10}
A.cbZ.prototype={
$1(d){var w,v,u=this.a
if(u.c==null){w=d.b
v=w[0]
v.toString
if(C.c.bJ(v,"off")){v=B.b("\\d",!1,!1,!1)
w=C.c.R(u.b,0,w.index)
w=v.b.test(w)}else w=!1}else w=!0
if(w)u.y*=0.5},
$S:10}
A.cc7.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
return w.y=v*(1+A.bx(C.c.F(u,B.b("[.,]+$",!1,!1,!1),""))/100)},
$S:10}
A.cc8.prototype={
$1(d){var w=this.a,v=w.y,u=D.kL.h(0,d.b[1])
u.toString
w.y=v*(1-1/u)},
$S:10}
A.cc9.prototype={
$1(d){var w=this.a
w.y*=0.6666666666666666
w.as=!0},
$S:10}
A.cca.prototype={
$1(d){var w=this.a,v=w.w,u=d.b,t=u[1]
u=t==null?u[2]:t
u.toString
return w.w=v+A.bx(C.c.F(u,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cbi.prototype={
$1(d){},
$S:10}
A.cbj.prototype={
$1(d){var w=this.a,v=w.r,u=d.b[1]
u.toString
return w.r=v+A.bx(C.c.F(u,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cbk.prototype={
$1(d){var w=this.a,v=w.r,u=d.b[1]
u.toString
return w.r=v+A.bx(C.c.F(u,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cbl.prototype={
$1(d){var w=this.a,v=w.r,u=d.b[1]
u.toString
return w.r=v+A.bx(C.c.F(u,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cbm.prototype={
$1(d){var w=this.a,v=d.b,u=v[1]
u.toString
w.e=A.bx(C.c.F(u,B.b("[.,]+$",!1,!1,!1),""))
v=v[2]
v.toString
w.f=A.bx(C.c.F(v,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cbn.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.f=A.bx(C.c.F(w,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cbo.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.f=A.bx(C.c.F(w,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cbp.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.e=A.bx(C.c.F(w,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cbq.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.e=A.bx(C.c.F(w,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cbr.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bx(C.c.F(u,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cbt.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bx(C.c.F(u,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cbu.prototype={
$1(d){var w,v=B.b("^(?:and |but )?every",!1,!1,!1),u=d.b,t=u[0]
t.toString
w=v.b.test(t)
v=this.a
t=v.y
if(w){u=D.kL.h(0,u[1])
u.toString
u=1/u}else{u=D.kL.h(0,u[1])
u.toString
u=1-1/u}v.y=t*u
v.as=!0},
$S:10}
A.cbv.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
w.y=v*(1-A.bx(C.c.F(u,B.b("[.,]+$",!1,!1,!1),""))/100)
w.as=!0},
$S:10}
A.cbw.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
w.y=v*(A.bx(C.c.F(u,B.b("[.,]+$",!1,!1,!1),""))/100)
w.as=!0},
$S:10}
A.cbx.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bx(C.c.F(u,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cby.prototype={
$1(d){var w,v=this.a,u=v.x,t=this.b.b[1]
t.toString
t=A.iT(C.c.W(t))
w=d.b[1]
w.toString
v.x=u+t*A.bx(C.c.F(w,B.b("[.,]+$",!1,!1,!1),""))
v.ax=!0},
$S:10}
A.cbz.prototype={
$1(d){},
$S:10}
A.cbA.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bx(C.c.F(u,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cbB.prototype={
$1(d){var w=this.a,v=w.x,u=d.b,t=u[1]
u=t==null?u[2]:t
u.toString
return w.x=v+2*A.bx(C.c.F(u,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cbC.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bx(C.c.F(u,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cbE.prototype={
$1(d){var w,v,u,t=this,s="[.,]+$",r=d.b,q=r[2]
if(q==null||q==="each")w=1
else{q=q
q.toString
w=A.iT(C.c.W(q))}if(r[2]==="each"){q=r[3]
q.toString
t.a.d=A.bx(C.c.F(q,B.b(s,!1,!1,!1),""))
w=0}else{q=!1
if(w>1){v=r[4]
u=v
u.toString
if(!C.c.j(u,"each")){q=v
q.toString
q=!C.c.j(q,"apiece")}}if(q)w=1}q=B.b("^\\W*(?:and |but )?every\\w+(?: else)? (?:paid|pays)(?! me)",!1,!1,!1)
v=r[0]
v.toString
if(q.b.test(v)){r=r[3]
r.toString
t.a.d=A.bx(C.c.F(r,B.b(s,!1,!1,!1),""))
return}q=B.b("^\\W*(?:and |but )?every",!1,!1,!1)
v=r[0]
v.toString
if(q.b.test(v)){q=r[3]
q.toString
t.a.CW=A.bx(C.c.F(q,B.b(s,!1,!1,!1),""))}q=t.a
v=q.x
r=r[3]
r.toString
q.x=v+w*A.bx(C.c.F(r,B.b(s,!1,!1,!1),""))},
$S:10}
A.cbF.prototype={
$1(d){},
$S:10}
A.cbG.prototype={
$1(d){},
$S:10}
A.cbH.prototype={
$1(d){},
$S:10}
A.cbI.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bx(C.c.F(w,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cbJ.prototype={
$1(d){},
$S:10}
A.cbK.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bx(C.c.F(w,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cbL.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bx(C.c.F(w,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cbM.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bx(C.c.F(w,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cbN.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bx(C.c.F(w,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cbP.prototype={
$1(d){var w=this.a,v=d.b[1]
v.toString
w.d=A.bx(C.c.F(v,B.b("[.,]+$",!1,!1,!1),""))
w.at=!0},
$S:10}
A.cbQ.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bx(C.c.F(w,B.b("[.,]+$",!1,!1,!1),""))},
$S:10}
A.cbR.prototype={
$1(d){var w,v,u,t=d.b[1]
if(t==null)t="half"
w=this.a
v=w.y
u=D.kL.h(0,t)
u.toString
w.y=v/u
w.as=!0},
$S:10}
A.cbS.prototype={
$1(d){var w=this.a,v=d.b[1]
v.toString
w.z=A.iT(C.c.W(v))+1
w.Q=!0},
$S:10}
A.cbT.prototype={
$1(d){var w=this.a
if(w.z===0)w.z=3
w.Q=!0},
$S:10}
A.cbU.prototype={
$1(d){var w,v=d.b,u=v[1]
u.toString
u=C.c.c0(u,B.b("[ ,]+",!1,!1,!1))
w=new B.o(u,new A.cbe(),B.A(u).i("o<1>")).gt(0)
if(w>1){u=B.b("(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)",!1,!1,!1)
v=v[1]
v.toString
v=!u.b.test(v)}else v=!1
if(v)this.a.z=w},
$S:10}
A.cbe.prototype={
$1(d){return!D.eRf.j(0,d)},
$S:3}
A.cbV.prototype={
$1(d){return this.a.Q=!0},
$S:10}
A.cbW.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.z=A.iT(C.c.W(w))},
$S:10}
A.cbX.prototype={
$1(d){return this.a.Q=!0},
$S:10}
A.cbY.prototype={
$1(d){var w,v=this.a
if(v.z===0){w=d.b[1]
w.toString
v.z=A.iT(C.c.W(w))}},
$S:10}
A.cc_.prototype={
$1(d){var w,v=this.a
if(v.z===0){w=d.b[1]
w.toString
v.z=A.iT(C.c.W(w))}},
$S:10}
A.cc0.prototype={
$1(d){var w=this.a,v=w.z
if(!(v>0)){v=d.b[1]
v.toString
v=A.iT(C.c.W(v))+1}return w.z=v},
$S:10}
A.cc1.prototype={
$1(d){var w,v=this.a,u=v.z
if(!(u>0)){u=B.b("\\band\\b(?! (?:i|me)\\b)|,",!1,!1,!1)
w=d.b[0]
w.toString
u=u.b.test(w)?3:2}return v.z=u},
$S:10}
A.cc2.prototype={
$1(d){var w=this.a,v=w.z
if(!(v>0)){v=d.b[1]
v.toString
v=A.iT(C.c.W(v))+1}return w.z=v},
$S:10}
A.cc3.prototype={
$1(d){var w=this.a,v=w.z
return w.z=v>0?v:2},
$S:10}
A.cc4.prototype={
$1(d){var w=this.a,v=w.z
return w.z=v>0?v:3},
$S:10}
A.cc5.prototype={
$1(d){},
$S:10}
A.cc6.prototype={
$1(d){return d.e.c},
$S:z+3}
A.ccb.prototype={
$1(d){return A.jw(this.a,C.h.ar(d,d===C.h.hM(d)?0:2))},
$S:4}
A.aJK.prototype={
$1(d){var w=d.a
if(w!==D.c0)w=w===D.am&&$.jd().j(0,d.c)&&w!==D.a3
else w=!0
return w},
$S:z+0}
A.aJV.prototype={
$1(d){return d.b},
$S:z+4}
A.aJW.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aJX.prototype={
$2(d,e){return d+e.b},
$S:z+24}
A.aKH.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aKI.prototype={
$1(d){return d.a===0},
$S:z+3}
A.aKJ.prototype={
$1(d){var w=d.a,v=this.a.length
return w<v&&w+d.b>v},
$S:z+3}
A.aKj.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:36}
A.aKk.prototype={
$1(d){return d===C.b.gG(this.a)&&!d.e},
$S:2}
A.aKm.prototype={
$1(d){return d.b.test(this.a)},
$S:87}
A.aKn.prototype={
$1(d){return J.dm(this.a.a,new A.aKl(d))},
$S:2}
A.aKl.prototype={
$1(d){return A.Bx(this.a,d)},
$S:2}
A.aKo.prototype={
$1(d){var w=this.a
return C.b.B(B.d(d.c.toLowerCase().split(" "),x.s),w.gb8(w))},
$S:2}
A.aJY.prototype={
$1(d){return A.Bx(d,this.a)},
$S:2}
A.aJZ.prototype={
$1(d){var w=this.a.a
return d.b.test(w)},
$S:87}
A.aK_.prototype={
$1(d){var w,v,u=d.b,t=u[2]
t.toString
w=A.d1(t).a
if(w.length!==1||C.b.gX(w).a!==D.a3){u=u[0]
u.toString
return u}v=C.b.gX(w)
u=u[1]
return B.e(u)+B.e(v.f?C.h.ar(v.d/100,2):v.e)},
$S:0}
A.aK0.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[3])+" "+B.e(w[2])},
$S:0}
A.aK1.prototype={
$1(d){return B.e(d.b[1])+" divided by two"},
$S:0}
A.aKq.prototype={
$1(d){return d>=this.a||!J.cn(this.b,d).e},
$S:18}
A.aKD.prototype={
$1(d){var w=this.a
w.bQ=w.bf=""
return new B.I(this.b,C.j,d)},
$S:1342}
A.aKr.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aKs.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.aKE.prototype={
$1(d){var w=A.d1(d).a,v=B.A(w)
return B.a3(new B.es(new B.o(w,new A.aKF(),v.i("o<1>")),new A.aKG(),v.i("es<1,t>")))},
$S:278}
A.aKF.prototype={
$1(d){return d.a===D.a3},
$S:z+0}
A.aKG.prototype={
$1(d){var w
if(d.f)w=d.d
else{w=d.e
w=(w==null?0:w)*100}return w/100},
$S:z+25}
A.aKv.prototype={
$1(d){return J.cn(this.a,d)},
$S:1343}
A.aKw.prototype={
$1(d){return d.c.toLowerCase()===this.a.b[1].toLowerCase()},
$S:2}
A.aKx.prototype={
$1(d){return d.a===D.a3},
$S:z+0}
A.aKy.prototype={
$2(d,e){return d-Math.abs(J.cn(this.a,e).a)},
$S:19}
A.aKz.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.aKp.prototype={
$1(d){return Math.abs(J.cn(this.a.a,d).a)},
$S:26}
A.aKA.prototype={
$1(d){return d.a===D.a3},
$S:z+0}
A.aKB.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aKC.prototype={
$2(d,e){return d-this.a.$1(e)},
$S:19}
A.aKt.prototype={
$2(d,e){return d+this.a.$1(e)},
$S:19}
A.aKu.prototype={
$2(d,e){return d-this.a.$1(e)},
$S:19}
A.aJL.prototype={
$1(d){return A.Bx(d.b,this.a.eb[d.a])},
$S:28}
A.aJM.prototype={
$1(d){return A.Bx(d,this.a)},
$S:2}
A.aJN.prototype={
$1(d){return A.Bx(d.b,this.a.e5[d.a])},
$S:28}
A.aJO.prototype={
$1(d){return d.e&&d.Q},
$S:2}
A.aJP.prototype={
$1(d){return d.dy},
$S:2}
A.aJQ.prototype={
$1(d){return d.c.length!==0},
$S:2}
A.aJR.prototype={
$1(d){return d.dy},
$S:2}
A.aJS.prototype={
$1(d){return d.a===D.a3},
$S:z+0}
A.aJT.prototype={
$1(d){return A.PB(d,this.a)},
$S:2}
A.aJU.prototype={
$1(d){return A.Bx(d,this.a)},
$S:2}
A.aJJ.prototype={
$1(d){var w
if(d.a===D.am){w=$.jd().j(0,d.c)
w=!w}else w=!1
return w},
$S:z+0}
A.aK3.prototype={
$1(d){return d.a===D.a3},
$S:z+0}
A.aK4.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.a3)if(w!==D.c0)w=w===D.am&&$.jd().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.aK5.prototype={
$1(d){return d.e},
$S:2}
A.aKb.prototype={
$1(d){return d.e},
$S:2}
A.aKc.prototype={
$1(d){return!d.e.c},
$S:z+3}
A.aKd.prototype={
$1(d){return d.e},
$S:2}
A.aKe.prototype={
$1(d){return d.e},
$S:2}
A.aKf.prototype={
$1(d){return d.dy},
$S:2}
A.aK2.prototype={
$1(d){var w,v,u,t,s,r
for(w=B.bl(d,0,x.a),v=J.a0(w.a),w=w.b,u=new B.bR(v,w),t=this.a;u.k();){s=u.c
s=s>=0?new B.c(w+s,v.gu()):B.a5(B.aW())
r=s.b
if(t[s.a]&&!r.e){r.e=!0
r.db=null}}return d},
$S:133}
A.aKg.prototype={
$1(d){return d.e&&d.dy},
$S:2}
A.aKh.prototype={
$1(d){return d.e},
$S:2}
A.aKi.prototype={
$1(d){var w
if(d.e){w=this.a
w=A.PB(d,w.a)||A.PB(d,w.b)}else w=!1
return w},
$S:2}
A.aK6.prototype={
$1(d){return d.a===D.a3},
$S:z+0}
A.aK7.prototype={
$1(d){return d.e&&d.dy},
$S:2}
A.aK8.prototype={
$1(d){return d.a===D.a3},
$S:z+0}
A.aK9.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.a3)if(w!==D.c0)w=w===D.am&&$.jd().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.aKa.prototype={
$1(d){return d.a===D.a3},
$S:z+0}
A.cGT.prototype={
$1(d){return d.a===D.a3},
$S:z+0}
A.aHg.prototype={
$1(d){return d.glO()},
$S:z+4}
A.aHe.prototype={
$1(d){return d>=this.a.b.index},
$S:18}
A.aHf.prototype={
$2(d,e){return d+e.glO().length+1},
$S:z+26}
A.cCN.prototype={
$0(){var w,v,u=this.a,t=u.a,s=this.b
if(t>=s.length)return null
w=D.zL.h(0,s[t])
if(w!=null){t=++u.a
v=t<s.length?D.fG.h(0,s[t]):null
if(v!=null&&v>0&&v<10){++u.a
return w+v}return w}v=D.fG.h(0,s[u.a])
if(v!=null)++u.a
return v},
$S:503}
A.cCM.prototype={
$0(){var w,v,u,t,s,r,q,p=this,o="^(?:hundred|thousand|grand)$",n=p.a,m=n.a,l=p.b,k=!1
if(m+1<l.length)if(l[m]==="a"){k=B.b(o,!0,!1,!1)
w=l[n.a+1]
k=k.b.test(w)}if(k){++n.a
v=1}else v=p.c.$0()
if(v==null){n.a=m
return null}k=p.c
u=0
t=!1
for(;;){if(n.a<l.length){w=B.b(o,!0,!1,!1)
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
$S:503}
A.cGX.prototype={
$2(d,e){var w=this.a,v=w.a
return w.a=B.C(v,d,e)},
$S:190}
A.cGY.prototype={
$1(d){return D.fG.ad(d)||D.zL.ad(d)||d==="hundred"},
$S:3}
A.cE1.prototype={
$1(d){return new A.bD(D.a3,this.a.b,"",d*100,d,!0,!0,0,null,!1,null,!1)},
$S:z+27}
A.cDN.prototype={
$1(d){return d>=0&&d<this.a.length?this.a[d].c:""},
$S:38}
A.cDW.prototype={
$1(d){var w
if(d>=0){w=this.a
w=d<w.length&&w[d].a===D.a3}else w=!1
return w},
$S:18}
A.cDM.prototype={
$1(d){return d.a===D.a3},
$S:z+0}
A.cGV.prototype={
$0(){var w=B.D(x.N,x.e),v=new A.cGW(w)
v.$2("eat =4: coffee, coffees, latte, lattes, cappuccino, espresso, americano, flat white, macchiato, mocha, cold brew, iced coffee, frappuccino, matcha, chai, hot chocolate, cup of tea, cup of coffee, bubble tea, boba, smoothie, milkshake, ice cream, gelato, frozen yogurt, froyo, bagel, muffin, donut, donuts, doughnut, doughnuts, croissant, pastry, pastries, cookie, brownie, slice of cake, scone\neat =9: hotel breakfast, dessert, desserts, starter, starters, appetizer, appetizers, side dish, main course, beer, beers, pint, pints, glass of wine, wine at the bar, cocktail, cocktails, shots, round of drinks, drinks, drink, cider, ciders, aperol, gin and tonic, margarita, margaritas, soft drink, happy hour\neat =6: mulled wine, eggnog, roasted chestnuts, hot toddy\nfun eat =15: christmas market, christmas fair, winter market\neat =13: burger, burgers, cheeseburger, hamburger, pizza, pizzas, slice of pizza, kebab, doner, d\xf6ner, gyros, falafel, shawarma, burrito, burritos, taco, tacos, nachos, quesadilla, hot dog, hot dogs, hotdog, sandwich, sarnie, sarnies, butty, sandwiches, wrap, sub, fries, chips and dip, fish and chips, chicken wings, wings, chicken nuggets, nuggets, ramen, pho, noodles, pad thai, curry, sushi, poke bowl, poke, dumplings, dim sum, tapas, soup, bento, paella, fast food, street food, snack bar, food truck, food court, breakfast, brunch, lunch, canteen, cafeteria, meal deal, pub lunch, work lunch\neat =35: dinner, supper, restaurant, takeaway, takeout, take out, take away, food delivery, steakhouse, steak dinner, sushi place, pizza place, pizzeria, burger place, meal, meal out, eating out, eat out, dining out, dinner out, bistro, diner, date night, room service, italian place, chinese place, indian place, thai place, mexican place, the italian, the chinese, the indian, the thai, a chinese, an indian, chinese food, indian food, thai food, italian food, mexican food, sunday roast, barbecue place, buffet\neat =9: cafe, caf\xe9, coffee shop, coffee place, ice cream parlor, ice cream parlour, ice cream place, tea room, juice bar\neat fun =18: night out, evening out, date night, pub, bar, wine bar, beer garden, brewery, bar tab\neat =10: ate, eaten\nfood =35: food, groceries, grocery, grocery shopping, grocery run, grocery store, supermarket, weekly shop, food shop, food shopping, corner shop, corner store, convenience store, farmers market, farmer's market, market, big shop, shopping for food, bodega, off licence, off license, liquor store, wine shop, deli, greengrocer, greengrocers, fishmonger, produce, food for the week, health food store, organic store\nfood =4: milk, bread, loaf of bread, eggs, egg, butter, cheese, yogurt, yoghurt, cream, flour, sugar, salt, pepper, rice, pasta, spaghetti, cereal, oats, oatmeal, granola, honey, jam, peanut butter, ketchup, mayo, mayonnaise, mustard, olive oil, oil, vinegar, spices, tofu, hummus, tortillas, beans, lentils, tomatoes, tomato, potatoes, onions, onion, garlic, carrots, cucumber, lettuce, salad, spinach, broccoli, mushrooms, peppers, avocado, avocados, corn, zucchini, courgette, eggplant, aubergine, fruit, fruits, veg, veggies, vegetables, apples, apple, bananas, banana, oranges, lemons, limes, berries, strawberries, blueberries, raspberries, grapes, melon, watermelon, pineapple, mango, mangoes, pears, peaches, cherries, nuts, almonds, peanuts, raisins, soda, coke, cola, pepsi, sprite, lemonade, juice, orange juice, apple juice, water, bottled water, bottle of water, sparkling water, energy drink, energy drinks, red bull, monster energy, tea, tea bags, coffee beans, ground coffee, instant coffee, coffee pods, oat milk, almond milk, chocolate, chocolate bar, candy, sweets, gummy bears, gum, chewing gum, chips, crisps, popcorn, pretzels, crackers, cookies, biscuits, snack, snacks, cake, pie, buns, rolls, baguette, frozen pizza, frozen food, ready meal, ready meals, soup cans, protein bar, protein bars, ice cubes, ice, baby corn, maple syrup, dip, salsa\nfood =12: meat, beef, ground beef, mince, chicken, chicken breast, pork, bacon, ham, sausages, sausage, turkey, salmon, tuna, fish, shrimp, prawns, seafood, steaks, steak, wine, bottle of wine, red wine, white wine, prosecco, champagne, vodka, whiskey, whisky, gin, rum, tequila, liquor, booze, alcohol, six pack, case of beer, crate of beer, butcher, butchers, butcher's, bakery, bakers, baker's, baker, birthday cake\ncare =10: shampoo, conditioner, shower gel, body wash, soap, hand soap, toothpaste, toothbrush, tooth brush, floss, dental floss, mouthwash, deodorant, razor, razors, razor blades, shaving cream, shaving foam, aftershave, lotion, body lotion, moisturizer, moisturiser, face cream, hand cream, sunscreen, sun cream, suncream, lip balm, chapstick, cotton pads, cotton buds, q-tips, qtips, tampons, pads, sanitary towels, tissues, kleenex, wet wipes, hair gel, hair spray, hairspray, hair dye, hair ties, hairbrush, comb, tweezers, nail clippers, nail file, nail scissors, toiletries, condoms, hand sanitizer, hand sanitiser, face mask, face wash, cleanser, dry shampoo, bubble bath, bath bomb, makeup remover\ncare =22: makeup, make up, make-up, lipstick, mascara, foundation, concealer, eyeliner, nail polish, nail varnish, perfume, cologne, cosmetics, skincare, skin care, serum, hair straightener, hair dryer, hairdryer, curling iron, electric toothbrush, drugstore, beauty products\nhair care =38: haircut, hair cut, hairdresser, hairdressers, hairdresser's, barber, barbers, barber's, hair salon, salon, highlights, blow dry, beard trim, getting my hair done, hair done\ncare =45: manicure, pedicure, nails done, nails, nail salon, waxing, facial, massage, spa, sauna, tanning, tattoo, piercing, eyebrows, lashes, beauty salon\nclothes =35: shirt, shirts, t-shirt, t-shirts, tshirt, tshirts, tee shirt, polo, blouse, top, tops, tank top, sweater, sweaters, jumper, jumpers, hoodie, hoodies, sweatshirt, cardigan, jeans, pants, trousers, shorts, leggings, sweatpants, joggers, skirt, dress, dresses, suit, blazer, jacket, jackets, coat, raincoat, winter coat, parka, vest, tie, belt, scarf, gloves, hat, cap, beanie, swimsuit, bikini, swim trunks, swimming trunks, pajamas, pyjamas, robe, uniform, clothes, clothing, outfit, new outfit, kids clothes, costume, tuxedo, maternity clothes, work clothes, sportswear\nclothes =14: socks, sock, underwear, boxers, panties, knickers, bra, bras, tights, pantyhose, stockings, dry cleaning, dry cleaner, dry cleaners, dry cleaner's, tailor, alterations\nclothes jewelry =45: handbag, purse, bag, tote bag, wallet, sunglasses, umbrella, backpack, rucksack\nshoes clothes =75: shoes, shoe, sneakers, trainers, boots, ankle boots, snow boots, winter boots, hiking boots, rain boots, work boots, leather boots, cowboy boots, walking boots, riding boots, chelsea boots, sandals, heels, high heels, flip flops, flip-flops, slippers, running shoes, loafers, wellies, shoe repair, cobbler, insoles, shoelaces, hiking boots, football boots, pair of shoes, pair of boots, pair of trainers, pair of sneakers\njewelry clothes gifts =70: watch, necklace, earrings, bracelet, ring, jewelry, jewellery, brooch, cufflinks\ntech =25: phone charger, charger, charging cable, cable, usb cable, hdmi cable, adapter, power bank, powerbank, usb stick, flash drive, memory card, sd card, mouse, mouse pad, mousepad, phone case, screen protector, extension cord, extension lead, power strip, batteries, battery, ink, ink cartridges, printer ink, toner, router, webcam, light bulb smart\ntech =120: headphones, earphones, earbuds, airpods, headset, keyboard, speaker, bluetooth speaker, hard drive, ssd, external drive, monitor, printer, scanner, smartwatch, apple watch, fitness tracker, fitbit, kindle, e-reader, alexa, echo dot, smart plug, projector, soundbar, remote control, graphics card, gpu, electronics, drone, dash cam, dashcam, screen repair, phone repair, phone screen, laptop repair\ntech =750: laptop, laptops, computer, pc, macbook, imac, desktop, tablet, ipad, iphone, phone, smartphone, new phone, samsung galaxy, tv, television, camera\ntech gaming =35: gaming mouse, controller, gamepad\ngaming fun tech =350: playstation, xbox, nintendo switch, nintendo, game console, console, steam deck\ngaming fun =35: video game, video games, computer game, game, games, pc game, steam, skins, v-bucks, robux, dlc, in-app purchase, in app purchase, app store\nmusic fun tech =30: guitar strings, vinyl, record, records, cd, cds, sheet music, drumsticks, guitar picks\nmusic fun hobby =250: guitar, piano, ukulele, violin, drums, synthesizer, microphone, amp\nmusic kids school fun =40: guitar lesson, guitar lessons, piano lesson, piano lessons, music lesson, music lessons, singing lessons, violin lessons, drum lessons\noffice school =8: pen, pens, pencil, pencils, notebook, notebooks, notepad, paper, printer paper, envelopes, stapler, staples, folder, folders, binder, highlighter, highlighters, eraser, ruler, post-its, sticky notes, calculator, planner, calendar, diary, stationery, office supplies, marker, markers, glue stick, scotch tape, photocopies, copies, printing, print shop\nschool office =40: school supplies, textbook, textbooks, tutoring, tutor, language course, online course, course, class, classes, evening class, workshop, seminar, exam fee, school trip, udemy, coursera, school lunch, school books, college books\nschool =900: tuition, tuition fees, school fees, student loan\nbooks fun school =14: kindle book, kindle books, book, books, novel, comic, comics, manga, cookbook, ebook, e-book, audiobook, audiobooks, bookstore, bookshop, puzzle book, crossword book\nbooks fun subs =5: magazine, magazines, newspaper, newspapers, sunday paper, paper this morning, newsstand, newsagent, newsagents\nhome care =9: toilet paper, cleaning stuff, loo roll, toilet roll, paper towels, kitchen roll, paper towel, napkins, dish soap, washing up liquid, dishwasher tablets, dishwasher tabs, dishwasher pods, detergent, laundry detergent, washing powder, fabric softener, bleach, cleaning supplies, cleaning products, cleaner spray, sponges, sponge, trash bags, garbage bags, bin bags, bin liners, foil, tin foil, aluminum foil, cling film, plastic wrap, saran wrap, baking paper, parchment paper, ziploc bags, zip lock bags, freezer bags, broom, mop, bucket, duster, rubber gloves, air freshener, insect spray, bug spray, lightbulb, lightbulbs, matches, lighter fluid, limescale remover, drain cleaner, stain remover, laundry basket, clothes pegs, hangers, coat hangers, ironing board, trash can, bin, household stuff, household items\nhome clothes =8: laundry, laundromat, launderette, laundrette, washing\nkitchen home furniture =22: pan, frying pan, pot, pots, pots and pans, saucepan, plates, plate, bowl, bowls, mug, mugs, cups, glasses set, wine glasses, cutlery, silverware, forks, spoons, knife, knives, kitchen knife, cutting board, chopping board, baking tray, baking tin, corkscrew, can opener, tin opener, bottle opener, tupperware, dishes, crockery, tea towels, dish towels, oven gloves, oven mitts, kitchen scale, kitchen scales, water filter, brita filter, peeler, grater, whisk, colander, rolling pin, lunch box, lunchbox\nkitchen home tech =70: toaster, kettle, blender, mixer, hand mixer, coffee maker, coffee machine, espresso machine, microwave, air fryer, slow cooker, instant pot, rice cooker, waffle iron, sandwich maker, food processor, juicer\nfuel car transit =8000: new car, used car, second hand car, secondhand car, campervan\ntransit fun =900: new bike, used bike, second hand bike, secondhand bike, e-bike, ebike, electric bike\nhome furniture housing =6000: new kitchen, kitchen renovation, bathroom renovation, renovation\njewelry clothes gifts =900: wedding ring, wedding rings, engagement ring\ngov housing =800: tax bill, back taxes\nhome housing tools =300: handyman, plumber, electrician, locksmith, painter, carpenter, roofer, contractor, contractors, builder, builders, plasterer, tiler, invoice\nhome tech furniture =300: vacuum, vacuum cleaner, hoover, washing machine, washer, dryer, tumble dryer, fridge, refrigerator, freezer, dishwasher, oven, stove, iron, fan, heater, space heater, air conditioner, dehumidifier, humidifier, robot vacuum, sewing machine, smoke detector, smoke alarm\nhome housing =80: cleaner, cleaning lady, house cleaning, window cleaner, housekeeper, maid, babysitting supplies\ndecor furniture home =35: light bulb, light bulbs, lightbulb, lightbulbs, bulb, bulbs, houseplant, houseplants, whiteboard, candle, candles, scented candle, vase, picture frame, frame, picture frames, poster, posters, painting, mirror, rug, carpet, curtains, blinds, pillow, pillows, cushion, cushions, blanket, blankets, throw, duvet, comforter, bedding, sheets, bed sheets, pillowcase, pillowcases, towels, towel, bath mat, doormat, shower curtain, tablecloth, lamp, lamps, floor lamp, desk lamp, fairy lights, clock, alarm clock, storage box, storage boxes, basket, decorations, decor, home decor, christmas tree, christmas decorations, christmas lights, wallpaper, coat rack, hooks\nfurniture =280: sofa, couch, armchair, chair, chairs, table, coffee table, dining table, desk, office chair, desk chair, bookshelf, shelf, shelves, bookcase, wardrobe, closet, dresser, chest of drawers, cabinet, nightstand, bedside table, bed, bed frame, mattress, futon, stool, bar stools, tv stand, furniture, cot, crib\ntools home =22: screwdriver, screws, screw, nails and screws, hammer, drill bits, wrench, spanner, pliers, saw, tape measure, ladder, toolbox, sandpaper, paint, paint brushes, paintbrush, paint roller, wall paint, primer, varnish, plaster, filler, silicone, caulk, super glue, superglue, glue, duct tape, gaffer tape, tape, masking tape, wood, lumber, timber, plywood, planks, tiles, tap, faucet, shower head, showerhead, hinges, bolts, wall plugs, padlock, lock, spare key, spare keys, keys cut, key cut, key copy, extension ladder, hardware, tools\ntools home housing =120: drill, power drill, cordless drill, repairs, repair, home repair, boiler repair\ngarden home =18: plant, plants, houseplant, house plant, seeds, soil, potting soil, compost, fertilizer, fertiliser, flower pot, flower pots, plant pot, plant pots, garden hose, hose, watering can, shovel, spade, rake, weed killer, garden center, garden centre, gardening, garden supplies, bulbs, charcoal, bbq coal, lawn seed, grass seed, mulch\ngarden home furniture =200: lawn mower, lawnmower, grill, bbq, barbecue, garden furniture, patio furniture, hedge trimmer, gardener, landscaper, lawn care, parasol\ncrafts hobby fun =14: yarn, wool, fabric, thread, needles, knitting needles, beads, canvas, watercolors, watercolours, acrylics, acrylic paint, paints, crayons, colored pencils, coloured pencils, colouring book, coloring book, sketchbook, craft supplies, art supplies, stickers, glitter, wrapping supplies, clay, embroidery\nhobby fun =45: model kit, model train, model trains, warhammer, miniatures, lego set, trading cards, pokemon cards, collectibles, dice, telescope, pottery class, painting class, cooking class, dance class, dance classes, dance lessons\nfun =16: pool entrance, entrance pool, pool, pool ticket, aquarium ticket, aquarium tickets, movie, movies, movie ticket, movie tickets, movie night, cinema, cinema ticket, cinema tickets, film, films, pictures, theater, theatre, theatre tickets, theater tickets, play tickets, museum, gallery, exhibition, art gallery, zoo, aquarium tickets, theme park, amusement park, water park, fair, funfair, carnival, rides, circus, bowling, mini golf, minigolf, crazy golf, laser tag, escape room, karaoke, arcade, pool hall, billiards, ice skating, ice rink, roller skating, go karting, go-karting, go karts, trampoline park, climbing wall, paintball, swimming pool, comedy club, comedy show, comedy night, sightseeing, guided tour, city tour, boat trip, lottery, lottery ticket, lottery tickets, lotto, scratch card, scratch cards, scratcher, scratchers, casino, poker, betting, bet, board game, board games, card game, puzzle, puzzles, deck of cards, day out\nfun party =60: concert, concerts, concert ticket, concert tickets, gig, festival, festival ticket, festival tickets, show, opera, ballet, musical, event ticket, event tickets, tickets, ticket, club, nightclub, night club, cover charge, club entry, night out, ticketmaster, eventbrite, stubhub, football match, football game, baseball game, basketball game, hockey game, soccer game, match tickets\nparty fun home =20: balloons, party supplies, party decorations, fireworks, sparklers, paper plates, birthday party, halloween costume, halloween\nsport fun =38: gym, gym membership, fitness studio, fitness class, yoga, yoga class, pilates, spin class, personal trainer, swimming, swimming lessons, swim lessons, swimming lesson, climbing, bouldering, tennis, tennis lesson, tennis lessons, tennis court, badminton, squash, golf, green fee, green fees, driving range, football club, soccer club, sports club, martial arts, karate, judo, boxing, ballet class, horse riding, horseback riding, riding lesson, riding lessons, skiing, ski pass, lift pass, ski lift, snowboarding, surfing, surf lesson, surf lessons, race entry, marathon entry, crossfit\nsport fun =30: ball, football, soccer ball, basketball, tennis balls, tennis racket, tennis racquet, golf balls, dumbbells, weights, kettlebell, yoga mat, jump rope, skipping rope, resistance bands, foam roller, swimming goggles, goggles, protein powder, protein, whey, creatine, water bottle, gym bag, skateboard, roller skates, ice skates, skis, snowboard, treadmill, exercise bike, running gear, sports gear, football shirt, jersey\noutdoor sport travel fun =50: tent, sleeping bag, camping stove, camping gear, hiking gear, flashlight, torch, headlamp, cooler, cool box, campsite, camping, campground, fishing rod, fishing gear, fishing license, bait, national park, kayak rental\nbike transit sport car =30: bike, bicycle, bike repair, bike shop, inner tube, bike lock, bike helmet, helmet, bike lights, bike light, bike pump, bike tire, bike tyre, bike chain, bike service, bike tune-up, e-bike, ebike\nfuel car transit =50: gas, gasoline, petrol, diesel, fuel, gas station, petrol station, filling station, service station, filled up, fill up, filled up the car, filled the tank, tank of gas, tank of petrol, full tank, tank, tanked, unleaded, topped up the car, fill-up, refuel, refueled, refuelled, gas for the car, gassed up\nfuel car transit =18: ev charging, charging the car, charging station, car charging, charged the car, supercharger, electric charging, charge point\nparking car fuel transit =6: parking, parking garage, car park, parking meter, parking lot, parked, parking ticket machine, parking space, parking app, multi-storey\ncar fuel transit =12: car wash, toll, tolls, toll road, bridge toll, congestion charge, screenwash, windshield washer fluid, air freshener for the car, vignette, washer fluid, ulez\ncar fuel transit =180: car, mechanic, garage, car repair, car repairs, car service, oil change, tires, tyres, tire, tyre, new tires, new tyres, winter tires, brakes, brake pads, mot, car inspection, inspection, windshield, windscreen, wiper blades, wipers, car battery, motor oil, engine oil, tire change, car part, car parts, car payment, car lease, car loan, car tax, road tax, registration, car registration, dmv, driving lesson, driving lessons, driving test, driver's license, driving licence, tow truck, towing, body shop, jump starter, motorbike, motorcycle\ncar fuel transit gov =50: parking ticket, parking fine, speeding ticket, speeding fine, traffic ticket, fine, parking violation\ninsurance car housing =90: car insurance, auto insurance\ntransit =12: bus, bus ticket, bus fare, bus pass, season ticket, railcard, train ticket, train tickets, train, train fare, subway ticket, subway pass, subway card, subway fare, monthly pass, weekly pass, metro pass, transit pass, metro, metro ticket, metro card, metrocard, tube, underground, tram, tram ticket, light rail, ferry, monthly pass, day pass, travel card, travelcard, oyster, oyster card, oyster top up, rail, railcard, commute, ticket home, e-scooter, scooter, scooter ride, bike rental, bike share, clipper card\ntransit =18: taxi, cab, cab ride, taxi ride, minicab, ride home, ride to the airport, rideshare, car sharing, car share, shuttle, airport shuttle, airport transfer\ntravel transit fun =220: flight, flights, plane ticket, plane tickets, airfare, airline ticket, hotel, hotel room, hostel, motel, bed and breakfast, holiday, vacation, trip, weekend away, weekend trip, cruise, holiday home, vacation rental, resort, rental car, car rental, car hire, hire car, travel insurance, package holiday\ntravel transit fun =40: luggage fee, baggage fee, checked bag, luggage, suitcase, carry-on, travel adapter, travel pillow, visa, passport photos, esim, tourist tax, seat reservation, airport lounge, locker\nkids care =18: diapers, diaper, nappies, wipes, baby wipes, wet wipes, nappy, baby wipes, baby food, baby formula, formula, pacifier, dummy, baby bottle, baby bottles, baby clothes, baby lotion, baby stuff, bib, bibs, baby\nkids =150: stroller, pram, pushchair, buggy, car seat, high chair, baby monitor, baby carrier, daycare, day care, childcare, nursery, kindergarten, preschool, babysitter, nanny, child support, summer camp, after school club, after-school club, playgroup, child minder, childminder\nkids fun =10: soft play, playground\nkids gifts =10: pocket money, allowance for the kids\ntoys kids fun gifts =22: toy, toys, lego, legos, doll, dolls, barbie, teddy, teddy bear, stuffed animal, playmobil, hot wheels, toy car, play-doh, play dough, action figure, nerf gun, kite, bubbles, water gun\npets =25: dog food, cat food, pet food, bird food, bird seed, fish food, goldfish, goldfish food, guppies, guppy, koi, aquarium pump, aquarium filter, water plants, guinea pig, guinea pigs, rabbit food, gerbil, terrarium, horseshoes, horseshoe, hamster food, cat litter, litter, kitty litter, dog treats, cat treats, treats, leash, dog lead, dog leash, collar, dog collar, dog toy, dog toys, cat toy, cat toys, poop bags, poo bags, dog bed, cat tree, scratching post, pet store, pet shop, hay, flea treatment, aquarium, fish tank, pet supplies, dog, cat, puppy, kitten, hamster, rabbit, horse feed, saddle, horse, farrier, hoof trimmer, birdcage\npets health =90: vet, vets, vet's, vet bill, vet visit, veterinarian, dog groomer, dog grooming, groomer, dog walker, dog sitter, dog training, dog school, kennel, kennels, cattery, pet insurance, pet sitter, dog tax, puppy school, worming tablets\nhealth care =14: medicine, medication, meds, prescription, prescriptions, painkillers, pain killers, aspirin, ibuprofen, paracetamol, tylenol, advil, cough syrup, cough drops, throat lozenges, nasal spray, nose spray, eye drops, band-aids, band aids, bandaids, plasters, bandage, bandages, vitamins, vitamin d, supplements, antibiotics, thermometer, cold medicine, allergy pills, hay fever tablets, antihistamines, pills, pharmacy, chemist, chemists, chemist's, first aid kit, pregnancy test, covid test, contact lens solution, ointment, earplugs, inhaler, magnesium\nhealth =80: doctor, doctors, doctor's, doctor's appointment, doctor visit, doctor's visit, gp, hospital, dentist, dentist's, dental, dental cleaning, teeth cleaning, filling at the dentist, crown, orthodontist, braces, copay, co-pay, co pay, therapy, therapist, physical therapy, physio, physiotherapy, physiotherapist, physiotherapist's, chiropractor, dermatologist, optician, optician's, opticians, optometrist, eye exam, eye test, contacts, contact lenses, x-ray, xray, mri, blood test, vaccination, vaccine, flu shot, flu jab, jab, surgery, urgent care, emergency room, ambulance, specialist, hearing aid, acupuncture, osteopath, checkup, check-up, psychologist, crutches, medical bill\nhealth =180: glasses, reading glasses, prescription glasses, new glasses\nsubs =13: subscription, streaming, music streaming, cloud storage, vpn, newspaper subscription, magazine subscription, app subscription, membership, patreon, onlyfans, twitch sub, web hosting, domain\nphone subs housing =25: phone bill, cell phone bill, mobile bill, phone plan, cell phone plan, mobile contract, phone contract, sim card, sim only, prepaid card, phone top up, phone credit, data plan, mobile data, cell phone\nsubs housing tech =40: internet, internet bill, wifi, wi-fi, broadband, cable tv, cable bill, landline\nhousing =900: rent, mortgage, mortgage payment, apartment, flat, security deposit, rental deposit, down payment\npower housing =80: electricity, electricity bill, electric bill, electric, power bill, gas bill, gas and electric, heating, heating bill, heating oil, utilities, utility bill, utility bills\nhousing =80: water bill, council tax, property tax, trash service, garbage collection, tv licence, tv license, service charge, hoa, hoa fee, hoa fees, ground rent, storage unit, moving van, movers, moving boxes, energy bill, bills, sewage, rubbish collection, home security\ninsurance housing =60: insurance, home insurance, house insurance, renters insurance, renter's insurance, contents insurance, life insurance, liability insurance, legal insurance\ninsurance health =120: health insurance, dental insurance, medical insurance\ngifts =30: gift, gifts, present, presents, birthday present, birthday presents, birthday gift, birthday gifts, christmas present, christmas presents, christmas gift, christmas gifts, wedding gift, wedding present, housewarming gift, baby shower gift, gift card, gift cards, gift voucher, voucher, secret santa, stocking stuffers, stocking fillers, leaving present, leaving gift, farewell gift, thank you gift, valentine's gift, mother's day gift, father's day gift, teacher's gift, souvenir, souvenirs, wedding registry\ngifts home =25: flowers, bouquet, bunch of flowers, roses, tulips, florist, florists, flower shop\ngifts =5: birthday card, birthday cards, greeting card, greeting cards, christmas card, christmas cards, gift wrap, wrapping paper, gift bag, postcard, postcards, thank you card\ngifts gov =25: donation, donations, donated, charity, church collection, church, red cross, fundraiser, gofundme, go fund me, homeless guy, homeless person, busker, tithe\nsmoke food fun =10: cigarettes, cigarette, pack of cigarettes, pack of smokes, smokes, cigs, fags, tobacco, rolling papers, rolling tobacco, filters, lighter, vape, vapes, vape juice, e-cigarette, cigar, cigars, hookah, shisha, weed, dispensary, snus, nicotine gum\npost office home =9: stamp, stamps, postage, parcel, package, shipping, shipping costs, post office, sending a package, sending a parcel, mailing a package, courier, returns postage\ngov housing =60: taxes, tax, income tax, tax return, tax advisor, accountant, lawyer, solicitor, attorney, notary, passport, passport renewal, id card, birth certificate, bank fee, bank fees, atm fee, atm fees, atm charge, credit card interest, loan interest, overdraft interest, account fee, overdraft fee, overdraft, atm fee, atm fees, late fee, admin fee, legal fees, interest charge, foreign transaction fee, application fee, court fee, library fine, union dues, credit card fee\nsavings =100: etf, etfs, stocks, shares, crypto, bitcoin, pension, retirement, 401k, ira, roth ira, isa, index fund, gold bar\nfood =11: bbq meat, barbecue meat, charcoal, sourdough, picnic, picnic food, vending machine, trail mix, protein bar, protein bars, energy drink, energy drinks\neat =6: delivery fee, delivery charge, corkage\nhome care =7: toilet cleaner, mouse trap, mouse traps, ant spray, bug spray, fly swatter, fly spray, moth balls, drain cleaner, limescale remover\ncare =30: wig, hair extensions, beard oil\nhealth =140: teeth whitening, filling, root canal, tooth extraction, dental work, retainer, mouth guard, orthodontist\nhealth =25: hospital tv, blood pressure monitor, heating pad\ncar fuel transit =60: roadside assistance, breakdown cover, breakdown service, antifreeze, jump leads, jumper cables, lease payment, car lease, truck stop, headlight bulb\ntravel transit fun =60: excess baggage, seat upgrade, seat reservation, interrail, coach ticket, coach tickets, city pass, travel visa\nfun =18: entrance fee, admission fee, audio guide, audioguide, safari, sunbed, sun lounger, darts, season pass, swimming pool ticket, petting zoo, corn maze, haunted house, wine tasting, brewery tour, cooking class, ghost tour\nsport fun =55: scuba diving, snorkeling, horse riding, riding lesson, sailing, kayak rental, bike tour, paddle board, archery\ntoys fun =25: chess set, playing cards, card game, binoculars\nsubs tech =30: roaming, prepaid sim, antivirus, microsoft office, dating app, domain name, web hosting\ntech =70: doorbell, video doorbell, sat nav, gps, smart plug, smart watch\nhome housing =90: pest control, exterminator, house key, estate agent, letting agent, storage unit, storage locker, skip hire\ngarden home =25: garden centre, garden center, hot tub chemicals, pool chemicals, weed killer, lawn seed, garden waste\nhousing gov =40: union fee, union dues, alimony, child support, student loan payment, loan payment, loan repayment\ngifts =5: tooth fairy\nincome =2200: severance, severance pay, salary, paycheck, pay check, wages, wage, payday, pay day, payroll, pension payment, my pay, pay came in, monthly pay\nincome =250: back pay, bonus, freelance, freelance work, side job, side gig, side hustle, commission, unemployment benefits, child benefit, housing benefit, social security, stipend, scholarship, dividends, dividend, royalties, overtime, tips from work, honorarium, babysitting money\n",!1)
v.$2("food =38: migros, denner, volg, carrefour, biedronka, zabka, \u017cabka, albert heijn, jumbo, mercadona, auchan, monoprix, franprix, billa, ica, esselunga, conad, delhaize, colruyt, tesco, tesco express, tesco extra, sainsbury's, sainsburys, sainsbury, asda, morrisons, waitrose, aldi, lidl, co-op, coop, the co-op, iceland, ocado, spar, budgens, londis, m&s food, m and s food, marks and spencer food, booths, costcutter, nisa, whole foods, trader joe's, trader joes, trader joe, kroger, safeway, publix, wegmans, albertsons, food lion, giant eagle, stop and shop, stop & shop, shoprite, shop rite, h-e-b, heb, heb grocery, meijer, hy-vee, hyvee, winn-dixie, winn dixie, piggly wiggly, sprouts, ralphs, vons, harris teeter, hannaford, winco, winco foods, food 4 less, save-a-lot, aldis, instacart, amazon fresh, fresh direct, gopuff, getir, gorillas, h mart, 99 ranch, loblaws, no frills, sobeys, metro grocery, woolworths, coles, woolies, iga, countdown, dunnes, supervalu, centra, rewe, edeka, penny, netto, kaufland, bjs wholesale, smart and final, grocery outlet, hellofresh, hello fresh, blue apron, gousto, farmfoods, hema, total wine, bevmo, majestic wine\nfood =9: seven_eleven, wawa, sheetz, circle k, quiktrip, buc-ee's, buc-ees, bucees, casey's, greggs bakery\nfood home clothes =75: walmart, wal-mart, target, costco, sam's club, sams club, kmart, big w, bj's\neat =7: starbucks, costa, costa coffee, caffe nero, cafe nero, caff\xe8 nero, nero, pret, pret a manger, dunkin, dunkin donuts, dunkin' donuts, dunkin', tim hortons, tim horton's, tims, peet's, peets, dutch bros, blue bottle, philz, caribou coffee, black sheep coffee, gail's, gails, greggs, krispy kreme, dairy queen, baskin robbins, ben and jerry's scoop shop, cold stone, jamba juice, jamba, einstein bagels, cinnabon, auntie anne's, auntie annes, insomnia cookies, crumbl\neat =14: mcdonald's, mcdonalds, mcdonald, mickey d's, maccies, mcd's, maccas, burger king, wendy's, wendys, kfc, popeyes, chick-fil-a, chick fil a, chickfila, taco bell, chipotle, qdoba, subway, jimmy john's, jimmy johns, jersey mike's, jersey mikes, five_guys, in-n-out, in n out, in and out burger, shake shack, whataburger, sonic, arby's, arbys, jack in the box, hardee's, hardees, carl's jr, carls jr, raising cane's, raising canes, wingstop, zaxby's, culver's, culvers, white castle, panda express, panera, panera bread, sweetgreen, cava, itsu, wasabi, leon, tortilla, burrito bowl, domino's, dominos, pizza hut, papa john's, papa johns, papa john, little caesars, little caesar's, pizza express, pizzaexpress, franco manca, wagamama, wagamamas, nando's, nandos, yo sushi, honest burgers, five below burger\neat =32: uber eats, ubereats, doordash, door dash, grubhub, grub hub, deliveroo, just eat, justeat, postmates, seamless, menulog, wolt, lieferando, foodora, olive garden, applebee's, applebees, chili's, ihop, denny's, dennys, waffle house, cracker barrel, cheesecake factory, the cheesecake factory, texas roadhouse, outback, outback steakhouse, red lobster, buffalo wild wings, bdubs, red robin, tgi fridays, tgi friday's, hooters, zizzi, prezzo, ask italian, bella italia, dishoom, toby carvery, harvester, wetherspoons, wetherspoon, spoons, wetherspoon's, benihana, pf chang's, pf changs, hard rock cafe, vapiano\ncare =22: boots, superdrug, cvs, walgreens, walgreen's, rite aid, duane reade, sephora, ulta, lush, bath and body works, bath & body works, the body shop, body shop, glossier, dm, rossmann, savers, space nk, dollar shave club, harry's, l'occitane, mac cosmetics\nclothes =50: h&m, h and m, h & m, hm, zara, primark, uniqlo, gap, the gap, old navy, forever_21, tk maxx, tkmaxx, tj maxx, tjmaxx, t.j. maxx, marshalls, ross, burlington, nordstrom, nordstrom rack, macy's, macys, bloomingdale's, kohl's, kohls, jcpenney, jc penney, banana republic, j crew, j. crew, urban outfitters, anthropologie, asos, shein, boohoo, next, new look, topshop, river island, marks and spencer, marks & spencer, m&s, m and s, matalan, peacocks, monki, cos, mango store, bershka, pull and bear, pull & bear, weekday, levi's, levis, lululemon, victoria's secret, victorias secret, abercrombie, hollister, american eagle, patagonia, north face, the north face, tommy hilfiger, ralph lauren, calvin klein, vinted, depop, poshmark, thredup, thrift store, thrift shop, charity shop, goodwill, second hand shop, carhartt, zalando, c&a, debenhams, john lewis fashion, burberry, gucci, prada, everlane, aritzia, zappos clothing\nshoes clothes =75: foot locker, footlocker, clarks, schuh, dr martens, doc martens, dsw, vans, converse, birkenstock, crocs, timberland, zappos, office shoes, famous footwear\nsport clothes fun =60: nike, adidas, puma, under armour, gymshark, decathlon, sports direct, jd sports, dick's sporting goods, dicks sporting goods, dick's, academy sports, rei, go outdoors, foot asylum, intersport\ntech =90: best buy, currys, curry's, apple store, the apple store, micro center, microcenter, newegg, gamestop electronics, mediamarkt, media markt, saturn, jb hi-fi, b and h, radio shack, samsung, dell, logitech, anker, belkin, bose, sonos\ngaming fun tech =45: gamestop, game stop, playstation store, xbox live, xbox game pass, game pass, playstation plus, ps plus, nintendo online, epic games, blizzard, riot games, nintendo eshop, eshop\nhome furniture =35: homegoods, home goods, home bargains, b&m, b and m, dunelm, wilko, the range, robert dyas, homebase, lakeland, container store, the container store, bed bath and beyond, bed bath & beyond, tiger, flying tiger, big lots, crate and barrel, crate & barrel, williams sonoma, sur la table, tupperware party\nhome food =12: dollar_tree, dollar_general, family_dollar, dollar_store, poundland, poundstretcher, poundworld, pound_shop, five_below, ninety-nine_cent_store, action, tedi\nfurniture home =90: ikea, wayfair, west elm, pottery barn, made.com, dfs, habitat, cb2, article furniture, ashley furniture, rooms to go, john lewis, oak furnitureland, sofology, maisons du monde, laura ashley, mattress firm, casper\ntools home garden =45: home depot, the home depot, lowe's, lowes, ace hardware, b&q, b and q, screwfix, toolstation, wickes, menards, harbor freight, true value, bunnings, hardware store, diy store, travis perkins, sherwin williams\ncrafts hobby fun =22: michaels, michael's, hobby lobby, joann, jo-ann, joann fabrics, hobbycraft, blick, the works\noffice school =22: staples store, office depot, office max, ryman, rymans, wh smith, whsmith, kinko's, fedex office, paperchase\nbooks fun school =18: barnes and noble, barnes & noble, waterstones, blackwell's, foyles, half price books, audible credit, thriftbooks\nfuel car transit =48: shell, bp, esso, exxon, exxonmobil, exxon mobil, mobil, chevron, texaco, sunoco, arco, valero, marathon, conoco, phillips 66, citgo, gulf, sinclair, speedway, love's, pilot, total energies, jet, aral, tesla supercharger, gridserve, instavolt, pod point, chargepoint, electrify america, electrify, ionity, evgo, murphy usa\ncar =60: autozone, auto zone, advance auto parts, advance auto, o'reilly, o'reilly's, oreilly auto parts, napa, pep boys, jiffy lube, midas, halfords, kwik fit, kwikfit, discount tire, firestone, goodyear, valvoline, safelite, carglass, autoglass, euro car parts, aaa, the aa, rac\ntransit =16: sbb, sncf, trenitalia, renfe, eurostar, uber, lyft, bolt, ola, free now, freenow, curb, via, waymo, addison lee, zipcar, lime, bird scooter, citi bike, citibike, santander bike, tfl, mta, bart, caltrain, amtrak, greyhound, megabus, flixbus, national express, trainline, the trainline, national rail, lner, gwr, avanti, eurostar, northern rail, scotrail, septa, wmata, metro north, lirr, nj transit, translink, stagecoach, first bus, arriva, gett, blablacar, deutsche bahn\ntravel transit fun =190: airbnb, cabin, air bnb, booking.com, booking dot com, expedia, hotels.com, vrbo, hostelworld, marriott, hilton, hyatt, holiday inn, best western, premier inn, travelodge, ibis, motel_6, super_8, days inn, hampton inn, four seasons, ryanair, easyjet, easy jet, british airways, jet2, wizz air, delta, united airlines, united, american airlines, southwest, southwest airlines, jetblue, jet blue, spirit airlines, frontier airlines, alaska airlines, lufthansa, air canada, qantas, emirates, klm, air france, hertz, enterprise, avis, budget rental, sixt, europcar, turo, kayak, skyscanner, tui, center parcs, butlins\nkids clothes =35: carter's, carters, oshkosh, buy buy baby, mothercare, mamas and papas, the children's place, gymboree\ntoys kids fun gifts =30: toys r us, smyths, smyths toys, the entertainer, hamleys, build-a-bear, build a bear, lego store, disney store\npets =40: petsmart, pet smart, petco, chewy, pets at home, petco grooming, barkbox, bark box, butternut box, pet supplies plus, jollyes, zooplus\nhealth =30: cvs pharmacy, walgreens pharmacy, boots pharmacy, lloyds pharmacy, specsavers, vision express, lenscrafters, warby parker, bupa, kaiser, kaiser permanente, cvs minute clinic, gnc, holland and barrett, holland & barrett, vitamin shoppe, betterhelp, better help, nhs, labcorp, quest diagnostics\nsubs fun =13: netflix, spotify, disney plus, disney+, disney, hulu, hbo, hbo max, max subscription, amazon prime, prime video, prime, prime membership, apple music, apple tv, apple tv plus, apple tv+, apple one, icloud, i cloud, icloud storage, google one, google storage, google drive, dropbox, youtube premium, youtube tv, youtube music, youtube, paramount plus, paramount+, peacock, espn plus, espn+, sling, crunchyroll, now tv, sky, dazn, audible, kindle unlimited, tidal, deezer, soundcloud, pandora, siriusxm, sirius xm, sirius, new york times, ny times, nyt, the times, wall street journal, washington post, the guardian, the economist, economist, substack, medium, chatgpt, chat gpt, claude, openai, midjourney, github, adobe, photoshop, creative cloud, microsoft 365, office 365, canva, notion, linkedin premium, tinder, bumble, hinge, duolingo, headspace, calm, strava, nordvpn, expressvpn, onepassword, twitch, britbox, starz, showtime, mubi, itunes, evernote, grammarly, zoom\nsport fun =38: planet fitness, puregym, pure gym, la fitness, equinox, orangetheory, orange theory, 24_hour_fitness, gold's gym, golds gym, anytime fitness, the gym group, david lloyd, virgin active, ymca, the y, lifetime fitness, crunch fitness, crunch, peloton, soulcycle, classpass, fitness first, mcfit\nphone subs housing =45: verizon, at&t, att, at and t, t-mobile, t mobile, tmobile, sprint, mint mobile, cricket wireless, cricket, metro pcs, boost mobile, google fi, visible, vodafone, o2, ee, three_mobile, giffgaff, giff gaff, sky mobile, tesco mobile, lebara, voxi, smarty, telstra, optus, rogers, bell canada\nsubs housing tech =55: comcast, xfinity, spectrum, cox, virgin media, bt, talktalk, talk talk, plusnet, hyperoptic, community fibre, fios, verizon fios, centurylink, directv, dish network\nhousing =90: british gas, octopus energy, octopus, edf, eon, e.on, scottish power, ovo, ovo energy, bulb, thames water, severn trent, con ed, coned, con edison, pg&e, pge, pg and e, duke energy, national grid, dominion energy, southern california edison, public storage, u-haul, uhaul, tv licensing\ninsurance car housing =95: geico, state farm, progressive, allstate, liberty mutual, farmers insurance, usaa, nationwide, direct line, aviva, admiral, churchill, axa, lemonade insurance, esurance, allianz\ninsurance health =150: blue cross, blue cross blue shield, aetna, cigna, united healthcare, humana\npost office home =12: ups, usps, fedex, fed ex, dhl, royal mail, evri, hermes, dpd, parcelforce, the ups store\ngifts gov =30: unicef, oxfam, salvation army, red cross, british heart foundation, cancer research, doctors without borders, wwf, greenpeace, save the children, wikipedia\ngifts =25: hallmark, card factory, clintons, moonpig, 1-800-flowers, interflora, bloom and wild, bloom & wild, etsy, yankee candle, not on the high street, funky pigeon, patch plants\nfun =16: amc, regal, regal cinemas, cineworld, odeon, vue, vue cinema, imax, cinemark, alamo drafthouse, everyman, dave and buster's, dave & buster's, dave and busters, topgolf, top golf, chuck e cheese, disneyland, disney world, legoland, six flags, universal studios, seaworld, alton towers, thorpe park, madame tussauds, national trust, tate modern, live nation, fandango, seatgeek, seat geek\nsavings =100: vanguard, fidelity, robinhood, charles schwab, schwab, coinbase, trading_212, etoro, trade republic, freetrade, hargreaves lansdown, moneybox, acorns, wealthfront, betterment, scalable capital\n? =30: amazon, ebay, e-bay, facebook marketplace, craigslist, gumtree, temu, aliexpress, ali express, wish, argos, paypal purchase, klarna, qvc, groupon, selfridges, harrods, john lewis partnership, department store, mall, shopping mall, shopping centre, shopping center, online, flea market, car boot sale, yard sale, garage sale, shopping, stuff, things, bits and pieces, bits and bobs, misc, miscellaneous\n",!0)
return w},
$S:z+28}
A.cGW.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j
for(w=C.c.W(d).split("\n"),v=w.length,u=this.a,t=x.s,s=0;s<w.length;w.length===v||(0,B.p)(w),++s){r=w[s]
q=C.c.bq(r,":")
p=C.c.R(r,0,q).split("=")
o=B.d([],t)
for(n=C.c.W(p[0]).split(" "),m=n.length,l=0;l<m;++l){k=n[l]
if(k!=="?")o.push(k)}j=new A.p6(o,B.cI(C.c.W(p[1])),e)
for(o=C.c.a8(r,q+1).split(","),n=o.length,l=0;l<n;++l){m=C.c.W(o[l])
if(m.length!==0)u.cL(m,new A.cGU(j))}}},
$S:472}
A.cGU.prototype={
$0(){return this.a},
$S:z+29}
A.cGN.prototype={
$2(d,e){return C.c.b6(" ",e).gt(0)+1>d?C.c.b6(" ",e).gt(0)+1:d},
$S:172};(function installTearOffs(){var w=a._static_1,v=a._instance_1u
w(A,"dn4","e6G",30)
w(A,"eoo","elI",6)
v(A.H0.prototype,"gHW","d1",23)
w(A,"eoq","ef0",6)
w(A,"eop","eeZ",31)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(B.iZ,[A.cGg,A.cGI,A.cGn,A.cGG,A.cGE,A.cGF,A.cAG,A.cAL,A.cAQ,A.cyP,A.cAx,A.cAP,A.cGK,A.cGL,A.cGM,A.aIl,A.aIx,A.aIy,A.aIz,A.aIo,A.aIp,A.aIq,A.aIr,A.aIs,A.aIt,A.aIv,A.aIw,A.aIu,A.aIm,A.aIn,A.cGO,A.cGP,A.cGQ,A.cGR,A.cGS,A.aII,A.aIJ,A.aIP,A.aIK,A.aIL,A.aIM,A.aIN,A.aIO,A.aIF,A.aIG,A.aIH,A.aIC,A.aID,A.c9o,A.c9m,A.c9n,A.c9p,A.c9i,A.c9j,A.c9h,A.c9f,A.c9k,A.c9l,A.c9g,A.caa,A.cab,A.ca_,A.ca0,A.ca4,A.ca6,A.c84,A.c85,A.cad,A.cae,A.caf,A.cag,A.cah,A.c6W,A.c6X,A.c8c,A.c87,A.c88,A.c89,A.c8a,A.c8b,A.c8K,A.c98,A.c99,A.c97,A.c9d,A.c9e,A.c8x,A.c8q,A.c8r,A.c8G,A.c8I,A.c7W,A.c7V,A.c7U,A.c7d,A.c7e,A.c7f,A.c7q,A.c7r,A.c7s,A.c7t,A.c7v,A.c7c,A.c7u,A.c7w,A.c8X,A.c8Y,A.c8Z,A.c9_,A.c7_,A.c70,A.c71,A.c73,A.c74,A.c86,A.c9C,A.c9D,A.c9E,A.c9r,A.c9s,A.c9A,A.c9B,A.c9u,A.c9v,A.c9w,A.c9x,A.c9y,A.c9z,A.c9q,A.c7b,A.c7F,A.c7G,A.c7H,A.c7M,A.c7N,A.c7O,A.c7P,A.c7Q,A.c9I,A.c9J,A.c8V,A.c9V,A.c9W,A.c9Y,A.c9K,A.c9L,A.c9M,A.c9N,A.c9O,A.bHy,A.bGX,A.bGY,A.bH_,A.bHc,A.bHd,A.bHe,A.bHp,A.bHq,A.bHr,A.bHs,A.bHt,A.bHu,A.bHv,A.bHw,A.bHf,A.bGV,A.bGz,A.bGA,A.bGB,A.bGL,A.bGM,A.bGN,A.bGO,A.bGP,A.bGQ,A.bGR,A.bH8,A.bH9,A.bJR,A.bJS,A.bK2,A.bKa,A.bKi,A.bKk,A.bKb,A.bKc,A.bKj,A.bKd,A.bKe,A.bKf,A.bKg,A.bJT,A.bJU,A.bJV,A.bJW,A.bJX,A.bJY,A.bJZ,A.bK_,A.bK0,A.bK1,A.bK3,A.bK4,A.bK5,A.bK6,A.bK7,A.bK8,A.bK9,A.bKM,A.bKC,A.bKD,A.bKB,A.bKG,A.bKH,A.bKA,A.bKz,A.bJP,A.bJy,A.bJz,A.bJA,A.bJH,A.bJI,A.bJJ,A.bJK,A.bJL,A.bJN,A.bJO,A.bJB,A.bJC,A.bJD,A.bJE,A.bJF,A.bJG,A.bKl,A.bKm,A.bKn,A.bKr,A.bKs,A.bKt,A.bKu,A.bKv,A.bKw,A.bKx,A.bKy,A.bKp,A.bKq,A.bL4,A.bL5,A.bKR,A.bKQ,A.bKP,A.bKO,A.bL0,A.bKN,A.aJz,A.aJA,A.aJG,A.aJr,A.aJq,A.aJB,A.aJC,A.aJv,A.aJH,A.aJI,A.aJE,A.aJD,A.aJw,A.aJx,A.aJy,A.aJo,A.aJp,A.bWy,A.bWz,A.bWA,A.bWL,A.bWW,A.bX6,A.bXh,A.bXi,A.bXj,A.bXk,A.bXl,A.bWB,A.bWC,A.bWD,A.bWE,A.bWF,A.bWG,A.bWH,A.bWI,A.bWJ,A.bWK,A.bWM,A.bWN,A.bWO,A.bWP,A.bWQ,A.bWR,A.bWS,A.bWT,A.bWU,A.bWV,A.bWX,A.bWY,A.bWZ,A.bX_,A.bX0,A.bX1,A.bX2,A.bX3,A.bX4,A.bX5,A.bX7,A.bX8,A.bX9,A.bXa,A.bXb,A.bXc,A.bXd,A.bXe,A.bXf,A.bXg,A.bWw,A.bWx,A.bWs,A.bXm,A.bXn,A.bWt,A.bWu,A.bYG,A.c0N,A.c0v,A.c1I,A.c1H,A.c0O,A.c0P,A.c0Q,A.c0R,A.c0S,A.c0T,A.c0U,A.c14,A.c1f,A.c1q,A.c1B,A.c1C,A.c1D,A.c1E,A.c1F,A.c0V,A.c0W,A.c0X,A.c0Y,A.c0Z,A.c1_,A.c10,A.c11,A.c12,A.c13,A.c15,A.c16,A.c17,A.c18,A.c19,A.c1a,A.c1b,A.c1c,A.c1d,A.c1e,A.c1g,A.c1h,A.c1i,A.c1j,A.c1k,A.c1l,A.c1m,A.c1n,A.c1o,A.c1p,A.c1r,A.c1s,A.c1t,A.c1u,A.c1v,A.c1w,A.c1x,A.c1y,A.c1z,A.c1A,A.c0L,A.c0w,A.c0x,A.c0y,A.c0A,A.c0B,A.c0C,A.c0D,A.c0I,A.c0J,A.c0E,A.c0F,A.c0G,A.c0H,A.c2n,A.c2w,A.c2x,A.c1N,A.c28,A.c1Q,A.c1R,A.c20,A.c1O,A.c21,A.c22,A.c23,A.c24,A.c25,A.c26,A.c29,A.c27,A.c1T,A.c1U,A.c1V,A.c1W,A.c1X,A.c1Y,A.c1Z,A.c2_,A.c2B,A.c2C,A.c2z,A.c2A,A.c2s,A.c2t,A.c2u,A.c2v,A.c2b,A.c2c,A.c2d,A.c2o,A.c2p,A.c2q,A.c2r,A.c2l,A.c2m,A.c2k,A.c2j,A.c2f,A.c2e,A.c2i,A.c2g,A.c2h,A.ccc,A.ccd,A.cbf,A.cbg,A.cbh,A.cbs,A.cbD,A.cbO,A.cbZ,A.cc7,A.cc8,A.cc9,A.cca,A.cbi,A.cbj,A.cbk,A.cbl,A.cbm,A.cbn,A.cbo,A.cbp,A.cbq,A.cbr,A.cbt,A.cbu,A.cbv,A.cbw,A.cbx,A.cby,A.cbz,A.cbA,A.cbB,A.cbC,A.cbE,A.cbF,A.cbG,A.cbH,A.cbI,A.cbJ,A.cbK,A.cbL,A.cbM,A.cbN,A.cbP,A.cbQ,A.cbR,A.cbS,A.cbT,A.cbU,A.cbe,A.cbV,A.cbW,A.cbX,A.cbY,A.cc_,A.cc0,A.cc1,A.cc2,A.cc3,A.cc4,A.cc5,A.cc6,A.ccb,A.aJK,A.aJV,A.aJW,A.aKH,A.aKI,A.aKJ,A.aKk,A.aKm,A.aKn,A.aKl,A.aKo,A.aJY,A.aJZ,A.aK_,A.aK0,A.aK1,A.aKq,A.aKD,A.aKr,A.aKs,A.aKE,A.aKF,A.aKG,A.aKv,A.aKw,A.aKx,A.aKz,A.aKp,A.aKA,A.aKB,A.aJL,A.aJM,A.aJN,A.aJO,A.aJP,A.aJQ,A.aJR,A.aJS,A.aJT,A.aJU,A.aJJ,A.aK3,A.aK4,A.aK5,A.aKb,A.aKc,A.aKd,A.aKe,A.aKf,A.aK2,A.aKg,A.aKh,A.aKi,A.aK6,A.aK7,A.aK8,A.aK9,A.aKa,A.cGT,A.aHg,A.aHe,A.cGY,A.cE1,A.cDN,A.cDW,A.cDM])
w(B.ls,[A.cGH,A.cGh,A.cGi,A.cGj,A.cGu,A.cGx,A.cGy,A.cGz,A.cGA,A.cGB,A.cGC,A.cGD,A.cGk,A.cGl,A.cGm,A.cGo,A.cGp,A.cGq,A.cGr,A.cGs,A.cGt,A.cGv,A.cGw,A.cAW,A.cz1,A.cz2,A.cz3,A.cze,A.czp,A.czA,A.czL,A.czW,A.cA6,A.cAh,A.cAr,A.cz4,A.cyO,A.cz5,A.cz6,A.cyN,A.cAs,A.cz7,A.cz8,A.cz9,A.aIB,A.aIE,A.ca7,A.c8e,A.c8f,A.c8g,A.c8i,A.c8j,A.c8k,A.c8l,A.c8M,A.c9a,A.c9b,A.c9c,A.c8y,A.c8z,A.c8t,A.c8v,A.c8w,A.c8A,A.c8B,A.c8C,A.c7X,A.c7Y,A.c7Z,A.c8_,A.c9t,A.bGW,A.bGZ,A.bH0,A.bJQ,A.bKh,A.bKE,A.bKF,A.bKI,A.bKJ,A.bKK,A.bKL,A.bJM,A.bKo,A.bL3,A.bKS,A.bKT,A.bKU,A.bKW,A.bKX,A.bKY,A.bKZ,A.bL_,A.bL1,A.bL2,A.bKV,A.aJu,A.aJs,A.aJF,A.c1G,A.c0M,A.c0K,A.c0z,A.c2y,A.c1S,A.c1P,A.aJX,A.aKj,A.aKy,A.aKC,A.aKt,A.aKu,A.aHf,A.cGX,A.cGW,A.cGN])
w(B.aw,[A.qp,A.Et,A.aIk,A.aIA,A.asc,A.kF,A.zO,A.cbd,A.bD,A.qn,A.p6])
w(B.mY,[A.ctU,A.aJt,A.c2a,A.cCN,A.cCM,A.cGV,A.cGU])
v(A.H0,E.qC)
v(A.PA,E.pD)
v(A.tq,B.wJ)})()
B.uw(b.typeUniverse,JSON.parse('{"H0":{"qC":[]},"PA":{"pD":[]}}'))
var y={c:"[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))",a:"^\\W*(?:my )?[a-z]+ (?:paid|gave|sent) me (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back)? for (?:the |my )?([a-z][a-z' -]*?)\\W*$"}
var x=(function rtii(){var w=B.a4
return{l:w("Y<j,j>"),I:w("Y<j,k>"),M:w("a2<j>"),F:w("bD"),e:w("p6"),U:w("F<bD>"),k:w("F<qp>"),g:w("F<z<bD>>"),R:w("F<aP>"),O:w("F<cp>"),w:w("F<+(cZ,j)>"),o:w("F<+(j,cp)>"),m:w("F<+(j,k)>"),c:w("F<+(t,z<k>)>"),f:w("F<+(k,j)>"),A:w("F<+(k,k,aP)>"),s:w("F<j>"),u:w("F<r>"),t:w("F<k>"),q:w("F<j?>"),B:w("qC"),v:w("bN<j,wM>"),C:w("ar<j,j>"),X:w("i9<j>"),a:w("aP"),d:w("cL"),N:w("j"),i:w("o<aP>"),p:w("o<cp>"),D:w("iz<j>"),V:w("t"),S:w("k"),T:w("j?"),H:w("ev")}})();(function constants(){var w=a.makeConstList
D.am=new A.tq(0,"word")
D.aou=new A.bD(D.am,"","same_category",0,null,!1,!1,0,null,!1,null,!1)
D.c0=new A.tq(2,"sep")
D.Gv=new A.bD(D.c0,",",",",0,null,!1,!1,0,null,!1,null,!1)
D.vf=new A.bD(D.am,"the","the",0,null,!1,!1,0,null,!1,null,!1)
D.Gw=new A.bD(D.am,"two","two",0,null,!1,!1,0,null,!1,null,!1)
D.aow=new A.bD(D.am,"that","that",0,null,!1,!1,0,null,!1,null,!1)
D.fz=new A.tq(3,"fix")
D.aox=new A.bD(D.fz,"not","!!",0,null,!1,!1,0,null,!1,null,!1)
D.Gx=new A.bD(D.am,"one","one",0,null,!1,!1,0,null,!1,null,!1)
D.aoy=new A.bD(D.am,"everything","everything",0,null,!1,!1,0,null,!1,null,!1)
D.Gy=new A.bD(D.am,"except","except",0,null,!1,!1,0,null,!1,null,!1)
D.aoz=new A.bD(D.am,"of","of",0,null,!1,!1,0,null,!1,null,!1)
D.a3=new A.tq(1,"num")
D.e_=new A.tq(4,"date")
D.j4=new A.tq(5,"rhythm")
D.yG=new A.tq(6,"pot")
D.e0=new A.tq(7,"cat")
D.cSz=w(["konto","giro","account","checking","current account","bank"],x.s)
D.cPE=w(["checking account","checkings account","checking","checkings","chequing account","chequing","current account","bank account","main account","normal account","regular account","debit card","debit","bank","the bank","account","current"],x.s)
D.eKt=new B.aJ("account_balance_rounded",D.cSz,D.cPE)
D.d5b=w(["bargeld","bar","cash","wallet"],x.s)
D.cFE=w(["cash","wallet","cash wallet","in hand"],x.s)
D.eLB=new B.aJ("mdi_cash",D.d5b,D.cFE)
D.d7y=w(["tagesgeld","spar","saving","rainy","notgroschen"],x.s)
D.cYx=w(["savings account","saving account","saving accounts","savings","savings pot","saving","my savings","high yield savings","high-yield savings","high yield savings account"],x.s)
D.eL7=new B.aJ("",D.d7y,D.cYx)
D.d4P=w(["paypal","pay pal","paypal account","pay pal account"],x.s)
D.eKl=new B.aJ("",K.my,D.d4P)
D.cCB=w(["kredit","credit","visa","mastercard","amex"],x.s)
D.cxv=w(["credit card","credit","visa","visa card","mastercard","amex","american express"],x.s)
D.eL0=new B.aJ("",D.cCB,D.cxv)
D.dkp=w(["depot","broker","stock","aktien","invest","trade","etf"],x.s)
D.d_n=w(["brokerage account","brokerage","broker","investment account","investments","stocks","portfolio","stock account","depot","investing account"],x.s)
D.eLg=new B.aJ("",D.dkp,D.d_n)
D.cCS=w([D.eKt,D.eLB,D.eL7,D.eKl,D.eL0,D.eLg],B.a4("F<+(j,z<j>,z<j>)>"))
D.aov=new A.bD(D.am,"last","last",0,null,!1,!1,0,null,!1,null,!1)
D.cM7=w([D.vf,D.aov,D.Gw],x.U)
D.ct=w([],x.U)
D.Pt=w(["first","second","third","fourth"],x.s)
D.aoA=new A.bD(D.am,"both","both",0,null,!1,!1,0,null,!1,null,!1)
D.djT=w([D.aoA],x.U)
D.dUs={half:0,third:1,quarter:2,fifth:3}
D.kL=new B.Y(D.dUs,[2,3,4,5],x.I)
D.dXE={"wall?[\\s-]mart|wal[\\s-]mart|wallmart|warm\\s?art|all\\s?mart":0,"trader\\s+(?:joes|jose|joe|jo's|joseph)|trade\\s+or\\s+joe'?s|traitor\\s+joe'?s":1,"cost\\s?co|costa\\s+co|cosco|cost\\s+go":2,"star\\s+(?:bucks|bux|box|books)|starbux|starbacks":3,"(?:mc|mac|mick|make)\\s+(?:donald'?s?|donnells?)|macdonald'?s?|mick\\s?d'?s":4,"wall?\\s+(?:greens?|grins?)|walgreen|wallgreens":5,"tess?\\s+co|tescos|test\\s+co|tesko":6,"al\\s?di|all\\s+d|all\\s+dee|aldy|old\\s+e|oldie|audi\\s+store":7,"sains?\\s+(?:berr?y'?s?|berries|burys?)|sainsberr?ys?|sands?\\s?burys?":8,"net\\s?(?:flicks|flix|fix|flex)(?<!netflix)":9,"spot\\s+(?:if\\s+(?:i|y|eye)|a\\s+fy|ify|of\\s+i|fi)|sporty\\s?fy|spotifi":10,"(?:i|eye|ai)\\s+(?:key\\s?a|kea|kia|kiya)|ik[iy]ea?|ikeya|akia":11,"home\\s+(?:depo|deepo|dee\\s?po|deport)|homedepot":12,"chick[\\s-]?(?:fill?[ae]t?|fil|full|flay|for\\s+lay|phil)(?:[\\s-](?:a|et|la|lay))?|chic\\s+fil\\s+a":13,"chip\\s?(?:oatley|oltay|poultry|ole?y|otle)|chipoltay|chipolte|chi\\s?potle(?<!chipotle)":14,"five\\s+(?:guise|gize|guy|guides)|5\\s+guys":15,"dunk\\s+in(?:'?\\s+donuts)?|duncan(?:\\s+donuts)":16,"whole\\s+food|hole\\s+foods?|wholefoods":17,"tee?\\s?j\\s?ma(?:x|xx|cks)|tj\\s+max":18,"best\\s+(?:by|bye)":19,"safe\\s+way":20,"(?:pub\\s?licks|public\\s?s|pub\\s+lix)":21,"weg\\s?(?:mens|man)s?(?<!wegmans)":22,"door\\s+(?:dash|dashed)":23,"(?:deliver|deliber)\\s+roo|delivery\\s?roo":24,"(?:pre\\s?mark|prime\\s?ark|pry\\s?mark)":25,"(?:h|age)\\s+(?:and|n|&)\\s+m":26,"wait\\s+rose|weight\\s?rose":27,"more(?:is|\\s+is)\\s?ons?|morrison|morisons":28,"greg'?s|gregs|greggs'":29,"(?:c|see)\\s+v\\s+s":30,"cofee|coffe|coffie|cofffee|kofi":31,"restaraunt|restaurante?|resturant|restarant":32,"grocerys|grocerie|grossery|groseries":33,"a\\.\\s?t\\.\\s?m\\.?|a\\s+t\\s+m":34}
D.dLT=new B.Y(D.dXE,["Walmart","Trader Joe's","Costco","Starbucks","McDonald's","Walgreens","Tesco","Aldi","Sainsbury's","Netflix","Spotify","IKEA","Home Depot","Chick-fil-A","Chipotle","Five Guys","Dunkin","Whole Foods","TJ Maxx","Best Buy","Safeway","Publix","Wegmans","DoorDash","Deliveroo","Primark","H&M","Waitrose","Morrisons","Greggs","CVS","coffee","restaurant","groceries","ATM"],x.l)
D.dTF={zero:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,seventeen:17,eighteen:18,nineteen:19}
D.fG=new B.Y(D.dTF,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19],x.I)
D.dVH={"(?:7|seven)[\\s-]*(?:11|eleven)":0,"(?:5|five)\\s+guys?":1,"(?:5|five)\\s+below":2,"forever\\s+(?:21|twenty[\\s-]*one)":3,"motel\\s+(?:6|six)":4,"super\\s+(?:8|eight)":5,"(?:24|twenty[\\s-]*four)\\s+hour\\s+fitness":6,"trading\\s+(?:212|two\\s+one\\s+two)":7,"dollar\\s+tree":8,"dollar\\s+general":9,"family\\s+dollar":10,"dollar\\s+(?:store|shop)":11,"(?:pound|\xa31|1\\s+pound|one\\s+pound|euro)\\s+shop":12,"(?:99|ninety[\\s-]*nine)\\s*(?:cents?|p)?\\s+(?:only\\s+)?stores?":13,"(?:3|three)\\s+mobile":14,"(?:7|seven)[\\s-]*up":15,"wd[\\s-]*(?:40|forty)":16,"1[\\s-]?password|one\\s?password":17,"o\\s?two(?=\\s+(?:bill|contract|phone))":18,"401\\s?\\(?k\\)?|four\\s+oh\\s+one\\s?k":19,"(?:microsoft|office)\\s+(?:365|three\\s+sixty[\\s-]*five)":20,"(?:six|6)[\\s-]?pack":21,"(?:1|one)[\\s-]?way\\s+ticket":22}
D.dMI=new B.Y(D.dVH,["Seven_Eleven","Five_Guys","Five_Below","Forever_21","Motel_6","Super_8","24_Hour_Fitness","Trading_212","Dollar_Tree","Dollar_General","Family_Dollar","Dollar_Store","Pound_Shop","Ninety-Nine_Cent_Store","Three_Mobile","soda","tools","OnePassword","O2","pension","subscription","case of beer","train ticket"],x.l)
D.dY7={january:0,february:1,march:2,april:3,may:4,june:5,july:6,august:7,september:8,october:9,november:10,december:11,jan:12,feb:13,mar:14,apr:15,jun:16,jul:17,aug:18,sept:19,sep:20,oct:21,nov:22,dec:23}
D.hj=new B.Y(D.dY7,[1,2,3,4,5,6,7,8,9,10,11,12,1,2,3,4,6,7,8,9,9,10,11,12],x.I)
D.dTz={twenty:0,thirty:1,forty:2,fourty:3,fifty:4,sixty:5,seventy:6,eighty:7,ninety:8}
D.zL=new B.Y(D.dTz,[20,30,40,40,50,60,70,80,90],x.I)
D.dXs={two:0,three:1}
D.dMX=new B.Y(D.dXs,[2,3],x.I)
D.dTu={ten:0,fifteen:1,twenty:2,thirty:3,forty:4,fifty:5,tenner:6,fiver:7,hundred:8}
D.dOu=new B.Y(D.dTu,[10,15,20,30,40,50,10,5,100],x.I)
D.dWj={one:0,a:1,an:2,"couple of":3,"a couple of":4,other:5,second:6,third:7,fourth:8,few:9}
D.Xq=new B.Y(D.dWj,[1,1,1,2,2,2,2,3,4,3],x.I)
D.dSD={"little|lid\\s?ll?|leedle|lidel|lyddle":0,"tar\\s+get|targets":1,shall:2,"subs?\\s+way":3,"as\\s+the\\s+(?=\\$?\\d)|as\\s+da|azda":4}
D.dOT=new B.Y(D.dSD,["Lidl","Target","Shell","Subway","Asda"],x.l)
D.dWw={two:0,three:1,four:2,five:3,six:4,seven:5,eight:6,nine:7,ten:8,twelve:9}
D.Xx=new B.Y(D.dWw,[2,3,4,5,6,7,8,9,10,12],x.I)
D.dTS={dollars:0,dollar:1,"us dollars":2,"american dollars":3,usd:4,pounds:5,pound:6,quid:7,gbp:8,euros:9,euro:10,eur:11}
D.zP=new B.Y(D.dTS,["dollar","dollar","USD","USD","USD","GBP","GBP","GBP","GBP","EUR","EUR","EUR"],x.l)
D.dS0={monday:0,tuesday:1,wednesday:2,thursday:3,friday:4,saturday:5,sunday:6}
D.kP=new B.Y(D.dS0,[1,2,3,4,5,6,7],x.I)
D.dSy={one:0,two:1,three:2,four:3,five:4,six:5,seven:6,eight:7,nine:8,ten:9,eleven:10,twelve:11,thirteen:12,fourteen:13,fifteen:14,sixteen:15,seventeen:16,eighteen:17,nineteen:18,twenty:19,thirty:20,forty:21,fifty:22,sixty:23,seventy:24,eighty:25,ninety:26}
D.qG=new B.Y(D.dSy,[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,30,40,50,60,70,80,90],x.I)
D.dX0={h:0,t:1,q:2,fo:3,fi:4}
D.XD=new B.Y(D.dX0,[2,3,4,4,5],x.I)
D.dU6={"(?:every|each) quarter|quarterly|(?:a|per) quarter":0,"(?:every|each) half year|half[ -]yearly|twice a year|semi-?annually":1,"(?:every|each) fortnight|fortnightly|biweekly|bi-weekly|a fortnight":2,"(?:every|each)(?: single)? month|monthly|(?:once )?(?:a|per) month(?! ago)":3,"(?:every|each)(?: single)? week|weekly(?! (?:shop|shopping|groceries))|(?:once )?(?:a|per) week(?! ago)":4,"(?:every|each)(?: single)? day|daily|(?:a|per) day(?! (?:ago|trip|pass|out))":5,"(?:every|each)(?: single)? year|yearly|annually|annual|(?:once )?(?:a|per) year(?! ago)":6,"(?:as |by |via |it's |that's )?(?:a |my )?(?:recurring|standing order|direct debit|repeating|fixed (?:cost|expense|payment)|regular (?:cost|expense|payment|bill))(?: (?:one|expense|cost|payment|bill|thing))?|on repeat":7}
D.dPq=new B.Y(D.dU6,[G.l8,G.l9,G.l7,G.fe,G.l6,G.l5,G.la,G.fe],B.a4("Y<j,+(ee,k)>"))
D.dTA={first:0,second:1,third:2,fourth:3,fifth:4,sixth:5,seventh:6,eighth:7,ninth:8,tenth:9,eleventh:10,twelfth:11,thirteenth:12,fourteenth:13,fifteenth:14,sixteenth:15,seventeenth:16,eighteenth:17,nineteenth:18,twentieth:19,thirtieth:20}
D.XG=new B.Y(D.dTA,[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,30],x.I)
D.dVo={two:0,three:1,four:2}
D.dPB=new B.Y(D.dVo,[2,3,4],x.I)
D.e9y=new B.c("every month","")
D.e9H=new B.c("(?:i )?(?:gave|handed) (?:them |him |her )?(?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","note")
D.egg=new B.c("(?:(?:i )?paid with |(?:i )?gave (?:them )?)(?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: note| bill)?[\\s,]+(?:(?:and|got|with)\\W+)*(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) (?:back|change|in change)","note")
D.eil=new B.c("(?:with |minus |less )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:from|by|paid by) (?:my )?(?!(?:me|savings|cash|the|checking|paypal)\\b)[a-z]+","minus")
D.eiu=new B.c("(?:were|down from|normally|usually) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: before)?","was")
D.ek9=new B.c("(?:the )?change from (?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) was (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)","note")
D.ekZ=new B.c("(?:for (?:the )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) of us[\\s,]+)?(?:(?:so|that is) )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:a head|per head|a person|per person|apiece)","part")
D.elm=new B.c("of which (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:was|is|were) (?:for )?[a-z]+(?:'s|\u2019s)","minus")
D.eoz=new B.c("divided by (?<k>\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)","div")
D.epV=new B.c("(?:(?:was|got|it was) )?(?:marked down|reduced|knocked down|cut|discounted) to (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","part")
D.etb=new B.c("(?:i'm|i am|i) (?:(?:only|just) )?(?:paying|pay|paid|covering|cover|covered) (?:a |one )?(?<f>half|third|quarter|fifth)(?: of (?:it|that))?","frac")
D.etg=new B.c("(?:with|minus|less|using) (?:a |my |the )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:voucher|coupon|gift card|discount|rebate)","minus")
D.eui=new B.c("(?:my )?[a-z]+ (?:gives|gave|pays|paid|is giving|will give|owes) me (?:back )?half(?: (?:back|of (?:it|that)))?","half")
D.eum=new B.c("(?:of which )?(?!(?:it|that|he|she)\\b)[a-z]+(?:'s|\u2019s) (?:was|is|part was|part is|share was|half was) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","minus")
D.ewa=new B.c("(?:(?:with|minus|and got|got) )?(?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) off","minus")
D.ewu=new B.c("(?:i'm|i am|i) (?:(?:only|just) )?(?:paying|pay|covering|cover)(?: (?:only|just))? (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: of (?:it|that))?","part")
D.exh=new B.c("between (?<k>\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?","div")
D.ey1=new B.c("(?:i |we )?(?:only kept|kept only) the (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) [a-z ]+","part")
D.eC8=new B.c("(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) of us[\\s,]+(?:(?:so|that is) )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) each","part")
D.eI1=new B.c("(?:for (?:two|both)(?: of us)?[\\s,]+)?my half","half")
D.eJ8=new B.c("[a-z]+ (?:pays|paid|is paying|covers|covered) (?:his|her|their)(?: own)? (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:himself|herself|themselves|of it|of that))?","minus")
D.dVV={"":0,and:1,my:2,the:3}
D.eRf=new B.a2(D.dVV,4,x.M)
D.dX8={it:0,that:1,this:2,one:3,first:4,second:5}
D.eRi=new B.a2(D.dX8,6,x.M)
D.dWd={one:0,ones:1,other:2,first:3,second:4,third:5,last:6,both:7,cheaper:8,bigger:9,smaller:10,with:11,about:12,from:13}
D.eRr=new B.a2(D.dWd,14,B.a4("a2<aw?>"))
D.dXe={savings:0,gov:1}
D.eRQ=new B.a2(D.dXe,2,x.M)
D.dTR={subscription:0,membership:1,ticket:2,tickets:3,app:4,bill:5,game:6,games:7,class:8,classes:9,package:10}
D.eS3=new B.a2(D.dTR,11,x.M)
D.dU1={subs:0,insurance:1,phone:2,transit:3,travel:4,housing:5,sport:6}
D.eSX=new B.a2(D.dU1,7,x.M)
D.dTq={tank:0,top:1,fine:2,club:3,show:4,lock:5,paint:6,iron:7,fan:8,pot:9,bin:10,ring:11,watch:12,tie:13,suit:14,dip:15,ice:16,max:17,bolt:18,next:19,gap:20,boots:21,target:22,via:23,ola:24,curb:25,stuff:26,things:27,calm:28,medium:29,action:30,wish:31,crown:32,filling:33,pay:34}
D.eTb=new B.a2(D.dTq,35,x.M)
D.eTz=new B.eO([5,10,20,50,100,200],B.a4("eO<k>"))
D.dT8={says:0,said:1,thinks:2,remembers:3}
D.eUj=new B.a2(D.dT8,4,x.M)
D.dSJ={trip:0,holiday:1,vacation:2,car:3,bar:4,ate:5,market:6,ticket:7,tickets:8,baby:9,dog:10,cat:11,flat:12,apartment:13,game:14,nails:15,phone:16,garden:17,table:18,bag:19,copies:20,printing:21,tank:22,gardening:23,horse:24,show:25,club:26,course:27,class:28,meal:29}
D.eUq=new B.a2(D.dSJ,30,x.M)
D.dXL={cash:0,paypal:1,savings:2}
D.eUw=new B.a2(D.dXL,3,x.M)
D.dXc={since:0,until:1,till:2,from:3,starting:4,starts:5,ends:6,ending:7,runs:8,cancelled:9,canceled:10}
D.eUD=new B.a2(D.dXc,11,x.M)})();(function staticFields(){$.ekl=B.D(x.N,B.a4("p6?"))
$.dn2=!1
$.d3S=null
$.diT=!1
$.un=!1
$.d49=!1
$.djr=B.D(x.N,B.a4("cZ"))
$.e6X=B.aM(["subs","housing","power","insurance","phone"],x.N)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"f6V","azh",()=>{var v=D.hj.gci()
return"(?:"+v.aa(v,"|")+")"})
w($,"f6v","dWe",()=>{var v,u,t,s=B.d([],B.a4("F<bA<j,p6>>"))
for(v=$.FG().gdt(),v=v.gH(v);v.k();){u=v.gu()
t=u.a
if(t.length>=6&&!C.c.j(t," "))s.push(u)}return s})
w($,"f3o","d_h",()=>{var v=B.a4("F<Et>")
return B.br(["pets",B.d([A.nB("Dog","dogs?|puppy|hunde?","dog|puppy|leash|kennel|poop bag|poo bag"),A.nB("Cat","cats?|kitten|katzen?","cat |cat$|kitten|kitty|litter|cattery|scratching"),A.nB("Horse","horses?|riding|pferde?","horse|farrier|hoof|saddle|hay"),A.nB("Birds","birds?|v\xf6gel","bird"),A.nB("Aquarium","fish|fishes|aquari[a-z]*|fish ?tank|fische|terrari[a-z]*","fish|goldfish|guppy|guppies|koi|aquari|terrari|water plants?"),A.nB("Small pets","small (?:pets|animals)|hamsters?|rabbits?|bunny|bunnies|guinea pigs?","hamster|rabbit|bunny|guinea pig|gerbil|hay")],v),"car",B.d([A.nB("Car","car|vehicle|auto","car|tire|tyre|mechanic|garage|oil change|brake|mot|wiper|toll|parking|fine|speeding|driving"),A.nB("Bike","bike|bicycle|cycling|fahrrad","bike|bicycle|inner tube|helmet"),A.nB("Motorbike","motorbike|motorcycle|motorrad","motorbike|motorcycle"),A.nB("Parking","parking|parken","park")],v),"transit",B.d([A.nB("Bus & train","bus|train|trains|metro|subway|bahn","bus|train|subway|metro|tube|tram|rail|oyster|pass"),A.nB("Taxi","taxis?|uber|cabs?","taxi|cab|uber|lyft|bolt|ride")],v),"health",B.d([A.nB("Dentist","dentist|teeth|dental|zahnarzt","dent|teeth|braces|crown|filling|orthodon"),A.nB("Doctor","doctors?|arzt","doctor|gp|specialist|dermat|hospital|physio|therap|surgery|checkup"),A.nB("Pharmacy","pharmacy|medicine|medication|apotheke","medic|meds|pharm|chemist|pill|prescription|painkiller|vitamin|aspirin|ibuprofen")],v)],x.N,B.a4("z<Et>"))})
w($,"f0_","dQF",()=>{var v,u,t=B.d([],x.w)
for(v=D.dLT.gdt(),v=v.gH(v);v.k();){u=v.gu()
t.push(new B.c(B.b("(?<![\\w'])(?:"+u.a+")(?![\\w'])",!1,!1,!1),u.b))}return t})
w($,"f9A","dYW",()=>{var v,u,t=B.d([],x.w)
for(v=D.dOT.gdt(),v=v.gH(v);v.k();){u=v.gu()
t.push(new B.c(B.b("(^\\W*|\\b(?:at|from|to|in|and|then)\\s+)(?:"+u.a+")(?=\\s+(?:(?:was|for|it was|spent)\\s+)?[$\xa3\u20ac]?\\d)",!1,!1,!1),u.b))}return t})
w($,"fbe","e_o",()=>B.b("(\\b(?:on|from|since|dated|date) (?:the )?)?(?<![\\d.,/])(\\d{1,2})/(\\d{1,2})(?:/(?:20)?(\\d\\d))?(?![\\d/])",!1,!1,!1))
w($,"fd2","e12",()=>B.b("\\b(?:(tooth) (paste|brush(?:es)?)|(sun) (screen|glasses)|(key) (boards?)|(back) (packs?)|(under) (wear)|(mouth) (wash)|(wash) (cloths?)|(sand) (wich(?:es)?)|(smooth) (ies?)|(break) (fast)|(head) (sets?|phones)|(air) (fare)|(skate|snow|white) (boards?)|(motor|bi) (cycles?)|(drug) (stores?)|(house) (plants?)|(note) (books?)|(super) (markets?)|(den) (tists?)|(super) (glue)|(phar) (macy)|(ham|cheese) (burgers?)|(pan) (cakes?)|(lap) (tops?)|(sweat) (shirts?|pants)|(dish) (washers?))\\b(?!\\s+off)",!1,!1,!1))
w($,"f0Q","dRr",()=>B.b("(?<![\\w-])(?<!(?:\\b(?:a|an|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|the|few|couple|couple of|several|many|half|[a-z]+teen|[a-z]+ty)|\\d)[ -])hundred(?![\\w-])(?! percent| ?%| times)",!1,!1,!1))
w($,"f4k","dUr",()=>B.b("(?<![\\d.,])([1-9]\\d{0,2})\\.(\\d{3})(?![\\d.,])(?! (?:a|per|the) )",!0,!1,!1))
w($,"f7y","dX2",()=>B.b("(?<![\\w.,])\\.(\\d\\d)(?![\\d.])",!0,!1,!1))
w($,"f86","dXy",()=>B.b("(?<![\\d.,])(\\d{1,3}) (?:oh|o) ([1-9])(?![\\d.,])",!1,!1,!1))
w($,"eui","ayA",()=>{var v,u,t,s="CHF",r=x.N
r=B.D(r,r)
for(v=$.dbi().gdt().gH(0);v.k();){u=v.gu()
t=u.a
if(!$.ayB().ad(t)&&!D.zP.ad(t)&&t!=="bucks")r.n(0,t,u.b)}r.n(0,"franc",s)
r.n(0,"swiss franc",s)
r.n(0,"swiss franks",s)
r.n(0,"franken",s)
r.n(0,"zlotties","PLN")
r.n(0,"z\u0142","PLN")
r.n(0,"korunas","CZK")
r.n(0,"koruny","CZK")
r.n(0,"k\u010d","CZK")
r.n(0,"norwegian kroner","NOK")
r.n(0,"swedish kroner","SEK")
r.n(0,"kronor","SEK")
r.n(0,"krona","SEK")
r.n(0,"crowns","kr")
r.n(0,"kr","kr")
return r})
w($,"eum","ayB",()=>{var v,u,t,s=x.N
s=B.D(s,s)
for(v=$.dbi().gdt().gH(0);v.k();){u=v.gu()
t=u.a
if(C.c.j(t,B.b("[$\xa3\u20ac\xa5\u20a9\u20ba\u20b9\u20aa\u20b1]",!0,!1,!1)))s.n(0,t,u.b)}return s})
w($,"eue","ayz",()=>{var v=B.deT(D.zP.gci(),!0,x.N)
C.b.C(v,$.ayA().gci())
return A.d0M(v)})
w($,"eul","d6Y",()=>A.xX("(?<![a-z])("+A.d0M($.ayB().gci())+")\\s?(\\d[\\d,]*(?:\\.\\d+)?)"))
w($,"eud","dpI",()=>A.xX("(\\d[\\d,]*(?:\\.\\d+)?)\\s?("+A.d0M($.ayB().gci())+")(?!\\d)"))
w($,"euk","dpN",()=>B.b("^[$\xa3\u20ac]$",!0,!1,!1))
w($,"eun","d6Z",()=>{var v=$.ayz()
return A.xX("(?<![\\d.,])(\\d[\\d,]*(?:\\.\\d+)?(?: \\d\\d)?)\\s*("+v+")(?![\\w])(?:(?:\\s+and)?\\s+(\\d{1,2})(?:\\s*(?:rappen|cents?|pence|centimes|ore|\xf8re)(?![\\w])|(?![\\d.,]|\\s*(?:%|percent|"+v+"|for |times ))))?")})
w($,"eug","dpK",()=>A.xX("(?<![\\w])(chf|usd|gbp|eur|pln|czk|dkk|nok|sek|aud|cad|hkd|nzd|sgd|jpy|cny|krw|inr|thb|brl|mxn|zar|idr|ils|huf|isk|myr|ron)\\s(\\d[\\d,]*(?:\\.\\d+)?)"))
w($,"euh","dpL",()=>A.xX("(\\d{1,2})\\s(rappen|centimes)(?![\\w])"))
w($,"euo","dpO",()=>A.xX("^\\s+(?:of\\s)"))
w($,"euf","dpJ",()=>A.xX("^\\W*((?:(?:no|nope|sorry|oh|wait|actually|i mean|i meant|that|it|they|those|was|were|is|are|that's|it's|in|but|and|yes|not|all|both|everything|of them|of course|the|prices?|amounts?|euros but|dollars but|pounds but|not euros|not dollars|not pounds)[\\s,.]+)*)("+$.ayz()+")(?:[\\s,]+(?:not (?:euros|dollars|pounds)|instead(?: of (?:euros|dollars|pounds))?|please|though|actually|of course|sorry|by the way|i mean|i think))?\\W*$"))
w($,"euj","dpM",()=>A.xX("^\\W*("+$.ayz()+")\\s(\\d\\d)\\W*$"))
w($,"euq","dpQ",()=>{var v=D.qG.gci()
return v.aa(v,"|")})
w($,"eup","dpP",()=>{var v=$.dpQ()
return A.xX("(?<![\\w-])(?:(a|"+v+")\\s(hundred)(?:\\sand)?\\s?)?((?:"+v+")(?:[\\s-](?:"+v+"))?)?\\s("+$.ayz()+")(?![\\w])(?:\\s((?:"+v+")(?:[\\s-](?:"+v+"))?)(?![\\w-]))?")})
w($,"eZP","dPI",()=>B.b("(?<=\\d(?: with [a-z]+)?)[\\s,.]+(?:(?:and|but|so|oh|um|uh|of which)\\s+)*(?=(?:(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))? (?:pays|paid|paying|covering|is paying|are paying|will pay|covers|covered|is covering|will cover|picks up|picked up|treated me to|takes|is taking|reimburses|is reimbursing|refunds) (?:half|(?:for )?(?:that|it|all of it|both|the [a-z]+)|[$\xa3\u20ac]?\\d[\\d.,]*(?: of (?:that|it))?)\\W*$|(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))?(?:'s| is) chipping in [$\xa3\u20ac]?\\d[\\d.,]*|(?:he|she|they)(?:'s|'re|'ll| is| are| will| gave| pays) .*me [$\xa3\u20ac]?\\d[\\d.,]*|[$\xa3\u20ac]?\\d[\\d.,]* (?:of (?:that|it|which) )?(?:i'm|i am|i'll be|i will be|i'll|i) (?:getting|get) back|[$\xa3\u20ac]?\\d[\\d.,]* with (?:the )?tip\\W*$|[$\xa3\u20ac]?\\d[\\d.,]* (?:is|are|was|were) for [a-z]+\\W*$|[$\xa3\u20ac]?\\d[\\d.,]* (?:dollars? |bucks |pounds? |quid |euros? )?off with\\b|(?:i )?got [$\xa3\u20ac]?\\d[\\d.,]* back\\W*$|(?:i )?gave (?:them |him |her )?[$\xa3\u20ac]?\\d[\\d.,]*\\W*$|(?:i )?round(?:ed)?(?: it)?(?: up)? to [$\xa3\u20ac]?\\d[\\d.,]*\\W*$|(?:or was it|or) [$\xa3\u20ac]?\\d[\\d.,]*\\W*(?:$|i think)|(?:(?:that's|that was) a )?typo\\b|(?:i )?(?:sent|returned|took) (?:it|that|them) (?:back|yesterday|today)?\\W*$|(?:split|divide|turn|make) (?:it|that) (?:in|into|to) \\S*\\d\\S* and \\S*\\d\\S*$|(?:swap|switch) (?:them|those|the)\\b|i (?:mixed|got) (?:them|those) (?:mixed )?up|both (?:in |on |by |with )?(?:cash|card|paypal|yesterday|today)\\b|(?:better make (?:it|that)|better) [$\xa3\u20ac]?\\d[\\d.,]*|(?:forget|scratch|delete|cancel) (?:that|it)\\b))",!1,!1,!1))
w($,"eZT","dPL",()=>B.b("[\\s,.]+(?:(?:and|so) )*(?:(?:that makes|that's|makes|that comes to|comes to|total(?: was| is|ling)?|altogether|in total|in all|so)[\\s,]+)+([$\xa3\u20ac]?\\d[\\d.,]*)(?: (?:in total|altogether|total|in all|all together))?\\W*$",!1,!1,!1))
w($,"eZR","dPK",()=>B.b("^(.*\\d.*?)[\\s,]+or\\s+[$\xa3\u20ac]?\\d[\\d.,]*[\\s,]+(?:let's say|say|make it|call it|take|i'd say|let's go with)\\s+([$\xa3\u20ac]?\\d[\\d.,]*)\\W*$",!1,!1,!1))
w($,"eZJ","dPD",()=>B.b("^(.*?)([$\xa3\u20ac]?\\d[\\d.,]*) and ([a-z][^\\d,]*?),? (?:where|of which|whereas|with) (?:the )?\\3 (?:was|being|is|were) ([$\xa3\u20ac]?\\d[\\d.,]*)\\W*$",!1,!1,!1))
w($,"eZU","dPM",()=>A.A7("^(.*\\d.*\\b(?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))[\\s,]+and (?:then )?(?:again )?(?:on )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eZQ","dPJ",()=>A.A7("^(.*\\d\\S*?)[\\s,]+(?:and )?(?:the )?(?:again|same(?: again)?) (?:on )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eZB","dPx",()=>A.A7("^\\W*(?:and )?(?:then )?again (?:on )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eZL","dPF",()=>A.A7("^(.*?)\\b(?:at|to|in) ([a-z&' ]+?) and ([a-z&' ]+?)[\\s,]+(?:and )?(?:it was|that was|it cost|for|paid|spent) ([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) and ([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)\\W*$"))
w($,"eZO","dPH",()=>A.A7("^(?:altogether|in total|total|all together)[\\s,]+([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)[\\s,]+(?:of (?:that|which)[\\s,]+)?([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) (?:at |for |was )?([a-z][^\\d,]*?)[\\s,]+(?:and )?(?:the )?rest (?:at |for |was )?([a-z][^\\d]*?)\\W*$"))
w($,"eZG","dPA",()=>A.A7("^([a-z][^\\d,]*?) (?:was |were )?([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)[\\s,]+(?:the |a )?([a-z][^\\d,]*?) (?:was )?([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)[\\s,]+(?:and )?the rest (?:was )?[a-z][^\\d]*$"))
w($,"eZI","dPC",()=>A.A7("^\\W*(?:out )?of the ([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) (?:at|from|for) ([a-z][^\\d,]*?)[\\s,]+([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) (.+)$"))
w($,"eZM","dPG",()=>A.A7("^\\D*\\b(?:if|whether|was it|either)\\b\\D*([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)\\W+or\\W+([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)\\W+(?:it was |was it )?(?:take|let's say|say|make it|go with|let's take)\\s+(.*\\d.*)$"))
w($,"eZE","dPz",()=>A.A7("^\\W*(?:(?:christmas|xmas|birthday) )?(?:presents|gifts)(?: for)?[\\s:,]+(.*\\d.*[a-z].*\\d.*)$"))
w($,"eZK","dPE",()=>B.b("^(?:(?:and|but|so|then|that|now) )*(?:(?:that|it|this|they|those|these)(?:'s| was| is| were| are|'re) |both |all of |all (?:three|two|four|yesterday|\\^|@)|everything |(?:the )?same (?:thing )?again $|\\d+ (?:more|less|extra) $|get rid of |ditch (?:that|it) |drop (?:that|it) |delete |remove |cancel (?:that|it|the) |scratch (?:that|it|the) |undo |never ?mind |nevermind |forget (?:it|that|about|the) |make (?:that|it) |(?:first|second|third|last) one \\$?\\d|correct (?:it|that|this) |change |split \\d (?:ways|between|by)|split (?:it|that|with|in|by|between)|half of (?:it|that)|(?:put|move) (?:that|it|them|both) |the (?:first|second|third|fourth|last|middle|previous|other) (?:one|was|is)|\\d+ (?:of (?:that|it|which))|of (?:that|which) )",!0,!1,!1))
w($,"eZN","a40",()=>B.b("^(?:at|for|on|from|in|of|to|with|by|into)$",!0,!1,!1))
w($,"eZF","d_c",()=>B.b("^(?:for|was|were|cost|is|at|about|around|spent|paid|to|came|of|like|only|roughly|just)$",!0,!1,!1))
w($,"eZV","dPN",()=>B.b("(?<![\\w'])(?:withdrew|withdraw|withdrawal|withdrawn|atm(?! (?:fees?|charges?))|cash ?machine|cash ?point|cashpoint|cashed out|(?:took|taken|pulled|got|drew) (?:\\$?\\d+ )?(?:out|@ out|@ from)|(?:took|pulled|got) out|got \\$?\\d+ @|\\$?\\d+ out)(?!\\w)",!0,!1,!1))
w($,"eZD","d9Z",()=>B.b("(?<!security |rental )\\b(?:deposit(?:ed)?|paid in|banked)\\b(?! back)",!0,!1,!1))
w($,"eZS","da_",()=>B.b("\\b(?:top(?:ped|ping)? up|load(?:ed)?|reload(?:ed)?|refilled|charged up)\\b",!0,!1,!1))
w($,"eZH","dPB",()=>B.b("\\b(?:mov(?:e|ed|ing)|transfer(?:red|ring|s)?|shift(?:ed)?|send|sent|put|stash(?:ed)?|sav(?:e|ed|ing)|add(?:ed)?|push(?:ed)?|swap(?:ped)?|convert(?:ed)?|wire[d]?|took|take|pull(?:ed)?|invest(?:ed)?|set aside|go(?:es)?|went|switch(?:ed)?)\\b",!0,!1,!1))
w($,"eZC","dPy",()=>B.b("\\b(?:(?:set|put|laid) (?:\\$?\\d+ )?(?:aside|away|by|to the side)|stashed(?: away)?|saved(?: up)?|tucked away|squirreled away)\\b",!0,!1,!1))
w($,"eSA","dJe",()=>B.b("(?:^| )(?:both(?: of (?:them|those|these))?|all of (?:them|it|those|these|that)|all (?:three|four|five|two|entries)|all(?= (?:\\^|@|was|were|in|with|from|wrong|on))|everything|the lot|them all|all)(?= |$)",!0,!1,!1))
w($,"eSB","az3",()=>B.b("(?:^| )(?:delete|remove|cancel|drop|scrap|scratch(?= (?:that|it|the))|erase|get rid of|take (?:out|off|away)|forget(?: about)?|ditch|leave out|skip|never ?mind|clear|lose|don't (?:count|add|book|log|want)|doesn't count|didn't (?:buy|get|happen|pay)|wasn't (?:me|mine)|already (?:have|logged|entered|added|booked|there|in there)|i take (?:that|it) back|not mine)(?= |$)",!0,!1,!1))
w($,"eSC","d_5",()=>B.b("^(?:minus|plus|book|wrong|right|correct|change|changed|correct|corrected|update|edit|edited|should|supposed|recurring|instead|rather|mistake|mistaken|flat|even|fact|entry|entries|category|move|switch|mark|set|under|goes|belongs|counts|count|split|half|divide|divided|round|rounded|tip|discount|off|coupon|voucher|income|expense|deposit|also|half|twice|double|same|again|happened|refund|refunded|misheard|misread|looked|look|see|says|said|checked|reads|incl|including|included|tax|dollar|great|nice|good|fun|everything|expensive|cheap)$",!0,!1,!1))
w($,"eSJ","d9t",()=>B.b("^(?:(?:and|but|so|then|also|actually|oh|um|uh|well|ah|okay|ok|yeah|please|no|,|\\.) )+",!0,!1,!1))
w($,"eSK","dJl",()=>B.b("^(?:including|incl|inclusive of|with) (?:the |a )?(?:bottle )?(?:deposit|tax|vat|shipping|delivery|bags?|service)(?: of)? \\$?\\d+$",!0,!1,!1))
w($,"euu","dpR",()=>B.b("^(?:gave|give|sent|send|borrowed|lent|loaned|owed|received|receive|earned|sold|won|found|refund(?:ed)?|venmoed|zelled|reimbursed|visited|visit|stopped|met|saw|watched|fixed|got|returned|with|random|called|tip|tipped|charged|extra|own)$",!0,!1,!1))
w($,"eTa","az5",()=>A.w("\\b(?:not|never|hasn't|haven't|didn't|did not|won't|wouldn't|can't|cannot|couldn't|refused|have to|has to|need to|needs to|must|should|might|may|maybe|want to|wanted to|going to|gonna|will|i'll|planning to|plan to|forgot to|still|yet|unless|if|try to|trying to|until|before)\\b"))
w($,"eTh","dJG",()=>{var v=" ",u="tax bill",t="rent deposit",s="rent broker fee"
return B.d([new B.c(A.w("^\\W*(?:i was |while |when |on )?(?:returning|coming back|heading back|driving back) (?:home |back )?(?:from|to) [a-z ]+? (?=(?:i|we) (?:got|grabbed|had|bought|picked up|stopped|paid|ate)\\b)"),""),new B.c(A.w("\\bsold (?:me )?on (?:the|this|that) idea\\b"),v),new B.c(A.w("\\bincome protection\\b"),"life"),new B.c(A.w("\\b(?:received|got) (?:an?|the|my) (?:invoice|bill) (?:from|for) (?:the |my )?(?=[a-z])"),""),new B.c(A.w("\\bwithin \\d+ (?:days|weeks|months)\\b"),v),new B.c(A.w("\\b(?:spent|used|spending|using|blew) (?:all |some |part )?(?:of )?(?:my|the|our) (?:[a-z]+ )?(?:refund|bonus|paycheck|salary|winnings|tips|cashback) (?:on|for|to buy|at) "),""),new B.c(A.w("\\bsalary (?=negotiation|book|calculator|app)"),""),new B.c(A.w("\\bincome tax(?:es)?\\b(?!.*\\b(?:return|refund|back)\\b)"),u),new B.c(A.w("\\breceived (?:my|the|our|an) (?:order|package|delivery|parcel)\\b[\\s,]*(?:from |with |of )?"),""),new B.c(A.w("\\bchang(?:ed|ing) (?:the |my )?oil\\b"),"oil change"),new B.c(A.w("\\bsigned (?:a |the |my )?(?:new )?lease\\b"),"rent"),new B.c(A.w("[\\s,]*\\b(?:and |but )?(?:(?:(?:my|the) )?[a-z]+(?: will|'ll| is going to| should| might| has to| promised to| still has to)|i(?:'ll| will| should| might)) (?:probably |hopefully )?(?:pay me back|reimburse(?: me)?|refund(?: me| it)?|get (?:it|that|this|them|the money|my money)(?: all)? (?:back|refunded|reimbursed)|be reimbursed|pay (?:it|that) back|give (?:it|me) (?:back|half))(?: (?:later|tomorrow|next week|for it|soon))?\\b[\\s,]*"),v),new B.c(A.w("[\\s,]*\\b(?:the |my )?insurance (?:didn't|did not|doesn't|does not|won't|will not|refused to) (?:pay|cover|reimburse)(?: (?:it|for it|that|anything|me))?\\b[\\s,]*"),v),new B.c(A.w("\\b(?:got|came|went|just|drove|walked|headed) back (?:from|to) (?:the |my |a )?(?!(?:the|my|a)\\b)[a-z]+(?: (?:for|and (?:got|bought|had|ordered))\\b|,|(?= [a-z]+ \\d)) ?(?=[a-z])"),""),new B.c(A.w("\\b(?:got|picked up) (?:my |the |our )?([a-z]+(?: [a-z]+)?) back from (?:the |my )?(?:repairs?|repair shop|shop|mechanic|garage|tailor)\\b"),"$1 repair"),new B.c(A.w("\\b(?:returned|gave back|dropped off|brought back) (?:the |my |our )?(rental car|rental|hire car|rental van|moving van|scooter|u-?haul|library books?)[\\s,]+(?:and )?(?=[a-z])(?!got\\b|minus\\b|deposit\\b|less\\b)(?:(paid|cost|was)\\b)?"),"$1|$2"),new B.c(A.w("\\b(?:won|earned) (?:me )?(?:a|the|my) (?:treat|reward|break)\\b"),v),new B.c(A.w("^\\D*\\b(?:won|earned|returned|sold)\\b\\D*? (?:but|and) (?:i |we |still )*(?:paid|had to pay|spent|bought) (?=\\D*[a-z]{3,}\\D*\\d+(?:\\.\\d+)?\\W*$)"),""),new B.c(A.w("\\b(?:freelance|overtime) (?=[a-z]*(?:sitter|designer|writer|editor|artist|developer|photographer|cleaner|nanny)\\b)"),""),new B.c(A.w("\\b(?:i )?(?:used|with|using) (?:my |a |the )?gift card(?: (?:for|on|at)\\b|,)? ?(?!(?:for|of|worth) \\D?\\d)(?=[a-z])"),""),new B.c(A.w("\\bpaid (?:the|a|my|our) deposit (?:for|on) (?:the |a |my |our )?"),"paid for "),new B.c(A.w("\\b(?:to |for )?celebrat(?:e|ed|ing) (?:my |the |our )?(?:bonus|raise|refund|promotion|salary)\\b"),v),new B.c(A.w("\\bbonus (?=(?:dinner|lunch|drinks|party)\\b)"),""),new B.c(A.w("\\binterest[ -]free\\b"),v),new B.c(A.w("\\b(?:because|since|as|after) (?:i |we )?(?:had )?(?:returned|sent back|took back) (?:the |my )?(?:old |other |first )(?:ones?|pair|[a-z]+)\\b"),v),new B.c(A.w("\\b(?:still )?waiting (?:for|on) (?:my|the|a) (?:refund|money|reimbursement)(?: back)?(?: from| for)?\\b|\\brefund (?:is )?still pending\\b"),v),new B.c(A.w("^\\W*(?:i |we )?(?:paid|sent|owed)(?: my| the| back)? (?:taxes|tax|irs|taxman|tax office)\\b"),u),new B.c(A.w("\\bkey deposit\\b"),t),new B.c(A.w("\\b(?:it was |they were |was |were )?sold out(?: so)?\\b"),v),new B.c(A.w("\\b(?:from|with|out of|off) (?:my|the) (?:[a-z]+ )?(?:bonus|salary|paycheck|refund|winnings|tips)\\b"),v),new B.c(A.w("\\b(?:broker|agent|agency|estate agent|realtor)(?:s|.s)? commission\\b"),s),new B.c(A.w("\\bcommission (?:for|to) the (?:broker|agent|realtor)\\b"),s),new B.c(A.w("\\bbonus (?=cards?\\b|points\\b|pack\\b|track\\b)"),""),new B.c(A.w("\\bovertime (?=parking\\b)"),""),new B.c(A.w("\\b(?:refund|return) (?=policy\\b|protection\\b|insurance\\b)"),""),new B.c(A.w(",? (?:and|but) [a-z]+ (?:gave|paid|sent) me nothing(?: back)?\\b"),""),new B.c(A.w("\\bpaid(?: the| my| some)? interest\\b"),"paid loan interest"),new B.c(A.w("\\b(?:owed|owe|paid) the irs\\b"),u),new B.c(A.w("^\\W*(?:i |we )?(?:paid|put down|pay)(?: the| a| my| our)? (?:security |rent |rental )?deposit\\b(?! for| on)"),t)],x.w)})
w($,"eTk","dJH",()=>A.w("\\b(?:(?:they|he|she|it|store|shop) )?(?:not|never|hasn't|haven't|has not|have not|still (?:haven't|hasn't)|didn't|did not|won't|refused to)(?: (?:been|be|get|got|gotten|yet|a|me|my))* (?:refund(?:ed)?|reimbursed?|returned?|credited|received?|paid me(?: back)?|sold)(?: (?:me|yet))*(?: for)?\\b|\\b(?:refund|reimbursement) (?:pending|is pending|not here yet|still missing)\\b"))
w($,"eTf","d9B",()=>A.w("\\b(?:returned (?!from\\b|home\\b|to\\b|the (?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))|(?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:to|i)\\b|(?:his|her|their|my) (?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))))|returning |return of |returns? (?:from|at|to)\\b|(?:sent|took|brought|shipped|mailed|gave|sending|taking|bringing) back (?!to\\b)(?![$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))|(?:sent|took|brought|shipped|mailed|sending|taking|bringing) (?!me\\b|him\\b|her\\b|us\\b)(?:[a-z][a-z' -]*?) back\\b(?! (?:home|to (?:work|school|the (?:office|airport|hotel|station)))\\b)|(?:amazon|zara|zalando|ikea|h&m|online) returns?\\b|(?<!^\\W*)returned\\b|return (?:went through|came through|was processed|is through|got processed)\\b|(?:went|gone|goes|going|is|are) back(?= *(?:,|\\d|\\W*$|to the (?:store|shop)))|(?<!\\b(?:deposit|tax|train|flight|bus|plane|ferry|day|open|happy|first|rail) )return(?=,? (?:of |for )?(?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))))"))
w($,"eT1","dJt",()=>A.w("\\b(?:(?:got|get|getting|received|have|had) (?:my |the )?(?:[a-z][a-z' -]*? )?(?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:of it )?(?:back|refunded|returned|reimbursed)|got (?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))|refund(?:ed|s)?|reimburse(?:d|ment)|money back|cash back|(?:[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:back|refunded|returned|credited|refund)|credited(?: me)?|chargeback|charge back)\\b"))
w($,"eTl","dJI",()=>A.w("\\b(?:exchanged|cancel(?:l?ed|lation|ed)|called off|backed out|pulled out|withdrew from|contract|warranty|broken|defective|damaged|faulty|never (?:arrived|came|showed)|didn't (?:arrive|come|fit|work)|overcharged|double charged|charged twice|wrong|recalled|complained|deposit|down payment|tax|taxes|irs|for the|package|order|parcel|return|insurance)\\b"))
w($,"eT9","dJA",()=>A.w("([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))([a-z\\s,.']*?)[\\s,.]+((?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*(?:(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)[\\s,]+)?(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*)([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))((?:[\\s,]+(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)|(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)|myself))*)\\W*$"))
w($,"eT3","dJv",()=>A.w("^(.*?)[\\s,]+(?:minus|less|after) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: (?:for|in|of))?(?: (?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps))?[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"))
w($,"eT5","az4",()=>A.w("\\b(?:minus|less|after|kept|keeps?|charged|deducted|withheld|(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps))\\b"))
w($,"eTe","dJE",()=>A.w("([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))[\\s,.]+((?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*)(\\d{1,2}) ?(?:%|percent)((?:[\\s,]+(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)|(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)|restocking|cancellation|cancelation|handling|fee))*)\\W*$"))
w($,"eTd","dJD",()=>A.w("\\d (?:of (?:it|that|them|which)|is for|was for)\\b"))
w($,"eTg","dJF",()=>B.d([new B.c(A.w("^\\W*(?:i |we )?gave back (?:the )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:that )?i (?:had )?borrowed(?: from ([a-z]+))?\\W*$"),new A.bWy()),new B.c(A.w("^\\W*(?:my )?([a-z]+) paid back (?:the )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:that )?i (?:had )?(?:lent|loaned|gave)(?: (?:him|her|them))?\\W*$"),new A.bWz()),new B.c(A.w("^\\W*(?:my |the )?([a-z][a-z' -]*?) overcharged me and (?:sent|gave|paid)(?: me)?(?: back)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back)?\\W*$"),new A.bWA()),new B.c(A.w("^\\W*(?:i )?(?:got|received) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:back )?for (?:the |my )?(?:empty |empties|bottles|cans| )+\\W*$"),new A.bWL()),new B.c(A.w("^\\W*(?:i )?(?:got )?money back from the water company[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bWW()),new B.c(A.w("^\\W*(?:i )?babysat[a-z ]*[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bX6()),new B.c(A.w("^\\W*(?:my |the )?insurance (?:paid|pays|covered) for (?:the |my )?([a-z][a-z' -]*?)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bXh()),new B.c(A.w("^\\W*(?:the )?([a-z][a-z' -]*?) paid me back ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bXi()),new B.c(A.w(y.a),new A.bXj()),new B.c(A.w("^\\W*(?:i |we )?got back ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:from|for|at) (?:the |my )?([a-z][a-z' -]*?)\\W*$"),new A.bXk()),new B.c(A.w("^\\W*(?:my |the )?((?:[a-z]+ )?insurance|class action|settlement|lawsuit)(?: thing| case| company)? (?:finally )?(?:came through|came in|(?<!insurance )paid|(?<!insurance )paid out)(?: with)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bXl()),new B.c(A.w("^\\W*(?:i )?(?:got )?(?:the )?money from (?:my )?([a-z]+) for (?:the |my )?([a-z][a-z' -]*?)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bWB()),new B.c(A.w("^\\W*(?:my |the )?(?:expenses?(?: report)?|reimbursement)(?: money)? (?:came|went|got|was|were|has been|is) (?:through|in|back|paid(?: out)?|approved|reimbursed|refunded)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bWC()),new B.c(A.w("^\\W*(?:got )?(?:a )?price (?:adjustment|match|protection)(?: (?:from|at) ([a-z' ]+?))?[\\s,]+(?:i )?(?:got )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back)?(?: from ([a-z' ]+?))?\\W*$"),new A.bWD()),new B.c(A.w("^\\W*(?:i |we )?(?:got|get|received) (?:half|some|part|most|all) (?:of )?(?:my |the |our )?money back (?:from|for|on) (?:the |my )?([a-z][a-z' -]*?)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bWE()),new B.c(A.w("^\\W*(?:i |we )?(?:returned|sent back|took back|brought back) (?:the |my |a )?([a-z][a-z' -]*?)[\\s,]+.*\\b(?:refund|refunded|got back)(?: was| is| of| came to)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bWF()),new B.c(A.w("^\\W*(?:got )?cash ?back (?:from|on|for) (?:the |my )?(?:credit |debit )?(?:card|[a-z]+)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bWG()),new B.c(A.w("^\\W*(?:i )?(?:got|had|earned|received) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:in|of) tips\\W*$"),new A.bWH()),new B.c(A.w("^\\W*(?:i |we )?((?:walked|washed|cleaned|helped|painted|fixed|moved|watched) [a-z' ]+?)[\\s,]+(?:and )?(?:i )?(?:got|earned|made|received)(?: paid)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: for (?:it|that))?\\W*$"),new A.bWI()),new B.c(A.w("^\\W*(?:somebody|someone|(?:the|a|my|our) (?:guy|girl|man|woman|lady|stranger|student|buyer|neighbou?r)) (?:bought|took) (?:my |our )([a-z][a-z' -]*?)(?: for)?[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bWJ()),new B.c(A.w("^\\W*(?:my )?(?:vinted|ebay|depop|poshmark|etsy|facebook|craigslist) sale[\\s,]+(?:of )?(?:the |my )?([a-z][a-z' -]*?)[\\s,]+(?:for )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bWK()),new B.c(A.w("^\\W*(?:i )?(?:got|made) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) for (?:my|the|our) old ([a-z][a-z' -]*?)\\W*$"),new A.bWM()),new B.c(A.w("^\\W*(?:my )?([a-z]+) (?:slipped|handed|tipped) me (?:a )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bWN()),new B.c(A.w("^\\W*(?:i )?found (?:a )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: bill| note)? (?:on|in|under|at) [a-z ]+\\W*$"),new A.bWO()),new B.c(A.w("^\\W*(?:i |we )?(?:gave|paid) (?:my )?([a-z]+) (?:his|her|their|the) (?:money )?back[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$|^\\W*(?:i |we )?gave (?:my )?([a-z]+) (?:his|her|their) money back[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bWP()),new B.c(A.w("^\\W*(?:the )?(?:irs|tax office|taxman|hmrc) (?:sent|gave|paid|owed)(?: me| us)(?: back)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bWQ()),new B.c(A.w("^\\W*(?:my |the |a )?([a-z ]*?(?:client|customer|job|gig|shift)) paid(?: me| us)?(?: the invoice| his invoice| her invoice)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bWR()),new B.c(A.w("^\\W*(?:my |the )?invoice (?:was |got )?paid by (?:the |my |a )?([a-z]+) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bWS()),new B.c(A.w("^\\W*(?:the |our |my )?(garage sale|yard sale|flea market|bake sale|lemonade stand) (?:made|brought|got|earned)(?: in)?(?: me| us)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bWT()),new B.c(A.w("^\\W*(?:my )?[a-z]+ (?:bought|took) (?:my |the )([a-z][a-z' -]*?) (?:off|from) (?:of )?(?:me|us)(?: for)?[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bWU()),new B.c(A.w("^\\W*(?:my )?([a-z]+) (?:gave|paid|sent|venmoed) me (?:back )?(?:(?:his|her|their) (?:half|share|part|third) (?:of|for)|for) (?:the |my |our )?([a-z][a-z' -]*?)[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bWV()),new B.c(A.w("^\\W*(?:my )?([a-z]+) (?:is|are) (?:giving|sending|paying) (?:me|us) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bWX()),new B.c(A.w("^\\W*(?:i )?(?:got|received) (?:a )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:cash )?(?:gift|present) from (?:my )?([a-z ]+?)\\W*$"),new A.bWY()),new B.c(A.w("^\\W*(?:i )?(?:got|received) (?:some )?(?:money|cash) for my birthday[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bWZ()),new B.c(A.w("^\\W*(?:the |my )?(child support|alimony|benefits?|stipend|pension|allowance|disability)(?: check| payment| money)? (?:came|arrived|is here|came in|landed|hit)(?: in| through)?[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bX_()),new B.c(A.w("^\\W*(?:got )?(?:my |the )?deposit (?:for|on) (?:the |my )?([a-z][a-z' -]*?) (?:came )?back[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bX0()),new B.c(A.w("^(?!.*\\b(?:bottles?|cans?|key)\\b).*\\bdeposit (?:came )?back[\\s,]+([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?:[\\s,]+(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: for (?:the )?[a-z]+| [a-z]+)?)?\\W*$"),new A.bX1()),new B.c(A.w("^\\W*(?:the )?([a-z]+) kept [$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))[\\s,]+(?:and |but |so )?(?:i )?got ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) back\\W*$"),new A.bX2()),new B.c(A.w("^\\W*((?:i |we )?sold [a-z][a-z' -]*?(?: for)?) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))[\\s,]+(?:but |and )?(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?:[\\s,]+(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)|(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)))*\\W*$"),new A.bX3()),new B.c(A.w("\\b((?:[a-z]+ )?insurance)(?: company)? (?:paid|pays|covered|gave|sent)(?: out| me| us| back)+ ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: (?:for|on) (?:the |my )?([a-z][a-z' -]*?))?\\W*$"),new A.bX4()),new B.c(A.w("^\\W*(?:the |my )?((?:electric|electricity|gas|water|power|phone|utility|internet)(?: bill| company| provider)?) (?:credited me|credited|(?<=bill )credit|gave me|sent me)(?: back)?(?: of)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back)?\\W*$"),new A.bX5()),new B.c(A.w("^\\W*(?:i |we )?(?:sublet|subletting|rented out|renting out)(?: (?:my|the|our|a))? ([a-z][a-z' -]*?)(?: to [a-z]+)?(?: for)?[\\s,]+(?:got |for )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bX7()),new B.c(A.w("^\\W*(?:i |we )?borrowed ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:from|off) (?:my )?([a-z]+)\\W*$"),new A.bX8()),new B.c(A.w("^\\W*(?:my )?([a-z]+) (?:returned|gave back|gave me back|repaid)(?: me)? (?:the |his |her |my )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: (?:that )?i (?:lent|loaned|gave)(?: (?:him|her|them))?)?\\W*$"),new A.bX9()),new B.c(A.w("^\\W*(?:i )?(?:got|received|had|collected) (?:my |some )?tips?[\\s,]+(?:of |for )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bXa()),new B.c(A.w("^\\W*(?:i |we )?((?:babysat|babysitting|dog ?sitting|dog sat|tutoring|tutored|pet ?sitting|house ?sitting|cat ?sitting|mowed|mowing|shoveled|raked|donated (?:plasma|blood))[a-z ]*?)[\\s,]+(?:and )?(?:i )?(?:got|earned|made|received)(?: paid)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: for (?:it|that))?\\W*$"),new A.bXb()),new B.c(A.w("^\\W*(?:i |we )?(?:returned|took back|brought back|dropped off|cashed in)(?: the| my| some| our)? (?:empty |empties|bottles|cans|bottles and cans)+[\\s,]+(?:and )?(?:got |for |back )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back)?\\W*$"),new A.bXc()),new B.c(A.w("^\\W*(?:i |we )?(?:got|received) (?:a )?(?:store credit|credit|voucher|gift card)(?: of| for| worth)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))) (?:for|from) (?:the |my )?return(?:ing)?(?: (?:of )?(?:the |my )?([a-z][a-z' -]*?))?\\W*$"),new A.bXd()),new B.c(A.w("^\\W*(?:a )?charge ?back[\\s,]+(?:of |for |from )?(.*?)([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"),new A.bXe()),new B.c(A.w("^\\W*(?:(?:i|we|the|my|our|landlord|landlady|got|get|has|have|finally) )*(?:returned |refunded |gave (?:me|us)(?: back)? |sent (?:me|us)(?: back)? |paid (?:me |us )?back )?(?:(?:the|my|our) )?((?:security |rental |rent |apartment )?deposit|down ?payment)(?: (?:was|is|came|got|has been))* ?(?:returned|refunded|back|paid back|sent back)?[\\s,]+(?:of |for )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: back| returned| refunded)?\\W*$"),new A.bXf()),new B.c(A.w("^\\W*(?:i |we )?exchanged (?:the |my |a )?([a-z][a-z' -]*?)[\\s,]+(?:and |but )?(?:i )?(?:had to )?(?:paid|pay|added|cost|costs)(?: me)?(?: another| an extra)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))(?: more| extra| on top)?\\W*$"),new A.bXg())],B.a4("F<+(cZ,j(e2))>")))
w($,"eTm","dJJ",()=>A.w("\\b(?:i|i've|we|we've|it|its|it's|that|they|them|he|she|the|a|an|my|our|some|something|stuff|things|one|two|three|of|to|at|from|for|in|on|and|but|so|then|just|finally|already|now|also|was|were|is|are|been|has|have|had|be|got|get|getting|gets|received|gave|give|sent|send|sending|took|taking|brought|bringing|shipped|mailed|went|goes|going|gone|back|returned|returning|returns?|refund|refunded|refunds|reimbursed|reimbursement|money|cash|credited|me|us|again|worth|cost|price|didn't|doesn't|don't|did not|fit|arrive|arrived|come|came|never|work|broken|broke|defective|damaged|faulty|wrong|size|too|big|small|cancel|canceled|cancelled|cancellation|backed|pulled|out|withdrew|called|off|which|exchanged|because|store|shop|online|amount|full|all|everything|paid|well|okay|oh|um|uh|total|return|by)\\b"))
w($,"eT7","dJy",()=>A.w("^\\W*(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*(?:(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)[\\s,]+)?(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)[\\s,]+)*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))|\\d{1,2} ?(?:%|percent))((?:[\\s,]+(?:(?:minus|less|after|but|and|then|however|although|they|he|she|it|that|the|airline|hotel|store|shop|landlord|company|seller|i|we|me|kept|keep|keeps|charged|charge|took|take|deducted|withheld|had to|paid|pay|was|cost|costs|for|of|a|an|as|my|myself|with|off)|(?:(?:return |the )?(?:shipping|postage|label)|(?:a |the )?(?:restocking|cancell?ation|handling|service|processing|return|selling|seller) (?:fee|charge)|fees?|commission|repairs?|cleaning|damages?|ebay|ups|fedex|usps)|(?<=for )[a-z]+))*)\\W*$"))
w($,"eT6","dJx",()=>A.w("\\d.*\\b(?:returned|returning|sent|took|brought|shipped|gave|sending|taking) (?:(?:half|some|part|most|all|one|two) of )?(?:it|them|that|those|these|half|everything)\\b|\\b(?:reimbursed|refunded|covered|paid) (?:half|a third|a quarter)\\b"))
w($,"eTb","dJB",()=>A.w("^(\\D*(?:\\d \\D*)?)([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))[\\s,]+(?:and |but )?one (?:of them |of those )?(?:is going|went|goes|has gone) back[\\s,]+(?:for |that.s )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent)))\\W*$"))
w($,"eTi","d9C",()=>A.w("^\\W*(?:(?:oh|and|then|so|um|uh|also|okay|yesterday|today)\\W+)*(?:(?:i|we) )?(?:just |finally |also )?(?:returned|sent back|took back|brought back|(?:amazon|zara|zalando|ikea|target|h&m|online) returns?|[a-z&]+ refunded(?: me)?(?: for)?(?: the| my)?|(?:sent|took|brought|returned|sent back|took back|brought back) (?:the|my|a|two of|one of)|sold (?:the|my|a)|sent|brought)\\W*$"))
w($,"eTc","dJC",()=>A.w("^\\W*(?:(?:oh|and|then|so|um|uh|also)\\W+)*(?:my )?([a-z]+) (?:just |finally )?(?:paid me|gave me|sent me) back\\W*$"))
w($,"eT8","dJz",()=>A.w("^\\W*(?:(?:oh|and|then|also|so|um|uh|okay|ok|well)\\b\\W*)*"))
w($,"eT4","dJw",()=>A.w(y.a))
w($,"eTj","d_7",()=>A.w("[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:%|percent))"))
w($,"eT2","dJu",()=>A.w("\\b(?:yesterday|today|(?:on |last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day|last week)\\b"))
w($,"eTu","dJQ",()=>C.b.b0(C.c.c0("i you he she it we they me him her us them the a an this that these those my\nyour his our their there here on in at of to for from by with as so or but and\nif when because well oh boy ah um uh hmm hm okay ok yeah yes yep right alright\nsorry wait hold sec second moment let look looking looked see saw seen check\nchecked checking just now actually really exactly precisely precise basically\nprobably maybe perhaps apparently obviously honestly honest anyway though\nstill only even about around roughly approximately almost nearly close closer\nsomewhere something like more think thought guess believe remember remembered\nrecall correctly mean meant know knew sure say says said saying told tell tells\nread reading misread misheard mistake mistaken wrong correct incorrect error\ntypo oops whoops figure number price prices amount sum total bill receipt slip\napp bank card statement account screen display website site online email\nconfirmation invoice check tag label sign register till cashier waiter\nwaitress driver clerk guy lady man woman wife husband friend mom mum dad\nbrother sister boyfriend girlfriend partner is was were are be been being am\nhas had have having do did does done came come comes coming ended up end\nfinally final eventually out turned turns turn went go going got get gets paid\npay cost costs costing charged charge charges charging asked wanted wants took\ntakes shows showed showing shown stands stood listed written wrote put typed\nentered should could would must might may will can not no isn't wasn't don't\ndidn't than all everything altogether overall whole full what where how which\nwho then before earlier too also very quite bit little lot\n's 're 've 'd it's that's i'm i've i'd they're should've must've could've\nwould've there's let's what's paypal reality fact truth memory head\nrounded dollars rang ring rung ringing giving given handed billed billing\nlooks look like booking confirmation reservation menu cheaper cheap expensive\npricier higher lower dearer raised upped increased reduced dropped went going\napps phone computer website page order receipts bills machine terminal reader\ncharge fee tax included including inclusive everybody someone somebody staff\nserver barista bartender boss owner seller shop store place lady guys folks\nreckons reckon figured figure calculated counted recounted added adding math\nmaths swear bet promise pretty certain positive believed forgot forget\nremembering noticed notice realized realised heard hear read quoted quote\nestimate estimated agreed settled negotiated haggled bargained new real true\nproper official officially supposedly allegedly weird funny strange crazy wow\ndamn shoot geez gosh god man dude anyways basically literally simply after\nwhile since until yet ever never once now today's whatever anyway alas sadly\nunfortunately luckily thankfully mine ours pen note clue idea double printed brought off remembers prices these days sticker found paying down stopped being such thing things dollar bucks pounds euros quid\n",B.b("\\s+",!0,!1,!1)),new A.bYG()).iC(0))
w($,"eTq","dJM",()=>A.w("\\b(?:instead|of (?:that|it)|(?:and|the) (?:mom|mum|dad|brother|sister|friend|husband|wife) \\D?\\d\\S*|again|later|with (?:a |an )?\\D?\\d\\S*|to me|gave|back|left|minus|plus|more than|less than|each|every|tip|(?<!up |down |looking )at \\D?\\d\\S*|(?<!\\b(?:it|is|was|them) )for \\D?\\d\\S*|(?:not|wasn't|isn't|no) \\D?\\d\\S*|(?:i|we) (?:have|had|got) \\D?\\d\\S*|could(?:n't)? have|would have|was going to|thought (?:it|that)|and \\D?\\d\\S*|or \\D?\\d\\S*)(?!\\w)|\\d ?(?:%|percent|am|pm|minutes?|hours?|days?|people|years?)|\\d:\\d"))
w($,"eTp","dJL",()=>A.w("^\\W*(?:(?:oh|and|also|then)\\W+)*([a-z][a-z'. -]*?) (?:for )?\\D?\\d\\S*\\W*$"))
w($,"eTw","dJS",()=>A.w("^\\W*((?:(?:oh|and|also|then)\\W+)*)([a-z][a-z'. -]*?)\\W*$"))
w($,"eTt","dJP",()=>A.w("\\b(?:is|was|were|be|been|being|it's|that's|says?|said|shows?|showed|paid|pay|cost|costs|came|comes|come|got|get|took|take|want(?:s|ed)|charged?|billed|turns|turned|ended|gave|told|look(?:s|ed|ing)?|saw|see|check(?:ed|ing)|read|misread|rang|made|make|found|swear|bet it|think|guess|believe|remembers?)\\b"))
w($,"eTs","dJO",()=>A.w("[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?![\\d%])"))
w($,"eTr","dJN",()=>A.w("^\\W*(?!.*\\b(?:clock|weather|temperature|scale|score|thermometer)\\b)[a-z' ]{2,40} (?:says?|said|shows?|showed|reads|stopped at|is for|was for)(?: that)?(?: it(?:'s| is| was))? \\D?\\d+(?:[.,]\\d+)?\\W*$|\\bgave it to me for \\D?\\d+(?:[.,]\\d+)?\\W*$"))
w($,"eTv","dJR",()=>A.w("^\\W*[a-z' ]*\\b(?:is|live|lives|are) (?:at|on) (?:number|floor) \\d+\\W*$|^\\W*(?:i|we)(?: still)?(?: have|'ve got| got) \\D?\\d+\\S* left\\b[^\\d]*$|^\\W*(?:the |my )?next (?:visit|appointment|time|game|show|class) is\\b.*$"))
w($,"eU7","dKt",()=>A.w("\\b(payment|installment|instalment|rate|part|lottery|lotto|numbers?)[\\s,]+(?:number )?\\d{1,2}(?:st|nd|rd|th)? (?:out )?of \\d{1,3}\\b(?=.*\\d)"))
w($,"eWh","dMu",()=>A.w("[\\s,]+(?:(?:they|it|that|which|and|but)\\W+)*(?:(?:was|were|is|are|got)\\W+)?(?:(?:reduced|marked down|on sale|discounted|on offer|down)[\\s,]+)+(?:and )?(?:they |it )?(?:went )?(?:down )?from ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:down )?to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eTT","dKe",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(.*?[a-z]) (?:there|out|one way|to get there|on the way there|outbound) (?:was |for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:(?:the way |on the way |the )?back|home|return(?: (?:flight|trip|ticket|journey|ride))?) (?:was |for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eUD","dKX",()=>A.w("(?<=[a-z] )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:the )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?=\\W*$|,| and )"))
w($,"eX5","dNg",()=>A.w("\\b(?:two|2|three|3) for (?:one|1|two|2)\\b(?: (?:deal|offer))?(?=.*\\d)"))
w($,"eU4","dKq",()=>A.w("^\\W*(?:(?:i have|i got|we have|just|okay)\\W+)*(?:two|three|four|five|six|[2-6]) (?:things|items|expenses|entries|bookings)\\b[\\s,:]+(?=[a-z])"))
w($,"eV_","dLh",()=>A.w("[\\s,]+(?:including|incl\\.?|inclusive of|which includes|that includes)(?: (?:a|the))? (?:(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) (?:of |for )?(?:a )?)(?:deposit|tax|vat|shipping|delivery|postage|service)(?: (?:fee|charge|costs?))?\\b"))
w($,"eVz","dLO",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:more than (.+? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?:,)? i (?:didn't|did not|haven't) sp(?:end|ent)|i (?:didn't|did not|haven't) sp(?:end|ent) more than (.+? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)))(?: today)?\\W*$"))
w($,"eWt","dMF",()=>A.w("^(.*[a-z].*?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)))[\\s,]+(?:and )?(?:at )?([a-z][a-z'\u2019& -]*?) (?:was |is |cost )?(?:exactly |just )?(?:the same|the same amount|just as much|as much|(half) (?:of that|as much|that))\\W*$"))
w($,"eWs","dME",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:at )?([a-z][a-z'\u2019& -]*?) (?:was |is |cost )?(?:exactly |just )?(?:the same|the same amount|just as much|(half) (?:of that|as much|that))\\W*$"))
w($,"eTN","dK8",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so)\\W+)*(?:(?:that|it|this) )?(?:belongs?|goes|should go|put (?:that|it)) (?:to|in|into|under|with) (?:the )?([a-z][a-z' ]*?)[\\s,]+(?:(?:and|so|but)\\W+)*(?:please )?(?:create|make|add|set up) (?:that|it|one|this)(?: (?:please|for me))?\\W*$"))
w($,"eUO","dL6",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|sorry|actually)\\W+)*(?:i|we)(?:'ve| have| had)? (?:already )?(?:had|have|got|entered|added|booked|logged|noted|recorded|put in|said) (?:that|it|this)(?: one)?( already| before| earlier| in there)?\\W*$"))
w($,"eXd","dNo",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|also)\\W+)*(?:there (?:was|were)|(?:that|it) (?:also )?(?:included|had|has|includes)) (?:also )?(?:(?:some|a|an|the) )?(?:([a-z][a-z' -]*?) (?:for|worth|at) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:of |worth of |for )?([a-z][a-z' -]*?))(?: (?:in|on) (?:there|it|that))(?: too| as well| also)?\\W*$"))
w($,"eWV","dN6",()=>A.w("^\\W*(?:please )?(?:subtract|deduct|take)(?: (?:off|away))? (?:that|it)(?: (?:off|away))?(?: (?:from|off)(?: of)? (?:it|that|the first(?: one)?|the other(?: one)?))?(?: again| please)?\\W*$"))
w($,"eUi","dKD",()=>A.w("^\\W*(?:(?:and|but|oh)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:that|it|which) (?:was|were|is) (?:(?:a|the|my) )?(?:deposit|refund)\\b.*$"))
w($,"eU8","dKu",()=>A.w("^\\W*(?:\\d\\W+){2,}\\d\\W*$"))
w($,"eVe","d9J",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:please|can you|i want|i need|let's)\\W+)*(?:create|make|add|set up|new) (?:me )?(?:(?:two|three|four|2|3|4) )?(?:new )?categories(?: (?:called|named|for))?[\\s,:]+([a-z][a-z' ,&-]*?)\\W*$"))
w($,"eWe","dMr",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?(?:(?:one|transfer|money|amount)? ?(?:to|into|for) )?(?:the |my )?([a-z][a-z ]*?)(?: (?:one|transfer|deposit|amount))? was (?:actually |only )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eXg","dNr",()=>A.w("[\\s,]*\\b(?:was|were|originally|used to be) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|it's|is|are)\\W+)*now (?:only )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eWi","dMv",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:it|that|they) (?:was |were |is |got )?)?(?:reduced to|down to|marked down to|on sale for|now(?: only)?|more precisely|more exactly|to be (?:exact|precise)|exactly) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eVl","dLB",()=>A.w("^\\W*(?:(?:it|that|which)\\W+)?(?:doesn't|does not|didn't) exist(?: yet)?[\\s,]+(?:(?:so|and|then|please)\\W+)*(?:make|create|add) (?:it|that|one)\\W*$"))
w($,"eXs","dND",()=>A.w("^\\W*that(?:'ll| will| would|'d) be \\D?(\\d[\\d.,]*)"))
w($,"eX7","dNi",()=>A.w("^\\W*(?:first(?: at| to)? )?([a-z][a-z' &-]*?)[\\s,]+(?:and )?then (?:(?:at|to) )?([a-z][a-z' &-]*?)[\\s,]+((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:then )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eVO","dM0",()=>A.w("^\\W*(?:the )?(?:one|first)(?: one)? (?:was |cost )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:the )?(?:other|second)(?: one)? (?:was |cost )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:at|for|from) (.+?)\\W*$"))
w($,"eUc","dKy",()=>A.w("\\b((?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)),? (?:and )?not (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$"))
w($,"eUf","dKB",()=>A.w("^\\W*(?:(?:okay|so|now|the|my)\\W+)*((?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day))['\u2019]?s (?:expenses|spending|purchases|receipts|entries)\\W*$"))
w($,"eUE","dKY",()=>A.w("\\bfrom (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) down to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eWR","dN2",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(.*?[a-z]) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:there|out|one way)[\\s,]+(?:and )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:for )?the way )?(?:back|home|return)\\W*$"))
w($,"eWq","dMC",()=>A.w("^(.*[a-z].*?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)))[\\s,]+(?:and )?(?:the )?same(?: amount)?(?: again)? (?:at|for) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eWr","dMD",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?same(?: amount)?(?: again)? (?:at|for) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eUq","dKL",()=>A.w("^\\W*(?:(?:and|so)\\W+)*(?:each(?: one)?(?: of us)?|everyone|everybody|every person) (?:pays|paid|is paying|gets|takes|covers)?\\s*(?:(?:a|one|their|his|her) )?(half|third|quarter)\\W*$"))
w($,"eVw","dLM",()=>A.w("^\\W*(?:(?:and|but|so)\\W+)*(?:i|we) (?:didn't|did not|haven't|have not) (?:spend|spent|buy|bought|have|had|pay|paid)(?: (?:for|on))? (?:any ?thing )?(?:more|else)(?: (?:today|yesterday|than that))?\\W*$"))
w($,"eV3","dLl",()=>A.w("^\\W*(?:(?:oh|and|but|no|nope|wait|actually|sorry|well|yeah)\\W+)*(?:i did|i paid(?: (?:for )?(?:it|that|this))?(?: myself)?|it was me|that was me|i got (?:it|that|this)(?: one)?|(?:just )?(?:kidding|joking)|i'm (?:just )?(?:kidding|joking)|(?!(?:i|we) )(?:he|she|they|[a-z]+) (?:didn't|did not)(?: pay)?(?: (?:for )?(?:it|that))?)(?: (?:actually|after all|though|myself))*\\W*$"))
w($,"eUw","dKR",()=>A.w("^\\W*(?:(?:and|so|okay|no|but)\\W+)*(?:(?:that's|that is|it's|is) (?:fine|okay|ok|good|alright|all right)(?: (?:like that|that way|as is))?|keep (?:it|the rest|the change)|(?:the )?rest is (?:the )?tip|no change)\\W*$"))
w($,"eWw","dMI",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the (?:pump|till|register|terminal|display|screen|meter|app|bill|cashier) (?:says|said|shows|showed) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|(?:it's |it was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:it says(?: here| on the receipt)?|says here|is what it says(?: here)?|according to the receipt|to be (?:exact|precise)|exactly|on the dot))\\W*$"))
w($,"eW5","dMi",()=>A.w("^\\W*(?:(?:that was|that is|it was|and|so)\\W+)*(?:per|a|each) (?:night|day|week)[\\s,]+(?:(?:and|we|i|it|was|were|stayed|there|for|had)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:nights?|days?|weeks?)\\W*$"))
w($,"eXt","dNE",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:with|including|incl\\.?) (?:the )?([a-z]+)(?: it was| it's| that's)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|(?:i |we )?(?:paid |gave )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:with|including|incl\\.?) (?:the )?([a-z]+))\\W*$"))
w($,"eXr","dNC",()=>A.w("^\\W*(?:(?:and|but|oh)\\W+)*(?:that|it|those|they|there) (?:was|were) (?:for )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?!times|nights|days|hours|weeks|people|persons|of us|dollars|bucks|pounds|euros|quid|cents)[a-z]+s\\W*$"))
w($,"eUl","dKG",()=>A.w("^\\W*(?:(?:oh|no|wait|actually|and)\\W+)*(?:i )?(?:(?:don't|do not) (?:need|want) (?:that|it|this)(?: (?:one|anymore|after all))?|(?:that|it|this)(?: one)? (?:can|should|has to|needs to) (?:go|be (?:deleted|removed)))\\W*$"))
w($,"eV6","dLo",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:knock|shave|cut|drop) (?:off (?:another )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) off)(?: (?:of )?(?:that|it))?\\W*$"))
w($,"eX2","dNd",()=>A.w("(?<![\\d.,$\xa3\u20ac])(\\d{1,3}) (\\1\\.\\d\\d)(?!\\d)"))
w($,"eVs","dLI",()=>A.w("^\\W*([a-z][a-z'&. -]*?(?:, [a-z][a-z'&. -]*?)*,? and [a-z][a-z'&. -]*?),? ([$\xa3\u20ac]?\\d[\\d.]*(?:(?:, | |,? and )[$\xa3\u20ac]?\\d[\\d.]*)+)\\W*$"))
w($,"eUo","dKJ",()=>A.w("^\\W*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) each for ([a-z]+)(?:'s)? and ([a-z]+?)(?:'s|s)? (?:gifts?|presents?)\\W*$"))
w($,"eTG","dK1",()=>A.w("\\b(?:an?|one) ([a-z]+(?: [a-z]+)?) for ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) and (?:another )?(?:one|another) for ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eU5","dKr",()=>A.w("^\\W*(?:two|2) ([a-z]+(?: [a-z]+)?)[\\s,]+(?:for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) and ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eUQ","dL8",()=>A.w("\\bhalf (?:of )?(?:my|our) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?= [a-z]+ and\\b)"))
w($,"eWI","dMU",()=>A.w(",? (?:\\d+|two|three|four|five|six|seven|eight|nine|ten|\\w+ty) something,? (?:(?:like|say|maybe|make it|call it|i think|probably) )+(\\D?\\d[\\d.]*)"))
w($,"eWD","dMP",()=>A.w("^(\\W*(?:(?:and|then|so|yesterday|today|i|we)\\W+)*)(?:(?:did|do|went|gone|was|were) )?(?:(?:my|the|our|some|a bit of|a little) )?(?:shopping|shop) (?:at|in) (?=[a-z])"))
w($,"eUs","dKN",()=>A.w("^\\W*(?:(?:we|i|let\\x27s|and|oh)\\W+)*(?:(?:split (?:it|that|this|the bill)|go|went|did|do|going) (?:fifty[ -]fifty|50[ -]50|in half)|(?:go|went|going) halves)(?: on (?:it|that|this))?\\W*$"))
w($,"eVg","dLw",()=>A.w("\\b\\d{1,4}[ -]?(?:watt|volt|amp|mah|gb|tb|megabyte|gigabyte)s? (?=[a-z][^\\d]*\\d)"))
w($,"eXp","dNA",()=>A.w("^(\\W*(?:for )?)(?:an?|one|two|three|four|\\d{1,2}) (?:day|week|month|year)(?:s|\\x27s|s\\x27)?(?: worth)? of (?=[a-z][^\\d]*\\d)"))
w($,"eTK","dK5",()=>A.w("^\\W*(?:at|around) (?:\\d{1,2}|nine|ten|eleven|twelve|noon)(?: (?:am|pm|a\\.m\\.|p\\.m\\.|o\\x27clock))?[\\s,]+(?=(?:i|we) [^\\d]*\\d)"))
w($,"eWf","dMs",()=>A.w("^\\W*pump (?:number )?\\d{1,2}[\\s,]+(?=\\D?\\d)"))
w($,"eVF","dLT",()=>A.w("\\b((?:gate|studio|platform|route|terminal|aisle|exit) )\\d{1,3} (?!(?:and|also|then|oh|for|bucks|dollars|on|at)\\b)(?=[a-z][^\\d]*\\d)"))
w($,"eVa","dLs",()=>A.w("^(\\W*(?:bus|line|tram|train|subway) )(?:number )?\\d{1,3}, (?=\\D?\\d+\\.\\d\\d\\W*$)"))
w($,"eTW","dKh",()=>A.w("(?<=\\b(?:split|divide|share)(?: (?:it|that|this|them|the bill))?(?: up)? )(?:by|into|in|among|amongst) (?=(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: ways| people| parts| of us)?\\W*$)"))
w($,"eWJ","dMV",()=>A.w("^\\W*(?:and |we )?(?:split|divided?) (?=(?:by|between|among|into) )"))
w($,"eVI","dLW",()=>A.w("\\b((?:split|divided?|shared?)(?: (?:it|that|this))? (?:up )?(?:between|among|amongst|by)) (?:the |all )(?=(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) of us)"))
w($,"eXk","dNv",()=>A.w("^\\W*(?:(?:it was|that was|a|and|oh)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)[ -]?way split\\W*$"))
w($,"eVn","dLD",()=>A.w("^(\\W*[a-z][a-z ]*?) (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:(?:but|and) )?my (?:share|part|half) (?:was|is|came to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eVk","dLA",()=>A.w("^\\W*(?:(?:oh|and|but|so|well)\\W+)*(?=.*\\b(?:only|just|mine|my|me|each|i|everyone|everybody)\\b)(?:(?:only|just|i|everyone|everybody|pays|paid|pay|my share is|my share was|my part is|owe)\\W+)*(an?|one|two|three) (half|halves|thirds?|quarters?|fourths?|fifths?)(?: of (?:that|it|this))?(?: (?:is|was))?(?: (?:mine|for me|on me|my share|each))?\\W*$"))
w($,"eWZ","dNa",()=>A.w("^\\W*(?:(?:oh|and|but|so|well)\\W+)*(?!(?:i|we|only|just|my|everyone|everybody|and|then|also|that|it)\\b)[a-z]+ (?:pays?|paid|covers?|covered|takes?|took|owes(?: me)?|chips in|is paying) (an?|one|two|three) (half|halves|thirds?|quarters?|fourths?|fifths?)(?: of (?:that|it|this))?\\W*$"))
w($,"eXw","dNH",()=>A.w("((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:with|at|and got|but got) (?:a )?(\\d{1,2} ?(?:percent|%)) (?:off|discount)\\b"))
w($,"eWd","dMq",()=>A.w("((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:plus|with) (?:the )?tip[\\s,]+((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?=\\W*$)"))
w($,"eVc","dLt",()=>A.w("^\\W*([a-z][a-z ]*?) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?make (?:that|it|this) a (?:new )?category\\W*$"))
w($,"eUd","dKz",()=>A.w("^\\W*and (yesterday|today|(?:on )?(?:mon|tues|wednes|thurs|fri|satur|sun)day) (?:the )?same(?: again)?\\W*$"))
w($,"eV1","dLj",()=>A.w("\\b(invoice|bill|rent|fine|ticket|loan) (?:is |was )?(?:paid|came in at|came to|came out at|ran to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eW2","dMf",()=>A.w("\\b(?:pay|paid|paying|put) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:off|towards?|onto|down on) (?:the |my |our )?(credit card|loan|mortgage|debt|car loan|student loan)\\b"))
w($,"eW9","dMm",()=>A.w("((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:per person|per head|a head|each|apiece)[\\s,]+(?:and )?(?:we were|there were|we are|we're|for) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?(?=\\W*$)"))
w($,"eWB","dMN",()=>A.w("^\\W*my (?:share|part|half) of (?:the |our )?([a-z][a-z ]*?) (?:was|is|came to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?=\\W*$)"))
w($,"eUz","dKT",()=>A.w("^\\W*(?:(?:it was|that was|on|no)\\W+)*the first of (?:the|this) month\\W*$"))
w($,"eVD","dLS",()=>A.w("^\\W*(?:(?:please|hey|oh|and|can you|could you)\\W+)*(?:note to self|(?:make|take) a note(?: of| that| for)?|(?:take )?note(?: down| that)?|remember|reminder|for the record)[\\s,:]+(?=\\D?\\d)"))
w($,"eUZ","dLg",()=>A.w("^\\W*(?:(?:oh|and|but)\\W+)*(in (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|an?|one) (?:days?|weeks?))\\W*$"))
w($,"eWY","dN9",()=>A.w("^\\W*(?:(?:and|oh|so)\\W+)*(the \\d{1,2}(?:st|nd|rd|th))[\\s,]+(?!(?:of|was|is|every|each|one|entry|thing|and|to|birthday|time)\\b)(?=[a-z])"))
w($,"eXo","dNz",()=>A.w("\\b(?:(?:last|this past|the past|over the) weekend)(?:'s)?\\b"))
w($,"eXn","dNy",()=>A.w("\\b(?:this |the )?week(?:'s|s|ly) shopping\\b"))
w($,"eTU","dKf",()=>A.w("\\bbottle (?:deposit )?(?:returns?|refund)\\b"))
w($,"eV7","dLp",()=>A.w("\\b(?:every month|monthly|each month) on the last day(?: of (?:the|every|each) month)?\\b|\\bon the last day of (?:every|each) month\\b"))
w($,"eVf","dLv",()=>{var v="no it was {1}",u="minus {1}",t="delete that",s="plus {1} tip",r="put that in a new category {1}",q="{2} of that was {1}"
return B.d([new B.c(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:it|that|they) )?(?:(?:was|were|got) )?(?:marked down|knocked down|discounted|down) to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.c(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it (?:was|is|should be) |make (?:it|that) )?(?:double(?: (?:it|that|the (?:price|amount)))?|twice (?:as much|that|the (?:price|amount)))\\W*$"),"times two"),new B.c(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:returned|took|sent|brought) (?:it|them|that)(?: back)?[\\s,]+(?:and )?(?:i )?got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) back\\W*$"),u),new B.c(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:returned (?:it|them|that)|(?:took|sent|brought) (?:it|them|that) back)(?: (?:again|already))?\\W*$"),t),new B.c(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:instead of|rather than) (?:the )?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"),v),new B.c(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:let's )?say |call it |make it )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:to round (?:it )?(?:up|off)|to be safe|to be on the safe side|to keep it simple)\\W*$"),v),new B.c(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:it|that|this|they) )?(?:(?:was|got|is|has been|is getting) )?cancell?ed(?: (?:it|that|on us))?\\W*$"),t),new B.c(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i|we) )?(?:got upgraded|upgraded|had to pay|added [a-z]+|extended it) (?:for )?(?:another )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:more|extra|on top)\\W*$"),s),new B.c(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it |the price |that )?(?:went|goes|has gone|is|was) (?:up|down) to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: now)?\\W*$"),v),new B.c(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:got |paid |it was |was |only )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:in the end|after all|this (?:time|month|week|year))\\W*$"),v),new B.c(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*it's ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) this (?:time|month|week|year)\\W*$"),v),new B.c(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it was |that's |that is )?without (?:the |my )?[a-z]+[\\s,]+(?:it was |it's |that's )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.c(A.w("^\\W*(?:into |in |under )?(?!(?:and |oh )?(?:that|it|a|the|make|new|create|add|start)\\b)([a-z][a-z ]*?),? (?:that's |it's |as |that is )?(?:a )?new(?: (?:one|category))?\\W*$"),r),new B.c(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:create|make|add) (?!a\\b|the\\b|that\\b|it\\b|an\\b)([a-z][a-z ]*?) for (?:that|it|this)\\W*$"),r),new B.c(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:write|jot down|put down) (?!that\\b|it\\b)([a-z][a-z ]*)\\W*$"),"add a note {1}"),new B.c(A.w("^\\W*no,? (?:just|only|rather|simply) ([a-z][a-z ]*)\\W*$"),"no {1}"),new B.c(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:a )?(\\d{1,2}) ?(?:percent|%) tip\\W*$"),"with a {1} percent tip"),new B.c(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?tipped (?:him |her |them )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),s),new B.c(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:paid|used|covered) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:of (?:it|that) )?(?:with|from|by|on) (?:a |my |the )?(?:gift card|voucher|coupon|store credit|points)\\W*$"),u),new B.c(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:a |the |my |with )?(?:[a-z]+ )?(?:discount|voucher|coupon|rebate) (?:of |for |was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),u),new B.c(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i (?:only |just )?owe|(?:my|mine) (?:(?:share|part|half) )?(?:is|was|came to)) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.c(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?!(?:i|we|you|and|then|just|only|also|had|have|that|it) )[a-z]+ (?:covers|covered|pays for|paid for) (?:the |his |her |their )?[a-z ]+?[\\s,]+((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),u),new B.c(A.w("^\\W*((?:both|all|each)(?: of them)?) (?:split )?in half\\W*$"),"split both in half"),new B.c(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:that|it|this|which) (?:includes|included|contains|has) (?:the |an? |some )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ([a-z][a-z ]*?)\\W*$"),"{1} of that was {2}"),new B.c(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z][a-z ]*?) (?:was|were|is|cost) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:that|it|this)\\W*$"),q),new B.c(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z][a-z ]*?) alone (?:was|were|cost) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),q),new B.c(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:a (?:bit|little|touch) |slightly )(?:less|more|cheaper|higher|lower)[\\s,]+(?:it was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.c(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:nights|days|of them|people|times|weeks|months)[\\s,]+so ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.c(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:minus|less) (?:the|my|a) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:deposit|discount|voucher|coupon|credit|refund|cashback)\\W*$"),u),new B.c(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:we were|there were) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?[\\s,]+(?:and|so) (?:we )?(?:split|shared) (?:it|that|the bill)\\W*$"),"split that between {1}"),new B.c(A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?!(?:i|we|you|just|only|and|then|also|that) )[a-z]+ (?:paid|gave me|chipped in|put in) (?:his|her|their) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),u)],x.w)})
w($,"eV4","dLm",()=>A.w("^\\W*(?:(?:oh|and|but|well|so)\\W+)*(?:(?:(?:that's|that is|that was|it's|it was|which is|just|only|already)\\W+)*my (?:share|part|portion|half)|(?:(?:i|we) )?(?:paid|used|covered) (?:it|that|all of it|it all|everything) (?:all )?(?:with|from|on) (?:a |my |the )?(?:gift card|voucher|store credit|points)|no split(?:ting)?(?:[\\s,]+(?:it's |it was )?(?:all|just|only) (?:me|mine))?|(?:he|she|they|[a-z]+)(?:'ll| will|'s going to| is going to|'re going to) (?:pay me back|give (?:it|that) back(?: to me)?|venmo me|settle up)(?: (?:later|soon|tomorrow|next week))?|(?:a bit |much |way |even )?(?:less|more|cheaper) than (?:last|the last|usual|normal|expected|i thought)(?: (?:month|week|time|year|one))?)\\W*$"))
w($,"eV2","dLk",()=>A.w("^\\W*(?:(?:and|but|oh|so)\\W+)*(?:the |my |our )?([a-z]+) (?:is|starts|begins) on the \\d{1,2}(?:st|nd|rd|th)\\W*$"))
w($,"eVx","d9K",()=>B.d([A.w("^\\W*(?:look[\\s,]+)?(?:\\d|two|three|four|five|six) (?:pigeons|squirrels|geese|seagulls|crows|cows|sheep|bikes|trucks|cyclists|police cars|minutes|miles|floors|stairs|steps)\\W*$"),A.w("^\\W*(?:look[\\s,]+)?(?:\\d|two|three|four|five|six) (?:dogs|cats|cars|birds|kids|people|buses|cops|ducks|horses|guys|girls|boys)\\W*$"),A.w("^\\W*(?:row|seat|table|gate|floor|aisle) \\d{1,3}[a-z]? (?:and )?(?:row|seat|table|gate|floor|aisle) \\d{1,3}[a-z]?\\W*$"),A.w("^\\W*(?:the |my |our )?(?:kids|children|boys|girls|twins) (?:are|were) \\d{1,2}(?: and \\d{1,2})?\\W*$"),A.w("^\\W*(?:i'll|we'll|i will|let me) (?:take|have) (?:one|two|three|four|\\d)(?: of (?:them|those|these))?(?: please)?\\W*$"),A.w("\\b(?:(?<!smoke |fire )alarm|timer|limit|temperature|thermostat|(?<!\\ban )oven|volume) (?:is |was |set |goes off )*(?:is|set|at|to) \\d{1,3}\\b[^\\d]*$|\\b(?:alarm|timer|oven) (?:is |was )?set (?:at|for|to) \\d|\\btimer for \\d"),A.w("^\\W*turn (?:it|that|this|the [a-z]+) (?:up|down) to \\d{1,3}\\W*$"),A.w("\\b\\d (?:nil|to nothing|all)\\W*$"),A.w("^\\W*(?:(?:just|please|okay|ok|oh|wait|hang on|hold on|yeah|give (?:me|us)|in|about|for)\\W+)*(?:(?:a|one|two|a few|a couple of|half a|half an|five|ten) (?:more )?(?:seconds?|secs?|minutes?|mins?|moments?|hours?|ticks?))(?: please)?\\W*$"),A.w("^\\W*(?:is|are|was|were|does|do) (?:the |it |that |they )?(?:[a-z]+ )*(?:open|closed|until|till) .*\\d\\W*$"),A.w("\\b\\d{1,3} (?:years?|months?|weeks?|days?) old\\W*$"),A.w("^[^\\d]*\\b(?:has|have|had|with|got) \\d{1,4} (?:rooms|floors|people|kids|children|seats|tables|pages|stars|followers|likes|messages|emails|points|legs|wheels|employees)\\b[^\\d]*$"),A.w("^\\W*(?:it's|it is|they're|that's|they have)? ?(?:two|2) for (?:one|1)(?: [^\\d]*)?$"),A.w("\\bis at (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)? (?:in the (?:morning|evening|afternoon)|at night|tonight|today|tomorrow)\\W*$"),A.w("\\b(?:password|pass ?code|pin|pin code|zip code|post ?code|score|address|extension|room number|phone number) (?:is|was) .*\\d\\W*$"),A.w("^[^\\d]*\\b\\d{1,2}(?:st|nd|rd|th) (?:floor|street|avenue|place|birthday|time|row|class|grade)\\b[^\\d]*$"),A.w("^\\W*(?:(?:and|but|oh|so)\\W+)*(?:the |my |our )?[a-z]+(?: [a-z]+)? (?:is|starts|begins) (?:(?:coming|leaving|starting|opening|closing|arriving|landing|back|over|here|only) )?at (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.w("\\btomorrow (?:at|around|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.w("^[^\\d]*\\b(?:in|since|from|of) (?:19|20)\\d\\d\\b[^\\d]*$"),A.w("^\\W*(?:(?:testing|test|and|ok|okay|check)\\W+)*(?:one|1)\\W+(?:two|2)\\W*(?:three|3)?\\b[^\\d]*$|^\\W*test(?:ing)?\\W+(?:123|12)\\W*$"),A.w("^\\W*(?:is|was) (?:it|that) \\d+ or \\d+\\W*$"),A.w("^\\W*(?:(?:and|oh|it's|that's|this is|we're on|i'm on|on|the|take|read|watch)\\W+)*(?:(?:bus|train|line|route|flight|tram) (?:number )?\\d{1,4} (?:is|was|goes|leaves|comes|just|has)\\b[^\\d]*|(?:(?:bus|line|route|flight|tram) number|channel|version|chapter|page|episode|season|step|question|lesson|round|act|scene|volume) \\d{1,4}\\b[^\\d]*)$"),A.w("^\\W*(?:(?:and|oh)\\W+)*(?:my|our|his|her) (?:son|daughter|kid|boy|girl|baby|dog|cat|brother|sister|mum|mom|dad|grandma|grandpa|nephew|niece|friend|wife|husband) (?:is|was|turned|turns|will be) \\d{1,3}(?: [^\\d]*)?$"),A.w("^\\W*(?:(?:ok|okay|so|and|then)\\W+)*(?:let's|we|i|we'll|i'll|we should|we can) (?:meet|leave|left|go|start|eat|be there|talk|finish|wake up|got up)(?: up| there| again| today| tomorrow)* (?:at|by|around) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.w("\\b(?:ran|run|running|walked|walk|cycled|biked|swam|hiked|weighs?|weighed|jogged|rowed) (?:about |like |only )?\\d[\\d.,]* ?(?:k|km|kilometers?|kilometres?|miles?|steps|meters?|metres?|laps|lengths|kilos?|kg|pounds|stone|minutes|hours?)\\b[^\\d]*$"),A.w("^\\W*(?:please )?(?:press|dial|call|push) (?:the )?\\d+\\b[^\\d]*$"),A.w("^\\W*(?:[a-z]+ )?(?:can|could|may) (?:i|we) (?:please )?(?:have|borrow|get)\\b.*$"),A.w("^\\W*(?:(?:it is|it's|at|about|around|oh|ok|okay|so|it was)\\W+)*(?:five|ten|quarter|a quarter|twenty|twenty five|half|\\d{1,2})(?: minutes)? (?:past|to|till|after) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.w("\\b(?:leaves|leave|arrives|arrive|departs|opens|closes|starts|ends|boards|comes|gets here|get here|get there) (?:at|in|around|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?(?: minutes| mins| hours?)?\\W*$"),A.w("^\\W*(?:(?:i|we|he|she|they|you)(?:'ll|'m| will| am|'re| are) )?(?:be )?(?:(?:right )?(?:there|back|home|done|ready|with you|over)) (?:in|at|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?(?: minutes| mins| hours?)?\\W*$"),A.w("^\\W*(?:a )?table for (?:\\d{1,2}|one|two|three|four|five|six|seven|eight)(?: people)?(?:,? please)?\\W*$"),A.w("^\\W*(?:(?:ok|okay|so|alright|bye|yeah)\\W+)*(?:see|meet|catch|call|text|pick) (?:you|me|you up|me up)(?: (?:on|again))? .*(?:at|around|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.w("^\\W*(?:(?:and|oh)\\W+)*(?:he|she|they|[a-z]+)(?:'s| is|'re| are|'ll be| turns| turned) \\d{1,2}(?: (?:now|today|already|soon|years old|this year|next year|next month))+\\W*$"),A.w("^\\W*(?:(?:it's|its|my number is)\\W+)*\\+?\\d{3,4}[ -]\\d{3,4}(?:[ -]\\d{2,4})*\\W*$"),A.w("^\\W*(?:(?:on|at|it's|go to|we're|i'm|from|the)\\W+)*(?:floor|level|platform|gate|terminal|seat|row|aisle|room|exit|track|door|order number|number|lane|bay) \\d{1,4}[a-z]?\\W*$"),A.w("^\\W*(?:can|could|would|will) you (?:please )?(?:grab|get|bring|pass|hand|give|buy) (?:me |us |him |her )?(?:one|two|three|four|five|a couple|some|\\d)(?: more)? of (?:those|these|them)\\b.*$")],B.a4("F<cZ>")))
w($,"eU0","dKm",()=>B.d([A.w("^\\W*(?:but |and )?no [a-z]+ (?:this time|today|though|included)\\W*$"),A.w("^\\W*(?:and\\W+)?(?:(?:runs|goes)\\W+)?(?:until|till) (?:(?:i|we) (?:cancel|stop|quit|end|say)(?: (?:it|that|so|otherwise))?|further notice|whenever)\\W*$"),A.w("^\\W*(?:(?:ok|okay|yes|yeah|yep|alright|right|so|now|please|and|then)\\W+)*(?:book|save|log|submit|enter|store|record) (?:it|that|this|them|those|all of (?:it|them)|everything)(?: (?:please|now|all|down|like that))*\\W*$"),A.w("\\b(?:phone|doorbell|bell|alarm|baby|dog)(?:'s| is) (?:ringing|crying|barking|going off)\\b(?!.*\\d)"),A.w("^\\W*(?:(?:and|but|oh|well)\\W+)*(?:it's|it is|today is|today's) (?:only|already|just|still) (?:mon|tues|wednes|thurs|fri|satur|sun)day\\W*$"),A.w("^\\W*(?:(?:the|about|that|and|it was|roughly|exactly)\\W+)*same as (?:last (?:week|month|time|year)|yesterday|always|usual|ever|every (?:week|month|time))\\W*$"),A.w("^\\W*(?:(?:it was|somewhere|something)\\W+)*between (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) and (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"),A.w("^\\W*(?:(?:i'm|i am|but)\\W+)*not (?:quite |really |entirely )?sure (?:if|whether|about)? ?(?:it was |it's )?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) or (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"),A.w("^\\W*(?:that|it|this)(?: was|\\x27s) (?:right |just |shortly )?(?:before|after) (?:the |my )?[a-z]+\\W*$"),A.w("^\\W*(?:(?:no|oh|and|but)\\W+)*(?:that|it|this)(?: was|\\x27s| is) (?:already )?(?:with|including|incl) (?:the |my )?[a-z]+(?: already| included)?\\W*$")],B.a4("F<cZ>")))
w($,"eV0","dLi",()=>A.w("^\\W*(?:(?:no|oh|and|but)\\W+)*(?:that|it|this)(?: was|'s| is) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:with|including) (?:the |my )?[a-z]+\\W*$"))
w($,"eVS","dM4",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:only|just|rather|actually|make it|make that) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eWc","dMp",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:plus|add|another|and another)(?: another)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: more)?\\W*$"))
w($,"eXm","dNx",()=>A.w("^\\W*(?:(?:oh|and|but|so)\\W+)*(?:we're|we were|we are|there were) (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?\\W*$"))
w($,"eW4","dMh",()=>A.w("\\b(?:each|per|a head|apiece)\\b"))
w($,"eUJ","dL1",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i |we )?(?:told (?:him|her|them) to )?keep the change[\\s,]+|(?:i |we )?gave (?:him|her|them|the driver|the waiter|the waitress) )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eVv","dLL",()=>A.w("^\\W*(?:(?:oh|and|but|please|actually)\\W+)*(?:no|without(?: a| any)?|forget|never ?mind|remove|take out|delete|drop|clear) (?:the |a |any )?category\\W*$|^\\W*uncategori[sz]ed\\W*$"))
w($,"eTC","dJY",()=>A.w("^\\W*(?:and )?([a-z][a-z ]*? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:is |goes )?(?:also|too) )?(?:(?:in|into|under|to) )?(?:the )?([a-z]+)(?: too| as well| also)?\\W*$"))
w($,"eVh","dLx",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:merge|combine|join|add up|put together) (?:the )?([a-z]+) (?:and|with) (?:the )?([a-z]+)(?: together| into one)?\\W*$"))
w($,"eX3","dNe",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:double (?:the )?([a-z]+)|([a-z]+) (?:times two|twice|was double))\\W*$"))
w($,"eWj","dMw",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:rename|call|relabel) (?:the )?([a-z]+)(?: to| as|) ([a-z][a-z ']*?)(?: instead)?\\W*$"))
w($,"eXe","dNp",()=>A.w("^\\W*(?:was|is|did|were) (?:the |my )?([a-z]+) (?:really |cost )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eXy","dNJ",()=>A.w("\\b(?:one|a|an extra|1) (?:zero|nought|oh)s? too (?:many|much)\\b|\\b(?:drop|remove|delete|minus) (?:a|one|the last) zero\\b|\\bextra zero\\b"))
w($,"eXx","dNI",()=>A.w("\\b(?:one|a|1) (?:zero|nought)s? (?:too few|short|missing)\\b|\\b(?:add|missing|forgot|missed) (?:a|one|another) zero\\b|\\ba zero is missing\\b"))
w($,"eXq","dNB",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:went|did (?:it|that)|bought (?:it|that)|was there) twice(?:[\\s,]+(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) each(?: time)?)?\\W*$"))
w($,"eXu","dNF",()=>A.w("^\\W*(?:(?:and|so|but|oh)\\W+)*with (?:the |my |our |all )?[a-z][a-z ]*?[\\s,]+(?:it was |it's |that's )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eWE","dMQ",()=>A.w("^\\W*(?:(?:and|oh)\\W+)*so ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for (?:both|all|the two|the three|everyone|us)|in total|altogether|total)\\b[a-z ]*\\W*$"))
w($,"eWO","dN_",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:at|for|it was|that is|that's) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:each|apiece|per (?:night|day|person|piece)|a (?:night|day|piece))\\W*$"))
w($,"eUV","dLc",()=>A.w("\\b(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z]+\\W*$"))
w($,"eWF","dMR",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:that's|that is|that was|makes|only|just) )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for me|(?:is|was) mine|for my part)\\W*$"))
w($,"eUH","d9G",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:returned|took back|sent back|brought back) (?:the |my )([a-z]+)(?: (?:again|already|though))?\\W*$"))
w($,"eUC","dKW",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was|is|were) for (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: people| of us)?\\W*$"))
w($,"eUb","dKx",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was|were) (?:the day before|a day earlier)\\W*$"))
w($,"eVq","dLG",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:was|is) (?:wrong|not right|incorrect|a mistake)[\\s,]+(?:it (?:was|is) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eWQ","dN1",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it (?:was|is) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:instead of|not|rather than) (?:the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eXf","dNq",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:wasn't|was not|isn't|is not|wasnt) (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:(?:but|it was|it's|it is|that was)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eX0","dNb",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:tipped|left a tip of|gave a tip of) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for|at|on) (?:the )?([a-z]+)\\W*$"))
w($,"eXj","dNu",()=>A.w("^\\W*(?:(?:oh|no|wait|it's|its|it is|that's|they're|the|sorry)\\W+)*(?:other|wrong) way (?:a)?round\\W*$"))
w($,"eUj","dKE",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i|we) (?:didn't|did not|never|didnt) (?:take|have|buy|get|go to|took|had|bought|got|went to|pay for|paid for) (?:an? |the |any )?([a-z]+)\\W*$"))
w($,"eUg","dKC",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:delete|remove|cancel) (?:the )?([a-z]+)(?: and| then)? ([a-z][a-z ]* (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eXl","dNw",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) ways\\W*$"))
w($,"eTz","dJV",()=>A.w("^\\W*(?:(?:and|so|put)\\W+)*(?:both|all|everything|all of (?:them|it)|they both|they all)(?: (?:go|goes|belong|belongs))? in(?:to)? (?:there|it|that(?: one)?)\\W*$"))
w($,"eVo","dLE",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was |is )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:instead of|not|rather than) (?:the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eVp","dLF",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) plus ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:for )?(?:the )?tip)?\\W*$"))
w($,"eWS","dN3",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:was|is) (?:for )?(?:the )?([a-z]+)[\\s,]+(?:and )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:was|is) )?(?:for )?(?:the )?([a-z]+)\\W*$"))
w($,"eVm","dLC",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i|we) )?(?:mixed up|confused|swapped|switched|swap|switch) (?:the )?([a-z]+) (?:and|with) (?:the )?([a-z]+)\\W*$"))
w($,"eTD","dJZ",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:please )?(?:change|set|correct|update|put) (?:the )?(?:amount|price|sum|total) to|(?:i )?(?:exchanged|swapped|traded) (?:it|them|that|those) for|(?:(?:it|that) )?(?:could|might|may) (?:be|have been)|i think(?: it was| it's)?|was it \\d\\S*[\\s,?]+(?:yeah|yes|no|yep)|did i say \\d\\S*[\\s,?]+(?:it was|i meant|it's)|(?:(?:i have |i've )?no idea|(?:i'm )?not (?:so |really |quite )?sure)[a-z' ]*[, ]+(?:let's )?(?:say|make it|call it)) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: ones?| pair)?(?:[\\s,]+(?:(?:i'm )?not sure|actually))?\\W*$"))
w($,"eWN","dMZ",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:that|it)(?:'s| is) (?:a|my) (?:(?:monthly|running) )?subscription\\W*$"))
w($,"eVU","dM6",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i mean(?:t)? |it was )?(?:the )?((?:gas|electric|electricity|water|power|phone|internet|heating) bill)\\W*$"))
w($,"eWm","d9N",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:there and back|return(?: ticket)?|round trip|both ways)[\\s,]+(?:it was |so |was |for |is )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eWk","dMx",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?!(?:i|we|they)\\b)(?:my )?[a-z]+ (?:has )?(?:already )?(?:paid|gave|sent) me ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eWG","dMS",()=>A.w("^\\W*(?:(?:and|but|that was|i had that|i did that)\\W+)*(two|three|four|five|six|[2-6]) times (?:this|last|a) (?:week|month)\\W*$"))
w($,"eWa","dMn",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it was|that was|those were|they were) (\\d|two|three|four|five|six) [a-z]+ (?:at|for) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: each)?\\W*$"))
w($,"eWg","dMt",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:please )?(?:put|book|add) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:in|into|under|to|on) (?:the )?([a-z]+)\\W*$"))
w($,"eWW","dN7",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:please )?(?:take|leave|kick) (?:the |my )?([a-z]+) out(?: again| of (?:it|that|there))?\\W*$"))
w($,"eVu","dLK",()=>A.w("^\\W*(?:no|nope|wait|rather)\\W+([a-z]+)\\W*$"))
w($,"eVQ","dM2",()=>A.w("^\\W*(?:(?:and|but|oh)\\W+)*(?:that's|that is|that was|it's|it was)? ?(?:just |only )?one way[\\s,]+(?:so |and )?(?:times (?:two|2)|twice|both ways|double)\\W*$"))
w($,"eVN","dM_",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:one|another|another one) for (?:my )?[a-z]+[\\s,]+(?:for )?(?:the )?same(?: price| amount| again)?(?: too)?\\W*$"))
w($,"eWn","dMz",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?(?:ride|trip|way|journey|return) (?:back|home) (?:was|cost|is|came to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eUv","dKQ",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it was delivered|delivery|shipping|(?:they|it) (?:charged|cost))[\\s,]+(?:for )?(?:me )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) extra\\W*$|^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:plus )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:extra |more )?for (?:the )?(?:delivery|shipping|postage)\\W*$"))
w($,"eW3","dMg",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?first (?:payment|installment|instalment|part)(?: of (?:\\d|two|three|four|five|six|ten|twelve))?[\\s,]+(?:is |was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eTx","dJT",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )(?:only )?pay ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:a|per|every|each) month\\W*$"))
w($,"eTF","dK0",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:mum|mom|dad|grandma|grandpa|granny|nan|aunt [a-z]+|uncle [a-z]+|my (?:brother|sister|aunt|uncle|parents))) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eV5","dLn",()=>A.w("\\b(?:mum|mom|dad|grandma|grandpa|granny|nan|aunt [a-z]+|uncle [a-z]+|my (?:brother|sister|aunt|uncle|parents))\\b.*\\bgave me\\b|\\bfrom (?:mum|mom|dad|grandma|grandpa|granny|nan|aunt [a-z]+|uncle [a-z]+|my (?:brother|sister|aunt|uncle|parents))\\b"))
w($,"eU6","dKs",()=>A.w("^\\W*(?:(?:and|no|it was|that was)\\W+)*(?:\\d|two|three|four|five|six) ([a-z]+)(?: actually| in fact)?\\W*$"))
w($,"eTJ","dK4",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:make (?:it|that|them) (?:one|just one)|as one)\\W*$"))
w($,"eUK","dL2",()=>A.w("^\\W*(?:(?:and|but|oh)\\W+)*(?:i'll|i will|we'll|i should|i might) get (?:that|it|this|some of (?:it|that)) back\\b[^\\d]*$"))
w($,"eWx","dMJ",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:scrap|cancel|delete|scratch) (?:that|it) ([a-z][a-z ]* (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eUU","d9H",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:that|it) (?:also )?(?:includes?|included|has|had) (?:the |a |an |some )?([a-z][a-z ]*?),? (?:which|that|and that) (?:was|is|cost) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eX_","d9O",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:those|these|they) (?:were|are) (?:all |both )?(?:from )?(yesterday|(?:(?:on|last) )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$"))
w($,"eTO","dK9",()=>A.w("^\\W*(?:(?:and|so|it was|that was)\\W+)*(?:(?:all|both|everything) (?:from|at) (?!(?:the|my|our) (?:card|account))[a-z][a-z ]*|(?:\\d|two|three|four|five|six) (?:bottles|cans|tickets|people|adults|liters|litres|gallons|packs|slices|bags|boxes)|(?:at|for) \\D?\\d\\S*(?: \\w+)? (?:a|per) (?:liter|litre|gallon|kilo|pound)|\\d+ (?:liters|litres|gallons)|(?:it is |it.s )?due (?:on )?the (?:first|last|fifteenth|\\d+\\w\\w))\\W*$"))
w($,"eTL","dK6",()=>A.w("^\\W*(?:(?:oh|no|nope|wait|sorry)\\W*)+$|^\\W*(?:(?:oh|no|wait)\\W+)*(?:undo(?: that| it)?|go back|change (?:it|that) back|leave it|as it was)\\W*$"))
w($,"eV8","dLq",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:take|knock) (?:off )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: off)? for (?:the |my )?(?:empties|empty |bottles?|cans?|deposit|coupon|voucher|discount)\\b.*$"))
w($,"eUx","d9F",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the |my )?(?:insurance|insurer|company|employer|boss|work|office) (?:(?:will|already|always) )?(?:pays?|paid|covers|covered|reimburse[sd]) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: of (?:it|that))?\\W*$"))
w($,"eVy","dLN",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:not (?:the |my )?([a-z]+) after all|(?:i|we) (?:didn't|did not) (?:keep|take|buy|get) (?:the |my )?([a-z]+)(?: after all| in the end)?|no ([a-z]+) (?:actually|after all))\\W*$"))
w($,"eTS","dKd",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:both|all|they|it)(?: of them)? (?:together|altogether|combined)(?: (?:was|were|is|came to|cost|are))? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eXc","dNn",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was|were|is) (?:free|on the house|for free|complimentary|included)\\W*$"))
w($,"eWX","dN8",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?water (?:was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eXb","dNm",()=>A.w("^(?:electric|gas|heating|power|energy)"))
w($,"eTE","dK_",()=>A.w("^(.*\\b(uber|lyft|taxi|cab|train|bus|flight|ferry)\\b[^\\d]*(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)),? and (?:the )?(?:way |ride |trip )?back(?: home)?(?: was| for)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eUA","dKU",()=>A.w("^\\W*(?:i )?(?:gave|sent) (?:my )?([a-z]+ )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:his|her|their) birthday\\W*$"))
w($,"eVE","d9L",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i|they|we) )?(?:(?:got|had|gave me|gave us|there was) )?(?:a )?(?:\\d+ ?(?:percent|%) (?:off|discount)|discount)[\\s,]+(?:so |now |it was |that makes |makes |paid )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eXh","dNs",()=>A.w("^\\W*[a-z][a-z ]*? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:oh )?(?:no|wait|sorry)[\\s,]+(?:(?:wait|hang on|hold on|sorry|no)[\\s,]+)*(?:that|it) was (?:the|a) ([a-z]+(?: [a-z]+)? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eTP","dKa",()=>A.w("\\b((?:electric(?:ity)?|heating|power|energy)(?: bill)? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:and |plus )?(?:the )?)water (?=(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eVA","dLP",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:(?:was|were|is) (?:free|on the house|for free|complimentary|included|gone|out)|gone|away)\\W*$|^\\W*no ([a-z]+)\\W*$"))
w($,"eUu","dKP",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:except|besides|apart from) (?:the |for )?([a-z]+)[\\s,]+(?:it (?:was|is) all|everything (?:was|is)|all (?:was|were)|they (?:were|are) all) (.+?)\\W*$"))
w($,"eUy","dKS",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?first (?:one )?and (?:the )?last(?: one)? ((?:was|were) .+?)\\W*$"))
w($,"eXi","dNt",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) was (?:actually|really|in fact) (?:an? )?(?!(?:on|in|at|with|for|from|by|only|just|yesterday|today|last|free|cash|paypal|card)\\b)([a-z][a-z ]*?)\\W*$"))
w($,"eVC","dLR",()=>A.w("^\\W*(?:(?:oh|and|no)\\W+)*(?:the |make the )(?:note|text|description)(?: should)? (?:say|says|be|read|is) (.+?)\\W*$"))
w($,"eUW","dLd",()=>A.w("^\\W*((?:(?:to|from) )?[a-z][a-z' -]*?),? (?:i mean|i meant|that is)\\W*$"))
w($,"eWu","dMG",()=>A.w("^\\W*(?:and )?(?:the )?(?:same (?:(?:(?:on|for) )?(?:the )?way )?(?:back|home)|on the way (?:back|home))(?: again| too)?\\W*$"))
w($,"eUk","dKF",()=>A.w("^\\W*(?:(?:oh|no|wait|actually)\\W+)+(?:don't|do not)(?: do (?:that|it))?\\W*$"))
w($,"eW7","dMk",()=>A.w("^\\W*(?:(?:and|like|about)\\W+)*(\\d{1,2}) ?(?:percent|%)\\W*$"))
w($,"eVL","d9M",()=>A.w("^\\W*(?:(?:oh|and|but)\\W+)*(?:they|it|those|that)(?: were| was| is| are|\\x27s|\\x27re) (?:in|on|at) (?:the |a |my )?(?:sale|discount|offer|special)\\W*$"))
w($,"eVd","dLu",()=>A.w("^\\W*(?:(?:so|and|ok|okay)\\W+)*(?:that makes|that's|that is|makes|which makes) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:in total|altogether|together|total))?\\W*$"))
w($,"eTB","dJX",()=>A.w("^\\W*(?:everything|all) ((?:with|by|in|from) (?:my )?[a-z]+(?: (?:card|account))?)[, ]"))
w($,"eTI","dK3",()=>A.w("^\\W*and [a-z][a-z' ]* (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eVV","dM7",()=>A.w("\\bthe other half\\W*$|\\bthe rest\\W*$"))
w($,"eUY","dLf",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:in total|altogether|all together|total|the total)(?: (?:was|is|that is))? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eTH","dK2",()=>A.w("^\\W*and (?:also )?(the (?:first|second|third|last|other)(?: one)?)\\W*$"))
w($,"eUh","d9E",()=>A.w("\\b(?:delete|remove|drop|scratch|cancel|get rid of)\\b"))
w($,"eWT","dN4",()=>A.w("^\\W*(?:(?:no|oh|please|wait|actually|sorry)\\W+)*(?:switch|swap|flip|reverse) (?:them|those|these|the two|both|it)(?: (?:around|round|over))?\\W*$"))
w($,"eTX","dKi",()=>A.w("^\\W*(?:(?:no|oh|please|actually|and|just)\\W+)*(?:call|name|label|rename) (?:it|that|this)(?: to)? (?!off\\b)([a-z][a-z' &-]*?)\\W*$"))
w($,"eU9","dKv",()=>A.w("^\\W*(?:(?:no|oh|and|actually|the)\\W+)*(?:date|day) (?:was|is|should be) (.+?)\\W*$"))
w($,"eUa","dKw",()=>A.w("^\\W*(?:(?:no|oh|and|actually|wait)\\W+)*(?:(?:that|it) was )?(?:the day before|a day earlier|one day earlier)(?: that)?\\W*$"))
w($,"eWb","dMo",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:plus|with|add) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for )?(?:shipping|postage|delivery|deposit|tax|vat|service|booking fee)\\W*$"))
w($,"eW_","dMc",()=>A.w("^\\W*(?:(?:and|but|oh)\\W+)*(?:i|we) (?:got|bought|took|had|have) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: (?:pairs|of (?:them|those|these)|packs|bottles|tickets|pieces|boxes|bags))? (?:at that price|for that price each|each|at that price each)\\W*$"))
w($,"eVY","dMa",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:paid|it was|that was|was|spent) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eVP","dM1",()=>A.w("^\\W*(?:(?:no|wait|actually|it's|that's|just|only|not monthly|but)\\W+)*(?:one time|once|one[ -]off|a one[ -]off|one time only)\\W*$"))
w($,"eUG","dL_",()=>A.w("^\\W*(?:(?:and|but)\\W+)*(?:from|starting|as of) (?:next (?:month|year|week)|(?:january|february|march|april|may|june|july|august|september|october|november|december))(?: on)?[\\s,]+(?:(?:it|it's|will|be|is|goes|up|to)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eUI","dL0",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:gave|handed|paid)(?: (?:him|her|them))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:(?:that was|that's|said|told (?:him|her|them)|it was) )?(?:fine(?: like that)?|okay|keep the change|(?:to )?keep the rest|the rest (?:was|is) (?:a |the )?tip)\\W*$"))
w($,"eXv","dNG",()=>A.w("^\\W*(?:(?:at|in|from) )?([^\\d]+?),? (?:i |we )(?:gave|paid with|paid) (?:(?:him|her|them) )?(?:a )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)|five|ten|twenty|fifty|hundred|fiver|tenner)(?: (?:bill|note|dollar bill|euro note|pound note))?[\\s,]+(?:and )?(?:i |we )?(?:got|received) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|in change|change)\\W*$"))
w($,"eVB","dLQ",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:gave|paid with|paid) (?:(?:him|her|them) )?(?:a )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)|five|ten|twenty|fifty|hundred|fiver|tenner)(?: (?:bill|note))?[\\s,]+(?:and )?(?:i |we )?(?:got|received) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|in change|change)\\W*$"))
w($,"eWM","dMY",()=>A.w("^\\W*(?:(?:and|we|i)\\W+)*(?:stayed|were there|slept there|booked)(?: there)?(?: for)? (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:nights|days|weeks)\\W*$"))
w($,"eTy","dJU",()=>A.w("\\b(?:per|a|each) (?:night|day|week)\\W*$"))
w($,"eVM","dLZ",()=>A.w("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (tip|deposit|shipping|delivery|service|tax) (?:on top|extra|came on top|was added)\\W*$"))
w($,"eU3","dKp",()=>A.w("^\\W*(?:please |can you )?(?:combine|merge|join|sum up|add(?= .*\\b(?:up|together)\\b)|add up|lump) (?:(all|the|those|these)(?: (two|three|four))|(?:them|those|these)(?: all)?|both|all of (?:them|those|these)|it all|everything)(?: together| up)?\\W*$"))
w($,"eUe","dKA",()=>A.w("\\b(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\b|\\bago\\b"))
w($,"eWH","dMT",()=>A.w("^\\W*(?:(?:the|my|an?) )?([a-z][a-z' -]*?) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) sold\\W*$"))
w($,"eVT","dM5",()=>A.w("^\\W*(?:or|maybe|but|hm+)\\W*$"))
w($,"eTA","dJW",()=>A.w("^\\W*(?:(?:okay|so|now|these|this|the|all|my)\\W+)*(?:(?:expenses|spending|purchases|entries|stuff|things|everything|receipts|is|are)\\W+)*(?:for|from|of) ((?:last )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eVj","dLz",()=>A.w("^\\W*(?:please )?(?:create|make|add|set up|new|two new|(?:create|make|add) (?:two|three) new)\\W*$|\\b(?:and|categories)\\W*$|,\\s*$"))
w($,"eWP","dN0",()=>A.w("[a-z].*(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eXa","dNl",()=>A.w("^\\W*(?:back|each|apiece|percent|%|less than|a head|per (?:head|person)|normally|of (?:it|that)|[a-z]+\\W*$)"))
w($,"eVW","dM8",()=>A.w("^(\\W*(?:(?:oh|and|so)\\W+)*(?!(?:i|we|you) )(?:my )?[a-z]+ (?:paid|gave|sent)) back (?:the |my )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?=\\W*$)"))
w($,"eUL","dL3",()=>A.w("^\\W*(?:i |we )?(?:returned|took back|sent back|brought back) (?:the |my |an? )?(?!(?:it|them|that|those)\\b)([a-z][a-z ]*?)[\\s,]+(?:and )?(?:got )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) back\\W*$"))
w($,"eWK","dMW",()=>A.w("^\\W*(?:(?:i|we|please)\\W+)?(?:split (?:the|a|that) |half (?:of )?(?:the|that|a) )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ((?!.*\\bways\\b)[a-z][a-z ]*?)(?: (?:with|between) [a-z ]+| in half)?\\W*$"))
w($,"eTZ","dKk",()=>A.w("\\bcash back(?=\\W+(?:of |was |for )?\\D?\\d)"))
w($,"eUn","dKI",()=>A.w("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?:my )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|both)(?: other)? (?:friends|people|guys|others|buddies|roommates|flatmates|colleagues|coworkers|persons|of (?:them|us|my friends)) (?:are |is |will |each |all |have )*(?:giv(?:e|ing)|gave|paid|pay|paying|sent|send|sending|ow(?:e|ing))(?: me)?(?: back)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))((?: (?:back|each|apiece|a head|per person))*)\\W*$"))
w($,"eUp","dKK",()=>A.w("^(.*?[a-z].*?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?:my )?(?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|both|some|the|two|three|four|five|six|seven|eight)(?: other)? )?(?:friends|people|guys|others|buddies|roommates|flatmates|colleagues|coworkers|persons|of (?:them|us|my friends)) (?:are |is |will |each |all |have )*(?:giv(?:e|ing)|gave|paid|pay|paying|sent|send|sending|ow(?:e|ing)) me(?: back)?\\W*$"))
w($,"eVr","dLH",()=>A.w("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?([a-z]+(?:, [a-z]+)*,? and [a-z]+) (?:each|both) (?:gave|give|paid|pay|sent|owe|are giving)(?: me)?(?: back)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eWz","dML",()=>A.w("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|i|we|then)\\W+)*(?:sent|returned|took|brought|gave) (?:back )?(?:((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:worth )?of (?:it|that))?(?: back)?|(?:one thing|something|one item|one of them|an item|part of it)(?: back)? (?:for|worth) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?)\\W*$"))
w($,"eUP","dL7",()=>A.w("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?!(?:i|we) )(?:my )?[a-z]+ (?:is |will )?(?:pays?|gives?|paid|gave|paying|giving) me (?:back )?half(?: back)?(?: of (?:it|that))?\\W*$"))
w($,"eU1","dKn",()=>A.w("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?!(?:i|we|everyone|everybody|person) )(?:my )?[a-z]+ (?:chips in|chipped in|threw in|is chipping in|contributed|contributes|puts in|put in|throws in) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eUt","dKO",()=>A.w("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:everyone|everybody|each of us|we each|each person|we all) (?:put in|paid|pays|chipped in|threw in|puts in) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: each)?\\W*$"))
w($,"eU2","dKo",()=>A.w("^\\W*(?:(?:and|no|please|actually|you can|just)\\W+)*(?:toss|chuck|ditch|throw|kick|scrap|lose|bin)(?: out| away)? (?:the )?([a-z][a-z ]*?)(?: out| away)?(?: please)?\\W*$"))
w($,"eWy","dMK",()=>A.w("^\\W*(?:(?:okay|ok|no|let's|let me|please|wait|i want to|can we|sorry)\\W+)*(?:start|begin|do it)(?: (?:all|it all))?(?: (?:over|again))? (?:from (?:scratch|the (?:beginning|start|top))|over(?: again)?)\\W*$"))
w($,"eWo","dMA",()=>A.w("^(\\W*(?:(?:oh|and|but|no|nope|wait|sorry|so|actually|only|just|rather|make|made|it|it's|its|that|that's|was|is|were|i|meant|mean|think|paid|got|to|change|should|be|more|like|about)\\W+)*\\D?)(\\d{3,4})(?= (?:this|in the end|after all|now|instead|not)\\b|\\W*$)"))
w($,"eX6","dNh",()=>A.w("^\\W*(?:i )?(?:got )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from ((?:my )?(?:mom|mum|dad|mother|father|grandma|grandpa|granny|gran|nana|nan|grandad|granddad|aunt|auntie|uncle|sister|brother|godmother|godfather)),? and ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from ((?:my )?(?:mom|mum|dad|mother|father|grandma|grandpa|granny|gran|nana|nan|grandad|granddad|aunt|auntie|uncle|sister|brother|godmother|godfather))\\W*$"))
w($,"eX9","dNk",()=>A.w("^\\W*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from ([a-z]+(?: (?!and )[a-z]+)?),? and ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from (?!it\\b|that\\b|the\\b|my\\b)([a-z]+(?: [a-z]+)?)\\W*$"))
w($,"eVt","dLJ",()=>A.w("^(.*[a-z]\\W+(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ((?:and )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) nights at (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eVb","d9I",()=>A.w("\\b(?:hotel|motel|hostel|airbnb|apartment|cabin|resort|room|camping|campsite|inn|lodge|b&b)\\b"))
w($,"eWl","dMy",()=>A.w("^\\W*(?:an? )?returns? (?:from|at|to) ([a-z][a-z'\u2019& ]*?),? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eX1","dNc",()=>A.w("^\\W*(?:i |we )?(?:returned|(?:took|brought|sent) back) (?:a|an|the|my) [a-z]+(?: [a-z]+)? to ([a-z][a-z'\u2019& ]*?)[\\s,]+(?:and )?(?:i )?got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eWp","dMB",()=>A.w("^\\W*(?:i |we )?rounded (?:the |my )?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) ([a-z][a-z ]*?) up to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eTV","dKg",()=>A.w("^\\W*(?:i |we )?(?:returned|took back|sent back|brought back) (?:a|an|my) ([a-z]+(?: [a-z]+)?) for ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eUF","dKZ",()=>A.w("^\\W*(?:(?:and|also|then|oh|so)\\W+)*((?:my )?(?:mom|mum|dad|mother|father|parents|grandma|grandpa|granny|gran|nana|nan|grandad|granddad|grandparents)) gave me ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eUN","dL5",()=>A.w("\\b(tour guide|bellhop|bellboy|porter|valet|(?:taxi |cab |delivery )?driver|delivery guy|housekeeping|housekeeper|concierge)(?:.s)? tip\\b(?= \\D?\\d)"))
w($,"eW0","dMd",()=>A.w("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|so)\\W+)*(?:(?:we were|there were|split between) (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us)?[\\s,]+(?:(?:so|that's|makes)\\W+)*|my (?:half|third|quarter|share|part|bit)(?: (?:is|was|came to|comes to))? )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:each|apiece|per person))?\\W*$"))
w($,"eVR","dM3",()=>A.w("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|so)\\W+)*i (?:only|just) (?:covered|paid|put in|chipped in|paid for) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:of it|of that))?\\W*$"))
w($,"eUm","dKH",()=>A.w("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: for (?:the )?(?:two|both) of us)?[\\s,]+(?:(?:and|but|so)\\W+)*(?:we )?(?:went|going|go) (?:dutch|halves|fifty fifty|50 50|50/50)\\W*$"))
w($,"eWC","dMO",()=>A.w("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:we )?(?:shared|split) (?:by|among|amongst) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us)?\\W*$"))
w($,"eW6","dMj",()=>A.w("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|with|at|minus|i|got|a|an)\\W+)*(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) (?:off|discount|reduction)\\W*$"))
w($,"eW8","dMl",()=>A.w("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|with|plus|a|an)\\W+)+(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) tip\\W*$"))
w($,"eTY","dKj",()=>A.w("^\\W*(?:i |we )?used (?:a |my |the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:gift card|voucher|coupon) (?:on|for) (?:a |the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:at|for|of) ([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eUT","dLb",()=>A.w("^\\W*(?:i |we )?(?:handed over|handed|paid|gave) (?:a )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for|at) (?:the )?([a-z][a-z'\u2019& -]*?)[\\s,]+(?:and )?(?:i )?got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|change|in change)\\W*$"))
w($,"eVZ","dMb",()=>A.w("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:i )?paid with (?:a |an )?(tenner|fiver|twenty|fifty|hundred|(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:note|bill))?\\W*$"))
w($,"eWA","dMM",()=>A.w("^\\W*(?:just |only )?my (?:share|part|portion|bit) (?:of|for) (?:the |our )?([a-z][a-z ]*?)[\\s,]+(?:(?:was|is|came to)\\W+)?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eUM","dL4",()=>A.w("^\\W*(?:(?:and|also|then|i|we)\\W+)*(?:gave|paid with|paid)(?: (?:them|a))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|i|but)\\W+)*got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|change|in change) (?:at|from|in) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eU_","dKl",()=>A.w("^\\W*(?:i |we )?gave (?:the |him |her |them )?(?:cashier|guy|lady|waiter|driver)?\\W*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:the )?([a-z][a-z'\u2019& -]*?)[\\s,]+(?:and )?got back ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eWv","dMH",()=>A.w("^\\W*(?:i |we )?saved (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) on (?:the |a |my )?([a-z][a-z ]*?)[\\s,]+(?:(?:and|so|i|only|just)\\W+)*paid ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eUR","dL9",()=>A.w("^\\W*(?:i |we )?(?:returned|sent back) (?:half|some|part|most) (?:of )?(?:the|my) order[\\s,]+(?:and )?(?:got )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) back from ([a-z][a-z'\u2019& ]*?)\\W*$"))
w($,"eW1","dMe",()=>{var v,u,t,s,r,q,p,o,n="half",m=B.d([],x.w)
for(v=["^\\W*(?:(?:and|the|our|my|a|an|then|also|so|i|we|paid|bought)\\W+)*(?<n>[a-z][a-z'\u2019& -]*?)(?: (?:was|were|is|are|for|cost|costs|came to|originally|was originally))? (?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","^\\W*(?:(?:and|i|we|paid|spent|then|also|so)\\W+)*(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:for|on|at) )?(?:(?:the|a|an|my|our) )?(?<n>[a-z][a-z'\u2019& -]*?)"],u=v.length,t=0;t<u;++t)for(s=[D.eil,D.eC8,D.eum,D.elm,D.egg,D.eiu,D.eoz,D.eI1,D.eui,D.exh,D.eJ8,D.ewu,D.etb,D.ekZ,D.ewa,D.etg,D.epV,D.e9H,D.ek9,D.ey1],r=s.length,q=v[t]+"[\\s,]+(?:(?:and|but|so)\\W+)*",p=0;p<r;++p){o=s[p]
m.push(new B.c(A.w(q+o.a+"\\W*$"),o.b))}m.push(new B.c(A.w("^\\W*(?:the |a |my )?(?<n>[a-z][a-z ]*?) (?:was |is )?(?:originally|normally|usually) (?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:but|and|i|we|now|only|just|got it)\\W+)*(?:paid|for|got it for) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),"part"))
m.push(new B.c(A.w("^\\W*(?:i paid |paid )?half (?:of )?(?:the )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for|on) (?:the )?(?<n>[a-z][a-z ]*?)\\W*$"),n))
m.push(new B.c(A.w("^\\W*(?:the )?(?<k>\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) of us (?:had|shared|got|split) (?:the |a )?(?<n>[a-z][a-z ]*?) (?:for )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?:[\\s,]+(?:and )?(?:we )?split(?: it)?(?: evenly| equally)?)?\\W*$"),"div"))
m.push(new B.c(A.w("^\\W*(?:my )?[a-z]+ paid (?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:the |a )?(?<n>[a-z][a-z ]*?)[\\s,]+(?:(?:and|so|but)\\W+)*i owe (?:him|her|them) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),"part"))
m.push(new B.c(A.w("^\\W*(?:i |we )?(?:went|going|go) (?:halves|dutch|fifty fifty|50 50) on (?:a |the |that )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?<n>[a-z][a-z ]*?)\\W*$"),n))
m.push(new B.c(A.w("^\\W*(?:my )?[a-z]+ (?:covered|paid|pays|covers|is paying) half (?:of )?(?:the |a |that )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for (?:the )?)?(?<n>[a-z][a-z ]*?)\\W*$"),n))
m.push(new B.c(A.w("^\\W*(?:my )?[a-z]+ and (?:i|me) (?:split|halved|shared) (?:the )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for (?:the |a )?)?(?<n>[a-z][a-z ]*?)\\W*$"),n))
m.push(new B.c(A.w("^\\W*(?:(?:i|we|the|a|my)\\W+)?(?:got|(?:coupon|voucher|discount|app|code) (?:took|saved me|knocked)) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) off (?:of )?(?:the |my |a |our )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?<n>[a-z][a-z ]*?)\\W*$"),"minus"))
m.push(new B.c(A.w("^\\W*(?:i |we )?(?:gave|handed over|paid)(?: with)? (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:a |the )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?<n>[a-z][a-z ]*?)\\W*$"),"note"))
return m})
w($,"eWL","dMX",()=>A.w("^\\W*(?:(?:i|we)\\W+)?split (?:a|the|that|our) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ([a-z][a-z ]*?) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) ways\\W*$"))
w($,"eUB","dKV",()=>A.w("^\\W*(?:i |we )?(?:shared|split) (?:a|an|the) ([a-z][a-z ]*?)(?: with [a-z]+)? (?:for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:so|and|that is|that's)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for me|each|for my part)\\W*$"))
w($,"eUS","dLa",()=>A.w("^\\W*(?:(?:my )?[a-z]+ and (?:i|me) |we |i )?(?:halved|split|shared) the ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:the |a |an )?([a-z][a-z ]*?)\\W*$"))
w($,"eVX","dM9",()=>A.w("^\\W*(?:the |a |our )?([a-z][a-z ]*?) (?:(?:was|is|came to|cost) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?:i|my part was|i only) (?:paid |covered |only paid )?(?:a |one )?(half|third|quarter|fifth)(?: of (?:it|that))?\\W*$"))
w($,"eVJ","dLX",()=>A.w("^\\W*(?:(?:i )?got )?(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) off (?:a |an |the |my )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ([a-z][a-z ]*?)\\W*$"))
w($,"eVK","dLY",()=>A.w("^\\W*(?:(?:i )?got )?(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) off (?:a |an |the |my )?([a-z][a-z ]*?)[\\s,]+(?=.*(?:was|normally|originally|usually|before|full price))(?:(?:was|normally|originally|usually)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:normally|originally|usually|before|full price))?\\W*$"))
w($,"eVG","dLU",()=>A.w("^\\W*(?:i |we )?(?:paid|spent) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for|on) (?:the )?([a-z][a-z ]*?)[\\s,]+(?:and )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:it|that|which) (?:was |is )?for (?:my )?[a-z]+(?:,? (?:who|they|he|she)(?:'ll| will)? .*pay.* back)\\W*$"))
w($,"eUX","dLe",()=>A.w("(?<=\\bfound .*) (?:in|inside) (?:my|the|an?) (?:old )?(?:jeans|pants|trousers|pocket|coat(?: pocket)?|jacket(?: pocket)?|bag|purse)\\b"))
w($,"eX8","dNj",()=>A.w("(\\b[a-z]+ (?:with|by|in|on) (?:paypal|card|cash|credit|debit)) ((?:and )?(?:the )?[a-z]+ (?:(?:with|by|in|on) )?(?:paypal|card|cash|credit|debit)\\W*$)"))
w($,"eWU","dN5",()=>A.w("\\b(?:take ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) out (?:of|from) |(?:take|took|taking) out ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:from|of) )(?=(?:my |the |our )?(?:savings?|cash|account|checking|paypal|pot|piggy)\\b)"))
w($,"eTR","dKc",()=>A.w("(?<!pair of )\\bboots (?:(?:for (?:my |the )(?:kids?|son|daughter|boys?|girls?) |was |for )?)(?:(?:was|were|for|reduced from) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for |on )?(?:the |my |new )*boots\\b"))
w($,"eV9","dLr",()=>A.w("(?<=\\d\\S*)[\\s,]+(?:that's|that is|which is|so) (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) (?:less|more|cheaper) than (?:usual|normal|normally|before|last (?:time|week|month|year))\\b"))
w($,"eUr","dKM",()=>A.w("^\\W*(?:i )?((?:babysat|dog sat|house sat|tutored|mowed|cleaned|helped|walked)\\b[a-z ]*?)[\\s,]+(?:and )?(?:got|earned|made|they gave me|they paid me) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: for (?:it|that))?\\W*$"))
w($,"eX4","dNf",()=>A.w("^(\\W*[a-z]+ (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)) ((?:and )?[a-z]+ (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*)$"))
w($,"eVi","dLy",()=>A.w("\\b(?:i |we )?(?:met|meeting|meet|saw|collected) (?:up with |with )?(?:my )?[a-z]+(?: and [a-z]+)? at \\d{1,2}(?::\\d\\d)?(?: ?[ap]\\.?m\\.?)?[\\s,]+(?:and )?(?=[a-z].*\\d)"))
w($,"eTM","dK7",()=>A.w("^\\W*(?:(?:and|also|then|oh)\\W+)*(won|found|earned|received|inherited) (?=\\D?\\d)"))
w($,"eTQ","dKb",()=>A.w("\\bblack friday(?: (?:deal|sale|offer))?,?"))
w($,"eVH","dLV",()=>A.w("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:that|it|those|which) (?:is|was|were|are) ([a-z]+)['\u2019]?s\\W*$"))
w($,"eXJ","dNT",()=>A.w("^\\W*(?:(?:and|so|hi|hello|excuse me|sorry)\\W+)*(?:(?:do|did|would|have|are) you|can i|could i|shall i|should i|do we|anything else)\\b(?!.*\\b(?:add|put|book|delete|remove|change|make|split|undo|move|create|note|write|jot|enter|log|record|track)\\b)[^\\d]*$"))
w($,"eZf","d9X",()=>A.w("^\\W*(?:(?:and|but|so|oh)\\W+)*(?:(?:then|after that|afterwards|after|later(?: on)?|next)\\W+(?:(?:i|we)(?:'d|'ve| have| had)?(?: also)? )|(?:i|we)(?: also| then) |(?:i|we) (?=.*\\b(?:too|as well)\\W*$))(?:(?:went|was|were|popped|stopped|headed|drove)(?: over| off| in| out)? (?:to|at|in|by|into)|bought|got|needed|had(?: to pay for)?|paid(?: for)?|ordered|picked up) (?:(?:the|a|an|some|my|our) )?([a-z][a-z'\u2019& -]*?)(?: too| as well)?\\W*$"))
w($,"eYj","dOq",()=>A.w("^\\W*(?:(?:and|oh|also|then)\\W+)*(?:something|(?:one|another)(?: more)?(?: one| thing)?)(?: else)? (?:from|on|for) (yesterday|today|(?:last |on )?[a-z]+day|the day before yesterday)\\W*$"))
w($,"eYA","d9S",()=>A.w("^\\W*(?:(?:and|it|it's|that's|is|goes|out|comes|that|every time)\\W+)*((?:every|each|a|per) (?:month|week|year|quarter)|monthly|weekly|yearly|annually|quarterly)\\W*$"))
w($,"eYq","d9R",()=>A.w("\\d(?!\\d*(?:st|nd|rd|th)\\b)"))
w($,"eY2","d_8",()=>A.w("^\\W*(?:no|nope|sorry|wait|i mean)\\W+(.+)$"))
w($,"eZl","dPj",()=>A.w("^\\W*(?:no|nope|sorry|wait|undo|keep)\\b"))
w($,"eY_","dO8",()=>A.w("^\\W*(?:(?:okay|ok|so|yeah|and)\\W+)*(?:that's|that was|that is) (?:it|all|everything)\\W*$"))
w($,"eYE","dOJ",()=>A.w("^\\W*(?:(?:oh|ah|no|wait|actually|and|yes|sorry)\\W+)*(?:one|something) (?:more|else)(?: thing)?\\W*$"))
w($,"eZ4","dP6",()=>A.w("^\\W*(?:and )?(the (?:last|first) (?:two|three|2|3)(?: ones)?|all of (?:them|those|these)|all three|all four|(?:all|everything)(?: of (?:them|it))? (?:except|but|apart from|besides)(?: for)? (?:(?:the|my) )?[a-z][^\\d]*?)\\W*$"))
w($,"eZn","dPl",()=>A.w("\\b(?:was|were|is|are|delete|remove|gone|in|with|by|cash|cancel|yesterday|today)\\b"))
w($,"eY9","d9Q",()=>A.w("^\\W*(?:please )?(?:delete|remove|cancel|gone|away|out|get rid of|can go|should go|scrap|drop)(?: (?:them|those|it|that))?(?: please)?\\W*$"))
w($,"eXA","dNL",()=>A.w("^\\W*(?:was|were|are|is|in|with|from|by|on|cash|card|paypal|yesterday|today|half)\\b"))
w($,"eYQ","dOT",()=>A.w("^\\W*(?:(?:that was|that is|it was) )?(?:per|a|each) (?:person|head)\\W*$"))
w($,"eYg","dOn",()=>A.w("^\\W*(?:(?:and|there|we|it|was|were|are|for|the)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people| persons| friends)?\\W*$"))
w($,"eY0","dO9",()=>A.w("^\\W*for (?:the )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?\\W*$"))
w($,"eYr","dOx",()=>A.w("^\\W*(?:(?:please|can you|i want to|let's|i)\\W+)*(move|moved|transfer|transferred|shift|shifted)(?: ([$\xa3\u20ac]?\\d[\\d.,]*)(?: (?:dollars?|bucks|quid|pounds?|euros?))?)?\\W*$"))
w($,"eZ2","dP4",()=>A.w("^\\W*((?:(?:no|sorry|wait|actually|not|i mean)\\W+)*)(?:(from|to|into|onto) (?:(?:the|my|our) )?([a-z][a-z ]*?)|([$\xa3\u20ac]?\\d[\\d.,]*)(?: (?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eYl","dOs",()=>A.w("^\\W*(?:(?:and|but|oh|then|so|also|still|there was)\\W+)*(?:(?:(?:i|we)(?:'d|'ve)? )?(?:(?:still|also|even|just) )?(?:had|have|used|redeemed|got|with|there was|they gave (?:me|us)|gave (?:me|us)) (?:still )?(?:(?:a|an|my|some|the) )?(?:[a-z]+ )?(?:voucher|coupon|discount|cash ?back|points|refund)(?: (?:left|for (?:it|that)))?|(?:(?:i|we)(?:'d|'ve)? )?(?:used|redeemed|paid part with) (?:(?:a|an|my) )?gift card|(?:(?:i|we)(?: also)? )?(?:gave|took|brought|sent) (?:something|one thing|one|some of it) back|(?:(?:i|we)(?: also)? )?(?:returned|took back|gave back|sent back|brought back) (?:something|one thing|one|some of it)|(?:one |the |a |an |my )?[a-z][a-z' -]*? (?:is|are|was|were|went|goes|has to go|will go|have to go)(?: going| sent)? back|(?:(?:i'm|i am|we're|i'll|i|we) )?(?:returning|returned|return|sent back|sending back|took back|taking back) (?:one|the|a|an|my|some) [a-z][a-z' -]*?|(?:(?:i|we) )?(?:took|sent|brought|gave) (?:one|the|a|an|my) [a-z][a-z' -]*? back|(?!(?:i|we|they|it|that) )(?:my )?[a-z]+ (?:gave|gives|is giving|owes|sent|is paying|paid) (?:me|us)(?: back)?|(?:a |the )?(?:discount|deduction)|(?:minus|less) (?:the |a )?(?:deposit|voucher|coupon|discount))(?:\\W+(?:(?:for|of|was|it was|about|worth|minus)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?|\\W+(?:of|for|was))?\\W*$"))
w($,"eYG","d9T",()=>A.w("^\\W*(?:the )?((?:second to last|second last|last|first|second|third|top|bottom)(?: one)?|one before last)\\W*$"))
w($,"eZg","dPf",()=>A.w("^\\W*(?:(?:no|but|oh)\\W+)*(?:the )?(last|first|second|third) (?:amount|price|sum|number) (?:is|was) (?:too (?:high|low|much|little)|wrong|off|not right)\\W*$"))
w($,"eXN","dNX",()=>A.w("^\\W*(?:please )?(increase|raise|reduce|lower|decrease)(?: (?:the )?([a-z][a-z'\u2019& -]*?))? by ([$\xa3\u20ac]?\\d[\\d.,]*)( cents?| pence)?(?: ?(?:dollars?|pounds?|euros?))?\\W*$"))
w($,"eYe","dOl",()=>A.w("^\\W*half ([a-z][a-z ]*?),? (?:and )?half ([a-z][a-z ]*?)\\W*$"))
w($,"eYW","dOZ",()=>A.w("^\\W*(?:(?:please|add|create|a|the|make|set up)\\W+)*(?:new )?(?:(?:recurring|fixed|regular|monthly) (?:payment|cost|expense|one|entry|booking)|standing order|direct debit)\\W*$"))
w($,"eXY","dO6",()=>A.w("\\d.* (?:each|per person|per head|a head|a person|each person|apiece)\\W*$"))
w($,"eZq","dPo",()=>A.w("^\\W*(?:please )?(?:(?:delete|remove|clear) (?:everything|all|all of (?:it|them))|(?:everything|all) (?:gone|away))\\W*$"))
w($,"eXL","dNV",()=>A.w("^\\W*(?:(?:just|but|only|except|apart from|keep|not)\\W+)+(?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eYt","dOz",()=>A.w("^\\W*(?!(?:and|then|also) )[a-z][a-z' ]*? [$\xa3\u20ac]?\\d[\\d.,]*\\W*$"))
w($,"eXR","dO0",()=>A.w("^\\W*(.+?) ((?:on )?(?:yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eZs","dPq",()=>A.w("^\\W*(?:what|how much|where|when|let me|i think it|i don't)\\b[^\\d]*$"))
w($,"eY8","dOg",()=>A.w("\\b(?:presents?|gifts?|flowers|bouquet)\\b"))
w($,"eXZ","dO7",()=>A.w("^(.*[a-z].*\\d.*?)[\\s,]+of (?:that|which|it) ([$\xa3\u20ac]?\\d[\\d.,]*)\\W*$"))
w($,"eYn","dOu",()=>A.w("^\\W*(?:(?:or|hm+|but|oh|wait)\\W+)*(?:wasn['\u2019]?t (?:it|that)|was(?:n['\u2019]?t)? (?:it|that)(?: not)?|(?:maybe|perhaps) (?:it was|that was)?|it (?:might|could|may)(?: also| well| even)* (?:have been|be)|(?:might|could|may)(?: also| well| even)* (?:have been|be)|could it (?:be|have been)) ?(?:more like )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: too| as well| also)?\\W*$"))
w($,"eZw","dPu",()=>A.w("^\\W*(?:(?:yes|yeah|yep|yup|right|correct|exactly)\\W+)+(?:(?:it was|that was|it is)\\W+)?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eZv","dPt",()=>A.w("^\\W*(?:(?:yes|yeah|yep|yup|right|correct|exactly|it was|it did|that's it|that's right)\\W*)+$"))
w($,"eYy","dOE",()=>A.w("^\\W*(?:(?:no|nope|nah|not|actually|it's fine|it is fine|that's fine|it wasn't|leave it|it was right|was right|it's right|that's right|as it was|all good|never ?mind)\\W*)+$"))
w($,"eYf","dOm",()=>A.w("^\\W*(?:(?:and|i|we|so)\\W+)*(?:(?:gave|handed)(?: (?:them|him|her|over))?|paid with)(?: (?:a|an))? (?:([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?|(five|ten|twenty|fifty|hundred|fiver|tenner))(?: (?:bill|note))?\\W*$"))
w($,"eYa","dOh",()=>A.w("\\b(?:back|change)\\b|^\\W*[$\xa3\u20ac]?\\d[\\d.,]*\\W*$"))
w($,"eZe","d9W",()=>A.w("^\\W*(?:(?:oh|no|actually|ah|wait|nah|just|please)\\W+)*(?:(?:leave|keep|put) (?:it|that|them|everything)(?: all)?(?: back)? (?:together|as one|whole|in one)|don['\u2019]?t split (?:it|that)(?: up)?|no split)\\W*$"))
w($,"eYT","dOW",()=>A.w("^\\W*(?:(?:no|please|can you)\\W+)*(put|move|book|change) (?:that|it)( (?:in|into|under|to) .+)$"))
w($,"eYF","dOK",()=>A.w("^\\W*(?:(?:and|oh|about|with|regarding|for|no|wait|i mean)\\W+)*(?:the |my )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eYh","dOo",()=>A.w("^\\W*(?:i|we) paid(?: (?:for )?(?:it|that|them|those))? (?=in|with|by|from|cash|yesterday|on)"))
w($,"eZ0","dP2",()=>A.w("^\\W*(?:(?:i|we|i'm|i am|we're|we are|are|were|will|i'll|was|is|and)\\W+)*(?:splitting|split|sharing|share|shared)(?: (?:it|that|them|those|both|this))?(?: (?:with|between) [a-z ]+| in half| equally| half and half)\\W*$"))
w($,"eY3","dOb",()=>A.w("^\\W*(?:everything|all)(?: of (?:it|them))? (?:from|since|starting (?:with|from)) (?:the |my )?([a-z][a-z'\u2019& -]*?)(?: on| onwards?| down)\\W*$"))
w($,"eZr","dPp",()=>A.w("\\bthe one (?:with|for|that was|that cost) (?:the )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"))
w($,"eYH","dOL",()=>A.w("^\\W*(?:(?:and|but|oh)\\W+)*one of (?:them|those|these) ((?:was|were|is) .+?)\\W*$"))
w($,"eXF","dNQ",()=>A.w("^\\W*and (?:(?:that|it) was )?((?:on )?(?:yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eYp","dOw",()=>A.w("^\\W*(?:please )?(?:make|merge|combine|join|turn|put) (?:those|these|the|them|all|both)(?: (two|three|of (?:them|those)))? (?:into |in |as )?(?:one|a single(?: one)?)(?: (?:entry|booking|purchase|thing))?\\W*$"))
w($,"eY6","dOe",()=>A.w("^\\W*(?:(?:i|we|and|so)\\W+)*(?:gave|paid with|handed over)(?: (?:them|him|her))?(?: a)? ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?:,| and| then)+(?: (?:i|we))?(?: (?:got|received))? ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:back|in change|change)(?: (?:at|from|in) (?:the )?([a-z].*?))?\\W*$"))
w($,"eXP","dNZ",()=>A.w("^\\W*(?:(?:by|with|in)\\W+)?(?:card or cash|cash or card)\\W*$"))
w($,"eYI","dOM",()=>A.w("^\\W*(?:(?:by|with|in|the)\\W+)?card(?: please)?\\W*$"))
w($,"eXz","dNK",()=>A.w("^\\W*(?:(?:that's|that is|so|which is|it's|or|that was)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:a|per|each) (?:night|day|week|month|person|head|ticket|piece)\\W*$"))
w($,"eZm","dPk",()=>A.w("^\\W*up to ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eYS","dOV",()=>A.w("(?<=[a-z0-9])[\\s,.!]+(?:please|thanks|thank you|cheers)(?:[\\s,.!]+(?:please|thanks|thank you))*[\\s,.!]*$"))
w($,"eYB","dOG",()=>A.w("^\\W*(?:(?:okay|ok|alright|so|well)[\\s,.]+)+(?=[a-z]{3,}.*\\d)"))
w($,"eYu","dOA",()=>A.w("^\\W*([a-z][a-z'\u2019& -]*?) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eZ8","dPa",()=>A.w("^\\W*(?:(?:yes|yeah|yep|okay|ok|just|then|no)\\W+)*(?:(?:i'll|i will|we'll|let me|let's|i'd) )?(?:take|go with|use|put down|let's say|let's take|make it) (?:the )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: then)?\\W*$"))
w($,"eZo","dPm",()=>A.w("^\\W*(?:(?:and|oh|but|also)\\W+)*(?:(?:some|part) of (?:it|that) (?:was|were)|(?:that|it|this) (?:also )?(?:included|includes|had|contained)|there (?:was|were) (?:also )?(?=.*\\b(?:in|on) (?:there|it|that)\\b)) ?(?:(?:some|a|an|the|also) )*([a-z][a-z'\u2019& -]*?)(?: (?:in|on) (?:there|it|that))?(?: too| as well| also)?\\W*$"))
w($,"eZc","d9V",()=>A.w("\\b(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?:(?: times| x) (?=.*\\d)| [a-z]+s at (?=\\D?\\d))"))
w($,"eYx","dOD",()=>A.w("^\\W*(?:(?:no|sorry|wait|actually|i mean)\\W+)+(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: times)?\\W*$"))
w($,"eXM","dNW",()=>A.w("^\\W*(?:(?:everything|all)(?: of (?:it|them))? (?:except|but|apart from)|except|apart from)(?: for)? (?:the |my )?([a-z][a-z'\u2019& -]*?),? (?:(?:those|these|they|the others|the rest|everything|all of (?:it|them))(?: is| are| was| were|'re|'s)|is|are|was|were|goes in|goes under|belongs? in) (?:all )?(?:(?:in|under) )?([a-z][a-z ]*?)\\W*$"))
w($,"eXO","dNY",()=>A.w("\\b(?:\\d+|one|two|five|ten|fifteen|twenty) (?:more )?(?:minutes?|mins?|hours?|seconds?|degrees)\\b(?=.*\\b(?:left|until|till|then|more|to go|away|late|early|outside|ago)\\b)|^(?!\\W*(?:that|it)(?:'s| is| was)?\\b)[^\\d]*\\bin (?:\\d+|a|two|three|a few) (?:days?|weeks?|months?)\\b|\\b(?:in|for|another) \\d+ (?:more )?(?:minutes?|mins?|hours?|seconds?)\\b|\\b(?:\\d+|one|two|five|ten|fifteen|twenty) more (?:minutes?|mins?|hours?|seconds?)\\b|\\b(?:in|after|turn|left|right|straight)\\b.*\\b\\d+ (?:meters?|metres?|feet|yards?|blocks?|miles?|kilometers?|km)\\b|^\\W*(?:(?:he|she|it|they|tim|lisa) (?:turns|is turning)|channel) \\d+\\b|\\b(?:is|starts|leaves|opens|closes|ends) at \\d{1,2}\\W*$|\\b(?:first|second|third|fourth|ground) floor\\b|\\b(?:code|pin|password|number) is \\d+\\W*$|\\b(?:won|lost|win|lose|leading|losing|winning|score|it's|drew|playing)\\b.*\\b\\d+ (?:to|nil|all|zero|:|-) ?\\d*\\b|\\b(?:call|dial) (?:\\d{3}|\\d{2} \\d)\\W*$|\\b(?:ring|phone) (?:911|999|112|101|111)\\W*$|\\b\\d+ (?:percent|%) (?:battery|left)\\b"))
w($,"eZ1","dP3",()=>A.w("\\bthe (?:(bigger|larger|higher|more expensive|pricier)|(smaller|lower|cheaper|less expensive))(?: one| amount| entry)?\\b(?! than)"))
w($,"eYO","dOR",()=>A.w("^\\W*(?!(?:i|we|they|that) )(?:(?:and|oh|but)\\W+)*(?:my )?[a-z]+ (?:paid|pays|is paying|covered|covers) (?:for )?(?:all|everything|both|the whole thing|the lot)(?: of (?:it|that|them|those))?\\W*$"))
w($,"eYN","dOQ",()=>A.w("^\\W*(?:(?:and|so|another)\\W+)*(?:\\d|1[0-2]|one|two|three|four|five|six) (?!dollars|bucks|pounds|euros|cents|quid)(?:more )?(?:[a-z]+ )?[a-z]+s,? please\\W*$"))
w($,"eY7","dOf",()=>A.w("^\\W*(?:(?:i|we) )?(?:gave|paid(?: with| # with))\\b(?=.*#).*\\d.*\\bback\\b(?!.*[a-z].* #)"))
w($,"eZ5","dP7",()=>B.d([A.w("(?:(?<![\\d.,])\\d|\\b(?:one|two|three|four|five|six|seven|eight|nine|eleven|twelve|[a-z]+teen)) # hundred\\b"),A.w("\\d # (?:a|per) head\\W*$"),A.w("^\\W*(?:i |we )?got ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # off (?:the|my|a|our) "),A.w("^\\W*(?:i |we )?gave ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # for (?:the|my|an?) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? [a-z]"),A.w("\\d # (?:divided |split )?between (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)\\W*$"),A.w("\\bgift card on ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # (?:at|for|in) "),A.w("\\bfound .* in # my "),A.w("\\d\\S* # (?:i )?(?:only kept|kept only) the "),A.w("^\\W*(?:i )?paid (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:payments|installments) # of "),A.w("\\bsplit .*\\d.* # (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) ways\\W*$"),A.w("\\b(?:shared|split) .*\\d.*\\d\\S* # for me\\W*$"),A.w("\\bfound (?:an? )?(?:\\D?\\d\\S*|tenner|fiver|twenty|fifty) # in (?:my|the|an?) "),A.w("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:movie|cinema|concert|theater|theatre) # tickets "),A.w("^\\W*(?:i )?won \\D?\\d\\S* # (?:on|in|at|from) "),A.w("^[^\\d]*[a-z] and [a-z]+ # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?,? (?:and )?[a-z]+ ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.w("\\bice # cream\\b|^\\W*paid # with \\d"),A.w("\\b\\d+ [a-z]+ and \\d+ # [a-z]+ for ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.w("\\bnew category # [a-z]+, [a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.w("\\bnew category [a-z]+, # [a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.w("\\b(?:first|second|third) class # ticket\\b"),A.w("([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:on|for|at) (?:an?|the|my) # [a-z][a-z ]*\\W*$"),A.w("\\b(?:to|from|into) (?:my |the )?savings # account\\b"),A.w("^\\W*(?:an? |the )?escape # room\\b|^\\W*(?:at )?five # guys\\b"),A.w("^\\W*(?:a |the )?new category # [a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.w("\\bfrom \\D?\\d\\S* (?:down )?to # \\D?\\d\\S*\\W*$"),A.w("\\bless than # (?:usual|normal|before)\\W*$"),A.w("\\bblack # friday\\b"),A.w("\\band (?:one|another|another one) # (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.w("\\band # (?:one|another|another one) (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.w("^\\W*(?:at )?five guys,? # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.w("^\\W*[a-z][a-z ]* # \\d+(?:\\.\\d+)? (?:thousand|grand|k)\\W*$"),A.w("^\\W*(?:1/2|half an?|an?|\\d) (?:pounds?|kilos?|pints?|gallons?|dozen)(?: of)? [a-z][a-z ]* # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.w("^\\W*(?:an? |the )?table for (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.w("\\b(?:originally|normally|usually|was|were) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?,? # (?:i |but )?(?:paid|now) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.w("\\b(?:reduced|down|marked down) from ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # to ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.w("[a-z] ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?,? # (?:and )?i(?: only)? (?:pay|paid|owe) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? of (?:it|that)\\W*$"),A.w("^\\W*size \\d+ # [a-z]"),A.w("\\b(?:piano|guitar|swimming|driving|riding|tennis|music) # lessons?\\b"),A.w("\\bschool # trip\\b|\\b(?:split|cut) in # half\\b|\\bhalf # of (?:it|that)\\b"),A.w("\\b(?:returned|sent|brought|took) .*\\bgot # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? back\\W*$"),A.w("\\blast (?:night|week|weekend)'?s # [a-z]"),A.w("^\\W*\\d{1,3} # [1-9]\\d (?:at |from )?(?!of\\b|for\\b|and\\b|dollars?\\b|bucks\\b|percent\\b|euros?\\b|pounds?\\b|cents?\\b|each\\b|minutes\\b|more\\b)[a-z][a-z ]*\\W*$"),A.w("\\bthe night # before last\\b|\\bthe night before # last\\b"),A.w("\\bthe day # before yesterday\\b|\\bthe day before # yesterday\\b"),A.w("\\b(?:a|\\d+|two|three) (?:days?|weeks?|months?) # ago\\b"),A.w("\\b(?:dog|cat|pet|bird|fish|baby) # (?:food|litter|toys?|treats)\\b"),A.w("^\\W*[a-z][a-z ]* # deposit ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.w("^\\W*[a-z]+ # [a-z]+ deposit ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.w("\\bthe (?:other|second|first) time # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.w("\\bthe day after # tomorrow\\b"),A.w("\\b(?:hours|hrs) # at ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.w("\\bnew category for # (?:it|that|this|them)\\W*$"),A.w("(?:\\d|\\b(?:two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|[a-z]+teen|[a-z]+ty)) # and a half(?: (?:dollars?|bucks|pounds?|euros?|quid))?\\W*$"),A.w("(?:\\d|\\b(?:two|three|four|five|six|seven|eight|nine|ten)) # (?:oh|o) (?:[1-9]|one|two|three|four|five|six|seven|eight|nine)\\W*$"),A.w("(?:,|\\band) (?:today|yesterday|(?:on )?(?:mon|tues|wednes|thurs|fri|satur|sun)day) # (?!and\\b)[a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.w("\\b(?:all|both)(?: of (?:them|those))? # (?:monthly|weekly|yearly|every (?:month|week|year)|yesterday)\\b"),A.w("\\b(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) # of (?:us|them)\\b"),A.w("\\b(?:move|moved|transfer|transferred|withdrew) # (?:an? hundred\\b|(?:an? )?\\D?\\d)"),A.w("\\b(?:on )?the \\d{1,2}(?:st|nd|rd|th) # (?:of )?(?:each|every) month\\b"),A.w("^\\W*(?:(?:i|we)\\W+)?(?:sold|bought|got) (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: [a-z]+){1,2} # (?:[a-z]+ )?for ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.w("\\b(?:move|moved|transfer|transferred|put|took|shifted) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # back (?:from|to|into)\\b"),A.w("^[^\\d]*[a-z] # (?:for )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:at|in) (?:the )?(?:airport|station|train station|office|beach|park|mall|hotel|city|town|downtown|stadium|zoo|school|work|market|gate|bar|pool)\\W*$"),A.w("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ # and (?:an?|one|some|\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ (?:for )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.w("\\d.*\\b(?:give|gives|gave|pay|pays|paid|paying|sent|sending|owe)\\b.* # (?:back )?(?:each|apiece)\\W*$"),A.w("\\d.*\\b(?:me|us) back # (?:a )?(?:half|third|quarter)\\b"),A.w("\\b(?:reduced|on sale|marked down|on offer) # (?:down )?from \\D?\\d"),A.w("[a-z] (?:there|out|one way) (?:# )?\\D?\\d[\\d.,]*(?: #)?,? (?:# )?(?:and )?(?:the way )?back(?: #)? \\D?\\d[\\d.,]*\\W*$"),A.w("\\b(?:lottery|lotto|payment|installment) # \\d{1,2} (?:out )?of \\d"),A.w("^\\W*for (?:the|my) [a-z]+ # [a-z]+ ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.w("^[^\\d]*[a-z] (?:twice|(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) times) # (?:(?:for|at) )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: each)?\\W*$"),A.w("\\d.*\\b(?:in|over|into)(?: (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))? # (?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|\\d{1,2}) )?(?:monthly )?(?:installments?|instalments?|payments|months)\\b"),A.w("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ # (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.w("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ # [a-z ]+ (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.w("\\d # over \\d{1,2} months\\b|\\d # (?:litres?|liters?|gallons?|miles|km)\\W*$"),A.w("\\d.*\\bnext # (?:week|month|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\b|\\bday # after tomorrow\\b"),A.w("\\bpump \\d+ # (?:for|at) \\D?\\d"),A.w("\\d.* [a-z]+ # paid (?:for )?(?:both|all|that|it|the|everything)\\b(?!.*\\d)"),A.w("\\d.* [a-z]+ paid(?: for)?(?: the)? # (?:for|the|both|all|that|it|[a-z]+\\W*$)"),A.w("\\d.* (?:it|that) # (?:wasn'?t|was not) \\D?\\d"),A.w("\\d.* (?:it|that) (?:wasn'?t|was not) # \\D?\\d"),A.w("\\d.* (?:it|that) (?:wasn'?t|was not) \\D?\\d[\\d.,]* # (?:earlier |before )?it was \\D?\\d"),A.w("\\d.*\\b(?:mixed|mix|swap|switch) # (?:them|those|the|these)\\b"),A.w("\\boff # with (?:a |the |my )?(?:coupon|voucher|discount|code)\\b"),A.w("\\bfrom [a-z]+ # (?:is|are|has|have|came|just|finally)\\b.*\\b(?:here|in|arrived|there)\\b"),A.w("\\b(?:sent|gave|paid|owes|transferred) (?:me|us) # \\D?\\d(?!.*\\bback\\b)"),A.w("\\b(?:january|february|march|april|may|june|july|august|september|october|november|december) # (?:the )?\\d{1,2}(?:st|nd|rd|th)\\b"),A.w("^\\W*half (?:of )?(?:the )?# "),A.w("\\bcategory for # (?:it|that)\\W*$"),A.w("\\d (?:dollars?|euros?|pounds?|bucks)(?: and)? # \\d{1,2} ?(?:cents?|pence)\\b"),A.w("\\bspent \\d{1,3} # \\d\\d (?:at|in|on|for)\\b"),A.w("\\d.* and (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day) # [a-z].*\\d"),A.w("\\bon(?: the)? # (?:the )?(?:\\d{1,2}(?:st|nd|rd|th)|first|last)\\b")],B.a4("F<cZ>")))
w($,"eYM","dOP",()=>A.w("^.*[a-z].*\\d\\S*?((?: (?:dollars?|euros?|pounds?|bucks))?[\\s,.]+[^\\d]*[a-z][^\\d]*)$"))
w($,"eY5","dOd",()=>A.w("^\\W*(?:(?:and|then|oh|also)\\W+)*(?:my )?[a-z]+ (?:gave|paid|sent) me (?:the )?\\D?\\d\\S* back\\W*$"))
w($,"eZb","dPd",()=>A.w("^\\W*(?:(?:and|then|oh|also)\\W+)*(?!(?:i|we|he|she|they|so|that|it|no|not|for|at|with|of|got|paid|gave|split|each|minus|plus)\\b)[a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eYd","dOk",()=>A.w("\\b(?:split|halved|shared) (?:it )?(?:in half|in two|evenly|equally|with [a-z]+)\\W*$"))
w($,"eZ6","dP8",()=>A.w("^\\W*\\d+ [a-z]+\\W*$"))
w($,"eYz","dOF",()=>A.w("^\\W*(?:(?:no|that|it|is|was|that's|it's)\\W+)*not (?:in |under )?([a-z][a-z ]*?),? but (?:rather |in |under )?([a-z][a-z ]*?)\\W*$"))
w($,"eZp","dPn",()=>A.w("^\\W*(?:(?:no|oh|wait|actually|but|and|now)\\W+)*(?:(?:that|it|this|the price)(?:'s| has| is)? )(?:just |now |recently )?(?:went up|gone up|went down|gone down|more expensive now|cheaper now|changed|costs (?:more|less) now|more now|less now)\\W*$"))
w($,"eXX","dO5",()=>A.w("^\\W*(?:(?:oh|oops|sorry|no|wait|there's|that's|i|got|have|a|the)\\W+)*(?:typo|(?:digits|numbers) (?:mixed up|swapped|reversed|the wrong way round|are swapped|are mixed up)|(?:mixed up|swapped) the (?:digits|numbers)|wrong digits)\\W*$"))
w($,"eXK","dNU",()=>A.w("^\\W*(?:(?:i'm|i am|we're|we are|i'll|i|we)\\W+)?(?:paying|pay|paid|split|splitting|sharing|share)(?: for)? (?:that|it|this) together(?: with [a-z ]+)?\\W*$|^\\W*(?:my )?[a-z]+ and (?:i|me) (?:are |will |both )?(?:split|splitting|share|sharing|shared|pay|paying|paid)(?: for)? (?:that|it|this)(?: together| half and half)?\\W*$"))
w($,"eY4","dOc",()=>A.w("\\b(?:tomorrow|next (?:week|month|year|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\b"))
w($,"eYJ","dON",()=>A.w("^\\W*(?:(?:and|but|oh|no|that's|that is|it's|it is|that|it|was|will be|is|not|until|only|just|on|for|due|again|same|the|thing|as well|too|charged|paid|goes out|comes off|the day after|day after)\\W+)*(?:tomorrow|next (?:week(?: (?:on )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)?|month|year|(?:mon|tues|wednes|thurs|fri|satur|sun)day))(?: (?:again|too|as well|morning|evening|afternoon|night))*\\W*$"))
w($,"eZd","dPe",()=>A.w("^\\W*(?:(?:i|we|you|and|oh)\\W+)*(?:pay|buy|get|call|pick up|remember|don't forget|need to|have to|must|should|gotta|got to|will|going to)\\b"))
w($,"eYb","dOi",()=>A.w("^\\W*(?:(?:i|we|i'm|we're|please|and|let's)\\W+)*(?:halve|half|split|splitting|sharing|share|shared|go halves on|only half (?:of|for)|half (?:of|for)|each(?: one)? of (?=.* half)|half (?:of )?(?=each))(?: of| for)? ?(both|all(?: (?:two|three|four|five))?|everything|each(?: one)?|them|those)(?: of (?:them|those|these|it))?(?: (?:with [a-z ]+|half|in half|in two|equally|half and half))?\\W*$"))
w($,"eYc","dOj",()=>A.w("^\\W*(?:the )?last (two|three) (?:(?:i|we) )?(?:(?:am|are|were) )?(?:split|splitting|share|shared|sharing|halved|half)(?: (?:with [a-z ]+|in half|in two))?\\W*$|^\\W*(?:(?:i|we) )?(?:split|share|shared|halve|halved)(?: the)? last (two|three)(?: (?:with [a-z ]+|in half|in two))?\\W*$"))
w($,"eXQ","dO_",()=>A.w("^\\W*(?:(?:i|and|just|oh|no|wait)\\W+)*(?:(?:checked|looked at|looked up|double checked)(?: the| my)? ([a-z][a-z'\u2019& -]*?)(?: receipt| bill)?(?: again)?|([a-z][a-z'\u2019& -]*?) (?:checked|looked)(?: it)?(?: up)? again)\\W+(?:(?:it|that|was|is|says|it's|actually)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eYi","dOp",()=>A.w("^\\W*(?:(?:oh|but|and|no|wait|actually)\\W+)*(?!(?:i|we|it|that|they|you) )((?:my )?[a-z]+) (?:(?:invited|treated) (?:me|us)(?: (?:to|for) (?:it|that))?|(?:got|picked up|took care of|took) (?:the (?:bill|tab|check)|that one))\\W*$"))
w($,"eYP","dOS",()=>A.w("^\\W*(?:(?:oh|but|and|no|wait|actually)\\W+)*(?!(?:i|we|it|that|you) )(?:my )?[a-z]+ (?:pays|paid|is paying|will pay|covers|covered)(?: for)? (?:(?:the|her|his|their) (?:own )?([a-z][a-z'\u2019& -]*?) (?:herself|himself|themselves|on (?:her|his|their) own)|(?:her|his|their) own ([a-z][a-z'\u2019& -]*?))\\W*$"))
w($,"eYD","dOI",()=>A.w("^\\W*(?:(?:oh|but|and|no|wait|actually)\\W+)*(?:the |my )?([a-z][a-z'\u2019& -]*?)(?: is| was|'s| goes| went) on (?:my )?(?!(?:me|us|it|that|the|a|my|our|sale|offer|card|cash|credit|debit|paypal|visa|amex|today|yesterday|tomorrow|holiday|vacation|top|hold|time|[a-z]+day|january|february|march|april|may|june|july|august|september|october|november|december)\\b)([a-z]+)\\W*$"))
w($,"eYo","dOv",()=>A.w("^\\W*(?:(?:oh|no|sorry|wait)\\W+)*(?:i meant|i mean|it was|that was) ([a-z][a-z'\u2019& -]*?),? (?:and )?not ([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eYm","dOt",()=>A.w("^\\W*(?:(?:i|just|and|oh|so|have|i've)\\W+)*(?:looked (?:it )?up|checked(?: (?:it|that|the receipt))?|looked again|checked again)(?: again)?\\W+(?:(?:it|that|was|is|says|it's|actually)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eYs","dOy",()=>A.w("^\\W*(?:(?:and|that|it|was|but)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) times\\W*$"))
w($,"eZi","dPh",()=>A.w("(?<!\\b(?:went|there) )\\btwice (?=[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid))?(?: each)?\\W*$)"))
w($,"eZ7","dP9",()=>A.w("^([^\\d]*[a-z]) ([$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid))?),? ((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) times)\\W*$"))
w($,"eXE","dNP",()=>A.w("(?<=\\d.*)\\b(both|all (?:of them|three|four)|everything) (?:split|shared|halved)(?: (?:in half|in two|with [a-z ]+|equally|half and half))?\\W*$"))
w($,"eYZ","d9U",()=>A.w("[\\s,.]*(?:(?:and|but|i|we|so)\\W+)*(?:\\bsaved (?:me |us )?[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid|percent|%))?(?: (?:with|thanks to|using|from|because of|through) (?:(?:a|the|my|an) )?(?:[a-z]+ )?(?:vouchers?|coupons?|discount|offer|sale|deal|clubcard|loyalty card|points|code|app|card)| (?:on|in) (?:the|a) (?:sale|offer))|^\\W*you saved \\D?\\d[\\d.,]*.*|\\b(?:with|using|had) (?:(?:a|the|my) )?(?:[a-z]+ )?(?:vouchers?|coupons?|discount|offer|code|deal)[\\s,]+(?:(?:and|i|we|that|which)\\W+)*saved (?:me |us )?[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid))?)\\W*$"))
w($,"eZ3","dP5",()=>A.w("^\\W*(?:(?:and|well|okay)\\W+)*(?:(?:so|that makes|makes|which makes|that's|so that's|so that makes|so it's)|(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:bottles|packs|boxes|tickets|pieces|of them)(?: for)?) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: (?:for (?:both|two|three|four|us|both of us|all of us|the (?:two|three|four) of us)|together|altogether|in total|total|then|all in all))*\\W*$"))
w($,"eXH","dNR",()=>A.w("^\\W*(?:and|also)\\W+(?:also )?((?:with|by|in|from|on) [a-z ]+?|yesterday|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)(?: too| as well)?\\W*$"))
w($,"eYX","dP_",()=>A.w("^\\W*(both|all (?:three|four|of them|of those)|everything) (?:was|were|is|are|in|with|by|on|from)\\b"))
w($,"eXW","a4_",()=>B.b("\\d",!0,!1,!1))
w($,"eZj","dPi",()=>A.w("^\\W*(?:and\\W+)?(\\d{1,3}) (\\d\\d)\\W*$"))
w($,"eXS","dO1",()=>A.w("^\\W*((?:on )?(?:yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W+(?:(?:i|we) (?:was|were|went) (?:at|to) )?(.+)$"))
w($,"eXG","d9P",()=>A.w("^\\W*(?:and|then|and then) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eYw","dOC",()=>A.w("^\\W*(?:(?:please|i want to|let me|can you)\\W+)*(?:create|make|add|set up)(?: me)? (?:something new|a new one|one new)\\W*$"))
w($,"eZk","d9Y",()=>A.w("^\\W*undo (?:the )?([a-z][a-z'\u2019& -]*?)(?: please)?\\W*$"))
w($,"eXD","dNO",()=>A.w("^\\W*(?:please )?(?:delete|remove) (?:everything|all|all of it|the ones?|all the ones) (?:from|on|of) ((?:last )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eZa","dPc",()=>A.w("^\\W*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? of (?:it|that|this) (?:(?:is|was|are) (?:my )?([a-z]+['\u2019]?s)|(?!(?:i|we|is|was|for) )(?:my )?[a-z]+ (?:pays|paid|is paying|covers|will pay|owes me))\\W*$"))
w($,"eZ9","dPb",()=>A.w("^\\W*(?:(?:oh|and|but|i|we|had|have|got|used|with|there was|a|my|the)\\W+)+(\\d{1,2}|\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|fifteen|twenty|thirty|fifty) ?(?:percent|%) (?:off )?(?:coupon|voucher|discount)\\W*$"))
w($,"eXI","dNS",()=>A.w("^\\W*(?:(?:can|could|would) you|please)\\b[^\\d]*\\b(?:note|write|jot|enter|log|record|track)(?: (?:that|this|it|something))?(?: down)?(?: for me| please)*\\W*$"))
w($,"eYR","dOU",()=>A.w("^\\W*(?:and )?(?:(?:plus|and|with) (?:the |a )?(?:deposit|shipping|delivery|postage|tax|service charge|booking fee)|(?:the )?(?:shipping|delivery|postage)(?: (?:fee|costs?|charge))?(?: (?:was|is|cost))?)(?:\\W+(?:(?:of|was|it was)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?)?\\W*$"))
w($,"eYL","d_9",()=>A.w("^\\W*(?:(?:it|was|that|for|worth|minus|about|of|were)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: (?:back|off|less|of (?:it|that)))?\\W*$"))
w($,"eXV","dO4",()=>A.w("^\\W*(?:(?:and|then|also)\\W+)*(?:on )?(yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)(?: (?:as well|too|again|also))+\\W*$"))
w($,"eYY","dP0",()=>A.w("^\\W*(?:and )?(?:(?:exactly |just )?(?:the )?same(?: thing)?(?: again)?|again),? (?:(?:on|for) )?(yesterday|today|tomorrow|(?:last |next )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$"))
w($,"eXC","dNN",()=>A.w("\\b(?:a|one|two|three|four|five|six|\\d+) (days?|weeks?) ago\\W*$"))
w($,"eXB","dNM",()=>A.w("^\\W*(?:no|sorry|wait|actually)\\W+(one|\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)\\W*$"))
w($,"eZ_","dP1",()=>A.w("^\\W*(?!(?:i|we|they) )(?:my )?[a-z]+ (?:already )?(?:gave|paid) me (?:that|it|the money)(?: back)?(?: already)?\\W*$"))
w($,"eZh","dPg",()=>A.w("\\b(?:is paying|pays|paid|covers|is covering)(?: (?:for )?(?:it|that))?\\W*$"))
w($,"eYK","dOO",()=>A.w("^\\W*(?:(?:no|only|just|but|well)\\W+)*(?:a )?(half|third|quarter)(?: of (?:it|that))?\\W*$"))
w($,"eYv","dOB",()=>A.w("^\\W*(?:(?:and|then|also)\\W+)*(?:(?:at|to|for) )?(?:the )?([a-z][a-z'\u2019& -]*?) (?:as well|too|also)\\W*$"))
w($,"eY1","dOa",()=>A.w("^\\W*(?:(?:and|also|then)\\W+)*(?:(?:one|another|another one|something|a present|a gift) )?for ((?:my )?[a-z]+?)(?: too| as well| also)?\\W*$"))
w($,"eZu","dPs",()=>A.w("^\\W*(?:(?:no|oh|wait|that's|that was|the)\\W+)*(?:wrong (?:date|day)|(?:date|day) (?:is|was) wrong)\\W*$"))
w($,"eZt","dPr",()=>A.w("^\\W*(?:please )?(?:(?:write|jot|put|note) (?:(?:it|that|this) )?down|(?:write|put) (?:in )?(?:the )?note|note|memo)\\W*$"))
w($,"eXT","dO2",()=>A.w("^\\W*(?:no|sorry|wait|actually)\\W+(?:on )?(?:the )?(\\d{1,2}(?:st|nd|rd|th))\\W*$"))
w($,"eXU","dO3",()=>A.w("\\bthe \\d{1,2}(?:st|nd|rd|th)\\W*$"))
w($,"eYV","dOY",()=>A.w("[\\s,]*\\b(?:(?:(?:i'm|i am|we're|i'll|i|we)\\W+)?(?:paid|paying|pay|to pay|payable|spread|split)\\W+(?:(?:it|that)\\W+)?)?(?:(?:in|over|on|into|across) )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|\\d{1,2}) (?:monthly |equal )?(?:installments?|instalments?|payments|rates)\\b(?! of)|[\\s,]+(?:paid )?over (\\d{1,2}) months\\b"))
w($,"eYk","dOr",()=>A.w("^\\W*(?:(?:and|but|for|it|runs|still)\\W+)*(?:(?:another|the next)\\W+)?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|\\d{1,2}) (?:more )?(months?|years?)(?: (?:to go|left|more))?\\W*$"))
w($,"eYC","dOH",()=>A.w("^\\W*(?:(?:and|always|starting|starts|due|from|it|is|goes out)\\W+)*(?:on )?the (\\d{1,2})(?:st|nd|rd|th)\\W*$"))
w($,"eYU","dOX",()=>A.w("^\\W*(?:(?:and|but|it|it's|i|i'm|i've|is|have|already|was|we|we're)\\W+)*(?:cancell?ed|cancell?ing|cancel)(?: (?:it|that))? (?:(?:for|in|from|by|at|as of|to|the|end of|until)\\W+)+([a-z]+(?: 20\\d\\d)?)\\W*$"))
w($,"f_1","az6",()=>A.w("\\b(?:together with|ways|cash ?back|on sale|make it|knocked off|sold|hers|pays his|paid his|pay his|going in|paid for (?:me|myself)|siblings|players|we (?:were|are)|equal shares|each|get (?:one|two) free|credit|insurance|trade[ -]in|treated|fifty fifty|50 50|went in on|(?:paid|pay|pays|gave|gives|give) me|(?:took|had|gave me|paid|was for|put in) .*\\d|split|splitting|shared?|sharing|half|halves|halved|third|quarter|dutch|divided?|between|among|each|of us|apiece|a head|per (?:person|head)|off|discount|coupon|voucher|gift card|rebate|percent|cheaper|normally|originally|usually|instead|down from|reduced|back|change|covered|covers?|chipped|chips|owes?|owed|mine|(?:my|our) (?:part|share|portion|bit|cut)|the rest|for me|i (?:only |just )?(?:paid|pay|put in))\\b|%"))
w($,"f_d","dQ1",()=>A.w("\\b(?:split|shared?|divided|halves|together)\\b[^|]{0,25}$"))
w($,"f_5","dPV",()=>A.w("\\b(?:a|an|the|my|our|for|to|of|with|by|between|among|and|got|gave|gives|was|is|were|i|he|she|they|me|two|three|four|insurance|discount|marked|knocked|paid|pays|owes?|off|split)\\W*$"))
w($,"f_0","dPR",()=>A.w("^\\W*(?:(?:by|between|among|across|into|in|with|for|all) )*(?:the )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: (?:ways|of us|other|(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))))*\\W*$"))
w($,"f_3","dPT",()=>A.w("^\\W*(?:(?:and|but|so|minus|with|less|plus|at|per|each) )*(?:\\D?\\d\\S*(?: (?:percent|%))?(?: (?:off|each|back|tip|discount))?|per person|each)\\W*$"))
w($,"f_6","dPW",()=>A.w("\\b(?:car|bike|ride|scooter)[ -]?shar(?:e|ing)\\b"))
w($,"f_7","dPX",()=>A.w("^\\W*(?:(?:oh|and|then|also|so|but|plus|now)\\b\\W*)+(?=[a-z])"))
w($,"f_c","dQ0",()=>A.w("^(.*\\d.*?)(?:,| and| then| also| plus)+ ((?:an? |the )?[a-z][a-z ]* (?:for |was )?[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))\\W*$"))
w($,"f_b","dQ_",()=>A.w("^\\W*((?:an? |the )?[a-z][a-z ]* (?:for |was )?[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?:,| and| then| also| plus)+ ([a-z].*\\d.*)$"))
w($,"f_8","dPY",()=>A.w("\\b(?:my|our) (share|part|portion|bit|cut|half|third|quarter) of (?:the |our )?((?!it\\b|that\\b)[a-z][a-z ]*?),?(?: (?:is|was|came to|comes to))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))"))
w($,"f_4","dPU",()=>A.w("^\\W*(?:i |we )?(?:paid )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:for|on) my (?:share|part|portion|bit) of (?:the |our )?([a-z][a-z ]*?)\\W*$"))
w($,"f_e","dQ2",()=>A.w("\\b(?:yesterday|today|this morning|last night|(?:on |last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day|(?:every|a|per) (?:month|week|year)|monthly|weekly|yearly|(?:with|by|in|on) (?:my )?(?:paypal|(?:credit |debit )?card|cash|credit|debit))\\b"))
w($,"f_9","da0",()=>A.w("\\b(?:and i paid the|no|not|don't|both(?! of us)|(?<!of )them|up|each of|instead of splitting)\\b"))
w($,"f_a","dPZ",()=>A.w("^\\W*(?:i |we )?paid \\D?\\d\\S* for .*(?:percent|%)|^\\W*(?:(?:i|got|with|at|a|had) )*\\d+ ?(?:percent|%) (?:off|discount)\\b(?! (?:on )?(?:the|a|an|my) \\D?\\d)"))
w($,"f_2","dPS",()=>A.w("\\b(?:i|we|it|that|was|were|is|are|cost|costs|came to|for|on|at|of|the|a|an|my|our|and|but|so|paid|pay|spent|bought|got|had|only|just|now|total|altogether|in total|in all|then|also|with|to|used|bought the round|round|together|me|everyone|all|which|this|from|out|there|normal|money|in)\\b"))
w($,"euy","q8",()=>B.b("^\\W*(?:(?:um|uh|so|and|that|it|was|were|for|that's|it's|about|like|cost|came to)\\W+)*[$\xa3\u20ac]?\\d[\\d.,\\s]*(?:dollars?|bucks|quid|pounds?|euros?|[$\xa3\u20ac])?(?:\\s*please)?\\W*$",!1,!1,!1))
w($,"evx","ayD",()=>B.b("^\\W*(?:(?:um|uh|er|erm|hm+|wait|hang on|hold on|let me (?:see|think|check)|one sec|a second|so|well|what was it|how much was it)\\W*)+$",!1,!1,!1))
w($,"evp","dqx",()=>B.b("^\\W*(?:(?:um|uh|so|that|it|was|were|for|that's|it's|about)\\W+)*\\d[\\d.,]*\\s*(?:dollars?|bucks|quid|pounds?|euros?)?[\\s,.]+(?:and|then|also|plus)\\s",!1,!1,!1))
w($,"euW","dq9",()=>B.b("^\\W*(\\d[\\d.,]*\\s*(?:dollars?|bucks|quid|pounds?|euros?)?)[\\s,]+(?:sorry|i mean|i meant|oops|actually|rather|my bad)\\W*$",!1,!1,!1))
w($,"evy","dqD",()=>B.b("^(.*\\d.*?)[\\s,.]+((?:it|that) (?:wasn't|isn't) \\D{0,3}\\d.*\\b(?:it|that) was \\D{0,3}\\d[\\d.]*)\\W*$",!1,!1,!1))
w($,"evk","dqs",()=>B.b("^\\W*\\d{1,3}\\W*$",!0,!1,!1))
w($,"euL","dq_",()=>B.b("(?:^|\\s)\\d{1,3}$",!0,!1,!1))
w($,"evo","dqw",()=>B.b("[$\xa3\u20ac]?\\d+(?:[.,]\\d{1,2})?",!0,!1,!1))
w($,"euJ","d72",()=>B.b("^and (?:on )?(?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day)$",!1,!1,!1))
w($,"evb","dqm",()=>B.b("^\\W*(?:no|nope|sorry|wait)\\W+(?:only |just )?(.+?) (?:was|were) (yesterday|(?:on |last )?[a-z]+day)\\W*$",!1,!1,!1))
w($,"evf","dqp",()=>B.b("^\\W*percent\\b",!1,!1,!1))
w($,"euY","dqb",()=>B.b("^\\W*(?:please )?(?:make (?:that|it) (?:two|2)|make (?:two|2) (?:out )?of (?:it|that|them))\\W*$",!1,!1,!1))
w($,"euT","dq6",()=>B.b("^\\W*(?:(?:put|book|file) (?:it|that) )?(?:in|into|under|category|to category) (?:the )?([a-z]{3,}(?: [a-z]{3,})?)\\W*$",!1,!1,!1))
w($,"euZ","dqc",()=>B.b("^\\W*(?:oh |but |that |it |which )*(?:(?:doesn't|does not|didn't) exist|isn't there|there (?:isn't|is no|is not)(?: one)?|not there|i don't have (?:that|it|one))(?: yet)?\\W*$",!1,!1,!1))
w($,"euG","dpY",()=>B.b("^\\W*(?:then |so |please |just |well )*(?:create|make|add|set up)(?: (?:it|one|that|a new one))?(?: then| please)?\\W*$",!1,!1,!1))
w($,"euI","dpZ",()=>B.b("^(\\W*(?:on )?(?:today|yesterday|[a-z]+day)\\b.*\\d.*?)[\\s,]+(and (?:on )?(?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$",!1,!1,!1))
w($,"eva","dql",()=>B.b("^\\W*(?:please )?(?:delete|remove|cancel)\\W*$",!1,!1,!1))
w($,"euO","dq2",()=>B.b("^\\W*(?:and|no|then|also|undo|keep)\\b",!1,!1,!1))
w($,"ev_","d74",()=>B.b("^\\W*(?:oh |no |ah )*(?:never ?mind|forget it|nothing)\\W*$",!1,!1,!1))
w($,"evn","dqv",()=>B.b("^\\W*(?:(?:and|oh|also|then|the rest)\\W*)+$",!1,!1,!1))
w($,"evd","a3B",()=>B.b("^\\W*(?:and|then)\\s+(?:then\\s+)?(?:today|yesterday|(?:on\\s+)?(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$",!1,!1,!1))
w($,"evr","dqy",()=>B.b("^(.*\\d\\S*?)((?:[\\s,.]+(?:and|then|also|plus|dollars?|bucks|pounds?|quid|euros?|cents?|pence|[$\xa3\u20ac]))*)[\\s,.]+(?:(?:at|for|the|a|an|some|my)\\s+)*([a-z][a-z&'\u2019 -]+?)\\W*$",!1,!1,!1))
w($,"ev8","dqj",()=>B.b("^\\W*((?:and\\s+)?(?:on\\s+the\\s+\\d{1,2}(?:st|nd|rd|th)?\\s+)?(?:(?:of\\s+)?(?:every|each)\\s+month|monthly|a\\s+month|per\\s+month)(?:\\s+on\\s+the\\s+\\d{1,2}(?:st|nd|rd|th))?)[\\s,]+(.*\\d.*)$",!1,!1,!1))
w($,"evs","dqz",()=>B.b("^(?=.*\\b(?:yes|yeah|yep|sure|create|make|add|new|category)\\b)\\W*(?:(?:yes|yeah|yep|sure|ok|okay|good|right|and|then|please|go ahead and|can you|create|make|add|set up|me|for (?:it|that)|a|an|the|new|category|called|named)[\\s,]+)*([a-z]{3,}(?: (?!(?:please|new|category|then|for)\\b)[a-z]{3,})?)(?:[\\s,]+(?:please|as|a|new|category|then|for (?:it|that|those)))*\\W*$",!1,!1,!1))
w($,"evh","dqq",()=>B.b("\\b(?:no|nope|not|wait|actually|sorry|oops|meant|mean|instead|rather|wrong|that|that's|it|it's|its|those|them|this(?! (?:time|month|week|year|morning|afternoon|evening))|these|one|ones|both|all|everything|half(?! an? )|third|split|share|shared|each|back|refund|refunded|minus|less|off|discount|tip|tipped|coupon|voucher|deposit|gave|give|owes?|owed|delete|remove|cancel|change|make|same|another|more|total|altogether|first|second|last|other|should|include[sd]?|including|from (?:it|that|them|cash|paypal|savings|checking|my)|of (?:it|that|them|those|which|course)|top|add|covers?|covered|gift card|without|alone|there|down to)\\b",!1,!1,!1))
w($,"eve","dqo",()=>B.b("^\\W*(?:(?:oh|and|then|also|so|well)\\W+)*(?!(?:with|for|on|in|at|by|every|monthly|weekly|yearly|daily|or|plus|minus|only|just|like|about)\\b)[a-z]",!1,!1,!1))
w($,"euH","d71",()=>B.b("^\\W*(?:(?:oh|and|then|also|so|well)\\W+)*(?:yesterday|today|(?:on |last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day|on (?:the )?\\d[\\d/]*(?:st|nd|rd|th)?)(?: (?:morning|evening|night|afternoon))?,? (?!(?:and|not|it|was|for|at|with|by|or|too|as|every|each|of|only)\\b)(?:(?:i|we|a|an|the|my) (?:had |bought |got |paid )?)?[a-z]{3}",!1,!1,!1))
w($,"euP","dq3",()=>B.b("\\bhalf (?=(?:the|my|our) [a-z]+[\\s,]+\\D?\\d|price\\b)",!1,!1,!1))
w($,"euM","dq0",()=>B.b("\\b(?:on )?the (?:first|second|third|last)(?: day)? of (?:every|each|the|january|february|march|april|may|june|july|august|september|october|november|december)\\b",!1,!1,!1))
w($,"euz","cZh",()=>B.b("\\bwe split the (?:bill|check|tab)[\\s,]+(?:and )?my (?:half|part|share) (?:was|is|came to) (?=\\D?\\d)",!1,!1,!1))
w($,"evu","dqB",()=>B.b("(?<=[a-z]{3}\\W+\\D?\\d[\\d.]*) (?:with|including) (?:the |a )?tip\\W*$",!1,!1,!1))
w($,"euw","dpS",()=>B.b("^\\W*(?:(?:oh|and|well)\\W+)*(?:also|then)\\b.*[a-z]{3}\\D*\\d[\\d.]*\\W*$",!1,!1,!1))
w($,"euS","dq5",()=>B.b("(?<=[a-z]{3} (?:for )?\\D?\\d[\\d.]*) (?:instead of|down from|reduced from) \\D?\\d[\\d.]*\\W*$",!1,!1,!1))
w($,"evw","dqC",()=>B.b("\\b(?:got|been|get|was) paid\\b|\\b(?:salary|wages?|paycheck|payday|pay ?day)\\b",!1,!1,!1))
w($,"euV","dq8",()=>B.b("\\blast (?=(?:mon|tues|wednes|thurs|fri|satur|sun)day)",!1,!1,!1))
w($,"euU","dq7",()=>B.b("^\\W*(?:(?:oh|and|then|also|so|well|i think|i guess|i believe)\\W+)*(?:it|that) was (?=(?:(?:about|around|like|roughly|maybe) )*(?:\\D?\\d[\\d.]*|(?:(?:a|and|[a-z]+teen|[a-z]+ty|hundred|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve) ?){1,5}) (?:at|for) )",!1,!1,!1))
w($,"evt","dqA",()=>B.b("(?<=[a-z]{3}),? (?:that|it) (?:was|came to|cost) (?=\\D?\\d[\\d.]*\\W*$)",!1,!1,!1))
w($,"euv","d7_",()=>B.b("^\\W*(?:(?:oh|and|then|also|so|well)\\W+)+",!1,!1,!1))
w($,"ev5","cZi",()=>B.b("\\b(?:one|two|three|four|five|six|seven|eight|nine|ten|[a-z]+teen|(?:twen|thir|for|fif|six|seven|eigh|nine)ty|hundred|fiver|tenner)\\b",!1,!1,!1))
w($,"ev4","dqh",()=>B.b("^\\W*(?:(?:a|an|another) )?"+$.cZi().a+"(?: \\w+)? (?:for|on|at) (?!.*\\b(?:the|an?|my|for|our)\\W*$)",!1,!1,!1))
w($,"ev3","dqg",()=>B.b($.cZi().a+"\\W*$",!1,!1,!1))
w($,"evl","dqt",()=>A.w("^\\W*(?:(?:and|i|we|then)\\W+)*(?:split|splitting|halved?|shared?)(?: (?:it|that|this))?\\W*$"))
w($,"euR","dq4",()=>A.w("^\\W*(?:in half|in two|half and half|fifty[ -]fifty|50[ /-]50|evenly|equally|down the middle)\\W*$"))
w($,"evq","d77",()=>A.w("^(\\W*(?:for|at|(?:that|it) was|was) )((?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|[a-z]+teen|[a-z]+ty|hundred)(?:[ -](?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|[a-z]+teen|[a-z]+ty|hundred))*)\\W*$"))
w($,"ev0","dqd",()=>A.w("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten) nights at \\D?\\d"))
w($,"euA","dpU",()=>A.w("\\b(?:minus|less|off|plus|tip|percent|split|times|more|add|discount|divided?|cheaper|knock|take)\\b"))
w($,"evg","d75",()=>A.w("^\\W*(?:(?:no|nope|sorry|wait|make it|actually|oh|oops|i mean|it was|by|rather)\\W+)+([$\xa3\u20ac]?\\d[\\d.,]*|two|three|four|five|six|seven|eight|nine|ten)( percent)?(?: ways)?\\W*$"))
w($,"evv","cZk",()=>A.w("^\\W*(?:(?:oh|ah|wait|no)\\W+)*(?:never ?mind(?: that)?|actually no(?:t)?|no don't|not after all|actually don't|forget (?:it|that)|no,? (?:leave|scrap) (?:it|that)|scrap that|leave it)\\W*$"))
w($,"evm","dqu",()=>A.w("^\\W*(?:(?:i|we|have|need|must|got|to|please|let me|can you)\\W+)*(?:split|divide|break) (?:that|it|this) (?:up|down)\\W*$"))
w($,"evi","dqr",()=>A.w("^\\W*(?:and |but )?(?:the )?rest (?:was|is|were|went on|goes to|for)(?: for)? (?:the |some |my )?([a-z][a-z' &-]*?)\\W*$"))
w($,"ev9","dqk",()=>A.w("^\\W*(?:that's|that is|that was|it's|they're) (?:all )?(?:one|a single)(?: thing| entry| purchase| booking| receipt)?\\W*$"))
w($,"euN","dq1",()=>A.w("^\\W*(?:(?:no|sorry|wait|actually|only|just)\\W+)+(?:(?:a|one) )?(third|quarter|half)\\W*$"))
w($,"eux","dpT",()=>A.w("^\\W*([$\xa3\u20ac]?\\d[\\d.,]*) ([a-z][a-z' ]*?)[\\s,]+(?:and )?(?:the )?rest (?:was |is |for )?([a-z][a-z' ]*?)\\W*$"))
w($,"ev1","dqe",()=>A.w("^\\W*(?:not|no|without)(?: the)? ([a-z][a-z' ]*?)(?: after all)?\\W*$"))
w($,"ev7","dqi",()=>A.w("\\b(?:of (?:that|which|it)|from that)\\W+[$\xa3\u20ac]?\\d.*\\band\\W+[$\xa3\u20ac]?\\d"))
w($,"ev6","cZj",()=>A.w("\\b(?:of (?:that|which|it)|from (?:that|it))\\b"))
w($,"euQ","d73",()=>A.w("\\b(?:altogether|in total|total|all in all|in all|the whole (?:thing|lot|shop))\\b"))
w($,"ev2","dqf",()=>B.b("^\\W*(?:(?:and|i|we|so)\\s+)*(?:paid|pay|gave (?:them|him|her))\\s+(?:with\\s+)?(?:a|an)\\s+(?:five|ten|twenty|fifty|hundred|fiver|tenner|5|10|20|50|100)(?:\\s+(?:dollar|pound|euro)?\\s*(?:bill|note))?\\W*$",!1,!1,!1))
w($,"euB","dpV",()=>B.b("^\\W*(?:(?:and|i|we|so|then)\\s+)*(?:got\\s+)?[$\xa3\u20ac]?\\d[\\d.,]*\\s*(?:dollars?|bucks|pounds?|quid|euros?)?\\s*(?:back|change|in change)(?:\\s+in change)?\\W*$",!1,!1,!1))
w($,"evc","dqn",()=>B.b("^\\W*(?:(?:wait|hm+|oh|um)\\W+)*(?:was|is)\\s+(?:that|it|this)\\s+(?:at\\s+)?([a-z][a-z&'-]+)\\s+or\\s+(?:at\\s+)?([a-z][a-z&'-]+)\\W*$",!1,!1,!1))
w($,"euE","d70",()=>B.b("^\\W*(?:(?:at|by|around|about|until|before|after|it's|like)\\s+)?(?:at \\d{1,2}(?::\\d\\d)?(?: ?(?:am|pm|o'clock))? with [a-z]+|\\d{1,2}(?:[: ]\\d\\d)? ?(?:am|pm|a\\.m\\.|p\\.m\\.|o'?clock))\\W*$",!1,!1,!1))
w($,"euD","dpW",()=>B.b("\\b(?:called(?= me| again|\\W*$)|calling|texted|rang|at the door|what time|what's the time|hungry|hello|love you|be right back|coming home|on my way|how are you|see you|good morning|good night|ready yet)\\b",!1,!1,!1))
w($,"euK","ln",()=>B.b("\\d",!0,!1,!1))
w($,"euC","ayC",()=>B.b("\\b(?:that|that's|it|it's|was|were|is|not|make|change|put|both|all|everything|them|those|forget|cancel|split|half|double|twice|again|same|instead|wrong|first|second|third|last|other|round|undo|only|just)\\b",!1,!1,!1))
w($,"euF","dpX",()=>B.b("(?:^|\\s)(\\d{1,2})\\s+[a-z]+\\W*$",!1,!1,!1))
w($,"euX","dqa",()=>B.b("^\\W*(?:(?:and|but)\\s+)?(?:for|at|from|with|by|of|on|in|to|per|each|every|a\\s+(?:month|week|year|piece)|dollars?|bucks|quid|pounds?|euros?|cents?|pence|back|percent|off)\\b",!1,!1,!1))
w($,"evj","d76",()=>B.b("^(?:split|share|shared|halve|half|each)\\b",!1,!1,!1))
w($,"f6U","a43",()=>B.b("^(?:dollars?|bucks?|quid|pounds?|euros?|usd|gbp|eur|dollarydoos)$",!0,!1,!1))
w($,"f1w","d_e",()=>B.b("^(?:cents?|pence|penny|pennies|p|ct)$",!0,!1,!1))
w($,"f9r","dYN",()=>B.b("([$\xa3\u20ac])?\\s?(\\d{1,3}(?:,\\d{3})+(?:\\.\\d{1,2})?|\\d+(?:[.,:]\\d{1,2})?(?![\\d]))\\s?([$\xa3\u20ac])?(k\\b|p\\b|c\\b|\xa2|%|st\\b|nd\\b|rd\\b|th\\b)?|[a-z\xe0-\xf6\xf8-\xff][\\w\xe0-\xf6\xf8-\xff'&+-]*(?:\\.(?:com|ca|on|made)\\b)?|&|[.,;:!?]|\\+",!1,!1,!1))
w($,"ffe","FG",()=>new A.cGV().$0())
w($,"ffb","e2G",()=>{var v=$.FG().gci()
return v.cd(v,0,new A.cGN(),x.S)})
w($,"ffc","e2H",()=>{var v,u,t=B.D(B.a4("cZ"),x.N)
for(v=D.dMI.gdt(),v=v.gH(v);v.k();){u=v.gu()
t.n(0,B.b("(?<![\\w'])(?:"+u.a+")(?![\\w])",!1,!1,!1),u.b)}return t})
w($,"ff8","e2E",()=>H.d5p("restaurant cafe caf\xe9 diner bistro canteen cafeteria pub bar italian chinese indian thai mexican greek pizzeria steakhouse takeaway takeout buffet starbucks\n"))
w($,"ff9","jd",()=>H.d5p("i i'm im i've ive i'd id i'll me my mine myself we we've we're us our you your he she his her him they them their it it's its this that these those there here\na an the some any another one ones\nam is are was were be been being isn't wasn't weren't do does did didn't done doing have has had having haven't hadn't can could will would should shall may might must\nspent spend spending paid pay paying payed cost costs costing bought buy buying purchase purchased purchasing got get getting gotten grabbed grab picked pick went go going gone took take taking came come had made make making ordered order used use using left dropped drop blew blown splurged treated treat set back shelled forked coughed ran run needed need wanted want put log logged add added record note enter track booked charge charged charges\nfor at in on to from of by with without into onto over under out up off down through about around near between per as via until till since after before during along next\nand or but so then than also plus too again still just only really very quite pretty actually basically literally like well now later earlier first second last finally afterwards afterward\num uh er erm ah oh hmm hm okay ok yeah yes yep yup no nope hey hi hello please thanks thank hey alright right cool great\ntoday yesterday tonight tomorrow morning afternoon evening night noon midnight week weekend month year day days weeks months years ago monday tuesday wednesday thursday friday saturday sunday\njanuary february march april may june july august september october november december\ndollar dollars buck bucks cent cents pound pounds quid pence euro euros penny pennies usd gbp eur worth total totaling altogether approximately approx roughly almost nearly exactly bit\nnew old good nice big small little cheap expensive delicious quick\nwho what when where why how which because if not don't all both each every total sum amount price bill receipt expense expenses transaction entry purchase something thing somewhere anything everything else more less\nplace shop store\nthink guess believe maybe probably say said forgot remember know let's lets\nonce twice time times\nwife husband girlfriend boyfriend\nnothing bad damn shit sorry wait actually mean meant\npeople person persons\ncard debit credit\n"))
w($,"ffa","e2F",()=>B.b("(?<![\\w'])(?:salary|paycheck|pay check|wages?|payday|refund(?:ed|s)?|reimburse(?:d|ment)?|cash ?back|rebate|(?<!(?:card|loan|mortgage|overdraft|debt|credit|financing) )interest(?! (?:on|for|of) (?:my |the |our )?(?:loan|mortgage|credit|debt|car)|[a-z -]*(?:charge|payment|fee))|bonus|dividends?|earned|made (?=\\d)|received(?! an? (?:package|parcel|bill|invoice|fine|letter|ticket|order|delivery))|receive|income|incoming|earnings|won(?!'t)|winnings|compensation|settlement|severance|back pay|sold|inherited|inheritance|found (?=\\d|money|some)|got paid|was paid|been paid|i got paid|got my pay|(?:pays?|paid|gave|gives?|sent|venmoed|zelled|paypaled|lent|loaned|transferred|wired|owed) (?:me|us)|from [a-z]+ (?:is here|are here|(?:has |have )?arrived|came in|came through|has come in)|[a-z]+'s \\S*\\d\\S* (?:(?:has )?arrived|came in|came through|is here)|gave (?:everyone|everybody|each of us|all of us|us all)|(?:i'm|i am|i'll be) getting back|i(?:'ll| will)? get back from|(?:got|get) \\S+(?: \\S+)? back(?! home| from (?:the )?(?:store|shop|gym|work))|(?:gave|give|giving|given) (?:me )?(?:\\S+ )?back|returned (?!from|home|to)|stipend|scholarship|child benefit|social security|unemployment|tax return|money back|deposit back|credited|plus side)(?![\\w])",!0,!1,!1))
w($,"ffd","e2I",()=>B.b("(?<![\\w'])(?:i|we) (?:gave|give|sent|lent|loaned|paid back|venmoed|zelled|donated|tipped)(?! (?:me|us)\\b)|(?<![\\w'])(?:accountant|filing) .*tax return|tax return (?:help|prep|preparation|software|fee)|(?:for|paid) (?:my|the) tax return",!0,!1,!1))
w($,"ffg","dbi",()=>{var v,u="kr",t=x.N
t=B.is($.daW(),t,t)
t.n(0,"us$","USD")
t.n(0,"bucks","dollar")
t.n(0,"us dollars","USD")
t.n(0,"francs","CHF")
t.n(0,"swiss francs","CHF")
t.n(0,"kroner",u)
t.n(0,"kronor",u)
t.n(0,"krona",u)
t.n(0,"krone",u)
t.n(0,"koruna","CZK")
t.n(0,"rupee","INR")
t.n(0,"rupees","INR")
t.n(0,"shekels","ILS")
t.n(0,"liras","TRY")
t.n(0,"quid","GBP")
t.n(0,"british pounds","GBP")
t.n(0,"pounds sterling","GBP")
v=x.s
t.C(0,E.dF("USD",B.d(["american"],v),F.ek,C.bt))
t.C(0,E.dF("AUD",B.d(["australian","aussie"],v),F.ek,C.bt))
t.C(0,E.dF("CAD",B.d(["canadian"],v),F.ek,C.bt))
t.C(0,E.dF("HKD",B.d(["hong kong"],v),F.ek,C.bt))
t.C(0,E.dF("NZD",B.d(["new zealand","kiwi"],v),F.ek,C.bt))
t.C(0,E.dF("SGD",B.d(["singapore"],v),F.ek,C.bt))
t.C(0,E.dF("CZK",B.d(["czech"],v),B.d(["crowns","koruna"],v),C.bt))
t.C(0,E.dF("DKK",B.d(["danish"],v),B.d(["crowns","kroner","krone"],v),C.bt))
t.C(0,E.dF("NOK",B.d(["norwegian"],v),B.d(["crowns","kroner","krone"],v),C.bt))
t.C(0,E.dF("SEK",B.d(["swedish"],v),B.d(["crowns","kronor","krona"],v),C.bt))
t.C(0,E.dF("ISK",B.d(["icelandic"],v),B.d(["crowns","krona","kr\xf3na","kr\xf3nur"],v),C.bt))
t.C(0,E.dF("PLN",B.d(["polish"],v),B.d(["zloty","zlotys","z\u0142oty"],v),C.bt))
t.C(0,E.dF("BRL",B.d(["brazilian"],v),B.d(["real","reais","reals"],v),C.bt))
t.C(0,E.dF("CNY",B.d(["chinese"],v),B.d(["yuan"],v),C.bt))
t.C(0,E.dF("HUF",B.d(["hungarian"],v),B.d(["forint","forints"],v),C.bt))
t.C(0,E.dF("IDR",B.d(["indonesian"],v),B.d(["rupiah","rupiahs"],v),C.bt))
t.C(0,E.dF("ILS",B.d(["israeli"],v),B.d(["shekel","shekels"],v),C.bt))
t.C(0,E.dF("INR",B.d(["indian"],v),B.d(["rupee","rupees"],v),C.bt))
t.C(0,E.dF("JPY",B.d(["japanese"],v),B.d(["yen"],v),C.bt))
t.C(0,E.dF("KRW",B.d(["korean","south korean"],v),B.d(["won"],v),C.bt))
t.C(0,E.dF("MXN",B.d(["mexican"],v),B.d(["peso","pesos"],v),C.bt))
t.C(0,E.dF("PHP",B.d(["philippine","filipino"],v),B.d(["peso","pesos"],v),C.bt))
t.C(0,E.dF("MYR",B.d(["malaysian"],v),B.d(["ringgit","ringgits"],v),C.bt))
t.C(0,E.dF("RON",B.d(["romanian"],v),B.d(["lei","leu"],v),C.bt))
t.C(0,E.dF("THB",B.d(["thai"],v),B.d(["baht"],v),C.bt))
t.C(0,E.dF("TRY",B.d(["turkish"],v),B.d(["lira","liras"],v),C.bt))
t.C(0,E.dF("ZAR",B.d(["south african"],v),B.d(["rand"],v),C.bt))
t.n(0,"euro","EUR")
t.n(0,"euros","EUR")
t.n(0,"\u20ac","EUR")
return t})})()};
(a=>{a["TU+vKmaDh7XX0rjRA89ZSIYaLgA="]=a.current})($__dart_deferred_initializers__);