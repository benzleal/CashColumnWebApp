((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={
zN(d){var w,v,u,t=B.b("^\\d+",!0,!1).q(d),s=d.split(" ")
if(s.length===2){w=B.as(s[0],null)
v=D.WH.h(0,s[1])
return w+(v==null?0:v)}if(t==null)u=D.WH.h(0,d)
else{w=t.b[0]
w.toString
u=B.as(w,null)}return u!=null&&u>=1&&u<=31?u:null},
r3(d,e,f){var w=B.ag(B.ar(d,e+1,0,0,0,0,0))
return B.ar(d,e,f>w?w:f,0,0,0,0)},
cWJ(d,e){var w=B.ar(B.O(d),B.X(d),B.ag(d),0,0,0,0),v=A.r3(B.O(d),B.X(d),e)
return v.ej(w)?A.r3(B.O(d),B.X(d)+1,e):v},
ebP(d,e){var w,v,u,t=B.b("(?<![^ ])(?:"+("(?:until|till|til|through|ends?(?: in| on)?|ending(?: in)?|stops(?: in)?|expires(?: in)?|runs out(?: in)?) (?:the end of )?(?:("+$.axr()+")(?: (20\\d\\d))?|(20\\d\\d))")+")(?![^ ])",!0,!1).q(d)
if(t==null)return null
w=t.b
v=w[3]
if(v!=null){w=v
w.toString
return B.ar(B.as(w,null),12,31,0,0,0,0)}v=D.hg.h(0,w[1])
v.toString
w=w[2]
u=B.aZ(w==null?"":w,null)
if(u==null)u=v<B.X(e)?B.O(e)+1:B.O(e)
return B.ar(u,v+1,0,0,0,0,0)},
a1Q(d,e,f){var w,v,u,t,s=B.ar(B.O(e),B.X(e),B.ag(e),0,0,0,0)
A.e8H(d,s)
w=new A.cxB(s)
v=new A.cy1()
d.bT(B.b("(?<![^ ])(?:(?:on )?(?:the )?day before yesterday|(?:the )?night before last|(?:the )?other day yesterday)(?![^ ])",!0,!1),new A.cxC(v))
d.bT(B.b("(?<![^ ])(?:(?:from |since )?yesterday(?:'s)?(?: (?:morning|afternoon|evening|night))?|last night(?:'s)?)(?![^ ])",!0,!1),new A.cxD(v))
d.bT(B.b("(?<![^ ])(?:(?:from )?today(?:'s)?|tonight(?:'s)?|this (?:morning|afternoon|evening)(?:'s)?|just now|right now|earlier today)(?![^ ])",!0,!1),new A.cxE(v))
d.bT(B.b("(?<![^ ])(?:(a couple of|a few|a|an|one|\\d{1,3}) (days?|weeks?|months?) ago)(?![^ ])",!0,!1),new A.cxP(v,w,s))
d.bT(B.b("(?<![^ ])(?:(\\d) ((?:mon|tues|wednes|thurs|fri|satur|sun)day)s ago)(?![^ ])",!0,!1),new A.cxS(s,v))
d.bT(B.b("(?<![^ ])(?:(?:(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?last month|last month (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))))(?![^ ])",!0,!1),new A.cxT(v,w,s))
d.bT(B.b("(?<![^ ])(?:(?:on )?(?:last week (?:on )?((?:mon|tues|wednes|thurs|fri|satur|sun)day)|((?:mon|tues|wednes|thurs|fri|satur|sun)day) last week))(?![^ ])",!0,!1),new A.cxU(v,s))
d.bT(B.b("(?<![^ ])(?:(?:some ?time )?last week)(?![^ ])",!0,!1),new A.cxV(v))
d.bT(B.b("(?<![^ ])(?:(?:the )?day after tomorrow)(?![^ ])",!0,!1),new A.cxW(v))
d.bT(B.b("(?<![^ ])(?:tomorrow(?: (?:morning|afternoon|evening|night))?)(?![^ ])",!0,!1),new A.cxX(v))
d.bT(B.b("(?<![^ ])(?:(?:on )?(?:next week (?:on )?((?:mon|tues|wednes|thurs|fri|satur|sun)day)|((?:mon|tues|wednes|thurs|fri|satur|sun)day) next week))(?![^ ])",!0,!1),new A.cxY(v,s))
d.bT(B.b("(?<![^ ])(?:(?:on )?next ((?:mon|tues|wednes|thurs|fri|satur|sun)day))(?![^ ])",!0,!1),new A.cxF(s,v))
d.bT(B.b("(?<![^ ])(?:(?:on )?next week)(?![^ ])",!0,!1),new A.cxG(v))
d.bT(B.b("(?<![^ ])(?:(?:on )?next month)(?![^ ])",!0,!1),new A.cxH(v))
if(!C.c.C(d.a,new A.cxI())){u=new A.cy0(d)
d.bT(B.b("(?<![^ ])(?:(?:(?:from|in|sometime) )?last month)(?![^ ])",!0,!1),new A.cxJ(u,v,w,s))
d.bT(B.b("(?<![^ ])(?:"+("(?:(?:in|at|from) )?(?:(?:the )?(early|beginning of|start of|mid|middle of|late|end of) |in )("+$.axr()+")(?! \\d| (?:(?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)))")+")(?![^ ])",!0,!1),new A.cxK(s,w,u,v))}d.bT(B.b("(?<![^ ])(?:in (a|\\d{1,2}) (days?|weeks?)(?! (?:trip|pass)))(?![^ ])",!0,!1),new A.cxL(v))
d.bT(B.b("(?<![^ ])(?:(?:on |from |back on )?(?:last |this |this past |past )?((?:mon|tues|wednes|thurs|fri|satur|sun)day)(?:'s)?(?: (?:morning|afternoon|evening|night|lunchtime))?(?! (?:paper|roast|market|league|special)))(?![^ ])",!0,!1),new A.cxM(s,v))
u=new A.cxZ(w,s,v)
t=$.axr()
d.bT(B.b("(?<![^ ])(?:"+("(?:on |from )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?("+t+")(?: (20\\d\\d))?")+")(?![^ ])",!0,!1),new A.cxN(u))
d.bT(B.b("(?<![^ ])(?:"+("(?:on |from )?("+t+") (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)|\\d{1,2})(?: (20\\d\\d))?")+")(?![^ ])",!0,!1),new A.cxO(u))
d.bT(B.b("(?<![^ ])(?:"+("on (?:the )?(\\d{1,2}) (?:of )?("+t+")")+")(?![^ ])",!0,!1),new A.cxQ(u))
d.bT(B.b("(?<![^ ])(?:(?:on|from) (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:one|entry|thing)))(?![^ ])",!0,!1),new A.cxR(s,v,w))},
e8H(d,e){var w,v=new A.csf(e),u=new A.csp(e),t=new A.csv(e)
d.bT(B.b("(?<![^ ])(?:(?:not|no|isn't|is not|don't make it|no longer|never) (?:a |an )?(?:recurring|repeating|monthly|weekly|regular|fixed|standing order|subscription|recurring one)(?: (?:one|expense|cost|payment|thing))?|(?:just|only) (?:the )?(?:once|one time|this once|one off|one-off)|one[ -]off|one time only|not every (?:month|week|year))(?![^ ])",!0,!1),new A.cqB())
w=new A.cs6(v,e)
d.bT(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? month|(?:of|in) (?:every|each)(?: single)? month|monthly|of the month|(?:a|per) month)(?: ,)?(?: (?:starting|always|due|from))? (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:one|entry)))(?![^ ])",!0,!1),new A.cqC(w))
d.bT(B.b("(?<![^ ])(?:(?:always |due )?(?:on |at )?the (?:last|end)(?: day)? (?:(?:every|each)(?: single)? month|(?:of|in) (?:every|each)(?: single)? month|monthly|of the month|(?:a|per) month))(?![^ ])",!0,!1),new A.cqD(w))
d.bT(B.b("(?<![^ ])(?:(?:always |due )?(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?: day)? (?:(?:every|each)(?: single)? month|(?:of|in) (?:every|each)(?: single)? month|monthly|of the month|(?:a|per) month))(?![^ ])",!0,!1),new A.cqO(w))
d.bT(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:every|each)(?: single)? ((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:week|month|year|day|monday|tuesday|wednesday|thursday|friday|saturday|sunday)))(?![^ ])",!0,!1),new A.cqZ(w))
d.bT(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:every|each)(?: single)? (\\d{1,2}) months (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)))(?![^ ])",!0,!1),new A.cr9(w))
w=$.axr()
d.bT(B.b("(?<![^ ])(?:"+("(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year) (?:on |in )?(?:the )?("+w+")(?: (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)|\\d{1,2}))?")+")(?![^ ])",!0,!1),new A.crk(v,t))
d.bT(B.b("(?<![^ ])(?:"+("(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year) (?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?("+w+")|(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)) (?:of )?("+w+") (?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year)|(?:on )?("+w+") (?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)|\\d{1,2}) (?:(?:every|each)(?: single)? year|yearly|annually|once a year|(?:a|per) year)")+")(?![^ ])",!0,!1),new A.crv(v,t))
d.bT(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:(?:every|each)(?: single)? (other|second|2|\\d) ?(?:weeks? )?(?:on )?|(biweekly|bi-weekly|fortnightly|(?:every|each)(?: single)? fortnight) (?:on )?|(?:(?:every|each)(?: single)? week|weekly|(?:every|each)(?: single)?) (?:on )?)((?:mon|tues|wednes|thurs|fri|satur|sun)day)s?)(?![^ ])",!0,!1),new A.crG(v,u))
d.bT(B.b("(?<![^ ])(?:(?:on )?((?:mon|tues|wednes|thurs|fri|satur|sun)days)(?! ago))(?![^ ])",!0,!1),new A.crR(v,u))
d.bT(B.b("(?<![^ ])(?:(?:repeats? |repeating |recurring |recurs )?(?:every|each)(?: single)? (\\d{1,2}|other|second|third|couple of) (days?|weeks?|months?|years?))(?![^ ])",!0,!1),new A.cs0(v,new A.cso()))
D.dF8.aL(0,new A.cqE(d,"(?:repeats? |repeating |recurring |recurs )?",v))
d.bT(B.b("(?<![^ ])(?:% (?:, )?(?:(?:starting|starts|from|always|due|beginning|and) )*(?:on )?(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth))(?! (?:one|entry)))(?![^ ])",!0,!1),new A.cqF(e))
d.bT(B.b("(?<![^ ])(?:%(?: (?:and )?%)+)(?![^ ])",!0,!1),new A.cqG())
v=new A.cs1()
d.bT(B.b("(?<![^ ])(?:"+("% (?:, )?(?:until|till|til|through|ending|ends)(?: the end of)?(?: in)? ("+w+")(?: (20\\d\\d))?")+")(?![^ ])",!0,!1),new A.cqH(e,v))
d.bT(B.b("(?<![^ ])(?:% (?:until|till|til|through) (?:the end of )?(20\\d\\d))(?![^ ])",!0,!1),new A.cqI(v))
d.bT(B.b("(?<![^ ])(?:% for (?:the next )?(\\d{1,2}) (months|years|weeks))(?![^ ])",!0,!1),new A.cqJ(e,v))},
cxB:function cxB(d){this.a=d},
cy1:function cy1(){},
cy2:function cy2(){},
cxC:function cxC(d){this.a=d},
cxD:function cxD(d){this.a=d},
cxE:function cxE(d){this.a=d},
cxP:function cxP(d,e,f){this.a=d
this.b=e
this.c=f},
cxS:function cxS(d,e){this.a=d
this.b=e},
cxT:function cxT(d,e,f){this.a=d
this.b=e
this.c=f},
cxU:function cxU(d,e){this.a=d
this.b=e},
cxV:function cxV(d){this.a=d},
cxW:function cxW(d){this.a=d},
cxX:function cxX(d){this.a=d},
cxY:function cxY(d,e){this.a=d
this.b=e},
cxF:function cxF(d,e){this.a=d
this.b=e},
cxG:function cxG(d){this.a=d},
cxH:function cxH(d){this.a=d},
cxI:function cxI(){},
cy0:function cy0(d){this.a=d},
cxJ:function cxJ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cxK:function cxK(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cxL:function cxL(d){this.a=d},
cxM:function cxM(d,e){this.a=d
this.b=e},
cxZ:function cxZ(d,e,f){this.a=d
this.b=e
this.c=f},
cy_:function cy_(d){this.a=d},
cxN:function cxN(d){this.a=d},
cxO:function cxO(d){this.a=d},
cxQ:function cxQ(d){this.a=d},
cxR:function cxR(d,e,f){this.a=d
this.b=e
this.c=f},
csf:function csf(d){this.a=d},
csk:function csk(){},
csp:function csp(d){this.a=d},
csv:function csv(d){this.a=d},
cqB:function cqB(){},
cqo:function cqo(){},
cs6:function cs6(d,e){this.a=d
this.b=e},
cqC:function cqC(d){this.a=d},
cqD:function cqD(d){this.a=d},
cqO:function cqO(d){this.a=d},
cqZ:function cqZ(d){this.a=d},
cr9:function cr9(d){this.a=d},
crk:function crk(d,e){this.a=d
this.b=e},
crv:function crv(d,e){this.a=d
this.b=e},
crG:function crG(d,e){this.a=d
this.b=e},
crR:function crR(d,e){this.a=d
this.b=e},
cso:function cso(){},
cs0:function cs0(d,e){this.a=d
this.b=e},
cqE:function cqE(d,e,f){this.a=d
this.b=e
this.c=f},
cqn:function cqn(d,e){this.a=d
this.b=e},
cqF:function cqF(d){this.a=d},
cqG:function cqG(){},
cqm:function cqm(){},
cs1:function cs1(){},
cqH:function cqH(d,e){this.a=d
this.b=e},
cqI:function cqI(d){this.a=d},
cqJ:function cqJ(d,e){this.a=d
this.b=e},
dav(d){return new B.ik(A.e6v(d),x.D)},
e6v(d){return function(){var w=d
var v=0,u=1,t=[],s
return function $async$dav(e,f,g){if(f===1){t.push(g)
v=u}for(;;)switch(v){case 0:v=2
return e.b=w,1
case 2:v=C.b.bN(w,"'s")?3:4
break
case 3:v=5
return e.b=C.b.P(w,0,w.length-2),1
case 5:case 4:v=C.b.bN(w,"s'")?6:7
break
case 6:v=8
return e.b=C.b.P(w,0,w.length-1),1
case 8:case 7:s=w.length
v=s>3&&C.b.bN(w,"s")&&!C.b.bN(w,"ss")?9:11
break
case 9:v=12
return e.b=C.b.P(w,0,s-1),1
case 12:v=C.b.bN(w,"es")?13:14
break
case 13:v=15
return e.b=C.b.P(w,0,s-2),1
case 15:case 14:v=C.b.bN(w,"ies")?16:17
break
case 16:v=18
return e.b=C.b.P(w,0,s-3)+"y",1
case 18:case 17:v=10
break
case 11:v=s>2?19:20
break
case 19:v=21
return e.b=w+"s",1
case 21:case 20:case 10:return 0
case 1:return e.c=t.at(-1),3}}}},
LH(d){var w,v,u
for(w=new B.mq(A.dav(d).a());w.k();){v=w.b
u=$.EX().h(0,v)
if(u!=null)return u}return null},
dJ(a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=B.c([],x.k)
for(w=0;v=a0.length,w<v;){if(a0[w].a!==D.al){++w
continue}u=Math.min($.dRS(),v-w)
v=w>0
t=w-1
s=w===0
r=w>1
q=w-2
p=w+2
o=w+1
n=null
for(;;){if(!(u>0&&n==null))break
A:{m=C.c.b2(a0,w,w+u)
if(C.c.C(m,new A.cy4()))break A
l=B.y(m).i("au<1,i>")
k=new B.au(m,new A.cy5(),l).aa(0," ")
j=v?a0[t].c:""
if(k==="tim")break A
if(k==="next"){i=B.b("^(?:at|from)$",!0,!1)
h=!0
if(!i.b.test(j))if(!(s&&a0.length>1&&a0[1].a===D.a_))i=s&&a0.length===1
else i=h
else i=h}else i=!1
if(!i){g=!1
if(k==="card"){if(j==="a"){if(r){i=B.b("^(?:with|on|by|via)$",!0,!1)
h=a0[q]
i=i.b.test(h.c)}else i=!1
i=!i}else i=g
g=i}}else g=!0
if(u===1){i=C.c.gE(m)
i=i.a===D.al&&$.j_().j(0,i.c)&&!g}else i=!1
if(i)break A
if(k==="card"){l=C.c.gE(m)
i=$.EX().h(0,"birthday card")
i.toString
n=new A.q5(w,1,k,l.b,i)
break A}if(k==="boots"){i=B.b("^(?:new|of|for|winter|some|my|these|those|leather|rubber|snow|rain|work|cowboy|bought|got|two)$",!0,!1)
i=!i.b.test(j)}else i=!1
if(i){l=C.c.gE(m)
i=$.EX().h(0,"superdrug")
i.toString
n=new A.q5(w,1,k,l.b,i)
break A}i=B.b("^(?:pints?|bottles?|glass|glasses|bag|bowl|cup|pot|plate|shots?)$",!0,!1)
if(i.b.test(k)&&p<a0.length&&a0[o].c==="of"&&A.LH(a0[p].c)!=null)break A
if(k==="top"&&o<a0.length&&a0[o].c==="up")break A
f=A.LH(k)
if(f==null)break A
e=new B.au(m,new A.cy6(),l).aa(0," ")
l=B.b("^(?:the|a|an|my|our)\\s+",!1,!1)
n=new A.q5(w,u,k,B.fW(e,l,"",0),f)}--u}if(n==null&&a0[w].c.length>=6)n=A.e7M(a0[w],w)
if(n==null)w=o
else{d.push(n)
w+=n.b}}return d},
e7M(d,e){var w,v
if(d.a===D.al&&$.j_().j(0,d.c))return null
w=d.c
v=$.e7U.cI(w,new A.cly(w))
return v==null?null:new A.q5(e,1,w,d.b,v)},
dbe(d,e){var w,v,u=d.length,t=e.length
if(u<t)return A.dbe(e,d)
w=0
for(;;){if(!(w<t&&d[w]===e[w]))break;++w}if(w===u)return!1
v=w+1
return u===t?C.b.a6(d,v)===C.b.a6(e,v):C.b.a6(d,v)===C.b.a6(e,w)},
of(d,e,f){return new A.DN(d,B.b("^(?:"+e+")$",!0,!1),B.b("\\b(?:"+e+"|"+f+")",!0,!1))},
d37(d){var w=B.E(d.toLowerCase(),"&","and"),v=B.b("[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",!0,!1)
return C.b.W(B.E(w,v," "))},
dVH(d){var w=d.length
return w>3&&C.b.bN(d,"s")&&!C.b.bN(d,"ss")?C.b.P(d,0,w-1):d},
xn(d){var w=C.b.c4(A.d37(d),B.b("\\s+",!0,!1))
return new B.au(w,A.dcv(),B.y(w).i("au<1,i>")).aa(0," ")},
G9(d,e){var w,v,u,t,s,r,q
if(d.length===0)return null
w=B.y(d).i("n<1>")
v=w.i("u.E")
u=B.w(new B.n(d,new A.aGa(),w),v)
t=B.w(new B.n(d,new A.aGb(),w),v)
w=new A.aGd()
v=new A.aGe()
if(t.length!==0){s=C.c.gE(t)
if(u.length===0)return s
r=A.d38(u)
if(v.$1(s))q=w.$1(r)||v.$1(r)
else q=!1
if(q)return s
if(w.$1(s)&&v.$1(r))return s
w=s.e.a
if(w.length!==0)w=C.c.gE(w)===B.a1(r.e.a)&&D.eBk.j(0,C.c.gE(w))||D.eAC.j(0,r.c)
else w=!1
if(w)return s
return r}r=A.d38(u)
if(v.$1(r))v=C.c.C(u,w)||C.c.C(e,new A.aGc())
else v=!1
if(v){w=B.a1(new B.n(u,w,B.y(u).i("n<1>")))
return w==null?r:w}return r},
d38(d){var w=B.y(d).i("n<1>"),v=new B.n(d,new A.aG6(),w)
if(!v.ga2(0))return v.gE(0)
w=B.a1(new B.n(d,new A.aG7(),w))
return w==null?C.c.gE(d):w},
q5:function q5(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
cy4:function cy4(){},
cy5:function cy5(){},
cy6:function cy6(){},
cly:function cly(d){this.a=d},
DN:function DN(d,e,f){this.a=d
this.b=e
this.c=f},
aG4:function aG4(d){this.a=d
this.b=$},
aG5:function aG5(){},
aGf:function aGf(d){this.a=d},
aGg:function aGg(d){this.a=d},
aGh:function aGh(d){this.a=d},
aG8:function aG8(d,e){this.a=d
this.b=e},
aG9:function aG9(d){this.a=d},
aGa:function aGa(){},
aGb:function aGb(){},
aGd:function aGd(){},
aGe:function aGe(){},
aGc:function aGc(){},
aG6:function aG6(){},
aG7:function aG7(){},
e9e(d){var w,v,u,t,s,r,q,p=d.h(0,2)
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
return p}}if(w<=12)t=$.dct&&v<=12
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
return"on "+C.cf[s-1]+" "+r+p+q},
dcu(d){var w,v,u,t=null,s=B.aq(B.aq(d,$.dOG(),A.ebQ(),t),$.dQf(),new A.cy8(),t),r=$.dFY(),q=B.aq(B.aq(B.aq(B.E(s,r,"a hundred"),$.dIQ(),new A.cy9(),t),$.dLn(),new A.cya(),t),$.dLT(),new A.cyb(),t)
for(s=$.dFd(),r=s.length,w=0;w<s.length;s.length===r||(0,B.p)(s),++w){v=s[w]
q=B.E(q,v.a,v.b)}for(s=$.dNe(),r=s.length,w=0;w<s.length;s.length===r||(0,B.p)(s),++w){v={}
u=s[w]
v.a=null
v.a=u.b
q=B.aq(q,u.a,new A.cyc(v),t)}return q},
cy8:function cy8(){},
cy9:function cy9(){},
cya:function cya(){},
cyb:function cyb(){},
cyc:function cyc(d){this.a=d},
cS2(d){var w=J.Mf(d)
C.c.cz(w,new A.aGj())
return new B.au(w,B.aw7(),B.y(w).i("au<1,i>")).aa(0,"|")},
xo(d){return B.b(d,!1,!1)},
cS3(d){var w=B.b("\\s+",!0,!1),v=B.E(d.toLowerCase(),w," ")
w=D.zs.h(0,v)
return w==null?$.awN().h(0,v):w},
d3b(d){var w,v,u
if(d==null)return null
w=C.b.c4(d.toLowerCase(),B.b("[\\s-]",!0,!1))
v=D.qs.h(0,C.c.gE(w))
v.toString
if(w.length<2)return v
u=D.qs.h(0,w[1])
u.toString
return v>=20&&u<10?v+u:null},
d39(d){var w=B.dc(C.b.F(B.E(d,",","")," ","."))
return C.h.a5((w==null?0:w)*100)},
dVJ(d){var w,v,u,t=$.deT().q(d)
if(t!=null){w=t.b[2]
w.toString
w=!E.LO(w)}else w=!0
if(w)return null
w=t.b
v=w[2]
v.toString
v=A.cS3(v)
v.toString
u=B.b("\\b(?:all|both|every)",!1,!1)
w=w[1]
w.toString
return new B.Yu(u.b.test(w),v)},
d3a(d,e){var w=C.e.S(d,100)===0&&!E.cWB(E.EG(e).a)?0:2
return C.h.aq(d/100,w)+" dollars"},
d3c(d){var w,v,u,t=null,s={},r=B.c([],x.f),q=B.aq(d,$.deZ(),new A.aGq(),t)
s.a=q
q=B.aq(q,$.deU(),new A.aGr(),t)
s.a=q
w=new A.aGx(r)
q=B.aq(B.aq(q,$.cXV(),new A.aGs(w),t),$.deS(),new A.aGt(w),t)
s.a=q
q=B.aq(q,$.cXW(),new A.aGu(s,r),t)
s.a=q
q=B.aq(q,$.deV(),new A.aGv(r),t)
s.a=q
v=$.deW().q(q)
w=!1
if(r.length===0)if(v!=null){w=v.b[1]
w.toString
w=E.LO(w)}if(w){w=v.b
u=w[1]
u.toString
u=A.cS3(u)
u.toString
r.push(new B.d(0,u))
s.a="dollars "+B.e(w[2])}if(r.length===0)return t
if(C.c.aN(r,new A.aGw()))return t
return new A.aGi(s.a,r)},
dVI(d,e){var w,v,u,t,s,r,q,p,o,n,m,l
for(w=e.a,v=x.a,u=B.bn(w,0,v),t=J.a_(u.a),u=u.b,s=new B.bY(t,u);s.k();){r=s.c
r=r>=0?new B.d(u+r,t.gu()):B.a2(B.b_())
q=r.a
p=r.b
if(p.ch!=null||q>=d.length)continue
o=d[q]
r=o.ch
if(r!=null&&o.c===p.c)p.ch=r}u=B.c([],x.m)
for(v=B.bn(d,0,v),t=J.a_(v.a),v=v.b,s=new B.bY(t,v),r=J.am(w);s.k();){n=s.c
n=n>=0?new B.d(v+n,t.gu()):B.a2(B.b_())
q=n.a
o=n.b
if(o.ch!=null&&q<r.gt(w)&&Math.abs(r.h(w,q).a)<Math.abs(o.a)){n=o.ch
n.toString
u.push(new B.d(n,Math.abs(o.a)-Math.abs(r.h(w,q).a)))}}if(u.length!==1)return
w=J.bK(e.b,new A.aGl())
m=B.w(w,w.$ti.i("u.E"))
if(C.c.co(m,0,new A.aGm(),x.S)===C.c.gU(u).b)for(w=m.length,l=0;l<m.length;m.length===w||(0,B.p)(m),++l)m[l].ch=C.c.gU(u).a},
dVK(d,e){var w=A.d3c(e),v=w==null,u=v?null:w.a,t=d.aT(C.j,u==null?e:u,null).a
if(!v)w.GZ(C.j,t)
return t},
aGi:function aGi(d,e){this.a=d
this.b=e},
aGj:function aGj(){},
aGq:function aGq(){},
aGr:function aGr(){},
aGx:function aGx(d){this.a=d},
aGs:function aGs(d){this.a=d},
aGt:function aGt(d){this.a=d},
aGu:function aGu(d,e){this.a=d
this.b=e},
aGv:function aGv(d){this.a=d},
aGw:function aGw(){},
aGn:function aGn(d){this.a=d},
aGo:function aGo(d){this.a=d},
aGp:function aGp(){},
aGk:function aGk(d){this.a=d},
aGl:function aGl(){},
aGm:function aGm(){},
zx(d,e,f,g){return new A.aqr(d,e,f,g,B.c([],x.R),B.H(x.a))},
zy(d){return B.b(d,!1,!1)},
e3m(d,e){var w,v,u
for(w=e-1;w>=0;--w){v=d[w]
u=v.a
if(u===D.a_||u===D.bW||v.c==="and")return!1
if(u===D.al){v=$.j_().j(0,v.c)
v=!v}else v=!1
if(v)return!0}return!1},
cV9(d){return C.b.W(new B.au(B.c(d.b.split(" "),x.s),new A.c1p(),x.C).aa(0," "))},
Lr(d){var w,v,u,t,s=d.c.toLowerCase(),r=B.H(x.N)
if(s.length!==0)r.D(0,s)
for(w=s.split(" "),v=w.length,u=0;u<v;++u){t=w[u]
if(t.length>2&&!$.j_().j(0,t))r.D(0,t)}w=d.y
if(w!=null)r.D(0,w.toLowerCase())
return r},
e29(c4,c5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3=null
c5.bT(B.b("(?<![^ ])(?:the (?:very )?(?:(top|bottom) one|one (?:at|on|right at) the (?:very )?(top|bottom)))(?![^ ])",!0,!1),new A.bFv())
w=B.b("^(?:(?:no|please|and|,) )*(?:put|add|bring) (?:the )?(.+?) back(?: in)?(?: please)?$",!0,!1).q(c5.gc0())
if(w!=null){v=B.aD(J.bK(c4.b,new A.bFw(w)))
if(v!=null){v.e=!0
c4.r.D(0,v)
return!0}}u=c4.b
t=J.bK(u,new A.bFx())
s=B.w(t,t.$ti.i("u.E"))
if(s.length===0)return!1
A.e2b(c4,c5,s)
t=c5.gc0()
r=B.b(" [.,](?= |$)",!0,!1)
q=C.b.W(C.b.F(B.E(t,r,""),$.d_k(),""))
t=c5.a
r=B.y(t).i("n<1>")
p=B.w(new B.n(t,new A.bFI(),r),r.i("u.E"))
t=B.y(s).i("n<1>")
o=B.aD(new B.n(s,new A.bFQ(),t))
if(o==null)o=C.c.gH(s)
r=c5.a
n=new A.zb(c4,u,r,"!!",!1)
m=new A.bFY(n)
l=new A.bFX(n,c4)
k=o.z
j=!1
if(k!=null)if(p.length===1)if(C.c.gH(r).a===D.al){r=B.b("\\$?\\d+ (?:too|also|as well)$",!0,!1)
r=r.b.test(q)}else r=j
else r=j
else r=j
if(r){r=B.c([],x.U)
for(j=c5.a,i=j.length,h=0;h<j.length;j.length===i||(0,B.p)(j),++h){g=j[h]
if(g.a===D.al)r.push(g)}f=c4.a.p7(r).a
r=f==null
j=r?c3:f.a
if(j==o.b)if(r)r=o.c.length!==0&&A.dJ(c5.a).length!==0
else r=!0
else r=!1
if(r){u=c5.a
e=B.c(u.slice(0),B.y(u))
e.pop()
C.c.cW(e,new A.bFR())
c4.a8f(e)
for(u=c4.f,t=u.length,h=0;h<t;++h){v=u[h]
v.z=k
v.d=o.d}return!0}}r=!1
if(p.length>1)if(!(o.x!=null&&o.w!=null)){r=B.b("^(?:make|split|turn|divide)\\b",!0,!1)
r=r.b.test(q)}if(r){d=c4.fd(p[p.length-2],n.md(o))
a0=c4.fd(C.c.gH(p),n.md(o))
if(d+a0===Math.abs(o.a)){v=o.aS()
v.db=null
v.bq(a0)
c4.f.push(v)
return l.$2(B.c([o],x.R),new A.bFS(d))}}if(A.e28(c4,c5.gc0(),q,p,o,n,l))return!0
r=p.length
if(r===0)return A.e2a(c4,q,c5,s,o,n,l)
j=!1
if(o.z!=null)if(r===1){r=B.b("^(?:(?:it|that|which|price|the price)(?:'s|'ll be| will be| is| goes)? )?(?:going |goes |go )?(?:(?:up|down) )?(?:to )?(?:be )?(?:\\$?\\d+ .*\\b(?:from|starting|as of|in|next)\\b|(?:from|starting|as of|in|next)\\b.* \\$?\\d+$)",!0,!1)
if(r.b.test(q)){r=B.b("\\b(?:january|february|march|april|may|june|july|august|september|october|november|december|next (?:month|year))\\b",!0,!1)
r=r.b.test(q)}else r=j}else r=j
else r=j
if(r)return!0
if(p.length===1){a1=C.c.gU(p)
a2=new A.bFZ(c4,a1,n)
t=B.b("^(?:(?:better|make|let's|say|call|take|i think|i guess|maybe|perhaps|probably|possibly|it|that|might|may|could|must|have|been|be|was|is|it's|more|like|closer|to|actually|rather) )+\\$?\\d+$",!0,!1)
r=!1
if(t.b.test(q)){t=B.b("perhaps|say|call|take|have been|more like|closer to|better|maybe|might|probably|possibly",!0,!1)
if(t.b.test(q))t=!(o.x!=null&&o.w!=null)
else t=r}else t=r
if(t)return l.$2(B.c([o],x.R),new A.bFT(a2))
t=B.b("^(?:i )?gave (?:them |him |her )?\\$?\\d+$|^\\$?\\d+ with (?:the )?tip$",!0,!1)
a3=t.b.test(q)
if(!(o.x!=null&&o.w!=null))if(!a3){t=B.b("^(?:(?:(?:that's|that was) a )?typo(?: (?:it's|it was|should be))?|(?:i )?round(?:ed)?(?: it)?(?: up)? to|or(?: was it| maybe)?) \\$?\\d+$",!0,!1)
t=t.b.test(q)}else t=!0
else t=!1
if(t){a4=a2.$1(o)
a5=Math.abs(o.a)
if(a3)u=a4<=a5||a4>a5*1.35
else u=!1
if(u)return a3&&a4>a5
return l.$2(B.c([o],x.R),new A.bFU(a3,a4,a5))}t=B.b("^\\$?\\d+ off(?: with (?:a |the |my )?(?:coupon|voucher|discount|code|app))?$",!0,!1)
if(t.b.test(q)){a4=c4.fd(a1,D.co)
if(a4<Math.abs(o.a))return l.$2(B.c([o],x.R),new A.bFV(a4))}t=B.b("^(?:(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))?(?: (?:pays|paid|paying|covering|is paying|are paying|will pay|covers|covered|is covering|will cover|picks up|picked up|treated me to|takes|is taking|reimburses|is reimbursing|refunds)|(?:'s| is) chipping in)|(?:he|she|they)(?:'s|'re|'ll| is| are| will)? (?:giving|gives?|gave|paying|pays?|owes?|sending|sends?) me) \\$?\\d+(?: back)?(?: (?:of|for|towards) (?:it|that))?$",!0,!1)
if(t.b.test(q))t=!(o.x!=null&&o.w!=null)
else t=!1
if(t){a4=c4.fd(a1,D.co)
if(a4<Math.abs(o.a))return l.$2(B.c([o],x.R),new A.bFW(a4))}if(B.b("^\\$?\\d+ (?:(?:is|are|was|were) for|goes to|go to|is going to) (?:my |the )?([a-z]+)$",!0,!1).q(q)!=null)t=!(o.x!=null&&o.w!=null)
else t=!1
if(t){a6=C.c.kK(c5.a,new A.bFy())
a7=n.Yw("of that $1 for "+a6.c,o)
if(a7!=null){c4.r.B(0,a7.a)
u=B.c([],x.R)
for(t=a7.b,r=t.length,j=a6.b,i=j.length===0,h=0;h<t.length;t.length===r||(0,B.p)(t),++h){v=t[h]
v.c=i?j:j[0].toUpperCase()+C.b.a6(j,1)
if(v.b==null)v.b=o.b
u.push(v)}C.c.B(c4.f,u)
return!0}}a8=c4.fd(a1,D.co)
t=B.b("^(?:(?:i|we|they|then|just) )*(?:(?:got|get|getting) \\$?\\d+ (?:back|refunded)|(?:gave|refunded) (?:me |us )?\\$?\\d+(?: back)?|\\$?\\d+ (?:was |were )?refunded)(?: (?:on|for|from) (?:it|that))?$",!0,!1)
r=!1
if(t.b.test(q)){t=o.a
if(t<0)t=!(o.x!=null&&o.w!=null)&&a8<Math.abs(t)
else t=r}else t=r
if(t)return l.$2(B.c([o],x.R),new A.bFz(a8))
t=B.b("^(?:(?:they|it|that|those) )?(?:was |were |is |are )?(?:(?:originally|normally|usually|reduced from|down from|on sale from|marked down from|instead of) \\$?\\d+|\\$?\\d+ (?:originally|normally|usually|before(?: the sale)?))$",!0,!1)
if(t.b.test(q))return!0
t=B.b("^(?:add|put|plus) (?:another )?\\$?\\d+ (?:more )?(?:on top|on it|on that|to it|to that)$",!0,!1)
if(t.b.test(q)){a4=c4.fd(a1,D.co)
return l.$2(B.c([o],x.R),new A.bFA(a4))}t=B.b("^i (?:only |just )+paid \\$?\\d+(?: of (?:it|that|them))?$",!0,!1)
if(t.b.test(q)&&a2.$1(o)<Math.abs(o.a))return l.$2(B.c([o],x.R),new A.bFB(a2))
t=B.b("^(?:times|x) \\$?\\d+$",!0,!1)
r=!1
if(t.b.test(q)){t=a1.e
j=t==null
if((j?0:t)>1)t=(j?0:t)<30
else t=r}else t=r
if(t)return l.$2(B.c([o],x.R),new A.bFC(a1))
t=B.b("^(?:minus|less) \\$?\\d+ (?:in |of |from )?(?:[a-z]+ )?(?:points|cash ?back|rewards?|bonus|voucher|coupon|discount|deposit)$",!0,!1)
if(t.b.test(q)&&c4.fd(a1,D.co)<Math.abs(o.a))return l.$2(B.c([o],x.R),new A.bFD(c4,a1))
a9=B.b("^(minus|less|plus|add|with) (?:a |an )?(\\d{1,2}) percent(?: (?:tip|extra|more|off|discount))?$",!0,!1).q(q)
if(a9!=null)t=!(o.x!=null&&o.w!=null)
else t=!1
if(t){u=a9.b[2]
u.toString
b0=B.as(u,c3)
u=B.b("minus|less",!0,!1)
u=u.b.test(q)
return l.$2(B.c([o],x.R),new A.bFE(b0,!u,q))}b1=B.b("(\\d{1,2}) percent (?:off|discount|less|cheaper|reduction)",!0,!1).q(q)
if(b1!=null){u=b1.b
t=u[1]
t.toString
a9=B.as(t,c3)
u=m.$1(C.b.P(q,0,u.index))
return l.$2(B.c([u==null?o:u],x.R),new A.bFF(a9))}b2=B.b("^(?:(?:that|it|there|they|those) (?:was|were)|i (?:had|got|bought)|make (?:that|it)) (\\d) of (?:them|those|these)$",!0,!1).q(q)
if(b2!=null){u=b2.b[1]
u.toString
b0=B.as(u,c3)
return l.$2(B.c([o],x.R),new A.bFG(b0))}t=B.b("\\b(?:bank|receipt|statement|bill|app|email|invoice)(?: here)? (?:says|said|shows|showed|has|reads|is|was)\\b|\\b(?:receipt|statement)\\b",!0,!1)
if(t.b.test(q)){v=m.$1(q)
return l.$2(B.c([v==null?o:v],x.R),new A.bFH(a2))}t=B.b("^(?:with|including|incl) (?:the |a )?tip(?: (?:it was|it's|that's|that was|it came to))? \\$?\\d+$",!0,!1)
if(t.b.test(q)){a4=a2.$1(o)
if(a4>Math.abs(o.a))return l.$2(B.c([o],x.R),new A.bFJ(a4))}b3=B.b("^(?!(?:i|we|you|it|that|this|they|and) )(?:(?:my|the|our) )?[a-z][^ ]* (?:pays|paid|is paying|will pay|covers|owes me|gives me|gave me|chipped in|is giving me) \\$?\\d+ (?:of|for|towards|toward|on) (.+)$",!0,!1).q(q)
if(b3!=null){t=b3.b
r=t[1]
r.toString
if(new A.bG_().$1(r))v=o
else{t=t[1]
t.toString
v=m.$1(t)}a4=c4.fd(a1,D.co)
if(v!=null&&a4<Math.abs(v.a))return l.$2(B.c([v],x.R),new A.bFK(a4))}t=B.b("^ref(?: also)? (?:included|includes|contained|contains|has|had)(?: also)? (.+)$",!0,!1)
r=n.rH(q)
r=r==null?c3:r.b
if(t.q(r==null?"":r)!=null){t=m.$1(q)
t.toString
b4=A.Lr(t)
r=B.c([a1,D.ale,D.alb],x.U)
for(j=c5.a,i=j.length,h=0;h<j.length;j.length===i||(0,B.p)(j),++h){g=j[h]
b5=!1
if(g.a===D.al){b6=g.c
if(!b4.j(0,b6)){b5=B.b("^(?:also|includ|contain|has|had)",!0,!1)
b5=!b5.b.test(b6)}}if(b5)r.push(g)}a7=new A.zb(c4,u,r,"",!1).Yw(new A.q3(r).gc0(),t)
if(a7!=null){c4.r.B(0,a7.a)
C.c.B(c4.f,a7.b)
return!0}}return!1}r=B.b("^(?:(?:it (?:was|is) |it's )?not|(?:it|that) (?:wasn't|isn't)) \\$?\\d+ (?:earlier |before |though )?(?:but|it was|it's|that was) \\$?\\d+$",!0,!1)
b7=r.b.test(q)
if(b7){v=B.aD(new B.n(s,new A.bFL(c4,p,n),t))
if(v!=null)return l.$2(B.c([v],x.R),new A.bFM(c4,p,n))}r=!1
if(b7){j=p[0].e
if((j==null?999:j)<100){r=p[1].e
r=(r==null?999:r)<100}}if(r){v=B.aD(new B.n(s,new A.bFN(p),t))
if(v!=null)return l.$2(B.c([v],x.R),new A.bFO(p))}t=s.length
r=p.length
if(t===r){b8=B.D(x.a,x.F)
for(b9=0,h=0;h<p.length;p.length===r||(0,B.p)(p),++h){a1=p[h]
c0=C.c.bC(c5.a,a1)
t=new A.q3(C.c.b2(c5.a,b9,c0)).gc0()
j=B.b("(?:^| )[.,](?= |$)",!0,!1)
t=B.E(t,j,"")
j=$.d_k()
c1=C.b.W(B.fW(t,j,"",0))
c2=new A.zb(c4,u,c5.a,"!!",!1).rH(c1)
t=!0
if(c2!=null)if(c2.a.length===1){t=B.b("^ref(?: (?:was|is|were))?$",!0,!1)
j=c2.b
t=!t.b.test(j)}if(t)return!1
b8.p(0,C.c.gU(c2.a),a1)
b9=c0+1}if(b8.a!==s.length||b9!==c5.a.length)return!1
u=b8.$ti.i("b7<1>")
u=B.w(new B.b7(b8,u),u.i("u.E"))
return l.$2(u,new A.bFP(c4,b8,n))}return!1},
e2b(d,e,f){var w,v,u,t,s,r,q,p=new A.bGr(f)
e.bT(B.b("(?<![^ ])(?:(?:the one (?:from|on|of) (?:the )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))|((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))'s(?: one)?))(?![^ ])",!0,!1),new A.bGj(d,p))
e.bT(B.b("(?<![^ ])(?:the (?:(cash|paypal|card) one|one (?:(?:i )?paid )?(?:in|with|by|from) (cash|paypal|card)))(?![^ ])",!0,!1),new A.bGk(d,p))
w=B.y(f).i("n<1>")
v=B.w(new B.n(f,new A.bGl(),w),w.i("u.E"))
w=!1
if(v.length===1)if(C.c.gU(v).c.length!==0){w=B.b("^(?:(?:and|but) )*the (?:others|other ones|rest|other \\d) [a-z^@]",!0,!1)
u=e.gc0()
w=w.b.test(u)}if(w){t=C.c.du(e.a,new A.bGm())+2
w=e.a[t]
if(w.c==="ones"||w.a===D.a_)++t
w=B.c([D.ald],x.U)
C.c.B(w,C.c.dH(e.a,t))
w.push(D.FI)
for(u=C.c.gU(v).c.split(" "),s=u.length,r=0;r<s;++r){q=u[r]
w.push(A.oJ(q,q.toLowerCase()))}e.a=w}if(f.length>1)e.bT(B.b("(?<![^ ])(?:(?:those|these|the) 2(?: of them)?(?= (?:was|were|are|in|with|by|on|from)|$))(?![^ ])",!0,!1),new A.bGn(f))
e.bT(B.b("(?<![^ ])(?:the (?:first|last) 2(?= |$))(?![^ ])",!0,!1),new A.bGo())
e.bT(B.b("(?<![^ ])(?:the one (?:right |just )?(before|after) (?:the |my )?([a-z][^ ]*))(?![^ ])",!0,!1),new A.bGp(f))
e.bT(B.b("(?<![^ ])(?:(?:everything|all) (?:but|except|apart from|besides)(?: for)? (?:the |my )?[a-z][^ ]*(?: [a-z][^ ]*)? (?:was|were) .+)(?![^ ])",!0,!1),new A.bGq())},
e28(a5,a6,a7,a8,a9,b0,b1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3=new A.bFu(b0),a4=a8.length
if(a4===0){a4=B.b("(?:^|[ .,])no [a-z]",!0,!1)
if(a4.b.test(a6)&&J.q(a3.$1(a7),a9))return b1.$2(B.c([a9],x.R),new A.bFd())
w=B.b("^round (?:up )?(.+?)(?: up)?$",!0,!1).q(a7)
if(w!=null){v=a3.$1(w.b[1])
if(v==null)return!1
return b1.$2(B.c([v],x.R),new A.bFe())}u=B.b("^(.+?) (?:(?:got|was|is|were|has been) )?(?:cancell?ed|called off|postponed|can go|should go|has to go)$|^(?!(?:i|we|you|it|that|this|they|and) )(?:(?:my|the|our) )?[a-z][^ ]*(?:'s| is| will| are)? (?:paying|pays|pay|giving|gives) (?:me|it) back for (.+)$",!0,!1).q(a7)
if(u!=null){a4=u.b
t=a4[1]
v=a3.$1(t==null?a4[2]:t)
if(v==null)return!1
return b1.$2(B.c([v],x.R),new A.bFf())}s=B.b("\\b(?:points|vouchers?|coupons?|discount)\\b.* (?:at|from|for|on) (.+)$",!0,!1).q(a7)
if(s!=null){v=a3.$1(s.b[1])
if(v==null)return!1
for(a4=J.a_(a5.b);a4.k();){t=a4.gu()
t.dy=t===v}return!0}a4=B.b("^(.+?) (?:is|was|looks) (?:wrong|incorrect|not right|off)$|^(?:i'm |i am )?not sure about (.+)$",!0,!1)
t=B.b("!+",!0,!1)
r=a4.q(B.E(a7,t,"wrong"))
if(r!=null){a4=r.b
t=a4[1]
v=a3.$1(t==null?a4[2]:t)
if(v==null)return!1
for(a4=J.a_(a5.b);a4.k();){t=a4.gu()
t.dy=t===v}return!0}q=B.b("^(?:swap|switch) (.+?) (?:and|with) (.+)$|^(.+?) and (.+?) (?:are |were |got )?(?:swapped|switched|mixed up|the wrong way round)$",!0,!1).q(a7)
if(q!=null){a4=q.b
t=a4[1]
p=a3.$1(t==null?a4[3]:t)
t=a4[2]
o=a3.$1(t==null?a4[4]:t)
if(p==null||o==null||p===o)return!1
a4=p.a
t=o.a
return b1.$2(B.c([p,o],x.R),new A.bFm(p,Math.abs(t),Math.abs(a4)))}return!1}if(a4===2){a4=B.b("^(?:(?:i'm|i am) )?not sure (?:if|whether) .*\\bor\\b",!0,!1)
if(a4.b.test(a7)){for(a4=J.a_(a5.b);a4.k();){t=a4.gu()
t.dy=t===a9}return!0}a4=B.b("^(?:the )?\\$?\\d+ (?:was|were|is|should be|should have been) (?:actually |really )?\\$?\\d+$",!0,!1)
if(!a4.b.test(a7))return!1
v=B.aD(J.bK(a5.b,new A.bFn(a5,a8,b0)))
if(v==null)return!1
return b1.$2(B.c([v],x.R),new A.bFo(a5,a8,b0))}if(a4!==1)return!1
n=C.c.gU(a8)
m=B.b("^(.+?) (?:was )?\\$?\\d+ (?:actually|instead|rather|sorry|not \\$?\\d+)$",!0,!1).q(a7)
if(m!=null){v=a3.$1(m.b[1])
if(v==null)return!1
return b1.$2(B.c([v],x.R),new A.bFp(a5,n,b0))}a4=$.dyd()
if(a4.b.test(a7)&&a5.fd(n,D.co)<Math.abs(a9.a))return!0
a4=J.bK(a5.b,new A.bFq())
l=B.w(a4,a4.$ti.i("u.E"))
if(l.length>1){a4=B.b("\\b(?:total|makes|altogether|in all|all together|comes to|sum)\\b",!0,!1)
a4=a4.b.test(a7)&&C.c.co(l,0,new A.bFr(),x.S)===a5.fd(n,D.co)}else a4=!1
if(a4)return!0
a4=B.b("^(?:(?:yeah|yes|yep|i think|i guess|it was|it's|was|that's right|right|correct) )+\\$?\\d+$",!0,!1)
if(a4.b.test(a7)&&a5.fd(n,b0.md(a9))===Math.abs(a9.a))return!0
a4=B.b("^(?:everyone|everybody|each of us|we each|we all|we) (?:paid|pays|put in|owes?|chipped in)\\b.*\\$?\\d+(?: each| per person| per head)?$",!0,!1)
if(a4.b.test(a7)){a4=B.b("\\b(?:everyone|everybody|each)\\b",!0,!1)
a4=a4.b.test(a7)}else a4=!1
if(a4){k=a5.fd(n,b0.md(a9))
if(k<Math.abs(a9.a))return b1.$2(B.c([a9],x.R),new A.bFs(k))}a4=B.b("^(?:(?:per|a|each) (?:person|head)|each|apiece)\\b.* \\$?\\d+(?: of us| people)$",!0,!1)
if(a4.b.test(a7)){j=n.e
if(j==null)j=0
if(j<2||j>30)return!1
return b1.$2(B.c([a9],x.R),new A.bFt(j))}a4=B.b("^(?:(?:add|put) )?\\$?\\d+ (?:more |extra )?(?:to|on|on top of|for) (?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)$|^(?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)(?: (?:was|were|is|are|cost|costs))? \\$?\\d+ (?:more|extra|more expensive|higher)$",!0,!1)
w=a4.b.test(a7)
a4=B.b("^(?:take|knock) \\$?\\d+ (?:off|from)(?: of)? (?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)$|^(?:each(?: one| of them)?|all(?: of (?:them|it))?|both(?: of them)?|everything|every one|every entry)(?: (?:was|were|is|are|cost|costs))? \\$?\\d+ (?:less|cheaper|lower)$",!0,!1)
i=a4.b.test(a7)
if(w||i){k=a5.fd(n,D.co)
if(i&&C.c.C(l,new A.bFg(k)))return!1
return b1.$2(l,new A.bFh(w,k))}a4=B.b("^(?:(?:there|we) (?:were|are) )?\\$?\\d+ of us\\b.*\\b(?:split|shared?|each|evenly|equally)\\b",!0,!1)
if(a4.b.test(a7)){j=n.e
if(j==null)j=0
if(j<2||j>30)return!1
return b1.$2(B.c([a9],x.R),new A.bFi(j))}h=B.b("^(?:split|divide|share) (.+?) (?:(?:by|in|into|between|among) \\$?(\\d+)(?: ways| people)?|\\$?(\\d+) ways)$",!0,!1).q(a7)
if(h!=null){v=a3.$1(h.b[1])
j=n.e
if(j==null)j=0
if(v==null||j<2||j>30)return!1
return b1.$2(B.c([v],x.R),new A.bFj(j))}g=B.b("^(.+?) with (?:the )?tip(?: was| is)? \\$?\\d+$",!0,!1).q(a7)
if(g!=null){v=a3.$1(g.b[1])
if(v==null)return!1
k=a5.fd(n,b0.md(v))
f=Math.abs(v.a)
if(k<=f||k>f*1.6)return!1
return b1.$2(B.c([v],x.R),new A.bFk(k,f))}k=a5.fd(n,D.co)
e=B.b("^(?:(?:i|we|they) )?(?:got |get )?\\$?\\d+ back (?:from|on|for) (.+)$|^(.+?) (?:refunded|gave)(?: me)? \\$?\\d+(?: back)?$|^(?:take|knock|deduct) \\$?\\d+ (?:off|from)(?: of)? (.+)$|^(.+?) (?:minus|less) \\$?\\d+$|^(.+?) (?:was|is|were) \\$?\\d+ (?:less|cheaper)$",!0,!1).q(a7)
d=B.b("^(?:add|put) (?:a |another |an extra )?\\$?\\d+ (?:more )?(?:(?:as a )?tip )?(?:to|on|on top of) (.+)$|^(.+?) plus \\$?\\d+$|^(.+?) (?:was|is|were) \\$?\\d+ (?:more|more expensive)$",!0,!1).q(a7)
a4=e==null
a0=a4?d:e
if(a0==null)return!1
t=B.c([],x.q)
for(a1=a0.b,a2=1;a2<=a1.length-1;++a2)t.push(a1[a2])
v=a3.$1(B.a1(new B.hY(t,x.X)))
if(v!=null)a4=!a4&&k>=Math.abs(v.a)
else a4=!0
if(a4)return!1
return b1.$2(B.c([v],x.R),new A.bFl(a7,k,e))},
e2a(a1,a2,a3,a4,a5,a6,a7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=B.b("^(?:both(?: of them)?|all(?: of (?:them|it|that))?|everything)(?: (?:is|are|was|were|as|for|count as|under|in))? ([a-z][a-z &]+)$",!0,!1).q(a2)
if(a0==null)w=null
else{v=a1.a.giZ()
u=a0.b[1]
u.toString
w=v.nn(u)}if(w!=null)return a7.$2(new B.n(a4,new A.bG0(),B.y(a4).i("n<1>")),new A.bG1(w))
if(B.b("^(?:the )?same(?: (?:amount|price|thing|again))?(?: again)? (?:at|for|on|with) (.+)$",!0,!1).q(a2)!=null){t=C.c.hO(a3.a,new A.bG2())
v=B.c([],x.U)
for(u=a3.a,u=B.bj(u,t+1,null,B.y(u).c),s=u.$ti,u=new B.b2(u,u.gt(0),s.i("b2<aN.E>")),s=s.i("aN.E");u.k();){r=u.d
if(r==null)r=s.a(r)
if(r.a===D.al)v.push(r)}q=a1.a.p7(v)
w=q.a
p=q.b
if(p.length!==0)v=!(a5.x!=null&&a5.w!=null)
else v=!1
if(v){o=a5.aS()
o.db=null
o.c=p
o.y=null
o.as=q.c
if(w!=null)o.fz(w.a)
else o.b=null
a1.f.push(o)
return!0}}v=B.b("\\bsame (?:price|amount|as (?:before|today))(?: again)?$",!0,!1)
if(v.b.test(a2)){v=a6.rH(a2)
o=v==null?null:B.aD(v.a)
v=B.w(a3.a,x.F)
n=new A.q3(v)
v=a1.d
A.a1Q(n,v,!1)
u=n.a
m=B.a1(new B.n(u,new A.bG6(),B.y(u).i("n<1>")))
if(o!=null&&m!=null){u=o.aS()
u.db=null
u.oI(m.w,v)
a1.f.push(u)
return!0}}v=B.b("^(?:(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))? (?:pays|paid|paying|covering|is paying|are paying|will pay|covers|covered|is covering|will cover|picks up|picked up|treated me to|takes|is taking)(?: for)?(?: (?:that|it|all of it|all of that|everything|the lot|the whole thing|the bill|them|those|both))?(?: for me)?|(?:(?:it|that|this|they|both)(?:'s| is| was| goes| went|'re| are| were)? )?(?:on|(?:paid|covered|paid for) by|being paid by) (?:(?:my|the|our) )?(?:company|boss|work|office|employer|firm|landlord|landlady|insurance|insurer|house|parents|mum|mom|dad|mother|father|sister|brother|girlfriend|boyfriend|wife|husband|partner|friend|roommate|flatmate|grandma|grandpa|aunt|uncle|family)|(?:(?:it|that|this)(?:'s| is| was) )?(?!(?:it|that|this) )[a-z]+'s treat)$",!0,!1)
l=v.b.test(a2)
v=B.b("^(?:i )?(?:sent|returned|took) (?:it|that|them)(?: back)?$",!0,!1)
if(v.b.test(a2))v=!(a5.x!=null&&a5.w!=null)
else v=!1
if(v)return a7.$2(B.c([a5],x.R),new A.bG7())
if(l)v=!(a5.x!=null&&a5.w!=null)
else v=!1
if(v){v=B.b("\\b(?:everything|both|them|those|they|the lot)\\b",!0,!1)
v=v.b.test(a2)?new B.n(a4,new A.bG8(),B.y(a4).i("n<1>")):B.c([a5],x.R)
return a7.$2(v,new A.bG9())}k=B.b("^(.+?) (?:is |was |were |got )?(?:being )?(?:paid|paid for|covered) by (?:(?:my|the|our) )?(?:company|boss|work|office|employer|firm|landlord|landlady|insurance|insurer|house|parents|mum|mom|dad|mother|father|sister|brother|girlfriend|boyfriend|wife|husband|partner|friend|roommate|flatmate|grandma|grandpa|aunt|uncle|family)$",!0,!1).q(a2)
if(k!=null){v=k.b[1]
v.toString
j=a6.rH(v)
if(j!=null&&j.b==="ref")return a7.$2(j.a,new A.bGa())}i=B.b("^(?!(?:i|we|you|it|that|this|they|and) )(?:(?:my|the|our) )?[a-z][^ ]* (?:pays|paid|is paying|will pay|covers|covered|is covering|got)(?: for)? (?:the |that |my )*(.+)$",!0,!1).q(a2)
if(i!=null){v=i.b[1]
v.toString
j=a6.rH(v)
if(j!=null&&j.b==="ref")return a7.$2(j.a,new A.bGb())}v=a4.length
if(v<2)return!1
h=a4[v-2]
v=B.b("^(?:that one |that |same |it )?(?:too|also|as well)$",!0,!1)
if(v.b.test(a2)&&h.z!=null&&C.c.gH(a4).z==null)return a7.$2(B.c([C.c.gH(a4)],x.R),new A.bGc(h))
g=B.b("^(?:(?:put|add|book|lump|count|log) (?:them|those|these|it|that|all|everything)(?: all)? together|(?:combine|merge|sum up) (?:them|those|these|it|that|all|everything)(?: all)?)(?: (?:as|into) (?:one )?(.+))?$",!0,!1).q(a2)
if(g!=null&&C.c.aN(a4,new A.bGd())){f=C.c.co(a4,0,new A.bG3(),x.S)
v=g.b[1]
if(v==null)v=""
return a7.$2(a4,new A.bG4(a4,f,C.b.F(v,B.b("^(?:one |the |a )?(?:entry|booking|expense|purchase|amount)$",!0,!1),"")))}v=!1
if(!(a5.x!=null&&a5.w!=null)){u=B.b("^(?:(?:it|that)(?:'s| was| is) |(?:swap|switch) (?:them|those|the)(?: two| amounts)?|i (?:mixed|got) (?:them|those) (?:mixed )?up)?(?:the )?(?:(?:other way (?:a)?round|reversed?|vice versa|swapped|mixed up))?$",!0,!1)
if(u.b.test(a2)){v=B.b("round|revers|versa|swap|switch|mix",!0,!1)
v=v.b.test(a2)}}if(v){e=a4[a4.length-2]
d=C.c.gH(a4)
v=e.a
u=d.a
return a7.$2(B.c([e,d],x.R),new A.bG5(e,Math.abs(u),Math.abs(v)))}return!1},
e2c(d,e){var w,v,u=new A.bGJ(),t=new A.bGK(d,e)
e.bT(B.b("(?<![^ ])(?:(\\$?\\d+) (?:, )?(?:instead of|on sale from|reduced from|down from|marked down from) \\$?\\d+)(?![^ ])",!0,!1),new A.bGx())
e.bT(B.b("(?<![^ ])(?:(\\$?\\d+) (?:, )?(?:including|incl|inclusive of) (?:the |a )?(?:bottle )?(?:deposit|tax|vat|shipping|delivery|bags?|service)(?: of)? \\$?\\d+)(?![^ ])",!0,!1),new A.bGy())
e.bT(B.b("(?<![^ ])(?:(\\$?\\d+) (?:times|x) (\\d{1,2})(?= [a-z]|$))(?![^ ])",!0,!1),new A.bGz(u,t))
e.bT(B.b("(?<![^ ])(?:(\\$?\\d+) (minus|less|plus) (\\d{1,2}) percent(?: (?:tip|off|discount))?)(?![^ ])",!0,!1),new A.bGB(t,u))
e.bT(B.b("(?<![^ ])(?:(\\$?\\d+) (?:minus|less) (?:the |a )?(?:(?:bottle )?(?:deposit|discount|coupon|voucher) )?(\\$?\\d+)(?: (?:for )?(?:the )?(?:bottle )?(?:deposit|discount|coupon|voucher|refund))?)(?![^ ])",!0,!1),new A.bGC(t,d,u))
e.bT(B.b("(?<![^ ])(?:(\\$?\\d+) (?:per person|per head|a head|each|apiece) (?:for|times) (\\d{1,2})(?: (?:people|persons|of us|adults|kids|friends))?)(?![^ ])",!0,!1),new A.bGD(u,t))
e.bT(B.b("(?<![^ ])(?:(\\$?\\d+) (?:per|a|an|each|every) (km|kilometer|kilometre|mile|litre|liter|gallon|night|hour|day|kilo)(?: (?:,|for|and|times|at|it was))* (\\d{1,3}) (?:km|kilometer|kilometre|mile|litre|liter|gallon|night|hour|day|kilo)s?)(?![^ ])",!0,!1),new A.bGE(u,d))
e.bT(B.b("(?<![^ ])(?:(\\d{1,2}) ((?:[a-z][^ ]* ){1,4})at (\\$?\\d+)(?: each)?)(?![^ ])",!0,!1),new A.bGF(u,t))
w=e.a
if(new B.n(w,new A.bGG(),B.y(w).i("n<1>")).gt(0)===2){w=B.b("\\bfor (?:everyone|everybody|all of us|us all|the (?:whole )?(?:group|table))\\b",!0,!1)
v=e.gc0()
w=w.b.test(v)}else w=!1
if(w){w={}
w.a=null
e.bT(B.b("(?<![^ ])(?:(?:(?:,|and|but|so|then) )*(?:i|i'm|i am|we|we're|they|they'll|[a-z][^ ]*)(?: (?:will|get|getting|gets|give|gives|gave|pay|pays|paid|owe|owes|send|sends|sent))+(?: me)?(?: back)? (\\$?\\d+)(?: back)?)(?![^ ])",!0,!1),new A.bGH(w))
w=w.a
if(w!=null){e.bT(B.b("(?<![^ ])(?:\\$?\\d+)(?![^ ])",!0,!1),new A.bGI(t,d,w,u))
e.bT(B.b("(?<![^ ])(?:(?:i paid )?for (?:everyone|everybody|all of us|us all|the (?:whole )?(?:group|table)))(?![^ ])",!0,!1),new A.bGA())}}},
dVT(d,e){var w=x.N,v=x.v
return new A.Gf(d,e,B.D(w,x.B),B.c([],x.s),C.j,B.D(w,v),B.D(w,v))},
lf(d){return d.length===0?d:d[0].toUpperCase()+C.b.a6(d,1)},
dVV(d){var w,v,u,t,s,r=A.di(d)
A.a1Q(r,new B.a9(Date.now(),0,!1),!1)
w=A.G9(A.dJ(r.a),r.a)
if(w!=null)return B.c([C.b.F(w.c,B.b("^(?:the|a|an|my) ",!0,!1),"")],x.s)
v=B.c([],x.s)
for(u=A.uI(r.a),t=u.length,s=0;s<u.length;u.length===t||(0,B.p)(u),++s)v.push(u[s].c)
return B.bj(v,0,B.d7(3,"count",x.S),x.N).dM(0)},
dVW(d){var w=A.di(d).a,v=A.G9(A.dJ(w),w),u=v==null?null:B.a1(v.e.a)
return u==null?"":$.A6().h(0,u).a},
cS6(d,e){if(e!=null&&A.xn(e.b)===A.xn(d.c))return""
return A.lf(B.E(d.d,"_"," "))},
uI(d){var w,v,u,t,s,r=B.c([],x.U)
for(w=d.length,v=0;v<d.length;d.length===w||(0,B.p)(d),++v){u=d[v]
if(u.a===D.al){t=u.c
s=$.j_().j(0,t)
t=!s&&t.length>1&&t!=="percent"}else t=!1
if(t)r.push(u)}return r},
dVU(d){var w=B.y(d).i("n<1>")
w=B.IE(new B.n(d,new A.aH6(),w),3,w.i("u.E"))
w=B.ix(w,new A.aH7(),B.G(w).i("u.E"),x.N).aa(0," ")
return A.lf(B.E(w,"_"," "))},
aqr:function aqr(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=$
_.f=h
_.r=i
_.x=_.w=null
_.y=!1},
c2H:function c2H(d){this.a=d},
c2F:function c2F(d){this.a=d},
c2G:function c2G(){},
c2I:function c2I(){},
c2B:function c2B(d){this.a=d},
c2C:function c2C(){},
c2A:function c2A(d,e){this.a=d
this.b=e},
c2y:function c2y(){},
c2D:function c2D(){},
c2E:function c2E(d){this.a=d},
c2z:function c2z(d){this.a=d},
c3t:function c3t(d){this.a=d},
c3u:function c3u(){},
c3i:function c3i(d){this.a=d},
c3j:function c3j(){},
c3n:function c3n(){},
c3p:function c3p(){},
c3q:function c3q(){},
c1n:function c1n(){},
c1o:function c1o(){},
c3w:function c3w(){},
c3x:function c3x(){},
c3y:function c3y(){},
c3z:function c3z(){},
c3A:function c3A(d){this.a=d},
c0e:function c0e(){},
c0f:function c0f(){},
c1x:function c1x(){},
c1y:function c1y(){},
c1v:function c1v(){},
c1z:function c1z(){},
c1B:function c1B(d){this.a=d},
c1C:function c1C(){},
c1D:function c1D(){},
c1E:function c1E(d){this.a=d},
c1q:function c1q(){},
c1r:function c1r(){},
c1s:function c1s(){},
c1t:function c1t(){},
c1u:function c1u(){},
c24:function c24(d,e,f){this.a=d
this.b=e
this.c=f},
c22:function c22(d){this.a=d},
c2t:function c2t(d){this.a=d},
c2r:function c2r(){},
c2s:function c2s(){},
c2u:function c2u(){},
c2v:function c2v(d){this.a=d},
c2q:function c2q(){},
c2w:function c2w(){},
c2x:function c2x(){},
c1Q:function c1Q(){},
c1R:function c1R(){},
c1J:function c1J(){},
c1K:function c1K(){},
c1S:function c1S(){},
c1Z:function c1Z(){},
c20:function c20(){},
c1M:function c1M(){},
c1O:function c1O(d,e,f){this.a=d
this.b=e
this.c=f},
c1P:function c1P(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
c1T:function c1T(d){this.a=d},
c1U:function c1U(){},
c1V:function c1V(){},
c1f:function c1f(){},
c1g:function c1g(){},
c1e:function c1e(){},
c1h:function c1h(){},
c1d:function c1d(){},
c1i:function c1i(){},
c1c:function c1c(){},
c0w:function c0w(d){this.a=d},
c0x:function c0x(){},
c0y:function c0y(d){this.a=d},
c0J:function c0J(){},
c0K:function c0K(){},
c0L:function c0L(){},
c0M:function c0M(){},
c0O:function c0O(d){this.a=d},
c0v:function c0v(){},
c0N:function c0N(){},
c0P:function c0P(){},
c2f:function c2f(){},
c2g:function c2g(){},
c2h:function c2h(){},
c2i:function c2i(){},
c0i:function c0i(d){this.a=d},
c0j:function c0j(){},
c0k:function c0k(){},
c0m:function c0m(){},
c0n:function c0n(d){this.a=d},
c1p:function c1p(){},
c2V:function c2V(){},
c2W:function c2W(){},
c2X:function c2X(){},
c2K:function c2K(d){this.a=d},
c2L:function c2L(d){this.a=d},
c2M:function c2M(){},
c2T:function c2T(){},
c2U:function c2U(){},
c2N:function c2N(){},
c2O:function c2O(){},
c2P:function c2P(){},
c2Q:function c2Q(){},
c2R:function c2R(){},
c2S:function c2S(){},
c2J:function c2J(d){this.a=d},
c0u:function c0u(d){this.a=d},
c0Y:function c0Y(){},
c0Z:function c0Z(){},
c1_:function c1_(){},
c14:function c14(){},
c15:function c15(){},
c16:function c16(){},
c17:function c17(d){this.a=d},
c18:function c18(){},
c30:function c30(){},
c31:function c31(){},
c2d:function c2d(){},
c3d:function c3d(d){this.a=d},
c3e:function c3e(d,e,f){this.a=d
this.b=e
this.c=f},
c3g:function c3g(d){this.a=d},
c32:function c32(){},
c33:function c33(d){this.a=d},
c34:function c34(d){this.a=d},
c35:function c35(d){this.a=d},
c36:function c36(d){this.a=d},
ku:function ku(d,e){this.a=d
this.b=e},
zb:function zb(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=$},
bDJ:function bDJ(){},
bD6:function bD6(){},
bD7:function bD7(d){this.a=d},
bD8:function bD8(){},
bD9:function bD9(){},
bDa:function bDa(d){this.a=d},
bDb:function bDb(){},
bDn:function bDn(){},
bDo:function bDo(){},
bDp:function bDp(){},
bDA:function bDA(){},
bDB:function bDB(){},
bDC:function bDC(){},
bDD:function bDD(){},
bDE:function bDE(d){this.a=d},
bDF:function bDF(d){this.a=d},
bDG:function bDG(d){this.a=d},
bDH:function bDH(){},
bDq:function bDq(){},
bD5:function bD5(){},
bCK:function bCK(){},
bCL:function bCL(){},
bCM:function bCM(){},
bCW:function bCW(){},
bCX:function bCX(){},
bCY:function bCY(){},
bCZ:function bCZ(){},
bD_:function bD_(){},
bD0:function bD0(){},
bD1:function bD1(){},
bDj:function bDj(){},
bDk:function bDk(){},
bFv:function bFv(){},
bFw:function bFw(d){this.a=d},
bFx:function bFx(){},
bFI:function bFI(){},
bFQ:function bFQ(){},
bFY:function bFY(d){this.a=d},
bG_:function bG_(){},
bFX:function bFX(d,e){this.a=d
this.b=e},
bFR:function bFR(){},
bFS:function bFS(d){this.a=d},
bFZ:function bFZ(d,e,f){this.a=d
this.b=e
this.c=f},
bFT:function bFT(d){this.a=d},
bFU:function bFU(d,e,f){this.a=d
this.b=e
this.c=f},
bFV:function bFV(d){this.a=d},
bFW:function bFW(d){this.a=d},
bFy:function bFy(){},
bFz:function bFz(d){this.a=d},
bFA:function bFA(d){this.a=d},
bFB:function bFB(d){this.a=d},
bFC:function bFC(d){this.a=d},
bFD:function bFD(d,e){this.a=d
this.b=e},
bFE:function bFE(d,e,f){this.a=d
this.b=e
this.c=f},
bFF:function bFF(d){this.a=d},
bFG:function bFG(d){this.a=d},
bFH:function bFH(d){this.a=d},
bFJ:function bFJ(d){this.a=d},
bFK:function bFK(d){this.a=d},
bFL:function bFL(d,e,f){this.a=d
this.b=e
this.c=f},
bFM:function bFM(d,e,f){this.a=d
this.b=e
this.c=f},
bFN:function bFN(d){this.a=d},
bFO:function bFO(d){this.a=d},
bFP:function bFP(d,e,f){this.a=d
this.b=e
this.c=f},
bGr:function bGr(d){this.a=d},
bGj:function bGj(d,e){this.a=d
this.b=e},
bGh:function bGh(){},
bGi:function bGi(d,e){this.a=d
this.b=e},
bGk:function bGk(d,e){this.a=d
this.b=e},
bGg:function bGg(d){this.a=d},
bGl:function bGl(){},
bGm:function bGm(){},
bGn:function bGn(d){this.a=d},
bGo:function bGo(){},
bGp:function bGp(d){this.a=d},
bGf:function bGf(d){this.a=d},
bGq:function bGq(){},
bGe:function bGe(){},
bFu:function bFu(d){this.a=d},
bFd:function bFd(){},
bFe:function bFe(){},
bFf:function bFf(){},
bFm:function bFm(d,e,f){this.a=d
this.b=e
this.c=f},
bFn:function bFn(d,e,f){this.a=d
this.b=e
this.c=f},
bFo:function bFo(d,e,f){this.a=d
this.b=e
this.c=f},
bFp:function bFp(d,e,f){this.a=d
this.b=e
this.c=f},
bFq:function bFq(){},
bFr:function bFr(){},
bFs:function bFs(d){this.a=d},
bFt:function bFt(d){this.a=d},
bFg:function bFg(d){this.a=d},
bFh:function bFh(d,e){this.a=d
this.b=e},
bFi:function bFi(d){this.a=d},
bFj:function bFj(d){this.a=d},
bFk:function bFk(d,e){this.a=d
this.b=e},
bFl:function bFl(d,e,f){this.a=d
this.b=e
this.c=f},
bG0:function bG0(){},
bG1:function bG1(d){this.a=d},
bG2:function bG2(){},
bG6:function bG6(){},
bG7:function bG7(){},
bG8:function bG8(){},
bG9:function bG9(){},
bGa:function bGa(){},
bGb:function bGb(){},
bGc:function bGc(d){this.a=d},
bGd:function bGd(){},
bG3:function bG3(){},
bG4:function bG4(d,e,f){this.a=d
this.b=e
this.c=f},
bG5:function bG5(d,e,f){this.a=d
this.b=e
this.c=f},
bGJ:function bGJ(){},
bGK:function bGK(d,e){this.a=d
this.b=e},
bGL:function bGL(){},
bGx:function bGx(){},
bGy:function bGy(){},
bGz:function bGz(d,e){this.a=d
this.b=e},
bGB:function bGB(d,e){this.a=d
this.b=e},
bGC:function bGC(d,e,f){this.a=d
this.b=e
this.c=f},
bGw:function bGw(){},
bGD:function bGD(d,e){this.a=d
this.b=e},
bGv:function bGv(){},
bGE:function bGE(d,e){this.a=d
this.b=e},
bGu:function bGu(){},
bGF:function bGF(d,e){this.a=d
this.b=e},
bGt:function bGt(){},
bGG:function bGG(){},
bGH:function bGH(d){this.a=d},
bGs:function bGs(){},
bGI:function bGI(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
bGA:function bGA(){},
Gf:function Gf(d,e,f,g,h,i,j){var _=this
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
aHh:function aHh(){},
aHi:function aHi(){},
aHo:function aHo(){},
aHb:function aHb(d){this.a=d},
aHc:function aHc(d,e){this.a=d
this.b=e},
aH9:function aH9(d){this.a=d},
aH8:function aH8(d){this.a=d},
aHa:function aHa(){},
aHj:function aHj(){},
aHk:function aHk(){},
aHd:function aHd(){},
aHp:function aHp(){},
aHq:function aHq(){},
aHm:function aHm(d){this.a=d},
aHn:function aHn(d,e){this.a=d
this.b=e},
aHl:function aHl(){},
aHe:function aHe(){},
aHf:function aHf(){},
aHg:function aHg(d){this.a=d},
aH6:function aH6(){},
aH7:function aH7(){},
e2y(d){var w,v=null,u=$.dyp().ba(0,d),t=B.w(u,B.G(u).i("u.E"))
if(t.length===1){u=$.dyo()
u=u.b.test(d)}else u=!1
if(u)return C.c.gU(t).b[0]
if(t.length===1){u=$.dyn()
u=u.b.test(d)}else u=!0
if(u)return v
u=$.dym().q(d)
if(u==null)w=v
else{u=u.b[1]
w=u==null?v:u.toLowerCase()}if(w!=null&&$.EX().ab(w))return v
u=$.dyq()
if(!u.b.test(d)&&A.dJ(A.di(d).a).length!==0)return v
return A.d8t(C.b.di(d,C.c.gU(t).b.index,C.c.gU(t).gbr()," "))?C.c.gU(t).b[0]:v},
d8t(d){var w,v,u,t,s,r=B.c([],x.s)
for(w=B.b("[a-z'\u2019]+",!1,!1).ba(0,d),w=new B.dH(w.a,w.b,w.c),v=x.d;w.k();){u=w.d
t=(u==null?v.a(u):u).b[0].toLowerCase()
r.push(B.E(t,"\u2019","'"))}w=r.length
if(w===0)return!1
s=w>1&&D.eCt.j(0,r[1])?1:0
r=B.bj(r,s,null,x.N)
w=$.dyr()
return r.aN(0,w.gbd(w))},
e2M(d){var w,v,u,t,s,r,q=d.b,p=q[1]
p.toString
w=C.b.c4(p,B.b("\\s*,\\s*(?:and )?|\\s+and\\s+",!1,!1))
p=x.s
v=B.c([],p)
u=B.b("[$\xa3\u20ac]?\\d+(?:\\.\\d+)?",!1,!1)
t=q[2]
t.toString
t=u.ba(0,t)
t=new B.dH(t.a,t.b,t.c)
u=x.d
while(t.k()){s=t.d
r=(s==null?u.a(s):s).b[0]
r.toString
v.push(r)}if(w.length<v.length)w=B.c(C.c.aa(w," ").split(" "),p)
if(w.length===2){u=B.b("\\d \\d",!1,!1)
t=q[2]
t.toString
u=u.b.test(t)}else u=!1
if(u){q=q[0]
q.toString
return q}if(w.length!==v.length||!C.c.aN(w,A.ebR())){q=q[0]
q.toString
return q}q=B.c([],p)
for(p=B.bn(w,0,x.N),u=J.a_(p.a),p=p.b,t=new B.bY(u,p);t.k();){r=t.c
r=r>=0?new B.d(p+r,u.gu()):B.a2(B.b_())
q.push(r.b+" "+v[r.a])}return C.c.aa(q,", ")},
d8D(d){var w,v=d.b,u=v[2].toLowerCase(),t=D.WE.h(0,C.b.P(u,0,2))
if(t==null){w=D.WE.h(0,u[0])
w.toString
t=w}v=D.dCN.h(0,v[1].toLowerCase())
return(v==null?1:v)/t},
e2N(d,e){var w,v=$.dzV().q(e)
if(v==null)w=null
else{v=v.b[1]
w=v==null?null:v.toLowerCase()}return w!=null&&!D.eA3.j(0,w)&&J.a2L(d,new A.bVw(w))},
d8B(d,e){return C.c.C(d.a,new A.bVe(e))},
d8C(d){var w,v=d.toLowerCase()
A:{if("five"===v||"fiver"===v){w=5
break A}if("ten"===v||"tenner"===v){w=10
break A}if("twenty"===v){w=20
break A}if("fifty"===v){w=50
break A}if("hundred"===v){w=100
break A}w=A.bC(v)
break A}return w},
bC(d){var w=B.b("[^\\d.]",!1,!1)
w=B.dc(B.E(d,w,""))
return w==null?0:w},
e2P(d,e){var w=new A.bWq(),v=new A.bWp(w),u=d+" "+e,t=$.d_y(),s=!1
if(t.b.test(u)){t=$.lK()
if(!t.b.test(u)){t=$.dA9()
if(!t.b.test(d)){t=B.b("^\\W*and\\b",!1,!1)
t=t.b.test(e)}else t=!0}else t=s}else t=s
if(t)return!0
t=$.lK()
return t.b.test(u)&&J.q(v.$1(d),w.$1(d))&&J.q(v.$1(e),w.$1(e))&&A.e2Q(d,e,u,w,v)},
e2Q(d,e,f,g,h){var w=$.dBA()
if(w.b.test(d)){w=$.dBV()
w=!w.b.test(e)}else w=!1
$.wn=w
try{w=J.q(h.$1(f),g.$1(f))
return!w}finally{$.wn=!1}},
e2O(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=new A.bWo(),j=$.dzk().q(d)
if(j!=null){k=j.b[1]
k.toString
return k}w=$.dzi().q(d)
if(w!=null){v=B.b("each|apiece|head|person",!1,!1)
u=w.b
t=u[5]
t.toString
if(!v.b.test(t)){v=B.b("\\b(?:each|all)\\b",!1,!1)
t=u[2]
s=t
s.toString
t=C.b.a6(d,C.b.bC(d,s)+t.length)
r=v.b.test(t)}else r=!0
v=u[3]
if(v.toLowerCase()==="both")q=2
else{v=v
v.toString
q=A.iI(v)}v=u[4]
v.toString
v=A.bC(v)
return k.$2(w,v*(r?q:1))}p=$.dzI().q(d)
if(p!=null){v=p.b[2]
v.toString
return k.$2(p,A.bC(v)/2)}o=$.dAh().q(d)
if(o!=null){v=B.b(",|\\band\\b",!1,!1)
u=o.b
t=u[3]
t.toString
q=v.ba(0,B.E(t,", and"," and")).gt(0)
v=u[4]
v.toString
return k.$2(o,A.bC(v)*(q+1))}n=$.dBk().q(d)
if(n!=null){v=n.b
u=v[3]
if(u==null){v=v[4]
v.toString}else v=u
return k.$2(n,A.bC(v))}m=$.dyY().q(d)
if(m!=null){v=m.b[3]
v.toString
return k.$2(m,A.bC(v))}l=$.dzo().q(d)
if(l!=null){k=l.b
v=k[3]
v.toString
v=A.bC(v)
k=k[2]
k.toString
k=v<A.bC(k)}else k=!1
if(k){k=l.b
return B.e(k[1])+B.e(k[3])}return d},
d8F(d,e){var w,v,u,t,s=B.aD(d),r=s==null||!s.e?null:$.dB9().q(e)
if(r==null)return e
w=Math.abs(s.a)
v=r.b
u=v[2]
u.toString
t=B.as(u,null)*100
return C.e.S(w,100)===0&&t*2>=w&&t<=w*2&&w>=1e4?C.b.di(e,0,r.gbr(),B.e(v[1])+B.e(v[2])+".00"):e},
DX(d){var w,v,u,t,s,r
d=C.b.A(C.b.A(C.b.A(d,$.dyM(),new A.bVx()),$.dyB(),new A.bVy()),$.dzu(),new A.bVz())
w=$.wn?null:A.Ea(d)
v=A.d8E(w==null?d:w)
if(v!==d)return v
u=$.cXX().q(d)
t=u==null?null:u.b[0]
if(t==null)return v
s=C.b.a6(d,t.length)
r=A.d8E(s)
return r===s?v:t+r},
d8E(d){var w,v,u,t,s,r,q,p,o,n,m,l,k=C.b.as7(C.b.A(C.b.A(C.b.A(C.b.A(C.b.F(C.b.A(C.b.A(C.b.F(C.b.A(C.b.F(C.b.F(C.b.A(C.b.A(C.b.A(C.b.F(C.b.A(C.b.A(C.b.A(C.b.A(C.b.A(C.b.A(C.b.A(C.b.A(C.b.A(C.b.A(C.b.A(C.b.F(C.b.A(C.b.F(C.b.F(C.b.A(A.dcu(d),$.dz3(),new A.bVA()),$.dz0(),""),$.dyN(),""),$.dyJ(),new A.bVB()),$.dA8(),""),$.dBR(),new A.bVC()),$.dBU(),new A.bVN()),$.dzG(),new A.bVY()),$.dAj(),new A.bW8()),$.dB7(),new A.bWj()),$.dBM(),new A.bWk()),$.dBa(),new A.bWl()),$.dyR(),new A.bWm()),$.dzz(),new A.bWn()),$.dBP(),new A.bVD()),$.dzm(),new A.bVE()),$.dA1(),""),$.dyO(),new A.bVF()),$.dBF(),new A.bVG()),$.dBT(),new A.bVH()),$.dzP(),""),$.dBQ(),""),$.dzx(),new A.bVI()),$.dzS(),""),$.dB3(),new A.bVJ()),$.dC0(),new A.bVK()),$.dAb(),"create it"),$.dz8(),new A.bVL()),$.dBs(),new A.bVM()),$.dAA(),new A.bVO()),$.dBS(),new A.bVP())),j=$.dz_().q(k)
if(j!=null){w=j.b[2]
if(w==null)w=""
k=B.E("make those "+w+" into one","  "," ")}k=C.b.A(k,$.dzB(),new A.bVQ())
v=$.dCe().q(k)
if(v!=null){w=v.b[1]
w.toString
w=A.dJ(A.di(w).a).length!==0}else w=!1
if(w){w=v.b
u=w[2]
u.toString
u=A.d8C(u)
t=w[3]
t.toString
s=u-A.bC(t)
if(s>0)k=B.e(w[1])+" "+C.h.aq(s,2)}r=$.dBC().q(k)
if(r!=null){w=r.b
u=w[1]
k=B.e(u)+" "+B.e(w[2])+", "+B.e(u)+" "+B.e(w[3])}q=$.dBb().q(k)
if(q!=null){w=q.b[3]
w.toString
w=A.dJ(A.di(w).a).length!==0}else w=!1
if(w){w=q.b
k=B.e(w[1])+", "+B.e(w[3])+" "+B.e(w[2])}p=$.dzb().q(k)
if(p!=null)k="for "+B.e(p.b[1])
w=C.b.A(C.b.A(C.b.A(C.b.A(C.b.A(C.b.A(C.b.A(C.b.A(C.b.A(C.b.A(C.b.A(C.b.F(C.b.F(A.e2O(C.b.A(k,$.dzy(),new A.bVR())),$.dAr(),""),$.dzt(),"on the 1st"),$.dBm(),new A.bVS()),$.dAW(),new A.bVT()),$.dzU(),new A.bVU()),$.dAP(),new A.bVV()),$.dz9(),new A.bVW()),$.dA3(),new A.bVX()),$.dCf(),new A.bVZ()),$.dB_(),new A.bW_()),$.dAv(),new A.bW0()),$.dC3(),new A.bW1()),$.dAd(),new A.bW2())
u=$.dA6()
w=C.b.A(C.b.A(C.b.A(B.aq(C.b.A(C.b.A(C.b.A(C.b.A(C.b.A(C.b.F(C.b.A(C.b.F(C.b.F(C.b.A(B.aq(C.b.F(C.b.F(C.b.A(B.E(w,u,""),$.dC8(),new A.bW3()),$.dyH(),""),$.dB1(),"gas "),$.dAs(),new A.bW4(),null),$.dA2(),new A.bW5()),$.dBu(),"split it "),$.dyS(),"between "),$.dBo(),new A.bW6()),$.dzn(),"split it in half"),$.dzR(),new A.bW7()),$.dAi(),A.ebS()),$.dzj(),new A.bW9()),$.dyD(),new A.bWa()),$.dz1(),new A.bWb()),$.dzJ(),new A.bWc(),null),$.dBt(),new A.bWd()),$.dBN(),new A.bWe()),$.dBJ(),new A.bWf())
u=$.dC7()
w=B.E(w,u,"last Saturday")
u=$.dC6()
k=C.b.A(C.b.A(C.b.F(C.b.A(C.b.F(C.b.F(B.E(w,u,"weekly shop"),$.dyQ(),"refund for bottles"),$.dA_(),"every month on the 31st"),$.dAI(),new A.bWg()),$.dyV(),"cashback"),$.dzE(),new A.bWh()),$.dBv(),new A.bWi())
if(!$.wn)k=A.anZ(k)
o=$.dAn().q(k)
if(o!=null){w=o.b
k=w[1]
if(k==null){w=w[2]
w.toString
k=w}}n=$.dyP().q(k)
if(n!=null){w=n.b
u=w[1]
k=B.e(u)+" "+B.e(w[2])+", "+B.e(u)+" "+B.e(w[3])}m=$.dBe().q(k)
if(m!=null){w=m.b[3]
w.toString
w=A.dJ(A.di(w).a).length!==0}else w=!1
if(w){w=m.b
u=w[1]
t=w[3]
l=w[2]
l.toString
if(w[4]==null)w=l
else w=C.h.aq(A.bC(l)/2,2)
k=B.e(u)+", "+B.e(t)+" "+w}return k},
anZ(b4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2=new A.bVv(),b3=$.dAN().q(b4)
if(b3==null)b3=$.dAD().q(b4)
if(b3!=null){w=b3.b[1]
w.toString
w=A.dJ(A.di(w).a).length!==0}else w=!1
if(w){w=b3.b
v=w[1]
v.toString
u=w[3]
u.toString
t=A.jh(v,u)
v=w[1]
v.toString
u=w[2]
u.toString
if(t<A.jh(v,u)){w=w[1]
w.toString
return b2.$2(w,t)}}s=$.dzh().q(b4)
if(s!=null){w=s.b[1]
w.toString
w=A.dJ(A.di(w).a).length!==0}else w=!1
if(w){w=s.b
v=w[1]
u=v
u.toString
v=v
v.toString
w=w[2]
w.toString
return b2.$2(u,A.jh(v,w)/2)}r=$.dBn().q(b4)
if(r!=null){w=r.b
v=w[1]
u=v
u.toString
v=v
v.toString
q=w[2]
q.toString
q=A.jh(v,q)
w=w[3]
w.toString
return b2.$2(u,q/A.iI(w))}p=$.dAT().q(b4)
if(p!=null){w=p.b
v=w[1]
u=v
u.toString
v=v
v.toString
q=w[2]
q.toString
q=A.jh(v,q)
w=w[3]
w.toString
return b2.$2(u,q*(100-A.anY(w))/100)}o=$.dAV().q(b4)
if(o!=null){w=o.b
v=w[1]
u=v
u.toString
v=v
v.toString
q=w[2]
q.toString
q=A.jh(v,q)
w=w[3]
w.toString
return b2.$2(u,q*(100+A.anY(w))/100)}n=$.dyU().q(b4)
if(n!=null){w=n.b
v=w[2]
v.toString
v=A.bC(v)
u=w[1]
u.toString
t=v-A.bC(u)
if(t>0){w=w[3]
w.toString
return b2.$2(w,t)}}m=$.dzM().q(b4)
if(m!=null){w=m.b
v=w[1]
v.toString
v=A.bC(v)
u=w[3]
u.toString
t=v-A.bC(u)
if(t>0){w=w[2]
w.toString
return b2.$2(w,t)}}l=$.dAL().q(b4)
if(l!=null){w=l.b
v=w[3]
v.toString
t=A.bC(v)
v=t>0?t:A.anY(v)
u=w[1]
u.toString
w=w[2]
w.toString
w=v>=A.jh(u,w)}else w=!1
if(w){w=l.b
v=w[1]
u=v
u.toString
v=v
v.toString
w=w[2]
w.toString
return b2.$2(u,A.jh(v,w))}k=$.dBl().q(b4)
if(k!=null){w=k.b
return B.e(w[1])+" "+B.e(w[2])}j=$.dzF().q(b4)
if(j!=null){w=j.b
v=w[1]
v.toString
v=A.bC(v)
u=w[2]
u.toString
t=v-A.bC(u)
if(t>0){w=w[3]
w.toString
return b2.$2(w,t)}}i=$.dyW().q(b4)
if(i!=null){w=i.b
v=w[1]
v.toString
v=A.bC(v)
u=w[3]
u.toString
t=v-A.bC(u)
if(t>0){w=w[2]
w.toString
return b2.$2(w,t)}}h=$.dBg().q(b4)
if(h!=null){w=h.b
return B.e(w[1])+" "+B.e(w[2])}g=$.dzK().q(b4)
if(g!=null){w=g.b
return"refund from "+B.e(w[2])+" "+B.e(w[1])}f=$.dBw().q(b4)
if(f!=null){w=f.b
v=w[2]
u=v
u.toString
v=v
v.toString
q=w[1]
q.toString
q=A.jh(v,q)
w=w[3]
w.toString
return b2.$2(u,q/A.iI(w))}e=$.dzv().q(b4)
if(e!=null){w=e.b
v=w[1]
v.toString
u=w[3]
u.toString
t=A.jh(v,u)
v=w[1]
v.toString
u=w[2]
u.toString
if(t<A.jh(v,u)){w=w[1]
w.toString
return b2.$2(w,t)}}d=$.dzL().q(b4)
if(d!=null){w=d.b
v=w[2]
u=v
u.toString
v=v
v.toString
w=w[1]
w.toString
return b2.$2(u,A.jh(v,w)/2)}a0=$.dAJ().q(b4)
if(a0!=null){w=a0.b
v=w[1]
u=v
u.toString
v=v
v.toString
q=w[2]
q.toString
q=A.jh(v,q)
w=D.kz.h(0,w[3].toLowerCase())
w.toString
return b2.$2(u,q/w)}a1=$.dAw().q(b4)
if(a1!=null){w=a1.b
v=w[3]
v.toString
u=w[2]
u.toString
a2=A.jh(v,u)
u=w[3]
u.toString
w=w[1]
w.toString
return b2.$2(u,a2*(100-A.anY(w))/100)}a3=$.dAx().q(b4)
if(a3!=null){w=a3.b
v=w[2]
v.toString
u=w[3]
u.toString
a2=A.jh(v,u)
u=w[2]
u.toString
w=w[1]
w.toString
return b2.$2(u,a2*(100-A.anY(w))/100)}a4=$.dAt().q(b4)
if(a4!=null){w=a4.b
v=w[2]
v.toString
u=w[1]
u.toString
u=A.jh(v,u)
v=w[2]
v.toString
q=w[3]
q.toString
t=u-A.jh(v,q)
if(t>0){w=w[2]
w.toString
return b2.$2(w,t)}}for(w=$.dAO(),v=w.length,a5=0;a5<w.length;w.length===v||(0,B.p)(w),++a5){u=w[a5]
a6=u.a.q(b4)
if(a6==null)continue
a7=new A.bVu(a6)
q=a7.$1("n")
q.toString
a8=a7.$1("s")
a8.toString
a2=A.jh(q,a8)
if(a7.$1("v")==null)t=0
else{a8=a7.$1("v")
a8.toString
t=A.jh(q,a8)}if(a7.$1("k")==null)a9=0
else{a8=a7.$1("k")
a8.toString
b0=B.aZ(a8,null)
a8=b0==null?D.Wy.h(0,a8.toLowerCase()):b0
a9=a8==null?0:a8}switch(u.b){case"part":u=t<a2?t:0
break
case"minus":u=a2-t
break
case"half":u=a2/2
break
case"div":u=a9>1?a2/a9:0
break
case"frac":u=D.kz.h(0,a7.$1("f").toLowerCase())
u.toString
u=a2/u
break
case"was":u=t>a2?a2:0
break
default:u=t>a2&&D.eBR.j(0,t)?a2:0
break}if(u>0)return b2.$2(q,u)}b1=$.dAu().q(b4)
if(b1!=null){w=b1.b[4]
w.toString
w=A.dJ(A.di(w).a).length===0}else w=!1
if(w){w=b1.b
v=w[1]
v.toString
u=w[2]
u.toString
u=A.jh(v,u)
v=w[1]
v.toString
q=w[3]
q.toString
t=u-A.jh(v,q)
if(t>0){w=w[1]
w.toString
return b2.$2(w,t)}}w=A.Ea(b4)
return w==null?b4:w},
Yd(d){var w,v,u,t,s=B.H(x.V)
for(w=B.b("\\d+(?:\\.\\d+)?",!1,!1).ba(0,d),w=new B.dH(w.a,w.b,w.c),v=x.d;w.k();){u=w.d
t=(u==null?v.a(u):u).b[0]
t.toString
s.D(0,B.cG(t))}return s},
bWr(d,e){var w,v,u,t,s,r,q=$.wn
$.cVd=$.wn=!0
w=d+" "+e
v=A.DX(w)
u=A.anZ(v)
t=A.anZ(A.DX(d))
s=A.anZ(A.DX(e))
$.wn=q
$.cVd=!1
if(u!==v&&u!==t+" "+e)return!0
if(A.e3t(d,e))return!0
r=A.Yd(w)
return r.NS(A.Yd(t))&&r.NS(A.Yd(s))&&!r.NS(A.Yd(u))},
anY(d){var w=B.aZ(d,null)
if(w==null)w=D.dEh.h(0,d.toLowerCase())
return w==null?0:w},
jh(d,e){var w=A.bC(e),v=A.dJ(A.di(d).a),u=B.b("^\\D*\\d{3,4}\\D*$",!1,!1)
return u.b.test(e)&&v.length!==0&&w>C.c.gH(v).e.b*12?w/100:w},
e2K(d){return A.dJ(A.di(d).a).length!==0},
e2L(k9,l0,l1,l2,l3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7,g8,g9,h0,h1,h2,h3,h4,h5,h6,h7,h8,h9,i0,i1,i2,i3,i4,i5,i6,i7,i8,i9,j0,j1,j2,j3,j4,j5,j6,j7,j8,j9,k0,k1,k2,k3=null,k4="same again",k5="delete that",k6="swap them",k7=$.d_y().q(l2),k8=k7==null?k3:k7.b[1]
if(k8!=null){k7=C.b.c4(k8,B.b("\\s*,\\s*(?:and )?|\\s+and\\s+",!1,!1))
w=B.y(k7).i("n<1>")
v=B.w(new B.n(k7,new A.bVf(),w),w.i("u.E"))
if(v.length>1){u=B.c([],x.R)
for(k7=v.length,w=x.a,t=l1,s=0;s<v.length;v.length===k7||(0,B.p)(v),++s,t=q){r=l0.aT(C.j,"create a category "+v[s],l3)
q=B.w(t,w)
p=r.b
C.c.B(q,p)
C.c.B(u,p)}k9.bk=k9.aZ=k9.bh=""
return new B.I(t,u,F.aM)}}k7=B.c([],x.R)
for(w=J.aW(l1),q=w.gJ(l1);q.k();){p=q.gu()
if(p.e)o=!(p.x!=null&&p.w!=null)&&!p.at
else o=!1
if(o)k7.push(p)}n=new A.bVt(k9,l1)
m=$.dB0().q(l2)
l=m==null?k3:l0.qQ("move 1 to "+B.e(m.b[1]))
if(l!=null){q=w.aW(l1,new A.bVg())
k=B.aD(new B.n(q,new A.bVh(l),q.$ti.i("n<u.E>")))
if(k!=null){k7=m.b[2]
k7.toString
return n.$2(k,C.h.a5(A.bC(k7)*100))}}q=$.dzW()
if(q.b.test(l2)){j=B.aD(w.aW(l1,new A.bVj()))
if(j==null)return new B.I(l1,C.j,B.H(x.a))
j.e=!0
j.db=null
k9.bk=k9.aZ=k9.bh=""
return new B.I(l1,C.j,B.aJ([j],x.a))}i=B.aD(l1)
h=B.aD(k9.jz)
q=!1
if(i!=null)if(h!=null)if(i.e)if(h.e)if(w.gt(l1)===k9.jz.length)if(i.a===h.a){p=i.c
o=h.c
if(p!==o)if(o.length!==0){p=B.b("\\d",!0,!1)
o=k9.eH
if(!p.b.test(o)){q=$.dyI()
q=q.b.test(l2)}}}if(q){i.db=null
i.db=i.aS()
i.c=h.c
i.b=h.b
k9.bk=k9.aZ=k9.bh=""
return new B.I(l1,C.j,B.aJ([i],x.a))}g=B.aD(l1)
q=!1
if(g!=null){if(g.e)q=!(g.x!=null&&g.w!=null)
k=g}else k=k3
if(q){f=$.dA0().q(l2)
if(f==null)f=$.d_u().q(l2)
if(f!=null){q=k.a
p=f.b[1]
p.toString
p=Math.abs(q)>A.bC(p)*100
q=p}else q=!1
if(q)k9.bQ="minus "+B.e(f.b[1])
q=$.dBI().q(l2)
e=q==null?k3:q.b[1]
if(e!=null){q=$.dBW()
p=k.c
q=q.b.test(p)}else q=!1
if(q)k9.bQ="and water bill "+e}q=$.dyA().q(l2)
d=q==null?k3:q.b[1]
if(d!=null&&w.gaH(l1))k9.bQ="make it "+d
q=$.dBy()
if(q.b.test(l2)){q=B.aD(l1)
q=(q==null?k3:q.z)==null}else q=!1
if(q)k9.bQ="monthly"
a0=B.aD(l1)
q=!1
if(a0!=null){if(a0.e)q=!(a0.x!=null&&a0.w!=null)
k=a0}else k=k3
if(q){a1=$.dzq().q(l2)
q=$.dAQ().q(l2)
a2=q==null?k3:q.b[1]
q=$.dyu().q(l2)
a3=q==null?k3:q.b[1]
a4=A.di(l2).a
if(a4.length===1&&C.c.gU(a4).a===D.a_){q=C.c.gU(a4).e
if((q==null?0:q)>=100){q=C.c.gU(a4).e
q.toString
a5=q}else{q=C.c.gU(a4).d
a5=q}}else a5=0
a6=$.dyC().q(l2)
q=$.dz2().q(l2)
if(q==null)a7=k3
else{q=q.b[1]
a7=q==null?k3:q.toLowerCase()}q=$.dAC()
if(q.b.test(l2))k9.bQ="twice"
q=$.dAz()
if(q.b.test(l2))k9.bQ=k4
q=$.dB8().q(l2)
a8=q==null?k3:q.b[1]
if(a8!=null)k9.bQ="another "+a8
if(a1!=null){q=a1.b
p=q[1]
if(p==null){q=q[2]
q.toString}else q=p
a9=C.h.a5(A.bC(q)*100)
q=Math.abs(k.a)
if(a9<q)return n.$2(k,q+a9)}q=$.d_C().q(l2)
b0=q==null?k3:q.b[1]
if(b0!=null&&A.bC(b0)*100>Math.abs(k.a))k9.bQ="make it "+b0
q=$.dB6().q(l2)
b1=q==null?k3:q.b[1]
if(b1!=null&&k.a<0&&A.bC(b1)*100<Math.abs(k.a))k9.bQ="minus "+b1
q=$.dBr().q(l2)
b2=q==null?k3:q.b[1]
if(b2!=null)return n.$2(k,Math.abs(k.a)*A.iI(b2))
b3=$.dAX().q(l2)
if(b3!=null){k7=b3.b
w=k7[1]
w.toString
w=A.iI(w)
k7=k7[2]
k7.toString
a9=w*C.h.a5(A.bC(k7)*100)
return a9===Math.abs(k.a)?new B.I(l1,C.j,B.H(x.a)):n.$2(k,a9)}b4=$.dB2().q(l2)
q=!1
if(b4!=null){p=b4.b
o=p[2]
o.toString
if(A.d8B(l0,o)){q=p[2]
q.toString
q=!C.b.ad(q,"saving")}b5=b4}else b5=k3
if(q){q=b5.b
k9.bQ="another booking, "+B.e(q[2])+" "+B.e(q[1])}q=$.dBH().q(l2)
b6=q==null?k3:q.b[1]
if(b6!=null)k9.bQ="delete "+b6
q=$.dAk().q(l2)
b7=q==null?k3:q.b[1]
if(b7!=null){q=A.d8B(l0,b7)
b8=b7}else{b8=k3
q=!1}if(q)k9.bQ="put it under "+B.e(b8)
if(a2!=null&&A.bC(a2)*100<Math.abs(k.a))k9.bQ="make it "+a2
if(a3!=null&&A.bC(a3)*150<Math.abs(k.a)){n.$2(k,C.h.a5(A.bC(a3)*100))
k9.bQ="monthly"}q=!1
if(a6!=null)if(k.a>0){q=$.dzY()
p=k9.eH
q=q.b.test(p)&&!k9.nb}if(q){q=a6.b
k9.bQ=B.e(q[1])+" gave me "+B.e(q[2])}if(C.e.S(a5,100)!==0){q=Math.abs(k.a)
q=C.e.S(q,100)===0&&C.e.a7(a5,100)===C.e.a7(q,100)}else q=!1
if(q)k9.bQ="make it "+C.h.aq(a5/100,2)
q=$.dyG()
if(q.b.test(l2)&&w.gt(l1)>1&&k9.jz.length===0)k9.bQ="put it together"
q=$.dAG().q(l2)
b9=q==null?k3:q.b[1]
if(b9!=null&&C.b.bN(k.c.toLowerCase()," bill")){k.db=null
k.db=k.aS()
k.c=A.lf(b9)
return new B.I(l1,C.j,B.aJ([k],x.a))}if(!(a7!=null&&C.c.C(B.c(k.c.toLowerCase().split(" "),x.s),new A.bVk(a7)))){q=$.dzD()
q=q.b.test(l2)}else q=!0
if(q)return new B.I(l1,C.j,B.H(x.a))}c0=$.dBi().q(l2)
if(c0!=null)k9.bQ="scrap that, "+B.e(c0.b[1])
c1=$.d_w().q(l2)
if(c1!=null){q=c1.b
k9.bQ=B.e(q[2])+" of that was "+B.e(q[1])}q=!1
if(w.gt(l1)>1)if(k9.jz.length===0){q=$.d_D().q(l2)
q=(q==null?k3:q.b[1])!=null}if(q)k9.bQ="all "+B.e($.d_D().q(l2).b[1])
if(w.gaH(l1)){q=$.dyL()
q=q.b.test(l2)}else q=!1
if(q)return new B.I(l1,C.j,B.H(x.a))
q=$.dzO().q(l2)
c2=q==null?k3:q.b[1]
if(c2!=null&&w.gaH(l1))k9.bQ="no "+c2
q=$.dzf()
if(q.b.test(l2)){q=$.d_t()
p=k9.eH
q=!q.b.test(p)}else q=!1
if(q)k9.bQ=k5
q=$.dAU().q(l2)
c3=q==null?k3:q.b[1]
if(c3!=null){q=$.d_B()
p=k9.eH
q=q.b.test(p)}else q=!1
if(q)k9.bQ=c3+" percent off"
q=$.d_B()
if(q.b.test(l2))return new B.I(l1,C.j,B.H(x.a))
c4=B.aD(l1)
if(c4!=null&&c4.e&&c4.x!=null&&c4.w!=null){q=$.dAE().q(l2)
c5=q==null?k3:q.b[1]
if(c5!=null)return n.$2(c4,C.h.a5(A.bC(c5)*100))
q=$.dAZ().q(l2)
c6=q==null?k3:q.b[1]
if(c6!=null)return n.$2(c4,Math.abs(c4.a)+C.h.a5(A.bC(c6)*100))}if(k7.length===0)return k3
c7=C.c.gH(k7)
q=$.dz4()
if(q.b.test(l2)){q=B.c([],x.t)
for(p=B.b("\\d",!1,!1).ba(0,l2),p=new B.dH(p.a,p.b,p.c),o=x.d;p.k();){b5=p.d
c8=(b5==null?o.a(b5):b5).b[0]
c8.toString
q.push(B.as(c8,k3))}if(B.bn(q,0,x.S).aN(0,new A.bVl(q)))return new B.I(l1,C.j,B.H(x.a))}q=$.dBG()
if(q.b.test(l2)&&k7.length>1){k=k7[k7.length-2]
c9=Math.abs(k.a)-Math.abs(c7.a)
if(c9>0)return n.$2(k,c9)}q=$.dAF()
p=k9.eH
if(q.b.test(p)){q=$.cY1()
q=q.b.test(l2)}else q=!1
if(q)return new B.I(l1,C.j,B.H(x.a))
q=$.dCb().q(l2)
d0=q==null?k3:q.b[1]
if(d0!=null&&C.h.a5(A.bC(d0)*100)===Math.abs(c7.a))return new B.I(l1,C.j,B.H(x.a))
q=$.dB4().q(l2)
d1=q==null?k3:q.b[1]
if(d1!=null)k9.bQ="no it was "+d1
q=$.dyK().q(l2)
d2=q==null?k3:q.b[1]
if(d2!=null)k9.bQ="put that in a new category "+d2
d3=$.dzH().q(l2)
if(d3!=null)if(d3.b[1]==null){q=B.b("already",!1,!1)
q=q.b.test(l2)}else q=!0
else q=!1
if(q)k9.bQ=k5
d4=$.dBY().q(l2)
if(d4!=null){q=d4.b
d5=q[2]
if(d5==null){p=q[3]
p.toString
d5=p}d6=q[1]
if(d6==null){q=q[4]
q.toString
d6=q}if(A.bC(d5)*100<Math.abs(c7.a))k9.bQ=d5+" of that was "+d6}q=$.dzd().q(l2)
d7=q==null?k3:q.b[1]
if(d7!=null){q=B.b("\\b(?:back|return|refund)",!1,!1)
q=q.b.test(l2)}else q=!1
if(q)k9.bQ="minus "+d7
q=$.dyZ().q(l2)
d8=q==null?k3:q.b[1]
if(d8!=null){q=B.b("^(?:that|it|this|the last one)$",!1,!1)
k9.bQ=q.b.test(d8)?k5:"delete "+d8}if(c7===w.gH(l1))for(q=$.dA5(),s=0;s<31;++s){p=q[s]
d9=p.b
b5=p.a.q(l2)
if(b5==null)continue
q=b5.b
if(q.length-1>0){p=q[1]
p.toString}else p=""
p=B.fW(d9,"{1}",p,0)
if(q.length-1>1){q=q[2]
q.toString}else q=""
k9.bQ=B.fW(p,"{2}",q,0)
break}q=$.dzT().q(l2)
e0=q==null?k3:q.b[1]
if(!(C.c.C($.dyX(),new A.bVm(l2))&&l0.qQ(l2)==null))q=e0!=null&&C.h.a5(A.bC(e0)*100)===Math.abs(c7.a)
else q=!0
if(q)return new B.I(l1,C.j,B.H(x.a))
q=$.dzX()
if(!q.b.test(l2)){q=$.dC5()
if(q.b.test(l2)){q=$.dAR()
p=k9.eH
q=!q.b.test(p)}else q=!1}else q=!0
if(q)return new B.I(l1,C.j,B.H(x.a))
e1=$.dAa().q(l2)
e2=$.dBK().q(l2)
if(c7===w.gH(l1))q=(e1==null?e2:e1)!=null
else q=!1
if(q){if(e1!=null)e3=A.d8D(e1)
else{e2.toString
e3=1-A.d8D(e2)}if(e3>0&&e3<1)return n.$2(c7,C.h.a5(Math.abs(c7.a)*e3))}q=$.dAq().q(l2)
e4=q==null?k3:q.b[1]
if(e4!=null)k9.bQ="add a note "+e4
q=$.dBf()
if(q.b.test(l2))k9.bQ=k4
e5=new A.bVr(k7)
e6=$.dBz().q(l2)
e7=$.dzN().q(k9.eH)
q=!1
if(e6!=null)if(e7!=null){q=e6.b[1]
q.toString
q=C.h.a5(A.bC(q)*100)
p=e7.b[1]
p.toString
p=q*A.iI(p)===Math.abs(c7.a)
q=p}if(q)return new B.I(l1,C.j,B.H(x.a))
e8=$.dBq().q(l2)
if(e8!=null){q=e8.b[1]
q.toString
a9=C.h.a5(A.bC(q)*100)
if(a9>0&&a9<Math.abs(c7.a))return n.$2(c7,a9)}e9=$.d_v().q(l2)
if(e9!=null){q=e9.b[1]
q.toString
q=e5.$1(q)!=null}else q=!1
if(q)k9.bQ="delete "+B.e(e9.b[1])
f0=$.dzw().q(l2)
if(f0!=null){q=f0.b[1]
q.toString
q=e5.$1(q)!=null}else q=!1
if(q)return new B.I(l1,C.j,B.H(x.a))
f1=$.dz7().q(l2)
if(f1!=null){q=f1.b[1]
q.toString
f2=e5.$1(q)
if(f2!=null){f2.db=null
f2.db=f2.aS()
k7=f2.d
f2.d=B.ar(B.O(k7),B.X(k7),B.ag(k7)-1,0,0,0,0)
k9.bk=k9.aZ=k9.bh=""
return new B.I(l1,C.j,B.aJ([f2],x.a))}}f3=$.dAg().q(l2)
if(f3!=null){q=f3.b
p=q[1]
p.toString
k=e5.$1(p)
p=q[3]
p.toString
a9=C.h.a5(A.bC(p)*100)
if(k!=null){p=k.a
q=q[2]
q.toString
q=Math.abs(p)===C.h.a5(A.bC(q)*100)}else q=!1
if(q)return n.$2(k,a9)}f4=$.dBB().q(l2)
if(f4!=null){q=f4.b
p=q[2]
p.toString
f5=new B.n(k7,new A.bVn(C.h.a5(A.bC(p)*100)),x.i)
if(f5.gt(0)===1){k7=f5.gU(0)
q=q[1]
q.toString
return n.$2(k7,C.h.a5(A.bC(q)*100))}}f6=$.dC_().q(l2)
if(f6!=null){q=f6.b
p=q[1]
p.toString
k=e5.$1(p)
if(k!=null){k7=q[2]
k7.toString
return n.$2(k,C.h.a5(A.bC(k7)*100))}}f7=$.dBL().q(l2)
if(f7!=null){q=f7.b
p=q[2]
p.toString
k=e5.$1(p)
if(k!=null){k7=k.a
q=q[1]
q.toString
return n.$2(k,Math.abs(k7)+C.h.a5(A.bC(q)*100))}}if(k7.length===2){q=$.dC2()
q=q.b.test(l2)}else q=!1
if(q)k9.bQ=k6
f8=$.dze().q(l2)
if(f8!=null){q=f8.b[1]
q.toString
q=e5.$1(q)!=null
b5=f8}else{b5=k3
q=!1}if(q)k9.bQ="delete "+B.e(b5.b[1])
f9=$.dzc().q(l2)
q=!1
if(f9!=null){p=f9.b
o=p[1]
o.toString
if(e5.$1(o)!=null){q=p[2]
q.toString
q=A.dJ(A.di(q).a).length!==0}b5=f9}else b5=k3
if(q){q=b5.b
k9.bQ="delete "+B.e(q[1])+", "+B.e(q[2])}q=$.dC4().q(l2)
g0=q==null?k3:q.b[1]
q=c7.db
g1=q==null?k3:Math.abs(q.a)
if(g0!=null&&g1!=null&&C.h.a5(g1/2)===Math.abs(c7.a))return n.$2(c7,C.h.a5(g1/A.iI(g0)))
g2=B.a1(new B.n(k7,new A.bVo(),x.i))
if(g2!=null){q=$.dyw()
q=q.b.test(l2)}else q=!1
if(q){for(w=k7.length,s=0;s<w;++s){k=k7[s]
k.b=g2.b
k.f=g2.f
k.as=null
k.y=g2.y}k9.bk=k9.aZ=k9.bh=""
return new B.I(l1,C.j,B.bv(k7,x.a))}g3=$.dAe().q(l2)
if(g3!=null){q=g3.b
p=q[1]
p.toString
k=e5.$1(p)
if(k!=null){p=k.a
o=q[3]
o.toString
o=Math.abs(p)===C.h.a5(A.bC(o)*100)
p=o}else p=!1
if(p){k7=q[2]
k7.toString
return n.$2(k,C.h.a5(A.bC(k7)*100))}}g4=$.dAf().q(l2)
if(g4!=null){q=g4.b
p=q[1]
p.toString
g5=e5.$1(p)
if(g5!=null){k7=g5.a
q=q[2]
q.toString
return n.$2(g5,Math.abs(k7)+C.h.a5(A.bC(q)*100))}}g6=$.dBD().q(l2)
if(g6!=null){q=g6.b
p=q[2]
p.toString
g7=e5.$1(p)
p=q[4]
p.toString
g8=e5.$1(p)
if(g7!=null&&g8!=null&&g7!==g8){k7=q[1]
k7.toString
n.$2(g7,C.h.a5(A.bC(k7)*100))
q=q[3]
q.toString
n.$2(g8,C.h.a5(A.bC(q)*100))
return new B.I(l1,C.j,B.aJ([g7,g8],x.a))}}g9=$.dAc().q(l2)
if(g9!=null){q=g9.b
p=q[1]
p.toString
g7=e5.$1(p)
q=q[2]
q.toString
g8=e5.$1(q)
if(g7!=null&&g8!=null&&g7!==g8){k7=g7.a
n.$2(g7,Math.abs(g8.a))
n.$2(g8,Math.abs(k7))
return new B.I(l1,C.j,B.aJ([g7,g8],x.a))}}q=$.dBX().q(l2)
h0=q==null?k3:q.b[1]
if(h0!=null)if(k7.length===1&&e5.$1(h0)!=null)k9.bQ=k5
if(k7.length>1){h1=$.dAo().q(l2)
q=h1==null
h2=q?k3:h1.b[1]
if(h2==null)h2=q?k3:h1.b[2]
if(h2!=null&&e5.$1(h2)!=null)k9.bQ="delete "+h2
f=$.dzp().q(l2)
if(f!=null){q=f.b[1]
q.toString
q=e5.$1(q)!=null}else q=!1
if(q){q=f.b
k9.bQ="everything except "+B.e(q[1])+" was "+B.e(q[2])}h3=$.dzs().q(l2)
if(h3!=null&&C.c.gE(k7).c.length!==0)k9.bQ=(C.c.gE(k7).c+" and "+c7.c+" "+B.e(h3.b[1])).toLowerCase()}h4=$.dC1().q(l2)
if(h4!=null){q=h4.b
p=q[1]
p.toString
h5=e5.$1(p)
if(h5!=null){p=q[2]
p.toString
p=A.dJ(A.di(p).a).length!==0
k=h5}else{k=k3
p=!1}if(p){k.db=null
k.db=k.aS()
k7=q[2]
k7.toString
k.c=A.lf(k7)
k9.bk=k9.aZ=k9.bh=""
return new B.I(l1,C.j,B.aJ([k],x.a))}}b0=$.dA7().q(l2)
if(b0!=null){q=b0.b
p=q[1]
p.toString
g7=e5.$1(p)
q=q[2]
q.toString
g8=e5.$1(q)
if(g7!=null&&g8!=null&&g7!==g8&&g7.d.l(0,g8.d)){k7=g7.a
q=g8.a
w.V(l1,g8)
return n.$2(g7,Math.abs(k7)+Math.abs(q))}}h6=$.dBO().q(l2)
if(h6==null)h7=k3
else{q=h6.b
p=q[1]
if(p==null){q=q[2]
q.toString}else q=p
h7=e5.$1(q)}if(h7!=null)return n.$2(h7,Math.abs(h7.a)*2)
h8=$.dB5().q(l2)
if(h8==null)h9=k3
else{q=h8.b[1]
q.toString
h9=e5.$1(q)}if(h9!=null){h9.db=null
h9.db=h9.aS()
k7=h8.b[2]
k7.toString
h9.c=A.lf(k7)
k9.bk=k9.aZ=k9.bh=""
return new B.I(l1,C.j,B.aJ([h9],x.a))}if(c7===w.gH(l1)){i0=Math.abs(c7.a)
q=$.dCh()
if(q.b.test(l2)&&i0>=1000)return n.$2(c7,C.e.a7(i0,10))
q=$.dCg()
if(q.b.test(l2))return n.$2(c7,i0*10)
q=$.dC9()
if(q.b.test(l2))return n.$2(c7,i0*2)
q=$.dCd().q(l2)
d5=q==null?k3:q.b[1]
if(d5==null){q=$.dBp().q(l2)
d5=q==null?k3:q.b[1]}a9=d5==null?0:C.h.a5(A.bC(d5)*100)
if(a9>i0&&a9<=i0*2)return n.$2(c7,a9)}i1=$.dBZ().q(l2)
if(i1!=null){q=i1.b
p=q[1]
p.toString
p=e5.$1(p)
p=p==null?k3:Math.abs(p.a)
q=q[2]
q.toString
q=p===C.h.a5(A.bC(q)*100)}else q=!1
if(q)return new B.I(l1,C.j,B.H(x.a))
q=$.dAl()
if(q.b.test(l2)){c7.db=null
c7.db=c7.aS()
c7.y=null
c7.Q=!1
c7.b=c7.as=null
k9.bk=k9.aZ=k9.bh=""
return new B.I(l1,C.j,B.aJ([c7],x.a))}i2=$.dyz().q(l2)
if(i2!=null){q=x.X
l=B.a1(new B.n(new B.hY(w.jf(l1,new A.bVp(),x.T),q),new A.bVq(i2),q.i("n<u.E>")))
if(l!=null)k9.bQ=B.e(i2.b[1])+" in a new category "+l}q=$.dzC().q(l2)
i3=q==null?k3:q.b[1]
if(i3!=null){a9=C.h.a5(A.bC(i3)*100)
i0=Math.abs(c7.a)
if(a9>i0&&a9<=i0*3/2)return n.$2(c7,a9)}q=$.dyE().q(l2)
i4=q==null?k3:q.b[1]
if(i4!=null){q=$.d_t()
p=k9.eH
q=q.b.test(p)}else q=!1
if(q)k9.bQ="delete "+i4
q=$.dAH()
if(q.b.test(l2)){q=B.b("\\bhalf\\b",!1,!1)
p=k9.eH
q=q.b.test(p)}else q=!1
if(q)return new B.I(l1,C.j,B.H(x.a))
q=$.dzQ()
if(q.b.test(l2)&&k7.length>1)return new B.I(l1,C.j,B.H(x.a))
q=$.dA4().q(l2)
i5=q==null?k3:q.b[1]
if(i5!=null&&k7.length>1&&C.h.a5(A.bC(i5)*100)===C.c.co(k7,0,new A.bVi(),x.S))return new B.I(l1,C.j,B.H(x.a))
q=$.dyy().q(k9.eH)
i6=q==null?k3:q.b[1]
if(i6!=null){q=$.dyF()
q=q.b.test(l2)}else q=!1
if(q)k9.bQ=l2+" "+i6
q=$.dBE()
if(q.b.test(l2)&&k7.length>1)k9.bQ=k6
k7=$.dyT().q(l2)
d6=k7==null?k3:k7.b[1]
if(d6!=null&&!c7.Q&&c7.y==null&&!C.b.ad(d6.toLowerCase(),"a ")){c7.db=null
c7.db=c7.aS()
c7.c=A.lf(d6)
k9.bk=k9.aZ=k9.bh=""
return new B.I(l1,C.j,B.aJ([c7],x.a))}k7=$.dz5().q(l2)
i7=k7==null?k3:k7.b[1]
if(i7!=null)k9.bQ="that was "+(C.b.ad(i7,"the ")?"on ":"")+i7
k7=$.dz6()
if(k7.b.test(l2)){i8=c7.d
c7.db=null
c7.db=c7.aS()
c7.d=B.ar(B.O(i8),B.X(i8),B.ag(i8)-1,0,0,0,0)
k9.bk=k9.aZ=k9.bh=""
return new B.I(l1,C.j,B.aJ([c7],x.a))}k7=$.dAY().q(l2)
i9=k7==null?k3:k7.b[1]
if(i9!=null)return n.$2(c7,Math.abs(c7.a)+C.h.a5(A.bC(i9)*100))
k7=$.dAM().q(l2)
k7=k7==null?k3:k7.b[1]
j0=A.iI(k7==null?"":k7)
if(j0>1)return n.$2(c7,Math.abs(c7.a)*j0)
k7=$.dCa()
if(k7.b.test(l2))return new B.I(l1,C.j,B.H(x.a))
k7=$.dzg()
if(k7.b.test(l2))k9.bQ=k5
j1=$.dzZ().q(l2)
if(j1!=null){k7=j1.b
q=k7[1]
k9.bQ="minus "+B.e(q==null?k7[2]:q)}k7=$.dBj()
if(k7.b.test(l2))k9.bQ="start over"
k7=$.dAK().q(l2)
j2=k7==null?k3:k7.b[1]
if(j2!=null){a9=C.h.a5(A.bC(j2)*100)
i0=Math.abs(c7.a)
if(C.e.S(i0,100)===0&&a9>i0&&a9<i0+100)return n.$2(c7,a9)}j3=$.dBh().q(l2)
k7=j3==null
j4=k7?k3:j3.b[1]
if(j4==null)j4=k7?k3:j3.b[2]
if(j4!=null)k9.bQ="no it was "+j4
k7=$.dyv()
q=k9.eH
j5=k7.b.test(q)&&c7===w.gH(l1)?$.dBx().q(l2):k3
k7=$.dAS().q(l2)
if(k7==null)k7=j5
k7=k7==null?k3:k7.b[1]
j6=A.iI(k7==null?"":k7)
if(j6>1)return n.$2(c7,Math.abs(c7.a)*j6)
j7=$.dCc().q(l2)
if(j7!=null){k7=j7.b
w=k7[2]
if(w==null){k7=k7[3]
k7.toString}else k7=w
a9=C.h.a5(A.bC(k7)*100)
i0=Math.abs(c7.a)
if(a9>i0&&a9<i0*2)return n.$2(c7,a9)}j8=$.dAy().q(l2)
if(j8!=null){k7=j8.b
k9.bQ="plus "+B.e(k7[1])+" "+B.e(k7[2])}k7=$.dzr()
if(k7.b.test(l2)){a9=k9.qz
return a9>Math.abs(c7.a)?n.$2(c7,a9):new B.I(l1,C.j,B.H(x.a))}if(c7.z!=null){k7=$.dAB()
k7=k7.b.test(l2)}else k7=!1
if(k7)k9.bQ="not monthly"
if(c7.z==null)j9=k3
else{k7=$.dzA().q(l2)
j9=k7==null?k3:k7.b[1]}if(j9!=null)return n.$2(c7,C.h.a5(A.bC(j9)*100))
k7=$.dAm()
if(k7.b.test(l2))return new B.I(l1,C.j,B.H(x.a))
k7=$.dzl().q(l2)
if(k7==null)k0=k3
else{k7=k7.b[1]
k0=k7==null?k3:k7.toLowerCase()}if(k0!=null){switch(k0){case"third":k7=3
break
case"quarter":k7=4
break
default:k7=2
break}return n.$2(c7,C.h.a5(Math.abs(c7.a)/k7))}k7=$.dBc().q(l2)
k1=k7==null?k3:k7.b[1]
if(k1!=null&&A.dJ(A.di(k1).a).length!==0)k9.bQ=k1+" "+C.h.aq(Math.abs(c7.a)/100,2)
k2=$.dBd().q(l2)
if(k2!=null){k7=k2.b[1]
k7.toString
k7=A.dJ(A.di(k7).a).length!==0}else k7=!1
if(k7){a9=C.h.aq(Math.abs(c7.a)/100,2)
k7=k2.b
w=k7[1]
k7=k7[2]==null?a9:C.h.aq(A.bC(a9)/2,2)
k9.bQ=B.e(w)+" "+k7}return k3},
B(d){return B.b(d,!1,!1)},
iI(d){var w=B.aZ(d,null)
if(w==null)w=D.Wy.h(0,d.toLowerCase())
return w==null?0:w},
cV2(d,e,f){var w,v,u,t,s,r,q=d.length
if(q===0||q+e.length>200)return!1
q=$.dCM()
if(q.b.test(e)){q=$.dCT()
q=q.b.test(d)}else q=!1
if(q)return!1
q=$.dDM()
if(q.b.test(e)){w=$.wn
$.wn=!0
v=A.anZ(A.DX(d))
$.wn=w
q=!A.Yd(d).NS(A.Yd(v))}else q=!1
if(q)return!1
q=C.b.W(d)
u=C.b.W(e)
t=q+" # "+u
if(f){s=$.dCO()
s=s.b.test(t)}else s=!1
if(s)return!0
if(C.c.C($.dDG(),new A.bX5(t))&&!A.e31(d,e))return!0
if(A.e2P(q,u))return!0
q=B.b("^\\W*(?:(?:i|we|and|but|then|so)\\W+)*(?:gave|paid|pay|handed|(?:got )?(?:another )?\\D?\\d\\S*(?: \\w+)? off|got \\D?\\d\\S* )",!1,!1)
if(!q.b.test(e)&&A.bWr(d,e))return!0
q=$.pN()
if(!q.b.test(e))return!1
q=$.dDn().q(d)
r=q==null?null:q.b[1]
if(r!=null){q=B.b("\\b(?:and|other|today|back|third|second|fourth)\\b",!1,!1)
q=q.b.test(r)&&A.dJ(A.di(r).a).length!==0}else q=!1
return q},
e31(d,e){var w,v,u=$.dDH()
if(u.b.test(d)){u=B.b("[a-z] (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$",!1,!1)
u=!u.b.test(e)}else u=!0
if(u)return!1
w=A.dJ(A.di(d).a)
v=A.dJ(A.di(e).a)
return w.length!==0&&v.length!==0&&C.c.gE(C.c.gH(w).e.a)!==C.c.gE(C.c.gH(v).e.a)},
e3_(d,e,f,g,h){var w,v,u,t,s,r,q,p=C.b.F(h,B.b("\\btwice\\b",!1,!1),"2 times"),o=g.b,n=J.am(o)
if(n.gt(o)===1){w=$.d_K()
w=w.b.test(p)}else w=!1
if(w)d.bK=p
w=g.a
v=J.am(w)
if(v.gt(w)===f.length){u=$.dDP()
u=u.b.test(h)}else u=!1
if(u){u=B.bn(w,0,x.a)
t=B.G(u)
d.kG=new B.eg(new B.n(u,new A.bXe(f),t.i("n<u.E>")),new A.bXf(),t.i("eg<u.E,l>")).co(0,-1,new A.bXg(),x.S)}u=!1
if(n.ga2(o)){t=g.c
if(t.gt(t)===1){t=$.a2A()
if(t.b.test(h)){u=$.pN()
u=!u.b.test(h)}}}if(u)d.vv=v.bC(w,g.c.gU(0))
if(n.gt(o)===1){o=$.dCF()
o=o.b.test(h)}else o=!1
if(o)d.qw=!0
s=d.oe
d.oe=""
if(s.length!==0){d.qx=s
return}o=!0
if(f.length!==0)if(!d.fs)if(v.gt(w)===f.length){n=$.dDS()
if(!n.b.test(h)){o=$.awP()
o=o.b.test(h)||!e.eW(h)}}if(o)return
o=B.c([],x.t)
for(n=B.bn(w,0,x.a),u=J.a_(n.a),n=n.b,t=new B.bY(u,n);t.k();){r=t.c
r=r>=0?new B.d(n+r,u.gu()):B.a2(B.b_())
q=r.a
if(!A.AV(r.b,f[q]))o.push(q)}n=o.length
if(n>1)return
n=n!==0&&f[C.c.gU(o)].c.length!==0&&v.h(w,C.c.gU(o)).c!==f[C.c.gU(o)].c&&v.h(w,C.c.gU(o)).a===f[C.c.gU(o)].a
d.iW=n
if(o.length!==0&&!n)return
d.qx=h
d.mt=f},
e2X(d,e,f){var w,v,u,t,s,r,q,p,o,n,m=null,l=d.e8.length===0?m:$.dDR().q(f)
if(l!=null){w=l.b
d.bQ=B.e(w[1])+"."+B.e(w[2])}w=$.a2A()
if(w.b.test(f))return!1
v=$.dCA().q(f)
u=$.dCz().q(f)
w=v==null
t=w?m:v.b[1]
if(t==null)t=u==null?m:u.b[2]
if(t!=null){w=w?m:v.b[2]
if(w==null){w=u.b[1]
w.toString}s=A.cS7(e,w)
if(s.length<2)return!1
w=B.c([],x.s)
for(r=s.length,q=t+" ",p=0;p<s.length;s.length===r||(0,B.p)(s),++p)w.push(q+s[p])
d.e8=w
d.bk=d.aZ=d.bh=""
return!0}w=$.d_E().q(f)
o=w==null?m:w.b[1]
if(o==null||!e.eW(o))return!1
n=C.b.F(d.bh,". ","")
if(d.e8.length===0&&n.length===0)return!1
w=B.c([],x.s)
r=d.e8
if(r.length===0)w.push(n)
else C.c.B(w,r)
w.push(o)
s=A.cS7(e,C.c.aa(w," and "))
if(s.length<2)return!1
d.e8=s
d.bk=d.aZ=d.bh=""
return!0},
DY(d,e){var w,v=A.di(e).a,u=B.a1(new B.n(v,new A.bWv(),B.y(v).i("n<1>")))
if(u==null)return 0
if(u.f)return u.d
w=u.e
if(w==null)w=0
if(w>99){v=Math.abs(d.a)
v=Math.abs(w-v)<Math.abs(w*100-v)}else v=!1
return v?w:w*100},
e2S(d5,d6,d7,d8,d9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3=null,d4=$.dCN().q(d8)
if((d4==null?d3:d4.b[5])!=null){w=new A.bWR()
v=d4.b
u=v[1]
u.toString
u=w.$1(u)
t=v[3]
t.toString
s=u-w.$1(t)
if(s>0){d5.bQ=B.e(v[5])+" "+C.h.aq(s,2)
return d3}}r=d5.vu
q=d5.tm
p=d5.tn
d5.vu=null
d5.tm=!1
d5.tn=""
w=J.aW(d7)
o=B.aD(w.aW(d7,new A.bWy()))
if(o==null)return d3
if(r!=null&&r.a<w.gt(d7)){v=$.dDc()
if(v.b.test(d8)){n=w.h(d7,r.a)
n.bq(r.b)
d5.bk=d5.aZ=d5.bh=""
return new B.I(d7,C.j,B.aJ([n],x.a))}v=$.dE1()
if(v.b.test(d8))return new B.I(d7,C.j,B.H(x.a))}m=$.dE2().q(d8)
if(m==null)m=$.dDJ().q(d8)
l=$.dD2().q(d8)
k=m==null?l:m
if(k!=null){j=Math.abs(o.a)
v=k.b[1]
v.toString
s=A.DY(o,v)
if(s===j)return new B.I(d7,C.j,B.H(x.a))
if(s>0&&Math.abs(s-j)*2<=j){if(l!=null)d5.vu=new B.d(w.bC(d7,o),j)
o.db=null
o.db=o.aS()
o.bq(s)
d5.bk=d5.aZ=d5.bh=""
return new B.I(d7,C.j,B.aJ([o],x.a))}}if(q){v=$.dCQ()
v=v.b.test(d8)}else v=!1
if(v){d5.tm=!0
return new B.I(d7,C.j,B.H(x.a))}i=$.dCV().q(d8)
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
s=A.DY(o,v)}v=B.b("\\b(?:them|him|her|with|over|handed)\\b",!1,!1)
g=v.b.test(d8)
v=o.a
u=g?1:1.35
if(s>Math.abs(v)*u&&C.e.S(s,500)===0){d5.tm=!0
d5.qz=s
d5.bk=d5.aZ=d5.bh=""
return new B.I(d7,C.j,B.H(x.a))}}f=d5.lH
v=!1
if(f!=null)if(d5.fB.length!==0)if(f<w.gt(d7))if(C.c.aN(d5.fB,new A.bWz(d7))){v=$.d_L()
v=v.b.test(d8)}if(v){n=w.h(d7,f)
v=B.c([],x.R)
for(u=d5.fB,t=u.length,e=0;e<u.length;u.length===t||(0,B.p)(u),++e)v.push(w.h(d7,u[e]))
n.bq(C.c.co(v,Math.abs(n.a),new A.bWA(),x.S))
for(w=v.length,e=0;e<w;++e){d=v[e]
d.db=null
d.e=!1}d5.fB=B.c([],x.t)
d5.lH=null
d5.nb=!1
d5.bk=d5.aZ=d5.bh=""
w=B.aJ([n],x.a)
w.B(0,v)
return new B.I(d7,C.j,w)}a0=d5.vv
a1=d5.mu
a2=d5.kH
d5.vv=-1
d5.mu=!1
d5.kH=""
a3=$.dD8().q(d8)
if(a3!=null&&o===w.gH(d7)&&o.c.toLowerCase()===a3.b[1].toLowerCase()){v=a3.b[2]
v.toString
s=A.DY(o,v)
j=Math.abs(o.a)
if(s!==j&&Math.abs(s-j)*5<=j){o.db=null
o.db=o.aS()
o.bq(s)
d5.bk=d5.aZ=d5.bh=""
return new B.I(d7,C.j,B.aJ([o],x.a))}}a4=d5.ee
d5.ee=""
if(a4.length!==0){s=$.cQu().q(d8)
if(s!=null){v=s.b[1]
v.toString
v=A.DY(o,v)<Math.abs(o.a)}else v=!1
if(v){d5.bk=d5.aZ=d5.bh=""
d5.bQ=B.e(s.b[1])+" of that was "+a4
return d3}}v=$.dDV().q(d8)
a5=v==null?d3:v.b[1]
if(a5!=null&&d6.eW(a5)){d5.ee=a5
return new B.I(d7,C.j,B.H(x.a))}a6=d5.bK
d5.bK=""
a7=a6.length===0?d3:$.dDb().q(d8)
if(a7!=null){v=$.d_K().q(a6).b
u=v.index
v=v[1].length
t=a7.b[1]
t.toString
a8=C.b.di(a6,u,u+v,t)
s=E.oP(d6.aT(C.j,a8,d9).b)
if(s!=null){o.db=null
o.db=o.aS()
o.bq(Math.abs(s.a))
d5.bK=a8
d5.bk=d5.aZ=d5.bh=""
return new B.I(d7,C.j,B.aJ([o],x.a))}}a9=$.dCu().q(d8)
if(a9!=null){v=a9.b
u=v[2]
u.toString
b0=d6.vg(u,"")
b1=v[1].toLowerCase()
if(b0!=null&&w.C(d7,new A.bWJ(b1))){v=B.c([],x.R)
for(w=w.gJ(d7);w.k();){u=w.gu()
if(u.e)t=!(u.x!=null&&u.w!=null)&&!u.at&&u.c.toLowerCase()!==b1
else t=!1
if(t)v.push(u)}for(w=v.length,e=0;e<v.length;v.length===w||(0,B.p)(v),++e){n=v[e]
n.db=null
n.db=n.aS()
n.b=b0
n.y=null
n.f=n.Q=!1
n.as=null}d5.bk=d5.aZ=d5.bh=""
return new B.I(d7,C.j,B.bv(v,x.a))}}v=$.dCx()
if(v.b.test(d8)){d5.mu=!0
return new B.I(d7,C.j,B.H(x.a))}if(a1){v=$.dDk()
v=v.b.test(d8)}else v=!1
if(v)return new B.I(d7,C.j,B.H(x.a))
b2=$.dCi().q(d8)
if(b2!=null){v=b2.b[1]
v.toString
s=A.DY(o,v)
b3=Math.abs(o.a)
if(s>0&&s<b3&&C.e.S(b3,s)===0&&C.e.f3(b3,s)<32)return new B.I(d7,C.j,B.H(x.a))}b4=$.dDT().q(d8)
if(b4!=null)d5.bQ="rounded up to "+B.e(b4.b[1])
b5=new A.bWw(d7)
b6=new A.bWx(d5,d7)
if(a0<0||a0>=w.gt(d7))b7=d3
else{v=$.dCo().q(d8)
b7=v==null?d3:v.b[1]}if(b7!=null){v=B.a1(d6.aT(C.j,"lunch 1 "+b7,d9).b)
b8=v==null?d3:v.d
if(b8!=null)return b6.$2(B.c([w.h(d7,a0)],x.R),new A.bWK(b8))}b9=$.dD4().q(d8)
if(b9!=null){c0=w.aW(d7,new A.bWL()).gt(0)
if(c0!==2)v=c0>2&&b9.b[1]!=="two"
else v=!0
if(v){d5.bk=d5.aZ=d5.bh=""
return d6.aT(d7,"put them together",d9)}}v=p.length!==0
if(v){c1=$.dDu().q(d8)
if(c1==null)b0=d3
else{u=c1.b[2]
u.toString
b0=d6.vg(C.b.F(u,B.b("^ (?:in|into|under|to) (?:the )?",!1,!1),""),"")}if(b0!=null)return b6.$2(b5.$1(p),new A.bWM(b0))
u=$.d_F()
if(u.b.test(d8))return b6.$2(b5.$1(p),new A.bWN())}u=$.dDB()
if(u.b.test(d8)){if(v)c2=b5.$1(p)
else{v=d5.nc
if(v.length===0){v=B.c([],x.R)
c2=v}else{v=A.d8H(v)
u=B.y(v).i("jS<1,aM>")
v=B.w(new B.jS(v,b5,u),u.i("u.E"))
c2=v}}if(J.aE(c2)!==0){d5.nc=""
return b6.$2(c2,new A.bWO())}}v=$.a2A()
u=!1
if(!v.b.test(d8)){v=$.dCL()
if(v.b.test(d8)){v=$.dDl()
if(!v.b.test(d8))if(d6.eW(d8)){v=$.dDN()
v=v.b.test(d8)}else v=!0
else v=u}else v=u}else v=u
if(v)return new B.I(d7,C.j,B.H(x.a))
c3=d5.e1
d5.e1=!1
if(c3){v=$.pN()
v=v.b.test(d8)}else v=!1
if(v){s=$.cQu().q(d8)
if(s!=null){v=s.b[1]
v.toString
c0=A.DY(o,v)
if(c0>0)return b6.$2(B.c([o],x.R),new A.bWP(c0))}}v=$.dDW()
if(v.b.test(d8)){d5.e1=!0
return new B.I(d7,C.j,B.H(x.a))}c4=new A.bWS()
v=o.db
j=v==null?d3:Math.abs(v.a)
v=$.dCE().b
if(v.test(d8)&&j!=null&&j!==Math.abs(o.a)&&J.q(c4.$1(j),c4.$1(Math.abs(o.a))))return new B.I(d7,C.j,B.H(x.a))
if(v.test(d8)){d5.e1=!0
c0=Math.abs(o.a)
f=C.e.a7(c0,100)
if(f<11||f>99||C.e.S(f,10)===0||C.e.S(f,11)===0)return new B.I(d7,C.j,B.H(x.a))
return b6.$2(B.c([o],x.R),new A.bWQ(f,c0))}v=$.dCs()
if(v.b.test(d8))return b6.$2(B.c([o],x.R),new A.bWB())
c5=$.dDd().q(d8)
if(c5!=null){v=c5.b[1]
v.toString
v=d6.vg(v,"")==o.b}else v=!1
if(v){v=c5.b[2]
v.toString
b0=d6.vg(v,"")
v=b0==null
if(!v&&b0!==o.b)return b6.$2(B.c([o],x.R),new A.bWC(b0))
if(v)return b6.$2(B.c([o],x.R),new A.bWD(c5))}v=$.dDp()
if(v.b.test(d8)){v=B.c([],x.R)
for(w=w.gJ(d7);w.k();){u=w.gu()
if(u.e)t=!(u.x!=null&&u.w!=null)&&!u.at
else t=!1
if(t)v.push(u)}return b6.$2(v,new A.bWE())}c6=$.dDC().q(d8)
v=B.c([],x.R)
for(u=w.gJ(d7);u.k();){t=u.gu()
if(t.e)c7=!(t.x!=null&&t.w!=null)&&!t.at
else c7=!1
if(c7)v.push(t)}u=!1
if(c6!=null)if(v.length===2)if(C.c.aN(v,new A.bWF())){u=v[0]
t=u.c
c7=v[1]
u=t!==c7.c&&Math.abs(u.a)!==Math.abs(c7.a)}if(u){u=v[0].a
t=v[1].a
c7=c6.b
n=v[Math.abs(u)>Math.abs(t)===(c7[1]!=null)?0:1]
d8=C.b.di(d8,c7.index,c6.gbr(),"the "+n.c)
d5.bQ=d8}c8=$.dDY().q(d8)
if(c8!=null){n=B.aD(w.aW(d7,new A.bWG(c8)))
if(n!=null){d8=C.b.di(d8,c8.b.index,c8.gbr(),"the "+n.c)
d5.bQ=d8}}v=$.dCK().q(d8)
if(v==null)c9=d3
else{v=v.b[1]
c9=v==null?d3:v.toLowerCase()}if(c9!=null){d0=w.du(d7,new A.bWH(c9))
v=B.c([],x.s)
u=w.dQ(d7,d0<0?w.gt(d7):d0)
t=u.$ti
u=new B.b2(u,u.gt(0),t.i("b2<aN.E>"))
t=t.i("aN.E")
while(u.k()){c7=u.d
if(c7==null)c7=t.a(c7)
if(c7.e&&c7.c.length!==0)v.push(c7.c)}if(v.length===1)d5.tn=C.c.gU(v).toLowerCase()
if(v.length>1)d5.nc=C.c.aa(v," and ")
if(v.length!==0)return new B.I(d7,C.j,B.H(x.a))}d1=w.gt(d7)<2?d3:$.dDj().q(d8)
if(d1!=null){w=d1.b[1]
w.toString
d5.kH=w
return new B.I(d7,C.j,B.H(x.a))}v=$.dDi().q(d8)
if(v==null)d2=d3
else{v=v.b[1]
d2=v==null?d3:v.toLowerCase()}if(d2!=null&&w.C(d7,new A.bWI(d2))){if(a2.length!==0){d5.bQ="the "+d2+" "+a2
return d3}d5.tn=d2}return d3},
e30(c6,c7,c8,c9,d0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4=null,c5=$.dDa()
if(c5.b.test(c9))c6.bQ="new category"
w=A.e2L(c6,c7,c8,c9,d0)
if(w!=null)return w
c5=x.R
v=B.c([],c5)
for(u=J.aW(c8),t=u.gJ(c8);t.k();){s=t.gu()
if(s.e)r=!(s.x!=null&&s.w!=null)&&!s.at
else r=!1
if(r)v.push(s)}q=new A.bXj(v)
if(v.length!==0){p=$.dCS().q(c9)
if(p!=null){t=p.b
s=t[1]
o=("all "+B.e(s==null?t[2]:s)).toLowerCase()}else{t=$.dCR().q(c9)
if(t==null)o=c4
else{t=t.b[1]
t=t==null?c4:t.toLowerCase()
o=t}}if(o!=null){n=o==="both"?2:A.iI(C.c.gH(o.split(" ")))
m=n===0?v:B.bj(v,v.length-n,c4,x.a)
if(n<=v.length&&J.aE(m)>1){for(c5=J.a_(m);c5.k();){v=c5.gu()
v.db=null
v.db=v.aS()
u=v.a
t=Math.abs(C.h.a5(Math.abs(u)/2))
v.a=u<0?-t:t}c6.bk=c6.aZ=c6.bh=""
return new B.I(c8,C.j,B.bv(m,x.a))}}l=$.dCy().q(c9)
t=l==null
k=t?c4:l.b[1]
if(k==null)k=t?c4:l.b[2]
if(k!=null&&q.$1(k))c6.bQ=k+" was "+B.e(l.b[3])
t=$.dCY().q(c9)
j=t==null?c4:t.b[1]
if(j!=null)c6.bQ="that was "+C.c.gH(j.split(" "))+"'s treat"
i=$.dDg().q(c9)
if(i!=null){t=i.b
s=t[1]
s.toString
if(q.$1(s))c6.bQ="delete "+B.e(t[1])
else{s=B.b("^(?:it|that|this)$",!1,!1)
r=t[1]
r.toString
if(s.b.test(r))c6.bQ="that was "+B.e(t[2])+"'s treat"}}h=$.dD3().q(c9)
if(h!=null){t=h.b[2]
t.toString
t=q.$1(t)}else t=!1
if(t){t=h.b
c6.bQ="I meant "+B.e(t[1])+" instead of "+B.e(t[2])}t=$.dD1().q(c9)
g=t==null?c4:t.b[1]
if(g!=null)c6.bQ="no it was "+g
f=$.dDq().q(c9)
t=f==null
e=t?c4:f.b[1]
if(e==null)e=t?c4:f.b[2]
if(e!=null&&q.$1(e))c6.bQ="delete "+e
t=$.dCp().q(c9)
d=t==null?c4:t.b[1]
t=$.dDy().q(c6.eH)
a0=t==null?c4:t.b[1]
if(d!=null&&a0!=null)c6.bQ=a0+" "+d
a1=C.c.gH(v)
a2=$.dDE().q(c9)
if(a2!=null&&a1===u.gH(c8)){v=a2.b[1]
v.toString
a3=A.DY(a1,v)
a4=Math.abs(a1.a)
if(a4>0&&a3>a4&&C.e.S(a3,a4)===0&&a3<=a4*6){a1.db=null
a1.db=a1.aS()
a1.bq(a3)
c6.bk=c6.aZ=c6.bh=""
return new B.I(c8,C.j,B.aJ([a1],x.a))}}}a5=B.aD(c8)
v=!1
if(a5!=null)if(a5.e)if(a5.at)if(a5.y!=null){v=$.dD7()
v=v.b.test(c9)}if(v){a1=E.oP(c7.aT(C.j,c9,d0).b)
if(a1!=null)v=!(a1.x!=null&&a1.w!=null)&&a1.b==null&&a1.y==null&&a1.c.length!==0
else v=!1
if(v){a1.y=a5.y
c6.bk=c6.aZ=c6.bh=""
v=B.w(u.fH(c8,u.gt(c8)-1),x.a)
v.push(a1)
return new B.I(v,B.c([a1],c5),F.aM)}}if(u.ga2(c8)){v=$.d_N()
v=v.b.test(c9)}else v=!1
if(v)return new B.I(c8,C.j,B.H(x.a))
v=$.d_N().q(c9)
if(v==null)a6=c4
else{v=v.b[1]
a6=v==null?c4:v.toLowerCase()}if(a6!=null&&u.C(c8,new A.bXh(a6)))c6.bQ="delete "+a6
a7=c6.qy
c6.qy=-1
v=!1
if(a7>=0)if(a7<u.gt(c8)){v=$.pN()
v=v.b.test(c9)}if(v){a1=u.h(c8,a7)
a3=c7.aT(C.j,"lunch "+c9,d0).b
v=J.am(a3)
if(v.gt(a3)===1){a1.bq(Math.abs(v.gU(a3).a))
c6.bk=c6.aZ=c6.bh=""
return new B.I(c8,C.j,B.aJ([a1],x.a))}}a8=$.dDO().q(c9)
if(a8!=null)c6.bQ="the "+B.e(a8.b[1])+" one is wrong"
a9=$.dCv().q(c9)
if(a9!=null){v=a9.b
if(v[4]==null){t=v[3]
t.toString
b0=t}else{t=v[3]
t.toString
t=B.dc(t)
b0=C.h.aq((t==null?0:t)/100,2)}t=B.b("increase|raise",!1,!1)
s=v[1]
s.toString
if(t.b.test(s)){v=v[2]
if(v==null)v="that"
v="add "+b0+" to "+v}else{v=v[2]
if(v==null)v="that"
v="take "+b0+" off "+v}c6.bQ=v}b1=c6.lJ
c6.lJ=D.Oc
v=$.dDX()
if(v.b.test(c9)){v=B.c([],x.u)
for(t=u.gJ(c8);t.k();)v.push(t.gu().e)
c6.lJ=v}v=$.dCt().q(c9)
if(v==null)b2=c4
else{v=v.b[1]
b2=v==null?c4:v.toLowerCase()}if(b1.length===u.gt(c8)&&b2!=null){v=x.a
t=B.H(v)
for(v=B.bn(c8,0,v),s=J.a_(v.a),v=v.b,r=new B.bY(s,v);r.k();){b3=r.c
b3=b3>=0?new B.d(v+b3,s.gu()):B.a2(B.b_())
a1=b3.b
if(b1[b3.a]&&!a1.e&&a1.c.toLowerCase()===b2)t.D(0,a1)}for(v=B.c7(t,t.r,t.$ti.c),s=v.$ti.c;v.k();){r=v.d
if(r==null)r=s.a(r)
r.e=!0
r.db=null}if(t.a!==0){c6.bk=c6.aZ=c6.bh=""
return new B.I(c8,C.j,t)}}b4=B.aD(u.aW(c8,new A.bXi()))
v=$.dDz().q(c9)
if(v==null)v=$.dCD().q(c9)
b5=v==null?c4:v.b[1]
b6=$.dCU().q(c9)
v=b4==null
if(!v&&b6!=null){t=b6.b
s=t[1]
s.toString
b7=c7.vg(s,"")
s=t[2]
s.toString
b8=c7.vg(s,"")
s=b7==null
if(!((!s||b8!=null)&&b7!=b8)){r=!1
if(s)if(b8==null){b3=t[1]
b3.toString
if(c7.eW(b3)){r=t[2]
r.toString
r=c7.eW(r)}}}else r=!0
if(r){o=Math.abs(b4.a)
b9=C.e.a7(o,2)
c0=b4.aS()
c0.db=null
c0.bq(b9)
v=b8==null
if(v){u=t[2]
u.toString
u=A.lf(u)}else u=""
c0.c=u
if(v)c0.b=null
else c0.fz(b8)
b4.db=null
b4.db=b4.aS()
b4.bq(o-b9)
if(s){b4.b=null
v=t[1]
v.toString
b4.c=A.lf(v)}else b4.fz(b7)
c6.bk=c6.aZ=c6.bh=""
v=x.a
u=B.w(c8,v)
u.push(c0)
return new B.I(u,B.c([c0],c5),B.aJ([b4],v))}}t=b5==null
if(t){s=$.dCm().q(c9)
c1=s==null?c4:s.b[1]}else c1=b5
if(c1!=null)v=!t&&v
else v=!0
if(v)return c4
v=B.a1(c7.aT(C.j,"lunch 1 on "+c1,d0).b)
c2=v==null?c4:v.d
if(c2==null)return c4
if(!t){a1=b4.aS()
a1.db=null
a1.d=c2
c6.bk=c6.aZ=c6.bh=""
c6.qy=u.gt(c8)
v=x.a
u=B.w(c8,v)
u.push(a1)
return new B.I(u,B.c([a1],c5),B.H(v))}c5=B.c([],c5)
for(v=u.gJ(c8);v.k();){u=v.gu()
if(u.e){t=u.d
t=B.O(t)===B.O(c2)&&B.X(t)===B.X(c2)&&B.ag(t)===B.ag(c2)}else t=!1
if(t)c5.push(u)}for(v=c5.length,c3=0;c3<c5.length;c5.length===v||(0,B.p)(c5),++c3){a1=c5[c3]
a1.db=null
a1.db=a1.aS()
a1.e=!1}c6.bk=c6.aZ=c6.bh=""
return new B.I(c8,C.j,B.bv(c5,x.a))},
e2Z(d,a0,a1,a2,a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null
d.bQ=C.b.A(a2,B.b("\\b(delete|remove) (?:all|everything) (?:but|apart from|besides)\\b",!1,!1),new A.bXa())
w=$.dCr()
if(w.b.test(a2)){w=$.d_L()
w=!w.b.test(a2)}else w=!1
if(!w)if(J.dn(a1)){w=$.dCq()
w=w.b.test(a2)}else w=!1
else w=!0
if(w)return new B.I(a1,C.j,B.H(x.a))
w=$.cPJ()
if(w.b.test(a2))return d.e8.length===0?e:new B.I(a1,C.j,B.H(x.a))
w=J.aW(a1)
v=!1
if(w.C(a1,new A.bXb())){u=B.b("[$\xa3\u20ac]",!1,!1)
if(!u.b.test(a2)){u=$.dCw()
if(u.b.test(a2)){v=B.b("\\bfloor\\W*$",!1,!1)
v=v.b.test(a2)||!C.c.C(A.dJ(A.di(a2).a),new A.bXc())}}}if(v)return new B.I(a1,C.j,B.H(x.a))
t=A.e2S(d,a0,a1,a2,a3)
if(t!=null)return t
a2=d.bQ
s=d.lj
d.lj=""
if(s.length!==0){v=B.b("^\\W*[a-z]",!1,!1)
v=v.b.test(a2)}else v=!1
if(v){d.bQ="of that "+s+" "+a2
return e}r=$.dCG().q(a2)
if(r!=null){w=r.b
v=w[2]
v.toString
d.lj=v
w=w[1]
w.toString
d.bQ=w
return e}if(A.e2X(d,a0,a2))return new B.I(a1,C.j,B.H(x.a))
q=A.e30(d,a0,a1,a2,a3)
if(q!=null)return q
p=d.ne
v=$.dCH()
d.ne=v.b.test(a2)
if(p){v=$.dDh()
v=v.b.test(a2)}else v=!1
if(v)return new B.I(a1,C.j,B.H(x.a))
v=w.aW(a1,new A.bXd())
o=B.w(v,v.$ti.i("u.E"))
n=B.aD(o)
m=d.dV
v=$.dCC()
d.dV=v.b.test(a2)
l=d.of
v=$.dCl().q(a2)
v=v==null?e:v.b[1]
d.of=v==null?"":v
k=d.kG
d.kG=-1
j=$.dDm().q(a2)
if(j!=null&&k>=0&&k<w.gt(a1)){i=w.h(a1,k)
h=Math.abs(i.a)
switch(j.b[1].toLowerCase()){case"third":w=3
break
case"quarter":w=4
break
default:w=2
break}i.e=!0
i.db=null
i.bq(h-C.h.a5(h/w))
d.bk=d.aZ=d.bh=""
return new B.I(a1,C.j,B.aJ([i],x.a))}w=n!=null
if(w){g=l.length===0?e:$.dCk().q(a2)
if(g!=null)d.bQ="no, "+B.e(g.b[1])+" "+l+" ago"
v=$.dE0()
if(!v.b.test(a2)){v=$.dDA()
v=v.b.test(a2)}else v=!0
if(v){d.bk=d.aZ=d.bh=""
return new B.I(a1,C.j,B.H(x.a))}v=$.dE_()
if(v.b.test(a2))d.bQ="add a note"
f=m?$.dCB().q(a2):e
if(f!=null)d.bQ="no, on the "+B.e(f.b[1])}v=A.e2W(d,a0,a1,a2,a3)
if(v==null)v=A.e2T(d,a0,a1,a2,a3)
if(v==null)v=A.e2R(d,a0,a1,o,a2,a3)
if(v==null)v=A.e2U(d,a0,a1,a2,a3)
if(v==null){if(w)w=n.x!=null&&n.w!=null
else w=!0
w=w?e:A.e2V(d,a0,a1,n,a2,a3)}else w=v
return w},
e2T(d,e,a0,a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=null,f=d.kg
d.kg=null
w=d.qx
d.qx=""
v=$.dDx()
if(v.b.test(a1)){d.kg=D.dYB
d.bk=d.aZ=d.bh=""
return new B.I(a0,C.j,B.H(x.a))}v=J.am(a0)
if(v.ga2(a0)&&f==null)return g
u=f!=null
if(u){t=$.dDZ()
t=t.b.test(a1)}else t=!1
if(t){d.kg=f
return new B.I(a0,C.j,B.H(x.a))}if(u){s=f.a
w=f.b
v=$.d_G()
if(v.b.test(a1)){v=e.aT(C.j,w+" "+a1+" "+s,a2).b
if(J.dg(v)){d.bk=d.aZ=d.bh=""
u=x.a
t=B.w(a0,u)
C.c.B(t,v)
return new B.I(t,v,B.H(u))}return g}v=$.cQt().q(a1)
r=v==null?g:v.b[1]
if(r==null)r=a1
v=$.cY_()
u=!0
if(!v.b.test("and "+r)){v=$.d_H()
if(!v.b.test(r)){v=B.b("^\\W*on the (?:\\d+(?:st|nd|rd|th)|first|second|third|fourth|fifth|tenth|fifteenth|twentieth|last(?: day)?)\\W*$",!1,!1)
v=v.b.test(r)}else v=u}else v=u
if(v){d.kg=new B.d(s+" "+r,w)
return new B.I(a0,C.j,B.H(x.a))}v=$.d_M().q(r)
q=v==null?g:v.b[1]
if(q==null)q=C.b.F(r,B.b("^\\W*(?:(?:i|we) )?(?:(?:was|were|went) )?(?:(?:at|to|in) )?(?:the )?",!1,!1),"")
if(e.eW(q)){d.kg=new B.d(s,q)
return new B.I(a0,C.j,B.H(x.a))}return g}u=$.a2c()
t=d.bh
if(u.b.test(t)){u=$.d_G()
u=!u.b.test(a1)&&e.eW(a1)}else u=!1
if(u){d.kg=new B.d(C.b.F(d.bh,B.b("^\\W*(?:and|then)\\W+(?:then\\W+)?",!1,!1),""),a1)
d.bk=d.aZ=d.bh=""
return new B.I(a0,C.j,B.H(x.a))}p=$.dCZ().q(a1)
if(p!=null){v=p.b[1]
v.toString
d.kg=new B.d(v,"")
d.bk=d.aZ=d.bh=""
return new B.I(a0,C.j,B.H(x.a))}if(w.length!==0&&d.mt.length===v.gt(a0)){u=new A.bWT(a0,d)
o=$.d_H().q(a1)
if(o!=null){v=o.b[1]
v.toString
d.kg=new B.d(v,w)
d.bk=d.aZ=d.bh=""
return new B.I(u.$0(),C.j,B.H(x.a))}t=$.cQt().q(a1)
n=t==null?g:t.b[1]
if(d.iW&&n!=null&&e.eW(n))d.oe=n
t=$.pN()
if(t.b.test(a1))t=d.iW||A.e2Y(w,a0,a1)
else t=!1
if(t){t=e.aT(C.j,w+" "+a1,a2).b
if(J.dg(t)){d.bk=d.aZ=d.bh=""
v=x.a
u=B.w(u.$0(),v)
C.c.B(u,t)
return new B.I(u,t,B.H(v))}}}u=$.d_E().q(a1)
m=u==null?g:u.b[1]
u=!1
if(m!=null)if(!C.b.j(m.toLowerCase(),"categor"))if(e.eW(m)){u=$.awP()
u=!u.b.test(m)&&!v.C(a0,new A.bWU(m))}if(u){d.kg=new B.d("",m)
d.bk=d.aZ=d.bh=""
return new B.I(a0,C.j,B.H(x.a))}l=B.aD(v.aW(a0,new A.bWV()))
if(l!=null)u=!(l.x!=null&&l.w!=null)
else u=!1
if(u){u=$.dD9().q(a1)
k=u==null?g:u.b[1]
u=$.dCJ().q(a1)
j=u==null?g:u.b[1]
i=e.cV("present")
u=!1
if(k!=null)if(e.eW(k))if(!v.C(a0,new A.bWW(k))){v=$.awP()
v=!v.b.test(k)}else v=u
else v=u
else v=u
if(v)f=new B.d("",k)
else{if(j!=null)if(!(i!=null&&i===l.b)){v=$.dCP()
u=l.c
v=v.b.test(u)}else v=!0
else v=!1
f=v?new B.d("","present for "+j):g}if(f!=null){d.kg=f
d.bk=d.aZ=d.bh=""
return new B.I(a0,C.j,B.H(x.a))}}h=$.d_M().q(a1)
if(h!=null){v=h.b[1]
v.toString
v=e.eW(v)}else v=!1
if(v){v=h.b[1]
v.toString
d.kg=new B.d("",v)
d.bk=d.aZ=d.bh=""
return new B.I(a0,C.j,B.H(x.a))}return g},
e2Y(d,e,f){var w,v,u,t=C.b.c4(d.toLowerCase(),B.b("[^a-z&]+",!1,!1)),s=B.y(t).i("n<1>"),r=B.bv(new B.n(t,new A.bX6(),s),s.i("u.E"))
t=r.pi(D.eA9)
if(!t.gaH(t)){t=B.b("[a-z] and [a-z]",!1,!1)
s=C.b.F(d,B.b("^\\W*(?:(?:oh|then|also|so|well)\\W+)+",!1,!1),"")
t=t.b.test(s)||J.dm(e,new A.bX7(r))}else t=!0
if(t)return!1
t=B.b("^\\W*[a-z]",!1,!1)
if(t.b.test(f))return!0
t=A.di(f).a
w=B.a1(new B.n(t,new A.bX8(),B.y(t).i("n<1>")))
t=B.aD(J.bK(e,new A.bX9()))
v=t==null?null:Math.abs(t.a)
if(v==null)v=0
if(w==null)u=0
else if(w.f){t=w.d
u=t}else{t=w.e
t=(t==null?0:t)*100
u=t}return u!==0&&Math.abs(v-u)*4<=v},
d8H(d){var w=B.b("[^a-z& ,-]",!1,!1)
w=C.b.c4(B.E(d.toLowerCase(),w,""),B.b("\\s*(?:,|\\band\\b)\\s*",!1,!1))
w=new B.au(w,new A.bX3(),B.y(w).i("au<1,i>")).nF(0,new A.bX4())
w=B.w(w,w.$ti.i("u.E"))
return w},
d8G(d,e){var w=A.d8H(e)
return w.length>1&&C.c.aN(w,new A.bX2(d))},
e2R(d,e,f,g,h,i){var w,v,u,t,s,r,q=null,p=d.nc
d.nc=""
if(p.length!==0){w=C.b.F(C.b.F(C.b.F(p,B.b("^all (?:three|four)$",!1,!1),"all of them"),B.b("^all\\b(?! of)",!1,!1),"everything"),B.b("\\b(?:but|apart from|besides)\\b",!1,!1),"except")
v=$.d_F()
if(v.b.test(h)){d.bk=d.aZ=d.bh=""
return e.aT(f,"delete "+w,i)}u=C.b.F(h,$.dCX(),"were ")
v=$.dCj()
if(v.b.test(u)){v=$.d_I()
v=!v.b.test(p)}else v=!1
if(v){d.bk=d.aZ=d.bh=""
v=B.b("^\\W*(?:was|were|are|is)\\b",!1,!1)
return e.aT(f,v.b.test(u)?w+" "+u:w+" were "+u,i)}v=$.a2A()
if(v.b.test(h)&&A.d8G(g,p))d.bQ=p+" "+h}if(g.length>1&&A.d8G(g,h)){d.nc=C.b.W(h)
return new B.I(f,C.j,B.H(x.a))}if(g.length<2)t=q
else{v=$.dDF()
s=$.cQt().q(h)
s=s==null?q:s.b[1]
t=v.q(s==null?h:s)}v=t==null
r=!v||g.length<2?q:$.d_I().q(h)
if(r!=null){d.nc="the "+B.e(r.b[1])
return q}if(!v){v=$.dDU()
s=t.b[1]
s.toString
v=v.b.test(s)}else v=!0
if(v)return q
v=t.b[1]
v.toString
d.nc=v
return new B.I(f,C.j,B.H(x.a))},
e2W(d,e,f,g,h){var w,v,u,t,s,r,q,p=null,o=$.dD5().q(g)
if(o!=null){w=o.b[2]
d.nd=B.c([w==null?"":w,"","",""],x.s)
w=B.c([],x.R)
for(v=J.a_(f);v.k();)w.push(v.gu().aS())
d.pf=w
return p}u=d.nd
if(u.length===0)return p
d.nd=C.p
t=$.dDD().q(g)
s=B.b("^\\W*([a-z]+) (?:and |to )?([a-z]+)\\W*$",!1,!1).q(g)
w=t==null
v=!1
if(w)if(s!=null)if(u[0].length!==0){v=s.b
v=e.qQ("move 1 to "+B.e(v[1]))!=null&&e.qQ("move 1 to "+B.e(v[2]))!=null}if(v){w=u[0]
v=s.b
r=v[1]
r.toString
v=v[2]
v.toString
d.nd=B.c([w,r,v,"fixed"],x.s)
return A.cV1(d,e,f,h)}v=!1
if(w)if(u[2].length===0){v=$.a2A()
v=!v.b.test(g)&&e.qQ("move 1 to "+g)!=null}if(v){q=u[1].length===0?1:2
w=B.w(u,x.N)
w[q]=C.b.W(g)
w[3]="fixed"
d.nd=w
if(q===1||u[0].length===0)return new B.I(f,C.j,B.H(x.a))
return A.cV1(d,e,f,h)}if(!w){w=t.b
v=w[3]
w=v!=null&&e.qQ("move 1 "+B.e(w[2])+" "+B.e(v))==null}else w=!0
if(w)return p
w=t.b
if(w[4]!=null)q=0
else q=w[2].toLowerCase()==="from"?1:2
v=B.w(u,x.N)
if(v[q].length!==0||v[3].length!==0)v[3]="fixed"
if(v[q].length!==0&&w[1].length===0)return p
r=w[4]
if(r==null){w=w[3]
w.toString}else w=r
v[q]=w
d.nd=v
if(v[3].length===0||v[0].length===0)return p
if(v[1].length===0&&v[2].length===0)return p
return A.cV1(d,e,f,h)},
cV1(d,e,f,g){var w,v,u,t=d.nd,s=B.c([],x.R)
for(w=d.pf,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u)s.push(w[u].aS())
w=B.c(["transfer "+t[0]],x.s)
v=t[1]
if(v.length!==0)w.push("from "+v)
v=t[2]
if(v.length!==0)w.push("to "+v)
s=e.aT(s,C.c.aa(w," "),g).b
if(J.dn(s))return null
d.bk=d.aZ=d.bh=""
w=x.a
v=B.w(J.Me(f,d.pf.length),w)
C.c.B(v,s)
return new B.I(v,s,B.H(w))},
e2U(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l,k=d.qv
d.qv=null
w=Date.now()
w=new A.bWY(new B.a9(w,0,!1))
if(k!=null&&k.a<J.aE(f)){v=J.ck(f,k.a)
u=$.cY2().q(C.b.F(g,B.b(" (?:installments?|instalments?|payments)\\W*$",!1,!1),""))
if(u==null)t=0
else{s=u.b[1]
s.toString
t=A.iI(s)}if(t>1&&t<=60){w.$3(v,k.b,t)
d.qv=k
d.bk=d.aZ=d.bh=""
return new B.I(f,C.j,B.aJ([v],x.a))}s=$.cPI()
if(s.b.test(g)){v.bq(k.b)
v.z=null
d.bk=d.aZ=d.bh=""
return new B.I(f,C.j,B.aJ([v],x.a))}}r=$.dDw().q(g)
if(r==null)t=0
else{s=r.b
q=s[1]
if(q==null){s=s[2]
s.toString}else s=q
t=A.iI(s)}if(t<2||t>60)return null
p=C.b.W(C.b.di(g,r.b.index,r.gbr(),""))
s=B.b("[a-z0-9]",!1,!1)
o=s.b.test(p)?d.Me(e,f,p,h):new B.I(f,C.j,B.H(x.a))
s=o.b
q=J.am(s)
n=o.a
m=q.gaH(s)?J.a2M(n,q.gH(s)):J.dSO(n,new A.bWX())
if(m<0)return null
v=J.ck(n,m)
l=Math.abs(v.a)
if(v.z!=null)w.$3(v,l*t,t)
else{w.$3(v,l,t)
d.qv=new B.d(m,l)}d.bk=d.aZ=d.bh=""
w=B.bv(o.c,x.a)
if(!q.j(s,v))w.D(0,v)
return new B.I(n,s,w)},
e2V(a4,a5,a6,a7,a8,a9){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1=null,a2=new A.bX0(a7,a4,a6),a3=a4.qw
a4.qw=!1
if(a3){w=$.dCW().q(a8)
w=w==null?a1:w.b[1]
v=A.iI(w==null?"":w)
if(v>1&&v<30)return a2.$1(v)}if(a4.bh.length===0&&a7.c.length!==0){w=$.dD6().q(a8)
w=w==null?a1:w.b[1]
u=A.iI(w==null?"":w)
if(u>1&&a7===J.hL(a6))return a2.$1(u)
a2=$.dDr()
if(a2.b.test(a8)){a4.qw=!0
return new B.I(a6,C.j,B.H(x.a))}if(a4.lI===0){a2=$.dCI()
a2=a2.b.test(a8)}else a2=!1
if(a2)return new B.I(a6,C.j,B.H(x.a))}t=$.dDK().q(a8)
if(t!=null){a4.bQ=B.e(t.b[1])+" percent off"
return a1}s=$.dDL().q(a8)
a2=!1
if((s==null?a1:s.b[3])!=null){w=B.b("['\u2019]",!1,!1)
r=s.b
q=r[3]
q.toString
if(!w.b.test(q)){a2=r[3]
a2.toString
a2=a5.eW(a2)}}if(a2)s=a1
p=a4.lI
a4.lI=0
a2=$.d_v().q(a8)
if(a2==null)o=a1
else{a2=a2.b[1]
o=a2==null?a1:a2.toLowerCase()}if(o!=null&&J.dm(a6,new A.bWZ(o))){a4.bQ="delete "+o
return a1}n=$.dD0().q(a8)
if(n==null)n=s
m=$.dDs().q(a8)
a2=n==null
if((a2?a1:n.b[1])!=null)l=n
else if((m==null?a1:m.b[1])!=null)l=m
else{w=p!==0?$.cQu().q(a8):a1
l=w}if(a7.a<0)w=l!=null||!a2||m!=null
else w=!1
if(w){if(l==null){a4.lI=!a2?-1:1
a4.bk=a4.aZ=a4.bh=""
return new B.I(a6,C.j,B.H(x.a))}if(a2)k=m!=null||p>0
else k=!1
a2=l.b
w=a2[1]
w.toString
w=A.di(w).a
j=B.a1(new B.n(w,new A.bX_(),B.y(w).i("n<1>")))
i=Math.abs(a7.a)
if(j==null)h=0
else if(a2[2]!=null){w=j.e
w=C.h.a5(i*(w==null?0:w)/100)
h=w}else{if(j.f)w=j.d
else{w=j.e
w=(w==null?0:w)*100}h=w}if(h>0)w=k||h<i
else w=!1
if(w){a7.db=null
a7.db=a7.aS()
a7.bq(k?i+h:i-h)
w=a4.bk=a4.aZ=a4.bh=""
r=J.a2M(a6,a7)
q=k?"plus":"minus"
g=a2[1]
a2=a2[2]
if(a2==null)a2=w
a4.pe=new B.aP(r,i,q+" "+B.e(g)+a2)
return new B.I(a6,C.j,B.aJ([a7],x.a))}}u=a7.z
if(u==null)return a1
f=$.dD_().q(a8)
if(f!=null){a2=f.b
w=a2[1]
w.toString
w=A.iI(w)
a2=a2[2]
a2.toString
a2=C.b.ad(a2,"y")?12:1
e=u.c
a7.z=new B.f7(u.a,u.b,e,B.ar(B.O(e),B.X(e)+w*a2,B.ag(e)-1,0,0,0,0),u.e)
a4.bk=a4.aZ=a4.bh=""
return new B.I(a6,C.j,B.aJ([a7],x.a))}a2=$.dDf().q(a8)
a2=a2==null?a1:a2.b[1]
d=B.aZ(a2==null?"":a2,a1)
if(d==null)d=0
a2=u.d
if(a2!=null&&!u.e&&u.a===C.aF&&d>0&&d<32){w=Date.now()
e=A.cWJ(new B.a9(w,0,!1),d)
a7.z=new B.f7(u.a,u.b,e,a2,!0)
a4.bk=a4.aZ=a4.bh=""
return new B.I(a6,C.j,B.aJ([a7],x.a))}a0=$.dDv().q(a8)
if(a0!=null)a4.bQ="until "+B.e(a0.b[1])
return a1},
Ea(d){var w,v,u,t,s,r,q,p,o,n=null,m=y.c,l={},k=!0
if(!$.cVd){w=$.dEu()
if(!w.b.test(d)){w=$.axh()
if(!(!w.b.test(d)&&B.b(m,!1,!1).ba(0,d).gt(0)<2)){k=$.d_Q()
k=k.b.test(d)||d.length>140}}}if(k)return n
k=$.dEv().q(d)
v=k==null?n:k.b[0]
if(v!=null&&v.length<d.length){u=A.Ea(C.b.a6(d,v.length))
return u==null?n:v+u}k=B.b("\\b(?:black friday|cyber monday)\\b",!1,!1)
k=B.E(d.toLowerCase(),k,"")
w=B.b("\\ba tenner\\b",!1,!1)
k=B.E(k,w,"10")
w=B.b("\\ba fiver\\b",!1,!1)
t=B.E(k,w,"5")
s=$.dEz().q(t)
r=$.dEy().q(t)
k=!1
if(s!=null){w=s.b
q=w[2]
q.toString
if(A.d8Y(q)){k=$.axh()
w=w[1]
w.toString
k=k.b.test(w)}}if(k){k=s.b
w=k[1]
w.toString
u=A.Ea(w)
if(u!=null)return u+", "+B.e(k[2])}k=!1
if(r!=null){w=r.b
q=w[1]
q.toString
if(A.d8Y(q)){k=$.axh()
w=w[2]
w.toString
k=k.b.test(w)}}if(k){k=r.b
w=k[2]
w.toString
u=A.Ea(w)
if(u!=null)return B.e(k[1])+", "+u}k=$.dEw()
t=C.b.A(t,k,new A.c5e())
p=$.dEs().q(t)
if(p!=null){l=p.b
return B.e(l[2])+" "+B.e(l[1])}o=k.q(d)
if(o!=null&&B.b(m,!1,!1).ba(0,d).gt(0)===1){l=o.b
return C.b.di(d,l.index,o.gbr(),B.e(l[2])+" "+B.e(l[3]))}l.a=""
k=" "+B.aq(t,$.dEB(),new A.c5f(l),n)+" "
u=new A.c4f(k,k).aI9()
return u==null?n:u+l.a},
e3t(d,e){var w,v=$.d_Q()
if(!v.b.test(e)){v=B.b("\\d",!1,!1)
v=!v.b.test(d)||A.Ea(d+" "+e)==null}else v=!0
if(v)return!1
v=$.dEp()
if(v.b.test(e)){v=$.dEA()
return v.b.test(d)}v=$.dEt()
w=!1
if(v.b.test(d))if(A.Ea(d)==null)if(A.Ea(e)==null){v=$.dEr()
v=!v.b.test(e)&&A.dJ(A.di(e).a).length===0}else v=w
else v=w
else v=w
return v},
d8Y(d){var w=$.axh()
if(!w.b.test(d)){w=B.b("^(?:i|my|we|he|she|they|it|that)\\b",!1,!1)
w=!w.b.test(d)&&A.dJ(A.di(d).a).length!==0}else w=!1
return w},
aHr(){var w=x.s,v=x.R
return new A.Os(B.c([],w),B.c([],v),B.c([],v),B.c([],v),B.c([],v),B.c([],v),B.c([],x.t),C.p,B.c([],v),B.c([],v),D.Oc,B.c([],w),B.c([],v),B.c([],v),C.j,F.pN,C.j,C.p,C.p)},
dVX(d){return C.c.aN(d,new A.aHt())},
cS7(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=$.lK()
if(h.b.test(e))return C.p
w=A.di(e).a
v=A.dJ(w)
h=v.length
if(h<2||h>5)return C.p
for(u=0,t=0;t<v.length;v.length===h||(0,B.p)(v),++t){s=v[t]
for(r=s.a,q=C.c.b2(w,u,r),p=q.length,o=0;o<q.length;q.length===p||(0,B.p)(q),++o){n=q[o]
if(n.a!==D.bW){m=B.b("^(?:and|then|um|uh|er|&)$",!0,!1)
m=!m.b.test(n.c)}else m=!1
if(m)return C.p}u=r+s.b}if(u<w.length)return C.p
h=B.c([],x.s)
for(r=v.length,t=0;t<v.length;v.length===r||(0,B.p)(v),++t){s=v[t]
q=s.a
q=C.c.b2(w,q,q+s.b)
h.push(new B.au(q,new A.aHE(),B.y(q).i("au<1,i>")).aa(0," "))}r=B.H(x.T)
for(q=B.bn(h,0,x.N),p=J.a_(q.a),q=q.b,m=new B.bY(p,q);m.k();){l=m.c
l=l>=0?new B.d(q+l,p.gu()):B.a2(B.b_())
k=d.cV(l.b)
r.D(0,k==null?B.a1(v[l.a].e.a):k)}j=new B.n(v,new A.aHF(),B.y(v).i("n<1>")).gt(0)
i=w.length>C.c.co(v,0,new A.aHG(),x.H)
if(r.a>1)r=j!==1||v.length>2||i
else r=!1
return r||j>1?h:C.p},
d3h(d){var w=A.di(d).a,v=A.G9(A.dJ(w),w)
return $.dVY.j(0,v==null?null:B.a1(v.e.a))},
dVZ(d,e,f){var w,v,u,t=null,s=$.dfI().q(e)
if(s!=null){w=s.b[3]
w.toString
w=!d.eW(w)}else w=!0
if(w)return t
w=s.b
v=w[3]
v.toString
if(d.qQ(v)!=null)return t
w=w[1]
w.toString
u=B.aD(d.aT(C.j,w,f).b)
if(u!=null)w=u.x!=null&&u.w!=null||u.c.length===0
else w=!0
if(w)return t
if(u.c.toLowerCase()===v.toLowerCase())w=t
else w=v
return w},
Ot(d,e){var w=d.c
return w.length>1&&C.b.j(e.toLowerCase(),w.toLowerCase())},
AV(d,e){var w,v,u=null,t=!1
if(d.a===e.a)if(d.c===e.c)if(d.e===e.e)if(d.w==e.w)if(d.x==e.x)if(d.ax==e.ax)if(d.y==e.y){w=d.z
w=w==null?u:w.gc0()
v=e.z
if(w==(v==null?u:v.gc0())){w=d.z
w=w==null?u:w.d
v=e.z
if(J.q(w,v==null?u:v.d)){w=d.d
v=e.d
if(B.O(w)===B.O(v))if(B.X(w)===B.X(v))if(B.ag(w)===B.ag(v)){t=d.b
w=e.b
if(t!=w)if(!(d.f&&w==null))t=e.f&&t==null
else t=!0
else t=!0}}}}return t},
dW_(d,e){var w,v=B.aD(e)
if(v==null||A.cy3(d))return!0
if(v.x!=null&&v.w!=null||v.at||v.y!=null)return!1
if(v.c.length===0)w=v.b==null||v.f
else w=!1
return w},
d3g(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n,m,l,k,j
for(w=e.a,v=J.aW(w),u=v.gJ(w),t=0,s=0;u.k();){r=u.gu()
if(r.e)q=r.x!=null&&r.w!=null||r.y!=null
else q=!0
if(q)continue
if(r.at||r.as!=null)continue
q=!1
if(r.b==null){p=r.c
if(p.length!==0){q=$.cY3()
q=!q.b.test(p)&&A.dJ(A.di(r.c).a).length!==0}}if(q){s=0.25
continue}if(r.b==null||r.f)t+=r.c.length===0?3:1}t+=s
if(g.length===0)return t
u=$.df6().q(g)
u=u==null?null:u.b[1]
o=B.aZ(u==null?"":u,null)
n=(g+" "+f).toLowerCase()
for(u=B.bn(w,0,x.a),r=J.a_(u.a),u=u.b,q=new B.bY(r,u),p=o!=null;q.k();){m=q.c
m=m>=0?new B.d(u+m,r.gu()):B.a2(B.b_())
l=m.a
k=m.b
if(!k.e)continue
if(p){m=$.lK()
m=m.b.test(f)&&Math.abs(k.a)===o*100}else m=!1
if(m)t+=1.5
j=k.c.toLowerCase()
m=!1
if(l>0)if(j.length>1){m=l-1
m=v.h(w,m).e&&v.h(w,m).c.toLowerCase()===j&&v.h(w,m).a!==k.a&&C.b.ba(j,n).gt(0)===1}if(m)t+=3}if(J.dn(e.b)){w=e.c
w=w.ga2(w)&&C.c.C(A.di(f).a,new A.aHs())}else w=!1
if(w)++t
return A.cy3(g)?t+1:t},
ebN(d){var w=A.di(d)
A.a1Q(w,new B.a9(Date.now(),0,!1),!1)
if(!C.c.C(w.a,new A.cyd()))return!0
return A.cy3(d)},
cy3(d){var w=B.b("[\\s.,!?]+$",!0,!1),v=C.b.W(B.E(d.toLowerCase(),w,""))
w=B.b("(?<![a-z'])(?:forget|delete|remove|cancel|scratch|of that|both|minus|less|about|around|new|and|um|uh|er|erm|hmm|then|plus|with|from|of|for|at|on|in|to|into|by|also|no|nope|wait|sorry|actually|every|each|until|till|the|a|an|my|some|called|named|i mean|it was|that was|they were|hang on|hold on|oh|or|but|i|was|new category)$",!0,!1)
return w.b.test(v)},
ebI(d){var w=B.b("\\bon (?:the )?\\d{1,2}(?:st|nd|rd|th)\\W*$",!1,!1)
return w.b.test(d)},
ebM(d){var w=B.b("\\b(?:from|with|by|via|on|using|out of)\\s+(?:the\\s+|my\\s+|our\\s+)?(paypal|venmo|cash app|zelle|revolut|klarna|monzo|starling|chase|amex|wise|n26|apple cash|piggy bank|wallet|purse|[a-z]{3,} (?:account|card))\\b",!1,!1).q(d)
return w==null?null:w.b[1]},
ebJ(d){var w=$.cXY()
return w.b.test(d)},
ebL(d){var w=$.pN(),v=!0
if(!w.b.test(d)){w=$.cY4().b
if(!w.test(d))w=w.test("for "+d)
else w=v}else w=v
return w},
ebK(d){var w=$.cXV()
if(!w.b.test(d)){w=$.cXW()
w=w.b.test(d)}else w=!0
if(!w){w=B.b("\\b(?:spent|paid|lent|loaned|borrowed|donated|won)\\b.*\\d|\\b(?:the (?:second|other|third|next|first|last) (?:time|one|night|day|round)|twice|again(?: later)?|for me|mine)[\\s,]+(?:it )?(?:was |were )?\\d|[$\xa3\u20ac]\\s*\\d|\\b(?:bucks|quid|fiver|tenner|pounds?|dollars?|euros?)\\b",!1,!1)
w=w.b.test(d)}else w=!0
return w},
bSp:function bSp(){},
bVw:function bVw(d){this.a=d},
bVe:function bVe(d){this.a=d},
bWq:function bWq(){},
bWp:function bWp(d){this.a=d},
bWo:function bWo(){},
bVx:function bVx(){},
bVy:function bVy(){},
bVz:function bVz(){},
bVA:function bVA(){},
bVB:function bVB(){},
bVC:function bVC(){},
bVN:function bVN(){},
bVY:function bVY(){},
bW8:function bW8(){},
bWj:function bWj(){},
bWk:function bWk(){},
bWl:function bWl(){},
bWm:function bWm(){},
bWn:function bWn(){},
bVD:function bVD(){},
bVE:function bVE(){},
bVF:function bVF(){},
bVG:function bVG(){},
bVH:function bVH(){},
bVI:function bVI(){},
bVJ:function bVJ(){},
bVK:function bVK(){},
bVL:function bVL(){},
bVM:function bVM(){},
bVO:function bVO(){},
bVP:function bVP(){},
bVQ:function bVQ(){},
bVR:function bVR(){},
bVS:function bVS(){},
bVT:function bVT(){},
bVU:function bVU(){},
bVV:function bVV(){},
bVW:function bVW(){},
bVX:function bVX(){},
bVZ:function bVZ(){},
bW_:function bW_(){},
bW0:function bW0(){},
bW1:function bW1(){},
bW2:function bW2(){},
bW3:function bW3(){},
bW4:function bW4(){},
bW5:function bW5(){},
bW6:function bW6(){},
bW7:function bW7(){},
bW9:function bW9(){},
bWa:function bWa(){},
bWb:function bWb(){},
bWc:function bWc(){},
bWd:function bWd(){},
bWe:function bWe(){},
bWf:function bWf(){},
bWg:function bWg(){},
bWh:function bWh(){},
bWi:function bWi(){},
bVv:function bVv(){},
bVu:function bVu(d){this.a=d},
bVf:function bVf(){},
bVt:function bVt(d,e){this.a=d
this.b=e},
bVg:function bVg(){},
bVh:function bVh(d){this.a=d},
bVj:function bVj(){},
bVk:function bVk(d){this.a=d},
bVl:function bVl(d){this.a=d},
bVm:function bVm(d){this.a=d},
bVr:function bVr(d){this.a=d},
bVs:function bVs(d){this.a=d},
bVn:function bVn(d){this.a=d},
bVo:function bVo(){},
bVp:function bVp(){},
bVq:function bVq(d){this.a=d},
bVi:function bVi(){},
bX5:function bX5(d){this.a=d},
bXe:function bXe(d){this.a=d},
bXf:function bXf(){},
bXg:function bXg(){},
bWv:function bWv(){},
bWR:function bWR(){},
bWy:function bWy(){},
bWz:function bWz(d){this.a=d},
bWA:function bWA(){},
bWJ:function bWJ(d){this.a=d},
bWw:function bWw(d){this.a=d},
bWx:function bWx(d,e){this.a=d
this.b=e},
bWK:function bWK(d){this.a=d},
bWL:function bWL(){},
bWM:function bWM(d){this.a=d},
bWN:function bWN(){},
bWO:function bWO(){},
bWP:function bWP(d){this.a=d},
bWS:function bWS(){},
bWQ:function bWQ(d,e){this.a=d
this.b=e},
bWB:function bWB(){},
bWC:function bWC(d){this.a=d},
bWD:function bWD(d){this.a=d},
bWE:function bWE(){},
bWF:function bWF(){},
bWG:function bWG(d){this.a=d},
bWH:function bWH(d){this.a=d},
bWI:function bWI(d){this.a=d},
bXj:function bXj(d){this.a=d},
bXk:function bXk(d){this.a=d},
bXh:function bXh(d){this.a=d},
bXi:function bXi(){},
bXa:function bXa(){},
bXb:function bXb(){},
bXc:function bXc(){},
bXd:function bXd(){},
bWT:function bWT(d,e){this.a=d
this.b=e},
bWU:function bWU(d){this.a=d},
bWV:function bWV(){},
bWW:function bWW(d){this.a=d},
bX6:function bX6(){},
bX7:function bX7(d){this.a=d},
bX8:function bX8(){},
bX9:function bX9(){},
bX3:function bX3(){},
bX4:function bX4(){},
bX2:function bX2(d){this.a=d},
bX1:function bX1(d){this.a=d},
bWY:function bWY(d){this.a=d},
bWX:function bWX(){},
bX0:function bX0(d,e,f){this.a=d
this.b=e
this.c=f},
bWZ:function bWZ(d){this.a=d},
bX_:function bX_(){},
c4f:function c4f(d,e){var _=this
_.a=d
_.b=e
_.f=_.e=_.d=_.c=null
_.x=_.w=_.r=0
_.y=1
_.z=0
_.ay=_.ax=_.at=_.as=_.Q=!1
_.ch=0
_.cx=_.CW=null},
c5e:function c5e(){},
c5f:function c5f(d){this.a=d},
c4h:function c4h(d){this.a=d},
c4i:function c4i(d){this.a=d},
c4j:function c4j(d){this.a=d},
c4u:function c4u(d){this.a=d},
c4F:function c4F(d){this.a=d},
c4Q:function c4Q(d){this.a=d},
c50:function c50(d){this.a=d},
c59:function c59(d){this.a=d},
c5a:function c5a(d){this.a=d},
c5b:function c5b(d){this.a=d},
c5c:function c5c(d){this.a=d},
c4k:function c4k(){},
c4l:function c4l(d){this.a=d},
c4m:function c4m(d){this.a=d},
c4n:function c4n(d){this.a=d},
c4o:function c4o(d){this.a=d},
c4p:function c4p(d){this.a=d},
c4q:function c4q(d){this.a=d},
c4r:function c4r(d){this.a=d},
c4s:function c4s(d){this.a=d},
c4t:function c4t(d){this.a=d},
c4v:function c4v(d){this.a=d},
c4w:function c4w(d){this.a=d},
c4x:function c4x(d){this.a=d},
c4y:function c4y(d){this.a=d},
c4z:function c4z(d){this.a=d},
c4A:function c4A(d,e){this.a=d
this.b=e},
c4B:function c4B(){},
c4C:function c4C(d){this.a=d},
c4D:function c4D(d){this.a=d},
c4E:function c4E(d){this.a=d},
c4G:function c4G(d){this.a=d},
c4H:function c4H(){},
c4I:function c4I(){},
c4J:function c4J(){},
c4K:function c4K(d){this.a=d},
c4L:function c4L(){},
c4M:function c4M(d){this.a=d},
c4N:function c4N(d){this.a=d},
c4O:function c4O(d){this.a=d},
c4P:function c4P(d){this.a=d},
c4R:function c4R(d){this.a=d},
c4S:function c4S(d){this.a=d},
c4T:function c4T(d){this.a=d},
c4U:function c4U(d){this.a=d},
c4V:function c4V(d){this.a=d},
c4W:function c4W(d){this.a=d},
c4g:function c4g(){},
c4X:function c4X(d){this.a=d},
c4Y:function c4Y(d){this.a=d},
c4Z:function c4Z(d){this.a=d},
c5_:function c5_(d){this.a=d},
c51:function c51(d){this.a=d},
c52:function c52(d){this.a=d},
c53:function c53(d){this.a=d},
c54:function c54(d){this.a=d},
c55:function c55(d){this.a=d},
c56:function c56(d){this.a=d},
c57:function c57(){},
c58:function c58(){},
c5d:function c5d(d){this.a=d},
Os:function Os(d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,t,u,v){var _=this
_.bh=""
_.jA=null
_.fs=!1
_.e8=d
_.e7=""
_.eT=!1
_.hK=null
_.hL=0
_.jy=_.hz=!1
_.aZ=""
_.dI=e
_.d1=f
_.bk=""
_.d3=g
_.eH=_.ex=_.dC=""
_.eU=h
_.i7=null
_.ja=""
_.jz=i
_.lH=_.pe=_.kf=null
_.fB=j
_.nb=!1
_.kg=null
_.nc=""
_.nd=k
_.pf=l
_.qv=null
_.qw=!1
_.qx=""
_.mt=m
_.iW=!1
_.oe=""
_.ne=!1
_.lI=0
_.dV=!1
_.of=""
_.kG=-1
_.lJ=n
_.lj=""
_.qy=-1
_.vu=null
_.tm=!1
_.qz=0
_.tn=""
_.vv=-1
_.mu=!1
_.bK=_.ee=_.kH=""
_.e1=!1
_.bQ=""
_.nf=!1
_.i8=null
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
_.p1=_.ok=_.k4=_.k3=_.k2=_.k1=_.id=!1
_.p2=null
_.p3=!1
_.p4=0
_.to=_.ry=_.rx=_.RG=_.R8=!1
_.x1=""
_.x2=0
_.xr=!1
_.y1=""
_.y2=!1
_.aP=_.aw=""
_.G=0
_.a9=""
_.ac=!1
_.az=0
_.ah=_.ar=_.an=null
_.am=!1
_.aU=null
_.bl=_.aM=_.aV=""
_.cO=!1
_.bm=_.b_=_.cG=_.cJ=""
_.cD=!1
_.eI=_.dK=_.b5=_.de=_.dt=_.cn=""
_.dA=!1
_.M=_.eh=""
_.a8=_.N=_.dL=!1
_.bn=_.bB=_.X=""
_.bW=null
_.dk=""
_.fM=!1
_.hA=_.dW=""
_.f_=null
_.ei=""
_.eJ=!1
_.hY=""
_.df=null
_.jJ=""
_.hj=u
_.fC=v
_.fg=""},
aHt:function aHt(){},
aHE:function aHE(){},
aHF:function aHF(){},
aHG:function aHG(){},
aIq:function aIq(){},
aIr:function aIr(){},
aIs:function aIs(d){this.a=d},
aI2:function aI2(){},
aI3:function aI3(d){this.a=d},
aI5:function aI5(d){this.a=d},
aI6:function aI6(d){this.a=d},
aI4:function aI4(d){this.a=d},
aI7:function aI7(d){this.a=d},
aHH:function aHH(d){this.a=d},
aHI:function aHI(d){this.a=d},
aHJ:function aHJ(){},
aHK:function aHK(){},
aHL:function aHL(){},
aI9:function aI9(d,e){this.a=d
this.b=e},
aIm:function aIm(d,e){this.a=d
this.b=e},
aIa:function aIa(){},
aIb:function aIb(){},
aIn:function aIn(){},
aIo:function aIo(){},
aIp:function aIp(){},
aIe:function aIe(d){this.a=d},
aIf:function aIf(d){this.a=d},
aIg:function aIg(){},
aIh:function aIh(d){this.a=d},
aIi:function aIi(){},
aI8:function aI8(d){this.a=d},
aIj:function aIj(){},
aIk:function aIk(){},
aIl:function aIl(d){this.a=d},
aIc:function aIc(d){this.a=d},
aId:function aId(d){this.a=d},
aHu:function aHu(d){this.a=d},
aHv:function aHv(d){this.a=d},
aHw:function aHw(d){this.a=d},
aHx:function aHx(){},
aHy:function aHy(){},
aHz:function aHz(){},
aHA:function aHA(){},
aHB:function aHB(){},
aHC:function aHC(d){this.a=d},
aHD:function aHD(d){this.a=d},
aHs:function aHs(){},
aHN:function aHN(){},
aHO:function aHO(){},
aHP:function aHP(){},
aHV:function aHV(){},
aHW:function aHW(){},
aHX:function aHX(){},
aHY:function aHY(){},
aHZ:function aHZ(){},
aHM:function aHM(d){this.a=d},
aI_:function aI_(){},
aI0:function aI0(){},
aI1:function aI1(d){this.a=d},
aHQ:function aHQ(){},
aHR:function aHR(){},
aHS:function aHS(){},
aHT:function aHT(){},
aHU:function aHU(){},
cyd:function cyd(){},
oJ(d,e){return new A.bx(D.al,d,e,0,null,!1,!1,0,null,!1,null,!1)},
e9j(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j={}
j.a=e
w=new A.cuk(j,d)
j.b=!1
v=new A.cuj(j,d,w).$0()
if(v==null)return null
u=j.a
t=u+2
s=d.length
if(t<s&&d[u]==="and"&&d[u+1]==="a"&&d[t]==="half")return new B.aA([u+3-e,v*100+50,null,!0])
t=u+1
r=!1
if(t<s)if(d[u]==="point"){u=d[t]
u=D.fB.ab(u)||D.zn.ab(u)}else u=r
else u=r
if(u){++j.a
u=w.$0()
u.toString
if(u>=10)return new B.aA([j.a-e,v*100+u,null,!0])
t=j.a
if(t<d.length){t=D.fB.h(0,d[t])
t=(t==null?10:t)<10}else t=!1
if(t){t=D.fB.h(0,d[j.a++])
t.toString
q=t}else q=0
return new B.aA([j.a-e,v*100+u*10+q,null,!0])}u=!1
if(j.a+1<d.length){t=B.b("^(?:oh|o|zero)$",!0,!1)
s=d[j.a]
if(t.b.test(s)){u=D.fB.h(0,d[j.a+1])
u=(u==null?10:u)<10}}if(u){u=D.fB.h(0,d[j.a+1])
u.toString
return new B.aA([j.a+2-e,v*100+u,null,!0])}if(v<10&&!j.b){p=e
o=""
for(;;){if(p<d.length){u=D.fB.h(0,d[p])
u=(u==null?10:u)<10}else u=!1
if(!u)break
n=p+1
o+=B.e(D.fB.h(0,d[p]))
p=n}if(o.length>=3)return new B.aA([p-e,0,B.as(o,null),!1])}m=j.a
l=j.b
k=w.$0()
u=!1
if(k!=null)if(k>=10)if(v>0)u=v<100||l
if(u){if(j.a<d.length){u=B.b("^(?:hundred|thousand|grand|percent)$",!0,!1)
t=d[j.a]
u=u.b.test(t)}else u=!1
if(!u){u=v*100+k
t=j.a-e
return l?new B.aA([t,u,null,!0]):new B.aA([t,0,u,!1])}}j.a=m
return new B.aA([m-e,0,v,l])},
di(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0=null,a1={},a2=B.b("[\u2018\u2019\xb4`]",!0,!1)
a2=A.dcu(B.E(a3,a2,"'"))
w=B.b("[\u2018\u2019\xb4`]",!0,!1)
a2=B.E(a2,w,"'")
w=B.b('[\u201c\u201d"\u2013\u2014()]',!0,!1)
a2=B.E(a2,w," ")
w=B.b("\\be\\.on\\b",!1,!1)
v=B.E(a2,w,"eon")
a1.a=v
a2=B.b("\\b(?:(?:at|around|by|about|from|until|til)\\s+)?(?:\\d{1,2}(?:[:.]\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)\\s*(?:am\\b|pm\\b|a\\.m\\.?|p\\.m\\.?|o'?clock\\b)(?:\\s+in\\s+the\\s+(?:morning|afternoon|evening))?",!1,!1)
a2=B.E(v,a2," ")
w=B.b("\\b(?:at\\s+)?(?:half|quarter)\\s+(?:past|to)\\s+\\w+\\b",!1,!1)
v=a1.a=B.E(a2,w," ")
u=C.b.F(v,B.b("\\b(?:at|around)\\s+\\d{1,2}:\\d\\d\\b",!1,!1)," ")
if(u!==v){a2=B.b("\\d",!0,!1)
a2=a2.b.test(u)}else a2=!1
if(a2)a1.a=u
$.dRT().aL(0,new A.cyh(a1))
t=B.c([],x.U)
for(a2=$.dN5().ba(0,a1.a),a2=new B.dH(a2.a,a2.b,a2.c),w=x.s,s=x.d;a2.k();){r=a2.d
q=(r==null?s.a(r):r).b
p=q[0]
p.toString
o=C.b.W(p)
p=q[2]
if(p!=null){p=p
p.toString
n=q[4]
m=n==null?a0:n.toLowerCase()
if(m==="%"){t.push(A.oJ("%","percent"))
continue}if(m!=null&&m.length===2){t.push(A.oJ(o,o.toLowerCase()))
continue}l=q[1]!=null||q[3]!=null
q=B.b("^\\d{1,3}(?:,\\d{3})+",!0,!1)
k=q.b.test(p)
if(k)j=B.E(p,",","")
else{q=B.b("[,:]",!0,!1)
j=B.E(p,q,".")}i=B.cG(j)
if(m==="k")t.push(new A.bx(D.a_,o,"",C.h.a5(i*1e5),a0,!0,!0,0,a0,!1,a0,!1))
else if(m==="p"||m==="c"||m==="\xa2")t.push(new A.bx(D.a_,o,"",C.h.a5(i),a0,!0,!0,0,a0,!1,a0,!1))
else if(B.et(j,".",0)||k)t.push(new A.bx(D.a_,o,"",C.h.a5(i*100),a0,!0,!0,0,a0,!1,a0,!1))
else if(j.length>7)t.push(A.oJ(o,"long_number"))
else{h=B.as(j,a0)
t.push(new A.bx(D.a_,o,"",h*100,h,l,!1,0,a0,!1,a0,!1))}continue}q=B.b("^[.,;:!?]$",!0,!1)
if(q.b.test(o)){if(o===":")q=","
else q=o===","?",":"."
t.push(new A.bx(D.bW,o,q,0,a0,!1,!1,0,a0,!1,a0,!1))
continue}g=o.toLowerCase()
f=B.c(g.split("-"),w)
if(f.length>1&&C.c.aN(f,new A.cyi()))for(q=f.length,e=0;e<f.length;f.length===q||(0,B.p)(f),++e){d=f[e]
t.push(A.oJ(d,d))}else t.push(A.oJ(o,g))}return new A.q3(A.eab(A.eah(t)))},
eah(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=B.c([],x.U)
for(w=x.s,v=0;v<d.length;++v){u=d[v]
if(u.a!==D.al){e.push(u)
continue}t=u.c
s=t==="fiver"
if(s||t==="tenner"){t=B.aD(e)
if((t==null?f:t.c)==="a")e.pop()
t=s?5:10
e.push(new A.cvy(u).$1(t))
continue}s=B.b("^(?:grand|thousand|hundred|k)$",!0,!1)
if(s.b.test(t)){s=B.aD(e)
s=s==null?f:s.a===D.a_
s=s===!0}else s=!1
if(s){r=e.pop()
t=t==="hundred"?100:1000
e.push(new A.bx(D.a_,r.b+" "+u.b,"",r.d*t,f,!0,!0,0,f,!1,f,!1))
continue}q=B.c([],w)
p=v
for(;;){if(!(p<d.length&&d[p].a===D.al))break
q.push(d[p].c);++p}o=A.e9j(q,0)
if(o==null){e.push(u)
continue}s=o.a
n=s[0]
m=s[1]
l=s[2]
k=s[3]
s=v+n
j=s<d.length?d[s].c:""
i=!1
if(n===1)if(t==="one"){t=$.a2E()
if(!t.b.test(j)){t=$.cQz()
t=!t.b.test(j)}else t=i}else t=i
else t=i
if(t){e.push(u)
continue}t=B.c([],w)
for(h=v;h<s;++h)t.push(d[h].b)
g=C.c.aa(t," ")
e.push(l==null?new A.bx(D.a_,g,"",m,f,!0,!0,0,f,!1,f,!1):new A.bx(D.a_,g,"",l*100,l,!1,k,0,f,!1,f,!1))
v+=n-1}return e},
eab(a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=null,d=B.c([],x.U),a0=new A.cvj(a2),a1=new A.cvs(a2)
for(w=B.y(a2),v=w.c,w=w.i("ch<1>"),u=0;u<a2.length;++u){t=a2[u]
s=t.a
r=s===D.al
q=!1
if(r){p=$.a2E()
o=t.c
if(p.b.test(o)){p=u-1
if(!a1.$1(p))if(!J.q(a0.$1(p),"a")){p=u+1
if(a1.$1(p)){q=a2[p].e
q=(q==null?0:q)>=10&&o==="buck"}}else q=!0}}if(q){s=B.aD(d)
if((s==null?e:s.c)==="a")d.pop()
t=new A.bx(D.a_,t.b,"",100,1,!0,!0,0,e,!1,e,!1)}else{q=!1
if(r)if(t.c==="couple"){r=$.a2E()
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
d.push(new A.bx(D.a_,"couple","",200,2,!0,!0,0,e,!1,e,!1))
continue}else if(s!==D.a_){d.push(t)
continue}else{s=$.a2E()
n=u+1
r=a0.$1(n)
if(s.b.test(r)){s=!1
if(J.cR9(a0.$1(n),"pound"))if(J.q(a0.$1(u+2),"of"))if(!B.et(t.b,"\xa3",0)){s=u+3
r=new B.ch(a2,s,e,w)
r.e5(a2,s,e,v)
r=r.C(0,new A.cvi())
s=r}if(s){u=n
continue}t=new A.bx(D.a_,t.b,"",t.d,t.e,!0,t.r,0,e,!1,e,!1)
u=n}else{s=$.cQz()
r=a0.$1(n)
if(s.b.test(r)&&t.e!=null){s=t.e
s.toString
d.push(new A.bx(D.a_,t.b,"",s,e,!0,!0,0,e,!1,e,!1))
u=n
continue}}}}s=t.e
if(s!=null){m=u+1
l=m
for(;;){r=B.b("^(?:and|um|uh|er|erm|like)$",!0,!1)
q=a0.$1(l)
if(!r.b.test(q))break;++l}if(a1.$1(l)&&a2[l].e!=null){r=a2[l].e
r.toString
q=$.cQz()
n=l+1
p=a0.$1(n)
k=q.b.test(p)
q=B.b("^\\d\\d$",!0,!1)
p=a2[l]
j=q.b.test(p.b)||r>=10
i=A.e7R(a2,u)
q=B.b("^(?:for|at|on|from|to|in|of|and|into)$",!0,!1)
p=a0.$1(n)
h=q.b.test(p)
g=l===m||!J.q(a0.$1(m),"and")
q=r<100
f=!1
if(q)if(j){if(!J.q(a0.$1(u-1),"not")){p=!1
if(t.a===D.a_){o=B.b("^[a-z]",!0,!1)
if(o.b.test(t.b)){p=B.b("^\\d",!0,!1)
o=a2[l]
p=p.b.test(o.b)}}if(!p)if(g)if(!a2[l].f){p=$.a2E()
o=a0.$1(n)
if(!p.b.test(o)){p=B.b("^(?:am|pm|more|less|percent|minutes?|hours?|days?|weeks?|miles?|people|years?|months?)$",!0,!1)
o=a0.$1(n)
if(!p.b.test(o))if(s<1000)if(!h||!i||t.f){p=!1
if(i)if(!A.e9x(a2,n))if(n<a2.length){o=a2[n]
if(o.a===D.al){p=$.j_().j(0,o.c)
p=!p&&!t.f}}p=!p}else p=f
else p=f
else p=f}else p=f}else p=f
else p=f
else p=f}else p=f
f=p}if(k&&q||f){d.push(new A.bx(D.a_,t.b+" "+a2[l].b,"",s*100+r,e,!0,!0,0,e,!1,e,!1))
u=k?n:l
continue}}}d.push(t)}return d},
e9x(d,e){var w=d.length,v=e
for(;;){if(!(v<w&&d[v].a!==D.bW))break
if(d[v].a===D.a_)return!0;++v}return!1},
e7R(d,e){var w,v,u
for(w=e-1;w>=0;--w){v=d[w]
u=v.a
if(u===D.a_||u===D.bW)return!1
if(u===D.al){v=$.j_().j(0,v.c)
v=!v}else v=!1
if(v)return!0}return!1},
t1:function t1(d,e){this.a=d
this.b=e},
bx:function bx(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
q3:function q3(d){this.a=d},
aF0:function aF0(){},
aEZ:function aEZ(d){this.a=d},
aF_:function aF_(){},
cuk:function cuk(d,e){this.a=d
this.b=e},
cuj:function cuj(d,e,f){this.a=d
this.b=e
this.c=f},
cyh:function cyh(d){this.a=d},
cyi:function cyi(){},
cvy:function cvy(d){this.a=d},
cvj:function cvj(d){this.a=d},
cvs:function cvs(d){this.a=d},
cvi:function cvi(){},
oK:function oK(d,e,f){this.a=d
this.b=e
this.c=f},
cyf:function cyf(){},
cyg:function cyg(d){this.a=d},
cye:function cye(d){this.a=d},
cy7:function cy7(){},
ef9(d){return $.dct=d},
ebO(d){return d instanceof A.Os&&d.bh.length!==0}},D,E,F,G,I,H,K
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
A.q5.prototype={}
A.DN.prototype={}
A.aG4.prototype={
gDD(){var w,v,u,t,s,r,q,p=this,o=p.b
if(o===$){w=x.N
w=B.D(w,w)
for(v=p.a,u=v.length,t=0;t<v.length;v.length===u||(0,B.p)(v),++t){s=v[t]
r=s.b
r=B.E(r.toLowerCase(),"&","and")
q=B.b("[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",!0,!1)
r=C.b.c4(C.b.W(B.E(r,q," ")),B.b("\\s+",!0,!1))
w.p(0,s.a,new B.au(r,A.dcv(),B.y(r).i("au<1,i>")).aa(0," "))}p.b!==$&&B.aC()
p.b=w
o=w}return o},
gwC(){var w=this.a
return new B.n(w,new A.aG5(),B.y(w).i("n<1>"))},
nn(d){var w,v,u,t,s,r,q,p=this,o=A.xn(d),n=o.length
if(n===0)return null
for(w=p.a,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u){t=w[u]
if(p.gDD().h(0,t.a)===o)return t}if(n>=4)for(n=p.gwC(),w=J.a_(n.a),n=new B.cp(w,n.b),v=x.s;n.k();){s=w.gu()
r=B.c(p.gDD().h(0,s.a).split(" "),v)
if(r.length>1&&C.c.j(r,o)&&!$.j_().j(0,o))return s}for(n=$.A6(),n=new B.d5(n,B.G(n).i("d5<1,2>")).gJ(0);n.k();){q=n.d
if(q.b.b.C(0,new A.aGf(o))){t=p.vJ(q.a)
if(t!=null)return t}}return null},
vJ(d){var w,v,u,t,s,r=this,q=$.A6().h(0,d)
q.toString
for(w=r.gwC(),v=J.a_(w.a),w=new B.cp(v,w.b),u=q.b;w.k();){t=v.gu()
s=r.gDD().h(0,t.a)
s.toString
if(u.C(0,new A.aGg(s)))return t}for(w=r.gwC(),v=J.a_(w.a),w=new B.cp(v,w.b);w.k();){t=v.gu()
if(u.C(0,new A.aGh(" "+B.e(r.gDD().h(0,t.a))+" ")))return t}for(w=r.gwC(),v=J.a_(w.a),w=new B.cp(v,w.b),q=q.c;w.k();){u=v.gu()
if(q.j(0,u.c))return u}return null},
GP(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=" "+A.d37(d)+" "
for(w=this.a,v=w.length,u=null,t=0,s=0;s<w.length;w.length===v||(0,B.p)(w),++s){r=w[s]
for(q=r.r,p=q.length,o=0;o<q.length;q.length===p||(0,B.p)(q),++o){n=q[o]
m=n.length
if(m>t){l=B.E(n.toLowerCase(),"&","and")
k=B.b("[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",!0,!1)
l=C.b.W(B.E(l,k," "))
l=B.et(j," "+l+" ",0)}else l=!1
if(l){t=m
u=r}}}return u},
a0C(a3){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0="[^\\w\xe4\xf6\xfc\xdf\xe0-\xff' ]",a1=e.gwC(),a2=B.a1(new B.n(a1,new A.aG8(e,a3),a1.$ti.i("n<u.E>")))
if(a2!=null)return new B.d(a2,d)
for(a1=a3.e.a,w=a1.length,v=a3.c,u=0;t=a1.length,u<t;a1.length===w||(0,B.p)(a1),++u){s=a1[u]
r=e.vJ(s)
if(r!=null)return new B.d(r,s==="fuel"&&C.c.gE(a1)!=="fuel"?"Car":d)
q=$.dI6().h(0,s)
if(q==null)continue
for(t=q.length,p=d,o=0;o<q.length;q.length===t||(0,B.p)(q),++o){n=q[o]
for(m=e.gwC(),l=J.a_(m.a),m=new B.cp(l,m.b),k=n.c.b,j=n.b;m.k();){i=l.gu()
h=i.b
h=B.E(h.toLowerCase(),"&","and")
g=B.b(a0,!0,!1)
h=C.b.W(B.E(h,g," "))
if(!j.b.test(h))continue
if(k.test(v))return new B.d(i,d)
if(p==null)p=new B.d(i,n)}}if(p!=null){f=B.a1(new B.n(q,new A.aG9(a3),B.y(q).i("n<1>")))
a1=p.a
w=f==null?d:f.a
return new B.d(a1,w==null?$.A6().h(0,s).a:w)}}if(t===0||!F.a1x.j(0,C.c.gE(a1)))for(a1=e.gwC(),w=J.a_(a1.a),a1=new B.cp(w,a1.b);a1.k();){v=w.gu()
t=B.b("^(?:online )?shopping$|^purchases?$|^einkaufen$",!0,!1)
m=v.b
m=B.E(m.toLowerCase(),"&","and")
l=B.b(a0,!0,!1)
m=C.b.W(B.E(m,l," "))
if(t.b.test(m))return new B.d(v,d)}return F.a0u}}
A.aGi.prototype={
GZ(d,e){var w,v,u,t,s,r,q,p,o=B.H(x.N)
for(w=this.b,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u)o.D(0,w[u].b)
for(v=J.a_(e),t=B.y(w),s=t.i("n<1>"),t=t.i("eg<1,i>");v.k();){r=v.gu()
if(r.at||r.a===0)continue
if(C.c.C(d,new A.aGn(r)))continue
if(this.aCB(Math.abs(r.a)))continue
q=o.a===1?o.gU(0):B.a1(new B.eg(new B.n(w,new A.aGo(r),s),new A.aGp(),t))
if(q!=null){p=E.EG(q)
r.ch=p.a
if(!p.b)r.f=!0}}},
aCB(d){var w=!1
if(C.e.S(d,100)===0)if(!C.c.C(this.b,new A.aGk(d))){w=B.b("(?<!\\d)"+C.e.a7(d,100)+"\\.00(?!\\s*(?:dollars|\\d))",!0,!1)
w=w.b.test(this.a)}return w}}
A.aqr.prototype={
gqZ(){var w,v,u=this,t=u.e
if(t===$){w=u.d
v=B.ar(B.O(w),B.X(w),B.ag(w),0,0,0,0)
u.e!==$&&B.aC()
u.e=v
t=v}return t},
gju(){var w=B.w(this.b,x.a)
C.c.B(w,this.f)
return w},
aYO(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=this,i=new A.c2H(j),h=new A.c2F(j),g=new A.c2I(),f=new A.c2A(j,new A.c2B(j)),e=j.c,d=$.dEk().q(e)
if(d==null)d=$.dEh().q(e)
if(d!=null){e=d.b
w=e[1]
w.toString
v=i.$1(w)
w=v.b
u=B.aD(w)
if(u==null)return v
t=B.c([],x.R)
e=e[2]
e.toString
f.$3(u,e,t)
e=x.a
s=B.w(v.a,e)
C.c.B(s,t)
e=B.w(w,e)
C.c.B(e,t)
return new B.I(s,e,v.c)}d=$.dE5().q(e)
r=B.aD(J.bK(j.b,new A.c2y()))
if(d!=null&&r!=null){e=d.b[1]
e.toString
w=j.f
f.$3(r,e,w)
return new B.I(j.gju(),w,B.H(x.a))}q=new A.c2D()
d=$.dEd().q(e)
w=!1
if(d!=null){s=d.b
p=s[2]
p.toString
if(q.$1(p)){w=s[3]
w.toString
w=q.$1(w)}}if(w){e=B.b("\\b(?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\b",!1,!1)
w=d.b
s=w[1]
s.toString
s=e.q(s)
o=s==null?null:s.b[0]
if(o==null)o=""
return i.$1(C.b.W(o+" "+B.e(w[2])+" "+B.e(w[4])+", "+o+" "+B.e(w[3])+" "+B.e(w[5])))}d=$.dEf().q(e)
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
return i.$1(B.e(w)+" "+B.e(s)+", "+B.e(p)+" "+B.e(g.$1(n-h.$1(e))))}d=$.dE8().q(e)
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
return i.$1(B.e(w)+" "+B.e(g.$1(s-h.$1(p)))+", "+B.e(e[3])+" "+B.e(e[4]))}d=$.dEa().q(e)
if(d!=null){w=d.b
s=w[1]
s.toString
s=h.$1(s)
w=w[3]
w.toString
w=s>h.$1(w)}else w=!1
if(w){e=d.b
v=i.$1(B.e(e[2])+" "+B.e(e[1]))
m=A.zx(j.a,v.a,B.e(e[3])+" "+B.e(e[4]),j.d).iQ()
e=B.w(v.b,x.a)
C.c.B(e,m.b)
return new B.I(m.a,e,v.c)}d=$.dEe().q(e)
if(d!=null){e=d.b[3]
e.toString
return i.$1(e)}d=$.dE7().q(e)
if(d!=null){e=d.b[1]
e.toString
v=i.$1(e)
l=j.a.giZ().vJ("gifts")
e=v.b
w=J.am(e)
if(w.gt(e)>1&&l!=null)for(e=w.gJ(e),w=l.a;e.k();){s=e.gu()
if(!(s.x!=null&&s.w!=null)&&s.y==null){s.b=w
s.y=null
s.f=s.Q=!1
s.as=null}}return v}d=B.b("^(.*\\d.*\\d)[\\s,.]+(?:no|sorry|wait)[\\s,]+(.*\\d.*\\d.*)$",!1,!1).q(e)
if(d!=null){e=new A.c2E(j)
w=d.b
s=w[1]
s.toString
k=e.$1(s)
s=w[2]
s.toString
m=e.$1(s)
e=J.am(k)
if(e.gt(k)>1&&J.aE(m)>=e.gt(k)&&B.bn(k,0,x.N).aN(0,new A.c2z(m))){e=w[2]
e.toString
return i.$1(e)}}return null},
b6m(){var w,v,u,t,s,r,q,p,o,n=this,m=n.aYO()
if(m!=null)return m
w=n.c
v=$.dEi().q(w)
if(v!=null){w=n.a
u=v.b
t=u[1]
t.toString
s=n.d
r=A.zx(w,n.b,t,s).iQ()
q=A.zx(w,r.a,"make it "+B.e(u[2]),s).iQ()
s=r.b
u=x.a
w=B.w(s,u)
C.c.B(w,q.b)
u=B.bv(r.c,u)
u.B(0,q.c)
return new B.I(q.a,w,u.dz(J.dSY(s)))}p=$.dEb().q(w)
if(p==null)return null
w=new A.c3t(n)
u=p.b
t=u[2]
t.toString
t=w.$1(t)
s=u[4]
s.toString
o=t-w.$1(s)
if(o<=0)return null
return A.zx(n.a,n.b,B.e(u[1])+C.h.aq(o/100,2)+", "+B.e(u[3])+" "+B.e(u[4]),n.d).iQ()},
b5p(){var w,v,u,t,s=this,r=B.b("\\b(?:of (?:that|which|it)|from that)\\b",!0,!1),q=B.w(s.gju(),x.a),p=q.length,o=s.c,n=r.b,m=s.f,l=B.y(m).i("n<1>"),k=0
for(;k<q.length;q.length===p||(0,B.p)(q),++k){w=q[k]
v=!0
if(w.e){u=w.db
if(u!=null)if(u.a!==w.a){v=w.dx
if(v==null)v=""
v=!n.test(v)}}if(v)continue
t=B.aD(new B.n(m,new A.c3i(w),l))
if(t==null||t.a!==w.a)continue
if(n.test(o.toLowerCase()))v=m.length<2
else{v=B.b("^\\W*and\\b",!0,!1)
v=!v.b.test(o)}if(v)continue
if(!C.c.V(m,w)){w.e=!1
s.r.D(0,w)}return}},
b6e(){var w,v,u,t,s,r,q,p,o=this,n=o.c,m=$.dEj().q(n)
if(m==null)return null
w=m.b
v=C.b.P(n,0,w.index)
w=w[1]
w.toString
w=A.di(w).a
u=B.a1(new B.n(w,new A.c3j(),B.y(w).i("n<1>")))
if(u!=null){n=B.b("\\d.*\\d",!0,!1)
n=!n.b.test(v)}else n=!0
if(n)return null
t=o.fd(u,D.co)
s=new A.c3n()
n=o.a
w=B.c([],x.R)
for(r=o.b,q=J.a_(r);q.k();)w.push(q.gu().aS())
q=o.d
p=A.zx(n,w,v,q).iQ()
w=p.b
if(J.aE(w)>=2)w=!J.q(s.$1(w),t)&&!J.q(s.$1(p.a),t)
else w=!0
if(w)return null
return A.zx(n,r,v,q).iQ()},
aP0(){var w,v,u,t,s,r,q,p,o,n,m,l,k=this,j=k.c,i=$.dEg().q(j)
if(i==null||!C.b.j(C.b.P(j,0,i.b.index),B.b("[a-zA-Z]",!0,!1)))return null
w=C.b.A(C.b.A(C.b.F(C.b.a6(j,i.gbr()),B.b("^or .*i think(?: it was)? (?=\\S*\\d\\W*$)",!1,!1),"or "),B.b("\\b(them|those|the) two\\b",!1,!1),new A.c1n()),B.b("^both ([a-z ]+?) and (yesterday|today|paypal|cash|card)\\W*$",!1,!1),new A.c1o())
v=B.b("^(?:forget|scratch|delete|cancel) (?:that|it)\\b[\\s,.]*(?=[a-z].*\\d)",!1,!1).q(w)
j=B.c([C.b.P(j,0,i.b.index)],x.s)
u=v==null
if(!u){t=v.b[0]
t.toString
j.push(t)}u=u?null:v.gbr()
j.push(C.b.a6(w,u==null?0:u))
s=k.b
u=x.R
r=B.c([],u)
t=x.a
q=B.H(t)
for(p=j.length,o=k.a,n=k.d,m=0;m<j.length;j.length===p||(0,B.p)(j),++m){l=new A.aqr(o,s,j[m],n,B.c([],u),B.H(t)).iQ()
s=l.a
C.c.B(r,l.b)
q.B(0,l.c)}return new B.I(s,r,q.dz(B.ea(r,t)))},
iQ(){var w,v,u,t,s,r,q,p,o,n,m,l=this,k=l.b6m(),j=k==null?l.b6e():k
if(j==null)j=l.aP0()
if(j!=null)return j
k=l.c
w=C.b.F(k,B.b("(?<=\\d.*\\b(?:month|monthly|year|yearly|week|weekly)\\b.*)[\\s,]+(?:and\\s+)?(?:from|starting|as of)\\s+(?:january|february|march|april|may|june|july|august|september|october|november|december)\\s+[$\xa3\u20ac]?(?:3[2-9]|[4-9]\\d|\\d{3}|\\d+[.,]\\d\\d)\\W*$",!1,!1),"")
v=B.b("[\\s,.]*\\b(?:(?:and\\s+)?(?:with|add|make)\\s+(?:a\\s+|the\\s+)?)?(?:note|memo)(?:\\s*:|\\s+(?:that\\s+says|saying|down))?\\s+(?!pad|book)(.+)$",!1,!1).q(w)
if(v!=null)if(!J.dm(l.b,new A.c3w())){u=B.b("\\d|\\b(?:note|memo)\\s*:",!0,!1)
u=u.b.test(w)}else u=!0
else u=!1
if(u){u=v.b
t=u[1]
t.toString
t=C.b.W(t)
s=B.b("[.,;!?\\s]+$",!0,!1)
l.w=A.lf(B.E(t,s,""))
w=C.b.P(w,0,u.index)}r=A.di(C.b.A(C.b.F(B.aq(w,B.b("(\\d (?:in )?(?:cash|paypal)) (?=(?!(?:from|to|into|onto|for|and|at|in|on|out|back|account|payment|then|machine)\\b)[a-z][^\\d,]* [$\xa3\u20ac]?\\d)",!1,!1),new A.c3x(),null),B.b("(?<=\\d[\\s,.]+)(?:fifty[ -]fifty|50[ /-]50)(?=\\s+with\\b|\\W*$)",!1,!1),", split in half"),B.b("^(.*?)\\b(?:every month|monthly)\\b(.*\\d.*?)[\\s,]+on the (\\d{1,2}(?:st|nd|rd|th))\\W*$",!1,!1),new A.c3y()))
if(A.e29(l,r))return new B.I(l.gju(),l.f,l.r)
A.e2c(l,r)
l.aRl(r)
if(!l.aCW(r))l.a8f(r.a)
if(l.w!=null){u=l.f
q=B.aD(u)
if(q==null)q=B.aD(J.bK(l.b,new A.c3z()))
if(q!=null){if(!C.c.j(u,q))l.r.D(0,q)
u=l.w
u.toString
q.c=u}}for(u=l.b,t=J.aW(u),s=t.gJ(u),p=l.f,o=l.r;s.k();){n=s.gu()
if(n.e&&n.at&&n.y!=null&&C.c.C(p,new A.c3A(n))){n.e=!1
o.D(0,n)}}for(s=p.length,m=0;n=p.length,m<n;p.length===s||(0,B.p)(p),++m){q=p[m]
q.fy=k
q.OU()}if(n!==0){l.b5p()
for(k=t.gJ(u);k.k();)k.gu().dy=!1}return new B.I(l.gju(),p,o)},
aCW(d){var w,v,u,t,s,r,q,p,o,n,m=J.bK(this.b,new A.c0e()),l=B.w(m,m.$ti.i("u.E"))
m=d.a
w=B.y(m).i("n<1>")
v=B.w(new B.n(m,new A.c0f(),w),w.i("u.E"))
m=l.length
w=!0
if(m>=2)if(v.length===m){m=B.b("^(?:!!? )?(?:(?:no|they|they're|are|were|it's) )*(?:both|all)\\b.*(?:\\bwrong\\b|\\bshould\\b|\\bincorrect\\b|\\bnot right\\b|!!)",!0,!1)
w=d.gc0()
m=!m.b.test(w)}else m=w
else m=w
if(m)return!1
for(m=this.r,w=x.U,u=0;u<l.length;++u){t=l[u]
s=t.aS()
s.db=null
t.db=s
s=v[u]
r=B.c([],w)
for(q=t.c.toLowerCase().split(" "),p=q.length,o=0;o<p;++o){n=q[o]
if(n.length!==0)r.push(A.oJ(n,n))}s=Math.abs(this.fd(s,r))
t.a=t.a<0?-s:s
m.D(0,t)}return!0},
aRl(d){var w,v,u,t,s,r,q,p=this
d.bT(B.b("(?<![^ ])(?:(?:in |for |about |after )?\\$?\\d+ (?:minutes?|mins?|hours?|hrs?|miles?|km|kilometers?|kilometres?|kg|kilos?|grams?|g|lbs?|oz|ounces?|gallons?|liters?|litres?|ml|nights?|degrees?|inch(?:es)?|feet|gb|tb|calories|steps|points|stops)(?: of)?)(?![^ ])",!0,!1),new A.c1x())
d.bT(B.b("(?<![^ ])(?:(?:somewhere |something )?between (\\$?\\d+) and (\\$?\\d+)(?:(?: ,)?(?: so| well)? (?:let's say|say|call it|let's go with|put) (\\$?\\d+))?)(?![^ ])",!0,!1),new A.c1y())
d.bT(B.b("(?<![^ ])(?:\\$?\\d+ percent(?: (?:off|discount|tip))?)(?![^ ])",!0,!1),new A.c1z())
d.bT(B.b("(?<![^ ])(?:(?:me and |us |all )?(?:for |of |with )?\\d{1,2} (?:people|persons|adults|friends|guys|of us|of them|co-?workers|colleagues|kids(?= .*\\d)|children(?= .*\\d)))(?![^ ])",!0,!1),new A.c1B(d))
A.a1Q(d,p.d,!1)
for(w=d.a.length-2,v=x.F;w>0;--w){u=d.a
t=!1
if(u[w].x!=null)if(u[w-1].a===D.a_){s=u[w+1]
if(s.a===D.al){t=$.j_().j(0,s.c)
t=!t}}if(t){t=w+1
s=B.y(u)
r=s.c
s=s.i("ch<1>")
q=new B.ch(u,0,t,s)
q.e5(u,0,t,r)
q=B.w(q,v)
q.push(D.FF)
s=new B.ch(u,t,null,s)
s.e5(u,t,null,r)
C.c.B(q,s)
d.a=q}}d.bT(B.b("(?<![^ ])(?:in (?:the next )?(?:\\d{1,2}|a|a few) (?:days?|weeks?|months?|years?))(?![^ ])",!0,!1),new A.c1C())
if(A.dJ(d.a).length===0)d.bT(B.b("(?<![^ ])(?:(?:at|by|around|until|till) (\\d{1,2})(?=$| [,.]| and| tomorrow| \\^))(?![^ ])",!0,!1),new A.c1D())
d.bT(B.b("(?<![^ ])(?:(?:line|number|gate|platform|iphone|ipad|ps|playstation|galaxy|pixel|room|route|bus|terminal|flight|episode|season|part|volume|chapter|version|windows|table|highway|interstate|exit|aisle|pump|section|zone|size|level|year|grade|unit|apartment|fifa|formula|bay|kiosk number|register|lane|spot|page|chapter) (\\d{1,4}))(?![^ ])",!0,!1),new A.c1E(d))
p.aXG(d)
p.aSr(d)
p.a.H_(d)
p.aSK(d)
p.aJn(d)},
aSK(d){var w,v,u,t=B.H(x.N)
for(w=J.a_(this.b);w.k();){v=w.gu()
if(v.e)t.B(0,A.Lr(v))}for(w=A.uI(d.a),v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u)t.D(0,w[u].c)
d.bT(B.b("(?<![^ ])(?:(?:, )?(?:it was |that was )?(?:not|wasn't) (?:at |the |from |for )*([a-z][^ ]*)(?: (?:,|but|it was|that was))*)(?![^ ])",!0,!1),new A.c24(this,t,d))},
aXG(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h
d.bT(B.b("(?<![^ ])(?:(\\d{1,2}) ((?:[a-z][^ ]* ){0,4}?)(?:(?:at|for|,) )?(\\$?\\d+) (?:each|apiece|a piece|a pop|per (?:person|piece|ticket|item|head)|a head))(?![^ ])",!0,!1),new A.c2t(this))
d.bT(B.b("(?<![^ ])(?:(\\$?\\d+) (?:each|apiece)(?: for)?)(?![^ ])",!0,!1),new A.c2u())
d.bT(B.b("(?<![^ ])(?:(\\d{1,2}) x (\\$?\\d+)|(\\d{1,2}) times (\\$?\\d+))(?![^ ])",!0,!1),new A.c2v(this))
w=d.a
v=B.H(x.S)
for(u=w.length-2;u>=0;--u){t=w[u]
s=!0
if(t.a===D.a_)if(!t.f){s=t.e
s=(s==null?99:s)>30}if(s)continue
r=u+1
q=w[r]
s=!1
if(u>0)if(w[u-1].c==="for"){p=t.e
p.toString
if(p>1)if(p<13)if(q.a!==D.a_){if(q.c===","){s=u+2
s=s<w.length&&w[s].a===D.a_}}else s=!0}if(s){o=q.a===D.a_?u+2:u+3
if(o<w.length){s=w[o]
s=s.a!==D.al||s.c==="and"}else s=!0
if(s)v.D(0,u)
continue}if(q.a!==D.al)continue
s=q.c
p=!1
if(s==="for"){n=u+2
if(n<w.length)if(w[n].a===D.a_){p=t.e
p=(p==null?0:p)<13}}if(p){v.D(0,u)
continue}p=$.j_().j(0,s)
if(!p){p=B.b("^(?:groceries|clothes|dollars?)$",!0,!1)
s=p.b.test(s)}else s=!0
if(s)continue
m=r
for(;;){if(m<w.length)s=(w[m].a!==D.a_||v.j(0,m))&&w[m].a!==D.bW
else s=!1
if(!s)break;++m}s=w.length
if(m>=s||w[m].a!==D.a_||m-u>10)continue
p=m+1
l=p<s?w[p]:null
k=C.c.C(C.c.b2(w,r,Math.min(m,u+4)),new A.c2w())||C.c.C(A.dJ(C.c.b2(w,r,m)),new A.c2x())
s=B.b("^(?:for|at|were|was|came|cost|to|is|of)$",!0,!1)
p=w[m-1]
j=s.b.test(p.c)
i=!0
if(l!=null)if(l.a===D.al){s=$.j_()
p=l.c
s=s.j(0,p)
if(s){s=B.b("^(?:for|on|at|and)$",!0,!1)
s=!s.b.test(p)}else s=!1
s=s||p==="and"||p==="at"||p==="on"
i=s}h=A.e3m(w,u)
s=!1
if(k){p=!j
if(!p||i)s=!(h&&p)}if(s)v.D(0,u)}if(v.a===0)return
s=B.c([],x.U)
for(u=0;u<w.length;++u)if(!v.j(0,u))s.push(w[u])
d.a=s},
aSr(d){var w,v,u=B.aD(J.bK(this.b,new A.c1Q()))
if(u!=null&&u.at&&u.y!=null)d.bT(B.b("(?<![^ ])(?:^(?:and |also |then )+(?:a |another |one |another one |maybe )*(?:called |named |for |category (?:called |named )?)?([a-z][^ ]+(?: (?:and |& )?[a-z][^ ]+)?)$)(?![^ ])",!0,!1),new A.c1R())
if(!C.b.j(d.gc0(),"categor"))return
d.bT(B.b("(?<![^ ])(?:(?:in |into |under )?(?:the |that )?same category(?: too| as well)?)(?![^ ])",!0,!1),new A.c1S())
w=new A.c1Z()
v=new A.c1O(d,new A.c1M(),w)
v.$2(B.b("(?<![^ ])(?:((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}) (?:as|is) (?:a |its |my )?(?:new |own |separate )?category)(?![^ ])",!0,!1),1)
v.$2(B.b("(?<![^ ])(?:(?:(?:(?:i(?:'d| would)? (?:want|need|like|love)(?: to)?|can you|could you|would you|please|let's|just|go ahead and|and|then|also|to) )*(?:create|make|add|start|open|set up|have|need|want|like|get|do)(?: me| us)? |in |into |under |to |with |as |put (?:it|that|this|them) (?:in|into|under) )*(?:a |an |the |its |it's |their |some |one |another )*(?:brand )?(?:new|separate|own|extra|additional) categor(?:y|ies)(?: please)?(?: for (?:it|that|this))?(?: (?:called|named|name it|call it|titled|labeled|labelled|for|which is called|that's called|and call it|and name it|is|,|:|should be called|with the name))*(?: ((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}))?)(?![^ ])",!0,!1),1)
v.$2(B.b("(?<![^ ])(?:(?:(?:put|file|move) (?:it|that|this|them) )?(?:in|into|under|to) (?:a |an |the )?category (?:called|named) ((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}))(?![^ ])",!0,!1),1)
v.$2(B.b("(?<![^ ])(?:(?:(?:i(?:'d| would)? (?:want|need|like|love)(?: to)?|can you|could you|would you|please|let's|just|go ahead and|and|then|also|to) )*(?:create|make|add|start|open|set up|have|need|want|like|get|do)(?: me| us)? (?:a |an |the |another )?categor(?:y|ies)(?: (?:called|named|name it|call it|titled|labeled|labelled|for|which is called|that's called|and call it|and name it|is|,|:|should be called|with the name))*(?: ((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}))?)(?![^ ])",!0,!1),1)
v.$2(B.b("(?<![^ ])(?:(?:(?:i(?:'d| would)? (?:want|need|like|love)(?: to)?|can you|could you|would you|please|let's|just|go ahead and|and|then|also|to) )*(?:create|make|add|start|open|set up|have|need|want|like|get|do)(?: me| us)? (?:a |an |the |another )?((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}) category)(?![^ ])",!0,!1),1)
d.bT(B.b("(?<![^ ])(?:(?:put (?:it|that|this|them) )?(?:(?:in|into|under|to|as|for) )?(?:the |my )?category (?:is |should be |called |to |, )?((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3})|(?:(?:in|into|under|to|as) )(?:the |my )?((?:(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not) )(?!(?:it's|that's|no|sorry|wait|actually|same|please|thanks?|for (?:it|that|this|them)|for|and|with|then|to|in|at|on|put|that|this|it|instead|too|as well|also|maybe|or|um|uh|because|so|if|now|here|there|would|should|could|when|can|you|i|is|was|of|thing|possible|again|quickly|wrong|right|correct|incorrect|not)$)[a-z\xe0-\xff][^ ]*(?: (?:and|&) (?=[a-z]+(?: |$)))? ?){1,3}) category)(?![^ ])",!0,!1),new A.c1T(w))
d.bT(B.b("(?<![^ ])(?:\\* (?:for (?:it|that|this|them)|and put (?:it|that|this|them) (?:in (?:there|it)|there)|please))(?![^ ])",!0,!1),new A.c1U())
d.bT(B.b("(?<![^ ])(?:(?:in(?:to)?|under) (?:there|it))(?![^ ])",!0,!1),new A.c1V())},
aJn(d){d.bT(B.b("(?<![^ ])(?:(?:that|it|this|they)(?:'s| was| is| were) (?:actually|really|well))(?![^ ])",!0,!1),new A.c1f())
d.bT(B.b("(?<![^ ])(?:(?:(?:(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)|, |\\.|um|uh|but|and|ah) )*(?:no(?! (?:idea|problem|problems|more|longer|one|thanks|thank|worries|wonder|clue|matter|way|name|frills|nothing|big|joke|kidding|money|cash|fixed|recurring))|nope|sorry|i mean|i meant|correction|scratch that(?= .*\\d)|oops|my bad|my mistake|or rather|rather|i misspoke|that's wrong|that was wrong|that's not right|wrong)(?: (?:(?:no(?! (?:idea|problem|problems|more|longer|one|thanks|thank|worries|wonder|clue|matter|way|name|frills|nothing|big|joke|kidding|money|cash|fixed|recurring))|nope|sorry|i mean|i meant|correction|scratch that(?= .*\\d)|oops|my bad|my mistake|or rather|rather|i misspoke|that's wrong|that was wrong|that's not right|wrong)|(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)|,|um|uh|it was|that was)(?=.))*)(?![^ ])",!0,!1),new A.c1g())
d.bT(B.b("(?<![^ ])(?:(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)(?: (?:(?:wait|hang on|hold on|hold up|actually|oh|well|hmm|let me (?:think|check|see)|one sec|one second|just a sec|a second)|,|um|uh))*)(?![^ ])",!0,!1),new A.c1h())
d.bT(B.b("(?<![^ ])(?:!{1,2}(?: (?:, )?!{1,2})+)(?![^ ])",!0,!1),new A.c1i())},
a8f(b0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6=this,a7=null,a8=B.aJ([0],x.S),a9=B.H(x.N)
for(w=a6.b,v=J.aW(w),u=v.gJ(w);u.k();){t=u.gu()
if(t.e)a9.B(0,A.Lr(t))}for(u=a9.$ti,t=u.i("i8<1>"),u=u.c,s=B.y(b0),r=s.c,s=s.i("ch<1>"),q=0;q<b0.length;++q){p=b0[q]
o=p.a
if(o===D.ft)a8.D(0,q)
if(o===D.bW&&q+1<b0.length)a8.D(0,q)
n=q>0
if(n){m=p.c
m=m==="and"||m==="then"||m==="but"}else m=!1
if(m){l=C.c.b2(b0,a8.eu(0,I.jJ),q)
k=A.uI(l)
if(!(C.c.C(k,new A.c0w(a9))&&C.c.aN(l,new A.c0x())&&C.c.aN(k,new A.c0y(a9))))a8.D(0,q)}m=!1
if(n)if(o!==D.al)if(o===D.a_){n=q+1
if(n<b0.length){m=B.b("^(?:of|more|less|extra)$",!0,!1)
n=b0[n]
n=m.b.test(n.c)}else n=m}else n=m
else n=!0
else n=m
if(n){n=new B.ch(b0,q,a7,s)
n.e5(b0,q,a7,r)
n=n.fH(0,9)
j=new B.au(n,new A.c0J(),n.$ti.i("au<aN.E,i>")).aa(0," ")+" "
n=$.dEc()
m=!1
if(n.b.test(j)){n=q-1
i=b0[n].a
if(i!==D.ft){h=!1
if(i===D.a_)if(p.c==="of"){i=B.b("^of (?:that|which) (?!was|is|for|went|goes)(?:[a-z][^ ]* ){0,2}\\$?\\d",!0,!1)
i=!i.b.test(j)}else i=h
else i=h
if(!i){m=B.b("^(?:of|delete|remove|cancel|keep|change|make|put|move|the|for|scratch|undo|forget|is|was|split|half|except|but|set|add|swap|on|at|in|clear|erase|drop|correct|scrap|wipe|all|some|most|me|pays|owes|pay)$",!0,!1)
n=b0[n]
n=!m.b.test(n.c)}else n=m}else n=m}else n=m
if(n)a8.D(0,q)
for(n=new B.i8(a9,a9.r,t),n.c=a9.e,m=q-1;n.k();){i=n.d
i=B.b("^(?:the |my )?"+B.f2(i==null?u.a(i):i)+"(?:'s)?(?: one)? (?:was|were|is|should|came|cost)(?: |$)",!0,!1)
if(i.b.test(j)){g=b0[m].c
i=B.b("^(?:except|but|of|not)$",!0,!1)
if(!i.b.test(g))i=g!=="and"||a8.j(0,m)
else i=!1
if(i)a8.D(0,q)}}}if(o===D.al){o=$.j_().j(0,p.c)
o=!o}else o=!1
if(o)a9.D(0,p.c)}f=B.w(a8,a8.$ti.c)
C.c.h0(f)
a9=x.U
e=B.c([],a9)
for(u=x.F,t=a6.f,s=x.a,r=a6.r,d=0;o=f.length,d<o;){n=f[d];++d
a0=C.c.b2(b0,n,d<o?f[d]:b0.length)
o=B.a1(a0)
a1=(o==null?a7:o.a)===D.ft?C.c.gE(a0).c:""
o=B.c([],a9)
for(n=a0.length,a2=0;a2<a0.length;a0.length===n||(0,B.p)(a0),++a2){p=a0[a2]
if(p.a!==D.ft)o.push(p)}a3=a6.aWi(e)
n=a1==="!!"
if(n&&a3.length!==0){if(C.c.aN(a3,new A.c0K())&&!C.c.C(o,new A.c0L())){a4=a6.aae(e)
if(a4.length===0)a5=a7
else{n=B.w(w,s)
C.c.B(n,t)
n=B.w(n,s)
C.c.B(n,a4)
a5=new A.zb(a6,n,o,a1,!0).iQ()}if(a5!=null){o=B.w(a4,s)
C.c.B(o,a5.b)
C.c.B(t,o)
e=B.c([],a9)
continue}}if(A.dJ(a3).length===0){n=B.w(w,s)
C.c.B(n,t)
if(n.length===0)a5=a7
else{n=B.w(w,s)
C.c.B(n,t)
a5=new A.zb(a6,n,o,a1,a6.y).iQ()}if(a5!=null){C.c.B(t,a5.b)
o=a5.a
r.B(0,new B.n(o,v.gbd(w),B.G(o).i("n<1>")))
e=B.c([],a9)
a6.y=!0
continue}}if(A.uI(o).length!==0||C.c.C(o,new A.c0M())){n=B.y(a3).i("n<1>")
m=B.w(C.c.b2(e,0,e.length-a3.length),u)
C.c.B(m,B.IE(new B.n(a3,new A.c0N(),n),1,n.i("u.E")))
C.c.B(m,new B.n(a3,new A.c0O(o),n))
C.c.B(m,o)
e=m}else{n=B.w(e,u)
C.c.B(n,o)
e=n}continue}if(a3.length===0||n){a4=a6.aae(e)
n=B.w(w,s)
C.c.B(n,t)
n=B.w(n,s)
C.c.B(n,a4)
if(n.length!==0){a5=new A.zb(a6,n,o,a1,a6.y).iQ()
if(a5!=null){C.c.B(t,a4)
C.c.B(t,a5.b)
o=a5.a
r.B(0,new B.n(o,v.gbd(w),B.G(o).i("n<1>")))
e=B.c([],a9)
a6.y=!0
continue}}}a6.y=!1
n=B.w(e,u)
if(a1.length!==0)n.push(D.FF)
C.c.B(n,o)
e=n}C.c.B(t,a6.aaf(e,!0))
C.c.cW(t,new A.c0P())},
aWi(d){var w,v,u,t=C.c.hO(d,new A.c2f())
if(t<0){w=A.uI(d)
return!new B.n(w,new A.c2g(),B.y(w).i("n<1>")).gJ(0).k()&&!C.c.C(d,new A.c2h())?D.co:d}v=C.c.jN(d,new A.c2i(),t)
if(v<0)return D.co
u=C.c.dH(d,v)
return A.uI(u).length===0?D.co:u},
aaf(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
if(d.length===0)return B.c([],x.R)
w=B.c([],x.U)
for(v=d.length,u=0;u<d.length;d.length===v||(0,B.p)(d),++u){t=d[u]
if(t.a===D.e_&&t.Q)w.push(t)}s=B.c([],x.R)
v=B.y(d).i("n<1>")
r=B.w(new B.n(d,new A.c0i(w),v),v.i("u.E"))
v=B.c([],x.t)
for(q=0;q<r.length;++q)if(r[q].a===D.a_)v.push(q)
if(v.length===0)for(v=C.c.gJ(r),p=new B.cp(v,new A.c0j()),o=g.b,n=J.am(o);p.k();){m=v.gu()
if(n.ga2(o)||e)w.push(m)}else{l=g.b_L(r,v)
g.x=null
p=B.y(r).i("vW<1>")
k=B.a1(new B.n(new B.vW(r,new A.c0k(),p),new A.c0m(),p.i("n<u.E>")))
if(k!=null&&l.length>1)g.x=k.w
for(j=null,q=0;q<l.length;++q){i=g.aIs(l[q],r[v[q]],j)
if(i==null)continue
p=!1
if(j!=null)if(i.c==="Tip")p=!(i.x!=null&&i.w!=null)
if(p){p=j.a
o=Math.abs(Math.abs(p)+Math.abs(i.a))
j.a=p<0?-o:o
j.fr=Math.abs(i.a)
continue}s.push(i)
j=i}if(s.length!==0){p=B.b("\\band (?:then )?(?:once )?(?:again|the same again)(?: (?:in the (?:morning|afternoon|evening)|at (?:lunch|night|noon)|later|tonight|after lunch))?(?: [,.])*$",!0,!1)
v=new A.q3(C.c.dH(r,C.c.gH(v))).gc0()
v=p.b.test(v)}else v=!1
if(v)s.push(C.c.gH(s).aS())
g.b0D(r,s)}for(v=w.length,p=g.d,o=g.a,u=0;u<w.length;w.length===v||(0,B.p)(w),++u){h=w[u]
if(h.b.length!==0&&C.c.C(o.giZ().a,new A.c0n(h)))continue
s.push(E.ba2(A.cV9(h),p))}return s},
aae(d){return this.aaf(d,!1)},
b0D(d,e){var w,v,u,t,s,r,q,p,o,n,m,l
if(e.length<2)return
w=new A.q3(d).gc0()
v=B.b("(?:^| )(?:both|all(?: (?:of (?:it|them|that)|three|four|together))?|everything)(?: (?:was|were|in|with|on|by|from|paid|bought|went))* [\\^@%]",!0,!1)
if(!v.b.test(w))return
v=B.y(d).i("n<1>")
u=B.aD(new B.n(d,new A.c2V(),v))
t=B.aD(new B.n(d,new A.c2W(),v))
s=t==null?null:t.z
v=B.aD(new B.n(d,new A.c2X(),v))
r=v==null?null:v.x
for(v=e.length,t=s!=null,q=u!=null,p=r!=null,o=this.d,n=0;n<e.length;e.length===v||(0,B.p)(e),++n){m=e[n]
if(p&&!m.at){m.z=r
m.d=this.ZD(r,0)}if(q){l=u.w
m.d=l===0?o:B.ar(B.O(o),B.X(o),B.ag(o)-l,12,0,0,0)}if(t)l=!(m.x!=null&&m.w!=null)
else l=!1
if(l)m.ax=s.a}},
b_L(a1,a2){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0
if(a2.length===1)return B.c([a1],x.g)
w=new A.c2M()
v=new A.c2J(new A.c2K(A.dJ(a1)))
u=a2.length
t=x.g
s=B.c([],t)
for(r=0;q=r+1,q<u;r=q)s.push(C.c.b2(a1,a2[r]+1,a2[q]))
p=x.c
o=B.c([],p)
for(n=x.t,m=0;m<=s[0].length;++m)o.push(new B.d(w.$2(C.c.b2(a1,0,a2[0]),C.c.b2(s[0],0,m))+v.$3(s[0],a2[0]+1,m),B.c([m],n)))
for(n=u-1,l=x.S,r=1;r<n;++r,o=k){k=B.c([],p)
for(j=r-1,m=0;i=s[r],m<=i.length;++m){h=v.$3(i,a2[r]+1,m)
for(g=null,f=0;i=s[j],f<=i.length;++f){e=o[f].a+w.$2(C.c.dH(i,f),C.c.b2(s[r],0,m))+h
if(g==null||e<g.a-1e-9){i=B.w(o[f].b,l)
i.push(m)
g=new B.d(e,i)}}g.toString
k.push(g)}}for(d=null,f=0;f<o.length;++f){e=o[f].a+w.$2(C.c.dH(C.c.gH(s),f),C.c.dH(a1,C.c.gH(a2)+1))
if(d==null||e<d.a-1e-9)d=new B.d(e,o[f].b)}a0=d.b
t=B.c([],t)
for(r=0;r<u;++r){if(r===0)s=0
else{s=r-1
s=a2[s]+1+a0[s]}t.push(C.c.b2(a1,s,r===n?a1.length:a2[r]+1+a0[r]))}return t},
TT(d,e,f){var w,v,u,t,s,r,q=d.e
if(q==null||d.r||q<100)return d.d
w=A.G9(A.dJ(e),e)
v=f==null
if(v){u=w==null?null:w.e.b
t=u}else t=f
if(t==null)t=25
u=w==null?null:w.e.a.length===0
if(u!==!1&&v&&d.f)return q*100
v=new A.c0u(t)
u=C.e.S(q,100)
s=v.$1(q)
r=d.f?1:0
u=u===0?1.2:0
return v.$1(q/100)-0.3<s-r-u?q:q*100},
fd(d,e){return this.TT(d,e,null)},
aIs(a9,b0,b1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4=this,a5=null,a6=new A.q3(a9).gc0(),a7=B.b(" ?[.,]",!0,!1),a8=B.E(a6,a7,"")
a7=B.y(a9)
w=a7.i("n<1>")
v=B.w(new B.n(a9,new A.c0Y(),w),w.i("u.E"))
u=B.a1(new B.n(a9,new A.c0Z(),w))
a7=a7.i("eg<1,f7>")
t=new B.eg(new B.n(a9,new A.c1_(),w),new A.c14(),a7)
s=B.a1(new B.n(t,new A.c15(),a7.i("n<u.E>")))
if(s==null)s=B.a1(t)
r=B.a1(new B.n(a9,new A.c16(),w))
a7=u==null
w=a7?a5:u.w
if(w==null)w=a4.x
q=a4.ZD(s,w==null?0:w)
w=b1!=null
p=!1
if(w)if(!(b1.x!=null&&b1.w!=null)){o=B.b("^(?:and |plus )*(?:the )?(?:bottle |can )?deposit \\$?\\d+$",!0,!1)
n=C.b.W(a8)
o=o.b.test(n)
p=o}m=p?a5:a4.aI8(a9,b0,a8)
if(m!=null){a7=new E.aM(a4.TT(b0,D.co,300),a5,"",q,a4.UQ(a9),m.a,m.b,a5,!1,!1,a5)
a7.z=s
return a7}o=B.b("\\b(?:almost bought|nearly bought|didn't (?:buy|get|pay|spend)|did not (?:buy|get|pay)|(?:should|would|could) have (?:cost|been|paid)|instead of paying|reduced from|down from|was originally|originally|normally|usually costs?|used to (?:cost|be))\\b",!0,!1)
if(o.b.test(a6))return a5
o=a4.a
l=o.p7(v)
k=l.a
j=l.b
i=l.c
h=A.dJ(v)
g=A.G9(h,v)
n=B.b("(?:^| )(?:tip|tips|gratuity)(?: |$)",!0,!1)
if(n.b.test(a6)&&h.length===0&&w)j="Tip"
f=a4.aPJ(a8,g)
n=a5
if(f){if(!J.q(g==null?a5:B.a1(g.e.a),"income")){n=B.b("\\bsold\\b.*\\b(?:car|van|truck|boat|motorbike|motorcycle|camper)\\b",!0,!1)
if(n.b.test(a8))n=4000
else{n=B.b("\\b(?:got|was|been) paid\\b(?! back)|\\bpaid me\\b(?! back)|\\bfrom (?:my |the )?(?:work|job|boss|employer|client|customer|insurance|landlord|inheritance)\\b",!0,!1)
if(n.b.test(a8))n=1500
else{n=B.b("\\btax\\b",!0,!1)
n=n.b.test(a8)?600:100}}}}else if((s==null?a5:s.a)===C.bG){n=g==null?a5:g.e.b
n=(n==null?15:n)*10}e=a4.TT(b0,v,n)
if(e===0)return a5
if(f&&g!=null&&!g.e.c&&g.c==="tips from work")j="Tips"
n=!1
if(f)if(g==null){n=B.b("\\b(?:got|was|been) paid\\b(?! back)",!0,!1)
n=n.b.test(a8)}if(n)k=k==null?o.giZ().vJ("income"):k
d=B.b("(?:^| )(?:under|in|into|as|to|for) (?:the |my )?([a-z][a-z &]+)$",!0,!1).q(a8)
if(d!=null){o=o.a
a0=B.a1(new B.n(o,new A.c17(d),B.y(o).i("n<1>")))
if(a0!=null){i=a5
k=a0}}o=f?e:-e
n=k==null
a1=n?a5:k.a
a2=new E.aM(o,a1,j,q,a4.UQ(a9),a5,a5,a5,!1,!1,a4.aWg(a9,a8,g))
a2.z=s
if(i!=null)a2.as=i
if(s==null&&C.c.C(a9,new A.c18()))a2.z=null
if(p)a2.b=b1.b
o=!1
if(w)if(n)if(r==null)if(h.length===0){a1=B.b("^(?:and )?\\$?\\d+ for (?:my |the )?[a-z][^ ]*$",!0,!1)
a3=C.b.W(a8)
if(a1.b.test(a3)){o=B.b("\\d for ",!0,!1)
a1=b1.r
o=o.b.test(a1)}}if(o)a2.b=b1.b
o=!1
if(w)if(n)if(j.length===0)if(r==null)if(!(b1.x!=null&&b1.w!=null))if(a7){a7=B.b("\\b(?:again|another)\\b",!0,!1)
a7=a7.b.test(a6)}else a7=!0
else a7=o
else a7=o
else a7=o
else a7=o
else a7=o
if(a7){a2.b=b1.b
a2.c=b1.c}if(r!=null)a4.YU(a2,r)
if(C.b.j(a6,"same_category")&&w){a2.b=b1.b
a2.y=b1.y
a2.as=null
if(h.length===0)a2.c=""}return a2},
ZD(d,e){var w
if(d!=null)w=d.e?d.c:this.d
else{w=this.d
w=e===0?w:B.ar(B.O(w),B.X(w),B.ag(w)-e,12,0,0,0)}return w},
UQ(d){var w=B.y(d)
w=new B.eg(new B.n(d,new A.c30(),w.i("n<1>")),new A.c31(),w.i("eg<1,i>")).aa(0," ")
return B.E(w,"_"," ")},
YU(d,e){var w,v
if(e.b.length===0){d.y=d.b=null
d.Q=!0
d.as=null
return}w=e.c
v=this.a.giZ().nn(w)
if(v!=null)d.fz(v.a)
else{d.b=null
d.y=A.cV9(e)
d.Q=!1
d.as=null}if(d.c.toLowerCase()===w.toLowerCase())d.c=""},
aPJ(d,e){var w,v,u,t=$.dRU()
if(t.b.test(d))return!1
t=e==null
if(J.q(t?null:B.a1(e.e.a),"income")){t=B.b("\\bspent\\b",!0,!1)
return!t.b.test(d)}w=B.b("\\b(?:fine|ticket|bill|charged)\\b",!0,!1)
if(w.b.test(d)){w=B.b("\\b(?:refund|sold|back|reimburse)",!0,!1)
w=!w.b.test(d)}else w=!1
if(w)return!1
w=$.dRR()
v=B.b("\\$?(\\d+)",!0,!1)
v=B.E(d,v,"1")
if(w.b.test(v))return!0
w=B.b("\\b(?:found|made) \\$?\\d|\\b(?:get|getting|gets) \\$?\\d+ back\\b",!0,!1)
if(w.b.test(d))return!0
w=B.b("\\bfrom (?:my |our |the )?(?:mom|mum|mommy|mummy|mother|dad|daddy|father|parents|grandma|grandpa|granny|gran|nan|nana|grandad|granddad|grandparents|aunt|auntie|uncle|brother|sister|sis|wife|husband|partner|boyfriend|girlfriend|friend|boss|roommate|flatmate|neighbor|neighbour|tenant|client|customer|work|son|daughter|cousin|in-laws|insurance|landlord|government|tax office|irs|hmrc)\\b",!0,!1)
if(w.b.test(d)){w=B.b("\\b(?:bought|gift|present)\\b",!0,!1)
w=!w.b.test(d)}else w=!1
if(w)return!0
u=B.b("\\b(?:got|get|had) (?:another )?\\$?\\d+ from ([a-z]+) for\\b",!0,!1).q(d)
if(u!=null){w=u.b[1]
if(w!=="tim"){w=w
w.toString
w=A.LH(w)==null}else w=!0}else w=!1
if(w)return!0
if(t){t=B.b("\\b(?:got|get|had) (?:another )?\\$?\\d+ (?:from \\w+|for (?:my|our) birthday|for christmas)",!0,!1)
t=t.b.test(d)}else t=!1
if(t)return!0
t=B.b("^(?:plus|\\+) \\$?\\d+",!0,!1)
return t.b.test(d)&&J.dn(this.b)&&this.f.length===0},
aWg(d,e,f){var w=B.aD(new B.n(d,new A.c2d(),B.y(d).i("n<1>"))),v=w==null?null:w.z
if(v==null)return null
if(!v.d&&f!=null)return null
return v.a},
aI8(a4,a5,a6){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=null,a0="from|out of",a1="to|into|onto",a2={},a3=this.a
if(a3.b.length<2)return d
w=B.c([],x.O)
for(v=a4.length,u=0;u<a4.length;a4.length===v||(0,B.p)(a4),++u){t=a4[u].z
if(t!=null)w.push(t)}s=a3.ga1H().a
v=a3.gb8e()
r=v==null?d:v.a
v=new A.c3e(a6,w,new A.c3d(a6))
t=new A.c3g(a6)
q=v.$1("from|out of|off|off of|leaving")
a2.a=v.$1("to|into|onto|towards|toward|over to")
p=v.$1("in")
if(p!=r)if(a2.a==null)a2.a=p
v=B.y(a4).i("n<1>")
v=B.w(new B.n(a4,new A.c32(),v),v.i("u.E"))
o=A.G9(A.dJ(v),a4)
n=!1
if(o!=null)if(!D.eAt.j(0,B.a1(o.e.a))){v=B.b("^(?:security )?deposit$|^atm",!0,!1)
m=o.c
if(!v.b.test(m)){v=B.b("(?:revolut|monzo|starling|venmo|cash app|cashapp|zelle|wise|chase|n26|barclays|hsbc|lloyds|natwest|santander|halifax|nationwide|citi|citibank|wells fargo|capital one|bank of america|bofa|chime|ally|marcus|paypal|pay pal|klarna|apple pay|apple cash|google pay|skrill|bunq|vivid|piggy bank|[a-z]+ (?:account|card|fund)|savings|savings account|checking|credit card|cash)",!0,!1)
v=!v.b.test(m)}else v=n
n=v}v=$.dE9()
l=!0
if(!v.b.test(a6)){v=$.d_P()
if(!v.b.test(a6)){v=$.d_O()
v=v.b.test(a6)
l=v}}v=q==null
m=!v
if(m){k=a2.a
k=k!=null&&q!==k}else k=!1
if(k)return new B.d(q,a2.a)
if(w.length>=2&&w[0].a!==w[1].a&&!n){if(m)return new B.d(q,C.c.iK(w,new A.c33(q)).a)
if(a2.a!=null)return new B.d(C.c.iK(w,new A.c34(a2)).a,a2.a)
return new B.d(w[0].a,w[1].a)}k=$.dEl()
if(k.b.test(a6)&&!n&&r!=null){a3=!1
if(m)if(q!==s){a3=B.b("atm|withdr|cash",!0,!1)
a3=!a3.b.test(a6)}if(a3)return new B.d(q,s)
if(v){a3=B.a1(new B.n(w,new A.c35(r),x.p))
a3=a3==null?d:a3.a
j=a3}else j=q
if(j==null)j=s
return j===r?d:new B.d(j,r)}if(n)return d
k=$.d_O().b
if(k.test(a6)){i=a2.a
if(i==null){h=B.a1(new B.n(w,new A.c36(r),x.p))
i=h==null?d:h.a}if(r!=null)h=i==null||i===s
else h=!1
if(h)return new B.d(r,s)
if(i!=null)return new B.d(s,i)}h=$.d_P()
if(h.b.test(a6)&&w.length!==0){i=C.c.gE(w).a
if(i===s)a3=d
else a3=new B.d(v?s:q,i)
return a3}if(a2.a!=null){g=t.$1(a0)
if(g!=null)return new B.d(g,a2.a)
a3=B.b("(?:^| )(?:to|into|onto|over to|towards) @",!0,!1)
w=!0
if(!a3.b.test(a6)){if(l){a3=B.b("\\bin @",!0,!1)
a3=!a3.b.test(a6)}else a3=!1
if(!a3)a3=l&&a2.a!==r
else a3=w}else a3=w
if(a3){a3=a2.a
if(a3===s){if(r!=null)a3=k.test(a6)
else a3=!1
a3=a3?r:""
a3=new B.d(a3,a2.a)}else a3=new B.d(s,a3)
return a3}return d}if(m){g=t.$1(a1)
if(g!=null)return new B.d(q,g)
if(C.c.gE(w).d)if(l){a3=B.b("\\b(?:move|transfer|took|take|pull)",!0,!1)
a3=a3.b.test(a6)}else a3=!1
else a3=!0
if(a3)return q===s?d:new B.d(q,s)
return d}w=$.dE6()
if(w.b.test(a6)&&A.uI(a4).length<3){i=a3.gSd()
if(i!=null&&i.a!==s)return new B.d(s,i.a)}if(!l){a3=B.b("\\bfrom\\b.*\\bto\\b",!0,!1)
a3=a3.b.test(a6)}else a3=!0
if(a3){f=t.$1(a0)
e=t.$1(a1)
if(f!=null&&e!=null)return new B.d(f,e)}return d}}
A.ku.prototype={}
A.zb.prototype={
gvM(){var w,v,u=this,t=u.f
if(t===$){w=J.bK(u.b,new A.bDJ())
v=B.w(w,w.$ti.i("u.E"))
u.f!==$&&B.aC()
u.f=v
t=v}return t},
rH(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e=this.gvM()
if(e.length===0)return f
w=B.b("(?:^| )the (first|second|third|fourth|last|latest|middle|previous|other|cheapest|most expensive|biggest|smallest|one before(?: that)?)(?: (?:one|entry|expense|amount|thing|item|two|2|purchase))?(?= |$)|(?:^| )(first|second|third|last)(?: one)?(?= (?:was|is|should|\\$?\\d))",!0,!1).q(d)
if(w!=null){v=w.b
u=v[1]
if(u==null){t=v[2]
t.toString
u=t}t=B.w(e,x.a)
C.c.cz(t,new A.bD6())
A:{if("first"===u){t=C.c.gE(e)
break A}if("second"===u){t=B.v5(e,1)
break A}if("third"===u){t=B.v5(e,2)
break A}if("fourth"===u){t=B.v5(e,3)
break A}if("middle"===u){t=e[e.length/2|0]
break A}if("previous"===u||"other"===u||"one before"===u||"one before that"===u){t=e.length
t=t<2?f:e[t-2]
break A}if("cheapest"===u||"smallest"===u){t=C.c.gE(t)
break A}if("most expensive"===u||"biggest"===u){t=C.c.gH(t)
break A}t=C.c.gH(e)
break A}if(t!=null){s=v[0]
r=s
r.toString
if(!C.b.bN(r," two")){s=s
s.toString
s=C.b.bN(s," 2")}else s=!0
if(!(s&&e.length>1))q=B.c([t],x.R)
else{t=B.y(e).c
q=u==="first"?B.bj(e,0,B.d7(2,"count",x.S),t).dM(0):B.bj(e,e.length-2,f,t).dM(0)}return new B.d(q,C.b.W(C.b.di(d,v.index,w.gbr()," ref")))}}v=$.axg()
p=B.b(v.b.test(d)?"(?:^| )(?:the |that )?(\\$?)(\\d+)(?: (?:one|entry))?(?= |$)":"(?:^| )the (\\$?)(\\d+)(?: (?:one|entry))(?= |$)",!0,!1).q(d)
if(p!=null){v=p.b
t=v[2]
t.toString
o=B.aD(new B.n(e,new A.bD7(B.as(t,f)),B.y(e).i("n<1>")))
if(o!=null)return new B.d(B.c([o],x.R),C.b.W(C.b.di(d,v.index,p.gbr()," ref")))}v=B.b("(?:^| )the transfer(?= |$)",!0,!1)
if(v.b.test(d)){o=B.aD(new B.n(e,new A.bD8(),B.y(e).i("n<1>")))
if(o!=null)return new B.d(B.c([o],x.R),C.b.F(d,"the transfer","ref"))}n=B.c([],x.A)
for(v=B.y(e).i("cS<1>"),e=new B.cS(e,v),e=new B.b2(e,e.gt(0),v.i("b2<aN.E>")),t=this.a.a.a,s=B.y(t).i("n<1>"),v=v.i("aN.E"),m=d;e.k();){r=e.d
if(r==null)r=v.a(r)
l=A.Lr(r)
k=B.w(l,B.G(l).c)
C.c.cz(k,new A.bD9())
j=B.a1(new B.n(t,new A.bDa(r),s))
if(j!=null)k.push(j.b.toLowerCase())
for(l=k.length,i=0;i<k.length;k.length===l||(0,B.p)(k),++i){h=k[i]
w=B.b("(?<![^ ])(?:the |my |that |at |from )*"+B.f2(h)+"(?:s|'s)?(?: (?:one|entry|expense|thing))?(?![^ ])",!0,!1).q(m)
if(w==null)continue
l=w.b
g=l[0]
g.toString
n.push(new B.aP(C.b.bC(d,g),h.length,r))
r=l.index
l=l[0].length
g=C.b.bh2(" ref ",3)
o=B.fy(r,r+l,m.length,f,f)
m=m.substring(0,r)+g+m.substring(o)
break}}if(n.length===0)return f
C.c.cz(n,new A.bDb())
e=B.c([],x.R)
for(v=n.length,i=0;i<n.length;n.length===v||(0,B.p)(n),++i)e.push(n[i].c)
v=B.b("\\s+",!0,!1)
return new B.d(e,C.b.W(B.E(m,v," ")))},
oU(d){var w,v,u,t
for(w=J.aW(d),v=w.gJ(d);v.k();){u=v.gu()
t=u.aS()
t.db=null
u.db=t}for(v=J.a_(this.b),u=this.c;v.k();){t=v.gu()
t.dx=w.j(d,t)?new A.q3(u).gc0():null}},
iQ(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5=this,b6=null,b7=" ",b8=b5.c
if(C.c.C(b8,new A.bDn()))return b6
w=new A.q3(b8).gc0()
v=B.b("(?<![^ ])[.,](?![^ ])",!0,!1)
w=B.E(w,v,b7)
v=B.b("\\s+",!0,!1)
u=C.b.F(C.b.F(C.b.W(B.E(w,v,b7)),B.b("^(?:(?:and|but|so|then|also|um|uh|please|okay|ok|yeah|yes|can you|could you|ah) )+",!0,!1),""),B.b("^(?:the )?(?:shop|store|place|amount|price|total|sum|date|day|category)(?: (?:was|is|should be|should have been)|(?= \\$?\\d))",!0,!1),"it was")
if(u.length===0)return b6
w=b5.gvM()
v=B.y(w).i("n<1>")
t=B.aD(new B.n(w,new A.bDo(),v))
if(t==null)t=B.aD(w)
s=B.b("^(?:undo(?: (?:that|it|this))?|bring (?:it|that|them) back|(?:no )?don't|don't delete (?:it|that)|keep (?:it|that|them)|(?:put|add) (?:it|that) back(?: in)?|as (?:it was )?before|leave it(?: as it was)?|the way it was|go back|(?:it|that) (?:wasn't|isn't|was not|is not)|(?:i )?changed my mind)$",!0,!1)
if(s.b.test(u)){b8=J.bK(b5.b,new A.bDp())
r=B.w(b8,b8.$ti.i("u.E"))
b8=r.length
if(b8===0)return C.b.ad(u,"undo")&&t!=null?b5.ux(B.c([t],x.R)):b6
for(q=0;q<r.length;r.length===b8||(0,B.p)(r),++q){p=r[q]
w=p.db
w.toString
b5.aag(p,w)}return new A.ku(B.ea(r,B.y(r).c),C.j)}if(t==null)return b6
if(t.Q||t.y!=null){o=B.b("^(?:(?:call|name) (?:it|that) |(?:it's|it is|that's) (?:called )?|(?:called|named) |it should be (?:called )?|rename (?:it|that) (?:to )?|let's (?:say|call it) |maybe )?((?:[a-z][^ ]+)(?: (?:and |& )?[a-z][^ ]+)?)$",!0,!1).q(u)
n=o==null?b6:o.b[1]
if(n==null)n=""
s=n.length
m=!1
if(s!==0)if(t.Q||b5.d==="!!"||o.b[0].length>s)if(!$.j_().j(0,n)){s=$.axg()
s=!s.b.test(u)&&b5.DE(n).length!==0}else s=m
else s=m
else s=m
if(s){l=n.split(b7).length
b5.oU(B.c([t],x.R))
w=B.y(b8).i("n<1>")
k=B.w(new B.n(b8,new A.bDA(),w),w.i("u.E"))
b8=B.bj(k,k.length-l,b6,B.y(k).c)
j=new A.bx(D.e_,new B.au(b8,new A.bDB(),b8.$ti.i("au<aN.E,i>")).aa(0,b7),n,0,b6,!1,!1,0,b6,!1,b6,!1)
if(t.at){t.y=A.cV9(j)
t.Q=!1}else b5.a.YU(t,j)
return new A.ku(B.aJ([t],x.a),C.j)}}i=b5.Yw(u,t)
if(i!=null)return i
if(t.x!=null&&t.w!=null){s=B.b("^(?:it was |that was )?(?:the )?(?:other way (?:a)?round|reverse(?:d)?|opposite|backwards|vice versa|swapped)$",!0,!1)
s=s.b.test(u)}else s=!1
if(s){b5.oU(B.c([t],x.R))
h=t.w
t.w=t.x
t.x=h
return new A.ku(B.aJ([t],x.a),C.j)}s=$.dy6()
g=s.q(u)
f=b5.rH(u)
e=B.aD(new B.n(w,new A.bDC(),v))
m=!1
if(e!=null){d=f==null
if(!d||g!=null)if(!C.c.C(b8,new A.bDD())){m=B.b("^(?:ref ?)+(?:was |were )?(?:too|also|as well|the same)$",!0,!1)
d=d?b6:f.b
if(d==null)d=C.b.F(u,s,"ref")
m=m.b.test(d)}}if(m){m=f==null?b6:f.a
if(m==null)m=w
d=B.y(m).i("n<1>")
a0=B.w(new B.n(m,new A.bDE(e),d),d.i("u.E"))
m=e.db
m.toString
if(a0.length===0)return b6
d=e.d.l(0,m.d)
a1=!d
a2=e.ax==m.ax
a3=!a2
j=e.b!=m.b||e.y!=m.y
a4=e.e!==m.e
if(!d||!a2||j||a4){b5.oU(a0)
for(b8=a0.length,q=0;q<b8;++q){p=a0[q]
if(a1)p.d=e.d
if(a3)p.ax=e.ax
if(j){p.b=e.b
p.y=e.y}if(a4)p.e=e.e}return new A.ku(B.ea(a0,B.y(a0).c),C.j)}}a5=B.b("(?: |^)(?:except|but|apart from|besides|other than)(?: for)? (.+)$",!0,!1).q(u)
a6=B.b("^(?:only|just) (?:keep |book |the |save )|^keep only |^keep (?!it)",!0,!1).q(u)
m=f==null
d=!m
if(d&&a5!=null&&g!=null){b8=a5.b
m=b8[1]
m.toString
m=b5.rH(m)
a7=m==null?b6:m.a
if(a7==null)a7=C.j
if(a7.length===0)return b6
a0=B.w(new B.n(w,new A.bDF(a7),v),v.i("u.E"))
w=$.axg()
if(w.b.test(u))return b5.ux(a0)
return b5.a7S(a0,C.b.W(C.b.F(C.b.P(u,0,b8.index),s,b7)),!0,!0)}a2=!1
if(d)if(a6!=null){a2=B.b("\\d",!0,!1)
a2=!a2.b.test(u)}if(a2){b8=B.w(new B.n(w,new A.bDG(f),v),v.i("u.E"))
return b5.ux(b8)}v=$.axg()
if(v.b.test(u)){a2=B.b("\\d",!0,!1)
a8=m?b6:f.b
if(a8==null)a8=u
a2=!a2.b.test(a8)}else a2=!1
if(a2){if(g==null){b8=B.b("\\bstart over\\b",!0,!1)
b8=b8.b.test(u)}else b8=!0
if(b8)return b5.ux(w)
if(d)return b5.ux(f.a)
return b5.DE(C.b.F(u,v,b7)).length===0?b5.ux(B.c([t],x.R)):b6}v=B.b("^(?:start (?:over|again|from scratch)|delete everything|clear (?:it|all|everything))$",!0,!1)
if(v.b.test(u))return b5.ux(w)
if(g!=null&&m)return b5.a7S(w,C.b.W(C.b.F(u,s,b7)),!0,!0)
if(d){a0=f.a
a9=f.b
w=b5.b
v=J.aW(w)
b0=B.aD(v.aW(w,new A.bDH()))
s=b5.d
if(s==="!!"&&a9==="ref"&&b0!=null){b8=b0.db
b8.toString
b5.aag(b0,b8)
b8=B.aJ([b0],x.a)
b8.B(0,b5.ux(a0).a)
return new A.ku(b8,C.j)}b1=C.b.ad(a9,"ref")||C.b.j(a9," ref")
m=B.b("\\bref (?:(?:actually|really|also|only|should|too) )*(?:was|were|is|are|be|came|cost|costs|goes|belongs|wasn't|isn't|has|had|needs)\\b|^(?:change|make|move|put|set|update|switch|correct|edit|mark) ",!0,!1)
m=!m.b.test(a9)
b2=!0
if(m)if(s.length===0){if(!b5.e){s=B.b("^(?:the |)(?:first|second|third|last)",!0,!1)
s=s.b.test(u)}else s=b2
b2=s}b3=new B.n(b8,new A.bDq(),B.y(b8).i("n<1>")).gt(0)
if(b1)b8=b3>0&&!b2
else b8=!0
if(b8)return b6
b8=B.b("\\b(?:another|again|also got)\\b",!0,!1)
if(b8.b.test(u)&&b3>0)return b6
b8=B.b("\\bref\\b",!0,!1)
b8=B.E(a9,b8,b7)
s=B.b("\\s+",!0,!1)
b8=C.b.W(B.E(b8,s,b7))
b4=b5.aE6(a0,b8,!m||b2,!0)
if(b4!=null)return b4
if(b3===0)b8=b5.DE(B.E(a9,"ref",b7)).length===0&&v.gt(w)>1
else b8=!1
if(b8){for(b8=v.gJ(w);b8.k();)b8.gu().dy=!1
C.c.gH(a0).dy=!0
return new A.ku(B.H(x.a),C.j)}return b6}return b5.aE5(B.c([t],x.R),u,!1)},
aag(d,e){d.a=e.a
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
d.fr=e.fr
d.db=null},
ux(d){var w,v,u
this.oU(d)
for(w=d.length,v=0;v<w;++v){u=d[v]
u.dy=u.e=!1}return new A.ku(B.ea(d,B.y(d).c),C.j)},
DE(d){var w,v,u,t,s,r=B.c([],x.U)
for(w=d.split(" "),v=w.length,u=0;u<v;++u){t=w[u]
s=B.b("^[a-z\xe0-\xff]",!0,!1)
if(s.b.test(t))r.push(A.oJ(t,t))}r=A.uI(r)
w=B.y(r).i("n<1>")
r=B.w(new B.n(r,new A.bD5(),w),w.i("u.E"))
return r},
TV(e3,e4,e5,e6,e7){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0=this,e1=null,e2=" "
if(e3.length===0)return e1
w=B.b("(?<![^ ])(?:that|it|this|they|those|these|them)(?:'s|'re)?(?![^ ])",!0,!1)
v=!e7
u=!0
if(v)if(!e6){t=B.b("^(?:(?:that|it|this|they|those|these)(?:'s|'re| was| is| were| are| should| came| cost| actually| only| goes| belongs| counts| wasn't| isn't| has| had| did)|(?:change|correct|make|put|move|set|mark|update|switch|book|log|pay) (?:that|it|this|them|those)|should be|was|were|is)(?= |$)",!0,!1)
t=t.b.test(e4)
u=t}t=e0.c
s=B.y(t).i("n<1>")
r=s.i("u.E")
q=B.w(new B.n(t,new A.bCK(),s),r)
p=B.aD(new B.n(t,new A.bCL(),s))
o=B.w(new B.n(t,new A.bCM(),s),r)
if(o.length>1){r=B.b("\\bnot (?:\\w+ )?@.*@",!0,!1)
r=r.b.test(e4)}else r=!1
if(r)n=o[1].z
else{r=B.a1(o)
n=r==null?e1:r.z}m=C.c.gH(e3).z!=null&&!C.c.C(t,new A.bCW())?A.ebP(e4,e0.a.gqZ()):e1
l=B.aD(new B.n(t,new A.bCX(),s))
k=B.a1(new B.n(t,new A.bCY(),s))
s=m==null
r=s?e4:C.b.F(e4,B.b("\\b(?:until|till|til|through|ends?|ending|stops|expires|runs out) .*",!0,!1),e2)
r=B.E(r,w,e2)
j=B.b("[\\^@%*]|\\$?\\d+(?![a-z\\d])",!0,!1)
i=B.E(r,j,e2)
h=C.c.gH(e3)
g=B.b("\\b(?:split|shared?|divid(?:e|ed))\\b(?:.* (?:by|in|into|between|among) (two|three|four|\\d+)| (\\d+|two|three|four) ways)?|\\bhalf\\b",!0,!1).q(e4)
if(g!=null){r=q.length
if(r!==0)if(r===1){r=B.b("\\b(?:by|in|into|between|among)\\b\\D{0,3}\\d|\\bways\\b",!0,!1)
r=r.b.test(e4)}else r=!1
else r=!0
r=r&&!C.c.C(e3,new A.bCZ())}else r=!1
if(r){r=g.b
f=r[1]
if(f==null)f=r[2]
r=D.dFj.h(0,f)
if(r==null)r=B.aZ(f==null?"":f,e1)
if(r==null){r=B.a1(q)
r=r==null?e1:r.e
e=r}else e=r
if(e==null)e=2
if(e>=2&&e<30){e0.oU(e3)
for(v=e3.length,d=0;d<v;++d){a0=e3[d]
t=a0.a
s=Math.abs(C.h.a5(Math.abs(t)/e))
a0.a=t<0?-s:s}return new A.ku(B.ea(e3,B.y(e3).c),C.j)}}r=B.b("^(?:(?:and|the|it was|that was|make it|make that|add) )*(?:twice|two of (?:those|them)|same (?:thing )?again|(?:it |that |this )?again|once more|another one|one more)$",!0,!1)
if(r.b.test(e4)&&q.length===0&&e4.split(e2).length<6&&e0.DE(i).length===0){a1=C.c.gH(e3).aS()
a1.db=null
if(p!=null)a1.oI(p.w,e0.a.d)
return new A.ku(B.H(x.a),B.c([a1],x.R))}a2=e0.DE(i)
r=q.length===0
a3=!r
a4=0
a5=0
if(a3){e=C.c.gH(q)
j=q.length
if(j===2){j=B.b("^[^\\d$]*\\$?\\d+ (?:and )?(?:not|instead of) ",!0,!1)
if(j.b.test(e4))e=C.c.gE(q)
else{j=B.b("\\bnot (?:for )?\\$?\\d+|from \\$?\\d+ to|\\d+ to \\$?\\d+",!0,!1)
if(!j.b.test(e4)){if(e6&&e3.length===2&&a2.length===0){e0.oU(e3)
for(v=e0.a,a6=0;a6<2;++a6){t=e3[a6]
s=Math.abs(v.fd(q[a6],e0.md(t)))
t.a=t.a<0?-s:s}return new A.ku(B.ea(e3,B.y(e3).c),C.j)}return e1}}}else if(j>2)return e1
a7=e0.a.fd(e,e0.md(h))
j=!1
if(q.length===1)if(a2.length===0)if(a7===Math.abs(h.a)){j=B.b("\\b(?:said|not|wrote|have|isn't|wasn't)\\b",!0,!1)
j=j.b.test(e4)}if(j)return new A.ku(B.H(x.a),C.j)
j=B.b("\\d (?:more|extra|on top|higher)\\b|\\b(?:plus|add) (?:another |an extra )?\\$?\\d+|\\d tip\\b|tip (?:of|was) ",!0,!1)
if(j.b.test(e4)){j=B.b("\\b(?:including|included|with) ",!0,!1)
j=!j.b.test(e4)}else j=!1
if(j)a5=a7
else{j=B.b("\\d (?:less|lower|cheaper|off|discount|dollar coupon|(?:pound |euro )?(?:coupon|voucher|discount))\\b|\\b(?:minus|less|take off|knock off) \\$?\\d+",!0,!1)
if(j.b.test(e4))a5=-a7
else a4=a7}if(e6&&a5===0)return e1
a8=!0
if(e0.d.length===0)if(!e0.e){if(!u)if(!e5)if(q.length!==2){j=!1
if(a5!==0)if(a2.length===0){j=B.b("more|tip|less|extra|off|top|minus|add|coupon|voucher|discount",!0,!1)
j=j.b.test(e4)}if(!j){j=B.b("\\b(?:flat|even|make|exactly|should be)\\b",!0,!1)
j=j.b.test(e4)}else j=a8}else j=a8
else j=a8
else j=a8
a8=j}if(!a8)return e1}j=e0.d
a9=j==="!!"
b0=!1
if(a9)if(a2.length===1)if(C.c.gU(a2).c.length>3)if(e4===C.c.gU(a2).c)if(q.length===0)if(A.dJ(a2).length===0)if(e0.a.a.giZ().nn(e4)==null){b1=B.b("^(?:perfect|cool|fine|okay|stop|done|exactly|really|never|please|thanks|cancel|leave|listen|enough|finished|everything|nothing|great|good|sure|later|continue|help|hello|honey)$",!0,!1)
if(!b1.b.test(e4))b0=!(h.x!=null&&h.w!=null)&&!h.at}if(b0){e0.oU(B.c([h],x.R))
h.c=A.lf(C.c.gU(a2).b)
h.as=h.y=h.b=null
return new A.ku(B.aJ([h],x.a),C.j)}b2=e1
b3=e1
if(a2.length!==0){b0=x.U
b1=B.c([],b0)
for(b4=t.length,d=0;d<t.length;t.length===b4||(0,B.p)(t),++d){b5=t[d]
if(b5.a===D.al)b1.push(b5)}b6=A.dJ(b1)
b1=e0.a.a
b4=b1.giZ()
b7=B.y(a2).i("au<1,i>")
b8=b4.nn(new B.au(a2,new A.bD_(),b7).aa(0,e2))
b9=B.b("^ *(?:(?:put|move|file|log|book|goes|belongs|belong|count|should|be|go|change|set|is|was|are|were) +)*(?:in|into|under|to|as)\\b",!0,!1)
c0=b9.b.test(i)
b9=B.b("^in .*\\b(?:we|i)\\b",!0,!1)
if(b9.b.test(e4)&&!u)return e1
b9=!u
c1=!0
if(b9)if(!e5){if(!a9)c2=c0&&q.length===0
else c2=c1
c1=c2}if(!c1)return e1
if(a3&&b9&&!a9&&!e5)return e1
a9=!1
if(a3)if(j==="!")if(v){v=B.b("^(?:that|it)",!0,!1)
v=!v.b.test(e4)}else v=a9
else v=a9
else v=a9
if(v)return e1
v=B.c([],b0)
for(a9=t.length,d=0;d<t.length;t.length===a9||(0,B.p)(t),++d){b5=t[d]
if(b5.a===D.al){b0=$.cQr()
b0=!b0.b.test(b5.c)}else b0=!1
if(b0)v.push(b5)}c3=b1.p7(v)
c4=c3.a
c5=c3.b
c6=c3.c
if(b8!=null&&!C.c.C(b6,new A.bD0()))b2=b8
else if(b6.length!==0||b4.GP(i)!=null){if(c6!=null)h.as=c6
b3=c5
b2=c4}else if(c0&&q.length===0&&u&&a2.length<4){e0.oU(e3)
for(v=e3.length,d=0;d<e3.length;e3.length===v||(0,B.p)(e3),++d)e3[d].as=new B.au(a2,new A.bD1(),b7).aa(0,e2)
return new A.ku(B.ea(e3,B.y(e3).c),C.j)}else{v=B.b("\\b(?:for|at|from|with) [a-z]",!0,!1)
if(v.b.test(i)&&u&&r)if(h.c.length!==0){if(p==null&&n==null&&l==null)return e1}else b3=c5
else if(p==null&&n==null&&l==null&&r&&k==null)return e1}}c7=e1
if(h.z!=null&&l==null&&r){c8=B.b("(?<![^ ])(?:(?:the )?((?:\\d{1,2}(?:st|nd|rd|th)|(?:20|30) (?:first|second|third|fourth|fifth|sixth|seventh|eighth|ninth)|first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth|thirteenth|fourteenth|fifteenth|sixteenth|seventeenth|eighteenth|nineteenth|twentieth|thirtieth)))(?![^ ])",!0,!1).q(e4)
if(!(c8==null)){v=c8.b[1]
v.toString
v=A.zN(v)
c7=v}}v=B.b("\\b(?:income|money in|i got that|i received that|a refund|refunded)\\b",!0,!1)
c9=v.b.test(e4)&&u
v=B.b("\\b(?:an? expense|money out|i spent that)\\b",!0,!1)
d0=v.b.test(e4)&&u
v=B.b("\\bround(?:ed)?(?: (?:it|that))?(?: up)?$",!0,!1)
d1=v.b.test(e4)
if(!(!r||p!=null||n!=null||l!=null||k!=null||b2!=null||b3!=null||c9||d0||d1||c7!=null||!s))return e1
if(a2.length!==0&&b2==null&&b3==null&&!u&&j.length===0&&k==null)return e1
e0.oU(e3)
for(v=e3.length,t=k==null,j=!t,a9=n!=null,b0=l!=null,b1=p!=null,b4=c7!=null,s=!s,b7=Math.abs(a4),b9=a5!==0,c2=-b7,d2=e0.a,d3=d2.d,d4=b3!=null,d5=b2==null,d6=!d5,d=0;d<e3.length;e3.length===v||(0,B.p)(e3),++d){a0=e3[d]
if(a3)if(b9){d7=a0.a
a7=Math.abs(d7)+a5
if(a7<=0)a0.e=!1
else{d8=Math.abs(a7)
a0.a=d7<0?-d8:d8}d7=B.b("\\btip\\b",!0,!1)
if(d7.b.test(e4))a0.fr=a5}else a0.a=a0.a<0?c2:b7
if(s&&a0.z!=null){d9=a0.z
a0.z=new B.f7(d9.a,d9.b,d9.c,m,d9.e)}if(b4&&a0.z!=null){d7=a0.z
d7.toString
d7=d7.Qa(B.ar(2024,1,c7,0,0,0,0),d2.gqZ())
a0.z=d7
a0.d=d7.c}if(d1&&r){d7=Math.abs(C.h.eO(Math.abs(a0.a)/100)*100)
a0.a=a0.a<0?-d7:d7}if(a0.at)continue
if(b1){d7=p.w
d7=d7===0?d3:B.ar(B.O(d3),B.X(d3),B.ag(d3)-d7,12,0,0,0)
a0.d=d7
d8=a0.z
if(d8!=null)a0.z=d8.Qa(d7,d2.gqZ())}if(b0)if(l.y){a0.z=null
a0.d=d3}else{d7=l.x
a0.z=d7
a0.d=d2.ZD(d7,0)}if(a9)if(a0.x!=null&&a0.w!=null){d7=B.b("\\b(?:from|out of) @",!0,!1)
if(d7.b.test(e4)||n.a===a0.x){d7=n.a
if(d7===a0.x)a0.x=a0.w
a0.w=d7}else{d7=n.a
if(d7===a0.w)a0.w=a0.x
a0.x=d7}}else a0.ax=n.a
if(j)d2.YU(a0,k)
if(!(a0.x!=null&&a0.w!=null)){if(d6){a0.b=b2.a
a0.y=null
a0.f=a0.Q=!1
a0.as=null}if(d4&&b3.length!==0)a0.c=b3
if(d4&&d5&&a0.y==null&&t&&A.dJ(a2).length!==0)a0.b=null}if(c9)a0.a=Math.abs(a0.a)
if(d0)a0.a=-Math.abs(a0.a)}return new A.ku(B.ea(e3,B.y(e3).c),C.j)},
a7S(d,e,f,g){return this.TV(d,e,f,g,!1)},
aE6(d,e,f,g){return this.TV(d,e,f,!1,g)},
aE5(d,e,f){return this.TV(d,e,f,!1,!1)},
md(d){var w,v,u,t=B.c([],x.U),s=d.z
if((s==null?null:s.a)!==C.bG)for(s=d.c.toLowerCase().split(" "),w=s.length,v=0;v<w;++v){u=s[v]
if(u.length!==0)t.push(A.oJ(u,u))}return t},
Yw(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null
if(B.b("^(?:(?:of (?:that|which|it)|including|that includes|which includes|it included|from that) (?:about )?\\$?\\d+|\\$?\\d+ (?:of (?:that|which|it|those)|from that)) ?(?:(?:was|were|is|went|goes|for|on|to|a|the) )*(.+)$",!0,!1).q(d)==null){w=B.b("^of (?:that|which|it) (?:[a-z][^ ]* ){1,3}\\$?\\d+$",!0,!1)
w=!w.b.test(d)}else w=!1
if(!w)w=e.x!=null&&e.w!=null
else w=!0
if(w)return j
w=this.c
v=B.y(w).i("n<1>")
u=B.a1(new B.n(w,new A.bDj(),v))
if(u==null||new B.n(w,new A.bDk(),v).gt(0)>1)return j
v=B.c([],x.U)
for(t=w.length,s=0;s<w.length;w.length===t||(0,B.p)(w),++s){r=w[s]
if(r.a===D.al)v.push(r)}w=this.a
q=w.fd(u,v)
if(q<=0||q>=Math.abs(e.a))return j
t=B.b("\\btips?\\b",!0,!1)
if(t.b.test(d)){e.fr=q
return new A.ku(B.aJ([e],x.a),C.j)}p=w.a.p7(v)
o=p.a
n=p.b
t=o==null
if(t&&n.length===0)return j
m=x.R
this.oU(B.c([e],m))
e.bq(Math.abs(e.a)-q)
l=e.a<0?-q:q
t=t?j:o.a
k=new E.aM(l,t,n,e.d,w.UQ(v),j,j,j,!1,!1,e.ax)
k.as=p.c
return new A.ku(B.aJ([e],x.a),B.c([k],m))}}
A.Gf.prototype={
giZ(){var w=this.ch
return w===$?this.ch=new A.aG4(this.a):w},
aT(d,e,f){return A.zx(this,d,e,f==null?new B.a9(Date.now(),0,!1):f).iQ()},
Fp(d,e){return this.aT(d,e,null)},
BI(d,e){var w,v,u
if(d.length===0)return!1
w=B.c([],x.R)
for(v=d.length,u=0;u<d.length;d.length===v||(0,B.p)(d),++u)w.push(d[u].aS())
w=this.Fp(w,e).c
return w.gaH(w)},
eW(d){var w=A.di(d).a
if(C.c.C(w,new A.aHh())||new B.n(w,new A.aHi(),B.y(w).i("n<1>")).gt(0)>=9)return!1
return A.dJ(w).length!==0||this.jP(d).a!=null},
cV(d){return this.jP(d).a},
jP(d){var w=this.p7(A.di(d).a),v=w.a,u=w.b,t=v==null?null:v.a
return new B.d(t,u.length===0?null:u.toLowerCase())},
vg(d,e){var w=this.giZ().nn(d)
w=w==null?null:w.a
return w==null?this.jP(d+" "+e).a:w},
qQ(d){var w,v=A.di(d)
this.H_(v)
w=v.a
w=B.a1(new B.n(w,new A.aHo(),B.y(w).i("n<1>")))
return w==null?null:w.z.a},
gXt(){var w,v=this,u=v.CW
if(u===$){w=new A.aHb(v).$0()
v.CW!==$&&B.aC()
v.CW=w
u=w}return u},
ga1H(){var w,v,u=this.b
if(u.length===0)u=null
else{w=B.y(u).i("n<1>")
v=B.a1(new B.n(u,new A.aHj(),w))
w=v==null?B.a1(new B.n(u,new A.aHk(),w)):v
u=w==null?C.c.gE(u):w}return u},
gb8e(){var w=B.a1(J.bK(this.gXt(),new A.aHd()))
return w==null?null:w.b},
gSd(){var w=B.a1(J.bK(this.gXt(),new A.aHp()))
w=w==null?null:w.b
if(w==null){w=this.b
w=B.a1(new B.n(w,new A.aHq(),B.y(w).i("n<1>")))}return w},
H_(d){var w,v,u,t,s,r,q=this.b
if(q.length===0)return
for(w=J.a_(this.gXt());w.k();){v={}
u=w.gu()
v.a=v.b=null
t=v.b=u.a
v.a=u.b
s=B.f2(t)
u=B.b("^(?:cash|paypal|pay pal|savings account|checking|checking account|current account|credit card)$",!0,!1)
r=u.b.test(t)||C.c.C(q,new A.aHm(v))?B.b("(?<![^ ])(?:"+("(?:my |the |our |a )?"+s)+")(?![^ ])",!0,!1):B.b("(?<=(?:^| )(?:with|by|in|from|to|into|onto|on|via|using|through|out of|off|of|and|between|paid|was|is|it|not|both|all|them|actually|rather|then|,|\\.|!|@|^) (?:my |the |our |a )?)"+s+"(?= |$)",!0,!1)
d.bT(r,new A.aHn(v,d))}},
p7(d){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=B.y(d),h=new B.eg(new B.n(d,new A.aHe(),i.i("n<1>")),new A.aHf(),i.i("eg<1,i>")).aa(0," "),g=A.G9(A.dJ(d),d),f=A.uI(d),e=A.dVU(f)
i=this.giZ()
w=i.GP(h)
if(w!=null)return new B.aP(w,g==null?e:A.cS6(g,w),j)
for(v=f.length,u=this.a,t=B.y(u).i("n<1>"),s=g==null,r=!s,q=0;q<f.length;f.length===v||(0,B.p)(f),++q){p=f[q]
o=B.a1(new B.n(u,new A.aHg(p),t))
if(o!=null)n=!r||g.c===p.c
else n=!1
if(n)return new B.aP(o,!r||f.length===1?"":A.cS6(g,o),j)}for(v=u.length,t=" "+h+" ",q=0;q<u.length;u.length===v||(0,B.p)(u),++q){o=u[q]
m=o.b.toLowerCase()
n=!1
if(!o.f)if(B.et(m," ",0))n=B.et(t," "+m+" ",0)
if(n){if(r){i=g.c
i=B.et(m,i,0)}else i=!0
l=i?"":g.d
i=B.E(l,"_"," ")
return new B.aP(o,i.length===0?i:i[0].toUpperCase()+C.b.a6(i,1),j)}}if(s)return new B.aP(j,e,j)
k=i.a0C(g)
o=k.a
return new B.aP(o,A.cS6(g,o),k.b)}}
A.c4f.prototype={
dn(d,e){var w,v,u=this,t=$.d8X.h(0,d)
if(t==null){t=B.b(d,!1,!1)
$.d8X.p(0,d,t)}w=t.q(u.b)
if(w==null)return!1
e.$1(w)
t=C.b.di(u.b,w.b.index,w.gbr()," , ")
v=B.b("\\s+",!1,!1)
u.b=B.E(t,v," ");++u.ch
return!0},
aI9(){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,a0="^\\W*(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) paid (?:for )?(?:the |a )?",a1="\\b(?:my |the )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) (?:other )?(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them)) and (?:i|me)\\b",a2=y.c,a3="[.,]+$"
e.dn("\\b(?:(?:which |it )?(?:was |were |is |are )?(?:normally|originally|usually|regularly)(?: (?:costs?|was|were|priced at))?|reduced from|marked down from|down from|instead of|list price|full price)(?: (?:the )?(?:normal|usual|original|regular))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c4h(e))
if(e.c==null)e.dn("([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:normally|originally|usually|full price|before)\\b",new A.c4i(e))
e.dn("\\b(?:it was )?buy (?:one|two|three|\\d) get (?:one|two|\\d) free(?: on)?",new A.c4j(e))
w=B.b("^[^\\d]*\\d.*(?:sale|make it|(?:got|bought) (?:it|them) for)",!1,!1)
v=e.b
if(w.b.test(v))e.dn("\\b(?:(?:it|is|was|but|now|and|got|i) )*(?:on sale (?:for|at)|(?:told|asked) (?:him|her|them) to make it|(?:got|bought) (?:it|them) for) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c4u(e))
e.dn("\\b(?:(?:with|got|get|at|and|for|on|had|minus|less|a|an|the|i|another|extra) )*(\\d{1,2}) ?(?:percent|%) (?:(?!(?:tip|tax|each|of)\\b)[a-z]+ ){0,2}?(?:off|discount|code|card|coupon|voucher|reduction|cheaper|less|reduced)(?: (?:with|for|on|of|from)(?: (?:it|that|the code|the app|the sale))?)?",new A.c4F(e))
e.dn("\\b(?:(?:with|got|and|at|a|it was|was) )*(?:minus|less|discounted|reduced|discount(?: of)?|cut|knocked down)(?: by)? (\\d{1,2}) ?(?:percent|%)",new A.c4Q(e))
e.dn("\\b(?:(?:for|at|was|were|got|it) )*half (?:price|off)(?: (?:on|for))?",new A.c50(e))
e.dn("\\b(?:(?:plus|with|and|a|gave|added|left|i) )*(\\d{1,2}) ?(?:percent|%) tip",new A.c59(e))
e.dn("\\b(?:(?:with|at|for|got|and|a|one) )*((?:half|third|quarter|fifth)) off(?: (?:on|of))?",new A.c5a(e))
e.dn("\\b(?:i )?(?:paid )?two thirds(?: of(?: (?:it|that))?)?",new A.c5b(e))
w=B.b("\\d.*\\d",!1,!1)
v=e.b
if(w.b.test(v))e.dn("\\b(?:(?:and|plus|with|then|i|another|extra|a|added|gave|left|paid) )*(?:tipped(?: (?:him|her|them))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))|([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:for |of |in )?(?:the )?(?:tip|delivery(?: fee)?|shipping|postage|service(?: (?:charge|fee))?|booking fee|fees))",new A.c5c(e))
e.dn("\\b(?:and |but |so )?i only had (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: so)?",new A.c4k())
if(!e.dn("\\b(?:(?:with|used|using|had|have|got|and|minus|less|a|an|my|the|i|we|there was) )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:in |of |worth of |(?:student|member|staff|family|loyalty) )?(?:gift card|voucher|coupon|discount|rebate|(?:store )?credit|promo code|credit note)(?!(?: (?:for|of|worth|saved me|took off|took|covered|paid|was))+ \\D?\\d)(?: (?:on|for|off|from|at)(?= ))?",new A.c4l(e)))if(!e.dn("\\b(?:(?:with|used|using|had|have|got|and|minus|less|a|an|my|the|i|we|there was) )*(?:gift card|voucher|coupon|discount|rebate|(?:store )?credit|promo code|credit note)(?: (?:for|of|over|worth|saved me|took off|took|covered|paid|was))* ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: off)?(?: (?:on|for|off|from)(?= ))?",new A.c4m(e)))e.dn("\\b(?:(?:with|got|and|minus|less|a|i|we|they|knocked|took) )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:off|cheaper|knocked off|taken off|cash ?back)(?: (?:it|that|the price|with [a-z ]+))?",new A.c4n(e))
e.dn("\\b(?:and |my |the )*change from (?:a |the )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) was ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c4o(e))
e.dn("\\b(?:(?:and|i|got|with|had|received|they|gave|me|the|was) )*([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:back|change|in change|as change)(?: from (?:them|the cashier))?(?= |,)",new A.c4p(e))
if(e.f==null)e.dn("\\b(?:(?:and|i|with|the|my) )*(?:got back|change(?: was| of)?) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c4q(e))
if(e.f!=null)if(!(e.dn("\\bfrom (?:the |a |my )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:note|bill))?(?: (?:that )?i gave(?: them)?)?(?: (?:at|for|in))?",new A.c4r(e))||e.dn("\\b(?:(?:and|i|we) )*(?:gave|paid with|handed(?: over)?|paid|put down)(?: (?:them|him|her|the cashier|the driver))?(?: with)?(?: a)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:note|bill))?(?: (?:for|at|on))?",new A.c4s(e))))return d
w=B.b("^[^\\d]*\\d.*(?:returned|(?:sent|brought|took) back)",!1,!1)
v=e.b
if(w.b.test(v))e.dn("\\b(?:(?:and|but|then|i|we) )*(?:returned|(?:sent|brought|took) back) (?:the |a |an |one |my |some )*[a-z]+(?: [a-z]+)? (?:for|worth|at) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c4t(e))
w=B.b("^[^\\d]*\\d",!1,!1)
v=e.b
if(w.b.test(v))e.dn("\\b(?:(?:and|but|then|i|we) )*(?:returned|sent|brought|took|gave) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: worth)? of (?:it|that)(?: back)?",new A.c4v(e))
e.dn("\\b(?:and |but )?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:pa(?:id|ys?|ying)|is paying|cover(?:ed|s)|chipped in|takes|took|reimburse[sd]|gave|gives?|(?:is |are )?giving)(?: me)?(?: back)? (?:a |one )?((?:half|third|quarter|fifth))(?: (?:of (?:it|that)|back))*(?= |,)",new A.c4w(e))
e.dn("\\b(?:and |but )?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:pa(?:id|ys?|ying)|cover(?:ed|s)?|reimburses?|reimbursed) (\\d{1,2}) ?(?:percent|%)(?: of (?:it|that))?",new A.c4x(e))
e.dn("\\b(?:and |but )?i(?: only)? (?:paid|pay|cover|covered) (\\d{1,2}) ?(?:percent|%)(?: of (?:it|that))?",new A.c4y(e))
e.dn("\\b(?:and |but )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: of (?:it|that))? (?:was|is|were|are) for (?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?)[ ,]+(?:(?:and|but|who) )?(?:she |he |they )?(?:will )?(?:pa(?:id|ys?)|gave|gives?|owes?)(?: (?:me|it|that))*(?: back)?",new A.c4z(e))
u=B.b("\\b(?:there were )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) of them\\b",!1,!1).q(e.b)
if(u!=null){e.dn("\\b(?:and |but )?(?:they )?each(?: of them)? (?:gave|paid|sent|gives|pays|owes?|owe) me (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: back)?",new A.c4A(e,u))
if(e.ax)e.dn("\\b(?:there were )?(?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) of them\\b",new A.c4B())}e.dn("\\b(?:and |but )?(?:my )?[a-z]+(?:'s|\u2019s) (?:half|share|part|third|portion) (?:is|was|came to|comes to) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c4C(e))
e.dn("\\b(?:and |but )?(?:my )?(?!(?:i|we|it|that|and)\\b)[a-z]+ and (?:my )?(?!(?:i|me|it)\\b)[a-z]+ (?:(?:both |each )(?:ow(?:e|ed)|gave|paid|pay|give|sent)(?: me)? (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:each|apiece|back))*|(?:ow(?:e|ed)|gave|paid|pay|give|sent) me (?:back )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:each|apiece))(?= |,)",new A.c4D(e))
w=B.b("^[^\\d]*\\d.*\\bsold\\b",!1,!1)
v=e.b
if(w.b.test(v))e.dn("\\b(?:and |but |then |i )*sold (?:one|a|the|my|two)(?: [a-z]+){0,3} for ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c4E(e))
for(t=0;t<3;++t)if(!e.dn("\\b(?:(?:and|but|with|then) )*(?:(my |our |the )?(?:other )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)|each)(?: of)? ?(?:my |other )?(?:(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them)) )?|(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) |(?<=, *)[a-z]+ and [a-z]+ (?:(?:each|both) )?)(?:(?:is|are|will|has|have|already|both|each|all|then) )*(?:pa(?:id|ys?|ying)|cover(?:ed|s|ing)?|g[ai]v(?:es?|ing)|sent|sends|chip(?:s|ped)? in|chipping in|ow(?:es?|ed)|puts? in|threw in|throws in|contribut(?:ed|es?)|venmoed|transferred|took(?: over)?|takes|got|had)(?: me)?(?: back)?(?: (?:for|her|his|their))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))((?: (?:back|each|apiece|of it|of that|himself|herself|themselves|towards it|for (?:it|that|his|hers|theirs|her|their part)|back to me|(?:in |by |on )?(?:cash|paypal|venmo)))*)(?= |,)",new A.c4G(e)))break
e.dn("\\b(?:and |but )?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:pa(?:id|ys?)|cover(?:ed|s)?|g[ao]t|takes|took) the (?:rest|other half|remainder|difference)",new A.c4H())
e.dn("\\b(?:and |but )?(?:my )?(?!i\\b)[a-z]+ the rest(?= |,)",new A.c4I())
e.dn("\\b(?:and |but )?(?:the rest|the other half) (?:is|was|are|were)? ?(?:paid by|covered by|on|for|from)? ?(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?)$",new A.c4J())
w=B.b(a0,!1,!1)
v=e.b
if(w.b.test(v))if(e.dn("\\b(?:and |but |so )?i (?:gave|paid|sent|owe) (?:her|him|them)(?: back)? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: back)?",new A.c4K(e)))e.dn(a0,new A.c4L())
e.dn("\\b(?:i )?(?:only )?(?:paid|owe|covered) ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) of (?:the |a |that )(?=[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c4M(e))
if(!e.dn("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?\\bmy (?:own )?(?:share|part|portion|bit|cut|half|third|quarter|fifth)(?: of (?:it|that|the (?:bill|total)))?(?: (?:is|was|came to|comes to|of|only|just|about))* ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))",new A.c4N(e)))if(!e.dn("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:of (?:it|that|them) )?(?:(?:is|was|were|are) )?(?:mine|for me|my (?:share|part|half|portion|bit|cut))\\b",new A.c4O(e)))if(!e.dn("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?\\bi(?:'m| am)? (?:(?:only|just|then|actually) )*(?:ow(?:ed?|ing)|pay(?:ing)?|paid|cover(?:ed|ing)?|put in|chipped in|contributed|had to pay)(?: (?:only|just))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?: (?:of (?:it|that)|for (?:it|mine)|towards it|for my (?:part|share)))?(?= ,|,| of the| $)",new A.c4P(e)))e.dn("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:each|apiece|a head|per head|a person|per person|for each(?: of us)?)\\b",new A.c4R(e))
if(e.d==null){w=B.b("\\b(?:dutch|split|own)\\b",!1,!1)
v=e.b
w=w.b.test(v)}else w=!1
if(w)e.dn("\\bmy (?:own )?(?!share|part|half)[a-z]+ (?:was |is )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?= |,)",new A.c4S(e))
if(e.d==null)e.dn("(?:(?:and|so|but|that is|that's|which makes|makes) )*(?:(?:only|just) )?(?:\\b(?:i(?:'m| am)? (?:(?:only|just) )*(?:pa(?:id|y|ying)|cover(?:ed|ing)?|ow(?:e|ed)|had) )?(?:my |a |one |the |only )*(?<!(?:every|each|per|the|1) )((?:half|third|quarter|fifth))(?! (?:an?|past|hour|price|time|day|one|month|week|pounds?|kilos?|liters?|dozen|bottle|groceries)\\b)(?: (?:of (?:it|that)|(?:is|was) mine|each|for me|is me|was me|of (?:the|that|a|this|our)(?= )))?(?= |,)|\\bwent halves(?: on)?)",new A.c4T(e))
e.dn(a1,new A.c4U(e))
e.dn("(?:^|,)[ ,]*(?:my )?(?!i\\b)[a-z]+,? (?:my )?[a-z]+,? and i(?= (?:split|shared?|halved|are s))",new A.c4V(e))
e.dn("\\b(?:split |shared )?(?:between|among) (?!(?:the )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)\\b)((?:(?:me|us|my|[a-z]+),? (?:and )?){2,5})(?= ,|$)",new A.c4W(e))
e.dn("\\b(?:and |but )?(?:(?:just|only) my (?:share|part|half)|i (?:only |just )?paid for (?:me|myself)(?: only)?|(?:(?:the )?others|every(?:one|body)(?: else)?|they|he|she|(?:my |our )?(?!(?:i|we|it|that|this|which|and|the|for|of|but|so|only|just|a|an|have|has|had|is|was|me|us|my|our)\\b)[a-z]+(?:-in)?) (?:already )?(?:paid|pays|will pay|gave|sent)(?: me)?(?: back)? (?:hers|his|theirs|(?:his|her|their) (?:share|part|half)))(?= |,)",new A.c4X(e))
for(w=["\\b(?:for |by |between |among |with )?(?:the |all )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) of us(?: (?:went|were there|shared(?: it)?|split(?: it)?|had|ate|got))?","\\b(?:split|divided?|shared?)?(?: it| that)?(?: (?:evenly|equally))? ?(?:between|among|by|across|into) (?:the )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))(?! and)(?: (?:ways|parts|(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))))?\\b","\\b(?:split|divided?|shared?)?(?: it| that)? ?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))[ -]ways?\\b","\\b(?:and )?(?:we were|there were|we are) ((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))(?: (?:people|persons|there))?(?: (?:at|for)(?= ))?"],v=w.length,s=0;s<v;++s)if(e.dn(w[s],new A.c4Y(e)))break
e.dn("\\b(?:(?:and|we|i|i'm|we're|are|will|were|was|went|go|going|together|it|that) )*(?:split(?:ting)?|shar(?:ed?|ing)|halved?|halving|divided?|dutch|fifty fifty|50 50|50/50|in half|halves|went in(?= on)|going in|together(?= with))\\b(?: (?:it|that|the bill|the cost|this|on(?= )))?(?: (?:evenly|equally|fairly|in half|down the middle|fifty fifty|50 50|50/50))?",new A.c4Z(e))
w=e.CW
if(w!=null&&e.z>2){e.x=e.x+w*(e.z-2)
e.z=0
e.as=!0}e.dn("(?:^|,|(?<=\\d ))[ ,]*((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) (?:players|(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))(?:,? (?:equal shares|equally|each the same)))(?= |,)",new A.c5_(e))
if(e.Q){e.dn("\\bfor ((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))(?: (?:people|persons))?(?= (?:was|is|came|cost)|,| ,)",new A.c51(e))
if(!e.dn("\\b(?:with|between) (?:my |the |our )?((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)) (?:other |of my )?(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))",new A.c52(e)))if(!e.dn("\\b(?:with|between) (?:me,? )?(?:my )?(?!(?:paypal|card|cash|credit|debit|a|an|the)\\b)[a-z]+(?:,? (?:and )?(?:my |me\\b)?(?!(?:paypal|card|cash)\\b)[a-z]*)?(?= ,|,| $| the | a | an )",new A.c53(e)))if(!e.dn(a1,new A.c54(e)))if(!e.dn("(?:^|,)[ ,]*(?:my )?[a-z]+ and (?:i|me)\\b",new A.c55(e)))e.dn("(?:^|,)[ ,]*(?:my )?[a-z]+,? (?:my )?[a-z]+,? and (?:i|me)\\b",new A.c56(e))
if(e.z===0&&!e.as)e.z=2}if(e.ch===0)return d
w=!1
if(e.y<1)if(e.c==null)if(!e.as){w=$.dEx()
w=w.b.test(e.a)}if(w)return d
if(e.as||e.d!=null)e.dn("\\bfor (?:the )?(?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)|both)(?: of us| people)?(?= |,)",new A.c57())
w=B.b(a2,!1,!1).ba(0,e.b)
r=B.w(w,B.G(w).i("u.E"))
if(r.length<=1){w=B.b("\\d ?(?:percent|%)",!1,!1)
v=e.b
w=w.b.test(v)}else w=!0
if(w)return d
w=e.b
v=B.b(a2,!1,!1)
w=B.E(w,v," ")
v=$.dEq()
w=B.E(w,v," ")
v=B.b("[^a-z&\\x27\u2019 -]",!1,!1)
w=B.E(w,v," ")
v=B.b("\\s+",!1,!1)
q=C.b.W(B.E(w,v," "))
if(q.length===0||q.split(" ").length>5)return d
p=A.dJ(A.di(q).a)
if(p.length===0||new B.n(p,new A.c58(),B.y(p).i("n<1>")).gt(0)>1)return d
if(e.at){w=B.b("^\\W*(?:\\d+ |two |three |four )?[a-z ]+? (?:at |for )?[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)) (?:each|apiece)",!1,!1)
w=w.b.test(e.a.toLowerCase())&&r.length!==0}else w=!1
if(w)return d
if(r.length===0)o=C.p
else{w=B.c([],x.s)
for(v=[C.b.P(e.b,0,C.c.gU(r).b.index),C.b.a6(e.b,C.c.gU(r).gbr())],n=v.length,s=0;s<n;++s){m=B.a1(A.dJ(A.di(v[s]).a))
m=m==null?d:B.a1(m.e.a)
if(m!=null)w.push(m)}o=w}if(o.length>1&&o[0]!==o[1])return d
w=new A.c5d(q)
l=!1
if(r.length!==0){v=B.b("[a-z]",!1,!1)
n=C.c.gU(r).b[0]
n.toString
if(v.b.test(n)){v=C.c.gU(r).b[0]
v.toString
v=C.h.S(A.bC(C.b.F(v,B.b(a3,!1,!1),"")),100)===0
l=v}}if(r.length===0)k=d
else if(l){v=C.c.gU(r).b[0]
v.toString
v=A.bC(C.b.F(v,B.b(a3,!1,!1),""))
k=v}else{v=C.c.gU(r).b[0]
v.toString
v=w.$1(A.bC(C.b.F(v,B.b(a3,!1,!1),"")))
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
if(v)if(Math.abs(h-k)<0.005)if(!e.ay)w=e.f==null||B.b(a2,!1,!1).ba(0,e.a).gt(0)<2
if(w)return d
f=h>=70&&h<=250?C.b.F(q,B.b("^(?:pair )?boots$",!1,!1),"pair of boots"):q
return f+" "+C.h.aq(h,2)}}
A.Os.prototype={
aZu(d,e,f,g){var w,v,u,t,s,r=null,q=B.aD(e),p=!0
if(q!=null)if(q.e)p=q.x!=null&&q.w!=null||q.z!=null
if(p)return r
w=$.dft().q(f)
p=!0
if(w!=null)if(A.d3h(q.c)){p=w.b[2]
p.toString
p=A.d3h(p)}if(p)return r
p=w.b
v=p[1]
v.toString
u=d.aT(e,v,g)
v=u.a
t=B.aD(v)
if((t==null?r:t.z)==null)return r
p=p[2]
p.toString
s=this.La(d,v,p,g)
p=B.bv(u.c,x.a)
p.B(0,s.c)
return new B.I(s.a,s.b,p)},
b4b(d,e,f){var w,v,u,t,s,r,q=this
if(q.dI.length===0){w=$.lK()
v=q.aZ
w=w.b.test(v)||J.aE(e.b)!==1}else w=!0
if(w)return!1
w=B.b("^\\W*[a-z]",!1,!1)
if(!w.b.test(f))return!1
u=A.di(q.aZ).a
t=A.di(f).a
w=!0
if(C.c.C(A.dJ(u),new A.aIq()))if(C.c.C(A.dJ(t),new A.aIr())){w=B.w(u,x.F)
C.c.B(w,t)
w=C.c.C(A.dJ(w),new A.aIs(u))}if(w)return!1
s=d.eW(q.aZ)?d.cV(q.aZ):null
r=J.uf(e.b)
w=!1
if(s!=null){v=r.b
if(v!=null)if(r.c.length!==0)w=!(r.x!=null&&r.w!=null)&&s!==v}return w},
eP(){var w=this,v=A.aHr()
v.JJ(w)
v.dC=w.dC
v.eU=w.eU
v.i7=w.i7
v.ja=w.ja
v.jz=w.jz
v.kf=w.kf
return v},
JJ(d){var w,v,u,t,s=this
s.bh=d.bh
s.jA=d.jA
s.fs=d.fs
s.hz=d.hz
s.pe=d.pe
s.lH=d.lH
w=B.w(d.fB,x.S)
s.fB=w
s.nb=d.nb
s.kg=d.kg
s.nc=d.nc
s.nd=d.nd
s.pf=d.pf
s.qv=d.qv
s.qw=d.qw
s.qx=d.qx
s.mt=d.mt
s.iW=d.iW
s.ne=d.ne
s.lI=d.lI
s.e1=d.e1
s.ee=d.ee
s.bK=d.bK
s.vv=d.vv
s.mu=d.mu
s.kH=d.kH
s.vu=d.vu
s.tm=d.tm
s.tn=d.tn
s.qy=d.qy
s.lj=d.lj
s.lJ=d.lJ
s.of=d.of
s.kG=d.kG
s.dV=d.dV
s.bk=d.bk
w=B.c([],x.R)
for(v=d.d3,u=v.length,t=0;t<v.length;v.length===u||(0,B.p)(v),++t)w.push(v[t].aS())
s.d3=w
w=B.w(d.e8,x.N)
s.e8=w
s.e7=d.e7
s.eT=d.eT
s.hK=d.hK
s.hL=d.hL
s.jy=d.jy
s.nf=d.nf
s.i8=d.i8
s.aZ=d.aZ
s.dI=d.dI
s.d1=d.d1
s.eH=d.eH
s.ex=d.ex
s.qz=d.qz},
ajd(d){var w,v,u,t=this
if(t.kf==null||t.ja.length===0||t.dC.length===0)return!1
w=t.ja+" "+t.dC
if(w.length+d.length>160)return!1
if(A.bWr(w,d))return!0
v=$.lK()
u=t.ja
v=v.b
if(v.test(u)){u=t.dC
v=v.test(u+" "+d)}else v=!1
if(v)return!1
return A.cV2(w,d,t.jz.length===0)},
dF(d,e,f,g){var w,v,u,t,s,r,q,p,o,n,m,l,k,j=A.dVJ(f),i=x.R,h=B.c([],i)
for(w=J.aW(e),v=w.gJ(e);v.k();){u=v.gu()
if(u.e&&u.a!==0)h.push(u)}if(j!=null&&h.length!==0){t=j.a?h:B.c([C.c.gH(h)],i)
for(i=t.length,h=j.b,s=0;s<t.length;t.length===i||(0,B.p)(t),++s){r=t[s]
q=E.EG(h)
w=r.ch=q.a
if(!q.b)r.f=!0
p=Math.abs(r.a)
if(p<1e4)if(!C.ei.ab(w)){w=C.bn.h(0,w)
w=C.bU.j(0,w==null?"":w)}else w=!0
else w=!1
if(w){w=Math.abs(p*100)
r.a=r.a<0?-w:w}}return new B.I(e,C.j,B.bv(t,x.a))}o=A.d3c(f)
i=B.c([],i)
for(h=w.gJ(e);h.k();)i.push(h.gu().aS())
h=o==null
n=h?null:o.a
if(n==null)n=f
m=$.dyt().q(n)
v=!1
if(w.gaH(e))if(m!=null){u=m.b
if(u[1].length!==0||C.b.j(u[2].toLowerCase()," and ")){v=u[2]
u=v
u.toString
v=C.b.j(u," ")&&$.EX().ab(v.toLowerCase())}}if(v)n="then "+B.e(m.b[2])
if(w.gaH(e)){w=$.dys()
w=w.b.test(n)}else w=!1
if(w)return new B.I(e,C.j,B.H(x.a))
l=A.e2y(n)
if(l!=null&&this.aUa(d,e,n,l,g))n="make it "+l
k=this.ahg(d,e,n,g)
if(k==null)k=this.DF(d,e,n,g)
if(!h)o.GZ(i,k.a)
A.dVI(i,k)
return k},
a1V(d,e,f){return this.dF(d,e,f,null)},
aUa(d,e,f,g,h){var w,v,u,t,s,r,q,p,o,n=this,m=B.aD(e),l=!0
if(m!=null)if(m.e)if(!(m.x!=null&&m.w!=null))if(!n.nb){l=$.lK()
w=n.dC
if(!l.b.test(w)){l=n.dC
w=B.b("\\d",!1,!1)
l=!(!w.b.test(l)&&A.d8t(l))}else l=!1}if(l)return!1
v=A.bC(g)*100
u=Math.abs(m.a)
if(v*3<u||v>u*3)return!1
l=J.aW(e)
t=l.co(e,0,new A.aI2(),x.S)
if(l.gt(e)>1&&Math.abs(v-t)<t*0.03)return!1
s=n.eP()
w=B.c([],x.R)
for(r=l.gJ(e);r.k();)w.push(r.gu().aS())
q=s.ahg(d,w,f,h)
if(q==null)q=s.DF(d,w,f,h)
r=q.b
p=J.am(r)
if(p.ga2(r)){o=q.c
o=o.gt(o)===1}else o=!1
if(o){r=q.c
return r.gU(0)===C.c.gH(w)&&Math.abs(r.gU(0).a)===C.h.a5(v)&&r.gU(0).c!==m.c&&J.aE(q.a)===l.gt(e)}return p.gt(r)===1&&q.c.aN(0,new A.aI3(w))&&J.aE(q.a)===l.gt(e)+1},
ahg(d,e,f,a0){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=this,h=null,g=!0
if(d instanceof A.Gf){w=J.am(e)
if(!w.ga2(e))if(w.gH(e).e)if(!i.nb)if(i.fB.length===0)if(!(w.gH(e).c.length===0&&w.gH(e).b==null))if(!w.gH(e).Q)if(!C.c.C($.d_z(),new A.aI5(f))){w=$.d_u()
if(!w.b.test(f)){w=$.d_w()
if(!w.b.test(f)){w=$.d_C()
if(!w.b.test(f)){w=$.d_A()
if(!w.b.test(f)){w=$.dfy()
if(!w.b.test(f)){w=$.cXZ()
w=!w.b.test(f)}else w=!1
if(!w){w=$.lK()
v=i.dC
w=w.b
u=!1
if(!w.test(v)){v=$.dfq()
t=i.dC
if(!v.b.test(t)){v=$.dfr()
u=i.dC
v=!v.b.test(u)}else v=u}else v=u
if(!v)if(!A.cV2(i.dC,f,i.eU.length===0))if(!i.ajd(f)){if(!w.test(f)){w=$.cPG()
w=!w.b.test(f)}else w=!1
if(!w){g=$.dfA()
w=C.b.F(C.b.F(C.b.F(C.b.F(C.b.F(C.b.F(C.b.F(C.b.F(A.DX(f),$.dfa(),""),$.dfd(),""),$.dfK(),""),$.cPF(),"bill "),$.dfh(),""),$.dfJ()," "),$.dfi(),""),$.dff(),"")
g=g.b.test(w)}}}}}}}}}if(g)return h
g=i.eP()
w=x.R
v=B.c([],w)
for(u=J.aW(e),t=u.gJ(e);t.k();)v.push(t.gu().aS())
s=g.DF(d,v,f,a0)
r=u.aN(e,new A.aI6(s))
q=C.b.W(A.DX(f))!==C.b.W(f)
p=J.aE(s.a)-u.gt(e)
g=!1
if(r)if(p>0)g=!(q&&p>1)
if(g)return h
o=A.aHr()
n=o.DF(d,C.j,C.b.F(f,$.cXX(),""),a0).a
g=J.am(n)
if(g.gt(n)!==1)return h
m=g.gU(n)
l=B.ea(B.c(m.c.toLowerCase().split(" "),x.s),x.N)
g=$.cXZ()
k=g.b.test(f)
g=!1
if(r)if(p===0){g=$.lK()
g=!g.b.test(f)||A.dJ(A.di(f).a).length===0}if(g)return h
if(m.a>0){g=$.dfL()
j=g.b.test(f)}else j=!1
g=m.c
if(g.length===0){if(!j)v=(k||q)&&m.b!=null
else v=!0
v=!v}else v=!1
t=!0
if(!v){v=m.a
if(v!==0)if(!(m.x!=null&&m.w!=null))if(!m.at){t=!1
if(m.b==null)if(v<0){v=$.cY3()
if(v.b.test(g)){g=$.cPF()
g=!g.b.test(f)}else g=!1
if(!g)if(A.dJ(A.di(f).a).length===0){g=$.cPF()
if(!g.b.test(f)){g=$.df1()
g=!g.b.test(f)}else g=t}else g=t
else g=!0}else g=t
else g=t
g=g||u.C(e,new A.aI7(l))}else g=t
else g=t
else g=t}else g=t
if(g)return h
i.JJ(o)
i.dC=f
i.i7=null
g=B.w(e,x.a)
g.push(m)
return new B.I(g,B.c([m],w),F.aM)},
DF(a2,a3,a4,a5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=null,a1={}
a1.a=a4
w=d.dC
v=d.i7
u=v!=null
t=!1
if(u)if(A.cV2(w,a4,d.eU.length===0)){if(d.kf!=null){s=d.ja
s=s.length!==0&&A.bWr(s+" "+w,a4)&&!A.bWr(w,a4)}else s=!1
s=!s
t=s}if(u)u=t||d.ajd(a4)
else u=!1
if(u){r=d.eU
if(!t){w=d.ja+" "+w
u=d.kf
u.toString
r=d.jz
v=u}d.kf=null
u=x.R
s=B.c([],u)
for(q=r.length,p=0;p<r.length;r.length===q||(0,B.p)(r),++p)s.push(r[p].aS())
d.JJ(v)
d.i7=null
o=d.DF(a2,s,w+" "+A.d8F(a3,a1.a),a5)
s=B.c([],u)
for(q=J.a_(o.a),n=J.am(a3);q.k();){m=q.gu()
l=B.a1(n.aW(a3,new A.aHH(m)))
s.push(l==null?m:l)}u=B.c([],u)
for(q=s.length,p=0;p<s.length;s.length===q||(0,B.p)(s),++p){k=s[p]
if(!n.j(a3,k))u.push(k)}return new B.I(s,u,F.aM)}d.kf=d.i7
d.ja=w
d.jz=d.eU
u=A.aHr()
u.JJ(d)
d.i7=u
d.eH=w
d.dC=a4
u=x.R
s=B.c([],u)
for(q=J.aW(a3),n=q.gJ(a3);n.k();)s.push(n.gu().aS())
d.eU=s
if(q.gaH(a3)){s=$.dDo()
n=a1.a
s=s.b.test(n)}else s=!1
n=!0
if(!s)if(!C.c.C($.d_z(),new A.aHI(a1)))s=q.gaH(a3)&&A.e2N(a3,a1.a)
else s=n
else s=n
if(s)return new B.I(a3,C.j,B.H(x.a))
s=$.dfD()
if(s.b.test(w)){s=$.dfe()
n=a1.a
s=s.b.test(n)}else s=!1
if(s)return new B.I(a3,C.j,B.H(x.a))
a1.a=C.b.A(a1.a,$.cY4(),new A.aHJ())
s=!1
if(q.gaH(a3)){n=$.d_x()
m=q.gH(a3).c
if(!n.b.test(m)){s=$.dfn()
n=a1.a
s=s.b.test(n)}}if(s)a1.a="and "+a1.a
a4=C.b.A(C.b.A(C.b.F(C.b.F(C.b.F(a1.a,$.dDt(),""),$.dDe(),""),$.dDQ(),"two times "),$.dDI(),new A.aHK()),$.dCn(),new A.aHL())
a1.a=a4
s=$.d_A().q(a4)
j=s==null?a0:s.b[1]
s=B.aD(a3)
i=s==null?a0:Math.abs(s.a)
if(i==null)i=0
if(j!=null&&A.bC(j)*200>i&&A.bC(j)*100<i)a1.a="make it "+j
a4=A.d8F(a3,A.DX(a1.a))
a1.a=a4
h=C.b.F(a4,$.d_J(),"")
if(h.length===0&&q.gaH(a3))return new B.I(a3,C.j,B.H(x.a))
s=$.lK()
if(s.b.test(h))a1.a=h
if(q.ga2(a3)){s=$.dyx().q(a1.a)
s=s==null?a0:s.b[1]
d.ex=s==null?d.ex:s}else{s=$.dza()
n=a1.a
if(s.b.test(n))d.ex=""}s=a1.a
g=$.dAp().q(s)
k=B.aD(a3)
s=!1
if(g!=null)if(k!=null)if(k.e){s=g.b
n=s[1]
n.toString
n=A.d8C(n)
s=s[2]
s.toString
s=C.h.a5((n-A.bC(s))*100)===Math.abs(k.a)}if(s)return new B.I(a3,C.j,B.H(x.a))
f=d.qz
o=A.e2Z(d,a2,a3,a1.a,a5)
if(o==null){u=B.c([],u)
for(s=q.gJ(a3);s.k();)u.push(s.gu().aS())
o=d.Me(a2,a3,d.bQ,a5)
A.e3_(d,a2,u,o,d.bQ)}if(d.qz===f)d.qz=0
if(d.ex.length!==0&&J.dg(o.b)){u=B.a1(a2.aT(C.j,"lunch 1 on "+d.ex,a5).b)
e=u==null?a0:u.d
for(u=J.a_(o.b),s=e!=null;u.k();){q=u.gu()
if(s&&q.z==null)q.d=e}}return o},
Me(b8,b9,c0,c1){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4=this,b5=J.am(b9),b6=b5.gt(b9),b7=b4.pe
b4.pe=null
if(b7!=null&&b7.a>=b6)b7=null
w=b4.lH
if(w!=null)w=w>=b6||C.c.C(b4.fB,new A.aI9(b6,b9))
else w=!1
if(w){b4.lH=null
b4.fB=B.c([],x.t)
b4.nb=!1}v=new A.aIm(b4,b9)
if(b6>1){w=$.dfu()
w=w.b.test(c0)}else w=!1
if(w){u=b8.aT(b9,"put them together",c1)
b4.aZ=""
return u}t=$.dfb().q(c0)
w=b7!=null
if(w&&t!=null&&C.b.j(b7.c.toLowerCase(),"half")){switch(t.b[1].toLowerCase()){case"third":w=3
break
case"quarter":w=4
break
default:w=2
break}s=b5.h(b9,b7.a)
b5=b7.b
s.bq(b5-C.h.a5(b5/w))
b4.pe=b7
return v.$1(B.aJ([s],x.a))}r=$.df2().q(c0)
q=!1
if(r!=null){p=$.cPH()
o=b4.bk
if(!p.b.test(o)){p=r.b[2]
if(!C.b.ad(p.toLowerCase(),"and")){q=p
q.toString
q=!C.c.C(A.dJ(A.di(q).a),new A.aIa())&&b5.C(b9,new A.aIb())}}}if(q){b5=r.b
n=b4.Me(b8,b9,B.e(b5[1])+" of that was "+B.e(b5[2]),c1)
if(b4.lH!=null){m=b4.Me(b8,n.a,"the rest was "+B.e(b5[3]),c1)
b5=B.bv(n.c,x.a)
b5.B(0,m.c)
return new B.I(m.a,n.b,b5)}return n}if(w){l=b7.a
k=b7.b
j=b7.c
s=b5.h(b9,l)
w=$.cPI()
if(w.b.test(c0)){s.bq(k)
s.fr=0
return v.$1(B.aJ([s],x.a))}i=$.cY2().q(c0)
h=B.b("[$\xa3\u20ac]?\\d[\\d.,]*|\\b(?:two|three|four|five|six|seven|eight|nine|ten)\\b",!1,!1).q(j)
if(i!=null&&h!=null){g=new A.aIn()
w=h.b
q=w[0]
q.toString
n=g.$1(q)
q=i.b
p=q[1]
p.toString
m=g.$1(p)
f=n!=null&&m!=null&&m>n*4&&m*100>k*0.6
if(m!=null&&!f){s.bq(k)
s.fr=0
p=h.gbr()
q=q[1]
q.toString
e=C.b.di(j,w.index,p,q)
for(w=b5.gJ(b9);w.k();){q=w.gu()
q.dy=q===s}u=b8.aT(b9,e,c1)
for(w=b5.gJ(b9);w.k();)w.gu().dy=!1
if(J.dn(u.b)){w=u.c
w=w.gt(w)===1}else w=!1
if(w){b4.pe=new B.aP(l,k,e)
return v.$1(B.aJ([s],x.a))}}}}f=b4.lH
w=f!=null
if(w){s=b5.h(b9,f)
if(b4.fB.length!==0){q=$.cPI()
q=q.b.test(c0)}else q=!1
if(q){t=b5.h(b9,C.c.nu(b4.fB))
s.bq(Math.abs(s.a)+Math.abs(t.a))
t.db=null
t.db=t.aS()
t.e=!1
return v.$1(B.aJ([s,t],x.a))}d=$.dfB().q(c0)
if(d!=null){b5=d.b
w=b5[1]
w.toString
a0=b8.jP(w)
a1=a0.a
a2=a0.b
w=a1!=null
if(w&&a1===s.b)return v.$1(B.H(x.a))
s.db=null
s.db=s.aS()
s.as=s.y=null
if(a2==null){b5=b5[1]
b5.toString}else b5=a2
s.c=A.lf(b5)
if(w)s.fz(a1)
else s.b=null
return v.$1(B.aJ([s],x.a))}a3=$.dfo().q(c0)
if(a3!=null){q=b4.fB
a4=B.a1(new B.au(q,new A.aIe(b9),B.y(q).i("au<1,aM>")).nF(0,new A.aIf(a3)))
if(a4!=null){a4.db=null
a4.db=a4.aS()
a4.e=!1
return v.$1(B.aJ([a4],x.a))}}q=$.cY0()
if(q.b.test(c0)&&b4.fB.length!==0){q=A.di(c0).a
p=B.y(q).i("n<1>")
a5=B.w(new B.n(q,new A.aIg(),p),p.i("u.E"))
if(a5.length!==1)a6=0
else{q=b4.fB
if(C.c.gU(a5).f)p=C.c.gU(a5).d
else{p=C.c.gU(a5).e
p=(p==null?0:p)*100}a6=C.c.co(q,p,new A.aIh(b9),x.S)}if(a6>0){s.db=null
s.db=s.aS()
s.bq(a6)
return v.$1(B.aJ([s],x.a))}}q=$.cPH()
if(q.b.test(c0)){q=$.lK()
q=q.b.test(c0)}else q=!1
if(q)for(q=b5.gJ(b9);q.k();){p=q.gu()
p.dy=p===s}}a7=b5.hO(b9,new A.aIi())
if(a7>=0){q=$.dfE()
q=q.b.test(c0)}else q=!1
if(q){b4.lH=a7
b4.fB=B.c([],x.t)
b4.nb=!0
return v.$1(B.H(x.a))}q=x.t
p=B.c([],q)
for(b5=b5.gJ(b9);b5.k();)p.push(Math.abs(b5.gu().a))
u=b4.aOm(b8,b9,c0,c1)
a8=new A.aI8(u)
b5=B.c([],q)
o=u.a
a9=J.am(o)
l=0
for(;;){if(!(l<b6&&l<a9.gt(o)))break
if(!J.q(a8.$1(l),p[l]))b5.push(l);++l}b0=B.c([],q)
for(b1=u.b,b2=J.am(b1),l=0;l<a9.gt(o);++l)if(b2.j(b1,a9.h(o,l)))b0.push(l)
b3=C.c.C(A.di(c0).a,new A.aIj())
if(b4.nb&&w){b2=!1
if(b0.length===1)if(C.c.gU(b0)>=b6)if(b5.length===0){b2=a9.h(o,C.c.gU(b0))
b2=!(b2.x!=null&&b2.w!=null)&&a8.$1(C.c.gU(b0))<a8.$1(f)&&!C.c.C(A.dJ(A.di(c0).a),new A.aIk())}if(b2){a9.h(o,f).bq(a8.$1(f)-a8.$1(C.c.gU(b0)))
C.c.D(b4.fB,C.c.gU(b0))
b5=B.bv(u.c,x.a)
b5.D(0,a9.h(o,f))
return new B.I(o,b1,b5)}if(b3&&b0.length!==0)b4.nb=!1}if(w&&b0.length===0&&b5.length===1){l=C.c.gU(b5)
if(C.c.j(b4.fB,l)&&a9.h(o,l).e){a6=a8.$1(f)+p[l]-a8.$1(l)
if(a6>0)a9.h(o,f).bq(a6)
b5=B.bv(u.c,x.a)
b5.D(0,a9.h(o,f))
return new B.I(o,b1,b5)}if(l===f){w=$.cY0()
w=w.b.test(c0)}else w=!1
if(w){a6=C.c.co(b4.fB,a8.$1(l),new A.aIl(a8),x.S)
if(a6>0)a9.h(o,l).bq(a6)
return u}}w=$.cPH()
if(w.b.test(c0)&&b0.length!==0)if(b5.length===1&&p[C.c.gU(b5)]-a8.$1(C.c.gU(b5))===C.c.co(b0,0,new A.aIc(a8),x.S)){if(b4.lH!==C.c.gU(b5))b4.fB=B.c([],q)
b4.lH=C.c.gU(b5)
w=B.w(b4.fB,x.S)
C.c.B(w,b0)
b4.fB=w}else if(b5.length===0&&b0.length>1){b4.lH=C.c.gE(b0)
w=x.S
q=b4.fB=B.bj(b0,1,null,w).dM(0)
a6=B.bj(q,1,null,B.y(q).c).co(0,a8.$1(C.c.gE(b0)),new A.aId(a8),w)
w=$.dfs()
if(w.b.test(c0)&&a6>0)a9.h(o,C.c.gE(b0)).bq(a6)}w=!b3
if(w){q=B.b("\\bhalf\\b",!1,!1)
q=q.b.test(c0)}else q=!0
b1=!1
if(q)if(b0.length===0)if(b5.length===1)if(a9.h(o,C.c.gU(b5)).e){q=$.df3()
w=q.b.test(c0)||w}else w=b1
else w=b1
else w=b1
else w=b1
if(w)b4.pe=new B.aP(C.c.gU(b5),p[C.c.gU(b5)],c0)
return u},
aOm(a1,a2,a3,a4){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,a0=$.cXY()
if(!a0.b.test(a3)){a0=!1
if(J.dg(a2)){w=$.lK()
if(!w.b.test(a3))if(!C.b.j(a3.toLowerCase(),"categor")){a0=$.df5()
a0=a0.b.test(a3)}}}else a0=!0
if(a0)return new B.I(a2,C.j,B.H(x.a))
a0=x.R
w=B.c([],a0)
for(v=J.aW(a2),u=v.gJ(a2);u.k();)w.push(u.gu().aS())
if(d.bk.length!==0&&v.gaH(a2)&&d.d1.length!==v.gt(a2)&&d.d3.length===v.gt(a2)&&B.bn(a2,0,x.a).aN(0,new A.aHu(d))){d.aZ=d.bk
d.d1=d.dI=w}t=$.dfw().q(a3)
if(t!=null&&C.b.W(d.bk).toLowerCase()===t.b[2].toLowerCase()&&d.d3.length===v.gt(a2)&&v.gt(a2)>1){for(a0=B.bn(a2,0,x.a),w=J.a_(a0.a),a0=a0.b,v=new B.bY(w,a0);v.k();){u=v.c
u=u>=0?new B.d(a0+u,w.gu()):B.a2(B.b_())
u.b.d=d.d3[u.a].d}d.aZ=d.bk=""
a0=t.b
return d.La(a1,a2,B.e(a0[1])+" was "+B.e(a0[2]),a4)}u=$.dfz()
if(u.b.test(a3)){u=B.b("\\d\\W*$",!0,!1)
s=d.bk
u=u.b.test(s)}else u=!1
if(u){r=d.bk+" "+a3
w=B.c([],a0)
for(u=d.d3,s=u.length,q=0;q<u.length;u.length===s||(0,B.p)(u),++q)w.push(u[q].aS())
p=a1.aT(w,r,a4)
w=B.c([],a0)
for(u=J.a_(p.a);u.k();){s=u.gu()
o=B.a1(v.aW(a2,new A.aHv(s)))
w.push(o==null?s:o)}d.bk=r
d.aZ=""
a0=B.c([],a0)
for(u=w.length,q=0;q<w.length;w.length===u||(0,B.p)(w),++q){n=w[q]
if(!v.j(a2,n))a0.push(n)}return new B.I(w,a0,B.H(x.a))}d.bk=a3
d.d3=w
m=d.aZ.length!==0&&d.d1.length===v.gt(a2)&&B.bn(a2,0,x.a).aN(0,new A.aHw(d))
l=!0
if(!d.jy)if(!d.nf){if(d.i8==null){u=$.lK()
if(!(u.b.test(a3)&&v.C(a2,new A.aHx())))if(d.jA==null)if(d.e8.length===0)if(d.e7.length===0)if(!d.eT)if(!d.hz)if(!d.fs){u=$.a2c()
s=d.bh
u=u.b.test(s)||C.b.ad(d.bh,"add ")||v.C(a2,new A.aHy())}else u=l
else u=l
else u=l
else u=l
else u=l
else u=l
else u=l}else u=l
l=u}p=d.La(a1,a2,a3,a4)
u=!1
if(m)if(!l)if(!d.b4b(a1,p,a3))if(!(d.fB.length!==0&&J.dm(p.b,new A.aHz())))if(d.e8.length===0)if(d.e7.length===0)if(!d.eT)if(!v.C(a2,new A.aHA())){if(v.gaH(a2)){v=$.a2c()
v=v.b.test(a3)}else v=!1
if(!v){v=d.aZ
if(v.length+a3.length<300){s=B.b("\\d\\W*$",!0,!1)
if(s.b.test(v)){v=B.b("^\\W*\\d",!0,!1)
v=v.b.test(a3)}else v=!1
if(!v){v=B.b("^\\W*(?:(?:no|nope|sorry|wait|actually|oops|scratch|delete|remove|undo)\\b|the (?:first|last) (?:two|three|2|3|one)\\b)",!1,!1)
v=!v.b.test(a3)}else v=u}else v=u}else v=u}else v=u
else v=u
else v=u
else v=u
else v=u
else v=u
else v=u
else v=u
if(v){v=B.c([],a0)
for(u=d.dI,s=u.length,q=0;q<u.length;u.length===s||(0,B.p)(u),++q)v.push(u[q].aS())
k=a1.aT(v,d.aZ+" "+a3,a4)
j=A.dW_(d.aZ,w)
i=A.d3g(w,p,a3,d.aZ,j)
h=A.d3g(d.dI,k,d.aZ+" "+a3,"",!1)
v=p.b
u=J.am(v)
if(u.ga2(v)){s=p.c
g=s.gaH(s)&&C.c.C(A.di(a3).a,new A.aHB())}else g=!1
if(!j){f=!1
if(!g){s=$.dfk()
s=s.b.test(a3)}else s=!1
if(!s){s=$.lK()
if(!s.b.test(a3))if(u.ga2(v)){v=p.c
if(!v.ga2(v)){v=C.c.gH(w)
v=v.x!=null&&v.w!=null}else v=!0
if(v){v=$.awP()
v=!v.b.test(a3)&&!C.c.C(w,new A.aHC(a3))}else v=f}else v=f
else v=f
f=v}else f=!0}else f=!0
if(!(h<i))v=h===i&&f
else v=!0
if(v){d.bh=""
d.aZ=d.aZ+" "+a3
v=B.c([],a0)
for(u=k.a,s=J.aW(u),o=s.gJ(u);o.k();)v.push(o.gu().aS())
d.d1=v
v=B.c([],a0)
for(u=s.gJ(u),s=x.i;u.k();){o=u.gu()
e=B.a1(new B.n(w,new A.aHD(o),s))
v.push(e==null?o:e)}a0=B.c([],a0)
for(u=v.length,q=0;q<v.length;v.length===u||(0,B.p)(v),++q){n=v[q]
if(!C.c.j(w,n))a0.push(n)}return new B.I(v,a0,B.H(x.a))}}if(m){v=p.c
v=v.gaH(v)&&J.dn(p.b)}else v=!0
if(v){d.aZ=w.length===0?a3:""
d.dI=w}else if(d.aZ.length===0||J.dg(p.b)){d.aZ=a3
d.dI=w}else{w=p.c
v=!1
if(w.ga2(w))if(A.cy3(a3)||a3.split(" ").length<4){w=$.cPJ()
w=!w.b.test(a3)}else w=v
else w=v
if(w)d.aZ=d.aZ+" "+a3}a0=B.c([],a0)
for(w=J.a_(p.a);w.k();)a0.push(w.gu().aS())
d.d1=a0
return p},
La(d2,d3,d4,d5){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9=this,d0=null,d1=c9.aZu(d2,d3,d4,d5)
if(d1!=null)return d1
w=c9.hL
v=$.dfC()
if(v.b.test(d4))v=2
else{v=$.df9()
v=v.b.test(d4)?1:0}c9.hL=v
if(c9.e8.length!==0){u=A.di(d4).a
v=x.s
t=B.c([],v)
for(s=$.dfG().ba(0,d4),s=new B.dH(s.a,s.b,s.c),r=x.d;s.k();){q=s.d
p=(q==null?r.a(q):q).b[0]
p.toString
t.push(p)}s=new B.n(u,new A.aHN(),B.y(u).i("n<1>")).gt(0)
o=t.length===c9.e8.length
if((s===1||o)&&C.c.aN(u,new A.aHO())){n=o?t:B.c([d4],v)
m=B.c([],x.R)
for(v=n.length,l=d3,k=0;k<n.length;n.length===v||(0,B.p)(n),++k){j=n[k]
i=d2.aT(l,C.c.dU(c9.e8,0)+" "+j,d5)
l=i.a
C.c.B(m,i.b)}c9.hL=0
return new B.I(l,m,B.H(x.a))}if(!A.dVX(u))c9.e8=B.c([],v)}h=A.cS7(d2,d4)
if(h.length>1){c9.e8=h
return new B.I(d3,C.j,B.H(x.a))}v=c9.e7
if(v.length!==0){o=v+" "+d4
v=B.b("^\\W*(?:not|of (?:which|that|it))\\W+\\S*\\d\\S*(?:\\W+(?:but|it was))?\\W*$",!1,!1)
if(v.b.test(o)){c9.e7=o
return new B.I(d3,C.j,B.H(x.a))}c9.e7=""
return d2.aT(d3,o,d5)}v=J.aW(d3)
if(v.C(d3,new A.aHP())){t=B.b("^\\W*(?:not|of (?:which|that|it))\\W*$",!1,!1)
t=t.b.test(d4)}else t=!1
if(t){c9.e7=d4
return new B.I(d3,C.j,B.H(x.a))}g=B.aD(v.aW(d3,new A.aHV()))
if(g!=null&&g.Q){q=B.b("^\\W*([a-z]+(?: [a-z]+)?)(?:,| and| then)+ (.*\\d.*)$",!1,!1).q(d4)
if(q!=null){t=q.b[1]
t.toString
t=C.c.aN(A.dJ(A.di(t).a),new A.aHW())}else t=!1
if(t){v=q.b
t=v[1]
t.toString
f=d2.aT(d3,t,d5)
v=v[2]
v.toString
e=d2.aT(f.a,v,d5)
v=B.bv(f.c,x.a)
v.B(0,e.c)
return new B.I(e.a,e.b,v)}}if(c9.eT){c9.eT=!1
return d2.aT(d3,"make that two, "+d4,d5)}if(v.C(d3,new A.aHX())){t=$.dfl()
t=t.b.test(d4)}else t=!1
if(t){c9.eT=!0
return new B.I(d3,C.j,B.H(x.a))}d=B.aD(v.aW(d3,new A.aHY()))
a0=c9.hK
if(a0!=null&&d!=null){t=$.dfm()
if(t.b.test(d4))return new B.I(d3,C.j,B.H(x.a))
c9.hK=null
t=$.df7()
if(t.b.test(d4)){v=a0.a
i=d2.aT(d3,"put that in a new category "+v,d5)
t=d.c
if(t.toLowerCase()===v.toLowerCase()||t.length===0)d.c=a0.b
return i}}if(d!=null)t=d.x!=null&&d.w!=null
else t=!0
a1=t?d0:$.dfg().q(d4)
if(a1!=null){t=a1.b[1]
t.toString
c9.hK=new B.d(t,d.c)}a2=B.aD(d3)
t=!1
if(w>0)if(a2!=null)if(a2.e)if(!(a2.x!=null&&a2.w!=null))if(!v.C(d3,new A.aHZ()))if(C.e.S(a2.a,100)===0){t=B.b("^\\W*\\d\\d\\W*$",!0,!1)
t=t.b.test(d4)}if(t){t=B.b("\\d+",!0,!1).q(d4).b[0]
t.toString
a3=B.as(t,d0)
f=Math.abs(a2.a)
if(w===2||Math.abs(a3*100-f)*4>f){a2.bq(f+a3)
return new B.I(d3,C.j,B.aJ([a2],x.a))}}a4=c9.jA
a5=c9.fs
a6=c9.hz
c9.jA=null
c9.hz=c9.fs=!1
if(v.gaH(d3)){t=$.dfv()
t=t.b.test(d4)}else t=!1
if(t){t=B.c([],x.u)
for(v=v.gJ(d3);v.k();)t.push(v.gu().e)
i=d2.aT(d3,d4,d5)
c9.jA=t
return i}t=!1
if(a4!=null)if(a4.length===v.gt(d3)){s=$.lK()
if(!s.b.test(d4)){t=$.dfc()
t=!t.b.test(d4)}}if(t){a7=new A.aHM(a4)
t=B.c([],x.R)
for(s=v.gJ(d3);s.k();)t.push(s.gu().aS())
s="delete "+d4
i=d2.aT(a7.$1(t),s,d5)
t=i.c
if(t.gaH(t)&&J.dn(i.b))return d2.aT(a7.$1(d3),s,d5)}if(a6){t=$.cY1()
t=t.b.test(d4)}else t=!1
if(t)return new B.I(d3,C.j,B.H(x.a))
if(v.gaH(d3)){t=$.dfF()
t=t.b.test(d4)}else t=!1
c9.hz=t
if(a5||v.C(d3,new A.aI_())){t=$.pN()
t=t.b.test(d4)}else t=!1
if(t)return d2.aT(d3,"no, "+d4,d5)
a8=c9.nf
c9.nf=!1
a9=c9.i8
c9.i8=null
if(v.C(d3,new A.aI0())){t=$.dfp()
if(t.b.test(d4)){c9.nf=!0
return new B.I(d3,C.j,B.H(x.a))}if(a8){t=$.df4()
t=t.b.test(d4)}else t=!1
if(t)return new B.I(d3,C.j,B.H(x.a))
b0=$.dfx().q(d4)
if(b0!=null){v=b0.b
t=v[1]
t.toString
v=v[2]
v.toString
c9.i8=new B.d(t,v)
return new B.I(d3,C.j,B.H(x.a))}if(a9!=null){n=d4.toLowerCase()
b1=a9.a
f=C.b.j(n,b1.toLowerCase())
b2=a9.b
e=C.b.j(n,b2.toLowerCase())
b1=f?b1:b2
b3=B.aD(v.aW(d3,new A.aI1(a9)))
t=!1
if(f!==e)if(b3!=null){t=$.lK()
t=!t.b.test(d4)}if(t){if(A.Ot(b3,b1))return new B.I(d3,C.j,B.H(x.a))
b4=d2.jP(b1)
b5=b4.a
b6=b4.b
b3.db=null
b3.db=b3.aS()
b3.c=A.lf(b6==null?b1:b6)
if(b5!=null)b3.fz(b5)
return new B.I(d3,C.j,B.aJ([b3],x.a))}}}if(v.gaH(d3)){t=$.a2c()
t=t.b.test(d4)}else t=!1
if(t){c9.bh=d4
return new B.I(d3,C.j,B.H(x.a))}b7=c9.bh
c9.bh=""
t=b7.length!==0
if(t){s=$.cPJ()
s=s.b.test(d4)}else s=!1
if(s){c9.bh=b7
return new B.I(d3,C.j,B.H(x.a))}s=$.a2c()
if(s.b.test(b7)){s=$.pN()
s=s.b.test(d4)&&v.gH(d3).c.length!==0}else s=!1
if(s){i=d2.aT(C.j,v.gH(d3).c+" "+d4+" "+C.b.F(b7,B.b("and|then",!0,!1),""),d5)
v=x.a
t=B.w(d3,v)
s=i.b
C.c.B(t,s)
return new B.I(t,s,B.H(v))}b8=c9.jy
s=B.b("^\\W*(?:(?:no|nope|sorry|oh|wait|oops|hm+|that's|that was|it's|that is|is|was|the amount|the category|the price|the shop|not right|wrong|not correct|incorrect)\\W*)+$",!1,!1)
c9.jy=s.b.test(d4)&&v.gaH(d3)
b9=A.di(d4)
if(b8){s=$.pN()
s=s.b.test(d4)}else s=!1
if(s)return d2.aT(d3,"no, "+d4,d5)
if(b8&&!C.c.C(b9.a,new A.aHQ())&&d2.eW(d4)){c9.fs=!0
return d2.aT(d3,"no, "+d4,d5)}c0=$.df8().q(d4)
if(c0!=null){v=c0.b
t=v[1]
t.toString
i=d2.aT(d3,t,d5)
v=v[2]
v.toString
c9.bh=v
return i}s=$.cY_()
if(s.b.test(b7)){s=B.b("^\\W*[$\xa3\u20ac]?\\d",!0,!1)
s=s.b.test(d4)}else s=!1
if(s){i=d2.aT(d3,b7+" "+d4,d5)
c1=B.aD(d3)
for(v=J.a_(i.b),t=c1!=null;v.k();){s=v.gu()
r=!1
if(t){p=c1.d
c2=s.d
c3=p.a
c4=c2.a
if(c3<=c4)p=c3===c4&&p.b>c2.b
else p=!0
if(p){r=Date.now()
r=B.db(c2)===B.db(new B.a9(r,0,!1))}}if(r){r=Date.now()
s.d=new B.a9(r,0,!1)}}return i}if(t)if(!v.C(d3,new A.aHR())){t=$.pN()
s=!0
if(!t.b.test(d4)){t=$.dfH()
if(!t.b.test(d4))t=C.c.C(b9.a,new A.aHS())&&C.c.aN(b9.a,new A.aHT())
else t=s}else t=s}else t=!1
else t=!1
if(t)return d2.aT(d3,b7+" "+d4,d5)
if(v.gaH(d3)){q=$.dfj().q(d4)
if(q!=null){v=q.b[1]
v.toString
return d2.aT(d3,"no, "+C.b.W(v),d5)}}c5=B.aD(d3)
t=c5!=null
s=!1
if(t)if(c5.e){r=c5.db
if(r!=null)if(r.a!==c5.a){r=$.pN()
if(r.b.test(d4)){s=E.oP(d2.aT(C.j,d4,d5).b)
s=s==null?d0:Math.abs(s.a)
s=s===Math.abs(c5.a)}}}if(s)return new B.I(d3,C.j,B.H(x.a))
s=!1
if(t)if(c5.e)if(!(c5.x!=null&&c5.w!=null))if(c5.c.length!==0){t=$.pN()
if(t.b.test(d4)){t=B.b("^\\W*(?:and|for)\\b",!1,!1)
t=!t.b.test(d4)}else t=s}else t=s
else t=s
else t=s
else t=s
if(t){c6=E.oP(d2.aT(C.j,d4,d5).b)
f=Math.abs(c5.a)
e=c6==null?d0:Math.abs(c6.a)
if(e==null)e=0
if(e!==0&&e!==f&&Math.abs(f-e)*4<=f)return d2.aT(d3,"no, "+d4,d5)}c7=$.dfM().q(d4)
if(c7!=null){v=c7.b
t=v[1]
t.toString
f=c9.La(d2,d3,t,d5)
v=v[2]
v.toString
e=d2.aT(f.a,v,d5)
v=B.bv(f.c,x.a)
v.B(0,e.c)
return new B.I(e.a,f.b,v)}c8=A.dVZ(d2,d4,d5)
i=d2.aT(d3,d4,d5)
if(c8!=null){c9.bh=". "+c8
return i}if(b8){t=i.c
t=t.gaH(t)&&!C.c.C(b9.a,new A.aHU())}else t=!1
if(t)c9.fs=!0
t=!1
if(v.gaH(d3))if(J.dn(i.b)){s=i.c
if(s.ga2(s)){t=B.b("^\\W*(?:and |plus |with )*(?:a |the )?tip\\W*$",!1,!1)
t=t.b.test(d4)}}if(t)c9.bh="add a tip of"
else{if(J.dn(i.b)){t=i.c
t=t.ga2(t)&&d2.eW(d4)}else t=!1
if(t)c9.bh=v.ga2(d3)?d4:". "+d4}return i}}
A.t1.prototype={
a_(){return"K."+this.b}}
A.bx.prototype={
glu(){var w,v=this,u=v.a
A:{if(D.al===u||D.bW===u||D.ft===u){w=v.c
break A}if(D.a_===u){w=v.e
w=w!=null&&!v.f?B.e(w):"$"+v.d
break A}if(D.dZ===u){w="^"
break A}if(D.iT===u){w="%"
break A}if(D.yk===u){w="@"
break A}if(D.e_===u){w="*"
break A}w=null}return w}}
A.q3.prototype={
gc0(){var w=this.a
return new B.au(w,new A.aF0(),B.y(w).i("au<1,i>")).aa(0," ")},
bT(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g=this
for(w=x.F,v=x.t,u=x.S,t=0;;){s=B.c([],v)
for(r=g.a,q=r.length,p=0,o="";p<r.length;r.length===q||(0,B.p)(r),++p){n=r[p]
if(o.length!==0)o+=" "
s.push(o.length)
o+=n.glu()}m=o.charCodeAt(0)==0?o:o
l=m.length
if(t>l)return
k=B.a1(d.rV(0,m,t))
if(k==null)return
r=k.b
q=r.index
t=q+r[0].length
if(t===q){++t
continue}j=C.c.du(s,new A.aEZ(k))
if(j<0)return
r=g.a
q=r.length
i=j
for(;;){if(!(i<q&&s[i]<t))break;++i}h=j===i?null:e.$2(k,C.c.b2(r,j,i))
if(h==null)continue
r=B.w(C.c.b2(g.a,0,j),w)
C.c.B(r,h)
C.c.B(r,C.c.dH(g.a,i))
g.a=r
t=j<s.length?s[j]+J.wT(h,0,new A.aF_(),u):l}}}
A.oK.prototype={}
var z=a.updateTypes(["t(bx)","z<bx>(cC,z<bx>)","z<bx>?(cC,z<bx>)","t(q5)","i(bx)","i(en)","z<bx>(l,z<bx>)","t(z<bx>)","z<bx>?(l,l,z<bx>[l?])","z<bx>(e4,l,z<bx>{start:a9?})","z<bx>?(i,z<bx>[l])","l(bx,bx)","z<bx>?(bx,a9)","oK?()","t(DN)","bx?(cC,z<bx>,i?{own!t})","v(z<bx>,z<bx>)","v(z<bx>)","v(z<bx>,l,l)","f7(bx)","z<bx>?(t(aM))","bx(bx,l)","l(bx)","i?(i)","ej(ej,q5)","v(bx)","l(l,bx)","bx(l)","bG<i,oK>()","oK()","i(i)","t(i)"])
A.cxB.prototype={
$1(d){var w=this.a
return C.e.a7(B.fx(B.O(w),B.X(w),B.ag(w),0,0,0,0,0).dz(B.fx(B.O(d),B.X(d),B.ag(d),0,0,0,0,0)).a,864e8)},
$S:95}
A.cy1.prototype={
$2(d,e){return B.c([new A.bx(D.dZ,new B.au(e,new A.cy2(),B.y(e).i("au<1,i>")).aa(0," "),"",0,null,!1,!1,d,null,!1,null,!1)],x.U)},
$S:z+6}
A.cy2.prototype={
$1(d){return d.b},
$S:z+4}
A.cxC.prototype={
$2(d,e){return this.a.$2(2,e)},
$S:z+1}
A.cxD.prototype={
$2(d,e){return this.a.$2(1,e)},
$S:z+1}
A.cxE.prototype={
$2(d,e){return this.a.$2(0,e)},
$S:z+1}
A.cxP.prototype={
$2(d,e){var w,v=this,u=d.b,t=u[1]
if(t==="a few")return v.a.$2(0,e)
t=t
t.toString
t=B.aZ(t,null)
w=t==null?D.Wr.h(0,u[1]):t
if(w==null)w=1
u=u[2]
t=u
t.toString
if(C.b.ad(t,"month")){u=v.c
return v.a.$2(v.b.$1(A.r3(B.O(u),B.X(u)-w,B.ag(u))),e)}u=u
u.toString
u=C.b.ad(u,"week")?w*7:w
return v.a.$2(u,e)},
$S:z+1}
A.cxS.prototype={
$2(d,e){var w,v,u=d.b,t=D.kE.h(0,u[2])
t.toString
w=C.e.S(B.db(this.a)-t,7)
u=u[1]
u.toString
v=B.as(u,null)
u=w===0?7:w
return this.b.$2(u+(v-1)*7,e)},
$S:z+1}
A.cxT.prototype={
$2(d,e){var w,v=d.b,u=v[1]
if(u==null){v=v[2]
v.toString}else v=u
w=A.zN(v)
if(w==null)v=null
else{v=this.c
v=this.a.$2(this.b.$1(A.r3(B.O(v),B.X(v)-1,w)),e)}return v},
$S:z+2}
A.cxU.prototype={
$2(d,e){var w=d.b,v=w[1]
w=D.kE.h(0,v==null?w[2]:v)
w.toString
return this.a.$2(B.db(this.b)-w+7,e)},
$S:z+1}
A.cxV.prototype={
$2(d,e){return this.a.$2(7,e)},
$S:z+1}
A.cxW.prototype={
$2(d,e){return this.a.$2(-2,e)},
$S:z+1}
A.cxX.prototype={
$2(d,e){return this.a.$2(-1,e)},
$S:z+1}
A.cxY.prototype={
$2(d,e){var w=d.b,v=w[1]
w=D.kE.h(0,v==null?w[2]:v)
w.toString
return this.a.$2(B.db(this.b)-w-7,e)},
$S:z+1}
A.cxF.prototype={
$2(d,e){var w,v=D.kE.h(0,d.b[1])
v.toString
w=C.e.S(v-B.db(this.a),7)
v=w===0?-7:-w
return this.b.$2(v,e)},
$S:z+1}
A.cxG.prototype={
$2(d,e){return this.a.$2(-7,e)},
$S:z+1}
A.cxH.prototype={
$2(d,e){return this.a.$2(0,e)},
$S:z+1}
A.cxI.prototype={
$1(d){return d.x!=null},
$S:z+0}
A.cy0.prototype={
$1(d){var w=this.a,v=C.c.bC(w.a,C.c.gE(d))
return v<1||!D.eCO.j(0,w.a[v-1].c)},
$S:z+7}
A.cxJ.prototype={
$2(d,e){var w,v=this
if(v.a.$1(e)){w=v.d
w=v.b.$2(v.c.$1(A.r3(B.O(w),B.X(w)-1,B.ag(w))),e)}else w=null
return w},
$S:z+2}
A.cxK.prototype={
$2(d,e){var w,v,u,t,s,r=this,q=d.b,p=D.hg.h(0,q[2])
p.toString
w=r.a
v=p>B.X(w)?1:0
u=B.O(w)-v
q=q[1]
v=q
t=v==null?null:v[0]
A:{if("m"===t){q=B.ar(u,p,15,0,0,0,0)
break A}if(("l"===t||"e"===t)&&q!=="early"){q=B.ar(u,p+1,0,0,0,0,0)
break A}q=B.ar(u,p,1,0,0,0,0)
break A}s=r.b.$1(q)
return r.c.$1(e)&&s>=0&&s<92?r.d.$2(s,e):null},
$S:z+2}
A.cxL.prototype={
$2(d,e){var w=d.b,v=w[1]
v.toString
v=B.aZ(v,null)
if(v==null)v=1
w=w[2]
w.toString
w=C.b.ad(w,"w")?7:1
return this.a.$2(-v*w,e)},
$S:z+1}
A.cxM.prototype={
$2(d,e){var w,v=D.kE.h(0,d.b[1])
v.toString
w=C.e.S(B.db(this.a)-v,7)
v=w===0?7:w
return this.b.$2(v,e)},
$S:z+1}
A.cxZ.prototype={
$4(d,e,f,g){var w,v,u,t,s,r=this
if(d<1||d>31||e<1||e>12)return null
w=r.a
v=new A.cy_(w)
u=g==null
t=A.r3(u?B.O(r.b):g,e,d)
if(u){u=r.b
s=A.r3(B.O(u)+1,e,d)
if(v.$1(s)<=31)t=s
else if(v.$1(t)>60)t=A.r3(B.O(u)-1,e,d)}return r.c.$2(w.$1(t),f)},
$3(d,e,f){return this.$4(d,e,f,null)},
$S:z+8}
A.cy_.prototype={
$1(d){return J.cR3(this.a.$1(d))},
$S:95}
A.cxN.prototype={
$2(d,e){var w,v=d.b,u=v[1]
u.toString
w=A.zN(u)
if(w==null)v=null
else{u=D.hg.h(0,v[2])
u.toString
v=v[3]
v=this.a.$4(w,u,e,B.aZ(v==null?"":v,null))}return v},
$S:z+2}
A.cxO.prototype={
$2(d,e){var w,v=d.b,u=v[2]
u.toString
w=A.zN(u)
if(w==null)v=null
else{u=D.hg.h(0,v[1])
u.toString
v=v[3]
v=this.a.$4(w,u,e,B.aZ(v==null?"":v,null))}return v},
$S:z+2}
A.cxQ.prototype={
$2(d,e){var w=d.b,v=w[1]
v.toString
v=B.as(v,null)
w=D.hg.h(0,w[2])
w.toString
return this.a.$3(v,w,e)},
$S:z+2}
A.cxR.prototype={
$2(d,e){var w,v,u=d.b[1]
u.toString
w=A.zN(u)
if(w==null)return null
u=this.a
v=A.r3(B.O(u),B.X(u),w)
if(v.eK(u))v=A.r3(B.O(u),B.X(u)-1,w)
return this.b.$2(this.c.$1(v),e)},
$S:z+2}
A.csf.prototype={
$4$start(d,e,f,g){var w=new B.au(f,new A.csk(),B.y(f).i("au<1,i>")).aa(0," "),v=g==null,u=v?this.a:g
return B.c([new A.bx(D.iT,w,"",0,null,!1,!1,0,new B.f7(d,e,u,null,!v),!1,null,!1)],x.U)},
$3(d,e,f){return this.$4$start(d,e,f,null)},
$S:z+9}
A.csk.prototype={
$1(d){return d.b},
$S:z+4}
A.csp.prototype={
$1(d){var w=this.a,v=D.kE.h(0,C.b.F(d,B.b("s$",!0,!1),""))
v.toString
return w.fJ(B.cx(C.e.S(v-B.db(w),7),0,0,0,0,0).a)},
$S:144}
A.csv.prototype={
$2(d,e){var w=this.a,v=A.r3(B.O(w),d,e)
return v.ej(w)?A.r3(B.O(w)+1,d,e):v},
$S:468}
A.cqB.prototype={
$2(d,e){return B.c([new A.bx(D.iT,new B.au(e,new A.cqo(),B.y(e).i("au<1,i>")).aa(0," "),"",0,null,!1,!1,0,null,!0,null,!1)],x.U)},
$S:z+1}
A.cqo.prototype={
$1(d){return d.b},
$S:z+4}
A.cs6.prototype={
$3(d,e,f){var w=A.zN(d)
return w==null?null:this.a.$4$start(C.aF,f,e,A.cWJ(this.b,w))},
$2(d,e){return this.$3(d,e,1)},
$S:z+10}
A.cqC.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$2(w,e)},
$S:z+2}
A.cqD.prototype={
$2(d,e){return this.a.$2("31",e)},
$S:z+2}
A.cqO.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$2(w,e)},
$S:z+2}
A.cqZ.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$2(w,e)},
$S:z+2}
A.cr9.prototype={
$2(d,e){var w=d.b,v=w[2]
v.toString
w=w[1]
w.toString
return this.a.$3(v,e,B.as(w,null))},
$S:z+2}
A.crk.prototype={
$2(d,e){var w=d.b,v=D.hg.h(0,w[1])
v.toString
w=w[2]
if(w==null)w=1
else{w=w
w.toString
w=A.zN(w)
if(w==null)w=1}return this.a.$4$start(C.bG,1,e,this.b.$2(v,w))},
$S:z+1}
A.crv.prototype={
$2(d,e){var w,v=d.b,u=v[2]
if(u==null)u=v[4]
u=D.hg.h(0,u==null?v[5]:u)
u.toString
w=v[1]
if(w==null)w=v[3]
if(w==null){v=v[6]
v.toString}else v=w
v=A.zN(v)
if(v==null)v=1
return this.a.$4$start(C.bG,1,e,this.b.$2(u,v))},
$S:z+1}
A.crG.prototype={
$2(d,e){var w,v,u=d.b
if(u[2]!=null)w=2
else{v=u[1]
if(v==null)w=1
else{v=v
v.toString
v=B.aZ(v,null)
if(v==null)v=2
w=v}}u=u[3]
u.toString
return this.a.$4$start(C.aL,w,e,this.b.$1(u))},
$S:z+1}
A.crR.prototype={
$2(d,e){var w=d.b[1]
w.toString
return this.a.$4$start(C.aL,1,e,this.b.$1(w))},
$S:z+1}
A.cso.prototype={
$1(d){var w
switch(d[0]){case"d":w=C.e8
break
case"w":w=C.aL
break
case"m":w=C.aF
break
default:w=C.bG
break}return w},
$S:1244}
A.cs0.prototype={
$2(d,e){var w,v=d.b,u=v[2]
u.toString
u=this.b.$1(u)
w=v[1]
w.toString
w=B.aZ(w,null)
if(w==null){v=D.Wr.h(0,v[1])
v.toString}else v=w
return this.a.$3(u,v,e)},
$S:z+1}
A.cqE.prototype={
$2(d,e){this.a.bT(B.b("(?<![^ ])(?:"+(this.b+"(?:"+d+")")+")(?![^ ])",!0,!1),new A.cqn(this.c,e))},
$S:150}
A.cqn.prototype={
$2(d,e){var w=this.b
return this.a.$3(w.a,w.b,e)},
$S:z+1}
A.cqF.prototype={
$2(d,e){var w,v,u=null,t=d.b[1]
t.toString
w=A.zN(t)
v=C.c.gE(e).x
if(w==null||v==null||v.e)return u
return B.c([new A.bx(D.iT,C.c.gE(e).b,"",0,u,!1,!1,0,new B.f7(v.a,v.b,A.cWJ(this.a,w),u,!0),!1,u,!1)],x.U)},
$S:z+2}
A.cqG.prototype={
$2(d,e){var w,v,u,t=x.U,s=B.c([],t)
for(w=e.length,v=0;v<e.length;e.length===w||(0,B.p)(e),++v){u=e[v]
if(u.x!=null)s.push(u)}if(s.length===0)return B.c([C.c.gE(e)],t)
C.c.cz(s,new A.cqm())
return B.c([C.c.gE(s)],t)},
$S:z+1}
A.cqm.prototype={
$2(d,e){var w=e.x.e?1:0
return w-(d.x.e?1:0)},
$S:z+11}
A.cs1.prototype={
$2(d,e){var w=d.x
if(w==null)return null
return B.c([new A.bx(D.iT,d.b,"",0,null,!1,!1,0,new B.f7(w.a,w.b,w.c,e,w.e),!1,null,!1)],x.U)},
$S:z+12}
A.cqH.prototype={
$2(d,e){var w,v=d.b,u=D.hg.h(0,v[1])
u.toString
v=v[2]
w=B.aZ(v==null?"":v,null)
if(w==null){v=this.a
w=u<B.X(v)?B.O(v)+1:B.O(v)}return this.b.$2(C.c.gE(e),B.ar(w,u+1,0,0,0,0,0))},
$S:z+2}
A.cqI.prototype={
$2(d,e){var w=C.c.gE(e),v=d.b[1]
v.toString
return this.a.$2(w,B.ar(B.as(v,null),12,31,0,0,0,0))},
$S:z+2}
A.cqJ.prototype={
$2(d,e){var w,v,u=d.b,t=u[1]
t.toString
w=B.as(t,null)
t=C.c.gE(e).x
v=t==null?null:t.c
if(v==null)v=this.a
t=C.c.gE(e)
switch(u[2]){case"weeks":u=v.fJ(B.cx(7*w-1,0,0,0,0,0).a)
break
case"years":u=B.ar(B.O(v)+w,B.X(v),B.ag(v)-1,0,0,0,0)
break
default:u=B.ar(B.O(v),B.X(v)+w,B.ag(v)-1,0,0,0,0)
break}return this.b.$2(t,u)},
$S:z+2}
A.cy4.prototype={
$1(d){return d.a!==D.al},
$S:z+0}
A.cy5.prototype={
$1(d){return d.c},
$S:z+4}
A.cy6.prototype={
$1(d){return d.b},
$S:z+4}
A.cly.prototype={
$0(){var w,v,u,t,s,r,q
for(w=$.dKA(),v=w.length,u=this.a,t=u.length,s=0;s<w.length;w.length===v||(0,B.p)(w),++s){r=w[s]
q=r.a
if(Math.abs(q.length-t)<=1&&q[0]===u[0]&&A.dbe(q,u))return r.b}return null},
$S:z+13}
A.aG5.prototype={
$1(d){return!d.f},
$S:6}
A.aGf.prototype={
$1(d){return A.xn(d)===this.a},
$S:3}
A.aGg.prototype={
$1(d){return A.xn(d)===this.a},
$S:3}
A.aGh.prototype={
$1(d){return d.length>3&&C.b.j(this.a," "+A.xn(d)+" ")},
$S:3}
A.aG8.prototype={
$1(d){return this.a.gDD().h(0,d.a)===A.xn(this.b.c)},
$S:6}
A.aG9.prototype={
$1(d){return d.c.b.test(this.a.c)},
$S:z+14}
A.aGa.prototype={
$1(d){return!d.e.c},
$S:z+3}
A.aGb.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aGd.prototype={
$1(d){return J.q(B.a1(d.e.a),"eat")},
$S:z+3}
A.aGe.prototype={
$1(d){return J.q(B.a1(d.e.a),"food")},
$S:z+3}
A.aGc.prototype={
$1(d){return d.a===D.al&&$.dRQ().j(0,d.c)},
$S:z+0}
A.aG6.prototype={
$1(d){return J.q(B.a1(d.e.a),"gifts")},
$S:z+3}
A.aG7.prototype={
$1(d){var w=d.c
return!D.eCA.j(0,w)&&!D.eBv.j(0,w)},
$S:z+3}
A.cy8.prototype={
$1(d){var w,v=B.c([],x.t)
for(w=1;w<=d.ga4k();++w)v.push(w)
return new B.hY(d.a4l(v),x.X).hm(0)},
$S:0}
A.cy9.prototype={
$1(d){return B.e(d.h(0,1))+B.e(d.h(0,2))},
$S:0}
A.cya.prototype={
$1(d){return"0."+B.e(d.h(0,1))},
$S:0}
A.cyb.prototype={
$1(d){return B.e(d.h(0,1))+".0"+B.e(d.h(0,2))},
$S:0}
A.cyc.prototype={
$1(d){return B.e(d.h(0,1))+this.a.a},
$S:0}
A.aGj.prototype={
$2(d,e){return e.length-d.length},
$S:60}
A.aGq.prototype={
$1(d){var w,v,u,t,s
if(d.h(0,2)==null&&d.h(0,3)==null){w=d.h(0,0)
w.toString
return w}if($.awN().h(0,d.h(0,4).toLowerCase())!=null){w=d.h(0,4)
w.toString
w=!E.LO(w)}else w=!0
if(w){w=d.h(0,0)
w.toString
return w}v=d.h(0,3)==null?0:A.d3b(d.h(0,3))
u=d.h(0,5)==null?0:A.d3b(d.h(0,5))
if(v==null||u==null){w=d.h(0,0)
w.toString
return w}if(d.h(0,2)==null)t=0
else if(d.h(0,1).toLowerCase()==="a")t=1
else{w=D.qs.h(0,d.h(0,1).toLowerCase())
w.toString
t=w}s=u===0?"":" "+C.b.bS(B.e(u),2,"0")
return""+(t*100+v)+" "+B.e(d.h(0,4))+s},
$S:0}
A.aGr.prototype={
$1(d){return B.e(d.h(0,2))+" "+B.e(d.h(0,1))},
$S:0}
A.aGx.prototype={
$3(d,e,f){var w,v,u=$.awO().h(0,f.toLowerCase())
u.toString
w=A.d39(e)
this.a.push(new B.d(w,u))
v=$.deX()
if(v.b.test(f)){u=d.h(0,0)
u.toString}else u=A.d3a(w,u)
return u},
$S:1246}
A.aGs.prototype={
$1(d){var w,v=d.h(0,2)
v.toString
w=d.h(0,1)
w.toString
return this.a.$3(d,v,w)},
$S:0}
A.aGt.prototype={
$1(d){var w,v=d.h(0,1)
v.toString
w=d.h(0,2)
w.toString
return this.a.$3(d,v,w)},
$S:0}
A.aGu.prototype={
$1(d){var w,v,u,t=d.h(0,2).toLowerCase(),s=A.cS3(t)
s.toString
if(!E.LO(t)){s=d.h(0,0)
s.toString
return s}w=!1
if(s==="GBP")if(C.b.ad(t,"pound")){w=$.deY()
v=C.b.a6(this.a.a,d.gbr())
w=w.b.test(v)}if(w){s=d.h(0,0)
s.toString
return s}w=d.h(0,1)
w.toString
w=A.d39(w)
v=d.h(0,3)
v=B.aZ(v==null?"":v,null)
u=w+(v==null?0:v)
this.b.push(new B.d(u,s))
if($.awN().ab(t)||d.h(0,3)!=null)s=A.d3a(u,s)
else{s=d.h(0,0)
s.toString}return s},
$S:0}
A.aGv.prototype={
$1(d){var w=d.h(0,1)
w.toString
this.a.push(new B.d(B.as(w,null),"CHF"))
return B.e(d.h(0,1))+" cents"},
$S:0}
A.aGw.prototype={
$1(d){var w=E.EG(d.b),v=$.rE
if(v.length===0)v=$.hu
return w.a===v},
$S:106}
A.aGn.prototype={
$1(d){var w=this.a
return d.a===w.a&&d.c===w.c&&d.x==w.x},
$S:2}
A.aGo.prototype={
$1(d){return d.a===Math.abs(this.a.a)},
$S:106}
A.aGp.prototype={
$1(d){return d.b},
$S:1247}
A.aGk.prototype={
$1(d){return d.a===this.a},
$S:106}
A.aGl.prototype={
$1(d){return d.ch==null},
$S:2}
A.aGm.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:34}
A.c2H.prototype={
$1(d){var w=this.a
return A.zx(w.a,w.b,d,w.d).iQ()},
$S:1248}
A.c2F.prototype={
$1(d){return this.a.fd(C.c.iK(A.di(d).a,new A.c2G()),D.co)},
$S:76}
A.c2G.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c2I.prototype={
$1(d){return C.h.aq(d/100,2)},
$S:39}
A.c2B.prototype={
$1(d){var w,v=A.di(d)
A.a1Q(v,this.a.d,!1)
w=v.a
w=B.a1(new B.n(w,new A.c2C(),B.y(w).i("n<1>")))
return w==null?null:w.w},
$S:254}
A.c2C.prototype={
$1(d){return d.a===D.dZ},
$S:z+0}
A.c2A.prototype={
$3(d,e,f){var w,v,u,t,s=this.b.$1(e)
if(s==null)s=0
w=this.a
v=w.gqZ()
u=d.d
t=C.e.a7(v.dz(B.ar(B.O(u),B.X(u),B.ag(u),0,0,0,0)).a,864e8)
if(s===7&&t>0&&t<7)s=0
v=d.aS()
v.db=null
v.oI(s,w.d)
f.push(v)},
$S:1249}
A.c2y.prototype={
$1(d){return d.e},
$S:2}
A.c2D.prototype={
$1(d){return A.dJ(A.di(d).a).length!==0},
$S:3}
A.c2E.prototype={
$1(d){var w,v=B.c([],x.s)
for(w=this.a,w=J.a_(A.zx(w.a,B.c([],x.R),d,w.d).iQ().b);w.k();)v.push(w.gu().c)
return v},
$S:264}
A.c2z.prototype={
$1(d){var w=d.b
return w.length!==0&&this.a[d.a]===w},
$S:106}
A.c3t.prototype={
$1(d){return this.a.fd(C.c.iK(A.di(d).a,new A.c3u()),D.co)},
$S:76}
A.c3u.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c3i.prototype={
$1(d){return d!==this.a&&d.e},
$S:2}
A.c3j.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c3n.prototype={
$1(d){return J.bK(d,new A.c3p()).co(0,0,new A.c3q(),x.S)},
$S:109}
A.c3p.prototype={
$1(d){return d.e},
$S:2}
A.c3q.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:34}
A.c1n.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.c1o.prototype={
$1(d){var w=d.b
return"both "+B.e(w[1])+", both "+B.e(w[2])},
$S:0}
A.c3w.prototype={
$1(d){return d.e},
$S:2}
A.c3x.prototype={
$1(d){return B.e(d.h(0,1))+", "},
$S:0}
A.c3y.prototype={
$1(d){var w=d.b
return B.e(w[1])+B.e(w[2])+" on the "+B.e(w[3])+" of every month"},
$S:0}
A.c3z.prototype={
$1(d){return d.e},
$S:2}
A.c3A.prototype={
$1(d){return!d.at&&d.y==this.a.y},
$S:2}
A.c0e.prototype={
$1(d){return d.e},
$S:2}
A.c0f.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c1x.prototype={
$2(d,e){return B.c([],x.U)},
$S:z+1}
A.c1y.prototype={
$2(d,e){return B.c([C.c.kK(e,new A.c1v())],x.U)},
$S:z+1}
A.c1v.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c1z.prototype={
$2(d,e){return B.c([],x.U)},
$S:z+1}
A.c1B.prototype={
$2(d,e){var w=B.b("\\b(?:between|by|into|among)$",!0,!1),v=C.b.W(C.b.P(this.a.gc0(),0,d.b.index))
return w.b.test(v)?null:B.c([],x.U)},
$S:z+2}
A.c1C.prototype={
$2(d,e){return B.c([],x.U)},
$S:z+1}
A.c1D.prototype={
$2(d,e){var w
if(!C.c.gH(e).f){w=d.b[1]
w.toString
w=B.as(w,null)>12}else w=!0
return w?null:B.c([],x.U)},
$S:z+2}
A.c1E.prototype={
$2(d,e){var w,v,u,t=null,s=this.a,r=s.a
if(new B.n(r,new A.c1q(),B.y(r).i("n<1>")).gt(0)<=1||C.c.gH(e).f||C.c.gH(e).a!==D.a_)return t
r=s.a
if(!B.bj(r,C.c.bC(r,C.c.gH(e))+1,t,B.y(r).c).C(0,new A.c1r())){r=C.c.gH(e).e
r=(r==null?0:r)>99}else r=!1
if(r)return t
if(C.c.gE(e).c==="bus"||C.c.gE(e).c==="flight"){r=s.a
r=B.bj(r,C.c.bC(r,C.c.gH(e))+1,t,B.y(r).c).a5F(0,new A.c1s())
w=B.w(r,r.$ti.i("u.E"))
if(C.c.C(w,new A.c1t())||A.dJ(w).length!==0)return t
v=C.c.bC(s.a,C.c.gE(e))
u=v>0?s.a[v-1]:t
if(u!=null){s=u.a
s=s===D.a_||s===D.bW||u.c==="and"}else s=!1
if(s)return t}s=new B.au(e,new A.c1u(),B.y(e).i("au<1,i>")).aa(0," ")
if(A.LH(C.c.gE(e).c)!=null||C.c.gE(e).c==="iphone"||C.c.gE(e).c==="ps"||C.c.gE(e).c==="galaxy"||C.c.gE(e).c==="ipad")r=C.c.gE(e).c==="ps"?"playstation":C.c.gE(e).c
else r="number_name"
return B.c([A.oJ(s,r)],x.U)},
$S:z+2}
A.c1q.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c1r.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c1s.prototype={
$1(d){return d.a!==D.a_},
$S:z+0}
A.c1t.prototype={
$1(d){return d.a===D.bW||d.c==="and"},
$S:z+0}
A.c1u.prototype={
$1(d){return d.b},
$S:z+4}
A.c24.prototype={
$2(d,e){var w,v,u=d.b,t=u[1]
t.toString
if($.j_().j(0,t)||!this.b.j(0,t))return null
if(!(J.dm(this.a.b,new A.c22(t))||A.LH(t)!=null))return null
t=this.c
w=C.b.W(C.b.a6(t.gc0(),d.gbr()))
v=C.b.W(C.b.P(t.gc0(),0,u.index))
u=w.length===0
if(u&&v.length===0)return null
t=B.c([],x.U)
if(!u)t.push(D.alc)
return t},
$S:z+2}
A.c22.prototype={
$1(d){return d.e&&A.Lr(d).j(0,this.a)},
$S:2}
A.c2t.prototype={
$2(d,e){var w,v,u,t,s,r,q=null,p=d.b[1]
p.toString
w=B.as(p,q)
v=C.c.kK(e,new A.c2r())
if(w<2||w>30)return q
p=B.y(e).i("n<1>")
p=B.w(new B.n(e,new A.c2s(),p),p.i("u.E"))
p=B.c([new A.bx(D.a_,v.b,"",this.a.fd(v,p)*w,q,!0,!0,0,q,!1,q,!1)],x.U)
for(u=e.length,t=0;t<e.length;e.length===u||(0,B.p)(e),++t){s=e[t]
if(s.a===D.al){r=B.b("^(?:at|for|each|apiece)$",!0,!1)
r=!r.b.test(s.c)}else r=!1
if(r)p.push(s)}return p},
$S:z+2}
A.c2r.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c2s.prototype={
$1(d){return d.a===D.al},
$S:z+0}
A.c2u.prototype={
$2(d,e){return B.c([C.c.gE(e)],x.U)},
$S:z+1}
A.c2v.prototype={
$2(d,e){var w,v,u=null,t=d.b,s=t[1]
if(s==null){t=t[3]
t.toString}else t=s
w=B.as(t,u)
v=C.c.kK(e,new A.c2q())
return B.c([new A.bx(D.a_,v.b,"",this.a.fd(v,D.co)*w,u,!0,!0,0,u,!1,u,!1)],x.U)},
$S:z+1}
A.c2q.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c2w.prototype={
$1(d){var w,v
if(d.a===D.al){w=d.c
v=$.j_().j(0,w)
w=!v&&C.b.bN(w,"s")}else w=!1
return w},
$S:z+0}
A.c2x.prototype={
$1(d){return J.q(B.a1(d.e.a),"eat")},
$S:z+3}
A.c1Q.prototype={
$1(d){return d.e},
$S:2}
A.c1R.prototype={
$2(d,e){var w=null,v=d.b,u=B.bj(e,e.length-v[1].split(" ").length,w,B.y(e).c),t=new B.au(u,new A.c1J(),u.$ti.i("au<aN.E,i>")).aa(0," ")
if($.j_().j(0,v[1])||C.c.C(e,new A.c1K()))v=w
else{v=v[1]
v.toString
v=B.c([new A.bx(D.e_,t,v,0,w,!1,!1,0,w,!1,w,!0)],x.U)}return v},
$S:z+2}
A.c1J.prototype={
$1(d){return d.b},
$S:z+4}
A.c1K.prototype={
$1(d){return d.a!==D.al},
$S:z+0}
A.c1S.prototype={
$2(d,e){return B.c([D.al9],x.U)},
$S:z+1}
A.c1Z.prototype={
$4$own(d,e,f,g){var w,v,u=null,t=C.b.F(C.b.W(f==null?"":f),B.b("^(?:a|an|the|my|our|new) ",!0,!1),""),s=B.b("^(?:a|an|the|my|this|that|one)$",!0,!1)
if(s.b.test(t))return u
w=new B.au(e,new A.c20(),B.y(e).i("au<1,i>")).aa(0," ")
s=t.length
if(s!==0){v=C.b.nl(w.toLowerCase(),t)
if(v>=0)t=C.b.P(w,v,v+s)}return new A.bx(D.e_,t,t,0,u,!1,!1,0,u,!1,u,g)},
$S:z+15}
A.c20.prototype={
$1(d){return d.b},
$S:z+4}
A.c1M.prototype={
$2(d,e){var w,v,u,t=d.b,s=C.b.oD(C.b.P(e,0,t.index)),r=C.b.a6(e,d.gbr()),q=B.b("\\d",!0,!1),p=q.b.test(s)
q=B.b("\\b(?:and|also|then|\\.|please)$",!0,!1)
if(!q.b.test(s)){q=B.b("^(?:and|also|then|i|can|could|please|create|make|add)\\b",!0,!1)
w=t[0]
w.toString
v=q.b.test(w)}else v=!0
q=!1
if(p)if(v){w=B.b("\\d",!0,!1)
if(!w.b.test(r)){w=B.b("^ (?:for (?:it|that|this|them)|and put)",!0,!1)
if(!w.b.test(r)){w=B.b(" for (?:it|that|this|them)\\b",!0,!1)
u=t[0]
u.toString
if(!w.b.test(u)){q=B.b("^(?:in|into|under|to|with|as)\\b",!0,!1)
t=t[0]
t.toString
t=!q.b.test(t)}else t=q}else t=q}else t=q}else t=q
else t=q
return t},
$S:471}
A.c1O.prototype={
$2(d,e){var w=this.a
return w.bT(d,new A.c1P(w,e,this.b,this.c))},
$S:1251}
A.c1P.prototype={
$2(d,e){var w,v,u,t=this,s=null,r=t.a.gc0(),q=d.b,p=q[t.b],o=t.c.$2(d,r),n=p==null?s:B.c(C.b.W(p).split(" "),x.s)
if(n==null)n=C.p
w=!1
if(n.length===2){v=d.gbr()
u=q.index
q=q[0]
if(v===u+q.length){q=q
q.toString
q=C.b.oD(q)
p.toString
if(C.b.bN(q,C.b.W(p)))if(A.LH(n[1])!=null){q=B.b("\\d",!0,!1)
u=C.b.P(r,0,u)
if(q.b.test(u)){q=B.b("^ ?\\$?\\d",!0,!1)
w=C.b.a6(r,d.gbr())
q=q.b.test(w)}else q=w}else q=w
else q=w}else q=w}else q=w
if(q)return B.c([new A.bx(D.e_,e[e.length-2].b,n[0],0,s,!1,!1,0,s,!1,s,!1),C.c.gH(e)],x.U)
q=B.c([],x.U)
w=t.d.$4$own(d,e,p,o)
if(w!=null)q.push(w)
return q},
$S:z+1}
A.c1T.prototype={
$2(d,e){var w=B.c([],x.U),v=d.b,u=v[1]
v=u==null?v[2]:u
v=this.a.$4$own(d,e,v,!1)
if(v!=null)w.push(v)
return w},
$S:z+1}
A.c1U.prototype={
$2(d,e){return B.c([new A.bx(D.e_,C.c.gE(e).b,C.c.gE(e).c,0,null,!1,!1,0,null,!1,null,!1)],x.U)},
$S:z+1}
A.c1V.prototype={
$2(d,e){return B.c([],x.U)},
$S:z+1}
A.c1f.prototype={
$2(d,e){return C.c.b2(e,0,e.length-1)},
$S:z+1}
A.c1g.prototype={
$2(d,e){var w,v,u=null,t=e.length
for(;;){if(t>0){w=B.b("^(?:it|was|that)$",!0,!1)
v=e[t-1]
w=w.b.test(v.c)}else w=!1
if(!w)break;--t}if(t===0)return u
w=B.y(e).c
v=B.bj(e,0,B.d7(t,"count",x.S),w)
v=B.c([new A.bx(D.ft,new B.au(v,new A.c1e(),v.$ti.i("au<aN.E,i>")).aa(0," "),"!!",0,u,!1,!1,0,u,!1,u,!1)],x.U)
C.c.B(v,B.bj(e,t,u,w))
return v},
$S:z+2}
A.c1e.prototype={
$1(d){return d.b},
$S:z+4}
A.c1h.prototype={
$2(d,e){return B.c([new A.bx(D.ft,new B.au(e,new A.c1d(),B.y(e).i("au<1,i>")).aa(0," "),"!",0,null,!1,!1,0,null,!1,null,!1)],x.U)},
$S:z+1}
A.c1d.prototype={
$1(d){return d.b},
$S:z+4}
A.c1i.prototype={
$2(d,e){return B.c([new A.bx(D.ft,"",C.c.C(e,new A.c1c())?"!!":"!",0,null,!1,!1,0,null,!1,null,!1)],x.U)},
$S:z+1}
A.c1c.prototype={
$1(d){return d.c==="!!"},
$S:z+0}
A.c0w.prototype={
$1(d){var w,v=d.c
if(this.a.j(0,v)){w=B.b("^(?:delete|remove|cancel|keep)$",!0,!1)
v=!w.b.test(v)}else v=!1
return v},
$S:z+0}
A.c0x.prototype={
$1(d){var w=d.a
return w===D.al||w===D.ft},
$S:z+0}
A.c0y.prototype={
$1(d){var w,v=d.c
if(!this.a.j(0,v)){w=B.b("^(?:delete|remove|cancel|keep)$",!0,!1)
v=w.b.test(v)}else v=!0
return v},
$S:z+0}
A.c0J.prototype={
$1(d){return d.glu()},
$S:z+4}
A.c0K.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.e_)if(w!==D.bW)w=w===D.al&&$.j_().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.c0L.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c0M.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.c0O.prototype={
$1(d){var w=d.a
if(w!==D.dZ)w=w===D.yk&&!C.c.C(this.a,new A.c0v())
else w=!0
return w},
$S:z+0}
A.c0v.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.c0N.prototype={
$1(d){return d.a===D.bW},
$S:z+0}
A.c0P.prototype={
$1(d){return!d.e},
$S:2}
A.c2f.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c2g.prototype={
$1(d){var w=$.cQr()
return!w.b.test(d.c)},
$S:z+0}
A.c2h.prototype={
$1(d){return d.z!=null||d.a===D.e_},
$S:z+0}
A.c2i.prototype={
$1(d){var w
if(d.a!==D.bW){w=d.c
w=w==="and"||w==="then"}else w=!0
return w},
$S:z+0}
A.c0i.prototype={
$1(d){return!C.c.j(this.a,d)},
$S:z+0}
A.c0j.prototype={
$1(d){return d.a===D.e_},
$S:z+0}
A.c0k.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.dZ)if(w!==D.bW)w=w===D.al&&$.j_().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.c0m.prototype={
$1(d){return d.a===D.dZ},
$S:z+0}
A.c0n.prototype={
$1(d){return d.b.toLowerCase()===this.a.c},
$S:6}
A.c1p.prototype={
$1(d){return d==="and"||d==="&"?d:A.lf(d)},
$S:25}
A.c2V.prototype={
$1(d){return d.a===D.dZ},
$S:z+0}
A.c2W.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.c2X.prototype={
$1(d){return d.x!=null},
$S:z+0}
A.c2K.prototype={
$1(d){return C.c.C(this.a,new A.c2L(d))},
$S:17}
A.c2L.prototype={
$1(d){var w=this.a,v=d.a
return w>v&&w<v+d.b},
$S:z+3}
A.c2M.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k=new A.c2T(),j=k.$1(d),i=k.$1(e)
if(j+i===0)w=0+(C.c.C(d,new A.c2N())||C.c.C(e,new A.c2O())?2.5:4)
else w=0
v=A.dJ(d)
u=A.dJ(e)
if(v.length!==0&&u.length!==0){if(e.length!==0){t=$.a2B()
s=C.c.gE(e)
r=t.b.test(s.c)}else r=!1
t=C.c.C(v,new A.c2P())
s=C.c.C(u,new A.c2Q())
if(r)t=t!==s?0.4:1.5
else t=3
w+=t}else if(j>0&&i>0){if(e.length!==0){t=$.a2B()
s=C.c.gE(e)
t=t.b.test(s.c)}else t=!1
w+=t?0.3:1.2}for(t=[v,u],s=t.length,q=0;q<s;++q)if(C.c.aW(t[q],new A.c2R()).gt(0)>1)w+=1.5
for(t=[d,e],s=t.length,q=0;q<s;++q){p=t[q]
for(o=0;o<p.length;++o){n=p[o]
if(n.a!==D.bW){n=n.c
m=n==="and"||n==="then"}else m=!0
if(m&&k.$1(C.c.b2(p,0,o))>0&&k.$1(C.c.dH(p,o))>0){n=p[o].c
if(n===".")n=2
else n=n===","?0.9:0.7
w+=n}}}l=B.aD(new B.n(d,new A.c2S(),B.y(d).i("n<1>")))
if(l!=null){t=$.cQx()
s=l.c
t=t.b.test(s)&&j===0&&i===0}else t=!1
return t?w+1:w},
$S:z+16}
A.c2T.prototype={
$1(d){var w=A.uI(d).length
return w+(J.dm(d,new A.c2U())?1:0)},
$S:z+17}
A.c2U.prototype={
$1(d){return d.z!=null||d.a===D.e_},
$S:z+0}
A.c2N.prototype={
$1(d){return d.a===D.dZ},
$S:z+0}
A.c2O.prototype={
$1(d){return d.a===D.dZ},
$S:z+0}
A.c2P.prototype={
$1(d){return d.e.c},
$S:z+3}
A.c2Q.prototype={
$1(d){return d.e.c},
$S:z+3}
A.c2R.prototype={
$1(d){return d.e.c},
$S:z+3}
A.c2S.prototype={
$1(d){return d.a!==D.bW},
$S:z+0}
A.c2J.prototype={
$3(d,e,f){var w,v,u,t=this.a.$1(e+f)?6:0,s=f<d.length?d[f]:null,r=f>0,q=r?d[f-1]:null,p=s!=null
if(p)if(s.a!==D.bW){w=s.c
w=w==="and"||w==="then"||w==="also"||w==="plus"}else w=!0
else w=!1
if(w){w=s.c
if(w===".")w=2.5
else w=w===","?1.6:1.3
t-=w}w=!1
if(p)if(s.a===D.e_)w=(q==null?null:q.a)!==D.bW
if(w)t+=3
w=q!=null
if(w)v=q.a===D.bW||q.c==="and"
else v=!1
if(v)t+=0.4
if(p){v=B.b("^(?:i|we|then|got|bought|spent|paid|another)$",!0,!1)
u=s.c
v=v.b.test(u)}else v=!1
if(v)t-=0.5
v=!1
if(f===0)if(d.length!==0){v=$.a2B()
u=C.c.gE(d)
v=v.b.test(u.c)}if(v)t+=2.5
if(w){v=$.a2B()
u=q.c
v=v.b.test(u)}else v=!1
if(v)t+=f===d.length?6:2
v=!1
if(r)if(w)if(q.a===D.al){w=B.b("^(?:a|an|the|my|some)$",!0,!1)
v=q.c
w=w.b.test(v)}else w=v
else w=v
else w=v
if(w)t+=1.5
w=!1
if(p)if(r){w=$.a2B()
v=s.c
w=w.b.test(v)&&v!=="on"}if(w)t+=0.6
if(r&&p&&s.a===D.dZ&&q.a!==D.bW)t+=0.5
r=d.length
w=!1
if(r!==0)if(f===r){r=$.cQx()
w=C.c.gH(d)
r=r.b.test(w.c)}else r=w
else r=w
if(r)t+=2.5
if(p){r=$.cQx()
p=s.c
r=r.b.test(p)&&f===d.length-1}else r=!1
return r?t+2.5:t},
$S:z+18}
A.c0u.prototype={
$1(d){return Math.abs(Math.log(d/this.a)/2.302585092994046)},
$S:169}
A.c0Y.prototype={
$1(d){return d.a===D.al},
$S:z+0}
A.c0Z.prototype={
$1(d){return d.a===D.dZ},
$S:z+0}
A.c1_.prototype={
$1(d){return d.x!=null},
$S:z+0}
A.c14.prototype={
$1(d){var w=d.x
w.toString
return w},
$S:z+19}
A.c15.prototype={
$1(d){return d.e},
$S:472}
A.c16.prototype={
$1(d){return d.a===D.e_},
$S:z+0}
A.c17.prototype={
$1(d){var w,v
if(!d.f){w=d.b
v=this.a.b[1]
v.toString
v=w.toLowerCase()===C.b.W(v)
w=v}else w=!1
return w},
$S:6}
A.c18.prototype={
$1(d){return d.y},
$S:z+0}
A.c30.prototype={
$1(d){return d.a!==D.bW},
$S:z+0}
A.c31.prototype={
$1(d){return d.b},
$S:z+4}
A.c2d.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.c3d.prototype={
$1(d){return C.b.ba("@",C.b.P(this.a,0,d)).gt(0)},
$S:26}
A.c3e.prototype={
$1(d){var w=B.b("(?:^| )(?:"+d+") @",!0,!1).q(this.a)
return w==null?null:this.b[this.c.$1(w.gbr()-1)].a},
$S:77}
A.c3g.prototype={
$1(d){var w,v=B.b("(?:^| )(?:"+d+") (?:my |the )?((?:revolut|monzo|starling|venmo|cash app|cashapp|zelle|wise|chase|n26|barclays|hsbc|lloyds|natwest|santander|halifax|nationwide|citi|citibank|wells fargo|capital one|bank of america|bofa|chime|ally|marcus|paypal|pay pal|klarna|apple pay|apple cash|google pay|skrill|bunq|vivid|piggy bank|[a-z]+ (?:account|card|fund)|savings|savings account|checking|credit card|cash))(?= |$)",!0,!1).q(this.a)
if(v==null)w=null
else{w=v.b[1]
w.toString
w="missing:"+A.lf(w)}return w},
$S:77}
A.c32.prototype={
$1(d){return d.a===D.al},
$S:z+0}
A.c33.prototype={
$1(d){return d.a!==this.a},
$S:12}
A.c34.prototype={
$1(d){return d.a!==this.a.a},
$S:12}
A.c35.prototype={
$1(d){return d.a!==this.a},
$S:12}
A.c36.prototype={
$1(d){return d.a!==this.a},
$S:12}
A.bDJ.prototype={
$1(d){return d.e},
$S:2}
A.bD6.prototype={
$2(d,e){return C.e.bu(Math.abs(d.a),Math.abs(e.a))},
$S:143}
A.bD7.prototype={
$1(d){var w=Math.abs(d.a),v=this.a
return w===v||C.e.a7(w,100)===v},
$S:2}
A.bD8.prototype={
$1(d){return d.x!=null&&d.w!=null},
$S:2}
A.bD9.prototype={
$2(d,e){return C.e.bu(e.length,d.length)},
$S:60}
A.bDa.prototype={
$1(d){return d.a===this.a.b&&!d.f},
$S:6}
A.bDb.prototype={
$2(d,e){return C.e.bu(d.a,e.a)},
$S:1253}
A.bDn.prototype={
$1(d){return d.Q},
$S:z+0}
A.bDo.prototype={
$1(d){return d.dy},
$S:2}
A.bDp.prototype={
$1(d){return d.db!=null},
$S:2}
A.bDA.prototype={
$1(d){return d.a===D.al},
$S:z+0}
A.bDB.prototype={
$1(d){return d.b},
$S:z+4}
A.bDC.prototype={
$1(d){return d.db!=null&&d.dx!=null},
$S:2}
A.bDD.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bDE.prototype={
$1(d){return d!==this.a},
$S:2}
A.bDF.prototype={
$1(d){return!C.c.j(this.a,d)},
$S:2}
A.bDG.prototype={
$1(d){return!C.c.j(this.a.a,d)},
$S:2}
A.bDH.prototype={
$1(d){return!d.e&&d.db!=null&&d.dx!=null},
$S:2}
A.bDq.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bD5.prototype={
$1(d){var w=$.cQr()
return!w.b.test(d.c)},
$S:z+0}
A.bCK.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bCL.prototype={
$1(d){return d.a===D.dZ},
$S:z+0}
A.bCM.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.bCW.prototype={
$1(d){return d.a===D.iT},
$S:z+0}
A.bCX.prototype={
$1(d){return d.a===D.iT},
$S:z+0}
A.bCY.prototype={
$1(d){return d.a===D.e_},
$S:z+0}
A.bCZ.prototype={
$1(d){return d.at},
$S:2}
A.bD_.prototype={
$1(d){return d.c},
$S:z+4}
A.bD0.prototype={
$1(d){return d.e.c},
$S:z+3}
A.bD1.prototype={
$1(d){return A.lf(d.c)},
$S:z+4}
A.bDj.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bDk.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bFv.prototype={
$2(d,e){var w,v=B.c([],x.U),u=d.b,t=u[1],s=["the",(t==null?u[2]:t)==="top"?"first":"last","one"],r=s.length,q=0
for(;q<r;++q){w=s[q]
v.push(A.oJ(w,w))}return v},
$S:z+1}
A.bFw.prototype={
$1(d){return!d.e&&A.Lr(d).j(0,this.a.b[1])},
$S:2}
A.bFx.prototype={
$1(d){return d.e},
$S:2}
A.bFI.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bFQ.prototype={
$1(d){return d.dy},
$S:2}
A.bFY.prototype={
$1(d){var w=this.a.rH(d)
return w==null?null:B.aD(w.a)},
$S:138}
A.bG_.prototype={
$1(d){var w=B.b("^(?:that|it|this|them|those)?$",!0,!1),v=C.b.W(d)
return w.b.test(v)},
$S:3}
A.bFX.prototype={
$2(d,e){this.a.oU(d)
J.rg(d,e)
this.b.r.B(0,d)
return!0},
$S:1254}
A.bFR.prototype={
$1(d){return d.c==="as"},
$S:z+0}
A.bFS.prototype={
$1(d){return d.bq(this.a)},
$S:9}
A.bFZ.prototype={
$1(d){return this.a.fd(this.b,this.c.md(d))},
$S:1255}
A.bFT.prototype={
$1(d){return d.bq(this.a.$1(d))},
$S:9}
A.bFU.prototype={
$1(d){var w=this
if(w.a)d.fr=w.b-w.c
d.bq(w.b)},
$S:9}
A.bFV.prototype={
$1(d){return d.bq(Math.abs(d.a)-this.a)},
$S:9}
A.bFW.prototype={
$1(d){return d.bq(Math.abs(d.a)-this.a)},
$S:9}
A.bFy.prototype={
$1(d){return d.a===D.al},
$S:z+0}
A.bFz.prototype={
$1(d){return d.bq(Math.abs(d.a)-this.a)},
$S:9}
A.bFA.prototype={
$1(d){return d.bq(Math.abs(d.a)+this.a)},
$S:9}
A.bFB.prototype={
$1(d){return d.bq(this.a.$1(d))},
$S:9}
A.bFC.prototype={
$1(d){var w=d.a,v=this.a.e
v.toString
return d.bq(Math.abs(w)*v)},
$S:9}
A.bFD.prototype={
$1(d){return d.bq(Math.abs(d.a)-this.a.fd(this.b,D.co))},
$S:9}
A.bFE.prototype={
$1(d){var w=Math.abs(d.a),v=C.h.a5(w*this.a/100),u=this.b
if(u&&C.b.j(this.c,"tip"))d.fr=v
d.bq(w+(u?v:-v))},
$S:9}
A.bFF.prototype={
$1(d){return d.bq(C.h.a5(Math.abs(d.a)*(100-this.a)/100))},
$S:9}
A.bFG.prototype={
$1(d){return d.bq(Math.abs(d.a)*this.a)},
$S:9}
A.bFH.prototype={
$1(d){return d.bq(this.a.$1(d))},
$S:9}
A.bFJ.prototype={
$1(d){var w=this.a
d.fr=w-Math.abs(d.a)
d.bq(w)},
$S:9}
A.bFK.prototype={
$1(d){return d.bq(Math.abs(d.a)-this.a)},
$S:9}
A.bFL.prototype={
$1(d){return Math.abs(d.a)===this.a.fd(this.b[0],this.c.md(d))},
$S:2}
A.bFM.prototype={
$1(d){return d.bq(this.a.fd(this.b[1],this.c.md(d)))},
$S:9}
A.bFN.prototype={
$1(d){return C.e.a7(Math.abs(d.a),100)===this.a[0].e},
$S:2}
A.bFO.prototype={
$1(d){var w=this.a[1].e
w.toString
return d.bq(w*100+C.e.S(Math.abs(d.a),100))},
$S:9}
A.bFP.prototype={
$1(d){var w=this.b.h(0,d)
w.toString
return d.bq(this.a.fd(w,this.c.md(d)))},
$S:9}
A.bGr.prototype={
$1(d){var w,v=C.c.hO(this.a,d)
if(v<0||v>3)return null
w=D.Ov[v]
return B.c([D.uW,A.oJ(w,w),D.FH],x.U)},
$S:z+20}
A.bGj.prototype={
$2(d,e){var w,v,u=d.b,t=u[1]
if(t==null){u=u[2]
u.toString}else u=t
w=A.di(u)
u=this.a
A.a1Q(w,u.d,!1)
t=w.a
t=B.a1(new B.n(t,new A.bGh(),B.y(t).i("n<1>")))
v=t==null?null:t.w
if(v==null)return null
return this.b.$1(new A.bGi(u,v))},
$S:z+2}
A.bGh.prototype={
$1(d){return d.a===D.dZ},
$S:z+0}
A.bGi.prototype={
$1(d){var w=this.a.gqZ(),v=d.d
return C.e.a7(w.dz(B.ar(B.O(v),B.X(v),B.ag(v),0,0,0,0)).a,864e8)===this.b},
$S:2}
A.bGk.prototype={
$2(d,e){var w,v=d.b,u=v[1]
if(u==null){v=v[2]
v.toString}else v=u
w=this.a.a.qQ(v)
return w==null?null:this.b.$1(new A.bGg(w))},
$S:z+2}
A.bGg.prototype={
$1(d){return d.ax===this.a},
$S:2}
A.bGl.prototype={
$1(d){return d.dx!=null},
$S:2}
A.bGm.prototype={
$1(d){return d.c==="the"},
$S:z+0}
A.bGn.prototype={
$2(d,e){return this.a.length===2?D.dbL:D.cH2},
$S:z+1}
A.bGo.prototype={
$2(d,e){return B.c([e[0],e[1],D.FG],x.U)},
$S:z+1}
A.bGp.prototype={
$2(d,e){var w=this.a,v=C.c.hO(w,new A.bGf(d)),u=v+(d.b[1]==="before"?-1:1)
if(v<0||u<0||u>=w.length||u>3)return null
w=D.Ov[u]
return B.c([D.uW,A.oJ(w,w),D.FH],x.U)},
$S:z+2}
A.bGf.prototype={
$1(d){return A.Lr(d).j(0,this.a.b[2])},
$S:2}
A.bGq.prototype={
$2(d,e){var w=C.c.hO(e,new A.bGe()),v=B.c([C.c.gE(e)],x.U)
C.c.B(v,C.c.dH(e,w))
v.push(D.FI)
C.c.B(v,C.c.b2(e,2,w))
return v},
$S:z+1}
A.bGe.prototype={
$1(d){var w=d.c
return w==="was"||w==="were"},
$S:z+0}
A.bFu.prototype={
$1(d){var w,v=d==null?null:this.a.rH(d),u=!1
if(v!=null)if(v.b==="ref"){w=v.a
if(w.length===1){u=C.c.gU(w)
u=!(u.x!=null&&u.w!=null)}}return u?C.c.gU(v.a):null},
$S:1256}
A.bFd.prototype={
$1(d){return d.e=!1},
$S:9}
A.bFe.prototype={
$1(d){return d.bq(C.h.eO(Math.abs(d.a)/100)*100)},
$S:9}
A.bFf.prototype={
$1(d){return d.e=!1},
$S:9}
A.bFm.prototype={
$1(d){return d.bq(d===this.a?this.b:this.c)},
$S:9}
A.bFn.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)&&Math.abs(d.a)===this.a.fd(this.b[0],this.c.md(d))
else w=!1
return w},
$S:2}
A.bFo.prototype={
$1(d){return d.bq(this.a.fd(this.b[1],this.c.md(d)))},
$S:9}
A.bFp.prototype={
$1(d){return d.bq(this.a.fd(this.b,this.c.md(d)))},
$S:9}
A.bFq.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.bFr.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:34}
A.bFs.prototype={
$1(d){return d.bq(this.a)},
$S:9}
A.bFt.prototype={
$1(d){return d.bq(Math.abs(d.a)*this.a)},
$S:9}
A.bFg.prototype={
$1(d){return Math.abs(d.a)<=this.a},
$S:2}
A.bFh.prototype={
$1(d){var w=d.a,v=this.b
v=this.a?v:-v
return d.bq(Math.abs(w)+v)},
$S:9}
A.bFi.prototype={
$1(d){return d.bq(C.h.a5(Math.abs(d.a)/this.a))},
$S:9}
A.bFj.prototype={
$1(d){return d.bq(C.h.a5(Math.abs(d.a)/this.a))},
$S:9}
A.bFk.prototype={
$1(d){var w=this.a
d.fr=w-this.b
d.bq(w)},
$S:9}
A.bFl.prototype={
$1(d){var w,v=this,u=B.b("\\btip\\b",!0,!1)
if(u.b.test(v.a))d.fr=v.b
u=d.a
w=v.b
if(v.c!=null)w=-w
d.bq(Math.abs(u)+w)},
$S:9}
A.bG0.prototype={
$1(d){return!(d.x!=null&&d.w!=null)},
$S:2}
A.bG1.prototype={
$1(d){d.fz(this.a.a)
d.y=null
return d},
$S:9}
A.bG2.prototype={
$1(d){var w=B.b("^(?:at|for|on|with)$",!0,!1)
return w.b.test(d.c)},
$S:z+0}
A.bG6.prototype={
$1(d){return d.a===D.dZ},
$S:z+0}
A.bG7.prototype={
$1(d){return d.e=!1},
$S:9}
A.bG8.prototype={
$1(d){return!(d.x!=null&&d.w!=null)},
$S:2}
A.bG9.prototype={
$1(d){return d.e=!1},
$S:9}
A.bGa.prototype={
$1(d){return d.e=!1},
$S:9}
A.bGb.prototype={
$1(d){return d.e=!1},
$S:9}
A.bGc.prototype={
$1(d){var w=this.a
d.z=w.z
d.d=w.d},
$S:9}
A.bGd.prototype={
$1(d){return!(d.x!=null&&d.w!=null)&&!d.at},
$S:2}
A.bG3.prototype={
$2(d,e){return d+e.a},
$S:34}
A.bG4.prototype={
$1(d){var w
if(d!==C.c.gE(this.a))d.e=!1
else{d.a=this.b
w=this.c
if(w.length!==0)d.c=A.lf(w)}},
$S:9}
A.bG5.prototype={
$1(d){return d.bq(d===this.a?this.b:this.c)},
$S:9}
A.bGJ.prototype={
$2(d,e){return new A.bx(D.a_,d.b,"",e,null,!0,!0,0,null,!1,null,!1)},
$S:z+21}
A.bGK.prototype={
$1(d){var w=this.b.a,v=B.y(w).i("n<1>")
w=B.w(new B.n(w,new A.bGL(),v),v.i("u.E"))
return this.a.fd(d,w)},
$S:z+22}
A.bGL.prototype={
$1(d){return d.a===D.al},
$S:z+0}
A.bGx.prototype={
$2(d,e){return B.c([C.c.gE(e)],x.U)},
$S:z+1}
A.bGy.prototype={
$2(d,e){return B.c([C.c.gE(e)],x.U)},
$S:z+1}
A.bGz.prototype={
$2(d,e){var w,v=d.b[2]
v.toString
w=B.as(v,null)
return w>1&&!C.c.gH(e).f?B.c([this.a.$2(C.c.gE(e),this.b.$1(C.c.gE(e))*w)],x.U):null},
$S:z+2}
A.bGB.prototype={
$2(d,e){var w,v=this.a.$1(C.c.gE(e)),u=d.b,t=u[3]
t.toString
w=B.as(t,null)
t=C.c.gE(e)
return B.c([this.b.$2(t,C.h.a5(v*(u[2]==="plus"?100+w:100-w)/100))],x.U)},
$S:z+1}
A.bGC.prototype={
$2(d,e){var w=B.y(e).i("n<1>"),v=B.w(new B.n(e,new A.bGw(),w),w.i("u.E")),u=this.a.$1(C.c.gE(v))-this.b.fd(C.c.gH(v),D.co)
return u>0?B.c([this.c.$2(C.c.gE(v),u)],x.U):null},
$S:z+2}
A.bGw.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bGD.prototype={
$2(d,e){var w,v=B.y(e).i("n<1>"),u=B.w(new B.n(e,new A.bGv(),v),v.i("u.E"))
v=d.b[2]
v.toString
w=B.as(v,null)
return w>1?B.c([this.a.$2(C.c.gE(u),this.b.$1(C.c.gE(u))*w)],x.U):null},
$S:z+2}
A.bGv.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bGE.prototype={
$2(d,e){var w=C.c.kK(e,new A.bGu()),v=C.c.gE(e),u=this.b.fd(C.c.gE(e),D.co),t=d.b[3]
t.toString
t=B.c([this.a.$2(v,u*B.as(t,null))],x.U)
if(w===C.c.gE(e))t.push(w)
return t},
$S:z+1}
A.bGu.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bGF.prototype={
$2(d,e){var w,v,u,t,s,r,q=d.b,p=q[1]
p.toString
w=B.as(p,null)
p=!0
if(w>=2)if(!C.c.gE(e).f){p=B.b("s ",!0,!1)
v=q[2]
v.toString
p=!p.b.test(v)}if(p)return null
u=C.c.kK(e,new A.bGt())
if(u!==C.c.gE(e)){p=B.b("\\b(?:and|for|from)\\b",!0,!1)
q=q[2]
q.toString
q=p.b.test(q)}else q=!0
if(q)return null
q=B.c([],x.U)
for(p=C.c.b2(e,1,e.length-1),v=p.length,t=0;t<p.length;p.length===v||(0,B.p)(p),++t){s=p[t]
if(s.a===D.al){r=s.c
r=r!=="at"&&r!=="each"}else r=!1
if(r)q.push(s)}q.push(this.a.$2(u,this.b.$1(u)*w))
return q},
$S:z+2}
A.bGt.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bGG.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bGH.prototype={
$2(d,e){var w=B.b("\\bback\\b|\\bowes? me\\b",!0,!1),v=d.b[0]
v.toString
if(!w.b.test(v))return null
this.a.a=C.c.kK(e,new A.bGs())
return B.c([],x.U)},
$S:z+2}
A.bGs.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bGI.prototype={
$2(d,e){var w=this,v=w.a.$1(C.c.gE(e))-w.b.fd(w.c,D.co)
return v>0?B.c([w.d.$2(C.c.gE(e),v)],x.U):null},
$S:z+2}
A.bGA.prototype={
$2(d,e){return B.c([],x.U)},
$S:z+1}
A.aHh.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.aHi.prototype={
$1(d){return d.a===D.al},
$S:z+0}
A.aHo.prototype={
$1(d){return d.z!=null},
$S:z+0}
A.aHb.prototype={
$0(){var w,v,u,t,s,r,q,p,o,n,m,l,k=B.c([],x.o),j=new A.aHc(B.H(x.N),k)
for(w=this.a.b,v=w.length,u=0;u<w.length;w.length===v||(0,B.p)(w),++u){t=w[u]
s=C.b.W(t.b.toLowerCase())
j.$2(s,t)
j.$2(s+" account",t)
j.$2(s+" pot",t)
j.$2(s+" fund",t)
if(C.b.bN(s," account"))j.$2(C.b.P(s,0,s.length-8),t)
r=C.c.gE(s.split(" "))
if(B.et(s," ",0)&&r.length>4)j.$2(r,t)
if(!B.et(s," ",0)&&s.length>6)j.$2(C.b.P(s,0,3)+" "+C.b.a6(s,3),t)}for(u=0;u<6;++u){q={}
v=D.cyX[u]
q.a=null
p=v.a
q.a=v.b
for(o=w.length,n=p!=="",m=0;m<w.length;w.length===o||(0,B.p)(w),++m){t=w[m]
l=C.b.c4(t.b.toLowerCase(),B.b("[^\\w\xe4\xf6\xfc\xdf]+",!0,!1))
if(n&&t.c===p||C.c.C(l,new A.aH9(q))){for(o=J.a_(v.c);o.k();)j.$2(o.gu(),t)
break}}}C.c.cz(k,new A.aHa())
return k},
$S:473}
A.aHc.prototype={
$2(d,e){if(d.length>1&&this.a.D(0,d))this.b.push(new B.d(d,e))},
$S:212}
A.aH9.prototype={
$1(d){return J.dm(this.a.a,new A.aH8(d))},
$S:3}
A.aH8.prototype={
$1(d){var w=this.a
return d.length<4?w===d:C.b.ad(w,d)},
$S:3}
A.aHa.prototype={
$2(d,e){return C.e.bu(e.a.length,d.a.length)},
$S:474}
A.aHj.prototype={
$1(d){return d.a==="konto"},
$S:12}
A.aHk.prototype={
$1(d){return d.d},
$S:12}
A.aHd.prototype={
$1(d){return d.a==="cash"},
$S:475}
A.aHp.prototype={
$1(d){return d.a==="savings"},
$S:475}
A.aHq.prototype={
$1(d){return!d.d},
$S:12}
A.aHm.prototype={
$1(d){var w=d.b,v=this.a.b
return w.toLowerCase()===v&&v.length>3},
$S:12}
A.aHn.prototype={
$2(d,e){var w,v=null,u=this.a,t=A.LH(u.b)!=null&&!D.eCH.j(0,u.b),s=this.b,r=C.b.oD(C.b.P(s.gc0(),0,d.b.index))
if(t){w=B.b("(?:from|to|into|onto|out of|in|with|in my|to my|from my|the|for)$",!0,!1)
w=!w.b.test(r)}else w=!1
if(w)return v
if(u.b==="account"){w=B.b("^ (?:fee|fees)",!0,!1)
s=C.b.a6(s.gc0(),d.gbr())
s=w.b.test(s)}else s=!1
if(s)return v
return B.c([new A.bx(D.yk,new B.au(e,new A.aHl(),B.y(e).i("au<1,i>")).aa(0," "),"",0,v,!1,!1,0,v,!1,u.a,!1)],x.U)},
$S:z+2}
A.aHl.prototype={
$1(d){return d.b},
$S:z+4}
A.aHe.prototype={
$1(d){return d.a===D.al},
$S:z+0}
A.aHf.prototype={
$1(d){return d.c},
$S:z+4}
A.aHg.prototype={
$1(d){return!d.f&&A.xn(d.b)===A.xn(this.a.c)},
$S:6}
A.aH6.prototype={
$1(d){var w=$.df0()
return!w.b.test(d.c)},
$S:z+0}
A.aH7.prototype={
$1(d){return d.b},
$S:z+4}
A.bSp.prototype={
$1(d){return d.length!==0},
$S:3}
A.bVw.prototype={
$1(d){return!C.b.j(d.c.toLowerCase(),this.a)},
$S:2}
A.bVe.prototype={
$1(d){return d.b.toLowerCase()===this.a.toLowerCase()},
$S:6}
A.bWq.prototype={
$1(d){var w=B.b("[\\s,.]+",!1,!1)
return C.b.W(B.E(d,w," "))},
$S:25}
A.bWp.prototype={
$1(d){return this.a.$1(C.b.F(A.DX(d),$.d_J(),""))},
$S:25}
A.bWo.prototype={
$2(d,e){var w,v=d.b,u=v[2]
u.toString
w=A.bC(u)-e
if(w>0&&e>0)v=B.e(v[1])+C.h.aq(w,2)
else{v=v[0]
v.toString}return v},
$S:1260}
A.bVx.prototype={
$1(d){return B.e(d.b[1])+"water bill "},
$S:0}
A.bVy.prototype={
$1(d){var w=d.b
return B.e(w[1])+", "+B.e(w[2])+" "+B.e(w[3])},
$S:0}
A.bVz.prototype={
$1(d){var w=d.b,v=w[1]
if(v==null)v=""
return"birthday gift "+v+" "+B.e(w[2])},
$S:0}
A.bVA.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.bVB.prototype={
$1(d){return"I "+B.e(d.b[1])+" "},
$S:0}
A.bVC.prototype={
$1(d){var w=d.b
return"got "+B.e(w[1])+" from "+B.e(w[2])+", got "+B.e(w[3])+" from "+B.e(w[4])},
$S:0}
A.bVN.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])+", "+B.e(w[3])+" "+B.e(w[4])},
$S:0}
A.bVY.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.bW8.prototype={
$1(d){var w=$.d_x(),v=d.b,u=v[1]
u.toString
if(w.b.test(u)){w=v[0]
w.toString}else w=B.e(v[1])+", "+B.e(v[2])
return w},
$S:0}
A.bWj.prototype={
$1(d){var w=d.b
return"refund from "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bWk.prototype={
$1(d){var w=d.b
return"refund from "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bWl.prototype={
$1(d){var w=d.b
return"paid "+B.e(w[2])+" for "+B.e(w[1])},
$S:0}
A.bWm.prototype={
$1(d){var w=d.b
return"refund "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bWn.prototype={
$1(d){var w=d.b
return"got "+B.e(w[2])+" from "+B.e(w[1])},
$S:0}
A.bVD.prototype={
$1(d){var w=d.b
return B.e(w[1])+", "+B.e(w[2])},
$S:0}
A.bVE.prototype={
$1(d){var w=d.b
return"earned "+B.e(w[2])+" for "+B.e(w[1])},
$S:0}
A.bVF.prototype={
$1(d){var w=d.b,v=w[1]
if(v==null){v=w[2]
v.toString}if(A.bC(v)>=70){v=w[1]
if(v==null){v=w[2]
v.toString}v=A.bC(v)<=250}else v=!1
if(v){w=w[0]
w.toString
w=C.b.F(w,B.b("boots",!1,!1),"pair of boots")}else{w=w[0]
w.toString}return w},
$S:0}
A.bVG.prototype={
$1(d){var w=d.b,v=w[1]
return"took "+B.e(v==null?w[2]:v)+" out of "},
$S:0}
A.bVH.prototype={
$1(d){var w=d.b
return B.e(w[1])+", "+B.e(w[2])},
$S:0}
A.bVI.prototype={
$1(d){var w,v=d.b,u=v[1]
u.toString
u=A.bC(u)
w=v[2]
w.toString
if(u>A.iI(w)){v=v[1]
v.toString}else{v=v[0]
v.toString}return v},
$S:0}
A.bVJ.prototype={
$1(d){var w,v=d.b,u=v[2]
u.toString
u=A.bC(u)
w=v[1]
w.toString
if(u<A.bC(w))v=" "+B.e(v[2])
else{v=v[0]
v.toString}return v},
$S:0}
A.bVK.prototype={
$1(d){var w,v=d.b,u=v[2]
u.toString
u=A.bC(u)
w=v[1]
w.toString
if(u<A.bC(w))v=" "+B.e(v[2])
else{v=v[0]
v.toString}return v},
$S:0}
A.bVL.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.bVM.prototype={
$1(d){var w=d.b
return"sold "+B.e(w[1])+" for "+B.e(w[2])},
$S:0}
A.bVO.prototype={
$1(d){var w=d.b,v=w[3]
return B.e(v)+" "+B.e(w[1])+", "+B.e(v)+" "+B.e(w[2])},
$S:0}
A.bVP.prototype={
$1(d){var w=d.b,v=w[1]
v.toString
if(A.dJ(A.di(v).a).length!==0){v=w[2]
v.toString
v=A.dJ(A.di(v).a).length!==0}else v=!1
if(v)w=B.e(w[1])+" "+B.e(w[3])+", "+B.e(w[2])+" "+B.e(w[4])
else{w=w[0]
w.toString}return w},
$S:0}
A.bVQ.prototype={
$1(d){return"paid "+B.e(d.b[1])+" with tip"},
$S:0}
A.bVR.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.bVS.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bVT.prototype={
$1(d){var w=d.b
return B.e(w[1])+" each for "+B.e(w[2])},
$S:0}
A.bVU.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bVV.prototype={
$1(d){var w=d.b
return B.e(w[2])+" payment "+B.e(w[1])},
$S:0}
A.bVW.prototype={
$1(d){return"and "+B.e(d.b[1])+" too"},
$S:0}
A.bVX.prototype={
$1(d){var w=d.b,v=w[1]
return B.e(v)+" "+B.e(w[2])+" in a new category "+B.e(v)},
$S:0}
A.bVZ.prototype={
$1(d){var w=d.b
return B.e(w[1])+" minus "+B.e(w[2])},
$S:0}
A.bW_.prototype={
$1(d){var w,v=d.b,u=v[2]
u.toString
u=A.bC(u)
w=v[1]
w.toString
if(u>A.bC(w)){v=v[2]
v.toString}else{v=v[0]
v.toString}return v},
$S:0}
A.bW0.prototype={
$1(d){return B.e(d.b[1])+" "},
$S:0}
A.bW1.prototype={
$1(d){return"split it between "+B.e(d.b[1])},
$S:0}
A.bW2.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bW3.prototype={
$1(d){var w=d.b[1]
return w==null?"":w},
$S:0}
A.bW4.prototype={
$1(d){var w=d.h(0,1)
w.toString
return w},
$S:0}
A.bW5.prototype={
$1(d){var w=d.b[1]
w.toString
return w},
$S:0}
A.bW6.prototype={
$1(d){return B.e(d.b[1])+"at "},
$S:0}
A.bW7.prototype={
$1(d){return"that's "+B.e(d.b[1])},
$S:0}
A.bW9.prototype={
$1(d){var w=d.b,v=w[2],u=w[1]
return"gift for "+B.e(v)+" "+B.e(u)+", gift for "+B.e(w[3])+" "+B.e(u)},
$S:0}
A.bWa.prototype={
$1(d){var w=d.b,v=w[1]
return B.e(v)+" "+B.e(w[2])+", "+B.e(v)+" "+B.e(w[3])},
$S:0}
A.bWb.prototype={
$1(d){var w=d.b,v=w[1]
return B.e(v)+" "+B.e(w[2])+", "+B.e(v)+" "+B.e(w[3])},
$S:0}
A.bWc.prototype={
$1(d){var w=d.h(0,1)
w.toString
return C.h.aq(A.bC(w)/2,2)},
$S:0}
A.bWd.prototype={
$1(d){return" "+B.e(d.b[1])},
$S:0}
A.bWe.prototype={
$1(d){var w=d.b[2]
w.toString
return w},
$S:0}
A.bWf.prototype={
$1(d){return"on "+B.e(d.b[1])+" "},
$S:0}
A.bWg.prototype={
$1(d){var w=d.b
return B.e(w[1])+" me back "+B.e(w[2])},
$S:0}
A.bWh.prototype={
$1(d){var w=d.b
return"refund for "+B.e(w[1])+" "+B.e(w[2])},
$S:0}
A.bWi.prototype={
$1(d){var w=d.b,v=w[2]
w=w[1]
w.toString
return B.e(v)+" "+C.h.aq(A.bC(w)/2,2)},
$S:0}
A.bVv.prototype={
$2(d,e){return d+" "+C.h.aq(e,2)},
$S:1261}
A.bVu.prototype={
$1(d){var w=this.a
return w.gSc().j(0,d)?w.j_(d):null},
$S:77}
A.bVf.prototype={
$1(d){return C.b.W(d).length!==0},
$S:3}
A.bVt.prototype={
$2(d,e){var w
d.db=null
d.db=d.aS()
d.bq(e)
w=this.a
w.bk=w.aZ=w.bh=""
return new B.I(this.b,C.j,B.aJ([d],x.a))},
$S:1262}
A.bVg.prototype={
$1(d){return d.e&&d.x!=null&&d.w!=null},
$S:2}
A.bVh.prototype={
$1(d){var w=this.a
return d.x===w||d.w===w},
$S:2}
A.bVj.prototype={
$1(d){return!d.e},
$S:2}
A.bVk.prototype={
$1(d){var w
if(d.length>2){w=this.a
w=d===w||d+"s"===w}else w=!1
return w},
$S:3}
A.bVl.prototype={
$1(d){return d.b===C.c.gE(this.a)+d.a},
$S:464}
A.bVm.prototype={
$1(d){return d.b.test(this.a)},
$S:80}
A.bVr.prototype={
$1(d){var w=this.a
return B.aD(new B.n(w,new A.bVs(C.b.W(d).toLowerCase()),B.y(w).i("n<1>")))},
$S:138}
A.bVs.prototype={
$1(d){var w=d.c,v=this.a
return w.toLowerCase()===v||C.c.j(B.c(w.toLowerCase().split(" "),x.s),v)},
$S:2}
A.bVn.prototype={
$1(d){return Math.abs(d.a)===this.a},
$S:2}
A.bVo.prototype={
$1(d){return d.y!=null},
$S:2}
A.bVp.prototype={
$1(d){return d.y},
$S:1263}
A.bVq.prototype={
$1(d){return d.toLowerCase()===this.a.b[2].toLowerCase()},
$S:3}
A.bVi.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:34}
A.bX5.prototype={
$1(d){return d.b.test(this.a)},
$S:80}
A.bXe.prototype={
$1(d){return this.a[d.a].e&&!d.b.e},
$S:28}
A.bXf.prototype={
$1(d){return d.a},
$S:1264}
A.bXg.prototype={
$2(d,e){return e},
$S:23}
A.bWv.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bWR.prototype={
$1(d){var w=B.b("[^\\d.]",!1,!1)
w=B.dc(B.E(d,w,""))
return w==null?0:w},
$S:69}
A.bWy.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)&&!d.at
else w=!1
return w},
$S:2}
A.bWz.prototype={
$1(d){return d<J.aE(this.a)},
$S:17}
A.bWA.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:34}
A.bWJ.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.bWw.prototype={
$1(d){var w,v,u,t=B.c([],x.R)
for(w=J.a_(this.a);w.k();){v=w.gu()
if(v.e)u=!(v.x!=null&&v.w!=null)&&v.c.toLowerCase()===d
else u=!1
if(u)t.push(v)}return t},
$S:1265}
A.bWx.prototype={
$2(d,e){var w,v,u
for(w=d.length,v=0;v<d.length;d.length===w||(0,B.p)(d),++v){u=d[v]
u.db=null
u.db=u.aS()
e.$1(u)}w=this.a
w.bk=w.aZ=w.bh=""
return new B.I(this.b,C.j,B.bv(d,x.a))},
$S:1266}
A.bWK.prototype={
$1(d){return d.d=this.a},
$S:9}
A.bWL.prototype={
$1(d){return d.e},
$S:2}
A.bWM.prototype={
$1(d){return d.fz(this.a)},
$S:9}
A.bWN.prototype={
$1(d){return d.e=!1},
$S:9}
A.bWO.prototype={
$1(d){return d.bq(C.h.a5(Math.abs(d.a)/2))},
$S:9}
A.bWP.prototype={
$1(d){return d.bq(this.a)},
$S:9}
A.bWS.prototype={
$1(d){var w=B.c((""+d).split(""),x.s)
C.c.h0(w)
return C.c.hm(w)},
$S:39}
A.bWQ.prototype={
$1(d){var w=this.a
return d.bq((C.e.S(w,10)*10+C.e.a7(w,10))*100+C.e.S(this.b,100))},
$S:9}
A.bWB.prototype={
$1(d){return d.bq(C.h.a5(Math.abs(d.a)/2))},
$S:9}
A.bWC.prototype={
$1(d){return d.fz(this.a)},
$S:9}
A.bWD.prototype={
$1(d){var w=this.a.b[2]
w.toString
return d.as=A.lf(w)},
$S:9}
A.bWE.prototype={
$1(d){return d.e=!1},
$S:9}
A.bWF.prototype={
$1(d){return d.c.length!==0},
$S:2}
A.bWG.prototype={
$1(d){var w=!1
if(d.e)if(d.c.length!==0){w=this.a.b[1]
w.toString
w=A.DY(d,w)===Math.abs(d.a)}return w},
$S:2}
A.bWH.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.bWI.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.bXj.prototype={
$1(d){return C.c.C(this.a,new A.bXk(d))},
$S:3}
A.bXk.prototype={
$1(d){return d.c.toLowerCase()===this.a.toLowerCase()},
$S:2}
A.bXh.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.bXi.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.bXa.prototype={
$1(d){return B.e(d.b[1])+" everything except"},
$S:0}
A.bXb.prototype={
$1(d){return d.e},
$S:2}
A.bXc.prototype={
$1(d){return d.a===0},
$S:z+3}
A.bXd.prototype={
$1(d){return d.e},
$S:2}
A.bWT.prototype={
$0(){var w,v,u,t,s,r,q,p=B.c([],x.R)
for(w=B.bn(this.a,0,x.a),v=J.a_(w.a),w=w.b,u=new B.bY(v,w),t=this.b;u.k();){s=u.c
s=s>=0?new B.d(w+s,v.gu()):B.a2(B.b_())
r=s.a
q=s.b
p.push(A.AV(q,t.mt[r])?q:t.mt[r])}return p},
$S:228}
A.bWU.prototype={
$1(d){return A.Ot(d,this.a)},
$S:2}
A.bWV.prototype={
$1(d){return d.e},
$S:2}
A.bWW.prototype={
$1(d){return A.Ot(d,this.a)},
$S:2}
A.bX6.prototype={
$1(d){return d.length>2},
$S:3}
A.bX7.prototype={
$1(d){var w=this.a
return C.c.C(C.b.c4(d.c.toLowerCase(),B.b("[^a-z&]+",!1,!1)),w.gbd(w))},
$S:2}
A.bX8.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.bX9.prototype={
$1(d){return d.e},
$S:2}
A.bX3.prototype={
$1(d){return C.b.W(C.b.F(d,B.b("^(?:the|my) ",!1,!1),""))},
$S:25}
A.bX4.prototype={
$1(d){return d.length!==0},
$S:3}
A.bX2.prototype={
$1(d){return C.c.C(this.a,new A.bX1(d))},
$S:3}
A.bX1.prototype={
$1(d){return d.c.toLowerCase()===this.a},
$S:2}
A.bWY.prototype={
$3(d,e,f){var w,v=d.z,u=v==null?null:v.c
if(u==null){v=this.a
u=B.ar(B.O(v),B.X(v),B.ag(v),0,0,0,0)}d.bq(C.h.a5(e/f))
v=B.ar(B.O(u),B.X(u)+f,B.ag(u)-1,0,0,0,0)
w=d.z
w=w==null?null:w.e
d.z=new B.f7(C.aF,1,u,v,w===!0)},
$S:1267}
A.bWX.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.bX0.prototype={
$1(d){var w,v=this.a
v.db=null
v.db=v.aS()
v.bq(Math.abs(v.a)*d)
w=this.b
w.bk=w.aZ=w.bh=""
return new B.I(this.c,C.j,B.aJ([v],x.a))},
$S:443}
A.bWZ.prototype={
$1(d){return d.e&&d.c.toLowerCase()===this.a},
$S:2}
A.bX_.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.c5e.prototype={
$1(d){var w=d.b
return B.e(w[2])+" my share is "+B.e(w[3])},
$S:0}
A.c5f.prototype={
$1(d){var w=this.a,v=w.a,u=d.h(0,0)
u.toString
w.a=v+(" "+C.b.W(u))
return" "},
$S:0}
A.c4h.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.c=A.bC(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c4i.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.c=A.bC(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c4j.prototype={
$1(d){return this.a.ay=!0},
$S:10}
A.c4u.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.cx=A.bC(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c4F.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
return w.y=v*(1-A.bC(C.b.F(u,B.b("[.,]+$",!1,!1),""))/100)},
$S:10}
A.c4Q.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
return w.y=v*(1-A.bC(C.b.F(u,B.b("[.,]+$",!1,!1),""))/100)},
$S:10}
A.c50.prototype={
$1(d){var w,v,u=this.a
if(u.c==null){w=d.b
v=w[0]
v.toString
if(C.b.bN(v,"off")){v=B.b("\\d",!1,!1)
w=C.b.P(u.b,0,w.index)
w=v.b.test(w)}else w=!1}else w=!0
if(w)u.y*=0.5},
$S:10}
A.c59.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
return w.y=v*(1+A.bC(C.b.F(u,B.b("[.,]+$",!1,!1),""))/100)},
$S:10}
A.c5a.prototype={
$1(d){var w=this.a,v=w.y,u=D.kz.h(0,d.b[1])
u.toString
w.y=v*(1-1/u)},
$S:10}
A.c5b.prototype={
$1(d){var w=this.a
w.y*=0.6666666666666666
w.as=!0},
$S:10}
A.c5c.prototype={
$1(d){var w=this.a,v=w.w,u=d.b,t=u[1]
u=t==null?u[2]:t
u.toString
return w.w=v+A.bC(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c4k.prototype={
$1(d){},
$S:10}
A.c4l.prototype={
$1(d){var w=this.a,v=w.r,u=d.b[1]
u.toString
return w.r=v+A.bC(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c4m.prototype={
$1(d){var w=this.a,v=w.r,u=d.b[1]
u.toString
return w.r=v+A.bC(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c4n.prototype={
$1(d){var w=this.a,v=w.r,u=d.b[1]
u.toString
return w.r=v+A.bC(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c4o.prototype={
$1(d){var w=this.a,v=d.b,u=v[1]
u.toString
w.e=A.bC(C.b.F(u,B.b("[.,]+$",!1,!1),""))
v=v[2]
v.toString
w.f=A.bC(C.b.F(v,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c4p.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.f=A.bC(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c4q.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.f=A.bC(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c4r.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.e=A.bC(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c4s.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.e=A.bC(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c4t.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bC(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c4v.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bC(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c4w.prototype={
$1(d){var w,v=B.b("^(?:and |but )?every",!1,!1),u=d.b,t=u[0]
t.toString
w=v.b.test(t)
v=this.a
t=v.y
if(w){u=D.kz.h(0,u[1])
u.toString
u=1/u}else{u=D.kz.h(0,u[1])
u.toString
u=1-1/u}v.y=t*u
v.as=!0},
$S:10}
A.c4x.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
w.y=v*(1-A.bC(C.b.F(u,B.b("[.,]+$",!1,!1),""))/100)
w.as=!0},
$S:10}
A.c4y.prototype={
$1(d){var w=this.a,v=w.y,u=d.b[1]
u.toString
w.y=v*(A.bC(C.b.F(u,B.b("[.,]+$",!1,!1),""))/100)
w.as=!0},
$S:10}
A.c4z.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bC(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c4A.prototype={
$1(d){var w,v=this.a,u=v.x,t=this.b.b[1]
t.toString
t=A.iI(C.b.W(t))
w=d.b[1]
w.toString
v.x=u+t*A.bC(C.b.F(w,B.b("[.,]+$",!1,!1),""))
v.ax=!0},
$S:10}
A.c4B.prototype={
$1(d){},
$S:10}
A.c4C.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bC(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c4D.prototype={
$1(d){var w=this.a,v=w.x,u=d.b,t=u[1]
u=t==null?u[2]:t
u.toString
return w.x=v+2*A.bC(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c4E.prototype={
$1(d){var w=this.a,v=w.x,u=d.b[1]
u.toString
return w.x=v+A.bC(C.b.F(u,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c4G.prototype={
$1(d){var w,v,u,t=this,s="[.,]+$",r=d.b,q=r[2]
if(q==null||q==="each")w=1
else{q=q
q.toString
w=A.iI(C.b.W(q))}if(r[2]==="each"){q=r[3]
q.toString
t.a.d=A.bC(C.b.F(q,B.b(s,!1,!1),""))
w=0}else{q=!1
if(w>1){v=r[4]
u=v
u.toString
if(!C.b.j(u,"each")){q=v
q.toString
q=!C.b.j(q,"apiece")}}if(q)w=1}q=B.b("^\\W*(?:and |but )?every\\w+(?: else)? (?:paid|pays)(?! me)",!1,!1)
v=r[0]
v.toString
if(q.b.test(v)){r=r[3]
r.toString
t.a.d=A.bC(C.b.F(r,B.b(s,!1,!1),""))
return}q=B.b("^\\W*(?:and |but )?every",!1,!1)
v=r[0]
v.toString
if(q.b.test(v)){q=r[3]
q.toString
t.a.CW=A.bC(C.b.F(q,B.b(s,!1,!1),""))}q=t.a
v=q.x
r=r[3]
r.toString
q.x=v+w*A.bC(C.b.F(r,B.b(s,!1,!1),""))},
$S:10}
A.c4H.prototype={
$1(d){},
$S:10}
A.c4I.prototype={
$1(d){},
$S:10}
A.c4J.prototype={
$1(d){},
$S:10}
A.c4K.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bC(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c4L.prototype={
$1(d){},
$S:10}
A.c4M.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bC(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c4N.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bC(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c4O.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bC(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c4P.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bC(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c4R.prototype={
$1(d){var w=this.a,v=d.b[1]
v.toString
w.d=A.bC(C.b.F(v,B.b("[.,]+$",!1,!1),""))
w.at=!0},
$S:10}
A.c4S.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.d=A.bC(C.b.F(w,B.b("[.,]+$",!1,!1),""))},
$S:10}
A.c4T.prototype={
$1(d){var w,v,u,t=d.b[1]
if(t==null)t="half"
w=this.a
v=w.y
u=D.kz.h(0,t)
u.toString
w.y=v/u
w.as=!0},
$S:10}
A.c4U.prototype={
$1(d){var w=this.a,v=d.b[1]
v.toString
w.z=A.iI(C.b.W(v))+1
w.Q=!0},
$S:10}
A.c4V.prototype={
$1(d){var w=this.a
if(w.z===0)w.z=3
w.Q=!0},
$S:10}
A.c4W.prototype={
$1(d){var w,v=d.b,u=v[1]
u.toString
u=C.b.c4(u,B.b("[ ,]+",!1,!1))
w=new B.n(u,new A.c4g(),B.y(u).i("n<1>")).gt(0)
if(w>1){u=B.b("(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)",!1,!1)
v=v[1]
v.toString
v=!u.b.test(v)}else v=!1
if(v)this.a.z=w},
$S:10}
A.c4g.prototype={
$1(d){return!D.eA0.j(0,d)},
$S:3}
A.c4X.prototype={
$1(d){return this.a.Q=!0},
$S:10}
A.c4Y.prototype={
$1(d){var w=d.b[1]
w.toString
return this.a.z=A.iI(C.b.W(w))},
$S:10}
A.c4Z.prototype={
$1(d){return this.a.Q=!0},
$S:10}
A.c5_.prototype={
$1(d){var w,v=this.a
if(v.z===0){w=d.b[1]
w.toString
v.z=A.iI(C.b.W(w))}},
$S:10}
A.c51.prototype={
$1(d){var w,v=this.a
if(v.z===0){w=d.b[1]
w.toString
v.z=A.iI(C.b.W(w))}},
$S:10}
A.c52.prototype={
$1(d){var w=this.a,v=w.z
if(!(v>0)){v=d.b[1]
v.toString
v=A.iI(C.b.W(v))+1}return w.z=v},
$S:10}
A.c53.prototype={
$1(d){var w,v=this.a,u=v.z
if(!(u>0)){u=B.b("\\band\\b(?! (?:i|me)\\b)|,",!1,!1)
w=d.b[0]
w.toString
u=u.b.test(w)?3:2}return v.z=u},
$S:10}
A.c54.prototype={
$1(d){var w=this.a,v=w.z
if(!(v>0)){v=d.b[1]
v.toString
v=A.iI(C.b.W(v))+1}return w.z=v},
$S:10}
A.c55.prototype={
$1(d){var w=this.a,v=w.z
return w.z=v>0?v:2},
$S:10}
A.c56.prototype={
$1(d){var w=this.a,v=w.z
return w.z=v>0?v:3},
$S:10}
A.c57.prototype={
$1(d){},
$S:10}
A.c58.prototype={
$1(d){return d.e.c},
$S:z+3}
A.c5d.prototype={
$1(d){return A.jh(this.a,C.h.aq(d,d===C.h.ib(d)?0:2))},
$S:4}
A.aHt.prototype={
$1(d){var w=d.a
if(w!==D.bW)w=w===D.al&&$.j_().j(0,d.c)&&w!==D.a_
else w=!0
return w},
$S:z+0}
A.aHE.prototype={
$1(d){return d.b},
$S:z+4}
A.aHF.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aHG.prototype={
$2(d,e){return d+e.b},
$S:z+24}
A.aIq.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aIr.prototype={
$1(d){return d.a===0},
$S:z+3}
A.aIs.prototype={
$1(d){var w=d.a,v=this.a.length
return w<v&&w+d.b>v},
$S:z+3}
A.aI2.prototype={
$2(d,e){return d+Math.abs(e.a)},
$S:34}
A.aI3.prototype={
$1(d){return d===C.c.gH(this.a)&&!d.e},
$S:2}
A.aI5.prototype={
$1(d){return d.b.test(this.a)},
$S:80}
A.aI6.prototype={
$1(d){return J.dm(this.a.a,new A.aI4(d))},
$S:2}
A.aI4.prototype={
$1(d){return A.AV(this.a,d)},
$S:2}
A.aI7.prototype={
$1(d){var w=this.a
return C.c.C(B.c(d.c.toLowerCase().split(" "),x.s),w.gbd(w))},
$S:2}
A.aHH.prototype={
$1(d){return A.AV(d,this.a)},
$S:2}
A.aHI.prototype={
$1(d){var w=this.a.a
return d.b.test(w)},
$S:80}
A.aHJ.prototype={
$1(d){var w,v,u=d.b,t=u[2]
t.toString
w=A.di(t).a
if(w.length!==1||C.c.gU(w).a!==D.a_){u=u[0]
u.toString
return u}v=C.c.gU(w)
u=u[1]
return B.e(u)+B.e(v.f?C.h.aq(v.d/100,2):v.e)},
$S:0}
A.aHK.prototype={
$1(d){var w=d.b
return B.e(w[1])+" "+B.e(w[3])+" "+B.e(w[2])},
$S:0}
A.aHL.prototype={
$1(d){return B.e(d.b[1])+" divided by two"},
$S:0}
A.aI9.prototype={
$1(d){return d>=this.a||!J.ck(this.b,d).e},
$S:17}
A.aIm.prototype={
$1(d){var w=this.a
w.bk=w.aZ=""
return new B.I(this.b,C.j,d)},
$S:1269}
A.aIa.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aIb.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.aIn.prototype={
$1(d){var w=A.di(d).a,v=B.y(w)
return B.a1(new B.eg(new B.n(w,new A.aIo(),v.i("n<1>")),new A.aIp(),v.i("eg<1,v>")))},
$S:258}
A.aIo.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.aIp.prototype={
$1(d){var w
if(d.f)w=d.d
else{w=d.e
w=(w==null?0:w)*100}return w/100},
$S:z+25}
A.aIe.prototype={
$1(d){return J.ck(this.a,d)},
$S:1270}
A.aIf.prototype={
$1(d){return d.c.toLowerCase()===this.a.b[1].toLowerCase()},
$S:2}
A.aIg.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.aIh.prototype={
$2(d,e){return d-Math.abs(J.ck(this.a,e).a)},
$S:23}
A.aIi.prototype={
$1(d){var w
if(d.e)w=!(d.x!=null&&d.w!=null)
else w=!1
return w},
$S:2}
A.aI8.prototype={
$1(d){return Math.abs(J.ck(this.a.a,d).a)},
$S:26}
A.aIj.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.aIk.prototype={
$1(d){return d.e.c},
$S:z+3}
A.aIl.prototype={
$2(d,e){return d-this.a.$1(e)},
$S:23}
A.aIc.prototype={
$2(d,e){return d+this.a.$1(e)},
$S:23}
A.aId.prototype={
$2(d,e){return d-this.a.$1(e)},
$S:23}
A.aHu.prototype={
$1(d){return A.AV(d.b,this.a.d3[d.a])},
$S:28}
A.aHv.prototype={
$1(d){return A.AV(d,this.a)},
$S:2}
A.aHw.prototype={
$1(d){return A.AV(d.b,this.a.d1[d.a])},
$S:28}
A.aHx.prototype={
$1(d){return d.e&&d.Q},
$S:2}
A.aHy.prototype={
$1(d){return d.dy},
$S:2}
A.aHz.prototype={
$1(d){return d.c.length!==0},
$S:2}
A.aHA.prototype={
$1(d){return d.dy},
$S:2}
A.aHB.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.aHC.prototype={
$1(d){return A.Ot(d,this.a)},
$S:2}
A.aHD.prototype={
$1(d){return A.AV(d,this.a)},
$S:2}
A.aHs.prototype={
$1(d){var w
if(d.a===D.al){w=$.j_().j(0,d.c)
w=!w}else w=!1
return w},
$S:z+0}
A.aHN.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.aHO.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.a_)if(w!==D.bW)w=w===D.al&&$.j_().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.aHP.prototype={
$1(d){return d.e},
$S:2}
A.aHV.prototype={
$1(d){return d.e},
$S:2}
A.aHW.prototype={
$1(d){return!d.e.c},
$S:z+3}
A.aHX.prototype={
$1(d){return d.e},
$S:2}
A.aHY.prototype={
$1(d){return d.e},
$S:2}
A.aHZ.prototype={
$1(d){return d.dy},
$S:2}
A.aHM.prototype={
$1(d){var w,v,u,t,s,r
for(w=B.bn(d,0,x.a),v=J.a_(w.a),w=w.b,u=new B.bY(v,w),t=this.a;u.k();){s=u.c
s=s>=0?new B.d(w+s,v.gu()):B.a2(B.b_())
r=s.b
if(t[s.a]&&!r.e){r.e=!0
r.db=null}}return d},
$S:123}
A.aI_.prototype={
$1(d){return d.e&&d.dy},
$S:2}
A.aI0.prototype={
$1(d){return d.e},
$S:2}
A.aI1.prototype={
$1(d){var w
if(d.e){w=this.a
w=A.Ot(d,w.a)||A.Ot(d,w.b)}else w=!1
return w},
$S:2}
A.aHQ.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.aHR.prototype={
$1(d){return d.e&&d.dy},
$S:2}
A.aHS.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.aHT.prototype={
$1(d){var w=d.a,v=!0
if(w!==D.a_)if(w!==D.bW)w=w===D.al&&$.j_().j(0,d.c)
else w=v
else w=v
return w},
$S:z+0}
A.aHU.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.cyd.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.aF0.prototype={
$1(d){return d.glu()},
$S:z+4}
A.aEZ.prototype={
$1(d){return d>=this.a.b.index},
$S:17}
A.aF_.prototype={
$2(d,e){return d+e.glu().length+1},
$S:z+26}
A.cuk.prototype={
$0(){var w,v,u=this.a,t=u.a,s=this.b
if(t>=s.length)return null
w=D.zn.h(0,s[t])
if(w!=null){t=++u.a
v=t<s.length?D.fB.h(0,s[t]):null
if(v!=null&&v>0&&v<10){++u.a
return w+v}return w}v=D.fB.h(0,s[u.a])
if(v!=null)++u.a
return v},
$S:477}
A.cuj.prototype={
$0(){var w,v,u,t,s,r,q,p=this,o="^(?:hundred|thousand|grand)$",n=p.a,m=n.a,l=p.b,k=!1
if(m+1<l.length)if(l[m]==="a"){k=B.b(o,!0,!1)
w=l[n.a+1]
k=k.b.test(w)}if(k){++n.a
v=1}else v=p.c.$0()
if(v==null){n.a=m
return null}k=p.c
u=0
t=!1
for(;;){if(n.a<l.length){w=B.b(o,!0,!1)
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
$S:477}
A.cyh.prototype={
$2(d,e){var w=this.a,v=w.a
return w.a=B.E(v,d,e)},
$S:176}
A.cyi.prototype={
$1(d){return D.fB.ab(d)||D.zn.ab(d)||d==="hundred"},
$S:3}
A.cvy.prototype={
$1(d){return new A.bx(D.a_,this.a.b,"",d*100,d,!0,!0,0,null,!1,null,!1)},
$S:z+27}
A.cvj.prototype={
$1(d){return d>=0&&d<this.a.length?this.a[d].c:""},
$S:39}
A.cvs.prototype={
$1(d){var w
if(d>=0){w=this.a
w=d<w.length&&w[d].a===D.a_}else w=!1
return w},
$S:17}
A.cvi.prototype={
$1(d){return d.a===D.a_},
$S:z+0}
A.cyf.prototype={
$0(){var w=B.D(x.N,x.e),v=new A.cyg(w)
v.$2("eat =4: coffee, coffees, latte, lattes, cappuccino, espresso, americano, flat white, macchiato, mocha, cold brew, iced coffee, frappuccino, matcha, chai, hot chocolate, cup of tea, cup of coffee, bubble tea, boba, smoothie, milkshake, ice cream, gelato, frozen yogurt, froyo, bagel, muffin, donut, donuts, doughnut, doughnuts, croissant, pastry, pastries, cookie, brownie, slice of cake, scone\neat =9: hotel breakfast, dessert, desserts, starter, starters, appetizer, appetizers, side dish, main course, beer, beers, pint, pints, glass of wine, wine at the bar, cocktail, cocktails, shots, round of drinks, drinks, drink, cider, ciders, aperol, gin and tonic, margarita, margaritas, soft drink, happy hour\neat =6: mulled wine, eggnog, roasted chestnuts, hot toddy\nfun eat =15: christmas market, christmas fair, winter market\neat =13: burger, burgers, cheeseburger, hamburger, pizza, pizzas, slice of pizza, kebab, doner, d\xf6ner, gyros, falafel, shawarma, burrito, burritos, taco, tacos, nachos, quesadilla, hot dog, hot dogs, hotdog, sandwich, sarnie, sarnies, butty, sandwiches, wrap, sub, fries, chips and dip, fish and chips, chicken wings, wings, chicken nuggets, nuggets, ramen, pho, noodles, pad thai, curry, sushi, poke bowl, poke, dumplings, dim sum, tapas, soup, bento, paella, fast food, street food, snack bar, food truck, food court, breakfast, brunch, lunch, canteen, cafeteria, meal deal, pub lunch, work lunch\neat =35: dinner, supper, restaurant, takeaway, takeout, take out, take away, food delivery, steakhouse, steak dinner, sushi place, pizza place, pizzeria, burger place, meal, meal out, eating out, eat out, dining out, dinner out, bistro, diner, date night, room service, italian place, chinese place, indian place, thai place, mexican place, the italian, the chinese, the indian, the thai, a chinese, an indian, chinese food, indian food, thai food, italian food, mexican food, sunday roast, barbecue place, buffet\neat =9: cafe, caf\xe9, coffee shop, coffee place, ice cream parlor, ice cream parlour, ice cream place, tea room, juice bar\neat fun =18: night out, evening out, date night, pub, bar, wine bar, beer garden, brewery, bar tab\neat =10: ate, eaten\nfood =35: food, groceries, grocery, grocery shopping, grocery run, grocery store, supermarket, weekly shop, food shop, food shopping, corner shop, corner store, convenience store, farmers market, farmer's market, market, big shop, shopping for food, bodega, off licence, off license, liquor store, wine shop, deli, greengrocer, greengrocers, fishmonger, produce, food for the week, health food store, organic store\nfood =4: milk, bread, loaf of bread, eggs, egg, butter, cheese, yogurt, yoghurt, cream, flour, sugar, salt, pepper, rice, pasta, spaghetti, cereal, oats, oatmeal, granola, honey, jam, peanut butter, ketchup, mayo, mayonnaise, mustard, olive oil, oil, vinegar, spices, tofu, hummus, tortillas, beans, lentils, tomatoes, tomato, potatoes, onions, onion, garlic, carrots, cucumber, lettuce, salad, spinach, broccoli, mushrooms, peppers, avocado, avocados, corn, zucchini, courgette, eggplant, aubergine, fruit, fruits, veg, veggies, vegetables, apples, apple, bananas, banana, oranges, lemons, limes, berries, strawberries, blueberries, raspberries, grapes, melon, watermelon, pineapple, mango, mangoes, pears, peaches, cherries, nuts, almonds, peanuts, raisins, soda, coke, cola, pepsi, sprite, lemonade, juice, orange juice, apple juice, water, bottled water, bottle of water, sparkling water, energy drink, energy drinks, red bull, monster energy, tea, tea bags, coffee beans, ground coffee, instant coffee, coffee pods, oat milk, almond milk, chocolate, chocolate bar, candy, sweets, gummy bears, gum, chewing gum, chips, crisps, popcorn, pretzels, crackers, cookies, biscuits, snack, snacks, cake, pie, buns, rolls, baguette, frozen pizza, frozen food, ready meal, ready meals, soup cans, protein bar, protein bars, ice cubes, ice, baby corn, maple syrup, dip, salsa\nfood =12: meat, beef, ground beef, mince, chicken, chicken breast, pork, bacon, ham, sausages, sausage, turkey, salmon, tuna, fish, shrimp, prawns, seafood, steaks, steak, wine, bottle of wine, red wine, white wine, prosecco, champagne, vodka, whiskey, whisky, gin, rum, tequila, liquor, booze, alcohol, six pack, case of beer, crate of beer, butcher, butchers, butcher's, bakery, bakers, baker's, baker, birthday cake\ncare =10: shampoo, conditioner, shower gel, body wash, soap, hand soap, toothpaste, toothbrush, tooth brush, floss, dental floss, mouthwash, deodorant, razor, razors, razor blades, shaving cream, shaving foam, aftershave, lotion, body lotion, moisturizer, moisturiser, face cream, hand cream, sunscreen, sun cream, suncream, lip balm, chapstick, cotton pads, cotton buds, q-tips, qtips, tampons, pads, sanitary towels, tissues, kleenex, wet wipes, hair gel, hair spray, hairspray, hair dye, hair ties, hairbrush, comb, tweezers, nail clippers, nail file, nail scissors, toiletries, condoms, hand sanitizer, hand sanitiser, face mask, face wash, cleanser, dry shampoo, bubble bath, bath bomb, makeup remover\ncare =22: makeup, make up, make-up, lipstick, mascara, foundation, concealer, eyeliner, nail polish, nail varnish, perfume, cologne, cosmetics, skincare, skin care, serum, hair straightener, hair dryer, hairdryer, curling iron, electric toothbrush, drugstore, beauty products\nhair care =38: haircut, hair cut, hairdresser, hairdressers, hairdresser's, barber, barbers, barber's, hair salon, salon, highlights, blow dry, beard trim, getting my hair done, hair done\ncare =45: manicure, pedicure, nails done, nails, nail salon, waxing, facial, massage, spa, sauna, tanning, tattoo, piercing, eyebrows, lashes, beauty salon\nclothes =35: shirt, shirts, t-shirt, t-shirts, tshirt, tshirts, tee shirt, polo, blouse, top, tops, tank top, sweater, sweaters, jumper, jumpers, hoodie, hoodies, sweatshirt, cardigan, jeans, pants, trousers, shorts, leggings, sweatpants, joggers, skirt, dress, dresses, suit, blazer, jacket, jackets, coat, raincoat, winter coat, parka, vest, tie, belt, scarf, gloves, hat, cap, beanie, swimsuit, bikini, swim trunks, swimming trunks, pajamas, pyjamas, robe, uniform, clothes, clothing, outfit, new outfit, kids clothes, costume, tuxedo, maternity clothes, work clothes, sportswear\nclothes =14: socks, sock, underwear, boxers, panties, knickers, bra, bras, tights, pantyhose, stockings, dry cleaning, dry cleaner, dry cleaners, dry cleaner's, tailor, alterations\nclothes jewelry =45: handbag, purse, bag, tote bag, wallet, sunglasses, umbrella, backpack, rucksack\nshoes clothes =75: shoes, shoe, sneakers, trainers, boots, ankle boots, snow boots, winter boots, hiking boots, rain boots, work boots, leather boots, cowboy boots, walking boots, riding boots, chelsea boots, sandals, heels, high heels, flip flops, flip-flops, slippers, running shoes, loafers, wellies, shoe repair, cobbler, insoles, shoelaces, hiking boots, football boots, pair of shoes, pair of boots, pair of trainers, pair of sneakers\njewelry clothes gifts =70: watch, necklace, earrings, bracelet, ring, jewelry, jewellery, brooch, cufflinks\ntech =25: phone charger, charger, charging cable, cable, usb cable, hdmi cable, adapter, power bank, powerbank, usb stick, flash drive, memory card, sd card, mouse, mouse pad, mousepad, phone case, screen protector, extension cord, extension lead, power strip, batteries, battery, ink, ink cartridges, printer ink, toner, router, webcam, light bulb smart\ntech =120: headphones, earphones, earbuds, airpods, headset, keyboard, speaker, bluetooth speaker, hard drive, ssd, external drive, monitor, printer, scanner, smartwatch, apple watch, fitness tracker, fitbit, kindle, e-reader, alexa, echo dot, smart plug, projector, soundbar, remote control, graphics card, gpu, electronics, drone, dash cam, dashcam, screen repair, phone repair, phone screen, laptop repair\ntech =750: laptop, laptops, computer, pc, macbook, imac, desktop, tablet, ipad, iphone, phone, smartphone, new phone, samsung galaxy, tv, television, camera\ntech gaming =35: gaming mouse, controller, gamepad\ngaming fun tech =350: playstation, xbox, nintendo switch, nintendo, game console, console, steam deck\ngaming fun =35: video game, video games, computer game, game, games, pc game, steam, skins, v-bucks, robux, dlc, in-app purchase, in app purchase, app store\nmusic fun tech =30: guitar strings, vinyl, record, records, cd, cds, sheet music, drumsticks, guitar picks\nmusic fun hobby =250: guitar, piano, ukulele, violin, drums, synthesizer, microphone, amp\nmusic kids school fun =40: guitar lesson, guitar lessons, piano lesson, piano lessons, music lesson, music lessons, singing lessons, violin lessons, drum lessons\noffice school =8: pen, pens, pencil, pencils, notebook, notebooks, notepad, paper, printer paper, envelopes, stapler, staples, folder, folders, binder, highlighter, highlighters, eraser, ruler, post-its, sticky notes, calculator, planner, calendar, diary, stationery, office supplies, marker, markers, glue stick, scotch tape, photocopies, copies, printing, print shop\nschool office =40: school supplies, textbook, textbooks, tutoring, tutor, language course, online course, course, class, classes, evening class, workshop, seminar, exam fee, school trip, udemy, coursera, school lunch, school books, college books\nschool =900: tuition, tuition fees, school fees, student loan\nbooks fun school =14: kindle book, kindle books, book, books, novel, comic, comics, manga, cookbook, ebook, e-book, audiobook, audiobooks, bookstore, bookshop, puzzle book, crossword book\nbooks fun subs =5: magazine, magazines, newspaper, newspapers, sunday paper, paper this morning, newsstand, newsagent, newsagents\nhome care =9: toilet paper, cleaning stuff, loo roll, toilet roll, paper towels, kitchen roll, paper towel, napkins, dish soap, washing up liquid, dishwasher tablets, dishwasher tabs, dishwasher pods, detergent, laundry detergent, washing powder, fabric softener, bleach, cleaning supplies, cleaning products, cleaner spray, sponges, sponge, trash bags, garbage bags, bin bags, bin liners, foil, tin foil, aluminum foil, cling film, plastic wrap, saran wrap, baking paper, parchment paper, ziploc bags, zip lock bags, freezer bags, broom, mop, bucket, duster, rubber gloves, air freshener, insect spray, bug spray, lightbulb, lightbulbs, matches, lighter fluid, limescale remover, drain cleaner, stain remover, laundry basket, clothes pegs, hangers, coat hangers, ironing board, trash can, bin, household stuff, household items\nhome clothes =8: laundry, laundromat, launderette, laundrette, washing\nkitchen home furniture =22: pan, frying pan, pot, pots, pots and pans, saucepan, plates, plate, bowl, bowls, mug, mugs, cups, glasses set, wine glasses, cutlery, silverware, forks, spoons, knife, knives, kitchen knife, cutting board, chopping board, baking tray, baking tin, corkscrew, can opener, tin opener, bottle opener, tupperware, dishes, crockery, tea towels, dish towels, oven gloves, oven mitts, kitchen scale, kitchen scales, water filter, brita filter, peeler, grater, whisk, colander, rolling pin, lunch box, lunchbox\nkitchen home tech =70: toaster, kettle, blender, mixer, hand mixer, coffee maker, coffee machine, espresso machine, microwave, air fryer, slow cooker, instant pot, rice cooker, waffle iron, sandwich maker, food processor, juicer\nfuel car transit =8000: new car, used car, second hand car, secondhand car, campervan\ntransit fun =900: new bike, e-bike, ebike, electric bike\nhome furniture housing =6000: new kitchen, kitchen renovation, bathroom renovation, renovation\njewelry clothes gifts =900: wedding ring, wedding rings, engagement ring\ngov housing =800: tax bill, back taxes\nhome housing tools =300: handyman, plumber, electrician, locksmith, painter, carpenter, roofer, contractor, contractors, builder, builders, plasterer, tiler, invoice\nhome tech furniture =300: vacuum, vacuum cleaner, hoover, washing machine, washer, dryer, tumble dryer, fridge, refrigerator, freezer, dishwasher, oven, stove, iron, fan, heater, space heater, air conditioner, dehumidifier, humidifier, robot vacuum, sewing machine, smoke detector, smoke alarm\nhome housing =80: cleaner, cleaning lady, house cleaning, window cleaner, housekeeper, maid, babysitting supplies\ndecor furniture home =35: light bulb, light bulbs, lightbulb, lightbulbs, bulb, bulbs, houseplant, houseplants, whiteboard, candle, candles, scented candle, vase, picture frame, frame, picture frames, poster, posters, painting, mirror, rug, carpet, curtains, blinds, pillow, pillows, cushion, cushions, blanket, blankets, throw, duvet, comforter, bedding, sheets, bed sheets, pillowcase, pillowcases, towels, towel, bath mat, doormat, shower curtain, tablecloth, lamp, lamps, floor lamp, desk lamp, fairy lights, clock, alarm clock, storage box, storage boxes, basket, decorations, decor, home decor, christmas tree, christmas decorations, christmas lights, wallpaper, coat rack, hooks\nfurniture =280: sofa, couch, armchair, chair, chairs, table, coffee table, dining table, desk, office chair, desk chair, bookshelf, shelf, shelves, bookcase, wardrobe, closet, dresser, chest of drawers, cabinet, nightstand, bedside table, bed, bed frame, mattress, futon, stool, bar stools, tv stand, furniture, cot, crib\ntools home =22: screwdriver, screws, screw, nails and screws, hammer, drill bits, wrench, spanner, pliers, saw, tape measure, ladder, toolbox, sandpaper, paint, paint brushes, paintbrush, paint roller, wall paint, primer, varnish, plaster, filler, silicone, caulk, super glue, superglue, glue, duct tape, gaffer tape, tape, masking tape, wood, lumber, timber, plywood, planks, tiles, tap, faucet, shower head, showerhead, hinges, bolts, wall plugs, padlock, lock, spare key, spare keys, keys cut, key cut, key copy, extension ladder, hardware, tools\ntools home housing =120: drill, power drill, cordless drill, repairs, repair, home repair, boiler repair\ngarden home =18: plant, plants, houseplant, house plant, seeds, soil, potting soil, compost, fertilizer, fertiliser, flower pot, flower pots, plant pot, plant pots, garden hose, hose, watering can, shovel, spade, rake, weed killer, garden center, garden centre, gardening, garden supplies, bulbs, charcoal, bbq coal, lawn seed, grass seed, mulch\ngarden home furniture =200: lawn mower, lawnmower, grill, bbq, barbecue, garden furniture, patio furniture, hedge trimmer, gardener, landscaper, lawn care, parasol\ncrafts hobby fun =14: yarn, wool, fabric, thread, needles, knitting needles, beads, canvas, watercolors, watercolours, acrylics, acrylic paint, paints, crayons, colored pencils, coloured pencils, colouring book, coloring book, sketchbook, craft supplies, art supplies, stickers, glitter, wrapping supplies, clay, embroidery\nhobby fun =45: model kit, model train, model trains, warhammer, miniatures, lego set, trading cards, pokemon cards, collectibles, dice, telescope, pottery class, painting class, cooking class, dance class, dance classes, dance lessons\nfun =16: pool entrance, entrance pool, pool, pool ticket, aquarium ticket, aquarium tickets, movie, movies, movie ticket, movie tickets, movie night, cinema, cinema ticket, cinema tickets, film, films, pictures, theater, theatre, theatre tickets, theater tickets, play tickets, museum, gallery, exhibition, art gallery, zoo, aquarium tickets, theme park, amusement park, water park, fair, funfair, carnival, rides, circus, bowling, mini golf, minigolf, crazy golf, laser tag, escape room, karaoke, arcade, pool hall, billiards, ice skating, ice rink, roller skating, go karting, go-karting, go karts, trampoline park, climbing wall, paintball, swimming pool, comedy club, comedy show, comedy night, sightseeing, guided tour, city tour, boat trip, lottery, lottery ticket, lottery tickets, lotto, scratch card, scratch cards, scratcher, scratchers, casino, poker, betting, bet, board game, board games, card game, puzzle, puzzles, deck of cards, day out\nfun party =60: concert, concerts, concert ticket, concert tickets, gig, festival, festival ticket, festival tickets, show, opera, ballet, musical, event ticket, event tickets, tickets, ticket, club, nightclub, night club, cover charge, club entry, night out, ticketmaster, eventbrite, stubhub, football match, football game, baseball game, basketball game, hockey game, soccer game, match tickets\nparty fun home =20: balloons, party supplies, party decorations, fireworks, sparklers, paper plates, birthday party, halloween costume, halloween\nsport fun =38: gym, gym membership, fitness studio, fitness class, yoga, yoga class, pilates, spin class, personal trainer, swimming, swimming lessons, swim lessons, swimming lesson, climbing, bouldering, tennis, tennis lesson, tennis lessons, tennis court, badminton, squash, golf, green fee, green fees, driving range, football club, soccer club, sports club, martial arts, karate, judo, boxing, ballet class, horse riding, horseback riding, riding lesson, riding lessons, skiing, ski pass, lift pass, ski lift, snowboarding, surfing, surf lesson, surf lessons, race entry, marathon entry, crossfit\nsport fun =30: ball, football, soccer ball, basketball, tennis balls, tennis racket, tennis racquet, golf balls, dumbbells, weights, kettlebell, yoga mat, jump rope, skipping rope, resistance bands, foam roller, swimming goggles, goggles, protein powder, protein, whey, creatine, water bottle, gym bag, skateboard, roller skates, ice skates, skis, snowboard, treadmill, exercise bike, running gear, sports gear, football shirt, jersey\noutdoor sport travel fun =50: tent, sleeping bag, camping stove, camping gear, hiking gear, flashlight, torch, headlamp, cooler, cool box, campsite, camping, campground, fishing rod, fishing gear, fishing license, bait, national park, kayak rental\nbike transit sport car =30: bike, bicycle, bike repair, bike shop, inner tube, bike lock, bike helmet, helmet, bike lights, bike light, bike pump, bike tire, bike tyre, bike chain, bike service, bike tune-up, e-bike, ebike\nfuel car transit =50: gas, gasoline, petrol, diesel, fuel, gas station, petrol station, filling station, service station, filled up, fill up, filled up the car, filled the tank, tank of gas, tank of petrol, full tank, tank, tanked, unleaded, topped up the car, fill-up, refuel, refueled, refuelled, gas for the car, gassed up\nfuel car transit =18: ev charging, charging the car, charging station, car charging, charged the car, supercharger, electric charging, charge point\nparking car fuel transit =6: parking, parking garage, car park, parking meter, parking lot, parked, parking ticket machine, parking space, parking app, multi-storey\ncar fuel transit =12: car wash, toll, tolls, toll road, bridge toll, congestion charge, screenwash, windshield washer fluid, air freshener for the car, vignette, washer fluid, ulez\ncar fuel transit =180: car, mechanic, garage, car repair, car repairs, car service, oil change, tires, tyres, tire, tyre, new tires, new tyres, winter tires, brakes, brake pads, mot, car inspection, inspection, windshield, windscreen, wiper blades, wipers, car battery, motor oil, engine oil, tire change, car part, car parts, car payment, car lease, car loan, car tax, road tax, registration, car registration, dmv, driving lesson, driving lessons, driving test, driver's license, driving licence, tow truck, towing, body shop, jump starter, motorbike, motorcycle\ncar fuel transit gov =50: parking ticket, parking fine, speeding ticket, speeding fine, traffic ticket, fine, parking violation\ninsurance car housing =90: car insurance, auto insurance\ntransit =12: bus, bus ticket, bus fare, bus pass, season ticket, railcard, train ticket, train tickets, train, train fare, subway ticket, subway pass, subway card, subway fare, monthly pass, weekly pass, metro pass, transit pass, metro, metro ticket, metro card, metrocard, tube, underground, tram, tram ticket, light rail, ferry, monthly pass, day pass, travel card, travelcard, oyster, oyster card, oyster top up, rail, railcard, commute, ticket home, e-scooter, scooter, scooter ride, bike rental, bike share, clipper card\ntransit =18: taxi, cab, cab ride, taxi ride, minicab, ride home, ride to the airport, rideshare, car sharing, car share, shuttle, airport shuttle, airport transfer\ntravel transit fun =220: flight, flights, plane ticket, plane tickets, airfare, airline ticket, hotel, hotel room, hostel, motel, bed and breakfast, holiday, vacation, trip, weekend away, weekend trip, cruise, holiday home, vacation rental, resort, rental car, car rental, car hire, hire car, travel insurance, package holiday\ntravel transit fun =40: luggage fee, baggage fee, checked bag, luggage, suitcase, carry-on, travel adapter, travel pillow, visa, passport photos, esim, tourist tax, seat reservation, airport lounge, locker\nkids care =18: diapers, diaper, nappies, wipes, baby wipes, wet wipes, nappy, baby wipes, baby food, baby formula, formula, pacifier, dummy, baby bottle, baby bottles, baby clothes, baby lotion, baby stuff, bib, bibs, baby\nkids =150: stroller, pram, pushchair, buggy, car seat, high chair, baby monitor, baby carrier, daycare, day care, childcare, nursery, kindergarten, preschool, babysitter, nanny, child support, summer camp, after school club, after-school club, playgroup, child minder, childminder\nkids fun =10: soft play, playground\nkids gifts =10: pocket money, allowance for the kids\ntoys kids fun gifts =22: toy, toys, lego, legos, doll, dolls, barbie, teddy, teddy bear, stuffed animal, playmobil, hot wheels, toy car, play-doh, play dough, action figure, nerf gun, kite, bubbles, water gun\npets =25: dog food, cat food, pet food, bird food, bird seed, fish food, hamster food, cat litter, litter, kitty litter, dog treats, cat treats, treats, leash, dog lead, dog leash, collar, dog collar, dog toy, dog toys, cat toy, cat toys, poop bags, poo bags, dog bed, cat tree, scratching post, pet store, pet shop, hay, flea treatment, aquarium, fish tank, pet supplies, dog, cat, puppy, kitten, hamster, rabbit, horse feed, saddle, horse, farrier, hoof trimmer, birdcage\npets health =90: vet, vets, vet's, vet bill, vet visit, veterinarian, dog groomer, dog grooming, groomer, dog walker, dog sitter, dog training, dog school, kennel, kennels, cattery, pet insurance, pet sitter, dog tax, puppy school, worming tablets\nhealth care =14: medicine, medication, meds, prescription, prescriptions, painkillers, pain killers, aspirin, ibuprofen, paracetamol, tylenol, advil, cough syrup, cough drops, throat lozenges, nasal spray, nose spray, eye drops, band-aids, band aids, bandaids, plasters, bandage, bandages, vitamins, vitamin d, supplements, antibiotics, thermometer, cold medicine, allergy pills, hay fever tablets, antihistamines, pills, pharmacy, chemist, chemists, chemist's, first aid kit, pregnancy test, covid test, contact lens solution, ointment, earplugs, inhaler, magnesium\nhealth =80: doctor, doctors, doctor's, doctor's appointment, doctor visit, doctor's visit, gp, hospital, dentist, dentist's, dental, dental cleaning, teeth cleaning, filling at the dentist, crown, orthodontist, braces, copay, co-pay, co pay, therapy, therapist, physical therapy, physio, physiotherapy, physiotherapist, physiotherapist's, chiropractor, dermatologist, optician, optician's, opticians, optometrist, eye exam, eye test, contacts, contact lenses, x-ray, xray, mri, blood test, vaccination, vaccine, flu shot, flu jab, jab, surgery, urgent care, emergency room, ambulance, specialist, hearing aid, acupuncture, osteopath, checkup, check-up, psychologist, crutches, medical bill\nhealth =180: glasses, reading glasses, prescription glasses, new glasses\nsubs =13: subscription, streaming, music streaming, cloud storage, vpn, newspaper subscription, magazine subscription, app subscription, membership, patreon, onlyfans, twitch sub, web hosting, domain\nphone subs housing =25: phone bill, cell phone bill, mobile bill, phone plan, cell phone plan, mobile contract, phone contract, sim card, sim only, prepaid card, phone top up, phone credit, data plan, mobile data, cell phone\nsubs housing tech =40: internet, internet bill, wifi, wi-fi, broadband, cable tv, cable bill, landline\nhousing =900: rent, mortgage, mortgage payment, apartment, flat, security deposit, rental deposit, down payment\npower housing =80: electricity, electricity bill, electric bill, electric, power bill, gas bill, gas and electric, heating, heating bill, heating oil, utilities, utility bill, utility bills\nhousing =80: water bill, council tax, property tax, trash service, garbage collection, tv licence, tv license, service charge, hoa, hoa fee, hoa fees, ground rent, storage unit, moving van, movers, moving boxes, energy bill, bills, sewage, rubbish collection, home security\ninsurance housing =60: insurance, home insurance, house insurance, renters insurance, renter's insurance, contents insurance, life insurance, liability insurance, legal insurance\ninsurance health =120: health insurance, dental insurance, medical insurance\ngifts =30: gift, gifts, present, presents, birthday present, birthday presents, birthday gift, birthday gifts, christmas present, christmas presents, christmas gift, christmas gifts, wedding gift, wedding present, housewarming gift, baby shower gift, gift card, gift cards, gift voucher, voucher, secret santa, stocking stuffers, stocking fillers, leaving present, leaving gift, farewell gift, thank you gift, valentine's gift, mother's day gift, father's day gift, teacher's gift, souvenir, souvenirs, wedding registry\ngifts home =25: flowers, bouquet, bunch of flowers, roses, tulips, florist, florists, flower shop\ngifts =5: birthday card, birthday cards, greeting card, greeting cards, christmas card, christmas cards, gift wrap, wrapping paper, gift bag, postcard, postcards, thank you card\ngifts gov =25: donation, donations, donated, charity, church collection, church, red cross, fundraiser, gofundme, go fund me, homeless guy, homeless person, busker, tithe\nsmoke food fun =10: cigarettes, cigarette, pack of cigarettes, pack of smokes, smokes, cigs, fags, tobacco, rolling papers, rolling tobacco, filters, lighter, vape, vapes, vape juice, e-cigarette, cigar, cigars, hookah, shisha, weed, dispensary, snus, nicotine gum\npost office home =9: stamp, stamps, postage, parcel, package, shipping, shipping costs, post office, sending a package, sending a parcel, mailing a package, courier, returns postage\ngov housing =60: taxes, tax, income tax, tax return, tax advisor, accountant, lawyer, solicitor, attorney, notary, passport, passport renewal, id card, birth certificate, bank fee, bank fees, atm fee, atm fees, atm charge, credit card interest, loan interest, overdraft interest, account fee, overdraft fee, overdraft, atm fee, atm fees, late fee, admin fee, legal fees, interest charge, foreign transaction fee, application fee, court fee, library fine, union dues, credit card fee\nsavings =100: etf, etfs, stocks, shares, crypto, bitcoin, pension, retirement, 401k, ira, roth ira, isa, index fund, gold bar\nfood =11: bbq meat, barbecue meat, charcoal, sourdough, picnic, picnic food, vending machine, trail mix, protein bar, protein bars, energy drink, energy drinks\neat =6: delivery fee, delivery charge, corkage\nhome care =7: toilet cleaner, mouse trap, mouse traps, ant spray, bug spray, fly swatter, fly spray, moth balls, drain cleaner, limescale remover\ncare =30: wig, hair extensions, beard oil\nhealth =140: teeth whitening, filling, root canal, tooth extraction, dental work, retainer, mouth guard, orthodontist\nhealth =25: hospital tv, blood pressure monitor, heating pad\ncar fuel transit =60: roadside assistance, breakdown cover, breakdown service, antifreeze, jump leads, jumper cables, lease payment, car lease, truck stop, headlight bulb\ntravel transit fun =60: excess baggage, seat upgrade, seat reservation, interrail, coach ticket, coach tickets, city pass, travel visa\nfun =18: entrance fee, admission fee, audio guide, audioguide, safari, sunbed, sun lounger, darts, season pass, swimming pool ticket, petting zoo, corn maze, haunted house, wine tasting, brewery tour, cooking class, ghost tour\nsport fun =55: scuba diving, snorkeling, horse riding, riding lesson, sailing, kayak rental, bike tour, paddle board, archery\ntoys fun =25: chess set, playing cards, card game, binoculars\nsubs tech =30: roaming, prepaid sim, antivirus, microsoft office, dating app, domain name, web hosting\ntech =70: doorbell, video doorbell, sat nav, gps, smart plug, smart watch\nhome housing =90: pest control, exterminator, house key, estate agent, letting agent, storage unit, storage locker, skip hire\ngarden home =25: garden centre, garden center, hot tub chemicals, pool chemicals, weed killer, lawn seed, garden waste\nhousing gov =40: union fee, union dues, alimony, child support, student loan payment, loan payment, loan repayment\ngifts =5: tooth fairy\nincome =2200: salary, paycheck, pay check, wages, wage, payday, pay day, payroll, pension payment, my pay, pay came in, monthly pay\nincome =250: bonus, freelance, freelance work, side job, side gig, side hustle, commission, unemployment benefits, child benefit, housing benefit, social security, stipend, scholarship, dividends, dividend, royalties, overtime, tips from work, honorarium, babysitting money\n",!1)
v.$2("food =38: migros, denner, volg, carrefour, biedronka, zabka, \u017cabka, albert heijn, jumbo, mercadona, auchan, monoprix, franprix, billa, ica, esselunga, conad, delhaize, colruyt, tesco, tesco express, tesco extra, sainsbury's, sainsburys, sainsbury, asda, morrisons, waitrose, aldi, lidl, co-op, coop, the co-op, iceland, ocado, spar, budgens, londis, m&s food, m and s food, marks and spencer food, booths, costcutter, nisa, whole foods, trader joe's, trader joes, trader joe, kroger, safeway, publix, wegmans, albertsons, food lion, giant eagle, stop and shop, stop & shop, shoprite, shop rite, h-e-b, heb, heb grocery, meijer, hy-vee, hyvee, winn-dixie, winn dixie, piggly wiggly, sprouts, ralphs, vons, harris teeter, hannaford, winco, winco foods, food 4 less, save-a-lot, aldis, instacart, amazon fresh, fresh direct, gopuff, getir, gorillas, h mart, 99 ranch, loblaws, no frills, sobeys, metro grocery, woolworths, coles, woolies, iga, countdown, dunnes, supervalu, centra, rewe, edeka, penny, netto, kaufland, bjs wholesale, smart and final, grocery outlet, hellofresh, hello fresh, blue apron, gousto, farmfoods, hema, total wine, bevmo, majestic wine\nfood =9: seven_eleven, wawa, sheetz, circle k, quiktrip, buc-ee's, buc-ees, bucees, casey's, greggs bakery\nfood home clothes =75: walmart, wal-mart, target, costco, sam's club, sams club, kmart, big w, bj's\neat =7: starbucks, costa, costa coffee, caffe nero, cafe nero, caff\xe8 nero, nero, pret, pret a manger, dunkin, dunkin donuts, dunkin' donuts, dunkin', tim hortons, tim horton's, tims, peet's, peets, dutch bros, blue bottle, philz, caribou coffee, black sheep coffee, gail's, gails, greggs, krispy kreme, dairy queen, baskin robbins, ben and jerry's scoop shop, cold stone, jamba juice, jamba, einstein bagels, cinnabon, auntie anne's, auntie annes, insomnia cookies, crumbl\neat =14: mcdonald's, mcdonalds, mcdonald, mickey d's, maccies, mcd's, maccas, burger king, wendy's, wendys, kfc, popeyes, chick-fil-a, chick fil a, chickfila, taco bell, chipotle, qdoba, subway, jimmy john's, jimmy johns, jersey mike's, jersey mikes, five_guys, in-n-out, in n out, in and out burger, shake shack, whataburger, sonic, arby's, arbys, jack in the box, hardee's, hardees, carl's jr, carls jr, raising cane's, raising canes, wingstop, zaxby's, culver's, culvers, white castle, panda express, panera, panera bread, sweetgreen, cava, itsu, wasabi, leon, tortilla, burrito bowl, domino's, dominos, pizza hut, papa john's, papa johns, papa john, little caesars, little caesar's, pizza express, pizzaexpress, franco manca, wagamama, wagamamas, nando's, nandos, yo sushi, honest burgers, five below burger\neat =32: uber eats, ubereats, doordash, door dash, grubhub, grub hub, deliveroo, just eat, justeat, postmates, seamless, menulog, wolt, lieferando, foodora, olive garden, applebee's, applebees, chili's, ihop, denny's, dennys, waffle house, cracker barrel, cheesecake factory, the cheesecake factory, texas roadhouse, outback, outback steakhouse, red lobster, buffalo wild wings, bdubs, red robin, tgi fridays, tgi friday's, hooters, zizzi, prezzo, ask italian, bella italia, dishoom, toby carvery, harvester, wetherspoons, wetherspoon, spoons, wetherspoon's, benihana, pf chang's, pf changs, hard rock cafe, vapiano\ncare =22: boots, superdrug, cvs, walgreens, walgreen's, rite aid, duane reade, sephora, ulta, lush, bath and body works, bath & body works, the body shop, body shop, glossier, dm, rossmann, savers, space nk, dollar shave club, harry's, l'occitane, mac cosmetics\nclothes =50: h&m, h and m, h & m, hm, zara, primark, uniqlo, gap, the gap, old navy, forever_21, tk maxx, tkmaxx, tj maxx, tjmaxx, t.j. maxx, marshalls, ross, burlington, nordstrom, nordstrom rack, macy's, macys, bloomingdale's, kohl's, kohls, jcpenney, jc penney, banana republic, j crew, j. crew, urban outfitters, anthropologie, asos, shein, boohoo, next, new look, topshop, river island, marks and spencer, marks & spencer, m&s, m and s, matalan, peacocks, monki, cos, mango store, bershka, pull and bear, pull & bear, weekday, levi's, levis, lululemon, victoria's secret, victorias secret, abercrombie, hollister, american eagle, patagonia, north face, the north face, tommy hilfiger, ralph lauren, calvin klein, vinted, depop, poshmark, thredup, thrift store, thrift shop, charity shop, goodwill, second hand shop, carhartt, zalando, c&a, debenhams, john lewis fashion, burberry, gucci, prada, everlane, aritzia, zappos clothing\nshoes clothes =75: foot locker, footlocker, clarks, schuh, dr martens, doc martens, dsw, vans, converse, birkenstock, crocs, timberland, zappos, office shoes, famous footwear\nsport clothes fun =60: nike, adidas, puma, under armour, gymshark, decathlon, sports direct, jd sports, dick's sporting goods, dicks sporting goods, dick's, academy sports, rei, go outdoors, foot asylum, intersport\ntech =90: best buy, currys, curry's, apple store, the apple store, micro center, microcenter, newegg, gamestop electronics, mediamarkt, media markt, saturn, jb hi-fi, b and h, radio shack, samsung, dell, logitech, anker, belkin, bose, sonos\ngaming fun tech =45: gamestop, game stop, playstation store, xbox live, xbox game pass, game pass, playstation plus, ps plus, nintendo online, epic games, blizzard, riot games, nintendo eshop, eshop\nhome furniture =35: homegoods, home goods, home bargains, b&m, b and m, dunelm, wilko, the range, robert dyas, homebase, lakeland, container store, the container store, bed bath and beyond, bed bath & beyond, tiger, flying tiger, big lots, crate and barrel, crate & barrel, williams sonoma, sur la table, tupperware party\nhome food =12: dollar_tree, dollar_general, family_dollar, dollar_store, poundland, poundstretcher, poundworld, pound_shop, five_below, ninety-nine_cent_store, action, tedi\nfurniture home =90: ikea, wayfair, west elm, pottery barn, made.com, dfs, habitat, cb2, article furniture, ashley furniture, rooms to go, john lewis, oak furnitureland, sofology, maisons du monde, laura ashley, mattress firm, casper\ntools home garden =45: home depot, the home depot, lowe's, lowes, ace hardware, b&q, b and q, screwfix, toolstation, wickes, menards, harbor freight, true value, bunnings, hardware store, diy store, travis perkins, sherwin williams\ncrafts hobby fun =22: michaels, michael's, hobby lobby, joann, jo-ann, joann fabrics, hobbycraft, blick, the works\noffice school =22: staples store, office depot, office max, ryman, rymans, wh smith, whsmith, kinko's, fedex office, paperchase\nbooks fun school =18: barnes and noble, barnes & noble, waterstones, blackwell's, foyles, half price books, audible credit, thriftbooks\nfuel car transit =48: shell, bp, esso, exxon, exxonmobil, exxon mobil, mobil, chevron, texaco, sunoco, arco, valero, marathon, conoco, phillips 66, citgo, gulf, sinclair, speedway, love's, pilot, total energies, jet, aral, tesla supercharger, gridserve, instavolt, pod point, chargepoint, electrify america, electrify, ionity, evgo, murphy usa\ncar =60: autozone, auto zone, advance auto parts, advance auto, o'reilly, o'reilly's, oreilly auto parts, napa, pep boys, jiffy lube, midas, halfords, kwik fit, kwikfit, discount tire, firestone, goodyear, valvoline, safelite, carglass, autoglass, euro car parts, aaa, the aa, rac\ntransit =16: sbb, sncf, trenitalia, renfe, eurostar, uber, lyft, bolt, ola, free now, freenow, curb, via, waymo, addison lee, zipcar, lime, bird scooter, citi bike, citibike, santander bike, tfl, mta, bart, caltrain, amtrak, greyhound, megabus, flixbus, national express, trainline, the trainline, national rail, lner, gwr, avanti, eurostar, northern rail, scotrail, septa, wmata, metro north, lirr, nj transit, translink, stagecoach, first bus, arriva, gett, blablacar, deutsche bahn\ntravel transit fun =190: airbnb, cabin, air bnb, booking.com, booking dot com, expedia, hotels.com, vrbo, hostelworld, marriott, hilton, hyatt, holiday inn, best western, premier inn, travelodge, ibis, motel_6, super_8, days inn, hampton inn, four seasons, ryanair, easyjet, easy jet, british airways, jet2, wizz air, delta, united airlines, united, american airlines, southwest, southwest airlines, jetblue, jet blue, spirit airlines, frontier airlines, alaska airlines, lufthansa, air canada, qantas, emirates, klm, air france, hertz, enterprise, avis, budget rental, sixt, europcar, turo, kayak, skyscanner, tui, center parcs, butlins\nkids clothes =35: carter's, carters, oshkosh, buy buy baby, mothercare, mamas and papas, the children's place, gymboree\ntoys kids fun gifts =30: toys r us, smyths, smyths toys, the entertainer, hamleys, build-a-bear, build a bear, lego store, disney store\npets =40: petsmart, pet smart, petco, chewy, pets at home, petco grooming, barkbox, bark box, butternut box, pet supplies plus, jollyes, zooplus\nhealth =30: cvs pharmacy, walgreens pharmacy, boots pharmacy, lloyds pharmacy, specsavers, vision express, lenscrafters, warby parker, bupa, kaiser, kaiser permanente, cvs minute clinic, gnc, holland and barrett, holland & barrett, vitamin shoppe, betterhelp, better help, nhs, labcorp, quest diagnostics\nsubs fun =13: netflix, spotify, disney plus, disney+, disney, hulu, hbo, hbo max, max subscription, amazon prime, prime video, prime, prime membership, apple music, apple tv, apple tv plus, apple tv+, apple one, icloud, i cloud, icloud storage, google one, google storage, google drive, dropbox, youtube premium, youtube tv, youtube music, youtube, paramount plus, paramount+, peacock, espn plus, espn+, sling, crunchyroll, now tv, sky, dazn, audible, kindle unlimited, tidal, deezer, soundcloud, pandora, siriusxm, sirius xm, sirius, new york times, ny times, nyt, the times, wall street journal, washington post, the guardian, the economist, economist, substack, medium, chatgpt, chat gpt, claude, openai, midjourney, github, adobe, photoshop, creative cloud, microsoft 365, office 365, canva, notion, linkedin premium, tinder, bumble, hinge, duolingo, headspace, calm, strava, nordvpn, expressvpn, onepassword, twitch, britbox, starz, showtime, mubi, itunes, evernote, grammarly, zoom\nsport fun =38: planet fitness, puregym, pure gym, la fitness, equinox, orangetheory, orange theory, 24_hour_fitness, gold's gym, golds gym, anytime fitness, the gym group, david lloyd, virgin active, ymca, the y, lifetime fitness, crunch fitness, crunch, peloton, soulcycle, classpass, fitness first, mcfit\nphone subs housing =45: verizon, at&t, att, at and t, t-mobile, t mobile, tmobile, sprint, mint mobile, cricket wireless, cricket, metro pcs, boost mobile, google fi, visible, vodafone, o2, ee, three_mobile, giffgaff, giff gaff, sky mobile, tesco mobile, lebara, voxi, smarty, telstra, optus, rogers, bell canada\nsubs housing tech =55: comcast, xfinity, spectrum, cox, virgin media, bt, talktalk, talk talk, plusnet, hyperoptic, community fibre, fios, verizon fios, centurylink, directv, dish network\nhousing =90: british gas, octopus energy, octopus, edf, eon, e.on, scottish power, ovo, ovo energy, bulb, thames water, severn trent, con ed, coned, con edison, pg&e, pge, pg and e, duke energy, national grid, dominion energy, southern california edison, public storage, u-haul, uhaul, tv licensing\ninsurance car housing =95: geico, state farm, progressive, allstate, liberty mutual, farmers insurance, usaa, nationwide, direct line, aviva, admiral, churchill, axa, lemonade insurance, esurance, allianz\ninsurance health =150: blue cross, blue cross blue shield, aetna, cigna, united healthcare, humana\npost office home =12: ups, usps, fedex, fed ex, dhl, royal mail, evri, hermes, dpd, parcelforce, the ups store\ngifts gov =30: unicef, oxfam, salvation army, red cross, british heart foundation, cancer research, doctors without borders, wwf, greenpeace, save the children, wikipedia\ngifts =25: hallmark, card factory, clintons, moonpig, 1-800-flowers, interflora, bloom and wild, bloom & wild, etsy, yankee candle, not on the high street, funky pigeon, patch plants\nfun =16: amc, regal, regal cinemas, cineworld, odeon, vue, vue cinema, imax, cinemark, alamo drafthouse, everyman, dave and buster's, dave & buster's, dave and busters, topgolf, top golf, chuck e cheese, disneyland, disney world, legoland, six flags, universal studios, seaworld, alton towers, thorpe park, madame tussauds, national trust, tate modern, live nation, fandango, seatgeek, seat geek\nsavings =100: vanguard, fidelity, robinhood, charles schwab, schwab, coinbase, trading_212, etoro, trade republic, freetrade, hargreaves lansdown, moneybox, acorns, wealthfront, betterment, scalable capital\n? =30: amazon, ebay, e-bay, facebook marketplace, craigslist, gumtree, temu, aliexpress, ali express, wish, argos, paypal purchase, klarna, qvc, groupon, selfridges, harrods, john lewis partnership, department store, mall, shopping mall, shopping centre, shopping center, online, flea market, car boot sale, yard sale, garage sale, shopping, stuff, things, bits and pieces, bits and bobs, misc, miscellaneous\n",!0)
return w},
$S:z+28}
A.cyg.prototype={
$2(d,e){var w,v,u,t,s,r,q,p,o,n,m,l,k,j
for(w=C.b.W(d).split("\n"),v=w.length,u=this.a,t=x.s,s=0;s<w.length;w.length===v||(0,B.p)(w),++s){r=w[s]
q=C.b.bC(r,":")
p=C.b.P(r,0,q).split("=")
o=B.c([],t)
for(n=C.b.W(p[0]).split(" "),m=n.length,l=0;l<m;++l){k=n[l]
if(k!=="?")o.push(k)}j=new A.oK(o,B.cG(C.b.W(p[1])),e)
for(o=C.b.a6(r,q+1).split(","),n=o.length,l=0;l<n;++l){m=C.b.W(o[l])
if(m.length!==0)u.cI(m,new A.cye(j))}}},
$S:416}
A.cye.prototype={
$0(){return this.a},
$S:z+29}
A.cy7.prototype={
$2(d,e){return C.b.ba(" ",e).gt(0)+1>d?C.b.ba(" ",e).gt(0)+1:d},
$S:178};(function installTearOffs(){var w=a._static_1,v=a._instance_1u
w(A,"dcv","dVH",30)
w(A,"ebQ","e9e",5)
v(A.Gf.prototype,"gH1","cV",23)
w(A,"ebS","e2M",5)
w(A,"ebR","e2K",31)})();(function inheritance(){var w=a.inheritMany,v=a.inherit
w(B.iM,[A.cxB,A.cy2,A.cxI,A.cy0,A.cxZ,A.cy_,A.csf,A.csk,A.csp,A.cqo,A.cs6,A.cso,A.cy4,A.cy5,A.cy6,A.aG5,A.aGf,A.aGg,A.aGh,A.aG8,A.aG9,A.aGa,A.aGb,A.aGd,A.aGe,A.aGc,A.aG6,A.aG7,A.cy8,A.cy9,A.cya,A.cyb,A.cyc,A.aGq,A.aGr,A.aGx,A.aGs,A.aGt,A.aGu,A.aGv,A.aGw,A.aGn,A.aGo,A.aGp,A.aGk,A.aGl,A.c2H,A.c2F,A.c2G,A.c2I,A.c2B,A.c2C,A.c2A,A.c2y,A.c2D,A.c2E,A.c2z,A.c3t,A.c3u,A.c3i,A.c3j,A.c3n,A.c3p,A.c1n,A.c1o,A.c3w,A.c3x,A.c3y,A.c3z,A.c3A,A.c0e,A.c0f,A.c1v,A.c1q,A.c1r,A.c1s,A.c1t,A.c1u,A.c22,A.c2r,A.c2s,A.c2q,A.c2w,A.c2x,A.c1Q,A.c1J,A.c1K,A.c1Z,A.c20,A.c1e,A.c1d,A.c1c,A.c0w,A.c0x,A.c0y,A.c0J,A.c0K,A.c0L,A.c0M,A.c0O,A.c0v,A.c0N,A.c0P,A.c2f,A.c2g,A.c2h,A.c2i,A.c0i,A.c0j,A.c0k,A.c0m,A.c0n,A.c1p,A.c2V,A.c2W,A.c2X,A.c2K,A.c2L,A.c2T,A.c2U,A.c2N,A.c2O,A.c2P,A.c2Q,A.c2R,A.c2S,A.c2J,A.c0u,A.c0Y,A.c0Z,A.c1_,A.c14,A.c15,A.c16,A.c17,A.c18,A.c30,A.c31,A.c2d,A.c3d,A.c3e,A.c3g,A.c32,A.c33,A.c34,A.c35,A.c36,A.bDJ,A.bD7,A.bD8,A.bDa,A.bDn,A.bDo,A.bDp,A.bDA,A.bDB,A.bDC,A.bDD,A.bDE,A.bDF,A.bDG,A.bDH,A.bDq,A.bD5,A.bCK,A.bCL,A.bCM,A.bCW,A.bCX,A.bCY,A.bCZ,A.bD_,A.bD0,A.bD1,A.bDj,A.bDk,A.bFw,A.bFx,A.bFI,A.bFQ,A.bFY,A.bG_,A.bFR,A.bFS,A.bFZ,A.bFT,A.bFU,A.bFV,A.bFW,A.bFy,A.bFz,A.bFA,A.bFB,A.bFC,A.bFD,A.bFE,A.bFF,A.bFG,A.bFH,A.bFJ,A.bFK,A.bFL,A.bFM,A.bFN,A.bFO,A.bFP,A.bGr,A.bGh,A.bGi,A.bGg,A.bGl,A.bGm,A.bGf,A.bGe,A.bFu,A.bFd,A.bFe,A.bFf,A.bFm,A.bFn,A.bFo,A.bFp,A.bFq,A.bFs,A.bFt,A.bFg,A.bFh,A.bFi,A.bFj,A.bFk,A.bFl,A.bG0,A.bG1,A.bG2,A.bG6,A.bG7,A.bG8,A.bG9,A.bGa,A.bGb,A.bGc,A.bGd,A.bG4,A.bG5,A.bGK,A.bGL,A.bGw,A.bGv,A.bGu,A.bGt,A.bGG,A.bGs,A.aHh,A.aHi,A.aHo,A.aH9,A.aH8,A.aHj,A.aHk,A.aHd,A.aHp,A.aHq,A.aHm,A.aHl,A.aHe,A.aHf,A.aHg,A.aH6,A.aH7,A.bSp,A.bVw,A.bVe,A.bWq,A.bWp,A.bVx,A.bVy,A.bVz,A.bVA,A.bVB,A.bVC,A.bVN,A.bVY,A.bW8,A.bWj,A.bWk,A.bWl,A.bWm,A.bWn,A.bVD,A.bVE,A.bVF,A.bVG,A.bVH,A.bVI,A.bVJ,A.bVK,A.bVL,A.bVM,A.bVO,A.bVP,A.bVQ,A.bVR,A.bVS,A.bVT,A.bVU,A.bVV,A.bVW,A.bVX,A.bVZ,A.bW_,A.bW0,A.bW1,A.bW2,A.bW3,A.bW4,A.bW5,A.bW6,A.bW7,A.bW9,A.bWa,A.bWb,A.bWc,A.bWd,A.bWe,A.bWf,A.bWg,A.bWh,A.bWi,A.bVu,A.bVf,A.bVg,A.bVh,A.bVj,A.bVk,A.bVl,A.bVm,A.bVr,A.bVs,A.bVn,A.bVo,A.bVp,A.bVq,A.bX5,A.bXe,A.bXf,A.bWv,A.bWR,A.bWy,A.bWz,A.bWJ,A.bWw,A.bWK,A.bWL,A.bWM,A.bWN,A.bWO,A.bWP,A.bWS,A.bWQ,A.bWB,A.bWC,A.bWD,A.bWE,A.bWF,A.bWG,A.bWH,A.bWI,A.bXj,A.bXk,A.bXh,A.bXi,A.bXa,A.bXb,A.bXc,A.bXd,A.bWU,A.bWV,A.bWW,A.bX6,A.bX7,A.bX8,A.bX9,A.bX3,A.bX4,A.bX2,A.bX1,A.bWY,A.bWX,A.bX0,A.bWZ,A.bX_,A.c5e,A.c5f,A.c4h,A.c4i,A.c4j,A.c4u,A.c4F,A.c4Q,A.c50,A.c59,A.c5a,A.c5b,A.c5c,A.c4k,A.c4l,A.c4m,A.c4n,A.c4o,A.c4p,A.c4q,A.c4r,A.c4s,A.c4t,A.c4v,A.c4w,A.c4x,A.c4y,A.c4z,A.c4A,A.c4B,A.c4C,A.c4D,A.c4E,A.c4G,A.c4H,A.c4I,A.c4J,A.c4K,A.c4L,A.c4M,A.c4N,A.c4O,A.c4P,A.c4R,A.c4S,A.c4T,A.c4U,A.c4V,A.c4W,A.c4g,A.c4X,A.c4Y,A.c4Z,A.c5_,A.c51,A.c52,A.c53,A.c54,A.c55,A.c56,A.c57,A.c58,A.c5d,A.aHt,A.aHE,A.aHF,A.aIq,A.aIr,A.aIs,A.aI3,A.aI5,A.aI6,A.aI4,A.aI7,A.aHH,A.aHI,A.aHJ,A.aHK,A.aHL,A.aI9,A.aIm,A.aIa,A.aIb,A.aIn,A.aIo,A.aIp,A.aIe,A.aIf,A.aIg,A.aIi,A.aI8,A.aIj,A.aIk,A.aHu,A.aHv,A.aHw,A.aHx,A.aHy,A.aHz,A.aHA,A.aHB,A.aHC,A.aHD,A.aHs,A.aHN,A.aHO,A.aHP,A.aHV,A.aHW,A.aHX,A.aHY,A.aHZ,A.aHM,A.aI_,A.aI0,A.aI1,A.aHQ,A.aHR,A.aHS,A.aHT,A.aHU,A.cyd,A.aF0,A.aEZ,A.cyi,A.cvy,A.cvj,A.cvs,A.cvi])
w(B.lc,[A.cy1,A.cxC,A.cxD,A.cxE,A.cxP,A.cxS,A.cxT,A.cxU,A.cxV,A.cxW,A.cxX,A.cxY,A.cxF,A.cxG,A.cxH,A.cxJ,A.cxK,A.cxL,A.cxM,A.cxN,A.cxO,A.cxQ,A.cxR,A.csv,A.cqB,A.cqC,A.cqD,A.cqO,A.cqZ,A.cr9,A.crk,A.crv,A.crG,A.crR,A.cs0,A.cqE,A.cqn,A.cqF,A.cqG,A.cqm,A.cs1,A.cqH,A.cqI,A.cqJ,A.aGj,A.aGm,A.c3q,A.c1x,A.c1y,A.c1z,A.c1B,A.c1C,A.c1D,A.c1E,A.c24,A.c2t,A.c2u,A.c2v,A.c1R,A.c1S,A.c1M,A.c1O,A.c1P,A.c1T,A.c1U,A.c1V,A.c1f,A.c1g,A.c1h,A.c1i,A.c2M,A.bD6,A.bD9,A.bDb,A.bFv,A.bFX,A.bGj,A.bGk,A.bGn,A.bGo,A.bGp,A.bGq,A.bFr,A.bG3,A.bGJ,A.bGx,A.bGy,A.bGz,A.bGB,A.bGC,A.bGD,A.bGE,A.bGF,A.bGH,A.bGI,A.bGA,A.aHc,A.aHa,A.aHn,A.bWo,A.bVv,A.bVt,A.bVi,A.bXg,A.bWA,A.bWx,A.aHG,A.aI2,A.aIh,A.aIl,A.aIc,A.aId,A.aF_,A.cyh,A.cyg,A.cy7])
w(B.at,[A.q5,A.DN,A.aG4,A.aGi,A.aqr,A.ku,A.zb,A.c4f,A.bx,A.q3,A.oK])
w(B.mJ,[A.cly,A.aHb,A.bWT,A.cuk,A.cuj,A.cyf,A.cye])
v(A.Gf,E.qg)
v(A.Os,E.pg)
v(A.t1,B.wf)})()
B.u1(b.typeUniverse,JSON.parse('{"Gf":{"qg":[]},"Os":{"pg":[]}}'))
var y={c:"[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))"}
var x=(function rtii(){var w=B.a6
return{w:w("W<i,i>"),I:w("W<i,l>"),M:w("ac<i>"),F:w("bx"),e:w("oK"),U:w("F<bx>"),k:w("F<q5>"),g:w("F<z<bx>>"),R:w("F<aM>"),O:w("F<cc>"),l:w("F<+(d8,i)>"),o:w("F<+(i,cc)>"),m:w("F<+(i,l)>"),c:w("F<+(v,z<l>)>"),f:w("F<+(l,i)>"),A:w("F<+(l,l,aM)>"),s:w("F<i>"),u:w("F<t>"),t:w("F<l>"),q:w("F<i?>"),B:w("qg"),v:w("bG<i,wj>"),C:w("au<i,i>"),X:w("hY<i>"),a:w("aM"),d:w("cC"),N:w("i"),i:w("n<aM>"),p:w("n<cc>"),D:w("ik<i>"),V:w("v"),S:w("l"),T:w("i?"),H:w("ej")}})();(function constants(){var w=a.makeConstList
D.al=new A.t1(0,"word")
D.al9=new A.bx(D.al,"","same_category",0,null,!1,!1,0,null,!1,null,!1)
D.bW=new A.t1(2,"sep")
D.FF=new A.bx(D.bW,",",",",0,null,!1,!1,0,null,!1,null,!1)
D.uW=new A.bx(D.al,"the","the",0,null,!1,!1,0,null,!1,null,!1)
D.FG=new A.bx(D.al,"two","two",0,null,!1,!1,0,null,!1,null,!1)
D.alb=new A.bx(D.al,"that","that",0,null,!1,!1,0,null,!1,null,!1)
D.ft=new A.t1(3,"fix")
D.alc=new A.bx(D.ft,"not","!!",0,null,!1,!1,0,null,!1,null,!1)
D.FH=new A.bx(D.al,"one","one",0,null,!1,!1,0,null,!1,null,!1)
D.ald=new A.bx(D.al,"everything","everything",0,null,!1,!1,0,null,!1,null,!1)
D.FI=new A.bx(D.al,"except","except",0,null,!1,!1,0,null,!1,null,!1)
D.ale=new A.bx(D.al,"of","of",0,null,!1,!1,0,null,!1,null,!1)
D.a_=new A.t1(1,"num")
D.dZ=new A.t1(4,"date")
D.iT=new A.t1(5,"rhythm")
D.yk=new A.t1(6,"pot")
D.e_=new A.t1(7,"cat")
D.cMI=w(["konto","giro","account","checking","current account","bank"],x.s)
D.cK8=w(["checking account","checkings account","checking","checkings","chequing account","chequing","current account","bank account","main account","normal account","regular account","debit card","debit","bank","the bank","account","current"],x.s)
D.eue=new B.aP("account_balance_rounded",D.cMI,D.cK8)
D.cZ0=w(["bargeld","bar","cash","wallet"],x.s)
D.cBu=w(["cash","wallet","cash wallet","in hand"],x.s)
D.ev5=new B.aP("mdi_cash",D.cZ0,D.cBu)
D.d0c=w(["tagesgeld","spar","saving","rainy","notgroschen"],x.s)
D.cS_=w(["savings account","saving account","saving accounts","savings","savings pot","saving","my savings","high yield savings","high-yield savings","high yield savings account"],x.s)
D.euF=new B.aP("",D.d0c,D.cS_)
D.cYG=w(["paypal","pay pal","paypal account","pay pal account"],x.s)
D.eu7=new B.aP("",K.mp,D.cYG)
D.cyI=w(["kredit","credit","visa","mastercard","amex"],x.s)
D.cu7=w(["credit card","credit","visa","visa card","mastercard","amex","american express"],x.s)
D.euB=new B.aP("",D.cyI,D.cu7)
D.dca=w(["depot","broker","stock","aktien","invest","trade","etf"],x.s)
D.cTI=w(["brokerage account","brokerage","broker","investment account","investments","stocks","portfolio","stock account","depot","investing account"],x.s)
D.euN=new B.aP("",D.dca,D.cTI)
D.cyX=w([D.eue,D.ev5,D.euF,D.eu7,D.euB,D.euN],B.a6("F<+(i,z<i>,z<i>)>"))
D.ala=new A.bx(D.al,"last","last",0,null,!1,!1,0,null,!1,null,!1)
D.cH2=w([D.uW,D.ala,D.FG],x.U)
D.co=w([],x.U)
D.Oc=w([],x.u)
D.Ov=w(["first","second","third","fourth"],x.s)
D.alf=new A.bx(D.al,"both","both",0,null,!1,!1,0,null,!1,null,!1)
D.dbL=w([D.alf],x.U)
D.dJF={half:0,third:1,quarter:2,fifth:3}
D.kz=new B.W(D.dJF,[2,3,4,5],x.I)
D.dMs={"wall?[\\s-]mart|wal[\\s-]mart|wallmart|warm\\s?art|all\\s?mart":0,"trader\\s+(?:joes|jose|joe|jo's|joseph)|trade\\s+or\\s+joe'?s|traitor\\s+joe'?s":1,"cost\\s?co|costa\\s+co|cosco|cost\\s+go":2,"star\\s+(?:bucks|bux|box|books)|starbux|starbacks":3,"(?:mc|mac|mick|make)\\s+(?:donald'?s?|donnells?)|macdonald'?s?|mick\\s?d'?s":4,"wall?\\s+(?:greens?|grins?)|walgreen|wallgreens":5,"tess?\\s+co|tescos|test\\s+co|tesko":6,"al\\s?di|all\\s+d|all\\s+dee|aldy|old\\s+e|oldie|audi\\s+store":7,"sains?\\s+(?:berr?y'?s?|berries|burys?)|sainsberr?ys?|sands?\\s?burys?":8,"net\\s?(?:flicks|flix|fix|flex)(?<!netflix)":9,"spot\\s+(?:if\\s+(?:i|y|eye)|a\\s+fy|ify|of\\s+i|fi)|sporty\\s?fy|spotifi":10,"(?:i|eye|ai)\\s+(?:key\\s?a|kea|kia|kiya)|ik[iy]ea?|ikeya|akia":11,"home\\s+(?:depo|deepo|dee\\s?po|deport)|homedepot":12,"chick[\\s-]?(?:fill?[ae]t?|fil|full|flay|for\\s+lay|phil)(?:[\\s-](?:a|et|la|lay))?|chic\\s+fil\\s+a":13,"chip\\s?(?:oatley|oltay|poultry|ole?y|otle)|chipoltay|chipolte|chi\\s?potle(?<!chipotle)":14,"five\\s+(?:guise|gize|guy|guides)|5\\s+guys":15,"dunk\\s+in(?:'?\\s+donuts)?|duncan(?:\\s+donuts)":16,"whole\\s+food|hole\\s+foods?|wholefoods":17,"tee?\\s?j\\s?ma(?:x|xx|cks)|tj\\s+max":18,"best\\s+(?:by|bye)":19,"safe\\s+way":20,"(?:pub\\s?licks|public\\s?s|pub\\s+lix)":21,"weg\\s?(?:mens|man)s?(?<!wegmans)":22,"door\\s+(?:dash|dashed)":23,"(?:deliver|deliber)\\s+roo|delivery\\s?roo":24,"(?:pre\\s?mark|prime\\s?ark|pry\\s?mark)":25,"(?:h|age)\\s+(?:and|n|&)\\s+m":26,"wait\\s+rose|weight\\s?rose":27,"more(?:is|\\s+is)\\s?ons?|morrison|morisons":28,"greg'?s|gregs|greggs'":29,"(?:c|see)\\s+v\\s+s":30,"cofee|coffe|coffie|cofffee|kofi":31,"restaraunt|restaurante?|resturant|restarant":32,"grocerys|grocerie|grossery|groseries":33,"a\\.\\s?t\\.\\s?m\\.?|a\\s+t\\s+m":34}
D.dBQ=new B.W(D.dMs,["Walmart","Trader Joe's","Costco","Starbucks","McDonald's","Walgreens","Tesco","Aldi","Sainsbury's","Netflix","Spotify","IKEA","Home Depot","Chick-fil-A","Chipotle","Five Guys","Dunkin","Whole Foods","TJ Maxx","Best Buy","Safeway","Publix","Wegmans","DoorDash","Deliveroo","Primark","H&M","Waitrose","Morrisons","Greggs","CVS","coffee","restaurant","groceries","ATM"],x.w)
D.dIU={zero:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,seventeen:17,eighteen:18,nineteen:19}
D.fB=new B.W(D.dIU,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19],x.I)
D.dKG={"(?:7|seven)[\\s-]*(?:11|eleven)":0,"(?:5|five)\\s+guys?":1,"(?:5|five)\\s+below":2,"forever\\s+(?:21|twenty[\\s-]*one)":3,"motel\\s+(?:6|six)":4,"super\\s+(?:8|eight)":5,"(?:24|twenty[\\s-]*four)\\s+hour\\s+fitness":6,"trading\\s+(?:212|two\\s+one\\s+two)":7,"dollar\\s+tree":8,"dollar\\s+general":9,"family\\s+dollar":10,"dollar\\s+(?:store|shop)":11,"(?:pound|\xa31|1\\s+pound|one\\s+pound|euro)\\s+shop":12,"(?:99|ninety[\\s-]*nine)\\s*(?:cents?|p)?\\s+(?:only\\s+)?stores?":13,"(?:3|three)\\s+mobile":14,"(?:7|seven)[\\s-]*up":15,"wd[\\s-]*(?:40|forty)":16,"1[\\s-]?password|one\\s?password":17,"o\\s?two(?=\\s+(?:bill|contract|phone))":18,"401\\s?\\(?k\\)?|four\\s+oh\\s+one\\s?k":19,"(?:microsoft|office)\\s+(?:365|three\\s+sixty[\\s-]*five)":20,"(?:six|6)[\\s-]?pack":21,"(?:1|one)[\\s-]?way\\s+ticket":22}
D.dCy=new B.W(D.dKG,["Seven_Eleven","Five_Guys","Five_Below","Forever_21","Motel_6","Super_8","24_Hour_Fitness","Trading_212","Dollar_Tree","Dollar_General","Family_Dollar","Dollar_Store","Pound_Shop","Ninety-Nine_Cent_Store","Three_Mobile","soda","tools","OnePassword","O2","pension","subscription","case of beer","train ticket"],x.w)
D.dMW={january:0,february:1,march:2,april:3,may:4,june:5,july:6,august:7,september:8,october:9,november:10,december:11,jan:12,feb:13,mar:14,apr:15,jun:16,jul:17,aug:18,sept:19,sep:20,oct:21,nov:22,dec:23}
D.hg=new B.W(D.dMW,[1,2,3,4,5,6,7,8,9,10,11,12,1,2,3,4,6,7,8,9,9,10,11,12],x.I)
D.dIP={twenty:0,thirty:1,forty:2,fourty:3,fifty:4,sixty:5,seventy:6,eighty:7,ninety:8}
D.zn=new B.W(D.dIP,[20,30,40,40,50,60,70,80,90],x.I)
D.dMg={two:0,three:1}
D.dCN=new B.W(D.dMg,[2,3],x.I)
D.dIK={ten:0,fifteen:1,twenty:2,thirty:3,forty:4,fifty:5,tenner:6,fiver:7,hundred:8}
D.dEh=new B.W(D.dIK,[10,15,20,30,40,50,10,5,100],x.I)
D.dLb={one:0,a:1,an:2,"couple of":3,"a couple of":4,other:5,second:6,third:7,fourth:8,few:9}
D.Wr=new B.W(D.dLb,[1,1,1,2,2,2,2,3,4,3],x.I)
D.dHV={"little|lid\\s?ll?|leedle|lidel|lyddle":0,"tar\\s+get|targets":1,shall:2,"subs?\\s+way":3,"as\\s+the\\s+(?=\\$?\\d)|as\\s+da|azda":4}
D.dEI=new B.W(D.dHV,["Lidl","Target","Shell","Subway","Asda"],x.w)
D.dLn={two:0,three:1,four:2,five:3,six:4,seven:5,eight:6,nine:7,ten:8,twelve:9}
D.Wy=new B.W(D.dLn,[2,3,4,5,6,7,8,9,10,12],x.I)
D.dJ6={dollars:0,dollar:1,"us dollars":2,"american dollars":3,usd:4,pounds:5,pound:6,quid:7,gbp:8,euros:9,euro:10,eur:11}
D.zs=new B.W(D.dJ6,["dollar","dollar","USD","USD","USD","GBP","GBP","GBP","GBP","EUR","EUR","EUR"],x.w)
D.dHo={monday:0,tuesday:1,wednesday:2,thursday:3,friday:4,saturday:5,sunday:6}
D.kE=new B.W(D.dHo,[1,2,3,4,5,6,7],x.I)
D.dHQ={one:0,two:1,three:2,four:3,five:4,six:5,seven:6,eight:7,nine:8,ten:9,eleven:10,twelve:11,thirteen:12,fourteen:13,fifteen:14,sixteen:15,seventeen:16,eighteen:17,nineteen:18,twenty:19,thirty:20,forty:21,fifty:22,sixty:23,seventy:24,eighty:25,ninety:26}
D.qs=new B.W(D.dHQ,[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,30,40,50,60,70,80,90],x.I)
D.dLR={h:0,t:1,q:2,fo:3,fi:4}
D.WE=new B.W(D.dLR,[2,3,4,4,5],x.I)
D.dJm={"(?:every|each) quarter|quarterly|(?:a|per) quarter":0,"(?:every|each) half year|half[ -]yearly|twice a year|semi-?annually":1,"(?:every|each) fortnight|fortnightly|biweekly|bi-weekly|a fortnight":2,"(?:every|each)(?: single)? month|monthly|(?:once )?(?:a|per) month(?! ago)":3,"(?:every|each)(?: single)? week|weekly(?! (?:shop|shopping|groceries))|(?:once )?(?:a|per) week(?! ago)":4,"(?:every|each)(?: single)? day|daily|(?:a|per) day(?! (?:ago|trip|pass|out))":5,"(?:every|each)(?: single)? year|yearly|annually|annual|(?:once )?(?:a|per) year(?! ago)":6,"(?:as |by |via |it's |that's )?(?:a |my )?(?:recurring|standing order|direct debit|repeating|fixed (?:cost|expense|payment)|regular (?:cost|expense|payment|bill))(?: (?:one|expense|cost|payment|bill|thing))?|on repeat":7}
D.dF8=new B.W(D.dJm,[G.kY,G.kZ,G.kX,G.f8,G.kW,G.kV,G.l_,G.f8],B.a6("W<i,+(e4,l)>"))
D.dIQ={first:0,second:1,third:2,fourth:3,fifth:4,sixth:5,seventh:6,eighth:7,ninth:8,tenth:9,eleventh:10,twelfth:11,thirteenth:12,fourteenth:13,fifteenth:14,sixteenth:15,seventeenth:16,eighteenth:17,nineteenth:18,twentieth:19,thirtieth:20}
D.WH=new B.W(D.dIQ,[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,30],x.I)
D.dKq={two:0,three:1,four:2}
D.dFj=new B.W(D.dKq,[2,3,4],x.I)
D.dYB=new B.d("every month","")
D.dYI=new B.d("(?:i )?(?:gave|handed) (?:them |him |her )?(?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","note")
D.e3x=new B.d("(?:(?:i )?paid with |(?:i )?gave (?:them )?)(?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: note| bill)?[\\s,]+(?:(?:and|got|with)\\W+)*(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) (?:back|change|in change)","note")
D.e5s=new B.d("(?:with |minus |less )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:from|by|paid by) (?:my )?(?!(?:me|savings|cash|the|checking|paypal)\\b)[a-z]+","minus")
D.e5A=new B.d("(?:were|down from|normally|usually) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: before)?","was")
D.e6X=new B.d("(?:the )?change from (?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) was (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)","note")
D.e7F=new B.d("(?:for (?:the )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) of us[\\s,]+)?(?:(?:so|that is) )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:a head|per head|a person|per person|apiece)","part")
D.e82=new B.d("of which (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:was|is|were) (?:for )?[a-z]+(?:'s|\u2019s)","minus")
D.eb_=new B.d("divided by (?<k>\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)","div")
D.ecf=new B.d("(?:(?:was|got|it was) )?(?:marked down|reduced|knocked down|cut|discounted) to (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","part")
D.ef0=new B.d("(?:i'm|i am|i) (?:(?:only|just) )?(?:paying|pay|paid|covering|cover|covered) (?:a |one )?(?<f>half|third|quarter|fifth)(?: of (?:it|that))?","frac")
D.ef5=new B.d("(?:with|minus|less|using) (?:a |my |the )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:voucher|coupon|gift card|discount|rebate)","minus")
D.efZ=new B.d("(?:my )?[a-z]+ (?:gives|gave|pays|paid|is giving|will give|owes) me (?:back )?half(?: (?:back|of (?:it|that)))?","half")
D.eg2=new B.d("(?:of which )?(?!(?:it|that|he|she)\\b)[a-z]+(?:'s|\u2019s) (?:was|is|part was|part is|share was|half was) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","minus")
D.ehF=new B.d("(?:(?:with|minus|and got|got) )?(?:a )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) off","minus")
D.ei_=new B.d("(?:i'm|i am|i) (?:(?:only|just) )?(?:paying|pay|covering|cover)(?: (?:only|just))? (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: of (?:it|that))?","part")
D.eiI=new B.d("between (?<k>\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?","div")
D.ejn=new B.d("(?:i |we )?(?:only kept|kept only) the (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) [a-z ]+","part")
D.emX=new B.d("(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) of us[\\s,]+(?:(?:so|that is) )?(?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) each","part")
D.es3=new B.d("(?:for (?:two|both)(?: of us)?[\\s,]+)?my half","half")
D.et3=new B.d("[a-z]+ (?:pays|paid|is paying|covers|covered) (?:his|her|their)(?: own)? (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:himself|herself|themselves|of it|of that))?","minus")
D.dKS={"":0,and:1,my:2,the:3}
D.eA0=new B.ac(D.dKS,4,x.M)
D.dM_={it:0,that:1,this:2,one:3,first:4,second:5}
D.eA3=new B.ac(D.dM_,6,x.M)
D.dL6={one:0,ones:1,other:2,first:3,second:4,third:5,last:6,both:7,cheaper:8,bigger:9,smaller:10,with:11,about:12,from:13}
D.eA9=new B.ac(D.dL6,14,B.a6("ac<at?>"))
D.dM5={savings:0,gov:1}
D.eAt=new B.ac(D.dM5,2,x.M)
D.dJ5={subscription:0,membership:1,ticket:2,tickets:3,app:4,bill:5,game:6,games:7,class:8,classes:9,package:10}
D.eAC=new B.ac(D.dJ5,11,x.M)
D.dJh={subs:0,insurance:1,phone:2,transit:3,travel:4,housing:5,sport:6}
D.eBk=new B.ac(D.dJh,7,x.M)
D.dIG={tank:0,top:1,fine:2,club:3,show:4,lock:5,paint:6,iron:7,fan:8,pot:9,bin:10,ring:11,watch:12,tie:13,suit:14,dip:15,ice:16,max:17,bolt:18,next:19,gap:20,boots:21,target:22,via:23,ola:24,curb:25,stuff:26,things:27,calm:28,medium:29,action:30,wish:31,crown:32,filling:33,pay:34}
D.eBv=new B.ac(D.dIG,35,x.M)
D.eBR=new B.eG([5,10,20,50,100,200],B.a6("eG<l>"))
D.dIn={says:0,said:1,thinks:2,remembers:3}
D.eCt=new B.ac(D.dIn,4,x.M)
D.dI_={trip:0,holiday:1,vacation:2,car:3,bar:4,ate:5,market:6,ticket:7,tickets:8,baby:9,dog:10,cat:11,flat:12,apartment:13,game:14,nails:15,phone:16,garden:17,table:18,bag:19,copies:20,printing:21,tank:22,gardening:23,horse:24,show:25,club:26,course:27,class:28,meal:29}
D.eCA=new B.ac(D.dI_,30,x.M)
D.dMz={cash:0,paypal:1,savings:2}
D.eCH=new B.ac(D.dMz,3,x.M)
D.dM3={since:0,until:1,till:2,from:3,starting:4,starts:5,ends:6,ending:7,runs:8,cancelled:9,canceled:10}
D.eCO=new B.ac(D.dM3,11,x.M)})();(function staticFields(){$.e7U=B.D(x.N,B.a6("oK?"))
$.dct=!1
$.wn=!1
$.cVd=!1
$.d8X=B.D(x.N,B.a6("d8"))
$.dVY=B.aJ(["subs","housing","power","insurance","phone"],x.N)})();(function lazyInitializers(){var w=a.lazyFinal
w($,"eTV","axr",()=>{var v=D.hg.gcj()
return"(?:"+v.aa(v,"|")+")"})
w($,"eTv","dKA",()=>{var v,u,t,s=B.c([],B.a6("F<bH<i,oK>>"))
for(v=$.EX().gdq(),v=v.gJ(v);v.k();){u=v.gu()
t=u.a
if(t.length>=6&&!C.b.j(t," "))s.push(u)}return s})
w($,"eQx","dI6",()=>{var v=B.a6("F<DN>")
return B.br(["pets",B.c([A.of("Dog","dogs?|puppy|hunde?","dog|puppy|leash|kennel|poop bag|poo bag"),A.of("Cat","cats?|kitten|katzen?","cat |cat$|kitten|kitty|litter|cattery|scratching"),A.of("Horse","horses?|riding|pferde?","horse|farrier|hoof|saddle|hay"),A.of("Birds","birds?|v\xf6gel","bird"),A.of("Fish","fish|aquarium|fische","fish|aquarium")],v),"car",B.c([A.of("Car","car|vehicle|auto","car|tire|tyre|mechanic|garage|oil change|brake|mot|wiper|toll|parking|fine|speeding|driving"),A.of("Bike","bike|bicycle|cycling|fahrrad","bike|bicycle|inner tube|helmet"),A.of("Motorbike","motorbike|motorcycle|motorrad","motorbike|motorcycle"),A.of("Parking","parking|parken","park")],v),"transit",B.c([A.of("Bus & train","bus|train|trains|metro|subway|bahn","bus|train|subway|metro|tube|tram|rail|oyster|pass"),A.of("Taxi","taxis?|uber|cabs?","taxi|cab|uber|lyft|bolt|ride")],v),"health",B.c([A.of("Dentist","dentist|teeth|dental|zahnarzt","dent|teeth|braces|crown|filling|orthodon"),A.of("Doctor","doctors?|arzt","doctor|gp|specialist|dermat|hospital|physio|therap|surgery|checkup"),A.of("Pharmacy","pharmacy|medicine|medication|apotheke","medic|meds|pharm|chemist|pill|prescription|painkiller|vitamin|aspirin|ibuprofen")],v)],x.N,B.a6("z<DN>"))})
w($,"eNh","dFd",()=>{var v,u,t=B.c([],x.l)
for(v=D.dBQ.gdq(),v=v.gJ(v);v.k();){u=v.gu()
t.push(new B.d(B.b("(?<![\\w'])(?:"+u.a+")(?![\\w'])",!1,!1),u.b))}return t})
w($,"eWx","dNe",()=>{var v,u,t=B.c([],x.l)
for(v=D.dEI.gdq(),v=v.gJ(v);v.k();){u=v.gu()
t.push(new B.d(B.b("(^\\W*|\\b(?:at|from|to|in|and|then)\\s+)(?:"+u.a+")(?=\\s+(?:(?:was|for|it was|spent)\\s+)?[$\xa3\u20ac]?\\d)",!1,!1),u.b))}return t})
w($,"eYa","dOG",()=>B.b("(\\b(?:on|from|since|dated|date) (?:the )?)?(?<![\\d.,/])(\\d{1,2})/(\\d{1,2})(?:/(?:20)?(\\d\\d))?(?![\\d/])",!1,!1))
w($,"eZT","dQf",()=>B.b("\\b(?:(tooth) (paste|brush(?:es)?)|(sun) (screen|glasses)|(key) (boards?)|(back) (packs?)|(under) (wear)|(mouth) (wash)|(wash) (cloths?)|(sand) (wich(?:es)?)|(smooth) (ies?)|(break) (fast)|(head) (sets?|phones)|(air) (fare)|(skate|snow|white) (boards?)|(motor|bi) (cycles?)|(drug) (stores?)|(house) (plants?)|(note) (books?)|(super) (markets?)|(den) (tists?)|(super) (glue)|(phar) (macy)|(ham|cheese) (burgers?)|(pan) (cakes?)|(lap) (tops?)|(sweat) (shirts?|pants)|(dish) (washers?))\\b(?!\\s+off)",!1,!1))
w($,"eO5","dFY",()=>B.b("(?<![\\w-])(?<!(?:\\b(?:a|an|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|the|few|couple|couple of|several|many|half|[a-z]+teen|[a-z]+ty)|\\d)[ -])hundred(?![\\w-])(?! percent| ?%| times)",!1,!1))
w($,"eRo","dIQ",()=>B.b("(?<![\\d.,])([1-9]\\d{0,2})\\.(\\d{3})(?![\\d.,])(?! (?:a|per|the) )",!0,!1))
w($,"eUx","dLn",()=>B.b("(?<![\\w.,])\\.(\\d\\d)(?![\\d.])",!0,!1))
w($,"eV5","dLT",()=>B.b("(?<![\\d.,])(\\d{1,3}) (?:oh|o) ([1-9])(?![\\d.,])",!1,!1))
w($,"ehq","awN",()=>{var v,u,t,s="CHF",r=x.N
r=B.D(r,r)
for(v=$.d13().gdq().gJ(0);v.k();){u=v.gu()
t=u.a
if(!$.awO().ab(t)&&!D.zs.ab(t)&&t!=="bucks")r.p(0,t,u.b)}r.p(0,"franc",s)
r.p(0,"swiss franc",s)
r.p(0,"swiss franks",s)
r.p(0,"franken",s)
r.p(0,"zlotties","PLN")
r.p(0,"z\u0142","PLN")
r.p(0,"korunas","CZK")
r.p(0,"koruny","CZK")
r.p(0,"k\u010d","CZK")
r.p(0,"norwegian kroner","NOK")
r.p(0,"swedish kroner","SEK")
r.p(0,"kronor","SEK")
r.p(0,"krona","SEK")
r.p(0,"crowns","kr")
r.p(0,"kr","kr")
return r})
w($,"ehu","awO",()=>{var v,u,t,s=x.N
s=B.D(s,s)
for(v=$.d13().gdq().gJ(0);v.k();){u=v.gu()
t=u.a
if(C.b.j(t,B.b("[$\xa3\u20ac\xa5\u20a9\u20ba\u20b9\u20aa\u20b1]",!0,!1)))s.p(0,t,u.b)}return s})
w($,"ehm","awM",()=>{var v=B.d4z(D.zs.gcj(),!0,x.N)
C.c.B(v,$.awN().gcj())
return A.cS2(v)})
w($,"eht","cXV",()=>A.xo("(?<![a-z])("+A.cS2($.awO().gcj())+")\\s?(\\d[\\d,]*(?:\\.\\d+)?)"))
w($,"ehl","deS",()=>A.xo("(\\d[\\d,]*(?:\\.\\d+)?)\\s?("+A.cS2($.awO().gcj())+")(?!\\d)"))
w($,"ehs","deX",()=>B.b("^[$\xa3\u20ac]$",!0,!1))
w($,"ehv","cXW",()=>{var v=$.awM()
return A.xo("(?<![\\d.,])(\\d[\\d,]*(?:\\.\\d+)?(?: \\d\\d)?)\\s*("+v+")(?![\\w])(?:(?:\\s+and)?\\s+(\\d{1,2})(?:\\s*(?:rappen|cents?|pence|centimes|ore|\xf8re)(?![\\w])|(?![\\d.,]|\\s*(?:%|percent|"+v+"|for |times ))))?")})
w($,"eho","deU",()=>A.xo("(?<![\\w])(chf|usd|gbp|eur|pln|czk|dkk|nok|sek|aud|cad|hkd|nzd|sgd|jpy|cny|krw|inr|thb|brl|mxn|zar|idr|ils|huf|isk|myr|ron)\\s(\\d[\\d,]*(?:\\.\\d+)?)"))
w($,"ehp","deV",()=>A.xo("(\\d{1,2})\\s(rappen|centimes)(?![\\w])"))
w($,"ehw","deY",()=>A.xo("^\\s+(?:of\\s)"))
w($,"ehn","deT",()=>A.xo("^\\W*((?:(?:no|nope|sorry|oh|wait|actually|i mean|i meant|that|it|they|those|was|were|is|are|that's|it's|in|but|and|yes|not|all|both|everything|of them|of course|the|prices?|amounts?|euros but|dollars but|pounds but|not euros|not dollars|not pounds)[\\s,.]+)*)("+$.awM()+")(?:[\\s,]+(?:not (?:euros|dollars|pounds)|instead(?: of (?:euros|dollars|pounds))?|please|though|actually|of course|sorry|by the way|i mean|i think))?\\W*$"))
w($,"ehr","deW",()=>A.xo("^\\W*("+$.awM()+")\\s(\\d\\d)\\W*$"))
w($,"ehy","df_",()=>{var v=D.qs.gcj()
return v.aa(v,"|")})
w($,"ehx","deZ",()=>{var v=$.df_()
return A.xo("(?<![\\w-])(?:(a|"+v+")\\s(hundred)(?:\\sand)?\\s?)?((?:"+v+")(?:[\\s-](?:"+v+"))?)?\\s("+$.awM()+")(?![\\w])(?:\\s((?:"+v+")(?:[\\s-](?:"+v+"))?)(?![\\w-]))?")})
w($,"eM6","dEg",()=>B.b("(?<=\\d(?: with [a-z]+)?)[\\s,.]+(?:(?:and|but|so|oh|um|uh|of which)\\s+)*(?=(?:(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))? (?:pays|paid|paying|covering|is paying|are paying|will pay|covers|covered|is covering|will cover|picks up|picked up|treated me to|takes|is taking|reimburses|is reimbursing|refunds) (?:half|(?:for )?(?:that|it|all of it|both|the [a-z]+)|[$\xa3\u20ac]?\\d[\\d.,]*(?: of (?:that|it))?)\\W*$|(?!(?:i|we|you|it|that|this|they|and|he's|she's|just|already|not|got|get|also|is|was|are|were|been|have|has|had|only|both|all|who|half|card|cash|to|be|still|then|never|always|usually|paid|which|what|when) )(?:(?:my|the|our) )?[a-z][^ ]*(?: (?:company|office|insurance))?(?:'s| is) chipping in [$\xa3\u20ac]?\\d[\\d.,]*|(?:he|she|they)(?:'s|'re|'ll| is| are| will| gave| pays) .*me [$\xa3\u20ac]?\\d[\\d.,]*|[$\xa3\u20ac]?\\d[\\d.,]* (?:of (?:that|it|which) )?(?:i'm|i am|i'll be|i will be|i'll|i) (?:getting|get) back|[$\xa3\u20ac]?\\d[\\d.,]* with (?:the )?tip\\W*$|[$\xa3\u20ac]?\\d[\\d.,]* (?:is|are|was|were) for [a-z]+\\W*$|[$\xa3\u20ac]?\\d[\\d.,]* (?:dollars? |bucks |pounds? |quid |euros? )?off with\\b|(?:i )?got [$\xa3\u20ac]?\\d[\\d.,]* back\\W*$|(?:i )?gave (?:them |him |her )?[$\xa3\u20ac]?\\d[\\d.,]*\\W*$|(?:i )?round(?:ed)?(?: it)?(?: up)? to [$\xa3\u20ac]?\\d[\\d.,]*\\W*$|(?:or was it|or) [$\xa3\u20ac]?\\d[\\d.,]*\\W*(?:$|i think)|(?:(?:that's|that was) a )?typo\\b|(?:i )?(?:sent|returned|took) (?:it|that|them) (?:back|yesterday|today)?\\W*$|(?:split|divide|turn|make) (?:it|that) (?:in|into|to) \\S*\\d\\S* and \\S*\\d\\S*$|(?:swap|switch) (?:them|those|the)\\b|i (?:mixed|got) (?:them|those) (?:mixed )?up|both (?:in |on |by |with )?(?:cash|card|paypal|yesterday|today)\\b|(?:better make (?:it|that)|better) [$\xa3\u20ac]?\\d[\\d.,]*|(?:forget|scratch|delete|cancel) (?:that|it)\\b))",!1,!1))
w($,"eMa","dEj",()=>B.b("[\\s,.]+(?:(?:and|so) )*(?:(?:that makes|that's|makes|that comes to|comes to|total(?: was| is|ling)?|altogether|in total|in all|so)[\\s,]+)+([$\xa3\u20ac]?\\d[\\d.,]*)(?: (?:in total|altogether|total|in all|all together))?\\W*$",!1,!1))
w($,"eM8","dEi",()=>B.b("^(.*\\d.*?)[\\s,]+or\\s+[$\xa3\u20ac]?\\d[\\d.,]*[\\s,]+(?:let's say|say|make it|call it|take|i'd say|let's go with)\\s+([$\xa3\u20ac]?\\d[\\d.,]*)\\W*$",!1,!1))
w($,"eM0","dEb",()=>B.b("^(.*?)([$\xa3\u20ac]?\\d[\\d.,]*) and ([a-z][^\\d,]*?),? (?:where|of which|whereas|with) (?:the )?\\3 (?:was|being|is|were) ([$\xa3\u20ac]?\\d[\\d.,]*)\\W*$",!1,!1))
w($,"eMb","dEk",()=>A.zy("^(.*\\d.*\\b(?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))[\\s,]+and (?:then )?(?:again )?(?:on )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eM7","dEh",()=>A.zy("^(.*\\d\\S*?)[\\s,]+(?:and )?(?:the )?(?:again|same(?: again)?) (?:on )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eLT","dE5",()=>A.zy("^\\W*(?:and )?(?:then )?again (?:on )?((?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eM2","dEd",()=>A.zy("^(.*?)\\b(?:at|to|in) ([a-z&' ]+?) and ([a-z&' ]+?)[\\s,]+(?:and )?(?:it was|that was|it cost|for|paid|spent) ([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) and ([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)\\W*$"))
w($,"eM5","dEf",()=>A.zy("^(?:altogether|in total|total|all together)[\\s,]+([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)[\\s,]+(?:of (?:that|which)[\\s,]+)?([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) (?:at |for |was )?([a-z][^\\d,]*?)[\\s,]+(?:and )?(?:the )?rest (?:at |for |was )?([a-z][^\\d]*?)\\W*$"))
w($,"eLY","dE8",()=>A.zy("^([a-z][^\\d,]*?) (?:was |were )?([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)[\\s,]+(?:the |a )?([a-z][^\\d,]*?) (?:was )?([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)[\\s,]+(?:and )?the rest (?:was )?[a-z][^\\d]*$"))
w($,"eM_","dEa",()=>A.zy("^\\W*(?:out )?of the ([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) (?:at|from|for) ([a-z][^\\d,]*?)[\\s,]+([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d) (.+)$"))
w($,"eM3","dEe",()=>A.zy("^\\D*\\b(?:if|whether|was it|either)\\b\\D*([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)\\W+or\\W+([$\xa3\u20ac]?\\d[\\d.,]*\\d|[$\xa3\u20ac]?\\d)\\W+(?:it was |was it )?(?:take|let's say|say|make it|go with|let's take)\\s+(.*\\d.*)$"))
w($,"eLW","dE7",()=>A.zy("^\\W*(?:(?:christmas|xmas|birthday) )?(?:presents|gifts)(?: for)?[\\s:,]+(.*\\d.*[a-z].*\\d.*)$"))
w($,"eM1","dEc",()=>B.b("^(?:(?:and|but|so|then|that|now) )*(?:(?:that|it|this|they|those|these)(?:'s| was| is| were| are|'re) |both |all of |all (?:three|two|four|yesterday|\\^|@)|everything |(?:the )?same (?:thing )?again $|\\d+ (?:more|less|extra) $|get rid of |ditch (?:that|it) |drop (?:that|it) |delete |remove |cancel (?:that|it|the) |scratch (?:that|it|the) |undo |never ?mind |nevermind |forget (?:it|that|about|the) |make (?:that|it) |(?:first|second|third|last) one \\$?\\d|correct (?:it|that|this) |change |split \\d (?:ways|between|by)|split (?:it|that|with|in|by|between)|half of (?:it|that)|(?:put|move) (?:that|it|them|both) |the (?:first|second|third|fourth|last|middle|previous|other) (?:one|was|is)|\\d+ (?:of (?:that|it|which))|of (?:that|which) )",!0,!1))
w($,"eM4","a2B",()=>B.b("^(?:at|for|on|from|in|of|to|with|by|into)$",!0,!1))
w($,"eLX","cQx",()=>B.b("^(?:for|was|were|cost|is|at|about|around|spent|paid|to|came|of|like|only|roughly|just)$",!0,!1))
w($,"eMc","dEl",()=>B.b("(?<![\\w'])(?:withdrew|withdraw|withdrawal|withdrawn|atm(?! (?:fees?|charges?))|cash ?machine|cash ?point|cashpoint|cashed out|(?:took|taken|pulled|got|drew) (?:\\$?\\d+ )?(?:out|@ out|@ from)|(?:took|pulled|got) out|got \\$?\\d+ @|\\$?\\d+ out)(?!\\w)",!0,!1))
w($,"eLV","d_O",()=>B.b("(?<!security |rental )\\b(?:deposit(?:ed)?|paid in|banked)\\b(?! back)",!0,!1))
w($,"eM9","d_P",()=>B.b("\\b(?:top(?:ped|ping)? up|load(?:ed)?|reload(?:ed)?|refilled|charged up)\\b",!0,!1))
w($,"eLZ","dE9",()=>B.b("\\b(?:mov(?:e|ed|ing)|transfer(?:red|ring|s)?|shift(?:ed)?|send|sent|put|stash(?:ed)?|sav(?:e|ed|ing)|add(?:ed)?|push(?:ed)?|swap(?:ped)?|convert(?:ed)?|wire[d]?|took|take|pull(?:ed)?|invest(?:ed)?|set aside|go(?:es)?|went|switch(?:ed)?)\\b",!0,!1))
w($,"eLU","dE6",()=>B.b("\\b(?:(?:set|put|laid) (?:\\$?\\d+ )?(?:aside|away|by|to the side)|stashed(?: away)?|saved(?: up)?|tucked away|squirreled away)\\b",!0,!1))
w($,"eFg","dy6",()=>B.b("(?:^| )(?:both(?: of (?:them|those|these))?|all of (?:them|it|those|these|that)|all (?:three|four|five|two|entries)|all(?= (?:\\^|@|was|were|in|with|from|wrong|on))|everything|the lot|them all|all)(?= |$)",!0,!1))
w($,"eFh","axg",()=>B.b("(?:^| )(?:delete|remove|cancel|drop|scrap|scratch(?= (?:that|it|the))|erase|get rid of|take (?:out|off|away)|forget(?: about)?|ditch|leave out|skip|never ?mind|clear|lose|don't (?:count|add|book|log|want)|doesn't count|didn't (?:buy|get|happen|pay)|wasn't (?:me|mine)|already (?:have|logged|entered|added|booked|there|in there)|i take (?:that|it) back|not mine)(?= |$)",!0,!1))
w($,"eFi","cQr",()=>B.b("^(?:minus|plus|book|wrong|right|correct|change|changed|correct|corrected|update|edit|edited|should|supposed|recurring|instead|rather|mistake|mistaken|flat|even|fact|entry|entries|category|move|switch|mark|set|under|goes|belongs|counts|count|split|half|divide|divided|round|rounded|tip|discount|off|coupon|voucher|income|expense|deposit|also|half|twice|double|same|again|happened|refund|refunded|misheard|misread|looked|look|see|says|said|checked|reads|incl|including|included|tax|dollar|great|nice|good|fun|everything|expensive|cheap)$",!0,!1))
w($,"eFp","d_k",()=>B.b("^(?:(?:and|but|so|then|also|actually|oh|um|uh|well|ah|okay|ok|yeah|please|no|,|\\.) )+",!0,!1))
w($,"eFq","dyd",()=>B.b("^(?:including|incl|inclusive of|with) (?:the |a )?(?:bottle )?(?:deposit|tax|vat|shipping|delivery|bags?|service)(?: of)? \\$?\\d+$",!0,!1))
w($,"ehC","df0",()=>B.b("^(?:gave|give|sent|send|borrowed|lent|loaned|owed|received|receive|earned|sold|won|found|refund(?:ed)?|venmoed|zelled|reimbursed|visited|visit|stopped|met|saw|watched|fixed|got|returned|with|random|called|tip|tipped|charged|extra|own)$",!0,!1))
w($,"eFP","dyr",()=>C.c.aW(C.b.c4("i you he she it we they me him her us them the a an this that these those my\nyour his our their there here on in at of to for from by with as so or but and\nif when because well oh boy ah um uh hmm hm okay ok yeah yes yep right alright\nsorry wait hold sec second moment let look looking looked see saw seen check\nchecked checking just now actually really exactly precisely precise basically\nprobably maybe perhaps apparently obviously honestly honest anyway though\nstill only even about around roughly approximately almost nearly close closer\nsomewhere something like more think thought guess believe remember remembered\nrecall correctly mean meant know knew sure say says said saying told tell tells\nread reading misread misheard mistake mistaken wrong correct incorrect error\ntypo oops whoops figure number price prices amount sum total bill receipt slip\napp bank card statement account screen display website site online email\nconfirmation invoice check tag label sign register till cashier waiter\nwaitress driver clerk guy lady man woman wife husband friend mom mum dad\nbrother sister boyfriend girlfriend partner is was were are be been being am\nhas had have having do did does done came come comes coming ended up end\nfinally final eventually out turned turns turn went go going got get gets paid\npay cost costs costing charged charge charges charging asked wanted wants took\ntakes shows showed showing shown stands stood listed written wrote put typed\nentered should could would must might may will can not no isn't wasn't don't\ndidn't than all everything altogether overall whole full what where how which\nwho then before earlier too also very quite bit little lot\n's 're 've 'd it's that's i'm i've i'd they're should've must've could've\nwould've there's let's what's paypal reality fact truth memory head\nrounded dollars rang ring rung ringing giving given handed billed billing\nlooks look like booking confirmation reservation menu cheaper cheap expensive\npricier higher lower dearer raised upped increased reduced dropped went going\napps phone computer website page order receipts bills machine terminal reader\ncharge fee tax included including inclusive everybody someone somebody staff\nserver barista bartender boss owner seller shop store place lady guys folks\nreckons reckon figured figure calculated counted recounted added adding math\nmaths swear bet promise pretty certain positive believed forgot forget\nremembering noticed notice realized realised heard hear read quoted quote\nestimate estimated agreed settled negotiated haggled bargained new real true\nproper official officially supposedly allegedly weird funny strange crazy wow\ndamn shoot geez gosh god man dude anyways basically literally simply after\nwhile since until yet ever never once now today's whatever anyway alas sadly\nunfortunately luckily thankfully mine ours pen note clue idea double printed brought off remembers prices these days sticker found paying down stopped being such thing things dollar bucks pounds euros quid\n",B.b("\\s+",!0,!1)),new A.bSp()).it(0))
w($,"eFL","dyn",()=>A.B("\\b(?:instead|of (?:that|it)|(?:and|the) (?:mom|mum|dad|brother|sister|friend|husband|wife) \\D?\\d\\S*|again|later|with (?:a |an )?\\D?\\d\\S*|to me|gave|back|left|minus|plus|more than|less than|each|every|tip|(?<!up |down |looking )at \\D?\\d\\S*|(?<!\\b(?:it|is|was|them) )for \\D?\\d\\S*|(?:not|wasn't|isn't|no) \\D?\\d\\S*|(?:i|we) (?:have|had|got) \\D?\\d\\S*|could(?:n't)? have|would have|was going to|thought (?:it|that)|and \\D?\\d\\S*|or \\D?\\d\\S*)(?!\\w)|\\d ?(?:%|percent|am|pm|minutes?|hours?|days?|people|years?)|\\d:\\d"))
w($,"eFK","dym",()=>A.B("^\\W*(?:(?:oh|and|also|then)\\W+)*([a-z][a-z'. -]*?) (?:for )?\\D?\\d\\S*\\W*$"))
w($,"eFR","dyt",()=>A.B("^\\W*((?:(?:oh|and|also|then)\\W+)*)([a-z][a-z'. -]*?)\\W*$"))
w($,"eFO","dyq",()=>A.B("\\b(?:is|was|were|be|been|being|it's|that's|says?|said|shows?|showed|paid|pay|cost|costs|came|comes|come|got|get|took|take|want(?:s|ed)|charged?|billed|turns|turned|ended|gave|told|look(?:s|ed|ing)?|saw|see|check(?:ed|ing)|read|misread|rang|made|make|found|swear|bet it|think|guess|believe|remembers?)\\b"))
w($,"eFN","dyp",()=>A.B("[$\xa3\u20ac]?\\d+(?:[.,]\\d+)?(?![\\d%])"))
w($,"eFM","dyo",()=>A.B("^\\W*(?!.*\\b(?:clock|weather|temperature|scale|score|thermometer)\\b)[a-z' ]{2,40} (?:says?|said|shows?|showed|reads|stopped at|is for|was for)(?: that)?(?: it(?:'s| is| was))? \\D?\\d+(?:[.,]\\d+)?\\W*$|\\bgave it to me for \\D?\\d+(?:[.,]\\d+)?\\W*$"))
w($,"eFQ","dys",()=>A.B("^\\W*[a-z' ]*\\b(?:is|live|lives|are) (?:at|on) (?:number|floor) \\d+\\W*$|^\\W*(?:i|we)(?: still)?(?: have|'ve got| got) \\D?\\d+\\S* left\\b[^\\d]*$|^\\W*(?:the |my )?next (?:visit|appointment|time|game|show|class) is\\b.*$"))
w($,"eGr","dz3",()=>A.B("\\b(payment|installment|instalment|rate|part|lottery|lotto|numbers?)[\\s,]+(?:number )?\\d{1,2}(?:st|nd|rd|th)? (?:out )?of \\d{1,3}\\b(?=.*\\d)"))
w($,"eIA","dB3",()=>A.B("[\\s,]+(?:(?:they|it|that|which|and|but)\\W+)*(?:(?:was|were|is|are|got)\\W+)?(?:(?:reduced|marked down|on sale|discounted|on offer|down)[\\s,]+)+(?:and )?(?:they |it )?(?:went )?(?:down )?from ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:down )?to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eGc","dyP",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(.*?[a-z]) (?:there|out|one way|to get there|on the way there|outbound) (?:was |for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:(?:the way |on the way |the )?back|home|return(?: (?:flight|trip|ticket|journey|ride))?) (?:was |for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eGX","dzx",()=>A.B("(?<=[a-z] )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:the )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?=\\W*$|,| and )"))
w($,"eJo","dBQ",()=>A.B("\\b(?:two|2|three|3) for (?:one|1|two|2)\\b(?: (?:deal|offer))?(?=.*\\d)"))
w($,"eGo","dz0",()=>A.B("^\\W*(?:(?:i have|i got|we have|just|okay)\\W+)*(?:two|three|four|five|six|[2-6]) (?:things|items|expenses|entries|bookings)\\b[\\s,:]+(?=[a-z])"))
w($,"eHj","dzS",()=>A.B("[\\s,]+(?:including|incl\\.?|inclusive of|which includes|that includes)(?: (?:a|the))? (?:(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) (?:of |for )?(?:a )?)(?:deposit|tax|vat|shipping|delivery|postage|service)(?: (?:fee|charge|costs?))?\\b"))
w($,"eHS","dAn",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:more than (.+? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?:,)? i (?:didn't|did not|haven't) sp(?:end|ent)|i (?:didn't|did not|haven't) sp(?:end|ent) more than (.+? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)))(?: today)?\\W*$"))
w($,"eIM","dBe",()=>A.B("^(.*[a-z].*?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)))[\\s,]+(?:and )?(?:at )?([a-z][a-z'\u2019& -]*?) (?:was |is |cost )?(?:exactly |just )?(?:the same|the same amount|just as much|as much|(half) (?:of that|as much|that))\\W*$"))
w($,"eIL","dBd",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:at )?([a-z][a-z'\u2019& -]*?) (?:was |is |cost )?(?:exactly |just )?(?:the same|the same amount|just as much|(half) (?:of that|as much|that))\\W*$"))
w($,"eG7","dyK",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so)\\W+)*(?:(?:that|it|this) )?(?:belongs?|goes|should go|put (?:that|it)) (?:to|in|into|under|with) (?:the )?([a-z][a-z' ]*?)[\\s,]+(?:(?:and|so|but)\\W+)*(?:please )?(?:create|make|add|set up) (?:that|it|one|this)(?: (?:please|for me))?\\W*$"))
w($,"eH7","dzH",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|sorry|actually)\\W+)*(?:i|we)(?:'ve| have| had)? (?:already )?(?:had|have|got|entered|added|booked|logged|noted|recorded|put in|said) (?:that|it|this)(?: one)?( already| before| earlier| in there)?\\W*$"))
w($,"eJw","dBY",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|also)\\W+)*(?:there (?:was|were)|(?:that|it) (?:also )?(?:included|had|has|includes)) (?:also )?(?:(?:some|a|an|the) )?(?:([a-z][a-z' -]*?) (?:for|worth|at) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:of |worth of |for )?([a-z][a-z' -]*?))(?: (?:in|on) (?:there|it|that))(?: too| as well| also)?\\W*$"))
w($,"eJd","dBG",()=>A.B("^\\W*(?:please )?(?:subtract|deduct|take)(?: (?:off|away))? (?:that|it)(?: (?:off|away))?(?: (?:from|off)(?: of)? (?:it|that|the first(?: one)?|the other(?: one)?))?(?: again| please)?\\W*$"))
w($,"eGC","dzd",()=>A.B("^\\W*(?:(?:and|but|oh)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:that|it|which) (?:was|were|is) (?:(?:a|the|my) )?(?:deposit|refund)\\b.*$"))
w($,"eGs","dz4",()=>A.B("^\\W*(?:\\d\\W+){2,}\\d\\W*$"))
w($,"eHy","d_y",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:please|can you|i want|i need|let's)\\W+)*(?:create|make|add|set up|new) (?:me )?(?:(?:two|three|four|2|3|4) )?(?:new )?categories(?: (?:called|named|for))?[\\s,:]+([a-z][a-z' ,&-]*?)\\W*$"))
w($,"eIx","dB0",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?(?:(?:one|transfer|money|amount)? ?(?:to|into|for) )?(?:the |my )?([a-z][a-z ]*?)(?: (?:one|transfer|deposit|amount))? was (?:actually |only )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eJz","dC0",()=>A.B("[\\s,]*\\b(?:was|were|originally|used to be) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|it's|is|are)\\W+)*now (?:only )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eIB","dB4",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:it|that|they) (?:was |were |is |got )?)?(?:reduced to|down to|marked down to|on sale for|now(?: only)?|more precisely|more exactly|to be (?:exact|precise)|exactly) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eHF","dAb",()=>A.B("^\\W*(?:(?:it|that|which)\\W+)?(?:doesn't|does not|didn't) exist(?: yet)?[\\s,]+(?:(?:so|and|then|please)\\W+)*(?:make|create|add) (?:it|that|one)\\W*$"))
w($,"eJK","dCb",()=>A.B("^\\W*that(?:'ll| will| would|'d) be \\D?(\\d[\\d.,]*)"))
w($,"eJq","dBS",()=>A.B("^\\W*(?:first(?: at| to)? )?([a-z][a-z' &-]*?)[\\s,]+(?:and )?then (?:(?:at|to) )?([a-z][a-z' &-]*?)[\\s,]+((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:then )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eI6","dAA",()=>A.B("^\\W*(?:the )?(?:one|first)(?: one)? (?:was |cost )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:the )?(?:other|second)(?: one)? (?:was |cost )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:at|for|from) (.+?)\\W*$"))
w($,"eGw","dz8",()=>A.B("\\b((?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)),? (?:and )?not (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$"))
w($,"eGz","dzb",()=>A.B("^\\W*(?:(?:okay|so|now|the|my)\\W+)*((?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day))['\u2019]?s (?:expenses|spending|purchases|receipts|entries)\\W*$"))
w($,"eGY","dzy",()=>A.B("\\bfrom (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) down to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eJ9","dBC",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(.*?[a-z]) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:there|out|one way)[\\s,]+(?:and )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:for )?the way )?(?:back|home|return)\\W*$"))
w($,"eIJ","dBb",()=>A.B("^(.*[a-z].*?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)))[\\s,]+(?:and )?(?:the )?same(?: amount)?(?: again)? (?:at|for) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eIK","dBc",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?same(?: amount)?(?: again)? (?:at|for) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eGK","dzl",()=>A.B("^\\W*(?:(?:and|so)\\W+)*(?:each(?: one)?(?: of us)?|everyone|everybody|every person) (?:pays|paid|is paying|gets|takes|covers)?\\s*(?:(?:a|one|their|his|her) )?(half|third|quarter)\\W*$"))
w($,"eHQ","dAm",()=>A.B("^\\W*(?:(?:and|but|so)\\W+)*(?:i|we) (?:didn't|did not|haven't|have not) (?:spend|spent|buy|bought|have|had|pay|paid)(?: (?:for|on))? (?:any ?thing )?(?:more|else)(?: (?:today|yesterday|than that))?\\W*$"))
w($,"eHn","dzW",()=>A.B("^\\W*(?:(?:oh|and|but|no|nope|wait|actually|sorry|well|yeah)\\W+)*(?:i did|i paid(?: (?:for )?(?:it|that|this))?(?: myself)?|it was me|that was me|i got (?:it|that|this)(?: one)?|(?:just )?(?:kidding|joking)|i'm (?:just )?(?:kidding|joking)|(?!(?:i|we) )(?:he|she|they|[a-z]+) (?:didn't|did not)(?: pay)?(?: (?:for )?(?:it|that))?)(?: (?:actually|after all|though|myself))*\\W*$"))
w($,"eGQ","dzr",()=>A.B("^\\W*(?:(?:and|so|okay|no|but)\\W+)*(?:(?:that's|that is|it's|is) (?:fine|okay|ok|good|alright|all right)(?: (?:like that|that way|as is))?|keep (?:it|the rest|the change)|(?:the )?rest is (?:the )?tip|no change)\\W*$"))
w($,"eIP","dBh",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the (?:pump|till|register|terminal|display|screen|meter|app|bill|cashier) (?:says|said|shows|showed) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|(?:it's |it was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:it says(?: here| on the receipt)?|says here|is what it says(?: here)?|according to the receipt|to be (?:exact|precise)|exactly|on the dot))\\W*$"))
w($,"eIo","dAS",()=>A.B("^\\W*(?:(?:that was|that is|it was|and|so)\\W+)*(?:per|a|each) (?:night|day|week)[\\s,]+(?:(?:and|we|i|it|was|were|stayed|there|for|had)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:nights?|days?|weeks?)\\W*$"))
w($,"eJL","dCc",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:with|including|incl\\.?) (?:the )?([a-z]+)(?: it was| it's| that's)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|(?:i |we )?(?:paid |gave )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:with|including|incl\\.?) (?:the )?([a-z]+))\\W*$"))
w($,"eJJ","dCa",()=>A.B("^\\W*(?:(?:and|but|oh)\\W+)*(?:that|it|those|they|there) (?:was|were) (?:for )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?!times|nights|days|hours|weeks|people|persons|of us|dollars|bucks|pounds|euros|quid|cents)[a-z]+s\\W*$"))
w($,"eGF","dzg",()=>A.B("^\\W*(?:(?:oh|no|wait|actually|and)\\W+)*(?:i )?(?:(?:don't|do not) (?:need|want) (?:that|it|this)(?: (?:one|anymore|after all))?|(?:that|it|this)(?: one)? (?:can|should|has to|needs to) (?:go|be (?:deleted|removed)))\\W*$"))
w($,"eHq","dzZ",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:knock|shave|cut|drop) (?:off (?:another )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) off)(?: (?:of )?(?:that|it))?\\W*$"))
w($,"eJl","dBN",()=>A.B("(?<![\\d.,$\xa3\u20ac])(\\d{1,3}) (\\1\\.\\d\\d)(?!\\d)"))
w($,"eHM","dAi",()=>A.B("^\\W*([a-z][a-z'&. -]*?(?:, [a-z][a-z'&. -]*?)*,? and [a-z][a-z'&. -]*?),? ([$\xa3\u20ac]?\\d[\\d.]*(?:(?:, | |,? and )[$\xa3\u20ac]?\\d[\\d.]*)+)\\W*$"))
w($,"eGI","dzj",()=>A.B("^\\W*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) each for ([a-z]+)(?:'s)? and ([a-z]+?)(?:'s|s)? (?:gifts?|presents?)\\W*$"))
w($,"eG0","dyD",()=>A.B("\\b(?:an?|one) ([a-z]+(?: [a-z]+)?) for ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) and (?:another )?(?:one|another) for ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eGp","dz1",()=>A.B("^\\W*(?:two|2) ([a-z]+(?: [a-z]+)?)[\\s,]+(?:for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) and ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eH9","dzJ",()=>A.B("\\bhalf (?:of )?(?:my|our) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?= [a-z]+ and\\b)"))
w($,"eJ0","dBt",()=>A.B(",? (?:\\d+|two|three|four|five|six|seven|eight|nine|ten|\\w+ty) something,? (?:(?:like|say|maybe|make it|call it|i think|probably) )+(\\D?\\d[\\d.]*)"))
w($,"eIW","dBo",()=>A.B("^(\\W*(?:(?:and|then|so|yesterday|today|i|we)\\W+)*)(?:(?:did|do|went|gone|was|were) )?(?:(?:my|the|our|some|a bit of|a little) )?(?:shopping|shop) (?:at|in) (?=[a-z])"))
w($,"eGM","dzn",()=>A.B("^\\W*(?:(?:we|i|let\\x27s|and|oh)\\W+)*(?:(?:split (?:it|that|this|the bill)|go|went|did|do|going) (?:fifty[ -]fifty|50[ -]50|in half)|(?:go|went|going) halves)(?: on (?:it|that|this))?\\W*$"))
w($,"eHA","dA6",()=>A.B("\\b\\d{1,4}[ -]?(?:watt|volt|amp|mah|gb|tb|megabyte|gigabyte)s? (?=[a-z][^\\d]*\\d)"))
w($,"eJH","dC8",()=>A.B("^(\\W*(?:for )?)(?:an?|one|two|three|four|\\d{1,2}) (?:day|week|month|year)(?:s|\\x27s|s\\x27)?(?: worth)? of (?=[a-z][^\\d]*\\d)"))
w($,"eG4","dyH",()=>A.B("^\\W*(?:at|around) (?:\\d{1,2}|nine|ten|eleven|twelve|noon)(?: (?:am|pm|a\\.m\\.|p\\.m\\.|o\\x27clock))?[\\s,]+(?=(?:i|we) [^\\d]*\\d)"))
w($,"eIy","dB1",()=>A.B("^\\W*pump (?:number )?\\d{1,2}[\\s,]+(?=\\D?\\d)"))
w($,"eHY","dAs",()=>A.B("\\b((?:gate|studio|platform|route|terminal|aisle|exit) )\\d{1,3} (?!(?:and|also|then|oh|for|bucks|dollars|on|at)\\b)(?=[a-z][^\\d]*\\d)"))
w($,"eHu","dA2",()=>A.B("^(\\W*(?:bus|line|tram|train|subway) )(?:number )?\\d{1,3}, (?=\\D?\\d+\\.\\d\\d\\W*$)"))
w($,"eGf","dyS",()=>A.B("(?<=\\b(?:split|divide|share)(?: (?:it|that|this|them|the bill))?(?: up)? )(?:by|into|in|among|amongst) (?=(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: ways| people| parts| of us)?\\W*$)"))
w($,"eJ1","dBu",()=>A.B("^\\W*(?:and |we )?(?:split|divided?) (?=(?:by|between|among|into) )"))
w($,"eI0","dAv",()=>A.B("\\b((?:split|divided?|shared?)(?: (?:it|that|this))? (?:up )?(?:between|among|amongst|by)) (?:the |all )(?=(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) of us)"))
w($,"eJC","dC3",()=>A.B("^\\W*(?:(?:it was|that was|a|and|oh)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)[ -]?way split\\W*$"))
w($,"eHH","dAd",()=>A.B("^(\\W*[a-z][a-z ]*?) (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:(?:but|and) )?my (?:share|part|half) (?:was|is|came to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eHE","dAa",()=>A.B("^\\W*(?:(?:oh|and|but|so|well)\\W+)*(?=.*\\b(?:only|just|mine|my|me|each|i|everyone|everybody)\\b)(?:(?:only|just|i|everyone|everybody|pays|paid|pay|my share is|my share was|my part is|owe)\\W+)*(an?|one|two|three) (half|halves|thirds?|quarters?|fourths?|fifths?)(?: of (?:that|it|this))?(?: (?:is|was))?(?: (?:mine|for me|on me|my share|each))?\\W*$"))
w($,"eJh","dBK",()=>A.B("^\\W*(?:(?:oh|and|but|so|well)\\W+)*(?!(?:i|we|only|just|my|everyone|everybody|and|then|also|that|it)\\b)[a-z]+ (?:pays?|paid|covers?|covered|takes?|took|owes(?: me)?|chips in|is paying) (an?|one|two|three) (half|halves|thirds?|quarters?|fourths?|fifths?)(?: of (?:that|it|this))?\\W*$"))
w($,"eJO","dCf",()=>A.B("((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:with|at|and got|but got) (?:a )?(\\d{1,2} ?(?:percent|%)) (?:off|discount)\\b"))
w($,"eIw","dB_",()=>A.B("((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:plus|with) (?:the )?tip[\\s,]+((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?=\\W*$)"))
w($,"eHw","dA3",()=>A.B("^\\W*([a-z][a-z ]*?) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?make (?:that|it|this) a (?:new )?category\\W*$"))
w($,"eGx","dz9",()=>A.B("^\\W*and (yesterday|today|(?:on )?(?:mon|tues|wednes|thurs|fri|satur|sun)day) (?:the )?same(?: again)?\\W*$"))
w($,"eHl","dzU",()=>A.B("\\b(invoice|bill|rent|fine|ticket|loan) (?:is |was )?(?:paid|came in at|came to|came out at|ran to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eIl","dAP",()=>A.B("\\b(?:pay|paid|paying|put) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:off|towards?|onto|down on) (?:the |my |our )?(credit card|loan|mortgage|debt|car loan|student loan)\\b"))
w($,"eIs","dAW",()=>A.B("((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:per person|per head|a head|each|apiece)[\\s,]+(?:and )?(?:we were|there were|we are|we're|for) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?(?=\\W*$)"))
w($,"eIU","dBm",()=>A.B("^\\W*my (?:share|part|half) of (?:the |our )?([a-z][a-z ]*?) (?:was|is|came to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?=\\W*$)"))
w($,"eGT","dzt",()=>A.B("^\\W*(?:(?:it was|that was|on|no)\\W+)*the first of (?:the|this) month\\W*$"))
w($,"eHW","dAr",()=>A.B("^\\W*(?:(?:please|hey|oh|and|can you|could you)\\W+)*(?:note to self|(?:make|take) a note(?: of| that| for)?|(?:take )?note(?: down| that)?|remember|reminder|for the record)[\\s,:]+(?=\\D?\\d)"))
w($,"eHi","dzR",()=>A.B("^\\W*(?:(?:oh|and|but)\\W+)*(in (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|an?|one) (?:days?|weeks?))\\W*$"))
w($,"eJg","dBJ",()=>A.B("^\\W*(?:(?:and|oh|so)\\W+)*(the \\d{1,2}(?:st|nd|rd|th))[\\s,]+(?!(?:of|was|is|every|each|one|entry|thing|and|to|birthday|time)\\b)(?=[a-z])"))
w($,"eJG","dC7",()=>A.B("\\b(?:(?:last|this past|the past|over the) weekend)(?:'s)?\\b"))
w($,"eJF","dC6",()=>A.B("\\b(?:this |the )?week(?:'s|s|ly) shopping\\b"))
w($,"eGd","dyQ",()=>A.B("\\bbottle (?:deposit )?(?:returns?|refund)\\b"))
w($,"eHr","dA_",()=>A.B("\\b(?:every month|monthly|each month) on the last day(?: of (?:the|every|each) month)?\\b|\\bon the last day of (?:every|each) month\\b"))
w($,"eHz","dA5",()=>{var v="no it was {1}",u="minus {1}",t="delete that",s="plus {1} tip",r="put that in a new category {1}",q="{2} of that was {1}"
return B.c([new B.d(A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:it|that|they) )?(?:(?:was|were|got) )?(?:marked down|knocked down|discounted|down) to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.d(A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it (?:was|is|should be) |make (?:it|that) )?(?:double(?: (?:it|that|the (?:price|amount)))?|twice (?:as much|that|the (?:price|amount)))\\W*$"),"times two"),new B.d(A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:returned|took|sent|brought) (?:it|them|that)(?: back)?[\\s,]+(?:and )?(?:i )?got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) back\\W*$"),u),new B.d(A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:returned (?:it|them|that)|(?:took|sent|brought) (?:it|them|that) back)(?: (?:again|already))?\\W*$"),t),new B.d(A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:instead of|rather than) (?:the )?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"),v),new B.d(A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:let's )?say |call it |make it )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:to round (?:it )?(?:up|off)|to be safe|to be on the safe side|to keep it simple)\\W*$"),v),new B.d(A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:it|that|this|they) )?(?:(?:was|got|is|has been|is getting) )?cancell?ed(?: (?:it|that|on us))?\\W*$"),t),new B.d(A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i|we) )?(?:got upgraded|upgraded|had to pay|added [a-z]+|extended it) (?:for )?(?:another )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:more|extra|on top)\\W*$"),s),new B.d(A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it |the price |that )?(?:went|goes|has gone|is|was) (?:up|down) to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: now)?\\W*$"),v),new B.d(A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:got |paid |it was |was |only )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:in the end|after all|this (?:time|month|week|year))\\W*$"),v),new B.d(A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*it's ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) this (?:time|month|week|year)\\W*$"),v),new B.d(A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it was |that's |that is )?without (?:the |my )?[a-z]+[\\s,]+(?:it was |it's |that's )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.d(A.B("^\\W*(?:into |in |under )?(?!(?:and |oh )?(?:that|it|a|the|make|new|create|add|start)\\b)([a-z][a-z ]*?),? (?:that's |it's |as |that is )?(?:a )?new(?: (?:one|category))?\\W*$"),r),new B.d(A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:create|make|add) (?!a\\b|the\\b|that\\b|it\\b|an\\b)([a-z][a-z ]*?) for (?:that|it|this)\\W*$"),r),new B.d(A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:write|jot down|put down) (?!that\\b|it\\b)([a-z][a-z ]*)\\W*$"),"add a note {1}"),new B.d(A.B("^\\W*no,? (?:just|only|rather|simply) ([a-z][a-z ]*)\\W*$"),"no {1}"),new B.d(A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:a )?(\\d{1,2}) ?(?:percent|%) tip\\W*$"),"with a {1} percent tip"),new B.d(A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?tipped (?:him |her |them )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),s),new B.d(A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:paid|used|covered) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:of (?:it|that) )?(?:with|from|by|on) (?:a |my |the )?(?:gift card|voucher|coupon|store credit|points)\\W*$"),u),new B.d(A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:a |the |my |with )?(?:[a-z]+ )?(?:discount|voucher|coupon|rebate) (?:of |for |was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),u),new B.d(A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i (?:only |just )?owe|(?:my|mine) (?:(?:share|part|half) )?(?:is|was|came to)) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.d(A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?!(?:i|we|you|and|then|just|only|also|had|have|that|it) )[a-z]+ (?:covers|covered|pays for|paid for) (?:the |his |her |their )?[a-z ]+?[\\s,]+((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),u),new B.d(A.B("^\\W*((?:both|all|each)(?: of them)?) (?:split )?in half\\W*$"),"split both in half"),new B.d(A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:that|it|this|which) (?:includes|included|contains|has) (?:the |an? |some )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ([a-z][a-z ]*?)\\W*$"),"{1} of that was {2}"),new B.d(A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z][a-z ]*?) (?:was|were|is|cost) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:that|it|this)\\W*$"),q),new B.d(A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z][a-z ]*?) alone (?:was|were|cost) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),q),new B.d(A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:a (?:bit|little|touch) |slightly )(?:less|more|cheaper|higher|lower)[\\s,]+(?:it was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.d(A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:nights|days|of them|people|times|weeks|months)[\\s,]+so ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),v),new B.d(A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:minus|less) (?:the|my|a) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:deposit|discount|voucher|coupon|credit|refund|cashback)\\W*$"),u),new B.d(A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:we were|there were) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?[\\s,]+(?:and|so) (?:we )?(?:split|shared) (?:it|that|the bill)\\W*$"),"split that between {1}"),new B.d(A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?!(?:i|we|you|just|only|and|then|also|that) )[a-z]+ (?:paid|gave me|chipped in|put in) (?:his|her|their) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),u)],x.l)})
w($,"eHo","dzX",()=>A.B("^\\W*(?:(?:oh|and|but|well|so)\\W+)*(?:(?:(?:that's|that is|that was|it's|it was|which is|just|only|already)\\W+)*my (?:share|part|portion|half)|(?:(?:i|we) )?(?:paid|used|covered) (?:it|that|all of it|it all|everything) (?:all )?(?:with|from|on) (?:a |my |the )?(?:gift card|voucher|store credit|points)|no split(?:ting)?(?:[\\s,]+(?:it's |it was )?(?:all|just|only) (?:me|mine))?|(?:he|she|they|[a-z]+)(?:'ll| will|'s going to| is going to|'re going to) (?:pay me back|give (?:it|that) back(?: to me)?|venmo me|settle up)(?: (?:later|soon|tomorrow|next week))?|(?:a bit |much |way |even )?(?:less|more|cheaper) than (?:last|the last|usual|normal|expected|i thought)(?: (?:month|week|time|year|one))?)\\W*$"))
w($,"eHm","dzV",()=>A.B("^\\W*(?:(?:and|but|oh|so)\\W+)*(?:the |my |our )?([a-z]+) (?:is|starts|begins) on the \\d{1,2}(?:st|nd|rd|th)\\W*$"))
w($,"eHR","d_z",()=>B.c([A.B("^\\W*(?:look[\\s,]+)?(?:\\d|two|three|four|five|six) (?:pigeons|squirrels|geese|seagulls|crows|cows|sheep|bikes|trucks|cyclists|police cars|minutes|miles|floors|stairs|steps)\\W*$"),A.B("^\\W*(?:look[\\s,]+)?(?:\\d|two|three|four|five|six) (?:dogs|cats|cars|birds|kids|people|buses|cops|ducks|horses|guys|girls|boys)\\W*$"),A.B("^\\W*(?:row|seat|table|gate|floor|aisle) \\d{1,3}[a-z]? (?:and )?(?:row|seat|table|gate|floor|aisle) \\d{1,3}[a-z]?\\W*$"),A.B("^\\W*(?:the |my |our )?(?:kids|children|boys|girls|twins) (?:are|were) \\d{1,2}(?: and \\d{1,2})?\\W*$"),A.B("^\\W*(?:i'll|we'll|i will|let me) (?:take|have) (?:one|two|three|four|\\d)(?: of (?:them|those|these))?(?: please)?\\W*$"),A.B("\\b(?:(?<!smoke |fire )alarm|timer|limit|temperature|thermostat|(?<!\\ban )oven|volume) (?:is |was |set |goes off )*(?:is|set|at|to) \\d{1,3}\\b[^\\d]*$|\\b(?:alarm|timer|oven) (?:is |was )?set (?:at|for|to) \\d|\\btimer for \\d"),A.B("^\\W*turn (?:it|that|this|the [a-z]+) (?:up|down) to \\d{1,3}\\W*$"),A.B("\\b\\d (?:nil|to nothing|all)\\W*$"),A.B("^\\W*(?:(?:just|please|okay|ok|oh|wait|hang on|hold on|yeah|give (?:me|us)|in|about|for)\\W+)*(?:(?:a|one|two|a few|a couple of|half a|half an|five|ten) (?:more )?(?:seconds?|secs?|minutes?|mins?|moments?|hours?|ticks?))(?: please)?\\W*$"),A.B("^\\W*(?:is|are|was|were|does|do) (?:the |it |that |they )?(?:[a-z]+ )*(?:open|closed|until|till) .*\\d\\W*$"),A.B("\\b\\d{1,3} (?:years?|months?|weeks?|days?) old\\W*$"),A.B("^[^\\d]*\\b(?:has|have|had|with|got) \\d{1,4} (?:rooms|floors|people|kids|children|seats|tables|pages|stars|followers|likes|messages|emails|points|legs|wheels|employees)\\b[^\\d]*$"),A.B("^\\W*(?:it's|it is|they're|that's|they have)? ?(?:two|2) for (?:one|1)(?: [^\\d]*)?$"),A.B("\\bis at (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)? (?:in the (?:morning|evening|afternoon)|at night|tonight|today|tomorrow)\\W*$"),A.B("\\b(?:password|pass ?code|pin|pin code|zip code|post ?code|score|address|extension|room number|phone number) (?:is|was) .*\\d\\W*$"),A.B("^[^\\d]*\\b\\d{1,2}(?:st|nd|rd|th) (?:floor|street|avenue|place|birthday|time|row|class|grade)\\b[^\\d]*$"),A.B("^\\W*(?:(?:and|but|oh|so)\\W+)*(?:the |my |our )?[a-z]+(?: [a-z]+)? (?:is|starts|begins) (?:(?:coming|leaving|starting|opening|closing|arriving|landing|back|over|here|only) )?at (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.B("\\btomorrow (?:at|around|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.B("^[^\\d]*\\b(?:in|since|from|of) (?:19|20)\\d\\d\\b[^\\d]*$"),A.B("^\\W*(?:(?:testing|test|and|ok|okay|check)\\W+)*(?:one|1)\\W+(?:two|2)\\W*(?:three|3)?\\b[^\\d]*$|^\\W*test(?:ing)?\\W+(?:123|12)\\W*$"),A.B("^\\W*(?:is|was) (?:it|that) \\d+ or \\d+\\W*$"),A.B("^\\W*(?:(?:and|oh|it's|that's|this is|we're on|i'm on|on|the|take|read|watch)\\W+)*(?:(?:bus|train|line|route|flight|tram) (?:number )?\\d{1,4} (?:is|was|goes|leaves|comes|just|has)\\b[^\\d]*|(?:(?:bus|line|route|flight|tram) number|channel|version|chapter|page|episode|season|step|question|lesson|round|act|scene|volume) \\d{1,4}\\b[^\\d]*)$"),A.B("^\\W*(?:(?:and|oh)\\W+)*(?:my|our|his|her) (?:son|daughter|kid|boy|girl|baby|dog|cat|brother|sister|mum|mom|dad|grandma|grandpa|nephew|niece|friend|wife|husband) (?:is|was|turned|turns|will be) \\d{1,3}(?: [^\\d]*)?$"),A.B("^\\W*(?:(?:ok|okay|so|and|then)\\W+)*(?:let's|we|i|we'll|i'll|we should|we can) (?:meet|leave|left|go|start|eat|be there|talk|finish|wake up|got up)(?: up| there| again| today| tomorrow)* (?:at|by|around) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.B("\\b(?:ran|run|running|walked|walk|cycled|biked|swam|hiked|weighs?|weighed|jogged|rowed) (?:about |like |only )?\\d[\\d.,]* ?(?:k|km|kilometers?|kilometres?|miles?|steps|meters?|metres?|laps|lengths|kilos?|kg|pounds|stone|minutes|hours?)\\b[^\\d]*$"),A.B("^\\W*(?:please )?(?:press|dial|call|push) (?:the )?\\d+\\b[^\\d]*$"),A.B("^\\W*(?:[a-z]+ )?(?:can|could|may) (?:i|we) (?:please )?(?:have|borrow|get)\\b.*$"),A.B("^\\W*(?:(?:it is|it's|at|about|around|oh|ok|okay|so|it was)\\W+)*(?:five|ten|quarter|a quarter|twenty|twenty five|half|\\d{1,2})(?: minutes)? (?:past|to|till|after) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.B("\\b(?:leaves|leave|arrives|arrive|departs|opens|closes|starts|ends|boards|comes|gets here|get here|get there) (?:at|in|around|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?(?: minutes| mins| hours?)?\\W*$"),A.B("^\\W*(?:(?:i|we|he|she|they|you)(?:'ll|'m| will| am|'re| are) )?(?:be )?(?:(?:right )?(?:there|back|home|done|ready|with you|over)) (?:in|at|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?(?: minutes| mins| hours?)?\\W*$"),A.B("^\\W*(?:a )?table for (?:\\d{1,2}|one|two|three|four|five|six|seven|eight)(?: people)?(?:,? please)?\\W*$"),A.B("^\\W*(?:(?:ok|okay|so|alright|bye|yeah)\\W+)*(?:see|meet|catch|call|text|pick) (?:you|me|you up|me up)(?: (?:on|again))? .*(?:at|around|by) (?:\\d{1,2}(?::\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|noon|midnight)(?: (?:fifteen|thirty|forty five|\\d\\d))?(?: ?[ap]\\.?m\\.?| o.?clock)?\\W*$"),A.B("^\\W*(?:(?:and|oh)\\W+)*(?:he|she|they|[a-z]+)(?:'s| is|'re| are|'ll be| turns| turned) \\d{1,2}(?: (?:now|today|already|soon|years old|this year|next year|next month))+\\W*$"),A.B("^\\W*(?:(?:it's|its|my number is)\\W+)*\\+?\\d{3,4}[ -]\\d{3,4}(?:[ -]\\d{2,4})*\\W*$"),A.B("^\\W*(?:(?:on|at|it's|go to|we're|i'm|from|the)\\W+)*(?:floor|level|platform|gate|terminal|seat|row|aisle|room|exit|track|door|order number|number|lane|bay) \\d{1,4}[a-z]?\\W*$"),A.B("^\\W*(?:can|could|would|will) you (?:please )?(?:grab|get|bring|pass|hand|give|buy) (?:me |us |him |her )?(?:one|two|three|four|five|a couple|some|\\d)(?: more)? of (?:those|these|them)\\b.*$")],B.a6("F<d8>")))
w($,"eGk","dyX",()=>B.c([A.B("^\\W*(?:but |and )?no [a-z]+ (?:this time|today|though|included)\\W*$"),A.B("^\\W*(?:and\\W+)?(?:(?:runs|goes)\\W+)?(?:until|till) (?:(?:i|we) (?:cancel|stop|quit|end|say)(?: (?:it|that|so|otherwise))?|further notice|whenever)\\W*$"),A.B("^\\W*(?:(?:ok|okay|yes|yeah|yep|alright|right|so|now|please|and|then)\\W+)*(?:book|save|log|submit|enter|store|record) (?:it|that|this|them|those|all of (?:it|them)|everything)(?: (?:please|now|all|down|like that))*\\W*$"),A.B("\\b(?:phone|doorbell|bell|alarm|baby|dog)(?:'s| is) (?:ringing|crying|barking|going off)\\b(?!.*\\d)"),A.B("^\\W*(?:(?:and|but|oh|well)\\W+)*(?:it's|it is|today is|today's) (?:only|already|just|still) (?:mon|tues|wednes|thurs|fri|satur|sun)day\\W*$"),A.B("^\\W*(?:(?:the|about|that|and|it was|roughly|exactly)\\W+)*same as (?:last (?:week|month|time|year)|yesterday|always|usual|ever|every (?:week|month|time))\\W*$"),A.B("^\\W*(?:(?:it was|somewhere|something)\\W+)*between (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) and (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"),A.B("^\\W*(?:(?:i'm|i am|but)\\W+)*not (?:quite |really |entirely )?sure (?:if|whether|about)? ?(?:it was |it's )?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) or (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"),A.B("^\\W*(?:that|it|this)(?: was|\\x27s) (?:right |just |shortly )?(?:before|after) (?:the |my )?[a-z]+\\W*$"),A.B("^\\W*(?:(?:no|oh|and|but)\\W+)*(?:that|it|this)(?: was|\\x27s| is) (?:already )?(?:with|including|incl) (?:the |my )?[a-z]+(?: already| included)?\\W*$")],B.a6("F<d8>")))
w($,"eHk","dzT",()=>A.B("^\\W*(?:(?:no|oh|and|but)\\W+)*(?:that|it|this)(?: was|'s| is) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:with|including) (?:the |my )?[a-z]+\\W*$"))
w($,"eIa","dAE",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:only|just|rather|actually|make it|make that) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eIv","dAZ",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:plus|add|another|and another)(?: another)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: more)?\\W*$"))
w($,"eJE","dC5",()=>A.B("^\\W*(?:(?:oh|and|but|so)\\W+)*(?:we're|we were|we are|there were) (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?\\W*$"))
w($,"eIn","dAR",()=>A.B("\\b(?:each|per|a head|apiece)\\b"))
w($,"eH2","dzC",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i |we )?(?:told (?:him|her|them) to )?keep the change[\\s,]+|(?:i |we )?gave (?:him|her|them|the driver|the waiter|the waitress) )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eHP","dAl",()=>A.B("^\\W*(?:(?:oh|and|but|please|actually)\\W+)*(?:no|without(?: a| any)?|forget|never ?mind|remove|take out|delete|drop|clear) (?:the |a |any )?category\\W*$|^\\W*uncategori[sz]ed\\W*$"))
w($,"eFX","dyz",()=>A.B("^\\W*(?:and )?([a-z][a-z ]*? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:is |goes )?(?:also|too) )?(?:(?:in|into|under|to) )?(?:the )?([a-z]+)(?: too| as well| also)?\\W*$"))
w($,"eHB","dA7",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:merge|combine|join|add up|put together) (?:the )?([a-z]+) (?:and|with) (?:the )?([a-z]+)(?: together| into one)?\\W*$"))
w($,"eJm","dBO",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:double (?:the )?([a-z]+)|([a-z]+) (?:times two|twice|was double))\\W*$"))
w($,"eIC","dB5",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:rename|call|relabel) (?:the )?([a-z]+)(?: to| as|) ([a-z][a-z ']*?)(?: instead)?\\W*$"))
w($,"eJx","dBZ",()=>A.B("^\\W*(?:was|is|did|were) (?:the |my )?([a-z]+) (?:really |cost )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eJQ","dCh",()=>A.B("\\b(?:one|a|an extra|1) (?:zero|nought|oh)s? too (?:many|much)\\b|\\b(?:drop|remove|delete|minus) (?:a|one|the last) zero\\b|\\bextra zero\\b"))
w($,"eJP","dCg",()=>A.B("\\b(?:one|a|1) (?:zero|nought)s? (?:too few|short|missing)\\b|\\b(?:add|missing|forgot|missed) (?:a|one|another) zero\\b|\\ba zero is missing\\b"))
w($,"eJI","dC9",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:went|did (?:it|that)|bought (?:it|that)|was there) twice(?:[\\s,]+(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) each(?: time)?)?\\W*$"))
w($,"eJM","dCd",()=>A.B("^\\W*(?:(?:and|so|but|oh)\\W+)*with (?:the |my |our |all )?[a-z][a-z ]*?[\\s,]+(?:it was |it's |that's )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eIX","dBp",()=>A.B("^\\W*(?:(?:and|oh)\\W+)*so ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for (?:both|all|the two|the three|everyone|us)|in total|altogether|total)\\b[a-z ]*\\W*$"))
w($,"eJ6","dBz",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:at|for|it was|that is|that's) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:each|apiece|per (?:night|day|person|piece)|a (?:night|day|piece))\\W*$"))
w($,"eHe","dzN",()=>A.B("\\b(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z]+\\W*$"))
w($,"eIY","dBq",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:that's|that is|that was|makes|only|just) )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for me|(?:is|was) mine|for my part)\\W*$"))
w($,"eH0","d_v",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:returned|took back|sent back|brought back) (?:the |my )([a-z]+)(?: (?:again|already|though))?\\W*$"))
w($,"eGW","dzw",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was|is|were) for (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: people| of us)?\\W*$"))
w($,"eGv","dz7",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was|were) (?:the day before|a day earlier)\\W*$"))
w($,"eHK","dAg",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:was|is) (?:wrong|not right|incorrect|a mistake)[\\s,]+(?:it (?:was|is) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eJ8","dBB",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it (?:was|is) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:instead of|not|rather than) (?:the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eJy","dC_",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:wasn't|was not|isn't|is not|wasnt) (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:(?:but|it was|it's|it is|that was)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eJj","dBL",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:tipped|left a tip of|gave a tip of) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for|at|on) (?:the )?([a-z]+)\\W*$"))
w($,"eJB","dC2",()=>A.B("^\\W*(?:(?:oh|no|wait|it's|its|it is|that's|they're|the|sorry)\\W+)*(?:other|wrong) way (?:a)?round\\W*$"))
w($,"eGD","dze",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i|we) (?:didn't|did not|never|didnt) (?:take|have|buy|get|go to|took|had|bought|got|went to|pay for|paid for) (?:an? |the |any )?([a-z]+)\\W*$"))
w($,"eGA","dzc",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:delete|remove|cancel) (?:the )?([a-z]+)(?: and| then)? ([a-z][a-z ]* (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eJD","dC4",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) ways\\W*$"))
w($,"eFU","dyw",()=>A.B("^\\W*(?:(?:and|so|put)\\W+)*(?:both|all|everything|all of (?:them|it)|they both|they all)(?: (?:go|goes|belong|belongs))? in(?:to)? (?:there|it|that(?: one)?)\\W*$"))
w($,"eHI","dAe",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was |is )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:instead of|not|rather than) (?:the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eHJ","dAf",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) plus ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:for )?(?:the )?tip)?\\W*$"))
w($,"eJa","dBD",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:was|is) (?:for )?(?:the )?([a-z]+)[\\s,]+(?:and )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:was|is) )?(?:for )?(?:the )?([a-z]+)\\W*$"))
w($,"eHG","dAc",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i|we) )?(?:mixed up|confused|swapped|switched|swap|switch) (?:the )?([a-z]+) (?:and|with) (?:the )?([a-z]+)\\W*$"))
w($,"eFY","dyA",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:please )?(?:change|set|correct|update|put) (?:the )?(?:amount|price|sum|total) to|(?:i )?(?:exchanged|swapped|traded) (?:it|them|that|those) for|(?:(?:it|that) )?(?:could|might|may) (?:be|have been)|i think(?: it was| it's)?|was it \\d\\S*[\\s,?]+(?:yeah|yes|no|yep)|did i say \\d\\S*[\\s,?]+(?:it was|i meant|it's)|(?:(?:i have |i've )?no idea|(?:i'm )?not (?:so |really |quite )?sure)[a-z' ]*[, ]+(?:let's )?(?:say|make it|call it)) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: ones?| pair)?(?:[\\s,]+(?:(?:i'm )?not sure|actually))?\\W*$"))
w($,"eJ5","dBy",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:that|it)(?:'s| is) (?:a|my) (?:(?:monthly|running) )?subscription\\W*$"))
w($,"eIc","dAG",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i mean(?:t)? |it was )?(?:the )?((?:gas|electric|electricity|water|power|phone|internet|heating) bill)\\W*$"))
w($,"eIF","d_C",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:there and back|return(?: ticket)?|round trip|both ways)[\\s,]+(?:it was |so |was |for |is )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eID","dB6",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?!(?:i|we|they)\\b)(?:my )?[a-z]+ (?:has )?(?:already )?(?:paid|gave|sent) me ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eIZ","dBr",()=>A.B("^\\W*(?:(?:and|but|that was|i had that|i did that)\\W+)*(two|three|four|five|six|[2-6]) times (?:this|last|a) (?:week|month)\\W*$"))
w($,"eIt","dAX",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it was|that was|those were|they were) (\\d|two|three|four|five|six) [a-z]+ (?:at|for) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: each)?\\W*$"))
w($,"eIz","dB2",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:please )?(?:put|book|add) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:in|into|under|to|on) (?:the )?([a-z]+)\\W*$"))
w($,"eJe","dBH",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:please )?(?:take|leave|kick) (?:the |my )?([a-z]+) out(?: again| of (?:it|that|there))?\\W*$"))
w($,"eHO","dAk",()=>A.B("^\\W*(?:no|nope|wait|rather)\\W+([a-z]+)\\W*$"))
w($,"eI8","dAC",()=>A.B("^\\W*(?:(?:and|but|oh)\\W+)*(?:that's|that is|that was|it's|it was)? ?(?:just |only )?one way[\\s,]+(?:so |and )?(?:times (?:two|2)|twice|both ways|double)\\W*$"))
w($,"eI5","dAz",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:one|another|another one) for (?:my )?[a-z]+[\\s,]+(?:for )?(?:the )?same(?: price| amount| again)?(?: too)?\\W*$"))
w($,"eIG","dB8",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?(?:ride|trip|way|journey|return) (?:back|home) (?:was|cost|is|came to) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eGP","dzq",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:it was delivered|delivery|shipping|(?:they|it) (?:charged|cost))[\\s,]+(?:for )?(?:me )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) extra\\W*$|^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:plus )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:extra |more )?for (?:the )?(?:delivery|shipping|postage)\\W*$"))
w($,"eIm","dAQ",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?first (?:payment|installment|instalment|part)(?: of (?:\\d|two|three|four|five|six|ten|twelve))?[\\s,]+(?:is |was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eFS","dyu",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )(?:only )?pay ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:a|per|every|each) month\\W*$"))
w($,"eG_","dyC",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:mum|mom|dad|grandma|grandpa|granny|nan|aunt [a-z]+|uncle [a-z]+|my (?:brother|sister|aunt|uncle|parents))) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eHp","dzY",()=>A.B("\\b(?:mum|mom|dad|grandma|grandpa|granny|nan|aunt [a-z]+|uncle [a-z]+|my (?:brother|sister|aunt|uncle|parents))\\b.*\\bgave me\\b|\\bfrom (?:mum|mom|dad|grandma|grandpa|granny|nan|aunt [a-z]+|uncle [a-z]+|my (?:brother|sister|aunt|uncle|parents))\\b"))
w($,"eGq","dz2",()=>A.B("^\\W*(?:(?:and|no|it was|that was)\\W+)*(?:\\d|two|three|four|five|six) ([a-z]+)(?: actually| in fact)?\\W*$"))
w($,"eG3","dyG",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:make (?:it|that|them) (?:one|just one)|as one)\\W*$"))
w($,"eH3","dzD",()=>A.B("^\\W*(?:(?:and|but|oh)\\W+)*(?:i'll|i will|we'll|i should|i might) get (?:that|it|this|some of (?:it|that)) back\\b[^\\d]*$"))
w($,"eIQ","dBi",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:scrap|cancel|delete|scratch) (?:that|it) ([a-z][a-z ]* (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eHd","d_w",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:that|it) (?:also )?(?:includes?|included|has|had) (?:the |a |an |some )?([a-z][a-z ]*?),? (?:which|that|and that) (?:was|is|cost) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eJi","d_D",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:those|these|they) (?:were|are) (?:all |both )?(?:from )?(yesterday|(?:(?:on|last) )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$"))
w($,"eG8","dyL",()=>A.B("^\\W*(?:(?:and|so|it was|that was)\\W+)*(?:(?:all|both|everything) (?:from|at) (?!(?:the|my|our) (?:card|account))[a-z][a-z ]*|(?:\\d|two|three|four|five|six) (?:bottles|cans|tickets|people|adults|liters|litres|gallons|packs|slices|bags|boxes)|(?:at|for) \\D?\\d\\S*(?: \\w+)? (?:a|per) (?:liter|litre|gallon|kilo|pound)|\\d+ (?:liters|litres|gallons)|(?:it is |it.s )?due (?:on )?the (?:first|last|fifteenth|\\d+\\w\\w))\\W*$"))
w($,"eG5","dyI",()=>A.B("^\\W*(?:(?:oh|no|nope|wait|sorry)\\W*)+$|^\\W*(?:(?:oh|no|wait)\\W+)*(?:undo(?: that| it)?|go back|change (?:it|that) back|leave it|as it was)\\W*$"))
w($,"eHs","dA0",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:take|knock) (?:off )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: off)? for (?:the |my )?(?:empties|empty |bottles?|cans?|deposit|coupon|voucher|discount)\\b.*$"))
w($,"eGR","d_u",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the |my )?(?:insurance|insurer|company|employer|boss|work|office) (?:(?:will|already|always) )?(?:pays?|paid|covers|covered|reimburse[sd]) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: of (?:it|that))?\\W*$"))
w($,"eJv","dBX",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:was|were|is) (?:free|on the house|for free|complimentary|included)\\W*$"))
w($,"eJf","dBI",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?water (?:was )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eJu","dBW",()=>A.B("^(?:electric|gas|heating|power|energy)"))
w($,"eFZ","dyB",()=>A.B("^(.*\\b(uber|lyft|taxi|cab|train|bus|flight|ferry)\\b[^\\d]*(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)),? and (?:the )?(?:way |ride |trip )?back(?: home)?(?: was| for)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eGU","dzu",()=>A.B("^\\W*(?:i )?(?:gave|sent) (?:my )?([a-z]+ )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:his|her|their) birthday\\W*$"))
w($,"eHX","d_A",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:(?:i|they|we) )?(?:(?:got|had|gave me|gave us|there was) )?(?:a )?(?:\\d+ ?(?:percent|%) (?:off|discount)|discount)[\\s,]+(?:so |now |it was |that makes |makes |paid )*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eG9","dyM",()=>A.B("\\b((?:electric(?:ity)?|heating|power|energy)(?: bill)? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)[\\s,]+(?:and |plus )?(?:the )?)water (?=(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eHT","dAo",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) (?:(?:was|were|is) (?:free|on the house|for free|complimentary|included|gone|out)|gone|away)\\W*$|^\\W*no ([a-z]+)\\W*$"))
w($,"eGO","dzp",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:except|besides|apart from) (?:the |for )?([a-z]+)[\\s,]+(?:it (?:was|is) all|everything (?:was|is)|all (?:was|were)|they (?:were|are) all) (.+?)\\W*$"))
w($,"eGS","dzs",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?first (?:one )?and (?:the )?last(?: one)? ((?:was|were) .+?)\\W*$"))
w($,"eJA","dC1",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:the )?([a-z]+) was (?:actually|really|in fact) (?:an? )?(?!(?:on|in|at|with|for|from|by|only|just|yesterday|today|last|free|cash|paypal|card)\\b)([a-z][a-z ]*?)\\W*$"))
w($,"eHV","dAq",()=>A.B("^\\W*(?:(?:oh|and|no)\\W+)*(?:the |make the )(?:note|text|description)(?: should)? (?:say|says|be|read|is) (.+?)\\W*$"))
w($,"eHf","dzO",()=>A.B("^\\W*((?:(?:to|from) )?[a-z][a-z' -]*?),? (?:i mean|i meant|that is)\\W*$"))
w($,"eIN","dBf",()=>A.B("^\\W*(?:and )?(?:the )?(?:same (?:(?:(?:on|for) )?(?:the )?way )?(?:back|home)|on the way (?:back|home))(?: again| too)?\\W*$"))
w($,"eGE","dzf",()=>A.B("^\\W*(?:(?:oh|no|wait|actually)\\W+)+(?:don't|do not)(?: do (?:that|it))?\\W*$"))
w($,"eIq","dAU",()=>A.B("^\\W*(?:(?:and|like|about)\\W+)*(\\d{1,2}) ?(?:percent|%)\\W*$"))
w($,"eI3","d_B",()=>A.B("^\\W*(?:(?:oh|and|but)\\W+)*(?:they|it|those|that)(?: were| was| is| are|\\x27s|\\x27re) (?:in|on|at) (?:the |a |my )?(?:sale|discount|offer|special)\\W*$"))
w($,"eHx","dA4",()=>A.B("^\\W*(?:(?:so|and|ok|okay)\\W+)*(?:that makes|that's|that is|makes|which makes) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:in total|altogether|together|total))?\\W*$"))
w($,"eFW","dyy",()=>A.B("^\\W*(?:everything|all) ((?:with|by|in|from) (?:my )?[a-z]+(?: (?:card|account))?)[, ]"))
w($,"eG2","dyF",()=>A.B("^\\W*and [a-z][a-z' ]* (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eId","dAH",()=>A.B("\\bthe other half\\W*$|\\bthe rest\\W*$"))
w($,"eHh","dzQ",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:in total|altogether|all together|total|the total)(?: (?:was|is|that is))? (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eG1","dyE",()=>A.B("^\\W*and (?:also )?(the (?:first|second|third|last|other)(?: one)?)\\W*$"))
w($,"eGB","d_t",()=>A.B("\\b(?:delete|remove|drop|scratch|cancel|get rid of)\\b"))
w($,"eJb","dBE",()=>A.B("^\\W*(?:(?:no|oh|please|wait|actually|sorry)\\W+)*(?:switch|swap|flip|reverse) (?:them|those|these|the two|both|it)(?: (?:around|round|over))?\\W*$"))
w($,"eGg","dyT",()=>A.B("^\\W*(?:(?:no|oh|please|actually|and|just)\\W+)*(?:call|name|label|rename) (?:it|that|this)(?: to)? (?!off\\b)([a-z][a-z' &-]*?)\\W*$"))
w($,"eGt","dz5",()=>A.B("^\\W*(?:(?:no|oh|and|actually|the)\\W+)*(?:date|day) (?:was|is|should be) (.+?)\\W*$"))
w($,"eGu","dz6",()=>A.B("^\\W*(?:(?:no|oh|and|actually|wait)\\W+)*(?:(?:that|it) was )?(?:the day before|a day earlier|one day earlier)(?: that)?\\W*$"))
w($,"eIu","dAY",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:plus|with|add) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for )?(?:shipping|postage|delivery|deposit|tax|vat|service|booking fee)\\W*$"))
w($,"eIi","dAM",()=>A.B("^\\W*(?:(?:and|but|oh)\\W+)*(?:i|we) (?:got|bought|took|had|have) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: (?:pairs|of (?:them|those|these)|packs|bottles|tickets|pieces|boxes|bags))? (?:at that price|for that price each|each|at that price each)\\W*$"))
w($,"eIg","dAK",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:paid|it was|that was|was|spent) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eI7","dAB",()=>A.B("^\\W*(?:(?:no|wait|actually|it's|that's|just|only|not monthly|but)\\W+)*(?:one time|once|one[ -]off|a one[ -]off|one time only)\\W*$"))
w($,"eH_","dzA",()=>A.B("^\\W*(?:(?:and|but)\\W+)*(?:from|starting|as of) (?:next (?:month|year|week)|(?:january|february|march|april|may|june|july|august|september|october|november|december))(?: on)?[\\s,]+(?:(?:it|it's|will|be|is|goes|up|to)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eH1","dzB",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:gave|handed|paid)(?: (?:him|her|them))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:(?:that was|that's|said|told (?:him|her|them)|it was) )?(?:fine(?: like that)?|okay|keep the change|(?:to )?keep the rest|the rest (?:was|is) (?:a |the )?tip)\\W*$"))
w($,"eJN","dCe",()=>A.B("^\\W*(?:(?:at|in|from) )?([^\\d]+?),? (?:i |we )(?:gave|paid with|paid) (?:(?:him|her|them) )?(?:a )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)|five|ten|twenty|fifty|hundred|fiver|tenner)(?: (?:bill|note|dollar bill|euro note|pound note))?[\\s,]+(?:and )?(?:i |we )?(?:got|received) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|in change|change)\\W*$"))
w($,"eHU","dAp",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*(?:i |we )?(?:gave|paid with|paid) (?:(?:him|her|them) )?(?:a )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)|five|ten|twenty|fifty|hundred|fiver|tenner)(?: (?:bill|note))?[\\s,]+(?:and )?(?:i |we )?(?:got|received) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|in change|change)\\W*$"))
w($,"eJ4","dBx",()=>A.B("^\\W*(?:(?:and|we|i)\\W+)*(?:stayed|were there|slept there|booked)(?: there)?(?: for)? (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:nights|days|weeks)\\W*$"))
w($,"eFT","dyv",()=>A.B("\\b(?:per|a|each) (?:night|day|week)\\W*$"))
w($,"eI4","dAy",()=>A.B("^\\W*(?:(?:oh|and|but|no|wait|so|also|hey|yes)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (tip|deposit|shipping|delivery|service|tax) (?:on top|extra|came on top|was added)\\W*$"))
w($,"eGn","dz_",()=>A.B("^\\W*(?:please |can you )?(?:combine|merge|join|sum up|add(?= .*\\b(?:up|together)\\b)|add up|lump) (?:(all|the|those|these)(?: (two|three|four))|(?:them|those|these)(?: all)?|both|all of (?:them|those|these)|it all|everything)(?: together| up)?\\W*$"))
w($,"eGy","dza",()=>A.B("\\b(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\b|\\bago\\b"))
w($,"eJ_","dBs",()=>A.B("^\\W*(?:(?:the|my|an?) )?([a-z][a-z' -]*?) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) sold\\W*$"))
w($,"eIb","dAF",()=>A.B("^\\W*(?:or|maybe|but|hm+)\\W*$"))
w($,"eFV","dyx",()=>A.B("^\\W*(?:(?:okay|so|now|these|this|the|all|my)\\W+)*(?:(?:expenses|spending|purchases|entries|stuff|things|everything|receipts|is|are)\\W+)*(?:for|from|of) ((?:last )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eHD","dA9",()=>A.B("^\\W*(?:please )?(?:create|make|add|set up|new|two new|(?:create|make|add) (?:two|three) new)\\W*$|\\b(?:and|categories)\\W*$|,\\s*$"))
w($,"eJ7","dBA",()=>A.B("[a-z].*(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eJt","dBV",()=>A.B("^\\W*(?:back|each|apiece|percent|%|less than|a head|per (?:head|person)|normally|of (?:it|that)|[a-z]+\\W*$)"))
w($,"eIe","dAI",()=>A.B("^(\\W*(?:(?:oh|and|so)\\W+)*(?!(?:i|we|you) )(?:my )?[a-z]+ (?:paid|gave|sent)) back (?:the |my )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?=\\W*$)"))
w($,"eH4","dzE",()=>A.B("^\\W*(?:i |we )?(?:returned|took back|sent back|brought back) (?:the |my |an? )?(?!(?:it|them|that|those)\\b)([a-z][a-z ]*?)[\\s,]+(?:and )?(?:got )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) back\\W*$"))
w($,"eJ2","dBv",()=>A.B("^\\W*(?:(?:i|we|please)\\W+)?(?:split (?:the|a|that) |half (?:of )?(?:the|that|a) )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ((?!.*\\bways\\b)[a-z][a-z ]*?)(?: (?:with|between) [a-z ]+| in half)?\\W*$"))
w($,"eGi","dyV",()=>A.B("\\bcash back(?=\\W+(?:of |was |for )?\\D?\\d)"))
w($,"eGH","dzi",()=>A.B("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?:my )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|both)(?: other)? (?:friends|people|guys|others|buddies|roommates|flatmates|colleagues|coworkers|persons|of (?:them|us|my friends)) (?:are |is |will |each |all |have )*(?:giv(?:e|ing)|gave|paid|pay|paying|sent|send|sending|ow(?:e|ing))(?: me)?(?: back)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))((?: (?:back|each|apiece|a head|per person))*)\\W*$"))
w($,"eGJ","dzk",()=>A.B("^(.*?[a-z].*?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?:my )?(?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|both|some|the|two|three|four|five|six|seven|eight)(?: other)? )?(?:friends|people|guys|others|buddies|roommates|flatmates|colleagues|coworkers|persons|of (?:them|us|my friends)) (?:are |is |will |each |all |have )*(?:giv(?:e|ing)|gave|paid|pay|paying|sent|send|sending|ow(?:e|ing)) me(?: back)?\\W*$"))
w($,"eHL","dAh",()=>A.B("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?([a-z]+(?:, [a-z]+)*,? and [a-z]+) (?:each|both) (?:gave|give|paid|pay|sent|owe|are giving)(?: me)?(?: back)? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eIS","dBk",()=>A.B("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|i|we|then)\\W+)*(?:sent|returned|took|brought|gave) (?:back )?(?:((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:worth )?of (?:it|that))?(?: back)?|(?:one thing|something|one item|one of them|an item|part of it)(?: back)? (?:for|worth) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?)\\W*$"))
w($,"eH8","dzI",()=>A.B("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?!(?:i|we) )(?:my )?[a-z]+ (?:is |will )?(?:pays?|gives?|paid|gave|paying|giving) me (?:back )?half(?: back)?(?: of (?:it|that))?\\W*$"))
w($,"eGl","dyY",()=>A.B("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?!(?:i|we|everyone|everybody|person) )(?:my )?[a-z]+ (?:chips in|chipped in|threw in|is chipping in|contributed|contributes|puts in|put in|throws in) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eGN","dzo",()=>A.B("^(.*?[a-z].*?)((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:everyone|everybody|each of us|we each|each person|we all) (?:put in|paid|pays|chipped in|threw in|puts in) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: each)?\\W*$"))
w($,"eGm","dyZ",()=>A.B("^\\W*(?:(?:and|no|please|actually|you can|just)\\W+)*(?:toss|chuck|ditch|throw|kick|scrap|lose|bin)(?: out| away)? (?:the )?([a-z][a-z ]*?)(?: out| away)?(?: please)?\\W*$"))
w($,"eIR","dBj",()=>A.B("^\\W*(?:(?:okay|ok|no|let's|let me|please|wait|i want to|can we|sorry)\\W+)*(?:start|begin|do it)(?: (?:all|it all))?(?: (?:over|again))? (?:from (?:scratch|the (?:beginning|start|top))|over(?: again)?)\\W*$"))
w($,"eIH","dB9",()=>A.B("^(\\W*(?:(?:oh|and|but|no|nope|wait|sorry|so|actually|only|just|rather|make|made|it|it's|its|that|that's|was|is|were|i|meant|mean|think|paid|got|to|change|should|be|more|like|about)\\W+)*\\D?)(\\d{3,4})(?= (?:this|in the end|after all|now|instead|not)\\b|\\W*$)"))
w($,"eJp","dBR",()=>A.B("^\\W*(?:i )?(?:got )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from ((?:my )?(?:mom|mum|dad|mother|father|grandma|grandpa|granny|gran|nana|nan|grandad|granddad|aunt|auntie|uncle|sister|brother|godmother|godfather)),? and ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from ((?:my )?(?:mom|mum|dad|mother|father|grandma|grandpa|granny|gran|nana|nan|grandad|granddad|aunt|auntie|uncle|sister|brother|godmother|godfather))\\W*$"))
w($,"eJs","dBU",()=>A.B("^\\W*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from ([a-z]+(?: (?!and )[a-z]+)?),? and ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) from (?!it\\b|that\\b|the\\b|my\\b)([a-z]+(?: [a-z]+)?)\\W*$"))
w($,"eHN","dAj",()=>A.B("^(.*[a-z]\\W+(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ((?:and )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) nights at (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))"))
w($,"eHv","d_x",()=>A.B("\\b(?:hotel|motel|hostel|airbnb|apartment|cabin|resort|room|camping|campsite|inn|lodge|b&b)\\b"))
w($,"eIE","dB7",()=>A.B("^\\W*(?:an? )?returns? (?:from|at|to) ([a-z][a-z'\u2019& ]*?),? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eJk","dBM",()=>A.B("^\\W*(?:i |we )?(?:returned|(?:took|brought|sent) back) (?:a|an|the|my) [a-z]+(?: [a-z]+)? to ([a-z][a-z'\u2019& ]*?)[\\s,]+(?:and )?(?:i )?got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: back)?\\W*$"))
w($,"eII","dBa",()=>A.B("^\\W*(?:i |we )?rounded (?:the |my )?(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) ([a-z][a-z ]*?) up to ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eGe","dyR",()=>A.B("^\\W*(?:i |we )?(?:returned|took back|sent back|brought back) (?:a|an|my) ([a-z]+(?: [a-z]+)?) for ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eGZ","dzz",()=>A.B("^\\W*(?:(?:and|also|then|oh|so)\\W+)*((?:my )?(?:mom|mum|dad|mother|father|parents|grandma|grandpa|granny|gran|nana|nan|grandad|granddad|grandparents)) gave me ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eH6","dzG",()=>A.B("\\b(tour guide|bellhop|bellboy|porter|valet|(?:taxi |cab |delivery )?driver|delivery guy|housekeeping|housekeeper|concierge)(?:.s)? tip\\b(?= \\D?\\d)"))
w($,"eIj","dAN",()=>A.B("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|so)\\W+)*(?:(?:we were|there were|split between) (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us)?[\\s,]+(?:(?:so|that's|makes)\\W+)*|my (?:half|third|quarter|share|part|bit)(?: (?:is|was|came to|comes to))? )((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:each|apiece|per person))?\\W*$"))
w($,"eI9","dAD",()=>A.B("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|so)\\W+)*i (?:only|just) (?:covered|paid|put in|chipped in|paid for) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:of it|of that))?\\W*$"))
w($,"eGG","dzh",()=>A.B("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: for (?:the )?(?:two|both) of us)?[\\s,]+(?:(?:and|but|so)\\W+)*(?:we )?(?:went|going|go) (?:dutch|halves|fifty fifty|50 50|50/50)\\W*$"))
w($,"eIV","dBn",()=>A.B("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:we )?(?:shared|split) (?:by|among|amongst) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us)?\\W*$"))
w($,"eIp","dAT",()=>A.B("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but|with|at|minus|i|got|a|an)\\W+)*(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) (?:off|discount|reduction)\\W*$"))
w($,"eIr","dAV",()=>A.B("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|with|plus|a|an)\\W+)+(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) tip\\W*$"))
w($,"eGh","dyU",()=>A.B("^\\W*(?:i |we )?used (?:a |my |the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:gift card|voucher|coupon) (?:on|for) (?:a |the )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:at|for|of) ([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eHc","dzM",()=>A.B("^\\W*(?:i |we )?(?:handed over|handed|paid|gave) (?:a )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for|at) (?:the )?([a-z][a-z'\u2019& -]*?)[\\s,]+(?:and )?(?:i )?got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|change|in change)\\W*$"))
w($,"eIh","dAL",()=>A.B("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:and )?(?:i )?paid with (?:a |an )?(tenner|fiver|twenty|fifty|hundred|(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:note|bill))?\\W*$"))
w($,"eIT","dBl",()=>A.B("^\\W*(?:just |only )?my (?:share|part|portion|bit) (?:of|for) (?:the |our )?([a-z][a-z ]*?)[\\s,]+(?:(?:was|is|came to)\\W+)?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eH5","dzF",()=>A.B("^\\W*(?:(?:and|also|then|i|we)\\W+)*(?:gave|paid with|paid)(?: (?:them|a))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|i|but)\\W+)*got ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:back|change|in change) (?:at|from|in) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eGj","dyW",()=>A.B("^\\W*(?:i |we )?gave (?:the |him |her |them )?(?:cashier|guy|lady|waiter|driver)?\\W*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:the )?([a-z][a-z'\u2019& -]*?)[\\s,]+(?:and )?got back ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eIO","dBg",()=>A.B("^\\W*(?:i |we )?saved (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) on (?:the |a |my )?([a-z][a-z ]*?)[\\s,]+(?:(?:and|so|i|only|just)\\W+)*paid ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"))
w($,"eHa","dzK",()=>A.B("^\\W*(?:i |we )?(?:returned|sent back) (?:half|some|part|most) (?:of )?(?:the|my) order[\\s,]+(?:and )?(?:got )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) back from ([a-z][a-z'\u2019& ]*?)\\W*$"))
w($,"eIk","dAO",()=>{var v,u,t,s,r,q,p,o,n="half",m=B.c([],x.l)
for(v=["^\\W*(?:(?:and|the|our|my|a|an|then|also|so|i|we|paid|bought)\\W+)*(?<n>[a-z][a-z'\u2019& -]*?)(?: (?:was|were|is|are|for|cost|costs|came to|originally|was originally))? (?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))","^\\W*(?:(?:and|i|we|paid|spent|then|also|so)\\W+)*(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:(?:for|on|at) )?(?:(?:the|a|an|my|our) )?(?<n>[a-z][a-z'\u2019& -]*?)"],u=v.length,t=0;t<u;++t)for(s=[D.e5s,D.emX,D.eg2,D.e82,D.e3x,D.e5A,D.eb_,D.es3,D.efZ,D.eiI,D.et3,D.ei_,D.ef0,D.e7F,D.ehF,D.ef5,D.ecf,D.dYI,D.e6X,D.ejn],r=s.length,q=v[t]+"[\\s,]+(?:(?:and|but|so)\\W+)*",p=0;p<r;++p){o=s[p]
m.push(new B.d(A.B(q+o.a+"\\W*$"),o.b))}m.push(new B.d(A.B("^\\W*(?:the |a |my )?(?<n>[a-z][a-z ]*?) (?:was |is )?(?:originally|normally|usually) (?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:but|and|i|we|now|only|just|got it)\\W+)*(?:paid|for|got it for) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),"part"))
m.push(new B.d(A.B("^\\W*(?:i paid |paid )?half (?:of )?(?:the )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for|on) (?:the )?(?<n>[a-z][a-z ]*?)\\W*$"),n))
m.push(new B.d(A.B("^\\W*(?:the )?(?<k>\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) of us (?:had|shared|got|split) (?:the |a )?(?<n>[a-z][a-z ]*?) (?:for )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?:[\\s,]+(?:and )?(?:we )?split(?: it)?(?: evenly| equally)?)?\\W*$"),"div"))
m.push(new B.d(A.B("^\\W*(?:my )?[a-z]+ paid (?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:the |a )?(?<n>[a-z][a-z ]*?)[\\s,]+(?:(?:and|so|but)\\W+)*i owe (?:him|her|them) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))\\W*$"),"part"))
m.push(new B.d(A.B("^\\W*(?:i |we )?(?:went|going|go) (?:halves|dutch|fifty fifty|50 50) on (?:a |the |that )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?<n>[a-z][a-z ]*?)\\W*$"),n))
m.push(new B.d(A.B("^\\W*(?:my )?[a-z]+ (?:covered|paid|pays|covers|is paying) half (?:of )?(?:the |a |that )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for (?:the )?)?(?<n>[a-z][a-z ]*?)\\W*$"),n))
m.push(new B.d(A.B("^\\W*(?:my )?[a-z]+ and (?:i|me) (?:split|halved|shared) (?:the )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for (?:the |a )?)?(?<n>[a-z][a-z ]*?)\\W*$"),n))
m.push(new B.d(A.B("^\\W*(?:(?:i|we|the|a|my)\\W+)?(?:got|(?:coupon|voucher|discount|app|code) (?:took|saved me|knocked)) (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) off (?:of )?(?:the |my |a |our )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?<n>[a-z][a-z ]*?)\\W*$"),"minus"))
m.push(new B.d(A.B("^\\W*(?:i |we )?(?:gave|handed over|paid)(?: with)? (?<v>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:a |the )?(?<s>(?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?<n>[a-z][a-z ]*?)\\W*$"),"note"))
return m})
w($,"eJ3","dBw",()=>A.B("^\\W*(?:(?:i|we)\\W+)?split (?:a|the|that|our) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ([a-z][a-z ]*?) (\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) ways\\W*$"))
w($,"eGV","dzv",()=>A.B("^\\W*(?:i |we )?(?:shared|split) (?:a|an|the) ([a-z][a-z ]*?)(?: with [a-z]+)? (?:for )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:so|and|that is|that's)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for me|each|for my part)\\W*$"))
w($,"eHb","dzL",()=>A.B("^\\W*(?:(?:my )?[a-z]+ and (?:i|me) |we |i )?(?:halved|split|shared) the ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) for (?:the |a |an )?([a-z][a-z ]*?)\\W*$"))
w($,"eIf","dAJ",()=>A.B("^\\W*(?:the |a |our )?([a-z][a-z ]*?) (?:(?:was|is|came to|cost) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*(?:i|my part was|i only) (?:paid |covered |only paid )?(?:a |one )?(half|third|quarter|fifth)(?: of (?:it|that))?\\W*$"))
w($,"eI1","dAw",()=>A.B("^\\W*(?:(?:i )?got )?(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) off (?:a |an |the |my )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) ([a-z][a-z ]*?)\\W*$"))
w($,"eI2","dAx",()=>A.B("^\\W*(?:(?:i )?got )?(\\d{1,2}|ten|fifteen|twenty|thirty|forty|fifty) ?(?:percent|%) off (?:a |an |the |my )?([a-z][a-z ]*?)[\\s,]+(?=.*(?:was|normally|originally|usually|before|full price))(?:(?:was|normally|originally|usually)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: (?:normally|originally|usually|before|full price))?\\W*$"))
w($,"eHZ","dAt",()=>A.B("^\\W*(?:i |we )?(?:paid|spent) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for|on) (?:the )?([a-z][a-z ]*?)[\\s,]+(?:and )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:it|that|which) (?:was |is )?for (?:my )?[a-z]+(?:,? (?:who|they|he|she)(?:'ll| will)? .*pay.* back)\\W*$"))
w($,"eHg","dzP",()=>A.B("(?<=\\bfound .*) (?:in|inside) (?:my|the|an?) (?:old )?(?:jeans|pants|trousers|pocket|coat(?: pocket)?|jacket(?: pocket)?|bag|purse)\\b"))
w($,"eJr","dBT",()=>A.B("(\\b[a-z]+ (?:with|by|in|on) (?:paypal|card|cash|credit|debit)) ((?:and )?(?:the )?[a-z]+ (?:(?:with|by|in|on) )?(?:paypal|card|cash|credit|debit)\\W*$)"))
w($,"eJc","dBF",()=>A.B("\\b(?:take ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) out (?:of|from) |(?:take|took|taking) out ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:from|of) )(?=(?:my |the |our )?(?:savings?|cash|account|checking|paypal|pot|piggy)\\b)"))
w($,"eGb","dyO",()=>A.B("(?<!pair of )\\bboots (?:(?:for (?:my |the )(?:kids?|son|daughter|boys?|girls?) |was |for )?)(?:(?:was|were|for|reduced from) )?((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))|((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) (?:for |on )?(?:the |my |new )*boots\\b"))
w($,"eHt","dA1",()=>A.B("(?<=\\d\\S*)[\\s,]+(?:that's|that is|which is|so) (?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?) (?:less|more|cheaper) than (?:usual|normal|normally|before|last (?:time|week|month|year))\\b"))
w($,"eGL","dzm",()=>A.B("^\\W*(?:i )?((?:babysat|dog sat|house sat|tutored|mowed|cleaned|helped|walked)\\b[a-z ]*?)[\\s,]+(?:and )?(?:got|earned|made|they gave me|they paid me) ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))(?: for (?:it|that))?\\W*$"))
w($,"eJn","dBP",()=>A.B("^(\\W*[a-z]+ (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)) ((?:and )?[a-z]+ (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*)$"))
w($,"eHC","dA8",()=>A.B("\\b(?:i |we )?(?:met|meeting|meet|saw|collected) (?:up with |with )?(?:my )?[a-z]+(?: and [a-z]+)? at \\d{1,2}(?::\\d\\d)?(?: ?[ap]\\.?m\\.?)?[\\s,]+(?:and )?(?=[a-z].*\\d)"))
w($,"eG6","dyJ",()=>A.B("^\\W*(?:(?:and|also|then|oh)\\W+)*(won|found|earned|received|inherited) (?=\\D?\\d)"))
w($,"eGa","dyN",()=>A.B("\\bblack friday(?: (?:deal|sale|offer))?,?"))
w($,"eI_","dAu",()=>A.B("^\\W*(?:(?:i|we|and|the|then|also|so)\\W+)*([a-z][a-z'\u2019& -]*?)(?: (?:was|is|for|cost|costs))? ((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?))[\\s,]+(?:(?:and|but)\\W+)*((?:[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?)) of (?:that|it|those|which) (?:is|was|were|are) ([a-z]+)['\u2019]?s\\W*$"))
w($,"eK0","dCr",()=>A.B("^\\W*(?:(?:and|so|hi|hello|excuse me|sorry)\\W+)*(?:(?:do|did|would|have|are) you|can i|could i|shall i|should i|do we|anything else)\\b(?!.*\\b(?:add|put|book|delete|remove|change|make|split|undo|move|create|note|write|jot|enter|log|record|track)\\b)[^\\d]*$"))
w($,"eLx","d_M",()=>A.B("^\\W*(?:(?:and|but|so|oh)\\W+)*(?:(?:then|after that|afterwards|after|later(?: on)?|next)\\W+(?:(?:i|we)(?:'d|'ve| have| had)?(?: also)? )|(?:i|we)(?: also| then) |(?:i|we) (?=.*\\b(?:too|as well)\\W*$))(?:(?:went|was|were|popped|stopped|headed|drove)(?: over| off| in| out)? (?:to|at|in|by|into)|bought|got|needed|had(?: to pay for)?|paid(?: for)?|ordered|picked up) (?:(?:the|a|an|some|my|our) )?([a-z][a-z'\u2019& -]*?)(?: too| as well)?\\W*$"))
w($,"eKB","dCZ",()=>A.B("^\\W*(?:(?:and|oh|also|then)\\W+)*(?:something|(?:one|another)(?: more)?(?: one| thing)?)(?: else)? (?:from|on|for) (yesterday|today|(?:last |on )?[a-z]+day|the day before yesterday)\\W*$"))
w($,"eKS","d_H",()=>A.B("^\\W*(?:(?:and|it|it's|that's|is|goes|out|comes|that|every time)\\W+)*((?:every|each|a|per) (?:month|week|year|quarter)|monthly|weekly|yearly|annually|quarterly)\\W*$"))
w($,"eKI","d_G",()=>A.B("\\d(?!\\d*(?:st|nd|rd|th)\\b)"))
w($,"eKk","cQt",()=>A.B("^\\W*(?:no|nope|sorry|wait|i mean)\\W+(.+)$"))
w($,"eLD","dDS",()=>A.B("^\\W*(?:no|nope|sorry|wait|undo|keep)\\b"))
w($,"eKh","dCH",()=>A.B("^\\W*(?:(?:okay|ok|so|yeah|and)\\W+)*(?:that's|that was|that is) (?:it|all|everything)\\W*$"))
w($,"eKW","dDh",()=>A.B("^\\W*(?:(?:oh|ah|no|wait|actually|and|yes|sorry)\\W+)*(?:one|something) (?:more|else)(?: thing)?\\W*$"))
w($,"eLm","dDF",()=>A.B("^\\W*(?:and )?(the (?:last|first) (?:two|three|2|3)(?: ones)?|all of (?:them|those|these)|all three|all four|(?:all|everything)(?: of (?:them|it))? (?:except|but|apart from|besides)(?: for)? (?:(?:the|my) )?[a-z][^\\d]*?)\\W*$"))
w($,"eLF","dDU",()=>A.B("\\b(?:was|were|is|are|delete|remove|gone|in|with|by|cash|cancel|yesterday|today)\\b"))
w($,"eKr","d_F",()=>A.B("^\\W*(?:please )?(?:delete|remove|cancel|gone|away|out|get rid of|can go|should go|scrap|drop)(?: (?:them|those|it|that))?(?: please)?\\W*$"))
w($,"eJS","dCj",()=>A.B("^\\W*(?:was|were|are|is|in|with|from|by|on|cash|card|paypal|yesterday|today|half)\\b"))
w($,"eL7","dDr",()=>A.B("^\\W*(?:(?:that was|that is|it was) )?(?:per|a|each) (?:person|head)\\W*$"))
w($,"eKy","dCW",()=>A.B("^\\W*(?:(?:and|there|we|it|was|were|are|for|the)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people| persons| friends)?\\W*$"))
w($,"eKi","dCI",()=>A.B("^\\W*for (?:the )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: of us| people)?\\W*$"))
w($,"eKJ","dD5",()=>A.B("^\\W*(?:(?:please|can you|i want to|let's|i)\\W+)*(move|moved|transfer|transferred|shift|shifted)(?: ([$\xa3\u20ac]?\\d[\\d.,]*)(?: (?:dollars?|bucks|quid|pounds?|euros?))?)?\\W*$"))
w($,"eLk","dDD",()=>A.B("^\\W*((?:(?:no|sorry|wait|actually|not|i mean)\\W+)*)(?:(from|to|into|onto) (?:(?:the|my|our) )?([a-z][a-z ]*?)|([$\xa3\u20ac]?\\d[\\d.,]*)(?: (?:dollars?|bucks|quid|pounds?|euros?))?)\\W*$"))
w($,"eKD","dD0",()=>A.B("^\\W*(?:(?:and|but|oh|then|so|also|still|there was)\\W+)*(?:(?:(?:i|we)(?:'d|'ve)? )?(?:(?:still|also|even|just) )?(?:had|have|used|redeemed|got|with|there was|they gave (?:me|us)|gave (?:me|us)) (?:still )?(?:(?:a|an|my|some|the) )?(?:[a-z]+ )?(?:voucher|coupon|discount|cash ?back|points|refund)(?: (?:left|for (?:it|that)))?|(?:(?:i|we)(?:'d|'ve)? )?(?:used|redeemed|paid part with) (?:(?:a|an|my) )?gift card|(?:(?:i|we)(?: also)? )?(?:gave|took|brought|sent) (?:something|one thing|one|some of it) back|(?:(?:i|we)(?: also)? )?(?:returned|took back|gave back|sent back|brought back) (?:something|one thing|one|some of it)|(?:one |the |a |an |my )?[a-z][a-z' -]*? (?:is|are|was|were|went|goes|has to go|will go|have to go)(?: going| sent)? back|(?:(?:i'm|i am|we're|i'll|i|we) )?(?:returning|returned|return|sent back|sending back|took back|taking back) (?:one|the|a|an|my|some) [a-z][a-z' -]*?|(?:(?:i|we) )?(?:took|sent|brought|gave) (?:one|the|a|an|my) [a-z][a-z' -]*? back|(?!(?:i|we|they|it|that) )(?:my )?[a-z]+ (?:gave|gives|is giving|owes|sent|is paying|paid) (?:me|us)(?: back)?|(?:a |the )?(?:discount|deduction)|(?:minus|less) (?:the |a )?(?:deposit|voucher|coupon|discount))(?:\\W+(?:(?:for|of|was|it was|about|worth|minus)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?|\\W+(?:of|for|was))?\\W*$"))
w($,"eKY","d_I",()=>A.B("^\\W*(?:the )?((?:second to last|second last|last|first|second|third|top|bottom)(?: one)?|one before last)\\W*$"))
w($,"eLy","dDO",()=>A.B("^\\W*(?:(?:no|but|oh)\\W+)*(?:the )?(last|first|second|third) (?:amount|price|sum|number) (?:is|was) (?:too (?:high|low|much|little)|wrong|off|not right)\\W*$"))
w($,"eK4","dCv",()=>A.B("^\\W*(?:please )?(increase|raise|reduce|lower|decrease)(?: (?:the )?([a-z][a-z'\u2019& -]*?))? by ([$\xa3\u20ac]?\\d[\\d.,]*)( cents?| pence)?(?: ?(?:dollars?|pounds?|euros?))?\\W*$"))
w($,"eKw","dCU",()=>A.B("^\\W*half ([a-z][a-z ]*?),? (?:and )?half ([a-z][a-z ]*?)\\W*$"))
w($,"eLd","dDx",()=>A.B("^\\W*(?:(?:please|add|create|a|the|make|set up)\\W+)*(?:new )?(?:(?:recurring|fixed|regular|monthly) (?:payment|cost|expense|one|entry|booking)|standing order|direct debit)\\W*$"))
w($,"eKf","dCF",()=>A.B("\\d.* (?:each|per person|per head|a head|a person|each person|apiece)\\W*$"))
w($,"eLI","dDX",()=>A.B("^\\W*(?:please )?(?:(?:delete|remove|clear) (?:everything|all|all of (?:it|them))|(?:everything|all) (?:gone|away))\\W*$"))
w($,"eK2","dCt",()=>A.B("^\\W*(?:(?:just|but|only|except|apart from|keep|not)\\W+)+(?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eKL","dD7",()=>A.B("^\\W*(?!(?:and|then|also) )[a-z][a-z' ]*? [$\xa3\u20ac]?\\d[\\d.,]*\\W*$"))
w($,"eK8","dCz",()=>A.B("^\\W*(.+?) ((?:on )?(?:yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eLK","dDZ",()=>A.B("^\\W*(?:what|how much|where|when|let me|i think it|i don't)\\b[^\\d]*$"))
w($,"eKq","dCP",()=>A.B("\\b(?:presents?|gifts?|flowers|bouquet)\\b"))
w($,"eKg","dCG",()=>A.B("^(.*[a-z].*\\d.*?)[\\s,]+of (?:that|which|it) ([$\xa3\u20ac]?\\d[\\d.,]*)\\W*$"))
w($,"eKF","dD2",()=>A.B("^\\W*(?:(?:or|hm+|but|oh|wait)\\W+)*(?:wasn['\u2019]?t (?:it|that)|was(?:n['\u2019]?t)? (?:it|that)(?: not)?|(?:maybe|perhaps) (?:it was|that was)?|it (?:might|could|may)(?: also| well| even)* (?:have been|be)|(?:might|could|may)(?: also| well| even)* (?:have been|be)|could it (?:be|have been)) ?(?:more like )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: too| as well| also)?\\W*$"))
w($,"eLO","dE2",()=>A.B("^\\W*(?:(?:yes|yeah|yep|yup|right|correct|exactly)\\W+)+(?:(?:it was|that was|it is)\\W+)?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eLN","dE1",()=>A.B("^\\W*(?:(?:yes|yeah|yep|yup|right|correct|exactly|it was|it did|that's it|that's right)\\W*)+$"))
w($,"eKQ","dDc",()=>A.B("^\\W*(?:(?:no|nope|nah|not|actually|it's fine|it is fine|that's fine|it wasn't|leave it|it was right|was right|it's right|that's right|as it was|all good|never ?mind)\\W*)+$"))
w($,"eKx","dCV",()=>A.B("^\\W*(?:(?:and|i|we|so)\\W+)*(?:(?:gave|handed)(?: (?:them|him|her|over))?|paid with)(?: (?:a|an))? (?:([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?|(five|ten|twenty|fifty|hundred|fiver|tenner))(?: (?:bill|note))?\\W*$"))
w($,"eKs","dCQ",()=>A.B("\\b(?:back|change)\\b|^\\W*[$\xa3\u20ac]?\\d[\\d.,]*\\W*$"))
w($,"eLw","d_L",()=>A.B("^\\W*(?:(?:oh|no|actually|ah|wait|nah|just|please)\\W+)*(?:(?:leave|keep|put) (?:it|that|them|everything)(?: all)?(?: back)? (?:together|as one|whole|in one)|don['\u2019]?t split (?:it|that)(?: up)?|no split)\\W*$"))
w($,"eLa","dDu",()=>A.B("^\\W*(?:(?:no|please|can you)\\W+)*(put|move|book|change) (?:that|it)( (?:in|into|under|to) .+)$"))
w($,"eKX","dDi",()=>A.B("^\\W*(?:(?:and|oh|about|with|regarding|for|no|wait|i mean)\\W+)*(?:the |my )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eKz","dCX",()=>A.B("^\\W*(?:i|we) paid(?: (?:for )?(?:it|that|them|those))? (?=in|with|by|from|cash|yesterday|on)"))
w($,"eLi","dDB",()=>A.B("^\\W*(?:(?:i|we|i'm|i am|we're|we are|are|were|will|i'll|was|is|and)\\W+)*(?:splitting|split|sharing|share|shared)(?: (?:it|that|them|those|both|this))?(?: (?:with|between) [a-z ]+| in half| equally| half and half)\\W*$"))
w($,"eKl","dCK",()=>A.B("^\\W*(?:everything|all)(?: of (?:it|them))? (?:from|since|starting (?:with|from)) (?:the |my )?([a-z][a-z'\u2019& -]*?)(?: on| onwards?| down)\\W*$"))
w($,"eLJ","dDY",()=>A.B("\\bthe one (?:with|for|that was|that cost) (?:the )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"))
w($,"eKZ","dDj",()=>A.B("^\\W*(?:(?:and|but|oh)\\W+)*one of (?:them|those|these) ((?:was|were|is) .+?)\\W*$"))
w($,"eJX","dCo",()=>A.B("^\\W*and (?:(?:that|it) was )?((?:on )?(?:yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eKH","dD4",()=>A.B("^\\W*(?:please )?(?:make|merge|combine|join|turn|put) (?:those|these|the|them|all|both)(?: (two|three|of (?:them|those)))? (?:into |in |as )?(?:one|a single(?: one)?)(?: (?:entry|booking|purchase|thing))?\\W*$"))
w($,"eKo","dCN",()=>A.B("^\\W*(?:(?:i|we|and|so)\\W+)*(?:gave|paid with|handed over)(?: (?:them|him|her))?(?: a)? ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?:,| and| then)+(?: (?:i|we))?(?: (?:got|received))? ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:back|in change|change)(?: (?:at|from|in) (?:the )?([a-z].*?))?\\W*$"))
w($,"eK6","dCx",()=>A.B("^\\W*(?:(?:by|with|in)\\W+)?(?:card or cash|cash or card)\\W*$"))
w($,"eL_","dDk",()=>A.B("^\\W*(?:(?:by|with|in|the)\\W+)?card(?: please)?\\W*$"))
w($,"eJR","dCi",()=>A.B("^\\W*(?:(?:that's|that is|so|which is|it's|or|that was)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:a|per|each) (?:night|day|week|month|person|head|ticket|piece)\\W*$"))
w($,"eLE","dDT",()=>A.B("^\\W*up to ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eL9","dDt",()=>A.B("(?<=[a-z0-9])[\\s,.!]+(?:please|thanks|thank you|cheers)(?:[\\s,.!]+(?:please|thanks|thank you))*[\\s,.!]*$"))
w($,"eKT","dDe",()=>A.B("^\\W*(?:(?:okay|ok|alright|so|well)[\\s,.]+)+(?=[a-z]{3,}.*\\d)"))
w($,"eKM","dD8",()=>A.B("^\\W*([a-z][a-z'\u2019& -]*?) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eLq","dDJ",()=>A.B("^\\W*(?:(?:yes|yeah|yep|okay|ok|just|then|no)\\W+)*(?:(?:i'll|i will|we'll|let me|let's|i'd) )?(?:take|go with|use|put down|let's say|let's take|make it) (?:the )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: then)?\\W*$"))
w($,"eLG","dDV",()=>A.B("^\\W*(?:(?:and|oh|but|also)\\W+)*(?:(?:some|part) of (?:it|that) (?:was|were)|(?:that|it|this) (?:also )?(?:included|includes|had|contained)|there (?:was|were) (?:also )?(?=.*\\b(?:in|on) (?:there|it|that)\\b)) ?(?:(?:some|a|an|the|also) )*([a-z][a-z'\u2019& -]*?)(?: (?:in|on) (?:there|it|that))?(?: too| as well| also)?\\W*$"))
w($,"eLu","d_K",()=>A.B("\\b(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?:(?: times| x) (?=.*\\d)| [a-z]+s at (?=\\D?\\d))"))
w($,"eKP","dDb",()=>A.B("^\\W*(?:(?:no|sorry|wait|actually|i mean)\\W+)+(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: times)?\\W*$"))
w($,"eK3","dCu",()=>A.B("^\\W*(?:(?:everything|all)(?: of (?:it|them))? (?:except|but|apart from)|except|apart from)(?: for)? (?:the |my )?([a-z][a-z'\u2019& -]*?),? (?:(?:those|these|they|the others|the rest|everything|all of (?:it|them))(?: is| are| was| were|'re|'s)|is|are|was|were|goes in|goes under|belongs? in) (?:all )?(?:(?:in|under) )?([a-z][a-z ]*?)\\W*$"))
w($,"eK5","dCw",()=>A.B("\\b(?:\\d+|one|two|five|ten|fifteen|twenty) (?:more )?(?:minutes?|mins?|hours?|seconds?|degrees)\\b(?=.*\\b(?:left|until|till|then|more|to go|away|late|early|outside|ago)\\b)|^(?!\\W*(?:that|it)(?:'s| is| was)?\\b)[^\\d]*\\bin (?:\\d+|a|two|three|a few) (?:days?|weeks?|months?)\\b|\\b(?:in|for|another) \\d+ (?:more )?(?:minutes?|mins?|hours?|seconds?)\\b|\\b(?:\\d+|one|two|five|ten|fifteen|twenty) more (?:minutes?|mins?|hours?|seconds?)\\b|\\b(?:in|after|turn|left|right|straight)\\b.*\\b\\d+ (?:meters?|metres?|feet|yards?|blocks?|miles?|kilometers?|km)\\b|^\\W*(?:(?:he|she|it|they|tim|lisa) (?:turns|is turning)|channel) \\d+\\b|\\b(?:is|starts|leaves|opens|closes|ends) at \\d{1,2}\\W*$|\\b(?:first|second|third|fourth|ground) floor\\b|\\b(?:code|pin|password|number) is \\d+\\W*$|\\b(?:won|lost|win|lose|leading|losing|winning|score|it's|drew|playing)\\b.*\\b\\d+ (?:to|nil|all|zero|:|-) ?\\d*\\b|\\b(?:call|dial) (?:\\d{3}|\\d{2} \\d)\\W*$|\\b(?:ring|phone) (?:911|999|112|101|111)\\W*$|\\b\\d+ (?:percent|%) (?:battery|left)\\b"))
w($,"eLj","dDC",()=>A.B("\\bthe (?:(bigger|larger|higher|more expensive|pricier)|(smaller|lower|cheaper|less expensive))(?: one| amount| entry)?\\b(?! than)"))
w($,"eL5","dDp",()=>A.B("^\\W*(?!(?:i|we|they|that) )(?:(?:and|oh|but)\\W+)*(?:my )?[a-z]+ (?:paid|pays|is paying|covered|covers) (?:for )?(?:all|everything|both|the whole thing|the lot)(?: of (?:it|that|them|those))?\\W*$"))
w($,"eL4","dDo",()=>A.B("^\\W*(?:(?:and|so|another)\\W+)*(?:\\d|1[0-2]|one|two|three|four|five|six) (?!dollars|bucks|pounds|euros|cents|quid)(?:more )?(?:[a-z]+ )?[a-z]+s,? please\\W*$"))
w($,"eKp","dCO",()=>A.B("^\\W*(?:(?:i|we) )?(?:gave|paid(?: with| # with))\\b(?=.*#).*\\d.*\\bback\\b(?!.*[a-z].* #)"))
w($,"eLn","dDG",()=>B.c([A.B("(?:(?<![\\d.,])\\d|\\b(?:one|two|three|four|five|six|seven|eight|nine|eleven|twelve|[a-z]+teen)) # hundred\\b"),A.B("\\d # (?:a|per) head\\W*$"),A.B("^\\W*(?:i |we )?got ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # off (?:the|my|a|our) "),A.B("^\\W*(?:i |we )?gave ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # for (?:the|my|an?) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? [a-z]"),A.B("\\d # (?:divided |split )?between (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)\\W*$"),A.B("\\bgift card on ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # (?:at|for|in) "),A.B("\\bfound .* in # my "),A.B("\\d\\S* # (?:i )?(?:only kept|kept only) the "),A.B("^\\W*(?:i )?paid (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:payments|installments) # of "),A.B("\\bsplit .*\\d.* # (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) ways\\W*$"),A.B("\\b(?:shared|split) .*\\d.*\\d\\S* # for me\\W*$"),A.B("\\bfound (?:an? )?(?:\\D?\\d\\S*|tenner|fiver|twenty|fifty) # in (?:my|the|an?) "),A.B("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:movie|cinema|concert|theater|theatre) # tickets "),A.B("^\\W*(?:i )?won \\D?\\d\\S* # (?:on|in|at|from) "),A.B("^[^\\d]*[a-z] and [a-z]+ # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?,? (?:and )?[a-z]+ ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.B("\\bice # cream\\b|^\\W*paid # with \\d"),A.B("\\b\\d+ [a-z]+ and \\d+ # [a-z]+ for ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.B("\\bnew category # [a-z]+, [a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.B("\\bnew category [a-z]+, # [a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.B("\\b(?:first|second|third) class # ticket\\b"),A.B("([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:on|for|at) (?:an?|the|my) # [a-z][a-z ]*\\W*$"),A.B("\\b(?:to|from|into) (?:my |the )?savings # account\\b"),A.B("^\\W*(?:an? |the )?escape # room\\b|^\\W*(?:at )?five # guys\\b"),A.B("^\\W*(?:a |the )?new category # [a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.B("\\bfrom \\D?\\d\\S* (?:down )?to # \\D?\\d\\S*\\W*$"),A.B("\\bless than # (?:usual|normal|before)\\W*$"),A.B("\\bblack # friday\\b"),A.B("\\band (?:one|another|another one) # (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.B("\\band # (?:one|another|another one) (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.B("^\\W*(?:at )?five guys,? # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.B("^\\W*[a-z][a-z ]* # \\d+(?:\\.\\d+)? (?:thousand|grand|k)\\W*$"),A.B("^\\W*(?:1/2|half an?|an?|\\d) (?:pounds?|kilos?|pints?|gallons?|dozen)(?: of)? [a-z][a-z ]* # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.B("^\\W*(?:an? |the )?table for (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.B("\\b(?:originally|normally|usually|was|were) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?,? # (?:i |but )?(?:paid|now) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.B("\\b(?:reduced|down|marked down) from ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # to ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.B("[a-z] ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?,? # (?:and )?i(?: only)? (?:pay|paid|owe) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? of (?:it|that)\\W*$"),A.B("^\\W*size \\d+ # [a-z]"),A.B("\\b(?:piano|guitar|swimming|driving|riding|tennis|music) # lessons?\\b"),A.B("\\bschool # trip\\b|\\b(?:split|cut) in # half\\b|\\bhalf # of (?:it|that)\\b"),A.B("\\b(?:returned|sent|brought|took) .*\\bgot # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? back\\W*$"),A.B("\\blast (?:night|week|weekend)'?s # [a-z]"),A.B("^\\W*\\d{1,3} # [1-9]\\d (?:at |from )?(?!of\\b|for\\b|and\\b|dollars?\\b|bucks\\b|percent\\b|euros?\\b|pounds?\\b|cents?\\b|each\\b|minutes\\b|more\\b)[a-z][a-z ]*\\W*$"),A.B("\\bthe night # before last\\b|\\bthe night before # last\\b"),A.B("\\bthe day # before yesterday\\b|\\bthe day before # yesterday\\b"),A.B("\\b(?:a|\\d+|two|three) (?:days?|weeks?|months?) # ago\\b"),A.B("\\b(?:dog|cat|pet|bird|fish|baby) # (?:food|litter|toys?|treats)\\b"),A.B("^\\W*[a-z][a-z ]* # deposit ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.B("^\\W*[a-z]+ # [a-z]+ deposit ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.B("\\bthe (?:other|second|first) time # ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.B("\\bthe day after # tomorrow\\b"),A.B("\\b(?:hours|hrs) # at ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.B("\\bnew category for # (?:it|that|this|them)\\W*$"),A.B("(?:\\d|\\b(?:two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|[a-z]+teen|[a-z]+ty)) # and a half(?: (?:dollars?|bucks|pounds?|euros?|quid))?\\W*$"),A.B("(?:\\d|\\b(?:two|three|four|five|six|seven|eight|nine|ten)) # (?:oh|o) (?:[1-9]|one|two|three|four|five|six|seven|eight|nine)\\W*$"),A.B("(?:,|\\band) (?:today|yesterday|(?:on )?(?:mon|tues|wednes|thurs|fri|satur|sun)day) # (?!and\\b)[a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?"),A.B("\\b(?:all|both)(?: of (?:them|those))? # (?:monthly|weekly|yearly|every (?:month|week|year)|yesterday)\\b"),A.B("\\b(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) # of (?:us|them)\\b"),A.B("\\b(?:move|moved|transfer|transferred|withdrew) # (?:an? hundred\\b|(?:an? )?\\D?\\d)"),A.B("\\b(?:on )?the \\d{1,2}(?:st|nd|rd|th) # (?:of )?(?:each|every) month\\b"),A.B("^\\W*(?:(?:i|we)\\W+)?(?:sold|bought|got) (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: [a-z]+){1,2} # (?:[a-z]+ )?for ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.B("\\b(?:move|moved|transfer|transferred|put|took|shifted) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? # back (?:from|to|into)\\b"),A.B("^[^\\d]*[a-z] # (?:for )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? (?:at|in) (?:the )?(?:airport|station|train station|office|beach|park|mall|hotel|city|town|downtown|stadium|zoo|school|work|market|gate|bar|pool)\\W*$"),A.B("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ # and (?:an?|one|some|\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ (?:for )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.B("\\d.*\\b(?:give|gives|gave|pay|pays|paid|paying|sent|sending|owe)\\b.* # (?:back )?(?:each|apiece)\\W*$"),A.B("\\d.*\\b(?:me|us) back # (?:a )?(?:half|third|quarter)\\b"),A.B("\\b(?:reduced|on sale|marked down|on offer) # (?:down )?from \\D?\\d"),A.B("[a-z] (?:there|out|one way) (?:# )?\\D?\\d[\\d.,]*(?: #)?,? (?:# )?(?:and )?(?:the way )?back(?: #)? \\D?\\d[\\d.,]*\\W*$"),A.B("\\b(?:lottery|lotto|payment|installment) # \\d{1,2} (?:out )?of \\d"),A.B("^\\W*for (?:the|my) [a-z]+ # [a-z]+ ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.B("^[^\\d]*[a-z] (?:twice|(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) times) # (?:(?:for|at) )?([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: each)?\\W*$"),A.B("\\d.*\\b(?:in|over|into)(?: (?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve))? # (?:(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|\\d{1,2}) )?(?:monthly )?(?:installments?|instalments?|payments|months)\\b"),A.B("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ # (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.B("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) [a-z ]+ # [a-z ]+ (?:for|at) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"),A.B("\\d # over \\d{1,2} months\\b|\\d # (?:litres?|liters?|gallons?|miles|km)\\W*$"),A.B("\\d.*\\bnext # (?:week|month|(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\b|\\bday # after tomorrow\\b"),A.B("\\bpump \\d+ # (?:for|at) \\D?\\d"),A.B("\\d.* [a-z]+ # paid (?:for )?(?:both|all|that|it|the|everything)\\b(?!.*\\d)"),A.B("\\d.* [a-z]+ paid(?: for)?(?: the)? # (?:for|the|both|all|that|it|[a-z]+\\W*$)"),A.B("\\d.* (?:it|that) # (?:wasn'?t|was not) \\D?\\d"),A.B("\\d.* (?:it|that) (?:wasn'?t|was not) # \\D?\\d"),A.B("\\d.* (?:it|that) (?:wasn'?t|was not) \\D?\\d[\\d.,]* # (?:earlier |before )?it was \\D?\\d"),A.B("\\d.*\\b(?:mixed|mix|swap|switch) # (?:them|those|the|these)\\b"),A.B("\\boff # with (?:a |the |my )?(?:coupon|voucher|discount|code)\\b"),A.B("\\bfrom [a-z]+ # (?:is|are|has|have|came|just|finally)\\b.*\\b(?:here|in|arrived|there)\\b"),A.B("\\b(?:sent|gave|paid|owes|transferred) (?:me|us) # \\D?\\d(?!.*\\bback\\b)"),A.B("\\b(?:january|february|march|april|may|june|july|august|september|october|november|december) # (?:the )?\\d{1,2}(?:st|nd|rd|th)\\b"),A.B("^\\W*half (?:of )?(?:the )?# "),A.B("\\bcategory for # (?:it|that)\\W*$"),A.B("\\d (?:dollars?|euros?|pounds?|bucks)(?: and)? # \\d{1,2} ?(?:cents?|pence)\\b"),A.B("\\bspent \\d{1,3} # \\d\\d (?:at|in|on|for)\\b"),A.B("\\d.* and (?:on )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day) # [a-z].*\\d"),A.B("\\bon(?: the)? # (?:the )?(?:\\d{1,2}(?:st|nd|rd|th)|first|last)\\b")],B.a6("F<d8>")))
w($,"eL3","dDn",()=>A.B("^.*[a-z].*\\d\\S*?((?: (?:dollars?|euros?|pounds?|bucks))?[\\s,.]+[^\\d]*[a-z][^\\d]*)$"))
w($,"eKn","dCM",()=>A.B("^\\W*(?:(?:and|then|oh|also)\\W+)*(?:my )?[a-z]+ (?:gave|paid|sent) me (?:the )?\\D?\\d\\S* back\\W*$"))
w($,"eLt","dDM",()=>A.B("^\\W*(?:(?:and|then|oh|also)\\W+)*(?!(?:i|we|he|she|they|so|that|it|no|not|for|at|with|of|got|paid|gave|split|each|minus|plus)\\b)[a-z][a-z ]* ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eKv","dCT",()=>A.B("\\b(?:split|halved|shared) (?:it )?(?:in half|in two|evenly|equally|with [a-z]+)\\W*$"))
w($,"eLo","dDH",()=>A.B("^\\W*\\d+ [a-z]+\\W*$"))
w($,"eKR","dDd",()=>A.B("^\\W*(?:(?:no|that|it|is|was|that's|it's)\\W+)*not (?:in |under )?([a-z][a-z ]*?),? but (?:rather |in |under )?([a-z][a-z ]*?)\\W*$"))
w($,"eLH","dDW",()=>A.B("^\\W*(?:(?:no|oh|wait|actually|but|and|now)\\W+)*(?:(?:that|it|this|the price)(?:'s| has| is)? )(?:just |now |recently )?(?:went up|gone up|went down|gone down|more expensive now|cheaper now|changed|costs (?:more|less) now|more now|less now)\\W*$"))
w($,"eKe","dCE",()=>A.B("^\\W*(?:(?:oh|oops|sorry|no|wait|there's|that's|i|got|have|a|the)\\W+)*(?:typo|(?:digits|numbers) (?:mixed up|swapped|reversed|the wrong way round|are swapped|are mixed up)|(?:mixed up|swapped) the (?:digits|numbers)|wrong digits)\\W*$"))
w($,"eK1","dCs",()=>A.B("^\\W*(?:(?:i'm|i am|we're|we are|i'll|i|we)\\W+)?(?:paying|pay|paid|split|splitting|sharing|share)(?: for)? (?:that|it|this) together(?: with [a-z ]+)?\\W*$|^\\W*(?:my )?[a-z]+ and (?:i|me) (?:are |will |both )?(?:split|splitting|share|sharing|shared|pay|paying|paid)(?: for)? (?:that|it|this)(?: together| half and half)?\\W*$"))
w($,"eKm","dCL",()=>A.B("\\b(?:tomorrow|next (?:week|month|year|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\b"))
w($,"eL0","dDl",()=>A.B("^\\W*(?:(?:and|but|oh|no|that's|that is|it's|it is|that|it|was|will be|is|not|until|only|just|on|for|due|again|same|the|thing|as well|too|charged|paid|goes out|comes off|the day after|day after)\\W+)*(?:tomorrow|next (?:week(?: (?:on )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)?|month|year|(?:mon|tues|wednes|thurs|fri|satur|sun)day))(?: (?:again|too|as well|morning|evening|afternoon|night))*\\W*$"))
w($,"eLv","dDN",()=>A.B("^\\W*(?:(?:i|we|you|and|oh)\\W+)*(?:pay|buy|get|call|pick up|remember|don't forget|need to|have to|must|should|gotta|got to|will|going to)\\b"))
w($,"eKt","dCR",()=>A.B("^\\W*(?:(?:i|we|i'm|we're|please|and|let's)\\W+)*(?:halve|half|split|splitting|sharing|share|shared|go halves on|only half (?:of|for)|half (?:of|for)|each(?: one)? of (?=.* half)|half (?:of )?(?=each))(?: of| for)? ?(both|all(?: (?:two|three|four|five))?|everything|each(?: one)?|them|those)(?: of (?:them|those|these|it))?(?: (?:with [a-z ]+|half|in half|in two|equally|half and half))?\\W*$"))
w($,"eKu","dCS",()=>A.B("^\\W*(?:the )?last (two|three) (?:(?:i|we) )?(?:(?:am|are|were) )?(?:split|splitting|share|shared|sharing|halved|half)(?: (?:with [a-z ]+|in half|in two))?\\W*$|^\\W*(?:(?:i|we) )?(?:split|share|shared|halve|halved)(?: the)? last (two|three)(?: (?:with [a-z ]+|in half|in two))?\\W*$"))
w($,"eK7","dCy",()=>A.B("^\\W*(?:(?:i|and|just|oh|no|wait)\\W+)*(?:(?:checked|looked at|looked up|double checked)(?: the| my)? ([a-z][a-z'\u2019& -]*?)(?: receipt| bill)?(?: again)?|([a-z][a-z'\u2019& -]*?) (?:checked|looked)(?: it)?(?: up)? again)\\W+(?:(?:it|that|was|is|says|it's|actually)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eKA","dCY",()=>A.B("^\\W*(?:(?:oh|but|and|no|wait|actually)\\W+)*(?!(?:i|we|it|that|they|you) )((?:my )?[a-z]+) (?:(?:invited|treated) (?:me|us)(?: (?:to|for) (?:it|that))?|(?:got|picked up|took care of|took) (?:the (?:bill|tab|check)|that one))\\W*$"))
w($,"eL6","dDq",()=>A.B("^\\W*(?:(?:oh|but|and|no|wait|actually)\\W+)*(?!(?:i|we|it|that|you) )(?:my )?[a-z]+ (?:pays|paid|is paying|will pay|covers|covered)(?: for)? (?:(?:the|her|his|their) (?:own )?([a-z][a-z'\u2019& -]*?) (?:herself|himself|themselves|on (?:her|his|their) own)|(?:her|his|their) own ([a-z][a-z'\u2019& -]*?))\\W*$"))
w($,"eKV","dDg",()=>A.B("^\\W*(?:(?:oh|but|and|no|wait|actually)\\W+)*(?:the |my )?([a-z][a-z'\u2019& -]*?)(?: is| was|'s| goes| went) on (?:my )?(?!(?:me|us|it|that|the|a|my|our|sale|offer|card|cash|credit|debit|paypal|visa|amex|today|yesterday|tomorrow|holiday|vacation|top|hold|time|[a-z]+day|january|february|march|april|may|june|july|august|september|october|november|december)\\b)([a-z]+)\\W*$"))
w($,"eKG","dD3",()=>A.B("^\\W*(?:(?:oh|no|sorry|wait)\\W+)*(?:i meant|i mean|it was|that was) ([a-z][a-z'\u2019& -]*?),? (?:and )?not ([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eKE","dD1",()=>A.B("^\\W*(?:(?:i|just|and|oh|so|have|i've)\\W+)*(?:looked (?:it )?up|checked(?: (?:it|that|the receipt))?|looked again|checked again)(?: again)?\\W+(?:(?:it|that|was|is|says|it's|actually)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?\\W*$"))
w($,"eKK","dD6",()=>A.B("^\\W*(?:(?:and|that|it|was|but)\\W+)*(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) times\\W*$"))
w($,"eLA","dDQ",()=>A.B("(?<!\\b(?:went|there) )\\btwice (?=[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid))?(?: each)?\\W*$)"))
w($,"eLp","dDI",()=>A.B("^([^\\d]*[a-z]) ([$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid))?),? ((?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) times)\\W*$"))
w($,"eJW","dCn",()=>A.B("(?<=\\d.*)\\b(both|all (?:of them|three|four)|everything) (?:split|shared|halved)(?: (?:in half|in two|with [a-z ]+|equally|half and half))?\\W*$"))
w($,"eLg","d_J",()=>A.B("[\\s,.]*(?:(?:and|but|i|we|so)\\W+)*(?:\\bsaved (?:me |us )?[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid|percent|%))?(?: (?:with|thanks to|using|from|because of|through) (?:(?:a|the|my|an) )?(?:[a-z]+ )?(?:vouchers?|coupons?|discount|offer|sale|deal|clubcard|loyalty card|points|code|app|card)| (?:on|in) (?:the|a) (?:sale|offer))|^\\W*you saved \\D?\\d[\\d.,]*.*|\\b(?:with|using|had) (?:(?:a|the|my) )?(?:[a-z]+ )?(?:vouchers?|coupons?|discount|offer|code|deal)[\\s,]+(?:(?:and|i|we|that|which)\\W+)*saved (?:me |us )?[$\xa3\u20ac]?\\d[\\d.,]*(?: ?(?:dollars?|pounds?|euros?|bucks|quid))?)\\W*$"))
w($,"eLl","dDE",()=>A.B("^\\W*(?:(?:and|well|okay)\\W+)*(?:(?:so|that makes|makes|which makes|that's|so that's|so that makes|so it's)|(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve) (?:bottles|packs|boxes|tickets|pieces|of them)(?: for)?) ([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: (?:for (?:both|two|three|four|us|both of us|all of us|the (?:two|three|four) of us)|together|altogether|in total|total|then|all in all))*\\W*$"))
w($,"eJZ","dCp",()=>A.B("^\\W*(?:and|also)\\W+(?:also )?((?:with|by|in|from|on) [a-z ]+?|yesterday|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)(?: too| as well)?\\W*$"))
w($,"eLe","dDy",()=>A.B("^\\W*(both|all (?:three|four|of them|of those)|everything) (?:was|were|is|are|in|with|by|on|from)\\b"))
w($,"eKd","a2A",()=>B.b("\\d",!0,!1))
w($,"eLB","dDR",()=>A.B("^\\W*(?:and\\W+)?(\\d{1,3}) (\\d\\d)\\W*$"))
w($,"eK9","dCA",()=>A.B("^\\W*((?:on )?(?:yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W+(?:(?:i|we) (?:was|were|went) (?:at|to) )?(.+)$"))
w($,"eJY","d_E",()=>A.B("^\\W*(?:and|then|and then) (?:the )?([a-z][a-z'\u2019& -]*?)\\W*$"))
w($,"eKO","dDa",()=>A.B("^\\W*(?:(?:please|i want to|let me|can you)\\W+)*(?:create|make|add|set up)(?: me)? (?:something new|a new one|one new)\\W*$"))
w($,"eLC","d_N",()=>A.B("^\\W*undo (?:the )?([a-z][a-z'\u2019& -]*?)(?: please)?\\W*$"))
w($,"eJV","dCm",()=>A.B("^\\W*(?:please )?(?:delete|remove) (?:everything|all|all of it|the ones?|all the ones) (?:from|on|of) ((?:last )?(?:yesterday|today|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$"))
w($,"eLs","dDL",()=>A.B("^\\W*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)? of (?:it|that|this) (?:(?:is|was|are) (?:my )?([a-z]+['\u2019]?s)|(?!(?:i|we|is|was|for) )(?:my )?[a-z]+ (?:pays|paid|is paying|covers|will pay|owes me))\\W*$"))
w($,"eLr","dDK",()=>A.B("^\\W*(?:(?:oh|and|but|i|we|had|have|got|used|with|there was|a|my|the)\\W+)+(\\d{1,2}|\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|fifteen|twenty|thirty|fifty) ?(?:percent|%) (?:off )?(?:coupon|voucher|discount)\\W*$"))
w($,"eK_","dCq",()=>A.B("^\\W*(?:(?:can|could|would) you|please)\\b[^\\d]*\\b(?:note|write|jot|enter|log|record|track)(?: (?:that|this|it|something))?(?: down)?(?: for me| please)*\\W*$"))
w($,"eL8","dDs",()=>A.B("^\\W*(?:and )?(?:(?:plus|and|with) (?:the |a )?(?:deposit|shipping|delivery|postage|tax|service charge|booking fee)|(?:the )?(?:shipping|delivery|postage)(?: (?:fee|costs?|charge))?(?: (?:was|is|cost))?)(?:\\W+(?:(?:of|was|it was)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?)?\\W*$"))
w($,"eL2","cQu",()=>A.B("^\\W*(?:(?:it|was|that|for|worth|minus|about|of|were)\\W+)*([$\xa3\u20ac]?\\d[\\d.,]*)(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?( percent| ?%)?(?: (?:back|off|less|of (?:it|that)))?\\W*$"))
w($,"eKc","dCD",()=>A.B("^\\W*(?:(?:and|then|also)\\W+)*(?:on )?(yesterday|today|(?:last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)(?: (?:as well|too|again|also))+\\W*$"))
w($,"eLf","dDz",()=>A.B("^\\W*(?:and )?(?:(?:exactly |just )?(?:the )?same(?: thing)?(?: again)?|again),? (?:(?:on|for) )?(yesterday|today|tomorrow|(?:last |next )?(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$"))
w($,"eJU","dCl",()=>A.B("\\b(?:a|one|two|three|four|five|six|\\d+) (days?|weeks?) ago\\W*$"))
w($,"eJT","dCk",()=>A.B("^\\W*(?:no|sorry|wait|actually)\\W+(one|\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)\\W*$"))
w($,"eLh","dDA",()=>A.B("^\\W*(?!(?:i|we|they) )(?:my )?[a-z]+ (?:already )?(?:gave|paid) me (?:that|it|the money)(?: back)?(?: already)?\\W*$"))
w($,"eLz","dDP",()=>A.B("\\b(?:is paying|pays|paid|covers|is covering)(?: (?:for )?(?:it|that))?\\W*$"))
w($,"eL1","dDm",()=>A.B("^\\W*(?:(?:no|only|just|but|well)\\W+)*(?:a )?(half|third|quarter)(?: of (?:it|that))?\\W*$"))
w($,"eKN","dD9",()=>A.B("^\\W*(?:(?:and|then|also)\\W+)*(?:(?:at|to|for) )?(?:the )?([a-z][a-z'\u2019& -]*?) (?:as well|too|also)\\W*$"))
w($,"eKj","dCJ",()=>A.B("^\\W*(?:(?:and|also|then)\\W+)*(?:(?:one|another|another one|something|a present|a gift) )?for ((?:my )?[a-z]+?)(?: too| as well| also)?\\W*$"))
w($,"eLM","dE0",()=>A.B("^\\W*(?:(?:no|oh|wait|that's|that was|the)\\W+)*(?:wrong (?:date|day)|(?:date|day) (?:is|was) wrong)\\W*$"))
w($,"eLL","dE_",()=>A.B("^\\W*(?:please )?(?:(?:write|jot|put|note) (?:(?:it|that|this) )?down|(?:write|put) (?:in )?(?:the )?note|note|memo)\\W*$"))
w($,"eKa","dCB",()=>A.B("^\\W*(?:no|sorry|wait|actually)\\W+(?:on )?(?:the )?(\\d{1,2}(?:st|nd|rd|th))\\W*$"))
w($,"eKb","dCC",()=>A.B("\\bthe \\d{1,2}(?:st|nd|rd|th)\\W*$"))
w($,"eLc","dDw",()=>A.B("[\\s,]*\\b(?:(?:(?:i'm|i am|we're|i'll|i|we)\\W+)?(?:paid|paying|pay|to pay|payable|spread|split)\\W+(?:(?:it|that)\\W+)?)?(?:(?:in|over|on|into|across) )?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|\\d{1,2}) (?:monthly |equal )?(?:installments?|instalments?|payments|rates)\\b(?! of)|[\\s,]+(?:paid )?over (\\d{1,2}) months\\b"))
w($,"eKC","dD_",()=>A.B("^\\W*(?:(?:and|but|for|it|runs|still)\\W+)*(?:(?:another|the next)\\W+)?(\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve|\\d{1,2}) (?:more )?(months?|years?)(?: (?:to go|left|more))?\\W*$"))
w($,"eKU","dDf",()=>A.B("^\\W*(?:(?:and|always|starting|starts|due|from|it|is|goes out)\\W+)*(?:on )?the (\\d{1,2})(?:st|nd|rd|th)\\W*$"))
w($,"eLb","dDv",()=>A.B("^\\W*(?:(?:and|but|it|it's|i|i'm|i've|is|have|already|was|we|we're)\\W+)*(?:cancell?ed|cancell?ing|cancel)(?: (?:it|that))? (?:(?:for|in|from|by|at|as of|to|the|end of|until)\\W+)+([a-z]+(?: 20\\d\\d)?)\\W*$"))
w($,"eMj","axh",()=>A.B("\\b(?:together with|ways|cash ?back|on sale|make it|knocked off|sold|hers|pays his|paid his|pay his|going in|paid for (?:me|myself)|siblings|players|we (?:were|are)|equal shares|each|get (?:one|two) free|credit|insurance|trade[ -]in|treated|fifty fifty|50 50|went in on|(?:paid|pay|pays|gave|gives|give) me|(?:took|had|gave me|paid|was for|put in) .*\\d|split|splitting|shared?|sharing|half|halves|halved|third|quarter|dutch|divided?|between|among|each|of us|apiece|a head|per (?:person|head)|off|discount|coupon|voucher|gift card|rebate|percent|cheaper|normally|originally|usually|instead|down from|reduced|back|change|covered|covers?|chipped|chips|owes?|owed|mine|(?:my|our) (?:part|share|portion|bit|cut)|the rest|for me|i (?:only |just )?(?:paid|pay|put in))\\b|%"))
w($,"eMv","dEA",()=>A.B("\\b(?:split|shared?|divided|halves|together)\\b[^|]{0,25}$"))
w($,"eMn","dEt",()=>A.B("\\b(?:a|an|the|my|our|for|to|of|with|by|between|among|and|got|gave|gives|was|is|were|i|he|she|they|me|two|three|four|insurance|discount|marked|knocked|paid|pays|owes?|off|split)\\W*$"))
w($,"eMi","dEp",()=>A.B("^\\W*(?:(?:by|between|among|across|into|in|with|for|all) )*(?:the )?(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten|twelve)(?: (?:ways|of us|other|(?:friends|people|guys|girls|others|buddies|mates|pals|roommates|flatmates|housemates|colleagues|coworkers|persons|kids|siblings|sisters|brothers|families|couples|adults|cousins|flats|players|households|parties|heads|of (?:us|them))))*\\W*$"))
w($,"eMl","dEr",()=>A.B("^\\W*(?:(?:and|but|so|minus|with|less|plus|at|per|each) )*(?:\\D?\\d\\S*(?: (?:percent|%))?(?: (?:off|each|back|tip|discount))?|per person|each)\\W*$"))
w($,"eMo","dEu",()=>A.B("\\b(?:car|bike|ride|scooter)[ -]?shar(?:e|ing)\\b"))
w($,"eMp","dEv",()=>A.B("^\\W*(?:(?:oh|and|then|also|so|but|plus|now)\\b\\W*)+(?=[a-z])"))
w($,"eMu","dEz",()=>A.B("^(.*\\d.*?)(?:,| and| then| also| plus)+ ((?:an? |the )?[a-z][a-z ]* (?:for |was )?[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))\\W*$"))
w($,"eMt","dEy",()=>A.B("^\\W*((?:an? |the )?[a-z][a-z ]* (?:for |was )?[$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))(?:,| and| then| also| plus)+ ([a-z].*\\d.*)$"))
w($,"eMq","dEw",()=>A.B("\\b(?:my|our) (share|part|portion|bit|cut|half|third|quarter) of (?:the |our )?((?!it\\b|that\\b)[a-z][a-z ]*?),?(?: (?:is|was|came to|comes to))? ([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%)))"))
w($,"eMm","dEs",()=>A.B("^\\W*(?:i |we )?(?:paid )?([$\xa3\u20ac]?\\d+(?:[.,]\\d+)*(?: ?(?:dollars?|bucks|quid|pounds?|euros?))?(?! ?(?:percent|%))) (?:for|on) my (?:share|part|portion|bit) of (?:the |our )?([a-z][a-z ]*?)\\W*$"))
w($,"eMw","dEB",()=>A.B("\\b(?:yesterday|today|this morning|last night|(?:on |last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day|(?:every|a|per) (?:month|week|year)|monthly|weekly|yearly|(?:with|by|in|on) (?:my )?(?:paypal|(?:credit |debit )?card|cash|credit|debit))\\b"))
w($,"eMr","d_Q",()=>A.B("\\b(?:and i paid the|no|not|don't|both(?! of us)|(?<!of )them|up|each of|instead of splitting)\\b"))
w($,"eMs","dEx",()=>A.B("^\\W*(?:i |we )?paid \\D?\\d\\S* for .*(?:percent|%)|^\\W*(?:(?:i|got|with|at|a|had) )*\\d+ ?(?:percent|%) (?:off|discount)\\b(?! (?:on )?(?:the|a|an|my) \\D?\\d)"))
w($,"eMk","dEq",()=>A.B("\\b(?:i|we|it|that|was|were|is|are|cost|costs|came to|for|on|at|of|the|a|an|my|our|and|but|so|paid|pay|spent|bought|got|had|only|just|now|total|altogether|in total|in all|then|also|with|to|used|bought the round|round|together|me|everyone|all|which|this|from|out|there|normal|money|in)\\b"))
w($,"ehG","pN",()=>B.b("^\\W*(?:(?:um|uh|so|and|that|it|was|were|for|that's|it's|about|like|cost|came to)\\W+)*[$\xa3\u20ac]?\\d[\\d.,\\s]*(?:dollars?|bucks|quid|pounds?|euros?|[$\xa3\u20ac])?(?:\\s*please)?\\W*$",!1,!1))
w($,"eiE","cPJ",()=>B.b("^\\W*(?:(?:um|uh|er|erm|hm+|wait|hang on|hold on|let me (?:see|think|check)|one sec|a second|so|well|what was it|how much was it)\\W*)+$",!1,!1))
w($,"eix","dfH",()=>B.b("^\\W*(?:(?:um|uh|so|that|it|was|were|for|that's|it's|about)\\W+)*\\d[\\d.,]*\\s*(?:dollars?|bucks|quid|pounds?|euros?)?[\\s,.]+(?:and|then|also|plus)\\s",!1,!1))
w($,"ei3","dfj",()=>B.b("^\\W*(\\d[\\d.,]*\\s*(?:dollars?|bucks|quid|pounds?|euros?)?)[\\s,]+(?:sorry|i mean|i meant|oops|actually|rather|my bad)\\W*$",!1,!1))
w($,"eiF","dfM",()=>B.b("^(.*\\d.*?)[\\s,.]+((?:it|that) (?:wasn't|isn't) \\D{0,3}\\d.*\\b(?:it|that) was \\D{0,3}\\d[\\d.]*)\\W*$",!1,!1))
w($,"eis","dfC",()=>B.b("^\\W*\\d{1,3}\\W*$",!0,!1))
w($,"ehT","df9",()=>B.b("(?:^|\\s)\\d{1,3}$",!0,!1))
w($,"eiw","dfG",()=>B.b("[$\xa3\u20ac]?\\d+(?:[.,]\\d{1,2})?",!0,!1))
w($,"ehR","cY_",()=>B.b("^and (?:on )?(?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day)$",!1,!1))
w($,"eij","dfw",()=>B.b("^\\W*(?:no|nope|sorry|wait)\\W+(?:only |just )?(.+?) (?:was|were) (yesterday|(?:on |last )?[a-z]+day)\\W*$",!1,!1))
w($,"ein","dfz",()=>B.b("^\\W*percent\\b",!1,!1))
w($,"ei5","dfl",()=>B.b("^\\W*(?:please )?(?:make (?:that|it) (?:two|2)|make (?:two|2) (?:out )?of (?:it|that|them))\\W*$",!1,!1))
w($,"ei0","dfg",()=>B.b("^\\W*(?:(?:put|book|file) (?:it|that) )?(?:in|into|under|category|to category) (?:the )?([a-z]{3,}(?: [a-z]{3,})?)\\W*$",!1,!1))
w($,"ei6","dfm",()=>B.b("^\\W*(?:oh |but |that |it |which )*(?:(?:doesn't|does not|didn't) exist|isn't there|there (?:isn't|is no|is not)(?: one)?|not there|i don't have (?:that|it|one))(?: yet)?\\W*$",!1,!1))
w($,"ehO","df7",()=>B.b("^\\W*(?:then |so |please |just |well )*(?:create|make|add|set up)(?: (?:it|one|that|a new one))?(?: then| please)?\\W*$",!1,!1))
w($,"ehQ","df8",()=>B.b("^(\\W*(?:on )?(?:today|yesterday|[a-z]+day)\\b.*\\d.*?)[\\s,]+(and (?:on )?(?:today|yesterday|(?:mon|tues|wednes|thurs|fri|satur|sun)day))\\W*$",!1,!1))
w($,"eii","dfv",()=>B.b("^\\W*(?:please )?(?:delete|remove|cancel)\\W*$",!1,!1))
w($,"ehW","dfc",()=>B.b("^\\W*(?:and|no|then|also|undo|keep)\\b",!1,!1))
w($,"ei7","cY1",()=>B.b("^\\W*(?:oh |no |ah )*(?:never ?mind|forget it|nothing)\\W*$",!1,!1))
w($,"eiv","dfF",()=>B.b("^\\W*(?:(?:and|oh|also|then|the rest)\\W*)+$",!1,!1))
w($,"eil","a2c",()=>B.b("^\\W*(?:and|then)\\s+(?:then\\s+)?(?:today|yesterday|(?:on\\s+)?(?:mon|tues|wednes|thurs|fri|satur|sun)day)\\W*$",!1,!1))
w($,"eiz","dfI",()=>B.b("^(.*\\d\\S*?)((?:[\\s,.]+(?:and|then|also|plus|dollars?|bucks|pounds?|quid|euros?|cents?|pence|[$\xa3\u20ac]))*)[\\s,.]+(?:(?:at|for|the|a|an|some|my)\\s+)*([a-z][a-z&'\u2019 -]+?)\\W*$",!1,!1))
w($,"eig","dft",()=>B.b("^\\W*((?:and\\s+)?(?:on\\s+the\\s+\\d{1,2}(?:st|nd|rd|th)?\\s+)?(?:(?:of\\s+)?(?:every|each)\\s+month|monthly|a\\s+month|per\\s+month)(?:\\s+on\\s+the\\s+\\d{1,2}(?:st|nd|rd|th))?)[\\s,]+(.*\\d.*)$",!1,!1))
w($,"eip","dfA",()=>B.b("\\b(?:no|nope|not|wait|actually|sorry|oops|meant|mean|instead|rather|wrong|that|that's|it|it's|its|those|them|this(?! (?:time|month|week|year|morning|afternoon|evening))|these|one|ones|both|all|everything|half(?! an? )|third|split|share|shared|each|back|refund|refunded|minus|less|off|discount|tip|tipped|coupon|voucher|deposit|gave|give|owes?|owed|delete|remove|cancel|change|make|same|another|more|total|altogether|first|second|last|other|should|include[sd]?|including|from (?:it|that|them|cash|paypal|savings|checking|my)|of (?:it|that|them|those|which|course)|top|add|covers?|covered|gift card|without|alone|there|down to)\\b",!1,!1))
w($,"eim","dfy",()=>B.b("^\\W*(?:(?:oh|and|then|also|so|well)\\W+)*(?!(?:with|for|on|in|at|by|every|monthly|weekly|yearly|daily|or|plus|minus|only|just|like|about)\\b)[a-z]",!1,!1))
w($,"ehP","cXZ",()=>B.b("^\\W*(?:(?:oh|and|then|also|so|well)\\W+)*(?:yesterday|today|(?:on |last )?(?:mon|tues|wednes|thurs|fri|satur|sun)day|on (?:the )?\\d[\\d/]*(?:st|nd|rd|th)?)(?: (?:morning|evening|night|afternoon))?,? (?!(?:and|not|it|was|for|at|with|by|or|too|as|every|each|of|only)\\b)(?:(?:i|we|a|an|the|my) (?:had |bought |got |paid )?)?[a-z]{3}",!1,!1))
w($,"ehX","dfd",()=>B.b("\\bhalf (?=(?:the|my|our) [a-z]+[\\s,]+\\D?\\d|price\\b)",!1,!1))
w($,"ehU","dfa",()=>B.b("\\b(?:on )?the (?:first|second|third|last)(?: day)? of (?:every|each|the|january|february|march|april|may|june|july|august|september|october|november|december)\\b",!1,!1))
w($,"ehH","cPF",()=>B.b("\\bwe split the (?:bill|check|tab)[\\s,]+(?:and )?my (?:half|part|share) (?:was|is|came to) (?=\\D?\\d)",!1,!1))
w($,"eiB","dfK",()=>B.b("(?<=[a-z]{3}\\W+\\D?\\d[\\d.]*) (?:with|including) (?:the |a )?tip\\W*$",!1,!1))
w($,"ehE","df1",()=>B.b("^\\W*(?:(?:oh|and|well)\\W+)*(?:also|then)\\b.*[a-z]{3}\\D*\\d[\\d.]*\\W*$",!1,!1))
w($,"ei_","dff",()=>B.b("(?<=[a-z]{3} (?:for )?\\D?\\d[\\d.]*) (?:instead of|down from|reduced from) \\D?\\d[\\d.]*\\W*$",!1,!1))
w($,"eiD","dfL",()=>B.b("\\b(?:got|been|get|was) paid\\b|\\b(?:salary|wages?|paycheck|payday|pay ?day)\\b",!1,!1))
w($,"ei2","dfi",()=>B.b("\\blast (?=(?:mon|tues|wednes|thurs|fri|satur|sun)day)",!1,!1))
w($,"ei1","dfh",()=>B.b("^\\W*(?:(?:oh|and|then|also|so|well|i think|i guess|i believe)\\W+)*(?:it|that) was (?=(?:(?:about|around|like|roughly|maybe) )*(?:\\D?\\d[\\d.]*|(?:(?:a|and|[a-z]+teen|[a-z]+ty|hundred|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve) ?){1,5}) (?:at|for) )",!1,!1))
w($,"eiA","dfJ",()=>B.b("(?<=[a-z]{3}),? (?:that|it) (?:was|came to|cost) (?=\\D?\\d[\\d.]*\\W*$)",!1,!1))
w($,"ehD","cXX",()=>B.b("^\\W*(?:(?:oh|and|then|also|so|well)\\W+)+",!1,!1))
w($,"eid","cPG",()=>B.b("\\b(?:one|two|three|four|five|six|seven|eight|nine|ten|[a-z]+teen|(?:twen|thir|for|fif|six|seven|eigh|nine)ty|hundred|fiver|tenner)\\b",!1,!1))
w($,"eic","dfr",()=>B.b("^\\W*(?:(?:a|an|another) )?"+$.cPG().a+"(?: \\w+)? (?:for|on|at) (?!.*\\b(?:the|an?|my|for|our)\\W*$)",!1,!1))
w($,"eib","dfq",()=>B.b($.cPG().a+"\\W*$",!1,!1))
w($,"eit","dfD",()=>A.B("^\\W*(?:(?:and|i|we|then)\\W+)*(?:split|splitting|halved?|shared?)(?: (?:it|that|this))?\\W*$"))
w($,"ehZ","dfe",()=>A.B("^\\W*(?:in half|in two|half and half|fifty[ -]fifty|50[ /-]50|evenly|equally|down the middle)\\W*$"))
w($,"eiy","cY4",()=>A.B("^(\\W*(?:for|at|(?:that|it) was|was) )((?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|[a-z]+teen|[a-z]+ty|hundred)(?:[ -](?:one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|[a-z]+teen|[a-z]+ty|hundred))*)\\W*$"))
w($,"ei8","dfn",()=>A.B("^\\W*(?:\\d{1,2}|two|three|four|five|six|seven|eight|nine|ten) nights at \\D?\\d"))
w($,"ehI","df3",()=>A.B("\\b(?:minus|less|off|plus|tip|percent|split|times|more|add|discount|divided?|cheaper|knock|take)\\b"))
w($,"eio","cY2",()=>A.B("^\\W*(?:(?:no|nope|sorry|wait|make it|actually|oh|oops|i mean|it was|by|rather)\\W+)+([$\xa3\u20ac]?\\d[\\d.,]*|two|three|four|five|six|seven|eight|nine|ten)( percent)?(?: ways)?\\W*$"))
w($,"eiC","cPI",()=>A.B("^\\W*(?:(?:oh|ah|wait|no)\\W+)*(?:never ?mind(?: that)?|actually no(?:t)?|no don't|not after all|actually don't|forget (?:it|that)|no,? (?:leave|scrap) (?:it|that)|scrap that|leave it)\\W*$"))
w($,"eiu","dfE",()=>A.B("^\\W*(?:(?:i|we|have|need|must|got|to|please|let me|can you)\\W+)*(?:split|divide|break) (?:that|it|this) (?:up|down)\\W*$"))
w($,"eiq","dfB",()=>A.B("^\\W*(?:and |but )?(?:the )?rest (?:was|is|were|went on|goes to|for)(?: for)? (?:the |some |my )?([a-z][a-z' &-]*?)\\W*$"))
w($,"eih","dfu",()=>A.B("^\\W*(?:that's|that is|that was|it's|they're) (?:all )?(?:one|a single)(?: thing| entry| purchase| booking| receipt)?\\W*$"))
w($,"ehV","dfb",()=>A.B("^\\W*(?:(?:no|sorry|wait|actually|only|just)\\W+)+(?:(?:a|one) )?(third|quarter|half)\\W*$"))
w($,"ehF","df2",()=>A.B("^\\W*([$\xa3\u20ac]?\\d[\\d.,]*) ([a-z][a-z' ]*?)[\\s,]+(?:and )?(?:the )?rest (?:was |is |for )?([a-z][a-z' ]*?)\\W*$"))
w($,"ei9","dfo",()=>A.B("^\\W*(?:not|no|without)(?: the)? ([a-z][a-z' ]*?)(?: after all)?\\W*$"))
w($,"eif","dfs",()=>A.B("\\b(?:of (?:that|which|it)|from that)\\W+[$\xa3\u20ac]?\\d.*\\band\\W+[$\xa3\u20ac]?\\d"))
w($,"eie","cPH",()=>A.B("\\b(?:of (?:that|which|it)|from (?:that|it))\\b"))
w($,"ehY","cY0",()=>A.B("\\b(?:altogether|in total|total|all in all|in all|the whole (?:thing|lot|shop))\\b"))
w($,"eia","dfp",()=>B.b("^\\W*(?:(?:and|i|we|so)\\s+)*(?:paid|pay|gave (?:them|him|her))\\s+(?:with\\s+)?(?:a|an)\\s+(?:five|ten|twenty|fifty|hundred|fiver|tenner|5|10|20|50|100)(?:\\s+(?:dollar|pound|euro)?\\s*(?:bill|note))?\\W*$",!1,!1))
w($,"ehJ","df4",()=>B.b("^\\W*(?:(?:and|i|we|so|then)\\s+)*(?:got\\s+)?[$\xa3\u20ac]?\\d[\\d.,]*\\s*(?:dollars?|bucks|pounds?|quid|euros?)?\\s*(?:back|change|in change)(?:\\s+in change)?\\W*$",!1,!1))
w($,"eik","dfx",()=>B.b("^\\W*(?:(?:wait|hm+|oh|um)\\W+)*(?:was|is)\\s+(?:that|it|this)\\s+(?:at\\s+)?([a-z][a-z&'-]+)\\s+or\\s+(?:at\\s+)?([a-z][a-z&'-]+)\\W*$",!1,!1))
w($,"ehM","cXY",()=>B.b("^\\W*(?:(?:at|by|around|about|until|before|after|it's|like)\\s+)?(?:at \\d{1,2}(?::\\d\\d)?(?: ?(?:am|pm|o'clock))? with [a-z]+|\\d{1,2}(?:[: ]\\d\\d)? ?(?:am|pm|a\\.m\\.|p\\.m\\.|o'?clock))\\W*$",!1,!1))
w($,"ehL","df5",()=>B.b("\\b(?:called(?= me| again|\\W*$)|calling|texted|rang|at the door|what time|what's the time|hungry|hello|love you|be right back|coming home|on my way|how are you|see you|good morning|good night|ready yet)\\b",!1,!1))
w($,"ehS","lK",()=>B.b("\\d",!0,!1))
w($,"ehK","awP",()=>B.b("\\b(?:that|that's|it|it's|was|were|is|not|make|change|put|both|all|everything|them|those|forget|cancel|split|half|double|twice|again|same|instead|wrong|first|second|third|last|other|round|undo|only|just)\\b",!1,!1))
w($,"ehN","df6",()=>B.b("(?:^|\\s)(\\d{1,2})\\s+[a-z]+\\W*$",!1,!1))
w($,"ei4","dfk",()=>B.b("^\\W*(?:(?:and|but)\\s+)?(?:for|at|from|with|by|of|on|in|to|per|each|every|a\\s+(?:month|week|year|piece)|dollars?|bucks|quid|pounds?|euros?|cents?|pence|back|percent|off)\\b",!1,!1))
w($,"eir","cY3",()=>B.b("^(?:split|share|shared|halve|half|each)\\b",!1,!1))
w($,"eTU","a2E",()=>B.b("^(?:dollars?|bucks?|quid|pounds?|euros?|usd|gbp|eur|dollarydoos)$",!0,!1))
w($,"eOL","cQz",()=>B.b("^(?:cents?|pence|penny|pennies|p|ct)$",!0,!1))
w($,"eWo","dN5",()=>B.b("([$\xa3\u20ac])?\\s?(\\d{1,3}(?:,\\d{3})+(?:\\.\\d{1,2})?|\\d+(?:[.,:]\\d{1,2})?(?![\\d]))\\s?([$\xa3\u20ac])?(k\\b|p\\b|c\\b|\xa2|%|st\\b|nd\\b|rd\\b|th\\b)?|[a-z\xe0-\xf6\xf8-\xff][\\w\xe0-\xf6\xf8-\xff'&+-]*(?:\\.(?:com|ca|on|made)\\b)?|&|[.,;:!?]|\\+",!1,!1))
w($,"f0Z","EX",()=>new A.cyf().$0())
w($,"f0W","dRS",()=>{var v=$.EX().gcj()
return v.co(v,0,new A.cy7(),x.S)})
w($,"f0X","dRT",()=>{var v,u,t=B.D(B.a6("d8"),x.N)
for(v=D.dCy.gdq(),v=v.gJ(v);v.k();){u=v.gu()
t.p(0,B.b("(?<![\\w'])(?:"+u.a+")(?![\\w])",!1,!1),u.b)}return t})
w($,"f0T","dRQ",()=>H.cWs("restaurant cafe caf\xe9 diner bistro canteen cafeteria pub bar italian chinese indian thai mexican greek pizzeria steakhouse takeaway takeout buffet starbucks\n"))
w($,"f0U","j_",()=>H.cWs("i i'm im i've ive i'd id i'll me my mine myself we we've we're us our you your he she his her him they them their it it's its this that these those there here\na an the some any another one ones\nam is are was were be been being isn't wasn't weren't do does did didn't done doing have has had having haven't hadn't can could will would should shall may might must\nspent spend spending paid pay paying payed cost costs costing bought buy buying purchase purchased purchasing got get getting gotten grabbed grab picked pick went go going gone took take taking came come had made make making ordered order used use using left dropped drop blew blown splurged treated treat set back shelled forked coughed ran run needed need wanted want put log logged add added record note enter track booked charge charged charges\nfor at in on to from of by with without into onto over under out up off down through about around near between per as via until till since after before during along next\nand or but so then than also plus too again still just only really very quite pretty actually basically literally like well now later earlier first second last finally afterwards afterward\num uh er erm ah oh hmm hm okay ok yeah yes yep yup no nope hey hi hello please thanks thank hey alright right cool great\ntoday yesterday tonight tomorrow morning afternoon evening night noon midnight week weekend month year day days weeks months years ago monday tuesday wednesday thursday friday saturday sunday\njanuary february march april may june july august september october november december\ndollar dollars buck bucks cent cents pound pounds quid pence euro euros penny pennies usd gbp eur worth total totaling altogether approximately approx roughly almost nearly exactly bit\nnew old good nice big small little cheap expensive delicious quick\nwho what when where why how which because if not don't all both each every total sum amount price bill receipt expense expenses transaction entry purchase something thing somewhere anything everything else more less\nplace shop store\nthink guess believe maybe probably say said forgot remember know let's lets\nonce twice time times\nwife husband girlfriend boyfriend\nnothing bad damn shit sorry wait actually mean meant\npeople person persons\ncard debit credit\n"))
w($,"f0V","dRR",()=>B.b("(?<![\\w'])(?:salary|paycheck|pay check|wages?|payday|refund(?:ed|s)?|reimburse(?:d|ment)?|cash ?back|rebate|(?<!(?:card|loan|mortgage|overdraft|debt|credit|financing) )interest(?! (?:on|for|of) (?:my |the |our )?(?:loan|mortgage|credit|debt|car)|[a-z -]*(?:charge|payment|fee))|bonus|dividends?|earned|made (?=\\d)|received|receive|income|incoming|earnings|won|winnings|sold|inherited|inheritance|found (?=\\d|money|some)|got paid|was paid|been paid|i got paid|got my pay|(?:pays?|paid|gave|gives?|sent|venmoed|zelled|paypaled|lent|loaned|transferred|wired|owed) (?:me|us)|from [a-z]+ (?:is here|are here|(?:has |have )?arrived|came in|came through|has come in)|[a-z]+'s \\S*\\d\\S* (?:(?:has )?arrived|came in|came through|is here)|gave (?:everyone|everybody|each of us|all of us|us all)|(?:i'm|i am|i'll be) getting back|i(?:'ll| will)? get back from|(?:got|get) \\S+(?: \\S+)? back(?! home| from (?:the )?(?:store|shop|gym|work))|(?:gave|give|giving|given) (?:me )?(?:\\S+ )?back|returned (?!from|home|to)|stipend|scholarship|child benefit|social security|unemployment|tax return|money back|deposit back|credited|plus side)(?![\\w])",!0,!1))
w($,"f0Y","dRU",()=>B.b("(?<![\\w'])(?:i|we) (?:gave|give|sent|lent|loaned|paid back|venmoed|zelled|donated|tipped)(?! (?:me|us)\\b)|(?<![\\w'])(?:accountant|filing) .*tax return|tax return (?:help|prep|preparation|software|fee)|(?:for|paid) (?:my|the) tax return",!0,!1))
w($,"f10","d13",()=>{var v,u="kr",t=x.N
t=B.ig($.d0I(),t,t)
t.p(0,"us$","USD")
t.p(0,"bucks","dollar")
t.p(0,"us dollars","USD")
t.p(0,"francs","CHF")
t.p(0,"swiss francs","CHF")
t.p(0,"kroner",u)
t.p(0,"kronor",u)
t.p(0,"krona",u)
t.p(0,"krone",u)
t.p(0,"koruna","CZK")
t.p(0,"rupee","INR")
t.p(0,"rupees","INR")
t.p(0,"shekels","ILS")
t.p(0,"liras","TRY")
t.p(0,"quid","GBP")
t.p(0,"british pounds","GBP")
t.p(0,"pounds sterling","GBP")
v=x.s
t.B(0,E.du("USD",B.c(["american"],v),F.eg,C.bm))
t.B(0,E.du("AUD",B.c(["australian","aussie"],v),F.eg,C.bm))
t.B(0,E.du("CAD",B.c(["canadian"],v),F.eg,C.bm))
t.B(0,E.du("HKD",B.c(["hong kong"],v),F.eg,C.bm))
t.B(0,E.du("NZD",B.c(["new zealand","kiwi"],v),F.eg,C.bm))
t.B(0,E.du("SGD",B.c(["singapore"],v),F.eg,C.bm))
t.B(0,E.du("CZK",B.c(["czech"],v),B.c(["crowns","koruna"],v),C.bm))
t.B(0,E.du("DKK",B.c(["danish"],v),B.c(["crowns","kroner","krone"],v),C.bm))
t.B(0,E.du("NOK",B.c(["norwegian"],v),B.c(["crowns","kroner","krone"],v),C.bm))
t.B(0,E.du("SEK",B.c(["swedish"],v),B.c(["crowns","kronor","krona"],v),C.bm))
t.B(0,E.du("ISK",B.c(["icelandic"],v),B.c(["crowns","krona","kr\xf3na","kr\xf3nur"],v),C.bm))
t.B(0,E.du("PLN",B.c(["polish"],v),B.c(["zloty","zlotys","z\u0142oty"],v),C.bm))
t.B(0,E.du("BRL",B.c(["brazilian"],v),B.c(["real","reais","reals"],v),C.bm))
t.B(0,E.du("CNY",B.c(["chinese"],v),B.c(["yuan"],v),C.bm))
t.B(0,E.du("HUF",B.c(["hungarian"],v),B.c(["forint","forints"],v),C.bm))
t.B(0,E.du("IDR",B.c(["indonesian"],v),B.c(["rupiah","rupiahs"],v),C.bm))
t.B(0,E.du("ILS",B.c(["israeli"],v),B.c(["shekel","shekels"],v),C.bm))
t.B(0,E.du("INR",B.c(["indian"],v),B.c(["rupee","rupees"],v),C.bm))
t.B(0,E.du("JPY",B.c(["japanese"],v),B.c(["yen"],v),C.bm))
t.B(0,E.du("KRW",B.c(["korean","south korean"],v),B.c(["won"],v),C.bm))
t.B(0,E.du("MXN",B.c(["mexican"],v),B.c(["peso","pesos"],v),C.bm))
t.B(0,E.du("PHP",B.c(["philippine","filipino"],v),B.c(["peso","pesos"],v),C.bm))
t.B(0,E.du("MYR",B.c(["malaysian"],v),B.c(["ringgit","ringgits"],v),C.bm))
t.B(0,E.du("RON",B.c(["romanian"],v),B.c(["lei","leu"],v),C.bm))
t.B(0,E.du("THB",B.c(["thai"],v),B.c(["baht"],v),C.bm))
t.B(0,E.du("TRY",B.c(["turkish"],v),B.c(["lira","liras"],v),C.bm))
t.B(0,E.du("ZAR",B.c(["south african"],v),B.c(["rand"],v),C.bm))
t.p(0,"euro","EUR")
t.p(0,"euros","EUR")
t.p(0,"\u20ac","EUR")
return t})})()};
(a=>{a["tZPiXhmQmZyPzAlFeumLls3q4kQ="]=a.current})($__dart_deferred_initializers__);